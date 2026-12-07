/**
 * Gewerkte uren uit Toggl Track, opgehaald tijdens de build.
 *
 * Nodig: TOGGL_API_TOKEN (Toggl → Profile settings → API Token).
 * Optioneel: TOGGL_PROJECT (standaard "Passion Project").
 *
 * Zonder token (of als Toggl niet bereikbaar is) geeft dit `null` en
 * wordt de urenbalk gewoon niet getoond. De build faalt nooit door Toggl.
 */

const API = 'https://api.track.toggl.com/api/v9';
const TZ = 'Europe/Brussels';
/** Vroegste datum om entries op te halen als Toggl geen projecttotaal geeft. */
const PROJECT_START = '2026-09-01';

export interface Hours {
  weekSeconds: number;
  totalSeconds: number;
  updatedAt: Date;
}

type Project = {
  id: number;
  name: string;
  actual_seconds?: number | null;
  actual_hours?: number | null;
};
type TimeEntry = { project_id: number | null; start: string; duration: number };

const env = (key: string): string | undefined =>
  (import.meta.env as Record<string, string | undefined>)[key] ?? process.env[key];

const brusselsDate = (d: Date) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);

const addDays = (isoDate: string, n: number) => {
  const d = new Date(`${isoDate}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};

/** Maandag van de huidige week (Brusselse tijd), als YYYY-MM-DD. */
const mondayOf = (now: Date) => {
  const today = brusselsDate(now);
  const dow = new Date(`${today}T12:00:00Z`).getUTCDay(); // 0 = zondag
  return addDays(today, -((dow + 6) % 7));
};

const entrySeconds = (e: TimeEntry, now: Date) =>
  e.duration >= 0 ? e.duration : Math.max(0, Math.round((now.getTime() - new Date(e.start).getTime()) / 1000));

async function get<T>(path: string, token: string): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    headers: { Authorization: `Basic ${Buffer.from(`${token}:api_token`).toString('base64')}` },
  });
  if (!res.ok) throw new Error(`Toggl ${path} → ${res.status} ${await res.text().catch(() => '')}`);
  return res.json() as Promise<T>;
}

async function entriesBetween(token: string, start: string, end: string) {
  return (await get<TimeEntry[] | null>(`/me/time_entries?start_date=${start}&end_date=${end}`, token)) ?? [];
}

async function load(): Promise<Hours | null> {
  const token = env('TOGGL_API_TOKEN');
  if (!token) return null;
  const projectName = (env('TOGGL_PROJECT') || 'Passion Project').trim().toLowerCase();
  const now = new Date();

  try {
    const projects = (await get<Project[] | null>('/me/projects?include_archived=true', token)) ?? [];
    const project = projects.find((p) => p.name.trim().toLowerCase() === projectName);
    if (!project) {
      console.warn(`[toggl] Project "${projectName}" niet gevonden. Urenbalk wordt niet getoond.`);
      return null;
    }

    // Deze week: entries van maandag t.e.m. vandaag (Brusselse tijd)
    const monday = mondayOf(now);
    const tomorrow = addDays(brusselsDate(now), 1);
    const weekEntries = await entriesBetween(token, addDays(monday, -1), addDays(tomorrow, 1));
    const weekSeconds = weekEntries
      .filter((e) => e.project_id === project.id && brusselsDate(new Date(e.start)) >= monday)
      .reduce((sum, e) => sum + entrySeconds(e, now), 0);

    // Totaal: projecttotaal van Toggl, anders zelf optellen sinds de start
    let totalSeconds: number;
    if (typeof project.actual_seconds === 'number') {
      totalSeconds = project.actual_seconds;
    } else {
      const all = await entriesBetween(token, PROJECT_START, addDays(tomorrow, 1));
      totalSeconds = all
        .filter((e) => e.project_id === project.id)
        .reduce((sum, e) => sum + entrySeconds(e, now), 0);
    }
    // Een lopende timer zit niet in het projecttotaal: zorg dat totaal ≥ week
    totalSeconds = Math.max(totalSeconds, weekSeconds);

    return { weekSeconds, totalSeconds, updatedAt: now };
  } catch (err) {
    console.warn(`[toggl] Uren ophalen mislukt: ${(err as Error).message}`);
    return null;
  }
}

let cached: Promise<Hours | null> | undefined;
/** Eén keer per build ophalen, gedeeld door alle pagina's. */
export const getHours = () => (cached ??= load());

export const formatDuration = (s: number) => {
  const h = Math.floor(s / 3600);
  const m = Math.round((s % 3600) / 60);
  return m === 60 ? `${h + 1}u` : m ? `${h}u ${String(m).padStart(2, '0')}m` : `${h}u`;
};
