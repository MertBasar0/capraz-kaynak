import { withBase } from '../utils/paths';

export interface PrototypeThemeMeta {
  id: 'tema-1' | 'tema-2' | 'tema-3' | 'tema-4';
  number: string;
  shortName: string;
  title: string;
  toneTag: string;
  href: string;
  palette: [string, string, string, string];
  bestFor: string;
  summary: string;
  highlights: string[];
  previewImage: string;
}

export interface ProjectNewsItem {
  id: string;
  category: 'Kazı Günlüğü' | 'Konferans & Duyuru' | 'Yayın & Basın' | 'Buluntu';
  date: string;
  title: string;
  excerpt: string;
  image: string;
  location: string;
  featured?: boolean;
}

export interface ProjectArtifact {
  id: string;
  tag: string;
  title: string;
  sector: string;
  period: string;
  summary: string;
  image: string;
  contain?: boolean;
}

export interface ProjectPublication {
  year: string;
  authors: string;
  title: string;
  venue: string;
  type: 'Makale' | 'Kitap / Bölüm' | 'Sempozyum';
}

export interface AtlasLayer {
  id: string;
  label: string;
  badge: string;
  caption: string;
  image: string;
}

export interface AtlasSector {
  id: string;
  name: string;
  elevation: string;
  role: string;
  xPercent: number;
  yPercent: number;
  findings: string;
  securityNote: string;
}

export const malazgirtProjectIdentity = {
  brandTitle: 'Malazgirt Savaş Alanı Arkeolojisi',
  brandSubtitle: 'T.C. Kültür ve Turizm Bakanlığı · Muğla Sıtkı Koçman Üniversitesi · Ahlat Müze Müdürlüğü',
  officialName: 'Malazgirt Savaş Alanının Tespiti, Tarihi ve Arkeolojik Yüzey Araştırması Projesi',
  heroKicker: 'TÜRKİYE’NİN İLK KAPSAMLI SAVAŞ ALANI ARKEOLOJİSİ PROJESİ · 2020 – 2026',
  heroHeadline: '1071’in Topraktaki Hafızası: Malazgirt Savaş Alanı ve Tarihi Kent Kazıları',
  heroLead:
    '26 Ağustos 1071 Malazgirt Meydan Muharebesi’ni yalnızca yazılı kroniklerden değil; 153 km²’lik Süphan volkanik platosunda yürütülen yüzey araştırması, CBS görüş analizleri, İHA-manyetometre, biyoarkeoloji ve nümismatik kanıtlarla belgeleyen disiplinlerarası bilim projesi.',
  heroImage: withBase('/images/arsiv/malazgirt-1071/prologue-kizkopru-suphan-cevik2026.jpg'),
  heroImageCaption:
    'Ön planda Kız Köprüsü (Bizans Ordugâhı), ortada muharebe platosu ve arka planda Süphan Dağı (4.058 m) — Malazgirt Savaş Alanı Arkeolojisi Projesi Arşivi',
  stats: [
    { value: '153 km²', label: 'Sistematik Karelaj', sub: 'Çivi, Gezo, Tatar & Gülkoru düzleri' },
    { value: '2.000+', label: 'Saha Buluntusu', sub: '26 tip temren, balista, sikke & mühür' },
    { value: '30 C-14', label: 'Kalibre Tarihleme', sub: 'Afşin kazıları · MS 1020–1180 kümesi' },
    { value: '12+ Kurum', label: 'Üniversite & Müze', sub: 'Disiplinlerarası akademik heyet' },
  ],
};

export const prototypeThemes: PrototypeThemeMeta[] = [
  {
    id: 'tema-1',
    number: 'TEMA 01',
    shortName: 'Kurumsal Akademik',
    title: 'Resmî & Kurumsal Bilimsel Portal',
    toneTag: 'Aydınlık · Protokol & Konferans Çizgisi',
    href: withBase('/malazgirt-taslak/tema-1/'),
    palette: ['#f7f4ee', '#0e5a5c', '#8c2d38', '#9a6b2f'],
    bestFor: 'Bakanlık, üniversiteler, uluslararası konferanslar ve resmî tanıtımlar için en oturaklı kurumsal görünüm.',
    summary:
      'Aydınlık traverten-krem zemin üzerinde Selçuklu turkuazı ve koyu bordo vurgular. Haberler, araştırma başlıkları, seçme buluntular, akademik yayınlar ve proje ekibi tertemiz bir kurumsal hiyerarşiyle sunulur.',
    highlights: [
      'Göz yormayan aydınlık akademik tasarım ve net okunabilirlik',
      'Üst düzey protokol ve uluslararası bilim kurulu dili',
      'Haber/duyuru kartları + kolay Türkçe içerik ekleme önizlemesi',
    ],
    previewImage: withBase('/images/arsiv/malazgirt-1071/prologue-kizkopru-suphan-cevik2026.jpg'),
  },
  {
    id: 'tema-2',
    number: 'TEMA 02',
    shortName: 'Müze & Sergi',
    title: 'Sinematik Arkeoloji & Müze Vitrini',
    toneTag: 'Koyu Bazalt · Uluslararası Sergi Estetiği',
    href: withBase('/malazgirt-taslak/tema-2/'),
    palette: ['#0c0f14', '#161c26', '#d4a259', '#2cc5b3'],
    bestFor: 'Buluntu görsellerini (zihgir, kurşun mühür, altın sikke) ve 1071 taktik haritalarını en etkileyici biçimde parlatan sergi dili.',
    summary:
      'Malazgirt’in siyah bazalt taşından ilham alan koyu galeri atmosferi. Tam ekran Kız Köprüsü açılışı, 1. Aşama Sahte Ricat / 2. Aşama Kurt Kapanı canlı harita geçişi ve müze aydınlatmalı buluntu vitrini.',
    highlights: [
      'Siyah zeminli Selçuklu zihgiri ve nümismatik levhalarda maksimum görsel etki',
      'Anasayfada 2 aşamalı 1071 taktik harita (Sahte Ricat ↔ Kurt Kapanı) geçişi',
      'Genç izleyici, belgesel ve uluslararası müze iş birliklerine çok güçlü vitrin',
    ],
    previewImage: withBase('/images/arsiv/malazgirt-1071/archaeology-zihgir-cevik2026.jpg'),
  },
  {
    id: 'tema-3',
    number: 'TEMA 03',
    shortName: 'CBS & Harita Atlası',
    title: 'Saha Topografyası & CBS Keşif Portalı',
    toneTag: 'Harita Merkezli · İnteraktif Katmanlar',
    href: withBase('/malazgirt-taslak/tema-3/'),
    palette: ['#101820', '#2b6cb0', '#d69e2e', '#f5f4f0'],
    bestFor: 'Savaş alanı arkeolojisinin en özgün gücü olan haritalama, kabartmalı ortofoto ve karelaj bilimini açılışta öne çıkarmak isteyenler için.',
    summary:
      'Açılışta doğrudan Kabartmalı Ortofoto, Karelaj, Sahte Ricat ve Kurt Kapanı haritaları arasında geçiş yapılabilen etkileşimli saha atlası; defineci korumalı sektör kartları, buluntular ve yayınlar.',
    highlights: [
      '4 gerçek 2026 harita katmanı arasında tek tıkla geçiş',
      'Sektör bazlı saha bulguları (İç Kale, Afşin, Gülkoru, Günbeli, Selekutlu)',
      'Hassas GPS koordinatlarını koruyan halka açık katman vurgusu',
    ],
    previewImage: withBase('/images/arsiv/malazgirt-1071/archaeology-karelaj-cevik2026.jpg'),
  },
  {
    id: 'tema-4',
    number: 'TEMA 04',
    shortName: 'Haber & Dergi Portalı',
    title: 'Yaşayan Kazı Portalı: Haberler, Konferans & Medya',
    toneTag: 'Editöryal Akış · Kolay İçerik Yönetimi',
    href: withBase('/malazgirt-taslak/tema-4/'),
    palette: ['#ffffff', '#f4f1ea', '#1b365d', '#b8522e'],
    bestFor: 'Kazı sezonundan taze haberler, konferans duyuruları, basın bültenleri ve medya galerisini sık güncellemek isteyen iletişim ekibi için.',
    summary:
      'Modern dijital dergi ve haber portalı kurgusu. Manşet haber, kategori filtreli gelişmeler akışı (Kazı Günlüğü, Konferans, Buluntu, Yayın), yaklaşan etkinlik takvimi ve 10 saniyede Türkçe haber ekleme deneyimi.',
    highlights: [
      'Melih Bey ve iletişim ekibinin kolayca haber/duyuru paylaşabileceği net düzen',
      'Kategori filtreli haber akışı + konferans/sergi takvimi',
      'WordPress ağırlığı ve abonelik maliyeti olmadan ultra hızlı yayın',
    ],
    previewImage: withBase('/images/arsiv/malazgirt-1071/archaeology-saha-tarama-cevik2026.jpg'),
  },
];

export const projectNewsItems: ProjectNewsItem[] = [
  {
    id: 'news-kutahya-2026',
    category: 'Konferans & Duyuru',
    date: 'Aralık 2026',
    title: 'Kütahya Müzesi’nde 2020–2026 Malazgirt Savaş Alanı Arkeolojisi Sonuçları Sunuldu',
    excerpt:
      'Prof. Dr. Adnan Çevik, 2026 kazı sezonunda elde edilen Gazneli Mesud dönemi gümüş sikkeleri, 30 örneğe ulaşan Afşin C-14 serisi ve iki aşamalı Kurt Kapanı haritalarını bilim dünyası ve dinleyicilerle paylaştı.',
    image: withBase('/images/arsiv/malazgirt-1071/archaeology-kurt-kapani-cevik2026.jpg'),
    location: 'Kütahya Arkeoloji Müzesi',
    featured: true,
  },
  {
    id: 'news-gazneli-2026',
    category: 'Buluntu',
    date: 'Ekim 2026',
    title: 'Çivi Düzü 2026 Taramalarında Gazneli Mesud Dönemi Gümüş Sikkeleri Belgelendi',
    excerpt:
      'Sabun Tepe güneyindeki Çivi Düzü sektöründe yürütülen 2026 yüzey araştırmalarında 11. yüzyıl Doğu İslam dolaşımını gösteren yeni gümüş sikkeler envantere kaydedildi.',
    image: withBase('/images/arsiv/malazgirt-1071/archaeology-gazneli-mesud-2026-cevik2026.jpg'),
    location: 'Çivi Düzü Sektörü · Malazgirt',
  },
  {
    id: 'news-bilig-2026',
    category: 'Yayın & Basın',
    date: 'Yaz 2026',
    title: 'Afşin Mezarlık Kazılarının Çatışma Arkeolojisi Ön Değerlendirmesi «bilig» Dergisinde Yayımlandı',
    excerpt:
      'Hacettepe, MSKÜ ve MAUN araştırmacılarının ortak çalışması; Afşin/Kufrî mezarlığındaki kesici-delici silah travmalarını ve 11.–12. yüzyıl radyokarbon bulgularını hakemli literatüre kazandırdı.',
    image: withBase('/images/arsiv/malazgirt-1071/archaeology-saha-tarama-cevik2026.jpg'),
    location: 'bilig · Sayı 118',
  },
  {
    id: 'news-balista-tasbasi',
    category: 'Kazı Günlüğü',
    date: 'Temmuz 2026',
    title: 'Malazgirt Kalesi Çevresinde 11. Yüzyıl Ağır Kurmalı Yay (Balista) Ok Uçları Gün Yüzüne Çıktı',
    excerpt:
      'İç Kale güneydoğusundaki kuşatma hattında tespit edilen masif demir balista ok uçları, 1054 ve 1071 kuşatma safhalarının sahadaki doğrudan maddi kanıtlarını güçlendirdi.',
    image: withBase('/images/arsiv/malazgirt-1071/archaeology-balista-cevik2026.jpg'),
    location: 'Malazgirt İç Kalesi · Taşbaşı',
  },
  {
    id: 'news-iha-manyetometre',
    category: 'Kazı Günlüğü',
    date: 'Mayıs 2026',
    title: 'Türkiye’de Bir İlk: Drona Entegre Manyetometre ile Savaş Alanı Jeofizik Taraması',
    excerpt:
      'Gülkoru ve Afşin düzlüklerinde İHA entegreli manyetik gradiyometre ve 2B elektrik özdirenç tomografi (ERT) yöntemleriyle kazı öncesi yeraltı anomali haritaları çıkarıldı.',
    image: withBase('/images/arsiv/malazgirt-1071/archaeology-iha-manyetometre-cevik2026.jpg'),
    location: 'Gülkoru & Afşin · Malazgirt',
  },
];

export const projectArtifacts: ProjectArtifact[] = [
  {
    id: 'art-seals',
    tag: '2023 & 2024 SEZONLARI',
    title: 'IV. Romanos Diogenes Kurşun Mühür Baskıları',
    sector: 'Malazgirt Savaş Alanı',
    period: '1068 – 1071',
    summary:
      'Doğrudan Bizans İmparatoru IV. Romanos Diogenes’in imparatorluk yazışma ve komuta trafiğini belgeleyen iki ayrı kurşun mühür baskısı.',
    image: withBase('/images/arsiv/malazgirt-1071/archaeology-romanos-muhur-cevik2026.jpg'),
    contain: true,
  },
  {
    id: 'art-zihgir',
    tag: 'SELÇUKLU OKÇULUK SANATI',
    title: 'Selçuklu Süs Zihgiri (Başparmak Yüzüğü)',
    sector: 'Yüzey Araştırması',
    period: 'XI – XIII. Yüzyıl',
    summary:
      'Telkâri ve taş kakmalı, seçkin atlı okçu donanımına ait nadir Selçuklu süs zihgiri.',
    image: withBase('/images/arsiv/malazgirt-1071/archaeology-zihgir-cevik2026.jpg'),
    contain: true,
  },
  {
    id: 'art-gold',
    tag: 'GÜNBELİ NÜMİSMATİK',
    title: 'IV. Romanos Altın Histamenon Sikkeleri',
    sector: 'Günbeli Köyü (G-22/23)',
    period: '1068 – 1071',
    summary:
      'Ziyaret Tepe kuzeydoğusundaki Günbeli Köyü’nde ele geçen Bizans sefer hazinesi ve yüksek rütbeli ordu maaş akışına ait altın sikkeler.',
    image: withBase('/images/arsiv/malazgirt-1071/archaeology-romanos-altin-gunbeli-cevik2026.jpg'),
    contain: true,
  },
  {
    id: 'art-arrowheads',
    tag: '26 FARKLI TİPOLOJİ',
    title: 'Ok Temreni Tipolojisi Koleksiyonu',
    sector: 'Çivi Düzü · Gezo Düzü · Gülkoru',
    period: 'XI. Yüzyıl',
    summary:
      'Zırh delici dört köşeli, yaprak biçimli, üç kanatlı ve çatal (Y) uçlu ok temrenlerinden oluşan kapsamlı muharebe repertuvarı.',
    image: withBase('/images/arsiv/malazgirt-1071/archaeology-temren-tipoloji-cevik2026.jpg'),
  },
  {
    id: 'art-follis',
    tag: 'İN-SİTU NÜMİSMATİK',
    title: 'IV. Romanos Bronz Follis Sikkesi',
    sector: 'Savaş Alanı Yüzey Taraması',
    period: '1068 – 1071',
    summary:
      'Toprak içinde belgelenmiş, arka yüzünde haç ve imparatorluk monogramlarını taşıyan dönemin günlük ordu tedavül sikkesi.',
    image: withBase('/images/arsiv/malazgirt-1071/archaeology-romanos-follis-cevik2026.jpg'),
    contain: true,
  },
  {
    id: 'art-ghaznavid',
    tag: '2026 YENİ BULUNTU',
    title: 'Gazneli Mesud Dönemi Gümüş Sikkeleri',
    sector: 'Çivi Düzü (2026)',
    period: 'XI. Yüzyıl',
    summary:
      'Horasan’dan Anadolu’ya uzanan Selçuklu ordusunun iktisadi dolaşımını sahada teyit eden 2026 sezonu gümüş sikkeleri.',
    image: withBase('/images/arsiv/malazgirt-1071/archaeology-gazneli-mesud-2026-cevik2026.jpg'),
  },
];

export const projectResearchPillars = [
  {
    num: '01',
    title: 'Savaş Alanı Yüzey Araştırması & CBS',
    desc: '153 km²’lik Süphan volkanik platosunda karelaj taraması, kabartmalı ortofoto, mobil LiDAR ve görüş alanı (viewshed) analizleriyle 26 Ağustos 1071 muharebesinin mekânsal kurgusu.',
    metric: '153 km² · 4 Gözcü Tepesi',
  },
  {
    num: '02',
    title: 'Tarihi Malazgirt Kenti & İç Kale Kazıları',
    desc: 'Cumhurbaşkanlığı kararlı kazılarla siyah bazalt surlar, iç kale giriş kapısı, Selçuklu dönemi kent dokusu ve Taşbaşı kuşatma katmanlarının açığa çıkarılması.',
    metric: 'İç Kale · Taşbaşı · Arap Mezarlığı',
  },
  {
    num: '03',
    title: 'Çatışma Biyoarkeolojisi & C-14 Analizleri',
    desc: 'Afşin (Kufrî) Tarihi Müslüman Mezarlığı’nda 2022–2026 arasında M-80’e ulaşan gömülerde 30 kalibre C-14 tarihlemesi (MS 1020–1180) ve antropolojik travma incelemeleri.',
    metric: '30 Kalibre C-14 · %32 Travma',
  },
  {
    num: '04',
    title: 'Jeofizik, İHA-Manyetometri & 3B Dijital Hafıza',
    desc: 'Türkiye’de ilk kez drona entegre manyetometre taraması, ERT/GPR yeraltı görüntüleme ve gelecek nesiller için 3B sanal savaş alanı & kültür envanteri üretimi.',
    metric: 'İHA Manyetometre · ERT · 3B',
  },
];

export const projectPublications: ProjectPublication[] = [
  {
    year: '2026',
    authors: 'A. M. Büyükkarakaya, M. S. Sütcü, T. O. Develi, A. Çevik, M. Dolmuş, S. Eroğlu & A. Akbaba',
    title: 'Malazgirt/Afşin Kazılarında Elde Edilen İnsan Kalıntılarının Çatışma Arkeolojisi Çerçevesinde Antropolojik Ön Değerlendirmesi',
    venue: 'bilig, Sayı 118, Yaz 2026, s. 1–30',
    type: 'Makale',
  },
  {
    year: '2026',
    authors: 'T. O. Develi',
    title: 'Topraktaki Tarih: Malazgirt Projesi’nin Metodolojik Birikimi ve Türkiye’de Savaş Alanı Arkeolojisi',
    venue: 'Avrasya Uluslararası Araştırmalar Dergisi, 14/3, 2026, s. 1679–1694',
    type: 'Makale',
  },
  {
    year: '2025',
    authors: 'A. Çevik, H. Sağlamtimur & A. O. Karaçetin',
    title: 'Malazgirt Savaş Alanı Arkeolojisi',
    venue: 'Geleceğe Miras: Türkiye Arkeolojisinin Altın Çağı, Cilt 2, KTB Yay., 2025, s. 309–332',
    type: 'Kitap / Bölüm',
  },
  {
    year: '2025',
    authors: 'A. Çevik, K. Köroğlu, A. O. Karaçetin, M. S. Sütcü & S. Aslan',
    title: 'Malazgirt Kalesi Kazıları',
    venue: '44. Kazı Sonuçları Toplantısı, Cilt 4, KTB Yay., 2025, s. 29–45',
    type: 'Sempozyum',
  },
  {
    year: '2025',
    authors: 'M. S. Sütcü & M. Dolmuş',
    title: 'A Piece of Manzikert’s History: The 2023 Afşin Archaeological Survey',
    venue: 'Tarih İncelemeleri Dergisi, XL/2, 2025, s. 993–1024',
    type: 'Makale',
  },
  {
    year: '2025',
    authors: 'İ. Dölek, İ. Tuğal & A. Çevik',
    title: 'Mobil LiDAR Teknolojisinin Arkeolojik Belgelemedeki Uygulanabilirliği: Malazgirt Savaş Alanı Örneği',
    venue: 'Türkiye LiDAR Dergisi, 7/2, 2025, s. 40–48',
    type: 'Makale',
  },
  {
    year: '2024',
    authors: 'A. Çevik, S. Gülen & F. B. Şengönül (Ed.)',
    title: 'Bir STEAM Eğitimi Savaş Alanı Arkeolojisi: Malazgirt Savaşı Örneği (Bölüm: A. Çevik, «Malazgirt Savaşı», s. 49–68)',
    venue: 'Pegem Akademi Yayıncılık, Ankara 2024',
    type: 'Kitap / Bölüm',
  },
  {
    year: '2024',
    authors: 'A. Çevik & A. O. Karaçetin',
    title: 'Malazgirt Savaş Alanının Tespiti, Tarihî ve Arkeolojik Yüzey Araştırması',
    venue: '39. Araştırma Sonuçları Toplantısı, Cilt 1, KTB Yay., 2024, s. 57–74',
    type: 'Sempozyum',
  },
  {
    year: '2023',
    authors: 'İ. Dölek & A. Çevik',
    title: 'CBS Kullanılarak Savaş Alanı Arkeolojisi Çalışmaları İçin Bir Veri Tabanı Oluşturulması: Malazgirt Örneği',
    venue: 'Türkiye Coğrafi Bilgi Sistemleri Dergisi, 5/2, 2023, s. 70–76',
    type: 'Makale',
  },
  {
    year: '2021',
    authors: 'A. Çevik',
    title: 'Türklere Anadolu’nun Kapısını Açan Savaş: Malazgirt',
    venue: 'Aktüel Arkeoloji, Sayı 83, 2021, s. 10–33',
    type: 'Makale',
  },
];

export const projectTeamMembers = [
  {
    name: 'Prof. Dr. Adnan Çevik',
    role: 'Proje Bilimsel Başkanı & Koordinatör',
    org: 'Muğla Sıtkı Koçman Üniversitesi · Tarih Bölümü',
    lead: true,
  },
  {
    name: 'Dr. Öğr. Üyesi Ahmet Oğuzhan Karaçetin',
    role: 'Tarihi Malazgirt Kenti Kazı Başkanı',
    org: 'Muş Alparslan Üniversitesi · Arkeoloji',
  },
  {
    name: 'Prof. Dr. Kemalettin Köroğlu',
    role: 'Arkeoloji & Kale Kazıları Bilim Heyeti',
    org: 'Marmara Üniversitesi',
  },
  {
    name: 'Prof. Dr. Haluk Sağlamtimur',
    role: 'Savaş Alanı Arkeolojisi Bilim Heyeti',
    org: 'Ege Üniversitesi',
  },
  {
    name: 'Prof. Dr. Ali Metin Büyükkarakaya',
    role: 'Biyoarkeoloji & Antropoloji Sorumlusu',
    org: 'Hacettepe Üniversitesi · İDEA Lab',
  },
  {
    name: 'Prof. Dr. İskender Dölek',
    role: 'CBS, Mobil LiDAR & Coğrafi Modelleme',
    org: 'Muş Alparslan Üniversitesi',
  },
  {
    name: 'Prof. Dr. Yunus Levent Ekinci',
    role: 'Jeofizik & ERT / Manyetometri Sorumlusu',
    org: 'Bitlis Eren Üniversitesi',
  },
  {
    name: 'Dr. Mehmet Sait Sütcü',
    role: 'Orta Çağ Tarihi & Saha Araştırma Ekibi',
    org: 'Muğla Sıtkı Koçman Üniversitesi',
  },
];

export const projectInstitutions = [
  'T.C. Kültür ve Turizm Bakanlığı',
  'Kültür Varlıkları ve Müzeler Genel Müdürlüğü',
  'Ahlat Müze Müdürlüğü',
  'Muğla Sıtkı Koçman Üniversitesi',
  'Muş Alparslan Üniversitesi',
  'Hacettepe Üniversitesi',
  'Türk Tarih Kurumu',
];

export const atlasLayers: AtlasLayer[] = [
  {
    id: 'karelaj',
    label: 'Karelaj & Kot Haritası',
    badge: 'YÜZEY ARAŞTIRMASI KARELAJI',
    caption: 'Sarı tarama sektörleri ve kesin tepe kotları: Sabun T. (1.645 m), Ziyaret T. (1.790 m), Seyrantepe (1.828 m), Çamur T. (1.854 m).',
    image: withBase('/images/arsiv/malazgirt-1071/archaeology-karelaj-cevik2026.jpg'),
  },
  {
    id: 'ortofoto',
    label: 'Kabartmalı Ortofoto',
    badge: 'SÜPHAN VOLKANİK PLATOSU',
    caption: 'Muharebe sahasının düz bir ova değil, lav akıntıları ve doğal kör alanlarla bölünmüş kırıklı bir bazalt plato olduğunu gösteren kabartmalı ortofoto.',
    image: withBase('/images/arsiv/malazgirt-1071/archaeology-ortofoto-cevik2026.jpg'),
  },
  {
    id: 'sahte-ricat',
    label: '1. Aşama · Sahte Ricat',
    badge: '26 AĞUSTOS 1071 ÖĞLEDEN ÖNCE',
    caption: 'Kızköprü Bizans ordugâhından ilerleyen 30.000 kişilik ordunun, 15.000 tamamı süvari Selçuklu merkezi tarafından kontrollü ricatla Gülkoru hattına çekilişi.',
    image: withBase('/images/arsiv/malazgirt-1071/archaeology-sahte-ricat-cevik2026.jpg'),
  },
  {
    id: 'kurt-kapani',
    label: '2. Aşama · Kurt Kapanı',
    badge: '26 AĞUSTOS 1071 ÖĞLEDEN SONRA',
    caption: 'Dört gözcü tepesi gerisinden dalan Selçuklu kanatlarının Bizans merkezini Gülkoru düzlüğünde kuşatması.',
    image: withBase('/images/arsiv/malazgirt-1071/archaeology-kurt-kapani-cevik2026.jpg'),
  },
];

export const atlasSectors: AtlasSector[] = [
  {
    id: 'sec-kale',
    name: 'Malazgirt Kalesi & Kız Köprüsü',
    elevation: '1.548 m',
    role: '1054 & 1071 Kuşatma Hattı · Bizans Ordugâhı',
    xPercent: 34,
    yPercent: 40,
    findings: 'Siyah bazalt çift surlar, İç Kale giriş kapısı açmaları, Taşbaşı 11. yüzyıl Bizans balista ok uçları ve Kızköprü hendekli ordugâh hattı.',
    securityNote: 'Genel sektör ölçeğinde gösterilir; açma ve nokta GPS verileri koruma altındadır.',
  },
  {
    id: 'sec-civi-gezo',
    name: 'Çivi Düzü & Gezo Düzü (Sabun T.)',
    elevation: '1.645 m',
    role: '2020–2022 & 2026 Kazı ve Yüzey Tarama Koridoru',
    xPercent: 46,
    yPercent: 52,
    findings: '26 farklı tipte ok temreni, Selçuklu süs zihgiri, IV. Romanos bronz follisleri ve 2026 sezonunda belgelenen Gazneli Mesud gümüş sikkeleri.',
    securityNote: 'Buluntu yoğunluk noktaları yalnızca ekip içi şifreli CBS katmanında saklanır.',
  },
  {
    id: 'sec-afsin',
    name: 'Afşin (Kufrî) Tarihi Mezarlığı',
    elevation: '1.650 m',
    role: 'Su Kilidi & Çatışma Biyoarkeolojisi Sektörü',
    xPercent: 44,
    yPercent: 64,
    findings: '2022–2026 arasında M-80’e ulaşan gömülerde 30 kalibre C-14 tarihlemesi (ağırlıklı MS 1020–1180) ve %32 kesici-delici travma bulgusu.',
    securityNote: '1. derece arkeolojik koruma ve bilimsel kazı sahasıdır.',
  },
  {
    id: 'sec-gulkoru-seyran',
    name: 'Gülkoru Düzü & Seyrantepe',
    elevation: '1.828 m',
    role: 'Komuta Sırtı & Nihai Kurt Kapanı Çanağı',
    xPercent: 56,
    yPercent: 60,
    findings: 'Bütün platoyu gören 1.828 m Seyrantepe gözcü sırtı, İHA-manyetometre tarama şeritleri ve IV. Romanos kurşun mühürleri kuşağı.',
    securityNote: 'Genel topografik tanıtım görünümüdür.',
  },
  {
    id: 'sec-ziyaret-gunbeli',
    name: 'Ziyaret Tepe & Günbeli Köyü',
    elevation: '1.790 m',
    role: 'Doğu Gözcü Tepesi & Altın Sikke Sektörü',
    xPercent: 65,
    yPercent: 42,
    findings: 'Örenşar–Ziyaret Tepe doğu gözetleme konisi ve Günbeli Köyü’nde belgelenen IV. Romanos Diogenes altın histamenon sikkeleri.',
    securityNote: 'Nümismatik buluntu koordinatları defineci koruması nedeniyle gizlidir.',
  },
  {
    id: 'sec-selekutu',
    name: 'Selekutlu – Sarıdavut & Çamur Tepe',
    elevation: '1.854 m',
    role: 'Selçuklu Ana Ordugâhı & Güney Gözcü Sırtı',
    xPercent: 51,
    yPercent: 78,
    findings: '2026 saha haritalamasına göre Sultan Alp Arslan’ın güney ana ordugâh hattı ve 1.854 m Çamur Tepe gözetleme noktası.',
    securityNote: 'Saha araştırmaları devam eden sektörüdür.',
  },
];

export const editorialPhotoChoices = [
  { label: 'Kız Köprüsü & Süphan Dağı', src: withBase('/images/arsiv/malazgirt-1071/prologue-kizkopru-suphan-cevik2026.jpg') },
  { label: 'Çivi Düzü Saha Taraması', src: withBase('/images/arsiv/malazgirt-1071/archaeology-saha-tarama-cevik2026.jpg') },
  { label: 'IV. Romanos Kurşun Mühürleri', src: withBase('/images/arsiv/malazgirt-1071/archaeology-romanos-muhur-cevik2026.jpg') },
  { label: 'Selçuklu Süs Zihgiri', src: withBase('/images/arsiv/malazgirt-1071/archaeology-zihgir-cevik2026.jpg') },
  { label: 'İHA Manyetometre Çalışması', src: withBase('/images/arsiv/malazgirt-1071/archaeology-iha-manyetometre-cevik2026.jpg') },
];
