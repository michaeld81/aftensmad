// =========================================================
// OPSKRIFTSBIBLIOTEK v5
// - Budget: 800 kr/uge (max 900)
// - Favoritter: 1 per uge, roteres
// - canStretch: retter der kan strækkes over 2 dage (rester)
// - evenWeekOnly: kun i lige uger (indeholder svinekød)
// - recipeQuery: søgeudtryk til Google
// - recipeSites: hvilke danske opskriftssider der foretrækkes
// =========================================================

// Site-filter: præsenteret som søgegruppe til Google
// Jeg bruger Googles "site:" operator via URL-parametre
const SITE_GROUPS = {
  klassisk: ['valdemarsro.dk', 'arla.dk', 'samvirke.dk', 'coop.dk'],
  vegetar: ['vforvegetarisk.dk', 'valdemarsro.dk', 'samvirke.dk', 'arla.dk'],
  fisk: ['valdemarsro.dk', 'arla.dk', 'samvirke.dk', 'gastromand.dk'],
  gastronomisk: ['gastromand.dk', 'politiken.dk', 'valdemarsro.dk'],
};

export function buildRecipeSearchUrl(query, group = 'klassisk') {
  const sites = SITE_GROUPS[group] || SITE_GROUPS.klassisk;
  const siteFilter = sites.map(s => `site:${s}`).join(' OR ');
  const fullQuery = `${query} opskrift (${siteFilter})`;
  return `https://www.google.com/search?q=${encodeURIComponent(fullQuery)}`;
}

export const RECIPES = [
  // ====== VEGETAR ======
  {
    id: 1, name: "Kikærtecurry med spinat", category: "vegetar",
    time: 25, servings: 4, emoji: "🍛", canStretch: true,
    recipeQuery: "kikærte curry spinat",
    recipeSites: "vegetar",
    description: "Cremet curry med kokosmælk og spinat. Basmatiris til.",
    ingredients: [
      { name: "Kikærter på dåse", qty: "2 dåser", rema: "kikærter", price: 12, butik: "kolonial" },
      { name: "Kokosmælk", qty: "1 dåse", rema: "kokosmælk", price: 10, butik: "kolonial" },
      { name: "Hakkede tomater", qty: "1 dåse", rema: "økologiske hakkede tomater", price: 8, øko: true, butik: "kolonial" },
      { name: "Frosne bladspinat", qty: "250 g", rema: "økologisk frossen spinat", price: 12, øko: true, butik: "frost" },
      { name: "Løg", qty: "1 stk", rema: "økologiske løg", price: 4, øko: true, butik: "frugt og grønt" },
      { name: "Hvidløg", qty: "3 fed", rema: "økologisk hvidløg", price: 5, øko: true, butik: "frugt og grønt" },
      { name: "Karry", qty: "2 spsk", rema: "karry", price: 0, butik: "kolonial" },
      { name: "Basmatiris", qty: "300 g", rema: "basmatiris", price: 10, butik: "kolonial" },
    ],
    steps: [
      "Hak løg og hvidløg fint. Svits i gryde med olie 3-4 min.",
      "Tilsæt karry, steg 30 sek. Hæld tomater og kokosmælk i.",
      "Tilsæt afdryppede kikærter. Simre 10 min.",
      "Kog ris imens.",
      "Rør frossen spinat i, lad den smelte. Smag til med salt.",
    ],
    tip: "Smager endnu bedre dagen efter - krydderierne trækker.",
  },
  {
    id: 2, name: "Linsesuppe med grovbrød", category: "vegetar",
    time: 30, servings: 4, emoji: "🍲", canStretch: true,
    recipeQuery: "røde linser suppe spidskommen",
    recipeSites: "vegetar",
    description: "Billig og mættende linsesuppe med citron og spidskommen.",
    ingredients: [
      { name: "Røde linser", qty: "300 g", rema: "røde linser", price: 16, butik: "kolonial" },
      { name: "Gulerødder", qty: "3 stk", rema: "økologiske gulerødder", price: 8, øko: true, butik: "frugt og grønt" },
      { name: "Løg", qty: "1 stk", rema: "økologiske løg", price: 4, øko: true, butik: "frugt og grønt" },
      { name: "Hvidløg", qty: "3 fed", rema: "økologisk hvidløg", price: 5, øko: true, butik: "frugt og grønt" },
      { name: "Grøntsagsbouillon", qty: "1,5 l", rema: "økologisk grøntsagsbouillon", price: 10, øko: true, butik: "kolonial" },
      { name: "Hakkede tomater", qty: "1 dåse", rema: "økologiske hakkede tomater", price: 8, øko: true, butik: "kolonial" },
      { name: "Spidskommen", qty: "2 tsk", rema: "spidskommen", price: 0, butik: "kolonial" },
      { name: "Citron", qty: "1 stk", rema: "økologisk citron", price: 5, øko: true, butik: "frugt og grønt" },
      { name: "Grovbrød", qty: "1 stk", rema: "økologisk grovbrød", price: 22, øko: true, butik: "brød og bageri" },
    ],
    steps: [
      "Hak løg, hvidløg, gulerødder fint. Svits 5 min.",
      "Tilsæt spidskommen. Hæld linser, tomater, bouillon i.",
      "Kog op, simre 20 min. Blend halvdelen for cremet konsistens.",
      "Smag til med citron, salt, peber. Server med grovbrød.",
    ],
    tip: "Supper er ideelle til rester - bare varm op og servér med frisk brød.",
  },
  {
    id: 3, name: "Pasta med cremet pestosauce", category: "vegetar",
    time: 20, servings: 4, emoji: "🍝", canStretch: false,
    recipeQuery: "pasta pesto fløde broccoli",
    recipeSites: "vegetar",
    description: "Hurtig pasta med broccoli, ærter og pesto-sauce.",
    ingredients: [
      { name: "Fuldkornspasta", qty: "400 g", rema: "økologisk fuldkornspasta", price: 14, øko: true, butik: "kolonial" },
      { name: "Broccoli", qty: "1 stk", rema: "økologisk broccoli", price: 14, øko: true, butik: "frugt og grønt" },
      { name: "Frosne ærter", qty: "200 g", rema: "økologiske frosne ærter", price: 12, øko: true, butik: "frost" },
      { name: "Pesto", qty: "1 glas", rema: "økologisk pesto", price: 24, øko: true, butik: "kolonial" },
      { name: "Økologisk madlavningsfløde", qty: "2,5 dl", rema: "økologisk madlavningsfløde", price: 16, øko: true, butik: "mejeri" },
      { name: "Økologisk revet parmesan", qty: "50 g", rema: "økologisk parmesan", price: 22, øko: true, butik: "mejeri" },
    ],
    steps: [
      "Kog pasta. Tilsæt broccoli de sidste 4 min, ærter de sidste 2 min.",
      "Bland pesto og fløde.",
      "Dræn pasta (gem lidt kogevand). Vend med saucen.",
      "Tilsæt kogevand hvis for tør. Drys parmesan over.",
    ],
  },
  {
    id: 4, name: "Sød kartoffel-chili", category: "vegetar",
    time: 35, servings: 4, emoji: "🌶️", canStretch: true,
    recipeQuery: "vegetar chili sød kartoffel sorte bønner",
    recipeSites: "vegetar",
    description: "Varmende vegetarchili med søde kartofler og sorte bønner.",
    ingredients: [
      { name: "Søde kartofler", qty: "600 g", rema: "økologiske søde kartofler", price: 28, øko: true, butik: "frugt og grønt" },
      { name: "Sorte bønner", qty: "2 dåser", rema: "økologiske sorte bønner", price: 18, øko: true, butik: "kolonial" },
      { name: "Kidneybønner", qty: "1 dåse", rema: "økologiske kidneybønner", price: 9, øko: true, butik: "kolonial" },
      { name: "Hakkede tomater", qty: "1 dåse", rema: "økologiske hakkede tomater", price: 8, øko: true, butik: "kolonial" },
      { name: "Majs", qty: "1 dåse", rema: "økologisk majs", price: 8, øko: true, butik: "kolonial" },
      { name: "Løg", qty: "1 stk", rema: "økologiske løg", price: 4, øko: true, butik: "frugt og grønt" },
      { name: "Hvidløg", qty: "3 fed", rema: "økologisk hvidløg", price: 5, øko: true, butik: "frugt og grønt" },
      { name: "Chili con carne krydderi", qty: "2 spsk", rema: "chili con carne", price: 10, butik: "kolonial" },
    ],
    steps: [
      "Skær søde kartofler i tern. Hak løg og hvidløg.",
      "Svits løg og hvidløg 3 min. Tilsæt krydderi.",
      "Tilsæt søde kartofler, tomater, 2 dl vand. Kog 15 min.",
      "Tilsæt bønner og majs. Kog 10 min mere.",
    ],
    tip: "Chili smager bedst dagen efter. Servér med tortillachips eller ris.",
  },
  {
    id: 5, name: "Frittata med grøntsager", category: "vegetar",
    time: 25, servings: 4, emoji: "🍳", canStretch: false,
    recipeQuery: "frittata kartoffel spinat feta",
    recipeSites: "vegetar",
    description: "Tyk omelet med kartofler, spinat og feta.",
    ingredients: [
      { name: "Økologiske æg", qty: "10 stk", rema: "økologiske æg", price: 32, øko: true, butik: "mejeri" },
      { name: "Kartofler", qty: "400 g", rema: "økologiske kartofler", price: 10, øko: true, butik: "frugt og grønt" },
      { name: "Frosne bladspinat", qty: "150 g", rema: "økologisk frossen spinat", price: 10, øko: true, butik: "frost" },
      { name: "Økologisk fetaost", qty: "150 g", rema: "økologisk fetaost", price: 20, øko: true, butik: "mejeri" },
      { name: "Løg", qty: "1 stk", rema: "økologiske løg", price: 4, øko: true, butik: "frugt og grønt" },
      { name: "Grovbrød", qty: "1 stk", rema: "økologisk grovbrød", price: 22, øko: true, butik: "brød og bageri" },
    ],
    steps: [
      "Skær kartofler i tynde skiver. Kog 5 min.",
      "Steg løg og kartofler i ovnfast pande 5 min.",
      "Pisk æg med salt og peber. Hæld i panden.",
      "Fordel spinat og smuldret feta over.",
      "Sæt i ovn ved 200°C i 12-15 min. Server med grovbrød og salat.",
    ],
  },
  {
    id: 6, name: "Ovnbagt blomkål med ris", category: "vegetar",
    time: 35, servings: 4, emoji: "🥦", canStretch: false,
    recipeQuery: "ovnbagt hel blomkål gurkemeje yoghurt",
    recipeSites: "vegetar",
    description: "Hel ovnbagt blomkål med gurkemeje, ris og yoghurtsauce.",
    ingredients: [
      { name: "Blomkål", qty: "2 stk", rema: "økologisk blomkål", price: 36, øko: true, butik: "frugt og grønt" },
      { name: "Basmatiris", qty: "300 g", rema: "basmatiris", price: 10, butik: "kolonial" },
      { name: "Økologisk græsk yoghurt", qty: "400 g", rema: "økologisk græsk yoghurt", price: 24, øko: true, butik: "mejeri" },
      { name: "Gurkemeje", qty: "1 tsk", rema: "gurkemeje", price: 0, butik: "kolonial" },
      { name: "Spidskommen", qty: "1 tsk", rema: "spidskommen", price: 0, butik: "kolonial" },
      { name: "Citron", qty: "1 stk", rema: "økologisk citron", price: 5, øko: true, butik: "frugt og grønt" },
      { name: "Hvidløg", qty: "2 fed", rema: "økologisk hvidløg", price: 5, øko: true, butik: "frugt og grønt" },
    ],
    steps: [
      "Tænd ovnen 200°C. Pensl blomkål med olie, gurkemeje, spidskommen, salt.",
      "Bag 30-35 min til møre og brunede.",
      "Kog ris imens.",
      "Rør yoghurt med citronsaft, presset hvidløg og salt.",
    ],
  },

  // ====== KYLLING ======
  {
    id: 7, name: "Kylling i ovn med rodfrugter", category: "kød",
    time: 40, servings: 4, emoji: "🍗", canStretch: true,
    recipeQuery: "kyllingelår ovn rodfrugter",
    recipeSites: "klassisk",
    description: "Kyllingelår bagt med gulerødder, pastinak og kartofler.",
    ingredients: [
      { name: "Økologiske kyllingelår", qty: "800 g", rema: "økologiske kyllingelår", price: 65, øko: true, butik: "kød og fisk" },
      { name: "Kartofler", qty: "600 g", rema: "økologiske kartofler", price: 15, øko: true, butik: "frugt og grønt" },
      { name: "Gulerødder", qty: "4 stk", rema: "økologiske gulerødder", price: 10, øko: true, butik: "frugt og grønt" },
      { name: "Pastinak", qty: "2 stk", rema: "økologisk pastinak", price: 12, øko: true, butik: "frugt og grønt" },
      { name: "Rødløg", qty: "2 stk", rema: "økologiske rødløg", price: 6, øko: true, butik: "frugt og grønt" },
      { name: "Hvidløg", qty: "1 helt", rema: "økologisk hvidløg", price: 5, øko: true, butik: "frugt og grønt" },
      { name: "Citron", qty: "1 stk", rema: "økologisk citron", price: 5, øko: true, butik: "frugt og grønt" },
    ],
    steps: [
      "Tænd ovnen på 200°C. Skær grøntsager i grove tern.",
      "Vend grøntsager med olie, salt, peber.",
      "Læg kyllingelår ovenpå, dryp med citron.",
      "Bag 35-40 min til sprødt skind.",
    ],
    tip: "Rester kan trækkes af benet og bruges i wrap, salat eller suppe dagen efter.",
  },
  {
    id: 8, name: "Kylling-wok med cashewnødder", category: "kød",
    time: 25, servings: 4, emoji: "🥢", canStretch: false,
    recipeQuery: "kylling wok cashewnødder broccoli",
    recipeSites: "klassisk",
    description: "Asiatisk wok med kylling, peberfrugt og broccoli.",
    ingredients: [
      { name: "Økologisk kyllingebryst", qty: "500 g", rema: "økologisk kyllingebryst", price: 75, øko: true, butik: "kød og fisk" },
      { name: "Broccoli", qty: "1 stk", rema: "økologisk broccoli", price: 14, øko: true, butik: "frugt og grønt" },
      { name: "Peberfrugt", qty: "2 stk", rema: "økologiske peberfrugter", price: 18, øko: true, butik: "frugt og grønt" },
      { name: "Cashewnødder", qty: "100 g", rema: "cashewnødder", price: 22, butik: "kolonial" },
      { name: "Sojasauce", qty: "3 spsk", rema: "økologisk sojasauce", price: 16, øko: true, butik: "kolonial" },
      { name: "Hvidløg", qty: "3 fed", rema: "økologisk hvidløg", price: 5, øko: true, butik: "frugt og grønt" },
      { name: "Jasminris", qty: "300 g", rema: "jasminris", price: 10, butik: "kolonial" },
    ],
    steps: [
      "Kog ris. Skær kylling i strimler, grøntsager i bidder.",
      "Steg kylling i wok 4-5 min. Tag op.",
      "Steg grøntsager 4-5 min. Tilsæt hvidløg og cashewnødder.",
      "Returner kylling, tilsæt sojasauce. Server med ris.",
    ],
  },

  // ====== FISK ======
  {
    id: 9, name: "Pastasalat med tun og ærter", category: "fisk",
    time: 20, servings: 4, emoji: "🥗", canStretch: false,
    recipeQuery: "pastasalat tun ærter",
    recipeSites: "fisk",
    description: "Simpel pastasalat med tun, ærter og citron.",
    ingredients: [
      { name: "Fuldkornspasta", qty: "400 g", rema: "økologisk fuldkornspasta", price: 14, øko: true, butik: "kolonial" },
      { name: "Tun i vand", qty: "3 dåser", rema: "tun i vand", price: 33, butik: "kolonial" },
      { name: "Frosne ærter", qty: "200 g", rema: "økologiske frosne ærter", price: 12, øko: true, butik: "frost" },
      { name: "Cherrytomater", qty: "250 g", rema: "økologiske cherrytomater", price: 20, øko: true, butik: "frugt og grønt" },
      { name: "Agurk", qty: "1 stk", rema: "økologisk agurk", price: 12, øko: true, butik: "frugt og grønt" },
      { name: "Citron", qty: "1 stk", rema: "økologisk citron", price: 5, øko: true, butik: "frugt og grønt" },
      { name: "Persille", qty: "1 bdt", rema: "økologisk persille", price: 10, øko: true, butik: "frugt og grønt" },
    ],
    steps: [
      "Kog pasta. Tilsæt ærter de sidste 2 min.",
      "Dræn og skyl i koldt vand.",
      "Halver cherrytomater, skær agurk i tern.",
      "Bland pasta, grøntsager, afdryppet tun.",
      "Vend med olie, citronsaft, salt, peber. Drys persille over.",
    ],
  },

  // ====== FAVORITTER ======
  {
    id: 100, name: "Pizza med Mutti tomatsauce", category: "favorit",
    time: 30, servings: 4, emoji: "🍕", canStretch: false,
    recipeQuery: "hjemmelavet pizza mutti tomatsauce mozzarella",
    recipeSites: "klassisk",
    description: "Hjemmebagt pizza med Mutti pizzasauce, mozzarella og toppings.",
    ingredients: [
      { name: "Pizzadej (færdig)", qty: "2 pk", rema: "økologisk pizzadej", price: 30, øko: true, butik: "mejeri" },
      { name: "Mutti pizzasauce", qty: "1 dåse", rema: "mutti pizzasauce", price: 18, butik: "kolonial" },
      { name: "Mozzarella (revet)", qty: "300 g", rema: "økologisk revet mozzarella", price: 42, øko: true, butik: "mejeri" },
      { name: "Oliven", qty: "1 glas", rema: "oliven", price: 15, butik: "kolonial" },
      { name: "Champignon", qty: "150 g", rema: "økologiske champignon", price: 15, øko: true, butik: "frugt og grønt" },
      { name: "Rucola", qty: "75 g", rema: "økologisk rucola", price: 15, øko: true, butik: "frugt og grønt" },
      { name: "Oregano", qty: "1 tsk", rema: "oregano", price: 0, butik: "kolonial" },
    ],
    steps: [
      "Tænd ovnen 230°C (varmluft hvis muligt).",
      "Rul pizzadej ud på bagepapir. Smør Mutti-saucen på.",
      "Drys mozzarella på. Top med champignon og oliven.",
      "Bag 10-12 min til bunden er sprød og osten gylden.",
      "Drys rucola og oregano over efter bagning.",
    ],
    tip: "Mutti er en af de få pizzasaucer med rigtig italiensk smag.",
  },
  {
    id: 101, name: "Pasta bolognese", category: "favorit",
    time: 30, servings: 4, emoji: "🍝", canStretch: true,
    recipeQuery: "pasta bolognese hakket oksekød",
    recipeSites: "klassisk",
    description: "Klassisk pastaret med hakket oksekød, tomat og parmesan.",
    ingredients: [
      { name: "Hakket okse 8-12%", qty: "500 g", rema: "hakket okse 8-12%", price: 55, butik: "kød og fisk" },
      { name: "Spaghetti", qty: "400 g", rema: "økologisk spaghetti", price: 14, øko: true, butik: "kolonial" },
      { name: "Hakkede tomater", qty: "2 dåser", rema: "økologiske hakkede tomater", price: 16, øko: true, butik: "kolonial" },
      { name: "Tomatpuré", qty: "1 tube", rema: "økologisk tomatpuré", price: 12, øko: true, butik: "kolonial" },
      { name: "Gulerødder", qty: "2 stk", rema: "økologiske gulerødder", price: 5, øko: true, butik: "frugt og grønt" },
      { name: "Løg", qty: "1 stk", rema: "økologiske løg", price: 4, øko: true, butik: "frugt og grønt" },
      { name: "Hvidløg", qty: "3 fed", rema: "økologisk hvidløg", price: 5, øko: true, butik: "frugt og grønt" },
      { name: "Økologisk parmesan", qty: "50 g", rema: "økologisk parmesan", price: 22, øko: true, butik: "mejeri" },
      { name: "Oregano", qty: "2 tsk", rema: "oregano", price: 0, butik: "kolonial" },
    ],
    steps: [
      "Hak løg, hvidløg, gulerødder fint. Svits i gryde 5 min.",
      "Tilsæt hakkekød, brun det. Tilsæt tomatpuré, steg 1 min.",
      "Hæld tomater i, krydr med oregano, salt, peber. Simre 20 min.",
      "Kog pasta. Server med sauce og revet parmesan.",
    ],
    tip: "Når denne strækkes, laver du kun saucen i dobbelt portion. Kog frisk pasta dag 2.",
  },
  {
    id: 102, name: "Bagt laks med kartofler og asparges", category: "favorit",
    time: 35, servings: 4, emoji: "🐟", canStretch: false,
    recipeQuery: "bagt lakseside kartofler grønne asparges",
    recipeSites: "fisk",
    description: "Hel lakseside bagt i ovn med kartofler og grønne asparges.",
    ingredients: [
      { name: "Lakseside", qty: "800 g", rema: "lakseside", price: 120, butik: "kød og fisk" },
      { name: "Kartofler", qty: "700 g", rema: "økologiske kartofler", price: 18, øko: true, butik: "frugt og grønt" },
      { name: "Grønne asparges", qty: "500 g", rema: "økologiske grønne asparges", price: 40, øko: true, butik: "frugt og grønt" },
      { name: "Citron", qty: "1 stk", rema: "økologisk citron", price: 5, øko: true, butik: "frugt og grønt" },
      { name: "Hvidløg", qty: "3 fed", rema: "økologisk hvidløg", price: 5, øko: true, butik: "frugt og grønt" },
      { name: "Dild", qty: "1 bdt", rema: "økologisk dild", price: 10, øko: true, butik: "frugt og grønt" },
      { name: "Økologisk smør", qty: "30 g", rema: "økologisk smør", price: 10, øko: true, butik: "mejeri" },
    ],
    steps: [
      "Tænd ovnen 200°C. Halver kartofler, vend med olie og salt.",
      "Bag kartofler 20 min. Tilsæt asparges, bag 10 min mere.",
      "Læg laks på pladen de sidste 12-15 min.",
      "Dryp med citronsaft, top med smør og dild.",
    ],
  },
  {
    id: 103, name: "Rugbrødsmadder (pålægsaften)", category: "favorit",
    time: 15, servings: 4, emoji: "🥪", canStretch: false,
    recipeQuery: "smørrebrød pålæg rugbrød",
    recipeSites: "klassisk",
    description: "Klassiske smørrebrød med pålæg - nem og hyggelig aften.",
    ingredients: [
      { name: "Rugbrød", qty: "1 stk", rema: "økologisk rugbrød", price: 22, øko: true, butik: "brød og bageri" },
      { name: "Økologisk smør", qty: "100 g", rema: "økologisk smør", price: 18, øko: true, butik: "mejeri" },
      { name: "Hamburgerryg", qty: "200 g", rema: "økologisk hamburgerryg", price: 40, øko: true, butik: "kød og fisk" },
      { name: "Leverpostej", qty: "200 g", rema: "økologisk leverpostej", price: 22, øko: true, butik: "kød og fisk" },
      { name: "Makrel i tomat", qty: "1 dåse", rema: "makrel i tomat", price: 15, butik: "kolonial" },
      { name: "Æg", qty: "4 stk", rema: "økologiske æg", price: 14, øko: true, butik: "mejeri" },
      { name: "Agurk", qty: "1 stk", rema: "økologisk agurk", price: 12, øko: true, butik: "frugt og grønt" },
      { name: "Tomat", qty: "2 stk", rema: "økologiske tomater", price: 14, øko: true, butik: "frugt og grønt" },
      { name: "Karse", qty: "1 bakke", rema: "økologisk karse", price: 10, øko: true, butik: "frugt og grønt" },
      { name: "Remoulade", qty: "1 glas", rema: "økologisk remoulade", price: 18, øko: true, butik: "kolonial" },
    ],
    steps: [
      "Hårdkog æg (8 min) og pil dem. Skær i skiver.",
      "Skær agurk og tomat i skiver.",
      "Anret alt pålæg og tilbehør på fade.",
      "Hver person bygger egne madder.",
    ],
  },
  {
    id: 104, name: "Hotdogs med det hele", category: "favorit",
    time: 20, servings: 4, emoji: "🌭", canStretch: false,
    recipeQuery: "klassisk dansk hotdog ristede løg remoulade",
    recipeSites: "klassisk",
    description: "Klassiske hotdogs med ristede og bløde løg, agurkesalat.",
    ingredients: [
      { name: "Hotdogpølser", qty: "8 stk", rema: "økologiske pølser", price: 48, øko: true, butik: "kød og fisk" },
      { name: "Hotdogbrød", qty: "8 stk", rema: "hotdogbrød", price: 20, butik: "brød og bageri" },
      { name: "Ristede løg", qty: "1 pk", rema: "ristede løg", price: 18, butik: "kolonial" },
      { name: "Rødløg", qty: "2 stk", rema: "økologiske rødløg", price: 6, øko: true, butik: "frugt og grønt" },
      { name: "Agurkesalat", qty: "1 glas", rema: "agurkesalat", price: 15, butik: "kolonial" },
      { name: "Remoulade", qty: "1 glas", rema: "økologisk remoulade", price: 18, øko: true, butik: "kolonial" },
      { name: "Ketchup", qty: "1 fl.", rema: "økologisk ketchup", price: 20, øko: true, butik: "kolonial" },
      { name: "Sennep", qty: "1 tube", rema: "økologisk sennep", price: 15, øko: true, butik: "kolonial" },
    ],
    steps: [
      "Kog pølserne 8-10 min ved svag varme.",
      "Varm hotdogbrød i ovn eller brødrister.",
      "Snit rødløg fint.",
      "Hver serverer sig selv.",
    ],
  },
  {
    id: 105, name: "Hønsekødsuppe med brød", category: "favorit",
    time: 40, servings: 4, emoji: "🍲", canStretch: true,
    recipeQuery: "hønsekødsuppe melboller kødboller klassisk",
    recipeSites: "klassisk",
    description: "Klassisk dansk suppe med kylling, grøntsager og bouillon.",
    ingredients: [
      { name: "Økologisk kyllingebryst", qty: "500 g", rema: "økologisk kyllingebryst", price: 75, øko: true, butik: "kød og fisk" },
      { name: "Gulerødder", qty: "4 stk", rema: "økologiske gulerødder", price: 10, øko: true, butik: "frugt og grønt" },
      { name: "Porre", qty: "2 stk", rema: "økologisk porre", price: 14, øko: true, butik: "frugt og grønt" },
      { name: "Selleri", qty: "1/4 stk", rema: "økologisk selleri", price: 10, øko: true, butik: "frugt og grønt" },
      { name: "Persillerødder", qty: "2 stk", rema: "økologiske persillerødder", price: 12, øko: true, butik: "frugt og grønt" },
      { name: "Kyllingebouillon", qty: "2 terninger", rema: "økologisk hønsebouillon", price: 8, øko: true, butik: "kolonial" },
      { name: "Melboller (færdige)", qty: "1 pk", rema: "melboller", price: 18, butik: "frost" },
      { name: "Kødboller (færdige)", qty: "1 pk", rema: "kødboller til suppe", price: 25, butik: "frost" },
      { name: "Persille", qty: "1 bdt", rema: "økologisk persille", price: 10, øko: true, butik: "frugt og grønt" },
      { name: "Flutes", qty: "1 stk", rema: "økologisk flute", price: 15, øko: true, butik: "brød og bageri" },
    ],
    steps: [
      "Skær kylling i tern. Skær rodfrugter og porre i mundrette bidder.",
      "Kog 1,5 l vand med bouillon. Tilsæt kylling og grøntsager.",
      "Simre 20 min. Tilsæt melboller og kødboller de sidste 5 min.",
      "Drys persille over. Server med flutes.",
    ],
    tip: "Smagen trækker fint natten over. Varm forsigtigt op - lad ikke koge.",
  },
  {
    id: 106, name: "Frikadeller med kartofler og sauce", category: "favorit",
    time: 40, servings: 4, emoji: "🍖", canStretch: true, evenWeekOnly: true,
    recipeQuery: "klassisk danske frikadeller brun sauce",
    recipeSites: "klassisk",
    description: "Klassiske danske frikadeller med kartofler og brun sauce.",
    ingredients: [
      { name: "Hakket svin & kalv (øko)", qty: "600 g", rema: "økologisk hakket svin og kalv", price: 80, øko: true, butik: "kød og fisk" },
      { name: "Økologiske æg", qty: "1 stk", rema: "økologiske æg", price: 4, øko: true, butik: "mejeri" },
      { name: "Økologisk sødmælk", qty: "1,5 dl", rema: "økologisk sødmælk", price: 8, øko: true, butik: "mejeri" },
      { name: "Rasp", qty: "50 g", rema: "rasp", price: 8, butik: "kolonial" },
      { name: "Løg", qty: "1 stk", rema: "økologiske løg", price: 4, øko: true, butik: "frugt og grønt" },
      { name: "Kartofler", qty: "800 g", rema: "økologiske kartofler", price: 20, øko: true, butik: "frugt og grønt" },
      { name: "Brun sauce (pose)", qty: "1 pose", rema: "brun sauce", price: 12, butik: "kolonial" },
      { name: "Agurkesalat", qty: "1 glas", rema: "agurkesalat", price: 15, butik: "kolonial" },
      { name: "Rødbeder", qty: "1 glas", rema: "rødbeder", price: 18, butik: "kolonial" },
      { name: "Økologisk smør", qty: "30 g", rema: "økologisk smør", price: 10, øko: true, butik: "mejeri" },
    ],
    steps: [
      "Rør hakket kød med æg, mælk, rasp, revet løg, salt, peber. Hvil 10 min.",
      "Skræl kartofler, kog i saltet vand 15-18 min.",
      "Form frikadeller. Steg i smør 5 min per side.",
      "Lav brun sauce efter anvisning.",
      "Server med kartofler, sauce, agurkesalat og rødbeder.",
    ],
    tip: "Frikadeller smager suverænt dagen efter - kolde på rugbrød eller varmet i saucen.",
  },
  {
    id: 107, name: "Lasagne", category: "favorit",
    time: 40, servings: 4, emoji: "🥘", canStretch: true,
    recipeQuery: "klassisk lasagne bolognese bechamel",
    recipeSites: "klassisk",
    description: "Klassisk italiensk lasagne med kødsauce og bechamel.",
    ingredients: [
      { name: "Hakket okse 8-12%", qty: "500 g", rema: "hakket okse 8-12%", price: 55, butik: "kød og fisk" },
      { name: "Lasagneplader", qty: "1 pk", rema: "lasagneplader", price: 16, butik: "kolonial" },
      { name: "Hakkede tomater", qty: "2 dåser", rema: "økologiske hakkede tomater", price: 16, øko: true, butik: "kolonial" },
      { name: "Tomatpuré", qty: "1 tube", rema: "økologisk tomatpuré", price: 12, øko: true, butik: "kolonial" },
      { name: "Økologisk sødmælk", qty: "5 dl", rema: "økologisk sødmælk", price: 15, øko: true, butik: "mejeri" },
      { name: "Økologisk smør", qty: "40 g", rema: "økologisk smør", price: 12, øko: true, butik: "mejeri" },
      { name: "Hvedemel", qty: "40 g", rema: "hvedemel", price: 5, butik: "kolonial" },
      { name: "Økologisk revet mozzarella", qty: "200 g", rema: "økologisk revet mozzarella", price: 28, øko: true, butik: "mejeri" },
      { name: "Løg", qty: "1 stk", rema: "økologiske løg", price: 4, øko: true, butik: "frugt og grønt" },
      { name: "Hvidløg", qty: "3 fed", rema: "økologisk hvidløg", price: 5, øko: true, butik: "frugt og grønt" },
    ],
    steps: [
      "Kødsauce: svits løg og hvidløg, brun hakket kød. Tilsæt tomatpuré, tomater, krydderier. Simre 15 min.",
      "Bechamel: smelt smør, rør mel i, tilsæt mælk gradvist. Kog sauce tyk.",
      "Lag: kødsauce, plader, bechamel - gentag. Slut med bechamel og mozzarella.",
      "Bag i ovn 200°C i 25-30 min.",
    ],
    tip: "Bag en stor bradepande - smager lige så godt dag 2 med lidt salat.",
  },
  {
    id: 108, name: "Kogte kartofler med dildsauce og laks", category: "favorit",
    time: 25, servings: 4, emoji: "🥔", canStretch: false,
    recipeQuery: "kogt laks dildsauce nye kartofler",
    recipeSites: "fisk",
    description: "Nye kartofler, cremet dildsauce og kogt laks.",
    ingredients: [
      { name: "Laksefileter", qty: "500 g", rema: "laksefileter", price: 75, butik: "kød og fisk" },
      { name: "Kartofler (nye)", qty: "1 kg", rema: "økologiske kartofler", price: 22, øko: true, butik: "frugt og grønt" },
      { name: "Økologisk smør", qty: "50 g", rema: "økologisk smør", price: 14, øko: true, butik: "mejeri" },
      { name: "Hvedemel", qty: "2 spsk", rema: "hvedemel", price: 3, butik: "kolonial" },
      { name: "Økologisk sødmælk", qty: "3 dl", rema: "økologisk sødmælk", price: 10, øko: true, butik: "mejeri" },
      { name: "Dild", qty: "1 bdt", rema: "økologisk dild", price: 10, øko: true, butik: "frugt og grønt" },
      { name: "Citron", qty: "1 stk", rema: "økologisk citron", price: 5, øko: true, butik: "frugt og grønt" },
      { name: "Grønne bønner", qty: "200 g", rema: "økologiske grønne bønner", price: 18, øko: true, butik: "frugt og grønt" },
    ],
    steps: [
      "Skrub kartofler. Kog i saltet vand 15-18 min.",
      "Pochér laks: bring vand til simmer, læg laks i, kog 8-10 min.",
      "Dildsauce: smelt smør, rør mel i, tilsæt mælk. Tilsæt hakket dild, citron, salt.",
      "Kog grønne bønner 3 min. Server alt sammen.",
    ],
  },
  {
    id: 109, name: "Burger med pommes frites", category: "favorit",
    time: 30, servings: 4, emoji: "🍔", canStretch: false,
    recipeQuery: "hjemmelavet burger ovnbagte kartoffelbåde",
    recipeSites: "klassisk",
    description: "Saftige hjemmelavede burgere med ovnbagte kartoffelbåde.",
    ingredients: [
      { name: "Hakket okse 8-12%", qty: "600 g", rema: "hakket okse 8-12%", price: 65, butik: "kød og fisk" },
      { name: "Burgerboller", qty: "4 stk", rema: "økologiske burgerboller", price: 22, øko: true, butik: "brød og bageri" },
      { name: "Kartofler", qty: "800 g", rema: "økologiske kartofler", price: 20, øko: true, butik: "frugt og grønt" },
      { name: "Cheddar skiver", qty: "1 pk", rema: "økologisk cheddar", price: 28, øko: true, butik: "mejeri" },
      { name: "Tomat", qty: "2 stk", rema: "økologiske tomater", price: 12, øko: true, butik: "frugt og grønt" },
      { name: "Salat (icebergsalat)", qty: "1 stk", rema: "økologisk icebergsalat", price: 15, øko: true, butik: "frugt og grønt" },
      { name: "Rødløg", qty: "1 stk", rema: "økologiske rødløg", price: 4, øko: true, butik: "frugt og grønt" },
      { name: "Burgerdressing/Mayonaise", qty: "1 glas", rema: "økologisk mayonaise", price: 22, øko: true, butik: "kolonial" },
      { name: "Ketchup", qty: "1 fl.", rema: "økologisk ketchup", price: 20, øko: true, butik: "kolonial" },
    ],
    steps: [
      "Tænd ovnen 220°C. Skær kartofler i både, vend med olie og salt. Bag 25-30 min.",
      "Form bøffer af hakket kød, krydr.",
      "Steg bøffer 3-4 min per side. Læg cheddar på de sidste 30 sek.",
      "Varm boller kort. Byg burgere.",
    ],
  },
  {
    id: 110, name: "Kyllingeoverlår med sprødt skind og fritter", category: "favorit",
    time: 40, servings: 4, emoji: "🍗", canStretch: false,
    recipeQuery: "sprøde kyllingeoverlår ovn fritter",
    recipeSites: "klassisk",
    description: "Saftige kyllingeoverlår bagt med sprødt skind og hjemmelavede pommes frites.",
    ingredients: [
      { name: "Økologiske kyllingeoverlår", qty: "1,2 kg", rema: "økologiske kyllingeoverlår", price: 85, øko: true, butik: "kød og fisk" },
      { name: "Kartofler (faste)", qty: "1 kg", rema: "økologiske kartofler", price: 22, øko: true, butik: "frugt og grønt" },
      { name: "Hvidløg", qty: "4 fed", rema: "økologisk hvidløg", price: 5, øko: true, butik: "frugt og grønt" },
      { name: "Citron", qty: "1 stk", rema: "økologisk citron", price: 5, øko: true, butik: "frugt og grønt" },
      { name: "Paprika (røget)", qty: "1 tsk", rema: "røget paprika", price: 0, butik: "kolonial" },
      { name: "Timian (tørret)", qty: "1 tsk", rema: "timian", price: 0, butik: "kolonial" },
      { name: "Salat (blandet)", qty: "1 pose", rema: "økologisk blandet salat", price: 18, øko: true, butik: "frugt og grønt" },
      { name: "Cherrytomater", qty: "250 g", rema: "økologiske cherrytomater", price: 20, øko: true, butik: "frugt og grønt" },
      { name: "Agurk", qty: "1 stk", rema: "økologisk agurk", price: 12, øko: true, butik: "frugt og grønt" },
      { name: "Mayonaise", qty: "1 glas", rema: "økologisk mayonaise", price: 22, øko: true, butik: "kolonial" },
      { name: "Ketchup", qty: "1 fl.", rema: "økologisk ketchup", price: 20, øko: true, butik: "kolonial" },
    ],
    steps: [
      "Tænd ovnen 220°C. Tør overlårene grundigt af med køkkenrulle (tørt skind = sprødt skind).",
      "Gnid skindet med olie, salt, paprika, timian, peber. Læg med skindet opad i et fad.",
      "Skær kartofler i både. Vend med olie og salt. Fordel på bageplade.",
      "Bag kylling og fritter sammen i 30-35 min til skindet er sprødt og gyldent.",
      "Dryp citron over kyllingen. Lav hurtig salat med cherrytomater og agurk.",
      "Server med mayo og ketchup til fritterne.",
    ],
    tip: "Nøglen til sprødt skind: tør overlårene grundigt før de krydres, og vend dem IKKE undervejs.",
  },
  {
    id: 111, name: "Pita med blandet fyld", category: "favorit",
    time: 25, servings: 4, emoji: "🫓", canStretch: false,
    recipeQuery: "pitabrød fyld hjemmelavet",
    recipeSites: "klassisk",
    description: "Varme pitabrød med hvad end køleskabet byder på - fleksibel og nem aften.",
    ingredients: [
      { name: "Pitabrød", qty: "8 stk", rema: "økologiske pitabrød", price: 28, øko: true, butik: "brød og bageri" },
      { name: "Økologisk kyllingebryst", qty: "400 g", rema: "økologisk kyllingebryst", price: 60, øko: true, butik: "kød og fisk" },
      { name: "Økologisk græsk yoghurt", qty: "400 g", rema: "økologisk græsk yoghurt", price: 24, øko: true, butik: "mejeri" },
      { name: "Økologisk fetaost", qty: "150 g", rema: "økologisk fetaost", price: 20, øko: true, butik: "mejeri" },
      { name: "Salat (blandet)", qty: "1 pose", rema: "økologisk blandet salat", price: 18, øko: true, butik: "frugt og grønt" },
      { name: "Cherrytomater", qty: "250 g", rema: "økologiske cherrytomater", price: 20, øko: true, butik: "frugt og grønt" },
      { name: "Agurk", qty: "1 stk", rema: "økologisk agurk", price: 12, øko: true, butik: "frugt og grønt" },
      { name: "Rødløg", qty: "1 stk", rema: "økologiske rødløg", price: 4, øko: true, butik: "frugt og grønt" },
      { name: "Hvidløg", qty: "2 fed", rema: "økologisk hvidløg", price: 5, øko: true, butik: "frugt og grønt" },
      { name: "Citron", qty: "1 stk", rema: "økologisk citron", price: 5, øko: true, butik: "frugt og grønt" },
      { name: "Spidskommen", qty: "1 tsk", rema: "spidskommen", price: 0, butik: "kolonial" },
      { name: "Paprika (røget)", qty: "1 tsk", rema: "røget paprika", price: 0, butik: "kolonial" },
      { name: "Hummus", qty: "1 bæger", rema: "økologisk hummus", price: 25, øko: true, butik: "mejeri" },
    ],
    steps: [
      "Skær kylling i strimler. Krydr med spidskommen, paprika, salt, peber, olie.",
      "Steg kylling på pande ved høj varme 5-6 min til gyldenbrune.",
      "Rør yoghurt-dressing: yoghurt, presset hvidløg, citronsaft, salt.",
      "Skær agurk, rødløg og cherrytomater. Snit salat.",
      "Varm pitabrød i ovn ved 200°C i 3-4 min eller i brødrister.",
      "Anret alt på bordet så hver person fylder sin egen pita: hummus, kylling, grønt, feta, yoghurtdressing.",
    ],
    tip: "Rester fra tidligere på ugen (kylling, grøntsager, feta) er perfekte i pita. Spring kyllingen over og tilføj falafel eller rester hvis du har dem.",
  },
];

export const BUTIK_ORDER = ['frugt og grønt', 'brød og bageri', 'mejeri', 'kød og fisk', 'frost', 'kolonial'];
export const BUTIK_EMOJI = {
  'frugt og grønt': '🥬',
  'brød og bageri': '🥖',
  'mejeri': '🥛',
  'kød og fisk': '🥩',
  'frost': '❄️',
  'kolonial': '🥫',
};

const EXPENSIVE_ITEMS = ['laks', 'kylling', 'okse', 'svin', 'bacon', 'frikadeller', 'pølser', 'mørbrad', 'medaljon', 'hamburgerryg'];

export function shouldCheckOffers(itemName) {
  const lower = itemName.toLowerCase();
  return EXPENSIVE_ITEMS.some(k => lower.includes(k));
}

export function etilbudsavisLink(query) {
  return `https://etilbudsavis.dk/search?q=${encodeURIComponent(query)}`;
}

// =========================================================
// PLAN GENERATION MED STRETCH-LOGIK
// =========================================================

export function generateWeekPlan(weekNumber) {
  const isEvenWeek = weekNumber % 2 === 0;
  
  // Alle favoritter i fast rækkefølge (sorteret efter id)
  const allFavorites = RECIPES.filter(r => r.category === 'favorit').sort((a, b) => a.id - b.id);
  
  // Ugens favorit vælges ud fra ugenummer modulo antal favoritter
  // Hvis den valgte favorit er evenWeekOnly og det er ulige uge, find næste gyldige
  let favoriteIndex = (weekNumber - 1) % allFavorites.length;
  let weekFavorite = allFavorites[favoriteIndex];
  let attempts = 0;
  while (weekFavorite.evenWeekOnly && !isEvenWeek && attempts < allFavorites.length) {
    favoriteIndex = (favoriteIndex + 1) % allFavorites.length;
    weekFavorite = allFavorites[favoriteIndex];
    attempts++;
  }
  
  const nonFavorites = RECIPES.filter(r => r.category !== 'favorit');
  const shuffled = [...nonFavorites].sort(() => Math.random() - 0.5);
  
  const recipePool = [weekFavorite, ...shuffled.slice(0, 6)];
  const finalPool = [...recipePool].sort(() => Math.random() - 0.5);
  
  const stretchable = finalPool.filter(r => r.canStretch);
  const stretchCount = stretchable.length >= 2 && Math.random() > 0.4 ? 2 : 1;
  const stretchRecipes = stretchable.slice(0, Math.min(stretchCount, stretchable.length));
  const stretchIds = new Set(stretchRecipes.map(r => r.id));
  
  const cookingDays = 7 - stretchRecipes.length;
  const uniqueRecipes = [];
  
  uniqueRecipes.push(weekFavorite);
  stretchRecipes.forEach(r => {
    if (!uniqueRecipes.some(u => u.id === r.id)) {
      uniqueRecipes.push(r);
    }
  });
  
  const remaining = shuffled.filter(r => !uniqueRecipes.some(u => u.id === r.id));
  while (uniqueRecipes.length < cookingDays && remaining.length > 0) {
    uniqueRecipes.push(remaining.shift());
  }
  
  const meals = [];
  uniqueRecipes.forEach(recipe => {
    if (stretchIds.has(recipe.id)) {
      meals.push({ recipe, isLeftover: false });
      meals.push({ recipe, isLeftover: true });
    } else {
      meals.push({ recipe, isLeftover: false });
    }
  });
  
  while (meals.length < 7 && remaining.length > 0) {
    meals.push({ recipe: remaining.shift(), isLeftover: false });
  }
  while (meals.length > 7) {
    meals.pop();
  }
  
  return shuffleKeepingStretchPairs(meals);
}

function shuffleKeepingStretchPairs(meals) {
  const groups = [];
  let i = 0;
  while (i < meals.length) {
    if (i + 1 < meals.length && 
        meals[i].recipe.id === meals[i + 1].recipe.id && 
        !meals[i].isLeftover && 
        meals[i + 1].isLeftover) {
      groups.push([meals[i], meals[i + 1]]);
      i += 2;
    } else {
      groups.push([meals[i]]);
      i += 1;
    }
  }
  groups.sort(() => Math.random() - 0.5);
  return groups.flat();
}

// =========================================================
// INDKØBSLISTE
// =========================================================

export function buildShoppingList(weekPlan) {
  const days = ['Mandag', 'Tirsdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lørdag', 'Søndag'];
  const itemMap = new Map();
  
  weekPlan.forEach((meal, dayIdx) => {
    const { recipe, isLeftover } = meal;
    
    if (isLeftover) {
      recipe.ingredients.forEach(ing => {
        const key = ing.name.toLowerCase();
        if (itemMap.has(key)) {
          itemMap.get(key).recipes.push(`${days[dayIdx]} (rester)`);
        }
      });
      return;
    }
    
    const isStretch = weekPlan.some(m => m.recipe.id === recipe.id && m.isLeftover);
    
    recipe.ingredients.forEach(ing => {
      const key = ing.name.toLowerCase();
      
      if (itemMap.has(key)) {
        const existing = itemMap.get(key);
        existing.recipes.push(days[dayIdx]);
        if (isStretch) {
          existing.price += ing.price;
          existing.doubled = true;
        }
      } else {
        itemMap.set(key, {
          name: ing.name,
          qty: isStretch ? doubleQuantity(ing.qty) : ing.qty,
          price: isStretch ? ing.price * 2 : ing.price,
          rema: ing.rema,
          øko: ing.øko || false,
          butik: ing.butik || 'kolonial',
          recipes: [days[dayIdx]],
          checkOffer: shouldCheckOffers(ing.name),
          doubled: isStretch,
        });
      }
    });
  });
  
  const list = Array.from(itemMap.values()).sort((a, b) => {
    const orderA = BUTIK_ORDER.indexOf(a.butik);
    const orderB = BUTIK_ORDER.indexOf(b.butik);
    if (orderA !== orderB) return orderA - orderB;
    return a.name.localeCompare(b.name, 'da');
  });
  
  const total = list.reduce((sum, item) => sum + item.price, 0);
  return { list, total };
}

function doubleQuantity(qty) {
  const match = qty.match(/^([\d,.]+)\s*(.*)$/);
  if (!match) return qty + ' ×2';
  
  const num = parseFloat(match[1].replace(',', '.'));
  const unit = match[2];
  
  if (isNaN(num)) return qty + ' ×2';
  
  const doubled = num * 2;
  const formatted = Number.isInteger(doubled) ? doubled.toString() : doubled.toFixed(1).replace('.', ',');
  return `${formatted} ${unit}`.trim();
}
