import { withBase } from '../../utils/paths';

export interface EnDossierMeta {
  id: string;
  number: string;
  slug: string;
  trSlug: string;
  enStatus: 'live' | 'turkish-only';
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

export const enDossiers: EnDossierMeta[] = [
  {
    id: 'didgori-1121',
    number: 'DOSSIER 05',
    slug: withBase('/en/dossiers/didgori-1121/'),
    trSlug: withBase('/dosyalar/didgori-1121/'),
    enStatus: 'live',
    period: '1089 – 1125 (12 August 1121 Battle of Didgori · 1122 Capture of Tbilisi)',
    geography: 'Kutaisi (Gelati) · Dariali Pass · Manglisi · Didgori (Nichbisi) · Dighomi · Tbilisi · Ani',
    readingTime: '18 min interactive documentary',
    title: 'Coalition in the Gorge and the Kipchak Gambit: David IV, the 1121 Victory of Didgori, and 1122 Tbilisi',
    subtitle:
      'How King David IV the Builder forged an army of 40,000 elite Kipchak warriors from the North Caucasus, routed Najm al-Din Ilghazi’s coalition at Didgori (“Miraculous Victory”) on 12 August 1121, and enacted the Tbilisi Charter for Muslim citizens after capturing Tbilisi the following year (1122).',
    hookQuestion:
      'How do Classical Georgian, Classical Arabic, Armenian, and Latin chronicles diverge over the morning of 12 August 1121 — where Christian accounts saw St. George scattering a host “like the sand of the sea,” while Ibn al-Athir recorded 200 Kipchak horsemen triggering a fatal bottleneck stampede?',
    witnessSources: [
      'Kartlis Tskhovreba (Life of David IV)',
      'Ibn al-Athir (al-Kamil fi’l-Ta’rikh)',
      'Ibn al-Azraq (Ta’rikh Mayyafariqin)',
      'Matthew of Edessa',
      'Walter the Chancellor (Bella Antiochena)',
      'Vardan Areveltsi',
    ],
    sceneCount: 6,
    academicAdvisor: {
      badge: 'ACADEMIC COLLABORATION',
      roleLabel: 'Academic Advisory & Direct Classical Georgian Source Translation',
      name: 'Assoc. Prof. Dr. Ayşe Beyza Ercan',
      affiliation: 'Ardahan University · Department of Medieval History',
    },
  },
  {
    id: 'konstantinopolis-1204',
    number: 'DOSSIER 04',
    slug: withBase('/dosyalar/konstantinopolis-1204/'),
    trSlug: withBase('/dosyalar/konstantinopolis-1204/'),
    enStatus: 'turkish-only',
    period: '1201 – 1261 (Focus: 12 – 15 April 1204)',
    geography: 'Venice · Zara · Corfu · Constantinople (Golden Horn) · Nicaea · Trebizond · Antalya · Sinop',
    readingTime: 'Interactive Turkish Edition Live · English Edition Planned',
    title: 'The Diverted Crusade: The 1204 Sack of Constantinople and the Fourth Crusade',
    subtitle:
      'From the 1201 Venetian transport contract and the 1202 siege of Zara to the three-day sack of Constantinople (12–15 April 1204): Niketas Choniates’s comparison with Saladin’s 1187 entry into Jerusalem, Queen Tamar’s Trebizond intervention, and the maritime rise of Seljuk Anatolia.',
    hookQuestion:
      'How did a Crusade launched to recover Jerusalem end up sacking the greatest Christian capital on earth — a rupture that led Pope Innocent III himself to lament that the Greeks now detested the Latins worse than dogs?',
    witnessSources: [
      'Geoffroi de Villehardouin',
      'Niketas Choniates (Historia & De Signis)',
      'Robert of Clari',
      'Pope Innocent III (Regesta)',
      'Kartlis Tskhovreba',
      'Gunther of Pairis',
      'George Akropolites',
      'Ibn Bibi & Ibn al-Athir',
    ],
    sceneCount: 6,
  },
  {
    id: 'malazgirt-1071',
    number: 'DOSSIER 03',
    slug: withBase('/dosyalar/malazgirt-1071/'),
    trSlug: withBase('/dosyalar/malazgirt-1071/'),
    enStatus: 'turkish-only',
    period: '1048 – 1081 (Focus: 26 August 1071)',
    geography: 'Akhalkalaki · Ani · Aleppo · Mosul · Khoy · Erzurum · Ahlat · Manzikert (Süphan Plateau) · Nicaea',
    readingTime: 'Interactive Turkish Edition Live · English Edition Planned',
    title: 'Two Empires at the Gate of Anatolia: The 1071 Battle of Manzikert',
    subtitle:
      'From the 1064 capture of Ani to the 1071 Süphan volcanic plateau: contrasting the battlefield eyewitness account of Byzantine judge Michael Attaleiates with Islamic chronicles and 2020–2026 battlefield archaeology and GIS findings.',
    hookQuestion:
      'Where do the eyewitness observations of Byzantine high judge Michael Attaleiates converge with — and diverge from — Islamic chroniclers’ accounts of Emperor Romanos IV’s captivity in Sultan Alp Arslan’s tent?',
    witnessSources: [
      'Michael Attaleiates (Historia)',
      'Nikephoros Bryennios',
      'Sibt Ibn al-Jawzi',
      'Ibn al-Athir',
      'Ibn al-Azraq',
      'Matthew of Edessa',
      'Aristakes Lastivertsi',
      'Kartlis Tskhovreba',
    ],
    sceneCount: 6,
  },
  {
    id: 'hittin-1187',
    number: 'DOSSIER 02',
    slug: withBase('/dosyalar/hittin-1187/'),
    trSlug: withBase('/dosyalar/hittin-1187/'),
    enStatus: 'turkish-only',
    period: '1144 – 1192 (Focus: May – October 1187)',
    geography: 'Edessa · Cairo · Damascus · Mosul · Saffuriya · Tiberias (Hattin) · Jerusalem · Acre · Jaffa',
    readingTime: 'Interactive Turkish Edition Live · English Edition Planned',
    title: 'Thirst, Fire, and Diplomacy: The 1187 Battle of Hattin and the Recovery of Jerusalem',
    subtitle:
      'The hydrological trap on the dry plateau of Hattin, the collapse of the royal red tent, the stark contrast between the 1099 sack and the 2 October 1187 negotiated aman surrender of Jerusalem, and the Third Crusade balance sheet.',
    hookQuestion:
      'How did eyewitnesses on opposite sides record the scorching night at Hattin — where one chronicle wrote that “more blood than water was spilled” — and the ransom surrender of Jerusalem eighty-eight years after 1099?',
    witnessSources: [
      'Baha al-Din Ibn Shaddad',
      'Imad al-Din al-Isfahani',
      'Ibn al-Athir & al-Qadi al-Fadil',
      'William of Tyre & Eracles',
      'Libellus de Expugnatione',
      'Roger of Howden & Genoese Letters',
      'Audita tremendi',
      'Michael the Syrian & Choniates',
    ],
    sceneCount: 6,
  },
  {
    id: 'antakya-1098',
    number: 'DOSSIER 01',
    slug: withBase('/dosyalar/antakya-1098/'),
    trSlug: withBase('/dosyalar/antakya-1098/'),
    enStatus: 'turkish-only',
    period: '1071 – 1291 (Focus: June 1098)',
    geography: 'Clermont · Nicaea · Cilicia (Adana) · Edessa · Antioch · Jerusalem',
    readingTime: 'Interactive Turkish Edition Live · English Edition Planned',
    title: 'When the Besiegers Were Besieged: Antioch 1098, Kerbogha, and the First Crusade',
    subtitle:
      'Why Europe marched east, how Atabeg Kerbogha’s vast Seljuk-Arab coalition collapsed before Antioch’s Bridge Gate without a concerted clash, and how two centuries of Crusading outcomes weigh on a cross-source scale.',
    hookQuestion:
      'How did Islamic chronicles diagnose as political boycott and command failure the exact morning of 28 June 1098 that starving Latin soldiers recorded as a miraculous charge of white-mounted saints?',
    witnessSources: [
      'Gesta Francorum',
      'Ibn al-Athir (al-Kamil fi’l-Ta’rikh)',
      'Ibn al-Adim (Zubdat al-Halab)',
      'Ibn al-Qalanisi',
      'Fulcher of Chartres',
      'Matthew of Edessa',
      'Michael the Syrian',
      'Cairo Geniza Letters',
    ],
    sceneCount: 6,
  },
];
