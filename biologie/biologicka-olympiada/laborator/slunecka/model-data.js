/* Qualitative traits informed by literature; numerical coefficients are illustrative except conditional encounter win fractions, not population mortality. */
const DSL_LADYBIRD_MODEL = {
  "resources": [
    65,
    65
  ],
  "alternative": 20,
  "regeneration": 0.85,
  "igp": true,
  "shelter": true,
  "encounterScale": 25,
  "igpStrength": 0.65,
  "interactions": [
    {
      "pred": 2,
      "prey": 1,
      "success": 0.86
    },
    {
      "pred": 2,
      "prey": 0,
      "success": 0.44
    }
  ],
  "species": [
    {
      "id": "seven",
      "name": "Slunéčko sedmitečné",
      "latin": "Coccinella septempunctata",
      "preferences": [
        0.8,
        0.2
      ],
      "adultNeed": 1,
      "larvalNeed": 0.7,
      "efficiency": 1,
      "fecundity": 1.55,
      "adultSurvival": 0.76,
      "larvaSurvival": 0.72,
      "maturation": 0.58,
      "winter": 0.65,
      "shelterBonus": 0,
      "altFraction": 0.08,
      "altQuality": 0.25,
      "color": "#42804a",
      "dash": "",
      "note": "Častěji bylinné patro; preference není výhradní.",
      "initial": 20
    },
    {
      "id": "two",
      "name": "Slunéčko dvoutečné",
      "latin": "Adalia bipunctata",
      "preferences": [
        0.2,
        0.8
      ],
      "adultNeed": 0.8,
      "larvalNeed": 0.55,
      "efficiency": 1,
      "fecundity": 1.65,
      "adultSurvival": 0.76,
      "larvaSurvival": 0.72,
      "maturation": 0.58,
      "winter": 0.65,
      "shelterBonus": 0,
      "altFraction": 0.08,
      "altQuality": 0.25,
      "color": "#287da1",
      "dash": "8 4",
      "note": "Častěji stromy a keře; může využívat i byliny.",
      "initial": 20
    },
    {
      "id": "east",
      "name": "Slunéčko východní",
      "latin": "Harmonia axyridis",
      "preferences": [
        0.35,
        0.65
      ],
      "adultNeed": 1.1,
      "larvalNeed": 0.8,
      "efficiency": 1.1,
      "fecundity": 1.85,
      "adultSurvival": 0.76,
      "larvaSurvival": 0.72,
      "maturation": 0.58,
      "winter": 0.65,
      "shelterBonus": 0.13,
      "altFraction": 0.35,
      "altQuality": 0.45,
      "color": "#c36b3c",
      "dash": "3 4",
      "note": "Generalista; může využívat alternativní potravu.",
      "initial": 10
    }
  ]
};
