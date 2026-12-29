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
import type { ArchaeologyGalleryItem, ArchaeologyStat } from '../components/FieldArchaeologyShowcase.astro';

export const malazgirtCompassScenes = [
  { id: 'prolog', shortLabel: 'Giriş' },
  { id: 'sahne-harita', shortLabel: '01 · 1054’ten Süphan Platosu’na' },
  { id: 'sahne-propaganda', shortLabel: '02 · Efsane & Kritiği' },
  { id: 'sahne-ordu', shortLabel: '03 · Alp Arslan & Ordu' },
  { id: 'sahne-canlandirma', shortLabel: '03B · 3B Savaş Canlandırması' },
  { id: 'sahne-kopru-kapisi', shortLabel: '04 · Savaş & Çadır' },
  { id: 'sahne-ihanet', shortLabel: '05 · Altı Aktörün Sonu' },
  { id: 'sahne-arkeoloji', shortLabel: '05B · Saha Arkeolojisi (2020–2026)' },
  { id: 'sahne-bilanco', shortLabel: '06 · Miras, Kaynaklar & Terazi' },
];

export const malazgirtHeroVisuals: {
  prologue: VisualAsset;
  propagandaBoccaccio: VisualAsset;
  coalitionCamp: VisualAsset;
  battleManzikert4A: VisualAsset;
  captivityBlinding4B: VisualAsset;
  post1071Anatolia: VisualAsset;
} = {
  prologue: {
    src: withBase('/images/arsiv/malazgirt-1071/prologue-kizkopru-suphan-cevik2026.jpg'),
    badge: 'SAHA ARKEOLOJİSİ ARŞİVİ · KIZ KÖPRÜSÜ (BİZANS ORDUGÂHI)',
    caption:
      'Ön Planda Tarihi Kız Köprüsü (Bizans Ordugâhı), Ortada 26 Ağustos 1071 Muharebesi’nin Gerçekleştiği Kırıklı Volkanik Plato ve Arka Planda Süphan Dağı (4.058 m)',
    credit:
      'Malazgirt Savaş Alanı Arkeolojisi Projesi Arşivi (Görsel paylaşım ve kullanım izni için Prof. Dr. Adnan Çevik’e teşekkürlerimizle)',
    isEngraving: false,
    objectPosition: 'center bottom',
    preserveFullFrame: true,
  },
  propagandaBoccaccio: {
    src: withBase('/images/arsiv/malazgirt-1071/propaganda-boccaccio-bnf232.jpg'),
    badge: 'BNF FRANÇAIS 232 · 15. YÜZYIL FRANSIZ EL YAZMASI (FOL. 323R)',
    caption:
      'Batı Rönesans İkonografisinde Üretilen «Boyna Basma / Binek Taşı» Kurgusu: Boccaccio’nun Sâsânî Şâpûr–Valerianus Hikâyesini Alp Arslan ile IV. Romanos Diogenes’e Uyarlaması',
    credit: 'Giovanni Boccaccio, Des cas des nobles hommes et femmes, BnF Ms. Fr. 232, fol. 323r (Kamu Malı)',
    objectPosition: 'center center',
    objectFit: 'contain',
  },
  coalitionCamp: {
    src: withBase('/images/arsiv/malazgirt-1071/army-alparslan-jami-tsmk1654.jpg'),
    badge: 'TOPKAPI SARAYI HAZİNE 1654 · CÂMİÜ’T-TEVÂRÎH (VR. 202)',
    caption:
      'Reşîdüddin Fazlullah’ın Câmiü’t-Tevârîh Yazmasında Tahtında Sultan Alp Arslan ve Selçuklu Divanı (Üstteki Farsça Satırda Diyarbakır, Urfa ve Rûm Sultanlarının Ceddi Süleyman Şah Zikredilir)',
    credit: 'Reşîdüddin Fazlullah, Câmiü’t-Tevârîh, TSMK Hazine nr. 1654, vr. 202 (14. Yüzyıl, Kamu Malı)',
    objectPosition: 'center 38%',
  },
  battleManzikert4A: {
    src: withBase('/images/arsiv/malazgirt-1071/battle-manzikert-bnf226.jpg'),
    badge: 'BNF FRANÇAIS 226 · ORTAÇAĞ TEZHİBİ (FOL. 265R)',
    caption:
      '26 Ağustos 1071 Malazgirt Muharebesi: Gülkoru Düzü Çemberinde Yaralı İmparator IV. Romanos Diogenes’in Selçuklu Süvarilerince Esir Alınışı',
    credit: 'Bibliothèque nationale de France, Ms. Français 226, fol. 265r üst sahne (15. Yüzyıl, Kamu Malı)',
    objectPosition: 'center 45%',
  },
  captivityBlinding4B: {
    src: withBase('/images/arsiv/malazgirt-1071/captivity-blinding-skylitzes.jpg'),
    badge: 'MADRID SKYLITZES · CODEX MATRITENSIS GR. VITR. 26-2',
    caption:
      'Bizans Siyasi Geleneğinde Tahttan İndirilen Hükümdarların Kızgın Demirle Kör Edilmesi (Typhlōsis): Sultan Çadırında Onurlandırılan Romanos’un 29 Haziran 1072 Kütahya Trajedisinin Dönem Görsel Paraleli',
    credit: 'Ioannes Skylitzes, Synopsis Historiarum, Biblioteca Nacional de España (12. Yüzyıl, Kamu Malı)',
    objectPosition: 'center 46%',
  },
  post1071Anatolia: {
    src: withBase('/images/arsiv/malazgirt-1071/post1071-ani-apostles-lynch.jpg'),
    badge: 'MİMARİ ARŞİV FOTOĞRAFI · ANİ (1901)',
    caption:
      '1064–1071 Sonrası Doğu Anadolu ve Kafkasya Sentezinin Taş Belgesi: Ani Havariler Kilisesi’ne Eklenen Selçuklu–Şeddâdî Mukarnaslı Taçkapı',
    credit: 'H. F. B. Lynch, Armenia: Travels and Studies, Fig. 92 (1901, Kamu Malı)',
    objectPosition: 'center 44%',
  },
};

export const malazgirtPrologueConfig = {
  badges: [
    { text: 'DOSYA 03 · ETKİLEŞİMLİ BELGESEL', variant: 'east' as const },
    { text: 'AKADEMİK DANIŞMANLIK & SAHA ARKEOLOJİSİ: PROF. DR. ADNAN ÇEVİK', variant: 'west' as const },
    { text: '1. KUŞAK TANIKLAR · SÜMER–SEVİM (1971) & 2020–2026 ARKEOLOJİ', variant: 'turquoise' as const },
  ],
  titleMain: 'Anadolu Kapısında İki İmparatorluk:',
  titleAccent: '1071 Malazgirt, Süphan Platosu ve Siyasi Dönüşüm',
  leadHtml:
    'Savaş alanında bizzat bulunan Bizans yüksek askeri yargıcı <strong>Mihail Attaleiates</strong> neden Sultan Alp Arslan’ın esir imparatora muamelesini <em>«Tanrı’nın adil ve tarafsız hükmü»</em> diye övdü; sol kanat komutanının torunu <strong>Genç Nikephoros Bryennios</strong> Selçuklu pusu taktiğini nasıl çözümledi; buna karşılık Konstantinopolis sarayı kendi imparatorunun gözlerine neden mil çekti? <strong>1054 Tuğrul Bey Malazgirt Kuşatması</strong> ve 1064 Ani diplomasisinden <strong>Süphan volkanik platosunun kırıklı bazalt sırtlarındaki 26 Ağustos 1071 Cuma</strong> kurt kapanına uzanan kırılmayı 1. kuşak tanıklar ve <strong>2020–2026 savaş alanı arkeolojisi</strong> verileriyle yan yana okuyun.',
  visual: malazgirtHeroVisuals.prologue,
  chronometer: [
    {
      year: '1048 Pasinler & 1054 Kuşatma',
      desc: 'İlk Selçuklu–Bizans savaşı; 1054’te Tuğrul Bey’in 30 günlük Malazgirt Kuşatması ve Basileios Apokapes’in bazalt sur savunması',
    },
    {
      year: 'Temmuz – 16 Ağustos 1064',
      desc: 'Alp Arslan’ın Ahılkelek ve «fethedilemez» Ani’yi alışı; Gürcü Kralı IV. Bagrat ile diplomatik denge',
    },
    {
      year: 'Ağustos 1070 – Temmuz 1071',
      desc: 'Alp Arslan’ın Hemedan’dan Erciş–Malazgirt–Silvan–Urfa üzerinden Halep’e yürüyüşü ve Fırat–Musul–Hoy sürat dönüşü',
    },
    {
      year: '26 Ağustos 1071 Cuma',
      desc: 'Süphan volkanik platosunda sahte ricat ve kurt kapanı, Romanos’un esareti ve 8 günlük çadır antlaşması',
      active: true,
    },
  ],
};

export const malazgirtCities: CityMarker[] = [
  {
    id: 'pasinler',
    name: 'Hasankale / Pasinler (Basiani)',
    historicalName: '1048 Muharebesi · Temmuz 1071 Romanos Geçişi',
    coords: [41.6745, 39.9773],
    faction: 'contested',
  },
  {
    id: 'kutaisi',
    name: 'Kutaisi',
    historicalName: 'Gürcistan Kralı IV. Bagrat (1071’de Tarafsız)',
    coords: [42.7, 42.268],
    faction: 'georgian',
  },
  {
    id: 'ahilkelek',
    name: 'Ahılkelek (Akhalkalaki)',
    historicalName: 'Temmuz 1064 Selçuklu Fethi & Sıhriyet',
    coords: [43.486, 41.405],
    faction: 'georgian',
  },
  {
    id: 'ani',
    name: 'Ani',
    historicalName: '16 Ağustos 1064 Fethi · Şeddâdî İdaresi',
    coords: [43.572, 40.507],
    faction: 'seljuk',
  },
  {
    id: 'hemedan',
    name: 'Hemedan',
    historicalName: 'Ağustos 1070 Suriye Seferi Çıkış Üssü · Mayıs 1071 Nizâmülmülk İhtiyat Merkezi',
    coords: [48.515, 34.799],
    faction: 'seljuk',
  },
  {
    id: 'hoy',
    name: 'Hoy (Khoy) & Selmas',
    historicalName: 'Temmuz 1071 Selçuklu Toplanma Üssü · 15.000 Seçkin Türk Atlısı + 10.000 Bölge Gönüllüsü',
    coords: [44.9512, 38.5479],
    faction: 'seljuk',
  },
  {
    id: 'ercis',
    name: 'Erciş (Van Gölü Kuzeydoğusu)',
    historicalName: 'Ağustos 1071 · Sunduk Bey’in Ahlat’a Sevki & İki Kolun Ayrılışı',
    coords: [43.3591, 39.029],
    faction: 'seljuk',
  },
  {
    id: 'halep',
    name: 'Halep',
    historicalName: '26 Nisan 1071 Kuşatmanın Kaldırılışı · Doğu Cephesine Dönüş',
    coords: [37.1637, 36.1992],
    faction: 'seljuk',
  },
  {
    id: 'urfa',
    name: 'Birecik Fırat Geçidi & Urfa',
    historicalName: 'Nisan Sonu 1071 Kabarmış Fırat’tan Sürat Geçişi',
    coords: [38.7846, 37.1477],
    faction: 'contested',
  },
  {
    id: 'musul',
    name: 'Musul (Dicle Sağ Kıyısı)',
    historicalName: 'Mayıs 1071 · Yorgun Askerin Terhisi & Nizâmülmülk’ün İran’a İrsali',
    coords: [43.0997, 36.3437],
    faction: 'seljuk',
  },
  {
    id: 'silvan',
    name: 'Meyyâfârikîn (Silvan) & Âmid',
    historicalName: 'Ekim 1070 Mervânî İtaati · İbnü’l-Ezrak’ın Yerel Tarih Merkezi',
    coords: [41.0056, 38.1412],
    faction: 'seljuk',
  },
  {
    id: 'ahlat',
    name: 'Ahlat (Hılât)',
    historicalName: 'Selçuklu Serhad Üssü · 22–23 Ağustos Sunduk Bey Zaferi',
    coords: [42.4833, 38.7547],
    faction: 'seljuk',
  },
  {
    id: 'bulanik',
    name: 'Bulanık (Murat / Arsanias Vadisi)',
    historicalName: '~18–20 Ağustos 1071 · Tarkhaniotes Kolunun Ahlat’a Ayrılışı',
    coords: [42.2708, 39.0924],
    faction: 'imperial',
  },
  {
    id: 'malazgirt',
    name: 'Malazgirt Kalesi & Kızköprü Ordugâhı',
    historicalName: '1054 Tuğrul Bey Kuşatması · 22–23 Ağustos 1071 (Taşbaşı Balista Okları) & Bizans Kampı',
    coords: [42.5452, 39.147],
    faction: 'contested',
  },
  {
    id: 'afsin',
    name: 'Afşin (Kufrî / Kıfrî) & Çivi–Gezo Düzü',
    historicalName: '24–25 Ağustos Su Kilidi · 2022–2026 Mezarlık Kazıları (30 Kalibre C-14 Analizi)',
    coords: [42.5935, 39.0808],
    faction: 'seljuk',
  },
  {
    id: 'selekutu',
    name: 'Selekutlu (Kurtulmuşoğlu) & Sarıdavut',
    historicalName: '2026 Saha Haritasına Göre Selçuklu Ana Ordugâhı & Çamur Tepe (1.854 m)',
    coords: [42.634, 39.048],
    faction: 'seljuk',
  },
  {
    id: 'rahve',
    name: 'Gülkoru Düzü (Büyükdua) & Seyrantepe',
    historicalName: '26 Ağustos Cuma Komuta Sırtı (1.828 m) & Romanos’un Esir Düştüğü Kurt Kapanı',
    coords: [42.63, 39.108],
    faction: 'contested',
  },
  {
    id: 'ziyarettepe',
    name: 'Ziyaret Tepe (1.790 m) & Günbeli–Örenşar',
    historicalName: 'Doğu Gözcü Tepesi · Günbeli Köyü IV. Romanos Altın Sikkeleri',
    coords: [42.712, 39.136],
    faction: 'seljuk',
  },
  {
    id: 'erzurum',
    name: 'Erzurum (Theodosioupolis)',
    historicalName: 'Haziran Sonu 1071 · 2 Aylık Erzak İkmali & Savaş Meclisi',
    coords: [41.2728, 39.9063],
    faction: 'imperial',
  },
  {
    id: 'koloneia',
    name: 'Şebinkarahisar (Koloneia)',
    historicalName: 'Haziran 1071 · Kuzey Askerî Yolu & Kelkit–Kop Geçidi',
    coords: [38.4236, 40.2886],
    faction: 'imperial',
  },
  {
    id: 'sivas',
    name: 'Sivas (Sebasteia) & Krya Pege',
    historicalName: 'Mayıs 1071 · Nemitzoi İsyanının Bastırılışı',
    coords: [37.0153, 39.7457],
    faction: 'imperial',
  },
  {
    id: 'eskisehir',
    name: 'Eskişehir (Dorylaion)',
    historicalName: 'Nisan 1071 · Helenopolis–İznik–Bozüyük Üzerinden Çıkış',
    coords: [30.5191, 39.7744],
    faction: 'imperial',
  },
  {
    id: 'malatya',
    name: 'Malatya (Melitene)',
    historicalName: 'Tarkhaniotes & Roussel’in Muş–Palu–Harput Üzerinden Çekilişi',
    coords: [38.3191, 38.3487],
    faction: 'imperial',
  },
  {
    id: 'konstantinopolis',
    name: 'Konstantinopolis',
    historicalName: '13 Mart 1071 Çıkış · Ekim 1071 Dukas Darbesi',
    coords: [28.9769, 41.0041],
    faction: 'byzantine',
  },
  {
    id: 'kutahya',
    name: 'Kütahya (Kotyaion)',
    historicalName: '29 Haziran 1072 Romanos’un Kör Edilişi',
    coords: [29.983, 39.42],
    faction: 'byzantine',
  },
  {
    id: 'kinaliada',
    name: 'Kınalıada (Proti)',
    historicalName: '4 Ağustos 1072 Romanos’un Vefatı',
    coords: [29.05, 40.91],
    faction: 'byzantine',
  },
  {
    id: 'iznik',
    name: 'İznik (Nikaia)',
    historicalName: '1075 Türkiye Selçuklu Başkenti (Süleyman Şah)',
    coords: [29.7224, 40.4303],
    faction: 'seljuk',
  },
];

export const malazgirtRoutes: RouteLine[] = [
  {
    id: 'caucasus-1064',
    label: '1054 Malazgirt Kuşatması & 1064 Ahılkelek–Ani Sefer Hattı',
    color: '#2cc5b3',
    coordinates: [
      [44.9512, 38.5479],
      [45.412, 39.209],
      [44.51, 40.18],
      [43.84, 40.79],
      [43.486, 41.405],
      [43.572, 40.507],
    ],
  },
  {
    id: 'alparslan-outbound-1070',
    label: 'Ağustos 1070 – Ocak 1071 Alp Arslan Gidiş Seferi (Hemedan–Erciş–Malazgirt–Silvan–Urfa–Halep)',
    color: '#f59e0b',
    dashed: true,
    coordinates: [
      [48.515, 34.799],
      [47.55, 36.12],
      [46.291, 38.08],
      [44.9512, 38.5479],
      [43.3591, 39.029],
      [42.5452, 39.147],
      [42.4833, 38.7547],
      [42.108, 38.401],
      [41.0056, 38.1412],
      [40.236, 37.914],
      [38.7846, 37.1477],
      [37.98, 37.0315],
      [37.1637, 36.1992],
    ],
  },
  {
    id: 'alparslan-return-1071',
    label: 'Nisan–Ağustos 1071 Alp Arslan Sürat Yürüyüşü (Halep–Musul–Hoy–Erciş–Selekutlu)',
    color: '#2cc5b3',
    coordinates: [
      [37.1637, 36.1992],
      [37.765, 36.82],
      [37.98, 37.0315],
      [38.425, 36.976],
      [38.7846, 37.1477],
      [39.762, 37.2329],
      [41.2166, 37.0667],
      [41.8599, 36.3193],
      [43.0997, 36.3437],
      [44.0094, 36.1912],
      [44.5422, 36.6555],
      [45.1401, 36.7003],
      [45.0229, 37.0802],
      [45.0667, 37.5483],
      [44.7685, 38.1969],
      [44.9512, 38.5479],
      [44.404, 38.4769],
      [43.9029, 39.1355],
      [43.7612, 38.9903],
      [43.3591, 39.029],
      [42.7346, 38.8043],
      [42.665, 38.915],
      [42.6246, 38.9689],
      [42.634, 39.048],
      [42.5935, 39.0808],
      [42.668, 39.084],
    ],
  },
  {
    id: 'alparslan-patnos-branch',
    label: 'Ağustos 1071 Erciş–Patnos–Bağdişan Kuzey Kolu & Sunduk Bey Ahlat Sevki',
    color: '#2cc5b3',
    dashed: true,
    coordinates: [
      [42.4833, 38.7547],
      [42.7346, 38.8043],
      [43.3591, 39.029],
      [43.095, 39.145],
      [42.8612, 39.2334],
      [42.7393, 39.138],
      [42.712, 39.136],
      [42.63, 39.108],
    ],
  },
  {
    id: 'romanos-march-1071',
    label: 'Mart–Ağustos 1071 Romanos Diogenes Seferi (Anadolu Kuzey Askerî Yolu)',
    color: '#d9485f',
    coordinates: [
      [28.9769, 41.0041],
      [29.505, 40.7241],
      [29.7224, 40.4303],
      [30.0274, 40.3643],
      [30.0373, 39.9043],
      [30.5191, 39.7744],
      [31.5368, 39.451],
      [31.983, 39.695],
      [33.1238, 39.5534],
      [33.7244, 39.3589],
      [34.4657, 39.6871],
      [36.5933, 39.8672],
      [37.0153, 39.7457],
      [37.7591, 39.8972],
      [38.0856, 40.1627],
      [38.4236, 40.2886],
      [39.436, 40.1255],
      [39.595, 40.026],
      [40.2122, 40.2023],
      [40.5084, 40.0302],
      [40.6827, 39.9219],
      [41.2728, 39.9063],
      [41.6745, 39.9773],
      [41.8886, 39.9699],
      [42.1431, 39.7017],
      [41.7003, 39.3585],
      [42.025, 39.185],
      [42.2708, 39.0924],
      [42.5452, 39.147],
      [42.556, 39.136],
      [42.608, 39.115],
      [42.63, 39.108],
    ],
  },
  {
    id: 'tarchaneiotes-flight',
    label: 'Tarkhaniotes & Roussel’in Bulanık–Ahlat Ayrılışı ve Muş–Harput–Malatya Çekilişi',
    color: '#a78bfa',
    dashed: true,
    coordinates: [
      [42.2708, 39.0924],
      [42.2951, 38.8701],
      [42.4833, 38.7547],
      [42.2759, 38.5087],
      [42.0253, 38.5742],
      [41.5069, 38.7553],
      [40.5576, 38.7519],
      [39.9289, 38.6935],
      [39.2521, 38.7046],
      [38.8184, 38.4406],
      [38.3191, 38.3487],
    ],
  },
  {
    id: 'captivity-and-1075',
    label: '1072 Kütahya–Kınalıada & 1075 İznik Hattı',
    color: '#d99b4e',
    dashed: true,
    coordinates: [
      [42.5452, 39.147],
      [41.2728, 39.9063],
      [38.4236, 40.2886],
      [36.554, 40.314],
      [32.85, 39.92],
      [29.983, 39.42],
      [29.7224, 40.4303],
      [29.05, 40.91],
    ],
  },
];

export const malazgirtLegendItems = [
  { color: '#f59e0b', label: 'Ağustos 1070 Alp Arslan Gidişi (Hemedan–Halep)' },
  { color: '#2cc5b3', label: '1071 Alp Arslan Dönüşü & Selçuklu Kolları' },
  { color: '#d9485f', label: 'IV. Romanos Diogenes Seferi' },
  { color: '#a78bfa', label: 'Ahlat Ayrılışı & Malatya Çekilişi' },
  { color: '#d99b4e', label: '1072 Kütahya & 1075 İznik Hattı' },
];

export const malazgirtRingHighlights = [
  { id: 'ani-1064-ring', coords: [43.572, 40.507] as [number, number], color: '#2cc5b3' },
  { id: 'rahve-battle-ring', coords: [42.63, 39.108] as [number, number], color: '#d99b4e' },
  { id: 'selekutu-camp-ring', coords: [42.634, 39.048] as [number, number], color: '#2cc5b3' },
  { id: 'iznik-1075-ring', coords: [29.7224, 40.4303] as [number, number], color: '#2cc5b3' },
];

export const malazgirtMapSteps: MapStep[] = [
  {
    id: 'step-1a-caucasus-ani',
    stepLabel: 'SAHNE 1A · 1054 MALAZGİRT KUŞATMASI VE 1064 ANİ',
    dateBadge: '1048 – 1068 (1054 Kuşatma & 16 Ağustos 1064 Ani)',
    locationBadge: 'Pasinler · Malazgirt Kalesi · Ahılkelek · Ani · Kutaisi',
    title: '1071’den Önceki Yirmi Yıl: 1054 Tuğrul Bey Malazgirt Kuşatması ve 1064 Ani Kilidi',
    narrative: [
      '1071 Malazgirt’i tek günlük bir tesadüf sanmak, yirmi yıllık serhad mücadelesini gözden kaçırır. 1048 Pasinler’in ardından <strong>1054 sonbaharında Büyük Selçuklu Sultanı Tuğrul Bey bizzat Malazgirt Kalesi’ni 30 gün boyunca kuşattı</strong>. Çağdaş Ermeni tarihçi <strong>Aristakes Lastivertsi</strong> ve Bizanslı <strong>İoannes Skylitzes</strong>’e göre Bizans kumandanı <em>patrikios</em> <strong>Basileios Apokapes</strong> siyah bazalt çift surları maharetle savundu; Tuğrul Bey’in Bitlis’ten getirttiği dev <em>baban</em> mancınığı garnizondaki bir Frank gönüllünün baskınıyla yakılıp kış bastırınca kuşatma kaldırıldı. Böylece Malazgirt, 1071’den on yedi yıl önce iki imparatorluk arasındaki en stratejik kilit taşlarından biri haline gelmişti.',
      'Kuzey kanadı ise Sultan <strong>Alp Arslan</strong>’ın <strong>Temmuz–Ağustos 1064 Kafkasya seferi</strong> ile kilitlendi: Önce Gürcistan’ın kilit kalesi <strong>Ahılkelek</strong>, ardından üç yanı sarp Arpaçay kanyonlarıyla çevrili <em>«fethedilemez»</em> <strong>Ani</strong> 16 Ağustos 1064’te alındı. Gürcü Kralı <strong>IV. Bagrat</strong> ile kurulan diplomatik denge sayesinde, 1048’in aksine <strong>1071 Malazgirt’te Gürcistan Krallığı Bizans safında savaşa girmedi</strong>.',
    ],
    highlightNote: {
      source:
        'Kaynak Özeti · Aristakes Lastivertsi (1. Kuşak Çağdaş, §16–18: 1054 Malazgirt Kuşatması) & İoannes Skylitzes (Synopsis Historiarum, IX. Konstantinos §24) · 1064 Ani için: Sıbt İbnü’l-Cevzî (Ebû’l-Fevâris Mektubu, nşr. Ali Sevim, TTK Belgeler XIV/18, s. 134)',
      text: '1054’te Tuğrul Bey’in Bitlis’ten getirdiği ağır mancınık (baban) ve seyyar koruganlara karşı Basileios Apokapes’in savunduğu Malazgirt’in siyah bazalt surları dayanmıştı; on yıl sonra Alp Arslan’ın «hiçbir hükümdarın almaya cüret edemediği» granit surlu Ani’yi (16 Ağustos 1064) düşürmesi ise Doğu Anadolu–Kafkasya dengesini kalıcı biçimde Selçuklu lehine çevirdi.',
      tone: 'east',
    },
    camera: {
      center: [42.9, 40.25],
      zoom: 6.3,
      pitch: 44,
      bearing: -12,
    },
    activeRouteIds: ['caucasus-1064'],
    focusCityIds: ['pasinler', 'malazgirt', 'ahilkelek', 'ani', 'kutaisi', 'hoy'],
    visual: {
      src: withBase('/images/arsiv/malazgirt-1071/step1a-ani-cathedral-texier.jpg'),
      badge: 'TARİHÎ MİMARİ GRAVÜR · 1842',
      caption: '16 Ağustos 1064’te Fethiye Camii’ne Çevrilen Ani Katedrali ve Arka Planda Ebu’l-Manuçehr Camii Minaresi',
      credit: 'Charles Texier, Description de l’Arménie, la Perse et la Mésopotamie (Paris, 1842, Kamu Malı)',
      isEngraving: true,
      objectPosition: 'center 46%',
    },
  },
  {
    id: 'step-1b-aleppo-euphrates',
    stepLabel: 'SAHNE 1B · 1070 HEMEDAN–HALEP GİDİŞİ VE 1071 HOY DÖNÜŞÜ',
    dateBadge: 'Ağustos 1070 – Temmuz 1071',
    locationBadge: 'Hemedan · Erciş · Malazgirt · Silvan · Urfa · Halep · Musul · Hoy',
    title: 'Hemedan’dan Halep’e Büyük Yay, Mısır Yolundan Dönüş ve Hoy’da Kurulan 15.000 Seçkin Süvari',
    narrative: [
      '<strong>Ağustos 1070’te Hemedan’dan</strong> hareket eden Sultan Alp Arslan’ın asıl hedefi Abbâsî Halifeliği adına Mısır’daki Şiî Fâtımî Devleti’ydi. Tebriz üzerinden Van Gölü kuzeyine inerek <strong>Erciş ve Malazgirt’i</strong> teslim alan Sultan, Ahlat–<strong>Meyyâfârikîn (Silvan)–Âmid–Urfa</strong> hattından Fırat’ı geçip <strong>Halep</strong> önüne ulaştı. Mirdâsî Emîri Mahmûd itaat arz ettiği sırada, Bizans İmparatoru <strong>IV. Romanos Diogenes</strong>’in Malazgirt ve Ahlat’ı geri almak üzere büyük bir orduyla Doğu Anadolu’ya yürüdüğü haberi geldi.',
      'Alp Arslan Mısır seferini derhal durdurarak <strong>26 Nisan 1071</strong>’de Halep’ten ayrıldı; <strong>Birecik</strong>’ten kabarmış Fırat’ı geçip <strong>Mayıs ortasında Musul’a</strong> indi, yorgun kıtaları terhis edip Vezir <strong>Nizâmülmülk</strong>’ü ihtiyat toplamak üzere <strong>Hemedan</strong>’a yolladı ve <strong>4.000 saray gulâmıyla Temmuz başında Hoy’a</strong> çıktı. Selçuklu seferlerinin geleneksel <strong>yedek at (cenîbe) üssü</strong> olan Hoy’da Sultan’ın etrafında savaş sahnesinin en güvenilir kaynaklarından <strong>İmâdüddin el-İsfahânî</strong>’nin (el-Bündârî, <em>Zübdetü’n-Nusra</em>; Sümer &amp; Sevim 1971) <em>«ölmek ve öldürmekte mahir 15.000 Türk atlısı»</em> diye nitelediği tecrübeli süvari ordusu toplandı; buna ilaveten bölgeden <strong>Kürt, Arap ve Deylemlilerden oluşan 10.000 kadar gönüllü</strong> katılsa da, İmâdüddin’in ısrarla vurguladığı üzere asıl muharebe bu düzensiz gönüllülerle değil tecrübeli 15.000 Türk süvarisiyle yapıldı.',
    ],
    highlightNote: {
      source:
        'Kaynak Sentezi · İmâdüddin el-İsfahânî / el-Bündârî (Zübdetü’n-Nusra · 15.000 Seçkin Türk Atlısı) & İbnü’l-Adîm (Zübdetü’l-Haleb, c. II, s. 20–23 · Fırat Geçişi; Faruk Sümer & Ali Sevim, TTK 1971, Tercümeler s. 15–19, 45)',
      text: '«Fakih Ebû Ca‘fer [el-Buhârî] Sultan’a şöyle dedi: "Efendimiz! Bu nehri [Fırat’ı] şimdiye dek memlûk olmayan hiçbir Türk geçmemişti, siz ise onu bir hükümdar olarak geçtiniz!"» — Hemedan’dan Halep’e inen bu büyük sefer yayı, 1071 baharındaki sürat dönüşüyle Hoy’da «ölmek ve öldürmekte mahir 15.000 Türk atlısı» çekirdeğine dönüştü.',
      tone: 'east',
    },
    camera: {
      center: [42.85, 37.35],
      zoom: 5.15,
      pitch: 44,
      bearing: 10,
    },
    activeRouteIds: ['alparslan-outbound-1070', 'alparslan-return-1071', 'alparslan-patnos-branch'],
    focusCityIds: ['hemedan', 'hoy', 'ercis', 'malazgirt', 'silvan', 'urfa', 'halep', 'musul'],
    visual: {
      src: withBase('/images/arsiv/malazgirt-1071/step1b-aleppo-citadel-1754.jpg'),
      badge: 'TARİHÎ BAKIR GRAVÜR · 1754',
      caption: 'Alp Arslan’ın 26 Nisan 1071’de Kuşatmasını Kaldırıp Fırat–Musul–Hoy Hattına Döndüğü Halep Kalesi',
      credit: 'Alexander Drummond, Travels through Different Cities... as far as the Banks of the Euphrates (1754, Kamu Malı)',
      isEngraving: true,
      objectPosition: 'center 50%',
    },
  },
  {
    id: 'step-1c-romanos-erzurum',
    stepLabel: 'SAHNE 1C · ROMANOS’UN KUZEY ASKERÎ YOLU & SAVAŞ MECLİSİ',
    dateBadge: '13 Mart – Temmuz Başı 1071',
    locationBadge: 'Konstantinopolis · Helenopolis · Dorylaion · Krya Pege · Sivas · Koloneia · Erzurum',
    title: 'İçeride Çatlak, Dışarıda İhtişam: Erzurum Savaş Meclisi ve Bryennios’un Uyarısı',
    narrative: [
      '1068’de dul İmparatoriçe Eudokia ile evlenerek tahta çıkan Kapadokyalı general <strong>IV. Romanos Diogenes</strong>, Türkmen akınlarını durdurmak ve başkentteki rakip <strong>Dukas hanedanı</strong> karşısında otoritesini perçinlemek için 13 Mart 1071’de Konstantinopolis’ten çıkıp <strong>Helenopolis–İznik–Eskişehir (Dorylaion)</strong> üzerinden İç Anadolu’ya yürüdü. Seferde bizzat bulunan askeri yargıç <strong>Mihail Attaleiates</strong>’in kaydına göre Sivas kuzeybatısındaki <strong>Krya Pege</strong> konak yerinde Alman paralı askerlerin (<em>Nemitzoi</em>) isyanıyla daha yürüyüşte sarsıntı başladı.',
      '<strong>Sivas (Sebasteia)</strong>’tan sonra <strong>Şebinkarahisar (Koloneia)–Bayburt–Kop Geçidi (2.409 m)</strong> kuzey askeri karayolunu izleyen Romanos, Haziran sonunda <strong>Erzurum (Theodosioupolis)</strong>’a vardı. Sol kanat komutanının torunu <strong>Genç Nikephoros Bryennios</strong>’un (*Hyle Historias* I.13–14) ayrıntıyla aktardığı Erzurum savaş meclisinde, dedesi <strong>Yaşlı Bryennios</strong> ile <strong>İoseph Tarkhaniotes</strong> tahkimli Erzurum ovasında savunmada kalmayı önerdi; ancak Romanos bu uyarıyı reddedip iki aylık erzakla ileri harekât emri verdi.',
    ],
    highlightNote: {
      source:
        'Doğrudan Alıntı (Çeviri · 1. Kuşak Görgü Tanığı) · Mihail Attaleiates, Historia (§20.5, Bonn nşr. s. 148; CFHB 50, s. 115) · Krş. Genç Nikephoros Bryennios, Hyle Historias (I.13–14, CFHB 9, P. Gautier 1975)',
      text: '«İmparator orada [Theodosioupolis’te] azımsanmayacak sayıda gün kaldıktan sonra, ıssız ve kavimler [Türkler] tarafından çiğnenmiş bir ülkeden geçecekleri için herkesin iki aylık erzakla donanmasını tellallarla ilan ettirdi.»',
      tone: 'west',
    },
    camera: {
      center: [36.8, 39.95],
      zoom: 5.55,
      pitch: 44,
      bearing: 8,
    },
    activeRouteIds: ['romanos-march-1071'],
    focusCityIds: ['konstantinopolis', 'eskisehir', 'sivas', 'koloneia', 'erzurum', 'pasinler'],
    visual: {
      src: withBase('/images/arsiv/malazgirt-1071/step1c-erzurum-lynch-1901.jpg'),
      badge: 'TARİHÎ FOTOĞRAF BELGESİ · 1901',
      caption: 'Romanos Diogenes’in Haziran Sonu 1071’de İki Aylık Sefer İkmali Yaptırdığı ve Savaş Meclisini Topladığı Erzurum Kalesi',
      credit: 'H. F. B. Lynch, Armenia: Travels and Studies, Cilt II (1901, Kamu Malı)',
      objectPosition: 'center 48%',
    },
  },
  {
    id: 'step-1d-ahlat-split',
    stepLabel: 'SAHNE 1D · MALAZGİRT KUŞATMASI, BALİSTA OKLARI & AHLAT BÖLÜNMESİ',
    dateBadge: 'Temmuz Sonu – 23 Ağustos 1071',
    locationBadge: 'Erzurum · Hınıs · Bulanık · Malazgirt (Taşbaşı) · Ahlat · Erciş',
    title: 'Savaşı Başlamadan Kaybettiren Karar: Malazgirt’in Alınışı ve Ahlat Bölünmesi',
    narrative: [
      'Temmuz sonu–Ağustos başında <strong>Erzurum–Pasinler–Hınıs–Bulanık (Murat Nehri)</strong> hattından Malazgirt’e inen Romanos Diogenes, Sultan Alp Arslan’ın yakında olduğundan habersizdi. 1054’te Tuğrul Bey’e direnen Malazgirt kalesi bu kez kısa bir kuşatmayla Bizans’a teslim oldu — <strong>Prof. Dr. Adnan Çevik</strong> koordinatörlüğündeki saha araştırmaları ve kazılarda İç Kale güneydoğusundaki <strong>Taşbaşı Mevkii</strong>’nde bu çatışma katmanına ait <strong>11. yüzyıl ağır Bizans balista ok uçları</strong> gün yüzüne çıkarıldı. Romanos ana karargâhını kalenin güneydoğusundaki <strong>Kız Köprüsü</strong> hendekli sahasına kurarken, ordusunun en seçkin yarısını <strong>İoseph Tarkhaniotes</strong> ve Norman <strong>Roussel de Bailleul</strong> emrinde <strong>Ahlat</strong> üzerine ayırdı.',
      'Oysa Alp Arslan <strong>Erciş</strong>’e inmiş; öncü Türkmen beyi <strong>Sunduk et-Türkî</strong>’yi Ahlat’a sevk ederken kendisi Süphan Dağı’nın kuzeybatısındaki kırıklı bazalt platoyu tutarak ana ordugâhını güneydeki <strong>Selekutlu (Kurtulmuşoğlu)–Sarıdavut</strong> hattına yerleştirmişti. Sunduk Bey’in baskısıyla karşılaşan Tarkhaniotes ve Roussel, imparatorun acil çağrısına uymak yerine <strong>hiç haber vermeden Muş–Harput–Malatya üzerinden batıya çekildi</strong>. Romanos bir anda ~25.000–30.000 kişilik bir orduyla yalnız kaldı.',
    ],
    highlightNote: {
      source:
        'Kaynak Özeti · Mihail Attaleiates, Historia (§20.6–17, CFHB 50, s. 115–122 · 1. Kuşak Görgü Tanığı) & Adnan Çevik vd., 44. Kazı Sonuçları Toplantısı (2025) / Kütahya 2026 Sunumu',
      text: 'Attaleiates’in kaydına göre Türk kuvvetlerini az sanan İmparator, kendi yanındakilerden çok daha seçkin bir kolu Tarkhaniotes emrinde Ahlat’a ayırdı; ancak öncü baskısıyla karşılaşan bu komutanlar yardıma dönmek yerine Mezopotamya yönüne çekilerek ana orduyu yalnız bıraktı.',
      tone: 'west',
    },
    camera: {
      center: [41.55, 38.95],
      zoom: 6.75,
      pitch: 48,
      bearing: -16,
    },
    activeRouteIds: ['romanos-march-1071', 'alparslan-return-1071', 'alparslan-patnos-branch', 'tarchaneiotes-flight'],
    focusCityIds: ['bulanik', 'malazgirt', 'selekutu', 'ahlat', 'ercis', 'malatya'],
    visual: {
      src: withBase('/images/arsiv/malazgirt-1071/archaeology-balista-cevik2026.jpg'),
      badge: 'SAHA ARKEOLOJİSİ BULUNTUSU · 2020–2026',
      caption: 'Malazgirt Savaş Alanında Ele Geçen 11. Yüzyıl Ağır Kurmalı Yay (Balista) Ok Uçları ve Rekonstrüksiyonu',
      credit: 'Malazgirt Savaş Alanı Arkeolojisi Projesi Arşivi (Görsel paylaşım ve kullanım izni için Prof. Dr. Adnan Çevik’e teşekkürlerimizle)',
      objectPosition: 'center center',
      objectFit: 'contain',
    },
  },
  {
    id: 'step-1e-rahve-oath-envoys',
    stepLabel: 'SAHNE 1E · SELEKUTLU–AFŞİN HATTI, KÖR ALANLAR VE ELÇİLİK',
    dateBadge: '24 – 25 Ağustos 1071',
    locationBadge: 'Selekutlu–Sarıdavut · Afşin (Kufrî Çayı) · Çivi–Gezo Düzü · Kızköprü',
    title: 'Bazalt Eşiklerin Gizlediği Pusu, «Sulh Ancak Rey’de Olur!» Cevabı ve Attaleiates’in Uz Yemini',
    narrative: [
      'Malazgirt Savaş Alanı Arkeolojisi Projesi’nin 2020–2026 <strong>CBS görüş alanı (viewshed) analizleri</strong> ve arazi taramaları Selçuklu konumlanışının askeri mantığını ortaya koymuştur: Ana ordugâhını güneydeki <strong>Selekutlu (Kurtulmuşoğlu)–Sarıdavut</strong> hattına kuran Alp Arslan, <strong>Kufrî Çayı (Avaçivika Suyu)</strong> su koridorunu ve dört hâkim gözcü tepesini (<strong>Ziyaret Tepe 1.790 m</strong>, <strong>Seyrantepe 1.828 m</strong>, <strong>Afşin güney sırtı</strong>, <strong>Çamur Tepe 1.854 m</strong>) tuttu. 24 Ağustos’ta bu bazalt kör alanların gerisinden çıkan Selçuklu atlı okçuları <strong>Yaşlı Nikephoros Bryennios</strong>’u yaralayıp ileri atılan <strong>Nikephoros Basilakes</strong>’i esir aldı; 2022–2026 Afşin mezarlık kazılarında M-80’e ulaşan gömülerden <strong>30 bireyde yapılan kalibre C-14 analizlerinin MS 1020–1180 aralığında kümelenmesi</strong> ve <code>bilig</code> (2026) çalışmasında saptanan <strong>%32 kesici-delici silah travması</strong> bu çarpışma hattını somutlaştırır.',
      '25 Ağustos’ta Sultan Alp Arslan, Abbâsî Halifesi’nin elçisi <strong>Kâdî İbnü’l-Muhallebân</strong> ve Emîr <strong>Savtegin</strong> ile onurlu bir barış teklif etti. Romanos bu adımı zayıflığa yorarak <em>«Mütareke ancak Rey’de olur; biz İsfahan’da kışlarız, atlarımız Hemedan’da!»</em> yanıtını verdi. İbnü’l-Muhallebân’ın cevabı ise tarihe geçti: <em>«Atlarınızın Hemedan’da kışlayacağı doğrudur; ama sizin nerede kışlayacağınızı bilemem.»</em>',
    ],
    highlightNote: {
      source:
        'Doğrudan Alıntı (Çeviri · 2. Kuşak Bölgesel Kaynak) · İbnü’l-Ezrak el-Fârikî, Târîhu Meyyâfârikîn ve Âmid (Faruk Sümer & Ali Sevim, TTK 1971, Metinler s. 4, Tercümeler s. 4)',
      text: '«İbnü’l-Muhallebân Sultan’ın yanından Rum Kralı’na gitti; Kral ona: "Öyleyse biz İsfahan’da kışlarız, hayvanlar [atlar] ise Hemedan’da!" dedi. İbnü’l-Muhallebân ise ona: "Hayvanların Hemedan’da kışlayacağı doğrudur; fakat senin [nerede kışlayacağını] bilemem!" karşılığını verdi.»',
      tone: 'witness',
    },
    camera: {
      center: [42.61, 39.085],
      zoom: 10.6,
      pitch: 58,
      bearing: 132,
    },
    activeRouteIds: ['romanos-march-1071', 'alparslan-return-1071', 'alparslan-patnos-branch'],
    focusCityIds: ['malazgirt', 'afsin', 'selekutu', 'rahve', 'ziyarettepe'],
    visual: {
      src: withBase('/images/arsiv/malazgirt-1071/step1e-sipan-patnotz-lynch.jpg'),
      badge: 'TARİHÎ TOPOGRAFİK BELGE · 1901',
      caption: 'Süphan Dağı (4.058 m) ve Kuzeybatısındaki Kırıklı Volkanik Plato: Pusuları Gizleyen Bazalt Sırtlar',
      credit: 'H. F. B. Lynch, Armenia: Travels and Studies, Fig. 116 (1901, Kamu Malı)',
      objectPosition: 'center 52%',
    },
  },
  {
    id: 'step-1f-friday-battle',
    stepLabel: 'SAHNE 1F · 26 AĞUSTOS CUMA · SAHTE RİCAT VE KURT KAPANI',
    dateBadge: '26 Ağustos 1071 Cuma (27 Zilkade 463)',
    locationBadge: 'Çivi–Gezo–Gülkoru Düzü · Sabun Tepe (1.645 m) · Seyrantepe (1.828 m) · Ziyaret Tepe (1.790 m)',
    title: 'Bryennios’un Anlattığı Pusu Kapanı, Gülkoru Çemberi ve Andronikos Dukas’ın Çekilişi',
    narrative: [
      '26 Ağustos Cuma günü <strong>Genç Nikephoros Bryennios</strong>’un (*Hyle Historias* I.15–16) teknik askerî dille kaydettiği üzere Selçuklu ordusu klasik falanks dizilişini reddetti: Sultan Alp Arslan hâkim sırtlara (<strong>Seyrantepe 1.828 m</strong> hattına) çekilip muharebeyi uzaktan yönetirken, güvendiği komutanı <strong>Taranges</strong>’e (Savtegin) kuvvetleri çok sayıda pusu bölüğüne ayırma emri verdi. İlk aşamada (öğleden önce–ikindi arası) Selçuklu merkez atlı okçuları <strong>Çivi Düzü</strong> ve <strong>Gezo Düzü</strong> boyunca kontrollü <strong>sahte ricatla</strong> Bizans hatlarını <strong>Gülkoru Düzü (Büyükdua)</strong> yönüne çekti.',
      'İkinci aşamada (öğleden sonra–akşamüstü) savunmasız Kızköprü kampını düşünen Romanos dönüş için imparatorluk sancağını geriye çevirdi. İşte o anda artçı komutanı <strong>Andronikos Dukas</strong>, <em>«İmparator yenildi!»</em> şayiasıyla ihtiyat tümenlerini alandan çekti. <strong>Ziyaret Tepe (1.790 m) – Örenşar</strong> ile <strong>Afşin – Kufrî</strong> kanatlarından kapanan <strong>kurt kapanı</strong> içinde elinden yaralanan İmparator’u Gevherâyin’in bir gulâmı esir aldı; <strong>Günbeli Köyü</strong>’nde çıkan IV. Romanos altın sikkeleri, <strong>2023–2024 kurşun mühürleri</strong> ve <strong>2026 Çivi Düzü Gazneli Mesud gümüş sikkeleri</strong> bu çarpışma hattının doğrudan maddi tanıklarıdır.',
    ],
    highlightNote: {
      source:
        'Doğrudan Alıntı (Çeviri · 1. Kuşak Aile/Askerî Tanıklık) · Genç Nikephoros Bryennios, Hyle Historias (I.15–16, CFHB 9, nşr. P. Gautier 1975, s. 113–115)',
      text: '«Türkler ne falankslar ne de düzenli bölükler halinde dizildiler [...] Taranges orduyu pek çok kısma bölerek tuzaklar ve pusular kurdu, Romalıların saflarını çepeçevre sarıp her yönden ok yağdırmalarını emretti. Romalılar kaçıyor gibi görünen Türkleri takip ettikçe bu pusulara düşüp ağır kayıplara uğradılar.»',
      tone: 'witness',
    },
    camera: {
      center: [42.652, 39.098],
      zoom: 11.4,
      pitch: 60,
      bearing: 148,
    },
    activeRouteIds: ['romanos-march-1071', 'alparslan-return-1071', 'alparslan-patnos-branch'],
    focusCityIds: ['malazgirt', 'afsin', 'selekutu', 'rahve', 'ziyarettepe'],
    visual: {
      src: withBase('/images/arsiv/malazgirt-1071/step1f-manzikert-walls-lynch.jpg'),
      badge: 'TARİHÎ SURLAR VE SÜPHAN · 1901',
      caption: '1054’te Tuğrul Bey’e Direnen Malazgirt Kalesi’nin Tarihi Siyah Bazalt Çift Surları, Burçları ve Arka Planda Süphan Dağı',
      credit: 'H. F. B. Lynch, Armenia: Travels and Studies, Cilt II (1901, Kamu Malı)',
      objectPosition: 'center 45%',
    },
  },
  {
    id: 'step-1g-treaty-blinded-nicaea',
    stepLabel: 'SAHNE 1G · ÇÖKEN BARIŞ VE 1075 İZNİK',
    dateBadge: 'Eylül 1071 – 1081 (Merkez: 1072 & 1075)',
    locationBadge: 'Malazgirt · Kütahya · Kınalıada · İznik',
    title: 'Barışı Yırtan Darbe: Romanos’un Kör Edilişi ve Türkleri Marmara Kıyısına Taşıyan Bizans İç Savaşı',
    narrative: [
      'Alp Arslan esir imparatoru sekiz gün sofrasında ağırladı; sınır kalelerinin iadesi, <strong>1.500.000 dinar fidye</strong> ve <strong>yıllık 360.000 dinar vergi</strong> karşılığında 50 yıllık barış imzalayarak onu kendi kaftanı ve 100 gulâm muhafızla uğurladı. Eğer Konstantinopolis bu antlaşmaya uysaydı, İç ve Batı Anadolu Bizans elinde kalacaktı.',
      'Fakat başkentte <strong>Caesar İoannes Dukas</strong> ve çağdaş saray tarihçisi <strong>Mihail Psellos</strong>’un da parçası olduğu darbeyle VII. Mihail tek imparator ilan edildi. Üç metropolitin dokunulmazlık yeminine güvenip teslim olan Romanos’un <strong>29 Haziran 1072’de Kütahya’da</strong> gözlerine mil çekildi; yaraları enfeksiyon kapan imparator <strong>4 Ağustos 1072’de Kınalıada’da</strong> öldü. Antlaşmanın hükümsüz kaldığını gören Türkmen beyleri Anadolu’ya akarken, 1072–1081 arasındaki her Bizans taht adayı rakiplerini ezmek için <strong>Kutalmışoğlu Süleyman Şah</strong>’ı bizzat davet etti ve <strong>1075’te İznik</strong> Türkiye Selçuklu başkenti oldu.',
    ],
    highlightNote: {
      source:
        'Kaynak Özeti · Mihail Attaleiates (§21.8–9, CFHB 50, s. 137–139), Mihail Psellos (Khronographia, VII · çağdaş saray aktörü) & Ğarsü’n-Ni‘me / Sıbt İbnü’l-Cevzî (Sümer & Sevim, TTK 1971, Tercümeler s. 36–39)',
      text: 'Üç metropolitin yeminli güvencesine rağmen Dukas iktidarı Kütahya’da Romanos’un gözlerine mil çektirdi; esir imparator elinde kalan 200.000 altın ve mücevherli kapları sözüne sadakatle Sultan’a gönderdiyse de Konstantinopolis darbesiyle 50 yıllık antlaşma fiilen hükümsüz kaldı.',
      tone: 'east',
    },
    camera: {
      center: [33.8, 39.8],
      zoom: 5.4,
      pitch: 38,
      bearing: -10,
    },
    activeRouteIds: ['captivity-and-1075'],
    focusCityIds: ['malazgirt', 'kutahya', 'kinaliada', 'konstantinopolis', 'iznik'],
    visual: {
      src: withBase('/images/arsiv/malazgirt-1071/step1g-nicaea-seljuk-bnf.jpg'),
      badge: 'ORTAÇAĞ EL YAZMASI TEZHİBİ · BNF',
      caption: '1075’te Kutalmışoğlu Süleyman Şah’ın Başkent Yaptığı Selçuklu İznik (Nikaia) Surları ve Göl Savunması',
      credit: 'Guillaume de Tyr, Histoire d’Outremer, Bibliothèque nationale de France (Kamu Malı)',
      objectPosition: 'center 34%',
    },
  },
];

export const malazgirtPropagandaCases: PropagandaCase[] = [
  {
    id: 'army-600k-myth',
    badge: 'VAKA 01 · ORDU SAYILARI VE «10.000 KÜRT» RİVAYETİ KRİTİĞİ',
    title: '«600 Bin Kişilik Bizans Ordusu» ve Geç Kaynaklardaki «10.000 Düzenli Kürt Birliği» İddiası',
    verdict: 'Retorik Şişirme · ~15.000 Selçuklu vs. ~25.000–30.000 Bizans',
    claimTag: 'GEÇ DÖNEM DERLEMELERİNDEKİ VE POPÜLER SÖYLEMDEKİ İDDİA ÖZETİ',
    claimSource:
      '3. Kuşak Geç Derlemeler · İbnü’l-Esîr (200.000 Bizans), Sıbt İbnü’l-Cevzî (400–600 bin Bizans; muğlak «10.000 Kürt») & 14. yy İbnü’d-Devâdârî (krş. Sümer & Sevim, TTK 1971)',
    claimQuote:
      'Geç dönem derlemelerindeki mübalağalı sayı kalıpları: 13. yüzyıl müellifleri Bizans ordusunu 200.000 ila 600.000 kişi olarak aktarır; popüler tarihte ise Sıbt İbnü’l-Cevzî ile 14. yüzyıl müellifi İbnü’d-Devâdârî’de muğlak biçimde geçen «10.000 Kürt / yerel gönüllü» cümlesi, Selçuklu safında 10.000 kişilik düzenli bir Kürt süvari ordusu varmış gibi sunulur.',
    critiqueSource:
      'İmâdüddin el-İsfahânî / el-Bündârî · Faruk Sümer & Ali Sevim (TTK 1971) · Prof. Dr. Adnan Çevik (2024/2026) · Attaleiates & Genç Bryennios',
    critiqueAnalysis:
      '11. yüzyıl Doğu Anadolu yol ve su kapasitesinin 200.000 askeri beslemesi fiziksel olarak imkânsızdır; Bizans’ın toplam sefer gücü ~45.000–50.000 civarındaydı ve Ahlat’ta Tarkhaniotes–Roussel kolunun ayrılmasıyla sahada ~25.000–30.000 (süvari ve piyade) Bizans askeri kaldı. Karşı cephede savaş sahnesinin en güvenilir İslam kaynaklarından İmâdüddin el-İsfahânî (el-Bündârî, Zübdetü’n-Nusra) Alp Arslan’ın ana vurucu gücünü «ölmek ve öldürmekte mahir 15.000 Türk atlısı» olarak kaydeder ve başka bir düzenli birlikten söz etmez. Geç kaynaklarda geçen «10.000» rakamı ise düzenli bir Kürt ordusu değil, bölge aşiretlerinden Kürt, Arap ve Deylemlilerin de dahil olduğu düzensiz gönüllü kalabalığına işaret eder — ana muharebe bu gönüllülerle değil, tecrübeli 15.000 Türk süvarisiyle kazanılmıştır.',
  },
  {
    id: 'uz-pecheneg-mass-defection',
    badge: 'VAKA 02 · SAVAŞ ORTASINDA TOPLU SAF DEĞİŞTİRME EFSANESİ',
    title: '«Uz ve Peçeneklerin Tamamı Savaşın Ortasında Alp Arslan Safına Geçti» İddiası',
    verdict: '50 Yıl Sonraki Abartı · 1. Kuşak Görgü Tanığı Yalanlıyor',
    claimTag: '2. KUŞAK ERMENİ KRONİĞİNDEKİ İDDİA ÖZETİ',
    claimSource: '2. Kuşak Kaynak Özeti · Urfalı Mateos Vekâyinâmesi (II. Kısım, §37, 520 Erm. / 1071; çev. H. D. Andreasyan, TTK 1962, s. 141–145)',
    claimQuote:
      'Urfalı Mateos anlatısının özeti: Muharebenin en şiddetli anında İmparator’un sağ ve sol kanadında yer alan Uz ile Peçenek paralı askerlerinin savaş ortasında topluca Selçuklu safına geçerek Bizans ordusunu çökerttiği ileri sürülür.',
    critiqueSource: '1. Kuşak Görgü Tanığı Mihail Attaleiates (Historia, §20.16–23, CFHB 50, s. 122–126) & Genç Nikephoros Bryennios (I.16–17)',
    critiqueAnalysis:
      'Kampta bizzat bulunan yüksek yargıç Attaleiates gerçeği gün gün kaydeder: Savaş gününden iki gün önce (24 Ağustos) Bryennios kolundaki küçük bir Uz bölüğü karşıdaki soydaşlarına katılmıştır. Bunun üzerine bizzat Attaleiates kalan Uzlara kendi ata töreleriyle sadakat yemini ettirmiş ve Uzların büyük çoğunluğu 26 Ağustos akşamına dek Bizans safında savaşmıştır. Asıl çöküşü yaratan Türk paralı askerlerin ihaneti değil, Bizanslı aristokrat Andronikos Dukas’ın ihtiyat tümenlerini meydandan kaçırmasıdır.',
  },
  {
    id: 'footstool-boccaccio-myth',
    badge: 'VAKA 03 · RÖNESANS GÖRSEL PROPAGANDASI',
    title: '«Alp Arslan Esir İmparatoru Atına Binerken Binek Taşı Olarak Kullandı» Kurgusu',
    verdict: 'Sâsânî Klişesinin Rönesans Kopyası',
    claimTag: '14.–15. YÜZYIL BATI EDEBİYATINDAKİ KURGU ÖZETİ',
    claimSource: 'Kurgu Özeti · Giovanni Boccaccio, De casibus virorum illustrium (Kitap IX, Bölüm 9 · ykl. 1360)',
    claimQuote:
      'Boccaccio’nun 14. yüzyıl Latin edebiyatına soktuğu kurgunun özeti: Doğu hükümdarının, esir Roma İmparatoru Romanos’u her atına binişinde ve inişinde yere yüzüstü yatırıp boynuna basarak binek taşı gibi kullandığı iddia edilir.',
    critiqueSource: '1. Kuşak Tanıklar · Mihail Attaleiates (§20.24–25) & Ğarsü’n-Ni‘me es-Sâbî Çekirdeği (Sümer & Sevim, TTK 1971)',
    critiqueAnalysis:
      'Hem çağdaş Bağdat divan kaydı hem Bizans görgü tanığı bu efsaneyi kökünden çürütür: İlk karşılaşmada çadıra getirilen esirin yere kapandırılıp azarlandığı doğrudur; fakat hemen ardından Alp Arslan onun bağlarını çözdürmüş, kucaklamış, kendi elbise ve külâhını giydirmiş ve 8 gün boyunca kendi sofrasına oturtup "söz ve tuz" paylaşmıştır. Boccaccio, M.S. 260’ta Sâsânî Kralı I. Şâpûr’un Roma İmparatoru Valerianus’a yaptığı antik anlatıyı 1100 yıl sonrasına kopyalamıştır.',
  },
  {
    id: 'anatolia-one-day-fall',
    badge: 'VAKA 04 · «OVA YANILGISI» VE ASKERÎ İNDİRGEMECİLİK',
    title: '«Düz Bir Ovada Klasik Meydan Savaşı Yapıldı ve Anadolu Bir Günde Düştü» Söylemi',
    verdict: 'Kırıklı Volkanik Plato + 1072–81 İç Savaşı',
    claimTag: 'MASA BAŞI COĞRAFYA VE POPÜLER TARİH ÖZETİ',
    claimSource: 'Yaygın Masa Başı Harita ve Popüler Tarih Klişesi Özeti',
    claimQuote:
      'Popüler anlatıların özeti: Malazgirt’in dümdüz bir ova olduğu, iki ordunun bu düz ovada klasik bir meydan muharebesiyle çarpışıp Bizans ordusunun bütünüyle imha edildiği ve Anadolu’nun salt kuşatmalarla birkaç yılda düştüğü varsayılır.',
    critiqueSource: 'Malazgirt Savaş Alanı Arkeolojisi & CBS Bulguları (Prof. Dr. Adnan Çevik, 2020–2026) + Attaleiates & Bryennios',
    critiqueAnalysis:
      'Malazgirt’in güneydoğusunda düz bir ova yoktur: 153 km²’lik muharebe sahası, Süphan volkanizmasının lav akıntılarıyla bölünmüş 1.550–1.854 m rakımlı kırıklı bir bazalt platodur. Prof. Dr. Adnan Çevik ekibinin CBS ve yüzey taramaları, Selçuklu ana ordugâhının güneyde Selekutlu–Sarıdavut hattında olduğunu, Sabun Tepe (1.645 m), Ziyaret Tepe (1.790 m), Seyrantepe (1.828 m) ve Çamur Tepe (1.854 m) sırtlarıyla pusuların gizlendiğini göstermiştir. Üstelik Bizans kayıp oranı %10–20 civarındaydı; Anadolu’yu kalıcı Türk yurduna çeviren asıl etken 1072’de Dukas darbesinin çadır barışını yırtması ve 1072–1081 iç savaşında Bizans taht adaylarının Türkleri bizzat İznik ile Üsküdar’a davet etmesidir.',
  },
];

export const malazgirtVerifiedFacts = [
  {
    title: '1. Tarihte Savaş Meydanında Esir Düşen İlk ve Tek Bizans İmparatoru',
    sources: 'Mihail Attaleiates (§20.23), Genç Nikephoros Bryennios (I.17), Ğarsü’n-Ni‘me Çekirdeği, Aristakes Lastivertsi',
    detail:
      'M.S. 260’ta Roma İmparatoru Valerianus’un Sâsânîlere esir düşmesinden 811 yıl sonra ilk kez bir Doğu Roma (Bizans) imparatoru bizzat muharebe hattında elinden yaralanarak Müslüman bir hükümdara esir düştü. Bu psikolojik şok Bizans’ın "yenilmez imparatorluk" doktrinini geri dönülmez biçimde sarstı.',
  },
  {
    title: '2. Sekiz Günlük «Tuz ve Söz Ortaklığı» ile Onurlu Çadır Antlaşması',
    sources: 'Mihail Attaleiates (§20.24–25) & Ğarsü’n-Ni‘me → İbnü’l-Cevzî / Sıbt (Faruk Sümer & Ali Sevim, TTK 1971)',
    detail:
      'Karşı cephenin görgü tanığı Attaleiates, Alp Arslan’ın esir Romanos’u aşağılamak şöyle dursun sekiz gün kendi sofrasında ağırladığını, yakın dostlarının esirlerini fidyesiz bağışladığını ve Tanrı’nın kibirli tarafı değil adil davranan tarafı muzaffer kıldığını açıkça yazar.',
  },
  {
    title: '3. Kütahya’da Bozulup Yırtılan Yemin ve Anadolu’nun Kalıcı Dönüşümü',
    sources: 'Attaleiates (§21.8–9), Mihail Psellos (Khronographia), Genç Bryennios & Kartlis Tskhovreba',
    detail:
      'Konstantinopolis sarayı üç metropolitin yeminini çiğneyip 29 Haziran 1072’de Romanos’un gözlerine mil çekince hem iç meşruiyet hem de Selçuklu ile imzalanan sınır antlaşması çöktü; Doğu’da ilk Türk beylikleri, Batı’da 1075 İznik merkezli Türkiye Selçuklu Devleti ve Kafkasya’da "Didi Turkoba" (Büyük Türk İstilası) dönemi başladı.',
  },
];

export const alpArslanCommanderProfile = {
  pill: 'HÜKÜMDAR VE KOMUTAN DOSYASI',
  name: 'Sultan Muhammed Alp Arslan',
  subtitle: 'Büyük Selçuklu Sultanı · «Ebü’l-Feth» (1029 – 24 Kasım 1072, Berzem / Merv)',
  highlightBox: {
    leftTitle: 'ALP',
    leftHtml: 'Eski Türkçe askeri unvan: <em>"Yiğit, kahraman, zorlu sınavlardan geçmiş bahadır muharip"</em>',
    operator: '+',
    rightTitle: 'ARSLAN',
    rightHtml: 'Selçuklu–Karahanlı egemenlik geleneğinde hükümdarlık kudreti (İslami adı: <em>Adudüddevle Muhammed</em>)',
  },
  factsHtml: [
    '<strong>Hanedan ve Yetişme:</strong> Horasan hâkimi <strong>Çağrı Bey Dâvûd</strong>’un oğlu, 1054’te Malazgirt’i kuşatan Tuğrul Bey’in yeğenidir. Genç yaşta Horasan sınır ordularını yönetmiş; 1063’te amcasının ölümü ve Kutalmış isyanının bastırılmasıyla Büyük Selçuklu tahtını tek elde toplamıştır.',
    '<strong>Devlet Aklı ve Vezirlik Mimarisi:</strong> Askeri dehasını <strong>Vezir Nizâmülmülk</strong>’ün bürokratik ve ilmî teşkilatıyla (<em>Nizâmiye Medreseleri</em> ve <em>iktâ</em> düzeni) birleştirmiş; Malazgirt öncesi olası bir felakette devletin çökmemesi için Nizâmülmülk’ü Hemedan’a geri gönderecek kadar soğukkanlı bir stratejisttir.',
    '<strong>Trajik Sonu:</strong> Malazgirt’ten yalnızca 15 ay sonra Batı Karahanlı seferinde Ceyhun kıyısındaki Berzem kale dizdarı <strong>Yûsuf el-Hârezmî</strong>’nin çizmesinden çıkardığı hançerle yaralanmış; esir aldığı Romanos Diogenes’ten sadece 3,5 ay sonra, 43 yaşında vefat etmiştir.',
  ],
};

export const malazgirtStrategicReasons = {
  pill: 'STRATEJİK PERDE ARKASI',
  title: 'Alp Arslan 1071 Baharında Neden Musul–Hoy Hattından Dönüp Süphan Platosu’nu Seçti?',
  items: [
    {
      num: '01',
      title: 'Asıl Büyük Hedef Fâtımî Kahire’si ve Sünnî İslam Birliği İdi',
      text: 'Alp Arslan Halep’e Anadolu’yu istila etmek için değil, Bağdat Abbâsî Halifesi adına Mısır’daki Şiî Fâtımî Halifeliği’ni ortadan kaldırmak için inmişti; Bizans ile kalıcı bir sınır ateşkesi onun asıl stratejik tercihiydi.',
    },
    {
      num: '02',
      title: 'Neden Hoy Toplanma Üssü? 15.000 Seçkin Türk Atlısı ve Yedek At Çayırları',
      text: 'Ağustos 1070’te Hemedan’dan Halep’e yürüyen Sultan, 26 Nisan 1071’de geri dönüp Musul’da yorgun birlikleri terhis etti ve Nizâmülmülk’ü Hemedan’a yolladı; kendisi ise binlerce yedek atı (cenîbe) besleyebilen Hoy–Selmas yaylalarına çıkarak İmâdüddin el-İsfahânî’nin «ölmek ve öldürmekte mahir 15.000 Türk atlısı» diye kaydettiği çevik süvari ordusunu kurdu.',
    },
    {
      num: '03',
      title: '1054 Kuşatmasının Tecrübesi ve 1064 Kafkasya Kilidi',
      text: 'Tuğrul Bey’in 1054 Malazgirt Kuşatması bölge coğrafyasını ve bazalt surların yapısını Selçuklu kurmayına yakından tanıtmıştı; 1064 Ahılkelek–Ani fethi sonrası Gürcü Kralı IV. Bagrat ile sağlanan denge de 1071’de kuzey kanadını tamamen güvenceye aldı.',
    },
    {
      num: '04',
      title: 'Selekutlu–Sarıdavut Ordugâhı ve Dört Gözcü Tepesinin Görüş Üstünlüğü',
      text: 'Erciş’ten sevk edilen Sunduk Bey Ahlat önünde Tarkhaniotes–Roussel kolunu bozarken, Alp Arslan düz batı arazisi yerine güneyde Selekutlu–Sarıdavut karargâhını, Kufrî Çayı su kilidini ve Ziyaret Tepe (1.790 m), Seyrantepe (1.828 m) ile Çamur Tepe (1.854 m) sırtlarını tutarak Bizans ordusunu kırıklı bazalt platoya çekti.',
    },
  ],
};

export const malazgirtArmySegments = [
  {
    id: 'ghulams',
    label: 'Saray Hassa Gulâmları (Ğulâmân-ı Sarây · Çift Atlı Ağır Zırhlı Çekirdek)',
    shareText: '~%25 – %27 (~4.000 Kapıkulu · Tamamı Süvari)',
    percent: 27,
    color: '#d99b4e',
    commandNote: 'Sa‘düddevle Gevherâyin ve Serhenk Savtegin (Bryennios’ta Taranges) komutasındaki hassa süvarileri',
    detail:
      'Halep’ten Fırat’ı geçerken Sultan’ın yanından hiç ayrılmayan profesyonel saray muhafızlarıdır. Ğarsü’n-Ni‘me çekirdeğine (el-Muntazam / Sıbt; Sümer & Sevim 1971) göre Sultan’ın muharebede asıl güvendiği çekirdek bu 4.000 çift atlı (cenîbe) memlük süvarisiydi; Romanos Diogenes’i esir alan genç asker de Gevherâyin’in gulâmlarındandı.',
  },
  {
    id: 'turkmen-cavalry',
    label: 'Oğuz / Türkmen Süvarileri ve Uç Beyleri («Ölmek ve Öldürmekte Mahir» Atlı Okçular)',
    shareText: '~%65 – %68 (~11.000 · Hassa ile 15.000 Türk Atlısı)',
    percent: 66,
    color: '#2cc5b3',
    commandNote: 'İmâdüddin el-İsfahânî’nin vurguladığı tecrübeli Türk süvari çekirdeği (Sunduk, Afşin, Artuk Beyler)',
    detail:
      'Hoy, Azerbaycan ve Doğu Anadolu uçlarından katılan yüksek manevra kabiliyetli bileşik yaylı atlı okçulardır. Savaş sahnesinin en güvenilir İslam kaynaklarından İmâdüddin el-İsfahânî (el-Bündârî, Zübdetü’n-Nusra; Sümer & Sevim 1971), 4.000 saray gulâmıyla birlikte bu toplam 15.000 seçkin Türk atlısının ana muharebeyi bizzat gerçekleştiren vurucu güç olduğunu ısrarla vurgular.',
  },
  {
    id: 'local-volunteers',
    label: 'Bölge Gönüllüleri (Kürt, Arap ve Deylemlilerden Oluşan Düzensiz Gönüllü Katılımı)',
    shareText: 'İlave Gönüllü (~10.000 Rivayeti · Ana Muharebe Dışı)',
    percent: 7,
    color: '#a78bfa',
    commandNote: 'Düzenli ordu unsuru değil «gönüllü» vurgusu kritiktir; İmâdüddin ana çarpışmada yalnızca 15.000 Türk atlısını anar',
    detail:
      'İslam kaynaklarında (Sıbt, İbnü’d-Devâdârî; Sümer & Sevim 1971) 15.000 tecrübeli Türk atlısına ilaveten bölgedeki Kürt aşiretleri de dahil olmak üzere Kürt, Arap ve Deylemlilerden oluşan 10.000 kadar gönüllünün katıldığı zikredilir. Bu «gönüllü» vurgusu tarihsel olarak belirleyicidir: Düzenli bir birlik değillerdir ve ana muharebe bu gönüllülerle değil, tecrübeli Türk süvari birlikleriyle yapılmıştır; nitekim savaş sahnesinin en güvenilir kaynağı İmâdüddin el-İsfahânî bunu sıklıkla vurgular ve muharebede başka hiçbir düzenli unsurdan bahsetmez.',
  },
];

export const malazgirtChronicleStages: ChronicleStage[] = [
  {
    id: 'stage-4a-friday-battle',
    stageBadge: 'AŞAMA 4A · 26 AĞUSTOS 1071 CUMA (27 ZİLKADE 463 · SAHTE RİCAT & KURT KAPANI)',
    stageTitle: 'Bryennios’un Pusu Anatomisi, Attaleiates’in İhanet Tanıklığı ve Bağdat Divan Çekirdeği',
    stageLead:
      'Aynı Cuma gününü bir yanda <strong>1. kuşak Bağdat saray çekirdeği</strong> (<em>Ğarsü’n-Ni‘me → el-Muntazam</em>, Faruk Sümer &amp; Ali Sevim 1971) ile 13. yüzyılda klasikleşen <em>el-Kâmil</em> anlatısından; diğer yanda bizzat savaş meydanındaki <strong>Mihail Attaleiates</strong> ve sol kanat komutanının torunu <strong>Genç Nikephoros Bryennios</strong>’un Ortaçağ Yunancası satırlarından yan yana okuyun.',
    bannerVisual: malazgirtHeroVisuals.battleManzikert4A,
    east: {
      pill: '1. KUŞAK BAĞDAT ÇEKİRDEĞİ & SÜMER–SEVİM (1971)',
      date: '27 Zilkade 463 Cuma · el-Muntazam (1. Kuşak Çekirdek) & el-Kâmil (3. Kuşak)',
      titleHtml: 'Ğarsü’n-Ni‘me → İbnü’l-Cevzî (<em>el-Muntazam</em>) &amp; İbnü’l-Esîr (<em>el-Kâmil</em>)',
      authorDesc:
        'Kaynak hiyerarşisi ayrımı: Çağdaş Bağdat saray kâtibi Ğarsü’n-Ni‘me’nin (ö. 1088) esir teşhisi ve gulâm Şâzî/Şâdî kaydı (el-Muntazam, Haydarâbâd c. VIII, s. 262; Beyrut 1992, c. XVI, s. 125; Sümer & Sevim, TTK 1971, Metinler s. 13, Tercümeler s. 14) 1. kuşak çekirdektir; Cuma hutbesi ve beyaz kefen hitabeti ise 13. yy 3. kuşak derleyicisi İbnü’l-Esîr’de (el-Kâmil, c. X, s. 43; Sümer & Sevim, Metinler s. 22–23, Tercümeler s. 25–26) edebi zirvesine ulaşır.',
      origLang: 'ar',
      origScript:
        '«[المنتظم — عن غرس النعمة المعاصر]: وَاسْتَحْضَرَ غُلَامًا يُسَمَّى «شَاذِي» كَانَ مَضَى دَفَعَاتٍ مَعَ الرُّسُلِ إِلَى مَلِكِ الرُّومِ [...] فَمَضَى فَرَآهُ ثُمَّ عَادَ فَقَالَ: «هُوَ هُوَ!» [...] [الكامل لابن الأثير — القرن ١٣]: فَلَمَّا كَانَتْ تِلْكَ السَّاعَةُ صَلَّى بِهِمْ، وَبَكَى السُّلْطَانُ [...] وَقَالَ لَهُمْ: «مَنْ أَرَادَ الِانْصِرَافَ فَلْيَنْصَرِفْ، فَمَا هَاهُنَا سُلْطَانٌ يَأْمُرُ وَيَنْهَى»، وَعَقَدَ ذَنَبَ فَرَسِهِ بِيَدِهِ، وَفَعَلَ عَسْكَرُهُ مِثْلَهُ، وَلَبِسَ الْبَيَاضَ، وَتَحَنَّطَ، وَقَالَ: «إِنْ قُتِلْتُ فَهَذَا كَفَنِي» [...] وَأُسِرَ مَلِكُ الرُّومِ، أَسَرَهُ بَعْضُ غِلْمَانِ كُوهَرَائِينَ.»',
      translationParagraphsHtml: [
        '<strong>[1. Kuşak Çağdaş Bağdat Çekirdeği — Ğarsü’n-Ni‘me → el-Muntazam, Sümer &amp; Sevim 1971, s. 14]:</strong> «[Sultan, esir alınan kişinin gerçekten Bizans İmparatoru olduğundan emin olmak için] elçilerle birlikte defalarca Rum Kralı’nın huzuruna gitmiş olan <strong>"Şâzî [Şâdî]"</strong> adlı gulâmı getirtti [...] o da gidip onu gördü, sonra dönüp: <mark class="hl-east">"Odur, bizzat kendisidir!"</mark> dedi.» <em>(Erken 12. yy tanığı İbnü’l-Kalânisî de [Sümer &amp; Sevim 1971, s. 1–3] muharebenin 27 Zilkade 463 / 26 Ağustos 1071 Cuma günü yapıldığını ve Romanos’un esir düştüğünü teyit eder.)</em>',
        '<strong>[3. Kuşak Geç Sentez — İbnü’l-Esîr, el-Kâmil, 13. yy, Sümer &amp; Sevim 1971, s. 25–26]:</strong> «O saat [Cuma hutbesi vakti] gelince Sultan onlara namaz kıldırdı ve ağladı [...] <mark class="hl-east">"Kim ayrılıp gitmek isterse gitsin; zira burada emreden ve yasaklayan bir sultan yoktur!"</mark> dedi. Atının kuyruğunu kendi eliyle bağladı; askeri de onun gibi yaptı. <mark class="hl-east">Beyazlar giydi, kefenlik ıtır [hanût] süründü ve: "Eğer öldürülürsem bu benim kefenimdir!"</mark> dedi. [...] Rum Kralı esir alındı; onu [Sa‘düddevle] Gevherâyin’in gulâmlarından biri yakaladı.»',
      ],
    },
    west: {
      pill: '1. KUŞAK BİZANS TANIKLARI · BRYENNİOS & ATTALEİATES',
      date: '26 Ağustos 1071 · Hyle Historias (I.15–16) & Historia (§20.21–23)',
      titleHtml: 'Genç Nikephoros Bryennios &amp; Mihail Attaleiates',
      authorDesc:
        'İki 1. kuşak Bizans tanığı bir arada: (1) Sol kanat komutanı Yaşlı Nikephoros Bryennios’un aynı adlı torunu Genç Nikephoros Bryennios (Hyle Historias, I.15–16, CFHB 9, nşr. P. Gautier 1975, s. 113–115 — Selçuklu pusu taktiğinin en net askeri tasviri) ve (2) Bizans karargâhında bizzat bulunan askeri yargıç Mihail Attaleiates (Historia, §20.21–23, CFHB 50, nşr. E. Tsolakis 2011, s. 124–126).',
      origLang: 'el',
      origScript:
        '«[Νικηφόρος Βρυέννιος, Ὕλη Ἱστορίας I.15–16]: Οἱ δὲ Τοῦρκοι τὸν βασιλέα βλέποντες παρατάττοντα τὸν στρατόν, οὐ κατὰ φάλαγγας οὐδὲ κατὰ λόχους – οὐδὲ γὰρ ἐβούλοντο Ῥωμαίοις εἰς χεῖρας ἐλθεῖν – ἡσύχασαν· ἀλλ’ ὁ μὲν σουλτάνος πόρρω που ἱστάμενος τὰ πρὸς πόλεμον διετάττετο, ἀνδρὶ δέ τινι ἐκτομίᾳ τὰ μέγιστα παρ’ αὐτῷ δυναμένῳ, Ταράγγης τούτῳ τὸ ὄνομα, τὰς πλείστας δυνάμεις παραδοὺς κύριον τοῦ πολέμου τοῦτον ἀπέδειξεν. Ὁ δὲ εἰς πολλὰ μέρη τὸ στράτευμα διελὼν προλοχισμούς τε ἐποίει καὶ ἐνέδρας συνίστα καὶ περιιέναι τὰς τάξεις Ῥωμαίων ἐπέταττε καὶ τοῖς τοξεύμασι χρῆσθαι πάντοθεν. Οἱ δὲ Ῥωμαῖοι, τῶν ἵππων αὐτῶν βαλλομένων, ἠναγκάζοντο ἕπεσθαι καὶ δὴ εἵποντο, φεύγειν δοκούντων ἐκείνων· εἰς δὲ τοὺς λόχους καὶ τὰς ἐνέδρας περιπίπτοντες, μεγάλως ἐβλάπτοντο. — [Μιχαὴλ Ἀτταλειάτης, Ἱστορία §20.21–23]: Διὰ ταῦτα καὶ τὴν βασιλικὴν σημαίαν ἐπιστρέψας, νόστου ἐπιμνησθῆναι διήγγελλεν [...] τῶν ἐφεδρευόντων αὐτῷ τις, ἐξάδελφος ὢν τῷ τοῦ βασιλέως προγόνῳ Μιχαήλ [...] αὐτὸς τὸν τοιοῦτον λόγον τοῖς στρατιώταις διέσπειρε [...] τέλος ἐπλήγη φασγάνῳ τὴν χεῖρα τοῦ τε ἵππου βέλεσι κατακοντισθέντος ἐκ ποδὸς μαχόμενος ἵστατο. Καμὼν δ’ ὅμως πρὸς ἑσπέραν ἁλώσιμος καὶ ὑπόσπονδος, φεῦ τοῦ πάθους, ἐγένετο.»',
      translationParagraphsHtml: [
        '<strong>[Genç Nikephoros Bryennios — Sol Kanat Komutanının Torunu, Hyle Historias I.15–16]:</strong> «Türkler İmparator’un ordusunu savaş düzenine soktuğunu görünce ne falankslar ne de düzenli bölükler halinde dizildiler — zira Romalılarla göğüs göğüse çarpışmaya girmek istemiyorlardı — aksine sessizce beklediler. <mark class="hl-west">Sultan bir miktar uzakta [hâkim bir mevkide] durarak savaş işlerini idare ediyor,</mark> kendi katında son derece nüfuzlu <strong>Taranges</strong> [Savtegin] adlı hadım komutanına kuvvetlerin çoğunu teslim edip onu saha âmiri tayin etmişti. O da <mark class="hl-west">orduyu pek çok kısma bölerek öncü tuzaklar ve pusular (prolokhismous kai enedras) kurdu; Romalıların saflarını çepeçevre sarıp her yönden ok yağdırmalarını emretti.</mark> Romalılar atları vuruldukça <strong>kaçıyor gibi görünen Türkleri</strong> takibe zorlandılar; ancak bu gizli pusulara düşerek ağır kayıplara uğradılar.»',
        '<strong>[Mihail Attaleiates — Karargâh Görgü Tanığı, Historia §20.21–23]:</strong> «Bu yüzden [İmparator] <mark class="hl-west">imparatorluk sancağını geriye çevirerek [kampa] dönüşü buyurdu.</mark> [...] Üvey oğlu Mihail’in kuzeni [<strong>Andronikos Dukas</strong>] önceden tasarladığı komployla bu [yenilgi] sözünü askerler arasında bizzat yaydı [...] Düşmanlar İmparator’u çepeçevre kuşattılar; <mark class="hl-west">nihayet elinden kılıçla yaralandı, atı oklarla vurulup devrilince yaya olarak çarpıştı ve akşama doğru bitkin düşerek —eyvahlar olsun bu felakete!— esir düştü.</mark>»',
      ],
    },
    synthesisBridge: {
      title: 'Çapraz Okuma & Arkeoloji Sentezi: Bryennios’un «Uzaktaki Sultan»ı ile 2026 Saha Haritası',
      bodyHtml:
        '<strong>Genç Nikephoros Bryennios</strong>’un <em>«Sultan uzakta hâkim bir mevkide durup pusular kurdurdu»</em> kaydı, Prof. Dr. Adnan Çevik’in 2020–2026 <strong>CBS görüş alanı haritasıyla</strong> (<strong>Seyrantepe 1.828 m</strong>, <strong>Ziyaret Tepe 1.790 m</strong>, <strong>Çamur Tepe 1.854 m</strong> ve <strong>Selekutlu–Sarıdavut</strong> ordugâhı) birebir örtüşür. Öte yandan Bryennios, Dukas-Komnenos ailesinin damadı olduğu için Andronikos Dukas’a karşı Attaleiates kadar sert değildir — iki 1. kuşak Bizans tanığı birbirinin kör noktasını kapatır.',
    },
  },
  {
    id: 'stage-4b-tent-dialogue-blinding',
    stageBadge: 'AŞAMA 4B · SULTAN ÇADIRINDA 8 GÜN VE 1072 KÜTAHYA KÖR EDİLİŞİ',
    stageTitle: '«Sen Beni Esir Alsaydın Ne Yapardın?» Diyaloğu, Antlaşma Tarifesi ve Kırılan Yemin',
    stageLead:
      'Tarihin en çarpıcı tezatlarından biri: Müslüman hükümdarın çadırında sekiz gün taht ortağı gibi ağırlanıp kendi kaftanı giydirilerek uğurlanan İmparator Romanos Diogenes’in, kendi Hristiyan başkentinin emriyle üç başpiskoposun yeminine rağmen gözlerine mil çekilerek öldürülmesi.',
    bannerVisual: malazgirtHeroVisuals.captivityBlinding4B,
    east: {
      pill: '1. KUŞAK BAĞDAT SARAY ARŞİVİ · SULTAN ÇADIRI',
      date: 'Eylül 1071 · Ğarsü’n-Ni‘me Çekirdeği (Sıbt İbnü’l-Cevzî Üzerinden)',
      titleHtml: 'Ğarsü’n-Ni‘me es-Sâbî → Sıbt İbnü’l-Cevzî · <em>Mir’âtü’z-Zamân</em>',
      authorDesc:
        'Hilâfet İnşâ Divanı kâtibi Ğarsü’n-Ni‘me Muhammed b. Hilâl es-Sâbî’nin (ö. 1088) kayıp Uyûnü’t-Tevârîh’inden Sıbt İbnü’l-Cevzî’nin naklettiği çağdaş esaret tutanağı (Arapça tenkitli nşr. Ali Sevim, TTK Belgeler XIV/18, 1992, s. 170–172; çev. Ali Sevim, TTK Belgeler XIX/23, 1998, s. 39–40; Faruk Sümer & Ali Sevim, TTK 1971, Metinler s. 31–33, Tercümeler s. 36–38).',
      origLang: 'ar',
      origScript:
        '«فَقَالَ لَهُ السُّلْطَانُ: «لَوْ كَانَ الظَّفَرُ لَكَ مَا كُنْتَ تَفْعَلُ مَعِي؟» فَقَالَ: «الْقَبِيحَ!» قَالَ: «آهِ وَاللَّهِ صَدَقَ، وَلَوْ قَالَ غَيْرَ هَذَا لَكَذَبَ، هَذَا رَجُلٌ عَاقِلٌ جَلْدٌ، لَا يَجُوزُ أَنْ يُقْتَلَ». قَالَ لَهُ: «مَا تَظُنُّ الْآنَ أَنِّي أَفْعَلُ بِكَ؟» قَالَ: «أَحَدَ ثَلَاثَةِ أَقْسَامٍ: أَمَّا الْأُولَى فَقَتْلِي، وَالثَّانِي إِشْهَارِي فِي بِلَادِكَ الَّتِي تَحَدَّثْتُ بِقَصْدِهَا، وَأَمَّا الثَّالِثُ فَلَا فَائِدَةَ فِي ذِكْرِهِ فَإِنَّكَ لَا تَفْعَلُهُ». قَالَ: «وَمَا هُوَ؟» قَالَ: «الْعَفْوُ عَنِّي، وَقَبُولُ الْأَمْوَالِ وَالْهَدِيَّةِ، وَاصْطِنَاعِي وَرَدِّي إِلَى مُلْكِي مَمْلُوكًا لَكَ وَبَعْضَ إِسْفَهْسَلَارِيَّتِكَ وَنَائِبَكَ فِي الرُّومِ، فَإِنَّ قَتْلِي لَا يُفِيدُكَ، هُمْ يُقِيمُونَ غَيْرِي». فَقَالَ السُّلْطَانُ: «مَا نَوَيْتُ إِلَّا الْعَفْوَ عَنْكَ، فَاشْتَرِ نَفْسَكَ!» [...] فَلَمَّا كَانَ مِنَ الْغَدِ أَحْضَرَهُ السُّلْطَانُ وَقَدْ نُصِبَ لَهُ سَرِيرُهُ وَدَسْتُهُ الَّذِي أُخِذَ مِنْهُ فَأَجْلَسَهُ عَلَيْهِ، وَخَلَعَ عَلَيْهِ قَبَاهُ وَقَلَنْسُوَتَهُ وَأَلْبَسَهُ إِيَّاهُمَا بِيَدِهِ وَقَالَ: «قَدِ اصْطَنَعْتُكَ وَقَنِعْتُ بِأَمَانَتِكَ، وَأَنَا أُسَيِّرُكَ إِلَى بِلَادِكَ وَأَرُدُّكَ إِلَى مُلْكِكَ» [...] وَعَقَدَ لَهُ رَايَةً فِيهَا مَكْتُوبٌ: «لَا إِلٰهَ إِلَّا اللَّهُ مُحَمَّدٌ رَسُولُ اللَّهِ»، وَأَنْفَذَ مَعَهُ حَاجِبَيْنِ وَمِائَةَ غُلَامٍ [...] وَرَكِبَ مَعَهُ وَشَيَّعَهُ قَدْرَ فَرْسَخٍ.»',
      translationParagraphsHtml: [
        '«Bunun üzerine sultan ona, <mark class="hl-east">"Eğer zaferi sen kazansaydın, bana ne yapardın?"</mark> deyince imparator, <strong>"Fena şeyler"</strong> diye cevap verdi. Bunun üzerine sultan, <em>"Gerçekten doğru söyledin. Eğer bunun aksini söyleseydin, o zaman yalan söylemiş olurdun. Bu akıllı ve metin bir adamdır. Onun öldürülmesi doğru değildir"</em> dedi ve ilâve etti: <em>"Şimdi sana ne yapacağımı sanıyorsun?"</em>. İmparator şöyle cevap verdi: <em>"Bana, üç şeyden birini yapabilirsin: Birincisi öldürmek, ikincisi ele geçirmek istediğim ülkelerinde beni teşhir etmek, üçüncüsü de yapmayacağın bir şey olduğundan söylenmesine gerek yoktur"</em>. Alp Arslan, <em>"Bu nedir?"</em> diye sordu, o da, <mark class="hl-east">"Affetmek, para ve armağanlar kabul edip Bizans topraklarında senin bir memlûkün, bir kumandanın [isfehsâlârın] ve bir nâibin sıfatiyle beni memleketime göndermendir. Eğer beni öldürürsen bu, sana bir fayda sağlamaz, çünkü bir başkasını benim yerime imparator yaparlar"</mark> cevabını verdi. Bunun üzerine sultan, <strong>"Seni affetmek kararındayım. Ancak kendin için bir kurtuluş akçası vermelisin"</strong> dedi.»',
        '«Ertesi gün sultan, imparatoru yeniden katına getirtti. Sultan, imparatorun ganimet olarak alınmış olan taht ve diğer şeylerini hazırlatarak onu tahtına oturttu, <mark class="hl-east">kendi elbise ve külâhını bizzat eliyle ona giydirdi ve "Seni nâibim yapıyor, söylediğin sözlerine inanıyorum ve seni ülkene göndereceğim, hükümdarlığını da sana geri veriyorum"</mark> dedi. [...] Daha sonra sultan, üzerinde <em>"Tanrı’dan başka ilâh yoktur ve Muhammed onun elçisidir"</em> yazılı bir bayrak hazırlatarak imparatora verdi ve onu iki hâcib ve 100 hassa askerinin koruması altında ülkesine gönderdi. [...] <mark class="hl-east">Hareketinden önce sultan, atına binip imparatoru bir fersah kadar giderek uğurlamıştı.</mark>»',
      ],
    },
    west: {
      pill: '1. KUŞAK BİZANS GÖRGÜ TANIĞI · ÇADIR VE KÜTAHYA',
      date: 'Eylül 1071 & 29 Haziran 1072 · Historia §20.24–25 & §21.8',
      titleHtml: 'Mihail Attaleiates · <em>Historia (Tarih)</em>',
      authorDesc:
        'Hristiyan bir Bizans yargıcı olmasına rağmen Alp Arslan’ın adaletini öven, kendi sarayının yemin bozuculuğunu lanetleyen görgü tanığı (Ortaçağ Yunancası aslından doğrudan çeviri; Bonn nşr. s. 164–166, 178; CFHB 50, s. 127–128, 137–138; krş. saray içi karşı-tanıklık: Mihail Psellos, Khronographia VII).',
      origLang: 'el',
      origScript:
        '«[...] περιπτυξάμενος τοῦτον «μὴ δέδιθι» ἔφη, «ὦ βασιλεῦ [...]» σύνδειπνον αὐτὸν αὐτίκα καὶ ὁμοδίαιτον ἀπειργάσατο [...] μέχρις ἡμερῶν ὀκτὼ τῶν ὁμοίων αὐτῷ ἐκοινώνει καὶ λόγων καὶ ἁλῶν [...] ἡ τοῦ Θεοῦ κρίσις μετὰ τῶν ἄλλων κἀνταῦθα δικαία καὶ ἀρρεπὴς κατεφάνη [...] διερωτήσαντος τοῦ σουλτάνου τὸν βασιλέα «τί ἂν ἔδρασας εἰ οὕτως ἔσχες αὐτὸς ἐμὲ ὑποχείριον;», ἀνυποκρίτως [...] ἀπήγγειλεν «ὅτι πολλαῖς ταῖς πληγαῖς κατεδαπάνησά σου τὸ σῶμα γίνωσκε.» Ὁ δὲ «ἀλλ’ ἐγὼ» φησὶν «οὐ μιμήσομαί σου τὸ αὐστηρὸν καὶ ἀπότομον.» [...] [§21.8] παρῆσαν γὰρ ἐκεῖσε ὅ τε Καλχηδόνος, ὁ Ἡρακλείας καὶ ὁ Κολωνείας, τὰς σπονδὰς αὐτῷ συντελέσαντες [...] καί τινα Ἰουδαῖον ἀμαθῆ τὰ τοιαῦτα τὴν τῶν ὀφθαλμῶν αὐτοῦ διαχείρισιν ἐπιτρέπουσι.»',
      translationParagraphsHtml: [
        '«[...] Onu kucaklayarak: <mark class="hl-west">"Korkma ey İmparator [...] bedenin hiçbir tehlike görmeyecek ve şanına layık biçimde onurlandırılacaksın; zira insan kaderinin tersine dönebileceğinden habersiz olan kişi budaladır!"</mark> dedi. Derhal onu kendi sofrasına ve ikametine ortak etti [...] <mark class="hl-west">sekiz gün boyunca onunla aynı sözü ve tuzu paylaştı.</mark> [...] <mark class="hl-west">Tanrı’nın hükmü diğer işlerin yanı sıra burada da adil ve tarafsız göründü!</mark> [...] Zira bir sohbette Sultan İmparator’a <em>"Beni böyle eline geçirseydin ne yapardın?"</em> diye sorduğunda, riyakârlık etmeden [...] <em>"Bedenini sayısız kırbaç darbesiyle tüketirdim, bunu bil!"</em> dedi. O [Sultan] ise: <strong>"Fakat ben senin bu sertliğini ve acımasızlığını taklit etmeyeceğim!"</strong> dedi.» <em>(Paralel Bizans kaydı — Skylitzes Continuatus, s. 151: Sultan’ın devamında «Sizin Mesih’inizin de size barışı ve kötülüklerin affını buyurduğunu işittim» dediği aktarılır.)</em>',
        '<strong>[§21.8, Kütahya · 29 Haziran 1072]:</strong> «[...] Zira ona [dokunulmazlık] antlaşmalarını akdetmiş olan <strong>Kalkedon [Kadıköy], Herakleia [Ereğli] ve Koloneia [Şebinkarahisar] metropolitleri</strong> de orada hazır bulunuyorlardı [...] ve bu gibi işlerde acemi bir cellada <mark class="hl-west">onun gözlerinin [kör edilmesi] işlemini havale ettiler.</mark>» <em>(Başkentteki Dukas darbesini savunan çağdaş filozof <strong>Mihail Psellos</strong> dahi [Khronographia VII] Romanos’un kör edilmesini VII. Mihail’in haberi olmadan gerçekleşmiş bir aşırılık diye örtmeye çalışır.)</em>',
      ],
    },
    ransomTariffBox: {
      badge: 'EYLÜL 1071 SULTAN ÇADIRI ANTLAŞMASI MADDELERİ',
      title: 'Sultan Alp Arslan ile IV. Romanos Diogenes Arasında Akdedilen 50 Yıllık Barış Protokolü',
      lead: 'Ğarsü’n-Ni‘me es-Sâbî’nin çağdaş Bağdat divan kayıtlarından (Sümer & Sevim, TTK 1971) aktarılan resmi antlaşma şartları (Konstantinopolis darbesi yüzünden yürürlüğe giremedi):',
      items: [
        {
          label: 'Şahsî Kurtuluş Fidyesi',
          value: '1.500.000 Dinar',
          note: 'İlk istenen 10 milyon dinardan indirildi; tahttan indirilen Romanos elinde kalan 200.000 dinar + 70.000–90.000 dinarlık mücevherli kabı sözüne sadakatle Sultan’a gönderdi',
        },
        {
          label: '50 Yıllık Mütareke & Yıllık Vergi',
          value: '360.000 Dinar / Yıl',
          note: 'Yarım asırlık saldırmazlık antlaşması karşılığında Bizans hazinesinin her yıl ödemeyi taahhüt ettiği harâc bedeli',
        },
        {
          label: 'Dört Kilit Sınır Kalesinin İadesi',
          value: 'Malazgirt · Antakya · Urfa · Menbic',
          note: '10.–11. yüzyılda Bizans’ın Müslümanlardan aldığı dört stratejik serhad şehrinin Selçuklu idaresine geri verilmesi (İç Anadolu Bizans’ta kalacaktı)',
        },
        {
          label: 'Esir Tahliyesi & Yol Harçlığı',
          value: 'Tüm Esirler + 10.000 Dinar İhsan',
          note: 'Bizans zindanlarındaki bütün Müslüman esirlerin serbest bırakılması; karşılığında Sultan’ın Romanos’a kendi kaftanı ile 10.000 dinar yol harçlığı vermesi',
        },
      ],
    },
    synthesisBridge: {
      title: 'Tarihsel Kırılma: İki 1. Kuşak Diyaloğun Birebir Örtüşmesi ve Yırtılan Antlaşmanın Bedeli',
      bodyHtml:
        'Birbirinden tamamen habersiz yazan Bağdatlı çağdaş divan kâtibi <strong>Ğarsü’n-Ni‘me</strong> ile Konstantinopolisli görgü tanığı <strong>Mihail Attaleiates</strong>’in çadırdaki <strong>"Sen beni esir alsaydın ne yapardın?"</strong> diyaloğunu neredeyse kelimesi kelimesine aynı aktarması, çapraz kaynak tarihçiliğinin en parlak doğrulamalarından biridir. Üstelik antlaşma açıkça gösterir ki <strong>Alp Arslan ne Konya’yı ne İznik’i istemişti</strong> — Anadolu’yu Bizans’ın elinden çıkaran şey, 1072’de Konstantinopolis’in Romanos’u kör ederek bu antlaşmayı kendi eliyle çöpe atması oldu.',
    },
  },
];

export const malazgirtActorFates: ActorFate[] = [
  {
    name: 'Sultan Muhammed Alp Arslan',
    role: 'Büyük Selçuklu Sultanı · Malazgirt Galibi ve Çadır Antlaşmasının Mimarı',
    stance: 'loyal',
    badgeText: '15 AY SONRA CEYHUN KIYISINDA SUİKAST',
    calculation1098:
      'Mısır seferini yarıda kesip Birecik–Musul–Hoy hattından süratle Süphan volkanik platosuna çıktı; Selekutlu–Sarıdavut karargâhı ve dört gözcü tepesiyle kurduğu kurt kapanıyla zaferi kazandı. Esir imparatoru öldürmek yerine 8 gün ağırlayıp onurlu bir sınır antlaşmasıyla batı cephesini güvenceye aldı.',
    historicalPayback:
      '20 Kasım 1072’de Ceyhun Nehri kıyısındaki Berzem kalesi komutanı Yûsuf el-Hârezmî huzuruna getirildiğinde, muhafızları durdurup kendi okuyla vurmak istedi; oku şaşırıp tahtından inerken ayağı tökezleyince Yûsuf çizmesindeki hançerle Sultan’ı ağır yaraladı. Esir alıp bağışladığı Romanos’tan yalnızca 3,5 ay sonra vefat etti ve Merv’de babası Çağrı Bey’in yanına defnedildi.',
    endDate: '24 Kasım 1072 · Berzem / Merv (43 yaşında)',
  },
  {
    name: 'İmparator IV. Romanos Diogenes',
    role: 'Bizans İmparatoru · Savaşta Yaralanıp Esir Düşen, Sözüne Sadık Kalan Komutan',
    stance: 'loyal',
    badgeText: 'ÜÇ METROPOLİTİN YEMİNİNE RAĞMEN KÖR EDİLDİ',
    calculation1098:
      'Erzurum savaş meclisinde Yaşlı Bryennios’un savunma uyarısını dinlemedi ve Ahlat’ta ordusunu ikiye bölerek ağır bir taktik hata yaptı; fakat akşam karanlığında Dukas’ın çekilişine rağmen kılıcıyla son ana dek vuruştu. Serbest kalınca tahttan indirilmesine rağmen elinde kalan tüm parayı sözüne sadakatle Alp Arslan’a yolladı.',
    historicalPayback:
      'Dukas hanedanının gönderdiği orduya Adana/Tyropoion’da kuşatılınca iç savaşı uzatmamak için keşiş kıyafeti giydi ve üç başpiskoposun dokunulmazlık yeminiyle teslim oldu. Yemine rağmen 29 Haziran 1072’de Kütahya’da acemi bir cellada gözleri oyduruldu; götürüldüğü Kınalıada manastırında enfeksiyondan öldü.',
    endDate: '4 Ağustos 1072 · Kınalıada / Proti',
  },
  {
    name: 'Andronikos Dukas',
    role: 'Caesar İoannes Dukas’ın Oğlu · İhtiyat Tümenlerini Meydandan Kaçıran Komutan',
    stance: 'betrayer',
    badgeText: '3 YIL SONRA SAKARYA’DA AĞIR YARALI ESİR',
    calculation1098:
      'Kuzeni VII. Mihail Dukas’ı tek imparator yapmak için üvey baba Romanos Diogenes’in cephede mahvolmasını istiyordu. 26 Ağustos akşamüstü sancak döner dönmez "İmparator bozuldu!" şayiasıyla bütün artçı ihtiyatla savaş meydanını terk etti; 1072’de ise Romanos’u Kilikya’da teslim alan ordunun başına geçti.',
    historicalPayback:
      'İhanetle ele geçirdikleri iktidar Anadolu’yu koruyamadı. 1074’te babası İoannes Dukas ile birlikte isyancı Norman komutan Roussel de Bailleul’e karşı Sakarya (Zompe Köprüsü) savaşında bozguna uğradı, ağır yaralanarak esir düştü. Yaralarının ölümcüllüğü yüzünden salıverildiyse de bir daha iyileşemedi ve İstanbul’da öldü.',
    endDate: '14 Ekim 1077 · Konstantinopolis',
  },
  {
    name: 'Vezir Nizâmülmülk (Ebû Alî Kıvâmüddîn Hasen b. Alî et-Tûsî)',
    role: 'Büyük Selçuklu Veziri · Cephe Gerisi ve Veliahtlık Garantörü',
    stance: 'loyal',
    badgeText: '20 YIL İMPARATORLUK İDARESİ VE SUİKAST',
    calculation1098:
      'Mayıs 1071’de Musul’dan Sultan’ın hatunu ve devlet hazinesiyle birlikte ana ihtiyat ordusunu toplamak üzere Hemedan/Tebriz yönüne döndü; böylece olası bir bozgunda veliaht Melikşah’ın tahtını ve imparatorluğun mali-bürokratik omurgasını güvence altına aldı.',
    historicalPayback:
      'Kasım 1072’de Alp Arslan suikasta uğrayınca 18 yaşındaki Sultan Melikşah’ın sorunsuzca tahta geçişini sağladı ve tam 20 yıl (1072–1092) İsfahan’dan Akdeniz’e uzanan Selçuklu cihan devletini yönetip Siyâsetnâme’yi yazdı. 14 Ekim 1092’de Nihâvend yakınlarındaki Sahne’de suikastla hançerlendi; ölümüyle başlayan iç savaş 6 yıl sonra Dosya 01’deki 1098 Antakya krizine zemin hazırladı.',
    endDate: '14 Ekim 1092 · Sahne / Nihâvend',
  },
  {
    name: 'Roussel de Bailleul (Urselios)',
    role: 'Norman Paralı Asker Komutanı · Ahlat’tan Savaşa Dönmeyen Zırhlı Süvari Lideri',
    stance: 'betrayer',
    badgeText: 'ANKARA’DA NORMAN PRENSLİĞİ VE ZEHİRLİ SON',
    calculation1098:
      'Tarkhaniotes ile birlikte gönderildiği Ahlat önünden Romanos’un yardım çağrısına uymayarak 3.000 zırhlı Frank-Norman süvarisini hiç yıpratmadan batıya çekti ve Malazgirt muharebesine katılmadı.',
    historicalPayback:
      '1073’te Bizans’a başkaldırıp Ankara–Amasya hattında özerk bir Norman prensliği kurdu; Sakarya’da Caesar İoannes Dukas’ı esir alıp Üsküdar’a kadar yürüdü! Çaresiz kalan Bizans sarayı onu durdurmak için Artuk Bey ve Tutak Bey’e altın ödedi; genç Aleksios Komnenos tarafından Amasya’da yakalanıp İstanbul’a getirildi ve 1077 sonlarında şüpheli biçimde zehirlenerek öldü.',
    endDate: '1077 sonu / 1078 başı · Konstantinopolis',
  },
  {
    name: 'Kutalmışoğlu Süleyman Şah & Artuk Bey',
    role: '1071 Sonrası Anadolu Fethinin İki Ana Ekseni: İznik Başkenti ve Kudüs İktâı',
    stance: 'loyal',
    badgeText: '1075 İZNİK BAŞKENTİ · TÜRKİYE SELÇUKLU KURULUŞU',
    calculation1098:
      '1072’de Dukas darbesi çadır antlaşmasını geçersiz kılınca Artuk Bey 1072–74’te Kızılırmak ve Sakarya vadilerini açıp İzmit körfezine indi; 1064’te Alp Arslan ile taht savaşında ölen Kutalmış’ın oğlu Süleyman Şah ise uç Türkmenlerini toplayarak Batı Anadolu’da kalıcı devletleşmeye yöneldi.',
    historicalPayback:
      'Süleyman Şah 1075’te İznik’i başkent yaparak Türkiye Selçuklu Devleti’ni kurdu, 1084’te Antakya’yı fethetti; ancak Haziran 1086’da Halep önündeki Ayn Seylem Savaşı’nda Suriye Meliki Tutuş ve Artuk Bey karşısında hayatını kaybetti. Artuk Bey ise 1086’da Kudüs iktâını aldı ve oğulları (Sökmen ile İlgazi) Doğu Anadolu’da Artuklu hanedanını kurdu.',
    endDate: 'Haziran 1086 (Halep) & 1091 (Kudüs)',
  },
];

export const malazgirtArchaeologyShowcase: {
  eyebrow: string;
  title: string;
  leadHtml: string;
  stats: ArchaeologyStat[];
  items: ArchaeologyGalleryItem[];
  c14NoteHtml: string;
  attributionHtml: string;
} = {
  eyebrow: 'SAHNE 05B · MALAZGİRT SAVAŞ ALANI ARKEOLOJİSİ ARŞİVİ (2020 – 2026)',
  title: 'Topraktaki Tarih: 2020–2026 Yüzey Araştırması, CBS Haritaları ve Saha Buluntuları',
  leadHtml:
    'T.C. Kültür ve Turizm Bakanlığı himayesinde <strong>Prof. Dr. Adnan Çevik</strong> bilimsel başkanlığında yürütülen <em>Malazgirt Savaş Alanının Tespiti, Tarihi ve Arkeolojik Yüzey Araştırması Projesi</em>, 1071 muharebesini ilk kez masa başı varsayımlardan çıkarıp <strong>kabartmalı ortofoto, karelaj yüzey taraması, jeofizik/İHA-manyetometre, biyoarkeoloji ve nümismatik</strong> kanıtlarla sahada belgeledi. Görsellerin üzerine tıklayarak yüksek çözünürlükte inceleyebilirsiniz.',
  stats: [
    {
      value: '153 km²',
      label: 'Taranan Volkanik Plato & Karelaj',
      detail: 'Çivi Düzü, Gezo Düzü, Tatar Düzü ve Gülkoru Düzü ekseninde sistemli metal dedektör ve GPS karelajı',
    },
    {
      value: '1.645 – 1.854 m',
      label: '4 Selçuklu Gözcü Tepesi',
      detail: 'Sabun T. (1.645 m), Ziyaret T. (1.790 m), Seyrantepe (1.828 m), Çamur T. (1.854 m) ve Selekutlu–Sarıdavut ordugâhı',
    },
    {
      value: '26 Tip + Balista',
      label: 'Ok Temrenleri & Savaş Metalurjisi',
      detail: 'Çatal (Y) uçlu, yaprak ve zırh delici dört köşeli temrenler, 11. yy Bizans balista okları ve Selçuklu süs zihgiri',
    },
    {
      value: '30 Kalibre C-14',
      label: 'Afşin Mezarlık Tarihlemeleri (2022–2026)',
      detail: 'M-80’e ulaşan mezar kazılarında 30 bireyin 2σ kalibre analizleri ağırlıklı olarak MS 1020–1180 aralığında kümeleniyor',
    },
  ],
  items: [
    // === HARİTALAR & TOPOGRAFYA ===
    {
      id: 'arch-ortofoto',
      category: 'maps',
      badge: 'KABARTMALI ORTOFOTO · 2026',
      title: 'Süphan Volkanik Lav Akıntısıyla Oluşan Malazgirt Platosu',
      location: 'Murat Nehri · Malazgirt · Bağdişan & Kufrî Havzası',
      description:
        'Muharebe alanının düz bir ova değil, Süphan volkanizmasının oluşturduğu kırıklı bazalt eşikleri, vadiler ve doğal görüş gölgeleriyle kaplı 1.550–1.854 m rakımlı bir plato olduğunu kanıtlayan yüksek çözünürlüklü kabartmalı ortofoto.',
      src: withBase('/images/arsiv/malazgirt-1071/archaeology-ortofoto-cevik2026.jpg'),
      credit: 'Malazgirt Savaş Alanı Arkeolojisi Projesi Arşivi (Görsel paylaşım ve kullanım izni için Prof. Dr. Adnan Çevik’e teşekkürlerimizle)',
    },
    {
      id: 'arch-karelaj',
      category: 'maps',
      badge: 'CBS & YÜZEY ARAŞTIRMASI KARELAJI',
      title: 'Savaş Alanı Karelaj Ağı, Kesin Tepe Kotları ve Tarama Sektörleri',
      location: 'Çivi Düzü · Gezo Düzü · Tatar Düzü · Gülkoru · Afşin · Günbeli · Sarıdavut',
      description:
        'Yüzey araştırması yürütülen sarı sektörlerle birlikte saha kotlarının tam lokasyonu: Sabun Tepe (1.645 m), Ziyaret Tepe (1.790 m), Seyrantepe (1.828 m) ve Çamur Tepe (1.854 m).',
      src: withBase('/images/arsiv/malazgirt-1071/archaeology-karelaj-cevik2026.jpg'),
      credit: 'Malazgirt Savaş Alanı Arkeolojisi Projesi Arşivi (Görsel paylaşım ve kullanım izni için Prof. Dr. Adnan Çevik’e teşekkürlerimizle)',
    },
    {
      id: 'arch-sahte-ricat',
      category: 'maps',
      badge: 'TAKTİK HARİTA · 1. AŞAMA',
      title: 'Savaşın İlk Aşaması: Sahte Ricat (26 Ağustos 1071 Öğleden Önce)',
      location: 'Bizans Ordugâhı (Kızköprü) → Gülkoru Hattı · Selçuklu Ordugâhı (Selekutu–Sarıdavut)',
      description:
        '30.000 kişilik Bizans ordusunun (süvari ve piyade) Malazgirt önündeki kamptan güneydoğuya ilerleyişi; 15.000 kişilik tamamı süvari Selçuklu merkezinin ok yağmuru ve kontrollü sahte ricatla düşmanı kampından koparışı.',
      src: withBase('/images/arsiv/malazgirt-1071/archaeology-sahte-ricat-cevik2026.jpg'),
      credit: 'Malazgirt Savaş Alanı Arkeolojisi Projesi Arşivi (Görsel paylaşım ve kullanım izni için Prof. Dr. Adnan Çevik’e teşekkürlerimizle)',
    },
    {
      id: 'arch-kurt-kapani',
      category: 'maps',
      badge: 'TAKTİK HARİTA · 2. AŞAMA',
      title: 'Savaşın İkinci Aşaması: Kurt Kapanı (26 Ağustos 1071 Öğleden Sonra)',
      location: 'Örenşar–Ziyaret Tepe & Afşin–Kufrî Kıskacı · Gülkoru Çemberi',
      description:
        'Bizans artçı hattının (Andronikos Dukas) kampa doğru çekilişiyle açılan boşluğa dört gözcü tepesi gerisinden dalan Selçuklu süvari kanatlarının kurt kapanını (hilâl kuşatmasını) kapatması.',
      src: withBase('/images/arsiv/malazgirt-1071/archaeology-kurt-kapani-cevik2026.jpg'),
      credit: 'Malazgirt Savaş Alanı Arkeolojisi Projesi Arşivi (Görsel paylaşım ve kullanım izni için Prof. Dr. Adnan Çevik’e teşekkürlerimizle)',
    },
    // === BULUNTULAR & NÜMİSMATİK ===
    {
      id: 'arch-temren',
      category: 'artifacts',
      badge: '26 OK TEMRENİ TİPOLOJİSİ',
      title: 'Malazgirt Savaş Alanında Ele Geçen 26 Farklı Ok Temreni Tipi',
      location: 'Çivi Düzü · Gezo Düzü · Gülkoru Yüzey Taramaları',
      description:
        'Zırh delici dört köşeli (piramidal), geniş yaprak biçimli, üç kanatlı ve at sinirlerini kesmeye yönelik çatal (Y) uçlu temrenlerin oluşturduğu 11. yüzyıl Selçuklu–Bizans okçuluk repertuvarı.',
      src: withBase('/images/arsiv/malazgirt-1071/archaeology-temren-tipoloji-cevik2026.jpg'),
      credit: 'Malazgirt Savaş Alanı Arkeolojisi Projesi Arşivi (Görsel paylaşım ve kullanım izni için Prof. Dr. Adnan Çevik’e teşekkürlerimizle)',
    },
    {
      id: 'arch-balista',
      category: 'artifacts',
      badge: 'AĞIR KUŞATMA & SAHA SİLAHI',
      title: '11. Yüzyıl Bizans Balista (Ağır Kurmalı Yay) Ok Uçları',
      location: 'Malazgirt Kalesi / Taşbaşı & Savaş Alanı Sektörleri',
      description:
        'Standart el yayı temrenlerinden belirgin biçimde büyük, ağır masif demir gövdeli kurmalı yay (balista / tzakrabolistra) ok uçlarının in-situ buluntu ve ölçekli belgeleme levhası.',
      src: withBase('/images/arsiv/malazgirt-1071/archaeology-balista-cevik2026.jpg'),
      credit: 'Malazgirt Savaş Alanı Arkeolojisi Projesi Arşivi (Görsel paylaşım ve kullanım izni için Prof. Dr. Adnan Çevik’e teşekkürlerimizle)',
      aspect: 'tall',
    },
    {
      id: 'arch-zihgir',
      category: 'artifacts',
      badge: 'SELÇUKLU OKÇULUK SANATI · XI–XIII. YY',
      title: 'Selçuklu Süs Zihgiri (Başparmak Okçu Yüzüğü)',
      location: 'Malazgirt Savaş Alanı Yüzey Araştırması',
      description:
        'Bileşik Türk yayının kirişini çekmek ve seçkin atlı okçu statüsünü göstermek üzere telkâri ve taş kakmalarla işlenmiş nadir Selçuklu süs zihgirinin çok açılı stüdyo belgeleme levhası.',
      src: withBase('/images/arsiv/malazgirt-1071/archaeology-zihgir-cevik2026.jpg'),
      credit: 'Malazgirt Savaş Alanı Arkeolojisi Projesi Arşivi (Görsel paylaşım ve kullanım izni için Prof. Dr. Adnan Çevik’e teşekkürlerimizle)',
      aspect: 'tall',
    },
    {
      id: 'arch-romanos-muhur',
      category: 'artifacts',
      badge: 'BİRİNCİL DİPLOMATİK KANIT · 2023 & 2024',
      title: 'İmparator IV. Romanos Diogenes’e Ait İki Kurşun Mühür Baskısı',
      location: 'Malazgirt Savaş Alanı (2023 ve 2024 Sezonları)',
      description:
        'Doğrudan IV. Romanos Diogenes (1068–1071) ve imparatorluk ailesini tasvir eden iki ayrı kurşun mühür; Bizans imparatorluk karargâhı ve yazışma/emir trafiğinin bizzat bu sahada aktığını mühürleyen ünik buluntular.',
      src: withBase('/images/arsiv/malazgirt-1071/archaeology-romanos-muhur-cevik2026.jpg'),
      credit: 'Malazgirt Savaş Alanı Arkeolojisi Projesi Arşivi (Görsel paylaşım ve kullanım izni için Prof. Dr. Adnan Çevik’e teşekkürlerimizle)',
      aspect: 'tall',
    },
    {
      id: 'arch-romanos-altin',
      category: 'artifacts',
      badge: 'NÜMİSMATİK · GÜNBELİ KÖYÜ',
      title: 'Günbeli Köyü’nden Ele Geçen IV. Romanos Altın Histamenon Sikkeleri',
      location: 'Günbeli Köyü (Ziyaret Tepe Kuzeydoğusu · Karelaj G-22/23)',
      description:
        'İmparator IV. Romanos Diogenes dönemine (1068–1071) tarihlenen altın histamenon sikkeleri; Bizans ordusunun yüksek rütbeli subay maaş ve sefer hazinesi akışının sahadaki izleri.',
      src: withBase('/images/arsiv/malazgirt-1071/archaeology-romanos-altin-gunbeli-cevik2026.jpg'),
      credit: 'Malazgirt Savaş Alanı Arkeolojisi Projesi Arşivi (Görsel paylaşım ve kullanım izni için Prof. Dr. Adnan Çevik’e teşekkürlerimizle)',
      aspect: 'tall',
    },
    {
      id: 'arch-romanos-follis',
      category: 'artifacts',
      badge: 'İN-SİTU NÜMİSMATİK · 1068–1071',
      title: 'IV. Romanos Diogenes Bronz Follis Sikkesi (Toprakta & Temizlenmiş)',
      location: 'Malazgirt Savaş Alanı Yüzey Araştırması',
      description:
        'Ön yüzünde Hz. İsa büstü, arka yüzünde haç ve C–R / P–Δ (Kyrion Romanon Despoten) monogramlarını taşıyan, bizzat savaş alanı toprağında belgelenmiş 1068–1071 tarihli Bizans bronz follisi.',
      src: withBase('/images/arsiv/malazgirt-1071/archaeology-romanos-follis-cevik2026.jpg'),
      credit: 'Malazgirt Savaş Alanı Arkeolojisi Projesi Arşivi (Görsel paylaşım ve kullanım izni için Prof. Dr. Adnan Çevik’e teşekkürlerimizle)',
      aspect: 'tall',
    },
    {
      id: 'arch-gazneli-mesud',
      category: 'artifacts',
      badge: '2026 SEZONU YENİ BULUNTU · ÇİVİ DÜZÜ',
      title: 'Çivi Düzü’nde Ele Geçen Gazneli Mesud Dönemi Gümüş Sikkeleri',
      location: 'Çivi Düzü Kazı & Yüzey Araştırması Sektörü (2026)',
      description:
        'Horasan’dan Batı’ya yürüyen Büyük Selçuklu ordusunun ekonomik ve askeri dolaşım ağını belgeleyen, 2026 sezonunda Çivi Düzü’nde tespit edilen 11. yüzyıl Gazneli Mesud dönemi gümüş sikkeleri.',
      src: withBase('/images/arsiv/malazgirt-1071/archaeology-gazneli-mesud-2026-cevik2026.jpg'),
      credit: 'Malazgirt Savaş Alanı Arkeolojisi Projesi Arşivi (Görsel paylaşım ve kullanım izni için Prof. Dr. Adnan Çevik’e teşekkürlerimizle)',
    },
  ],
  c14NoteHtml:
    '<strong>Afşin (Kufrî) Tarihi Müslüman Mezarlığı &amp; Radyokarbon (C-14) Özeti (2022–2026):</strong> 2022’de başlayan ve 2026 sezonunda <strong>M-80</strong> numaralı mezara ulaşan kazılarda toplam <strong>30 bireyde 2σ kalibre C-14 tarihlemesi</strong> yapılmış (2022: 5, 2023: 10, 2024: 5, 2026: 10 örnek), sonuçların büyük çoğunluğu <strong>MS 1020–1180 (%95,4)</strong> zaman aralığında kümelenmiştir. Antropolojik ön değerlendirmede (<em>bilig</em>, Sayı 118, Yaz 2026) bireylerde saptanan <strong>%32 kesici-delici travma oranı</strong>, muharebe hattının Afşin/Kufrî eşiğindeki yakın temas şiddetini bilimsel olarak desteklemektedir.',
  attributionHtml:
    '<strong>Görsel ve Bilimsel Arşiv Künyesi:</strong> Bu bölümdeki ve açılıştaki tüm saha fotoğrafları, kabartmalı ortofoto, taktik haritalar ve buluntu görselleri <strong>Malazgirt Savaş Alanı Arkeolojisi Projesi Arşivi</strong>’ne aittir. Bu kıymetli arşiv materyallerini paylaşım ve kullanım izniyle platformumuza açan proje başkanı <strong>Prof. Dr. Adnan Çevik</strong>’e (<em>Muğla Sıtkı Koçman Üniversitesi</em>) içten teşekkürlerimizi sunarız.',
};

export const post1071Fronts = [
  {
    id: 'caucasus-bagrat-diditurkoba',
    tabTitle: '1064–1080 Kafkasya & Didi Turkoba',
    period: '1064 Ahılkelek–Ani · 1074 Partskhisi · 1080 Büyük Türk İstilası',
    summary:
      'Alp Arslan’ın 1064 Ahılkelek–Ani fethi ve 1068 seferi sonrasında Gürcistan Kralı IV. Bagrat ile kurduğu diplomatik denge sayesinde Gürcistan 1071 Malazgirt’te Bizans’a asker göndermedi. Kasım 1072’de hem IV. Bagrat hem Alp Arslan peş peşe vefat edince, Sultan Melikşah ve Kral II. Giorgi döneminde denge bozuldu: II. Giorgi (Kaheti Kralı I. Ağsartan’ın desteğiyle) 1074 Partskhisi Muharebesi’nde (ფარცხისის ბრძოლა — Matiane Kartlisa’da «ფარცხისს ქუემოთ», Aşağı Kartli / Algeti Vadisi) Melikşah’ın Gence–Arran valisi Emîr Savtegin’i (Gürcüce kaynakta სარანგი / Sarangi) mağlup ettiyse de, 1080’den itibaren Gürcü kroniklerinin "Didi Turkoba" (დიდი თურქობა — Büyük Türk İstilası) adını verdiği yoğun Kura–Aras yaylak-kışlak hareketi başladı.',
    keyFact:
      '1080’de başlayan bu demografik dönüşüm, kırk yıl sonra Kral IV. David’in Kuzey Kafkasya’dan 40.000 Kıpçak ailesini indirerek yanıt vereceği 1121 Didgori (Dosya 05) dengesinin doğrudan temelini oluşturdu.',
  },
  {
    id: 'byzantine-civil-war-invitations',
    tabTitle: 'Bizans İç Savaşı ve Türk Davetleri',
    period: '1072 – 1081 (On Yıllık Taht Kavgası)',
    summary:
      'Batı Anadolu şehirlerinin pek çoğu kuşatmayla değil, Bizans generallerinin birbirini devirmek için Türkmen beylerini yardıma çağırmasıyla el değiştirdi! 1074’te VII. Mihail isyancı Roussel’e karşı Artuk Bey’i İzmit’e çağırdı; 1078’de III. Nikephoros Botaneiates ve 1080’de Nikephoros Melissenos taht yürüyüşlerinde Kutalmışoğlu Süleyman Şah’ın birliklerini bizzat İznik, Kyzikos ve Üsküdar garnizonlarına yerleştirdi.',
    keyFact:
      'Malazgirt’ten sadece 9 yıl sonra (1080), Bizans başkenti Konstantinopolis’in tam karşısındaki Üsküdar (Khrysopolis) kıyılarında Selçuklu gümrük çadırları kurulmuştu.',
  },
  {
    id: 'first-anatolian-beyliks',
    tabTitle: 'Doğu Anadolu İlk Türk Beylikleri',
    period: '1071 – 1202 (Kurucu Kentsel ve Mimari Ağ)',
    summary:
      'Romanos’un kör edilmesiyle çadır antlaşması hükümsüz kalınca Doğu ve Orta Anadolu’da köklü Türkmen siyasi merkezleri doğdu: Erzurum’da Saltuklular (1072), Erzincan–Kemah–Divriği’de Mengücekliler (1072), Sivas–Tokat–Niksar’da Dânişmendliler, Diyarbakır–Mardin–Hasankeyf’te Artuklular, Bitlis–Erzen’de Dilmaçoğulları, Diyarbakır’da Yınaloğulları (krş. A. Çevik 2002, 2004) ve Van Gölü kuzeybatısında Ahlatşahlar.',
    keyFact:
      'Divriği Ulu Camii ve Darüşşifası, Erzurum Üç Kümbetler, Malabadi Köprüsü, Hasankeyf ve Ahlat Selçuklu Meydan Mezarlığı doğrudan bu 1071 sonrası kurucu beyliklerin mimari mirasıdır.',
  },
  {
    id: 'nicaea-to-clermont-1095',
    tabTitle: '1075 İznik’ten 1095 Clermont’a Köprü',
    period: '1075 – 1097 (Haçlı Seferlerini Tetikleyen Kırılma)',
    summary:
      'Hristiyanlığın ilk ekümenik konsilinin toplandığı (325) kutsal İznik şehrinin 1075’te Selçuklu başkenti olması ve İzmir’de Çaka Bey’in (1081) donanma kurup Ege adalarına açılması, 1081’de tahta çıkan I. Aleksios Komnenos’u çaresiz bıraktı. Aleksios’un 1095 Piacenza Konsili’ne elçi gönderip Papa II. Urbanus’tan Batılı paralı şövalye istemesi, beklenmedik biçimde I. Haçlı Seferi çığını (Dosya 01) başlattı.',
    keyFact:
      '1071 Malazgirt olmasaydı ne 1075 Selçuklu İznik’i, ne 1095 Clermont Haçlı Çağrısı, ne 1098 Antakya Kuşatması, ne de 1187 Hıttîn yaşanacaktı; tüm dizinin kronolojik anahtarı bu kırılmadır.',
  },
];

export const malazgirtPhilologySpotlight = {
  badge: 'TAKVİM, TOPOGRAFYA & SAVAŞ ALANI ARKEOLOJİSİ · 26 AĞUSTOS CUMA & SÜPHAN PLATOSU',
  title: '«Er-Rahve» Tatvan Rahva’sı ya da Dümdüz Bir Ova mıdır? 2020–2026 Arkeolojik ve CBS Kanıtları',
  eastLabel: 'İSLAM VEKÂYİNÂMELERİ & TOPONİMİ KAYDI',
  eastSource: 'Ğarsü’n-Ni‘me → el-Muntazam / Mir’âtü’z-Zamân & İbnü’l-Kalânisî (Faruk Sümer & Ali Sevim, TTK 1971)',
  eastText:
    'Erken Bağdat ve Şam kayıtları savaş gününü ittifakla 26 Ağustos 1071 Cuma (27 Zilkade 463) olarak verir ve mevkiyi Malazgirt ile Ahlat arasındaki «er-Rahve» (Arapçada özel ilçe adı değil, dağ eteğindeki yüksek düzlük/plato eşiği) diye adlandırır; yerel hafızada ise Afşin «Kufrî/Kıfrî», Gülkoru düzlüğü «Büyükdua» adıyla yaşamıştır.',
  westLabel: 'CBS GÖRÜŞ ANALİZİ, NÜMİSMATİK & RADYOKARBON (2020–2026)',
  westSource: 'Attaleiates, Genç Bryennios & Malazgirt Savaş Alanı Arkeolojisi Projesi (Prof. Dr. Adnan Çevik)',
  westText:
    '153 km²’lik karelaj yüzey taraması, kabartmalı ortofoto/LiDAR görüş alanı modellemesi, İHA-manyetometre ölçümleri ve 30 adet 2σ kalibre C-14 analizi; muharebe sahasının «dümdüz bir ova» değil, Süphan volkanizmasının lav sırtlarıyla bölünmüş 1.550–1.854 m rakımlı kırıklı bir bazalt plato olduğunu ortaya koymuştur.',
  resolutionHtml:
    '<strong>Tarihsel ve Arkeolojik Çözüm:</strong> Savaş alanı ne Malazgirt’e ~90 km uzaktaki Bitlis–Tatvan <em>Rahva</em> düzlüğüdür ne de dümdüz bir ovadır. <strong>Prof. Dr. Adnan Çevik</strong> başkanlığındaki <em>Malazgirt Savaş Alanı Arkeolojisi Projesi</em> (2020–2026) muharebe mekânını beş somut odak üzerinde birleştirmiştir: <strong>(1) Malazgirt Kalesi &amp; Kız Köprüsü:</strong> 1054 ve 1071 kuşatma izleri (11. yy Bizans <em>balista</em> okları) ile Bizans hendekli ordugâhı; <strong>(2) Selekutlu (Kurtulmuşoğlu)–Sarıdavut &amp; 4 Gözcü Tepesi:</strong> Selçuklu ana ordugâhı ile <strong>Ziyaret Tepe (1.790 m)</strong>, <strong>Seyrantepe (1.828 m)</strong>, <strong>Afşin sırtı</strong> ve <strong>Çamur Tepe (1.854 m)</strong> gözetleme-pusu kuşağı; <strong>(3) Çivi Düzü (2020–21) &amp; Gezo Düzü (2021–22):</strong> Sabun Tepe (1.645 m) güneyinde 26 tip ok temreni, Selçuklu süs zihgiri ve <strong>2026 Gazneli Mesud gümüş sikkeleri</strong>; <strong>(4) Afşin (Kufrî) Tarihi Mezarlığı:</strong> 2022–2026 arası M-80’e ulaşan gömülerde <strong>30 kalibre C-14 örneği (MS 1020–1180 kümesi)</strong> ve %32 silah travması; <strong>(5) Gülkoru–Günbeli Kuşağı:</strong> <strong>IV. Romanos Diogenes’in 2023–2024 kurşun mühürleri</strong>, bronz follisleri ve <strong>Günbeli Köyü altın sikkeleri</strong>.',
};

export const malazgirtBalanceRows = [
  {
    dimension: '1071 İlkbaharındaki İlan Edilmiş Sefer Hedefi',
    crusadersVerdict: 'DOĞU SINIRINI İHYA ETMEK',
    crusadersDetail:
      'Romanos Diogenes, 1054’ten beri baskı altındaki Malazgirt ve Ahlat hattını tahkim edip Türkmen akınlarını Aras–Dicle ötesine kilitlemek ve başkentteki Dukas muhalefetini susturmak için yola çıkmıştı.',
    turksVerdict: 'MISIR FÂTIMÎ SEFERİ & SINIR GÜVENLİĞİ',
    turksDetail:
      'Alp Arslan’ın asıl hedefi Anadolu’yu baştan başa fethetmek değil, Suriye üzerinden Şiî Fâtımî Kahire’sine yürümekti; Malazgirt’e doğu kanadını korumak için mecburi dönüş yaptı.',
  },
  {
    dimension: '26 Ağustos Akşamı Sahadaki Askeri Sonuç',
    crusadersVerdict: 'KOMUTA ÇÖKÜŞÜ VE ESARET',
    crusadersDetail:
      'Ahlat’ta ordunun ikiye bölünmesi (~25.000–30.000 kalması) ve akşamüstü Andronikos Dukas’ın ihtiyatı kaçırmasıyla merkez kuşatıldı; tarihte ilk kez bir Bizans imparatoru muharebe alanında esir düştü.',
    turksVerdict: 'KUSURSUZ BOZKIR KURT KAPANI',
    turksDetail:
      '4.000 saray gulâmı ve ~10.000 Oğuz/Türkmen atlı okçusuyla (tamamı süvari ~15.000) kurulan sahte ricat ve dört gözcü tepeli pusu kapanı, sayıca üstün düşmanı imha etmeden felç etti.',
  },
  {
    dimension: 'Eylül 1071 – Yaz 1072 Diplomatik Kırılma',
    crusadersVerdict: 'KENDİ BARIŞINI YIRTAN DARBE',
    crusadersDetail:
      'Dukas hanedanı Romanos’un imzaladığı ılımlı sınır antlaşmasını reddedip kendi imparatorunu Kütahya’da kör etti; 10 yıllık iç savaşta her asi general Türkleri batıya davet etti.',
    turksVerdict: 'MEŞRU FETİH KAPISININ AÇILMASI',
    turksDetail:
      'Antlaşmanın Konstantinopolis tarafından çiğnenmesi üzerine Selçuklu uç beyleri hukuken serbest kaldı; 4 yıl içinde (1075) İznik başkent yapılarak Marmara kıyılarına ulaşıldı.',
  },
  {
    dimension: 'Uzun Vadeli Dünya Tarihi Mirası (1071 – 1291)',
    crusadersVerdict: 'ANADOLU OMURGASININ KAYBI & HAÇLI ÇAĞRISI',
    crusadersDetail:
      'Vergi ve asker deposu olan Anadolu platosunu kaybeden Bizans, 1095’te Batı’dan yardım isteyerek Haçlı Seferlerini tetikledi; ancak bu dalga 1204’te dönüp Konstantinopolis’i vurdu.',
    turksVerdict: 'KALICI YURT («TURCHIA») VE YENİ MEDENİYET',
    turksDetail:
      'Kafkasya’dan Ege’ye uzanan coğrafyada Türkiye Selçukluları ve ilk beylikler eliyle kalıcı kentsel, ticari ve mimari bir Türk-İslam vatanı («Turchia») inşa edildi.',
  },
];

export const malazgirtPrimarySources = [
  {
    name: 'Mihail Attaleiates — Historia (Tarih)',
    side: '1. KUŞAK · BİZANS KARARGÂHI GÖRGÜ TANIĞI (ykl. 1022–1080)',
    desc: 'Romanos Diogenes’in seferinde yüksek askeri yargıç (krites tou stratopedou) olarak bizzat savaş alanında bulunan tek müellif. Ahlat’taki bölünmeyi, Uzlara ettirdiği yemini, Andronikos Dukas’ın ihanetini, Alp Arslan’ın 8 günlük adil misafirperverliğini ve Kütahya kör edilişini ilk elden belgeler.',
  },
  {
    name: 'Genç Nikephoros Bryennios — Hyle Historias (Tarihin Malzemesi)',
    side: '1. KUŞAK · SOL KANAT KOMUTANININ TORUNU / ASKERÎ AİLE TANIKLIĞI (ö. 1137)',
    desc: 'Malazgirt’te Bizans sol kanadını yöneten ve 24 Ağustos çarpışmalarında yaralanan general Yaşlı Nikephoros Bryennios’un aynı adlı torunu (Anna Komnena’nın eşi, Kaisar). Erzurum savaş meclisini, iki ordunun dizilişini ve Alp Arslan’ın saha âmiri Taranges (Savtegin) eliyle kurduğu sahte ricat + çoklu pusu (prolokhismous kai enedras) taktiğini en teknik askeri dille kaydeder (I.13–18, CFHB 9, P. Gautier 1975).',
  },
  {
    name: 'Mihail Psellos — Khronographia (Kitap VII · IV. Romanos)',
    side: '1. KUŞAK · ÇAĞDAŞ SARAY AKTÖRÜ / DUKAS CEPHESİ (1018–1078)',
    desc: 'Konstantinopolis sarayında bizzat VII. Mihail Dukas’ın hocası ve darbe döneminin baş danışmanı olan çağdaş filozof-devlet adamı. Savaş meydanında olmamasına karşın Dukas hanedanının Romanos’a bakışını, taht darbesinin iç psikolojisini ve Kütahya kör edilişini örtme çabasını içeriden yansıtır.',
  },
  {
    name: 'Aristakes Lastivertsi — Ermenistan Tarihi (Patmut‘iwn)',
    side: '1. KUŞAK · ÇAĞDAŞ ERMENİ TANIĞI (1072 ÖNCESİ · 1054 & 1071)',
    desc: '1048 Pasinler’den 1071 Malazgirt’e kadar Doğu Anadolu’yu bizzat yaşayan çağdaş müellif. Özellikle Sultan Tuğrul Bey’in 1054 Malazgirt Kuşatması’nı, Basileios Apokapes’in savunmasını ve Bitlis’ten getirilen dev baban mancınığının yakılışını aktaran en önemli birinci el kaynaktır.',
  },
  {
    name: 'Ğarsü’n-Ni‘me es-Sâbî (ö. 1088) → İbnü’l-Cevzî (el-Muntazam) & Sıbt İbnü’l-Cevzî',
    side: '1. KUŞAK · ÇAĞDAŞ BAĞDAT DİVANI ÇEKİRDEĞİ (GEÇ EKLEMELERDEN AYRILARAK)',
    desc: 'Bağdat Abbâsî saray kâtibi Ğarsü’n-Ni‘me’nin 1071 fetihnâmelerine, elçi İbnü’l-Muhallebân’a ve gulâm Şâzî/Şâdî’ye dayanan çağdaş metni; İbnü’l-Cevzî (el-Muntazam) ve Sıbt (Mir’âtü’z-Zamân) sayesinde çadır diyaloğu ve antlaşma rakamlarıyla korunmuştur. Ancak Sıbt’ın 13. yy’daki kendi eklemeleri (ör. abartılı Bizans rakamları ve muğlak «10.000 Kürt» notu) 1. kuşak çekirdekten ayrılarak ihtiyatla okunmalıdır (bkz. Sümer & Sevim, TTK 1971).',
  },
  {
    name: 'İoannes Skylitzes & Skylitzes Continuatus',
    side: '1. KUŞAK · 11. YÜZYIL SONU BİZANS VEKÂYİNÂMESİ (1054 & 1071)',
    desc: 'Skylitzes 1054’te Tuğrul Bey’in 30 günlük Malazgirt Kuşatması’nı ve Apokapes’in savunma taktiklerini ayrıntıyla verir; devamcısı (Continuatus, nşr. E. Tsolakis 1968) ise Attaleiates’i tamamlayarak 1071 esaret diyaloğuna önemli ayrıntılar ekler.',
  },
  {
    name: 'Kartlis Tskhovreba (Matiane Kartlisa — Gürcistan Kroniği)',
    side: '1.–2. KUŞAK · KAFKASYA KRALLIK KRONİĞİ (11. YÜZYIL SONU)',
    desc: '1048’de Liparit Bagvaşi’nin esareti, 1064 Alp Arslan’ın Ahılkelek–Ani seferi, Kral IV. Bagrat ile kurulan diplomatik denge (Gürcistan’ın 1071’deki tarafsızlığı), 1074 Partskhisi Muharebesi ve 1080 sonrası "Didi Turkoba" süreci için temel Kafkasya kaynağıdır.',
  },
  {
    name: 'İmâdüddin el-İsfahânî (el-Bündârî, Zübdetü’n-Nusra), İbnü’l-Kalânisî & İbnü’l-Ezrak',
    side: '2. KUŞAK · SAVAŞ SAHNESİNİN EN GÜVENİLİR İSLAM KAYNAKLARI (SÜMER & SEVİM 1971)',
    desc: 'Vezir Anûşirvan b. Hâlid’in (ö. 1138) saray hatıratına dayanan İmâdüddin el-İsfahânî (el-Bündârî özeti, Zübdetü’n-Nusra) savaş sahnesinin en güvenilir İslam kaynaklarındandır; Alp Arslan’ın «ölmek ve öldürmekte mahir 15.000 Türk atlısı» ile savaştığını özellikle vurgular ve muharebede başka düzenli unsur zikretmez. İbnü’l-Kalânisî (ö. 1160) en erken Arapça 27 Zilkade 463 kaydını, İbnü’l-Ezrak (1116–1176) ise «İsfahan–Hemedan» elçilik diyaloğunu aktarır.',
  },
  {
    name: 'Urfalı Mateos Vekâyinâmesi (520 Erm. / 1071)',
    side: '2. KUŞAK · YARIM ASIR SONRAKİ ERMENİ RİVAYETİ (İHTİYATLA KULLANILMALI)',
    desc: '1054 kuşatmasındaki Frank gönüllü hikâyesini ve bölgesel Ermeni hafızasını aktarır; ancak 1071’deki «Uz–Peçeneklerin topluca saf değiştirmesi» gibi abartılı iddiaları bizzat sahadaki görgü tanığı Attaleiates tarafından yalanlandığı için eleştirel süzgeçle okunmalıdır.',
  },
  {
    name: 'İbnü’l-Esîr (el-Kâmil), İbnü’l-Adîm (Zübdetü’l-Haleb) & İbnü’d-Devâdârî',
    side: '3. KUŞAK · 13.–14. YÜZYIL GEÇ DERLEYİCİLER (İKİNCİL/ÜÇÜNCÜL AKTARIM)',
    desc: 'Olaydan 150–250 yıl sonra kaleme alınan büyük derleme tarihlerdir (Sümer & Sevim, TTK 1971). İbnü’l-Esîr’in Cuma hutbesi/beyaz kefen anlatısı ve İbnü’l-Adîm’in Fırat geçişi rivayetleri geniş okur hafızasını şekillendirmiş olsa da sayısal mübalağaları (200.000 Bizans; İbnü’d-Devâdârî’de muğlak 10.000 Kürt/yerel kalabalık) nedeniyle mutlaka 1. kuşak tanıklarla denetlenmelidir.',
  },
];

export const malazgirtModernRefsHtml =
  '<strong>Temel Kaynak Derlemesi &amp; Prof. Dr. Adnan Çevik Yayınları:</strong> <strong>Faruk Sümer &amp; Ali Sevim</strong> (<em>İslâm Kaynaklarına Göre Malazgirt Savaşı: Metinler ve Çevirileri</em>, TTK Yay., Ankara 1971 [2. bs. 1988] — 13 Arapça/Farsça kaynağın tenkitli metin, çeviri ve güvenilirlik tasnifi), <strong>Adnan Çevik</strong> (<em>“Malazgirt Savaşı”</em>, <em>Bir STEAM Eğitimi Savaş Alanı Arkeolojisi: Malazgirt Savaşı Örneği</em> içinde, ed. A. Çevik, S. Gülen &amp; F. B. Şengönül, Pegem Akademi, 2024, s. 49–68; <em>“Türklere Anadolu’nun Kapısını Açan Savaş: Malazgirt”</em>, Aktüel Arkeoloji, Sayı 83, 2021, s. 10–33; <em>XI–XIII. Yüzyıllarda Diyâr-ı Bekr Bölgesi Tarihi</em>, Marmara Üniv. Doktora Tezi, 2002; <em>“Selçuklu Fütuhatı Ardından Diyarbakır ve Yöresinde Kurulan Türkmen Beylikleri”</em>, 2004; <em>Hasankeyf: Medeniyetlerin Buluştuğu Başkent</em>, 2012; <em>Malazgirt Savaş Alanı Arkeolojisi — Kütahya Müze 2026 Sunumu</em>), <strong>Adnan Çevik &amp; Ahmet Oğuzhan Karaçetin</strong> (<em>39. Araştırma Sonuçları Toplantısı</em>, Cilt 1, KTB Yay., 2024, s. 57–74), <strong>Adnan Çevik, Kemalettin Köroğlu, A. O. Karaçetin, Mehmet Sait Sütcü &amp; S. Aslan</strong> (<em>“Malazgirt Kalesi Kazıları”</em>, 44. KST, Cilt 4, KTB Yay., 2025, s. 29–45), <strong>Adnan Çevik, Haluk Sağlamtimur &amp; A. O. Karaçetin</strong> (<em>“Malazgirt Savaş Alanı Arkeolojisi”</em>, Geleceğe Miras, Cilt 2, KTB Yay., 2025, s. 309–332), <strong>Adnan Çevik, Mustafa Alican, Salih Gülen &amp; M. K. Altın</strong> (<em>Tarih Okulu Dergisi</em>, Sayı 79, 2025, s. 4940–4954), <strong>İskender Dölek &amp; Adnan Çevik</strong> (<em>Türkiye Coğrafi Bilgi Sistemleri Dergisi</em>, 5/2, 2023, s. 70–76; <em>Kültürel Miras Araştırmaları</em>, 4/1, 2023, s. 43–48), <strong>İskender Dölek, İhsan Tuğal &amp; Adnan Çevik</strong> (<em>Türkiye LiDAR Dergisi</em>, 7/2, 2025, s. 40–48), <strong>Yunus Levent Ekinci, Adnan Çevik &amp; İskender Dölek</strong> (<em>Kültürel Miras Araştırmaları</em>, 3/2, 2022, s. 50–55), <strong>Ali Metin Büyükkarakaya, M. S. Sütcü, T. O. Develi, Adnan Çevik vd.</strong> (<em>“Malazgirt/Afşin Kazılarında Elde Edilen İnsan Kalıntılarının Çatışma Arkeolojisi Çerçevesinde Antropolojik Ön Değerlendirmesi”</em>, bilig, Sayı 118, Yaz 2026, s. 1–30), Tevfik Orkun Develi (<em>Avrasya Uluslararası Araştırmalar Dergisi</em>, 14/3, 2026, s. 1679–1694), Mehmet Sait Sütcü &amp; Muhammed Dolmuş (<em>Tarih İncelemeleri Dergisi</em>, XL/2, 2025, s. 993–1024). <strong>Diğer Çağdaş Araştırmalar:</strong> Ali Sevim (<em>TTK Belgeler</em> XIV/18, 1992 &amp; XIX/23, 1998), Osman Turan (<em>Selçuklular Tarihi ve Türk-İslâm Medeniyeti</em>, 1965; <em>Selçuklular Zamanında Türkiye</em>, 1971), Claude Cahen (<em>Byzantion</em> IX, 1934), Carole Hillenbrand (<em>Turkish Myth and Muslim Symbol: The Battle of Manzikert</em>, Edinburgh UP, 2007), Mustafa Alican (<em>Kıyametin İlk Günü: Malazgirt 1071</em>; <em>Malazgirt Günlükleri</em>, 2021), Muharrem Kesik (<em>1071 Malazgirt</em>), Cihan Piyadeoğlu (<em>Sultan Alp Arslan</em>), Ayşe Beyza Ercan (<em>KAREN</em> 6/11, 2020; <em>Altın Çağ Dönemi Gürcistan’ı</em>, 2023), John Haldon (<em>The Byzantine Wars</em>, 2001), Jean-Claude Cheynet (<em>Byzantion</em> L, 1980), Paul Gautier (<em>Nicéphore Bryennios: Histoire</em>, CFHB 9, 1975), Anthony Kaldellis &amp; Dimitris Krallis (<em>Michael Attaleiates: The History</em>, DOML, 2012) ve Speros Vryonis (<em>The Decline of Medieval Hellenism in Asia Minor</em>, 1971).';
