const DSL_COLONIZER_DATA = {
  "budget": 8,
  "founders": 6,
  "years": 8,
  "thresholds": {
    "population": 4,
    "recruitment": 1,
    "patch": 2,
    "impact": 0.12
  },
  "defaults": {
    "reproduction": 1.55,
    "dispersal": 0.11,
    "moisture": 0.5,
    "defense": 0.3,
    "breadth": 0.55,
    "overlap": 0.5
  },
  "traits": [
    {
      "id": "reproduction",
      "title": "Rozmnožování",
      "options": [
        {
          "id": "slow",
          "label": "Méně potomků",
          "cost": 0,
          "effects": {
            "reproduction": -0.5
          },
          "note": "Méně nových jedinců, menší modelové náklady na rozmnožování."
        },
        {
          "id": "medium",
          "label": "Střední počet potomků",
          "cost": 1,
          "effects": {},
          "note": "Vyvážená strategie."
        },
        {
          "id": "fast",
          "label": "Mnoho potomků",
          "cost": 3,
          "effects": {
            "reproduction": 1.5
          },
          "note": "Více potomků, ale větší náklady na přežití dospělců."
        }
      ]
    },
    {
      "id": "dispersal",
      "title": "Šíření potomstva",
      "options": [
        {
          "id": "near",
          "label": "Převážně blízko rodiče",
          "cost": 0,
          "effects": {
            "dispersal": -0.08
          },
          "note": "Menší ztráty z původní lokality."
        },
        {
          "id": "medium",
          "label": "Občas do okolí",
          "cost": 1,
          "effects": {},
          "note": "Část potomstva se dostává jinam."
        },
        {
          "id": "far",
          "label": "Časté šíření",
          "cost": 3,
          "effects": {
            "dispersal": 0.26
          },
          "note": "Vyšší šance obsadit další plochy, ale odchod z původní plochy."
        }
      ]
    },
    {
      "id": "moisture",
      "title": "Preference vlhkosti",
      "options": [
        {
          "id": "dry",
          "label": "Spíše sucho",
          "cost": 1,
          "effects": {
            "moisture": -0.35
          },
          "note": "Výhoda v suchém prostředí, nevýhoda ve vlhku."
        },
        {
          "id": "medium",
          "label": "Střední vlhkost",
          "cost": 1,
          "effects": {},
          "note": "Nejlépe ve středně vlhkém prostředí."
        },
        {
          "id": "wet",
          "label": "Spíše vlhko",
          "cost": 1,
          "effects": {
            "moisture": 0.35
          },
          "note": "Výhoda ve vlhkém prostředí, nevýhoda v suchu."
        }
      ]
    },
    {
      "id": "defense",
      "title": "Odolnost vůči konzumentům",
      "options": [
        {
          "id": "low",
          "label": "Slabá",
          "cost": 0,
          "effects": {
            "defense": -0.2
          },
          "note": "Vyšší ztráty působením přirozených nepřátel."
        },
        {
          "id": "medium",
          "label": "Střední",
          "cost": 1,
          "effects": {},
          "note": "Střední modelová odolnost."
        },
        {
          "id": "high",
          "label": "Silná",
          "cost": 3,
          "effects": {
            "defense": 0.55,
            "reproduction": -0.2
          },
          "note": "Méně ztrát, ale část zdrojů je věnována obraně."
        }
      ]
    },
    {
      "id": "resources",
      "title": "Využívání zdrojů",
      "options": [
        {
          "id": "narrow",
          "label": "Úzké nároky, malý překryv",
          "cost": 0,
          "effects": {
            "breadth": -0.2,
            "overlap": -0.35
          },
          "note": "Méně využitelných zdrojů, menší konkurence s původním společenstvem."
        },
        {
          "id": "medium",
          "label": "Střední překryv",
          "cost": 1,
          "effects": {},
          "note": "Část zdrojů je sdílená."
        },
        {
          "id": "broad",
          "label": "Široké využití, velký překryv",
          "cost": 3,
          "effects": {
            "breadth": 0.35,
            "overlap": 0.35
          },
          "note": "Více využitelných zdrojů, vyšší potenciál konkurence."
        }
      ]
    }
  ],
  "habitats": [
    {
      "id": "yard",
      "title": "Suché rumiště",
      "moisture": 0.15,
      "resource": 0.85,
      "enemies": 0.25,
      "patches": [
        {
          "name": "Rumiště",
          "capacity": 55,
          "native": 28
        },
        {
          "name": "Okraj cesty",
          "capacity": 32,
          "native": 23
        },
        {
          "name": "Prázdná parcela",
          "capacity": 45,
          "native": 25
        },
        {
          "name": "Oddělený záhon",
          "capacity": 28,
          "native": 26
        }
      ],
      "links": [
        [
          0,
          1,
          0.9
        ],
        [
          0,
          2,
          0.75
        ],
        [
          1,
          3,
          0.18
        ],
        [
          2,
          3,
          0.2
        ]
      ],
      "note": "Narušené, osluněné stanoviště s modelově menším tlakem konzumentů."
    },
    {
      "id": "park",
      "title": "Městský park",
      "moisture": 0.5,
      "resource": 0.75,
      "enemies": 0.55,
      "patches": [
        {
          "name": "Trávník",
          "capacity": 50,
          "native": 44
        },
        {
          "name": "Okraj keřů",
          "capacity": 42,
          "native": 38
        },
        {
          "name": "Louka",
          "capacity": 55,
          "native": 48
        },
        {
          "name": "Za silnicí",
          "capacity": 35,
          "native": 30
        }
      ],
      "links": [
        [
          0,
          1,
          0.8
        ],
        [
          0,
          2,
          0.7
        ],
        [
          1,
          3,
          0.15
        ],
        [
          2,
          3,
          0.15
        ]
      ],
      "note": "Pestrá mozaika s vyšším zastoupením původních rostlin."
    },
    {
      "id": "pond",
      "title": "Vlhký břeh",
      "moisture": 0.85,
      "resource": 0.9,
      "enemies": 0.4,
      "patches": [
        {
          "name": "Břeh",
          "capacity": 58,
          "native": 38
        },
        {
          "name": "Příkop",
          "capacity": 46,
          "native": 32
        },
        {
          "name": "Mokrá louka",
          "capacity": 60,
          "native": 45
        },
        {
          "name": "Izolovaná tůň",
          "capacity": 38,
          "native": 29
        }
      ],
      "links": [
        [
          0,
          1,
          0.85
        ],
        [
          0,
          2,
          0.85
        ],
        [
          1,
          3,
          0.25
        ],
        [
          2,
          3,
          0.28
        ]
      ],
      "note": "Vlhké stanoviště, propojené pásy vegetace."
    }
  ]
};
