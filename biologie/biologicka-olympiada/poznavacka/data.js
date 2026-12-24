/* Katalog porovnán 23. 12. 2026 s kopii seznamu Ústřední komise (str. 2–8) na webu ZŠ Polešovice; názvy a školní označení zachovány. Fotografie: ověření identifikace a licence podle popisových stránek Commons, nikoli nezávislá odborná vizuální revize. */
const BIO_GROUPS = [
  {
    "id": "houby",
    "label": "Houby a lišejníky",
    "items": [
      {
        "name": "hlíva ústřičná",
        "school": true
      },
      {
        "name": "hřib smrkový",
        "school": false
      },
      {
        "name": "muchomůrka červená",
        "school": true
      },
      {
        "name": "muchomůrka zelená",
        "school": true
      },
      {
        "name": "outkovka",
        "school": false
      },
      {
        "name": "pýchavka",
        "school": false
      },
      {
        "name": "troudnatec kopytovitý",
        "school": true
      },
      {
        "name": "troudnatec pásovaný",
        "school": true
      },
      {
        "name": "ucho Jidášovo",
        "school": true
      },
      {
        "name": "žampion polní",
        "school": true
      },
      {
        "name": "dutohlávka",
        "school": true
      },
      {
        "name": "mapovník zeměpisný",
        "school": true
      },
      {
        "name": "provazovka",
        "school": true
      },
      {
        "name": "terčovka bublinatá",
        "school": true
      },
      {
        "name": "terčovník",
        "school": true
      }
    ]
  },
  {
    "id": "nizsi_r",
    "label": "Řasy, mechy a kapradiny",
    "items": [
      {
        "name": "žabí vlas",
        "school": true
      },
      {
        "name": "zrněnka",
        "school": false
      },
      {
        "name": "bělomech",
        "school": true
      },
      {
        "name": "kostrbatec",
        "school": false
      },
      {
        "name": "měřík",
        "school": true
      },
      {
        "name": "ploník",
        "school": true
      },
      {
        "name": "rašeliník",
        "school": true
      },
      {
        "name": "hasivka orličí",
        "school": true
      },
      {
        "name": "přeslička rolní",
        "school": true
      },
      {
        "name": "osladič obecný",
        "school": false
      },
      {
        "name": "sleziník červený",
        "school": false
      },
      {
        "name": "papratka samičí",
        "school": true
      }
    ]
  },
  {
    "id": "jehlicnany",
    "label": "Jehličnany (a jinan)",
    "items": [
      {
        "name": "borovice černá",
        "school": false
      },
      {
        "name": "borovice lesní",
        "school": true
      },
      {
        "name": "borovice vejmutovka",
        "school": true
      },
      {
        "name": "douglaska tisolistá",
        "school": true
      },
      {
        "name": "jedle bělokorá",
        "school": true
      },
      {
        "name": "jinan dvoulaločný",
        "school": true
      },
      {
        "name": "modřín opadavý",
        "school": true
      },
      {
        "name": "smrk pichlavý",
        "school": true
      },
      {
        "name": "smrk ztepilý",
        "school": true
      },
      {
        "name": "tis červený",
        "school": true
      }
    ]
  },
  {
    "id": "jednodelozne",
    "label": "Jednoděložné byliny",
    "items": [
      {
        "name": "bledule jarní",
        "school": true
      },
      {
        "name": "sněženka podsněžník",
        "school": false
      },
      {
        "name": "konvalinka vonná",
        "school": true
      },
      {
        "name": "ladoňka",
        "school": false
      },
      {
        "name": "kosatec žlutý",
        "school": false
      },
      {
        "name": "šafrán",
        "school": true
      },
      {
        "name": "křivatec",
        "school": false
      },
      {
        "name": "bika",
        "school": false
      },
      {
        "name": "ostřice",
        "school": true
      },
      {
        "name": "bojínek",
        "school": true
      },
      {
        "name": "lipnice roční",
        "school": false
      },
      {
        "name": "medyněk vlnatý",
        "school": false
      },
      {
        "name": "psárka luční",
        "school": true
      },
      {
        "name": "rákos",
        "school": false
      },
      {
        "name": "srha říznačka (laločnatá)",
        "school": true,
        "aliases": [
          "srha říznačka",
          "srha laločnatá"
        ]
      },
      {
        "name": "orobinec",
        "school": false
      }
    ]
  },
  {
    "id": "dvoudelozne",
    "label": "Vyšší dvouděložné byliny",
    "items": [
      {
        "name": "blatouch bahenní",
        "school": true
      },
      {
        "name": "čemeřice",
        "school": false
      },
      {
        "name": "jaterník trojlaločný",
        "school": true
      },
      {
        "name": "koniklec",
        "school": false
      },
      {
        "name": "orsej jarní",
        "school": true
      },
      {
        "name": "pryskyřník prudký",
        "school": true
      },
      {
        "name": "pryskyřník plazivý",
        "school": false
      },
      {
        "name": "sasanka hajní",
        "school": true
      },
      {
        "name": "sasanka pryskyřníkovitá",
        "school": true
      },
      {
        "name": "dymnivka",
        "school": false
      },
      {
        "name": "vlaštovičník větší",
        "school": true
      },
      {
        "name": "česnáček lékařský",
        "school": false
      },
      {
        "name": "osívka jarní",
        "school": false
      },
      {
        "name": "penízek rolní",
        "school": false
      },
      {
        "name": "řeřišnice luční",
        "school": false
      },
      {
        "name": "kohoutek luční",
        "school": false
      },
      {
        "name": "rožec",
        "school": false
      },
      {
        "name": "křídlatka",
        "school": false
      },
      {
        "name": "šťovík",
        "school": true
      },
      {
        "name": "kakost luční",
        "school": false
      },
      {
        "name": "pumpava rozpuková",
        "school": true
      },
      {
        "name": "netýkavka malokvětá",
        "school": false
      },
      {
        "name": "netýkavka žláznatá",
        "school": false
      },
      {
        "name": "pryšec chvojka",
        "school": false
      },
      {
        "name": "hrachor luční",
        "school": false
      },
      {
        "name": "jetel pochybný",
        "school": false
      },
      {
        "name": "štírovník růžkatý",
        "school": true
      },
      {
        "name": "tolice dětelová",
        "school": false
      },
      {
        "name": "kontryhel",
        "school": true
      },
      {
        "name": "krvavec toten",
        "school": false
      },
      {
        "name": "kuklík městský",
        "school": false
      },
      {
        "name": "mochna husí",
        "school": false
      },
      {
        "name": "mochna jarní",
        "school": false
      },
      {
        "name": "bršlice kozí noha",
        "school": true
      },
      {
        "name": "mrkev obecná",
        "school": true
      },
      {
        "name": "kopřiva dvoudomá",
        "school": true
      },
      {
        "name": "chmel otáčivý",
        "school": false
      },
      {
        "name": "violka",
        "school": false
      },
      {
        "name": "šťavel kyselý",
        "school": true
      },
      {
        "name": "prvosenka jarní",
        "school": false
      },
      {
        "name": "vrbina penízková",
        "school": false
      },
      {
        "name": "barvínek (brčál)",
        "school": true,
        "aliases": [
          "barvínek",
          "brčál"
        ]
      },
      {
        "name": "lilek potměchuť",
        "school": false
      },
      {
        "name": "hluchavka bílá",
        "school": true
      },
      {
        "name": "hluchavka nachová",
        "school": true
      },
      {
        "name": "pitulník",
        "school": false
      },
      {
        "name": "popenec břečťanolistý",
        "school": true
      },
      {
        "name": "zběhovec plazivý",
        "school": false
      },
      {
        "name": "kostival lékařský",
        "school": true
      },
      {
        "name": "plicník lékařský",
        "school": false
      },
      {
        "name": "pomněnka",
        "school": false
      },
      {
        "name": "jitrocel kopinatý",
        "school": false
      },
      {
        "name": "jitrocel větší",
        "school": false
      },
      {
        "name": "rozrazil perský",
        "school": false
      },
      {
        "name": "svízel přítula",
        "school": true
      },
      {
        "name": "svízel syřišťový",
        "school": false
      },
      {
        "name": "zvonek rozkladitý",
        "school": false
      },
      {
        "name": "podbílek šupinatý",
        "school": true
      },
      {
        "name": "heřmánek terčovitý",
        "school": true
      },
      {
        "name": "heřmánek lékařský (pravý)",
        "school": true,
        "aliases": [
          "heřmánek lékařský",
          "heřmánek pravý"
        ]
      },
      {
        "name": "heřmánkovec nevonný",
        "school": false
      },
      {
        "name": "jestřábník chlupáček",
        "school": false
      },
      {
        "name": "kopretina bílá",
        "school": false
      },
      {
        "name": "lopuch",
        "school": false
      },
      {
        "name": "pelyněk černobýl",
        "school": true
      },
      {
        "name": "podběl lékařský",
        "school": true
      },
      {
        "name": "řebříček obecný",
        "school": false
      }
    ]
  },
  {
    "id": "dreviny",
    "label": "Krytosemenné dřeviny",
    "items": [
      {
        "name": "dřišťál",
        "school": false
      },
      {
        "name": "buk lesní",
        "school": true
      },
      {
        "name": "dub",
        "school": true
      },
      {
        "name": "bříza bělokorá",
        "school": true
      },
      {
        "name": "habr obecný",
        "school": false
      },
      {
        "name": "líska obecná",
        "school": true
      },
      {
        "name": "líska turecká",
        "school": false
      },
      {
        "name": "olše lepkavá",
        "school": true
      },
      {
        "name": "topol bílý",
        "school": false
      },
      {
        "name": "topol osika",
        "school": true
      },
      {
        "name": "vrba bílá",
        "school": false
      },
      {
        "name": "vrba jíva",
        "school": true
      },
      {
        "name": "jilm vaz",
        "school": false
      },
      {
        "name": "hloh",
        "school": true
      },
      {
        "name": "jeřáb ptačí",
        "school": false
      },
      {
        "name": "růže svraskalá",
        "school": false
      },
      {
        "name": "střemcha obecná",
        "school": false
      },
      {
        "name": "trnka obecná",
        "school": true
      },
      {
        "name": "třešeň ptačí",
        "school": true
      },
      {
        "name": "štědřenec odvislý",
        "school": false
      },
      {
        "name": "trnovník akát",
        "school": true
      },
      {
        "name": "javor jasanolistý",
        "school": false
      },
      {
        "name": "javor klen",
        "school": true
      },
      {
        "name": "javor mléč",
        "school": true
      },
      {
        "name": "jírovec maďal",
        "school": true
      },
      {
        "name": "lípa",
        "school": true
      },
      {
        "name": "brslen evropský",
        "school": false
      },
      {
        "name": "pajasan žláznatý",
        "school": false
      },
      {
        "name": "platan",
        "school": false
      },
      {
        "name": "svída krvavá",
        "school": false
      },
      {
        "name": "jasan ztepilý",
        "school": true
      },
      {
        "name": "ptačí zob",
        "school": false
      },
      {
        "name": "šeřík obecný",
        "school": false
      },
      {
        "name": "bez černý",
        "school": true
      },
      {
        "name": "pámelník poříční",
        "school": false
      },
      {
        "name": "jmelí bílé",
        "school": true
      }
    ]
  },
  {
    "id": "bezobratli",
    "label": "Jednobuněční a bezobratlí (mimo hmyz)",
    "items": [
      {
        "name": "krásnoočko",
        "school": true
      },
      {
        "name": "měňavka",
        "school": true
      },
      {
        "name": "trepka",
        "school": true
      },
      {
        "name": "houba rybniční",
        "school": false
      },
      {
        "name": "nezmar",
        "school": true
      },
      {
        "name": "ploštěnka",
        "school": true
      },
      {
        "name": "chobotnatka rybí",
        "school": true
      },
      {
        "name": "nitěnka obecná",
        "school": false
      },
      {
        "name": "žížala",
        "school": true
      },
      {
        "name": "bahenka živorodá",
        "school": true
      },
      {
        "name": "hlemýžď zahradní",
        "school": true
      },
      {
        "name": "okružák ploský",
        "school": true
      },
      {
        "name": "páskovka",
        "school": true
      },
      {
        "name": "plovatka bahenní",
        "school": true
      },
      {
        "name": "plzák španělský",
        "school": true
      },
      {
        "name": "slávička mnohotvárná",
        "school": false
      },
      {
        "name": "slimák",
        "school": true
      },
      {
        "name": "škeble rybničná",
        "school": true
      },
      {
        "name": "velevrub",
        "school": false
      },
      {
        "name": "závornatka",
        "school": false
      },
      {
        "name": "klíště obecné",
        "school": true
      },
      {
        "name": "křižák obecný",
        "school": true
      },
      {
        "name": "křižák pruhovaný",
        "school": false
      },
      {
        "name": "pokoutník",
        "school": true
      },
      {
        "name": "sekáč",
        "school": true
      },
      {
        "name": "skákavka pruhovaná",
        "school": false
      },
      {
        "name": "snovačka domácí",
        "school": false
      },
      {
        "name": "štírek",
        "school": false
      },
      {
        "name": "třesavka",
        "school": true
      },
      {
        "name": "beruška vodní",
        "school": false
      },
      {
        "name": "buchanka",
        "school": true
      },
      {
        "name": "hrotnatka (perloočka)",
        "school": true,
        "aliases": [
          "hrotnatka",
          "perloočka"
        ]
      },
      {
        "name": "krab říční",
        "school": false
      },
      {
        "name": "rak říční",
        "school": true
      },
      {
        "name": "stínka",
        "school": false
      },
      {
        "name": "svinka",
        "school": false
      },
      {
        "name": "stonožka škvorová",
        "school": true
      },
      {
        "name": "zemivka",
        "school": false
      },
      {
        "name": "mnohonožka",
        "school": true
      },
      {
        "name": "svinule",
        "school": false
      }
    ]
  },
  {
    "id": "hmyz",
    "label": "Hmyz",
    "items": [
      {
        "name": "rybenka domácí",
        "school": false
      },
      {
        "name": "jepice (včetně larev)",
        "school": false,
        "aliases": [
          "jepice"
        ]
      },
      {
        "name": "motýlice",
        "school": true,
        "scope": "Včetně larev"
      },
      {
        "name": "šídlo",
        "school": false,
        "scope": "Včetně larev"
      },
      {
        "name": "vážka ploská",
        "school": true,
        "scope": "Včetně larev"
      },
      {
        "name": "škvor obecný",
        "school": true
      },
      {
        "name": "rus domácí",
        "school": false
      },
      {
        "name": "šváb obecný",
        "school": true
      },
      {
        "name": "cvrček",
        "school": false
      },
      {
        "name": "kobylka",
        "school": true
      },
      {
        "name": "krtonožka",
        "school": false
      },
      {
        "name": "saranče",
        "school": true
      },
      {
        "name": "kudlanka nábožná",
        "school": false
      },
      {
        "name": "veš",
        "school": true
      },
      {
        "name": "bruslařka",
        "school": false
      },
      {
        "name": "kněžice",
        "school": true
      },
      {
        "name": "mšice",
        "school": false
      },
      {
        "name": "ruměnice pospolná",
        "school": true
      },
      {
        "name": "splešťule blátivá",
        "school": true
      },
      {
        "name": "štěnice domácí",
        "school": false
      },
      {
        "name": "vodoměrka",
        "school": false
      },
      {
        "name": "vroubenka americká",
        "school": false
      },
      {
        "name": "znakoplavka",
        "school": true
      },
      {
        "name": "mravkolev (i larva)",
        "school": false,
        "aliases": [
          "mravkolev"
        ]
      },
      {
        "name": "zlatoočka",
        "school": true
      },
      {
        "name": "chrostík (i larva)",
        "school": true,
        "aliases": [
          "chrostík"
        ]
      },
      {
        "name": "babočka admirál",
        "school": true,
        "scope": "Motýli – také housenky podle seznamu"
      },
      {
        "name": "babočka kopřivová (i housenka)",
        "school": true,
        "aliases": [
          "babočka kopřivová"
        ],
        "scope": "Motýli – také housenky podle seznamu"
      },
      {
        "name": "babočka osiková",
        "school": false,
        "scope": "Motýli – také housenky podle seznamu"
      },
      {
        "name": "babočka paví oko",
        "school": true,
        "scope": "Motýli – také housenky podle seznamu"
      },
      {
        "name": "bělásek ovocný",
        "school": true,
        "scope": "Motýli – také housenky podle seznamu"
      },
      {
        "name": "bělásek zelný (i housenka)",
        "school": true,
        "aliases": [
          "bělásek zelný"
        ],
        "scope": "Motýli – také housenky podle seznamu"
      },
      {
        "name": "dlouhozobka",
        "school": false,
        "scope": "Motýli – také housenky podle seznamu"
      },
      {
        "name": "lišaj smrtihlav",
        "school": true,
        "scope": "Motýli – také housenky podle seznamu"
      },
      {
        "name": "mol",
        "school": false,
        "scope": "Motýli – také housenky podle seznamu"
      },
      {
        "name": "nesytka sršňová",
        "school": false,
        "scope": "Motýli – také housenky podle seznamu"
      },
      {
        "name": "otakárek fenyklový (i housenka)",
        "school": false,
        "aliases": [
          "otakárek fenyklový"
        ],
        "scope": "Motýli – také housenky podle seznamu"
      },
      {
        "name": "otakárek ovocný",
        "school": false,
        "scope": "Motýli – také housenky podle seznamu"
      },
      {
        "name": "přástevník medvědí (i housenka)",
        "school": false,
        "aliases": [
          "přástevník medvědí"
        ],
        "scope": "Motýli – také housenky podle seznamu"
      },
      {
        "name": "vřetenuška",
        "school": false,
        "scope": "Motýli – také housenky podle seznamu"
      },
      {
        "name": "zavíječ",
        "school": false,
        "scope": "Motýli – také housenky podle seznamu"
      },
      {
        "name": "žluťásek",
        "school": false,
        "scope": "Motýli – také housenky podle seznamu"
      },
      {
        "name": "komár (i larva a kukla)",
        "school": true,
        "aliases": [
          "komár"
        ]
      },
      {
        "name": "masařka obecná",
        "school": true
      },
      {
        "name": "moucha domácí",
        "school": false
      },
      {
        "name": "octomilka",
        "school": false
      },
      {
        "name": "pakomár (i larva)",
        "school": true,
        "aliases": [
          "pakomár"
        ]
      },
      {
        "name": "pestřenka",
        "school": true
      },
      {
        "name": "tiplice",
        "school": false
      },
      {
        "name": "blecha",
        "school": true
      },
      {
        "name": "čmelák",
        "school": true
      },
      {
        "name": "drvodělka",
        "school": false
      },
      {
        "name": "hrnčířka",
        "school": false
      },
      {
        "name": "mravenec faraon",
        "school": true
      },
      {
        "name": "sršeň obecná",
        "school": true
      },
      {
        "name": "včela medonosná",
        "school": true
      },
      {
        "name": "vosa obecná",
        "school": true
      },
      {
        "name": "vosík",
        "school": false
      },
      {
        "name": "červotoč",
        "school": false
      },
      {
        "name": "drabčík",
        "school": false
      },
      {
        "name": "hrobařík obecný",
        "school": true
      },
      {
        "name": "chroust obecný",
        "school": true
      },
      {
        "name": "chroustek letní",
        "school": false
      },
      {
        "name": "kovařík",
        "school": false
      },
      {
        "name": "majka",
        "school": false
      },
      {
        "name": "mandelinka bramborová",
        "school": false
      },
      {
        "name": "nosorožík kapucínek",
        "school": false
      },
      {
        "name": "páteříček",
        "school": false
      },
      {
        "name": "potemník moučný",
        "school": false
      },
      {
        "name": "roháč obecný",
        "school": true
      },
      {
        "name": "slunéčko sedmitečné (i larva)",
        "school": true,
        "aliases": [
          "slunéčko sedmitečné"
        ]
      },
      {
        "name": "slunéčko východní",
        "school": false
      },
      {
        "name": "střevlík",
        "school": true
      },
      {
        "name": "svižník",
        "school": true
      },
      {
        "name": "tesařík",
        "school": true
      },
      {
        "name": "zlatohlávek zlatý",
        "school": false
      }
    ]
  },
  {
    "id": "rop",
    "label": "Ryby, obojživelníci a plazi",
    "items": [
      {
        "name": "candát obecný",
        "school": true
      },
      {
        "name": "cejn velký",
        "school": true
      },
      {
        "name": "kapr obecný",
        "school": true
      },
      {
        "name": "karas obecný",
        "school": true
      },
      {
        "name": "lín obecný",
        "school": false
      },
      {
        "name": "okoun říční",
        "school": true
      },
      {
        "name": "parma obecná",
        "school": false
      },
      {
        "name": "plotice obecná",
        "school": false
      },
      {
        "name": "pstruh obecný",
        "school": false
      },
      {
        "name": "slunečnice pestrá",
        "school": false
      },
      {
        "name": "sumec velký",
        "school": true
      },
      {
        "name": "sumeček americký",
        "school": false
      },
      {
        "name": "štika obecná",
        "school": true
      },
      {
        "name": "úhoř říční",
        "school": true
      },
      {
        "name": "čolek horský",
        "school": false
      },
      {
        "name": "čolek obecný",
        "school": true
      },
      {
        "name": "kuňka",
        "school": false
      },
      {
        "name": "mlok skvrnitý",
        "school": true
      },
      {
        "name": "ropucha krátkonohá",
        "school": false
      },
      {
        "name": "ropucha obecná",
        "school": true
      },
      {
        "name": "ropucha zelená",
        "school": true
      },
      {
        "name": "rosnička zelená",
        "school": true
      },
      {
        "name": "skokan",
        "school": true
      },
      {
        "name": "ještěrka obecná",
        "school": false
      },
      {
        "name": "ještěrka zelená",
        "school": true
      },
      {
        "name": "ještěrka živorodá",
        "school": false
      },
      {
        "name": "slepýš křehký",
        "school": true
      },
      {
        "name": "užovka hladká",
        "school": false
      },
      {
        "name": "užovka obojková",
        "school": true
      },
      {
        "name": "zmije obecná",
        "school": true
      },
      {
        "name": "želva bahenní",
        "school": true
      },
      {
        "name": "želva nádherná",
        "school": false
      }
    ]
  },
  {
    "id": "ptaci",
    "label": "Ptáci",
    "items": [
      {
        "name": "potápka černokrká",
        "school": false
      },
      {
        "name": "potápka malá",
        "school": false
      },
      {
        "name": "potápka roháč",
        "school": true
      },
      {
        "name": "čáp bílý",
        "school": true
      },
      {
        "name": "čáp černý",
        "school": true
      },
      {
        "name": "bukač velký",
        "school": false
      },
      {
        "name": "kvakoš noční",
        "school": true
      },
      {
        "name": "volavka bílá",
        "school": false
      },
      {
        "name": "volavka popelavá",
        "school": true
      },
      {
        "name": "kormorán velký",
        "school": true
      },
      {
        "name": "čírka obecná",
        "school": false
      },
      {
        "name": "husa velká",
        "school": true
      },
      {
        "name": "husice nilská",
        "school": false
      },
      {
        "name": "kachna divoká",
        "school": true
      },
      {
        "name": "labuť velká",
        "school": true
      },
      {
        "name": "lžičák pestrý",
        "school": true
      },
      {
        "name": "morčák velký",
        "school": false
      },
      {
        "name": "pižmovka velká",
        "school": false
      },
      {
        "name": "polák chocholačka",
        "school": true
      },
      {
        "name": "polák velký",
        "school": true
      },
      {
        "name": "zrzohlávka rudozobá",
        "school": false
      },
      {
        "name": "káně lesní",
        "school": true
      },
      {
        "name": "krahujec obecný",
        "school": false
      },
      {
        "name": "luňák červený",
        "school": false
      },
      {
        "name": "ostříž lesní",
        "school": false
      },
      {
        "name": "poštolka obecná",
        "school": true
      },
      {
        "name": "sokol stěhovavý",
        "school": false
      },
      {
        "name": "bažant obecný",
        "school": true
      },
      {
        "name": "koroptev polní",
        "school": false
      },
      {
        "name": "křepelka polní",
        "school": false
      },
      {
        "name": "tetřev hlušec",
        "school": false
      },
      {
        "name": "tetřívek obecný",
        "school": false
      },
      {
        "name": "lyska černá",
        "school": true
      },
      {
        "name": "slípka zelenonohá",
        "school": false
      },
      {
        "name": "bekasina otavní",
        "school": false
      },
      {
        "name": "čejka chocholatá",
        "school": true
      },
      {
        "name": "racek chechtavý",
        "school": true
      },
      {
        "name": "rybák obecný",
        "school": false
      },
      {
        "name": "sluka lesní",
        "school": false
      },
      {
        "name": "holub domácí (věžáci)",
        "school": false,
        "aliases": [
          "holub domácí",
          "věžák",
          "věžáci"
        ],
        "scope": "Zdivočelá forma – věžáci"
      },
      {
        "name": "holub hřivnáč",
        "school": true
      },
      {
        "name": "hrdlička divoká",
        "school": true
      },
      {
        "name": "hrdlička zahradní",
        "school": true
      },
      {
        "name": "kukačka obecná",
        "school": true
      },
      {
        "name": "kalous ušatý",
        "school": false
      },
      {
        "name": "kulíšek nejmenší",
        "school": false
      },
      {
        "name": "puštík obecný",
        "school": true
      },
      {
        "name": "sova pálená",
        "school": true
      },
      {
        "name": "sýček obecný",
        "school": false
      },
      {
        "name": "výr velký",
        "school": true
      },
      {
        "name": "rorýs obecný",
        "school": true
      },
      {
        "name": "ledňáček říční",
        "school": true
      },
      {
        "name": "dudek chocholatý",
        "school": true
      },
      {
        "name": "datel černý",
        "school": true
      },
      {
        "name": "strakapoud",
        "school": true
      },
      {
        "name": "žluna zelená",
        "school": true
      },
      {
        "name": "brhlík lesní",
        "school": true
      },
      {
        "name": "červenka obecná",
        "school": true
      },
      {
        "name": "dlask tlustozobý",
        "school": false
      },
      {
        "name": "drozd kvíčala",
        "school": false
      },
      {
        "name": "drozd zpěvný",
        "school": false
      },
      {
        "name": "havran polní",
        "school": true
      },
      {
        "name": "hýl rudý",
        "school": true
      },
      {
        "name": "jiřička obecná",
        "school": true
      },
      {
        "name": "kavka obecná",
        "school": true
      },
      {
        "name": "konipas bílý",
        "school": false
      },
      {
        "name": "konipas horský",
        "school": false
      },
      {
        "name": "kos černý",
        "school": true
      },
      {
        "name": "krkavec velký",
        "school": true
      },
      {
        "name": "mlynařík dlouhoocasý",
        "school": false
      },
      {
        "name": "pěnkava obecná",
        "school": true
      },
      {
        "name": "rehek domácí",
        "school": true
      },
      {
        "name": "rehek zahradní",
        "school": false
      },
      {
        "name": "sojka obecná",
        "school": true
      },
      {
        "name": "stehlík obecný",
        "school": true
      },
      {
        "name": "straka obecná",
        "school": true
      },
      {
        "name": "strnad obecný",
        "school": false
      },
      {
        "name": "sýkora koňadra",
        "school": true
      },
      {
        "name": "sýkora modřinka",
        "school": true
      },
      {
        "name": "špaček obecný",
        "school": true
      },
      {
        "name": "ťuhýk obecný",
        "school": false
      },
      {
        "name": "vlaštovka obecná",
        "school": true
      },
      {
        "name": "vrabec domácí",
        "school": true
      },
      {
        "name": "vrabec polní",
        "school": false
      },
      {
        "name": "vrána černá",
        "school": false
      },
      {
        "name": "zvonek zelený",
        "school": true
      },
      {
        "name": "žluva hajní",
        "school": false
      }
    ]
  },
  {
    "id": "savci",
    "label": "Savci",
    "items": [
      {
        "name": "ježek",
        "school": true
      },
      {
        "name": "krtek obecný",
        "school": true
      },
      {
        "name": "rejsec vodní",
        "school": false
      },
      {
        "name": "rejsek obecný",
        "school": true
      },
      {
        "name": "králík divoký",
        "school": true
      },
      {
        "name": "zajíc polní",
        "school": true
      },
      {
        "name": "bobr evropský",
        "school": true
      },
      {
        "name": "hraboš polní",
        "school": false
      },
      {
        "name": "křeček polní",
        "school": false
      },
      {
        "name": "myš domácí",
        "school": false
      },
      {
        "name": "myšice",
        "school": false
      },
      {
        "name": "nutrie říční",
        "school": false
      },
      {
        "name": "ondatra pižmová",
        "school": false
      },
      {
        "name": "plch velký",
        "school": false
      },
      {
        "name": "potkan",
        "school": false
      },
      {
        "name": "sysel obecný",
        "school": true
      },
      {
        "name": "veverka obecná",
        "school": true
      },
      {
        "name": "netopýr",
        "school": true
      },
      {
        "name": "vrápenec",
        "school": false
      },
      {
        "name": "hranostaj (lasice hranostaj)",
        "school": false,
        "aliases": [
          "hranostaj",
          "lasice hranostaj"
        ]
      },
      {
        "name": "kuna lesní",
        "school": true
      },
      {
        "name": "kuna skalní",
        "school": true
      },
      {
        "name": "kolčava (lasice kolčava)",
        "school": true,
        "aliases": [
          "kolčava",
          "lasice kolčava"
        ]
      },
      {
        "name": "liška obecná",
        "school": true
      },
      {
        "name": "norek americký",
        "school": false
      },
      {
        "name": "rys ostrovid",
        "school": true
      },
      {
        "name": "vlk obecný",
        "school": true
      },
      {
        "name": "vydra říční",
        "school": true
      },
      {
        "name": "daněk evropský (parohy)",
        "school": false,
        "aliases": [
          "daněk evropský"
        ]
      },
      {
        "name": "jelen lesní (parohy)",
        "school": true,
        "aliases": [
          "jelen lesní"
        ]
      },
      {
        "name": "los evropský (parohy)",
        "school": false,
        "aliases": [
          "los evropský"
        ]
      },
      {
        "name": "srnec obecný (parohy)",
        "school": true,
        "aliases": [
          "srnec obecný"
        ]
      },
      {
        "name": "prase divoké",
        "school": true
      }
    ]
  },
  {
    "id": "neziva",
    "label": "Nerosty a horniny",
    "items": [
      {
        "name": "křemen",
        "school": false
      },
      {
        "name": "břidlice",
        "school": true
      },
      {
        "name": "čedič",
        "school": false
      },
      {
        "name": "pískovec",
        "school": true
      },
      {
        "name": "rašelina",
        "school": true
      },
      {
        "name": "rula",
        "school": false
      },
      {
        "name": "vápenec",
        "school": false
      },
      {
        "name": "žula",
        "school": true
      }
    ]
  }
];
const BIO_PHOTOS = [
  {
    "id": "ptaci:vrabec domácí",
    "latin": "Passer domesticus",
    "hint": "Samec má šedé temeno, černou náprsenku a šedé tváře bez černé skvrny.",
    "photos": [
      {
        "file": "Passer_domesticus_.jpg",
        "source": "https://commons.wikimedia.org/wiki/File:Passer_domesticus_.jpg",
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Passer_domesticus_.jpg?width=960",
        "author": "Arnstein Rønning",
        "license": "CC BY 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
        "licenseChecked": "2026-12-23",
        "modified": false
      }
    ]
  },
  {
    "id": "ptaci:vrabec polní",
    "latin": "Passer montanus",
    "hint": "Hnědé temeno a černá skvrna na bílé tváři. Obě pohlaví jsou podobně zbarvená.",
    "photos": [
      {
        "file": "Passer_montanus_no.JPG",
        "source": "https://commons.wikimedia.org/wiki/File:Passer_montanus_no.JPG",
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Passer_montanus_no.JPG?width=960",
        "author": "Arnstein Rønning",
        "license": "CC BY 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
        "licenseChecked": "2026-12-23",
        "modified": false
      }
    ]
  },
  {
    "id": "ptaci:sýkora koňadra",
    "latin": "Parus major",
    "hint": "Černá hlava s bílými tvářemi a žlutá spodina s černým podélným pruhem.",
    "photos": [
      {
        "file": "Parus_major.JPG",
        "source": "https://commons.wikimedia.org/wiki/File:Parus_major.JPG",
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Parus_major.JPG?width=960",
        "author": "Arnstein Rønning",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
        "licenseChecked": "2026-12-23",
        "modified": false
      }
    ]
  },
  {
    "id": "ptaci:brhlík lesní",
    "latin": "Sitta europaea",
    "hint": "Modrošedý hřbet, tmavý proužek přes oko a světlá až rezavá spodina.",
    "photos": [
      {
        "file": "Eurasian_nuthatch_(Sitta_europaea)_2020.jpg",
        "source": "https://commons.wikimedia.org/wiki/File:Eurasian_nuthatch_(Sitta_europaea)_2020.jpg",
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Eurasian_nuthatch_(Sitta_europaea)_2020.jpg?width=960",
        "author": "TRinaud",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
        "licenseChecked": "2026-12-23",
        "modified": false
      }
    ]
  },
  {
    "id": "houby:muchomůrka červená",
    "latin": "Amanita muscaria",
    "hint": "Červený až oranžový klobouk s bělavými zbytky vela; ty mohou po dešti chybět. Fotografie není podklad pro rozhodování o jedlosti.",
    "photos": [
      {
        "file": "20211010 Amanita muscaria.jpg",
        "source": "https://commons.wikimedia.org/wiki/File:20211010_Amanita_muscaria.jpg",
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/20211010_Amanita_muscaria.jpg?width=960",
        "author": "Flocci Nivis",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
        "licenseChecked": "2026-12-23",
        "modified": false
      }
    ]
  },
  {
    "id": "jehlicnany:borovice lesní",
    "latin": "Pinus sylvestris",
    "hint": "Jehlice ve svazečcích po dvou, často sivě zelené.",
    "photos": [
      {
        "file": "Pinus sylvestris 2026 G1.jpg",
        "source": "https://commons.wikimedia.org/wiki/File:Pinus_sylvestris_2026_G1.jpg",
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Pinus_sylvestris_2026_G1.jpg?width=960",
        "author": "George Chernilevsky",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
        "licenseChecked": "2026-12-23",
        "modified": false
      },
      {
        "file": "Pinus sylvestris.jpg",
        "source": "https://commons.wikimedia.org/wiki/File:Pinus_sylvestris.jpg",
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Pinus_sylvestris.jpg?width=960",
        "author": "Lakkahillo",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
        "licenseChecked": "2026-12-23",
        "modified": false
      }
    ]
  },
  {
    "id": "jehlicnany:jinan dvoulaločný",
    "latin": "Ginkgo biloba",
    "hint": "Vějířovité listy s vidličnatě větvenou žilnatinou.",
    "photos": [
      {
        "file": "Ginko biloba leaves.jpg",
        "source": "https://commons.wikimedia.org/wiki/File:Ginko_biloba_leaves.jpg",
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Ginko_biloba_leaves.jpg?width=960",
        "author": "Jakub Fryš",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
        "licenseChecked": "2026-12-23",
        "modified": false
      },
      {
        "file": "Leaf of Ginkgo biloba.jpg",
        "source": "https://commons.wikimedia.org/wiki/File:Leaf_of_Ginkgo_biloba.jpg",
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Leaf_of_Ginkgo_biloba.jpg?width=960",
        "author": "Ria (Marius J. Svoboda)",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
        "licenseChecked": "2026-12-23",
        "modified": false
      }
    ]
  },
  {
    "id": "jednodelozne:bledule jarní",
    "latin": "Leucojum vernum",
    "hint": "Převislé bílé květy se šesti přibližně stejně dlouhými okvětními lístky a barevnými skvrnami u jejich špiček.",
    "photos": [
      {
        "file": "Leucojum vernum TK 1.jpg",
        "source": "https://commons.wikimedia.org/wiki/File:Leucojum_vernum_TK_1.jpg",
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Leucojum_vernum_TK_1.jpg?width=960",
        "author": "Tomas Kebert",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
        "licenseChecked": "2026-12-23",
        "modified": false
      },
      {
        "file": "Leucojum vernum RF.jpg",
        "source": "https://commons.wikimedia.org/wiki/File:Leucojum_vernum_RF.jpg",
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Leucojum_vernum_RF.jpg?width=960",
        "author": "Robert Flogaus-Faust",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
        "licenseChecked": "2026-12-23",
        "modified": false
      }
    ]
  },
  {
    "id": "dvoudelozne:kopřiva dvoudomá",
    "latin": "Urtica dioica",
    "hint": "Vstřícné pilovité listy a žahavé chlupy.",
    "photos": [
      {
        "file": "Urtica dioica dioica.jpg",
        "source": "https://commons.wikimedia.org/wiki/File:Urtica_dioica_dioica.jpg",
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Urtica_dioica_dioica.jpg?width=960",
        "author": "Andrew Dunn",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
        "licenseChecked": "2026-12-23",
        "modified": false
      }
    ]
  },
  {
    "id": "dreviny:javor mléč",
    "latin": "Acer platanoides",
    "hint": "Dlanitě laločnatý list s dlouze zašpičatělými laloky; řapík po poranění mléčí.",
    "photos": [
      {
        "file": "Acer platanoides leaf.jpg",
        "source": "https://commons.wikimedia.org/wiki/File:Acer_platanoides_leaf.jpg",
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Acer_platanoides_leaf.jpg?width=960",
        "author": "Gmihail at Serbian Wikipedia",
        "license": "CC BY-SA 3.0 RS",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/rs/",
        "licenseChecked": "2026-12-23",
        "modified": false
      }
    ]
  },
  {
    "id": "bezobratli:křižák obecný",
    "latin": "Araneus diadematus",
    "hint": "Světlé skvrny na zadečku často tvoří kříž.",
    "photos": [
      {
        "file": "Araneus diadematus (European Garden Spider) 001.jpg",
        "source": "https://commons.wikimedia.org/wiki/File:Araneus_diadematus_(European_Garden_Spider)_001.jpg",
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Araneus_diadematus_(European_Garden_Spider)_001.jpg?width=960",
        "author": "Jon Glittenberg",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
        "licenseChecked": "2026-12-23",
        "modified": false
      }
    ]
  },
  {
    "id": "bezobratli:křižák pruhovaný",
    "latin": "Argiope bruennichi",
    "hint": "Samice má nápadné příčné žluté, černé a bělavé pruhy.",
    "photos": [
      {
        "file": "Argiope bruennichi 010805.jpg",
        "source": "https://commons.wikimedia.org/wiki/File:Argiope_bruennichi_010805.jpg",
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Argiope_bruennichi_010805.jpg?width=960",
        "author": "Qflieger",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
        "licenseChecked": "2026-12-23",
        "modified": false
      }
    ]
  },
  {
    "id": "hmyz:slunéčko sedmitečné (i larva)",
    "latin": "Coccinella septempunctata",
    "hint": "Dospělec má typicky sedm černých skvrn na červených krovkách. Larvu je třeba procvičit samostatně.",
    "photos": [
      {
        "file": "Coccinella septempunctata ms.jpg",
        "source": "https://commons.wikimedia.org/wiki/File:Coccinella_septempunctata_ms.jpg",
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Coccinella_septempunctata_ms.jpg?width=960",
        "author": "Manfred Schulenburg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
        "licenseChecked": "2026-12-23",
        "modified": false
      },
      {
        "file": "P1170487 Coccinella septempunctata.jpg",
        "source": "https://commons.wikimedia.org/wiki/File:P1170487_Coccinella_septempunctata.jpg",
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/P1170487_Coccinella_septempunctata.jpg?width=960",
        "author": "Darius Baužys",
        "license": "CC BY 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
        "licenseChecked": "2026-12-23",
        "modified": false
      }
    ]
  },
  {
    "id": "hmyz:včela medonosná",
    "latin": "Apis mellifera",
    "hint": "Chlupatá hruď, hnědavě pruhovaný zadeček, u dělnice pylové košíčky na zadních nohách.",
    "photos": [
      {
        "file": "Apis mellifera (bee) 1.jpg",
        "source": "https://commons.wikimedia.org/wiki/File:Apis_mellifera_(bee)_1.jpg",
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Apis_mellifera_(bee)_1.jpg?width=960",
        "author": "Rick888chen",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
        "licenseChecked": "2026-12-23",
        "modified": false
      }
    ]
  },
  {
    "id": "rop:ropucha obecná",
    "latin": "Bufo bufo",
    "hint": "Bradavičnatá kůže, výrazné příušní žlázy za očima, obvykle hnědavé zbarvení.",
    "photos": [
      {
        "file": "Common Toad (Bufo bufo).jpg",
        "source": "https://commons.wikimedia.org/wiki/File:Common_Toad_(Bufo_bufo).jpg",
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Common_Toad_(Bufo_bufo).jpg?width=960",
        "author": "Karamell",
        "license": "CC BY 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
        "licenseChecked": "2026-12-23",
        "modified": false
      }
    ]
  },
  {
    "id": "rop:mlok skvrnitý",
    "latin": "Salamandra salamandra",
    "hint": "Černé tělo s výraznými žlutými skvrnami či pruhy.",
    "photos": [
      {
        "file": "Salamander-salamandra.jpg",
        "source": "https://commons.wikimedia.org/wiki/File:Salamander-salamandra.jpg",
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Salamander-salamandra.jpg?width=960",
        "author": "Jnnv",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
        "licenseChecked": "2026-12-23",
        "modified": false
      }
    ]
  },
  {
    "id": "ptaci:čáp bílý",
    "latin": "Ciconia ciconia",
    "hint": "Bílé tělo, černé letky, u dospělých červený zobák a nohy.",
    "photos": [
      {
        "file": "Ciconia ciconia species.jpg",
        "source": "https://commons.wikimedia.org/wiki/File:Ciconia_ciconia_species.jpg",
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Ciconia_ciconia_species.jpg?width=960",
        "author": "Apanasevich Maxim",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
        "licenseChecked": "2026-12-23",
        "modified": false
      }
    ]
  },
  {
    "id": "ptaci:kos černý",
    "latin": "Turdus merula",
    "hint": "Samice je převážně hnědá; dospělý samec obvykle černý se žlutým až oranžovým zobákem.",
    "photos": [
      {
        "file": "Turdus merula.jpg",
        "source": "https://commons.wikimedia.org/wiki/File:Turdus_merula.jpg",
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Turdus_merula.jpg?width=960",
        "author": "Adam Kumiszcza",
        "license": "CC BY 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
        "licenseChecked": "2026-12-23",
        "modified": false
      }
    ]
  },
  {
    "id": "ptaci:sýkora modřinka",
    "latin": "Cyanistes caeruleus",
    "hint": "Modré temeno a křídla, bílá tvář s tmavým proužkem přes oko.",
    "photos": [
      {
        "file": "Cyanistes caeruleus.jpg",
        "source": "https://commons.wikimedia.org/wiki/File:Cyanistes_caeruleus.jpg",
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Cyanistes_caeruleus.jpg?width=960",
        "author": "Mr. Lvíčátko",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
        "licenseChecked": "2026-12-23",
        "modified": false
      }
    ]
  },
  {
    "id": "ptaci:červenka obecná",
    "latin": "Erithacus rubecula",
    "hint": "Oranžová tvář a hruď u dospělců; svrchu hnědá.",
    "photos": [
      {
        "file": "European Robin Erithacus rubecula.jpg",
        "source": "https://commons.wikimedia.org/wiki/File:European_Robin_Erithacus_rubecula.jpg",
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/European_Robin_Erithacus_rubecula.jpg?width=960",
        "author": "David Croad",
        "license": "CC BY 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
        "licenseChecked": "2026-12-23",
        "modified": false
      }
    ]
  },
  {
    "id": "ptaci:kachna divoká",
    "latin": "Anas platyrhynchos",
    "hint": "Samec ve svatebním šatu se zelenou hlavou; samice hnědě skvrnitá. Modrofialové zrcátko na křídle.",
    "photos": [
      {
        "file": "Anas platyrhynchos - Kačica divá.jpg",
        "source": "https://commons.wikimedia.org/wiki/File:Anas_platyrhynchos_-_Ka%C4%8Dica_div%C3%A1.jpg",
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Anas_platyrhynchos_-_Ka%C4%8Dica_div%C3%A1.jpg?width=960",
        "author": "Marek Novotnak",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
        "licenseChecked": "2026-12-23",
        "modified": false
      },
      {
        "file": "Anas platyrhynchos female (Linnaeus 1758).jpg",
        "source": "https://commons.wikimedia.org/wiki/File:Anas_platyrhynchos_female_(Linnaeus_1758).jpg",
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Anas_platyrhynchos_female_(Linnaeus_1758).jpg?width=960",
        "author": "Michael Gäbler",
        "license": "CC BY 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
        "licenseChecked": "2026-12-23",
        "modified": false
      }
    ]
  },
  {
    "id": "savci:liška obecná",
    "latin": "Vulpes vulpes",
    "hint": "Špičatá tlama, vztyčené uši a huňatý ocas, často s bílou špičkou.",
    "photos": [
      {
        "file": "Vulpes vulpes (52022762110).jpg",
        "source": "https://commons.wikimedia.org/wiki/File:Vulpes_vulpes_(52022762110).jpg",
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Vulpes_vulpes_(52022762110).jpg?width=960",
        "author": "xulescu_g",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
        "licenseChecked": "2026-12-23",
        "modified": false
      }
    ]
  }
];
