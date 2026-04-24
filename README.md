# 🍲 Aftensmad – Ugentlig Plan med Mail

Web-app der hver **torsdag kl. 07** sender dig en mail med ugens aftensmadsplan og indkøbsliste.

## Funktioner (v5)
- **Budget:** 800 kr/uge (max 900 kr) - testet gennemsnit: 710 kr
- **Rester-dage:** 1-2 retter per uge strækkes over 2 dage
- **Mail:** Torsdag kl. 07 (så du kan handle i weekenden)
- **Opskriftslinks:** Hver ret har knap der åbner Google-søgning filtreret til danske kvalitetssider (Valdemarsro, Arla, Samvirke, Gastromand, V for Vegetarisk)
- **Favoritter (1 per uge, roterer):** Pizza, pasta bolognese, laks, rugbrødsmadder, hotdogs, hønsekødsuppe, frikadeller, lasagne, kogte kartofler med laks, burger
- **Økologi:** Alt grønt, mejeri og æg er øko. Svinekød kun i lige uger
- **Tilbud:** Links til eTilbudsavis.dk på dyre ingredienser
- **Priser:** Laveste af REMA 1000 og Netto

## Om opskrifterne

Opskrifterne i appen er **forenklede guides** - nok til at du kan lave retten hvis du kender den i forvejen. Til **detaljerede opskrifter** klikker du på "Find denne opskrift online"-knappen i hver ret. Det åbner en Google-søgning filtreret til bl.a.:

- **valdemarsro.dk** - klassisk dansk hjemmelavet mad
- **arla.dk** - gode grundopskrifter, altid testede
- **samvirke.dk** - sundt og varieret fra COOP
- **vforvegetarisk.dk** - vegetarisk specifikt
- **gastromand.dk** - lidt mere ambitiøse retter
- **coop.dk** - praktiske familieopskrifter

Filteret vælges automatisk baseret på rettens type (vegetar, klassisk, fisk osv.), så du får de mest relevante sider.

## Sådan får du det live (15-20 min)

### Trin 1: Upload til GitHub (5 min)
1. [github.com](https://github.com) → opret konto
2. **New** → nyt repository `aftensmad` → **Public** → **Create**
3. **"uploading an existing file"** → træk alle filer ind → **Commit**

### Trin 2: Resend-konto (3 min)
1. [resend.com](https://resend.com) → opret konto
2. **API Keys → Create API Key** → kopiér nøgle (starter med `re_`)

### Trin 3: Vercel (5 min)
1. [vercel.com](https://vercel.com) → log ind med GitHub
2. **Add New → Project** → importér `aftensmad`
3. Tilføj **Environment Variables**:

   | Navn | Værdi |
   |---|---|
   | `RESEND_API_KEY` | Din `re_xxx` nøgle |
   | `EMAIL_FROM` | `Aftensmad <onboarding@resend.dev>` |
   | `EMAIL_RECIPIENTS` | `dig@gmail.com,kone@gmail.com` |
   | `CRON_SECRET` | Tilfældig streng fra [randomkeygen.com](https://randomkeygen.com) |
   | `NEXT_PUBLIC_SITE_URL` | (lad tom først) |

4. **Deploy**

### Trin 4: Database (2 min)
1. Dit projekt → **Storage** → **Create Database** → **Upstash KV** → **Create**
2. **Connect to Project** → vælg projektet → **Connect**

### Trin 5: Opdater URL og redeploy (1 min)
1. **Settings → Environment Variables** → rediger `NEXT_PUBLIC_SITE_URL` til din Vercel-URL
2. **Deployments** → ⋯ → **Redeploy**

### Trin 6: Test
1. Åbn Vercel-URL → klik "Se denne uges plan"
2. Test mailen: **Settings → Cron Jobs** → **Run** på `/api/cron`

## Ændre opskrifter og søgefiltre

Alt i `lib/recipes.js`:

- `recipeQuery`: søgeord der bruges til Google (fx "pasta bolognese hakket oksekød")
- `recipeSites`: hvilken gruppe af kvalitetssider der prioriteres:
  - `klassisk` - valdemarsro, arla, samvirke, coop
  - `vegetar` - vforvegetarisk, valdemarsro, samvirke, arla
  - `fisk` - valdemarsro, arla, samvirke, gastromand
  - `gastronomisk` - gastromand, politiken, valdemarsro

Du kan ændre `SITE_GROUPS` øverst i filen for at tilføje/fjerne sider.

## Omkostninger

- Vercel: **gratis**
- Resend: **gratis** (3.000 mails/md)
- Upstash KV: **gratis** (10.000 requests/dag)

**Total: 0 kr/md.**
