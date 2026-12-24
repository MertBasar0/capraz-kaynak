import { withBase } from '../utils/paths';

export interface DossierMeta {
  id: string;
  number: string;
  slug: string;
  status: 'yayinda' | 'hazirlaniyor';
  period: string;
  geography: string;
  readingTime: string;
  title: string;
  subtitle: string;
  hookQuestion: string;
  witnessSources: string[];
  sceneCount: number;
  academicAdvisor?: {
    badge: string;
    roleLabel: string;
    name: string;
    affiliation: string;
  };
}

export const dossiers: DossierMeta[] = [
  {
    id: 'antakya-1098',
    number: 'DOSYA 01',
    slug: withBase('/dosyalar/antakya-1098/'),
    status: 'yayinda',
    period: '1071 – 1291 (Merkez: Haziran 1098)',
    geography: 'Clermont · İznik · Çukurova (Adana) · Urfa · Antakya · Kudüs',
    readingTime: '14 dk etkileşimli deneyim',
    title: 'Kuşatanların Kuşatıldığı Gün: Antakya 1098 ve Kürboğa',
    subtitle:
      'Avrupa neden birleşip Anadolu’ya yürüdü, Musul Atabeyi Kürboğa’nın dev koalisyon ordusu tek kılıç vurulmadan nasıl dağıldı ve 200 yıllık Haçlı Seferleri terazisinde gerçekte kim kazandı?',
    hookQuestion:
      'Açlıktan kırılan bir Haçlı ordusunun "dağdan beyaz atlı azizler indi" diye yazdığı sabahı, karşı cephedeki İslam vekâyinâmeleri nasıl kaydetti?',
    witnessSources: [
      'Gesta Francorum',
      "İbnü'l-Esîr (el-Kâmil fi't-Târîh)",
      "İbnü'l-Adîm (Zübdetü'l-Haleb)",
      "İbnü'l-Kalânisî",
      'Chartreslı Fulcherius',
      'Urfalı Mateos',
      'Süryani Mihail',
      'Kahire Genizası',
    ],
    sceneCount: 6,
  },
  {
    id: 'hittin-1187',
    number: 'DOSYA 02',
    slug: withBase('/dosyalar/hittin-1187/'),
    status: 'yayinda',
    period: '1144 – 1192 (Merkez: Mayıs – Ekim 1187)',
    geography: 'Urfa · Kahire · Şam · Musul · Saffûriye · Taberiye (Hıttîn) · Kudüs · Göksu · Akka · Yafa',
    readingTime: '16 dk etkileşimli deneyim',
    title: 'Susuzluk, Ateş ve Diplomasi: 1187 Hıttîn ve Kudüs’ün Geri Alınışı',
    subtitle:
      '1098’de dağılan koalisyondan 1186 tek komutasına uzanan stratejik kıskaç, saha hidrolojisiyle Hıttîn tuzağı, 2 Ekim 1187 Kudüs emân teslimi ve III. Haçlı Seferi bilançosu.',
    hookQuestion:
      '1098’de Antakya önünde emîrlerin birbirine düşmesiyle açılan Kudüs yolu, 89 yıl sonra nasıl kapandı? Bir cephenin «Şeytan yalan söyledi!» diyerek kırmızı kraliyet çadırının devrilişini izlediği, karşı cephenin «o gece orada sudan çok kan döküldü» diye yazdığı Hıttîn’i ve 1099 katliamıyla taban tabana zıt 1187 Kudüs teslimini iki tarafın görgü tanıkları nasıl kaydetti?',
    witnessSources: [
      'Bahâeddin İbn Şeddâd',
      'İmâdüddin el-İsfahânî',
      "İbnü'l-Esîr & Kâdî el-Fâzıl",
      'Surlu William & Estoire d’Eracles',
      'Libellus (Görgü Tanığı)',
      'Roger of Howden · Ceneviz & Terricus Mektupları',
      'Audita tremendi & Patrik Heraklius',
      'Süryani Mihail & Niketas Khoniates',
      'Itinerarium Peregrinorum',
    ],
    sceneCount: 6,
  },
  {
    id: 'malazgirt-1071',
    number: 'DOSYA 03',
    slug: withBase('/dosyalar/malazgirt-1071/'),
    status: 'yayinda',
    period: '1048 – 1081 (1054 Kuşatma · 26 Ağustos 1071 Malazgirt)',
    geography: 'Malazgirt (Süphan Platosu) · Ani · Halep · Musul · Hoy · Erzurum · Ahlat · İznik',
    readingTime: '18 dk etkileşimli deneyim',
    title: 'Anadolu Kapısında İki İmparatorluk: 1071 Malazgirt Muharebesi',
    subtitle:
      '1054 Tuğrul Bey Malazgirt Kuşatması ve 1064 Ani’den 1071 Süphan Volkanik Platosu’na (Selekutlu–Afşin–Gülkoru–Seyrantepe) uzanan stratejik satranç: 2020–2026 savaş alanı arkeolojisi haritaları, saha buluntuları ve 1. kuşak tanıklar ışığında muharebenin anatomisi.',
    hookQuestion:
      'Savaş meydanında bizzat bulunan Bizans yüksek yargıcı Mihail Attaleiates ve sol kanat komutanının torunu Genç Nikephoros Bryennios’un kayıtları, çağdaş Bağdat divan belgeleri ve 2020–2026 savaş alanı arkeolojisiyle nasıl örtüşüyor?',
    witnessSources: [
      'Mihail Attaleiates (1. Kuşak)',
      'Genç Nikephoros Bryennios (1. Kuşak)',
      'Mihail Psellos (1. Kuşak)',
      'Aristakes Lastivertsi (1054 & 1071)',
      "Ğarsü'n-Ni'me Çekirdeği (Sümer & Sevim)",
      'İoannes Skylitzes (1054 & 1071)',
      'Kartlis Tskhovreba',
      "İbnü'l-Kalânisî & İbnü'l-Ezrak",
    ],
    sceneCount: 6,
    academicAdvisor: {
      badge: 'AKADEMİK İŞ BİRLİĞİ',
      roleLabel: 'Akademik Danışmanlık & Savaş Alanı Arkeolojisi Katkısı',
      name: 'Prof. Dr. Adnan Çevik',
      affiliation: 'Muğla Sıtkı Koçman Üniversitesi · Malazgirt Savaş Alanı Arkeolojisi Projesi',
    },
  },
  {
    id: 'konstantinopolis-1204',
    number: 'DOSYA 04',
    slug: withBase('/dosyalar/konstantinopolis-1204/'),
    status: 'yayinda',
    period: '1201 – 1261 (Merkez: 12 – 15 Nisan 1204)',
    geography: 'Venedik · Zara · Korfu · Konstantinopolis (Haliç) · İznik · Trabzon · Antalya · Sinop',
    readingTime: '18 dk etkileşimli deneyim',
    title: 'Hedef Şaşıran Sefer: 1204 Konstantinopolis Yağması ve IV. Haçlı Seferi',
    subtitle:
      '1201 Venedik borç sözleşmesi ve 1202 Zara kuşatmasından 12–15 Nisan 1204 Konstantinopolis yağmasına: Ayasofya’nın talanı, Niketas Khoniates’in «1187 Selahaddin» karşılaştırması ve parçalanan imparatorluktan doğan İznik, Trabzon (Kraliçe Tamar) ile Türkiye Selçuklu deniz gücü.',
    hookQuestion:
      'Kudüs’ü kurtarmak için yola çıkan Haçlı ordusu nasıl dünyanın en büyük Hristiyan başkentini yağmaladı; bizzat Papa III. Innocentius’un «Yunanlılar artık Latinlerden köpeklerden beter tiksiniyor» diye yazdığı bu kırılmayı Doğu Roma, Fransız ve Gürcü kronikleri nasıl kaydetti?',
    witnessSources: [
      'Geoffroi de Villehardouin',
      'Niketas Khoniates (Historia & De Signis)',
      "Clari'li Robert",
      'Papa III. Innocentius (Regesta)',
      'Kartlis Tskhovreba (Anonim Gürcü Kroniği)',
      'Gunther von Pairis',
      'Georgios Akropolites',
      'İbn Bîbî & İbnü’l-Esîr',
    ],
    sceneCount: 6,
  },
  {
    id: 'didgori-1121',
    number: 'DOSYA 05',
    slug: withBase('/dosyalar/didgori-1121/'),
    status: 'yayinda',
    period: '1089 – 1125 (12 Ağustos 1121 Didgori Zaferi · 1122 Tiflis’in Ele Geçirilmesi)',
    geography: 'Kutaisi (Gelati) · Daryal Geçidi · Manglisi · Didgori (Niçbisi) · Digomi · Tiflis · Ani',
    readingTime: '18 dk etkileşimli deneyim',
    title: 'Dar Boğazda Koalisyon ve Kıpçak Hamlesi: IV. David, 1121 Didgori Zaferi ve 1122 Tiflis',
    subtitle:
      'Gürcistan Kralı Kurucu IV. David’in Kuzey Kafkasya’dan yerleştirilen Kıpçak ailelerinden 40.000 seçkin savaşçıdan oluşan bir ordu kurması, 12 Ağustos 1121’de Necmeddin İlgazi koalisyonuna karşı kazanılan Didgori Zaferi («Mucizevi Zafer») ve ertesi yıl (1122) Tiflis’in ele geçirilerek Tiflis Ahitnamesi’nin yürürlüğe konulması.',
    hookQuestion:
      'Hristiyan kroniklerinin «denizin kumu gibi kalabalık orduyu Aziz Giorgi dağıttı» diye yazdığı, İbnü’l-Esîr’in ise «eman diler gibi yaklaşan 200 Kıpçak süvarisi safları bozdu» diye kaydettiği 12 Ağustos 1121 sabahını Klasik Gürcüce, Arapça, Ermenice ve Latince kaynaklar nasıl anlatıyor?',
    witnessSources: [
      'Kartlis Tskhovreba (Daviti’nin Tarihçisi)',
      "İbnü'l-Esîr (el-Kâmil fi't-Târîh)",
      "İbnü'l-Ezrak (Târîhu Meyyâfârikîn)",
      'Urfalı Mateos',
      'Şansölye Walter (Bella Antiochena)',
      'Müverrih Vardan',
    ],
    sceneCount: 6,
    academicAdvisor: {
      badge: 'AKADEMİK İŞ BİRLİĞİ',
      roleLabel: 'Akademik Danışmanlık & Özgün Gürcüce Kaynak Çevirisi',
      name: 'Doç. Dr. Ayşe Beyza Ercan',
      affiliation: 'Ardahan Üniversitesi · Orta Çağ Tarihi Anabilim Dalı',
    },
  },
];
