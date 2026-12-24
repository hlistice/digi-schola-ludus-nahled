/* Autorské pilotní úlohy DSL. Odborná a kurikulární kontrola před nasazením. */
const THEORY_GAMES = [
  {
    "id": "rorýs",
    "name": "Rorýs obecný",
    "topic": "Hnízdění",
    "type": "choice",
    "question": "Které opatření nejlépe zachová možnost hnízdění rorýse při zateplování budovy?",
    "answer": "Zachovat vhodné hnízdní otvory nebo zajistit odpovídající náhradu",
    "other": [
      "Umístit otevřené misky s blátem pod římsy",
      "Instalovat pouze krmítka se semeny",
      "Vysadit keře u paty budovy bez zachování hnízdních dutin"
    ],
    "feedback": "Rorýs využívá dutiny a štěrbiny ve stavbách. Krmítko nenahrazuje hnízdiště.",
    "trait": "Využívá štěrbiny ve stavbách k hnízdění.",
    "review": "pilot-draft"
  },
  {
    "id": "brhlik",
    "name": "Brhlík lesní",
    "topic": "Hnízdění",
    "type": "tf",
    "question": "Brhlík si může zmenšit vletový otvor hnízdní dutiny hlínou.",
    "answer": "Pravda",
    "other": [
      "Nepravda"
    ],
    "feedback": "Využívá existující dutiny a může upravit jejich vchod hlínou.",
    "trait": "Zmenšuje vletový otvor dutiny hlínou.",
    "review": "pilot-draft"
  },
  {
    "id": "jiricka",
    "name": "Jiřička obecná",
    "topic": "Hnízdění",
    "type": "choice",
    "question": "Jak vypadá typické hnízdo jiřičky?",
    "answer": "Uzavřené blátěné hnízdo s malým vletovým otvorem",
    "other": [
      "Otevřená polokulovitá blátěná miska uvnitř budovy",
      "Volná plošina z větviček na římse",
      "Hnízdní dutina vystlaná peřím bez bláta"
    ],
    "feedback": "Jiřičky stavějí blátěná hnízda často pod římsami budov.",
    "trait": "Staví uzavřené blátěné hnízdo s malým otvorem.",
    "review": "pilot-draft"
  },
  {
    "id": "kalous",
    "name": "Kalous ušatý",
    "topic": "Potrava",
    "type": "fill",
    "question": "Jak nazýváme vyvržené nestravitelné zbytky kořisti sov, například srst a kosti?",
    "answer": "vývržky",
    "other": [
      "vývržek"
    ],
    "feedback": "Vývržky poskytují informace o složení potravy.",
    "trait": "Vyvrhuje vývržky s nestravitelnými zbytky kořisti.",
    "review": "pilot-draft"
  },
  {
    "id": "rohac",
    "name": "Roháč obecný",
    "topic": "Vývoj",
    "type": "choice",
    "question": "Co larvy roháče obecného potřebují ke svému vývoji?",
    "answer": "Rozkládající se dřevo listnatých stromů",
    "other": [
      "Živé listy dubů v koruně",
      "Humózní půda bez dřevních zbytků",
      "Živá zelená pletiva mladých kořenů"
    ],
    "feedback": "Larvy se vyvíjejí v rozkládajícím se dřevě, často v pařezech a kořenech.",
    "trait": "Larvy se vyvíjejí v rozkládajícím se dřevě.",
    "review": "pilot-draft"
  },
  {
    "id": "bruslar",
    "name": "Bruslařky",
    "topic": "Adaptace",
    "type": "fill",
    "question": "Jaký fyzikální jev umožňuje bruslařkám pohyb na vodní hladině?",
    "answer": "povrchové napětí",
    "other": [
      "povrchové napětí vody"
    ],
    "feedback": "Dlouhé nohy s nesmáčivými chloupky pomáhají rozložit zatížení hladiny.",
    "trait": "Využívají povrchové napětí vody.",
    "review": "pilot-draft"
  },
  {
    "id": "chrostik",
    "name": "Chrostíci (larvy)",
    "topic": "Vývoj",
    "type": "tf",
    "question": "Larvy všech chrostíků musí mít přenosnou schránku.",
    "answer": "Nepravda",
    "other": [
      "Pravda"
    ],
    "feedback": "Schránky vytváří mnoho druhů, jiné larvy jsou volně žijící nebo stavějí sítě.",
    "trait": "Mnohé larvy si stavějí schránky ze zrnek písku či rostlin.",
    "review": "pilot-draft"
  },
  {
    "id": "plovatka",
    "name": "Plovatka bahenní",
    "topic": "Dýchání",
    "type": "choice",
    "question": "Proč plovatka bahenní vystupuje k hladině?",
    "answer": "Aby přijala atmosférický kyslík do plicní dutiny",
    "other": [
      "Aby přijala kyslík žábrami z vody u hladiny",
      "Aby doplnila zásobu vzduchu pod krovky",
      "Aby využila dýchací sifon na konci zadečku"
    ],
    "feedback": "Je to sladkovodní plicnatý plž.",
    "trait": "Přijímá atmosférický kyslík u vodní hladiny.",
    "review": "pilot-draft"
  },
  {
    "id": "tresavka",
    "name": "Třesavka velká",
    "topic": "Chování",
    "type": "choice",
    "question": "Co může třesavka velká dělat při vyrušení v síti?",
    "answer": "Rychle rozkmitat tělo a síť",
    "other": [
      "Opustit síť a ukrýt se pod vodní hladinou",
      "Vystřelovat žahavé chlupy směrem k predátorovi",
      "Svinout se do uzavřeného klubíčka s tvrdými kryty"
    ],
    "feedback": "Rychlé kmitání je jednou z jejích obranných reakcí.",
    "trait": "Při vyrušení rozkmitává tělo v síti.",
    "review": "pilot-draft"
  },
  {
    "id": "zakozka",
    "name": "Zákožka svrabová",
    "topic": "Parazitismus",
    "type": "choice",
    "question": "V jaké části lidské kůže vytváří samice zákožky chodbičky?",
    "answer": "V rohové vrstvě pokožky",
    "other": [
      "V podkožním tuku",
      "V hlubokých vrstvách škáry",
      "V mazových žlázách"
    ],
    "feedback": "Samice roztoče žije v rohové vrstvě epidermis.",
    "trait": "Samice vytváří chodbičky v rohové vrstvě pokožky.",
    "review": "pilot-draft"
  },
  {
    "id": "dlouhoretka",
    "name": "Dlouhoretka obecná",
    "topic": "Rozmnožování",
    "type": "tf",
    "question": "Dlouhoretka obecná je samotářská včela zásobující larvy pylem.",
    "answer": "Nepravda",
    "other": [
      "Pravda"
    ],
    "feedback": "Je to samotářská vosa; larvám přináší ulovený hmyz, hlavně mouchy.",
    "trait": "Larvy zásobuje uloveným hmyzem, zejména mouchami.",
    "review": "pilot-draft"
  },
  {
    "id": "jecmen",
    "name": "Ječmen myší",
    "topic": "Šíření",
    "type": "choice",
    "question": "Jak mohou drsné osiny ječmene myšího napomáhat šíření?",
    "answer": "Zachycují se na srsti či oděvu",
    "other": [
      "Rozptylují se především vystřelováním plodů",
      "Umožňují vznik plovoucího plodu",
      "Tvoří chmýr pro dálkový transport větrem"
    ],
    "feedback": "Přichycení diaspor na povrch těla živočicha je epizoochorie.",
    "trait": "Drsné osiny se mohou zachytit na srsti.",
    "review": "pilot-draft"
  },
  {
    "id": "porostnice",
    "name": "Porostnice mnohotvárná",
    "topic": "Rozmnožování",
    "type": "choice",
    "question": "Který útvar porostnici pomáhá v nepohlavním rozmnožování?",
    "answer": "Rozmnožovací pohárky s tělísky",
    "other": [
      "Výtrusnice na sporofytu jako zdroj nepohlavních tělísek",
      "Pylové váčky",
      "Podzemní hlízky s očky"
    ],
    "feedback": "Játrovka může vytvářet rozmnožovací tělíska v pohárcích.",
    "trait": "Vytváří pohárky s rozmnožovacími tělísky.",
    "review": "pilot-draft"
  },
  {
    "id": "locika",
    "name": "Locika kompasová",
    "topic": "Adaptace",
    "type": "choice",
    "question": "Jak může svislá orientace listových čepelí pomoci locice v horku?",
    "answer": "Omezit dopad poledního slunečního záření na plochu čepele",
    "other": [
      "Zvětšit osluněnou plochu čepele v poledne",
      "Zamezit příjmu vody kořeny",
      "Zvýšit vystavení čepele nejsilnějšímu polednímu záření"
    ],
    "feedback": "Orientace listů může omezit jejich přehřívání a zatížení v poledne.",
    "trait": "Orientace listů omezuje jejich vystavení polednímu slunci.",
    "review": "pilot-draft"
  },
  {
    "id": "jitrocel",
    "name": "Jitrocel větší",
    "topic": "Šíření",
    "type": "choice",
    "question": "Jak může zvlhčení pomáhat šíření semen jitrocele?",
    "answer": "Semena slizovatí a přilnou k povrchům",
    "other": [
      "Šíří se vystřelováním z vysychajícího plodu",
      "Mají křídlaté osemení pro šíření větrem",
      "Mají háčkovité listeny zachycující se v srsti"
    ],
    "feedback": "Sliz může přispívat k přichycení semen například k obuvi.",
    "trait": "Semena za vlhka slizovatí.",
    "review": "pilot-draft"
  },
  {
    "id": "svlacec",
    "name": "Svlačec rolní",
    "topic": "Stavba",
    "type": "tf",
    "question": "Svlačec se kolem opory ovíjí lodyhou, nikoli úponky.",
    "answer": "Pravda",
    "other": [
      "Nepravda"
    ],
    "feedback": "Jeho ovíjivá lodyha umožňuje růst vzhůru podél opory.",
    "trait": "Pne se ovíjením lodyhy.",
    "review": "pilot-draft"
  },
  {
    "id": "mlok",
    "name": "Mlok skvrnitý",
    "topic": "Vývoj",
    "type": "choice",
    "question": "Co samice mloka skvrnitého v našich podmínkách obvykle vypouští do vody?",
    "answer": "Vyvinuté larvy",
    "other": [
      "Vajíčka v rosolovitých shlucích",
      "Vajíčka jednotlivě přichycená k listům rostlin",
      "Vajíčka v dlouhých rosolovitých provazcích"
    ],
    "feedback": "Larvy mloka dokončují vodní vývoj před přechodem na souš.",
    "trait": "Samice obvykle vypouští vyvinuté larvy do vody.",
    "review": "pilot-draft"
  },
  {
    "id": "rosnicka",
    "name": "Rosnička zelená",
    "topic": "Adaptace",
    "type": "choice",
    "question": "Jaká struktura pomáhá rosničce při šplhání?",
    "answer": "Přilnavé terčíky na koncích prstů",
    "other": [
      "Široké plovací blány bez přilnavých zakončení",
      "Zvětšené patní mozoly pro hrabání",
      "Dlouhé zadní končetiny bez přilnavých terčíků"
    ],
    "feedback": "Přilnavé prstové terčíky umožňují pohyb po vegetaci.",
    "trait": "Při šplhání využívá přilnavé prstové terčíky.",
    "review": "pilot-draft"
  },
  {
    "id": "uzovka",
    "name": "Užovka obojková",
    "topic": "Rozmnožování",
    "type": "choice",
    "question": "Proč může být kompost vhodným místem pro kladení vajec užovky?",
    "answer": "Rozklad organické hmoty uvolňuje teplo",
    "other": [
      "Vysoká koncentrace soli v kompostu",
      "Stálé úplné zaplavení vodou",
      "Nízká teplota zpomalující embryonální vývoj"
    ],
    "feedback": "Teplo rozkládající se organické hmoty může podporovat vývoj vajec.",
    "trait": "Využívá teplo rozkládající se organické hmoty pro vývoj vajec.",
    "review": "pilot-draft"
  },
  {
    "id": "krtek",
    "name": "Krtek obecný",
    "topic": "Potrava",
    "type": "choice",
    "question": "Která skupina kořisti je pro krtka významná?",
    "answer": "Žížaly",
    "other": [
      "Především semena trav",
      "Především zelené části rostlin",
      "Především houby a jejich podhoubí"
    ],
    "feedback": "Krtek vyhledává půdní bezobratlé, zejména žížaly.",
    "trait": "Loví půdní bezobratlé včetně žížal.",
    "review": "pilot-draft"
  },
  {
    "id": "hranostaj",
    "name": "Hranostaj",
    "topic": "Adaptace",
    "type": "choice",
    "question": "Který znak pomáhá poznat hranostaje i v bílém zimním šatu?",
    "answer": "Černá špička ocasu",
    "other": [
      "Pravidelné příčné pruhy na hřbetě",
      "Tmavá špička ušních boltců místo špičky ocasu",
      "Výrazný bílý límec jako jediný určovací znak"
    ],
    "feedback": "Černá špička ocasu zůstává významným znakem i při zimním přebarvení.",
    "trait": "Má černou špičku ocasu i v bílém zimním šatu.",
    "review": "pilot-draft"
  },
  {
    "id": "kolcava",
    "name": "Kolčava",
    "topic": "Adaptace",
    "type": "choice",
    "question": "Jak štíhlé tělo kolčavy souvisí s lovem?",
    "answer": "Umožňuje pronikat do chodeb drobných hlodavců",
    "other": [
      "Umožňuje hloubit široké úkryty silnými hrabavými končetinami",
      "Umožňuje zachycovat kořist při letu",
      "Umožňuje uchopovat potravu chápavým ocasem"
    ],
    "feedback": "Úzké pružné tělo pomáhá kolčavě pronikat do nor kořisti.",
    "trait": "Štíhlé tělo jí umožňuje pronikat do nor hlodavců.",
    "review": "pilot-draft"
  },
  {
    "id": "veverka",
    "name": "Veverka obecná",
    "topic": "Chování",
    "type": "tf",
    "question": "Veverka obecná upadá na celou zimu do pravého zimního spánku.",
    "answer": "Nepravda",
    "other": [
      "Pravda"
    ],
    "feedback": "V zimě může omezit aktivitu a využívat hnízdo i zásoby, ale nehibernuje.",
    "trait": "V zimě využívá zásoby potravy, neupadá do pravé hibernace.",
    "review": "pilot-draft"
  }
];
