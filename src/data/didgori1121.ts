import { withBase } from '../utils/paths';
import type {
  VisualAsset,
  MapStep,
  CityMarker,
  RouteLine,
  PropagandaCase,
  ActorFate,
} from './antakya1098';
import type { ChronicleStage } from './hittin1187';

export const didgoriCompassScenes = [
  { id: 'prolog', shortLabel: 'Giriş' },
  { id: 'sahne-harita', shortLabel: '01 · Kutaisi’den Didgori & Tiflis’e' },
  { id: 'sahne-propaganda', shortLabel: '02 · Efsane & Kaynak Kritiği' },
  { id: 'sahne-ordu', shortLabel: '03 · IV. David & Kıpçak Hamlesi' },
  { id: 'sahne-canlandirma', shortLabel: '03B · 3B Savaş Canlandırması' },
  { id: 'sahne-kopru-kapisi', shortLabel: '04 · Didgori (1121) & Tiflis (1122)' },
  { id: 'sahne-ihanet', shortLabel: '05 · Altı Aktörün Sonu' },
  { id: 'sahne-bilanco', shortLabel: '06 · Altın Çağ, Takvim & Terazi' },
];

export const didgoriHeroVisuals: {
  prologue: VisualAsset;
  propagandaStGeorge: VisualAsset;
  coalitionCamp: VisualAsset;
  battleDidgori4A: VisualAsset;
  tbilisiCharter4B: VisualAsset;
  post1121Ani: VisualAsset;
} = {
  prologue: {
    src: withBase('/images/arsiv/didgori-1121/prologue-gelati-david-fresco.jpg'),
    badge: 'GELATİ MANASTIRI KRALİYET BÂNİ FRESKİ · KUTAİSİ',
    caption:
      'Sol Elinde Kurduğu Gelati Katedrali’nin Mimari Maketini, Sağ Elinde Vakfiye Fermanını Taşıyan Gürcistan Kralı Kurucu IV. David (Davit Ağmaşenebeli, hük. 1089–1125): Kuzey Duvarı Bâni Tasviri',
    credit:
      'Gelati Manastırı Meryem’in Doğuşu Katedrali Kuzey Duvarı Freski, Kutaisi; Gürcistan Ulusal Arşivi Keşif Heyeti Fotoğrafı (Kamu Malı)',
    isEngraving: false,
    objectPosition: 'center 24%',
  },
  propagandaStGeorge: {
    src: withBase('/images/arsiv/didgori-1121/propaganda-st-george-georgian-icon.jpg'),
    badge: 'GÜRCİSTAN ULUSAL MÜZESİ · ALTIN ÜZERİNE BÖLMELİ MİNE (MİNANKARİ) İKONA',
    caption:
      'Beyaz Savaş Atı Üzerinde Mızrağıyla Ejderhayı Yenen Aziz Giorgi (წმინდა გიორგი): Kartlis Tskhovreba’nın Didgori Hücumunun Önünde Görüldüğünü Yazdığı Savaşçı Aziz İkonografisi',
    credit:
      'Şalva Amiranaşvili Güzel Sanatlar Müzesi / Gürcistan Ulusal Müzesi, Tiflis, Altın Üzerine Bölmeli Mine (Kamu Malı)',
    objectPosition: 'center 34%',
  },
  coalitionCamp: {
    src: withBase('/images/arsiv/didgori-1121/army-david-iv-coin-bm.jpg'),
    badge: 'BRITISH MUSEUM ENV. 1857,1226.7 · IV. DAVİD’İN ÜNİK BAKIR SİKKESİ',
    caption:
      'Bizans Saray Unvanlarını Terk Eden IV. David’in İmparatorluk Stemma Tacı, Loros Giysisi ve Küreli Haçla Tasvir Edildiği Ünik Bakır Sikke; Arka Yüzdeki Asomtavruli Yazıtta «Abhazların, Kartvellilerin, Ranların, Kahetlilerin ve Ermenilerin Kralı» Unvanı Okunur',
    credit:
      'IV. David Bakır Follis Sikkesi (ykl. 1118–1125), British Museum Koleksiyonu, Env. 1857,1226.7 (Kamu Malı)',
    objectPosition: 'center center',
  },
  battleDidgori4A: {
    src: withBase('/images/arsiv/didgori-1121/battle-kartlis-tskhovreba-ms.jpg'),
    badge: 'İKİNCİ JRUÇİ İNCİLİ (MSS H-1667) · 12. YÜZYIL ÇAĞDAŞ GÜRCÜ TEZHİBİ',
    caption:
      '12. Yüzyıl Bagratlı Gürcistan’ında Altın Varak Üzerine Resmedilen Çağdaş Muharebe ve Kuşatma Sahnesi: Lamellar Zırhlı, Yuvarlak Kalkanlı, Yaylı ve Mızraklı Kafkas Savaşçıları',
    credit:
      'İkinci Jruçi Dört İncili (MSS H-1667), Korneli Kekelidze Gürcistan Ulusal El Yazmaları Merkezi, Tiflis (12. Yüzyıl, Kamu Malı)',
    objectPosition: 'center 48%',
  },
  tbilisiCharter4B: {
    src: withBase('/images/arsiv/didgori-1121/tbilisi-baths-mosque-prokudin.jpg'),
    badge: 'PROKUDİN-GORSKİ ERKEN RENKLİ ARŞİVİ · ESKİ TİFLİS CAMİİ, HAMAMLAR VE METEKHİ',
    caption:
      'Sololaki Sırtlarından Eski Tiflis’in Çok Dinli Dokusu: Kura Kıyısında Camii, Abanotubani («İsmâil Hamamı») Kükürtlü Hamamlar Mahalli, Kiliseler ve Metekhi Kayalığı — İbnü’l-Ezrak’ın 1153’te Bizzat Gördüğü 1122 Tiflis Ahitnamesi’nin Mekânsal Mirası',
    credit:
      'Sergey Mihayloviç Prokudin-Gorski Koleksiyonu, Library of Congress, LC-DIG-prokc-21562 (ykl. 1905–1915, Kamu Malı)',
    objectPosition: 'center 58%',
  },
  post1121Ani: {
    src: withBase('/images/arsiv/didgori-1121/aftermath-ani-walls-historic.jpg'),
    badge: 'TARİHÎ ARŞİV FOTOĞRAFI · ORTAÇAĞ ANİ SURLARI VE HAÇLI BURÇ (1917 ÖNCESİ)',
    caption:
      'Ağustos 1124’te IV. David’in Şeddâdîlerden Devraldığı Ortaçağ Metropolü Ani’nin Çift Sıralı Kuzey Surları ve Siyah Tüf Haç Kakmalı Burçları: Kafkasya’da «Altın Çağ» (Okros Hana) Eşiğinin Güney Sınırı',
    credit: 'Erken 20. Yüzyıl Arşiv Fotoğrafı, Ani Kuzey Surları ve Haçlı Kule (1917 Öncesi Baskı, Kamu Malı)',
    objectPosition: 'center 46%',
  },
};

export const didgoriPrologueConfig = {
  badges: [
    { text: 'DOSYA 05 · ETKİLEŞİMLİ BELGESEL', variant: 'east' as const },
    { text: 'AKADEMİK DANIŞMANLIK & GÜRCÜCE ÇEVİRİ: DOÇ. DR. AYŞE BEYZA ERCAN', variant: 'west' as const },
    { text: 'KLASİK GÜRCÜCE, ARAPÇA, LATİNCE & ERMENİCE KAYITLAR', variant: 'turquoise' as const },
  ],
  titleMain: 'Dar Boğazda Koalisyon ve Kıpçak Hamlesi:',
  titleAccent: 'IV. David, 12 Ağustos 1121 Didgori Zaferi ve 1122 Tiflis',
  leadHtml:
    '1080 <em>Didi Turkoba</em> («Büyük Türk İstilası») sarsıntısıyla ormanlara çekilen ve Büyük Selçuklu hazinesine haraç ödeyen Gürcistan Krallığı, otuz yıl içinde nasıl Kuzey Kafkasya’dan <strong>Şaragan/Şaruhan oğlu Atrak</strong> liderliğindeki Kıpçakları indirip <strong>12 Ağustos 1121’de Didgori’de</strong> Necmeddin İlgazi koalisyonunu üç saate kalmadan dağıttı; ertesi yıl (<strong>1122</strong>) dört asırlık İslam idaresindeki <strong>Tiflis’i</strong> ele geçirirken Müslüman ahaliye nasıl Bağdat’ta bile gıpta edilen <strong>Tiflis Ahitnamesi</strong>’ni tanıdı? <em>Kartlis Tskhovreba</em>, <strong>İbnü’l-Esîr</strong>, <strong>İbnü’l-Ezrak</strong>, <strong>Urfalı Mateos</strong> ve <strong>Şansölye Walter</strong>’ın özgün satırlarını yan yana okuyun.',
  visual: didgoriHeroVisuals.prologue,
  chronometer: [
    {
      year: '1089 & 1104',
      desc: '16 yaşındaki IV. David’in tahta çıkışı, Ruisi–Urbnisi kilise reformu ve Giorgi Çkondideli vezirliği',
    },
    {
      year: '1118',
      desc: 'Daryal Geçidi’nden yerleştirilen Kıpçaklardan 40.000 seçkin savaşçıdan oluşan ordu ve ~5.000 kişilik maiyet',
    },
    {
      year: '12 Ağustos 1121',
      desc: 'Didgori Zaferi («Dzlevay Sakvirveli»): Dar boğazda İlgazi–Dübeys koalisyonunun üç saate kalmadan bozgunu',
      active: true,
    },
    {
      year: '1122 (Ertesi Yıl)',
      desc: '400 yıllık emirlik sonrası Tiflis’in alınışı, yeni kraliyet merkezi ve Müslümanlara tanınan Tiflis Ahitnamesi',
    },
  ],
};

export const didgoriCities: CityMarker[] = [
  {
    id: 'kutaisi',
    name: 'Kutaisi & Gelati Manastırı',
    historicalName: '1122 Öncesi Kraliyet Merkezi · 1106 Gelati Akademisi («İkinci Atina»)',
    coords: [42.736, 42.286],
    faction: 'georgian',
  },
  {
    id: 'ruisi-urbnisi',
    name: 'Ruisi – Urbnisi',
    historicalName: '1103/1104 Kilise Kurultayı & Merkezîleşme Reformu',
    coords: [43.968, 42.023],
    faction: 'georgian',
  },
  {
    id: 'mtskheta',
    name: 'Mtskheta & Jvari',
    historicalName: 'Kura–Aragvi Kavşağı · İç Kartli Çıkış Kapısı',
    coords: [44.71944, 41.84639],
    faction: 'georgian',
  },
  {
    id: 'zedazeni-ertsukhi',
    name: 'Ertsukhi & Kaheti-Hereti',
    historicalName: '1104 Kaheti–Hereti Birleşmesi ve Ertsukhi Zaferi',
    coords: [45.1508, 41.9078],
    faction: 'georgian',
  },
  {
    id: 'samshvilde',
    name: 'Samşvilde Kalesi',
    historicalName: '1110 Giorgi Çkondideli’nin Kvemo Kartli Fethi',
    coords: [44.50556, 41.50722],
    faction: 'georgian',
  },
  {
    id: 'rustavi',
    name: 'Rustavi',
    historicalName: '1115 Kura Geçiş Kalesi · Tiflis Doğu İkmal Kilidi',
    coords: [45.01167, 41.54361],
    faction: 'georgian',
  },
  {
    id: 'lori',
    name: 'Lori Kalesi (Taşir)',
    historicalName: '1118 Fethi · Amirspasalar İkametgâhı',
    coords: [44.41261, 41.01264],
    faction: 'georgian',
  },
  {
    id: 'dariali',
    name: 'Daryal Geçidi (Alan Kapısı)',
    historicalName: '1118 Kafkas Kapılarının Alınışı · Oset–Kıpçak Barışı',
    coords: [44.6225, 42.74472],
    faction: 'hydrology',
  },
  {
    id: 'kipchak-terek',
    name: 'Terek Ovası (Kıpçak–Alan Hattı)',
    historicalName: 'Şaragan/Şaruhan Oğlu Atrak’ın 1118 Göç Çıkışı',
    coords: [44.6775, 43.04],
    faction: 'hydrology',
  },
  {
    id: 'mardin',
    name: 'Mardin (Kal‘atü Mârdîn)',
    historicalName: 'Artuklu Beyi Necmeddin İlgazi’nin 1121 Hareket Üssü',
    coords: [40.735, 37.31306],
    faction: 'seljuk',
  },
  {
    id: 'silvan-erzen',
    name: 'Meyyâfârikîn (Silvan) & Erzen',
    historicalName: 'İbnü’l-Ezrak’ın Memleketi · Kasım 1122 İlgazi’nin Defni',
    coords: [41.00561, 38.14115],
    faction: 'seljuk',
  },
  {
    id: 'erzurum-1121',
    name: 'Erzurum (Erzenü’r-Rûm)',
    historicalName: '1121 İlgazi’nin Kadı İbn Nübâte ve Vezirini Bıraktığı Menzil',
    coords: [41.27694, 39.90861],
    faction: 'seljuk',
  },
  {
    id: 'kars-1121',
    name: 'Kars (Vilâyetü’l-Kars)',
    historicalName: '1121 İlgazi ve Dübeys Kolunun Cavaheti–Trialeti Girişi',
    coords: [43.09583, 40.60778],
    faction: 'seljuk',
  },
  {
    id: 'trialeti-manglisi',
    name: 'Trialeti & Manglisi',
    historicalName: 'Ağustos 1121 Koalisyon İlerleyişi (Algeti Çayı Yukarı Havzası)',
    coords: [44.38444, 41.69694],
    faction: 'seljuk',
  },
  {
    id: 'didgori',
    name: 'Didgori Dağı & Niçbisi Boğazı',
    historicalName: '12 Ağustos 1121 «Dzlevay Sakvirveli» (Mucizevi Zafer) · Üç Saatlik Kırılma',
    coords: [44.51081, 41.76036],
    faction: 'georgian',
  },
  {
    id: 'digomi',
    name: 'Digomi Ovası',
    historicalName: 'Tiflis Kuzeybatı Eşiği · 1080 Kışlak ve 1121 Takip Hattı',
    coords: [44.77492, 41.76266],
    faction: 'georgian',
  },
  {
    id: 'tiflis',
    name: 'Tiflis (Narikala & İsmâil Hamamı)',
    historicalName: '1122 Ele Geçirilişi · Kraliyet İkametgâhı & Tiflis Ahitnamesi',
    coords: [44.80861, 41.68778],
    faction: 'ayyubid',
  },
  {
    id: 'gence',
    name: 'Gence (Arrân Merkezi)',
    historicalName: 'Melik Tuğrul & Atabeg Kündoğdu/Gündoğdu’nun Sahaya Yetişemeyen Kolu',
    coords: [46.36056, 40.68278],
    faction: 'seljuk',
  },
  {
    id: 'dvin',
    name: 'Duvin (Dvin)',
    historicalName: 'Şemsüddevle Togan Arslan’ın Doğu Kolu Çıkışı',
    coords: [44.57914, 40.00464],
    faction: 'seljuk',
  },
  {
    id: 'semahi',
    name: 'Şemahı (Şirvan)',
    historicalName: '1123 Sultan Mahmud’un Mektubu ve Şirvan Harekâtı',
    coords: [48.64139, 40.63028],
    faction: 'ayyubid',
  },
  {
    id: 'ani-1124',
    name: 'Ani (Şeddâdî Sınır Metropolü)',
    historicalName: 'Ağustos 1124 IV. David Tarafından Alınışı & Abulet–İvane Orbeliani İdaresi',
    coords: [43.57278, 40.5075],
    faction: 'georgian',
  },
  {
    id: 'antakya-kudus',
    name: 'Antakya (Tell Afrin / 1119)',
    historicalName: '1098–1099 I. Haçlı Seferi & 1119 İlgazi’nin Ager Sanguinis Zaferi',
    coords: [36.16, 36.202],
    faction: 'crusader',
  },
];

export const didgoriRoutes: RouteLine[] = [
  {
    id: 'david-unification-1104-1118',
    label: 'IV. David’in İç Merkezîleşme ve Tiflis’i Çevreleme Hattı (1103–1118)',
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
    label: '1118 Daryal Geçidi Seferi ve Şaragan/Şaruhan Oğlu Atrak Kıpçaklarının İndirilişi',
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
    label: '1121 Necmeddin İlgazi & Dübeys b. Sadaka Sefer Yürüyüşü (Mardin → Kars → Trialeti → Didgori)',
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
    label: 'Didgori’ye Zamanında Yetişemeyen Doğu Kolları (Gence Meliki Tuğrul & Duvin’den Togan Arslan)',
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
    label: '12 Ağustos 1121 IV. David & Demetre’nin Niçbisi Boğazı Yürüyüşü ve 1122–1124 Tiflis–Şirvan–Ani Hattı',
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

export const didgoriLegendItems = [
  { color: '#a78bfa', label: 'IV. David Merkezîleşme & Çevreleme (1103–1118)' },
  { color: '#38bdf8', label: '1118 Daryal Geçidi & Kıpçak İskân Koridoru' },
  { color: '#2cc5b3', label: '1121 İlgazi–Dübeys Yürüyüşü & Doğu Kolları' },
  { color: '#d99b4e', label: '1121 Didgori Zaferi · 1122 Tiflis · 1123–24 Şirvan & Ani' },
];

export const didgoriRingHighlights = [
  { id: 'didgori-gorge-ring', coords: [44.51081, 41.76036] as [number, number], color: '#d99b4e' },
  { id: 'tiflis-1122-ring', coords: [44.80861, 41.68778] as [number, number], color: '#2cc5b3' },
];

export const didgoriMapSteps: MapStep[] = [
  {
    id: 'step-1a-didi-turkoba-kutaisi',
    stepLabel: 'SAHNE 1A · «DİDİ TURKOBA» VE 1089 TAÇ DEVRİ',
    dateBadge: '1080 – 1089',
    locationBadge: 'Kutaisi · Gelati · Kartli · Kura ve İori Vadileri',
    title: 'Büyük Türk İstilası («Didi Turkoba»), 1088 Depremi ve On Altı Yaşındaki Kral',
    narrative: [
      '1080 yılından itibaren Emîr Ahmed’in Kuvel (Kvelistsikhe) zaferi ve ardından Türkmen boylarının Kura–İori vadilerine yaylak-kışlak düzeniyle yerleşmesi, Gürcü kroniğinin <strong>«Didi Turkoba» (დიდი თურქობა — Büyük Türk İstilası)</strong> adını verdiği derin bir demografik sarsıntı başlattı. Kral II. Giorgi İsfahan’a gidip Sultan Melikşah’a yıllık haraç (<em>harâc / ხარაჯაჲ</em>) ödemeyi kabul etti; üstelik 1088 Paskalya günü Cavaheti–Tmogvi hattını yıkan şiddetli deprem ülkeyi büsbütün ıssızlaştırdı.',
      'Bu çöküş ortasında II. Giorgi <strong>1089 yılında</strong> çekilerek tacı 16 yaşındaki tek oğlu <strong>IV. David’e</strong> kendi elleriyle giydirdi. Batı Gürcistan’daki <strong>Kutaisi</strong> merkezinden hareket eden genç kral, küçük çevik birliklerle Kartli’ye güveni geri getirirken asi feodal beylerin en güçlüsü Trialeti–Kldekari <em>eristav</em>ı <strong>IV. Liparit Bagvaşi</strong>’yi etkisizleştirip Bizans’a sürgün ederek iç otoriteyi kurdu.',
    ],
    highlightNote: {
      source:
        'Doğrudan Alıntı (Çeviri) · Kartlis Tskhovreba — Krallar Kralı David’in Hayatı (nşr. Roin Metreveli, Tiflis 2008, s. 303)',
      text: '«Ve bu, ilk Büyük Türk İstilası [Didi Turkoba] idi (Kronikon 300 [= 1080] idi)... Zira bahar mevsimiyle birlikte Türkler gelir, önceki âdetleri üzere hareket eder ve kışın çekilirlerdi. O günlerde ne ekim ne de hasat vardı; ülke harap olup ormana dönüştü, insanların yerine kırların yırtıcıları ve yaban hayvanları yerleşti...»',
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
      badge: 'TARİHÎ ARŞİV FOTOĞRAFI · GELATİ MANASTIRI VE AKADEMİSİ (YKL. 1890)',
      caption: 'Kutaisi Sırtlarında IV. David’in 1106’da Kurduğu Gelati Manastırı ve Akademisi («İkinci Kudüs ve İkinci Atina»)',
      credit: 'Library of Congress, Prints & Photographs Division, LC-USZ62-107139 (Kamu Malı)',
      objectPosition: 'center 42%',
    },
  },
  {
    id: 'step-1b-crusades-tribute-cut',
    stepLabel: 'SAHNE 1B · HAÇLI DEPREMİ VE HARACIN KESİLMESİ',
    dateBadge: '1097 – 1099',
    locationBadge: 'Antakya · Kudüs · İç Kartli · Avçala & Digomi',
    title: '1098 Antakya ve 1099 Kudüs Sarsıntısı: IV. David’in Selçuklu Haracını Kesmesi',
    narrative: [
      '1092’de Vezir Nizâmülmülk ve Sultan Melikşah’ın peş peşe ölümleriyle Büyük Selçuklu İmparatorluğu Berkyaruk–Muhammed Tapar taht savaşlarına sürüklenirken, batıdan gelen <strong>I. Haçlı Seferi</strong> orduları <strong>1098’de Antakya’yı (Dosya 01)</strong> ve <strong>1099’da Kudüs’ü</strong> ele geçirdi. Selçuklu askeri ağırlığının Suriye ve Cezîre cephesine kayması Kafkasya’da tarihi bir jeopolitik pencere açtı.',
      'Bu küresel güç kaymasını anında okuyan <strong>IV. David</strong>, <strong>1099 yılında</strong> Büyük Selçuklu Sultanı’na ödenen yıllık haracı (<em>ხარაჯაჲ</em>) kesti; Avçala, Digomi ve Kura–İori boylarındaki kışlak baskısını kırarak Kartli yerleşimlerini yeniden şenlendirdi.',
    ],
    highlightNote: {
      source:
        'Doğrudan Alıntı (Çeviri) · Kartlis Tskhovreba — Krallar Kralı David’in Hayatı (nşr. Roin Metreveli, Tiflis 2008, s. 309)',
      text: '«Bu sırada Franklar ortaya çıkıp Kudüs ve Antakya’yı aldılar. Tanrı’nın yardımıyla Kartli ülkesi yeniden şenlendi; David güçlendi, askerlerini çoğalttı ve artık Sultan’a haraç [ხარაჯაჲ] vermedi. Türkler de artık Kartli’de kışlayamaz oldular; zira o zamana değin kış yaklaşır yaklaşmaz askerî birlikleriyle Avçala ve Digomi’ye, aşağıda Kura ve İori kıyılarına inerlerdi, çünkü konak yerleri orasıydı.»',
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
      badge: '19. YÜZYIL KARTLİ PANORAMASI · MTSKHETA, JVARİ VE KURA VADİSİ',
      caption: 'Kura ve Aragvi Irmaklarının Kavşağında Kadim Mtskheta (Svetitskhoveli) ile Kayalık Tepedeki Jvari Manastırı',
      credit: 'N. Çernetsov’un 1829 Eskizinden A. N. Golitsin Suluboyası (1887), Devlet Tarih Müzesi, Moskova (Kamu Malı)',
      objectPosition: 'center 52%',
    },
  },
  {
    id: 'step-1c-ruis-urbnisi-encirclement',
    stepLabel: 'SAHNE 1C · RUİSİ-URBNİSİ REFORMU VE TİFLİS ÇEMBERİ',
    dateBadge: '1103/1104 – 1118',
    locationBadge: 'Ruisi–Urbnisi · Ertsukhi · Samşvilde · Rustavi · Lori',
    title: 'Kilise Reformu, Giorgi Çkondideli Vezirliği ve Tiflis’i Çevreleyen Kalelerin Alınışı',
    narrative: [
      'Feodal soyluların (<em>aznavur</em> ve <em>eristav</em>ların) piskoposluk makamlarını babadan oğula mülk edinerek kraliyete muhalefet etmesini kırmak isteyen IV. David, <strong>1103/1104 Ruisi–Urbnisi Kilise Kurultayı</strong>’nı topladı. Liyakatsiz piskoposlar görevden alındı; saray başyazmanlığı (<em>mtsignobartukhutsesi</em>) ile Çkondidi Başpiskoposluğu tek elde birleştirilerek kraldan sonraki en yüksek makam akıl hocası <strong>Giorgi Çkondideli</strong>’ye verildi.',
      'Merkezîleşen devlet peş peşe doğu ve güney kilitlerini açtı: <strong>1104’te Kaheti–Hereti</strong> krallığa bağlanıp <strong>Ertsukhi</strong> zaferi kazanıldı; ardından Tiflis’i besleyen dış kale kuşağı —<strong>1110’da Samşvilde</strong>, <strong>1115’te Rustavi</strong>, <strong>1117’de Gişi</strong> ve <strong>1118’de Taşir merkezi Lori</strong>— tek tek ele geçirilerek Müslüman Tiflis Emirliği çember içine alındı.',
    ],
    highlightNote: {
      source:
        'Kaynak Özeti · Kartlis Tskhovreba (nşr. Roin Metreveli 2008, s. 310–318) & Ayşe Beyza Ercan (Altın Çağ Dönemi Gürcistan’ının Dâhilî ve Haricî Politikaları, 2023, s. 30–34)',
      text: 'Ruisi-Urbnisi kararlarıyla kiliseyi feodal muhalefetin sığınağı olmaktan çıkaran IV. David ve Giorgi Çkondideli, Tiflis üzerine doğrudan yürümek yerine önce Samşvilde, Rustavi ve Lori kanyon kalelerini düşürerek kentin Gence ve Arran ile olan askeri ikmal damarlarını kesti.',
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
      badge: 'KVEMO KARTLİ KANYON KALESİ · SAMŞVİLDE BURÇLARI',
      caption: '1110’da Giorgi Çkondideli Tarafından Alınan Samşvilde Kalesi: Aşağı Kartli Kanyonlarında Kilit Müstahkem Mevki',
      credit: 'Fotoğraf: Aleksey Muhranoff, 2010 (Wikimedia Commons, CC BY-SA 3.0)',
      objectPosition: 'center 48%',
    },
  },
  {
    id: 'step-1d-daryal-kipchaks-1118',
    stepLabel: 'SAHNE 1D · DARYAL GEÇİDİ VE KIPÇAK ORDUSU',
    dateBadge: '1118 – 1119',
    locationBadge: 'Mtskheta · Cvari Geçidi · Daryal (Alan Kapısı) · Terek Ovası',
    title: 'Şaragan/Şaruhan Oğlu Atrak, 40.000 Seçkin Kıpçak Savaşçı ve Hükümdar Maiyeti',
    narrative: [
      'Fethedilen kaleleri tutmak ve tarım üreticisi Gürcü köylüsünü topraktan koparmadan Selçuklu süvarisiyle boy ölçüşecek daimî bir atlı ordu kurmak gerekiyordu. Kiev Büyük Knezi <strong>Vladimir Monomach</strong>’ın seferleri sonucunda Kuzey Kafkasya bozkırlarına çekilen Kıpçak başbuğu <strong>Şaragan/Şaruhan oğlu Atrak (Otrok)</strong>’ın kızı <strong>Kraliçe Guranduht</strong> ile evli olan IV. David, bu akrabalık bağını stratejik bir devlet projesine dönüştürdü.',
      '<strong>1118’de</strong> veziri Giorgi Çkondideli ile birlikte <strong>Daryal Geçidi</strong>’ni (<em>Alan Kapısı</em>) aşan IV. David, Osetler (Alanlar) ile Kıpçakları barıştırıp geçit kalelerini kontrol altına aldı ve kayınpederi Atrak’a bağlı Kıpçak topluluklarını aileleriyle birlikte Gürcistan’a yerleştirdi. Bu ailelerin içinden doğrudan krala bağlı <strong>40.000 seçkin Kıpçak savaşçıdan oluşan bir ordu</strong> kuruldu; ayrıca <strong>yaklaşık 5.000 kişilik savaşta eğitilmiş seçkin ve güvenilir hükümdar maiyeti (<em>მონანი / monani</em>)</strong> teşkil edildi (Oset [Alan] seferindeyken vefat eden Giorgi Çkondideli büyük törenle Gelati Manastırı’na defnedildi).',
    ],
    highlightNote: {
      source:
        'Doğrudan Alıntı (Çeviri) · Kartlis Tskhovreba — Krallar Kralı David’in Hayatı (nşr. Roin Metreveli, Tiflis 2008, s. 319–320)',
      text: '«...Kıpçakların başbuğu Şaragan/Şaruhan oğlu Atrak’ın kızı, iyiliğiyle tanınmış kutlu Kraliçe Guranduht’u [eş olarak] getirmişti... Daryal kalelerini, Oset (Alan) ülkesinin ve Kafkas Dağı’nın tüm kapılarını ele geçirip Kıpçaklar için güvenli bir geçiş yolu açtı... Kıpçakları aileleriyle birlikte kendilerine elverişli yerlere yerleştirdi; içlerinden savaşa katılabilecek kırk bin seçkin Kıpçak savaşçı vardı. Bunları at ve silahlarla donattı; ayrıca tümü Hristiyan olmuş, savaş konusunda eğitilmiş, yaklaşık beş bin kişilik seçkin ve güvenilir hükümdar maiyeti [მონანი] bulunuyordu...»',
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
      badge: 'LIBRARY OF CONGRESS PHOTOCHROM · DARYAL GEÇİDİ VE TEREK VADİSİ',
      caption: 'Büyük Kafkas Sıradağları’nı Yaran Daryal Boğazı (Alan Kapısı): 1118 Kıpçak İskânının Stratejik Geçiş Koridoru',
      credit: 'Photochrom Print Collection, Library of Congress, LC-DIG-ppmsc-03812 (ykl. 1895, Kamu Malı)',
      objectPosition: 'center 55%',
    },
  },
  {
    id: 'step-1e-ilghazi-coalition-march',
    stepLabel: 'SAHNE 1E · İLGAZİ KOALİSYONU VE TRİALETİ YÜRÜYÜŞÜ',
    dateBadge: 'Haziran – Ağustos Başı 1121',
    locationBadge: 'Mardin · Erzurum · Kars · Trialeti · Manglisi (Gence & Duvin Kolları)',
    title: 'Siyahlar Giyen Tiflis Elçileri, Sultan Mahmud’un Çağrısı ve Birleşemeyen Kollar',
    narrative: [
      'IV. David’in 1120–1121 baharında Şirvan, Kabala ve Berza‘a yönündeki baskınları üzerine Tiflis, Gence ve Dmanisi tüccarları siyahlar giyinerek Irak Selçuklu Sultanı <strong>Mahmud b. Muhammed Tapar</strong>’dan imdat istedi. Sultan, iki yıl önce (Haziran 1119) Antakya Haçlı ordusunu <em>Ager Sanguinis</em>’te (Tell Afrin) imha ederek İslam dünyasında büyük şöhret kazanan Mardin Artuklu Beyi <strong>Necmeddin İlgazi</strong>’yi görevlendirdi.',
      'İlgazi, damadı Hille (Mezyedî) Emîri <strong>Dübeys b. Sadaka</strong> ile birlikte <strong>Mardin–Erzurum–Kars–Cavaheti–Trialeti</strong> yayla yolundan yürüyerek Tiflis önünde <strong>Gence/Arrân Meliki Tuğrul</strong> (ve Atabeg Kündoğdu) ile Duvin üzerinden gelecek <strong>Bitlis–Erzen Beyi Togan Arslan</strong>’la birleşmeyi planladı. Ancak <strong>İbnü’l-Ezrak</strong>’ın kaydına göre doğudaki müttefik kollar henüz yetişmeden İlgazi ve Dübeys dar dağ geçitleriyle çevrili <strong>Manglisi–Didgori</strong> hattına indi.',
    ],
    highlightNote: {
      source:
        'Doğrudan Alıntı (Çeviri) · İbnü’l-Ezrak el-Fârikî, Târîhu Meyyâfârikîn ve Âmid (BL Or. 5803, vr. 161a–161b; nşr. H. F. Amedroz 1908, s. 205, dn. 1; krş. C. Hillenbrand 1990, s. 39–40)',
      text: '«...Erzenü’r-Rûm’a [Erzurum] vardılar; kadı ve vezir Erzurum’da geride kaldı. [İlgazi] askerlerle Kars vilâyetinden ve Trialeti yolundan girdi; bütün orduların Tiflis kapısı önünde birleşmesi üzerine sözleştiler. Sultan Tuğrul Bey Gence yönünden, Kambur Togan Arslan ise Duvin’den harekete geçti; Necmeddin [İlgazi] ise kendisiyle Tiflis arasında yarım günlük dağ mesafesi kalıncaya dek ilerledi... Sultan Tuğrul Bey’in ve Şemsüddevle [Togan Arslan] el-Ahdeb’in askerleri henüz ulaşmamıştı.»',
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
      badge: 'ARTUKLU HÂKİMİYET MERKEZİ · MARDİN KALESİ (KAL‘ATÜ MÂRDÎN)',
      caption: '1119 Tell Afrin Galibi ve 1121 Kafkasya Koalisyonu Komutanı Necmeddin İlgazi b. Artuk’un Hareket Üssü: Mardin Kalesi',
      credit: 'Fotoğraf: Dick Osseman / Dosseman (Wikimedia Commons, CC BY-SA 4.0)',
      objectPosition: 'center 38%',
    },
  },
  {
    id: 'step-1f-didgori-battle-1121',
    stepLabel: 'SAHNE 1F · 12 AĞUSTOS 1121 DİDGORİ ZAFERİ',
    dateBadge: '12 Ağustos 1121 (26 Cemâziyelevvel 515)',
    locationBadge: 'Didgori Dağı · Niçbisi Boğazı (ნიჩბისის ჴევი) · Manglisi',
    title: 'Ağaçlarla Kapatılan Boğaz, 200 Kıpçak Süvarisinin Hamlesi ve Üç Saatlik Kırılma',
    narrative: [
      'Mtskheta’dan <strong>Niçbisi Vadisi (<em>ნიჩბისის ჴევი</em>)</strong> üzerinden Tiflis’in ~40 km batısındaki <strong>Didgori</strong> sırtlarına çıkan IV. David (<strong>Urfalı Mateos</strong>’a göre [TTK s. 270] Kral David’in başında bulunduğu 40.000 seçme muharip, Kıpçak kralının gönderdiği 15.000 seçme asker, Alanlardan 5.000 ve Franklardan 100 kadar asker; <strong>Şansölye Walter</strong>’a göre [II.16, s. 114] 200 Frank şövalyesi), Walter’ın kaydına göre geri çekilme ihtimalini ortadan kaldırmak için vadi girişini devrilmiş ağaç yığınlarıyla kapattırdı; oğlu <strong>Prens Demetre</strong>’yi ise yan yamaç pususuna yerleştirdi.',
      '<strong>12 Ağustos 1121</strong> sabahı iki taraf karşılaştığında, <strong>İbnü’l-Esîr</strong>’in aktardığı belirleyici taktik hamle yaşandı: <strong>200 Kıpçak atlısı</strong> eman dileyen sığınmacılar (<em>müste’minûn</em>) gibi İslam saflarına yaklaşıp aniden ok yağdırdı; ön hattın karıştığını gören artçı saflar bozgun başladı sanarak dar dağ geçidinde birbirini ezdi! Eşzamanlı olarak IV. David ve Demetre’nin kanatlardan indirdiği darbeyle saf tutuş <strong>üç saate kadar sürdü</strong>; başından yaralanan İlgazi ile Dübeys güçlükle kurtulurken koalisyon ordusu dağıldı.',
    ],
    highlightNote: {
      source:
        'Doğrudan Alıntı (Çeviri) · Kartlis Tskhovreba — Krallar Kralı David’in Hayatı (nşr. Roin Metreveli, Tiflis 2008, s. 326)',
      text: '«...Kral David’in bunca kişiye karşı saf tutuşu üç saate kadar sürdü; ilk hamleye bile karşı duramadılar.»',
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
      badge: 'MUHAREBE TOPOGRAFYASI · DİDGORİ DAĞI VE TRİALETİ SIRTI',
      caption: 'Tiflis’in Batısında Trialeti Sıradağları Üzerindeki Didgori Dağı ve Boğaz Çanağı: 12 Ağustos 1121 Muharebe Sahası',
      credit: 'Fotoğraf: Yasuhiro Kojima, 2016 (Wikimedia Commons, CC BY-SA 4.0)',
      objectPosition: 'center 44%',
    },
  },
  {
    id: 'step-1g-tbilisi-1122-shirvan-ani',
    stepLabel: 'SAHNE 1G · 1122 TİFLİS VE 1123–1124 ŞİRVAN–ANİ',
    dateBadge: '1122 (Tiflis) · 1123 (Şirvan) · Ağustos 1124 (Ani)',
    locationBadge: 'Tiflis · Şemahı (Şirvan) · Ani',
    title: 'Ertesi Yıl (1122) Tiflis’in Ele Geçirilmesi, Tiflis Ahitnamesi ve Kafkasya’da Yeni Denge',
    narrative: [
      'Didgori Zaferi’nden bir yıl sonra, <strong>1122 yılında</strong> IV. David 645’ten beri yaklaşık dört asırdır Müslüman idaresinde (Ca‘ferî Emirliği ve son kırk yılda kent ileri gelenleri şûrası elinde) bulunan <strong>Tiflis’i</strong> batı surlarından kuşatarak ele geçirdi ve kraliyet merkezini Kutaisi’den Tiflis’e taşıdı. Kuşatmanın üçüncü gününde genel <strong>emân</strong> ilan eden Kral, Artuklu tarihçisi <strong>İbnü’l-Ezrak el-Fârikî</strong>’nin 1153 Tiflis ziyaretinde bizzat inceleyerek <em>Târîhu Meyyâfârikîn ve Âmid</em>’de aktardığı <strong>Tiflis Ahitnamesi</strong> (1122 güvence ve imtiyaz ahitnamesi) ile Müslüman ahaliye vergi indirimi (Gürcü 5, Yahudi 4, Müslüman 3 dinar), ezan-hutbe serbestiyeti ve hamam/mahalle dokunulmazlığı tanıdı.',
      '<strong>1123’te</strong> Şirvan’a girip <em>«Ormanlar kralısın ve asla ovalara inmezsin!»</em> diye mektup yollayan Sultan Mahmud, IV. David 50.000 Kıpçak savaşçının da yer aldığı ordusuyla üzerine yürüyüp Arran Atabegi Aksungur’u bozguna uğratınca Şemahı’dan çekildi; <strong>Ağustos 1124’te</strong> ise Şeddâdî Emîri Ebü’l-Esvâr Şâvur’un Saltuklulara satmak istediği <strong>Ani</strong> şehri, Ermeni ahalinin davetiyle alınarak <strong>Abulet ile İvane Orbeliani</strong> idaresine verildi.',
    ],
    highlightNote: {
      source:
        'Doğrudan Alıntı (Çeviri) · Kartlis Tskhovreba — Krallar Kralı David’in Hayatı (nşr. Roin Metreveli, Tiflis 2008, s. 326)',
      text: '«Ertesi yıl [1122] Kral, dört yüz yıldır İranlıların [Müslüman emîrlerin] elinde bulunan Tiflis şehrini ilk hücumda aldı ve onu evlatlarına ebedî hazine ve ikametgâh/mesken olarak miras bıraktı.»',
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
      badge: 'LIBRARY OF CONGRESS PHOTOCHROM · NARİKALA KALESİ VE KURA BOĞAZI',
      caption: '1122’de IV. David Tarafından Ele Geçirilerek Kraliyet İkametgâhı Yapılan Tiflis: Narikala Surları, Metekhi ve Kura Irmağı',
      credit: 'Photochrom Print Collection, Library of Congress, LC-DIG-ppmsc-03945 (ykl. 1895, Kamu Malı)',
      objectPosition: 'center 54%',
    },
  },
];

export const didgoriPropagandaCases: PropagandaCase[] = [
  {
    id: 'coalition-600k-numbers',
    badge: 'VAKA 01 · ORTAÇAĞ KOALİSYON RAKAMLARININ KRİTİĞİ',
    title: '«Denizin Kumu Gibi: 560.000 – 600.000 Kişilik İlgazi Ordusu» Rakamı',
    verdict: 'Kitabî Topos · Gerçek Saha ~30.000’e Karşı ~55.000–60.000',
    claimTag: 'HRİSTİYAN VEKÂYİNÂMELERİNDEKİ SAYISAL ABARTI ÖZETİ',
    claimSource:
      'Kaynak Özeti · Kartlis Tskhovreba (nşr. R. Metreveli 2008, s. 324: «denizin kumu gibi»), Urfalı Mateos (§232, çev. H. D. Andreasyan, TTK 1987, s. 268–270: 560.000) & Şansölye Walter (II.16, nşr. H. Hagenmeyer 1896, s. 113–114: 600.000 muharip, 400.000 ölü)',
    claimQuote:
      'Ortaçağ Hristiyan kaynaklarındaki rakamların özeti: Kartlis Tskhovreba Eski Ahit kalıbıyla koalisyonun «denizin kumu gibi bir kalabalıkla (ვითარცა ქჳშაჲ ზღჳსაჲ)» yeryüzüne sığmadığını yazar; Urfalı Mateos İlgazi (150.000), Melik Tuğrul (400.000) ve Dübeys’in (10.000) toplam 560.000 kişiyle geldiğini, Antakyalı Şansölye Walter ise 600.000 kişiden 400.000’inin kılıçtan geçirildiğini ileri sürer.',
    critiqueSource: 'İbnü’l-Esîr (el-Kâmil, c. X, s. 398–399: ~30.000), İbnü’l-Ezrak (Amedroz s. 205), Urfalı Mateos (TTK s. 270) & Dağ Geçidi Lojistiği',
    critiqueAnalysis:
      'Trialeti–Manglisi–Didgori dağ boğazlarının dar topografyası yüz binlerce atlıyı ne barındırabilir ne besleyebilir. Nitekim İbnü’l-Esîr İslam ordusunun toplam mevcudunu ~30.000 olarak verir; İbnü’l-Ezrak ise Gence Meliki Tuğrul ile Duvin’den çıkan Togan Arslan kollarının muharebe anında henüz sahaya ulaşmadığını açıkça kaydeder. Karşı cephede Urfalı Mateos (TTK 1987, s. 270) Kral David’in 40.000 seçme muharip asker, Kıpçak kralının gönderdiği 15.000 seçme asker, Alanlardan 5.000 ve Franklardan 100 kadar askerle (Şansölye Walter’da 200 Frank şövalyesi) sahaya çıktığını yazar; dolayısıyla 12 Ağustos 1121 sabahı ~55.000–60.000 kişilik birleşik Gürcistan ordusu, müttefikleriyle birleşememiş ~25.000–30.000 kişilik İlgazi–Dübeys kolunu sayısal ve konumsal üstünlükle dar boğazda yakalamıştır.',
  },
  {
    id: 'st-george-vs-200-kipchaks',
    badge: 'VAKA 02 · MUCİZE ANLATISI İLE BOZKIR TAKTİĞİNİN ÇAPRAZ OKUMASI',
    title: 'Zaferi «Gözle Görülür Aziz Giorgi» mi Getirdi, Yoksa «200 Kıpçak Süvarisinin Eman Aldatması» mı?',
    verdict: 'İkonografik Mucize Dili ↔ Somut Taktik Aldatma',
    claimTag: 'KARTLİS TSKHOVREBA («A» YAZMA KOLU) MUCİZE KAYDI',
    claimSource: 'Doğrudan Alıntı (Çeviri) · Kartlis Tskhovreba — Krallar Kralı David’in Hayatı (nşr. Roin Metreveli, Tiflis 2008, s. 325)',
    claimQuote:
      '«Zira Yüce Tanrı’nın eli ona yardım ediyor ve göksel kudret onu koruyordu; Aziz Şehit Giorgi açıkça ve herkesin gözü önünde ona öncülük ediyordu ve üzerine gelen o yasa tanımaz putperestleri kendi koluyla kırıyordu; öyle ki o inançsızlar ve bilgisizler dahi Başşehit Giorgi’nin bu mucizesini ikrar edip anlatıyorlardı.»',
    critiqueSource: 'İbnü’l-Esîr (el-Kâmil, Tornberg c. X, s. 398–399) & Şansölye Walter (Bella Antiochena, II.16, s. 114)',
    critiqueAnalysis:
      'Tıpkı 1098 Antakya’da Gesta Francorum’un bozgunu beyaz atlı Aziz Georgios’la açıklaması gibi (Dosya 01), Gürcü kroniğinin A yazma kolu da üç saatlik ani çöküşü göksel öncülükle taçlandırır (Metreveli’nin esas aldığı MQm yazmalarında bu cümlenin bulunmaması da filolojik açıdan dikkat çekicidir). İbnü’l-Esîr ise sahadaki somut askeri mekanizmayı verir: 200 Kıpçak atlısı «eman dileyen sığınmacılar (müste’minûn)» sanılarak İslam saflarının içine kadar girmiş, yakın mesafeden ok yağdırarak ön safları karıştırmış; Şansölye Walter’ın kaydettiği 200 ağır zırhlı Frank şövalyesinin şok hücumu ve Demetre’nin yamaç taarruzu eklenince dar geçitteki ordu kendi izdihamıyla çözülmüştür.',
  },
  {
    id: 'franks-crusade-army-myth',
    badge: 'VAKA 03 · YARDIMCI KONTENJAN İLE «HAÇLI ORDUSU» AYRIMI',
    title: 'Didgori’deki «100–200 Frank Şövalyesi» Bağımsız Bir Haçlı Seferi Ordusu muydu?',
    verdict: 'Sınırlı Müttefik Kontenjanı · Asıl Omurga Gürcü & Kıpçak',
    claimTag: 'BATI MERKEZLİ YORUMLARDAKİ AŞIRI PAY BİÇME ÖZETİ',
    claimSource: 'Kaynak Özeti · Şansölye Walter (Bella Antiochena, II.16.8, s. 114: 200 Frank) & Modern Haçlı Tarihçiliği Tartışması',
    claimQuote:
      'Antakya Şansölyesi Walter’ın anlatımının özeti: Kral David’in elindeki 200 Frank şövalyesini (CC milites Francigenas) ilk darbeyi vurmak üzere en ön safa yerleştirdiği ve zaferin seyrini bu zırhlı hücumun belirlediği vurgulanır; bazı Batılı çalışmalarda da Didgori "bir Haçlı zaferi" gibi sunulur.',
    critiqueSource: 'Urfalı Mateos (§232, TTK 1987, s. 270: «100 kadar» Frank), Kartlis Tskhovreba & Ayşe Beyza Ercan (2023, s. 42, 45–46)',
    critiqueAnalysis:
      'Urfalı Mateos (TTK 1987, s. 270) David’in emri altında «Franklardan 100 kadar asker» bulunduğunu, Şansölye Walter (II.16.8, s. 114) ise 200 Frank şövalyesi yer aldığını yazar; Mateos’un kaydettiği ~60.000 kişilik (40.000 seçme muharip, 15.000 Kıpçak, 5.000 Alan) Gürcistan ordusu içinde bu birlik binde üçlük küçük bir ağır süvari bölüğüdür. Antakya Prinkepsliği ile Kudüs Krallığı, 1119 Tell Afrin felaketinin faili İlgazi’ye karşı ortak düşman bilinciyle IV. David ile diplomatik temas kurmuş ve muhtemelen Konstantinopolis deniz yolu üzerinden bu yardımcı şövalye birliğini göndermiştir; ancak savaşın asıl stratejik yükünü Gürcü kraliyet birlikleri ile Kıpçak süvarileri taşımıştır.',
  },
  {
    id: 'prester-john-bruun-1876',
    badge: 'VAKA 04 · AVRUPA’NIN «RAHIP KRAL İOANNES» (PRESBYTER JOHANNES) EFSANESİ',
    title: 'Haçlıların Doğu’dan Beklediği Kurtarıcı «Presbyter Johannes» Kral IV. David miydi?',
    verdict: 'Philipp Jakob Bruun (1876) Tezi · Tarihçilikte İhtiyatlı Denge',
    claimTag: 'FREİSİNGLİ OTTO (1145) VE BRUUN (1876) GÜRCİSTAN ÖZDEŞLEŞTİRMESİ',
    claimSource:
      'Freisingli Otto, Chronica (VII.33, nşr. A. Hofmeister, MGH 1912, s. 365–366) & Philipp Jakob Bruun (“Die Verwandlungen des Presbyters Johannes”, 1876, s. 279–314)',
    claimQuote:
      'Cebele Piskoposu Hugo’nun 1145’te Papa’ya anlattığı «İran ve Ermenistan’ın ötesinde yaşayan Hristiyan kral ve rahip Presbyter Johannes’in Pers-Med hükümdarlarını üç günlük kanlı savaşta yendiği» kaydını inceleyen Rus tarihçi Philipp Jakob Bruun (1876), bu figürün 1121 Didgori galibi Kral IV. David veya 1123–1124 Ani–Tiflis cephesi başkomutanı (amirspasalar) İvane Orbeliani (Iohannes/İvane) olabileceğini ileri sürmüştür.',
    critiqueSource: 'Modern Batı & Gürcü Tarih Yazımı Kritiği (Ayşe Beyza Ercan, Altın Çağ Dönemi Gürcistan’ının Dâhilî ve Haricî Politikaları, 2023, s. 60–61)',
    critiqueAnalysis:
      'Batı literatüründe Otto’nun 1145 kaydı ağırlıklı olarak Karahitay Gürhan’ı Yeh-lü Ta-shih’in 1141 Katvan Savaşı’nda Selçuklu Sultanı Sencer’i yenmesiyle ilişkilendirilir. Gürcü tarihçiliğinde ise Bruun’un IV. David / İvane Orbeliani tezi "çekici bir kimlik" olarak tartışılmışsa da kesin olarak ne kabul ne de reddedilmiştir: IV. David’in «kaçmaktansa ölmek» yemini ve Didgori zaferi Haçlı dünyasında büyük yankı uyandırmıştır; ancak Gürcistan’ın o dönemde Haçlıların yakından tanıdığı komşu bir Ortodoks krallık olması, "uzak Doğu’daki bilinmeyen Nasturî rahip-kral" tanımıyla tam örtüşmemektedir.',
  },
];

export const didgoriVerifiedFacts = [
  {
    title: '1. Daryal Kapısının Açılması ve Kıpçak Askerî İskânıyla Kurulan Daimî Kraliyet Ordusu',
    sources: 'Kartlis Tskhovreba (Metreveli s. 319–320), Urfalı Mateos (§232, TTK s. 270) & İbnü’l-Esîr (c. X, s. 398)',
    detail:
      'Hem Gürcü, hem Ermeni, hem de İslam kaynakları; IV. David’in 1118’de Kuzey Kafkasya’dan Kıpçak kitlelerini indirip 40.000 seçkin savaşçıdan oluşan feodal beylerden bağımsız bir süvari ordusu kurduğu ve Güney Kafkasya’daki askeri teraziyi bu hamleyle değiştirdiği konusunda tam mutabakat halindedir.',
  },
  {
    title: '2. 12 Ağustos 1121’de Koalisyon Kollarının Birleşemeden Dar Boğazda Üç Saatte Dağılması',
    sources:
      'Kartlis Tskhovreba (s. 324–326), İbnü’l-Ezrak (Amedroz s. 205), İbnü’l-Esîr (s. 398–399), Süryani Mihail (XV.12, c. III, s. 207) & Şansölye Walter (II.16)',
    detail:
      'Beş ayrı dildeki kaynak da Necmeddin İlgazi ve Dübeys b. Sadaka komutasındaki ordunun Tiflis batısındaki tutulan dağ boğazlarında (Didgori) yakalandığını, ön saflardaki sarsıntının dar vadide zincirleme paniğe dönüştüğünü ve İlgazi’nin ağır kayıpla çekildiğini doğrular.',
  },
  {
    title: '3. Ertesi Yıl (1122) Tiflis’in Alınışı ve 1153’te Bizzat Gözlemlenen Tiflis Ahitnamesi',
    sources: 'Kartlis Tskhovreba (Metreveli s. 326) & İbnü’l-Ezrak el-Fârikî (BL Or. 5803, vr. 163a–163b · 548 h. / 1153 Görgü Tanıklığı)',
    detail:
      '1122’de dört asırlık Müslüman Tiflis idaresine son veren IV. David, ilk kuşatma yıkımının üçüncü gününde yürürlüğe koyduğu Tiflis Ahitnamesi (Tiflis Müslümanlarına verilen güvence ve imtiyaz ahitnamesi) ile Müslüman tüccar ve âlimlere vergi ayrıcalığı, ezan-hutbe özgürlüğü ve mahalle/hamam dokunulmazlığı tanımış; Artuklu tarihçisi İbnü’l-Ezrak 31 yıl sonra (1153) Tiflis’te bu nizamın aynen yaşadığını kendi gözleriyle belgelemiştir.',
  },
];

export const davidCommanderProfile = {
  pill: 'HÜKÜMDAR VE REFORMCU DOSYASI',
  name: 'Kral IV. David («Kurucu» / Davit Ağmaşenebeli)',
  subtitle: 'Birleşik Gürcistan Kralı · Bagrationi Hanedanı (1073 – 24 Ocak 1125, Tiflis / Defin: Gelati)',
  highlightBox: {
    leftTitle: 'DAVİT IV',
    leftHtml: 'Bagratlı (Bagrationi) hükümdarı: <em>«Abhazların, Kartvellilerin, Ranların, Kahetlilerin ve Ermenilerin Kralı»</em>',
    operator: '+',
    rightTitle: 'AĞMAŞENEBELİ',
    rightHtml: 'Gürcüce unvan (აღმაშენებელი): <em>«Kurucu, inşa ve ihya edici, ıslahatçı hükümdar»</em>',
  },
  factsHtml: [
    '<strong>Devlet, Kilise ve Ordu Reformu:</strong> 16 yaşında harap bir krallık devraldı; <strong>1103/1104 Ruisi–Urbnisi Kurultayı</strong> ve akıl hocası <strong>Giorgi Çkondideli</strong> ile kiliseyi ve bürokrasiyi merkezîleştirdi, Bizans saray unvanlarını terk etti ve <strong>1118 Kıpçak iskânıyla</strong> feodal beylere muhtaç olmayan daimî orduyu kurdu.',
    '<strong>«İkinci Atina» Gelati ve Entelektüel Kimliği:</strong> Seferlerde bile kitap sandığını yanından ayırmayan, <strong>Gelati ve İkhalto akademilerini</strong> (felsefe, astronomi, retorik) kuran ve bir yüzü Arapça <em>«Melikü’l-Mülûk Dâvûd b. Giyorgî Hüsâmü’l-Mesîh»</em> yazılı sikkeler bastıran çok kültürlü bir devlet adamıydı.',
    '<strong>Vasiyeti ve Gelati Girişindeki Mezarı:</strong> 24 Ocak 1125’te 51–52 yaşında vefat eden IV. David, bizzat kurduğu <strong>Gelati Manastırı’nın giriş kapısına gömülmeyi istedi</strong> ve vasiyeti doğrultusunda oraya defnedildi (oğlu I. Demetre 1139’da Gence’nin ünlü demir kapısını söküp Gelati’ye getirtmiştir).',
  ],
};

export const didgoriStrategicReasons = {
  pill: 'STRATEJİK PERDE ARKASI',
  title: 'IV. David Otuz Yılda Güç Dengesini Nasıl Tersine Çevirdi ve İlgazi Neden Didgori’de Kaybetti?',
  items: [
    {
      num: '01',
      title: '1092 Selçuklu Fetreti ve 1097–1099 I. Haçlı Seferi’nin Açtığı Jeopolitik Pencere',
      text: 'Melikşah sonrası iç savaşlar ve Haçlıların Antakya–Kudüs’ü alması Büyük Selçuklu ordularını Suriye-Mezopotamya hattına kilitledi; IV. David bu boşluğu 1099’da haracı kesip Tiflis çevresindeki kaleleri (Samşvilde, Rustavi, Lori) toplamak için kusursuz kullandı.',
    },
    {
      num: '02',
      title: 'Sıhrî Diplomasi: Vladimir Monomach Baskısındaki Kıpçak Gücünün Güneye Çekilmesi',
      text: 'Kraliçe Guranduht üzerinden kayınpederi Şaragan/Şaruhan oğlu Atrak ile ittifak kuran David, Rus knezlerinin seferleri sonucunda yıpranan Kıpçaklara yurt vererek 40.000 seçkin savaşçıdan oluşan bir ordu kurdu; Urfalı Mateos’un kaydına göre (TTK s. 270) Didgori’de Kıpçak kralının gönderdiği 15.000 cesur ve seçme asker sahaya çıktı.',
    },
    {
      num: '03',
      title: 'Koalisyonun Koordinasyon Çöküşü: Gence ve Duvin Kollarını Beklemeden Boğaza Giriş',
      text: '1119 Tell Afrin zaferinin özgüveniyle hareket eden İlgazi, doğudan gelecek Melik Tuğrul (Gence) ve Togan Arslan (Duvin) kuvvetleriyle Tiflis önünde birleşmeden Trialeti–Manglisi dağ geçitlerine girdi ve sayısal üstünlüğü kendi eliyle yitirdi.',
    },
    {
      num: '04',
      title: 'Niçbisi–Didgori Topografyası: Atlı Okçu Yayılmasını İmkânsız Kılan Dar Vadi Kapanı',
      text: 'Türkmen hafif süvarisinin en büyük silahı olan geniş kanat açma ve sahte ricat manevrası, ormanlık Didgori–Niçbisi yamaçlarında tamamen kilitlendi; geri çıkışlarını ağaçlarla kapatan Gürcü–Kıpçak–Frank hatları ise yukarıdan aşağıya tek vücut halinde yüklendi.',
    },
  ],
};

export const didgoriArmySegments = [
  {
    id: 'georgian-royal-feudal',
    label: 'Kral IV. David’in Ana Muharip Kuvvetleri ve Hükümdar Maiyeti (Monani)',
    shareText: '~%67 (Mateos s. 270: 40.000 Seçme Muharip)',
    percent: 67,
    color: '#d9485f',
    commandNote: 'Kral IV. David (merkez/Niçbisi kolu) ve Veliaht Prens Demetre (yamaç pusu kanadı)',
    detail:
      'Urfalı Mateos’un (TTK 1987, s. 270) Kral David’in başında çıktığı «40.000 seçme muharip asker» olarak kaydettiği ana kuvvettir; Kartlis Tskhovreba’nın (nşr. Metreveli 2008, s. 320) aktardığı krallık birlikleri (Kartli, İmereti, Kaheti–Hereti, Mesheti) ile savaş konusunda eğitilmiş yaklaşık 5.000 kişilik seçkin ve güvenilir hükümdar maiyeti (monani) vurucu çekirdeği oluşturuyordu.',
  },
  {
    id: 'kipchak-cavalry',
    label: 'Kıpçak Seçkin Süvarileri (1118’de Kurulan 40.000 Kişilik Kıpçak Ordusundan)',
    shareText: '~%25 (Mateos s. 270: 15.000 Seçme Kıpçak)',
    percent: 25,
    color: '#38bdf8',
    commandNote: 'Kartlis Tskhovreba’da 1118’de 40.000 seçkin savaşçıdan oluşan ordu; Mateos’ta Kıpçak kralının gönderdiği 15.000 seçme asker',
    detail:
      'Bozkır savaş usulünü Selçuklu Türkmenleri kadar iyi bilen hafif ve orta süvarilerdir. İbnü’l-Esîr’in kaydına göre muharebe başında eman diler gibi İslam saflarına girip içeriden ok yağdırarak ilk paniği başlatan 200 atlı bu birliktendir.',
  },
  {
    id: 'alans-franks',
    label: 'Alan (Oset) Muharipleri ve Ağır Zırhlı Frank Şövalyeleri',
    shareText: '~%8 (Mateos: 5.000 Alan & ~100 Frank · Walter: 200 Frank)',
    percent: 8,
    color: '#d99b4e',
    commandNote: 'Daryal anlaşmasıyla katılan Oset (Alan) müttefikleri ve Antakya/Kudüs bağlantılı Batılı zırhlı şövalyeler',
    detail:
      'Urfalı Mateos (TTK 1987, s. 270) David’in emri altında «Alanlardan 5.000, Franklardan da 100 kadar asker» bulunduğunu (modern Gürcü tarihçiliğinde Alan kontenjanı kimi zaman ~500 tahmin edilir); Şansölye Walter ise (Bella Antiochena, II.16.8, s. 114) ilk şok hücumunda en öne sürülen 200 Frank şövalyesi (CC milites Francigenas) olduğunu kaydeder.',
  },
];

export const didgoriChronicleStages: ChronicleStage[] = [
  {
    id: 'stage-4a-didgori-gorge-1121',
    stageBadge: 'AŞAMA 4A · 12 AĞUSTOS 1121 DİDGORİ MUHAREBESİ (26 CEMÂZİYELEVVEL 515)',
    stageTitle: 'Dar Boğazda Üç Saat: 200 Kıpçak Süvarisinin Hamlesi ve «Mucizevi Zafer» (Dzlevay Sakvirveli)',
    stageLead:
      '12 Ağustos 1121 sabahı Tiflis’in batısındaki Didgori–Manglisi dağ geçidinde yaşanan üç saatlik kırılmayı; sol sütunda İbnü’l-Esîr’in Klasik Arapça satırlarından, sağ sütunda ise IV. David’in çağdaş anonim saray tarihçisinin Klasik Gürcüce kaydından (ve Şansölye Walter’ın Latince tanıklığıyla birlikte) yan yana okuyun.',
    bannerVisual: didgoriHeroVisuals.battleDidgori4A,
    east: {
      pill: 'İSLAM CEPHESİ ANA KAYDI · MUSUL ARŞİVİ',
      date: '514 [515] h. Kaydı · el-Kâmil fi’t-Târîh (Tornberg c. X, s. 398–399)',
      titleHtml: 'İzzeddin İbnü’l-Esîr · <em>el-Kâmil fi’t-Târîh</em>',
      authorDesc:
        'Gürcü–Kıpçak ittifakını, 30.000 kişilik İslam ordusunu ve muharebenin başında 200 Kıpçak atlısının yarattığı taktik kırılmayı aktaran temel İslam vekâyinâmesi (Klasik Arapça aslından doğrudan çeviri; nşr. C. J. Tornberg, Leiden 1864, c. X, s. 398–399; Dâr Sâdır, Beyrut 1966, c. X, s. 567–568; krş. çev. A. Özaydın, İstanbul 1987, c. X, s. 450).',
      origLang: 'ar',
      origScript:
        '«فِي هَذِهِ السَّنَةِ خَرَجَ الكُرْجُ وَهُمُ الجُرْزُ إِلَى بِلَادِ الإِسْلَامِ [...] خَرَجُوا وَمَعَهُمْ قِفْجَاقُ وَغَيْرُهُمْ مِنَ الأُمَمِ المُجَاوِرَةِ لَهُمْ، فَتَكَاتَبَ الأُمَرَاءُ المُجَاوِرُونَ لِبِلَادِهِمْ وَاجْتَمَعُوا، مِنْهُمُ الأَمِيرُ إِيلْغَازِي وَدُبَيْسُ بْنُ صَدَقَةَ — وَكَانَ عِنْدَهُ — وَالمَلِكُ طُغْرُلُ بْنُ مُحَمَّدٍ وَأَتَابِكُهُ كُنْتُغْدِي [...] فَلَمَّا قَارَبُوا تَفْلِيسَ، وَكَانَ المُسْلِمُونَ فِي عَسْكَرٍ كَثِيرٍ يَبْلُغُونَ ثَلَاثِينَ أَلْفًا، فَالْتَقَوْا وَاصْطَفَّ الطَّائِفَتَانِ لِلْقِتَالِ، فَخَرَجَ مِنَ القِفْجَاقِ مِائَتَا رَجُلٍ، فَظَنَّ المُسْلِمُونَ أَنَّهُمْ مُسْتَأْمِنُونَ فَلَمْ يَحْتَرِزُوا مِنْهُمْ، وَدَخَلُوا بَيْنَهُمْ وَرَمَوْا بِالنُّشَّابِ، فَاضْطَرَبَ صَفُّ المُسْلِمِينَ، فَظَنَّ مَنْ بَعُدَ أَنَّهَا هَزِيمَةٌ فَانْهَزَمُوا، وَتَبِعَ النَّاسُ بَعْضُهُمْ بَعْضًا مُنْهَزِمِينَ، وَلِشِدَّةِ الزِّحَامِ صَدَمَ بَعْضُهُمْ بَعْضًا فَقُتِلَ مِنْهُمْ عَالَمٌ عَظِيمٌ، وَتَبِعَهُمُ الكُفَّارُ عَشَرَةَ فَرَاسِخَ يَقْتُلُونَ وَيَأْسِرُونَ، فَقُتِلَ أَكْثَرُهُمْ وَأُسِرُوا أَرْبَعَةَ آلَافِ رَجُلٍ، وَنَجَا المَلِكُ طُغْرُلُ وَإِيلْغَازِي وَدُبَيْسٌ.»',
      translationParagraphsHtml: [
        '«Bu yılda Gürcüler [<em>el-Kurc</em>] —ki onlar <em>el-Curz</em>’dur— İslam beldelerine çıktılar [...] yanlarında <strong>Kıpçaklar</strong> ve kendilerine komşu diğer kavimler olduğu halde harekete geçtiler. Bunun üzerine beldelerine komşu emîrler mektuplaşıp toplandılar: Aralarında <strong>Emîr İlgazi</strong>, yanında bulunan <strong>Dübeys b. Sadaka</strong>, <strong>Melik Tuğrul b. Muhammed</strong> ve atabeyi <strong>Kündoğdu [Gündoğdu]</strong> vardı. [...] Tiflis’e yaklaştıklarında Müslümanlar <mark class="hl-east">otuz bin kişiye ulaşan kalabalık bir ordu</mark> halindeydiler.»',
        '«İki taraf karşılaşıp savaş için saf tuttuğunda, <mark class="hl-east">Kıpçaklardan iki yüz adam ileri çıktı; Müslümanlar bunların eman dileyen sığınmacılar [müste’minûn] olduğunu sanarak onlardan sakınmadılar.</mark> Onlar ise Müslümanların arasına girip <strong>ok yağdırmaya başladılar</strong>; bunun üzerine Müslümanların safı karıştı. Uzakta [geride] bulunanlar bunun bir bozgun olduğunu sanıp kaçtılar; insanlar bozgun halinde birbirinin peşine düştü ve <mark class="hl-east">izdihamın şiddetinden birbirlerine çarparak ezildiler</mark>, içlerinden pek çok kişi öldürüldü. [...] Onları <strong>on fersah</strong> boyunca öldürerek ve esir alarak takip ettiler; çoğunu öldürdüler, <strong>dört bin kişiyi esir aldılar</strong>; Melik Tuğrul, İlgazi ve Dübeys ise kurtuldu.»',
      ],
    },
    west: {
      pill: 'GÜRCÜ KRALİYET KRONİĞİ · ÇAĞDAŞ KAYIT',
      date: '12 Ağustos 1121 · Kartlis Tskhovreba (nşr. R. Metreveli 2008, s. 324, 326)',
      titleHtml: 'Anonim Saray Tarihçisi · <em>Krallar Kralı David’in Hayatı</em>',
      authorDesc:
        'IV. David’in yakın çevresinden 1120’lerde Klasik Gürcüce ile yazan çağdaş müellif (Klasik Gürcüce aslından çeviri; nşr. Roin Metreveli, Kartlis Tskhovreba, Tiflis: Artanuci 2008, s. 324, 326; krş. Gürcistan Tarihi, C. III/A, çev. M.-F. Brosset – H. D. Andreasyan, yay. haz. E. Merçil, TTK, Ankara 2003, s. 323–324; Şansölye Walter, Bella Antiochena, II.16, nşr. H. Hagenmeyer 1896, s. 113–115; çev. Asbridge & Edgington 1999, s. 168–171).',
      origLang: 'ka',
      origScript:
        '«მაშინ სულტანმან მოუწოდა არაბეთისა მეფესა დურბეზს სადაყას ძესა და მოსცა ძე თჳსი მალიქი და ყოველი ძალი მისი; და აჩინა სპასალარად ელღაზი, ძე არდუხისი, კაცი დაჰმანი და მრავალ-ღონე; და უბრძანა თურქმანობასა, სადაღაცა ვინ იყო, დამასკოჲთ და ჰალაბითგან ამოღმართ ყოველსა მჴედრობად შემძლებელსა [...] შეიმტკიცნეს სიმრავლითა, ვითარცა ქჳშაჲ ზღჳსაჲ, რომელთა ვერ იტევდა ქუეყანაჲ და აგჳსტოსსა [ა]თორმეტსა მოვიდეს თრიალეთს, მანგლის[ს] და დიდგორთა, და თჳთ ფერჴთა ზედა ვერ ეტეოდეს ამათ ადგილთა. [...] ხოლო მეფემან დავით, უშიშმან და ყოვლად უძრავმან გულითა [...] პირველსავე ომსა იოტა ბანაკი მათი [...] ხოლო მეფისა დავითისი ესეოდენთა მიმართ წინა-განწყობაჲ სამ ჟამადმდე იყო, და ვერცა პირველსა კუეთებასა შეუძლეს წინა-დადგრომად.»',
      translationParagraphsHtml: [
        '«O zaman Sultan, Arabistan’ın kralı <strong>Sadaka oğlu Durbez’i (Dübeys)</strong> çağırdı; kendi oğlu Malik’i ve bütün kuvvetini ona verdi. <strong>Artuk oğlu İlgazi’yi</strong> —çok çareler bilen, becerikli bir adamdı— <em>spasalar</em> (başkomutan) tayin etti ve Şam ile Halep’ten yukarıya doğru, nerede olurlarsa olsunlar, atlı hizmetine elverişli bütün Türkmenlere emir verdi. [...] Denizin kumu gibi bir kalabalıkla güçlendiler; yeryüzü onları sığdıramıyordu. <mark class="hl-west">Ağustosun on ikisinde Trialeti’ye, Manglisi’ye ve Didgori’ye geldiler;</mark> bu yerlerde ayakta durmaya bile yer bulamıyorlardı. [...]»',
        '«Korkusuz ve yüreği hiçbir şekilde sarsılmayan Kral David ise [...] daha ilk muharebede onların ordugâhını [dağıttı]. [...] <mark class="hl-west">Kral David’in bunca kişiye karşı saf tutuşu üç saate kadar sürdü; ilk hamleye bile karşı duramadılar.</mark>» <em>(Çeviri ve Paralel Kaynak Notu: Tenkitli Gürcüce metindeki «სამ ჟამადმდე» [üç saate kadar] ifadesi, Brosset kolundan çevrilen Gürcistan Tarihi [C. III/A, TTK 2003, s. 324] baskısında «üç defa çarpıştı» şeklinde yer alır. Paralel Latince kayıt — Şansölye Walter, Bella Antiochena, II.16, s. 113–114: David’in «kaçmak istesek bile kaçamayalım diye girdiğimiz bu vadinin açık girişlerini yoğun ağaç yığınlarıyla tıkayalım [densissimis lignorum struibus constipemus]» diyerek boğazı kapattığı ve başından yaralanan [in capite uulneratus] İlgazi’nin Dübeys refakatinde güçlükle çekildiği kaydedilir.)</em>',
      ],
    },
    synthesisBridge: {
      title: 'Çapraz Okuma Sentezi: Neden Üç Saatte Tam Bir Kırılma Yaşandı?',
      bodyHtml:
        'Üç kaynağın parçaları birleştirildiğinde askeri tablo berraklaşır: <strong>İbnü’l-Ezrak</strong> koalisyonun Gence ve Duvin kolları yetişmeden Tiflis’e yarım günlük dağ geçidine girdiğini; <strong>Şansölye Walter</strong> IV. David’in Niçbisi vadisi çıkışını ağaç yığınlarıyla kapatıp yamaçlara yerleştiğini; <strong>İbnü’l-Esîr</strong> ise <strong>200 Kıpçak süvarisinin</strong> safların içine sızarak başlattığı ok yağmurunun dar boğazda gerideki birliklerce "bozgun" sanılıp ölümcül bir izdihama dönüştüğünü belgeler. <strong>Kartlis Tskhovreba</strong>’nın kaydettiği "üç saate kadar süren saf tutuş ve ilk hamlede çözülme", tam olarak bu topografik ve psikolojik kapanın sonucudur.',
    },
  },
  {
    id: 'stage-4b-tbilisi-1122-charter',
    stageBadge: 'AŞAMA 4B · ERTESİ YIL (1122) TİFLİS’İN ELE GEÇİRİLMESİ VE TİFLİS AHİTNAMESİ',
    stageTitle: 'Dört Asırlık Emirlikten Kraliyet İkametgâhına: 1122 Tiflis Ahitnamesi ve İbnü’l-Ezrak’ın 1153 Görgü Tanıklığı',
    stageLead:
      'Didgori Zaferi’nden ayrı olarak ertesi yıl (1122) gerçekleşen Tiflis’in zaptı, Ortaçağ Kafkasya tarihinin en çarpıcı belge eşleşmelerinden birini sunar: Gürcü kroniği şehrin «ebedî hazine ve ikametgâh/mesken» oluşunu ve 1123 Şirvan meydan okumasını anlatırken, 1153’te Tiflis’te bizzat bulunan Artuklu tarihçisi İbnü’l-Ezrak el-Fârikî, IV. David’in Tiflis Müslümanlarına verdiği güvence ve imtiyaz ahitnamesinin (Tiflis Ahitnamesi) tüm maddelerini kaydeder.',
    bannerVisual: didgoriHeroVisuals.tbilisiCharter4B,
    east: {
      pill: 'MÜSLÜMAN GÖRGÜ TANIĞI · 1153 TİFLİS GÖZLEMİ',
      date: '515/516 h. [1122] & 548 h. [1153] · Târîhu Meyyâfârikîn (Or. 5803, vr. 163a–163b)',
      titleHtml: 'İbnü’l-Ezrak el-Fârikî · <em>Târîhu Meyyâfârikîn ve Âmid</em>',
      authorDesc:
        '548 h. / 1153–1154 yılında Kral I. Demetre’nin hizmetinde bizzat Tiflis’te bulunan Diyarbakır–Silvanlı Müslüman tarihçi (Klasik Arapça aslından doğrudan çeviri; BL MS Or. 5803, vr. 163a–163b; nşr. H. F. Amedroz 1908, s. 206, dn. 1; krş. V. Minorsky, BSOAS 13/1, 1949, s. 33–34 & C. Hillenbrand 1990, s. 41–43).',
      origLang: 'ar',
      origScript:
        '«رَحَلَ مَلِكُ الأَبْخَازِ بِالغَنَائِمِ وَالأَسْرَى وَنَزَلَ عَلَى تَفْلِيسَ وَحَاصَرَهَا مُدَّةً، ثُمَّ هَدَمَ سُورَهَا مِنْ قِبَلِ الغَرْبِيِّ وَدَخَلَهَا بِالسَّيْفِ فَأَحْرَقَهَا وَنَهَبَهَا، وَبَعْدَ ثَلَاثَةِ أَيَّامٍ أَمَّنَ أَهْلَهَا وَطَيَّبَ قُلُوبَهُمْ وَوَعَدَهُمْ بِالجَمِيلِ، وَأَسْقَطَ عَنْهُمْ تِلْكَ السَّنَةَ الأَثْقَالَ وَالمُؤَنَ وَالأَقْسَاطَ وَالخَرَاجَ، وَشَرَطَ لِلْمُسْلِمِينَ كُلَّ مَا أَرَادُوهُ مِنَ الشَّرْطِ الَّذِي هُوَ الآنَ بَاقٍ بِهَا: أَنَّهُ لَا يَعْبُرُ إِلَى جَانِبِ المُسْلِمِينَ بِالمَدِينَةِ خِنْزِيرٌ وَلَا يُذْبَحُ بِهَا وَلَا فِي سُوقِهَا [...] وَنَادَى فِي البَلَدِ أَنَّ مَنْ آذَى مُسْلِمًا فَقَدْ أُهْدِرَ دَمُهُ، وَشَرَطَ لَهُمُ الأَذَانَ وَالصَّلَاةَ وَالقِرَاءَةَ ظَاهِرًا، وَأَنْ يُخْطَبَ يَوْمَ الجُمُعَةِ وَيُصَلَّى وَيُدْعَى لِلْخَلِيفَةِ وَالسُّلْطَانِ وَلَا يُدْعَى لِغَيْرِهِمَا عَلَى المِنْبَرِ، وَشَرَطَ أَنَّ حَمَّامَ إِسْمَاعِيلَ بِتَفْلِيسَ لَا يَدْخُلُهَا كُرْجِيٌّ وَلَا أَرْمَنِيٌّ وَلَا يَهُودِيٌّ، وَوَظَّفَ خِدْمَةَ الكُرْجِيِّ فِي السَّنَةِ خَمْسَةَ دَنَانِيرَ، وَخِدْمَةَ اليَهُودِيِّ أَرْبَعَةَ دَنَانِيرَ، وَخِدْمَةَ المُسْلِمِ ثَلَاثَةَ دَنَانِيرَ. [...] وَلَقَدْ رَأَيْتُ هَذِهِ الشُّرُوطَ كُلَّهَا لَمَّا دَخَلْتُ إِلَى تَفْلِيسَ فِي سَنَةِ ٥٤٨ [...] وَلَقَدْ كُنْتُ أَرَى لِاحْتِرَامِهِ لِلْمُسْلِمِينَ مَا لَوْ أَنَّهُمْ بِبَغْدَادَ مَا احْتُرِمُوا تِلْكَ الحُرْمَةَ.»',
      translationParagraphsHtml: [
        '«Abhaz [ve Gürcü] Kralı [IV. David] Tiflis önüne inip bir süre kuşattı; sonra <strong>batı yönünden surunu yıkarak</strong> kılıçla girdi, şehri yakıp yağmaladı. <mark class="hl-east">Fakat üç gün sonra halkına emân verdi, gönüllerini hoş tuttu ve onlara iyilik vaat etti;</mark> o yıl onlardan bütün ağır yükümlülükleri, iaşe vergilerini, taksitleri ve haracı kaldırdı. Müslümanlara bugün dahi yürürlükte olan istedikleri her şartı tanıdı: <mark class="hl-east">Şehrin Müslüman yakasına domuz geçirilmeyecek, orada ve çarşısında kesilmeyecek</mark> [...] Ezanın, namazın ve [Kur’an] kıraatinin açıktan icrasını; Cuma günü hutbe okunup minberde Halife ve Sultan adına dua edilmesini; Tiflis’teki <strong>İsmâil Hamamı’na</strong> hiçbir Gürcü, Ermeni ve Yahudi’nin girmemesini şart bağladı ve yıllık vergiyi [<em>hidme</em>] <mark class="hl-east">Gürcü için beş dinar, Yahudi için dört dinar, Müslüman için ise üç dinar</mark> olarak belirledi.»',
        '«<strong>[548 h. / 1153–1154 Görgü Tanıklığı]:</strong> Ben 548 yılında Tiflis’e girdiğimde bütün bu şartların yürürlükte olduğunu bizzat gördüm. Hizmetinde bulunduğum Abhaz Kralı <strong>Demetre</strong>’nin bir Cuma günü camiye gelip hatibin karşısındaki sekide oturduğunu, hutbenin tamamını dinlediğini ve çıkarken cami için <strong>200 kızıl altın dinar</strong> bağışladığını gördüm [...] <mark class="hl-east">Müslümanlara gösterilen öyle bir hürmet görüyordum ki, Bağdat’ta olsalar bu kadar hürmet görmezlerdi!</mark>»',
      ],
    },
    west: {
      pill: 'GÜRCÜ KRALİYET KRONİĞİ · 1122 TİFLİS & 1123 ŞİRVAN',
      date: '1122 & 1123 · Kartlis Tskhovreba (nşr. R. Metreveli 2008, s. 326–327 · TTK 2003, s. 324)',
      titleHtml: 'Anonim Saray Tarihçisi · <em>Krallar Kralı David’in Hayatı</em>',
      authorDesc:
        '1122’de Tiflis’in alınışını ve hemen ertesi yıl (1123) Irak Selçuklu Sultanı Mahmud’un Şirvan’dan gönderdiği mektubu aktaran çağdaş Gürcü kroniği (Klasik Gürcüce aslından çeviri; nşr. Roin Metreveli, Tiflis 2008, s. 326–327; krş. Gürcistan Tarihi, C. III/A, çev. M.-F. Brosset – H. D. Andreasyan, yay. haz. E. Merçil, TTK, Ankara 2003, s. 324).',
      origLang: 'ka',
      origScript:
        '«მეორესა წელსა აღიღო მეფემან ქალაქი ტფილისი, პირველსავე ომსა, ოთხას წელ ქონებული სპარსთაჲ და დაუმკჳდრა შვილთა თჳსთა საჭურჭლედ და სახლად თჳსად საუკუნოდ. მეორესა წელსა მოვიდა სულტანი შარვანს, შეიპყრა შარვანშა, აღიღო შამახია, მოგზავნა მოციქული მეფისა წინაშე და ეყუედრა წიგნითა, ვითარმედ: "შენ ტყეთა მეფე ხარ და ვეროდეს გამოხუალ ველთა; მე ესერა შარვანშა შევიპყარ და ხარაჯასა ჩემსა ვითხოვ; შენ თუ გენებოს, ძღუენი ჯეროვანი გამოგზავნე და თქუენ[თა] სამალავთაჲთ გამოსრულმან მნახე". ხოლო ესმა რაჲ ესე მეფესა, მსწრაფლ ჴმა-უყო ყოველთა სპათა თჳსთა [...] ყივჩაყნი ოდენ აღთუალულ იყვნეს მაშინ და იპოვა შემბმელი კაცი ორმეოცდაათი ათასი.»',
      translationParagraphsHtml: [
        '«<mark class="hl-west">Ertesi yıl [1122] Kral, dört yüz yıldır İranlıların [Müslüman emîrlerin] elinde bulunan Tiflis şehrini ilk hücumda aldı ve onu evlatlarına ebedî hazine ve ikametgâh/mesken olarak miras bıraktı.</mark>» <em>(Kaynak Notu: İbnü’l-Esîr [c. X, s. 399] ve Urfalı Mateos [TTK 1987, s. 270] kuşatmanın ilk üç günündeki sert direnişi ve yağma/cezalandırmayı kaydederken, Gürcü kroniği Tiflis’in kraliyet hazinesi ve ikametgâhı oluşunu vurgular.)</em>',
        '«Ertesi yıl [1123] Sultan [Mahmud] Şirvan’a geldi, Şirvanşah’ı yakaladı, Şemahı’yı ele geçirdi ve Kral’ın huzuruna elçi gönderip mektupla sitem ederek şöyle dedi: <mark class="hl-west">"Ormanlar kralısın ve asla ovalara inmezsin; işte ben Şirvanşah’ı yakaladım ve haracımı talep ediyorum;</mark> dilersen uygun hediyeler gönder ve sığınaklarınızdan çıkıp beni görmeye gel!" Kral bunu işitir işitmez bütün askerlerini derhal çağırdı [...] yalnızca Kıpçaklar sayıldığında savaşa çıkabilecek <strong>elli bin savaşçı</strong> bulundu [ve üzerine yürüyünce Sultan karargâh kurduğu ovaları terk edip Şemahı’ya çekilerek geceleyin ülkesine döndü].» <em>(Türkçe Çeviri Karşılaştırması: Metreveli’nin MQm nüshalarına dayalı metnindeki «ხარაჯასა ჩემსა ვითხოვ... თქუენ[თა] სამალავთაჲთ გამოსრულმან მნახე» ibaresi, Brosset/A kolunu izleyen Gürcistan Tarihi [C. III/A, TTK 2003, s. 324] çevirisinde «"Ormanlar kıralısın ve asla ovalara inmezsin. İşte ben Şirvan-şah’ı yakaladım ve kendisinden haraç talep ederim. Onu istiyorsan bana uygun hediyeler gönder, değilse derhal beni görmeğe gel"» şeklinde aktarılmıştır.)</em>',
      ],
    },
    ransomTariffBox: {
      badge: '1122 TİFLİS AHİTNAMESİ VE VERGİ NİZAMI (İBNÜ’L-EZRAK KAYDI)',
      title: 'Kral IV. David’in Tiflis Müslümanlarına Tanıdığı Güvence ve İmtiyaz Ahitnamesi',
      lead: 'İbnü’l-Ezrak el-Fârikî’nin Târîhu Meyyâfârikîn ve Âmid’de (BL Or. 5803, vr. 163a–163b) maddeler halinde kaydettiği ve 1153’te bizzat yürürlükte gördüğü Tiflis Ahitnamesi hükümleri:',
      items: [
        {
          label: 'Kademeli Yıllık Vergi (Hidme)',
          value: 'Gürcü 5 · Yahudi 4 · Müslüman 3 Dinar',
          note: 'İpek Yolu ve Arran–İran ticaret ağını elinde tutan Müslüman tüccarların şehri terk etmemesi için en düşük vergi dilimi Müslüman ahaliye uygulandı',
        },
        {
          label: 'İbadet, Ezan & Cuma Hutbesi',
          value: 'Açık Ezan + Halife & Sultan Hutbesi',
          note: 'Hristiyan krallık merkezinde ezan ve Kur’an kıraati serbest bırakıldı; Cuma minberinde Abbâsî Halifesi ve Selçuklu Sultanı adına dua edilmesi güvenceye alındı',
        },
        {
          label: 'Mahalle & Hamam Dokunulmazlığı',
          value: 'Domuz Yasağı & İsmâil Hamamı Şartı',
          note: 'Müslüman mahallesine ve çarşısına domuz sokulması/kesilmesi yasaklandı; Tiflis’teki İsmâil Hamamı yalnızca Müslümanların kullanımına tahsis edildi',
        },
        {
          label: 'İki Dilli Sikke & İlmiye İkramı',
          value: 'Arapça Sikke + Âlim/Sûfî İmtiyazı',
          note: 'Ticari süreklilik için üzerinde Arapça unvanlar bulunan sikkeler basıldı; âlimlere ve sûfîlere vakıf/konak ikramları sağlandı',
        },
      ],
    },
    synthesisBridge: {
      title: 'Tarihsel Kırılma: Kuşatma Şiddetinden Tiflis Ahitnamesi’ne',
      bodyHtml:
        'Çapraz kaynak okuması burada tek boyutlu "tam hoşgörü" veya "salt yıkım" anlatılarının ikisini de aşar: 1122’de Tiflis batı surları yıkılarak alındığında ilk üç gün sert bir kuşatma şiddeti yaşanmış (<em>İbnü’l-Esîr, Mateos, Vardan</em>); ancak <strong>üçüncü günün sonunda IV. David</strong> Tiflis’i tüm Kafkasya’nın ticari kalbi yapacak <strong>Tiflis Ahitnamesi</strong>’ni (Müslüman ahaliye verilen güvence ve imtiyaz ahitnamesini) yürürlüğe koymuştur. Bu belgeyi en parlak cümlelerle aktaran kişinin <strong>Artuklu tarihçisi İbnü’l-Ezrak el-Fârikî</strong> olması, kanıtın tarihsel değerini eşsiz kılar.',
    },
  },
];

export const didgoriActorFates: ActorFate[] = [
  {
    name: 'Kral IV. David (Davit Ağmaşenebeli)',
    role: 'Gürcistan Kralı · Reformların, 1121 Didgori Zaferi’nin ve 1122 Tiflis Ahitnamesi’nin Mimarı',
    stance: 'loyal',
    badgeText: 'GELATİ GİRİŞİNDEKİ MEZAR VASİYETİ VE ALTIN ÇAĞ MİRASI',
    calculation1098:
      '1099’da Selçuklu haracını kesti, 1103/1104 Ruisi-Urbnisi ile kiliseyi ıslah etti, 1118’de Kıpçakları indirip daimî orduyu kurdu; 12 Ağustos 1121 Didgori Zaferi’nin ardından 1122’de Tiflis’i ve 1124’te Ani’yi krallığa kattı.',
    historicalPayback:
      '1125 baharı için yeni seferler planlarken 24 Ocak 1125’te Tiflis’te vefat etti; kurduğu Gelati Manastırı’nın giriş kapısına gömülmeyi istedi ve vasiyeti doğrultusunda oraya defnedildi. Ardında Gürcistan’ın 1220’lere dek sürecek «Altın Çağ» (Okros Hana) temelini bıraktı.',
    endDate: '24 Ocak 1125 · Tiflis / Gelati (51–52 yaşında)',
  },
  {
    name: 'Giorgi Çkondideli (Mtsignobartukhutsesi)',
    role: 'Başvezir ve Çkondidi Başpiskoposu · Merkezî Devlet ve Kıpçak Hamlesinin Başmimarı',
    stance: 'loyal',
    badgeText: 'DİDGORİ’Yİ GÖREMEDEN OSET (ALAN) SEFERİNDE VEFAT',
    calculation1098:
      'Gençliğinden itibaren IV. David’in akıl hocası oldu; 1103/1104 reformuyla hem sivil bürokrasiyi hem kiliseyi yönetti, 1110 Samşvilde ve 1115 Rustavi fetihlerini bizzat idare etti ve 1118’de Kıpçakları getirmek üzere Kral’la Daryal Geçidi’ni aştı.',
    historicalPayback:
      'Kendi elleriyle hazırladığı büyük ordunun 1121 Didgori zaferini göremeden, Ekim/Kasım 1118’de Oset (Alan) seferindeyken hayatını kaybetti. IV. David onun naaşını yeni inşa edilen Gelati Manastırı’na naklettirip bir baba gibi 40 gün siyahlar giyerek yas tuttu.',
    endDate: 'Sonbahar 1118 · Oset (Alan) Seferi / Defin: Gelati Manastırı',
  },
  {
    name: 'Şaragan/Şaruhan Oğlu Atrak (Otrok)',
    role: 'Kıpçak Başbuğu ve IV. David’in Kayınpederi · 40.000 Seçkin Savaşçının Lideri',
    stance: 'loyal',
    badgeText: 'MONOMACH ÖLÜNCE DON BOZKIRINA DÖNÜŞ DESTANI',
    calculation1098:
      'Kiev Knezi Vladimir Monomach’ın seferleri sonucunda Kuzey Kafkasya’ya çekildi; kızı Kraliçe Guranduht üzerinden damadı IV. David’in davetini kabul edip 1118’de Daryal Geçidi’nden Gürcistan’a inerek Didgori dengesini değiştirdi.',
    historicalPayback:
      'Rus İpatyev Kroniği’ndeki (PSRL, c. II, süt. 716–717; krş. Peter B. Golden 1984, s. 57–63) meşhur anlatıya göre, rakibi Vladimir Monomach 1125’te ölünce kardeşi Sırçan Han’ın gönderdiği ozan (Orev) bozkırın pelin otunu koklatarak Atrak’ı Don bozkırlarına geri çağırdı; Atrak bozkıra döndüyse de Kıpçakların büyük kısmı Gürcistan’da kalıp devlet kademelerinde yükseldi.',
    endDate: '1125 Sonrası · Gürcistan’dan Don Bozkırına Dönüş',
  },
  {
    name: 'Necmeddin İlgazi b. Artuk',
    role: 'Mardin–Halep–Meyyâfârikîn Artuklu Hükümdarı · 1121 Koalisyon Komutanı',
    stance: 'betrayer',
    badgeText: 'BAŞ YARASIYLA KURTULUŞ VE 15 AY SONRA VEFAT',
    calculation1098:
      '1119 Tell Afrin’de Antakya Haçlı ordusunu imha etmenin özgüveniyle Sultan Mahmud’un görevlendirmesi üzerine Kafkasya seferinin komutasını üstlendi; ancak Gence Meliki Tuğrul ve Togan Arslan kollarını beklemeden dar Trialeti–Didgori boğazına girdi.',
    historicalPayback:
      '12 Ağustos 1121’de başından yaralanarak damadı Dübeys’le birlikte az sayıda atlıyla kurtulabildi. Ertesi yıl tekrar Suriye’de Haçlılara karşı sefere çıktıysa da hastalandı ve Kasım 1122’de (Ramazan 516) Meyyâfârikîn yakınlarında vefat etti; kale emniyeti için naaşı geceleyin at üstünde dik tutularak şehre sokuldu.',
    endDate: 'Kasım 1122 (Ramazan 516) · Meyyâfârikîn (Silvan)',
  },
  {
    name: 'Sadaka Oğlu Dübeys (Nûrüddevle Dübeys II)',
    role: 'Hille Mezyedî Arap Emîri ve İlgazi’nin Damadı · Koalisyonun Arap Süvari Lideri',
    stance: 'betrayer',
    badgeText: 'HALİFE VE SULTANLARLA ÇATIŞMA · MERÂGA’DA SUİKAST',
    calculation1098:
      'İbnü’l-Adîm’in Zübdetü’l-Haleb’de (nşr. S. ed-Dehhân, c. II, s. 201–206; çev. A. Sevim, TTK 2014, s. 149–151) kaydettiği üzere kayınpederi İlgazi’ye 100.000 dinar ve Antakya için askeri destek vaat ederek Halep’i devralma hesabıyla 1121 Gürcistan seferine katıldı; Didgori bozgununda yağmalanan zengin çadır ordugâhını bırakıp İlgazi ile birlikte çekildi.',
    historicalPayback:
      'Didgori yenilgisi yüzünden Halep anlaşması suya düştü. Irak’a döndükten sonra Abbâsî Halifesi Müsterşid-Billâh ile kanlı çatışmalara girdi, bir ara Haçlılarla bile Halep önünde iş birliği yaptı (Urfalı Mateos, §245, TTK s. 281); nihayet Eylül 1135’te Merâga önünde Irak Selçuklu Sultanı Mesud’un adamlarınca suikastla öldürüldü.',
    endDate: 'Eylül 1135 · Merâga / Tebriz',
  },
  {
    name: 'Kral I. Demetre & Amirspasalar İvane Orbeliani',
    role: 'Didgori’nin Yamaç Komutanı Veliaht Prens ve 1124 Ani Cephesi Başkomutanı',
    stance: 'loyal',
    badgeText: 'GENCE KAPISI GANİMETİ, CAMİ İKRAMI VE İÇ REKABET',
    calculation1098:
      'Demetre 1117 Şirvan seferinde ve 12 Ağustos 1121 Didgori’de yan kanat hücumunu yönetti; Orbeliani ailesi (Abulet ve İvane) ise Samşvilde’den 1124 Ani’nin alınışına kadar Gürcü ordusunun başkomutanlığını (amirspasalar) üstlendi.',
    historicalPayback:
      '1125’te tahta çıkan I. Demetre babasının Tiflis Ahitnamesi’ni korudu (1153’te İbnü’l-Ezrak onun Cuma hutbesini dinleyip camiye 200 altın bağışladığını gördü) ve 1139 depreminden sonra Gence’nin demir kapısını Gelati’ye getirdi; 1155’te keşiş olup «Damiane» adıyla ünlü «Sen Üzüm Bağısın» (Şen Har Venahi) ilahisini yazdı.',
    endDate: '1156 · Geguti / Defin: Gelati Manastırı',
  },
];

export const post1121Fronts = [
  {
    id: 'tbilisi-silk-road-charter',
    tabTitle: '1122 Tiflis & Tiflis Ahitnamesi',
    period: '1122 – 1220 (Kraliyet İkametgâhı ve Ticari Merkez)',
    summary:
      '645’te Habîb b. Mesleme’den itibaren yaklaşık dört asır Müslüman valiler, Ca‘ferî Emirliği ve şehir reisleri şûrasınca yönetilen Tiflis’in 1122’de alınmasıyla Birleşik Gürcistan Krallığı’nın merkezi Kutaisi’den Tiflis’e taşındı. IV. David’in Müslümanlara 3 dinar (Yahudilere 4, Gürcülere 5 dinar) vergi tarifesi, ezan/hutbe serbestiyeti ve İsmâil Hamamı güvencesi getiren Tiflis Ahitnamesi sayesinde Tiflis; Tebriz, Gence, Şirvan ve Erzurum kervanlarının en güvenli kavşağı haline geldi.',
    keyFact:
      'Artuklu tarihçisi İbnü’l-Ezrak el-Fârikî, 1153’te Tiflis’te Müslüman âlim ve tüccarlara gösterilen saygıyı bizzat görüp «Bağdat’ta bile bu kadar hürmet görmezlerdi» cümlesiyle kaydetmiştir.',
  },
  {
    id: 'shirvan-ani-expansion-1123-1124',
    tabTitle: '1123 Şirvan & 1124 Ani Harekâtları',
    period: '1123 – Ağustos 1124 («İki Deniz Arası» Kafkasya Sınırı)',
    summary:
      '1123’te Irak Selçuklu Sultanı Mahmud Şemahı’ya girip IV. David’e «Ormanlar kralısın ve asla ovalara inmezsin!» diye meydan okuduğunda, David 50.000 Kıpçak savaşçının yer aldığı ordusuyla yürüyüp Arran Atabegi Aksungur’u bozguna uğrattı ve Şirvan’ı nüfuzuna aldı. Ağustos 1124’te ise Şeddâdî Emîri Ebü’l-Esvâr Şâvur’un 60.000 dinara Saltuklulara satmak istediği Ani şehri, Ermeni ahalinin davetiyle alınarak Abulet ile İvane Orbeliani idaresine verildi (Urfalı Mateos, §243, TTK s. 279–280; Müverrih Vardan, s. 195–196).',
    keyFact:
      '1064’te Sultan Alp Arslan’ın fethettiği Ani’nin 60 yıl sonra (1124) IV. David’e geçmesiyle Gürcü–Selçuklu güç dengesi Kura–Aras havzasında yeni bir aşamaya girdi.',
  },
  {
    id: 'gelati-ikhalto-golden-age',
    tabTitle: 'Gelati («İkinci Atina») & Okros Hana',
    period: '1106 – 1213 (Gürcistan’ın Kültürel «Altın Çağı»)',
    summary:
      'IV. David askeri zaferlerini kalıcı bir entelektüel rönesansla birleştirdi: Kutaisi yakınındaki Gelati Manastırı’nda («İkinci Kudüs ve İkinci Atina») ve Doğu Gürcistan’daki İkhalto’da felsefe, astronomi (gözlemevi), matematik ve retorik okutulan akademiler kurdu; Yeni Platoncu filozof İoane Petritsi’yi himaye etti ve Bizans’a kırk genç göndererek tercüme hareketini büyüttü.',
    keyFact:
      '1089’da IV. David ile başlayan bu siyasi, iktisadi ve edebi yükseliş (Okros Hana — Altın Çağ), torununun kızı Kraliçe Tamar devrinde (1184–1213, bkz. Dosya 04) Şota Rustaveli’nin Kaplan Postlu Şövalye destanıyla zirvesine ulaşacaktır.',
  },
  {
    id: 'kipchak-integration-caucasus',
    tabTitle: 'Kıpçakların Kafkasya ve Doğu Anadolu Mirası',
    period: '1118 – 13. Yüzyıl («Eski» ve «Yeni» Kıpçaklar)',
    summary:
      '1125’te Atrak’ın bir kısım boyla Don bozkırına dönmesine rağmen Gürcistan’da kalan yerleşik Kıpçaklar hızla Hristiyanlaşıp Gürcü devlet teşkilatının en üst makamlarına (amirspasalar Kubasar, Kutlu Arslan gibi) yükseldiler; Çıldır, Ahıska ve Yukarı Kura–Çoruh boylarının demografik ve askeri tarihinde kalıcı iz bıraktılar (Peter B. Golden 1984, s. 64–85; Ayşe Beyza Ercan 2023, s. 38–41).',
    keyFact:
      'IV. David’in feodal beyleri dengelemek için kurduğu Kıpçak askeri gücü, iki kuşak sonra bizzat Gürcü saray siyasetinde kraliyet yetkilerini sınırlamak isteyen meclis/çadır (karavi) hareketlerinin bile kilit aktörü haline geldi.',
  },
];

export const didgoriPhilologySpotlight = {
  badge: 'FİLOLOJİ, TAKVİM & TOPONİMİ MERCEĞİ · «12 / 18 AĞUSTOS 1121» VE «NİÇBİSİ»',
  title: 'Didgori Savaşı Neden Bazı Türkçe ve Fransızca Eserlerde «18 Ağustos» ve «Nişi» Diye Geçer?',
  eastLabel: 'EL YAZMASI VARYANTI (ČA NÜSHALARI & BROSSET / TTK ÇEVİRİSİ)',
  eastSource: 'Kartlis Tskhovreba Č ve A Yazmaları («თურამეტსა» = 18) → M.-F. Brosset (1849, s. 366) & Gürcistan Tarihi, C. III/A (TTK 2003, s. 323–324)',
  eastText:
    '1849’da Marie-Félicité Brosset’nin Fransızca çevirisi ve ondan Hrand D. Andreasyan’ın yaptığı Türkçe çeviri (Gürcistan Tarihi, C. III/A, yay. haz. Erdoğan Merçil, TTK 2003, s. 323–324), geç dönem Č ve A el yazmalarındaki «აგჳსტოსსა თურამეტსა» (Ağustos’un on sekizinde) okumasını esas aldığı için eski literatürde savaş tarihi «18 Ağustos» ve vadi adı Fransızca Nitchbis imlasının bozulmasıyla «Nişi» olarak yayılmıştır.',
  westLabel: 'TENKİTLİ GÜRCÜCE NEŞİR (MQm NÜSHALARI) & TARİHÎ COĞRAFYA',
  westSource: 'Kartlis Tskhovreba MQm Yazmaları (nşr. S. Kauhçişvili 1955; M. Şanidze 1992; R. Metreveli 2008, s. 324) + Vahuşti Bagrationi (1973)',
  westText:
    'En eski ve güvenilir el yazmaları olan Mariam (M), Kraliçe Anna (Q) ve m nüshalarında tarih açıkça «აგჳსტოსსა [ა]თორმეტსა» (Ağustos’un on ikisinde) ve Gürcü Kronikonu 341 (341 + 780 = 1121; Hicrî 26 Cemâziyelevvel 515 Cuma) olarak kayıtlıdır; Mtskheta’dan Didgori’ye çıkan vadi ise Vahuşti Bagrationi’de (Kartlis Tskhovreba, c. IV, nşr. S. Kauhçişvili 1973) «ნიჩბისის ჴევი» (Niçbisis hevi = Niçbisi Vadisi)’dir.',
  resolutionHtml:
    '<strong>Filolojik ve Kronolojik Çözüm:</strong> Eski Gürcücede <strong>«ათორმეტსა» (<em>atormetsa</em> = 12)</strong> ile <strong>«თურამეტსა» (<em>turametsa</em> = 18)</strong> kelimeleri müstensih kaleminde tek hecelik bir kaymayla birbirine dönüşebilmektedir. Tenkitli Gürcü neşirleri (Kauhçişvili 1955; Şanidze 1992; Metreveli 2008, s. 324) ve çağdaş araştırmalar (Ayşe Beyza Ercan 2023, s. 41–44) muharebe tarihini kesin olarak <strong>12 Ağustos 1121</strong> kabul eder; <strong>Tiflis’in ele geçirilmesi</strong> ise aynı gün değil, ertesi yıl (<strong>1122</strong>; Kronikon 342) gerçekleşmiş ayrı bir aşamadır.',
};

export const didgoriBalanceRows = [
  {
    dimension: '1121 Yazındaki İlan Edilmiş Sefer Hedefi',
    crusadersVerdict: 'BAĞIMSIZLIK VE TİFLİS ÇEMBERİNİ TAMAMLAMAK',
    crusadersDetail:
      'IV. David, otuz yıllık kilise, bürokrasi ve Kıpçak askeri reformunu tamamlayarak Selçuklu tabiiyetini kalıcı biçimde sona erdirmeyi ve Tiflis’i krallıkla birleştirmeyi hedefliyordu.',
    turksVerdict: 'TİFLİS–GENCE HATTINI KURTARMAK & KAFKASYA İTAATİ',
    turksDetail:
      'Sultan Mahmud ve Necmeddin İlgazi, Tiflis–Dmanisi–Gence Müslümanlarının yardım çağrısına yanıt verip Gürcistan’ı yeniden haraca bağlamak ve ardından Suriye Haçlı cephesine dönmek istiyordu.',
  },
  {
    dimension: '12 Ağustos 1121 Didgori Sahasındaki Askeri Sonuç',
    crusadersVerdict: 'ÜÇ SAATTE «MUCİZEVİ ZAFER» (DZLEVAY SAKVİRVELİ)',
    crusadersDetail:
      'Niçbisi–Didgori dar boğazında kurulan topografik kapan, 200 Kıpçak atlısının eman aldatması ve kanat hücumuyla İlgazi–Dübeys ordusu üç saate kalmadan dağıldı.',
    turksVerdict: 'BİRLEŞEMEYEN KOLLAR VE BOĞAZ İZDİHAMI',
    turksDetail:
      'Gence Meliki Tuğrul ve Togan Arslan kuvvetleriyle birleşmeden dar dağ geçidine giren koalisyon, manevra alanını yitirip kendi geri çekilme izdihamında ağır kayıp verdi.',
  },
  {
    dimension: '1122 Tiflis’in Ele Geçirilmesi ve Kent Siyaseti',
    crusadersVerdict: 'YENİ KRALİYET İKAMETGÂHI & TİFLİS AHİTNAMESİ',
    crusadersDetail:
      '1122’de dört asırlık emirlik sonrası Tiflis ele geçirildi; üçüncü günde yürürlüğe giren Tiflis Ahitnamesi, düşük vergi (3 dinar) ve ezan/hamam güvencesiyle şehrin İpek Yolu zenginliğini korudu.',
    turksVerdict: 'TİFLİS EMİRLİĞİ’NİN SONU, KÜLTÜREL-TİCARİ SÜREKLİLİK',
    turksDetail:
      'Siyasi hâkimiyet sona erdiyse de Müslüman ahali, tüccarlar ve âlimler Tiflis’te dini ve iktisadi varlıklarını 1153’te İbnü’l-Ezrak’ın hayranlıkla kaydettiği Tiflis Ahitnamesi imtiyazlarıyla sürdürdü.',
  },
  {
    dimension: 'Uzun Vadeli Kafkasya ve Yakındoğu Mirası (1121 – 1220)',
    crusadersVerdict: 'YÜZYILLIK «ALTIN ÇAĞ» (OKROS HANA) GÜRCİSTAN’I',
    crusadersDetail:
      '1123 Şirvan ve 1124 Ani hamleleriyle Karadeniz’den Hazar’a uzanan pan-Kafkas gücü doğdu; bu temel 1204’te Kraliçe Tamar’ın Trabzon hamlesine (Dosya 04) kadar uzandı.',
    turksVerdict: 'KAFKASYA–DOĞU ANADOLU UÇ DENGESİ',
    turksDetail:
      'Kuzeyde Gürcistan–Kıpçak gücü yükselirken İldenizliler, Ahlatşahlar ve Saltuklular Aras–Kura hattında asırlık bir askeri, diplomatik ve ticari denge kuşağı oluşturdu.',
  },
];

export const didgoriPrimarySources = [
  {
    name: 'Kartlis Tskhovreba — Krallar Kralı David’in Hayatı (ცხორებაჲ მეფეთ-მეფისა დავითისი)',
    side: 'Çağdaş Gürcü Kraliyet Kroniği (ykl. 1123–1126) & Türkçe Çevirisi (TTK 2003)',
    desc: 'IV. David’in yakın çevresinden anonim müellifin Klasik Gürcüce ile kaleme aldığı temel kaynak; 1080 Didi Turkoba’yı («Büyük Türk İstilası»), 1099 haracın kesilişini, 1103/1104 Ruisi–Urbnisi Kurultayı’nı, 1118 Kıpçak iskânını, 12 Ağustos 1121 Didgori Zaferi’ni ve 1122 Tiflis’in alınışını aktarır (nşr. S. Kauhçişvili, c. I, Tiflis 1955 [ve c. IV: Vahuşti Bagrationi, Tiflis 1973]; nşr. M. Şanidze, Tiflis 1992; nşr. Roin Metreveli, Tiflis: Artanuci 2008, s. 301–350; Fr. çev. M.-F. Brosset, St.-Pétersbourg 1849; Türkçe çev.: Gürcistan Tarihi [Eski Çağlardan 1212 Yılına Kadar], C. III/A, Gürcüceden çev. Marie-Félicité Brosset, çev. Hrand D. Andreasyan, notlar ve yayına haz. Erdoğan Merçil, Türk Tarih Kurumu, Ankara, 2003, s. 308–336, öz. s. 323–324).',
  },
  {
    name: 'İbnü’l-Ezrak el-Fârikî — Târîhu Meyyâfârikîn ve Âmid',
    side: 'Diyarbakır–Silvan Artuklu Kaynağı & 1153 Tiflis Görgü Tanığı (1117–1181)',
    desc: 'Hem İlgazi’nin 1121 Kars–Trialeti yürüyüşünü ve Melik Tuğrul ile Togan Arslan’ın sahaya yetişemeyişini, hem de 1122 Tiflis Ahitnamesi’nin vergi, ezan, hutbe, domuz yasağı ve İsmâil Hamamı maddelerini 1153–1154’teki bizzat Tiflis gözlemiyle belgeleyen eşsiz İslam kaynağı (BL Or. 5803, vr. 160b–163b; nşr. H. F. Amedroz 1908, s. 205–208; V. Minorsky, BSOAS 13/1, 1949, s. 27–35; C. Hillenbrand 1990, s. 37–46).',
  },
  {
    name: 'İzzeddin İbnü’l-Esîr — el-Kâmil fi’t-Târîh (514 [515] h.)',
    side: 'Musul / İslam Dünyası Ana Sentezi (1160–1233)',
    desc: '30.000 kişilik İslam koalisyonunu, muharebenin başında 200 Kıpçak atlısının eman diler gibi saflara girip ok yağdırarak yarattığı bozgun ve izdihamı, 10 fersahlık takibi ve 515 h. Tiflis kuşatmasını kaydeder (nşr. C. J. Tornberg, Leiden 1864, c. X, s. 398–399; Dâr Sâdır, Beyrut 1966, c. X, s. 567–568; çev. Abdülkerim Özaydın, İstanbul 1987, c. X, s. 450).',
  },
  {
    name: 'Şansölye Walter (Galterius Cancellarius) — Bella Antiochena (II.16)',
    side: 'Çağdaş Antakya Haçlı Kroniği (ykl. 1119–1122)',
    desc: '1119 Tell Afrin’de İlgazi’ye esir düşüp kurtulan Antakya Şansölyesi; 200 Frank şövalyesi kanalıyla IV. David’in vadi girişini ağaç yığınlarıyla kapatma nutkunu ve İlgazi’nin başından yaralanarak çekilişini yazar (nşr. H. Hagenmeyer, Innsbruck 1896, s. 113–115; İng. çev. Thomas S. Asbridge & Susan B. Edgington, Ashgate 1999, s. 168–171).',
  },
  {
    name: 'Urfalı Mateos Vekayi-nâmesi (952–1136) & Müverrih Vardan',
    side: 'Doğu Hristiyan / Ermeni Vekâyinâmeleri (TTK 1987 & 1937 Çevirileri)',
    desc: 'Urfalı Mateos Vekayi-nâmesi (952–1136) ve Papaz Grigor’un Zeyli (1136–1162) (Türkçeye çev. Hrant D. Andreasyan, notlar Edouard Dulaurier – Prof. M. Halil Yinanç, 2. Baskı, TTK Basımevi, Ankara, 1987 [1. bs. 1962], §232, s. 268–270; §239, s. 275–276; §243–245, s. 279–281) Kral David’in 40.000 seçme muharip, Kıpçak kralının gönderdiği 15.000 seçme asker, Alanlardan 5.000 ve Franklardan 100 kadar askerle sahaya çıkışını ve 1124 Ani’nin alınışını; Müverrih Vardan (“Türk Fütuhatı Tarihi”, çev. H. D. Andreasyan, Tarih Semineri Dergisi, I/2, 1937, s. 195–196) ise Tiflis ve Ani’yi aktarır.',
  },
  {
    name: 'Kemâleddin İbnü’l-Adîm (Zübdetü’l-Haleb) & Süryani Mihail Kroniği',
    side: 'Halep ve Süryani Ortodoks Kaynakları (12.–13. Yüzyıl)',
    desc: 'İbnü’l-Adîm (Zübdetü’l-Haleb, nşr. Sâmî ed-Dehhân, c. II, Dımaşk 1954, s. 201–206; çev. Ali Sevim, TTK, Ankara 2014, s. 149–151) İlgazi ile Dübeys arasındaki Halep pazarlığını ve dar geçitteki pusu kırgınını; Süryani Mihail (Chronique, nşr. J.-B. Chabot, c. III, Paris 1905, XV.12, s. 207) ise Gürcülerin dağ boğazlarını tutarak çıkış yollarını kapatmasını belgeler.',
  },
  {
    name: 'Freisingli Otto (Chronica VII.33) & İpatyev Kroniği (PSRL II)',
    side: 'Ortaçağ Latin Evrensel Tarihi (1145) ve Eski Rus Vekâyinâmesi',
    desc: 'Freisingli Otto (Chronica sive Historia de duabus civitatibus, nşr. Adolf Hofmeister, MGH SS rer. Germ. 45, Hannover 1912, VII.33, s. 365–366) P. J. Bruun’un (1876) tartıştığı 1145 «Presbyter Johannes» kaydını; İpatyev Kroniği (İpatyevskaya Letopis’, PSRL, c. II, St. Petersburg 1908, süt. 716–717) ise 1125 sonrası Kıpçak başbuğu Atrak’ın Don bozkırına dönüş anlatısını içerir.',
  },
];

export const didgoriModernRefsHtml =
  '<strong>Metinde Atıf Yapılan Neşir, Çeviri ve Çağdaş Araştırmalar:</strong> Ayşe Beyza Ercan (<em>Altın Çağ Dönemi Gürcistan’ının Dâhilî ve Haricî Politikaları</em>, Sonçağ Akademi Yayınları, Ankara, 2023, s. 27–62), Roin Metreveli (nşr., <em>Kartlis Tskhovreba</em>, Artanuci Yayınevi, Tiflis, 2008, s. 301–350), Simon Kauhçişvili (nşr., <em>Kartlis Tskhovreba</em>, c. I, Tiflis, 1955; c. IV [Vahuşti Bagrationi], Tiflis, 1973), Mzekala Şanidze (nşr., <em>Tsxorebay Mefet-Mefisa Davitisi</em>, Tiflis, 1992), <em>Gürcistan Tarihi (Eski Çağlardan 1212 Yılına Kadar)</em> (C. III/A, Gürcüceden çev. Marie-Félicité Brosset [<em>Histoire de la Géorgie</em>, I/1, St.-Pétersbourg, 1849], çev. Hrand D. Andreasyan, notlar ve yayına haz. Erdoğan Merçil, Türk Tarih Kurumu, Ankara, 2003, s. 308–336), <em>Urfalı Mateos Vekayi-nâmesi (952–1136) ve Papaz Grigor’un Zeyli (1136–1162)</em> (Türkçeye çev. Hrant D. Andreasyan, notlar Edouard Dulaurier – Prof. M. Halil Yinanç, 2. Baskı, Türk Tarih Kurumu Basımevi, Ankara, 1987 [1. Baskı: 1962], s. 268–270, 275–276, 279–281), Müverrih Vardan (<em>“Türk Fütuhatı Tarihi (889–1269)”</em>, çev. H. D. Andreasyan, <em>Tarih Semineri Dergisi</em>, I/2, İstanbul, 1937, s. 195–196), Vladimir Minorsky (<em>“Caucasica in the History of Mayyāfāriqīn”</em>, <em>BSOAS</em>, 13/1, 1949, s. 27–35), Carole Hillenbrand (<em>A Muslim Principality in Crusader Times: The Early Artuqid State</em>, NHAI, İstanbul, 1990, s. 37–46), H. F. Amedroz (nşr., İbnü’l-Kalânisî, <em>History of Damascus</em> içinde İbnü’l-Ezrak haşiyeleri, Beyrut, 1908, s. 205–208), Abdülkerim Özaydın (çev., İbnü’l-Esîr, <em>el-Kâmil fi’t-Târîh Tercümesi</em>, c. X, Bahar Yay., İstanbul, 1987, s. 450), Ali Sevim (çev., İbnü’l-Adîm, <em>Zübdetü’l-Haleb</em> seçmeleri, TTK Yay., Ankara, 2014, s. 149–151), Thomas S. Asbridge &amp; Susan B. Edgington (çev., <em>Walter the Chancellor’s The Antiochene Wars</em>, Ashgate, 1999, s. 168–171), Peter B. Golden (<em>“Cumanica I: The Qıpčaqs in Georgia”</em>, <em>Archivum Eurasiae Medii Aevi</em>, IV, 1984, s. 45–87) ve Philipp Jakob Bruun (<em>“Die Verwandlungen des Presbyters Johannes”</em>, <em>Zeitschrift der Gesellschaft für Erdkunde zu Berlin</em>, 11, 1876, s. 279–314).';
