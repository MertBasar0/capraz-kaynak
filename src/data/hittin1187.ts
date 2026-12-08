import { withBase } from '../utils/paths';
import type {
  VisualAsset,
  MapStep,
  CityMarker,
  RouteLine,
  PropagandaCase,
  ActorFate,
} from './antakya1098';

export interface ChronicleStage {
  id: string;
  stageBadge?: string;
  stageTitle?: string;
  stageLead?: string;
  bannerVisual?: VisualAsset;
  east: {
    pill: string;
    date: string;
    titleHtml: string;
    authorDesc: string;
    origScript: string;
    origLang: 'ar' | 'fa' | 'el' | 'ka' | 'la' | 'fr';
    translationParagraphsHtml: string[];
  };
  west: {
    pill: string;
    date: string;
    titleHtml: string;
    authorDesc: string;
    origScript: string;
    origLang: 'la' | 'el' | 'hy' | 'ka' | 'fr';
    translationParagraphsHtml: string[];
  };
  ransomTariffBox?: {
    badge: string;
    title: string;
    lead: string;
    items: { label: string; value: string; note: string }[];
  };
  synthesisBridge: {
    title: string;
    bodyHtml: string;
  };
}

export const hittinCompassScenes = [
  { id: 'prolog', shortLabel: 'Giriş' },
  { id: 'sahne-harita', shortLabel: '01 · Su, Ateş & Kudüs' },
  { id: 'sahne-propaganda', shortLabel: '02 · Efsane & Kritiği' },
  { id: 'sahne-ordu', shortLabel: '03 · Selahaddin & Ordu' },
  { id: 'sahne-canlandirma', shortLabel: '03B · 3B Savaş Canlandırması' },
  { id: 'sahne-kopru-kapisi', shortLabel: '04 · Hıttîn & Kudüs' },
  { id: 'sahne-ihanet', shortLabel: '05 · Altı Aktörün Sonu' },
  { id: 'sahne-bilanco', shortLabel: '06 · III. Haçlı & Terazi' },
];

export const hittinHeroVisuals: {
  prologue: VisualAsset;
  propagandaLuttrell: VisualAsset;
  coalitionCamp: VisualAsset;
  battleHattin4A: VisualAsset;
  jerusalemKeys4B: VisualAsset;
  thirdCrusadeArsuf: VisualAsset;
} = {
  prologue: {
    src: withBase('/images/arsiv/hittin-1187/prologue-tiberias-bartlett.jpg'),
    badge: 'TARİHÎ TOPOGRAFİK GRAVÜR · 1836',
    caption: 'Hıttîn Platosu Sırtlarından Taberiye Gölü (Celile Denizi) ve Karşı Dağların Görünümü',
    credit: 'W. H. Bartlett, Syria, the Holy Land, Asia Minor Illustrated (1836, Kamu Malı)',
    isEngraving: true,
    objectPosition: 'center 42%',
  },
  propagandaLuttrell: {
    src: withBase('/images/arsiv/hittin-1187/propaganda-luttrell-duel.jpg'),
    badge: 'LUTTRELL PSALTER · YKL. 1325–1335 (FOL. 82R)',
    caption: 'Tarihte Hiç Yüz Yüze Gelmemiş İki Hükümdarın Görsel Kurgusu: I. Richard ile Selahaddin’in Hayalî Düellosu',
    credit: 'British Library, Add MS 42130, fol. 82r (Kamu Malı)',
    objectPosition: 'center center',
  },
  coalitionCamp: {
    src: withBase('/images/arsiv/hittin-1187/army-captives-bnf22495.jpg'),
    badge: 'BNF FRANÇAIS 22495 · 14. YÜZYIL TEZHİBİ',
    caption: 'Hıttîn Zaferi Sonrası Sultan Selahaddin Eyyûbî, Emîrleri ve Esir Alınan Haçlı Baronları',
    credit: 'Roman de Godefroi de Bouillon et de Salehadin, BnF Fr. 22495, fol. 215v (1337, Kamu Malı)',
    objectPosition: 'center 28%',
  },
  battleHattin4A: {
    src: withBase('/images/arsiv/hittin-1187/battle-hattin-matthew-paris.jpg'),
    badge: 'MATTHEW PARIS · CHRONICA MAJORA (YKL. 1240–1253)',
    caption:
      'En Erken 13. Yüzyıl Çizimi: Selahaddin ("Salaadin\'") Hıttîn’de Kral Guy’ın ("Guido rex") Elinden Gerçek Haç’ı ("Crux sancta") Alırken (Atların Altında Çalı Yangını Alevleri)',
    credit: 'Corpus Christi College Cambridge, Parker Library MS 26, fol. 140r (Kamu Malı)',
    objectPosition: 'center 46%',
  },
  jerusalemKeys4B: {
    src: withBase('/images/arsiv/hittin-1187/jerusalem-keys-ms5090.jpg'),
    badge: 'ARSENAL MS. 5090 · ORTAÇAĞ TEZHİBİ (1462)',
    caption:
      '2 Ekim 1187 Cuma (27 Receb 583): İbelinli Balian’ın Kudüs’ün Anahtarlarını Emân Antlaşmasıyla Sultan Selahaddin’e Teslim Edişi',
    credit: 'David Aubert, Chroniques abrégées, Bibliothèque de l’Arsenal Ms. 5090 réserve, fol. 144 (Kamu Malı)',
    objectPosition: 'center 52%',
  },
  thirdCrusadeArsuf: {
    src: withBase('/images/arsiv/hittin-1187/third-crusade-arsuf-dore.jpg'),
    badge: 'TARİHÎ ÇELİK GRAVÜR · 1877',
    caption: '7 Eylül 1191 Arsûf Muharebesi: Aslan Yürekli I. Richard ve Eyyûbî Süvarileri Kıyı Yürüyüşünde Karşı Karşıya',
    credit: 'Gustave Doré, Histoire des Croisades (1877, Kamu Malı)',
    isEngraving: true,
    objectPosition: 'center 34%',
  },
};

export const hittinPrologueConfig = {
  badges: [
    { text: 'DOSYA 02 · ETKİLEŞİMLİ BELGESEL', variant: 'east' as const },
    { text: '12 BİRİNCİL KRONİK & DİPLOMATİK BELGE ÇAPRAZ OKUMASI', variant: 'west' as const },
    { text: 'ASKERÎ TEŞKİLAT, HİDROLOJİ & KAYNAK KRİTİĞİ', variant: 'turquoise' as const },
  ],
  titleMain: 'Susuzluk, Ateş ve Diplomasi:',
  titleAccent: '1187 Hıttîn, Kudüs’ün Geri Alınışı ve III. Haçlı Seferi',
  leadHtml:
    '1098’de Antakya önünde emîrlerin birbirine düşmesiyle açılan Kudüs yolu, 89 yıl sonra nasıl kapandı? <strong>Surlu William</strong>’ın kaydettiği 1181–1183 siyasi krizinden <strong>Hıttîn Boynuzları</strong>’na, <strong>2 Ekim 1187 Kudüs emân tesliminden</strong> Avrupa’yı sarsan diplomatik mektuplara (<em>Heraklius, Ceneviz Mektubu, Terricus, Audita tremendi</em>) ve <strong>Süryani–Bizans</strong> yankılarına uzanan kırılmayı özgün metinlerle yan yana okuyun.',
  visual: hittinHeroVisuals.prologue,
  chronometer: [
    {
      year: '15 Temmuz 1099',
      desc: 'Kudüs’ün kılıçla düşüşü; parçalı Suriye emirlikleri ve Sünnî–Fâtımî bölünmesi',
    },
    {
      year: '1144 – 1183',
      desc: 'Urfa’nın fethi (1144), Fâtımî ilgası (1171), el-Fûle seferi ve ilk Kerek kuşatması (1183)',
    },
    {
      year: 'Mart 1186 – Mayıs 1187',
      desc: 'Musul Antlaşması ile tek komuta, Kudüs taht darbesi ve 1 Mayıs Cresson baskını',
    },
    {
      year: '4 Temmuz & 2 Ekim 1187',
      desc: 'Hıttîn Boynuzları’nda sahra ordusunun imhası ve Kudüs’ün emân ile teslimi',
      active: true,
    },
  ],
};

export const hittinCities: CityMarker[] = [
  { id: 'urfa', name: 'Urfa (Edessa)', historicalName: '24 Aralık 1144 Zengî Fethi', coords: [38.796, 37.167], faction: 'zengid' },
  { id: 'musul', name: 'Musul', historicalName: 'Mart 1186 Antlaşması', coords: [43.13, 36.34], faction: 'zengid' },
  { id: 'halep', name: 'Halep', historicalName: 'Haziran 1183 Birleşme', coords: [37.161, 36.199], faction: 'ayyubid' },
  { id: 'sam', name: 'Şam (Dımaşk)', historicalName: '1154 Nûreddin · 1174 Selahaddin', coords: [36.291, 33.513], faction: 'ayyubid' },
  { id: 'kahire', name: 'Kahire', historicalName: 'Eylül 1171 Fâtımî İlgası', coords: [31.259, 30.049], faction: 'ayyubid' },
  { id: 'kerek', name: 'Kerek Kalesi', historicalName: '1181/87 Kervan Baskınları · Kasım 1183 & 1184 Kuşatmaları', coords: [35.701, 31.181], faction: 'crusader' },
  { id: 'el-fule', name: 'el-Fûle (La Fève / Tubania)', historicalName: 'Ekim 1183 Seferi · Guy’ın Savaştan Kaçışı ve Naiplikten Azli', coords: [35.291, 32.607], faction: 'contested' },
  { id: 'tell-astera', name: 'Tell Aşterâ (Havran)', historicalName: '26 Haziran 1187 · 12.000 İktâlı Süvari + Gönüllü Yoklaması', coords: [36.015, 32.815], faction: 'ayyubid' },
  { id: 'saffuriye', name: 'Saffûriye Pınarları', historicalName: 'Haçlı Bol Sulu Ordugâhı (~20.000)', coords: [35.279, 32.746], faction: 'hydrology' },
  { id: 'cresson', name: 'Cresson (Ayn Gozeh)', historicalName: '1 Mayıs 1187 İmha Çarpışması', coords: [35.335, 32.712], faction: 'contested' },
  { id: 'ayn-turan', name: 'Ayn Tur‘ân', historicalName: 'Yetersiz Yaz Debisi (3 Temmuz Öğle)', coords: [35.372, 32.775], faction: 'hydrology' },
  { id: 'meskene', name: 'Birket Meskene', historicalName: 'Kurumuş 40×40m Antik Havuz', coords: [35.412, 32.776], faction: 'hydrology' },
  { id: 'hittin', name: 'Hıttîn Boynuzları (326m)', historicalName: 'Kurûn Hıttîn · 4 Temmuz 1187', coords: [35.456, 32.801], faction: 'contested' },
  { id: 'taberiye', name: 'Taberiye & Gölü', historicalName: '2 Temmuz Yem Kuşatması · Eschiva', coords: [35.542, 32.792], faction: 'contested' },
  { id: 'sur', name: 'Sûr (Tyre)', historicalName: 'Montferratlı Conrad Direnişi', coords: [35.195, 33.273], faction: 'crusader' },
  { id: 'akka', name: 'Akka', historicalName: '1187 Fetih · 1189–91 Çifte Kuşatma', coords: [35.07, 32.923], faction: 'contested' },
  { id: 'arsuf', name: 'Arsûf', historicalName: '7 Eylül 1191 Kıyı Muharebesi', coords: [34.812, 32.195], faction: 'contested' },
  { id: 'yafa', name: 'Yafa', historicalName: 'Ağustos 1192 Çarpışma & Antlaşma', coords: [34.751, 32.054], faction: 'contested' },
  { id: 'beyt-nuba', name: 'Beyt Nûbâ', historicalName: 'I. Richard’ın İki Kez Geri Döndüğü Hat', coords: [35.027, 31.855], faction: 'crusader' },
  { id: 'askalan', name: 'Askalân', historicalName: 'Mısır Kapısı · Surları Yıktırıldı (1191)', coords: [34.547, 31.669], faction: 'ayyubid' },
  { id: 'kudus', name: 'Kudüs (Beytülmakdis)', historicalName: '2 Ekim 1187 / 27 Receb 583 Emân Teslimi', coords: [35.234, 31.778], faction: 'ayyubid' },
  { id: 'goksu', name: 'Silifke / Göksu (Saleph)', historicalName: '10 Haziran 1190 Barbarossa’nın Ölümü', coords: [33.925, 36.382], faction: 'seljuk' },
];

export const hittinRoutes: RouteLine[] = [
  {
    id: 'zengid-ayyubid-ring',
    label: '1144–1186 Zengî–Eyyûbî Stratejik Birleşme Kıskacı (Kahire–Şam–Halep–Urfa–Musul)',
    color: '#2cc5b3',
    coordinates: [
      [31.259, 30.049],
      [34.547, 31.669],
      [36.291, 33.513],
      [37.161, 36.199],
      [38.796, 37.167],
      [43.13, 36.34],
    ],
  },
  {
    id: 'kerak-cresson-raids',
    label: '1187 Kerek Kervan Baskını ve 1 Mayıs Gökböri Cresson Akını',
    color: '#f59e0b',
    dashed: true,
    coordinates: [
      [35.701, 31.181],
      [35.85, 32.15],
      [36.015, 32.815],
      [35.572, 32.718],
      [35.335, 32.712],
    ],
  },
  {
    id: 'saladin-tiberias-bait',
    label: '27 Haziran – 2 Temmuz 1187 Selahaddin’in Taberiye Yemi ve Kefr Sebt Pususu',
    color: '#d99b4e',
    coordinates: [
      [36.015, 32.815],
      [35.572, 32.718],
      [35.45, 32.755],
      [35.542, 32.792],
    ],
  },
  {
    id: 'crusader-thirst-march',
    label: '3–4 Temmuz 1187 Haçlı Susuzluk Yürüyüşü (Saffûriye → Ayn Tur‘ân → Birket Meskene → Hıttîn)',
    color: '#d9485f',
    coordinates: [
      [35.279, 32.746],
      [35.372, 32.775],
      [35.412, 32.776],
      [35.456, 32.801],
    ],
  },
  {
    id: 'lake-camel-water',
    label: '3–4 Temmuz Gecesi Taberiye Gölü’nden 70+ Develik Eyyûbî Su İkmal Hattı',
    color: '#38bdf8',
    dashed: true,
    coordinates: [
      [35.542, 32.792],
      [35.495, 32.798],
      [35.456, 32.801],
    ],
  },
  {
    id: 'jerusalem-victory-sweep',
    label: 'Temmuz – 2 Ekim 1187 Kıyı Kalelerinin Çöküşü ve Kudüs Kuşatması',
    color: '#d99b4e',
    coordinates: [
      [35.456, 32.801],
      [35.07, 32.923],
      [34.751, 32.054],
      [34.547, 31.669],
      [35.234, 31.778],
    ],
  },
  {
    id: 'third-crusade-corridor',
    label: '1190–1192 III. Haçlı Seferi (Göksu · Akka · Arsûf · Beyt Nûbâ Çıkmazı)',
    color: '#a78bfa',
    dashed: true,
    coordinates: [
      [33.925, 36.382],
      [35.07, 32.923],
      [34.812, 32.195],
      [34.751, 32.054],
      [35.027, 31.855],
    ],
  },
];

export const hittinLegendItems = [
  { color: '#2cc5b3', label: 'Zengî–Eyyûbî Kıskacı' },
  { color: '#d99b4e', label: 'Selahaddin Sefer Hattı' },
  { color: '#d9485f', label: 'Haçlı Hıttîn Yürüyüşü' },
  { color: '#38bdf8', label: 'Pınarlar & Göl Su Hattı' },
];

export const hittinRingHighlights = [
  { id: 'hattin-horns-ring', coords: [35.456, 32.801] as [number, number], color: '#d9485f' },
  { id: 'jerusalem-eman-ring', coords: [35.234, 31.778] as [number, number], color: '#d99b4e' },
];

export const hittinMapSteps: MapStep[] = [
  {
    id: 'step-unification-arc',
    stepLabel: 'SAHNE 1A · JEOPOLİTİK DÖNÜŞÜM',
    dateBadge: '1144 – Mart 1186',
    locationBadge: 'Urfa · Şam · Kahire · Halep · Musul',
    title: '1098 Dağınıklığından Tek Komutaya: Stratejik Kıskacın İnşası',
    narrative: [
      '1098’de Antakya önünde Kürboğa’nın devasa koalisyonu; Halep, Şam ve Musul arasındaki hanedan kuşkuları ve Bağdat–Kahire (Sünnî Selçuklu – Şiî Fâtımî) mezhep çatlağı yüzünden tek kılıç vurulmadan dağılmıştı. Haçlı devletlerinin Doğu Akdeniz’de 88 yıl tutunabilmesinin ana sebebi kendi askeri yenilmezlikleri değil, İslam cephesinin bu çok parçalı yapısıydı.',
      'Denklem üç aşamada tersine döndü: İmâdüddin Zengî 24 Aralık 1144’te Urfa Kontluğu’nu yıktı, oğlu Nûreddin Mahmud 1154’te Şam’ı birleştirdi. Ardından Esedüddin Şîrkûh ve yeğeni Selahaddin 1169’da Kahire vezirliğini devralıp Eylül 1171’de 262 yıllık Fâtımî Halifeliği’ne son verdi; Selahaddin 12 yıllık çetin mücadelelerle Şam (1174), Halep (Haziran 1183) ve nihayet 3–4 Mart 1186 Musul Antlaşması ile Cezîre’yi tek üst komutada birleştirdi.',
    ],
    highlightNote: {
      source: 'Stratejik Değerlendirme · Dosya 01 → Dosya 02 Köprüsü',
      text: 'Kudüs Krallığı kuruluşundan beri ilk kez Nil vadisinin mali hazinesi ile Suriye ve el-Cezîre’nin atlı okçu insan kaynağını birleştiren tek bir askeri çemberin ortasında kaldı.',
      tone: 'east',
    },
    camera: {
      center: [36.8, 33.6],
      zoom: 5.15,
      pitch: 34,
      bearing: -8,
    },
    activeRouteIds: ['zengid-ayyubid-ring'],
    focusCityIds: ['kahire', 'sam', 'halep', 'urfa', 'musul', 'kudus'],
    visual: {
      src: withBase('/images/arsiv/hittin-1187/step1a-saladin-army-bnf770.jpg'),
      badge: 'BNF FRANÇAIS 770 · 13. YÜZYIL MİNYATÜRÜ',
      caption: 'Selahaddin Eyyûbî ve birleşik süvari ordusu sefer yürüyüşünde',
      credit: 'Bibliothèque nationale de France, Ms. Fr. 770, fol. 327v (Kamu Malı)',
      objectPosition: 'center 30%',
    },
  },
  {
    id: 'step-kerak-cresson',
    stepLabel: 'SAHNE 1B · HITTÎN’E GİDEN SİYASİ VE ASKERÎ KRİZ (1181–1187)',
    dateBadge: '1181 – 1 Mayıs 1187',
    locationBadge: 'el-Fûle (La Fève) · Kerek Kalesi · Cresson Pınarları',
    title: 'Surlu William’dan Estoire d’Eracles’e: el-Fûle Travması, Kerek Kuşatmaları ve Cresson',
    narrative: [
      '<strong>Surlu Başpiskopos William (<em>Willermus Tyrensis, Historia / Chronicon</em>, nşr. Huygens, CCCM 63A)</strong> Hıttîn felaketinin tohumlarını 1181–1183 krizlerinde gösterir: Kerek Lordu Renaud de Châtillon daha <strong>1181/1182 kışında</strong> ateşkes yürürlükteyken Arap kafilesini vurup tazminatı reddetti (XXII, 15 [RHC XXII.14], s. 1026–1028). Eylül–Ekim 1183’te ağır hastalanan cüzzamlı Kral IV. Baudouin’in naip (<em>procurator</em>) atadığı <strong>Guy de Lusignan</strong>, Selahaddin Merc ibn Âmir ovasına girdiğinde <strong>el-Fûle / Ayn Câlût (<em>Fontes Tubaniae / La Fève</em>)</strong> pınarlarına kapanıp sekiz gün savaştan kaçınınca öfkelenen IV. Baudouin, Guy’ı «tedbirsizliği ve mutlak yetersizliği» nedeniyle <strong>Kasım 1183’te naiplikten azletti</strong> (XXII, 26–28, 30, s. 1048–1059); aynı ay Selahaddin Toronlu IV. Humphrey ile Prenses Isabella’nın düğünü sırasında <strong>Kerek Kalesi’ni</strong> 8 mancınıkla kuşattıysa da (XXII, 29 &amp; 31; krş. Ağustos 1184 ikinci kuşatma) kale düşmedi.',
      'Willermus’un metni 1184 başında (XXIII, 1) kesildikten sonraki hizip parçalanmasını Eski Fransızca zeyiller <strong><em>Estoire d’Eracles</em></strong> (<em>Lyon Eracles</em>, nşr. M. R. Morgan 1982, §§ 1–31, s. 19–44) ve <strong><em>Ernoul Kroniği</em></strong> (nşr. Mas Latrie 1871, ch. XI–XII, s. 120–154) tamamlar: IV. Baudouin (1185) ve çocuk kral V. Baudouin (1186) ölünce Sibylla ve Guy saray darbesiyle taç giydi; dışlanan Trablus Kontu III. Raymond Celile için Selahaddin’le ateşkes yaptı, Renaud ise 1186/87 kış kervanını yağmaladı (<em>Lyon Eracles</em> § 22). <strong>1 Mayıs 1187</strong>’de Gökböri komutasındaki ~7.000 Eyyûbî süvarisi keşfe çıktığında Tapınak Üstadı Gérard de Ridefort ~140 şövalye ve ~350 piyadeyle <strong>Cresson Pınarları</strong>’nda intiharvari bir hücuma kalktı: Birlik imha edildi, Hospitalier Üstadı Roger de Moulins öldürüldü ve sarsılan III. Raymond Kral Guy’a biat etti.',
    ],
    highlightNote: {
      source:
        'Doğrudan Alıntı (Çeviri) · Willermus Tyrensis, Chronicon (XXII, 30 [RHC Occ. I, XXII.29], nşr. R. B. C. Huygens, CCCM 63A, 1986, s. 1057)',
      text: '«Kral [IV. Baudouin], krallık idaresini tevdi ettiği Yafa Kontu’nun [Guy de Lusignan] Tubania pınarlarındaki [el-Fûle] söz konusu seferde ne gayretli ne de basiretli davrandığını ve onun tedbirsizliği ile mutlak yetersizliği yüzünden krallığın neredeyse yıkımın eşiğine geldiğini görerek [...] ona verdiği naiplik yetkisini geri aldı.» — (1183’te su başında kaldığı için görevden alınan Guy, Temmuz 1187’de Saffûriye’de aynı "korkaklık" suçlamasından ürkerek bu kez orduyu susuzluğa sürecektir.)',
      tone: 'west',
    },
    camera: {
      center: [35.54, 32.16],
      zoom: 7.45,
      pitch: 42,
      bearing: -14,
    },
    activeRouteIds: ['kerak-cresson-raids'],
    focusCityIds: ['kerek', 'el-fule', 'cresson', 'tell-astera', 'kudus'],
    visual: {
      src: withBase('/images/arsiv/hittin-1187/step1b-cresson-raid-bl.jpg'),
      badge: 'BRITISH LIBRARY YATES THOMPSON MS 12 · 13. YY',
      caption: '1187 sınır çarpışmaları ve ateşkesin çöküşünü betimleyen Akka/Batı tezhibi',
      credit: 'Histoire d’Outremer, BL Yates Thompson MS 12 (ykl. 1232–1261, Kamu Malı)',
      objectPosition: 'center 45%',
    },
  },
  {
    id: 'step-tiberias-bait',
    stepLabel: 'SAHNE 1C · MALİ SAAT VE PSİKOLOJİK YEM',
    dateBadge: '26 Haziran – 2 Temmuz 1187',
    locationBadge: 'Tell Aşterâ → Saffûriye → Taberiye',
    title: 'Koalisyonun Zamana Karşı Yarışı ve Taberiye Kapanı',
    narrative: [
      'Kâdî el-Fâzıl’ın divan mektupları üzerinden tarihçiler Lyons ve Jackson’ın kanıtladığı üzere Selahaddin zamana karşı yarışıyordu: 26 Haziran’da Tell Aşterâ’da yoklamasını yaptığı ~30.000 kişilik büyük koalisyonu sonbahar hasadından sonra mali olarak bir arada tutamazdı. Nitekim 1183’te (el-Fûle’de) Haçlılar su kaynaklarına yaslanıp savaşı reddetmiş ve Selahaddin çekilmek zorunda kalmıştı.',
      'Bütün kale garnizonlarını boşaltarak (İngiltere Kralı II. Henry’nin Thomas Becket kefaret altınlarıyla finanse edilen arrière-ban seferberliği) ~20.000 kişilik ordusunu bol sulu Saffûriye pınarlarına yığan Haçlılar yerinden kıpırdamayınca, Selahaddin ana ordusunu Kefr Sebt platosunda pusuya yatırdı ve 2 Temmuz sabahı Taberiye’ye inip aşağı şehri bir saatte düşürdü. III. Raymond’un eşi Kontes Eschiva göl kıyısındaki iç kaleye sığınıp yardım habercileri uçurdu: Yem atılmıştı.',
    ],
    highlightNote: {
      source: 'Tarihsel Analiz · Malcolm C. Lyons & D. E. P. Jackson (Saladin: The Politics of the Holy War, 1982)',
      text: 'Selahaddin’in hedefi Taberiye Kalesi değil, Haçlı şövalyelerinin "kuşatılan bir Hristiyan leydiyi terk etmeme" feodal onur kodunu tetikleyerek onları Saffûriye sularından açık ve susuz platoya çekmekti.',
      tone: 'witness',
    },
    camera: {
      center: [35.48, 32.77],
      zoom: 9.85,
      pitch: 48,
      bearing: 22,
    },
    activeRouteIds: ['saladin-tiberias-bait'],
    focusCityIds: ['tell-astera', 'saffuriye', 'taberiye', 'hittin'],
    visual: {
      src: withBase('/images/arsiv/hittin-1187/step1c-tiberias-roberts.jpg'),
      badge: 'DAVID ROBERTS LİTOGRAFİSİ · 1839',
      caption: 'Taberiye Gölü kıyısındaki ortaçağ surları ve Kontes Eschiva’nın sığındığı içkale',
      credit: 'Cleveland Museum of Art, Town of Tiberias Looking Towards Lebanon (1839, Kamu Malı)',
      objectPosition: 'center 44%',
    },
  },
  {
    id: 'step-saffuriye-council',
    stepLabel: 'SAHNE 1D · GECE YARISI KARAR DARBESİ',
    dateBadge: '2 – 3 Temmuz 1187 Gecesi',
    locationBadge: 'Saffûriye Pınarları Ordugâhı',
    title: 'Kendi Kentini Feda Eden Kont ve Gece Yarısı Çadır Müdahalesi',
    narrative: [
      '2 Temmuz akşamı Saffûriye’de toplanan savaş meclisinde, saldırıya uğrayan yer bizzat kendi mülkü olmasına rağmen Trablus Kontu III. Raymond ayağa kalkıp —Ernoul Kroniği’nin aktardığı mealde— tarihin en soğukkanlı askeri analizlerinden birini yaptı: <em>"Taberiye benimdir, eşim içeridedir; kimse benden çok zarar görmez. Ama yemin ederim ki oraya yürümeyin! Saffûriye ile Taberiye arasında bu koca orduya yetecek su yoktur; sıcak ve susuzluk bizi kılıçtan önce kırar."</em>',
      'Bütün baronlar Raymond’a hak verip su başında kalma kararıyla dağıldı. Ancak gece yarısı Tapınak Üstadı Gérard de Ridefort tek başına Kral Guy’ın çadırına girdi, Raymond’u "hainlikle" suçladı ve Tapınaklıların pelerinlerini çıkarıp ordugâhı terk edeceği tehdidini savurdu. İradesi zayıf Kral Guy meclisi yeniden toplamadan kararı bozdu ve şafakta yürüyüş borularını çaldırdı.',
    ],
    highlightNote: {
      source: 'Kaynak Özeti · Bahâeddin İbn Şeddâd (en-Nevâdirü’s-Sultâniyye) & Ernoul Kroniği',
      text: 'İbn Şeddâd’ın kaydına göre Selahaddin, ertesi sabah Frankların Saffûriye pınarlarından ayrılıp susuz platoya yürüdüğü haberini aldığında "İstediğimiz oldu!" diyerek sevincini dile getirmiş ve derhal kuşatma emri vermiştir.',
      tone: 'east',
    },
    camera: {
      center: [35.33, 32.755],
      zoom: 10.65,
      pitch: 50,
      bearing: 56,
    },
    activeRouteIds: ['crusader-thirst-march', 'saladin-tiberias-bait'],
    focusCityIds: ['saffuriye', 'ayn-turan', 'taberiye'],
    visual: {
      src: withBase('/images/arsiv/hittin-1187/step1d-council-eracles.jpg'),
      badge: 'ESTOIRE D’ERACLES TEZHİBİ · 15. YY',
      caption: 'Kudüs Kralı Guy de Lusignan (Kudüs haçlı sürko ile merkezde) ve zırhlı Haçlı baronları',
      credit: 'Guillaume de Tyr Zeyli / Estoire d’Eracles El Yazması (Kamu Malı)',
      objectPosition: 'center 38%',
    },
  },
  {
    id: 'step-meskene-hydrology',
    stepLabel: 'SAHNE 1E · HİDROLOJİK TUZAK (KEDAR ANALİZİ)',
    dateBadge: '3 Temmuz 1187 Cuma (24 Rebîülâhir 583)',
    locationBadge: 'Ayn Tur‘ân → Birket Meskene (Hirbet Meskene)',
    title: 'Susuz Bazalt Platosu ve Kurumuş "Birket Meskene" Yanılgısı',
    narrative: [
      'Şafakta ~20.000 kişilik Haçlı kolu (Öncü: III. Raymond; Merkez: Kral Guy ve Gerçek Haç; Artçı: İbelinli Balian ve Tapınaklılar) kavurucu Temmuz sıcağında doğuya girdi. Tarihçi Benjamin Z. Kedar’ın (1992) saha ve debi ölçümleriyle kanıtladığı üzere, öğleyin geçilen Ayn Tur‘ân pınarının yaz debisi saatte birkaç metreküptü; 20.000 askeri ve binlerce atı sulaması fiziksel olarak imkânsızdı. Ordu burayı geçince geri dönüş kapısı kapandı.',
      'Öğleden sonra Gökböri’nin Türkmen atlı okçuları artçıyı mıhlayınca Kral Guy —Raymond’un dururlarsa mahvolacakları ve çemberi yararak göle inmeleri gerektiği yönündeki uyarısına rağmen— Hirbet Meskene’de konaklama emri verdi. Guy rastgele bir çölde durmamıştı: Meskene’de 40×40 metrelik antik yağmur havuzu (Birket Meskene) ve sarnıçlar vardı; fakat Temmuz başında tamamı kurumuş veya çamurla dolmuştu! O gece Selahaddin 70+ deveyle Taberiye Gölü’nden kendi hatlarına kesintisiz su taşıttı.',
    ],
    highlightNote: {
      source: 'Kaynak Özeti & Çapraz Tanıklık · İmâdüddin el-İsfahânî, Ernoul Kroniği & Benjamin Z. Kedar (1992)',
      text: 'Çember o gece öyle daraltıldı ki hem İmâdüddin el-İsfahânî (Arapça) hem de Ernoul Kroniği (Eski Fransızca) kuşatmayı neredeyse aynı deyimle betimledi: Ordugâhın içinden dışarıya "bir kedi bile" çıkamazdı.',
      tone: 'witness',
    },
    camera: {
      center: [35.425, 32.782],
      zoom: 11.15,
      pitch: 54,
      bearing: 72,
    },
    activeRouteIds: ['crusader-thirst-march', 'lake-camel-water'],
    focusCityIds: ['ayn-turan', 'meskene', 'hittin', 'taberiye'],
    visual: {
      src: withBase('/images/arsiv/hittin-1187/step1e-encircled-hattin-dore.jpg'),
      badge: 'GUSTAVE DORÉ GRAVÜRÜ · 1877',
      caption: 'Arkada Hıttîn Boynuzları ve sağda Taberiye Gölü parıldarken çembere alınan susuz Haçlı ordusu',
      credit: 'Gustave Doré, Histoire des Croisades (1877, Kamu Malı)',
      isEngraving: true,
      objectPosition: 'center 26%',
    },
  },
  {
    id: 'step-horns-of-hattin',
    stepLabel: 'SAHNE 1F · KIRILMA ANI (KURÛN HITTÎN)',
    dateBadge: '4 Temmuz 1187 Cumartesi (24/25 Rebîülâhir 583)',
    locationBadge: 'Hıttîn Boynuzları (326 m Volkanik Krater)',
    title: 'Çalı Yangını, Açılan Saflar ve Kırmızı Çadırın Çöküşü',
    narrative: [
      'Sabah batıdan deniz meltemi esmeye başladığında Müslüman gönüllüler (mutavvia) rüzgâr üstündeki kuru dikenli çalıları ateşe verdi. Alev ve duman doğrudan susuz Haçlıların yüzüne vurunca piyadeler düzeni bozup sarp kayalıklara kaçtı; arbalet kalkanından yoksun kalan şövalyelerin atları ok yağmuruyla vuruldu. Kuzeye hücum eden III. Raymond’un öncülerine karşı Takıyyüddin Ömer safları ikiye açtı (ferrece lehüm) ve geçtikleri anda çemberi tekrar kapattı; yalnızca Raymond ile artçıdan İbelinli Balian kurtulabildi.',
      'Kral Guy ~150 seçkin şövalyeyle 326 metrelik volkanik krater zirvesi Hıttîn Boynuzları’na çekilip kırmızı kraliyet çadırını kurdurdu. İki umutsuz karşı-hücumun ardından Takıyyüddin’in birlikleri Gerçek Haç’ı (Lignum Crucis) ele geçirdi; kırmızı çadırın ipleri kesilip devrildiği an Haçlı sahra ordusu tarihten silindi (Takvim notu: 4 Temmuz Cumartesi cetvel hesabıyla 24, hilâl gözlemiyle 25 Rebîülâhir 583’tür).',
    ],
    highlightNote: {
      source:
        'Doğrudan Alıntı (Çeviri) · Bahâeddin İbn Şeddâd, en-Nevâdirü’s-Sultâniyye (4 Temmuz 1187 Akşamı; nşr. C. eş-Şeyyâl, Kahire 1964, s. 78 [2. bs. 1994, s. 130]; RHC Or. III, s. 97; krş. çev. D. S. Richards 2001, s. 73–74)',
      text: 'Susuzluktan titreyen Kral Guy kendisine sunulan buzlu sudan içip kadehi Renaud’ya uzatınca Selahaddin tercümana buyurdu: «Krala söyle: Ona suyu sen içirdin; bana gelince, ben ona su içirmedim [emân vermedim]!»',
      tone: 'east',
    },
    camera: {
      center: [35.462, 32.801],
      zoom: 11.75,
      pitch: 56,
      bearing: 84,
    },
    activeRouteIds: ['crusader-thirst-march', 'lake-camel-water'],
    focusCityIds: ['hittin', 'meskene', 'taberiye'],
    visual: {
      src: withBase('/images/arsiv/hittin-1187/step1f-loss-cross-bl.jpg'),
      badge: 'BRITISH LIBRARY EL YAZMASI TEZHİBİ · 15. YY',
      caption: 'Hıttîn Boynuzları’nda Kral Guy’ın bağlanışı ve Gerçek Haç’ın ele geçirilişi',
      credit: 'British Library Ortaçağ Vekâyinâme Tezhibi (Kamu Malı)',
      objectPosition: 'center 52%',
    },
  },
  {
    id: 'step-jerusalem-eman',
    stepLabel: 'SAHNE 1G · KUDÜS’ÜN GERİ ALINIŞI',
    dateBadge: 'Temmuz – 2 Ekim 1187 Cuma (27 Receb 583)',
    locationBadge: 'Akka · Askalân · Zeytin Dağı & Kudüs',
    title: 'Garnizonsuz Kalelerin Çöküşü, Balian’ın Resti ve Katliamsız Teslim',
    narrative: [
      'Krallığın bütün garnizonları Hıttîn’e götürüldüğü için savunmasız kalan Taberiye (Kontes Eschiva serbestçe uğurlandı), Akka, Yafa, Beyrut, Tibnîn (Toron) ve Mısır kapısı Askalân peş peşe düştü; yalnızca denizden yetişen Montferratlı Conrad sayesinde Sûr kenti tutunabildi. 20 Eylül’de Kudüs’ün batı surları (Davud Kapısı – Tankred Burcu hattı) önüne gelen Selahaddin, buradaki dik vadi ve güçlü tahkimatı görünce 25–26 Eylül gecesi karargâhını Zeytin Dağı – kuzeydoğu surları (Bâbü’l-Amûd / St. Stephen Kapısı – Yehoshafat köşesi) hattına taşıdı: 11–12 ağır mancınık ve <em>arrâde</em>, <em>neft</em> atışı ve yoğun ok baskısı altında <em>dabbâbe</em> siperleriyle yanaşan <strong>1.000 Halep ve Cezîre lağımcısı (<em>nakkâbûn</em>)</strong> iki günde ~30 metrelik sur altını oyup 29 Eylül’de ahşap dikmeleri ateşe vererek suru çökertti.',
      'İbnü’l-Esîr ve Ernoul’un aktardığına göre savunma komutanı İbelinli Balian huzura çıktığında Selahaddin ilkin 1099 katliamına karşılık Kudüs’ü kılıçla alacağını söyledi. Balian bunun üzerine son kozunu oynadı: Emân verilmezse içerideki 5.000 Müslüman esiri öldürecekler, Kubbetü’s-Sahra ile Mescid-i Aksâ’yı temellerine dek yıkacaklar ve son neferine kadar çarpışacaklardı. Selahaddin ulemâsıyla istişare ederek sulh ve fidye ile teslimi kabul etti; 2 Ekim 1187 Cuma (27 Receb 583) Kudüs katliamsız devralındı ve yerli Doğu Hristiyanları (Süryani, Ermeni, Kıptî, Rum Ortodoks) <em>cizye</em> hukukuyla şehirde bırakıldı.',
    ],
    highlightNote: {
      source: 'Tarihsel Karşılaştırma · 15 Temmuz 1099 ↔ 2 Ekim 1187',
      text: '1099’da Haçlıların Mescid-i Aksâ’da güvenlik sancağı verilmiş sığınmacıları dahi kılıçtan geçirdiği kentte, 88 yıl sonra patrikten sivil halka kadar emân sözleşmesine harfiyen uyuldu.',
      tone: 'east',
    },
    camera: {
      center: [35.12, 32.18],
      zoom: 7.75,
      pitch: 44,
      bearing: -16,
    },
    activeRouteIds: ['jerusalem-victory-sweep'],
    focusCityIds: ['kudus', 'askalan', 'yafa', 'akka', 'sur'],
    visual: {
      src: withBase('/images/arsiv/hittin-1187/step1g-jerusalem-olives-roberts.jpg'),
      badge: 'DAVID ROBERTS · 5 NİSAN 1839 (CLEVELAND MUSEUM OF ART)',
      caption: 'Selahaddin’in 25 Eylül 1187’de karargâh kurduğu Zeytin Dağı’ndan Kubbetü’s-Sahra, Aksâ ve Kudüs surları',
      credit: 'David Roberts, Jerusalem from the Mount of Olives (1839, Kamu Malı)',
      objectPosition: 'center 42%',
    },
  },
];

export const hittinPropagandaCases: PropagandaCase[] = [
  {
    id: 'caravan-sister-myth',
    badge: 'VAKA 01 · KERVAN VE KIZ KARDEŞ EFSANESİ',
    title: 'Renaud de Châtillon 1187 Kervanında Selahaddin’in Kız Kardeşini Esir Aldı mı?',
    verdict: 'Savaş Sonrası Söylenti / Karıştırma',
    claimTag: '13. YY KRONİK SÖYLENTİSİ VE SİNEMA KURGUSU ÖZETİ',
    claimSource: 'Söylenti Özeti · Eski Fransızca Ernoul Kroniği / Estoire d’Eracles & modern sinema anlatıları',
    claimQuote:
      'Geç dönem Frank anlatılarındaki söylentinin özeti: Kerek Lordu Renaud’nun vurduğu Kahire–Şam kervanında bizzat Selahaddin’in kız kardeşinin (bazı geç nüshalarda halası veya annesinin) esir alındığı ve Selahaddin’in bu kişisel namus intikamıyla Hıttîn seferine çıktığı ileri sürülür.',
    critiqueSource: 'İbn Şeddâd, İmâdüddin el-İsfahânî & İbnü’l-Esîr Çapraz Denetimi',
    critiqueAnalysis:
      'Selahaddin’in en yakın halkasındaki İbn Şeddâd ve İmâdüddin ile İbnü’l-Esîr, Renaud’nun her suçunu tek tek sayarken vurulan ticaret kervanında tek bir Eyyûbî hanedan üyesinden söz etmez! Gerçekte kız kardeşi Sittü’ş-Şâm Zümürrüd Hatun birkaç ay sonra (Mart–Nisan 1187) Hicaz hac dönüşü Kerek yakınından geçecekti; Selahaddin bizzat ordusuyla Busrâ’ya inip kafileyi korudu ve Sittü’ş-Şâm burnu bile kanamadan Şam’a ulaştı (1220’de Şam’da vefat etti). Ernoul iki ayrı haberi birleştirip felaketin tüm suçunu Renaud’ya yıkmak için dramatize etmiştir.',
  },
  {
    id: 'raymond-circumcised-slur',
    badge: 'VAKA 02 · "SÜNNETLİ HAİN KONT" İFTİRASI',
    title: 'Trablus Kontu III. Raymond Gizlice Müslüman Olup Haçlı Ordusunu Sattı mı?',
    verdict: 'Yenilgi Sonrası Kara Propaganda',
    claimTag: 'LÜZİNYAN / TAPINAK YANLISI AVRUPA İFTİRASI ÖZETİ',
    claimSource: 'İftira Özeti · William of Newburgh, Itinerarium Peregrinorum & Trois-Fontaines’li Alberic',
    claimQuote:
      'Avrupa vekâyinâmelerine yansıyan kara propagandanın özeti: Trablus Kontu Raymond’un gizlice İslam’a girip Selahaddin ile kan kardeşliği yaptığı, Hıttîn’de Hristiyan ordusunu bilerek susuz tuzağa sürdüğü ve öldüğünde cesedinin sünnetli (circumcisus) bulunduğuna dair suçlamalar yayılır.',
    critiqueSource: 'Ernoul Kroniği, İbnü’l-Esîr & Askeri Coğrafya Kanıtı',
    critiqueAnalysis:
      'Raymond 1186’da Guy’ın saray darbesine karşı geçici bir siyasi ateşkes yapmıştı; ancak Cresson’dan sonra samimiyetle Haçlı ordusuna katıldı. Hem Frank hem İslam kaynakları, 2 Temmuz gecesi Saffûriye’de krallığı kurtaracak tek rasyonel askeri tavsiyeyi (kendi kenti Taberiye’yi ve içeride kuşatılan kendi eşi Eschiva’yı feda etme pahasına su başında kalmayı) Raymond’un verdiğini doğrular. Hıttîn’de Takıyyüddin Ömer’in safları açıp kapatması gizli ihanet anlaşması değil, klasik Türk-İslâm bozkır kapan taktiğiydi.',
  },
  {
    id: 'richard-saladin-duel-myth',
    badge: 'VAKA 03 · ÇİFT YÖNLÜ ROMANTİK MİT',
    title: '"Hümanist Batı Şövalyesi Selahaddin" ve I. Richard ile Teke Tek Düello Kurgusu',
    verdict: 'Tarihdışı Romantik Kurgu',
    claimTag: 'ORTA ÇAĞ ROMANSI (PAS SALADIN) & 19. YY EDEBİYATI ÖZETİ',
    claimSource: 'Kurgu Özeti · Luttrell Psalter (fol. 82r), Fransız Romansları & Walter Scott (The Talisman, 1825)',
    claimQuote:
      'Batı şövalye romanslarındaki kurgunun özeti: Selahaddin’in gizlice Hristiyan şövalye kuşağı takmış pasifist bir Batı şövalyesi olduğu ve Aslan Yürekli Kral Richard ile savaş meydanında at sırtında teke tek mızrak düellosu yaptığı anlatılır.',
    critiqueSource:
      'Bahâeddin İbn Şeddâd (en-Nevâdirü’s-Sultâniyye, nşr. eş-Şeyyâl 1964, s. 201; RHC Or. III, s. 294) & İmâdüddin el-İsfahânî',
    critiqueAnalysis:
      '1) İbn Şeddâd’ın kesin kaydıyla I. Richard ile Selahaddin hayatları boyunca yüz yüze hiç görüşmemiştir! Tüm müzakereleri kardeşi el-Melikü’l-Âdil yürütmüş; Richard’ın görüşme talebini Selahaddin «Savaş halindeki iki hükümdarın buluşup sonra tekrar kılıç çekmesi yakışık almaz» diyerek reddetmiştir. 2) Selahaddin "modern pasifist" değil, emâna sadık ama gerektiğinde acımasız bir ortaçağ devlet adamıydı: Hıttîn’den iki gün sonra ateşkese uymayan daimi ideolojik ordu çekirdeği olan ~200–230 Tapınak ve Hospitalier şövalyesini tanesi 50 dinara satın alarak bizzat huzurunda idam ettirmiştir.',
  },
  {
    id: 'zengid-ayyubid-harmony-myth',
    badge: 'VAKA 04 · "KUSURSUZ UYUM" HAMASETİ',
    title: 'Nûreddin Zengî ile Selahaddin Arasında Pürüzsüz Bir Bayrak Yarışı mı Vardı?',
    verdict: 'Geriye Dönük İdeolojik Düzleştirme',
    claimTag: 'POPÜLER HAMASİ TARİH ANLATISI ÖZETİ',
    claimSource: 'Söylem Özeti · Popüler Anlatılardaki "Çatışmasız Tek Cephe" Kurgusu',
    claimQuote:
      'Popüler tarih söylemindeki basitleştirmenin özeti: 1144 Urfa fethinden 1187 Kudüs zaferine kadar Nûreddin Zengî, Selahaddin ve tüm Müslüman hanedanların hiçbir iktidar gerilimi yaşamadan pürüzsüz bir uyum içinde hareket ettiği varsayılır.',
    critiqueSource:
      'İbnü’l-Esîr (el-Kâmil fi’t-Târîh, 567 h., nşr. Tornberg, c. XI, s. 245–246; Beyrut: Dâr Sâdır, c. XI, s. 372 & et-Târîhu’l-Bâhir) — "Şeker Kamışı" Meclisi Kaydı',
    critiqueAnalysis:
      '1171’de Fâtımîlik kaldırılınca Nûreddin ile Selahaddin arasında derin bir güvensizlik (el-vahşe) doğdu; Selahaddin azledilmemek için 1171 Şevbek ve 1173 Kerek kuşatmalarını Nûreddin yaklaştığında yarıda bırakıp Mısır’a çekildi. Babası Necmeddin Eyyûb, Kahire divanında açık itaat gösterdikten sonra yalnız kaldıklarında oğluna: «Vallahi Nûreddin bizim şeker kamışlarımızdan tek bir kamış istese ölünceye dek savaşırdım; ama şimdi mektupla alttan al ki zaman kazanalım!» dedi. Nûreddin Mayıs 1174’te Mısır’a ordu hazırlarken öldü; Selahaddin de Hıttîn öncesi tam 12 yılını (1174–1186) Şam, Halep ve Musul Zengîleriyle savaşarak birliği zorla ve diplomasiyle kurmaya harcadı.',
  },
];

export const hittinVerifiedFacts = [
  {
    title: '1. Renaud’nun Kızıldeniz ve Haremeyn Korsan Seferi (Şubat 1183)',
    sources: 'İbn Cübeyr (Seyahatnâme Görgü Tanığı), İbnü’l-Esîr & Ebû Şâme',
    detail:
      'Kerek’te inşa ettirdiği gemileri develerle Akabe Körfezi’ne (Eyle) indiren Renaud de Châtillon, Mısır’ın hac limanı Ayzâb’ı yağmaladı, silahsız bir hac gemisini batırdı ve Medine–Mekke kıyı hattı el-Havrâ ile Râbiğ’e çıkarma yaptı. Amiral Hüsâmeddin Lü’lü Frank filosunu yakalayıp imha etti; esirler caydırıcılık amacıyla Minâ ve Kahire’de alenen infaz edildi.',
  },
  {
    title: '2. Hıttîn Tarikat İnfazları ve Kudüs’te Köleleştirilen 15.000 Yoksul (1187)',
    sources: 'İmâdüddin el-İsfahânî (el-Fethu’l-Kussî) & İbn Şeddâd',
    detail:
      'Selahaddin Hıttîn’de feodal baronları bağışlarken ~200–230 Tapınak/Hospitalier şövalyesini devlet kararıyla idam ettirdi. Kudüs’te ise binlerce yoksul el-Âdil, Selahaddin ve Gökböri tarafından karşılıksız azat edilmesine rağmen, zengin Frenklerin ve tarikatların kasalarını açmayı reddetmesi yüzünden 40 gün sonunda fidyesiz kalan ~15.000 Frenk (~7.000 erkek, ~8.000 kadın-çocuk) ortaçağ savaş hukuku uyarınca köleleştirildi.',
  },
  {
    title: '3. I. Richard’ın Akka Tellü’l-Ayyâdiyye Katliamı (20 Ağustos 1191 / 27 Receb 587)',
    sources: 'Bahâeddin İbn Şeddâd & Itinerarium Peregrinorum Ortak Kaydı',
    detail:
      'Akka garnizonu 12 Temmuz 1191’de emân antlaşmasıyla teslim olduktan sonra taksit ve rehine takviminde anlaşmazlık çıkınca, Aslan Yürekli I. Richard —güneye yürürken 3.000 esiri beslememek için— zengin emîrleri ayırıp elleri bağlı ~2.700–3.000 Müslüman askeri Tellü’l-Ayyâdiyye düzlüğünde kılıçtan geçirtti (Hicrî takvimle Kudüs’ün bağışlandığı 27 Receb gününden tam 4 yıl sonra!).',
  },
];

export const saladinCommanderProfile = {
  pill: 'KİMLİK, SOY KÜTÜĞÜ VE TEREKE DOSYASI',
  name: 'Selahaddin Eyyûbî (Yûsuf bin Eyyûb)',
  subtitle: 'el-Melikü’n-Nâsır Salâhu’d-Dünyâ ve’d-Dîn (1137/38 Tikrît – 4 Mart 1193 Şam)',
  highlightBox: {
    leftTitle: 'SOY VE AİLE SENTEZİ',
    leftHtml:
      'Dvin <em>Hezbâniyye / Revvâdî</em> Kürt kökü + öz kardeşlerinde Eski Türkçe adlar: <em>Turanşah · Tuğtekin · Böri</em>',
    operator: '⇄',
    rightTitle: '4 MART 1193 TEREKESİ',
    rightHtml:
      'Şahsi sandığından yalnızca <strong>1 Sûr altın dinarı + 47 Nâsırî dirhem</strong> çıktı; kefenini Kâdî el-Fâzıl ödedi',
  },
  factsHtml: [
    '<strong>Soy Kütüğü (İbn Hallikân &amp; Vladimir Minorsky Kanıtı):</strong> Erbil’de yetişen biyografi âlimi İbn Hallikân (<em>Vefeyâtü’l-A‘yân</em>) ve Minorsky’nin (<em>Studies in Caucasian History</em>, 1953) vakıf senetleriyle kanıtladığı üzere; dedesi <strong>Şâdî bin Mervân</strong>, Dvin (<em>Duwîn</em>) kapısındaki Ecdanakân köyündendir ve <strong>Hezbâniyye Kürtlerinin Revvâdî (<em>er-Revâdiyye</em>)</strong> koluna mensuptur (sonradan uydurulan Emevî şeceresini bizzat İbn Hallikân reddeder).',
    '<strong>Türk–Kürt–Arap Yönetici Sentezi (Sıfır Anakronizm):</strong> Türk Atabeyi İmâdüddin Zengî’nin hizmetinde yükselen aile Selçuklu–Zengî askeri potasında öylesine bütünleşmiştir ki baba Necmeddin Eyyûb oğullarının üçüne <strong>Eski Türkçe bey adları</strong> (<strong>Şemsüddevle Turanşah</strong>, <strong>Seyfülislâm Tuğtekin</strong>, <strong>Tâcülmülûk Böri</strong>) vermiş; kız kardeşi <strong>Rabi‘a Hatun</strong> ise Erbil Türkmen Beyi <strong>Muzafferüddin Gökböri (<em>Kök-Böri</em>) bin Ali Küçük</strong> ile evlenmiştir. Divan ve fıkıh dili ise yüksek Arapçadır.',
    '<strong>Sikke Protokolü ve Mülksüz Vefat (İbn Şeddâd Tanıklığı):</strong> Hiçbir zaman halifelik iddiasında bulunmayıp sikkelerine Abbâsî Halifesi <em>en-Nâsır li-Dînillâh</em>’ın adını bastırdı; Kudüs’te <em>Hâdimü’l-Haremeyn</em> unvanını kullandı. 4 Mart 1193’te Şam Kalesi’nde öldüğünde ne ev, ne bağ, ne tek karış şahsi mülk bıraktı.',
  ],
};

export const saladinUnificationReasons = {
  pill: 'STRATEJİK PERDE ARKASI',
  title: '1098’de Kürboğa’nın Dağılan Koalisyonunun Aksine Selahaddin 1187’de Bu Orduyu Nasıl Birleştirdi?',
  items: [
    {
      num: '01',
      title: 'Nil Hazinesi ile Şam–Cezîre Süvarisinin Evliliği',
      text: '1098’de Mısır rakip bir Şiî devletti; 1171 sonrasında Mısır’ın ~3,67 milyon dinarlık zirai-ticari vergi ve iktâ kapasitesi, Suriye ve el-Cezîre’nin savaşçı süvari kaynağını finanse eden ana motor oldu.',
    },
    {
      num: '02',
      title: 'Kılıç Kadar Diplomasi ve İktâ Güvencesi (1186 Musul Modeli)',
      text: 'Kürboğa 1098’de Antakya İçkalesi’ne kendi adamını koyup emîrleri ürkütmüştü; Selahaddin ise kuşatmayla alamadığı Musul’u Mart 1186’da Zengî Atabeyi İzzeddin Mes‘ûd’un mülk haklarını tanıyarak yanına çekti ve gelirleri komutanlarına dağıttı.',
    },
    {
      num: '03',
      title: 'Tavâşî, Karagulâm ve Sarı Üniformalı "Halka" Çekirdeği',
      text: '12. yüzyıl Eyyûbî terminolojisinde "tavâşî" hadım ağası DEĞİL; 700–1.000+ dinar iktâlı, tam zırhlı birinci sınıf ağır süvari demektir! Karagulâm hafif atlı okçu; Halka ise merkezde sarı üniforma giyen seçkin hassa muhafız çemberidir.',
    },
    {
      num: '04',
      title: 'Sünnî İhyâ, Medrese Ağı ve Kudüs Ortak Meşruiyeti',
      text: 'Kâdî el-Fâzıl’ın diplomatik inşâ kalemi ve kurulan medrese ağı; Türk, Kürt ve Arap emîrlerini şahsi ganimet kavgasının ötesinde "Beytülmakdis’in geri alınması" ortak hedefinde kenetledi.',
    },
  ],
};

export const hittinArmySegments = [
  {
    id: 'halqa-egypt-askar',
    label: 'Sultan Halka-i Hâssa’sı ve Mısır Seferî ‘Askeri',
    shareText: '~5.000 Düzenli İktâlı/Maaşlı Süvari (12.000 Düzenli Atlının ~%42’si)',
    barLabel: '5.000 Mısır & Halka',
    percent: 19,
    color: '#2cc5b3',
    commandNote:
      '1.000 Halka-i Hâssa & Müfredûn (Selahaddin merkezi) + 4.000 Mısır Tavâşî ve Karagulâm Süvarisi',
    detail:
      'Kâdî el-Fâzıl’ın el-Makrîzî (el-Hıtat, Bulak c. I, s. 86; nşr. E. F. Seyyid, c. I, s. 232–235) içinde korunan Receb 577 / Kasım 1181 Mısır divan yoklaması toplam 8.640 düzenli süvari (111 emîr, 6.976 tam teçhizatlı tavâşî, 1.553 [yazmada 1.153] karagulâm; 3.670.600 dinar iktâ) kaydeder. İskenderiye ve Dimyat sahil emniyeti için yarısı el-Melikü’l-Âdil ile Mısır’da bırakılmış, ~4.000 düzenli atlı Hıttîn seferine katılmıştır (Gibb 1962, s. 74–82; Lev 1999, s. 141–148).',
  },
  {
    id: 'jazira-mosul-diyarbakr',
    label: 'el-Cezîre, Musul ve Diyar-ı Bekr Müttefik İktâ Kolları',
    shareText: '~4.500 – 5.000 Düzenli İktâlı Süvari (12.000 Düzenli Atlının ~%40’ı)',
    barLabel: '4.750 Cezîre',
    percent: 18,
    color: '#a78bfa',
    commandNote:
      'Sol Kanatta Muzafferüddin Gökböri (Harran–Urfa) + Musul/Sincar Zengî ve Mardin/Hısnıkeyfâ Artuklu Kıtaları',
    detail:
      'Mart 1186 Musul Antlaşması sonrasında katılan doğu kanadı: Esediyye–Zengî kapıkulu süvarileri, Türkmen beyleri ve Yukarı Mezopotamya / Zûzânü’l-Ekrâd kuşağındaki köklü Kürt emîr alayları (Hakkâriyye’den Seyfeddin el-Meştûb ve Ziyâeddin Îsâ, Hezbâniyye’den Ebü’l-Heycâ es-Semîn, Mihrâniyye). Hıttîn’de sol kanadı (meysere) ve Kudüs/Akka kuşatma komutanlıklarını üstlendiler.',
  },
  {
    id: 'damascus-aleppo-syria',
    label: 'Şam ve Halep (Orta–Kuzey Suriye) İktâ Alayları',
    shareText: '~2.000 – 2.500 Düzenli İktâlı Süvari (12.000 Düzenli Atlının ~%18’i)',
    barLabel: '2.250 Suriye',
    percent: 11,
    color: '#d99b4e',
    commandNote:
      'Sağ Kanatta Takıyyüddin Ömer (Hama) + Şam (~1.000) ve Halep–Tel Bâşir (Bedreddin Dildirim, ~1.000–1.500) Alayları',
    detail:
      'Nûreddin Zengî mirası üzerine kurulu Suriye cündü: Şam’dan ~1.000, Halep ve Kuzey Suriye’den ~1.000–1.500 düzenli iktâ süvarisi (Lyons & Jackson 1982, s. 254–256). 4 Temmuz 1187’de III. Raymond’un hücumuna karşı safları ikiye açıp tekrar kapatan (ferrece lehüm) ve kırmızı çadırla Gerçek Haç’ı düşüren sağ kanat manevrasını yönetti.',
  },
  {
    id: 'auxiliaries-mutavvia-sappers',
    label: 'Gönüllüler (Mutavvia), Aşiret Atlıları, Lağımcılar ve Lojistik Kol',
    shareText: '~13.000 – 16.000 Yardımcı Muharip (İktâ Defteri Dışı Unsurlar)',
    barLabel: '~14.000+ Gönüllü & Yardımcı Unsurlar',
    percent: 52,
    color: '#d9485f',
    commandNote:
      'Uç Türkmen Okçuları, Kinâniyye / Cüzâm-Tayy Bedevî Süvarileri, Yaya Mutavvia, 1.000 Lağımcı ve 70+ Deve Katarı',
    detail:
      'İbnü’l-Esîr’in (el-Kâmil, XI, s. 530) «12.000 iktâ ve maaş sahibi süvari» kaydının dışında kalan geniş saha halkası: Vur-kaç baskısıyla Haçlı yürüyüş kolunu yavaşlatan Türkmen atlı okçuları, su pınarlarını ve kaçış gediklerini tutan Filistin/Sina Arap aşiretleri (Cüzâm, Sa‘âlibe, Askalân kökenli Kinâniyye), kuru çalıları ateşe veren mutavvia gönüllüleri ve Kudüs surunu oyan Halep–Cezîre lağımcıları (nakkâbûn).',
  },
];

export const hittinMilitaryComparison = {
  pill: 'KARŞILAŞTIRMALI ASKERÎ TARİH MERCEĞİ · HITTÎN VE KUDÜS (1187)',
  title: 'Eyyûbî ve Haçlı Ordularının Teşkilat, Taktik, Teçhizat, Kuşatma ve Lojistik Karşılaştırması',
  leadHtml:
    'Hıttîn ve Kudüs kuşatmasının sonucunu tekil kahramanlıklar değil, iki farklı askerî-kurumsal sistemin arazi ve lojistik üzerindeki çarpışması belirledi (<em>Gibb 1962; Smail 1995; Kedar 1992; Aydın Usta 2015; France 2015</em>):',
  eastHeader: 'EYYÛBÎ SAVAŞ MEKANİZMASI (~25.000–30.000)',
  westHeader: 'KUDÜS HAÇLI KRALLIĞI ORDUSU (~20.000)',
  rows: [
    {
      aspect: '1. Ordu Teşkilatı ve Seferberlik',
      eastHtml:
        '<strong>Divânü’l-Ceyş ve İktâ Ağı:</strong> Sultan’ın maaşlı <em>Halka-i Hâssa / müfredûn</em> muhafızları (~1.000) etrafında Mısır, Suriye ve Cezîre’den toplanan <strong>12.000 iktâlı düzenli süvari</strong> (<em>tavâşî</em> ve <em>karagulâm</em>) ile ~13.000–16.000 Türkmen, Kürt, Bedevî ve <em>mutavvia</em> yardımcı kuvveti.',
      westHtml:
        '<strong>Feodal Hizmet + Tarikatlar + <em>Arrière-ban</em>:</strong> Feodal baronluk kontenjanları ve <strong>Tapınak/Hospitalier</strong> daimî şövalyelerinden oluşan <strong>~1.200 ağır şövalye</strong>, <strong>~3.000–4.000 hafif atlı (<em>turkopol</em>)</strong> ve İngiltere Kralı II. Henry’nin kefaret hazinesiyle kiralanan paralı askerler dahil <strong>~15.000–18.000 piyade</strong> (<em>Libellus</em>, s. 220).',
    },
    {
      aspect: '2. Süvari ve Piyade Doktrini',
      eastHtml:
        '<strong>Esnek Kanatlar ve Ateş-Darbe Uyumu:</strong> Hafif atlı okçular (Türkmen ve <em>karagulâm</em>) düşman yürüyüş kolunu uzaktan yıpratıp piyadeyi şövalyeden ayırır; tam zırhlı <em>tavâşî</em> ve memlûk alayları düzeni bozulan hedefe yakın göğüs göğüse darbe indirir.',
      westHtml:
        '<strong>«Yürüyen Kale» (<em>Fighting March</em>):</strong> Ağır şövalyeler savaş atlarını (<em>destrier</em>) ok yağmurundan koruyan sıkı mızrakçı ve arbaletçi piyade çemberinin içinde yürür (Öncü: III. Raymond, Merkez: Kral Guy ve Gerçek Haç, Artçı: Balian ve Tapınaklılar). Piyade kalkanı kırıldığı an şövalye atları savunmasız kalır.',
    },
    {
      aspect: '3. Askerî Teçhizat ve Silahlanma',
      eastHtml:
        '<strong>Bileşik Yay ve Katmanlı Zırh:</strong> At sırtında yüksek atış hızına sahip geri kıvrımlı bileşik yay (<em>kavs</em>), demir/sert deri <em>cevşen</em> (lamellar), örme zırh (<em>dir‘</em>) veya ipek kapitone <em>kazagand</em>, <em>beyza</em> miğfer, yuvarlak <em>daraka</em> kalkan, kargı, kılıç ve zırh delici <em>debbûs</em> (gürz).',
      westHtml:
        '<strong>Ağır Zincir Zırh ve Yaya Arbaleti:</strong> Keçe <em>aketon</em> üzerine tam boy perçinli zincir <em>hauberk</em>, zincir başlık/çorap, yüz maskeli konik veya düz tepeli miğfer, üçgen kalkan ve koltuk altı şok kargısı (<em>couched lance</em>); piyadede <em>gambeson</em>, demir şapka ve bileşik yaydan daha uzun menzilli <strong>arbalet</strong>.',
    },
    {
      aspect: '4. Meydan Muharebesi Taktiği',
      eastHtml:
        '<strong>Çevreleme, İklim Kullanımı ve Kapan:</strong> Su kaynaklarını önceden tutma, artçıyı mıhlayarak yürüyüş kolunu susuz <em>Birket Meskene</em>’de durdurma, rüzgâr üstünden çalı yangınıyla duman perdesi kurma ve ağır süvari hücumuna karşı safları açıp kapatma (<em>ferrece lehüm</em>).',
      westHtml:
        '<strong>Toplu Şok Hücumu (<em>Conroi</em>):</strong> Düzenli ve dinç zeminde ağır zırhlı şövalye hücumu yıkıcıdır; ancak susuzluk ve duman altında piyadeler kayalıklara kaçınca şövalyeler yalnız kaldı ve Hıttîn Boynuzları’nda yalnızca atlı karşı-hücumlara mecbur bırakıldı.',
    },
    {
      aspect: '5. Kuşatma Teknikleri ve Kale-Kentler',
      eastHtml:
        '<strong>Mancınık Baskısı ve Lağımcılık (<em>Nakb</em>):</strong> Kudüs’te 11–12 ağır mancınık ve <em>arrâde</em>, <em>neft</em> (Rum ateşi) ve ok barajıyla sur üstünü sindirirken, <em>dabbâbe / setâir</em> korumasındaki <strong>1.000 Halep–Cezîre lağımcısı</strong> sur temelini kazıp ahşap dikmeleri yakarak 30 metrelik gedik açtı (<em>Aydın Usta 2015</em>).',
      westHtml:
        '<strong>Kale-Kent Ağı, Ama Boşaltılan Garnizonlar:</strong> Krallık Yafa–Askalân ve Celile hatlarında güçlü kale-kentlere (<em>Kerek, Tibnîn, Belvoir, İbelin, Bethgibelin, Blanchegarde, Latrun</em>) sahipti; ancak garnizonlar Saffûriye’ye çekildiği için Hıttîn sonrası Sûr hariç çoğu kale kısa sürede düştü.',
    },
    {
      aspect: '6. Lojistik Kapasite ve Su İkmali',
      eastHtml:
        '<strong>Deve Su ve Cephane Köprüsü:</strong> Taberiye Gölü’nden <strong>70+ deve katarıyla</strong> ileri hatlara kesintisiz su tulumu ve İmâdüddin’in kaydıyla <strong>400 yük yedek ok</strong> taşındı; stratejik sınır ise iktâ askerlerinin sonbahar hasadında memleketlerine dönme mecburiyetiydi.',
      westHtml:
        '<strong>Saffûriye’den Kopuşla Çöken İkmal:</strong> ~20.000 insan ve binlerce atın kavurucu Temmuz sıcağındaki devasa su ihtiyacı taşınabilir kırbalarla karşılanamadı; <em>Ayn Tur‘ân</em> yetersiz, <em>Birket Meskene</em> ise kuru çıkınca lojistik sistem 24 saat içinde çöktü.',
    },
  ],
};

export const hittinChronicleStages: ChronicleStage[] = [
  {
    id: 'stage-4a-hattin',
    stageBadge: 'KARŞILAŞTIRMA 4A · 4 TEMMUZ 1187 CUMARTESİ (KURÛN HITTÎN)',
    stageTitle: 'Çalı Yangını, Kırmızı Çadırın Çöküşü ve Buzlu Şerbet',
    stageLead:
      'Aynı kavurucu Cumartesi öğleden sonrasını bir yanda Sultan’ın yanındaki 17 yaşındaki oğlu el-Melikü’l-Efdal, diğer yanda çemberin içindeki Latin görgü tanığı (Libellus) satır satır nasıl kaydetti?',
    bannerVisual: hittinHeroVisuals.battleHattin4A,
    east: {
      pill: 'İSLAM CEPHESİ GÖRGÜ TANIKLIĞI',
      date: '24/25 Rebîülâhir 583 · 4 Temmuz 1187 (el-Kâmil XI, s. 353–354; İbn Şeddâd s. 78)',
      titleHtml: 'İbnü’l-Esîr (<em>el-Kâmil fi’t-Târîh</em>) &amp; İbn Şeddâd',
      authorDesc:
        'el-Melikü’l-Efdal’in meydan tanıklığı ve aynı akşam çadırdaki şerbet hukuku (Arapça aslından doğrudan çeviri; el-Kâmil fi’t-Târîh, 583 h., nşr. Tornberg, c. XI, s. 353–354 [Dâr Sâdır c. XI, s. 534–535] & en-Nevâdirü’s-Sultâniyye, nşr. eş-Şeyyâl 1964, s. 78 [RHC Or. III, s. 97]).',
      origLang: 'ar',
      origScript:
        '«وَكَانَ بَعْضُ الْمُتَطَوِّعَةِ قَدْ أَلْقَى فِي تِلْكَ الْأَرْضِ نَارًا، وَكَانَ الْحَشِيشُ كَثِيرًا فَاحْتَرَقَ، وَكَانَتِ الرِّيحُ عَلَى الْفِرَنْجِ فَحَمَلَتْ حَرَّ النَّارِ وَالدُّخَانَ إِلَيْهِمْ، فَاجْتَمَعَ عَلَيْهِمُ الْعَطَشُ، وَحَرُّ الزَّمَانِ، وَحَرُّ النَّارِ وَالدُّخَانِ، وَحَرُّ الْقِتَالِ [...] فَنَظَرْتُ إِلَيْهِ وَقَدْ عَلَتْهُ كَآبَةٌ وَارْبَدَّ لَوْنُهُ وَأَمْسَكَ بِلِحْيَتِهِ وَتَقَدَّمَ وَهُوَ يَصِيحُ: "كَذَبَ الشَّيْطَانُ!" [...] فَالْتَفَتَ وَالِدِي إِلَيَّ وَقَالَ: "اسْكُتْ! مَا نَهْزِمُهُمْ حَتَّى تَسْقُطَ تِلْكَ الْخَيْمَةُ!" قَالَ: فَهُوَ يَقُولُ لِي ذَلِكَ وَإِذَا الْخَيْمَةُ قَدْ سَقَطَتْ، فَنَزَلَ السُّلْطَانُ وَسَجَدَ شُكْرًا لِلَّهِ تَعَالَى فَبَكَى مِنْ فَرَحِهِ.» — (ابن شداد): «قُلْ لِلْمَلِكِ: أَنْتَ الَّذِي سَقَيْتَهُ، وَأَمَّا أَنَا فَمَا سَقَيْتُهُ!»',
      translationParagraphsHtml: [
        '«Gönüllülerden [<em>mutavvia</em>] biri o arazide ateş yakmıştı; kuru ot çok olduğundan tutuşup yandı. Rüzgâr da Franklara doğru esiyordu; ateşin hararetini ve dumanı onların üzerine taşıdı. Böylece üzerlerinde <mark class="hl-east">susuzluk, mevsimin sıcağı, ateşin ve dumanın harareti ile çarpışmanın harareti</mark> birleşti. [...] [el-Melikü’l-Efdal anlatıyor:] Ona [babama] baktım; yüzünü bir keder kaplamış, rengi kül gibi bozarmıştı. Sakalını kavradı ve <mark class="hl-east">"Şeytan yalan söyledi!" [Kezebe’ş-Şeytân!]</mark> diye haykırarak ileri atıldı.»',
        '«[...] Babam bana döndü ve: <mark class="hl-east">"Sus! Şu [kırmızı] çadır yıkılmadıkça onları yenmiş olmayız!"</mark> dedi. O bana daha bunu söylerken bir de baktık ki çadır devrilmiş! Sultan derhal [atından] indi, Yüce Allah’a şükür secdesine kapandı ve sevincinden ağladı.» — <em>(İbn Şeddâd, aynı akşam çadırda buzlu su sahnesi):</em> «[Selahaddin tercümana buyurdu:] <strong>"Krala söyle: Ona suyu sen içirdin; bana gelince, ben ona su içirmedim [emân vermedim]!"</strong>»',
      ],
    },
    west: {
      pill: 'HAÇLI CEPHESİ GÖRGÜ TANIĞI',
      date: '3–4 Temmuz 1187 · nşr. J. Stevenson, s. 223, 226–227 (Brewer & Kane cap. XI–XIV)',
      titleHtml: 'Anonim Tanık · <em>De Expugnatione Terrae Sanctae Libellus</em>',
      authorDesc:
        'De Expugnatione Terrae Sanctae per Saladinum Libellus (Bizzat kuşatmayı yaşayan Latin yazar; Latince aslından doğrudan çeviri, nşr. J. Stevenson, Rolls Series 66, London 1875, s. 223, 226–227 [genel bölüm: s. 222–228]; nşr. K. Brewer & J. H. Kane, Routledge 2019, cap. XI, XIII–XIV, s. 154–165).',
      origLang: 'la',
      origScript:
        '«Castra metati sunt ergo cum dolore et angustia et siti in sicca mansione, ubi magis effusus sanguis nocte illa quam aqua [...] Igitur filii Esau circumdantes populum Dei, et incendentes desertum circa eum, atque tota nocte calore ignis, fumo, sagittis, vexatos fame et siti vexabant [...] Irruerunt autem multitudo paganorum super pedites atque per praecipitium praerupti montis, in cujus cacumine jamdudum fugerant, praecipitaverunt [...] Heu mihi! dicam pollutis labiis, qualiter pretiosum lignum Dominicum nostrae redemptionis tactum sit damnatis manibus damnatorum? [...] Capta est crux, et rex, et magister militiae Templi [...]»',
      translationParagraphsHtml: [
        '«Böylece acı, sıkıntı ve susuzluk içinde kupkuru bir konak yerinde [<em>sicca mansione</em> — Meskene] ordugâh kurdular; <mark class="hl-west">o gece orada sudan çok kan döküldü.</mark> [...] Esav’ın oğulları [Müslümanlar] Tanrı’nın halkını çepeçevre kuşatarak etrafındaki kırları ateşe verdiler [<em>incendentes desertum</em>] ve açlık ile susuzluktan bitkin düşmüş olanları bütün gece <mark class="hl-west">ateşin sıcağıyla, dumanla [calore ignis, fumo] ve oklarla</mark> hırpaladılar.»',
        '«[...] Kalabalık, çoktan sarp dağın zirvesine kaçmış olan piyadelerin üzerine çullandı ve onları sarp dağın uçurumundan aşağı yuvarladı [...] Yazıklar olsun bana! Kurtuluşumuzun paha biçilmez Rabbani Ağacı’na [Gerçek Haç’a] [...] nasıl dokunulduğunu kirli dudaklarımla nasıl anlatayım? [...] <mark class="hl-west">Haç ele geçirildi; Kral ve Tapınak Şövalyeleri Üstadı da [tutsak edildi].</mark>»',
      ],
    },
    synthesisBridge: {
      title: 'Çapraz Okuma Sentezi (4A): Fiziksel Çöküşün İki Dildeki Tam Çakışması',
      bodyHtml:
        '1098 Antakya’sında iki kaynak birbirine zıt dünyalar anlatırken ("beyaz atlı azizler" vs. "savaşmadan çekilen emîrler"), 1187 Hıttîn’de Arapça ve Latince metinler <strong>birebir aynı dört fiziksel unsuru</strong> doğrular: kurumuş konak yeri (<em>sicca mansione</em> / Meskene), rüzgârla taşınan çalı yangını ve duman (<em>calore ignis, fumo</em>), piyadenin şövalyeleri terk edip kayalıklara kopuşu ve Gerçek Haç ile kırmızı kraliyet çadırının düşüşü.',
    },
  },
  {
    id: 'stage-4b-jerusalem',
    stageBadge: 'KARŞILAŞTIRMA 4B · 2 EKİM 1187 EMÂN TESLİMİ ↔ 15 TEMMUZ 1099 KATLİAMI',
    stageTitle: '200.000 Dinarlık Kilise Hazinesi ve "Ahde Vefa" İmtihanı',
    stageLead:
      'Kudüs teslim olurken kâtibi İmâdüddin el-İsfahânî Patrik Heraklius’un götürdüğü servete el koymayı önerdiğinde Selahaddin ne cevap verdi; 88 yıl önceki 1099 Haçlı girişiyle fark neydi?',
    bannerVisual: hittinHeroVisuals.jerusalemKeys4B,
    east: {
      pill: 'EYYÛBÎ DİVAN TANIĞI',
      date: '27 Receb 583 / 2 Ekim 1187 · nşr. Landberg, s. 60–61',
      titleHtml: 'İmâdüddin el-İsfahânî · <em>el-Fethu’l-Kussî</em>',
      authorDesc:
        'Selahaddin’in özel inşâ kâtibi; bizzat Sultan’a yaptığı teklifi ve aldığı cevabı yazar (Arapça aslından doğrudan çeviri; el-Fethu’l-Kussî fi’l-Fethi’l-Kudsî, nşr. C. Landberg, Leiden 1888, s. 60 [bölüm: s. 60–61]; krş. Kahire: Dârü’l-Menâr 2004, s. 74–75).',
      origLang: 'ar',
      origScript:
        '«وَجَمَعَ الْبَطْرَكُ الْكَبِيرُ كُلَّ مَا كَانَ عَلَى الْقَبْرِ مِنْ صَفَائِحِ التِّبْرِ وَمَصُوغَاتِ الْعَسْجَدِ وَمَصْنُوعَاتِ اللُّجَيْنِ [...] فَقُلْتُ لِلسُّلْطَانِ: هَذِهِ أَمْوَالٌ وَافِرَةٌ [...] تَبْلُغُ مِائَتَيْ أَلْفِ دِينَارٍ، وَالْأَمَانُ عَلَى أَمْوَالِهِمْ لَا أَمْوَالِ الْكَنَائِسِ وَالْأَدْيَارِ، فَلَا تَتْرُكْهَا فِي أَيْدِي هَؤُلَاءِ الْفُجَّارِ! فَقَالَ: إِذَا تَأَوَّلْنَا عَلَيْهِمْ نَسَبُونَا إِلَى الْغَدْرِ، وَهُمْ جَاهِلُونَ بِسِرِّ هَذَا الْأَمْرِ، فَنَحْنُ نُجْرِيهِمْ عَلَى ظَاهِرِ الْأَمَانِ، وَلَا نَتْرُكُهُمْ يَرْمُونَ أَهْلَ الْإِيمَانِ بِنَكْثِ الْأَيْمَانِ، بَلْ يَتَحَدَّثُونَ بِمَا أَفَضْنَاهُ مِنَ الْإِحْسَانِ.»',
      translationParagraphsHtml: [
        '«Büyük Patrik [Heraklius], [Kutsal] Kabir’in üzerindeki tüm altın levhaları, altın takıları ve gümüş işlemeleri topladı [...] Sultan’a dedim ki: <mark class="hl-east">"Bunlar bol mallardır [...] iki yüz bin dinara ulaşır; emân onların şahsi mallarınadır, kilise ve manastırların mallarına değil! Bunları onların ellerinde bırakma!"</mark>»',
        '«[Sultan] şöyle buyurdu: <mark class="hl-east">"Eğer antlaşmayı onlara karşı böyle tevil edersek [yorumla daraltırsak] bizi ahde vefasızlıkla [gadr ile] suçlarlar; zira onlar bu işin inceliğinden habersizdir. Biz onlara emânın zahirine [açık anlamına] göre muamele edeceğiz; müminleri yemin bozmakla itham etmelerine fırsat vermeyeceğiz, bilakis kendilerine gösterdiğimiz ihsanı konuşmalarını sağlayacağız!"</mark>» <em>(Kaynak Özeti: Patrik kendi başı için yalnızca 10 dinar ödeyip kilise hazinesiyle birlikte Eyyûbî muhafızları eşliğinde Sûr’a güvenle gitti.)</em>',
      ],
    },
    west: {
      pill: 'FRANK KAYDI & 1099 KONTRASTI',
      date: '15 Temmuz 1099 ↔ 2 Ekim 1187',
      titleHtml: '<em>Ernoul Kroniği</em> ↔ 1099 <em>Raymond d’Aguilers &amp; Gesta</em>',
      authorDesc:
        '1099 Latince Haçlı görgü tanıklarından doğrudan çeviri (Raymond d’Aguilers, RHC Occ. III, cap. XX, s. 300 D [nşr. Hill & Hill 1969, s. 150]; Gesta Francorum, X.38, nşr. R. Hill 1962, s. 91–92 [Hagenmeyer 1890, s. 472–474]) ve İbelinli Balian’ın silahtarı Ernoul’un 1187 Eski Fransızca kaydının özeti.',
      origLang: 'la',
      origScript:
        '«[1099 · Raymond d’Aguilers, RHC Occ. III, s. 300 D]: In templo et porticu Salomonis equitabatur in sanguine usque ad genua, et usque ad frenos equorum [...] [Gesta Francorum, X.38, nşr. R. Hill, s. 91–92]: Super templum uero Salomonis erat maxima paganorum congregatio utriusque sexus, quibus Tancredus et Gaston de Beert dederunt sua uexilla [...] Mane autem facto ascenderunt nostri caute supra tectum templi, et inuaserunt Saracenos masculos et feminas, decollantes eos nudis ensibus.»',
      translationParagraphsHtml: [
        '<strong>[15 Temmuz 1099 · Doğrudan Alıntı (Çeviri) — Raymond d’Aguilers (s. 300 D) &amp; Gesta Francorum (X.38, s. 91–92)]:</strong> «Süleyman Mabedi’nde [Mescid-i Aksâ] ve revakında <mark class="hl-west">dizlere ve atların gemlerine kadar kan içinde at sürülüyordu.</mark> [...] Süleyman Mabedi’nin çatısı üzerinde ise her iki cinsiyetten büyük bir kalabalık toplanmıştı; Tankred ile Gaston de Béarn bunlara kendi [güvenlik] sancaklarını vermişlerdi [...] Fakat sabah olunca adamlarımız gizlice mabedin çatısına çıktılar ve <mark class="hl-west">Müslüman erkeklerle kadınlara saldırıp yalın kılıçlarla başlarını kestiler.</mark>» <em>(Not: Tankred buna çok öfkelendiyse de katliam durmadı; İbnü’l-Arabî Aksâ’da 3.000 kişinin öldürüldüğünü yazar.)</em>',
        '<strong>[2 Ekim 1187 · Kaynak Özeti — Eski Fransızca Ernoul Kroniği]:</strong> Ernoul’un kaydına göre Selahaddin, hiçbir Hristiyan’a hakaret veya yağma yapılmaması için Kudüs’ün kulelerine ve sokaklarına seçkin muhafızlar dikti; <mark class="hl-west">kardeşi el-Melikü’l-Âdil 1.000 yoksul esiri Allah rızası için isteyip karşılıksız azat etti,</mark> ardından Sultan dul kadınlara ve yoksullara kapıları açtırıp kendi hazinesinden ihsan dağıttı ve kafileleri Frank topraklarına kadar güvenle uğurlattı.',
      ],
    },
    ransomTariffBox: {
      badge: '4 BİRİNCİL KAYNAĞIN ORTAK VERİSİ (İBN ŞEDDÂD · İMÂDÜDDİN · İBNÜ’L-ESÎR · ERNOUL)',
      title: '2 Ekim 1187 Kudüs Emân ve Fidye Tarifesi (40 Günlük Süre)',
      lead: 'Arapça ve Eski Fransızca görgü tanığı metinleri, teslim protokolündeki rakamları şaşırtıcı bir tutarlılıkla doğrular:',
      items: [
        { label: 'Erkek Başına Fidye', value: '10 Sûr Dinarı', note: 'Zengin–fakir eşit (Bezant)' },
        { label: 'Kadın Başına Fidye', value: '5 Sûr Dinarı', note: 'Şahsi taşınır mallarıyla çıkış hakkı' },
        { label: 'Çocuk Başına Fidye', value: '2 / 1 Dinar', note: 'İslam kaynakları: 2 · Ernoul (7 yaş altı): 1' },
        { label: '7.000 Yoksul İçin Toptan', value: '30.000 Dinar', note: 'II. Henry fonundan + ~3.000 karşılıksız azat' },
      ],
    },
    synthesisBridge: {
      title: 'Çapraz Okuma Sentezi (4B): Ortaçağ Koşulları İçinde "Verilen Söze Sadakat" Farkı',
      bodyHtml:
        '1187 Kudüs teslimi modern bir "koşulsuz serbest bırakma" değildi (nitekim zengin tarikatların fidyesini ödemediği ~15.000 kişi süre sonunda esir sayıldı); ancak 1099’da güvenlik sancağı verilmiş sığınmacıların bile doğrandığı tabloyla kıyaslandığında, <strong>verilen emân sözüne tek bir istisna ve yağma olmaksızın sadık kalınması</strong> bizzat Batı kroniklerinde Selahaddin’i efsaneleştiren tarihsel kırılma oldu.',
    },
  },
  {
    id: 'stage-4c-letters-syriac-byzantium',
    stageBadge: 'KARŞILAŞTIRMA 4C · SONBAHAR 1187: DİPLOMATİK MEKTUPLAR, DOĞU HRİSTİYANLARI VE BİZANS YANKISI',
    stageTitle: 'Kudüs’ün Düşüşü Doğu Kiliselerinde, Konstantinopolis’te ve Batı Saraylarında Nasıl Karşılandı?',
    stageLead:
      ' Kroniklerin dışına çıkıp farklı dinî-kültürel çevrelerin tepkilerini ve diplomatik mektupları yan yana okuduğumuzda çok katmanlı bir tablo belirir: Sol sütunda Süryani Mihail ile Bizans tarihçisi Niketas Khoniates’i; sağ sütunda ise Patrik Heraklius, Cenevizliler, Tapınaklı Terricus ve Papa VIII. Gregorius’un (Audita tremendi) mektuplarını kaynak kritiğiyle karşılaştırın.',
    east: {
      pill: 'DOĞU HRİSTİYANLARI & BİZANS SARAYI',
      date: '1187 – 1190 (ve 1204 Sonrası) · Chabot III, s. 403–405 & CFHB XI/1, s. 409–417, 576',
      titleHtml: 'Süryani Mihail (<em>Kronik</em>) &amp; Niketas Khoniates (<em>Historia / Oratio 9</em>)',
      authorDesc:
        'Antakya Süryani Ortodoks Patriği Mihail’in (nşr. J.-B. Chabot, Tome III, Paris 1905, Livre XXI, Ch. VI, s. 403–406 [Süry. s. 734–735]; krş. XVI.1, s. 222) yerel Doğu Hristiyan tanıklığı ile Bizans devlet adamı Niketas Khoniates’in (CFHB XI/1, nşr. van Dieten 1975, s. 409–410, 416–417, 576–577 & Oratio 9 [6 Ocak 1190], CFHB III, s. 85–101) Bizans–Selahaddin diplomasisi kaydı.',
      origLang: 'el',
      origScript:
        '«[Niketas Khoniates, Historia, CFHB XI/1, s. 416–417 (1204 öncesi katman)]: Κατὰ δὲ τὸν καιρὸν τοῦτον τοῖς τὴν Παλαιστίνην κατασχοῦσι Σαρακηνοῖς καὶ τὰ Ἱεροσόλυμα ἐκπορθήσασιν ἀντικατέστησαν μὲν καὶ Γερμανοί [...] [CFHB XI/1, s. 576 (1204 sonrası karşılaştırma)]: Ἀλλ’ οὐχ οὕτως οἱ τοῦ Ἰσμαὴλ υἱοὶ διεπράξαντο· ὡς γὰρ τὴν Σιὼν ἐχειρώσαντο [...] ὀλίγων χρυσίνων τιμήματος ἕκαστον ἀφέντες ἀπαλλάττεσθαι, τὸ λύτρον μόνον λαβόντες τὴν ὕπαρξιν ἅπασαν τοῖς ἀνθρώποις κατέλιπον [...] οὔτε ξίφει οὔτε πυρὶ οὔτε λιμῷ οὔτε διωγμῷ [...]»',
      translationParagraphsHtml: [
        '<strong>[Süryani Mihail · Livre XXI, Ch. VI, Chabot III, s. 403–405]:</strong> Doğu Hristiyanlarının 1187 deneyimi tek renkli değildi: Daha önce Bizans’ın mezhep baskısına kıyasla Frankların ve Türklerin iç inanç sorgulaması yapmadığını belirten Mihail (XVI.1, s. 222), Hıttîn’den hemen sonra Şam, Halep, Harran, Urfa, Âmid, Mardin ve Musul’da yerli Hristiyanların ağır halk hakaretlerine maruz kaldığını saklamaz (s. 404). Kudüs’te ise Selahaddin’in kuzeydoğu surunu yıktığını, <mark class="hl-east">fidye ödeyemeyenlerden 4.000 yaşlı erkek ve kadını karşılıksız azat ettiğini</mark> ve geçici olarak kapatılan Kıyamet Kilisesi kapısında kalan Hristiyanların ağlayarak dua ettiğini yazar (s. 404–405; <em>İmâdüddin s. 141–145</em>, Sultan’ın kiliseyi yıkma teklifini reddedip Süryani, Ermeni, Kıptî ve Rum cemaatleri <em>cizye</em> statüsüyle şehirde bıraktığını tamamlar).',
        '<strong>[Niketas Khoniates · Bizans–Selahaddin İttifakı ve İki Aşamalı Algı]:</strong> 1187 sonrasında İmparator <strong>II. İsaakios Angelos</strong>, Latin çöküşünü Kutsal Kabir’de Ortodoks imtiyazlarını geri alma fırsatı görerek Selahaddin’le diplomatik ittifak kurdu ve Konstantinopolis’teki <em>Mitaton</em> Camii’nde hutbe okuttu. Ancak <strong>Dimiter G. Angelov’un (2006, s. 49–68)</strong> kanıtladığı üzere Khoniates, <strong>6 Ocak 1190 Epifani Söylevi</strong>’nde (<em>Oratio 9</em>) örtük belagatle bu ittifaka içerideki bürokratik muhalefeti dile getirdi. <strong>Michael Angold’un (2019, s. 156–168)</strong> gösterdiği gibi Khoniates 1204 öncesi metninde 1187’yi hâlâ «Kudüs’ün yağmalanması [<em>Ἱεροσόλυμα ἐκπορθήσασιν</em>]» (s. 417) diye anarken, <mark class="hl-east">Selahaddin’in «yalnızca birkaç altın fidye alıp kimseye kılıç, ateş ve açlık çektirmediği»</mark> yönündeki meşhur övgüsünü (s. 576, bkz. Dosya 04) <strong>Nisan 1204 Haçlı yağmasından sonra</strong> Batılıları mahkûm etmek üzere kaleme almıştır.',
      ],
    },
    west: {
      pill: 'DİPLOMATİK MEKTUPLAR & PAPALIK FERMANI',
      date: 'Ağustos – 29 Ekim 1187 · Jaspert 2004 & Stubbs, Gesta II, s. 10–29',
      titleHtml: 'Heraklius, Ceneviz Mektubu, <em>Terricus</em> &amp; <em>Audita tremendi</em>',
      authorDesc:
        'Kudüs düşmeden önce Patrik Heraklius’un Eylül 1187 yardım çağrıları (nşr. B. Z. Kedar, DA 38, 1982, s. 112–122 & N. Jaspert, DA 60, 2004, s. 483–516), Roger of Howden’ın Gesta Regis Henrici Secundi’sinde korunan Ceneviz ve Terricus mektupları (nşr. W. Stubbs, RS 49, Londra 1867, c. II, s. 10–29, 40–41; krş. John H. Pryor, MHR 25/2, 2010, s. 147–168) ve Papa VIII. Gregorius’un Audita tremendi fermanı (29 Ekim 1187; Stubbs II, s. 15–19 / MGH N.S. 5, s. 6–10).',
      origLang: 'la',
      origScript:
        '«[Patrik Heraklius, 4–17 Eylül 1187, nşr. Jaspert 2004, Nr. 2, s. 512, 516]: Preciosissimum lignum dominicum, quod peccatis nostris exigentibus a nobis ablatum est [...] Due tantum supersunt civitates [Iherusalem et Tyrus]... — [Ceneviz Mektubu, Stubbs II, s. 11]: Januenses de communi [...] Ex celebris famae relatu, sanctissime pater, et lugubri civis nostri de ultramarinis partibus redeuntis narratione... — [Terricus, Stubbs II, s. 13]: Quot quantisque calamitatibus ira Dei, nostris peccatis exigentibus, nos in praesenti flagellari permiserit... — [VIII. Gregorius, Audita tremendi, 29 Ekim 1187]: Audita tremendi severitate iudicii, quod super terram Ierusalem divina manus exercuit, tanto sumus nos et fratres nostri horrore confusi...»',
      translationParagraphsHtml: [
        '<strong>[1. Kuşatma Öncesi Son Çığlık · Patrik Heraklius (4–20 Eylül 1187, Jaspert 2004, s. 483–516)]:</strong> Kudüs henüz düşmeden, Askalân’ın kaybından hemen sonra Patrik Heraklius Papa III. Urbanus’a (Kedar 1982) ve Batı hükümdarlarına (Jaspert Nr. 2, s. 511–516) iki acil yardım mektubu gönderdi: İbelin, Beyt Nûbâ, Latrun (<em>Castellum Arnaldi</em>), Yafa ve Askalân dahil düşen 33 şehir ve kaleyi tek tek sayıp <mark class="hl-west">«Eldeki son iki şehir [Kudüs ve Sûr] kaldı!»</mark> diye feryat etti <em>(Kaynak kritiği: Jaspert’in yayımladığı diğer sadaka/endüljans mektubu [Nr. 1, s. 508–511] ise Katalonya’da sonradan üretilmiş sahte bir belgedir).</em>',
        '<strong>[2. Haber Mektupları ve Kaynak Kritiği · Roger of Howden (Stubbs II, s. 10–29) &amp; Pryor (2010)]:</strong> <em>Gesta Regis Henrici Secundi</em>’de peş peşe korunan <strong>Tapınaklı Terricus mektubu</strong> (s. 13–14; ikinci mektup s. 40–41) ile <strong>Cenevizlilerin Papa III. Urbanus’a mektubu</strong> (<em>Januenses de communi</em>, s. 11–13) felaketi Batı’ya duyurdu. Ancak bu metinler ham vakayiname değil, <strong>sıkı kaynak kritiğine tabi tutulması gereken haber ve seferberlik belgeleridir</strong>: Ceneviz mektubu resmî Ceneviz konsül/kançılarya kayıtlarında yer almayıp yalnızca İngiliz/Latin kronik geleneğinde korunmuş, III. Raymond’u suçlayan ve Ceneviz ticari mülk kaygılarını öne çıkaran taraflı bir rapordur; <strong>John H. Pryor (2010, s. 147–168)</strong> da bu külliyat üzerindeki incelemesinde özellikle Batı yazmalarındaki mektupların III. Haçlı Seferi’ni kışkırtmak üzere retorik müdahalelerle (<em>excitationes</em>) yeniden yoğrulduğunu kanıtlamıştır. Bu haber dalgasının zirvesinde <strong>Papa VIII. Gregorius</strong>, <strong>29 Ekim 1187’de <em>Audita tremendi</em></strong> (Stubbs II, s. 15–19) fermanını yayımlayarak <mark class="hl-west">«Kudüs diyarı üzerinde İlahi elin icra ettiği korkunç hükmün şiddeti duyulduğunda...»</mark> sözleriyle tüm Avrupa’yı tövbe ve III. Haçlı Seferi’ne çağırdı.',
      ],
    },
    synthesisBridge: {
      title: 'Çapraz Okuma Sentezi (4C): Tek Bir Olay, Dört Farklı Siyasi ve Teolojik Mercek',
      bodyHtml:
        'Kroniklerin yanına diplomatik mektuplar ve Doğu Hristiyan/Bizans metinleri eklendiğinde 1187’nin küresel sarsıntısı bütünüyle görünür olur: <strong>Patrik Heraklius, Terricus ve Ceneviz mektupları</strong> askeri çöküşü anbean Avrupa’ya taşırken <strong><em>Audita tremendi</em></strong> yenilgiyi Batı Hristiyanlığının günahlarıyla açıklayıp III. Haçlı Seferi’ni başlattı; aynı anda <strong>Konstantinopolis</strong> Selahaddin ile <em>realpolitik</em> ittifak arayışına girdi, <strong>Süryani Mihail</strong> ise iki ateş arasında kalan yerli Doğu Hristiyanlarının hem sarsıntısını hem Kudüs’teki kalıcılığını kaydetti.',
    },
  },
];

export const hittinActorFates: ActorFate[] = [
  {
    name: 'Renaud de Châtillon (Arnât)',
    role: 'Kerek ve Şevbek Lordu · Ateşkes ve Haremeyn İhlalcisi',
    stance: 'betrayer',
    badgeText: 'ŞAHİN KANAT / İNFAZ',
    calculation1098:
      'Yürürlükteki ateşkesleri tanımayarak 1183’te Kızıldeniz/Haremeyn kıyılarına korsan filosu indirdi; 1187 kışında Kahire–Şam kervanını vurup Kral Guy’ın iade emrini reddederek topyekûn savaşı tetikledi.',
    historicalPayback:
      '4 Temmuz 1187 akşamı Hıttîn’de esir alındı. Kral Guy’a ikram edilen buzlu suyun emânından yararlanmasına izin verilmedi; İslam’a geçme teklifini reddedince Haremeyn ve yemin ihlalleri nedeniyle bizzat Selahaddin’in kılıç darbesi ve muhafızların infazıyla çadır önünde başı vuruldu.',
    endDate: '4 Temmuz 1187 · Hıttîn',
  },
  {
    name: 'Gérard de Ridefort',
    role: 'Tapınak Şövalyeleri 10. Büyük Üstadı',
    stance: 'betrayer',
    badgeText: 'ŞAHİN KANAT / YEMİN BOZMA',
    calculation1098:
      '1 Mayıs Cresson felaketinin baş sorumlusu olmasına rağmen, 2 Temmuz gecesi tek başına Kral Guy’ın çadırına girip III. Raymond’u hainlikle suçlayarak bütün Haçlı ordusunu susuz platoya sürdürdü.',
    historicalPayback:
      'Hıttîn’de 200+ Tapınaklı idam edilirken Gazze/Askalân kalelerinin teslimi için sağ bırakılan tek üst düzey Tapınaklı oldu. Mayıs 1188’de bir daha Müslümanlara kılıç çekmeme yeminiyle tahliye edildi; yeminini bozup Akka kuşatmasına katılınca 4 Ekim 1189’da ikinci kez yakalandı ve derhal idam edildi.',
    endDate: '4 Ekim 1189 · Akka Önü',
  },
  {
    name: 'Trablus Kontu III. Raymond',
    role: 'Celile/Taberiye Prensi · Yerli Baronların Lideri',
    stance: 'loyal',
    badgeText: 'STRATEJİK AKIL / TRAJİK SON',
    calculation1098:
      'Kendi kenti Taberiye ve içeride kuşatılan eşi Kontes Eschiva tehlikede olmasına rağmen Saffûriye’de «Eşimi ve kalemi feda ederim ama bu orduyu susuzluğa sürmeyin!» diyerek tek doğru tavsiyeyi verdi; dinlenmedi.',
    historicalPayback:
      'Hıttîn’de Takıyyüddin’in açılan saflarından geçip Sûr üzerinden Trablus’a ulaştı (Selahaddin de eşi Eschiva’yı tüm malıyla güvenle kendisine gönderdi). Ancak hem krallığın yıkım acısı hem Lüzinyan hizbinin "sünnetli hain" iftiraları altında ezilerek birkaç ay içinde zatülcenpten öldü.',
    endDate: 'Eylül/Ekim 1187 · Trablus',
  },
  {
    name: 'Guy de Lusignan',
    role: 'Kudüs Kralı (1186–1192) · Kıbrıs Lordu (1192–1194)',
    stance: 'betrayer',
    badgeText: 'TAHT KAYBI → KIBRIS HANEDANI',
    calculation1098:
      'Korkaklık suçlamasından ürkerek meclis kararını gece yarısı tek başına bozdu ve krallığın tüm garnizonlarını susuz Hıttîn tuzağına götürdü.',
    historicalPayback:
      'Mayıs/Haziran 1188’de Şam esaretinden bırakılınca din adamlarına yeminini bozdurup Ağustos 1189’da Akka’yı kuşattı. 1190’da eşi Kraliçe Sibylla ölünce Kudüs tacını kaybetti; Mayıs 1192’de I. Richard’dan Kıbrıs Adası’nı satın alarak 1489’a dek sürecek Lüzinyan Kıbrıs hanedanını kurdu.',
    endDate: 'Nisan/Mayıs 1194 · Lefkoşa',
  },
  {
    name: 'İbelinli Balian (Bâliyân bin Bîrzân)',
    role: 'İbelin, Nablus ve Kaymûn Lordu · Kudüs Savunma Komutanı',
    stance: 'loyal',
    badgeText: 'CAYDIRICI DİPLOMAT',
    calculation1098:
      'Hıttîn artçısından kurtulduktan sonra ailesini çıkarmak için Selahaddin’den "tek gecelik" izinle Kudüs’e girdi; halk savunma için yalvarınca durumunu dürüstçe Sultan’a bildirip özür diledi (Selahaddin hem anlayış gösterdi hem de Balian’ın eşi Maria Komnene’yi muhafızlarla Trablus’a uğurladı!).',
    historicalPayback:
      '2 Ekim 1187’de Kudüs’ü 1099 benzeri bir kan gölünden kurtaran emân teslimini müzakere etti; III. Haçlı Seferi sonunda 2 Eylül 1192 Yafa Antlaşması’nın baş aracılarından biri oldu ve Kaymûn Lordu olarak huzur içinde öldü.',
    endDate: 'ykl. 1193 · Kaymûn (Akka yakını)',
  },
  {
    name: 'Muzafferüddin Gökböri (Kök-Böri)',
    role: 'Erbil Türkmen Beyi · Selahaddin’in Eniştesi ve Sol Kanat Lideri',
    stance: 'loyal',
    badgeText: 'MUZAFFER KOMUTAN & VAKIF İNSANI',
    calculation1098:
      'Selahaddin’in kız kardeşi Rabi‘a Hatun’un eşi olarak 1 Mayıs Cresson zaferini kazandı ve 4 Temmuz Hıttîn’de sarsılmaz sol kanadı (meysere) yöneterek Haçlı yürüyüş kolunu mıhladı.',
    historicalPayback:
      '1190’da atalarının mülkü Erbil’e geçerek tam 43 yıl hüküm sürdü. Bugün hâlâ ayakta duran Çoli Minaresi’ni, âmâlar ve müzmin hastalar için dört bakım evini, dullar evini, yetimhaneyi ve maaşlı sütanneli terk edilmiş bebekler yuvasını kurdu; ilk büyük kamusal Mevlid-i Nebî geleneğini kurumlaştırdı.',
    endDate: 'Haziran 1233 (79 yaşında) · Erbil',
  },
];

export const thirdCrusadeFronts = [
  {
    id: 'barbarossa-goksu',
    tabTitle: '1. Barbarossa ve Göksu Nehri',
    period: 'Mayıs – 10 Haziran 1190 (Anadolu Selçuklu Kalkanı)',
    summary:
      'Kudüs’ün düşüşü üzerine Kutsal Roma İmparatoru I. Friedrich Barbarossa ~15.000–20.000 kişilik disiplinli Alman ordusuyla Anadolu’ya girdi. Türkiye Selçuklu Sultanı II. Kılıç Arslan ve oğlu Kutbüddin Melikşah’ın Türkmen atlı okçuları Alman kolunu yıpratma ve açlık çemberine aldı; Konya’yı zorlukla geçen Barbarossa, Toroslar’ı aşarken 10 Haziran 1190 Pazar günü Silifke yakınında hızlı ve soğuk akan Göksu (Saleph) Nehri’nde boğularak öldü.',
    keyFact:
      'Barbarossa’nın ölümüyle Alman ordusunun büyük kısmı dağıldı; Selahaddin’in kuzeyde en çok çekindiği kara tehdidi Suriye’ye ulaşamadan Anadolu’da eridi.',
  },
  {
    id: 'acre-double-siege',
    tabTitle: '2. 23 Aylık Akka Çifte Kuşatması',
    period: 'Ağustos 1189 – 12 Temmuz 1191 (Deniz Üstünlüğü Kırılması)',
    summary:
      'Tahliye yemini bozan Kral Guy’ın Akka’yı kuşatması ve Selahaddin’in de dışarıdan kuşatmacıları kuşatmasıyla ortaçağın en yıpratıcı siper savaşı başladı. Denizden Fransa Kralı II. Philippe Auguste ve (yolda Kıbrıs’ı zapt eden) İngiltere Kralı I. Richard’ın dev kuşatma makineleriyle gelmesi üzerine Bahâeddin Karakuş ve Seyfeddin el-Meştûb komutasındaki bitkin Akka garnizonu 12 Temmuz 1191’de teslim oldu.',
    keyFact:
      'İtalyan ve Kuzey Avrupa donanmaları deniz yolunu açık tuttuğu için Haçlılar kıyı şeridinde yeniden bir deniz köprübaşı kazandı; 20 Ağustos’ta I. Richard Tellü’l-Ayyâdiyye’de ~2.700–3.000 esiri idam ettirdi.',
  },
  {
    id: 'arsuf-beit-nuba',
    tabTitle: '3. Arsûf, Latrun ve Beyt Nûbâ Çıkmazı',
    period: '7 Eylül 1191 – Temmuz 1192 (Yafa–Kudüs Kale-Kent Koridoru)',
    summary:
      'I. Richard filosunun korumasında kıyıdan güneye inerken yaya arbaletçilerle ağır şövalyeleri kenetleyerek Hıttîn hatasını tekrarlamadı ve 7 Eylül 1191 Arsûf Muharebesi’nde taktik saha üstünlüğü elde etti. Ancak Eyyûbî ordusu imha olmadı! Selahaddin derhal strateji değiştirerek Mısır kapısı Askalân’ın yanı sıra Yafa–Kudüs güzergâhını kilitleyen Latrun (Toron des Chevaliers / en-Natrûn) ve çevresindeki kale-kentleri bizzat yıktırdı, ikmal kuyularını tahrip ettirdi ve ordusunu Kudüs tepelerinde diri tuttu.',
    keyFact:
      'I. Richard, Latrun–Beyt Nûbâ koridorundan Kudüs’e 20 km mesafeye iki kez (Ocak ve Haziran–Temmuz 1192) sokulmasına rağmen, ara kaleleri yıkılmış ve su kaynakları kesilmiş iç kuşatmada Mısır–Suriye kuvvetlerince çevrileceğini görerek Kudüs’e saldıramadan geri döndü.',
  },
  {
    id: 'jaffa-diplomacy',
    tabTitle: '4. Yafa Çarpışması ve Diplomasi',
    period: 'Ağustos – 2 Eylül 1192 (Savaş Atı Jestinden Barış Masasına)',
    summary:
      'Temmuz 1192 sonunda Selahaddin ani bir baskınla Yafa aşağı şehrini aldı; 1 Ağustos’ta denizden yetişip suya atlayan I. Richard, 5 Ağustos şafağında mızrak-arbalet duvarıyla Eyyûbî süvari hücumunu durdurdu. Çarpışmanın ortasında atsız kalan Richard’a el-Melikü’l-Âdil’in cephe hattından iki Arap savaş atı hediye göndermesi, savaş hukuku ile perde arkası diplomasinin iç içe geçtiği simge an oldu.',
    keyFact:
      'İngiltere’de kardeşi John’un darbe hazırlığı ve Richard’ın ağır hastalığı ile Eyyûbî emîrlerinin 5 yıllık sefer yorgunluğu birleşince 1–2 Eylül 1192’de Yafa/Remle Barış Antlaşması imzalandı.',
  },
];

export const jaffaPhilologySpotlight = {
  badge: 'ÇAPRAZ KAYNAK FİLOLOJİK İMZASI · TAKVİM BULMACASI ÇÖZÜMÜ',
  title: '1–2 Eylül 1192 Yafa/Remle Antlaşması’nın Süresi Neden İki Kaynakta Farklı Yazıldı?',
  eastLabel: 'ARAPÇA DİVAN KAYDI (ŞÂFİÎ HUDNE HUKUKU)',
  eastSource:
    'İmâdüddin el-İsfahânî (el-Fethu’l-Kussî, nşr. Landberg 1888, s. 439) & İbnü’l-Esîr (el-Kâmil, Dâr Sâdır c. XII, s. 85; krş. İbn Şeddâd s. 232–234)',
  eastText:
    'İmâdüddin’in Bağdat divan mektubunda ve İbnü’l-Esîr’de ateşkesin 1 Eylül 1192 (21 Şâban 588 Salı) gününden geçerli olmak üzere tam «3 Yıl ve 8 Ay» (selâs sinîn ve semâniyet eşhur) süreyle bağlandığı kaydedilir (İbn Şeddâd ise 2 Eylül’den başlayan 3 yıllık ana süreyi özetler).',
  westLabel: 'LATİNCE / ANGLO-NORMAN KAYDI (SEFER TAKVİMİ)',
  westSource: 'Itinerarium Peregrinorum (VI.27–28, nşr. W. Stubbs, Rolls Series 38/1, s. 428–430) & Ambroise',
  westText:
    'Ateşkes süresini gelecek Paskalya Yortusu’ndan (28 Mart 1193) itibaren «3 Tam Yıl» (veya geleneksel hukuk aliterasyonuyla 3 yıl, 3 ay, 3 hafta, 3 gün) olarak kaydeder.',
  resolutionHtml:
    '<strong>Çapraz Çözümleme:</strong> Ortada bir çelişki değil, muazzam bir takvim uyumu vardır! <strong>1 Eylül 1192’den Paskalya / 1 Mayıs 1193 bahar sefer mevsimine kadar geçen 8 kış ayı + 3 tam yıl = Bahar 1196!</strong> Şâfiî İslam fıkhında <em>hudne</em> (ateşkes) imza anından itibaren kesintisiz ve kesin bir süre taşımak zorunda olduğundan Kâdî el-Fâzıl ve İmâdüddin el-İsfahânî resmî divan metnine <strong>3 yıl 8 ay</strong> yazmış; Batılı vakanüvisler ise kışın deniz seferi yapılamadığı için süreyi 1193 baharından başlatıp <strong>3 yıl</strong> olarak kaydetmiştir. İki ayrı takvim geleneği aynı bitiş mevsiminde birleşir!',
};

export const hittinBalanceRows = [
  {
    dimension: 'Kudüs ve İç Toprak Egemenliği',
    crusadersVerdict: 'ANA HEDEF BAŞARISIZ',
    crusadersDetail:
      'Avrupa’nın üç büyük hükümdarı (Barbarossa, II. Philippe, I. Richard) seferber olmasına rağmen Kudüs geri alınamadı; yalnızca silahsız Hristiyan hacılara serbest ziyaret izni alındı ve Gerçek Haç iade edilmedi.',
    turksVerdict: 'KALICI STRATEJİK ZAFER',
    turksDetail:
      'Kudüs, el-Halîl, Nablus, Taberiye ve tüm iç Filistin Eyyûbî egemenliğinde kaldı (1229–1244 diplomatik parantezi dışında kalıcı İslam hâkimiyeti korundu).',
  },
  {
    dimension: 'Mısır–Suriye Kara Köprüsü ve Kıyı Şeridi',
    crusadersVerdict: 'DAR KIYI TUTUNMASI',
    crusadersDetail:
      'Sûr’dan Yafa’ya uzanan dar liman şeridi ve Kıbrıs Adası elde tutularak Akka merkezli "İkinci Kudüs Krallığı" 1291’e kadar bir asır daha yaşatıldı (Remle ve Lüdd vergileri yarı yarıya [münâsafa] paylaşıldı).',
    turksVerdict: 'JEOPOLİTİK KİLİT KORUNDU',
    turksDetail:
      'Askalân surlarının yıkılıp silahsızlandırılmasıyla Kahire–Şam kara bağlantısı ve Kızıldeniz/Haremeyn güvenliği kesintisiz güvenceye alındı.',
  },
  {
    dimension: 'Savaş Hukuku ve "Emân" İmtihanı',
    crusadersVerdict: 'AĞIR SİCİL KIRILMASI',
    crusadersDetail:
      '1099 Kudüs katliamının mirası üzerine 1191’de I. Richard’ın Akka’da teslim antlaşmalı ~2.700–3.000 esiri kılıçtan geçirtmesi diplomatik güveni derinden sarstı.',
    turksVerdict: 'SEÇİCİ SERTLİK, MUTLAK VEFA',
    turksDetail:
      'Meydanda tarikat şövalyelerine tavizsiz devlet infazı uygulanırken, Kudüs dahil emân verilen tüm şehirlerde can ve mal sözleşmesine tek istisna olmaksızın uyuldu.',
  },
  {
    dimension: 'Uzun Vadeli Kurumsal Miras',
    crusadersVerdict: 'DENİZ TİCARETİ & KIBRIS',
    crusadersDetail:
      'İç topraklara dayalı feodal kara krallığı bitti; yerini Venedik, Ceneviz ve Pisa donanmalarına bağımlı denizci ticaret kolonileri ile Kıbrıs üssü aldı.',
    turksVerdict: 'MEMLÛK DEVLETİNİN TEMELİ',
    turksDetail:
      'Selahaddin’in kurduğu Mısır–Suriye askeri-mali birliği ve Türk memlûk ocakları, 1250’de doğacak Memlûk Sultanlığı’nın (1260 Ayn Câlût ve 1291 Akka’nın fethi) doğrudan altyapısını oluşturdu.',
  },
];

export const hittinPrimarySources = [
  {
    name: 'Bahâeddin İbn Şeddâd (en-Nevâdirü’s-Sultâniyye)',
    side: 'Eyyûbî Kazaskeri ve Sırdaşı Görgü Tanığı (1145–1234)',
    desc: 'Selahaddin’in son beş yılında yanından ayrılmayan başkadısı; buzlu şerbet sahnesini (nşr. eş-Şeyyâl 1964, s. 78), Akka ve Yafa muharebelerini, 2 Eylül 1192 Yafa Antlaşması müzakerelerini (s. 232–234) ve vefatındaki 1 dinar + 47 dirhemlik terekeyi bizzat belgeler.',
  },
  {
    name: 'İmâdüddin el-İsfahânî (el-Fethu’l-Kussî fi’l-Fethi’l-Kudsî)',
    side: 'Selahaddin’in Özel İnşâ Kâtibi Görgü Tanığı (1125–1201)',
    desc: 'Hıttîn meydanını, tarikat şövalyelerinin infazını, Patrik Heraklius’un 200.000 dinarlık hazinesi üzerine Sultan ile aralarında geçen "emân" diyaloğunu (nşr. Landberg 1888, s. 60–61) ve 1 Eylül 1192 ateşkesinin "3 yıl 8 ay"lık resmî divan kaydını (s. 439) ilk elden aktarır.',
  },
  {
    name: 'İzzeddin İbnü’l-Esîr (el-Kâmil fi’t-Târîh & et-Târîhu’l-Bâhir)',
    side: 'Musul Zengî Perspektifli Büyük Tarihçi (1160–1233)',
    desc: 'Selahaddin’e mesafeli/eleştirel Musul bakışıyla Nûreddin–Selahaddin gerilimini ("şeker kamışı" meclisini) korurken, aynı zamanda el-Melikü’l-Efdal’in Hıttîn’deki ("Kezebe’ş-Şeytân!") tanıklığını en berrak şekilde aktarır.',
  },
  {
    name: 'Kâdî el-Fâzıl’ın Divan Kayıtları (Kitâbü’r-Ravzateyn & Makrîzî el-Hıtat içinde)',
    side: 'Eyyûbî Başveziri ve Devlet Arşivi (1135–1200)',
    desc: 'Receb 577 / Kasım 1181 Mısır ordu yoklamasını (8.640 düzenli süvari = 111 emîr, 6.976 tavâşî, 1.553 karagulâm; el-Hıtat, Bulak c. I, s. 86), 1187 seferinin mali sınırlarını ve Bağdat Halifeliği’ne gönderilen fetihnâmeleri içeren birincil bürokratik belgeler.',
  },
  {
    name: 'Surlu William (Willermus Tyrensis — Chronicon / Historia)',
    side: 'Kudüs Krallığı Başpiskoposu ve Şansölyesi (ykl. 1130–1186)',
    desc: 'Hıttîn öncesi krallığın iç siyasi çözülmesini, Renaud’nun 1181/82 kervan baskınını (XXII, 15, nşr. R. B. C. Huygens, CCCM 63A, 1986, s. 1026–1028), Guy de Lusignan’ın 1183 naipliği ile el-Fûle (Fontes Tubaniae) seferindeki aczini (XXII, 26–28, 30, s. 1048–1059) ve Kasım 1183 Kerek kuşatmasını (XXII, 29 & 31) ilk elden kaydeder; metin 1184 başında (XXIII, 1, s. 1064) kesilir.',
  },
  {
    name: 'Estoire d’Eracles (Lyon Eracles) & Ernoul Kroniği (Eski Fransızca Zeyiller)',
    side: 'İbelinli Balian Çevresi ve Outremer Baronluk Geleneği (1184–1197)',
    desc: 'Surlu William’ın 1184’te kesilen tarihini sürdüren Eski Fransızca zeyiller (La Continuation de Guillaume de Tyr, nşr. M. R. Morgan 1982, §§ 1–46; Chronique d’Ernoul, nşr. L. de Mas Latrie 1871, ch. IX–XV): 1186 taht darbesini, 1186/87 kervan baskınını, Cresson’u, Saffûriye savaş meclisini ve Kudüs emân müzakerelerini içeriden aktarır.',
  },
  {
    name: 'De Expugnatione Terrae Sanctae per Saladinum Libellus',
    side: 'Haçlı / Latin Görgü Tanığı (1187)',
    desc: 'Hem ~1.200 şövalye ve ~18.000 piyadelik Haçlı mevcudunu, hem Meskene–Hıttîn susuzluk ve çalı yangını cehennemini hem de Kudüs kuşatmasını içeriden yaşamış isimsiz Latin katılımcının sarsıcı güncesi (nşr. Stevenson 1875; Brewer & Kane 2019).',
  },
  {
    name: 'Roger of Howden (Gesta Regis Henrici Secundi) · Ceneviz Mektubu, Terricus & Audita tremendi',
    side: 'Diplomatik Haber Mektupları, Papalık Fermanı ve İngiliz Saray Kroniği (1187–1192)',
    desc: 'William Stubbs neşrinde (Rolls Series 49, Londra 1867, c. II, s. 10–29, 40–41) Hıttîn sonrası Avrupa’ya ulaşan haberleri ve III. Haçlı Seferi hazırlıklarını bir arada korur: Ceneviz mektubu (Januenses de communi, s. 11–13), Tapınak Preseptörü Terricus’un iki mektubu (s. 13–14, 40–41; retorik/metin kritiği için bkz. Pryor 2010) ve Papa VIII. Gregorius’un 29 Ekim 1187 tarihli Audita tremendi fermanı (s. 15–19; MGH N.S. 5, s. 6–10).',
  },
  {
    name: 'Kudüs Patriği Heraklius’un Yardım Mektupları (Eylül 1187)',
    side: 'Kuşatma Arifesinde Kudüs’ten Avrupa’ya Gönderilen Acil Çağrılar',
    desc: 'Askalân’ın düşüşünden hemen sonra ve Kudüs kuşatması kapanmadan önce (4–20 Eylül 1187) Papa III. Urbanus’a (nşr. B. Z. Kedar, DA 38, 1982, s. 112–122) ve Batılı hükümdarlara (nşr. N. Jaspert, DA 60, 2004, Nr. 2, s. 511–516) gönderilen, düşen 33 kale-kenti sayıp «yalnızca iki şehir [Kudüs ve Sûr] kaldı» diye yardım isteyen özgün diplomatik mektuplar.',
  },
  {
    name: 'Süryani Mihail Kroniği (Chronique de Michel le Syrien, XXI.6–7)',
    side: 'Doğu Hristiyan / Süryani Ortodoks Patrikliği Perspektifi (1126–1199)',
    desc: 'Çağdaş Antakya Süryani Patriği; 4 Temmuz 1187 Hıttîn bozgununu, Kudüs’ün kuzeydoğu surundan alınışını, 4.000 yaşlı esirin azadını ve zafer sonrasında yerli Doğu Hristiyanlarının hem yaşadığı toplumsal sarsıntıyı hem de Eyyûbî idaresi altındaki statüsünü kaydeder (nşr. ve Fr. çev. J.-B. Chabot, Tome III, Paris 1905, s. 403–410 [Süry. s. 734–737]).',
  },
  {
    name: 'Niketas Khoniates — Historia & 6 Ocak 1190 Epifani Söylevi (Oratio 9)',
    side: 'Bizans Saray Bürokrasisi ve Doğu Roma Perspektifi (ykl. 1155–1217)',
    desc: '1187’de Kudüs’ün düşüşünün Bizans’taki yankısını, İmparator II. İsaakios Angelos’un Selahaddin Eyyûbî ile kurduğu ittifakı, buna içeride yöneltilen örtük muhalefeti (Oratio 9, CFHB III, s. 85–101) ve 1204 yağması sonrasında kurgulanan ünlü «1187 Selahaddin – 1204 Latin Haçlıları» karşılaştırmasını belgeler (CFHB XI/1, nşr. J.-L. van Dieten 1975, s. 409–417, 525, 553–554, 576–577).',
  },
  {
    name: 'Itinerarium Peregrinorum et Gesta Regis Ricardi & Ambroise',
    side: 'III. Haçlı Seferi Anglo-Norman Görgü Tanıkları (1191–1192)',
    desc: 'I. Richard’ın ordusundaki din adamı ve ozanların kaleminden Akka kuşatmasını, Tellü’l-Ayyâdiyye infazlarını, Arsûf yürüyüş düzenini, Latrun–Beyt Nûbâ çıkmazını ve 1192 barışını anlatır.',
  },
];

export const hittinModernRefsHtml =
  '<strong>Çağdaş Araştırmalar:</strong> Benjamin Z. Kedar (<em>“The Battle of Hattin Revisited”</em>, The Horns of Hattin, Yad Izhak Ben-Zvi, 1992, s. 190–207; <em>“Ein Hilferuf aus Jerusalem vom September 1187”</em>, Deutsches Archiv, 38, 1982, s. 112–122), Malcolm C. Lyons &amp; D. E. P. Jackson (<em>Saladin: The Politics of the Holy War</em>, Cambridge University Press, 1982), Ramazan Şeşen (<em>Salâhaddîn Devrinde Eyyûbîler Devleti</em>, İÜ Ed. Fak. Yay., 1983; <em>Salâhaddîn Eyyûbî ve Devri</em>, IRCICA, 2000; TDV İA <em>“Selâhaddîn-i Eyyûbî”</em>), H. A. R. Gibb (<em>“The Armies of Saladin”</em>, Cahiers d’Histoire Égyptienne III, 1951 / Studies on the Civilization of Islam, 1962, s. 74–90; <em>The Life of Saladin</em>, Oxford, 1973), Yaacov Lev (<em>Saladin in Egypt</em>, Brill, 1999, s. 141–160), Aydın Usta (<em>Haçlı Seferlerinde Kuşatma</em>, Yeditepe Yayınevi, İstanbul, 2015 [2. bs. 2021]), Elif Ünal (<em>Kudüs Haçlı Krallığı’nda Kale-Kentler</em>, Bilge Kültür Sanat, İstanbul, 2026; <em>“Gazze: Haçlı Seferleri Döneminde Bir Hudut Şehri ve Kalesi (1099–1187)”</em>, Tarih Dergisi, sy. 90, 2026, s. 21–40; <em>“Latrun (Natrun) ve Toron des Chevaliers: Yafa-Kudüs Güzergâhında Strateji ve Hâkimiyet”</em>, Kırklareli Üniv. SBD, 10/1, 2026, s. 111–140; <em>“Bir Ortaçağ Haçlı Kalesi: Tibnîn (Toron) 1099–1187”</em>, Şarkiyat Mecmuası, sy. 41, 2022, s. 123–158), R. C. Smail (<em>Crusading Warfare, 1097–1193</em>, 2. bs., Cambridge University Press, 1995), John France (<em>Hattin</em>, Oxford University Press, 2015), Bernard Hamilton (<em>The Leper King and His Heirs: Baldwin IV and the Crusader Kingdom of Jerusalem</em>, Cambridge University Press, 2000), Anne-Marie Eddé (<em>Saladin</em>, Harvard University Press, 2011), Peter W. Edbury (<em>The Conquest of Jerusalem and the Third Crusade: Sources in Translation</em>, Ashgate, 1996), John H. Pryor (<em>“Two excitationes for the Third Crusade: the letters of brother Thierry of the Temple”</em>, Mediterranean Historical Review, 25/2, 2010, s. 147–168), Nikolas Jaspert (<em>“Zwei unbekannte Hilfsersuchen des Patriarchen Eraclius vor dem Fall Jerusalems (1187)”</em>, Deutsches Archiv für Erforschung des Mittelalters, 60, 2004, s. 483–516), Dimiter G. Angelov (<em>“Domestic Opposition to Byzantium’s Alliance with Saladin: Niketas Choniates and His Epiphany Oration of 1190”</em>, Byzantine and Modern Greek Studies, 30/1, 2006, s. 49–68), Michael Angold (<em>“The Fall of Jerusalem in 1187 to Saladin and its Impact on Byzantine Opinion”</em>, Byzantium and the West: Perception and Reality (11th–15th c.) içinde, ed. N. G. Chrissis vd., Routledge, 2019, s. 156–168), Vladimir Minorsky (<em>Studies in Caucasian History: III. Prehistory of Saladin</em>, Cambridge University Press, 1953) ve Işın Demirkent (<em>Haçlı Seferleri</em>, Dünya Yay., 1997).';
