/* Mission presets: didactic configurations, not measured data. A/B differ in one ecological factor. */
const DSL_LADYBIRD_MISSIONS = [
  {
    "id": "alone",
    "title": "Život o samotě",
    "icon": "single",
    "level": "D",
    "brief": "Co omezuje populaci jediného druhu?",
    "story": "V parku žije pouze slunéčko sedmitečné. Zjisti, co se stane, když se o stejné množství mšic dělí více jedinců.",
    "question": "Změní vyšší počáteční početnost vývoj populace při stejných zdrojích?",
    "a": "10 sedmitečných",
    "b": "40 sedmitečných",
    "config": {
      "mode": "D",
      "initial": [
        10,
        0,
        0
      ],
      "resources": [
        40,
        40
      ]
    },
    "variant": {
      "initial": [
        40,
        0,
        0
      ]
    }
  },
  {
    "id": "two",
    "title": "Boj o potravu",
    "icon": "two",
    "level": "D",
    "brief": "Dva druhy, omezené zdroje.",
    "story": "Sedmitečné i dvoutečné využívají mšice. Porovnej dva parky, které se liší pouze množstvím mšic v bylinném patře.",
    "question": "Který druh více ovlivní nedostatek mšic na bylinách?",
    "a": "80 jednotek mšic na bylinách",
    "b": "20 jednotek mšic na bylinách",
    "config": {
      "mode": "D",
      "initial": [
        20,
        20,
        0
      ],
      "resources": [
        80,
        60
      ]
    },
    "variant": {
      "resources": [
        20,
        60
      ]
    }
  },
  {
    "id": "habitat",
    "title": "Rozdělený park",
    "icon": "park",
    "level": "C",
    "brief": "Mohou si druhy rozdělit prostředí?",
    "story": "Dva původní druhy mají odlišné preference. Změň pouze preferenci dvoutečného směrem k bylinnému patru.",
    "question": "Jak se změní konkurence, když oba druhy více využívají stejné patro?",
    "a": "Odlišné preference",
    "b": "Dvoutečné preferuje byliny",
    "config": {
      "mode": "C",
      "initial": [
        20,
        20,
        0
      ],
      "resources": [
        45,
        45
      ],
      "igp": false,
      "shelter": false
    },
    "variant": {
      "preferences": [
        0.8,
        0.8,
        0.35
      ]
    }
  },
  {
    "id": "invasion",
    "title": "Nečekaný vetřelec",
    "icon": "invasion",
    "level": "D",
    "brief": "Co způsobí příchod nového druhu?",
    "story": "V městském parku žijí dvě původní slunéčka. Porovnej vývoj bez slunéčka východního a s ním za jinak stejných podmínek.",
    "question": "Jak přítomnost východního ovlivní vývoj původních populací?",
    "a": "Bez východního",
    "b": "10 jednotek východního",
    "config": {
      "mode": "D",
      "initial": [
        20,
        20,
        0
      ],
      "resources": [
        65,
        65
      ]
    },
    "variant": {
      "initial": [
        20,
        20,
        10
      ]
    }
  },
  {
    "id": "igp",
    "title": "Predátor proti predátorovi",
    "icon": "igp",
    "level": "C",
    "brief": "Odhal vnitrogildovou predaci.",
    "story": "Všechny tři druhy loví mšice. V pokročilém modelu může východní lovit i larvy původních druhů. Izoluj vliv IGP.",
    "question": "Jak se liší vývoj při zapnuté a vypnuté IGP?",
    "a": "IGP vypnutá",
    "b": "IGP zapnutá",
    "config": {
      "mode": "C",
      "initial": [
        20,
        20,
        10
      ],
      "resources": [
        65,
        65
      ],
      "igp": false,
      "shelter": false
    },
    "variant": {
      "igp": true
    }
  },
  {
    "id": "coexistence",
    "title": "Mír v městském parku",
    "icon": "coexist",
    "level": "C",
    "brief": "Najdi podmínky společného přežívání.",
    "story": "Všechny tři druhy sdílejí park. Prozkoumej, zda více potravy v bylinném patře umožní jejich souběžné přetrvávání v modelu.",
    "question": "Jak dostupnost potravy ovlivňuje souběžnou přítomnost druhů? Krátký běh nedokazuje stabilní koexistenci.",
    "a": "45 jednotek mšic na bylinách",
    "b": "150 jednotek mšic na bylinách",
    "config": {
      "mode": "C",
      "initial": [
        20,
        20,
        10
      ],
      "resources": [
        45,
        100
      ],
      "igp": true,
      "shelter": false
    },
    "variant": {
      "resources": [
        150,
        100
      ]
    }
  }
];
