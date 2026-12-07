# Passion Project – procesblog

Astro-blog voor mijn Passion Project Visual Design (Devine 2026–2027).

## Starten

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # bouwt de site naar dist/
```

## Een nieuwe post schrijven

1. Kopieer `src/content/posts/_template.md` en geef het een nieuwe naam, bv. `09-moodboard.md`.
   De bestandsnaam wordt de URL: `/posts/09-moodboard/`.
2. Vul bovenaan in: `title`, `description`, `date`, `phase` (Week 1, Week 2, …), `type` en `olr`.
3. Schrijf in gewone markdown.
   - **Afbeeldingen**: zet ze in `public/images/` → `![beschrijving](/images/bestand.jpg)`
   - **Video's**: zet ze in `public/videos/` → zie het voorbeeld in de template
   - **Toggle** (zoals in Notion): `<details><summary>Titel</summary> … </details>`
   - **Callout**: `<aside class="callout">…</aside>`
   - **Takenlijst**: `- [ ] taak` / `- [x] klaar`

Bestanden die met `_` beginnen worden niet gepubliceerd. Met `draft: true` verberg je een post.

## Andere pagina's

| Pagina | Bestand |
| --- | --- |
| Planning | `src/data/planning.json` (status: `To do`, `In progress` of `Done`) |
| Brief + coachmomenten | `src/pages/brief.astro` |
| About (core project statement) | Tab 1: `src/content/statement/v1.md` (vóór de pitch). Tab 2: `src/content/statement/final.md` (finale versie, vul de velden in en zet een `date`) |
| OLR's | wordt automatisch opgebouwd uit de `olr`-tags van de posts |
| Onderzoeksvraag, fases, OLR-teksten | `src/consts.ts` |

## Online zetten (GitHub Pages)

De site wordt automatisch gebouwd en gepubliceerd bij elke push naar `main`
(zie `.github/workflows/deploy.yml`). Een update publiceren:

```sh
git add -A
git commit -m "Nieuwe post: …"
git push
```

Na 1 à 2 minuten staat de nieuwe versie online. De voortgang zie je in het tabblad **Actions** op GitHub.
