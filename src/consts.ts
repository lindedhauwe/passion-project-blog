export const SITE_TITLE = 'Passion Project';
export const SITE_DESCRIPTION =
  'Procesblog van mijn Passion Project Visual Design bij Devine: frame-by-frame animatie over Gen Z en liefde.';

export const RESEARCH_QUESTION =
  'Waarom is het voor Gen Z zo moeilijk geworden om liefde te vinden in een wereld waarin we voortdurend met elkaar verbonden zijn?';

/** Fases van het project, in volgorde. Gebruikt in posts én in de planning. */
export const PHASES = [
  'Voorbereiding (dec)',
  'Week 1',
  'Week 2',
  'Week 3',
  'Week 4',
  'Week 5',
  'Week 6 – Jury',
] as const;

export const PHASE_DATES: Record<(typeof PHASES)[number], string> = {
  'Voorbereiding (dec)': 'nov – dec',
  'Week 1': '4–8 jan',
  'Week 2': '11–15 jan',
  'Week 3': '18–22 jan',
  'Week 4': '25–29 jan',
  'Week 5': '1–5 feb',
  'Week 6 – Jury': '8–12 feb',
};

/** Begin- en einddatum per fase (inclusief weekend), om de huidige week te bepalen. */
export const PHASE_RANGES: Record<(typeof PHASES)[number], [string, string]> = {
  'Voorbereiding (dec)': ['2026-09-01', '2027-01-03'],
  'Week 1': ['2027-01-04', '2027-01-10'],
  'Week 2': ['2027-01-11', '2027-01-17'],
  'Week 3': ['2027-01-18', '2027-01-24'],
  'Week 4': ['2027-01-25', '2027-01-31'],
  'Week 5': ['2027-02-01', '2027-02-07'],
  'Week 6 – Jury': ['2027-02-08', '2027-02-14'],
};

/** Soort post: wat voor werk documenteert deze post? */
export const POST_TYPES = {
  concept: 'Concept',
  onderzoek: 'Onderzoek',
  experiment: 'Experiment',
  feedback: 'Feedback',
  reflectie: 'Reflectie',
  usertest: 'Usertest',
  iteratie: 'Iteratie',
} as const;

export const OLRS = {
  'OLR01-I-1':
    'Ontwikkelt en onderbouwt een onderscheidend concept op basis van data- en probleemanalyse uit een briefing',
  'OLR02-I-1':
    'Past een gepaste werk- of onderzoeksmethode toe in de verschillende fases om van creatief concept naar een werkend eindresultaat te gaan',
  'OLR03-I-1':
    'Verkent verschillende technologieën om een functioneel en visueel resultaat te bereiken',
  'OLR03-I-2': 'Verkent en itereert om een unieke beeldtaal te ontwikkelen',
  'OLR03-I-3':
    'Komt via een creatief en iteratief proces tot een implementeerbaar ontwerp',
  'OLR04-I-1':
    'Experimenteert met nieuwe technologieën en toepassingen voor digitale interactie',
  'OLR05-I-1': 'Heeft een onderzoekende houding tijdens een iteratief proces',
  'OLR05-I-2':
    'Zet doelbewust technieken en methodes in om een user experience op maat van de gebruiker te creëren',
  'OLR06-I-1':
    'Past verschillende technieken toe om een project (of een deel ervan) intern en extern te communiceren',
  'OLR07-I-1':
    'Blijft op de hoogte van het internationale werkveld (maatschappij, trends, technologie) en verwerkt dit in een persoonlijk ontwikkelingsplan',
  'OLR07-I-2':
    'Stelt bestaande methodes / workflows / kennis in vraag en verkent alternatieven',
  'OLR10-I-1':
    'Heeft een kritische en onderzoekende houding tegenover eigen creaties',
} as const;

export type OlrCode = keyof typeof OLRS;
export const OLR_CODES = Object.keys(OLRS) as [OlrCode, ...OlrCode[]];

export const olrSlug = (code: string) => code.toLowerCase();
