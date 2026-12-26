/* Didactic presets; independent of the model equations. */
const DSL_COLONIZER_MISSIONS = [
  {
    "id": "home",
    "title": "Nový domov",
    "icon": "sprout",
    "brief": "Proč se některé druhy neuchytí?",
    "question": "Jak se změní uchycení při jiné investici do rozmnožování?",
    "habitat": "park",
    "a": {
      "reproduction": "slow"
    },
    "b": {
      "reproduction": "fast"
    },
    "labels": [
      "Méně potomků",
      "Mnoho potomků"
    ]
  },
  {
    "id": "water",
    "title": "Na správném místě",
    "icon": "drop",
    "brief": "Stejný druh v suchu a vlhku.",
    "question": "Jak se změní osud stejné rostliny v jiném prostředí? Stanoviště se liší více podmínkami, ne pouze vlhkostí.",
    "habitat": "yard",
    "other": "pond",
    "a": {
      "moisture": "dry"
    },
    "b": {
      "moisture": "dry"
    },
    "labels": [
      "Suché rumiště",
      "Vlhký břeh"
    ]
  },
  {
    "id": "enemies",
    "title": "Příliš mnoho nepřátel",
    "icon": "shield",
    "brief": "Cena obrany před konzumenty.",
    "question": "Jak se projeví investice do obrany a její náklady na rozmnožování?",
    "habitat": "park",
    "a": {
      "defense": "low"
    },
    "b": {
      "defense": "high"
    },
    "labels": [
      "Slabá obrana",
      "Silná obrana"
    ]
  },
  {
    "id": "roads",
    "title": "Město plné překážek",
    "icon": "route",
    "brief": "Dostanou se potomci i za silnici?",
    "question": "Porovnej šíření potomstva ve stejné krajině. Propojenost ploch zůstává stejná; mění se schopnost šíření.",
    "habitat": "yard",
    "a": {
      "reproduction": "fast",
      "moisture": "dry",
      "defense": "low",
      "resources": "narrow",
      "dispersal": "near"
    },
    "b": {
      "reproduction": "fast",
      "moisture": "dry",
      "defense": "low",
      "resources": "narrow",
      "dispersal": "far"
    },
    "labels": [
      "Potomci blízko",
      "Časté šíření"
    ]
  },
  {
    "id": "resources",
    "title": "Souboj o zdroje",
    "icon": "leaf",
    "brief": "Když se ekologické niky překrývají.",
    "question": "Jak ovlivní využívání zdrojů početnost a původní vegetaci?",
    "habitat": "yard",
    "a": {
      "resources": "narrow"
    },
    "b": {
      "resources": "broad"
    },
    "labels": [
      "Úzké nároky",
      "Široké využití"
    ]
  },
  {
    "id": "detective",
    "title": "Kolonizátor, nebo invazní druh?",
    "icon": "search",
    "brief": "Uchycení, šíření a dopad nejsou totéž.",
    "question": "Porovnej případy a rozhodni, zda je doloženo ohrožení. Samotné šíření nestačí.",
    "habitat": "yard",
    "a": {
      "reproduction": "slow",
      "moisture": "dry",
      "defense": "low",
      "resources": "broad"
    },
    "b": {
      "reproduction": "medium",
      "moisture": "dry",
      "defense": "low",
      "resources": "broad"
    },
    "labels": [
      "Případ A",
      "Případ B"
    ]
  },
  {
    "id": "free",
    "title": "Volná laboratoř",
    "icon": "flask",
    "brief": "Vlastní otázka, vlastní experiment.",
    "question": "Co se stane, když změníš jednu vybranou vlastnost?",
    "habitat": "park",
    "a": {},
    "b": {},
    "labels": [
      "Výchozí rostlina",
      "Výchozí rostlina"
    ]
  }
];
