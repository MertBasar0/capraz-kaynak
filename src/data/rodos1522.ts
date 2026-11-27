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

export const rodosCompassScenes = [
  { id: 'prolog', shortLabel: 'Giriş' },
  { id: 'sahne-harita', shortLabel: '01 · Kanuni Yolu & Rodos' },
  { id: 'sahne-propaganda', shortLabel: '02 · Efsane & Kaynak Kritiği' },
  { id: 'sahne-ordu', shortLabel: '03 · Menzil, Topçu & Surlar' },
  { id: 'sahne-kopru-kapisi', shortLabel: '04 · Lağım Savaşı & Emân' },
  { id: 'sahne-ihanet', shortLabel: '05 · Altı Aktörün Akıbeti' },
  { id: 'sahne-bilanco', shortLabel: '06 · Menteşe Mirası & Terazi' },
];

export const rodosHeroVisuals: {
  prologue: VisualAsset;
  propagandaIsleAdam: VisualAsset;
  coalitionCamp: VisualAsset;
  battleSuleymanname4A: VisualAsset;
  emanSurrender4B: VisualAsset;
  post1522PiriReis: VisualAsset;
} = {
  prologue: {
    src: withBase('/images/arsiv/rodos-1522/prologue-rhodes-siege-miniature.jpg'),
    badge: 'BNF MS LAT. 6067 (FOL. 18R) · XV. YÜZYIL PANORAMİK RODOS TEZHİBİ',
    caption:
      'Çift Hendekli Surları, Mandraki Zincirli Limanı, Aziz Nikolas Kulesi ve Osmanlı Çıkarma Kadırgalarıyla Rodos Şövalye Kalesi’nin Çağdaş Panoraması: 1480’de Direnen, 1522’de Menteşe–Marmaris Kara Lojistiğiyle Çözülen Kilit',
    credit:
      'Guillaume Caoursin, Obsidionis Rhodiae urbis descriptio, Bibliothèque nationale de France, MS Lat. 6067, vr. 18r (ykl. 1483–1484, Kamu Malı)',
    isEngraving: false,
    objectPosition: 'center 38%',
  },
  propagandaIsleAdam: {
    src: withBase('/images/arsiv/rodos-1522/propaganda-isle-adam-portrait.jpg'),
    badge: 'RIJKSMUSEUM KOLEKSİYONU · RP-P-1910-6193 (BAKIR BASKI PORTRE)',
    caption:
      'Saint-Jean (Hospitalier) Tarikatı’nın Rodos’taki Son, Malta’daki İlk Büyük Üstadı Philippe Villiers de l’Isle-Adam (1464–1534): 145 Günlük Savunmanın Ardından Aralık 1522’de Emânla Tahliyeyi Müzakere Eden Komutan',
    credit: 'Rijksmuseum Amsterdam Baskı Odası, Env. RP-P-1910-6193 (CC0 1.0 Kamu Malı)',
    isEngraving: true,
    objectPosition: 'center 24%',
  },
  coalitionCamp: {
    src: withBase('/images/arsiv/rodos-1522/army-ottoman-artillery-janissary.jpg'),
    badge: 'PIETER COECKE VAN AELST · 1533 İSTANBUL GÖZLEMİ FRİZİ (MET MUSEUM)',
    caption:
      'At Sırtındaki Genç Kanuni Sultan Süleyman ve Önünde Tüfekli-Yatağanlı Yeniçeri Muhafız Kıtası: Belgrad (1521) ve Rodos (1522) Seferlerinde Sahaya Çıkan Merkezî Kapıkulu Çekirdeğinin Çağdaş Avrupalı Gözlemcisi Tarafından Çizimi',
    credit:
      'Pieter Coecke van Aelst, Ces Moeurs et fachons de faire de Turcz (1533 gözlemi, 1553 baskısı), Metropolitan Museum of Art, 28.85.7a,b (CC0 1.0)',
    isEngraving: true,
    objectPosition: 'center center',
  },
  battleSuleymanname4A: {
    src: withBase('/images/arsiv/rodos-1522/battle-suleymanname-rhodes-1558.jpg'),
    badge: 'ÂRİFÎ · SÜLEYMÂNNÂME (TSMK H. 1517, VR. 149A · 1558)',
    caption:
      '1522 Rodos Kuşatması’nda Kanuni Sultan Süleyman, Metrislerde Tüfek Ateşleyen Yeniçeriler ve Surların Altında Kazmalarla Lağım Açan Osmanlı İstihkâmcıları: Saray Nakkaşhanesinin Kuşatma Teknolojisini Belgeleyen Özgün Minyatürü',
    credit:
      'Fethullah Ârifî Çelebi, Süleymânnâme (1558), Topkapı Sarayı Müzesi Kütüphanesi, Hazine nr. 1517, vr. 149a (Kamu Malı)',
    isEngraving: false,
    objectPosition: 'center 42%',
  },
  emanSurrender4B: {
    src: withBase('/images/arsiv/rodos-1522/eman-villiers-suleyman-meeting.jpg'),
    badge: 'MUSÉE CARNAVALET (G.13081) · 1788 TARİHÎ BAKIR GRAVÜRÜ',
    caption:
      'Üst Köşelerde Sultan Süleyman ve Büyük Üstat Villiers de l’Isle-Adam Madalyonlarıyla 1522 Rodos Savunması ve Aralık 1522 Ahidnâme Süreci: 1099 Kudüs ve 1204 Konstantinopolis Yağmalarıyla Karşılaştırıldığında Sözleşmeli Tahliye Diplomasisi',
    credit:
      'Jean-Baptiste Hilaire çizimi, Charles-Louis L’Épine baskısı (Paris, 1788), Musée Carnavalet, Env. G.13081 (CC0 1.0)',
    isEngraving: true,
    objectPosition: 'center 46%',
  },
  post1522PiriReis: {
    src: withBase('/images/arsiv/rodos-1522/aftermath-piri-reis-rhodes-aegean.jpg'),
    badge: 'PÎRÎ REİS · KİTÂB-I BAHRİYE (WALTERS MS W.658, VR. 100B)',
    caption:
      '1522 Seferine Bizzat Katılan Pîrî Reis’in Kaleminden «Cânib-i Anadolu», «Marmaris Körfezi», «Sömbeki» ve «Kal‘a-i Rodos» Deniz Haritası: Kara Menzil Hattı ile Ege–Mısır Deniz Koridorunun Birleştiği Stratejik Boğaz',
    credit:
      'Pîrî Reis, Kitâb-ı Bahriye (1521 ilk telif / 1526 genişletilmiş telif nüshası geleneği), Walters Art Museum, MS W.658, vr. 100b (CC0 1.0)',
    isEngraving: false,
    objectPosition: 'center 48%',
  },
};

export const rodosPrologueConfig = {
  badges: [
    { text: 'DOSYA 06 · AKADEMİK ÖN İNCELEME TASLAĞI', variant: 'gold' as const },
    { text: 'KANUNİ YOLU PROJESİ (PROF. DR. ADNAN ÇEVİK) & SEFER RÛZNÂMESİ', variant: 'crimson' as const },
    { text: 'OSMANLI TÜRKÇESİ, XVI. YY. FRANSIZCASI & RÖNESANS LATİNCESİ', variant: 'turquoise' as const },
  ],
  titleMain: 'Menteşe’nin Taş Kaldırımlarından Şövalye Burçlarına:',
  titleAccent: '1522 Kanuni Yolu ve Rodos Kuşatması',
  leadHtml:
    '1480’de Mesih Paşa’nın sadece denizden yüklenip aşamadığı çift hendekli Rodos Kalesi, kırk iki yıl sonra nasıl düştü? Cevap yalnızca barut ve lağımda değil; <strong>Üsküdar’dan Kütahya, Çine, Bozüyük, Muğla, Sakar Geçidi (<em>Kargasekmez</em>) ve Marmaris İskelesi’ne</strong> uzanan kesintisiz kara ikmal omurgasında —<strong>«Kanuni Yolu»</strong>nda— gizliydi. <em>Rodos Seferi Rûznâmesi</em>, <strong>Tabîb Ramazan</strong>, <strong>Celâlzâde Mustafa</strong>, <strong>Jacques de Bourbon (1525)</strong> ve <strong>Jacobus Fontanus (1524)</strong>’un görgü tanıklıklarını sahadaki han, köprü ve sarnıç izleriyle yan yana inceleyin.',
  visual: rodosHeroVisuals.prologue,
  chronometer: [
    {
      value: '16 Haziran 1522',
      label: 'Üsküdar’a Geçiş',
      detail: '4 Haziran’da donanmanın çıkışı; 16 Haziran’da (21 Receb 928) Kanuni’nin Üsküdar yakasına geçişi',
    },
    {
      value: '21–28 Temmuz',
      label: 'Muğla «Kanuni Yolu»',
      detail: 'Çine → Gökbel → Bozüyük → Muğla → Sakar (Kargasekmez) → Marmaris İskelesi → Rodos’a geçiş',
    },
    {
      value: '145 Gün Kuşatma',
      label: '50+ Lağım & Humbara',
      detail: '8 Dil (Langue) burcunda yeraltı lağım savaşları, Martinengo’nun karşı tünelleri ve kışlama kararı',
    },
    {
      value: '20 Ara – 29 Oca',
      label: 'Emân & 233 Günlük Dönüş',
      detail: 'Şövalyelerin onurlu tahliyesi, Bodrum ve İstanköy’ün itaati, Ula–Muğla–Aydın–Alaşehir kış dönüşü',
    },
  ],
};

export const rodosCities: CityMarker[] = [
  {
    id: 'uskudar',
    name: 'Üsküdar · Otağ-ı Hümâyûn',
    historicalName: '16–18 Haziran 1522 (21–23 Receb 928) · Kara Seferinin Başlangıcı',
    coords: [29.0149, 41.0277],
    faction: 'ayyubid',
  },
  {
    id: 'iznik',
    name: 'İznik & İnönü Geçidi',
    historicalName: '25–29 Haziran 1522 · Panbukçu ve Ermeni Derbendi Menzilleri',
    coords: [29.7211, 40.4292],
    faction: 'seljuk',
  },
  {
    id: 'kutahya',
    name: 'Kütahya Sahrası',
    historicalName: '1–3 Temmuz 1522 · Anadolu ve Rumeli Beylerbeylerinin Orduya Katılımı',
    coords: [29.9763, 39.4171],
    faction: 'seljuk',
  },
  {
    id: 'honaz-akhan',
    name: 'Honaz & Denizli Akhan',
    historicalName: '10–12 Temmuz 1522 · Ilıpınar ve Lazkıyye Ak Kârbânsarây Konağı',
    coords: [29.2697, 37.7524],
    faction: 'seljuk',
  },
  {
    id: 'alasehir',
    name: 'Alaşehir Menzili',
    historicalName: '15 Ocak 1523 (27 Safer 929) · 19 Konaklık Kış Dönüş Hattı',
    coords: [28.5166, 38.3508],
    faction: 'seljuk',
  },
  {
    id: 'aydin',
    name: 'Aydın · Demirtaş Köprüsü',
    historicalName: '14 Ocak 1523 · Dönüşte Büyük Menderes Geçişi',
    coords: [27.8337, 37.8472],
    faction: 'seljuk',
  },
  {
    id: 'cine',
    name: 'Çine Sahrası',
    historicalName: '21 Temmuz 1522 & 11 Ocak 1523 · Gökbel Derbendi Girişi',
    coords: [28.0623, 37.6125],
    faction: 'seljuk',
  },
  {
    id: 'bozuyuk',
    name: 'Bozüyük (Yatağan)',
    historicalName: '22 Temmuz 1522 · Pınarbaşı Otağı, Hafta Pazarı, Han, Cami & Hanbaşı Köprüsü',
    coords: [28.1313, 37.2929],
    faction: 'ayyubid',
  },
  {
    id: 'mugla',
    name: 'Muğla · Karabağlar Sahrası',
    historicalName: '23–24 Temmuz 1522 & 8–9 Ocak 1523 · Ulu Cami Cuma Namazı',
    coords: [28.3653, 37.2191],
    faction: 'ayyubid',
  },
  {
    id: 'ula',
    name: 'Ula & Çaydere Vadisi',
    historicalName: '7 Ocak 1523 · Kış Dönüşünde Dik Sakar Yerine Seçilen Vadi Rotası',
    coords: [28.4164, 37.1029],
    faction: 'hydrology',
  },
  {
    id: 'sakar',
    name: 'Sakar Geçidi (Kargasekmez)',
    historicalName: '25 Temmuz 1522 (1 Ramazan 928) · Taş Kaldırım Askerî Yol & Kubbeli Sarnıçlar',
    coords: [28.3617, 37.0734],
    faction: 'hydrology',
  },
  {
    id: 'tashan',
    name: 'Taşhan & Kemerli Köprü',
    historicalName: 'Temmuz 1522 · Marmaris İskelebaşı Lojistik Menzili ve Sarnıçları',
    coords: [28.2791, 36.9251],
    faction: 'seljuk',
  },
  {
    id: 'marmaris',
    name: 'Marmaris (İskele-i Marmaros)',
    historicalName: '26–28 Temmuz 1522 & 2–6 Ocak 1523 · Kale, Pilav Tepesi Otağı & 1545 Kervansarayı',
    coords: [28.2741, 36.8506],
    faction: 'ayyubid',
  },
  {
    id: 'bodrum',
    name: 'Bodrum · St. Peter Kalesi',
    historicalName: '5 Ocak 1523 (17 Safer 929) · Rodos’un Ardından Savaşsız Teslim',
    coords: [27.4291, 37.0318],
    faction: 'crusader',
  },
  {
    id: 'istankoy',
    name: 'İstanköy · Narince Kalesi',
    historicalName: '5 Ocak 1523 · Hospitalier Adalarının Osmanlı İdaresine Geçişi',
    coords: [27.29, 36.8963],
    faction: 'crusader',
  },
  {
    id: 'rodos',
    name: 'Rodos Kalesi (Kal‘a-i Rodos)',
    historicalName: '26 Haziran – 20 Aralık 1522 · Sekiz Dil (Langue) Burcu ve Mandraki Limanı',
    coords: [28.2242, 36.4455],
    faction: 'contested',
  },
];

export const rodosRoutes: RouteLine[] = [
  {
    id: 'kanuni-overland-outbound-1522',
    label: '16 Haziran – 26 Temmuz 1522 Kara Yürüyüşü («Kanuni Yolu»: Üsküdar → Kütahya → Çine → Bozüyük → Muğla → Sakar → Marmaris)',
    color: '#d99b4e',
    coordinates: [
      [29.0149, 41.0277],
      [29.43, 40.8],
      [29.92, 40.76],
      [29.7211, 40.4292],
      [29.65, 40.26],
      [30.04, 39.81],
      [29.9763, 39.4171],
      [30.11, 38.98],
      [30.18, 38.46],
      [29.74, 38.22],
      [29.2697, 37.7524],
      [29.1354, 37.8183],
      [28.58, 37.68],
      [28.0668, 37.7909],
      [28.0623, 37.6125],
      [28.09, 37.44],
      [28.1313, 37.2929],
      [28.3653, 37.2191],
      [28.3617, 37.0734],
      [28.3651, 37.0556],
      [28.2791, 36.9251],
      [28.2741, 36.8506],
    ],
  },
  {
    id: 'ottoman-armada-sea-1522',
    label: '4–26 Haziran 1522 Donanma-yı Hümâyûn Rotası (Çoban Mustafa Paşa & Kurdoğlu Muslihiddin Reis) ve 28 Temmuz Marmaris–Rodos Geçişi',
    color: '#38bdf8',
    coordinates: [
      [28.985, 41.015],
      [27.55, 40.62],
      [26.4, 40.15],
      [26.05, 39.48],
      [26.13, 38.37],
      [26.3, 38.32],
      [26.92, 37.45],
      [27.18, 36.92],
      [27.85, 36.58],
      [28.2242, 36.4455],
      [28.2741, 36.8506],
      [28.2242, 36.4455],
    ],
  },
  {
    id: 'hospitaller-dodecanese-1523',
    label: 'Ocak 1523 Bodrum & İstanköy İtaat Hattı ve Şövalyelerin Girit Üzerinden Batı’ya Tahliyesi',
    color: '#d9485f',
    dashed: true,
    coordinates: [
      [27.4291, 37.0318],
      [27.29, 36.8963],
      [28.2741, 36.8506],
      [28.2242, 36.4455],
      [26.9, 35.6],
      [26.1, 35.21],
    ],
  },
  {
    id: 'kanuni-winter-return-1523',
    label: '2–29 Ocak 1523 Kış Dönüş Yürüyüşü (Marmaris → Çaydere → Ula → Muğla → Çine → Aydın Demirtaş Köprüsü → Alaşehir → Dil → İstanbul)',
    color: '#2cc5b3',
    dashed: true,
    coordinates: [
      [28.2242, 36.4455],
      [28.2741, 36.8506],
      [28.36, 36.98],
      [28.4164, 37.1029],
      [28.3653, 37.2191],
      [28.14, 37.31],
      [28.0623, 37.6125],
      [27.8337, 37.8472],
      [28.5166, 38.3508],
      [27.84, 38.92],
      [28.16, 39.91],
      [29.16, 40.43],
      [29.51, 40.72],
      [28.985, 41.012],
    ],
  },
];

export const rodosLegendItems = [
  { color: '#d99b4e', label: 'Haziran–Temmuz 1522 «Kanuni Yolu» Kara Gidiş Hattı' },
  { color: '#38bdf8', label: 'Donanma-yı Hümâyûn & 28 Temmuz Marmaris–Rodos Geçişi' },
  { color: '#d9485f', label: 'Hospitalier Kaleleri (Rodos · Bodrum · İstanköy) & Tahliye' },
  { color: '#2cc5b3', label: 'Ocak 1523 Kış Dönüşü (Çaydere–Ula–Muğla–Aydın–Alaşehir)' },
];

export const rodosRingHighlights = [
  { id: 'marmaris-base-ring', coords: [28.2741, 36.8506] as [number, number], color: '#d99b4e' },
  { id: 'rodos-fortress-ring', coords: [28.2242, 36.4455] as [number, number], color: '#d9485f' },
];

export const rodosMapSteps: MapStep[] = [
  {
    id: 'step-1a-uskudar-armada-1522',
    stepLabel: 'ADIM 1A · İKİ KOLDAN SEFERBERLİK',
    dateBadge: '4 – 18 Haziran 1522 (9 – 23 Receb 928)',
    locationBadge: 'İstanbul · Üsküdar · Ege Denizi',
    title: 'Belgrad’dan Akdeniz Kilidine: Donanma Denizden, Padişah Üsküdar’dan Çıkıyor',
    narrative: [
      '1516–1517’de Suriye ve Mısır’ın Osmanlı topraklarına katılması, Saint-Jean (Hospitalier) Şövalyeleri’nin elindeki Rodos’u sınır boyu bir ada olmaktan çıkarıp İstanbul–İskenderiye deniz hattının tam ortasında keskin bir hançere dönüştürdü. Mısır vergi gemileri, hac kafilesi ve baharat ticareti Rodos ve Bodrum korsan kadırgalarının menzilindeydi.',
      '1480’de Mesih Paşa’nın yalnızca denizden yaptığı kuşatmanın ikmal darlığı yüzünden akim kalmasından ders çıkaran 27 yaşındaki Sultan Süleyman ve Veziriâzam Pîrî Mehmed Paşa, çift kollu bir harekât planladı: 4 Haziran 1522’de (9 Receb 928) İkinci Vezir Çoban Mustafa Paşa serdarlığında ve Kurdoğlu Muslihiddin Reis’in kılavuzluğunda ~700 parçalık donanma yelken açarken, Padişah 16 Haziran’da Üsküdar’a geçip 18 Haziran’da kara ordusuyla Anadolu’ya yürüdü.',
    ],
    highlightNote: {
      source: 'Jacobus Fontanus · De Bello Rhodio (Roma 1524, Kitap I)',
      text: '«Süleyman; Midilli, Sakız, Mora, Eğriboz ve bizzat İstanbul’dan Suriye ile Mısır’a uzanan deniz yolunun, şövalyelerin bu kalesi ayakta kaldıkça asla güvende olmayacağını gördü.»',
      tone: 'west',
    },
    camera: {
      center: [28.35, 38.65],
      zoom: 6.05,
      pitch: 34,
      bearing: -8,
    },
    activeRouteIds: ['kanuni-overland-outbound-1522', 'ottoman-armada-sea-1522'],
    focusCityIds: ['uskudar', 'kutahya', 'marmaris', 'rodos'],
    visual: {
      src: withBase('/images/arsiv/rodos-1522/step1a-uskudar-suleyman-miniature.jpg'),
      badge: 'KUNSTHISTORISCHES MUSEUM VİYANA · TITIAN ÇEVRESİ (YKL. 1530)',
      caption: 'Belgrad (1521) ve Rodos (1522) Seferleri Sırasında Genç Kanuni Sultan Süleyman’ın Çağdaş Venedik Ekolü Portresi',
      credit: 'Tiziano Vecellio (Titian) çevresi, Kunsthistorisches Museum Wien, Gemäldegalerie (Kamu Malı)',
      objectPosition: 'center 22%',
    },
  },
  {
    id: 'step-1b-kutahya-cine-bozuyuk',
    stepLabel: 'ADIM 1B · KANUNİ YOLU’NUN MENTEŞE GİRİŞİ',
    dateBadge: '1 – 22 Temmuz 1522 (6 – 27 Şaban 928)',
    locationBadge: 'Kütahya · Honaz · Çine · Gökbel · Bozüyük',
    title: 'Kütahya Divanı’ndan Gökbel Derbendi ve Bozüyük Menzil Külliyesi’ne',
    narrative: [
      'İznik ve Yenişehir’den sonra Eskişehir’e sapmadan Ermeni Derbendi–İnönü üzerinden 1 Temmuz’da Kütahya Sahrası’na inen orduya Anadolu Beylerbeyi Güzelce Kasım Paşa ile Rumeli Beylerbeyi Ayas Paşa katıldı. Honaz Ilıpınar ve Denizli Akhan (Ak Kârbânsarây) menzillerinin ardından Büyük Menderes’in güneyinden Dalama yoluyla 21 Temmuz’da Çine Sahrası’na varıldı; burada Dulkadirli Şehsüvaroğlu Ali Bey gailesinin kapandığı haberi ulaştı.',
      '22 Temmuz Salı günü ordu, Menteşe Sancağı sınırındaki sarp Gökbel Derbendi’ni (ve Roma temelli İnce Kemerli Köprü’yü) aşarak Yatağan Bozüyük menziline indi. Prof. Dr. Adnan Çevik yürütücülüğündeki «Kanuni Yolu Projesi» saha araştırmalarının belgelediği üzere Padişah burada Pınarbaşı/Değirmenbaşı’nda otağ kurdu; Evliya Çelebi’nin aktardığı hafta pazarı fermanıyla birlikte Bozüyük Hanı, Kanuni Camii ve Hanbaşı Köprüsü bu menzil külliyesinin kalıcı mirası oldu.',
    ],
    highlightNote: {
      source: 'Rodos Seferi Rûznâmesi · 27 Şaban 928 / 22 Temmuz 1522 (nşr. Ertaş & Kılıçaslan, s. 12)',
      text: '«Bozöyük konağına. Gāyet uzak menzildir. Fevka’l-hadd zīk [dar] ve sa‘b [sarp] ve düş-vâr yerler olmağın, askere iskeleye varınca icâzet verildi ve hem Gökbel nâm bir derbend aşıldı.»',
      tone: 'east',
    },
    camera: {
      center: [28.55, 38.15],
      zoom: 7.35,
      pitch: 46,
      bearing: -14,
    },
    activeRouteIds: ['kanuni-overland-outbound-1522'],
    focusCityIds: ['kutahya', 'honaz-akhan', 'cine', 'bozuyuk'],
    visual: {
      src: withBase('/images/arsiv/rodos-1522/step1b-cine-mugla-ottoman-bridge.jpg'),
      badge: 'BATI ANADOLU MENZİL MİMARİSİ · KESME TAŞ KEMERLİ KÖPRÜ',
      caption: 'Roma Temelleri Üzerinde Yükselen Klasik Osmanlı Kesme Taş Menzil Köprüsü Dokusu (Tabak Köprüsü, Bergama): Gökbel ve Hanbaşı Köprülerinin Temsil Ettiği Sefer Altyapısı',
      credit: 'Fotoğraf: Caner Cangül, Wikimedia Commons (CC BY-SA 4.0)',
      objectPosition: 'center center',
    },
  },
  {
    id: 'step-1c-mugla-sakar-tashan',
    stepLabel: 'ADIM 1C · KARABAĞLAR VE KARGASEKMEZ İNİŞİ',
    dateBadge: '23 – 25 Temmuz 1522 (28 Şaban – 1 Ramazan 928)',
    locationBadge: 'Muğla · Sakar Geçidi (Kargasekmez) · Gökova · Taşhan',
    title: 'Muğla Karabağlar Sahrası ve Sakar Kayalıklarından Gökova’ya İniş',
    narrative: [
      '23 Temmuz’da Muğla yakınındaki serin ve sulak Karabağlar Sahrası’na konan Padişah, ertesi gün Muğla’da dinlenmeyi planlarken öncü Vezir Ahmed Paşa’dan kritik bir ulak geldi: Marmaris İskelesi’nde karşıya geçiş için yığılan kalabalık yüzünden kargaşa baş göstermişti. Kanuni oturağı derhal bozup iskeleye doğru yürüyüş emri verdi.',
      '1 Ramazan 928 Cuma günü (25 Temmuz 1522) Osmanlı ordusu, Rûznâme’nin «Kargasekmez nâm bir sa‘b dağ» diye kaydettiği —Kanuni Yolu Projesi saha çalışmalarıyla bugünkü Sakar Geçidi olduğu kesinleşen— uçurumlu yamacı taş döşeli askerî kaldırım yollardan aşarak Gökova’ya indi. Güzergâh boyunca ordunun su ihtiyacını karşılayan kubbeli Muğla sarnıçları ve Marmaris’e 10 km kala İskelebaşı’ndaki devşirme taşlı Taşhan ile Kemerli Köprü, bu dev lojistik damarın bugüne ulaşan yapı taşlarıdır.',
    ],
    highlightNote: {
      source: 'Rodos Seferi Rûznâmesi · 1 Ramazan 928 / 25 Temmuz 1522 (nşr. Ertaş & Kılıçaslan, s. 12)',
      text: '«Yevmü’l-cum‘a gurre-i minh [25 Temmuz]: Gökova konağına. Bugün Kargasekmez nâm bir sa‘b [sarp] dağ aşıldı. Gāyet de sa‘b yerdir.»',
      tone: 'east',
    },
    camera: {
      center: [28.26, 37.11],
      zoom: 9.85,
      pitch: 56,
      bearing: -18,
    },
    activeRouteIds: ['kanuni-overland-outbound-1522'],
    focusCityIds: ['bozuyuk', 'mugla', 'sakar', 'tashan'],
    visual: {
      src: withBase('/images/arsiv/rodos-1522/step1c-gokova-sakar-pass.jpg'),
      badge: 'SAKAR GEÇİDİ («KARGASEKMEZ BELİ») · 600 M İRTİFA FARKI',
      caption: 'Sakar Geçidi Kayalıklarından Akyaka ve Gökova Körfezi’ne Bakış: 25 Temmuz 1522 Cuma Günü Osmanlı Ordusunun ve Ağırlık Kollarının İndiği Sarp Duvar',
      credit: 'Fotoğraf: Iemizrak, Wikimedia Commons (CC BY-SA 4.0)',
      objectPosition: 'center 52%',
    },
  },
  {
    id: 'step-1d-marmaris-piri-crossing',
    stepLabel: 'ADIM 1D · KARA VE DENİZ ORDUSUNUN KAVUŞMASI',
    dateBadge: '26 – 28 Temmuz 1522 (2 – 4 Ramazan 928)',
    locationBadge: 'İskele-i Marmaros (Marmaris) · Rodos Boğazı',
    title: 'Marmaris Üssü, Yaylalara Gönderilen Hayvanlar ve Kara Mahmud Reis Kadırgası',
    narrative: [
      '41 günlük yürüyüşün ardından 26 Temmuz Cumartesi günü İskele-i Marmaros’a (Marmaris) inen Kanuni, Pilav Tepesi / Sarı Ana mevkiinde otağını kurdu ve antik Physkos kalıntıları üzerindeki Marmaris Kalesi’ni kuşatmanın ana geri ikmal üssü olarak tahkim ettirdi. Ertesi gün (27 Temmuz) adada yem sıkıntısı yaşanmaması için tüm beylik ve asker hayvanları Menteşe’nin iç yayla ve ovalarına geri gönderildi.',
      '28 Temmuz Pazartesi (4 Ramazan 928) öğle vakti genç Padişah, ünlü denizci Kara Mahmud Reis’in kadırgasıyla Marmaris Limanı’ndan Rodos’a geçti. Hem Rûznâme hem de kaleden dürbünle denizi izleyen Hospitalier şövalyesi Jacques de Bourbon aynı sahneyi günü gününe yazar: «Fisco [Physkos/Marmaris] limanından tek bir kadırga ve bir fusta ile geçen Büyük Türk yaklaştığında tüm donanma direk uçlarına sancak çekip top ateşiyle yeri göğü inletti.»',
    ],
    highlightNote: {
      source: 'Jacques de Bourbon · Oppugnation de Rhodes (Paris 1525, Preuves s. 645)',
      text: '«Temmuz’un 28. günü Büyük Türk’ün bizzat kendisi anakaradaki Fisco [Marmaris] limanından bir kadırga ve bir fusta ile karşıya geçti [...] gelişi ve ordugâhta aralıksız kalışı yenilgimizin başlıca sebebi oldu.»',
      tone: 'witness',
    },
    camera: {
      center: [28.18, 36.68],
      zoom: 9.25,
      pitch: 52,
      bearing: 16,
    },
    activeRouteIds: ['kanuni-overland-outbound-1522', 'ottoman-armada-sea-1522'],
    focusCityIds: ['tashan', 'marmaris', 'rodos'],
    visual: {
      src: withBase('/images/arsiv/rodos-1522/step1d-marmaris-castle-harbor.jpg'),
      badge: 'İSKELE-İ MARMAROS · MARMARİS KALESİ VE DOĞAL KÖRFEZ',
      caption: '1522 Seferinde Kara Ordusu ile Donanmanın Buluşma Üssü Olan Marmaris Kalesi Burçları ve Kapalı Doğal Liman',
      credit: 'Fotoğraf: Stern1994, Wikimedia Commons (CC0 1.0 Kamu Malı)',
      objectPosition: 'center 48%',
    },
  },
  {
    id: 'step-1e-rhodes-mines-24sept',
    stepLabel: 'ADIM 1E · BARUT, HUMBARA VE YERALTI SAVAŞI',
    dateBadge: 'Ağustos – 24 Eylül 1522 (Ramazan – 3 Zilkade 928)',
    locationBadge: 'İngiltere, İspanya, Auvergne & İtalya Burçları',
    title: 'Sekiz Dil Surları Altında 50+ Lağım, Çanlı Gözcüler ve 24 Eylül Genel Hücumu',
    narrative: [
      '1480 kuşatmasından sonra Büyük Üstat d’Aubusson ve İtalyan mühendislerce yenilenen Rodos; 7 zira’yı aşan eğimli taş duvarları, derin çift hendekleri ve sekiz Avrupa «Dil»ine (Provence, Auvergne, Fransa, İtalya, Aragon/İspanya, İngiltere, Almanya, Kastilya/Portekiz) zimmetli burçlarıyla erken modern çağın en güçlü istihkâmıydı. Üstelik Venedik’in Girit’teki başmühendisi Gabriele Tadino da Martinengo geceleyin gizlice kaçıp şövalyelere katılmıştı.',
      'Düz top güllelerinin kalın taş şevlerde sektiğini gören Osmanlı ordusu iki teknik yeniliğe başvurdu: Şehir içine dik açıyla patlayıcı humbara/havan mermileri yağdırıldı (Tabîb Ramazan, şövalyelerin havan atışı başlar başlamaz kuledeki çanı çalarak halkı sığınaklara soktuğunu yazar) ve lağımcılar kalenin altını köstebek ağı gibi kazarak 50’den fazla barut lağımı ateşledi. Martinengo ise gergin parşömen/davul derileri ve su kaplarıyla kazma titreşimlerini dinleyip karşı lağımlar (contremynes) açtı. 24 Eylül sabahı (3 Zilkade) yapılan büyük genel hücumda İspanya burcuna sancaklar dikilse de üç-dört saatlik göğüs göğüse çarpışma sonunda kale henüz düşmedi.',
    ],
    highlightNote: {
      source: 'Rodos Seferi Rûznâmesi · 4 Şevval 928 / 27 Ağustos 1522 (nşr. Ertaş & Kılıçaslan, s. 15)',
      text: '«Megali Mastori [topçularını] getürdüp “Kanı kal‘a kurbüne değil, cezîre dâ’iresine âdem uğratmasanuz gerek idi!” dedükde, “Biz Türk’ün yer altından geleceğin bilmezdik.” demişler.»',
      tone: 'east',
    },
    camera: {
      center: [28.2242, 36.4455],
      zoom: 11.35,
      pitch: 58,
      bearing: -24,
    },
    activeRouteIds: ['ottoman-armada-sea-1522'],
    focusCityIds: ['rodos', 'marmaris'],
    visual: {
      src: withBase('/images/arsiv/rodos-1522/step1e-rhodes-fortifications-plan.jpg'),
      badge: 'BRAUN & HOGENBERG · CIVITATES ORBIS TERRARUM (1572)',
      caption: 'Çift Hendekli Kara Surları, Sekiz Dil Burçları, Mandraki Zincirli Limanı ve Aziz Nikolas Kulesiyle «RHODVS» Kuşbakışı Planı',
      credit: 'Georg Braun & Frans Hogenberg, Civitates Orbis Terrarum, Köln 1572 (Edinburgh University Library, Kamu Malı)',
      isEngraving: true,
      objectPosition: 'center center',
    },
  },
  {
    id: 'step-1f-winter-amaral-vire',
    stepLabel: 'ADIM 1F · KIŞ ÇAMURU, İÇ ÇÖZÜLME VE VİRE',
    dateBadge: 'Ekim – 20 Aralık 1522 (Zilhicce 928 – 1 Safer 929)',
    locationBadge: 'Rodos Metrisleri · İspanya Barbakanı · Otağ-ı Hümâyûn',
    title: 'Adada Kışlama Kararı, Şansölye d’Amaral’ın İdamı ve 20 Aralık Ahidnâmesi',
    narrative: [
      'Sonbahar sağanakları siperleri çamur deryasına çevirirken Şövalyelerin tek umudu kış fırtınalarının Osmanlı donanmasını çekilmeye zorlamasıydı. Oysa Marmaris–Muğla «Kanuni Yolu» koridorunun sadece 20 mil karşı kıyıda işlemesi ve Kanuni’nin kışı bizzat adada geçireceğini ilan edip Ferhad Paşa kuvvetlerini çağırması bu hesabı yıktı.',
      'Kuşatılan şehirde barut tükenip psikolojik baskı zirveye çıkınca, Büyük Üstat seçimindeki eski rakibi Portekizli Büyük Şansölye André d’Amaral okla Osmanlı ordugâhına mektup attırmakla suçlanarak 8 Kasım’da idam edildi. Avrupa’dan tek bir yardım filosu gelmemesi ve Osmanlıların 17–18 Aralık’ta İspanya barbakanını ele geçirip şehir içine girmesi üzerine, Rum ve Latin ahali temsilcilerinin de talebiyle Villiers de l’Isle-Adam 20 Aralık 1522’de (1 Safer 929) emânla teslim ahidnâmesini kabul etti.',
    ],
    highlightNote: {
      source: 'Jacques de Bourbon · Oppugnation de Rhodes (Paris 1525, Preuves s. 680)',
      text: '«Büyük Türk, sözünü namusu üzerine tutacağını [...] kalmak isteyen halkın beş yıl hiçbir vergi ödemeyeceğini ve çocuklarına [devşirme için] dokunulmayacağını bildirdi.»',
      tone: 'west',
    },
    camera: {
      center: [28.2242, 36.4455],
      zoom: 10.6,
      pitch: 52,
      bearing: 22,
    },
    activeRouteIds: ['ottoman-armada-sea-1522'],
    focusCityIds: ['rodos', 'marmaris'],
    visual: {
      src: withBase('/images/arsiv/rodos-1522/step1f-rhodes-amboise-gate-moat.jpg'),
      badge: 'RODOS BATI SURLARI · D’AMBOISE KAPISI VE TAŞ GÜLLELER',
      caption: 'Rodos Kalesi’nin Çift Kademeli Kuru Hendeği, Şevli Taş Burçları ve Hendek Boyunca Korunan Osmanlı Taş Top Gülleleri',
      credit: 'Fotoğraf: Bernard Gagnon, Wikimedia Commons (CC BY-SA 4.0)',
      objectPosition: 'center 52%',
    },
  },
  {
    id: 'step-1g-bodrum-kos-ula-return',
    stepLabel: 'ADIM 1G · TAHLİYE, ONİKİADA VE KIŞ DÖNÜŞÜ',
    dateBadge: '25 Aralık 1522 – 29 Ocak 1523 (6 Safer – 12 Rebiülevvel 929)',
    locationBadge: 'Rodos · Marmaris · Bodrum & İstanköy · Ula · Aydın · Alaşehir',
    title: 'Şövalyelerin Malta’ya Uzanan Göçü, Bodrum’un İtaati ve 233 Günlük Seferin Sonu',
    narrative: [
      '25 Aralık’ta Arap Kulesi’ne yeniçeri sancağı çekildi; 26 Aralık’ta Büyük Üstat Villiers de l’Isle-Adam Divan-ı Hümâyûn’da el öpüp hil‘at giydi, 29 Aralık’ta ise Kanuni yalnızca Ahmed Paşa ve Hasodabaşı İbrahim’le Büyük Üstat Sarayı’na giderek tahliye süresini gerekirse uzatabileceğini söyledi; hatta Osmanlı tersanesi şövalye gemilerini onarmak için 30 kalafatçı verdi. 1 Ocak 1523 gece yarısı Şövalyeler silahları, arşivleri ve kutsal emanetleriyle Girit’e (ve 1530’da yerleşecekleri Malta’ya) yelken açtı.',
      '2 Ocak Cuma günü St. Jean Kilisesi’nde (Sencovan) ilk Cuma namazını kılan Kanuni, aynı öğleden sonra Kara Mahmud Reis’in kadırgasıyla Marmaris’e döndü. 5 Ocak’ta Marmaris’te deve güreşi izlenirken Bodrum St. Peter Kalesi, İstanköy (Narince) ve Tahtalu kalelerinin savaşsız teslim haberi ulaştı. Kış ortasında dik Sakar yamacı yerine doğudaki Çaydere vadisinden 7 Ocak’ta Ula’ya çıkan ordu; Muğla, Çine, Aydın Demirtaş Köprüsü, Alaşehir, Akhisar, Susurluk ve Dil İskelesi üzerinden 19 konakta yürüyerek 29 Ocak 1523’te (233. günde) İstanbul’a ulaştı.',
    ],
    highlightNote: {
      source: 'Rodos Seferi Rûznâmesi · 14–17 Safer 929 / 2–5 Ocak 1523 (vr. 306a)',
      text: '«Sencovan nâm kenîsada Cum‘a namâzı kılınup [...] Pâdişâh Cum‘a namâzından sonra merhûm re’îs Kara Mahmud kadırgasına binüp Marmaros iskelesine revâne oldu [...] ve cezîre-yi İstanköy ve kal‘a-yı Tahtalu ve kal‘a-yı Bodrum itâ‘at etdikleri haberi geldi.»',
      tone: 'east',
    },
    camera: {
      center: [27.95, 37.28],
      zoom: 7.75,
      pitch: 44,
      bearing: -10,
    },
    activeRouteIds: ['hospitaller-dodecanese-1523', 'kanuni-winter-return-1523'],
    focusCityIds: ['rodos', 'bodrum', 'istankoy', 'ula', 'aydin', 'alasehir'],
    visual: {
      src: withBase('/images/arsiv/rodos-1522/step1g-palace-grand-master-rhodes.jpg'),
      badge: 'RODOS BÜYÜK ÜSTAT SARAYI (PALAZZO DEL GRAN MAESTRO)',
      caption: '29 Aralık 1522’de Kanuni Sultan Süleyman’ın Vezir Ahmed Paşa ve Hasodabaşı İbrahim’le Birlikte Ziyaret Ederek Villiers de l’Isle-Adam’a Güvence Verdiği Büyük Üstat Sarayı',
      credit: 'Fotoğraf: Julian Lupyan, Wikimedia Commons (CC0 1.0 Kamu Malı)',
      objectPosition: 'center 42%',
    },
  },
];

export const rodosPropagandaCases: PropagandaCase[] = [
  {
    id: 'two-hundred-thousand-casualties',
    badge: 'VAKA 01 · ORDUNUN HACMİ VE KAYIP MÜBALAĞASI',
    title: '«200.000 Kişilik Osmanlı Ordusu ve 80.000–100.000 Ölü» Söylemi',
    verdict: 'Lojistik Açıdan İmkânsız Sayısal Abartı',
    claimTag: 'AVRUPA HABER BÜLTENLERİ & GEÇ KRONİKLER',
    claimSource:
      'Kaynak Özeti · XVI.–XVIII. Yüzyıl Batı Kuşatma Risaleleri ve Abbé de Vertot (Histoire des Chevaliers de Malte, c. II, Paris 1726, Liv. VIII, s. 518)',
    claimQuote:
      '«Savunmacıların yalnızca 600 şövalye ve 4.500–5.000 silahlı askerden oluşan bir avuç kuvvetine karşılık Sultan Süleyman adaya 200.000 kişilik bir ordu çıkardı; bizzat Ahmed Paşa’nın elçi şövalye Grolée’ye sofrada itiraf ettiği üzere 44.000 Türk çarpışmalarda, bir o kadarı da kış soğuğu ve hastalıktan olmak üzere 80.000 ila 100.000 Osmanlı askeri Rodos surları önünde can verdi.»',
    critiqueSource: 'Rodos Seferi Rûznâmesi, Osmanlı Menzil Lojistiği ve Modern Askerî Tarih (Turan, Murphey, Ágoston)',
    critiqueAnalysis:
      'Rodos surları önünde 145 gün süren lağım, humbara ve Ekim–Kasım yağmurlarında Osmanlı ordusunun çok ağır zayiat verdiği gerçektir. Ancak Marmaris İskelesi’nin dar geçiş kapasitesi (24 Temmuz’da Ahmed Paşa’nın «İskele ziyâde kesretdir» uyarısı) ve tüm yük/binek hayvanlarının 27 Temmuz’da anakaraya geri gönderilmesi, adada 200.000 muharibin barınmasını imkânsız kılar. Modern araştırmalar kapıkulu, Rumeli-Anadolu tımarlıları, lağımcılar ve denizciler dahil toplam sefer mevcudunun ~50.000–70.000 bandında, kayıpların ise her iki cepheyi de Aralık ayında uzlaşmaya zorlayacak ölçüde sarsıcı (on binlerle ifade edilen, fakat 100.000 olmayan) bir yıpranma düzeyinde olduğunu gösterir.',
  },
  {
    id: 'andre-damaral-treason-scapegoat',
    badge: 'VAKA 02 · KUŞATMA PSİKOLOJİSİ VE GÜNAH KEÇİSİ',
    title: '«Rodos’u Osmanlı Casusu Şansölye André d’Amaral Sattı» İddiası',
    verdict: 'Hizip Rekabeti ve Kuşatma İçi Günah Keçisi',
    claimTag: 'TARİKAT RESMÎ ANLATISI (BOURBON 1525)',
    claimSource:
      'Doğrudan Alıntı (Çeviri) · Jacques de Bourbon, La grande et merveilleuse et trèscruelle oppugnation de la noble cité de Rhodes (Paris 1525 / 1527; Preuves du VIII. Livre, s. 665–666)',
    claimQuote:
      '«30 Ekim günü birader André d’Amaral’ın ihaneti, vaftiz edilmiş Yahudi hizmetkârı Blaise Diez’in işkence altındaki itirafıyla ortaya çıktı [...] Eylül’deki büyük hücumdan sonra Paşalara mektup yazıp gitmemelerini, birkaç hücum daha yaparlarsa şehri alacaklarını bildirmişti [...] 8 Kasım günü idam edildi; ne Tanrı’dan ne insandan af diledi; kanaatimce ihaneti Yahuda’nınkinden bile büyüktü ve Rodos’un kaybının başlıca sebebi oldu.»',
    critiqueSource: 'İşkence Altında İfade Kritiği & Modern Tarihçilik (Nicolas Vatin, Kenneth M. Setton, Eric Brockman)',
    critiqueAnalysis:
      'Portekizli Büyük Şansölye André d’Amaral (Kastilya Dil’i başkanı), 1510’da Mısır donanmasını İskenderun Körfezi’nde imha etmiş sert mizaçlı bir komutandı; ancak 1521 Büyük Üstat seçimini Fransız Villiers de l’Isle-Adam’a kaybetmiş ve dil grupları arasındaki hizip çatışmasının odağı olmuştu. Hizmetkârı ağır işkence (géhenne) altında konuşurken, bizzat d’Amaral işkenceye rağmen suçlamaların tamamını reddetti ve Osmanlı Rûznâmesi’nde de içeriden bir şansölye mektubuna dair hiçbir kayıt yer almaz (tersine Rûznâme yalnızca sıradan firarilerin ifadelerini kaydeder). Modern tarihçiler davayı, kaybedilmekte olan kalenin travmasını içerideki siyasi rakibe yükleyen klasik bir kuşatma içi tasfiye olarak değerlendirir.',
  },
  {
    id: 'famous-old-man-quote-genealogy',
    badge: 'VAKA 03 · ÜNLÜ SÖZÜN METİNSEL SOYKÜTÜĞÜ',
    title: '«Bu Yaşlı Hristiyan’ı Evinden Çıkardığıma Üzülüyorum» Sözü ve Salt Merhamet Anlatısı',
    verdict: 'XVIII. Yüzyıl Edebî Kristalleşmesi & Stratejik Rasyonalite',
    claimTag: 'POPÜLER TARİH & VERTOT (1726)',
    claimSource:
      'Doğrudan Alıntı (Çeviri) · Abbé René Aubert de Vertot, Histoire des Chevaliers Hospitaliers de S. Jean de Jérusalem (c. II, Paris 1726, Kitap VIII, s. 527)',
    claimQuote:
      '«Süleyman saraydan çıkarken komutanına dönerek şöyle dedi: "Bu Hristiyan’ı bu yaşında kendi evinden çıkmaya mecbur bıraktığım için üzülmüyor değilim." (Ce n’est pas sans quelque peine, lui dit-il, que j’oblige ce Chrétien à son âge de sortir de sa maison.)»',
    critiqueSource: '1522–1525 Görgü Tanıkları (Rûznâme, Bourbon 1525, Fontanus 1524) Karşılaştırması',
    critiqueAnalysis:
      'Kanuni’nin 26 ve 29 Aralık 1522’de 58 yaşındaki Villiers de l’Isle-Adam’a son derece vakur davrandığı, sarayına sadece Ahmed Paşa ve genç Hasodabaşı İbrahim («ung jeune homme qu’il aymoit») ile girip tercüman aracılığıyla «Şehir ve ülke kaybetmek talihin olağan işidir, kederlenme» dediği bizzat görgü tanığı Bourbon (1525, s. 682) ve Rûznâme ile sabittir. Ancak bugün çok bilinen «Bu ihtiyarı evinden çıkardığıma üzülüyorum» cümlesi 1524–1525 görgü tanıklarında geçmez; 1726’da Abbé de Vertot’nun kaleminde edebî son şeklini almıştır. Daha önemlisi emân kararı duygusal bir jest değil, stratejik bir akıldı: Kanuni son bir sokak savaşıyla binlerce seçkin asker kaybetmek yerine tek imza ile Rodos’un yanı sıra müstahkem Bodrum ve İstanköy kalelerini de savaşsız devraldı.',
  },
  {
    id: 'winter-storm-myth-vs-kanuni-yolu',
    badge: 'VAKA 04 · DENİZ KUŞATMASI EZBERİ VE KARA LOJİSTİĞİ',
    title: '«Kış Fırtınaları Başlayınca Osmanlı Ordusu 1480’deki Gibi Çekilir» Hesabı',
    verdict: 'Menteşe–Marmaris «Kanuni Yolu» Sayesinde Çöken Hesap',
    claimTag: 'ŞÖVALYE DİVANININ YAZ HESABI',
    claimSource:
      'Kaynak Özeti · Jacobus Fontanus (De Bello Rhodio, 1524) & Jacques de Bourbon (1525, s. 652, 679)',
    claimQuote:
      '«Eylül ve Ekim hücumları püskürtüldüğünde kaledekiler, kış fırtınalarının yaklaşması ve Türklerin gemilerine cephane taşımakta zorlanması sebebiyle —tıpkı 1480’de Mesih Paşa’nın yaptığı gibi— kuşatmanın kaldırılacağını umdular; gerçekten de Türk ordugâhında bazı birlikler ağırlıklarını gemilere taşımaya başlamıştı.»',
    critiqueSource: 'Kanuni Yolu Projesi Saha Bulguları (Adnan Çevik, M. Y. Ertaş, Ömür Koç) & Rûznâme',
    critiqueAnalysis:
      '1480 ile 1522 arasındaki belirleyici fark, denizden yüzlerce mil uzaktaki İstanbul’a bağımlı kalmak yerine Aydın–Çine–Bozüyük–Muğla–Sakar–Taşhan–Marmaris kara koridorunun («Kanuni Yolu») bizzat Padişah tarafından yürünerek kalıcı bir ikmal köprüsüne dönüştürülmesiydi. Rodos’a yalnızca 18–20 deniz mili mesafedeki Marmaris Kalesi ve Menteşe yaylaları sayesinde ordu hayvanları anakarada beslendi, Ferhad Paşa’nın taze kuvvetleri Aralık ortasında bile adaya geçirilebildi ve Osmanlı ordusu tarihte nadir görülen bir kış ada kuşatmasını sonuna dek sürdürdü.',
  },
];

export const rodosVerifiedFacts = [
  {
    title: '1. Kara Menzil Ağı («Kanuni Yolu») Olmadan Ada Kuşatması Sürdürülemezdi',
    sources: 'Rodos Seferi Rûznâmesi (vr. 299b–306b) & Kanuni Yolu Projesi Saha Envanteri',
    detail:
      '16 Haziran – 26 Temmuz 1522 arasında yaklaşık her 30 km’de bir kurulan menziller, Bozüyük Pınarbaşı ve Muğla Karabağlar sahraları, Sakar (Kargasekmez) taş kaldırım yolu, kubbeli su sarnıçları ve Taşhan–Marmaris üssü; 700 gemilik donanmanın beş ay boyunca kesintisiz beslenmesini sağlayan gerçek mühendislik omurgasıydı.',
  },
  {
    title: '2. 1522 Rodos, Erken Modern İstihkâm ve Yeraltı Lağım Savaşının Dönüm Noktasıdır',
    sources: 'Tabîb Ramazan, Jacques de Bourbon (1525), Gábor Ágoston (Guns for the Sultan)',
    detail:
      'İtalyan tarzı alçak-kalın burçların (boulevards) düz top ateşini sönümlemesi üzerine, Osmanlı ordusunun 50’den fazla lağım tüneli ve patlayıcı humbara/havan atışlarını; Venedikli mühendis Martinengo’nun ise akustik dinleme düzenekleri ve karşı-lağım galerilerini devreye sokması dünya kuşatma tarihinin en yoğun yeraltı mücadelesini doğurdu.',
  },
  {
    title: '3. Ahidnâme İhlallere Rağmen Korundu; Şövalyeler Silahlarıyla Çıktı, Ada Halkına 5 Yıl Vergi Muafiyeti Tanındı',
    sources: 'Rûznâme (23 Aralık – 2 Ocak), Bourbon (1525, s. 680–683) & Tabîb Ramazan (vr. 54b)',
    detail:
      '25 Aralık’ta yeniçerilerin şehirde yaptığı yağma ve taşkınlıkları görgü tanığı Bourbon açıkça kaydeder; ancak aynı Bourbon, şikâyet üzerine Ahmed Paşa ve Sultan’ın derhal gemilere muhafız diktiğini, şövalyelere erzak ile 30 kalafatçı verdiğini, yerli Hristiyan ahaliye 5 yıl vergi ve devşirme muafiyeti tanıdığını ve 1 Ocak 1523’te tüm tarikatın güvenle yelken açtığını doğrular.',
  },
];

export const suleymanCommanderProfile = {
  pill: 'BAŞKOMUTAN VE STRATEJİK KARAR DOSYASI',
  name: 'Kanuni Sultan Süleyman (I. Süleyman)',
  subtitle: '10. Osmanlı Padişahı (Doğumu: 1494 Trabzon · Rodos Seferinde 27–28 Yaşında)',
  highlightBox: {
    leftTitle: 'BELGRAD (1521)',
    leftHtml: 'Orta Avrupa kara kilidinin açılması (Fatih’in 1456’da alamadığı ilk hedef)',
    operator: '+',
    rightTitle: 'RODOS (1522)',
    rightHtml: 'Doğu Akdeniz ve Mısır deniz yolunun kilidi (Fatih’in 1480’de alamadığı ikinci hedef)',
  },
  factsHtml: [
    '<strong>Bizzat Sahada Liderlik:</strong> Tahta çıkışının ilk iki yılında büyük dedesi Fatih Sultan Mehmed’in yarım kalan iki büyük hedefini seçti; 1522’de <strong>233 gün</strong> süren seferin <strong>145 gününü bizzat Rodos surları karşısında</strong> ve kış yağmurları altında geçirdi.',
    '<strong>Üçlü Deniz Komutası:</strong> Sefer serdarlığını İkinci Vezir <strong>Çoban Mustafa Paşa</strong>’ya (Ekim’de Mısır’a atanınca Vezir <strong>Ahmed Paşa</strong>’ya), kapudan-ı deryâlığı <strong>Palak Mustafa Paşa</strong>’ya (16 Aralık’ta azledilince Behram Bey’e), deniz ablukası ve korsan filosu kılavuzluğunu ise <strong>Kurdoğlu Muslihiddin Reis</strong> ile <strong>Pîrî Reis</strong>’e tevdi etti.',
    '<strong>Menteşe’de Kalıcı İmar İzleri:</strong> Sefer sırasında konakladığı <strong>Bozüyük, Muğla ve Marmaris</strong> hattını daha sonra 1545’te annesi adına yaptırdığı <strong>Marmaris Hafsa Sultan Kervansarayı (Menzilhane)</strong> ile kalıcı bir Akdeniz ikmal menziline dönüştürdü.',
  ],
};

export const rodosStrategicReasons = {
  pill: 'STRATEJİK VE LOJİSTİK DÖRT NEDEN',
  title: 'Kanuni Neden Bizzat Muğla Dağlarını Aşıp Marmaris’e İndi?',
  items: [
    {
      num: '01',
      title: '1517 Sonrası Mısır–İstanbul Deniz Damarının Kesilmesi',
      text: 'Yavuz Sultan Selim’in 1516–1517’de Suriye, Filistin, Hicaz ve Mısır’ı fethiyle İskenderiye–İstanbul hattı imparatorluğun mali ve tahıl şahdamarı oldu. Bu hattın tam boğazında oturan Rodos Şövalyeleri, Mısır hazine gemilerini ve hac kafilelerini sürekli vuruyordu.',
    },
    {
      num: '02',
      title: '1480 Mesih Paşa Kuşatmasının Öğrettiği «Kara Üssü» Dersi',
      text: '1480’de Mesih Paşa yalnızca denizden yüklenmiş; yakın anakarada padişah ordusu ve hazır menzil ambarları bulunmadığı için 28 Temmuz 1480 hücumu başarısız olunca çekilmek zorunda kalmıştı. 1522’de Çine–Bozüyük–Muğla–Sakar–Marmaris «Kanuni Yolu» bu açığı kökten kapattı.',
    },
    {
      num: '03',
      title: 'Şarlken–Fransuva Savaşının Yarattığı Altın Jeopolitik Pencere',
      text: '1521–1522’de Kutsal Roma İmparatoru V. Karl (Şarlken) ile Fransa Kralı I. François İtalya’da birbirleriyle savaşıyor, Papa VI. Hadrianus’un yardım çağrıları karşılıksız kalıyordu; Venedik ise Kıbrıs ve Girit ticareti uğruna Osmanlı ile barış antlaşmasını bozmadı.',
    },
    {
      num: '04',
      title: 'Kış Geldiğinde Askere «Dönüş Yok» Mesajı Vermek',
      text: 'Eylül ve Ekim hücumlarında ağır kayıp veren askerin metrislerde tutulabilmesi ancak Padişah’ın bizzat Megalandra tepesindeki otağında kışlamasıyla mümkündü; nitekim Bourbon (1525), «Sultan’ın bizzat gelişi ve kampta aralıksız kalışı yenilgimizin asıl sebebi oldu» diye yazar.',
    },
  ],
};

export const rodosArmySegments = [
  {
    id: 'eyalet-sipahi-azeb',
    label: 'Rumeli & Anadolu Tımarlı Sipahileri, Yaya-Müsellem ve Azebler',
    barLabel: '%42 Eyalet & Azeb',
    shareText: '%40 – %45',
    percent: 42,
    color: '#2cc5b3',
    commandNote: 'Rumeli Beylerbeyi Ayas Paşa, Anadolu Beylerbeyi Güzelce Kasım Paşa ve Azeb Ağası Ali Bey',
    detail:
      '1–3 Temmuz’da Kütahya Sahrası’nda ana orduyla birleşen eyalet kuvvetleri; atlarını 27 Temmuz’da Marmaris’te bırakıp adaya yaya geçerek Auvergne, Provence ve İtalya burçları karşısındaki toprak sürme (metris doldurma) ve genel yürüyüş kollarını üstlendiler.',
  },
  {
    id: 'janissary-kapikulu',
    label: 'Yeniçeri Tüfekendâzları ve Kapıkulu Ocakları',
    barLabel: '%22 Yeniçeri & Kapıkulu',
    shareText: '%20 – %24',
    percent: 22,
    color: '#d99b4e',
    commandNote: 'Yeniçeri Ağası Balı Ağa (Aralık’ta Ferhad Paşa ile gelen ihtiyat sekbanlar dahil)',
    detail:
      'Kuşatmanın disiplin ve ateş gücü çekirdeği. Fitilli tüfekleriyle (hacquebuttes / tüfenk) siperlerden burç mazgallarını baskı altında tuttular; 24 Eylül ve 17–18 Aralık İspanya barbakanı yarma hücumlarının en önünde çarpıştılar.',
  },
  {
    id: 'topcu-humbaraci-lagimci',
    label: 'Topçular, Humbaracılar ve Balkan Madenci Lağımcıları',
    barLabel: '%16 Topçu & Lağımcı',
    shareText: '%14 – %18',
    percent: 16,
    color: '#a78bfa',
    commandNote: 'Topçubaşı, Humbaracı ve Kratova/Novoberda/Eflak-Sırp maden ocaklarından istihkâmcılar',
    detail:
      'Bacaluşka, şayka, darbzen ve dik mermi yollu havan/humbara bataryalarıyla birlikte surların altından 50’yi aşkın tünel kazan uzman teknik sınıflar; modern İtalyan tipi taş şevleri çökerten asıl mühendislik gücü oldular.',
  },
  {
    id: 'armada-corsairs-menzil',
    label: 'Donanma-yı Hümâyûn, Gönüllü Reisler ve Menteşe Menzil Lojistiği',
    barLabel: '%20 Donanma & Lojistik',
    shareText: '%18 – %22',
    percent: 20,
    color: '#38bdf8',
    commandNote: 'Çoban Mustafa Paşa, Palak Mustafa Paşa, Kurdoğlu Muslihiddin Reis, Pîrî Reis ve Kara Mahmud Reis',
    detail:
      'Yaklaşık 300–400 savaş gemisi (kadırga, baştarda, kalyata, mavna) ve 300–400 nakliye gemisi (at gemisi, top gemisi, barça) ile Marmaris–Rodos ikmal köprüsünü ve deniz ablukasını beş ay boyunca ayakta tutan deniz-kara lojistik gücü.',
  },
];

export const rodosMilitaryComparison = {
  pill: 'ASKERÎ TARİH MERCEĞİ · XVI. YÜZYIL KUŞATMA TEKNOLOJİSİ KARŞILAŞTIRMASI',
  title: '1522 Rodos Surları Önünde İki Askerî Sistem: Osmanlı Barut-Lağım Ordusu ↔ Hospitalier «Trace Italienne» İstihkâmı',
  leadHtml:
    '1522 Rodos Kuşatması, Ortaçağ şövalye savunması ile Yeniçağ ateşli silah-istihkâm mühendisliğinin çarpıştığı dünya çapında bir laboratuvardır. İki cephenin komuta, tahkimat, topçu, yeraltı savaşı ve lojistik kapasitelerini karşılaştırın:',
  eastHeader: 'OSMANLI KUŞATMA ORDUSU VE DONANMASI',
  westHeader: 'RODOS SAİNT-JEAN (HOSPİTALİER) SAVUNMASI',
  rows: [
    {
      aspect: 'Komuta & Teşkilat Yapısı',
      eastHtml:
        'Bizzat Padişah ve Divan-ı Hümâyûn yönetiminde <strong>beş ayrı taarruz kolu</strong> (Pîrî Mehmed Paşa, Çoban Mustafa Paşa, Ahmed Paşa, Güzelce Kasım Paşa, Ayas Paşa); tek merkezden sevk edilen maaşlı kapıkulu ve eyalet tımar sistemi.',
      westHtml:
        'Büyük Üstat <strong>Philippe Villiers de l’Isle-Adam</strong> başkanlığında ulusal <strong>8 Dil (<em>Langue</em>)</strong> esasına göre bölünmüş ~600 tam zırhlı şövalye, ~1.500–2.000 Batılı paralı asker/denizci (Giritli ve Cenevizli arkebüzcüler) ve ~3.000–4.000 Rodoslu Rum-Latin şehir milisi.',
    },
    {
      aspect: 'İstihkâm & Sur Mimarisi',
      eastHtml:
        'Surlara ok menzili dışından başlayıp zikzaklı yaklaşma yollarıyla (<em>sıçan yolları / metrisler</em>) hendeğe kadar sürülen devasa toprak yığınları; burçlardan yüksek <strong>ahşap-toprak top kuleleri</strong> inşası.',
      westHtml:
        '1480 sonrası Pierre d’Aubusson, Fabrizio del Caretto ve <strong>Basilio dalla Scuola</strong> tarafından yenilenen <em>trace italienne</em> öncüsü <strong>alçak-kalın şevli duvarlar</strong>, çift kuru hendek, hendek içi <em>boulevard</em> (burç) ve yan ateş sağlayan <em>barbakan</em> tabyaları.',
    },
    {
      aspect: 'Topçu & Ateşli Silahlar',
      eastHtml:
        'Ağır kuşatma topları (<strong>bacaluşka / şayka</strong> — 11 karış çevreli mermer/taş gülleler), sahra <em>darbzen</em>leri, yoğun yeniçeri fitilli tüfek (<em>tüfenk</em>) ateşi ve sur arkasına dik açıyla düşen patlayıcı <strong>havan / humbara</strong> mermileri.',
      westHtml:
        'Her burç, mazgal ve barbakan katına yerleştirilmiş yoğun karşı-batarya topları (<em>groffe & menue artillerie</em>), İspanyol-İtalyan arkebüzcüleri (<em>haquebutes</em>), kızgın yağ, neft keseleri (<em>sachets d’artifices de feu</em>) ve havan uyarı çanları.',
    },
    {
      aspect: 'Yeraltı Lağım & Karşı-Lağım Savaşı',
      eastHtml:
        'Kratova ve Balkan madenlerinden getirilen uzman <strong>lağımcı ocağı</strong> eliyle İngiltere, İspanya ve Auvergne burçları altına kazılan <strong>50+ barut lağımı</strong>; oturarak kazılan dar tünellerle patlama basıncını yukarı yönlendirme tekniği.',
      westHtml:
        'Venedik’ten gizlice katılan başmühendis <strong>Gabriele Tadino da Martinengo</strong>’nun sur altlarına boydan boya açtırdığı <strong>karşı-lağım galerileri (<em>contremynes</em>)</strong>, gergin parşömen/davul derisiyle titreşim dinleme ve barut gazını tahliye eden <strong>baca (<em>espirail</em>)</strong> delikleri.',
    },
    {
      aspect: 'Deniz Ablukası & Liman Savunması',
      eastHtml:
        'Çoban Mustafa Paşa, Palak Mustafa Paşa ve <strong>Kurdoğlu Muslihiddin Reis</strong> idaresinde ~700 parçalık donanmayla adanın kuşatılması; <strong>Arap Kulesi</strong> ve Değirmenler Burnu’ndan zincirli liman ağzının dövülmesi.',
      westHtml:
        'Liman ağzını kapatan ağır demir zincir, stratejik <strong>Aziz Nikolas Kulesi (<em>Tour Saint-Nicolas</em>)</strong> top bataryaları, batırılmış engel gemileri ve fırtınalı gecelerde Girit’ten şarap/asker sızdıran hızlı brigantinler.',
    },
    {
      aspect: 'Lojistik & Kışlama Kapasitesi',
      eastHtml:
        '<strong>Belirleyici Üstünlük:</strong> Yalnızca 20 mil kuzeydeki <strong>Marmaris–Muğla «Kanuni Yolu»</strong> kara koridoru ve İskenderiye’den gelen Mısır barut-zahire filosu sayesinde kış ortasında bile taze cephane ve 15.000 kişilik Ferhad Paşa takviyesi.',
      westHtml:
        '<strong>Yapısal Çöküş Noktası:</strong> Avrupa krallıklarından (Şarlken–Fransuva savaşı yüzünden) tek bir yardım filosu gelmemesi; Aralık ayına girildiğinde barutun, onarım kerestesinin ve şehir milisinin direncinin tamamen tükenmesi.',
    },
  ],
};

export const rodosChronicleStages: ChronicleStage[] = [
  {
    id: 'stage-rhodes-mines-assault-1522',
    stageBadge: 'KARŞILAŞTIRMA 4A · AĞUSTOS – 24 EYLÜL 1522 (LAĞIM SAVAŞLARI VE BÜYÜK GENEL HÜCUM)',
    stageTitle: '«Biz Türk’ün Yer Altından Geleceğini Bilmezdik»: 50+ Lağım, Martinengo’nun Karşı Tünelleri ve 24 Eylül Çarpışması',
    stageLead:
      'Aynı yeraltı ve burç savaşını Osmanlı Ordu Günlüğü (Rûznâme) ile İspanya burcunda tüfek kurşunuyla yaralanan Hospitalier şövalyesi Jacques de Bourbon’un 1525 tarihli görgü tanıklığından yan yana okuyun.',
    bannerVisual: rodosHeroVisuals.battleSuleymanname4A,
    east: {
      pill: 'OSMANLI ORDU GÜNLÜĞÜ (RESMÎ RÛZNÂME)',
      date: '4 Şevval & 3 Zilkade 928 (27 Ağustos & 24 Eylül 1522) · Nuruosmaniye nr. 4317, vr. 301b–303a',
      titleHtml: '<em>Rodos Seferi Rûznâmesi</em> (Feridun Bey · <em>Münşeâtü’s-Selâtîn</em>, I, s. 533–536)',
      authorDesc:
        'Sefer boyunca Divan-ı Hümâyûn’da günü gününe tutulan resmî ordu günlüğü (Süleymaniye Ktp. Nuruosmaniye nr. 4317, vr. 299b–306b; Feridun Ahmed Bey, Mecmûa-yı Münşeâtü’s-Selâtîn, c. I, İstanbul 1274 [1858], s. 529–540; tenkitli tam metin: M. Y. Ertaş & H. Kılıçaslan, AİD 12/1, 2017, s. 15, 19–20).',
      origLang: 'ar',
      origScript:
        '«[...] سابقا قلعه طوپجيلرى قطعا جزيره ده بر آدم يوروتميلوم ديو دعواى مرد ايدرلر ايمش. حاليا بكلرى مغالى ماستورى كتوردوب قنى قلعه قربنه دكل جزيره دائره سنه آدم اوغراتماسه كز كرك ايدى ديدكده، بز توركك ير آلتندن كله جكين بيلمز ايدك ديمشلر [...] يوم الاربعا فى ٣ منه [٢٤ ايلول]: بوكون قبل الصلوة الصبح هر جانبدن قلعه يه يورويش اولوب اوچ درت ساعت مقدارى عظيم جنك و جدال اولوب آخر الامر كفار خاكسار مسلمين اوزرينه نيجه زمان آتشين خومبره لر آتوب احراق ايدوب و هر طرفدن طوپ و تفنك و چوب و سنك اوشوروب طرفيندن محكم جنك اولدى [...]»',
      translationParagraphsHtml: [
        '«[27 Ağustos 1522:] Önceleri kale topçuları <em>"Adada kesinlikle tek bir adam bile yürütmeyiz!"</em> diye yiğitlik iddiasında bulunurlarmış. Şimdi beyleri <strong>Megali Mastori [Büyük Üstat Villiers de l’Isle-Adam]</strong> bunları huzuruna getirtip: <em>"Hani kale yakınına değil, ada çevresine bile adam uğratmayacaktınız?"</em> dediğinde, topçular: <mark class="hl-east">"Biz Türk’ün yer altından [sıçan yolları ve lağımlarla] geleceğini bilmezdik!"</mark> diye cevap vermişler. İçeriden kaçıp gelen bir kimse bunu haber verdi.»',
        '«[24 Eylül 1522 Çarşamba / 3 Zilkade 928:] Bugün sabah namazından önce her cepheden kaleye genel yürüyüş yapılıp <strong>üç-dört saat boyunca çok büyük bir cenk ve çarpışma</strong> yaşandı; nihayetinde düşmanlar Müslümanların üzerine uzun süre <mark class="hl-east">ateşli kumbaralar [neft ve barut keseleri] atıp yakarak ve her taraftan top, tüfek, direk ve taş yağdırarak</mark> iki tarafça çok şiddetli bir muharebe edildi. [İçerideki hendek ve ikinci savunma hattı sebebiyle o gün kaleye girmenin mümkün olmadığı anlaşılınca gaziler siperlere geri çekildi.]»',
      ],
    },
    west: {
      pill: 'HOSPİTALİER ŞÖVALYESİ GÖRGÜ TANIĞI',
      date: 'Eylül 1522 · Paris 1525 İlk Baskı (Preuves du VIII. Livre, s. 651, 655–657)',
      titleHtml: 'Jacques de Bourbon · <em>La grande et merveilleuse oppugnation de Rhodes</em>',
      authorDesc:
        'Kuşatma boyunca Rodos surlarında bizzat çarpışan ve İspanya burcunda tüfek kurşunuyla yaralanan Saint-Jean Komutanı Jacques bâtard de Bourbon’un (ö. 1527) görgü tanıklığı (Paris: Pierre Vidoue / Gilles de Gourmont, Mayıs & Aralık 1525; gözden geçirilmiş baskı Ekim 1527; 16. yüzyıl Fransızcasından doğrudan çeviri).',
      origLang: 'fr',
      origScript:
        '«[...] il y avoit tant de mynes & contremynes, que le Bollouard [d’Angleterre] estoit tout creux par dessoubs : toutesfois la pluspart des mynes ne feirent rien, combien que les ennemis meissent le feu, pource qu’elles prenoient espirail par nos contremynes, par la bonne diligence & solicitude de frère Gabriel [Tadino da Martinengo] [...] Et le quatriesme jour de Septembre [...] les ennemys meirent le feu a une myne soubs le Bollouard d’Angleterre, qui fut si furieux que la pluspart de la ville en trembla [...] [Au grand assault de Septembre] monterent a la poste d’Espaigne [...] & en furent Seigneurs trois heures ou plus.»',
      translationParagraphsHtml: [
        '«[...] Sonuçta [İngiltere Burcu’nun altında] o kadar çok lağım ve karşı-lağım açılmıştı ki, <mark class="hl-west">burcun altı boydan boya oyulmuş bir boşluğa dönmüştü</mark>; bununla birlikte düşmanlar ateş verseler bile lağımların çoğu birader <strong>Gabriel’in [Tadino da Martinengo]</strong> üstün gayretiyle açtırdığı <mark class="hl-west">karşı-lağımlardan hava deliği (<em>espirail</em>) bularak</mark> etkisiz kaldı. [...] Fakat 4 Eylül günü öğleden sonra saat dört sularında düşmanlar İngiltere Burcu altında öyle korkunç bir lağım ateşlediler ki, <strong>neredeyse bütün şehir deprem olmuş gibi sarsıldı</strong> ve güney cephesinde altı kulaç duvar yıkıldı.»',
        '«[24 Eylül genel hücumunda ise] düşmanlar İspanya burcuna tırmanıp sancaklarını diktiler ve <mark class="hl-west">üç saatten fazla burcun hâkimi oldular</mark> [...] Bu satırların yazarı olan ben de İspanya terasına giderken bir arkebüz kurşunuyla yaralandım; övünmek için değil, talihin diğerleri gibi bana da pay verdiğini belirtmek için söylüyorum. Gece gündüz kürek ve kazmanın bir çeyrek saat bile durduğunu görmedik.»',
      ],
    },
    synthesisBridge: {
      title: 'Çapraz Okuma Sentezi: Düz Güllelerden Yeraltı Mühendisliğine Geçiş',
      bodyHtml:
        'İki düşman cephenin kayıtları, 1522 kuşatmasının neden beş ay sürdüğünü tam bir teknik uyumla açıklar: <em>Rûznâme</em>’nin aktardığı «Türk’ün yer altından geleceğini bilmezdik» şaşkınlığı ile <strong>Jacques de Bourbon</strong>’un anlattığı «altı tamamen oyulmuş İngiltere Burcu ve Martinengo’nun <em>espirail</em> (gaz tahliye) galerileri» aynı yeraltı satrancının iki yüzüdür. 24 Eylül sabahı <em>Rûznâme</em>’nin «üç-dört saat azîm ceng» kaydı ile Bourbon’un «İspanya burcunu üç saatten fazla ellerinde tuttular» ifadesi saatine varıncaya dek örtüşür.',
    },
  },
  {
    id: 'stage-rhodes-eman-evacuation-1522',
    stageBadge: 'KARŞILAŞTIRMA 4B · 20 ARALIK 1522 – 2 OCAK 1523 (AHİDNÂME, SARAY ZİYARETİ VE TAHLİYE)',
    stageTitle: 'Emân Ahidnâmesi, 30 Osmanlı Kalafatçısı ve Büyük Üstat’ın Huzura Kabulü',
    stageLead:
      '1099 Kudüs ve 1204 Konstantinopolis yağmalarından farklı olarak, beş aylık kanlı kuşatmanın sonunda imzalanan 20 Aralık 1522 Ahidnâmesi’nin sahada nasıl uygulandığını Rûznâme, Tabîb Ramazan ve Jacques de Bourbon’dan karşılaştırın.',
    bannerVisual: rodosHeroVisuals.emanSurrender4B,
    east: {
      pill: 'OSMANLI RÛZNÂMESİ VE TABÎB RAMAZAN',
      date: '4–14 Safer 929 (23 Aralık 1522 – 2 Ocak 1523) · Nuruosmaniye nr. 4317, vr. 305a–306a',
      titleHtml: '<em>Rodos Seferi Rûznâmesi</em> &amp; Tabîb Ramazan · <em>Tevârîh-i Rodos</em>',
      authorDesc:
        'Resmî sefer günlüğü (Ertaş & Kılıçaslan 2017, s. 30–32) ve sefere bizzat hekim olarak katılan Tabîb Ramazan’ın vergi/cizye muafiyeti kaydı (er-Risâletü’l-Fethiyyetü’r-Rodosiyye, nşr. N. Avcı 1993; Türkçe nüsha: Kitâb-ı Tevârîh-i Rodos, haz. D. Oral, 2014, vr. 54b).',
      origLang: 'ar',
      origScript:
        '«[...] كفره يه معاونت ايچون اوتوز نفر قلفاتجى ويرديلر [...] يوم الخميس فى ٦ منه [٢٥ كانون اول]: وقت ظهرده دولتللو خداوندكار نام شريفنه قلهٔ عربده خنكار مؤذنلرى اذان اوقويوب و يكيجريلرك قزيللو صاريلو سنجاغى قلهٔ مزبوره ده ديكيلوب [...] يوم الجمعه فى ٧ منه [٢٦ كانون اول]: ديوان عالى اولوب ردوس قلعه سنده والى اولان مغالى ماستورى سائر تحت يدنده اولان بكلر ايله كلوب پادشاهك دست شريفلرين تقبيل ايتدى [...] يوم الجمعه فى ١٤ منه [٢ كانون ثانى ١٥٢٣]: قلعهٔ ردوسده سنجوان نام كنيساده جمعه نمازى قيلنوب [...] دولتللو پادشاه جمعه نمازندن صكره شهر ليماننده مرحوم رئيس قره محمود قادرغه سنه بينوب مرمروس ايسكله سنه روانه اولدى [...]»',
      translationParagraphsHtml: [
        '«[23 Aralık 1522:] Zindandaki Müslüman tutsakları kurtarmak için Ahmed Paşa kethüdası içeri gönderildi ve <mark class="hl-east">[gidecek şövalyelere gemilerini onarmakta] yardım için otuz nefer kalafatçı verdiler</mark>; büyük karaka ve birlikte gidecek diğer Hristiyanlar aralıksız eşyalarını gemilere taşımaya koyuldular. [25 Aralık Perşembe:] Öğle vakti <strong>Arap Kulesi’nde</strong> Hünkâr müezzinleri ezan okuyup yeniçerilerin kızıllı-sarılı sancağı dikildi. [26 Aralık Cuma:] Divan-ı Âlî toplanıp <mark class="hl-east">Rodos kalesi hâkimi Megali Mastori [Villiers de l’Isle-Adam] maiyetindeki beylerle gelip Padişah’ın elini öptü</mark> [...] şiddetli yağmur ve öğle vakti dolu yağdı.»',
        '«[1 Ocak 1523 Perşembe:] Megali Mastori tekrar izin için el öpüp [...] gece yarısı beyleri ve maiyetiyle gemilere binip engin denize açıldılar ve büyük barçayı da birlikte alıp gittiler. [2 Ocak Cuma:] Rodos Kalesi’nde <strong>Sencovan [St. Jean] adlı kilisede</strong> Cuma namazı kılınıp Müftü Şeyh Ali imamet ve hitabet eyledi; <mark class="hl-east">Padişah Cuma namazından hemen sonra şehir limanında merhum Reis Kara Mahmud’un kadırgasına binerek Marmaros [Marmaris] İskelesi’ne hareket etti</mark> [ve Tabîb Ramazan’ın kaydıyla ada reâyâsı <em>tekâlif-i örfiyye, seferiyye ve cizyeden</em> muaf tutuldu].»',
      ],
    },
    west: {
      pill: 'ŞÖVALYE BOURBON (1525) & HÂKİM FONTANUS (1524)',
      date: '20 Aralık 1522 – 1 Ocak 1523 · Paris 1525 (s. 680–683) & Roma Şubat 1524',
      titleHtml: 'Jacques de Bourbon &amp; Jacobus Fontanus · <em>De Bello Rhodio</em>',
      authorDesc:
        'Şövalye Jacques de Bourbon’un tahliye güncesi (Paris 1525, Preuves s. 680–683) ile Rodos Temyiz Hâkimi Jacobus Fontanus’un Şubat 1524’te Roma’da Papa VII. Clemens’e sunduğu Latince görgü tanıklığı (De Bello Rhodio libri tres, Kitap III).',
      origLang: 'fr',
      origScript:
        '«[...] Le grand Turcq feit premièrement dire a frère Passim [...] qu’il promettoit de rechief audit Seigneur sur sa foy & sur son honneur de tenir ce qu’il luy avoit promis, & s’il n’avoit assez de navires pour porter ses gens & son bien qu’il luy en bailleroit des siens [...] ceulx qui vouldroient demourer d’entre eulx seroient bien traictez & ne payeroient droit nesung de cinq ans, ne seroit touché a leurs enfans [...] Ledit Seigneur le lendemain de Noël alla au pavillon du grand Turcq [...] lequel luy feist dire par le truchement, que de perdre villes & seigneuries, c’estoit chose commune & usitée, & qu’il ne s’en donnast trop de melancholie [...]»',
      translationParagraphsHtml: [
        '«Büyük Türk, birinci elçi birader Passim’e [Antoine de Grolée] verdiği sözü inancı ve onuru üzerine kesinlikle tutacağını, <mark class="hl-west">eğer adamlarını ve mallarını taşımaya gemileri yetmezse kendi gemilerinden vereceğini</mark> ve tarikat gemilerindeki mutad topları da teslim ettireceğini bildirdi. Halkın dileğine gelince; <mark class="hl-west">kalmak isteyenlere iyi davranılacağını, beş yıl hiçbir vergi ödemeyeceklerini, çocuklarına [devşirme için] dokunulmayacağını</mark> ve üç yıl içinde ayrılmak isteyenlerin diledikleri zaman güvenle gidebileceklerini söyledi.»',
        '«[Beşinci gün yeniçerilerin bir kısmı şehre girip evleri ve revirdeki gümüş takımları yağmaladıysa da] Noel’in ertesi günü [26 Aralık] Büyük Üstat, Büyük Türk’ün otağına gitti; Sultan onu nazikçe karşılayıp tercüman aracılığıyla <mark class="hl-west">"şehir ve beylik kaybetmenin talihin olağan hâli olduğunu, fazla kederlenmemesini"</mark> söyledi. İki-üç gün sonra [29 Aralık] Sultan yanına yalnız Ahmed Paşa ve sevdiği genç adamı [Hasodabaşı İbrahim] alarak Büyük Üstat Sarayı’na geldi; sürenin yetmemesi halinde dilediği kadar uzatacağını bildirdi, Ahmed Paşa da gemilere muhafız ve erzak göndererek 1 Ocak gecesi Girit’e açılmamızı sağladı.»',
      ],
    },
    ransomTariffBox: {
      badge: '20 ARALIK 1522 (1 SAFER 929) RODOS AHİDNÂMESİ DÖRT TEMEL HÜKMÜ',
      title: 'Beş Aylık Kuşatmayı Sonlandıran Ahidnâme ve Tahliye Şartları',
      lead: 'Rûznâme, Tabîb Ramazan, Bourbon (1525) ve Fontanus (1524) kayıtlarının ortaklaşa doğruladığı dört ahidnâme maddesi:',
      items: [
        {
          label: 'Şövalyelerin Onurlu Tahliyesi',
          value: '12 Gün Mühlet + Silah & Arşiv',
          note: 'Tarikat üyelerinin şahsi silahları, sancakları, gemi topları, tarikat arşivi ve St. Jean kutsal emanetleriyle çıkışı; gemi eksiğine 30 Osmanlı kalafatçısı ve erzak desteği.',
        },
        {
          label: 'Yerli Hristiyan Ahali (Rum & Latin)',
          value: '5 Yıl Vergi + Devşirme Muafiyeti',
          note: 'Adada kalan reâyâdan 5 yıl cizye ve örfî-seferî vergi alınmaması, çocukların devşirilmemesi, kiliselerin korunması ve isteyenlere 3 yıl serbest göç hakkı.',
        },
        {
          label: 'Esir Mübadelesi & Kale Teslimi',
          value: 'Müslüman Tutsaklara Hürriyet',
          note: 'Rodos zindanlarında kürek ve inşaatlarda çalıştırılan tüm Müslüman esirlerin serbest bırakılması (23–24 Aralık’ta bizzat tahliye edildiler).',
        },
        {
          label: 'Bağlı Kale ve Adaların Devri',
          value: 'Bodrum, İstanköy & Tahtalu',
          note: 'Tarikatın Anadolu kıyısındaki St. Peter (Bodrum) Kalesi ile İstanköy (Narince) ve Tahtalu kalelerinin tek kurşun atılmadan Osmanlı idaresine teslimi (5 Ocak 1523).',
        },
      ],
    },
    synthesisBridge: {
      title: 'Çapraz Okuma Sentezi: Taşkınlığı Gizlemeyen Ama Ahde Vefayı Tescil Eden Tanıklık',
      bodyHtml:
        'Karşılaştırmalı tarihçiliğin en parlak örneği burada görülür: <strong>Jacques de Bourbon</strong> 25 Aralık’ta yeniçerilerin yaptığı yağmayı sertçe eleştirirken bile, hem 26 Aralık otağ kabulünü (<em>Rûznâme</em>’deki yağmur-dolu kaydına varıncaya dek!) hem 29 Aralık Büyük Üstat Sarayı ziyaretini hem de Ahmed Paşa’nın gemilere muhafız ve erzak vererek ahidnâmeyi koruduğunu dürüstçe teslim eder. <em>Rûznâme</em>’nin «otuz nefer kalafatçı verdiler» kaydı, bu sözleşmeli tahliyenin sahadaki somut belgesidir.',
    },
  },
];

export const rodosActorFates: ActorFate[] = [
  {
    name: 'Kanuni Sultan Süleyman',
    role: 'Seferi bizzat Muğla–Marmaris hattından yöneten 27 yaşındaki Osmanlı Padişahı',
    stance: 'loyal',
    badgeText: 'STRATEJİK KAZANAN · AKDENİZ HÂKİMİYETİ',
    calculation1098:
      'Dedelerinin alamadığı Belgrad (1521) ve Rodos’u (1522) peş peşe hedef seçti; kışı Rodos metrislerinde geçirerek hem askerin dağılmasını önledi hem de son anda ağır kayıplı bir sokak savaşı yerine emânla Bodrum ve İstanköy dahil tüm güneybatı deniz kilidini devraldı.',
    historicalPayback:
      'Mısır–İstanbul deniz yolu tam güvenliğe kavuştu, Rodos Sancağı kuruldu ve 1533’te Barbaros Hayreddin Paşa’nın Kaptan-ı Deryâlığı ile Cezâyir-i Bahr-i Sefîd Eyaleti doğdu. Ancak 1522’de emânla bıraktığı Şövalyeler 43 yıl sonra (1565) Malta Kuşatması’nda bir kez daha Osmanlı ordusunun karşısına dikilecekti.',
    endDate: '7 Eylül 1566 · Zigetvar Otağı (46 Yıllık Saltanat)',
  },
  {
    name: 'Philippe Villiers de l’Isle-Adam',
    role: 'Saint-Jean (Hospitalier) Tarikatı’nın 44. Büyük Üstadı',
    stance: 'loyal',
    badgeText: 'ONURLU TAHLİYE · MALTA’NIN KURUCUSU',
    calculation1098:
      'Avrupa’dan tek bir yardım gemisi gelmemesine rağmen 58 yaşında gece gündüz İspanya burcunda çarpıştı; barut ve insan gücü tükendiğinde sivil halkın kılıçtan geçirilmesini önlemek için 20 Aralık ahidnâmesini imzalayıp tarikatın çekirdeğini, arşivini ve kutsal emanetlerini kurtardı.',
    historicalPayback:
      'Yedi yıl boyunca Girit, Messina, Civitavecchia, Roma ve Viterbo’da devletsiz kalan tarikatını dağılmaktan korudu; nihayet 1530’da İmparator V. Karl’dan (Şarlken) yıllık «bir Malta şahini» sembolik bedeliyle Malta ve Trablusgarp’ı devralarak «Malta Şövalyeleri» çağını başlattı.',
    endDate: '21 Ağustos 1534 · Birgu / Malta (70 Yaşında)',
  },
  {
    name: 'Vezir «Hain» Ahmed Paşa',
    role: 'Kuşatmanın son safhasında başkomutanlığı ve ahidnâme müzakeresini yürüten vezir',
    stance: 'betrayer',
    badgeText: 'RODOS FÂTİHİNDEN MISIR İSYANCISINA',
    calculation1098:
      'Ekim sonunda Çoban Mustafa Paşa Mısır’a gönderilince kuşatmanın en kritik İspanya burcu yarma harekâtını ve Aralık 1522 ahidnâme görüşmelerini başarıyla yönetti; bu başarının karşılığında Pîrî Mehmed Paşa’nın ardından Veziriâzamlık mührünün kendisine verileceğinden emindi.',
    historicalPayback:
      'Haziran 1523’te Kanuni teamülleri yıkarak sadrazamlığa Hasodabaşı Pargalı/Makbul İbrahim Paşa’yı getirince büyük bir hayal kırıklığıyla kendi isteğiyle Mısır Beylerbeyiliği’ne gitti; Ocak 1524’te Kahire’de adına hutbe ve sikke bastırıp «Sultan»lığını ilan ettiyse de birkaç hafta içinde kendi hamamında bastırılıp idam edildi.',
    endDate: 'Mart 1524 · Kahire (İsyan Sonrası İdam)',
  },
  {
    name: 'Çoban Mustafa Paşa & Kurdoğlu Muslihiddin Reis',
    role: 'Sefer Serdârı İkinci Vezir ve Rodos Seferinin Denizci Mimarlarından Amiral',
    stance: 'loyal',
    badgeText: 'DONANMA VE DENİZ ÜSSÜ MİMARLARI',
    calculation1098:
      'Divan’da Rodos seferini en güçlü savunan ikili oldular: Çoban Mustafa Paşa Haziran–Ekim arasında donanmayı adaya çıkarıp ilk kuşatma düzenini kurdu; Kurdoğlu Muslihiddin Reis ise Rodos Boğazı ablukasını ve Menteşe kıyı güvenliğini yönetti.',
    historicalPayback:
      'Çoban Mustafa Paşa Ekim 1522’de Mısır’daki huzursuzluğu yatıştırmak üzere Mısır valiliğine atandı ve 1529 Viyana Seferi dönüşüne dek vezirliğini koruyup Gebze’deki ünlü külliyesini bıraktı. Kurdoğlu Muslihiddin Reis ise fetihten sonra Rodos Sancakbeyliği ile ödüllendirilerek adanın Osmanlı deniz üssüne dönüşmesini sağladı.',
    endDate: '1529 (Çoban Mustafa Paşa) & ykl. 1535 (Kurdoğlu, Rodos)',
  },
  {
    name: 'Gabriele Tadino da Martinengo',
    role: 'Venedik hizmetinden kaçıp Rodos yeraltı savunmasını kuran İtalyan istihkâm dehası',
    stance: 'loyal',
    badgeText: 'KARŞI-LAĞIM MÜHENDİSİ · İMPARATORLUK TOPÇUBAŞISI',
    calculation1098:
      'Venedik Senatosu Osmanlı ile barışı bozmamak için çıkış izni vermeyince Temmuz 1522’de Girit’teki görevinden geceleyin gizlice kaçıp Rodos’a girdi; gergin parşömen dinleme düzenekleri ve karşı-lağım tünelleriyle 50’yi aşkın Osmanlı lağımının çoğunu boşa çıkardı, kuşatmada bir gözünü kaybetti.',
    historicalPayback:
      'Aralık 1522 tahliyesinde Osmanlıların özel olarak aradığı isimlerden biri olduğu için şövalye gemilerinde gizlenerek adadan çıkarıldı; Avrupa’da büyük bir askerî şöhret kazanarak İmparator V. Karl’ın (Şarlken) baş topçu ve istihkâm generali oldu.',
    endDate: '1543 · Venedik (63 Yaşında)',
  },
  {
    name: 'Büyük Şansölye André d’Amaral',
    role: 'Kastilya-Portekiz Dil’i başkanı, 1510 İskenderun deniz galibi ve Tarikat Şansölyesi',
    stance: 'betrayer',
    badgeText: 'KUŞATMA İÇİ HİZİP KURBANI (8 KASIM 1522)',
    calculation1098:
      '1521 Büyük Üstat seçimini Villiers de l’Isle-Adam’a kaybetmenin öfkesini hiç gizlemedi; kuşatma boyunca Auvergne ve Almanya burçlarının takviye komutanlığını yürütse de keskin dili ve siyasi yalnızlığı onu kuşatma stresindeki şehrin bir numaralı hedefi haline getirdi.',
    historicalPayback:
      'Ekim sonunda hizmetkârı Blaise Diez’in işkence altında alınan «okla Türk kampına mektup attık» ifadesi üzerine St. Nicolas Kulesi’ne hapsedildi; işkenceye rağmen suçlamayı reddetti, tarikat haçı sökülerek 8 Kasım 1522’de Rodos meydanında başı vurulup bedeni dörde bölündü.',
    endDate: '8 Kasım 1522 · Rodos Meydanı (İdam)',
  },
];

export const post1522Fronts = [
  {
    id: 'mentese-kanuni-yolu-mirasi',
    tabTitle: 'Menteşe «Kanuni Yolu» ve 1545 Kervansarayı',
    period: '1522 – Günümüz (Çine · Bozüyük · Muğla · Sakar · Taşhan · Marmaris)',
    summary:
      '1522 seferi Muğla (Menteşe) coğrafyasını geçici bir yürüyüş hattından kalıcı bir imparatorluk lojistik koridoruna dönüştürdü. Bozüyük’teki Pınarbaşı hafta pazarı, han, cami ve Hanbaşı Köprüsü; Sakar Geçidi (Kargasekmez) taş kaldırım yolları ile kubbeli sarnıçlar; İskelebaşı Taşhan ve Marmaris Kalesi bu ağın temel halkaları oldu. Kanuni 23 yıl sonra (H. 952 / M. 1545) Marmaris Kalesi girişine annesi adına Hafsa Sultan Kervansarayı’nı inşa ettirerek deniz-kara menzilini taçlandırdı.',
    keyFact:
      '2015–2016’da Prof. Dr. Adnan Çevik koordinasyonunda yürütülen GEKA destekli «Kanuni Yolu Projesi» ile bu 115–130 km’lik Muğla koridoru arazide yürünerek haritalandırılmış, tabelalandırılmış ve Ömür Koç’un 10 topografik minyatürüyle belgelenmiştir.',
  },
  {
    id: 'dogu-akdeniz-misir-hatti',
    tabTitle: 'İstanbul–İskenderiye Deniz Damarı ve Rodos Sancağı',
    period: '1522 – 1912 (390 Yıllık Osmanlı Rodosu ve Onikiada Düzeni)',
    summary:
      'Rodos, Bodrum, İstanköy, Sömbeki ve İncirli’nin Osmanlı idaresine geçmesiyle Ege ile Doğu Akdeniz arasındaki son Haçlı kaması söküldü; Suriye ve Mısır’ın vergi, pirinç, şeker ve baharat filoları İstanbul’a kesintisiz akmaya başladı. Adada Süleymaniye Camii, imaret, medrese ve vakıflar kurulurken; Anadolu’dan yerleştirilen Türk nüfus ile 5 yıl vergi muafiyeti alan Rum ve Yahudi cemaatleri bir arada yaşadı (1577’de şehir ve adada ~20.000 nüfus).',
    keyFact:
      '1534’te kurulan Cezâyir-i Bahr-i Sefîd (Kaptanpaşa) Eyaleti içinde Rodos, kendi deryâ beyi filosuyla Doğu Akdeniz’in en stratejik deniz sancaklarından biri olarak 1912’ye dek 390 yıl Osmanlı idaresinde kaldı.',
  },
  {
    id: 'akka-rodos-malta-gocu',
    tabTitle: '1291 Akka’dan 1522 Rodos ve 1565 Malta’ya',
    period: '1099 Kudüs → 1291 Akka → 1309 Rodos → 1530 Malta',
    summary:
      'Çapraz Kaynak serisinin önceki dosyalarıyla (1098 Antakya ve 1187 Hıttîn) başlayan Haçlı askerî tarikatları tarihi, 1522 Rodos’ta üçüncü büyük kırılmasını yaşadı: 1291’de Memlûklerin Akka’dan çıkardığı Saint-Jean Şövalyeleri Kıbrıs üzerinden 1309’da Rodos’a yerleşmiş ve 213 yıl adayı tutmuştu. Ocak 1523’te emânla ayrılan tarikat, 1530’da Şarlken’den Malta’yı alarak mücadeleyi Orta Akdeniz’e taşıdı.',
    keyFact:
      '1522’de genç bir şövalye olarak Rodos tahliye listesinde (Langue de Provence) adı kayıtlı olan Jean Parisot de Valette, 43 yıl sonra 1565 Büyük Malta Kuşatması’nda yaşlı Kanuni’nin ordusuna karşı Malta’yı savunan Büyük Üstat olacaktı!',
  },
  {
    id: 'piri-reis-kitabi-bahriye',
    tabTitle: 'Pîrî Reis ve Kitâb-ı Bahriye’nin Doğuşu (1521–1526)',
    period: '1522 Rodos Seferi & 1524 Mısır Yolculuğu',
    summary:
      'Amcası Kemal Reis’le gençliğinde Rodos sularını karış karış tanıyan Gelibolulu Pîrî Reis, 1521’de tamamladığı deniz kılavuzu Kitâb-ı Bahriye’nin ilk telifiyle 1522 Rodos Seferi donanmasında görev aldı. İki yıl sonra (1524 sonbaharı) Hain Ahmed Paşa isyanını bastırmaya giden Veziriâzam İbrahim Paşa’nın filosu fırtına yüzünden Rodos ve Marmaris’e sığınınca, Paşa Pîrî Reis’in harita defterini görerek eserin genişletilip Kanuni Sultan Süleyman’a sunulmasını istedi.',
    keyFact:
      '1526’da Sultan Süleyman’a takdim edilen genişletilmiş Kitâb-ı Bahriye, Marmaris Körfezi, Gökova, Bozburun, İstanköy ve Rodos su kaynakları ile demirleme yerlerini dünya haritacılık tarihinin en ayrıntılı kıyı atlasına dönüştürdü.',
  },
];

export const rodosPhilologySpotlight = {
  badge: 'TARİHÎ COĞRAFYA & MİMARİ TASHİH MERCEĞİ · RÛZNÂME VE SAHA ARKEOLOJİSİ',
  title: '«Kargasekmez = Sakar Geçidi», «1545 Hafsa Sultan Kervansarayı» ve «Ocak 1523 Çaydere–Ula Dönüşü»: Üç Kritik Saha Tashihi',
  eastLabel: 'BİRİNCİL METİN & KİTABE KAYDI',
  eastSource: 'Rodos Seferi Rûznâmesi (vr. 300a, 306a) & 952 h. [1545] Marmaris Kervansaray Kitabesi',
  eastText:
    'Rûznâme 25 Temmuz 1522’de «Kargasekmez nâm bir sa‘b dağ aşıldı» diyerek Gökova’ya inildiğini; 7 Ocak 1523 dönüşünde ise Marmaris’ten doğrudan «Ula kasabası» konağına çıkılıp Muğla–Çine–Aydın (Demirtaş Köprüsü)–Alaşehir hattının izlendiğini yazar. Marmaris Kalesi önündeki kervansaray kitabesi ise açıkça «li-sene isnâ ve hamsîn ve tis‘a-mie [952 / 1545]» tarihlidir.',
  westLabel: 'POPÜLER LİTERATÜRDEKİ YAYGIN KARIŞIKLIKLAR',
  westSource: 'Turistik Rehberler ve İkincil Derlemelerdeki Üç Anakronizm',
  westText:
    'Popüler yayınlarda sıklıkla (1) Kargasekmez’in yeri muğlak bırakılır, (2) Marmaris’teki 1545 tarihli Hafsa Sultan Kervansarayı ile 1789 tarihli Mengenelizâde İbrahim Ağa Camii birbirine karıştırılarak 1522’ye tarihlenir ve (3) Ocak 1523’te Kanuni’nin Köyceğiz–Dalaman üzerinden döndüğü ileri sürülür.',
  resolutionHtml:
    '<strong>Tarihî Coğrafya ve Saha Arkeolojisi Çözümü (Prof. Dr. Adnan Çevik, Prof. Dr. Mehmet Yaşar Ertaş, Dr. Ömür Koç):</strong> 2015–2022 saha araştırmaları üç noktayı kesinleştirmiştir: <strong>(1)</strong> <em>Rûznâme</em>’deki <em>Kargasekmez</em>, taş döşeli kaldırım yolları ve sarnıçlarıyla bugünkü <strong>Sakar Geçidi</strong>’dir; <strong>(2)</strong> 1522’de Marmaris’te kale tahkimatı ve Taşhan hattı kullanılmış, <strong>Hafsa Sultan Kervansarayı</strong> fetihten 23 yıl sonra (<strong>1545</strong>) inşa edilmiş, <strong>İbrahim Ağa Camii</strong> ise <strong>1789</strong>’da yapılmıştır; <strong>(3)</strong> Ocak 1523 kış dönüşünde Kanuni Köyceğiz’e sapmamış, dik Sakar yamacı yerine doğudaki <strong>Çaydere vadisinden Ula’ya</strong> çıkmıştır (Köyceğiz–Dalaman hattını kullanan, 1524 fırtınasında Marmaris’te karaya çıkan Sadrazam İbrahim Paşa’dır).',
};

export const rodosBalanceRows = [
  {
    dimension: 'Doğu Akdeniz Deniz Yolları ve Mısır Bağlantısı',
    crusadersVerdict: '213 YILLIK ÜSSÜN KAYBI',
    crusadersDetail:
      '1309’dan beri Doğu Akdeniz ticaret ve hac gemilerini denetleyen Saint-Jean Şövalyeleri, Anadolu sahilinin burnundaki son müstahkem adalarını ve Bodrum–İstanköy kalelerini tamamen yitirdi.',
    turksVerdict: 'KESİNTİSİZ İMPARATORLUK KORİDORU',
    turksDetail:
      'İstanbul–Çanakkale–Sakız–Rodos–İskenderiye deniz yolu tek bir iç su yoluna dönüştü; Mısır ve Suriye’nin mali-ticari entegrasyonu kalıcı güvenceye alındı.',
  },
  {
    dimension: 'Kuşatma Mühendisliği ve Lojistik Modeli',
    crusadersVerdict: 'MÜHENDİSLİK ZİRVESİ AMA İKMAL İFLASI',
    crusadersDetail:
      'Martinengo’nun karşı-lağım galerileri ve 8 Dil’in savunması 145 gün dayansa da Avrupa’dan deniz ikmali gelmeyince kapalı kale ekonomisi barutsuz kalarak çöktü.',
    turksVerdict: '«KANUNİ YOLU» KARA–DENİZ SENTEZİ',
    turksDetail:
      '1480’deki salt deniz kuşatması hatası tekrarlanmadı; Çine–Bozüyük–Muğla–Sakar–Marmaris kara koridoruyla 700 gemilik donanma kış ortasında dahi beslenerek modern amfibi kuşatma modeli kuruldu.',
  },
  {
    dimension: 'Teslim Hukuku ve Sivil Ahalinin Statüsü',
    crusadersVerdict: 'TARİKAT ÇEKİRDEĞİNİN KURTULUŞU',
    crusadersDetail:
      '20 Aralık 1522 ahidnâmesi sayesinde tarikat yok olmaktan kurtuldu; silahları, arşivi ve kutsal emanetleriyle çekilip 1530’da Malta’da yeniden örgütlendi (ve 1565’te Osmanlı’yı durdurdu).',
    turksVerdict: 'SÖZLEŞMELİ FETHİN SİYASİ KAZANCI',
    turksDetail:
      'Son sokak savaşının yıkımı önlendi, Bodrum ve İstanköy kan dökülmeden teslim alındı; 5 yıllık vergi ve devşirme muafiyetiyle Rodos’un Rum ve Yahudi liman nüfusu yerinde tutuldu.',
  },
  {
    dimension: 'Batı Anadolu (Menteşe) Mekânsal ve Kültürel Mirası',
    crusadersVerdict: 'ANADOLU KIYISINDAN TASFİYE',
    crusadersDetail:
      '1402 Ankara Savaşı sonrası Halikarnassos’ta kurulan Bodrum St. Peter Kalesi’nin 5 Ocak 1523’te teslimiyle Batı Anadolu anakarasındaki son Haçlı sığınağı kapandı.',
    turksVerdict: 'KALICI MENZİL VE İMAR AĞI',
    turksDetail:
      'Bozüyük Hanı ve Camii, Sakar taş kaldırımları, kubbeli sarnıçlar, Taşhan, Marmaris Kalesi ve 1545 Hafsa Sultan Kervansarayı ile Muğla coğrafyasında 500 yıllık somut bir kültür rotası oluştu.',
  },
];

export const rodosPrimarySources = [
  {
    name: 'Rodos Seferi Rûznâmesi (Feridun Bey · Münşeâtü’s-Selâtîn & Nuruosmaniye 4317)',
    side: 'Osmanlı Resmî Ordu Günlüğü (Haziran 1522 – Ocak 1523)',
    desc: '233 günlük seferin her konağını, Gökbel ve Kargasekmez (Sakar) geçişlerini, 28 Temmuz Rodos’a geçişi, lağım ve yürüyüşleri, 20 Aralık ahidnâmesini, 30 kalafatçı yardımını ve Ocak 1523 Ula–Aydın–Alaşehir dönüşünü günü gününe kaydeden temel birincil belge (Feridun Bey, c. I, s. 529–540; Nuruosmaniye nr. 4317, vr. 299b–306b; Viyana ÖNB Cod. Mixt. 327; nşr. Erdoğru 2004; nşr. Ertaş & Kılıçaslan 2017).',
  },
  {
    name: 'Tabîb Ramazan (er-Risâletü’l-Fethiyyetü’r-Rodosiyyetü’s-Süleymâniyye / Tevârîh-i Rodos)',
    side: 'Osmanlı Görgü Tanığı Saray Hekimi (1523)',
    desc: 'Sefere bizzat katılan saray hekimi Ramazan b. Îsâ’nın fetihten hemen sonra 10 ayda tamamladığı eser (Paris BnF Arabe nr. 1622, nşr. Necati Avcı 1993; Türkçe tercüme/telif nüshası: Kitâb-ı Tevârîh-i Rodos, haz. Dikmen Oral 2014). Dik açılı havan/humbara atışlarını, şövalyelerin çanlı gözcü sistemini ve fetih sonrası cizye-örfî vergi muafiyetini ayrıntıyla belgeler.',
  },
  {
    name: 'Celâlzâde Mustafa Çelebi (Tabakâtü’l-Memâlik ve Derecâtü’l-Mesâlik / Fetihnâme-i Rodos)',
    side: 'Osmanlı Görgü Tanığı Divan Tezkirecisi / Koca Nişancı',
    desc: 'Sefer sırasında Pîrî Mehmed Paşa’nın divan kâtibi/tezkirecisi olarak ordugâhta bulunan Celâlzâde’nin (nşr. Petra Kappert, Wiesbaden 1981; haz. Funda Demirtaş 2009) devlet aklını, Divan müzakerelerini, kışlama kararını ve Rodos–İstanköy sancak teşkilatlanmasını aktaran ana kroniği.',
  },
  {
    name: 'Pîrî Reis (Kitâb-ı Bahriye · 1521 ve 1526 Telifleri)',
    side: 'Osmanlı Denizci ve Haritacı Görgü Tanığı',
    desc: '1522 Rodos donanmasında bizzat görev alan Pîrî Reis’in (Süleymaniye Ktp. Ayasofya nr. 2612; tıpkıbasım TTK 1935; nşr. E. Z. Ökte 1988) Marmaris Körfezi, Gökova, Bozburun, Sömbeki, İstanköy ve Rodos liman-su kaynaklarını haritalandıran denizcilik başyapıtı.',
  },
  {
    name: 'Jacques de Bourbon (La grande et merveilleuse et trèscruelle oppugnation de la noble cité de Rhodes)',
    side: 'Hospitalier Şövalyesi Görgü Tanığı (Paris, Mayıs/Aralık 1525 & Ekim 1527)',
    desc: 'Kuşatma boyunca surlarda çarpışan ve 24 Eylül’de İspanya burcunda yaralanan Fransız şövalye-komutanın günlüğü. 8 Dil burç savunmasını, Martinengo’nun karşı-lağım galerilerini, André d’Amaral davasını ve 26–29 Aralık Kanuni–Villiers de l’Isle-Adam görüşmelerini dakika dakika aktarır.',
  },
  {
    name: 'Jacobus Fontanus (De Bello Rhodio libri tres)',
    side: 'Rodos Temyiz Hâkimi Görgü Tanığı (Roma, Şubat 1524 & Haguenau 1527)',
    desc: 'Brugge kökenli Rodos yüksek yargıcı Jacques de Fontaine’in tahliyeden hemen sonra Roma’da Papa VII. Clemens’e ithafen yayımladığı üç kitaplık Latince eser; kuşatmanın Avrupa’da yankılanan ilk basılı birincil kaynağı ve sivil Rum-Latin ahali ile şövalye divanı arasındaki tartışmaların ana tanığı.',
  },
  {
    name: 'Evliya Çelebi (Seyahatnâme, Cilt IX) & Menteşe Kitabe/Tahrir Kayıtları',
    side: 'XVII. Yüzyıl Saha Gözlemi & XVI. Yüzyıl Arşiv Defterleri',
    desc: '1530 tarihli 166 Numaralı Muhâsebe-i Vilâyet-i Anadolu (Menteşe) Defteri, 952 h. / 1545 tarihli Marmaris Hafsa Sultan Kervansarayı kitabesi ve Evliya Çelebi’nin (c. IX, YKY 2005, s. 108, 135) Bozüyük Pınarbaşı hafta pazarı fermanı ile Marmaris menzil yapılarına dair yerinde gözlemleri.',
  },
];

export const rodosModernRefsHtml =
  '<strong>Çağdaş Araştırmalar ve Saha Projeleri:</strong> Adnan Çevik (Akademik Yürütücü, <em>Kanuni Yolu Projesi</em>, Muğla Valiliği / MSKÜ / GEKA, 2015–2016; <em>“Kanuni’nin Rodos Seferi Güzergâhı ve Muğla Menzilleri”</em>, <em>Rodos ve Onikiada’da Türk Varlığının 500. Yılı Sempozyumu</em>, MSKÜ, 22–23 Aralık 2022, s. 10–11), Mehmet Yaşar Ertaş &amp; Hacer Kılıçaslan (<em>“Rodos’un Fetih Günlüğü: Kanuni Sultan Süleyman’ın Rodos Seferi Rûznâmesi”</em>, <em>Akademik İncelemeler Dergisi</em>, 12/1, 2017, s. 1–36), Mehmet Akif Erdoğru (<em>“Kanuni Sultan Süleyman’ın Rodos Seferi Ruznâmesi”</em>, <em>Tarih İncelemeleri Dergisi</em>, XIX/1, 2004, s. 55–71), Ömür Koç (<em>“Kanuni Sultan Süleyman’ın Rodos Seferi’nin Menteşe Sancağı Menzillerini Konu Alan Minyatürler”</em>, <em>İdil</em>, 70, 2020, s. 811–828), Bilal Söğüt &amp; Kadir Pektaş (<em>Kanuni Yolu Projesi Arkeoloji ve Sanat Tarihi Saha Tespiti</em>, 2015–2016), Şerafettin Turan (<em>“Rodos’un Zaptından Malta Muhasarasına”</em>, <em>Kanunî Armağanı</em>, TTK Yay., Ankara, 1970, s. 47–117; TDV İA <em>“Rodos”</em>, c. 35, 2008, s. 154–157), İsmail Hakkı Uzunçarşılı (<em>Osmanlı Tarihi</em>, c. II, TTK, 1983, s. 313–316), Feridun M. Emecen (TDV İA <em>“Süleyman I”</em>, c. 38, 2010), İdris Bostan (<em>Beylikten İmparatorluğa Osmanlı Denizciliği</em>, Kitap Yay., 2006; TDV İA <em>“Pîrî Reis”</em>, c. 34), Nicolas Vatin (<em>L’Ordre de Saint-Jean-de-Jérusalem, l’Empire ottoman et la Méditerranée orientale entre les deux sièges de Rhodes, 1480–1522</em>, Peeters, Paris-Louvain, 1994; <em>Rodos Şövalyeleri ve Osmanlılar</em>, çev. Tülin Altınova, Tarih Vakfı Yurt Yay., 2004), Kenneth M. Setton (<em>The Papacy and the Levant (1204–1571)</em>, vol. III, Philadelphia, 1984, s. 198–228), Gábor Ágoston (<em>Guns for the Sultan: Military Power and the Weapons Industry in the Ottoman Empire</em>, Cambridge University Press, 2005), Rhoads Murphey (<em>Ottoman Warfare, 1500–1700</em>, 1999) ve Eric Brockman (<em>The Two Sieges of Rhodes: 1480–1522</em>, London, 1969).';
