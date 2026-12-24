/* Autorská pilotní banka. Přesná shoda se studijním textem dosud nebyla znovu ověřena. */
const DSL_SET_ACTIVITIES = [
  {
    "id": "origin-61-cd",
    "title": "Kam patřím?",
    "chapter": "04",
    "scope": "Česká republika · příklady podle výukového kontextu",
    "review": "Pracovní banka. Původní příklady a klasifikace čekají na kontrolu podle brožury.",
    "sets": [
      {
        "id": "natural",
        "title": "Původní a přirozeně se šířící",
        "description": "Bez zavlečení člověkem",
        "zones": [
          {
            "id": "native",
            "title": "Původní",
            "description": "Bez doložené expanze v tomto příkladu"
          },
          {
            "id": "exp",
            "title": "Expanzní",
            "description": "Výrazné přirozené rozšiřování areálu nebo růst početnosti"
          }
        ]
      },
      {
        "id": "introduced",
        "title": "Nepůvodní",
        "description": "Zavlečené člověkem",
        "zones": [
          {
            "id": "alien",
            "title": "Nepůvodní",
            "description": "Bez doložené invaze v tomto příkladu"
          },
          {
            "id": "inv",
            "title": "Invazní nepůvodní",
            "description": "Nepůvodní druhy, které se šíří a ohrožují biodiverzitu"
          }
        ]
      }
    ],
    "records": [
      {
        "id": "hrdlicka",
        "name": "Hrdlička zahradní",
        "zone": "exp",
        "feedback": "Rozšířila areál do střední Evropy samovolně, bez zavlečení člověkem.",
        "scenario": "Pták přirozeně osídlil nová území v Evropě, aniž jej tam člověk přivezl.",
        "review": "draft"
      },
      {
        "id": "kopriva",
        "name": "Kopřiva dvoudomá",
        "zone": "exp",
        "feedback": "Původní druh; na stanovišti bohatém na živiny se může výrazně rozrůstat.",
        "scenario": "Původní rostlina na živinami bohatém stanovišti rychle zvětšuje plochu porostu.",
        "review": "draft"
      },
      {
        "id": "myval",
        "name": "Mýval severní",
        "zone": "inv",
        "feedback": "Nepůvodní druh ze Severní Ameriky; v Evropě se šíří a může negativně ovlivňovat původní faunu.",
        "scenario": "Savec zavlečený z jiného kontinentu se množí ve volné přírodě a může ohrožovat místní živočichy.",
        "review": "draft"
      },
      {
        "id": "nutrie",
        "name": "Nutrie říční",
        "zone": "inv",
        "feedback": "Nepůvodní jihoamerický hlodavec; jeho šíření může poškozovat břehovou vegetaci.",
        "scenario": "Hlodavec dovezený z Jižní Ameriky se samostatně šíří podél toků a poškozuje břehovou vegetaci.",
        "review": "draft"
      },
      {
        "id": "brhlik",
        "name": "Brhlík lesní",
        "zone": "native",
        "feedback": "Původní druh; v této úloze není uváděn jako příklad expanze.",
        "scenario": "Pták je přirozenou součástí místní fauny; v popisu není doloženo výrazné rozšiřování areálu ani početnosti.",
        "review": "draft"
      },
      {
        "id": "dub",
        "name": "Dub letní",
        "zone": "native",
        "feedback": "Původní dřevina; zde není příkladem expanzního chování.",
        "scenario": "Dřevina se na území vyskytuje přirozeně; zadání nepopisuje výraznou expanzi.",
        "review": "draft"
      },
      {
        "id": "bazant",
        "name": "Bažant obecný",
        "zone": "alien",
        "feedback": "Zavlečený z Asie; zde příklad nepůvodního druhu, bez tvrzení o invazi.",
        "scenario": "Ptáka na naše území vysadil člověk; zadání nedokládá invazní šíření ani jeho dopady.",
        "review": "draft"
      },
      {
        "id": "kralik",
        "name": "Králík divoký",
        "zone": "alien",
        "feedback": "Na našem území nepůvodní; zde příklad zavlečeného druhu, bez tvrzení o invazi v jiných částech světa.",
        "scenario": "Savec byl na naše území zavlečen; v zadání není doložena invaze. V jiném regionu může být hodnocen jinak.",
        "review": "draft"
      },
      {
        "id": "krizak",
        "name": "Křižák pruhovaný",
        "zone": "exp",
        "feedback": "Příkladem přirozeného rozšiřování areálu bez zavlečení člověkem.",
        "scenario": "Pavouk samovolně osídlil další oblasti, které mu poskytují vhodné podmínky.",
        "review": "draft"
      },
      {
        "id": "plzak",
        "name": "Plzák španělský",
        "zone": "inv",
        "feedback": "V českém výukovém kontextu příklad invazního nepůvodního druhu; šíří se i na narušených stanovištích.",
        "scenario": "Zavlečený plž se výrazně šíří a může negativně působit na místní společenstva.",
        "review": "draft"
      },
      {
        "id": "brslice",
        "name": "Bršlice kozí noha",
        "zone": "exp",
        "feedback": "Původní rostlina schopná výrazného rozrůstání na příhodných stanovištích.",
        "scenario": "Původní bylina díky vegetativnímu množení vytváří rozsáhlý souvislý porost.",
        "review": "draft"
      },
      {
        "id": "slez",
        "name": "Sléz přehlížený",
        "zone": "alien",
        "feedback": "V původním výukovém návrhu příklad zdomácnělého nepůvodního druhu; invazní chování zde nedokládáme.",
        "scenario": "Zdomácnělá rostlina byla do oblasti zavlečena; zadání nedokládá invazní šíření.",
        "review": "draft"
      }
    ]
  }
];
