import { withBase } from '../../utils/paths';
import type {
  VisualAsset,
  MapStep,
  CityMarker,
  RouteLine,
  PropagandaCase,
  ActorFate,
} from '../antakya1098';
import type { ChronicleStage } from '../hittin1187';

export const didgoriCompassScenesEn = [
  { id: 'prolog', shortLabel: 'Prologue' },
  { id: 'sahne-harita', shortLabel: '01 · Kutaisi to Didgori & Tbilisi' },
  { id: 'sahne-propaganda', shortLabel: '02 · Myth & Source Criticism' },
  { id: 'sahne-ordu', shortLabel: '03 · David IV & the Kipchak Gambit' },
  { id: 'sahne-canlandirma', shortLabel: '03B · 3D Battle Replay' },
  { id: 'sahne-kopru-kapisi', shortLabel: '04 · Didgori (1121) & Tbilisi (1122)' },
  { id: 'sahne-ihanet', shortLabel: '05 · Fates of Six Key Actors' },
  { id: 'sahne-bilanco', shortLabel: '06 · Golden Age, Dating & Balance' },
];

export const didgoriHeroVisualsEn: {
  prologue: VisualAsset;
  propagandaStGeorge: VisualAsset;
  coalitionCamp: VisualAsset;
  battleDidgori4A: VisualAsset;
  tbilisiCharter4B: VisualAsset;
  post1121Ani: VisualAsset;
} = {
  prologue: {
    src: withBase('/images/arsiv/didgori-1121/prologue-gelati-david-fresco.jpg'),
    badge: 'GELATI MONASTERY ROYAL FOUNDER FRESCO · KUTAISI',
    caption:
      'King David IV the Builder of Georgia (Davit Aghmashenebeli, r. 1089–1125) Holding the Architectural Model of Gelati Cathedral in His Left Hand and the Foundation Charter Scroll in His Right: North Wall Founder Portrait',
    credit:
      'Cathedral of the Nativity of the Virgin, Gelati Monastery, Kutaisi; National Archives of Georgia Expedition Photograph (Public Domain)',
    isEngraving: false,
    objectPosition: 'center 24%',
  },
  propagandaStGeorge: {
    src: withBase('/images/arsiv/didgori-1121/propaganda-st-george-georgian-icon.jpg'),
    badge: 'GEORGIAN NATIONAL MUSEUM · CLOISONNÉ ENAMEL (MINANKARI) ON GOLD',
    caption:
      'St. George (წმინდა გიორგი) Slaying the Dragon on a White Warhorse: The Martial Saint Iconography Echoing Kartlis Tskhovreba’s Account of Heavenly Leadership at Didgori',
    credit:
      'Shalva Amiranashvili Museum of Fine Arts / Georgian National Museum, Tbilisi, Cloisonné Enamel on Gold (Public Domain)',
    objectPosition: 'center 34%',
  },
  coalitionCamp: {
    src: withBase('/images/arsiv/didgori-1121/army-david-iv-coin-bm.jpg'),
    badge: 'BRITISH MUSEUM REG. 1857,1226.7 · UNIQUE COPPER FOLLIS OF DAVID IV',
    caption:
      'Unique Copper Coin of David IV After Renouncing Byzantine Court Titles: Depicting the King in Imperial Stemma Crown and Loros with Globus Cruciger; Reverse Asomtavruli Legend Reads “King of the Abkhazians, Kartvelians, Ranians, Kakhetians, and Armenians”',
    credit:
      'Copper Follis of King David IV (c. 1118–1125), British Museum Collection, Reg. 1857,1226.7 (Public Domain)',
    objectPosition: 'center center',
  },
  battleDidgori4A: {
    src: withBase('/images/arsiv/didgori-1121/battle-kartlis-tskhovreba-ms.jpg'),
    badge: 'SECOND JRUCHI GOSPELS (MSS H-1667) · 12TH-CENTURY GEORGIAN ILLUMINATION',
    caption:
      'Contemporary 12th-Century Bagratid Georgian Battle and Siege Illumination on Gold Leaf: Caucasian Warriors in Lamellar Armor with Round Shields, Bows, and Spears',
    credit:
      'Second Jruchi Four Gospels (MSS H-1667), Korneli Kekelidze Georgian National Centre of Manuscripts, Tbilisi (12th Century, Public Domain)',
    objectPosition: 'center 48%',
  },
  tbilisiCharter4B: {
    src: withBase('/images/arsiv/didgori-1121/tbilisi-baths-mosque-prokudin.jpg'),
    badge: 'PROKUDIN-GORSKII EARLY COLOR ARCHIVE · OLD TBILISI MOSQUE, BATHS & METEKHI',
    caption:
      'The Multi-Confessional Urban Fabric of Old Tbilisi from Sololaki Ridge: Mosque by the Kura River, Abanotubani (“Bath of Isma‘il”) Sulfur Baths Quarter, Churches, and Metekhi Cliff — The Living Urban Legacy of the 1122 Tbilisi Charter Witnessed by Ibn al-Azraq in 1153',
    credit:
      'Sergei Mikhailovich Prokudin-Gorskii Collection, Library of Congress, LC-DIG-prokc-21562 (c. 1905–1915, Public Domain)',
    objectPosition: 'center 58%',
  },
  post1121Ani: {
    src: withBase('/images/arsiv/didgori-1121/aftermath-ani-walls-historic.jpg'),
    badge: 'HISTORIC ARCHIVE PHOTOGRAPH · MEDIEVAL WALLS OF ANI & CROSS TOWER (PRE-1917)',
    caption:
      'Double Northern Fortifications and Black-Tuff Cross-Inlaid Towers of Medieval Ani, Taken Over by David IV from the Shaddadids in August 1124: Southern Threshold of Georgia’s “Golden Age” (Okros Khana)',
    credit:
      'Early 20th-Century Archival Photograph, Northern Walls and Cross Tower of Ani (Pre-1917 Print, Public Domain)',
    objectPosition: 'center 46%',
  },
};

export const didgoriPrologueConfigEn = {
  badges: [
    { text: 'DOSSIER 05 · INTERACTIVE DOCUMENTARY', variant: 'east' as const },
    { text: 'ACADEMIC ADVISORY & GEORGIAN TRANSLATION: ASSOC. PROF. DR. AYŞE BEYZA ERCAN', variant: 'west' as const },
    { text: 'CLASSICAL GEORGIAN, ARABIC, LATIN & ARMENIAN PRIMARY SOURCES', variant: 'turquoise' as const },
  ],
  titleMain: 'Coalition in the Gorge and the Kipchak Gambit:',
  titleAccent: 'David IV, the 12 August 1121 Victory of Didgori, and 1122 Tbilisi',
  leadHtml:
    'Driven into the forests by the 1080 <em>Didi Turkoba</em> (“Great Turkish Invasion”) and forced to pay tribute to the Great Seljuk treasury, how did the Kingdom of Georgia within three decades bring down Kipchak forces under <strong>Atrak, son of Sharagan/Sharukhan</strong>, from the North Caucasus, rout Najm al-Din Ilghazi’s coalition at <strong>Didgori on 12 August 1121</strong> in under three hours, and — upon capturing <strong>Tbilisi the following year (1122)</strong> after four centuries of Muslim rule — enact the <strong>Tbilisi Charter</strong> envied even in Baghdad? Read the original passages of <em>Kartlis Tskhovreba</em>, <strong>Ibn al-Athir</strong>, <strong>Ibn al-Azraq</strong>, <strong>Matthew of Edessa</strong>, and <strong>Walter the Chancellor</strong> side by side.',
  visual: didgoriHeroVisualsEn.prologue,
  chronometer: [
    {
      year: '1089 & 1104',
      desc: 'Accession of 16-year-old David IV, Ruisi–Urbnisi church council, and Giorgi Chkondideli’s chancellorship',
    },
    {
      year: '1118',
      desc: 'Kipchaks settled via the Dariali Pass: an army of 40,000 elite warriors and ~5,000 royal retainers (monani)',
    },
    {
      year: '12 August 1121',
      desc: 'Battle of Didgori (“Dzlevay Sakvirveli”): Ilghazi–Dubays coalition routed in the gorge within three hours',
      active: true,
    },
    {
      year: '1122 (Next Year)',
      desc: 'Capture of Tbilisi after 400 years of Muslim rule, new royal residence, and the Tbilisi Charter for Muslims',
    },
  ],
};

export const didgoriCitiesEn: CityMarker[] = [
  {
    id: 'kutaisi',
    name: 'Kutaisi & Gelati Monastery',
    historicalName: 'Pre-1122 Royal Seat · 1106 Gelati Academy (“Second Athens”)',
    coords: [42.736, 42.286],
    faction: 'georgian',
  },
  {
    id: 'ruisi-urbnisi',
    name: 'Ruisi – Urbnisi',
    historicalName: '1103/1104 Church Council & Centralization Reform',
    coords: [43.968, 42.023],
    faction: 'georgian',
  },
  {
    id: 'mtskheta',
    name: 'Mtskheta & Jvari',
    historicalName: 'Kura–Aragvi Confluence · Inner Kartli Gateway',
    coords: [44.71944, 41.84639],
    faction: 'georgian',
  },
  {
    id: 'zedazeni-ertsukhi',
    name: 'Ertsukhi & Kakheti-Hereti',
    historicalName: '1104 Unification of Kakheti–Hereti & Victory at Ertsukhi',
    coords: [45.1508, 41.9078],
    faction: 'georgian',
  },
  {
    id: 'samshvilde',
    name: 'Samshvilde Fortress',
    historicalName: '1110 Kvemo Kartli Conquest by Giorgi Chkondideli',
    coords: [44.50556, 41.50722],
    faction: 'georgian',
  },
  {
    id: 'rustavi',
    name: 'Rustavi',
    historicalName: '1115 Kura Crossing Fortress · Eastern Supply Lock on Tbilisi',
    coords: [45.01167, 41.54361],
    faction: 'georgian',
  },
  {
    id: 'lori',
    name: 'Lori Fortress (Tashir)',
    historicalName: '1118 Conquest · Seat of the Amirspasalar',
    coords: [44.41261, 41.01264],
    faction: 'georgian',
  },
  {
    id: 'dariali',
    name: 'Dariali Pass (Gate of the Alans)',
    historicalName: '1118 Seizure of the Caucasian Gates · Alan–Kipchak Truce',
    coords: [44.6225, 42.74472],
    faction: 'hydrology',
  },
  {
    id: 'kipchak-terek',
    name: 'Terek Steppe (Kipchak–Alan Corridor)',
    historicalName: '1118 Migration Departure of Atrak, Son of Sharagan/Sharukhan',
    coords: [44.6775, 43.04],
    faction: 'hydrology',
  },
  {
    id: 'mardin',
    name: 'Mardin (Qal‘at Mardin)',
    historicalName: '1121 Campaign Base of Artuqid Emir Najm al-Din Ilghazi',
    coords: [40.735, 37.31306],
    faction: 'seljuk',
  },
  {
    id: 'silvan-erzen',
    name: 'Mayyafariqin (Silvan) & Arzan',
    historicalName: 'Home of Ibn al-Azraq · November 1122 Burial of Ilghazi',
    coords: [41.00561, 38.14115],
    faction: 'seljuk',
  },
  {
    id: 'erzurum-1121',
    name: 'Erzurum (Arzan al-Rum)',
    historicalName: '1121 Staging Point Where Ilghazi Left Qadi Ibn Nubata & His Vizier',
    coords: [41.27694, 39.90861],
    faction: 'seljuk',
  },
  {
    id: 'kars-1121',
    name: 'Kars (Wilayat al-Qars)',
    historicalName: '1121 Entry of Ilghazi & Dubays into Javakheti–Trialeti',
    coords: [43.09583, 40.60778],
    faction: 'seljuk',
  },
  {
    id: 'trialeti-manglisi',
    name: 'Trialeti & Manglisi',
    historicalName: 'August 1121 Coalition Advance (Upper Algeti Basin)',
    coords: [44.38444, 41.69694],
    faction: 'seljuk',
  },
  {
    id: 'didgori',
    name: 'Mount Didgori & Nichbisi Gorge',
    historicalName: '12 August 1121 “Dzlevay Sakvirveli” (Miraculous Victory) · Three-Hour Collapse',
    coords: [44.51081, 41.76036],
    faction: 'georgian',
  },
  {
    id: 'digomi',
    name: 'Dighomi Plain',
    historicalName: 'Northwest Threshold of Tbilisi · 1080 Winter Pastures & 1121 Pursuit',
    coords: [44.77492, 41.76266],
    faction: 'georgian',
  },
  {
    id: 'tiflis',
    name: 'Tbilisi (Narikala & Bath of Isma‘il)',
    historicalName: 'Captured in 1122 · Royal Residence & 1122 Tbilisi Charter',
    coords: [44.80861, 41.68778],
    faction: 'ayyubid',
  },
  {
    id: 'gence',
    name: 'Ganja (Center of Arran)',
    historicalName: 'Malik Tughril & Atabeg Kuntughdi’s Delayed Eastern Column',
    coords: [46.36056, 40.68278],
    faction: 'seljuk',
  },
  {
    id: 'dvin',
    name: 'Dvin (Duwin)',
    historicalName: 'Departure Point of Shams al-Dawla Tughan Arslan’s Column',
    coords: [44.57914, 40.00464],
    faction: 'seljuk',
  },
  {
    id: 'semahi',
    name: 'Shamakhi (Shirvan)',
    historicalName: '1123 Letter of Sultan Mahmud & Shirvan Confrontation',
    coords: [48.64139, 40.63028],
    faction: 'ayyubid',
  },
  {
    id: 'ani-1124',
    name: 'Ani (Shaddadid Frontier Metropolis)',
    historicalName: 'August 1124 Entry by David IV · Entrusted to Abulet & Ivane Orbeliani',
    coords: [43.57278, 40.5075],
    faction: 'georgian',
  },
  {
    id: 'antakya-kudus',
    name: 'Antioch (Ager Sanguinis / 1119)',
    historicalName: '1098–1099 First Crusade & Ilghazi’s 1119 Field of Blood Victory',
    coords: [36.16, 36.202],
    faction: 'crusader',
  },
];

export const didgoriRoutesEn: RouteLine[] = [
  {
    id: 'david-unification-1104-1118',
    label: 'David IV’s Centralization & Encirclement of Tbilisi (1103–1118)',
    color: '#a78bfa',
    coordinates: [
      [42.736, 42.286],
      [43.35, 42.12],
      [43.968, 42.023],
      [44.71944, 41.84639],
      [44.76556, 41.87111],
      [45.1508, 41.9078],
      [45.01167, 41.54361],
      [44.50556, 41.50722],
      [44.41261, 41.01264],
    ],
  },
  {
    id: 'kipchak-daryal-1118',
    label: '1118 Dariali Pass Expedition & Resettlement of Atrak’s Kipchaks',
    color: '#38bdf8',
    coordinates: [
      [44.6775, 43.04],
      [44.6225, 42.74472],
      [44.64167, 42.65833],
      [44.45394, 42.50458],
      [44.69278, 42.34639],
      [44.77, 42.10694],
      [44.71944, 41.84639],
    ],
  },
  {
    id: 'ilghazi-march-1121',
    label: '1121 March of Najm al-Din Ilghazi & Dubays b. Sadaqa (Mardin → Kars → Trialeti → Didgori)',
    color: '#2cc5b3',
    coordinates: [
      [40.735, 37.31306],
      [41.00561, 38.14115],
      [41.685, 37.92528],
      [42.53528, 39.14639],
      [41.88863, 39.96985],
      [41.27694, 39.90861],
      [41.88863, 39.96985],
      [43.09583, 40.60778],
      [43.48611, 41.40556],
      [43.81222, 41.44444],
      [44.08333, 41.58333],
      [44.38444, 41.69694],
      [44.51081, 41.76036],
    ],
  },
  {
    id: 'unjoined-allies-1121',
    label: 'Delayed Eastern Coalition Columns (Malik Tughril from Ganja & Tughan Arslan from Dvin)',
    color: '#2cc5b3',
    dashed: true,
    coordinates: [
      [46.36056, 40.68278],
      [46.01889, 40.82972],
      [45.35, 41.32],
      [44.80861, 41.68778],
      [44.57914, 40.00464],
    ],
  },
  {
    id: 'david-nichbisi-didgori-1121',
    label: '12 August 1121 Nichbisi Gorge Advance & 1122–1124 Tbilisi–Shirvan–Ani Campaigns',
    color: '#d99b4e',
    coordinates: [
      [42.736, 42.286],
      [43.968, 42.023],
      [44.71944, 41.84639],
      [44.50752, 41.82349],
      [44.51081, 41.76036],
      [44.77492, 41.76266],
      [44.80861, 41.68778],
      [48.64139, 40.63028],
      [44.80861, 41.68778],
      [43.57278, 40.5075],
    ],
  },
];

export const didgoriLegendItemsEn = [
  { color: '#a78bfa', label: 'David IV Centralization & Encirclement (1103–1118)' },
  { color: '#38bdf8', label: '1118 Dariali Pass & Kipchak Resettlement Corridor' },
  { color: '#2cc5b3', label: '1121 Ilghazi–Dubays March & Delayed Eastern Columns' },
  { color: '#d99b4e', label: '1121 Didgori Victory · 1122 Tbilisi · 1123–24 Shirvan & Ani' },
];

export const didgoriRingHighlightsEn = [
  { id: 'didgori-gorge-ring', coords: [44.51081, 41.76036] as [number, number], color: '#d99b4e' },
  { id: 'tiflis-1122-ring', coords: [44.80861, 41.68778] as [number, number], color: '#2cc5b3' },
];

export const didgoriMapStepsEn: MapStep[] = [
  {
    id: 'step-1a-didi-turkoba-kutaisi',
    stepLabel: 'STAGE 1A · “DIDI TURKOBA” AND THE 1089 ACCESSION',
    dateBadge: '1080 – 1089',
    locationBadge: 'Kutaisi · Gelati · Kartli · Kura & Iori Valleys',
    title: 'The Great Turkish Invasion (“Didi Turkoba”), the 1088 Earthquake, and a Sixteen-Year-Old King',
    narrative: [
      'From 1080 onward, Emir Ahmad’s victory at Kvelistsikhe and the seasonal entry of Turkmen tribes into the winter and summer pastures of the Kura–Iori valleys inaugurated a profound demographic upheaval termed <strong>“Didi Turkoba” (დიდი თურქობა — the Great Turkish Invasion)</strong> in the Georgian royal chronicle. King Giorgi II traveled to Isfahan and accepted annual tribute (<em>kharaj / ხარაჯაჲ</em>) to Great Seljuk Sultan Malik-Shah; on Easter 1088, a devastating earthquake along the Javakheti–Tmogvi fault further depopulated the realm.',
      'Amid this crisis, in <strong>1089</strong> Giorgi II stepped aside and crowned his only son, sixteen-year-old <strong>David IV</strong>, with his own hands. Operating from the western royal center of <strong>Kutaisi</strong>, the young king restored security across Kartli with agile mobile detachments, neutralized the most formidable rebellious magnate — <em>eristavi</em> <strong>Liparit IV Baghvashi</strong> of Trialeti–Kldekari — and exiled him to Byzantium, re-establishing royal authority.',
    ],
    highlightNote: {
      source:
        'Direct Quote (Translation) · Kartlis Tskhovreba — Life of King of Kings David (ed. Roin Metreveli, Tbilisi 2008, p. 303)',
      text: '“And this was the first Great Turkish Invasion [Didi Turkoba] (in Kronikon 300 [= 1080])... For with the arrival of spring the Turks came, acting according to their custom, and withdrew in winter. In those days there was neither sowing nor harvest; the land lay devastated and turned into forest, and in place of men wild beasts and predators of the fields dwelled there...”',
      tone: 'west',
    },
    camera: {
      center: [43.65, 42.05],
      zoom: 6.9,
      pitch: 46,
      bearing: 14,
    },
    activeRouteIds: ['david-unification-1104-1118'],
    focusCityIds: ['kutaisi', 'tiflis', 'mtskheta'],
    visual: {
      src: withBase('/images/arsiv/didgori-1121/step1a-gelati-monastery.jpg'),
      badge: 'HISTORIC ARCHIVE PHOTOGRAPH · GELATI MONASTERY & ACADEMY (C. 1890)',
      caption: 'Gelati Monastery and Academy Above Kutaisi, Founded by David IV in 1106 (“Second Jerusalem and Second Athens”)',
      credit: 'Library of Congress, Prints & Photographs Division, LC-USZ62-107139 (Public Domain)',
      objectPosition: 'center 42%',
    },
  },
  {
    id: 'step-1b-crusades-tribute-cut',
    stepLabel: 'STAGE 1B · THE CRUSADING SHOCK AND END OF TRIBUTE',
    dateBadge: '1097 – 1099',
    locationBadge: 'Antioch · Jerusalem · Inner Kartli · Avchala & Dighomi',
    title: 'The 1098–1099 Crusading Shock: David IV Halts Seljuk Tribute',
    narrative: [
      'Following the back-to-back deaths of Vizier Nizam al-Mulk and Sultan Malik-Shah in 1092, the Great Seljuk Empire slid into civil war between Berkyaruq and Muhammad Tapar just as the <strong>First Crusade</strong> seized <strong>Antioch in 1098 (Dossier 01)</strong> and <strong>Jerusalem in 1099</strong>. As Seljuk military weight shifted toward Syria and the Jazira, a rare strategic window opened in the Caucasus.',
      'Reading this continental shift immediately, <strong>David IV</strong> ceased paying annual tribute (<em>ხარაჯაჲ</em>) to the Seljuk Sultan in <strong>1099</strong>, broke seasonal Turkmen pressure around Avchala, Dighomi, and the lower Kura–Iori banks, and began repopulating Kartli’s shattered settlements.',
    ],
    highlightNote: {
      source:
        'Direct Quote (Translation) · Kartlis Tskhovreba — Life of King of Kings David (ed. Roin Metreveli, Tbilisi 2008, p. 309)',
      text: '“At that time the Franks appeared and took Jerusalem and Antioch. With God’s aid the land of Kartli revived; David grew strong, multiplied his troops, and no longer paid tribute [ხარაჯაჲ] to the Sultan. Nor could the Turks winter any longer in Kartli, for until then, as soon as winter approached, they used to descend with their forces to Avchala and Dighomi, and lower down along the Kura and Iori, for those were their wintering grounds.”',
      tone: 'west',
    },
    camera: {
      center: [41.8, 39.4],
      zoom: 5.5,
      pitch: 42,
      bearing: -12,
    },
    activeRouteIds: ['david-unification-1104-1118'],
    focusCityIds: ['antakya-kudus', 'kutaisi', 'digomi', 'mtskheta'],
    visual: {
      src: withBase('/images/arsiv/didgori-1121/step1b-mtskheta-kartli-historic.jpg'),
      badge: '19TH-CENTURY KARTLI PANORAMA · MTSKHETA, JVARI & KURA VALLEY',
      caption: 'Ancient Mtskheta (Svetitskhoveli) at the Confluence of the Kura and Aragvi Rivers Beneath Jvari Monastery',
      credit: 'Watercolor by A. N. Golitsyn (1887) After N. Chernetsov’s 1829 Sketch, State Historical Museum, Moscow (Public Domain)',
      objectPosition: 'center 52%',
    },
  },
  {
    id: 'step-1c-ruis-urbnisi-encirclement',
    stepLabel: 'STAGE 1C · RUISI–URBNISI REFORM & ENCIRCLEMENT OF TBILISI',
    dateBadge: '1103/1104 – 1118',
    locationBadge: 'Ruisi–Urbnisi · Ertsukhi · Samshvilde · Rustavi · Lori',
    title: 'Church Reform, Chancellor Giorgi Chkondideli, and Closing the Ring Around Tbilisi',
    narrative: [
      'To dismantle hereditary aristocratic control over bishoprics — long used by feudal magnates (<em>aznauris</em> and <em>eristavis</em>) to defy the crown — David IV convened the landmark <strong>1103/1104 Council of Ruisi–Urbnisi</strong>. Unworthy bishops were deposed, and the highest civil office of royal chief secretary (<em>mtsignobartukhutsesi</em>) was merged with the Archbishopric of Chkondidi and entrusted to the king’s mentor, <strong>Giorgi Chkondideli</strong>.',
      'The newly centralized monarchy opened the eastern and southern locks one by one: <strong>Kakheti–Hereti</strong> was incorporated in <strong>1104</strong> and defended at <strong>Ertsukhi</strong>; then the outer fortress ring feeding Muslim-ruled Tbilisi fell in sequence — <strong>Samshvilde (1110)</strong>, <strong>Rustavi (1115)</strong>, <strong>Gishi (1117)</strong>, and the Tashir stronghold of <strong>Lori (1118)</strong> — isolating Tbilisi from Ganja and Arran.',
    ],
    highlightNote: {
      source:
        'Source Summary · Kartlis Tskhovreba (ed. Roin Metreveli 2008, pp. 310–318) & Ayşe Beyza Ercan (Altın Çağ Dönemi Gürcistan’ının Dâhilî ve Haricî Politikaları, 2023, pp. 30–34)',
      text: 'Having ended feudal capture of the church through the Ruisi–Urbnisi canons, David IV and Giorgi Chkondideli bypassed a premature assault on Tbilisi, instead capturing the canyon fortresses of Samshvilde, Rustavi, and Lori to sever the city’s military supply lines to Ganja and Arran.',
      tone: 'witness',
    },
    camera: {
      center: [44.62, 41.68],
      zoom: 7.75,
      pitch: 50,
      bearing: 22,
    },
    activeRouteIds: ['david-unification-1104-1118'],
    focusCityIds: ['ruisi-urbnisi', 'zedazeni-ertsukhi', 'samshvilde', 'rustavi', 'lori', 'tiflis'],
    visual: {
      src: withBase('/images/arsiv/didgori-1121/step1c-samshvilde-fortress.jpg'),
      badge: 'KVEMO KARTLI CANYON STRONGHOLD · SAMSHVILDE TOWERS',
      caption: 'Samshvilde Fortress, Taken by Giorgi Chkondideli in 1110: Key Canyon Stronghold of Lower Kartli',
      credit: 'Photograph: Aleksey Mukhranoff, 2010 (Wikimedia Commons, CC BY-SA 3.0)',
      objectPosition: 'center 48%',
    },
  },
  {
    id: 'step-1d-daryal-kipchaks-1118',
    stepLabel: 'STAGE 1D · THE DARIALI PASS AND THE KIPCHAK ARMY',
    dateBadge: '1118 – 1119',
    locationBadge: 'Mtskheta · Jvari Pass · Dariali (Alan Gate) · Terek Steppe',
    title: 'Atrak Son of Sharagan/Sharukhan, 40,000 Elite Kipchak Warriors, and the Royal Retinue',
    narrative: [
      'Garrisoning newly won fortresses and matching Seljuk mounted archery without stripping Georgian peasants from the land demanded a permanent cavalry force answerable solely to the crown. Married to <strong>Queen Gurandukht</strong>, daughter of the Kipchak chieftain <strong>Atrak (Otrok), son of Sharagan/Sharukhan</strong> — who had retreated into the North Caucasian steppe as a result of the campaigns of Kievan Grand Prince <strong>Vladimir Monomakh</strong> — David IV turned this dynastic marriage into a state-building maneuver.',
      'In <strong>1118</strong>, crossing the <strong>Dariali Pass</strong> (<em>Gate of the Alans</em>) alongside his chancellor Giorgi Chkondideli, David IV brokered peace between the Ossetians (Alans) and Kipchaks, secured the mountain strongholds, and resettled Atrak’s Kipchak communities with their families inside Georgia. From these settlers he built <strong>an army of 40,000 elite Kipchak warriors</strong> equipped with horses and arms, complemented by a <strong>battle-trained royal guard retinue (<em>მონანი / monani</em>) of roughly 5,000 trusted retainers</strong> (Giorgi Chkondideli died during the Ossetian [Alan] campaign and was buried with solemn honors at Gelati Monastery).',
    ],
    highlightNote: {
      source:
        'Direct Quote (Translation) · Kartlis Tskhovreba — Life of King of Kings David (ed. Roin Metreveli, Tbilisi 2008, pp. 319–320)',
      text: '“...He had brought as his wife the blessed Queen Gurandukht, renowned for her goodness, daughter of Atrak, son of Sharagan/Sharukhan, chieftain of the Kipchaks... He took possession of the fortresses of Dariali and all the gates of the Ossetian (Alan) land and Mount Caucasus, opening a safe passage for the Kipchaks... He settled the Kipchaks with their families in suitable districts; among them were forty thousand elite warriors fit for battle. He equipped them with horses and weapons; moreover, he maintained a battle-trained, trusted royal retinue [მონანი] of about five thousand men, all baptized Christians...”',
      tone: 'witness',
    },
    camera: {
      center: [44.62, 42.42],
      zoom: 7.85,
      pitch: 56,
      bearing: -8,
    },
    activeRouteIds: ['kipchak-daryal-1118', 'david-unification-1104-1118'],
    focusCityIds: ['dariali', 'kipchak-terek', 'mtskheta', 'kutaisi'],
    visual: {
      src: withBase('/images/arsiv/didgori-1121/step1d-dariali-gorge-pass.jpg'),
      badge: 'LIBRARY OF CONGRESS PHOTOCHROM · DARIALI GORGE & TEREK VALLEY',
      caption: 'The Dariali Gorge (Gate of the Alans) Cutting the Greater Caucasus: Strategic Corridor of the 1118 Kipchak Resettlement',
      credit: 'Photochrom Print Collection, Library of Congress, LC-DIG-ppmsc-03812 (c. 1895, Public Domain)',
      objectPosition: 'center 55%',
    },
  },
  {
    id: 'step-1e-ilghazi-coalition-march',
    stepLabel: 'STAGE 1E · ILGHAZI’S COALITION AND THE MARCH TO TRIALETI',
    dateBadge: 'June – Early August 1121',
    locationBadge: 'Mardin · Erzurum · Kars · Trialeti · Manglisi (Ganja & Dvin Columns)',
    title: 'Black-Clad Envoys of Tbilisi, Sultan Mahmud’s Summons, and Unjoined Coalition Columns',
    narrative: [
      'After David IV’s 1120–1121 raids toward Shirvan, Qabala, and Barda‘a, merchants from Tbilisi, Ganja, and Dmanisi dressed in mourning black and appealed to Seljuk Sultan of Iraq <strong>Mahmud b. Muhammad Tapar</strong>. The Sultan commissioned the Artuqid ruler of Mardin, <strong>Najm al-Din Ilghazi</strong>, whose prestige had soared across the Islamic world after annihilating the Crusader army of Antioch at <em>Ager Sanguinis</em> (Tell Afrin) in June 1119.',
      'Marching with his son-in-law, Mazyadid Emir of Hilla <strong>Dubays b. Sadaqa</strong>, along the highland route <strong>Mardin–Erzurum–Kars–Javakheti–Trialeti</strong>, Ilghazi arranged to rendezvous outside Tbilisi with <strong>Malik Tughril of Ganja/Arran</strong> (and Atabeg Kuntughdi) and <strong>Tughan Arslan of Bitlis–Arzan</strong> advancing from Dvin. Yet as <strong>Ibn al-Azraq</strong> explicitly records, Ilghazi and Dubays descended into the confined mountain defiles of <strong>Manglisi–Didgori</strong> before the eastern allied columns had arrived.',
    ],
    highlightNote: {
      source:
        'Direct Quote (Translation) · Ibn al-Azraq al-Fariqi, Ta’rikh Mayyafariqin wa-Amid (BL Or. 5803, fols. 161a–161b; ed. H. F. Amedroz 1908, p. 205 n. 1; cf. C. Hillenbrand 1990, pp. 39–40)',
      text: '“...They reached Arzan al-Rum [Erzurum], where the qadi and vizier stayed behind. [Ilghazi] entered with his troops through the district of Kars and the road of Trialeti; they had agreed that all armies would unite before the gate of Tbilisi. Sultan Tughril Beg moved from the direction of Ganja and Tughan Arslan the Hunchback from Dvin; Najm al-Din [Ilghazi], however, advanced until only half a day’s mountain distance separated him from Tbilisi... The troops of Sultan Tughril Beg and Shams al-Dawla [Tughan Arslan] al-Ahdab had not yet arrived.”',
      tone: 'east',
    },
    camera: {
      center: [43.35, 39.85],
      zoom: 6.05,
      pitch: 46,
      bearing: 18,
    },
    activeRouteIds: ['ilghazi-march-1121', 'unjoined-allies-1121'],
    focusCityIds: ['mardin', 'erzurum-1121', 'kars-1121', 'trialeti-manglisi', 'gence', 'dvin', 'silvan-erzen'],
    visual: {
      src: withBase('/images/arsiv/didgori-1121/step1e-ilghazi-artuqid-coin-mardin.jpg'),
      badge: 'ARTUQID STRONGHOLD · CITADEL OF MARDIN (QAL‘AT MARDIN)',
      caption: 'Citadel of Mardin, Staging Base of Najm al-Din Ilghazi b. Artuq — Victor of 1119 Tell Afrin and Leader of the 1121 Coalition',
      credit: 'Photograph: Dick Osseman / Dosseman (Wikimedia Commons, CC BY-SA 4.0)',
      objectPosition: 'center 38%',
    },
  },
  {
    id: 'step-1f-didgori-battle-1121',
    stepLabel: 'STAGE 1F · 12 AUGUST 1121 VICTORY OF DIDGORI',
    dateBadge: '12 August 1121 (26 Jumada I 515 AH)',
    locationBadge: 'Mount Didgori · Nichbisi Gorge (ნიჩბისის ჴევი) · Manglisi',
    title: 'A Timber-Blocked Gorge, 200 Kipchak Horsemen, and the Three-Hour Rout',
    narrative: [
      'Ascending from Mtskheta up the <strong>Nichbisi Gorge (<em>ნიჩბისის ჴევი</em>)</strong> onto the heights of <strong>Didgori</strong> ~40 km west of Tbilisi (according to <strong>Matthew of Edessa</strong> [TTK 1987, p. 270]: 40,000 elite warriors under King David, 15,000 elite warriors sent by the Kipchak king, 5,000 Alans, and ~100 Franks; <strong>Walter the Chancellor</strong> [II.16, p. 114] gives 200 Frankish knights), David IV ordered the valley’s rear outlets blocked with dense timber barricades so flight was impossible (Walter the Chancellor), while deploying his son <strong>Prince Demetre</strong> on the flanking slopes.',
      'When the two armies confronted each other on the morning of <strong>12 August 1121</strong>, <strong>Ibn al-Athir</strong> records the decisive tactical trigger: <strong>200 Kipchak horsemen</strong> approached the Muslim lines as though seeking quarter (<em>musta’minun</em>), penetrated the vanguard, and suddenly loosed a volley of arrows. Seeing the front line convulse, rear divisions assumed a general rout and crushed one another in the narrow mountain pass. Combined with the flanking assault by David IV and Demetre, the stand lasted <strong>barely three hours</strong>; struck in the head, Ilghazi and Dubays escaped with difficulty as the coalition disintegrated.',
    ],
    highlightNote: {
      source:
        'Direct Quote (Translation) · Kartlis Tskhovreba — Life of King of Kings David (ed. Roin Metreveli, Tbilisi 2008, p. 326)',
      text: '“...King David’s stand against so vast a host lasted up to three hours; they could not withstand even the first onslaught.”',
      tone: 'witness',
    },
    camera: {
      center: [44.52, 41.755],
      zoom: 10.65,
      pitch: 60,
      bearing: -36,
    },
    activeRouteIds: ['ilghazi-march-1121', 'david-nichbisi-didgori-1121'],
    focusCityIds: ['didgori', 'trialeti-manglisi', 'mtskheta', 'tiflis', 'digomi'],
    visual: {
      src: withBase('/images/arsiv/didgori-1121/step1f-didgori-battlefield-ridge.jpg'),
      badge: 'BATTLEFIELD TOPOGRAPHY · MOUNT DIDGORI & TRIALETI RIDGE',
      caption: 'Mount Didgori and the Trialeti Mountain Basin West of Tbilisi: Battlefield of 12 August 1121',
      credit: 'Photograph: Yasuhiro Kojima, 2016 (Wikimedia Commons, CC BY-SA 4.0)',
      objectPosition: 'center 44%',
    },
  },
  {
    id: 'step-1g-tbilisi-1122-shirvan-ani',
    stepLabel: 'STAGE 1G · 1122 TBILISI AND 1123–1124 SHIRVAN & ANI',
    dateBadge: '1122 (Tbilisi) · 1123 (Shirvan) · August 1124 (Ani)',
    locationBadge: 'Tbilisi · Shamakhi (Shirvan) · Ani',
    title: 'Capture of Tbilisi the Next Year (1122), the Tbilisi Charter, and a New Caucasian Equilibrium',
    narrative: [
      'A full year after Didgori, in <strong>1122</strong>, David IV breached the western walls of <strong>Tbilisi</strong> — held under Muslim rule since 645 (first the Ja‘farid Emirate, then a council of city elders) — and moved the royal seat from Kutaisi to Tbilisi. Proclaiming a general <strong>aman</strong> on the third day, the king promulgated the <strong>Tbilisi Charter</strong> — the 1122 covenant of security and privileges inspected directly by Artuqid historian <strong>Ibn al-Azraq al-Fariqi</strong> during his 1153 visit and preserved in <em>Ta’rikh Mayyafariqin wa-Amid</em> — granting Muslims preferential taxation (Georgians 5, Jews 4, Muslims 3 dinars), public adhan and Friday khutba, and protected quarters and bathhouses.',
      'In <strong>1123</strong>, when Sultan Mahmud entered Shirvan and taunted David in a letter — <em>“You are the king of the forests and never descend to the plains!”</em> — David marched with an army containing 50,000 Kipchak warriors and routed Atabeg Aqsunqur of Arran, forcing the Sultan to withdraw from Shamakhi. In <strong>August 1124</strong>, when Shaddadid Emir Abu’l-Aswar Shavur moved to sell <strong>Ani</strong> to the Saltuqids, David IV took the city upon the invitation of its Armenian inhabitants and entrusted its administration to <strong>Abulet and Ivane Orbeliani</strong>.',
    ],
    highlightNote: {
      source:
        'Direct Quote (Translation) · Kartlis Tskhovreba — Life of King of Kings David (ed. Roin Metreveli, Tbilisi 2008, p. 326)',
      text: '“In the following year [1122], the King captured the city of Tbilisi in the very first assault — held for four hundred years by the Persians [Muslim emirs] — and established it for his descendants as an eternal treasury and royal residence.”',
      tone: 'west',
    },
    camera: {
      center: [45.45, 41.25],
      zoom: 6.45,
      pitch: 46,
      bearing: 16,
    },
    activeRouteIds: ['david-nichbisi-didgori-1121'],
    focusCityIds: ['tiflis', 'semahi', 'ani-1124', 'kutaisi'],
    visual: {
      src: withBase('/images/arsiv/didgori-1121/step1g-tbilisi-narikala-historic.jpg'),
      badge: 'LIBRARY OF CONGRESS PHOTOCHROM · NARIKALA CITADEL & KURA GORGE',
      caption: 'Tbilisi, Captured by David IV in 1122 and Made the Royal Capital: Narikala Fortifications, Metekhi, and the Kura River',
      credit: 'Photochrom Print Collection, Library of Congress, LC-DIG-ppmsc-03945 (c. 1895, Public Domain)',
      objectPosition: 'center 54%',
    },
  },
];

export const didgoriPropagandaCasesEn: PropagandaCase[] = [
  {
    id: 'coalition-600k-numbers',
    badge: 'CASE 01 · CRITIQUE OF MEDIEVAL COALITION NUMBERS',
    title: '“Like the Sand of the Sea”: The Claim of 560,000 – 600,000 Coalition Troops',
    verdict: 'Biblical Topos · Realistic Field Ratio ~30,000 vs. ~55,000–60,000',
    claimTag: 'NUMERICAL HYPERBOLE IN CHRISTIAN CHRONICLES (SUMMARY)',
    claimSource:
      'Source Summary · Kartlis Tskhovreba (ed. R. Metreveli 2008, p. 324: “like the sand of the sea”), Matthew of Edessa (§232, tr. H. D. Andreasyan, TTK 1987, pp. 268–270: 560,000) & Walter the Chancellor (II.16, ed. H. Hagenmeyer 1896, pp. 113–114: 600,000 combatants, 400,000 slain)',
    claimQuote:
      'Summary of figures across medieval Christian chronicles: Kartlis Tskhovreba invokes the Old Testament formula that the coalition gathered “in a multitude like the sand of the sea (ვითარცა ქჳშაჲ ზღჳსაჲ)” which the earth could not contain; Matthew of Edessa tallies 560,000 troops under Ilghazi (150,000), Malik Tughril (400,000), and Dubays (10,000); Walter the Chancellor of Antioch alleges 600,000 Muslim troops, claiming 400,000 fell.',
    critiqueSource:
      'Ibn al-Athir (al-Kamil, vol. X, pp. 398–399: ~30,000), Ibn al-Azraq (Amedroz p. 205), Matthew of Edessa (TTK p. 270) & Mountain Gorge Logistics',
    critiqueAnalysis:
      'The constricted mountain defiles of Trialeti–Manglisi–Didgori could neither deploy nor forage hundreds of thousands of horsemen. Tellingly, Ibn al-Athir places the Muslim force at roughly 30,000, while Ibn al-Azraq explicitly states that Malik Tughril’s Ganja column and Tughan Arslan’s Dvin column had not yet reached the field when battle broke out. On the Georgian side, Matthew of Edessa (TTK 1987, p. 270) details 40,000 elite warriors under King David, 15,000 elite warriors sent by the Kipchak king, 5,000 Alans, and ~100 Franks (Walter the Chancellor gives 200 Frankish knights). On 12 August 1121, a unified Georgian–Kipchak army of ~55,000–60,000 thus caught Ilghazi and Dubays’s unjoined ~25,000–30,000 vanguard with both numerical and positional superiority.',
  },
  {
    id: 'st-george-vs-200-kipchaks',
    badge: 'CASE 02 · MIRACLE NARRATIVE VS. STEPPE TACTICAL DECEPTION',
    title: 'Did a “Visible St. George” Break the Enemy, or Did 200 Kipchak Horsemen Feigning Surrender?',
    verdict: 'Hagiographic Miracle Motif ↔ Documented Tactical Deception',
    claimTag: 'KARTLIS TSKHOVREBA (“A” MANUSCRIPT BRANCH) MIRACLE PASSAGE',
    claimSource:
      'Direct Quote (Translation) · Kartlis Tskhovreba — Life of King of Kings David (ed. Roin Metreveli, Tbilisi 2008, p. 325)',
    claimQuote:
      '“For the hand of the Most High God aided him and heavenly power shielded him; the Holy Martyr George visibly and in the sight of all rode before him and struck down with his own arm the lawless heathens marching against him — so much so that even the infidels and ignorant themselves confessed and recounted this miracle of the Great Martyr George.”',
    critiqueSource: 'Ibn al-Athir (al-Kamil, Tornberg vol. X, pp. 398–399) & Walter the Chancellor (Bella Antiochena, II.16, p. 114)',
    critiqueAnalysis:
      'Just as the Gesta Francorum attributed the sudden 1098 collapse outside Antioch to St. George and white-mounted saints (Dossier 01), the A manuscript branch of the Georgian chronicle crowns the abrupt three-hour rout with heavenly intervention (notably absent from the older MQm manuscripts privileged by Metreveli). Ibn al-Athir supplies the concrete battlefield trigger: 200 Kipchak horsemen rode forward as apparent defectors seeking quarter (musta’minun), infiltrated the Muslim vanguard, and unleashed a point-blank arrow storm. Coupled with the shock charge of 200 heavily armored Frankish knights (Walter the Chancellor) and Prince Demetre’s flanking descent, the trapped coalition dissolved in its own bottleneck crush.',
  },
  {
    id: 'franks-crusade-army-myth',
    badge: 'CASE 03 · AUXILIARY CONTINGENT VS. “CRUSADER ARMY” CLAIM',
    title: 'Were the “100–200 Frankish Knights” at Didgori an Independent Crusading Expedition?',
    verdict: 'Small Allied Contingent · Core Force Was Georgian & Kipchak',
    claimTag: 'EUROCENTRIC OVERSTATEMENT OF WESTERN CONTRIBUTION (SUMMARY)',
    claimSource:
      'Source Summary · Walter the Chancellor (Bella Antiochena, II.16.8, p. 114: 200 Franks) & Modern Crusade Historiography Debate',
    claimQuote:
      'Summary of Walter the Chancellor’s emphasis: King David placed his 200 Frankish knights (CC milites Francigenas) at the very front to deliver the opening shock charge; some Western retellings subsequently frame Didgori almost as an eastern victory of the Crusades.',
    critiqueSource:
      'Matthew of Edessa (§232, TTK 1987, p. 270: “about 100” Franks), Kartlis Tskhovreba & Ayşe Beyza Ercan (2023, pp. 42, 45–46)',
    critiqueAnalysis:
      'Matthew of Edessa (TTK 1987, p. 270) counts “about 100 Franks” under David’s command, while Walter the Chancellor (II.16.8, p. 114) gives 200 Frankish knights — roughly 0.2%–0.3% of the ~60,000-strong allied army Matthew enumerates (40,000 elite royal troops, 15,000 Kipchaks, 5,000 Alans). Recognizing a shared enemy in Ilghazi after the 1119 disaster at Ager Sanguinis, Antioch and Jerusalem evidently established diplomatic contact with David IV and dispatched this auxiliary heavy-cavalry detachment (likely via Constantinople’s sea lanes); yet the strategic weight of Didgori rested overwhelmingly on Georgian royal forces and Kipchak cavalry.',
  },
  {
    id: 'prester-john-bruun-1876',
    badge: 'CASE 04 · EUROPE’S “PRESTER JOHN” (PRESBYTER JOHANNES) LEGEND',
    title: 'Was King David IV the Eastern Savior “Prester John” Awaited by Crusader Europe?',
    verdict: 'Philipp Jakob Bruun (1876) Hypothesis · Cautious Historiographical Verdict',
    claimTag: 'OTTO OF FREISING (1145) & BRUUN (1876) GEORGIAN IDENTIFICATION',
    claimSource:
      'Otto of Freising, Chronica (VII.33, ed. A. Hofmeister, MGH 1912, pp. 365–366) & Philipp Jakob Bruun (“Die Verwandlungen des Presbyters Johannes”, 1876, pp. 279–314)',
    claimQuote:
      'Analyzing Bishop Hugh of Jabala’s 1145 report to the Pope — describing a Christian priest-king “Presbyter Johannes” dwelling beyond Persia and Armenia who defeated the Persian-Median monarchs in a bloody three-day battle — Russian scholar Philipp Jakob Bruun (1876) proposed that this figure reflected either Didgori victor King David IV or Georgian supreme commander (amirspasalar) Ivane Orbeliani (Johannes/Ivane) of the 1123–1124 Tbilisi–Ani campaigns.',
    critiqueSource:
      'Modern Western & Georgian Historiographical Audit (Ayşe Beyza Ercan, Altın Çağ Dönemi Gürcistan’ının Dâhilî ve Haricî Politikaları, 2023, pp. 60–61)',
    critiqueAnalysis:
      'Most Western historians link Otto’s 1145 report primarily to Qara Khitai Gür-Khan Yelü Dashi’s 1141 victory over Seljuk Sultan Sanjar at Qatwan. In Georgian historiography, Bruun’s David IV / Ivane Orbeliani hypothesis remains an intriguing possibility neither definitively proven nor dismissed: David IV’s oath to die rather than flee and his Didgori triumph clearly echoed across the Latin East, yet Georgia was already a well-known neighboring Orthodox kingdom to the Crusaders — sitting uneasily with Otto’s portrait of a distant, unknown Nestorian priest-king.',
  },
];

export const didgoriVerifiedFactsEn = [
  {
    title: '1. Opening the Dariali Pass and Building a Standing Royal Army Through Kipchak Settlement',
    sources: 'Kartlis Tskhovreba (Metreveli pp. 319–320), Matthew of Edessa (§232, TTK p. 270) & Ibn al-Athir (vol. X, p. 398)',
    detail:
      'Georgian, Armenian, and Islamic sources concur completely that in 1118 David IV brought Kipchak groups south from the North Caucasus and forged an army of 40,000 elite warriors independent of feudal magnates, decisively tilting the military balance of the South Caucasus.',
  },
  {
    title: '2. Coalition Collapse in Under Three Hours on 12 August 1121 Before Eastern Columns Joined',
    sources:
      'Kartlis Tskhovreba (pp. 324–326), Ibn al-Azraq (Amedroz p. 205), Ibn al-Athir (pp. 398–399), Michael the Syrian (XV.12, vol. III, p. 207) & Walter the Chancellor (II.16)',
    detail:
      'Chronicles in five separate languages confirm that the army under Najm al-Din Ilghazi and Dubays b. Sadaqa was trapped in occupied mountain defiles west of Tbilisi (Didgori), that vanguard disruption triggered a chain-reaction stampede in the gorge, and that Ilghazi withdrew with heavy losses.',
  },
  {
    title: '3. Capture of Tbilisi the Next Year (1122) and the Tbilisi Charter Observed Directly in 1153',
    sources:
      'Kartlis Tskhovreba (Metreveli p. 326) & Ibn al-Azraq al-Fariqi (BL Or. 5803, fols. 163a–163b · 548 AH / 1153 Eyewitness Report)',
    detail:
      'Ending four centuries of Muslim rule in Tbilisi in 1122, David IV followed three days of siege violence with the Tbilisi Charter — granting Muslim merchants and scholars lower annual tax rates, public adhan and Friday khutba, and protected quarters and bathhouses — an arrangement Artuqid historian Ibn al-Azraq personally saw still in full force thirty-one years later in 1153.',
  },
];

export const davidCommanderProfileEn = {
  pill: 'RULER & REFORMER PROFILE',
  name: 'King David IV (“the Builder” / Davit Aghmashenebeli)',
  subtitle: 'King of Unified Georgia · Bagrationi Dynasty (1073 – 24 January 1125, Tbilisi / Burial: Gelati)',
  highlightBox: {
    leftTitle: 'DAVID IV',
    leftHtml: 'Bagratid (Bagrationi) sovereign: <em>“King of the Abkhazians, Kartvelians, Ranians, Kakhetians, and Armenians”</em>',
    operator: '+',
    rightTitle: 'AGHMASHENEBELI',
    rightHtml: 'Georgian epithet (აღმაშენებელი): <em>“The Builder, restorer, institutional reformer”</em>',
  },
  factsHtml: [
    '<strong>State, Church, and Military Reform:</strong> Inherited a shattered realm at age sixteen; through the <strong>1103/1104 Council of Ruisi–Urbnisi</strong> and his mentor <strong>Giorgi Chkondideli</strong>, centralized church and chancellery, renounced Byzantine court titles, and built a standing army independent of feudal nobles via the <strong>1118 Kipchak resettlement</strong>.',
    '<strong>“Second Athens” at Gelati and Cosmopolitan Statecraft:</strong> Carried a chest of books even on campaign, founded the <strong>Gelati and Ikalto academies</strong> (philosophy, astronomy, rhetoric), and struck coins carrying the Arabic title <em>“Malik al-Muluk Dawud b. Giyorgi Husam al-Masih”</em> (“King of Kings, Sword of the Messiah”).',
    '<strong>Burial Will at the Entrance of Gelati:</strong> Passing away on 24 January 1125 aged 51–52, David IV <strong>wished to be buried at the entrance gate of the Gelati Monastery he founded</strong> and was interred there in accordance with his will (his son Demetre I later brought the famed iron gate of Ganja to Gelati after the 1139 earthquake).',
  ],
};

export const didgoriStrategicReasonsEn = {
  pill: 'STRATEGIC ANATOMY',
  title: 'How Did David IV Reverse the Balance in Thirty Years — and Why Did Ilghazi Fail at Didgori?',
  items: [
    {
      num: '01',
      title: 'The Geopolitical Window of the 1092 Seljuk Civil War and 1097–1099 First Crusade',
      text: 'Post-Malik-Shah succession wars and the Crusader capture of Antioch and Jerusalem locked Seljuk field armies onto the Syrian–Mesopotamian front; David IV seized this opening to halt tribute in 1099 and systematically take the fortress ring around Tbilisi (Samshvilde, Rustavi, Lori).',
    },
    {
      num: '02',
      title: 'Marriage Diplomacy: Drawing Kipchak Manpower South Under Vladimir Monomakh’s Pressure',
      text: 'Allied through Queen Gurandukht with his father-in-law Atrak, son of Sharagan/Sharukhan, David offered refuge to Kipchaks pressed by Rus’ princely campaigns and built an army of 40,000 elite warriors; according to Matthew of Edessa (TTK p. 270), 15,000 brave, elite soldiers sent by the Kipchak king fought at Didgori.',
    },
    {
      num: '03',
      title: 'Coalition Coordination Failure: Entering the Gorge Without the Ganja and Dvin Columns',
      text: 'Emboldened by his 1119 victory at Tell Afrin, Ilghazi pushed into the Trialeti–Manglisi mountain passes before uniting outside Tbilisi with Malik Tughril (Ganja) and Tughan Arslan (Dvin), forfeiting numerical superiority on his own initiative.',
    },
    {
      num: '04',
      title: 'Nichbisi–Didgori Topography: A Mountain Trap Nullifying Steppe Horse-Archery',
      text: 'Wide flanking envelopes and feigned retreats — the signature weapons of Turkmen light cavalry — were paralyzed on the wooded slopes of Didgori and Nichbisi; meanwhile, the Georgian–Kipchak–Frankish force, its rear exits sealed with felled timber, struck downhill in unison.',
    },
  ],
};

export const didgoriArmySegmentsEn = [
  {
    id: 'georgian-royal-feudal',
    label: 'King David IV’s Core Field Army & Royal Guard Retinue (Monani)',
    shareText: '~67% (Matthew p. 270: 40,000 Elite Warriors)',
    percent: 67,
    color: '#d9485f',
    commandNote: 'King David IV (center / Nichbisi column) and Crown Prince Demetre (flanking ridge ambush)',
    detail:
      'Recorded by Matthew of Edessa (TTK 1987, p. 270) as “40,000 elite warriors” under King David’s direct command; its striking core combined provincial Georgian contingents (Kartli, Imereti, Kakheti–Hereti, Meskheti) with the battle-trained royal guard retinue (monani) of ~5,000 trusted retainers documented in Kartlis Tskhovreba (ed. Metreveli 2008, p. 320).',
  },
  {
    id: 'kipchak-cavalry',
    label: 'Elite Kipchak Cavalry (Drawn from the 40,000-Strong Army Formed in 1118)',
    shareText: '~25% (Matthew p. 270: 15,000 Elite Kipchaks)',
    percent: 25,
    color: '#38bdf8',
    commandNote: 'Kartlis Tskhovreba: 40,000-warrior Kipchak army formed in 1118; Matthew: 15,000 elite warriors sent by the Kipchak king',
    detail:
      'Light and medium steppe horsemen matching Seljuk Turkmen tactics bow for bow. According to Ibn al-Athir, the 200 horsemen who rode into the Muslim vanguard as apparent defectors and unleashed the opening volley that sparked panic belonged to this corps.',
  },
  {
    id: 'alans-franks',
    label: 'Alan (Ossetian) Warriors & Heavily Armored Frankish Knights',
    shareText: '~8% (Matthew: 5,000 Alans & ~100 Franks · Walter: 200 Franks)',
    percent: 8,
    color: '#d99b4e',
    commandNote: 'Ossetian (Alan) allies from the Dariali settlement and Western armored knights linked to Antioch/Jerusalem',
    detail:
      'Matthew of Edessa (TTK 1987, p. 270) records “5,000 Alans and about 100 Franks” under David’s command (some modern Georgian estimates scale the Alan detachment down to ~500), while Walter the Chancellor (Bella Antiochena, II.16.8, p. 114) records 200 Frankish knights (CC milites Francigenas) spearheading the opening shock charge.',
  },
];

export const didgoriChronicleStagesEn: ChronicleStage[] = [
  {
    id: 'stage-4a-didgori-gorge-1121',
    stageBadge: 'STAGE 4A · 12 AUGUST 1121 BATTLE OF DIDGORI (26 JUMADA I 515 AH)',
    stageTitle: 'Three Hours in the Gorge: The 200 Kipchak Horsemen and the “Miraculous Victory” (Dzlevay Sakvirveli)',
    stageLead:
      'Compare the three-hour collapse in the Didgori–Manglisi defile on the morning of 12 August 1121: on the left, Ibn al-Athir’s Classical Arabic account; on the right, the contemporary Classical Georgian royal chronicle of King David IV (paired with Walter the Chancellor’s Latin testimony).',
    bannerVisual: didgoriHeroVisualsEn.battleDidgori4A,
    east: {
      pill: 'PRIMARY ISLAMIC CHRONICLE · MOSUL TRADITION',
      date: 'Entry for 514 [515] AH · al-Kamil fi’l-Ta’rikh (Tornberg vol. X, pp. 398–399)',
      titleHtml: 'Izz al-Din Ibn al-Athir · <em>al-Kamil fi’l-Ta’rikh</em>',
      authorDesc:
        'Foundational Islamic chronicle recording the Georgian–Kipchak alliance, the 30,000-strong Muslim coalition, and the tactical rupture triggered by 200 Kipchak horsemen (direct translation from Classical Arabic; ed. C. J. Tornberg, Leiden 1864, vol. X, pp. 398–399; Dar Sadir, Beirut 1966, vol. X, pp. 567–568; cf. Turkish tr. A. Özaydın, Istanbul 1987, vol. X, p. 450).',
      origLang: 'ar',
      origScript:
        '«فِي هَذِهِ السَّنَةِ خَرَجَ الكُرْجُ وَهُمُ الجُرْزُ إِلَى بِلَادِ الإِسْلَامِ [...] خَرَجُوا وَمَعَهُمْ قِفْجَاقُ وَغَيْرُهُمْ مِنَ الأُمَمِ المُجَاوِرَةِ لَهُمْ، فَتَكَاتَبَ الأُمَرَاءُ المُجَاوِرُونَ لِبِلَادِهِمْ وَاجْتَمَعُوا، مِنْهُمُ الأَمِيرُ إِيلْغَازِي وَدُبَيْسُ بْنُ صَدَقَةَ — وَكَانَ عِنْدَهُ — وَالمَلِكُ طُغْرُلُ بْنُ مُحَمَّدٍ وَأَتَابِكُهُ كُنْتُغْدِي [...] فَلَمَّا قَارَبُوا تَفْلِيسَ، وَكَانَ المُسْلِمُونَ فِي عَسْكَرٍ كَثِيرٍ يَبْلُغُونَ ثَلَاثِينَ أَلْفًا، فَالْتَقَوْا وَاصْطَفَّ الطَّائِفَتَانِ لِلْقِتَالِ، فَخَرَجَ مِنَ القِفْجَاقِ مِائَتَا رَجُلٍ، فَظَنَّ المُسْلِمُونَ أَنَّهُمْ مُسْتَأْمِنُونَ فَلَمْ يَحْتَرِزُوا مِنْهُمْ، وَدَخَلُوا بَيْنَهُمْ وَرَمَوْا بِالنُّشَّابِ، فَاضْطَرَبَ صَفُّ المُسْلِمِينَ، فَظَنَّ مَنْ بَعُدَ أَنَّهَا هَزِيمَةٌ فَانْهَزَمُوا، وَتَبِعَ النَّاسُ بَعْضُهُمْ بَعْضًا مُنْهَزِمِينَ، وَلِشِدَّةِ الزِّحَامِ صَدَمَ بَعْضُهُمْ بَعْضًا فَقُتِلَ مِنْهُمْ عَالَمٌ عَظِيمٌ، وَتَبِعَهُمُ الكُفَّارُ عَشَرَةَ فَرَاسِخَ يَقْتُلُونَ وَيَأْسِرُونَ، فَقُتِلَ أَكْثَرُهُمْ وَأُسِرُوا أَرْبَعَةَ آلَافِ رَجُلٍ، وَنَجَا المَلِكُ طُغْرُلُ وَإِيلْغَازِي وَدُبَيْسٌ.»',
      translationParagraphsHtml: [
        '“In this year the Georgians [<em>al-Kurj</em>] — that is, <em>al-Jurz</em> — sallied forth into the lands of Islam [...] marching out together with the <strong>Kipchaks</strong> and other neighboring peoples. Thereupon the emirs bordering their lands corresponded and assembled: among them <strong>Emir Ilghazi</strong>, <strong>Dubays b. Sadaqa</strong> who was with him, <strong>Malik Tughril b. Muhammad</strong>, and his atabeg <strong>Kuntughdi</strong>. [...] When they drew near Tbilisi, the Muslims formed <mark class="hl-east">a large army numbering thirty thousand men</mark>.”',
        '“When the two sides met and drew up in battle array, <mark class="hl-east">two hundred men rode out from the Kipchaks; the Muslims supposed they were seeking safe-conduct [musta’minun] and took no precautions against them.</mark> They rode into their midst and <strong>loosed volleys of arrows</strong>, throwing the Muslim line into disorder. Those further back thought it was a rout and fled; men followed one another in headlong flight, and <mark class="hl-east">from the severity of the crush they collided with one another</mark>, so that a great multitude perished. [...] The enemy pursued them for <strong>ten parasangs</strong>, slaying and capturing; most were slain, <strong>four thousand men were taken prisoner</strong>, while Malik Tughril, Ilghazi, and Dubays escaped.”',
      ],
    },
    west: {
      pill: 'GEORGIAN ROYAL CHRONICLE · CONTEMPORARY RECORD',
      date: '12 August 1121 · Kartlis Tskhovreba (ed. R. Metreveli 2008, pp. 324, 326)',
      titleHtml: 'Anonymous Court Chronicler · <em>Life of King of Kings David</em>',
      authorDesc:
        'Contemporary anonymous author from David IV’s inner circle writing in Classical Georgian in the 1120s (direct translation from Classical Georgian; ed. Roin Metreveli, Kartlis Tskhovreba, Tbilisi: Artanuji 2008, pp. 324, 326; cf. Turkish ed. Gürcistan Tarihi, vol. III/A, tr. M.-F. Brosset – H. D. Andreasyan, ed. E. Merçil, TTK, Ankara 2003, pp. 323–324; Walter the Chancellor, Bella Antiochena, II.16, ed. H. Hagenmeyer 1896, pp. 113–115; tr. Asbridge & Edgington 1999, pp. 168–171).',
      origLang: 'ka',
      origScript:
        '«მაშინ სულტანმან მოუწოდა არაბეთისა მეფესა დურბეზს სადაყას ძესა და მოსცა ძე თჳსი მალიქი და ყოველი ძალი მისი; და აჩინა სპასალარად ელღაზი, ძე არდუხისი, კაცი დაჰმანი და მრავალ-ღონე; და უბრძანა თურქმანობასა, სადაღაცა ვინ იყო, დამასკოჲთ და ჰალაბითგან ამოღმართ ყოველსა მჴედრობად შემძლებელსა [...] შეიმტკიცნეს სიმრავლითა, ვითარცა ქჳშაჲ ზღჳსაჲ, რომელთა ვერ იტევდა ქუეყანაჲ და აგჳსტოსსა [ა]თორმეტსა მოვიდეს თრიალეთს, მანგლის[ს] და დიდგორთა, და თჳთ ფერჴთა ზედა ვერ ეტეოდეს ამათ ადგილთა. [...] ხოლო მეფემან დავით, უშიშმან და ყოვლად უძრავმან გულითა [...] პირველსავე ომსა იოტა ბანაკი მათი [...] ხოლო მეფისა დავითისი ესეოდენთა მიმართ წინა-განწყობაჲ სამ ჟამადმდე იყო, და ვერცა პირველსა კუეთებასა შეუძლეს წინა-დადგრომად.»',
      translationParagraphsHtml: [
        '“Then the Sultan summoned the king of Arabia, <strong>Durbez (Dubays), son of Sadaqa</strong>; he gave him his own son Malik and all his force. He appointed <strong>Ilghazi, son of Artuq</strong> — a resourceful man skilled in many stratagems — as <em>spasalar</em> (commander-in-chief), and commanded all the Turkmens from Damascus and Aleppo upward, wherever any were fit for mounted service. [...] They grew mighty in a multitude like the sand of the sea, whom the earth could not contain. <mark class="hl-west">On the twelfth of August they came to Trialeti, Manglisi, and Didgori;</mark> in those places they could scarcely find room even to stand on their feet. [...]”',
        '“King David, fearless and utterly unshaken in heart [...] in the very first clash [scattered] their camp. [...] <mark class="hl-west">King David’s stand against so vast a host lasted up to three hours; they could not withstand even the first onslaught.</mark>” <em>(Translation & Parallel Source Note: The critical Georgian phrase «სამ ჟამადმდე» [“up to three hours”] appears in the Brosset-branch Turkish translation [Gürcistan Tarihi, vol. III/A, TTK 2003, p. 324] as “clashed three times.” Parallel Latin record — Walter the Chancellor, Bella Antiochena, II.16, pp. 113–114: records David sealing the valley exits with dense timber barricades [densissimis lignorum struibus constipemus] so none could flee, and Ilghazi withdrawing wounded in the head [in capite uulneratus] under Dubays’s escort.)</em>',
      ],
    },
    synthesisBridge: {
      title: 'Cross-Source Synthesis: Why Did the Coalition Collapse Within Three Hours?',
      bodyHtml:
        'Locking the independent witnesses together resolves the puzzle cleanly: <strong>Ibn al-Azraq</strong> proves the coalition entered the mountain pass half a day from Tbilisi before the Ganja and Dvin columns arrived; <strong>Walter the Chancellor</strong> documents David IV sealing the Nichbisi valley exits with felled timber and holding the slopes; <strong>Ibn al-Athir</strong> records <strong>200 Kipchak horsemen</strong> penetrating the vanguard and firing volleys that rear ranks misread as a rout, triggering a fatal bottleneck crush. <strong>Kartlis Tskhovreba’s</strong> “stand lasting up to three hours and collapse at the first onslaught” is the exact outcome of that topographic and psychological trap.',
    },
  },
  {
    id: 'stage-4b-tbilisi-1122-charter',
    stageBadge: 'STAGE 4B · THE FOLLOWING YEAR (1122) CAPTURE OF TBILISI & THE TBILISI CHARTER',
    stageTitle: 'From Four-Century Emirate to Royal Capital: The 1122 Tbilisi Charter and Ibn al-Azraq’s 1153 Eyewitness Testimony',
    stageLead:
      'Distinct from the 1121 battle, the capture of Tbilisi in 1122 yields one of medieval Caucasian history’s sharpest documentary cross-checks: while the Georgian chronicle celebrates Tbilisi becoming an “eternal treasury and residence” alongside the 1123 Shirvan challenge, Artuqid historian Ibn al-Azraq al-Fariqi — resident in Tbilisi in 1153 — transcribes the full text of David IV’s 1122 covenant of security and privileges (the Tbilisi Charter) for its Muslim population.',
    bannerVisual: didgoriHeroVisualsEn.tbilisiCharter4B,
    east: {
      pill: 'MUSLIM EYEWITNESS · 1153 TBILISI INSPECTION',
      date: '515/516 AH [1122] & 548 AH [1153] · Ta’rikh Mayyafariqin (BL Or. 5803, fols. 163a–163b)',
      titleHtml: 'Ibn al-Azraq al-Fariqi · <em>Ta’rikh Mayyafariqin wa-Amid</em>',
      authorDesc:
        'Muslim historian from Mayyafariqin (Silvan) who served King Demetre I in Tbilisi in 548 AH / 1153–1154 (direct translation from Classical Arabic; BL MS Or. 5803, fols. 163a–163b; ed. H. F. Amedroz 1908, p. 206 n. 1; cf. V. Minorsky, BSOAS 13/1, 1949, pp. 33–34 & C. Hillenbrand 1990, pp. 41–43).',
      origLang: 'ar',
      origScript:
        '«رَحَلَ مَلِكُ الأَبْخَازِ بِالغَنَائِمِ وَالأَسْرَى وَنَزَلَ عَلَى تَفْلِيسَ وَحَاصَرَهَا مُدَّةً، ثُمَّ هَدَمَ سُورَهَا مِنْ قِبَلِ الغَرْبِيِّ وَدَخَلَهَا بِالسَّيْفِ فَأَحْرَقَهَا وَنَهَبَهَا، وَبَعْدَ ثَلَاثَةِ أَيَّامٍ أَمَّنَ أَهْلَهَا وَطَيَّبَ قُلُوبَهُمْ وَوَعَدَهُمْ بِالجَمِيلِ، وَأَسْقَطَ عَنْهُمْ تِلْكَ السَّنَةَ الأَثْقَالَ وَالمُؤَنَ وَالأَقْسَاطَ وَالخَرَاجَ، وَشَرَطَ لِلْمُسْلِمِينَ كُلَّ مَا أَرَادُوهُ مِنَ الشَّرْطِ الَّذِي هُوَ الآنَ بَاقٍ بِهَا: أَنَّهُ لَا يَعْبُرُ إِلَى جَانِبِ المُسْلِمِينَ بِالمَدِينَةِ خِنْزِيرٌ وَلَا يُذْبَحُ بِهَا وَلَا فِي سُوقِهَا [...] وَنَادَى فِي البَلَدِ أَنَّ مَنْ آذَى مُسْلِمًا فَقَدْ أُهْدِرَ دَمُهُ، وَشَرَطَ لَهُمُ الأَذَانَ وَالصَّلَاةَ وَالقِرَاءَةَ ظَاهِرًا، وَأَنْ يُخْطَبَ يَوْمَ الجُمُعَةِ وَيُصَلَّى وَيُدْعَى لِلْخَلِيفَةِ وَالسُّلْطَانِ وَلَا يُدْعَى لِغَيْرِهِمَا عَلَى المِنْبَرِ، وَشَرَطَ أَنَّ حَمَّامَ إِسْمَاعِيلَ بِتَفْلِيسَ لَا يَدْخُلُهَا كُرْجِيٌّ وَلَا أَرْمَنِيٌّ وَلَا يَهُودِيٌّ، وَوَظَّفَ خِدْمَةَ الكُرْجِيِّ فِي السَّنَةِ خَمْسَةَ دَنَانِيرَ، وَخِدْمَةَ اليَهُودِيِّ أَرْبَعَةَ دَنَانِيرَ، وَخِدْمَةَ المُسْلِمِ ثَلَاثَةَ دَنَانِيرَ. [...] وَلَقَدْ رَأَيْتُ هَذِهِ الشُّرُوطَ كُلَّهَا لَمَّا دَخَلْتُ إِلَى تَفْلِيسَ فِي سَنَةِ ٥٤٨ [...] وَلَقَدْ كُنْتُ أَرَى لِاحْتِرَامِهِ لِلْمُسْلِمِينَ مَا لَوْ أَنَّهُمْ بِبَغْدَادَ مَا احْتُرِمُوا تِلْكَ الحُرْمَةَ.»',
      translationParagraphsHtml: [
        '“The King of the Abkhaz [and Georgians, David IV] descended upon Tbilisi and besieged it for a time; then he <strong>breached its wall from the western side</strong>, entered by the sword, and burned and plundered it. <mark class="hl-east">Yet after three days he granted its inhabitants safe-conduct [aman], put their hearts at ease, and promised them good treatment;</mark> for that year he remitted all burdens, levies, installments, and kharaj. He granted the Muslims every stipulation they asked for — terms that remain in force there to this day: <mark class="hl-east">no pig shall cross into the Muslim side of the city, nor be slaughtered there or in its market</mark> [...] He guaranteed the public call to prayer [adhan], prayer, and Qur’an recitation, Friday khutba invoking the Caliph and the Sultan alone from the pulpit, and that no Georgian, Armenian, or Jew should enter the <strong>Bath of Isma‘il</strong> in Tbilisi; and he fixed the annual poll service [<em>khidma</em>] at <mark class="hl-east">five dinars for a Georgian, four dinars for a Jew, and three dinars for a Muslim</mark>.”',
        '“<strong>[548 AH / 1153–1154 Eyewitness Record]:</strong> I personally saw all of these stipulations observed when I entered Tbilisi in the year 548. I witnessed the King of the Abkhaz <strong>Demetre</strong>, in whose service I was, enter the mosque on a Friday, sit on a raised bench opposite the preacher, listen to the entire khutba, and upon leaving donate <strong>200 red gold dinars</strong> to the mosque [...] <mark class="hl-east">I witnessed such reverence shown to the Muslims that had they been in Baghdad itself, they would not have received such honor!</mark>”',
      ],
    },
    west: {
      pill: 'GEORGIAN ROYAL CHRONICLE · 1122 TBILISI & 1123 SHIRVAN',
      date: '1122 & 1123 · Kartlis Tskhovreba (ed. R. Metreveli 2008, pp. 326–327 · TTK 2003, p. 324)',
      titleHtml: 'Anonymous Court Chronicler · <em>Life of King of Kings David</em>',
      authorDesc:
        'Contemporary Georgian court chronicle recounting the 1122 capture of Tbilisi and Seljuk Sultan Mahmud’s defiant letter from Shirvan the very next year (1123) (translation from Classical Georgian; ed. Roin Metreveli, Tbilisi 2008, pp. 326–327; cf. Gürcistan Tarihi, vol. III/A, tr. M.-F. Brosset – H. D. Andreasyan, ed. E. Merçil, TTK, Ankara 2003, p. 324).',
      origLang: 'ka',
      origScript:
        '«მეორესა წელსა აღიღო მეფემან ქალაქი ტფილისი, პირველსავე ომსა, ოთხას წელ ქონებული სპარსთაჲ და დაუმკჳდრა შვილთა თჳსთა საჭურჭლედ და სახლად თჳსად საუკუნოდ. მეორესა წელსა მოვიდა სულტანი შარვანს, შეიპყრა შარვანშა, აღიღო შამახია, მოგზავნა მოციქული მეფისა წინაშე და ეყუედრა წიგნითა, ვითარმედ: "შენ ტყეთა მეფე ხარ და ვეროდეს გამოხუალ ველთა; მე ესერა შარვანშა შევიპყარ და ხარაჯასა ჩემსა ვითხოვ; შენ თუ გენებოს, ძღუენი ჯეროვანი გამოგზავნე და თქუენ[თა] სამალავთაჲთ გამოსრულმან მნახე". ხოლო ესმა რაჲ ესე მეფესა, მსწრაფლ ჴმა-უყო ყოველთა სპათა თჳსთა [...] ყივჩაყნი ოდენ აღთუალულ იყვნეს მაშინ და იპოვა შემბმელი კაცი ორმეოცდაათი ათასი.»',
      translationParagraphsHtml: [
        '“<mark class="hl-west">In the following year [1122], the King captured the city of Tbilisi in the very first assault — held for four hundred years by the Persians [Muslim emirs] — and established it for his descendants as an eternal treasury and royal residence.</mark>” <em>(Source Note: While Ibn al-Athir [vol. X, p. 399] and Matthew of Edessa [TTK 1987, p. 270] record fierce resistance and three days of sack upon the city’s fall, the Georgian chronicle emphasizes Tbilisi’s elevation as the eternal royal treasury and seat.)</em>',
        '“In the following year [1123], Sultan [Mahmud] came to Shirvan, seized the Shirvanshah, took Shamakhi, and sent an envoy to the King with a reproachful letter saying: <mark class="hl-west">‘You are the king of the forests and never descend to the plains; behold, I have captured the Shirvanshah and demand my tribute;</mark> if you wish, send fitting gifts and come out of your hiding places to see me!’ No sooner did the King hear this than he immediately summoned all his troops [...] when the Kipchaks alone were counted, <strong>fifty thousand fighting men</strong> were tallied [and as David marched forward, the Sultan abandoned the plains, fell back on Shamakhi, and withdrew homeward by night].” <em>(Textual Comparison: Metreveli’s MQm reading “demand my tribute... come out of your hiding places to see me” appears in the Brosset-branch Turkish edition [Gürcistan Tarihi, vol. III/A, TTK 2003, p. 324] as: “You are the king of the forests and never descend to the plains. Behold, I have seized the Shirvanshah and demand tribute from him. If you want him, send me fitting gifts; otherwise come see me at once.”)</em>',
      ],
    },
    ransomTariffBox: {
      badge: '1122 TBILISI CHARTER & TAXATION SCHEDULE (IBN AL-AZRAQ RECORD)',
      title: 'King David IV’s Covenant of Security and Privileges for the Muslims of Tbilisi',
      lead: 'Specific provisions of the 1122 Tbilisi Charter recorded item by item by Ibn al-Azraq al-Fariqi in Ta’rikh Mayyafariqin wa-Amid (BL Or. 5803, fols. 163a–163b) and observed still in operation in 1153:',
      items: [
        {
          label: 'Graduated Annual Tax (Khidma)',
          value: 'Georgian 5 · Jewish 4 · Muslim 3 Dinars',
          note: 'Muslim merchants anchoring Silk Road trade with Arran and Iran were assigned the lowest annual tax tier to keep commerce rooted in Tbilisi',
        },
        {
          label: 'Worship, Adhan & Friday Khutba',
          value: 'Public Adhan + Caliph & Sultan Khutba',
          note: 'Open call to prayer and Qur’an recitation were guaranteed in the Christian capital, with Friday sermons naming the Abbasid Caliph and Seljuk Sultan',
        },
        {
          label: 'Quarter & Bathhouse Inviolability',
          value: 'Pork Ban & Exclusive Bath of Isma‘il',
          note: 'Pigs were barred from crossing into or being slaughtered in the Muslim quarter and market; the Bath of Isma‘il was reserved exclusively for Muslims',
        },
        {
          label: 'Arabic Coinage & Scholarly Patronage',
          value: 'Bilingual Coins + Support for Scholars/Sufis',
          note: 'Coins bearing Arabic titles maintained regional monetary confidence, while Muslim scholars and Sufis received royal stipends and hospitality',
        },
      ],
    },
    synthesisBridge: {
      title: 'Historical Turning Point: From Siege Violence to the Tbilisi Charter',
      bodyHtml:
        'Cross-source reading moves beyond flat clichés of either “pure tolerance” or “pure destruction”: when Tbilisi’s western wall was breached in 1122, three harsh days of siege violence ensued (<em>Ibn al-Athir, Matthew of Edessa, Vardan</em>); yet <strong>at the close of the third day, David IV</strong> promulgated the <strong>Tbilisi Charter</strong> (covenant of security and privileges for Tbilisi’s Muslims) that turned the city into the commercial heart of the Caucasus. That its clearest testimony comes from <strong>Artuqid historian Ibn al-Azraq al-Fariqi</strong> makes the record extraordinarily authoritative.',
    },
  },
];

export const didgoriActorFatesEn: ActorFate[] = [
  {
    name: 'King David IV (Davit Aghmashenebeli)',
    role: 'King of Georgia · Architect of the Reforms, 1121 Didgori Victory & 1122 Tbilisi Charter',
    stance: 'loyal',
    badgeText: 'BURIAL WILL AT GELATI GATE & GOLDEN AGE LEGACY',
    calculation1098:
      'Halted Seljuk tribute in 1099, reformed the church at Ruisi–Urbnisi (1103/1104), built a standing army via the 1118 Kipchak resettlement, won Didgori on 12 August 1121, and added Tbilisi (1122) and Ani (1124) to the realm.',
    historicalPayback:
      'While planning fresh campaigns for the spring of 1125, he died in Tbilisi on 24 January 1125; he wished to be buried at the entrance gate of the Gelati Monastery he founded and was interred there in accordance with his will, leaving behind the foundation of Georgia’s century-long “Golden Age” (Okros Khana).',
    endDate: '24 January 1125 · Tbilisi / Gelati (aged 51–52)',
  },
  {
    name: 'Giorgi Chkondideli (Mtsignobartukhutsesi)',
    role: 'Chief Chancellor & Archbishop of Chkondidi · Co-Architect of Centralization & the Kipchak Gambit',
    stance: 'loyal',
    badgeText: 'DIED ON THE OSSETIAN (ALAN) CAMPAIGN BEFORE DIDGORI',
    calculation1098:
      'Mentored David IV from youth, united civil chancellery and church reform after 1103/1104, personally led the captures of Samshvilde (1110) and Rustavi (1115), and crossed the Dariali Pass with the King in 1118 to settle the Kipchaks.',
    historicalPayback:
      'Never lived to see the 1121 Didgori triumph of the army he helped forge: he died in October/November 1118 while on the Ossetian (Alan) campaign. David IV translated his remains to newly founded Gelati Monastery and mourned him in black for forty days like a father.',
    endDate: 'Autumn 1118 · Ossetian (Alan) Campaign / Burial: Gelati Monastery',
  },
  {
    name: 'Atrak (Otrok), Son of Sharagan/Sharukhan',
    role: 'Kipchak Chieftain & Father-in-Law of David IV · Leader of the 40,000 Elite Kipchak Warriors',
    stance: 'loyal',
    badgeText: 'RETURN TO THE DON STEPPE AFTER MONOMAKH’S DEATH',
    calculation1098:
      'Retreated to the North Caucasus as a result of Vladimir Monomakh’s campaigns; through his daughter Queen Gurandukht, accepted David IV’s invitation in 1118 and crossed the Dariali Pass into Georgia, transforming the military balance at Didgori.',
    historicalPayback:
      'According to the famous account in the Rus’ Hypatian Chronicle (PSRL, vol. II, cols. 716–717; cf. Peter B. Golden 1984, pp. 57–63), when Vladimir Monomakh died in 1125, Atrak’s brother Syrchan sent the bard Orev with steppe wormwood (yevshan) to summon him back to the Don steppes; Atrak returned, though most Kipchaks remained in Georgia and rose to high state office.',
    endDate: 'Post-1125 · Return from Georgia to the Don Steppe',
  },
  {
    name: 'Najm al-Din Ilghazi b. Artuq',
    role: 'Artuqid Ruler of Mardin, Aleppo & Mayyafariqin · 1121 Coalition Commander',
    stance: 'betrayer',
    badgeText: 'ESCAPED WITH A HEAD WOUND · DIED 15 MONTHS LATER',
    calculation1098:
      'Confident after annihilating Antioch’s Crusader army at Tell Afrin (1119), he took command of Sultan Mahmud’s Caucasian expedition in 1121 — but entered the narrow Trialeti–Didgori defiles without waiting for Malik Tughril (Ganja) and Tughan Arslan (Dvin).',
    historicalPayback:
      'Wounded in the head on 12 August 1121, he escaped with his son-in-law Dubays and a handful of horsemen. Campaigning again against the Crusaders in Syria the next year, he fell ill and died near Mayyafariqin in November 1122 (Ramadan 516 AH); to secure the citadel, his attendants propped his body upright on horseback to enter the city by night.',
    endDate: 'November 1122 (Ramadan 516 AH) · Mayyafariqin (Silvan)',
  },
  {
    name: 'Dubays b. Sadaqa (Nur al-Dawla Dubays II)',
    role: 'Mazyadid Arab Emir of Hilla & Ilghazi’s Son-in-Law · Coalition Arab Cavalry Leader',
    stance: 'betrayer',
    badgeText: 'CLASHES WITH CALIPH & SULTANS · ASSASSINATED AT MARAGHA',
    calculation1098:
      'As Ibn al-Adim records in Zubdat al-Halab (ed. S. al-Dahhan, vol. II, pp. 201–206; tr. A. Sevim, TTK 2014, pp. 149–151), he joined the 1121 Georgian campaign hoping to take over Aleppo from Ilghazi in exchange for 100,000 dinars and military support against Antioch; after Didgori’s collapse he abandoned his opulent tent camp and fled alongside Ilghazi.',
    historicalPayback:
      'The Didgori rout voided the Aleppo bargain. Back in Iraq he waged bitter wars against Abbasid Caliph al-Mustarshid, even cooperating briefly with Crusaders outside Aleppo (Matthew of Edessa, §245, TTK p. 281), before agents of Seljuk Sultan Mas‘ud assassinated him outside Maragha in September 1135.',
    endDate: 'September 1135 · Maragha / Tabriz',
  },
  {
    name: 'King Demetre I & Amirspasalar Ivane Orbeliani',
    role: 'Flank Commander at Didgori (Crown Prince) & Supreme Commander of the 1124 Ani Campaign',
    stance: 'loyal',
    badgeText: 'GANJA IRON GATE TROPHY, MOSQUE PATRONAGE & COURT LEGACY',
    calculation1098:
      'Demetre commanded the 1117 Shirvan raid and the decisive flanking assault at Didgori on 12 August 1121; the Orbeliani house (Abulet and Ivane) held supreme military command (amirspasalar) from Samshvilde through the 1124 takeover of Ani.',
    historicalPayback:
      'Ascending in 1125, Demetre I upheld his father’s Tbilisi Charter (Ibn al-Azraq watched him attend the Friday khutba in 1153 and gift 200 gold dinars to the mosque) and brought Ganja’s iron gate to Gelati after the 1139 earthquake; taking monastic vows as “Damiane” in 1155, he composed the celebrated Georgian hymn “Thou Art a Vineyard” (Shen Khar Venakhi).',
    endDate: '1156 · Geguti / Burial: Gelati Monastery',
  },
];

export const post1121FrontsEn = [
  {
    id: 'tbilisi-silk-road-charter',
    tabTitle: '1122 Tbilisi & the Tbilisi Charter',
    period: '1122 – 1220 (Royal Capital & Silk Road Hub)',
    summary:
      'Held for roughly four centuries since Habib b. Maslama (645) by Muslim governors, the Ja‘farid Emirate, and a council of urban notables, Tbilisi became the royal capital of unified Georgia upon its capture in 1122. Under David IV’s Tbilisi Charter — fixing annual tax at 3 dinars for Muslims (4 for Jews, 5 for Georgians), preserving the public adhan and Friday khutba, and protecting the Bath of Isma‘il — Tbilisi flourished as the premier safe crossroads for caravans linking Tabriz, Ganja, Shirvan, and Erzurum.',
    keyFact:
      'Visiting Tbilisi in 1153, Artuqid historian Ibn al-Azraq al-Fariqi observed the respect accorded Muslim scholars and merchants firsthand and wrote that “had they been in Baghdad itself, they would not have received such honor.”',
  },
  {
    id: 'shirvan-ani-expansion-1123-1124',
    tabTitle: '1123 Shirvan & 1124 Ani Campaigns',
    period: '1123 – August 1124 (Caucasian Frontier Between Two Seas)',
    summary:
      'When Seljuk Sultan Mahmud entered Shamakhi in 1123 and taunted David IV as “king of the forests who never descends to the plains,” David marched with an army containing 50,000 Kipchak warriors, defeated Atabeg Aqsunqur of Arran, and extended Georgian sway over Shirvan. In August 1124, as Shaddadid Emir Abu’l-Aswar Shavur prepared to sell Ani to the Saltuqids for 60,000 dinars, David IV took the city upon the invitation of its Armenian inhabitants and placed it under Abulet and Ivane Orbeliani (Matthew of Edessa, §243, TTK pp. 279–280; Vardan Areveltsi, pp. 195–196).',
    keyFact:
      'Ani’s passage to David IV in 1124 — sixty years after Sultan Alp Arslan’s 1064 conquest — opened a new phase in the Georgian–Seljuk balance across the Kura–Aras basin.',
  },
  {
    id: 'gelati-ikhalto-golden-age',
    tabTitle: 'Gelati (“Second Athens”) & Okros Khana',
    period: '1106 – 1213 (Georgia’s Cultural “Golden Age”)',
    summary:
      'David IV paired battlefield triumphs with an enduring intellectual renaissance: founding academies at Gelati Monastery near Kutaisi (“Second Jerusalem and Second Athens”) and Ikalto in eastern Georgia teaching philosophy, astronomy (with an observatory), mathematics, and rhetoric, patronizing Neoplatonic philosopher Ioane Petritsi, and dispatching forty Georgian youths to Byzantium to expand scholarly translation.',
    keyFact:
      'The political, commercial, and literary ascent inaugurated by David IV in 1089 (Okros Khana — the Golden Age) reached its apex under his great-granddaughter Queen Tamar (r. 1184–1213; see Dossier 04) and Shota Rustaveli’s epic The Knight in the Panther’s Skin.',
  },
  {
    id: 'kipchak-integration-caucasus',
    tabTitle: 'Kipchak Legacy in the Caucasus & Eastern Anatolia',
    period: '1118 – 13th Century (“Old” and “New” Kipchaks)',
    summary:
      'Even after Atrak returned to the Don steppe with part of his following after 1125, settled Kipchaks who stayed in Georgia rapidly adopted Christianity and rose to the highest posts of the kingdom (such as amirspasalar Qubasar and Qutlu Arslan), leaving a lasting demographic and military imprint across Çıldır, Akhaltsikhe, and the upper Kura–Çoruh valleys (Peter B. Golden 1984, pp. 64–85; Ayşe Beyza Ercan 2023, pp. 38–41).',
    keyFact:
      'The Kipchak military corps David IV built to counterbalance feudal magnates evolved within two generations into a pivotal actor in Georgian court politics itself, including the famous tent-council (karavi) constitutional movement.',
  },
];

export const didgoriPhilologySpotlightEn = {
  badge: 'PHILOLOGY, CHRONOLOGY & TOPONYMY LENS · “12 vs. 18 AUGUST 1121” & “NICHBISI”',
  title: 'Why Do Some French and Turkish Works Date Didgori to “18 August” and Call the Valley “Nishi”?',
  eastLabel: 'LATE MANUSCRIPT VARIANT (ČA BRANCH & BROSSET / TTK EDITION)',
  eastSource:
    'Kartlis Tskhovreba Č & A Manuscripts («თურამეტსა» = 18) → M.-F. Brosset (1849, p. 366) & Gürcistan Tarihi, vol. III/A (TTK 2003, pp. 323–324)',
  eastText:
    'Marie-Félicité Brosset’s 1849 French translation — and Hrand D. Andreasyan’s Turkish translation made from it (Gürcistan Tarihi, vol. III/A, ed. Erdoğan Merçil, TTK 2003, pp. 323–324) — followed the later Č and A manuscripts reading «აგჳსტოსსა თურამეტსა» (“on the eighteenth of August”), causing older scholarship to cite “18 August” and to render the French spelling Nitchbis inaccurately as “Nishi.”',
  westLabel: 'CRITICAL GEORGIAN EDITION (MQm MANUSCRIPTS) & HISTORICAL GEOGRAPHY',
  westSource:
    'Kartlis Tskhovreba MQm Manuscripts (ed. S. Qaukhchishvili 1955; M. Shanidze 1992; R. Metreveli 2008, p. 324) + Vakhushti Bagrationi (1973)',
  westText:
    'The oldest and most authoritative manuscripts — Queen Mariam (M), Queen Anna (Q), and m — explicitly read «აგჳსტოსსა [ა]თორმეტსა» (“on the twelfth of August”) in Georgian Kronikon 341 (341 + 780 = 1121; Friday, 26 Jumada I 515 AH). Likewise, the valley climbing from Mtskheta toward Didgori is recorded by Vakhushti Bagrationi (Kartlis Tskhovreba, vol. IV, ed. S. Qaukhchishvili 1973) as «ნიჩბისის ჴევი» (Nichbisis khevi = Nichbisi Gorge).',
  resolutionHtml:
    '<strong>Philological & Chronological Resolution:</strong> In Old Georgian script, <strong>«ათორმეტსა» (<em>atormetsa</em> = 12)</strong> and <strong>«თურამეტსა» (<em>turametsa</em> = 18)</strong> differ by a single syllabic slip easily transposed by copyists. Critical Georgian editions (Qaukhchishvili 1955; Shanidze 1992; Metreveli 2008, p. 324) and modern scholarship (Ayşe Beyza Ercan 2023, pp. 41–44) firmly establish the battle date as <strong>12 August 1121</strong>; the <strong>capture of Tbilisi</strong> occurred not on that day, but as a separate campaign the following year (<strong>1122</strong>; Kronikon 342).',
};

export const didgoriBalanceRowsEn = [
  {
    dimension: 'Declared Strategic Objective in Summer 1121',
    crusadersVerdict: 'SOVEREIGNTY & COMPLETING THE RING AROUND TBILISI',
    crusadersDetail:
      'David IV aimed to crown thirty years of ecclesiastical, administrative, and Kipchak military reforms by ending Seljuk suzerainty permanently and incorporating Tbilisi into the kingdom.',
    turksVerdict: 'RELIEVING THE TBILISI–GANJA LINE & RESTORING TRIBUTE',
    turksDetail:
      'Sultan Mahmud and Najm al-Din Ilghazi responded to pleas from the Muslims of Tbilisi, Dmanisi, and Ganja, seeking to reimpose tributary obedience on Georgia before returning to the Syrian Crusader front.',
  },
  {
    dimension: 'Battlefield Outcome at Didgori (12 August 1121)',
    crusadersVerdict: '“MIRACULOUS VICTORY” (DZLEVAY SAKVIRVELI) IN THREE HOURS',
    crusadersDetail:
      'The topographic trap in the Nichbisi–Didgori gorge, the feigned-quarter arrow volley by 200 Kipchak horsemen, and the coordinated flanking assault shattered the Ilghazi–Dubays force in under three hours.',
    turksVerdict: 'UNJOINED COLUMNS & FATAL BOTTLENECK STAMPEDE',
    turksDetail:
      'Entering the narrow mountain defile without waiting for Malik Tughril (Ganja) and Tughan Arslan (Dvin), the coalition lost maneuver room and suffered grievous losses in its own congested retreat.',
  },
  {
    dimension: 'Capture of Tbilisi (1122) & Urban Governance',
    crusadersVerdict: 'NEW ROYAL RESIDENCE & THE TBILISI CHARTER',
    crusadersDetail:
      'Captured in 1122 after four centuries of Muslim emirate rule, Tbilisi became the royal seat; enacted on the third day, the Tbilisi Charter preserved Silk Road prosperity via lower Muslim taxes (3 dinars) and guaranteed religious autonomy.',
    turksVerdict: 'END OF THE EMIRATE, CONTINUITY OF MUSLIM CIVIC LIFE',
    turksDetail:
      'Though Muslim political rule ended, Muslim merchants, artisans, and scholars maintained vibrant religious and economic life under the Tbilisi Charter privileges admired firsthand by Ibn al-Azraq in 1153.',
  },
  {
    dimension: 'Long-Term Caucasian & Near Eastern Legacy (1121 – 1220)',
    crusadersVerdict: 'GEORGIA’S CENTURY-LONG “GOLDEN AGE” (OKROS KHANA)',
    crusadersDetail:
      'Followed by Shirvan (1123) and Ani (1124), Didgori birthed a pan-Caucasian power stretching from the Black Sea to the Caspian — culminating eighty-three years later in Queen Tamar’s 1204 Trebizond intervention (Dossier 04).',
    turksVerdict: 'FRONTIER EQUILIBRIUM ACROSS CAUCASIA & EASTERN ANATOLIA',
    turksDetail:
      'As the Georgian–Kipchak kingdom expanded in the north, the Eldiguzids, Shah-Armens (Ahlatshahs), and Saltuqids forged a century-long military, diplomatic, and commercial frontier equilibrium along the Aras–Kura belt.',
  },
];

export const didgoriPrimarySourcesEn = [
  {
    name: 'Kartlis Tskhovreba — Life of King of Kings David (ცხორებაჲ მეფეთ-მეფისა დავითისი)',
    side: 'Contemporary Georgian Royal Chronicle (c. 1123–1126) & Critical Editions',
    desc: 'Primary Classical Georgian source by an anonymous author in David IV’s inner circle; documents the 1080 Didi Turkoba (“Great Turkish Invasion”), the 1099 halt of tribute, the 1103/1104 Council of Ruisi–Urbnisi, the 1118 Kipchak resettlement, the 12 August 1121 Battle of Didgori, and the 1122 capture of Tbilisi (ed. S. Qaukhchishvili, vol. I, Tbilisi 1955 [and vol. IV: Vakhushti Bagrationi, Tbilisi 1973]; ed. M. Shanidze, Tbilisi 1992; ed. Roin Metreveli, Tbilisi: Artanuji 2008, pp. 301–350; French tr. M.-F. Brosset, St.-Pétersbourg 1849; Turkish tr.: Gürcistan Tarihi [Eski Çağlardan 1212 Yılına Kadar], vol. III/A, tr. from Georgian M.-F. Brosset, tr. Hrand D. Andreasyan, ed. Erdoğan Merçil, Turkish Historical Society [TTK], Ankara 2003, pp. 308–336, esp. pp. 323–324).',
  },
  {
    name: 'Ibn al-Azraq al-Fariqi — Ta’rikh Mayyafariqin wa-Amid',
    side: 'Artuqid Historian & 1153 Tbilisi Eyewitness (1117–1181)',
    desc: 'Irreplaceable Islamic source documenting both Ilghazi’s 1121 Kars–Trialeti march (confirming that Malik Tughril and Tughan Arslan had not yet reached the battlefield) and the exact terms of the 1122 Tbilisi Charter — taxation, adhan, Friday khutba, pork ban, and Bath of Isma‘il — observed firsthand in Tbilisi in 1153–1154 (BL MS Or. 5803, fols. 160b–163b; ed. H. F. Amedroz 1908, pp. 205–208; V. Minorsky, BSOAS 13/1, 1949, pp. 27–35; C. Hillenbrand 1990, pp. 37–46).',
  },
  {
    name: 'Izz al-Din Ibn al-Athir — al-Kamil fi’l-Ta’rikh (514 [515] AH)',
    side: 'Mosul / Mainstream Islamic Historical Synthesis (1160–1233)',
    desc: 'Records the ~30,000-strong Muslim coalition, the opening feigned-quarter arrow volley by 200 Kipchak horsemen triggering a fatal crush in the gorge, the ten-parasang pursuit, 4,000 captives, and the 515 AH siege of Tbilisi (ed. C. J. Tornberg, Leiden 1864, vol. X, pp. 398–399; Dar Sadir, Beirut 1966, vol. X, pp. 567–568; Turkish tr. Abdülkerim Özaydın, Istanbul 1987, vol. X, p. 450).',
  },
  {
    name: 'Walter the Chancellor (Galterius Cancellarius) — Bella Antiochena (II.16)',
    side: 'Contemporary Latin Crusader Chronicle of Antioch (c. 1119–1122)',
    desc: 'Chancellor of Antioch captured by Ilghazi at Tell Afrin (1119) and later freed; drawing on reports linked to the 200 Frankish knights, records David IV’s speech ordering the valley outlets blocked with felled timber and Ilghazi’s head wound during the retreat (ed. H. Hagenmeyer, Innsbruck 1896, pp. 113–115; English tr. Thomas S. Asbridge & Susan B. Edgington, Ashgate 1999, pp. 168–171).',
  },
  {
    name: 'Chronicle of Matthew of Edessa (952–1136) & Vardan Areveltsi',
    side: 'Eastern Christian / Armenian Chronicles (TTK 1987 & 1937 Translations)',
    desc: 'Matthew of Edessa (Urfalı Mateos Vekayi-nâmesi [952–1136] ve Papaz Grigor’un Zeyli [1136–1162], tr. Hrant D. Andreasyan, notes E. Dulaurier – M. H. Yinanç, 2nd ed., TTK, Ankara 1987 [1st ed. 1962], §232, pp. 268–270; §239, pp. 275–276; §243–245, pp. 279–281) specifies David’s 40,000 elite warriors, 15,000 elite Kipchaks, 5,000 Alans, and ~100 Franks as well as the 1124 entry into Ani; Vardan Areveltsi (“Türk Fütuhatı Tarihi”, tr. H. D. Andreasyan, Tarih Semineri Dergisi I/2, 1937, pp. 195–196) corroborates Tbilisi and Ani.',
  },
  {
    name: 'Kamal al-Din Ibn al-Adim (Zubdat al-Halab) & Chronicle of Michael the Syrian',
    side: 'Aleppine Arabic & Syriac Orthodox Chronicles (12th–13th Centuries)',
    desc: 'Ibn al-Adim (Zubdat al-Halab, ed. Sami al-Dahhan, vol. II, Damascus 1954, pp. 201–206; Turkish tr. Ali Sevim, TTK, Ankara 2014, pp. 149–151) details the Aleppo bargain between Ilghazi and Dubays and the ambush in the gorge; Michael the Syrian (Chronique, ed. J.-B. Chabot, vol. III, Paris 1905, XV.12, p. 207) confirms Georgian troops sealing the mountain defiles.',
  },
  {
    name: 'Otto of Freising (Chronica VII.33) & Hypatian Chronicle (PSRL II)',
    side: 'Medieval Latin Universal Chronicle (1145) & Old East Slavic Chronicle',
    desc: 'Otto of Freising (Chronica sive Historia de duabus civitatibus, ed. Adolf Hofmeister, MGH SS rer. Germ. 45, Hannover 1912, VII.33, pp. 365–366) preserves the 1145 “Presbyter Johannes” report debated by P. J. Bruun (1876); the Hypatian Chronicle (Ipat’evskaya Letopis’, PSRL, vol. II, St. Petersburg 1908, cols. 716–717) transmits the post-1125 narrative of Kipchak chieftain Atrak’s return to the Don steppe.',
  },
];

export const didgoriModernRefsHtmlEn =
  '<strong>Editions, Translations, and Modern Scholarship Cited in Text:</strong> Ayşe Beyza Ercan (<em>Altın Çağ Dönemi Gürcistan’ının Dâhilî ve Haricî Politikaları</em>, Sonçağ Akademi Yayınları, Ankara, 2023, pp. 27–62), Roin Metreveli (ed., <em>Kartlis Tskhovreba</em>, Artanuji Publishing, Tbilisi, 2008, pp. 301–350), Simon Qaukhchishvili (ed., <em>Kartlis Tskhovreba</em>, vol. I, Tbilisi, 1955; vol. IV [Vakhushti Bagrationi], Tbilisi, 1973), Mzekala Shanidze (ed., <em>Tskhorebay Mefet-Mefisa Davitisi</em>, Tbilisi, 1992), <em>Gürcistan Tarihi (Eski Çağlardan 1212 Yılına Kadar)</em> (vol. III/A, tr. from Georgian Marie-Félicité Brosset [<em>Histoire de la Géorgie</em>, I/1, St.-Pétersbourg, 1849], Turkish tr. Hrand D. Andreasyan, ed. Erdoğan Merçil, Turkish Historical Society [TTK], Ankara, 2003, pp. 308–336), <em>Urfalı Mateos Vekayi-nâmesi (952–1136) ve Papaz Grigor’un Zeyli (1136–1162)</em> (tr. Hrant D. Andreasyan, notes Edouard Dulaurier – M. Halil Yinanç, 2nd ed., TTK, Ankara, 1987 [1st ed. 1962], pp. 268–270, 275–276, 279–281), Vardan Areveltsi (<em>“Türk Fütuhatı Tarihi (889–1269)”</em>, tr. H. D. Andreasyan, <em>Tarih Semineri Dergisi</em>, I/2, Istanbul, 1937, pp. 195–196), Vladimir Minorsky (<em>“Caucasica in the History of Mayyāfāriqīn”</em>, <em>BSOAS</em>, 13/1, 1949, pp. 27–35), Carole Hillenbrand (<em>A Muslim Principality in Crusader Times: The Early Artuqid State</em>, NHAI, Istanbul, 1990, pp. 37–46), H. F. Amedroz (ed., Ibn al-Azraq extracts in Ibn al-Qalanisi, <em>History of Damascus</em>, Beirut, 1908, pp. 205–208), Abdülkerim Özaydın (tr., Ibn al-Athir, <em>el-Kâmil fi’t-Târîh Tercümesi</em>, vol. X, Istanbul, 1987, p. 450), Ali Sevim (tr., Ibn al-Adim, <em>Zübdetü’l-Haleb</em> selections, TTK, Ankara, 2014, pp. 149–151), Thomas S. Asbridge &amp; Susan B. Edgington (tr., <em>Walter the Chancellor’s The Antiochene Wars</em>, Ashgate, 1999, pp. 168–171), Peter B. Golden (<em>“Cumanica I: The Qıpčaqs in Georgia”</em>, <em>Archivum Eurasiae Medii Aevi</em>, IV, 1984, pp. 45–87), and Philipp Jakob Bruun (<em>“Die Verwandlungen des Presbyters Johannes”</em>, <em>Zeitschrift der Gesellschaft für Erdkunde zu Berlin</em>, 11, 1876, pp. 279–314).';
