import { withBase } from '../utils/paths';

export type PrototypePageId =
  | 'index'
  | 'tema-1'
  | 'tema-2'
  | 'tema-3'
  | 'tema-4'
  | 'tema-5'
  | 'tema-6'
  | 'tema-7'
  | 'tema-8';

export type PrototypeStyleGroup = 'aydinlik' | 'teknik' | 'konsept';

export interface PrototypeThemeMeta {
  id: Exclude<PrototypePageId, 'index'>;
  group: PrototypeStyleGroup;
  groupLabel: string;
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
  category: 'Kazı Günlüğü' | 'Konferans & Duyuru' | 'Saha & Jeofizik' | 'Yayın & Basın';
  date: string;
  title: string;
  excerpt: string;
  image: string;
  location: string;
  featured?: boolean;
}

export interface ProjectGalleryItem {
  id: string;
  tag: string;
  date: string;
  title: string;
  location: string;
  caption: string;
  credit: string;
  image: string;
  objectPosition?: string;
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
  focus: string;
  securityNote: string;
}

export const projectLogos = {
  badge: withBase('/images/malazgirt-proje/logo-badge.png'),
  gold: withBase('/images/malazgirt-proje/logo-gold.png'),
  dark: withBase('/images/malazgirt-proje/logo-dark.png'),
  light: withBase('/images/malazgirt-proje/logo-light.png'),
  alt: 'Malazgirt Savaş Alanı Arkeolojisi 1071 Resmî Logosu',
};

export const projectLinks = {
  website: 'https://malazgirtprojesi.com',
  instagram: 'https://www.instagram.com/malazgirtprojesi/',
  instagramHandle: '@malazgirtprojesi',
  instagramCity: 'https://www.instagram.com/tarihimalazgirtkentikazilari/',
  instagramCityHandle: '@tarihimalazgirtkentikazilari',
  twitter: 'https://x.com/malazgirtproje',
  twitterHandle: '@malazgirtproje',
  academia: 'https://independent.academia.edu/MalazgirtProjesi',
  youtube: 'https://youtu.be/Hu6SaEge4qc',
};

export const ministryComplianceNotice = {
  title: 'Kültür Varlıklarını Koruma ve Yayın İlkesi',
  body:
    'T.C. Kültür ve Turizm Bakanlığı Kültür Varlıkları ve Müzeler Genel Müdürlüğü ilkeleri doğrultusunda bu portalda hassas GPS koordinatları, açma içi ham buluntu görüntüleri, sikke/mühür/silah yakın çekimleri ve biyoarkeolojik kalıntı fotoğrafları paylaşılmaz. Yalnızca halka açık topografik haritalar, genel saha çalışmaları, bilimsel yöntemler ve kurumsal duyurular yayımlanır.',
};

export const malazgirtProjectIdentity = {
  brandTitle: 'Malazgirt Savaş Alanı Arkeolojisi',
  brandSubtitle: 'T.C. Kültür ve Turizm Bakanlığı · Muğla Sıtkı Koçman Üniversitesi · Ahlat Müze Müdürlüğü',
  officialName: 'Malazgirt Savaş Alanının Tespiti, Tarihi ve Arkeolojik Yüzey Araştırması Projesi',
  heroKicker: 'TÜRKİYE’NİN İLK KAPSAMLI SAVAŞ ALANI ARKEOLOJİSİ PROJESİ · 2020 – 2026',
  heroHeadline: '1071’in Topraktaki Hafızası: Malazgirt Savaş Alanı ve Tarihi Kent Kazıları',
  heroLead:
    '26 Ağustos 1071 Malazgirt Meydan Muharebesi’ni yalnızca yazılı kroniklerden değil; 153 km²’lik Süphan volkanik platosunda yürütülen sistematik yüzey araştırması, CBS görüş analizleri, İHA-manyetometre, jeofizik ve disiplinlerarası kazı verileriyle belgeleyen bilimsel araştırma projesi.',
  heroImage: withBase('/images/arsiv/malazgirt-1071/prologue-kizkopru-suphan-cevik2026.jpg'),
  heroImageAlt: 'Kız Köprüsü, Malazgirt muharebe platosu ve arka planda Süphan Dağı',
  heroImageCaption:
    'Ön planda Kız Köprüsü, ortada muharebe platosu ve arka planda Süphan Dağı (4.058 m) — Malazgirt Savaş Alanı Arkeolojisi Projesi Arşivi',
  secondaryHeroImage: withBase('/images/malazgirt-proje/ig-malazgirt-gunbatimi.jpg'),
  stats: [
    { value: '153 km²', label: 'Sistematik Karelaj', sub: 'Çivi, Gezo, Tatar & Gülkoru düzleri' },
    { value: '7 Sezon', label: 'Kesintisiz Saha Çalışması', sub: '2020–2026 yüzey araştırması & kazı' },
    { value: '30 C-14', label: 'Kalibre Tarihleme', sub: 'Afşin kazıları · MS 1020–1180 kümesi' },
    { value: '12+ Kurum', label: 'Üniversite & Müze', sub: 'Disiplinlerarası akademik heyet' },
  ],
};

export const prototypeThemes: PrototypeThemeMeta[] = [
  {
    id: 'tema-1',
    group: 'aydinlik',
    groupLabel: 'Aydınlık & Kurumsal',
    number: '01',
    shortName: 'Süphan Ufku',
    title: 'Fotoğrafın Göğünde Açılan Portal',
    toneTag: 'Aydınlık · Gök Mavisi, Ekin Sarısı & Bazalt',
    href: withBase('/malazgirt-taslak/tema-1/'),
    palette: ['#eef4f7', '#0f3a57', '#e3bd6b', '#1a2128'],
    bestFor: 'İlk bakışta Malazgirt coğrafyasını güçlü biçimde gösteren, geniş kitleye ve basına açık ferah bir resmî site arayanlar için.',
    summary:
      'Üst menü ve başlık doğrudan Kız Köprüsü–Süphan fotoğrafının mavi göğüne yerleşir; köprü altta bütünüyle görünür. Altı çalışma sektörü kotlara göre çizilmiş tıklanabilir yükselti profiliyle incelenir.',
    highlights: [
      'Tam genişlikte Süphan panoraması ve gökyüzüne yerleşen başlık',
      'Altı sektörün kotlarına göre çizilen etkileşimli yükselti profili',
      'Solda manşet, sağda akış düzeninde haberler ve dağ siluetli altbilgi',
    ],
    previewImage: withBase('/images/arsiv/malazgirt-1071/prologue-kizkopru-suphan-cevik2026.jpg'),
  },
  {
    id: 'tema-2',
    group: 'aydinlik',
    groupLabel: 'Aydınlık & Kurumsal',
    number: '02',
    shortName: 'Lacivert & Fildişi',
    title: 'Resmî Logo Kimlikli Modern Kurum Portalı',
    toneTag: 'Kurumsal Lacivert · Fildişi & Bakır',
    href: withBase('/malazgirt-taslak/tema-2/'),
    palette: ['#113f7b', '#f8fafc', '#b8652a', '#1e293b'],
    bestFor: 'Resmî @malazgirtprojesi amblemindeki lacivert kimliği doğrudan yansıtan, Bakanlık ve üniversiteler için en tanıdık kurumsal portal çizgisi.',
    summary:
      'Resmî dairesel lacivert logo rozetiyle tam bütünlük kuran, temiz ızgara mimarisine, yüksek okunabilirliğe ve ferah kart hiyerarşisine sahip çağdaş kurum sitesi.',
    highlights: [
      'Resmî lacivert dairesel logo kimliğiyle %100 marka bütünlüğü',
      'Sade, dengeli ve alışıldık uluslararası araştırma enstitüsü düzeni',
      'Hızlı taranan haber kartları, harita sekmeleri ve yayın dizini',
    ],
    previewImage: withBase('/images/malazgirt-proje/ig-saha-jeofizik-2026.jpg'),
  },
  {
    id: 'tema-3',
    group: 'aydinlik',
    groupLabel: 'Aydınlık & Kurumsal',
    number: '03',
    shortName: 'Taş Yıllık',
    title: 'Malazgirt Araştırma Yıllığı',
    toneTag: 'Lacivert Yan Menü · Oker & Taş Grisi',
    href: withBase('/malazgirt-taslak/tema-3/'),
    palette: ['#202847', '#e6ad4b', '#eae7df', '#fffdf7'],
    bestFor: 'Kurumsal proje kaydına, bilim heyetine ve yedi sezonun akademik yayın dökümüne başvuran akademisyenler ve kurumlar için.',
    summary:
      'Masaüstünde sabit duran lacivert içindekiler sütunu, taş grisi müze yıllığı sayfalarına eşlik eder. Geniş peyzaj levhası, oymalı serif başlıklar ve oker çizgiler kalıcı bir kaynak hissi verir.',
    highlights: [
      'Masaüstünde sabit dikey içindekiler, mobilde yatay bölüm gezintisi',
      'Geniş peyzaj levhası ve bağımsız lacivert fotoğraf künyesi',
      'Yıllara göre taranabilen düzenli akademik katalog görünümü',
    ],
    previewImage: withBase('/images/malazgirt-proje/ig-malazgirt-gunbatimi.jpg'),
  },
  {
    id: 'tema-4',
    group: 'aydinlik',
    groupLabel: 'Aydınlık & Kurumsal',
    number: '04',
    shortName: 'Ova Gazetesi',
    title: 'Malazgirt Araştırma Gazetesi',
    toneTag: 'Kırık Beyaz · Vişne · Editöryal Basın',
    href: withBase('/malazgirt-taslak/tema-4/'),
    palette: ['#f9f6ef', '#231f20', '#922e45', '#d9cdbf'],
    bestFor: 'Kazı sezonundan taze haberleri, konferans duyurularını ve basın bültenlerini düzenli yayımlamak isteyen iletişim ve yayın ekibi için.',
    summary:
      'Basılı araştırma gazetesi zarafetinde çift çizgili bölüm başlıkları, geniş serif manşet, sütunlu haber düzeni ve künyeli saha fotoğraflarıyla güçlü bir editoryal okuma deneyimi.',
    highlights: [
      'Geniş serif manşet ve zarif sütun çizgileriyle yüksek okuma konforu',
      'Vişne vurgularla ayrılan haber, topografya ve kaynakça bölümleri',
      'Basın, medya ve güncel duyuru akışına en yatkın kurumsal dizgi',
    ],
    previewImage: withBase('/images/malazgirt-proje/ig-kale-kazi-acma-2026.jpg'),
  },
  {
    id: 'tema-5',
    group: 'teknik',
    groupLabel: 'Teknik & Topografya',
    number: '05',
    shortName: 'Karelaj',
    title: 'Yüzey Araştırması Paftası',
    toneTag: 'Açık Gri · Mürekkep & Karelaj Sarısı',
    href: withBase('/malazgirt-taslak/tema-5/'),
    palette: ['#f1f3f0', '#14181a', '#f6de3f', '#2c655d'],
    bestFor: 'Projenin sistematik karelaj metodolojisini ve arkeolojik belgeleme disiplinini doğrudan sayfanın görsel diline taşımak isteyenler için.',
    summary:
      'Projenin gerçek karelaj haritasını web arayüzüne dönüştürür: harf-rakam cetvelli açılış fotoğrafı, ince mürekkep çizgili bitişik hücreler ve haritadaki taranmış kareler gibi sarıyla öne çıkan seçimler.',
    highlights: [
      'Harf-rakam cetvelli ve sarı taramalı özgün karelaj açılış çerçevesi',
      'Kayıt cetveli biçiminde haberler ve sütunlu yayın matrisi',
      'Yalın, köşeli ve çağdaş İsviçre ızgara tipografisi',
    ],
    previewImage: withBase('/images/arsiv/malazgirt-1071/archaeology-karelaj-cevik2026.jpg'),
  },
  {
    id: 'tema-6',
    group: 'teknik',
    groupLabel: 'Teknik & Topografya',
    number: '06',
    shortName: 'Gece Paftası',
    title: 'Malazgirt Topografya Atlası',
    toneTag: 'Koyu Petrol Yeşili · Kireç Sarısı · Teknik Atlas',
    href: withBase('/malazgirt-taslak/tema-6/'),
    palette: ['#102724', '#193b35', '#d5ef83', '#c2d5cb'],
    bestFor: 'CBS, mobil LiDAR, İHA-manyetometre ve savaş alanı topografyası bilimini koyu, teknik ve modern bir atlas estetiğiyle vurgulamak isteyenler için.',
    summary:
      'Derin petrol yeşili zemin üzerinde panoramik Kız Köprüsü kapağı, ölçüm cetveli biçiminde istatistik şeridi ve yüksek kontrastlı 4 katmanlı topografya paneli.',
    highlights: [
      'Panoramik kapak üzerinde ölçüm nişangâhı ve cetvel biçimli metrik bandı',
      'Yüksek kontrastlı harita katmanları ve sektör bilgi paneli',
      'Koyu zeminde net okunabilirlik sunan çağdaş teknik atlas dili',
    ],
    previewImage: withBase('/images/arsiv/malazgirt-1071/archaeology-ortofoto-cevik2026.jpg'),
  },
  {
    id: 'tema-7',
    group: 'konsept',
    groupLabel: 'Koyu & Konsept',
    number: '07',
    shortName: 'Firuze Taçkapı',
    title: 'Selçuklu Taçkapısı Düzeninde Simetri',
    toneTag: 'Koyu · Patlıcan Moru, Firuze & Fildişi',
    href: withBase('/malazgirt-taslak/tema-7/'),
    palette: ['#23112b', '#0b6967', '#6fd3c8', '#f4f0e8'],
    bestFor: 'Uluslararası sergiler, konferanslar, kültür bakanlığı sunumları ve Selçuklu kimliğini tören ağırlığıyla yansıtmak isteyenler için.',
    summary:
      'Selçuklu çinisinin patlıcan moru ve firuze renkleri, sivri kemerli bir taçkapı simetrisinde buluşur. Süphan zirvesi kemer tepesiyle hizalanır; galeri revak düzeninde, yayınlar fildişi zeminde sunulur.',
    highlights: [
      'Süphan zirvesini taçlandıran sivri kemerli Selçuklu taçkapısı açılışı',
      'İki yanda üçer sektörle simetrik harita sahnesi ve yıldız işaretler',
      'Kemerli revak galerisi ve yüksek kontrastlı fildişi yayın bölümü',
    ],
    previewImage: withBase('/images/malazgirt-proje/ig-belgesel-siluet.jpg'),
  },
  {
    id: 'tema-8',
    group: 'konsept',
    groupLabel: 'Koyu & Konsept',
    number: '08',
    shortName: 'Tabaka',
    title: 'Yüzeyden Bazalta İnen Arkeolojik Kesit',
    toneTag: 'Açıktan Koyuya · Bozkır, Lös, Kızıl Kil & Bazalt',
    href: withBase('/malazgirt-taslak/tema-8/'),
    palette: ['#dde5cd', '#dcb878', '#6b3725', '#151517'],
    bestFor: 'Kazı ve stratigrafi fikrini sayfanın kendisiyle anlatan, ziyaretçide ve genç kuşakta unutulmaz iz bırakan özgün bir tasarım arayanlar için.',
    summary:
      'Sayfa aşağı indikçe arkeolojik stratigrafi gibi Malazgirt bozkırından löse, kızıl kile ve derin bazalta geçer. Soldaki sabit katman menüsü okunan derinliği anlık işaretler.',
    highlights: [
      'Toprak tabakaları biçiminde sabit yan menü ve katman geçişleri',
      'Basamaklı kazı açması gibi inen dört araştırma ekseni',
      'Yıl tabakalarına ayrılmış yayın dizini ve fotoğraf fişi galerisi',
    ],
    previewImage: withBase('/images/malazgirt-proje/ig-gezo-duzu-ekip.jpg'),
  },
];

export const projectNewsItems: ProjectNewsItem[] = [
  {
    id: 'news-kutahya-2026',
    category: 'Konferans & Duyuru',
    date: 'Aralık 2026',
    title: 'Kütahya Müzesi’nde 2020–2026 Malazgirt Savaş Alanı Arkeolojisi Sonuçları Sunuldu',
    excerpt:
      'Prof. Dr. Adnan Çevik, yedi yıllık saha araştırmalarının mekânsal analizlerini, Afşin’de 30 örneğe ulaşan kalibre C-14 serisini ve iki aşamalı 1071 topografya modellemesini bilim dünyası ve dinleyicilerle paylaştı.',
    image: withBase('/images/arsiv/malazgirt-1071/archaeology-kurt-kapani-cevik2026.jpg'),
    location: 'Kütahya Arkeoloji Müzesi',
    featured: true,
  },
  {
    id: 'news-biskek-2026',
    category: 'Konferans & Duyuru',
    date: 'Ekim 2026',
    title: 'Bişkek’te Türk Dünyası Kazı, Araştırma ve Arkeometri Sempozyumu’nda Malazgirt Sunumu',
    excerpt:
      'Kırgızistan-Türkiye Manas Üniversitesi ev sahipliğinde düzenlenen uluslararası sempozyumda 2020–2026 Malazgirt savaş alanı arkeolojisi metodolojisi ve sonuçları uluslararası akademisyenlere aktarıldı.',
    image: withBase('/images/malazgirt-proje/ig-biskek-sempozyum-2026.jpg'),
    location: 'Bişkek · Kırgızistan',
  },
  {
    id: 'news-kale-senato-2026',
    category: 'Kazı Günlüğü',
    date: 'Ağustos 2026',
    title: 'Tarihi Malazgirt Kenti Kazıları 2026 Sezonu ve Akademik Saha İncelemesi',
    excerpt:
      'Kazı Başkanı Dr. Öğr. Üyesi Ahmet Oğuzhan Karaçetin eşliğinde Tarihi Malazgirt Kenti’nin çok katmanlı taş mimari açmaları incelendi; yeni dönem belgeleme hedefleri paylaşıldı.',
    image: withBase('/images/malazgirt-proje/ig-kale-kazi-acma-2026.jpg'),
    location: 'Tarihi Malazgirt Kenti · İç Kale',
  },
  {
    id: 'news-fener-alayi-2026',
    category: 'Kazı Günlüğü',
    date: 'Ağustos 2026',
    title: '955. Yıldönümü Etkinlikleri: Malazgirt Halkı ve Proje Ekibiyle Zafer Yürüyüşü',
    excerpt:
      '26 Ağustos kutlamaları kapsamında Malazgirt Savaş Alanı Arkeolojisi araştırma ekibi, ilçe halkı ve genç araştırmacılarla birlikte 955. yıl fener alayına katıldı.',
    image: withBase('/images/malazgirt-proje/ig-fener-alayi-955.jpg'),
    location: 'Malazgirt · Muş',
  },
  {
    id: 'news-sezon-jeofizik-2026',
    category: 'Saha & Jeofizik',
    date: 'Haziran 2026',
    title: '2026 (7. Yıl) Saha Sezonu Jeofizik ve İHA-Manyetometre Taramalarıyla Başladı',
    excerpt:
      'Kültür Varlıkları ve Müzeler Genel Müdürlüğü destekleri ve Ahlat Müze Müdürlüğü iş birliğiyle yürütülen 7. yıl arazi çalışmaları, Süphan eteklerindeki geniş çerçeveli jeofizik ve İHA taramalarıyla açıldı.',
    image: withBase('/images/malazgirt-proje/ig-saha-jeofizik-2026.jpg'),
    location: 'Malazgirt Platosu · 7. Sezon',
  },
  {
    id: 'news-bilig-2026',
    category: 'Yayın & Basın',
    date: 'Yaz 2026',
    title: 'Afşin Kazılarının Çatışma Arkeolojisi Ön Değerlendirmesi «bilig» Dergisinde Yayımlandı',
    excerpt:
      'Hacettepe, MSKÜ ve MAUN araştırmacılarının ortak makalesi; 11.–12. yüzyıl radyokarbon tarihlemeleri ve çatışma arkeolojisi bulgularını hakemli uluslararası literatüre kazandırdı.',
    image: withBase('/images/malazgirt-proje/ig-afsin-ziyaret-ekip.jpg'),
    location: 'bilig · Sayı 118',
  },
];

export const projectGallery: ProjectGalleryItem[] = [
  {
    id: 'gal-gunbatimi',
    tag: 'COĞRAFYA & MİRAS',
    date: 'Temmuz 2025',
    title: 'Malazgirt Ovası ve Tarihi Kentte Gün Batımı',
    location: 'Malazgirt · Muş',
    caption: 'Anadolu’nun kapısı Malazgirt’in çok katmanlı tarihî peyzajı ve volkanik plato ufku.',
    credit: '@tarihimalazgirtkentikazilari',
    image: withBase('/images/malazgirt-proje/ig-malazgirt-gunbatimi.jpg'),
    objectPosition: 'center center',
  },
  {
    id: 'gal-jeofizik-2026',
    tag: 'JEOFİZİK & TARAMA',
    date: 'Haziran 2026',
    title: '7. Sezon Sistematik Plato Taraması',
    location: 'Malazgirt Platosu · Süphan Hattı',
    caption: 'Prof. Dr. Adnan Çevik ve saha araştırmacıları Süphan Dağı eteklerinde geniş çerçeveli yüzey taraması yürütürken.',
    credit: '@malazgirtprojesi',
    image: withBase('/images/malazgirt-proje/ig-saha-jeofizik-2026.jpg'),
    objectPosition: 'center 22%',
  },
  {
    id: 'gal-kale-acma',
    tag: 'KENT KAZILARI',
    date: 'Ağustos 2026',
    title: 'Tarihi Malazgirt Kenti Mimari Açmaları',
    location: 'Tarihi Malazgirt Kenti',
    caption: 'Dr. Öğr. Üyesi Ahmet Oğuzhan Karaçetin, taş mimari tabakalar başında akademik heyete kazı brifingi verirken.',
    credit: '@tarihimalazgirtkentikazilari',
    image: withBase('/images/malazgirt-proje/ig-kale-kazi-acma-2026.jpg'),
    objectPosition: 'center center',
  },
  {
    id: 'gal-arap-mezarligi',
    tag: 'KARELAJ KAZISI',
    date: 'Temmuz 2024',
    title: 'İç Kale Güneybatısı Karelaj Açması',
    location: 'Arap Mezarlığı Sektörü',
    caption: 'Uzman arkeologların ip karelaj sistemi içinde yürüttüğü kontrollü stratigrafi ve belgeleme çalışması.',
    credit: '@malazgirtprojesi · Arşiv',
    image: withBase('/images/malazgirt-proje/ig-arap-mezarligi-acma.jpg'),
    objectPosition: 'center 30%',
  },
  {
    id: 'gal-gezo-ekip',
    tag: 'BİLİM HEYETİ',
    date: 'Ağustos 2022',
    title: 'Gezo Düzü Bazalt Platosunda Saha Ekibi',
    location: 'Gezo Düzü · Malazgirt',
    caption: 'Prof. Dr. Adnan Çevik, Prof. Dr. İskender Dölek ve disiplinlerarası araştırma ekibi siyah bazalt arazide.',
    credit: '@malazgirtprojesi · Arşiv',
    image: withBase('/images/malazgirt-proje/ig-gezo-duzu-ekip.jpg'),
    objectPosition: 'center 35%',
  },
  {
    id: 'gal-plato-brifing',
    tag: 'SAHA İNCELEMESİ',
    date: 'Ağustos 2026',
    title: 'Ziyarettepe ve Savaş Alanı Saha Brifingi',
    location: 'Ziyarettepe · Süphan Panoraması',
    caption: 'Savaş alanı topografyası ve koruma sınırlarına ilişkin resmî saha incelemesi.',
    credit: '@malazgirtprojesi',
    image: withBase('/images/malazgirt-proje/ig-plato-inceleme-2026.jpg'),
    objectPosition: 'center 20%',
  },
  {
    id: 'gal-afsin-toplum',
    tag: 'TOPLUM ARKEOLOJİSİ',
    date: '2026 Sezonu',
    title: 'Afşin Kazı Alanında Öğrenci Buluşması',
    location: 'Afşin · Malazgirt',
    caption: 'Afşin Şehit Suat İshakoğlu İlkokulu öğrencileri ve kazı ekibinin saha ziyareti hatırası.',
    credit: '@malazgirtprojesi · Arşiv',
    image: withBase('/images/malazgirt-proje/ig-afsin-ziyaret-ekip.jpg'),
    objectPosition: 'center 32%',
  },
  {
    id: 'gal-belgesel-siluet',
    tag: 'BELGESEL & MEDYA',
    date: 'Aralık 2026',
    title: 'Zaferin İzinde Malazgirt Belgesel Çekimleri',
    location: 'Malazgirt Platosu · Sırt Hattı',
    caption: 'Habitat TV için hazırlanan «Zaferin İzinde Malazgirt» belgeselinin saha çekimlerinden (Fotoğraf: Coşkun Aral).',
    credit: 'Coşkun Aral / @malazgirtprojesi',
    image: withBase('/images/malazgirt-proje/ig-belgesel-siluet.jpg'),
    objectPosition: 'center 38%',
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
    desc: 'Cumhurbaşkanlığı kararlı kazılarla siyah bazalt surlar, iç kale giriş kapısı, Selçuklu dönemi kent dokusu ve tarihi yerleşim katmanlarının bilimsel belgelenmesi.',
    metric: 'İç Kale · Kent Dokusu · Surlar',
  },
  {
    num: '03',
    title: 'Biyoarkeoloji & Laboratuvar Tarihleme',
    desc: 'Afşin (Kufrî) Tarihi Müslüman Mezarlığı’nda 2022–2026 sezonlarında yürütülen disiplinlerarası kazılar ve 30 kalibre radyokarbon (C-14) tarihlemesiyle (MS 1020–1180) kronolojik doğrulama.',
    metric: '30 Kalibre C-14 · Arkeometri',
  },
  {
    num: '04',
    title: 'Jeofizik, İHA-Manyetometri & 3B Dijital Hafıza',
    desc: 'Türkiye’de ilk kez drona entegre manyetometre taraması, 2B elektrik özdirenç tomografisi (ERT) ve gelecek nesiller için 3B sanal topografya envanteri üretimi.',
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
    caption: 'Kızköprü Bizans ordugâhından ilerleyen ordunun, tamamı süvari Selçuklu merkezi tarafından kontrollü ricatla Gülkoru hattına çekilişi.',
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
    role: 'Tarihi Kent Dokusu · Bizans Ordugâh Hattı',
    xPercent: 34,
    yPercent: 40,
    focus: 'Siyah bazalt çift sur sistemi, İç Kale mimari açmaları, 1054 ve 1071 kuşatma hatlarının mekânsal analizi ve Kızköprü geçiş koridoru.',
    securityNote: 'Genel topografik sektör ölçeğinde gösterilir; hassas açma ve nokta GPS verileri koruma altındadır.',
  },
  {
    id: 'sec-civi-gezo',
    name: 'Çivi Düzü & Gezo Düzü (Sabun T.)',
    elevation: '1.645 m',
    role: '2020–2026 Sistematik Yüzey Araştırması Koridoru',
    xPercent: 46,
    yPercent: 52,
    focus: 'Volkanik bazalt plato üzerinde sistematik karelaj taraması, görüş alanı (viewshed) modellemesi ve 11. yüzyıl hareket güzergâhlarının belgelenmesi.',
    securityNote: 'Bakanlık koruma ilkeleri gereği buluntu nokta koordinatları ve envanter görselleri kamuoyuna kapalı tutulur.',
  },
  {
    id: 'sec-afsin',
    name: 'Afşin (Kufrî) Tarihi Mezarlığı',
    elevation: '1.650 m',
    role: 'Su Kaynağı & Biyoarkeoloji Araştırma Sektörü',
    xPercent: 44,
    yPercent: 64,
    focus: '2022–2026 sezonlarında yürütülen arkeolojik kazılar, 30 kalibre radyokarbon (C-14) tarihleme serisi (MS 1020–1180) ve jeofizik ölçümler.',
    securityNote: '1. derece arkeolojik koruma ve bilimsel kazı sahasıdır.',
  },
  {
    id: 'sec-gulkoru-seyran',
    name: 'Gülkoru Düzü & Seyrantepe',
    elevation: '1.828 m',
    role: 'Komuta Sırtı & Nihai Kuşatma Çanağı',
    xPercent: 56,
    yPercent: 60,
    focus: 'Bütün platoyu gören 1.828 m Seyrantepe gözcü sırtı, İHA-manyetometre tarama şeritleri ve 2B elektrik özdirenç tomografi (ERT) analizleri.',
    securityNote: 'Genel topografik tanıtım görünümüdür.',
  },
  {
    id: 'sec-ziyaret-gunbeli',
    name: 'Ziyaret Tepe & Doğu Hattı',
    elevation: '1.790 m',
    role: 'Doğu Gözcü Tepesi & Doğal Kör Alan Sınırı',
    xPercent: 65,
    yPercent: 42,
    focus: 'Örenşar–Ziyaret Tepe doğu gözetleme konisi, mobil LiDAR arazi yükseklik modeli ve doğu kanat manevra koridoru.',
    securityNote: 'Saha envanter koordinatları defineci koruması nedeniyle gizlidir.',
  },
  {
    id: 'sec-selekutu',
    name: 'Selekutlu – Sarıdavut & Çamur Tepe',
    elevation: '1.854 m',
    role: 'Selçuklu Ana Ordugâhı & Güney Gözcü Sırtı',
    xPercent: 51,
    yPercent: 78,
    focus: '2026 saha haritalamasına göre Sultan Alp Arslan’ın güney ana ordugâh hattı ve 1.854 m Çamur Tepe yüksek gözetleme noktası.',
    securityNote: 'Saha araştırmaları devam eden koruma sektörüdür.',
  },
];

export const editorialPhotoChoices = [
  { label: 'Kız Köprüsü & Süphan Dağı', src: withBase('/images/arsiv/malazgirt-1071/prologue-kizkopru-suphan-cevik2026.jpg') },
  { label: 'Malazgirt Ovası Gün Batımı', src: withBase('/images/malazgirt-proje/ig-malazgirt-gunbatimi.jpg') },
  { label: '2026 Plato Jeofizik Taraması', src: withBase('/images/malazgirt-proje/ig-saha-jeofizik-2026.jpg') },
  { label: 'Tarihi Malazgirt Kenti Kazıları', src: withBase('/images/malazgirt-proje/ig-kale-kazi-acma-2026.jpg') },
  { label: 'Gezo Düzü Saha Ekibi', src: withBase('/images/malazgirt-proje/ig-gezo-duzu-ekip.jpg') },
  { label: 'Bişkek Uluslararası Sempozyumu', src: withBase('/images/malazgirt-proje/ig-biskek-sempozyum-2026.jpg') },
  { label: 'Zaferin İzinde Malazgirt Belgeseli', src: withBase('/images/malazgirt-proje/ig-belgesel-siluet.jpg') },
];
