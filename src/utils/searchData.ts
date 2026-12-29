import { withBase } from './paths';
import { dossiers } from '../data/catalog';
import {
  mapSteps as antakyaMapSteps,
  propagandaCases as antakyaPropagandaCases,
  verifiedViolenceFacts as antakyaVerifiedFacts,
  armySegments as antakyaArmySegments,
  berkyarukReasons,
  actorFates as antakyaActorFates,
  otherFronts as antakyaFronts,
  primarySourcesGuide as antakyaPrimarySources,
} from '../data/antakya1098';
import {
  hittinMapSteps,
  hittinPropagandaCases,
  hittinVerifiedFacts,
  saladinCommanderProfile,
  saladinUnificationReasons,
  hittinArmySegments,
  hittinChronicleStages,
  hittinActorFates,
  thirdCrusadeFronts,
  jaffaPhilologySpotlight,
  hittinPrimarySources,
  hittinModernRefsHtml,
} from '../data/hittin1187';
import {
  malazgirtMapSteps,
  malazgirtPropagandaCases,
  malazgirtVerifiedFacts,
  alpArslanCommanderProfile,
  malazgirtStrategicReasons,
  malazgirtArmySegments,
  malazgirtChronicleStages,
  malazgirtActorFates,
  post1071Fronts,
  malazgirtPhilologySpotlight,
  malazgirtPrimarySources,
  malazgirtModernRefsHtml,
} from '../data/malazgirt1071';
import {
  konstantinopolisMapSteps,
  konstantinopolisPropagandaCases,
  konstantinopolisVerifiedFacts,
  dandoloCommanderProfile,
  konstantinopolisStrategicReasons,
  konstantinopolisArmySegments,
  konstantinopolisChronicleStages,
  konstantinopolisActorFates,
  post1204Fronts,
  konstantinopolisPhilologySpotlight,
  konstantinopolisPrimarySources,
  konstantinopolisModernRefsHtml,
} from '../data/konstantinopolis1204';
import {
  didgoriMapSteps,
  didgoriPropagandaCases,
  didgoriVerifiedFacts,
  davidCommanderProfile,
  didgoriStrategicReasons,
  didgoriArmySegments,
  didgoriChronicleStages,
  didgoriActorFates,
  post1121Fronts,
  didgoriPhilologySpotlight,
  didgoriPrimarySources,
  didgoriModernRefsHtml,
} from '../data/didgori1121';

export interface SearchActivateAction {
  frontTabId?: string;
  openSources?: boolean;
  lensId?: string;
  lensMode?: 'claim' | 'critique';
  fateIndex?: number;
  flipFate?: boolean;
}

export interface SearchEntry {
  id: string;
  dossierBadge: string;
  dossierTitle: string;
  category: string;
  title: string;
  snippet: string;
  keywords: string;
  href: string;
  targetId?: string;
  activate?: SearchActivateAction;
}

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function truncateText(text: string, maxLen = 210): string {
  const clean = stripHtml(text);
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${sliced.slice(0, lastSpace > 120 ? lastSpace : maxLen)}…`;
}

const antakyaModernRefsText =
  'Ebru Altan Antakya Haçlı Prinkepsliği Tarihi Kuruluş Devri Aydın Usta Haçlı Seferlerinde Kuşatma Çıkarların Gölgesinde Haçlı Seferleri Elif Ünal Doğu Akdeniz Şehirleri Işın Demirkent Haçlı Seferleri Urfa Haçlı Kontluğu Tarihi Abdülkerim Özaydın Sultan Berkyaruk Devri Selçuklu Tarihi Kürboğa Ali Sevim Suriye ve Filistin Selçukluları Tarihi Claude Cahen Osmanlılardan Önce Anadolu Carole Hillenbrand John France Jonathan Riley-Smith Thomas Asbridge Peter Frankopan';

export function buildSearchIndex(): SearchEntry[] {
  const entries: SearchEntry[] = [];

  const homeHref = withBase('/');
  const antakyaHref = withBase('/dosyalar/antakya-1098/');
  const hittinHref = withBase('/dosyalar/hittin-1187/');
  const malazgirtHref = withBase('/dosyalar/malazgirt-1071/');
  const konstantinopolisHref = withBase('/dosyalar/konstantinopolis-1204/');
  const didgoriHref = withBase('/dosyalar/didgori-1121/');
  const methodHref = withBase('/metodoloji/');

  // 1. Katalog Dosya Kartları (Yayında + Hazırlanan Dosyalar)
  for (const d of dossiers) {
    const isLive = d.status === 'yayinda';
    const advisorText = d.academicAdvisor
      ? `${d.academicAdvisor.name} ${d.academicAdvisor.affiliation} ${d.academicAdvisor.roleLabel}`
      : '';
    entries.push({
      id: `dossier-${d.id}`,
      dossierBadge: d.number,
      dossierTitle: d.title,
      category: isLive ? 'Tam Etkileşimli Dosya' : 'Planlanan Dosya (Katalog)',
      title: `${d.number}: ${d.title}`,
      snippet: truncateText(`${d.period} · ${d.subtitle}`),
      keywords: [
        d.number,
        d.title,
        d.subtitle,
        d.period,
        d.geography,
        d.hookQuestion,
        d.witnessSources.join(' '),
        advisorText,
      ].join(' '),
      href: isLive ? d.slug : `${homeHref}#dosyalar`,
      targetId: isLive ? undefined : 'dosyalar',
    });
  }

  // 2B. Özel Öne Çıkan Tarihsel Olay & Saha Arkeolojisi Kayıtları (1054 Malazgirt Kuşatması & 2020–2026 Saha Arkeolojisi)
  entries.push({
    id: 'malazgirt-1054-siege-tugrul',
    dossierBadge: 'DOSYA 03',
    dossierTitle: '1071 Malazgirt',
    category: 'Sahne 01A · 1054 Ön Tarihçe',
    title: '1054 Tuğrul Bey Malazgirt Kuşatması — Basileios Apokapes ve Bitlis Baban Mancınığı',
    snippet:
      '1071’den 17 yıl önce Sultan Tuğrul Bey’in Malazgirt Kalesi’ni 30 gün kuşatması, Basileios Apokapes’in siyah bazalt sur savunması ve Aristakes Lastivertsi ile İoannes Skylitzes’in çağdaş kayıtları.',
    keywords:
      '1054 Malazgirt Kuşatması Tuğrul Bey Basileios Apokapes Aristakes Lastivertsi İoannes Skylitzes baban mancınık Bitlis Frank gönüllü bazalt sur',
    href: `${malazgirtHref}#step-1a-caucasus-ani`,
    targetId: 'step-1a-caucasus-ani',
  });

  entries.push({
    id: 'malazgirt-archaeology-2026',
    dossierBadge: 'DOSYA 03',
    dossierTitle: '1071 Malazgirt',
    category: 'Sahne 05B · Savaş Alanı Arkeolojisi (2020–2026)',
    title: 'Malazgirt Savaş Alanı Arkeolojisi Arşivi — Prof. Dr. Adnan Çevik (2020–2026)',
    snippet:
      'Kabartmalı ortofoto, karelaj haritası, Sahte Ricat ve Kurt Kapanı 2026 haritaları, 26 tip ok temreni, balista okları, Selçuklu süs zihgiri, IV. Romanos kurşun mühürleri ve altın/bronz sikkeleri, 2026 Çivi Düzü Gazneli Mesud sikkeleri ve 30 kalibre C-14 özeti.',
    keywords:
      'Adnan Çevik Malazgirt Savaş Alanı Arkeolojisi Kütahya 2026 kabartmalı ortofoto karelaj Sabun Tepe 1645 Ziyaret Tepe 1790 Seyrantepe 1828 Çamur Tepe 1854 Selekutlu Sarıdavut Çivi Düzü Gezo Düzü Günbeli altın sikke kurşun mühür balista ok temreni zihgir Gazneli Mesud C-14 Afşin Faruk Sümer Ali Sevim Genç Nikephoros Bryennios Taranges Hemedan 1070 İmâdüddin el-İsfahânî el-Bündârî 15.000 Türk atlısı Kürt Arap Deylem gönüllü Kız Köprüsü',
    href: `${malazgirtHref}#sahne-arkeoloji`,
    targetId: 'sahne-arkeoloji',
  });

  // 2. Özel Öne Çıkan Tarihsel Savaş & Kavram Kayıtları (Örn. 1074 Partskhisi Muharebesi)
  entries.push({
    id: 'malazgirt-1074-partskhisi-battle',
    dossierBadge: 'DOSYA 03',
    dossierTitle: '1071 Malazgirt & Kafkasya',
    category: 'Sahne 06 · Kafkasya & Melikşah Dönemi',
    title: '1074 Partskhisi Muharebesi (ფარცხისის ბრძოლა) — Melikşah Dönemi Gürcistan Savaşı',
    snippet:
      'Sultan Melikşah’ın Gence–Arran valisi Emîr Savtegin (Gürcüce kaynakta სარანგი / Sarangi) ile Gürcistan Kralı II. Giorgi ve Kaheti Kralı I. Ağsartan arasında Aşağı Kartli / Algeti Vadisi’nde («ფარცხისს ქუემოთ») yapılan çarpışma ve ardından başlayan 1080 Didi Turkoba («Büyük Türk İstilası») süreci.',
    keywords:
      '1074 Partskhisi Muharebesi Partshisi Parçhisi ფარცხისის ბრძოლა ფარცხისს ქუემოთ Sultan Melikşah dönemi Gürcistan savaşı II. Giorgi Kaheti Kralı Ağsartan Emîr Savtegin Serhenk Savtegin Sarangi სარანგი Algeti Vadisi Aşağı Kartli Matiane Kartlisa Kartlis Tskhovreba Didi Turkoba დიდი თურქობა Ayşe Beyza Ercan',
    href: `${malazgirtHref}#front-panel-caucasus-bagrat-diditurkoba`,
    targetId: 'front-panel-caucasus-bagrat-diditurkoba',
    activate: { frontTabId: 'caucasus-bagrat-diditurkoba' },
  });

  // Yardımcı: Bir dosyanın tüm iç katmanlarını indeksle
  function indexDossierContent(opts: {
    key: string;
    badge: string;
    shortTitle: string;
    href: string;
    mapSteps: typeof antakyaMapSteps;
    propagandaCases: typeof antakyaPropagandaCases;
    verifiedFacts: { title: string; sources: string; detail: string }[];
    commander: {
      name: string;
      subtitle: string;
      factsText: string;
    };
    reasonsTitle: string;
    reasons: { num: string; title: string; text: string }[];
    armyTitle: string;
    armySegments: { id: string; label: string; shareText: string; commandNote: string; detail: string }[];
    chronicleStages: {
      id: string;
      targetDomId: string;
      title: string;
      eastTitle: string;
      westTitle: string;
      summaryText: string;
      keywordsText: string;
    }[];
    actorFates: typeof antakyaActorFates;
    fronts: typeof antakyaFronts;
    philology?: {
      badge: string;
      title: string;
      eastSource: string;
      eastText: string;
      westSource: string;
      westText: string;
      resolutionHtml: string;
    };
    primarySources: { name: string; side: string; desc: string }[];
    modernRefsText: string;
  }) {
    // Sahne 01: Harita Adımları
    for (const step of opts.mapSteps) {
      const narrativeClean = step.narrative.map(stripHtml).join(' ');
      entries.push({
        id: `${opts.key}-${step.id}`,
        dossierBadge: opts.badge,
        dossierTitle: opts.shortTitle,
        category: `${step.stepLabel} · 3B Harita`,
        title: step.title,
        snippet: truncateText(`${step.dateBadge} (${step.locationBadge}) — ${narrativeClean}`),
        keywords: [
          step.stepLabel,
          step.dateBadge,
          step.locationBadge,
          step.title,
          narrativeClean,
          step.highlightNote.source,
          step.highlightNote.text,
        ].join(' '),
        href: `${opts.href}#${step.id}`,
        targetId: step.id,
      });
    }

    // Sahne 02: Kaynak Kritiği / Propaganda Vakaları
    for (const c of opts.propagandaCases) {
      entries.push({
        id: `${opts.key}-vaka-${c.id}`,
        dossierBadge: opts.badge,
        dossierTitle: opts.shortTitle,
        category: `Sahne 02 · ${c.badge}`,
        title: c.title,
        snippet: truncateText(`${c.verdict} — ${c.critiqueAnalysis}`),
        keywords: [
          c.badge,
          c.title,
          c.verdict,
          c.claimSource,
          c.claimQuote,
          c.critiqueSource,
          c.critiqueAnalysis,
        ].join(' '),
        href: `${opts.href}#vaka-${c.id}`,
        targetId: `vaka-${c.id}`,
        activate: { lensId: c.id, lensMode: 'critique' },
      });
    }

    for (let i = 0; i < opts.verifiedFacts.length; i++) {
      const vf = opts.verifiedFacts[i];
      entries.push({
        id: `${opts.key}-verified-${i}`,
        dossierBadge: opts.badge,
        dossierTitle: opts.shortTitle,
        category: 'Sahne 02 · Doğrulanmış Tarihsel Olgu',
        title: vf.title,
        snippet: truncateText(`${vf.sources} — ${vf.detail}`),
        keywords: `${vf.title} ${vf.sources} ${vf.detail}`,
        href: `${opts.href}#sahne-propaganda`,
        targetId: 'sahne-propaganda',
      });
    }

    // Sahne 03: Komutan Profili & Ordu Anatomisi
    entries.push({
      id: `${opts.key}-commander`,
      dossierBadge: opts.badge,
      dossierTitle: opts.shortTitle,
      category: 'Sahne 03 · Komutan & Strateji',
      title: `${opts.commander.name} — ${opts.commander.subtitle}`,
      snippet: truncateText(opts.commander.factsText),
      keywords: [
        opts.commander.name,
        opts.commander.subtitle,
        opts.commander.factsText,
        opts.reasonsTitle,
        ...opts.reasons.map((r) => `${r.title} ${r.text}`),
      ].join(' '),
      href: `${opts.href}#sahne-ordu`,
      targetId: 'sahne-ordu',
    });

    entries.push({
      id: `${opts.key}-army`,
      dossierBadge: opts.badge,
      dossierTitle: opts.shortTitle,
      category: 'Sahne 03 · Ordu Bileşimi',
      title: opts.armyTitle,
      snippet: truncateText(opts.armySegments.map((s) => `${s.label} (${s.shareText}): ${s.commandNote}`).join(' · ')),
      keywords: opts.armySegments
        .map((s) => `${s.label} ${s.shareText} ${s.commandNote} ${s.detail}`)
        .join(' '),
      href: `${opts.href}#sahne-ordu`,
      targetId: 'sahne-ordu',
    });

    // Sahne 04: Yan Yana Birincil Kronikler
    for (const st of opts.chronicleStages) {
      entries.push({
        id: `${opts.key}-chronicle-${st.id}`,
        dossierBadge: opts.badge,
        dossierTitle: opts.shortTitle,
        category: 'Sahne 04 · Çapraz Birincil Metin',
        title: st.title,
        snippet: truncateText(`${st.eastTitle} ⇄ ${st.westTitle} — ${st.summaryText}`),
        keywords: `${st.title} ${st.eastTitle} ${st.westTitle} ${st.summaryText} ${st.keywordsText}`,
        href: `${opts.href}#${st.targetDomId}`,
        targetId: st.targetDomId,
      });
    }

    // Sahne 05: Aktör Kader Kartları
    for (let idx = 0; idx < opts.actorFates.length; idx++) {
      const actor = opts.actorFates[idx];
      entries.push({
        id: `${opts.key}-fate-${idx}`,
        dossierBadge: opts.badge,
        dossierTitle: opts.shortTitle,
        category: 'Sahne 05 · Aktör Akıbeti',
        title: `${actor.name} (${actor.endDate})`,
        snippet: truncateText(`${actor.role} — ${actor.historicalPayback}`),
        keywords: `${actor.name} ${actor.role} ${actor.badgeText || ''} ${actor.calculation1098} ${actor.historicalPayback} ${actor.endDate}`,
        href: `${opts.href}#fate-card-${idx}`,
        targetId: `fate-card-${idx}`,
        activate: { fateIndex: idx, flipFate: true },
      });
    }

    // Sahne 06: Sekmeli Keşif Panosu
    for (const front of opts.fronts) {
      entries.push({
        id: `${opts.key}-front-${front.id}`,
        dossierBadge: opts.badge,
        dossierTitle: opts.shortTitle,
        category: 'Sahne 06 · Panoramik Cephe Sekmesi',
        title: `${front.tabTitle} (${front.period})`,
        snippet: truncateText(`${front.summary} ${front.keyFact}`),
        keywords: `${front.tabTitle} ${front.period} ${front.summary} ${front.keyFact}`,
        href: `${opts.href}#front-panel-${front.id}`,
        targetId: `front-panel-${front.id}`,
        activate: { frontTabId: front.id },
      });
    }

    // Sahne 06: Filolojik / Takvim-Topografya Merceği
    if (opts.philology) {
      const p = opts.philology;
      const resClean = stripHtml(p.resolutionHtml);
      entries.push({
        id: `${opts.key}-philology`,
        dossierBadge: opts.badge,
        dossierTitle: opts.shortTitle,
        category: 'Sahne 06 · Filoloji & Topografya Merceği',
        title: p.title,
        snippet: truncateText(resClean),
        keywords: `${p.badge} ${p.title} ${p.eastSource} ${p.eastText} ${p.westSource} ${p.westText} ${resClean}`,
        href: `${opts.href}#filoloji-mercegi`,
        targetId: 'filoloji-mercegi',
      });
    }

    // Sahne 06: Birincil Kaynaklar ve Çağdaş Araştırmalar Çekmecesi
    for (let sIdx = 0; sIdx < opts.primarySources.length; sIdx++) {
      const src = opts.primarySources[sIdx];
      entries.push({
        id: `${opts.key}-source-${sIdx}`,
        dossierBadge: opts.badge,
        dossierTitle: opts.shortTitle,
        category: 'Birincil Kaynak Kütüphanesi',
        title: src.name,
        snippet: truncateText(`${src.side} — ${src.desc}`),
        keywords: `${src.name} ${src.side} ${src.desc}`,
        href: `${opts.href}#kaynakca-cekmece`,
        targetId: 'kaynakca-cekmece',
        activate: { openSources: true },
      });
    }

    entries.push({
      id: `${opts.key}-modern-refs`,
      dossierBadge: opts.badge,
      dossierTitle: opts.shortTitle,
      category: 'Çağdaş Araştırmalar & Kaynakça',
      title: `${opts.badge} (${opts.shortTitle}) — Çağdaş Araştırmalar ve Akademik Kaynakça`,
      snippet: truncateText(opts.modernRefsText),
      keywords: opts.modernRefsText,
      href: `${opts.href}#cagdas-arastirmalar`,
      targetId: 'cagdas-arastirmalar',
      activate: { openSources: true },
    });
  }

  // DOSYA 01: 1098 ANTAKYA
  indexDossierContent({
    key: 'd01',
    badge: 'DOSYA 01',
    shortTitle: '1098 Antakya & Kürboğa',
    href: antakyaHref,
    mapSteps: antakyaMapSteps,
    propagandaCases: antakyaPropagandaCases,
    verifiedFacts: antakyaVerifiedFacts,
    commander: {
      name: 'Kıvâmüddevle Kürboğa',
      subtitle: 'Musul Atabeyi / Emîri (ö. Ağustos 1102, Hoy)',
      factsText:
        'Türk (Kıpçak / Türkmen kuşağı) ve gulâm (memlûk) kökenlidir. Dîvânu Lugâti’t-Türk’te Kür + Boğa. Kasîmüddevle Aksungur’un hassa subayı; Latin kroniklerinde Curbaram / Corbagath.',
    },
    reasonsTitle: 'Sultan Berkyaruk Komutayı Neden Kürboğa’ya Verdi?',
    reasons: berkyarukReasons,
    armyTitle: '1098 Antakya Selçuklu Koalisyon Ordusunun Bileşimi',
    armySegments: antakyaArmySegments,
    chronicleStages: [
      {
        id: 'antioch-1098',
        targetDomId: 'chronicle-stage',
        title: '28 Haziran 1098 Köprü Kapısı (Bâbü’l-Cisr) Çıkışı: Yan Yana İki Kayıt',
        eastTitle: "İbnü'l-Esîr (el-Kâmil fi't-Târîh)",
        westTitle: 'Anonim Şövalye (Gesta Francorum IX.29)',
        summaryText:
          'Kürboğa’nın kapıyı tutmayı reddetmesi, Şam Meliki Dukak ve emîrlerin tek kılıç vurmadan çekilmesi; Haçlıların beyaz atlı azizler (Georgios, Mercurius, Demetrius) algısı.',
        keywordsText: 'Ahmed bin Mervân Sökmen bin Artuk Cenâhüddevle Bohemund Köprü Kapısı Bâbü’l-Cisr kuru ot yangını',
      },
    ],
    actorFates: antakyaActorFates,
    fronts: antakyaFronts,
    primarySources: antakyaPrimarySources,
    modernRefsText: antakyaModernRefsText,
  });

  // DOSYA 02: 1187 HITTÎN & KUDÜS
  indexDossierContent({
    key: 'd02',
    badge: 'DOSYA 02',
    shortTitle: '1187 Hıttîn & Kudüs',
    href: hittinHref,
    mapSteps: hittinMapSteps,
    propagandaCases: hittinPropagandaCases,
    verifiedFacts: hittinVerifiedFacts,
    commander: {
      name: saladinCommanderProfile.name,
      subtitle: saladinCommanderProfile.subtitle,
      factsText: saladinCommanderProfile.factsHtml.map(stripHtml).join(' '),
    },
    reasonsTitle: saladinUnificationReasons.title,
    reasons: saladinUnificationReasons.items,
    armyTitle: '1187 Hıttîn Eyyûbî Ordusunun Bileşimi (Tavâşî, Karagulâm, Halka)',
    armySegments: hittinArmySegments,
    chronicleStages: hittinChronicleStages.map((st, idx) => ({
      id: st.id,
      targetDomId: idx === 0 ? 'chronicle-stage' : st.id,
      title: st.stageTitle || '1187 Hıttîn Çapraz Kronik',
      eastTitle: stripHtml(st.east.titleHtml),
      westTitle: stripHtml(st.west.titleHtml),
      summaryText: [
        ...st.east.translationParagraphsHtml.map(stripHtml),
        ...st.west.translationParagraphsHtml.map(stripHtml),
      ].join(' '),
      keywordsText: `${st.east.origScript} ${st.west.origScript} ${
        st.ransomTariffBox
          ? st.ransomTariffBox.items.map((i) => `${i.label} ${i.value} ${i.note}`).join(' ')
          : ''
      }`,
    })),
    actorFates: hittinActorFates,
    fronts: thirdCrusadeFronts,
    philology: jaffaPhilologySpotlight,
    primarySources: hittinPrimarySources,
    modernRefsText: stripHtml(hittinModernRefsHtml),
  });

  // DOSYA 03: 1071 MALAZGİRT
  indexDossierContent({
    key: 'd03',
    badge: 'DOSYA 03',
    shortTitle: '1071 Malazgirt',
    href: malazgirtHref,
    mapSteps: malazgirtMapSteps,
    propagandaCases: malazgirtPropagandaCases,
    verifiedFacts: malazgirtVerifiedFacts,
    commander: {
      name: alpArslanCommanderProfile.name,
      subtitle: alpArslanCommanderProfile.subtitle,
      factsText: alpArslanCommanderProfile.factsHtml.map(stripHtml).join(' '),
    },
    reasonsTitle: malazgirtStrategicReasons.title,
    reasons: malazgirtStrategicReasons.items,
    armyTitle: '26 Ağustos 1071 Malazgirt Selçuklu Sahra Ordusunun Bileşimi',
    armySegments: malazgirtArmySegments,
    chronicleStages: malazgirtChronicleStages.map((st, idx) => ({
      id: st.id,
      targetDomId: idx === 0 ? 'chronicle-stage' : st.id,
      title: st.stageTitle || '1071 Malazgirt Çapraz Kronik',
      eastTitle: stripHtml(st.east.titleHtml),
      westTitle: stripHtml(st.west.titleHtml),
      summaryText: [
        ...st.east.translationParagraphsHtml.map(stripHtml),
        ...st.west.translationParagraphsHtml.map(stripHtml),
      ].join(' '),
      keywordsText: `${st.east.origScript} ${st.west.origScript} ${
        st.ransomTariffBox
          ? st.ransomTariffBox.items.map((i) => `${i.label} ${i.value} ${i.note}`).join(' ')
          : ''
      }`,
    })),
    actorFates: malazgirtActorFates,
    fronts: post1071Fronts,
    philology: malazgirtPhilologySpotlight,
    primarySources: malazgirtPrimarySources,
    modernRefsText: stripHtml(malazgirtModernRefsHtml),
  });

  entries.push({
    id: 'd02-battle-replay-3d',
    dossierBadge: 'DOSYA 02',
    dossierTitle: '1187 Hıttîn & Kudüs',
    category: 'Sahne 03B · Etkileşimli 3B Taktik Canlandırma',
    title: '3–4 Temmuz 1187 Hıttîn 3B Savaş Canlandırması — Susuzluk, Çalı Yangını & Kırmızı Çadır',
    snippet:
      'Aşağı Celile Platosu (+326 m Kurûn Hıttîn ↔ -210 m Taberiye Gölü) gerçek 3B arazi kabartması üzerinde beş fazda akan simülasyon: Saffûriye çıkışı, Meskene susuz gecesi, çalı yangını, Takıyyüddin’in açılan safları ve kırmızı çadırın devrilişi.',
    keywords:
      '3B savaş canlandırması simülasyon taktik harita Hıttîn Boynuzları Kurûn Hıttîn Saffûriye Ayn Turan Birket Meskene Kefr Sebt Taberiye Gölü çalı yangını duman susuzluk Takıyyüddin Ömer ferrece lehüm Muzafferüddin Gökböri Selahaddin Eyyûbî Kral Guy III. Raymond Balian kırmızı çadır Gerçek Haç Blender Unreal Engine',
    href: `${hittinHref}#sahne-canlandirma`,
    targetId: 'sahne-canlandirma',
  });

  entries.push({
    id: 'd03-battle-replay-3d',
    dossierBadge: 'DOSYA 03',
    dossierTitle: '1071 Malazgirt',
    category: 'Sahne 03B · Etkileşimli 3B Taktik Canlandırma',
    title: '26 Ağustos 1071 Malazgirt 3B Savaş Canlandırması — Süphan Platosu, Sahte Ricat & Kurt Kapanı',
    snippet:
      'Süphan Volkanik Platosu’nun gerçek 3B kabartması üzerinde beş fazda akan etkileşimli taktik simülasyon: Kızköprü, Selekutlu–Sarıdavut Selçuklu ordugâhı, Sabun–Ziyaret–Seyrantepe–Çamur Tepe gözcü sırtları, Andronikos Dukas’ın çekilişi ve Gülkoru çemberi.',
    keywords:
      '3B savaş canlandırması simülasyon taktik harita Süphan Platosu Gülkoru Seyrantepe 1828 Ziyaret Tepe 1790 Sabun Tepe 1645 Çamur Tepe 1854 Selekutlu Sarıdavut Afşin Kufrî Çivi Düzü Gezo Düzü bazalt kör alan görüş gölgesi sahte ricat kurt kapanı pusu kemîn Taranges Andronikos Dukas Romanos Diogenes Alp Arslan Attaleiates Genç Nikephoros Bryennios Adnan Çevik Blender Unreal Engine',
    href: `${malazgirtHref}#sahne-canlandirma`,
    targetId: 'sahne-canlandirma',
  });

  // DOSYA 04: 1204 KONSTANTİNOPOLİS
  indexDossierContent({
    key: 'd04',
    badge: 'DOSYA 04',
    shortTitle: '1204 Konstantinopolis',
    href: konstantinopolisHref,
    mapSteps: konstantinopolisMapSteps,
    propagandaCases: konstantinopolisPropagandaCases,
    verifiedFacts: konstantinopolisVerifiedFacts,
    commander: {
      name: dandoloCommanderProfile.name,
      subtitle: dandoloCommanderProfile.subtitle,
      factsText: dandoloCommanderProfile.factsHtml.map(stripHtml).join(' '),
    },
    reasonsTitle: konstantinopolisStrategicReasons.title,
    reasons: konstantinopolisStrategicReasons.items,
    armyTitle: 'Nisan 1204 Konstantinopolis Kuşatması Venedik ve Haçlı Kuvvetleri',
    armySegments: konstantinopolisArmySegments,
    chronicleStages: konstantinopolisChronicleStages.map((st, idx) => ({
      id: st.id,
      targetDomId: idx === 0 ? 'chronicle-stage' : st.id,
      title: st.stageTitle || '1204 Konstantinopolis Çapraz Kronik',
      eastTitle: stripHtml(st.east.titleHtml),
      westTitle: stripHtml(st.west.titleHtml),
      summaryText: [
        ...st.east.translationParagraphsHtml.map(stripHtml),
        ...st.west.translationParagraphsHtml.map(stripHtml),
      ].join(' '),
      keywordsText: `${st.east.origScript} ${st.west.origScript} ${
        st.ransomTariffBox
          ? st.ransomTariffBox.items.map((i) => `${i.label} ${i.value} ${i.note}`).join(' ')
          : ''
      }`,
    })),
    actorFates: konstantinopolisActorFates,
    fronts: post1204Fronts,
    philology: konstantinopolisPhilologySpotlight,
    primarySources: konstantinopolisPrimarySources,
    modernRefsText: stripHtml(konstantinopolisModernRefsHtml),
  });

  // DOSYA 05: 1121 DİDGORİ & 1122 TİFLİS
  indexDossierContent({
    key: 'd05',
    badge: 'DOSYA 05',
    shortTitle: '1121 Didgori & 1122 Tiflis',
    href: didgoriHref,
    mapSteps: didgoriMapSteps,
    propagandaCases: didgoriPropagandaCases,
    verifiedFacts: didgoriVerifiedFacts,
    commander: {
      name: davidCommanderProfile.name,
      subtitle: davidCommanderProfile.subtitle,
      factsText: davidCommanderProfile.factsHtml.map(stripHtml).join(' '),
    },
    reasonsTitle: didgoriStrategicReasons.title,
    reasons: didgoriStrategicReasons.items,
    armyTitle: '12 Ağustos 1121 Didgori Birleşik Gürcistan Ordusu ve Kıpçak Süvarileri',
    armySegments: didgoriArmySegments,
    chronicleStages: didgoriChronicleStages.map((st, idx) => ({
      id: st.id,
      targetDomId: idx === 0 ? 'chronicle-stage' : st.id,
      title: st.stageTitle || '1121 Didgori & 1122 Tiflis Çapraz Kronik',
      eastTitle: stripHtml(st.east.titleHtml),
      westTitle: stripHtml(st.west.titleHtml),
      summaryText: [
        ...st.east.translationParagraphsHtml.map(stripHtml),
        ...st.west.translationParagraphsHtml.map(stripHtml),
      ].join(' '),
      keywordsText: `${st.east.origScript} ${st.west.origScript} ${
        st.ransomTariffBox
          ? st.ransomTariffBox.items.map((i) => `${i.label} ${i.value} ${i.note}`).join(' ')
          : ''
      }`,
    })),
    actorFates: didgoriActorFates,
    fronts: post1121Fronts,
    philology: didgoriPhilologySpotlight,
    primarySources: didgoriPrimarySources,
    modernRefsText: stripHtml(didgoriModernRefsHtml),
  });

  entries.push({
    id: 'd05-battle-replay-3d',
    dossierBadge: 'DOSYA 05',
    dossierTitle: '1121 Didgori & 1122 Tiflis',
    category: 'Sahne 03B · Etkileşimli 3B Taktik Canlandırma',
    title: '12 Ağustos 1121 Didgori 3B Savaş Canlandırması — Ağaç Barikatı, 200 Kıpçak Aldatması & Üç Saatlik Kırılma',
    snippet:
      'Trialeti Sıradağları ve 1.647 m Didgori Dağı’nın gerçek 3B kabartması üzerinde beş fazda akan taktik simülasyon: Niçbisi çıkışı, devrilmiş ağaç barikatı, 200 Kıpçak atlısının eman aldatması, Prens Demetre’nin yamaç kıskacı ve Manglisi takibi.',
    keywords:
      '3B savaş canlandırması simülasyon taktik harita Didgori Dağı Niçbisi Boğazı Trialeti Manglisi ağaç barikatı 200 Kıpçak müste’minûn eman aldatması IV. David Prens Demetre monani Frank şövalyesi Necmeddin İlgazi Dübeys b. Sadaka Gence Duvin üç saat Blender Unreal Engine',
    href: `${didgoriHref}#sahne-canlandirma`,
    targetId: 'sahne-canlandirma',
  });

  // Metodoloji & Atatürk Köşesi
  entries.push({
    id: 'page-metodoloji',
    dossierBadge: 'YÖNTEM',
    dossierTitle: 'Kaynak Kritiği İlkeleri',
    category: 'Metodoloji',
    title: 'Tarihsel Bilinç Nasıl İnşa Edilir? Dört Denetim İlkesi',
    snippet:
      'Tek kaynak tanık değildir; mekân ve zaman mesafesi denetimi, üçüncü taraf tanıklığı (Doğu Hristiyan kronikleri, Kahire Genizası) ve görünür söylem ile yapısal sonucu ayırmak.',
    keywords:
      'Metodoloji kaynak kritiği ilkeleri tek kaynak tanık değildir mekân zaman mesafesi üçüncü taraf tanıklığı doğrudan alıntı kaynak özeti',
    href: methodHref,
  });

  entries.push({
    id: 'home-ataturk-kosesi',
    dossierBadge: 'ANA SAYFA',
    dossierTitle: 'Atatürk Köşesi',
    category: 'Tarih Metodolojisi',
    title: 'Mustafa Kemal Atatürk — «Tarih yazmak, tarih yapmak kadar mühimdir» (1931)',
    snippet:
      'Yazan yapana sadık kalmazsa değişmeyen hakikat insanlığı şaşırtacak bir mahiyet alır: Belgeye, kanıta ve kaynak kritiğine dayalı tarih bilinci.',
    keywords:
      'Mustafa Kemal Atatürk Köşesi 1931 Türk Tarih Tetkik Cemiyeti Kocatepe Kayseri harf inkılabı 10 Kasım 1938 Dolmabahçe 09.05 Resmî Gazete 4059 Winston Churchill İoannis Metaksas',
    href: `${homeHref}#ataturk-kosesi`,
    targetId: 'ataturk-kosesi',
  });

  return entries;
}
