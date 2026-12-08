import { withBase } from './paths';
import type { SearchEntry } from './searchData';
import { enDossiers } from '../data/en/catalog';
import {
  didgoriMapStepsEn,
  didgoriPropagandaCasesEn,
  didgoriVerifiedFactsEn,
  davidCommanderProfileEn,
  didgoriStrategicReasonsEn,
  didgoriArmySegmentsEn,
  didgoriChronicleStagesEn,
  didgoriActorFatesEn,
  post1121FrontsEn,
  didgoriPhilologySpotlightEn,
  didgoriPrimarySourcesEn,
  didgoriModernRefsHtmlEn,
} from '../data/en/didgori1121';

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

export function buildEnSearchIndex(): SearchEntry[] {
  const entries: SearchEntry[] = [];

  const didgoriHref = withBase('/en/dossiers/didgori-1121/');
  const methodHref = withBase('/en/methodology/');

  // 1. Catalog entries (Dossier 05 live in English + Dossiers 01-04 linking to live Turkish editions)
  for (const d of enDossiers) {
    const advisorText = d.academicAdvisor
      ? `${d.academicAdvisor.name} ${d.academicAdvisor.affiliation} ${d.academicAdvisor.roleLabel}`
      : '';
    entries.push({
      id: `en-dossier-${d.id}`,
      dossierBadge: d.number,
      dossierTitle: d.title,
      category:
        d.enStatus === 'live'
          ? 'English Interactive Dossier'
          : 'Turkish Interactive Edition (English Planned)',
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
      href: d.slug,
    });
  }

  // 2. Methodology page
  entries.push({
    id: 'en-page-methodology',
    dossierBadge: 'METHODOLOGY',
    dossierTitle: 'Source Criticism Principles',
    category: 'Editorial & Historical Method',
    title: 'Four Principles of Source Criticism & Comparative Methodology',
    snippet:
      'One source is not a witness; auditing distance in space and time; third-party witnesses and everyday archives; separating declared rhetoric from structural outcomes.',
    keywords:
      'methodology source criticism primary sources eyewitness Cairo Geniza Matthew of Edessa Michael the Syrian Ibn al-Azraq comparative history principles',
    href: methodHref,
  });

  // 3. Dossier 05 (Didgori 1121 & Tbilisi 1122) — Scene 01 Map Steps
  for (const step of didgoriMapStepsEn) {
    const narrativeClean = step.narrative.map(stripHtml).join(' ');
    const customId =
      step.id === 'step-1f-didgori-battle-1121'
        ? 'en-didgori-step-1e-didgori-1121'
        : step.id === 'step-1g-tbilisi-1122-shirvan-ani'
          ? 'en-didgori-step-1g-tbilisi-1122'
          : `en-d05-${step.id}`;

    entries.push({
      id: customId,
      dossierBadge: 'DOSSIER 05',
      dossierTitle: '1121 Didgori & 1122 Tbilisi',
      category: `${step.stepLabel} · 3D Map`,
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
      href: `${didgoriHref}#${step.id}`,
      targetId: step.id,
    });
  }

  // 4. Scene 02: Source-Criticism Cases & Verified Facts
  for (const c of didgoriPropagandaCasesEn) {
    entries.push({
      id: `en-d05-case-${c.id}`,
      dossierBadge: 'DOSSIER 05',
      dossierTitle: '1121 Didgori & 1122 Tbilisi',
      category: `Scene 02 · ${c.badge}`,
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
      href: `${didgoriHref}#vaka-${c.id}`,
      targetId: `vaka-${c.id}`,
      activate: { lensId: c.id, lensMode: 'critique' },
    });
  }

  for (let i = 0; i < didgoriVerifiedFactsEn.length; i++) {
    const vf = didgoriVerifiedFactsEn[i];
    entries.push({
      id: `en-d05-verified-${i}`,
      dossierBadge: 'DOSSIER 05',
      dossierTitle: '1121 Didgori & 1122 Tbilisi',
      category: 'Scene 02 · Verified Historical Fact',
      title: vf.title,
      snippet: truncateText(`${vf.sources} — ${vf.detail}`),
      keywords: `${vf.title} ${vf.sources} ${vf.detail}`,
      href: `${didgoriHref}#sahne-propaganda`,
      targetId: 'sahne-propaganda',
    });
  }

  // 5. Scene 03: Commander Profile & Army Composition
  const commanderFactsText = davidCommanderProfileEn.factsHtml.map(stripHtml).join(' ');
  entries.push({
    id: 'en-d05-commander',
    dossierBadge: 'DOSSIER 05',
    dossierTitle: '1121 Didgori & 1122 Tbilisi',
    category: 'Scene 03 · Ruler & Strategy',
    title: `${davidCommanderProfileEn.name} — ${davidCommanderProfileEn.subtitle}`,
    snippet: truncateText(commanderFactsText),
    keywords: [
      davidCommanderProfileEn.name,
      davidCommanderProfileEn.subtitle,
      commanderFactsText,
      didgoriStrategicReasonsEn.title,
      ...didgoriStrategicReasonsEn.items.map((r) => `${r.title} ${r.text}`),
    ].join(' '),
    href: `${didgoriHref}#sahne-ordu`,
    targetId: 'sahne-ordu',
  });

  entries.push({
    id: 'en-d05-army',
    dossierBadge: 'DOSSIER 05',
    dossierTitle: '1121 Didgori & 1122 Tbilisi',
    category: 'Scene 03 · Army Composition',
    title: '12 August 1121 Didgori Unified Georgian Army Composition (~55,000–60,000)',
    snippet: truncateText(
      didgoriArmySegmentsEn.map((s) => `${s.label} (${s.shareText}): ${s.commandNote}`).join(' · ')
    ),
    keywords: didgoriArmySegmentsEn
      .map((s) => `${s.label} ${s.shareText} ${s.commandNote} ${s.detail}`)
      .join(' '),
    href: `${didgoriHref}#sahne-ordu`,
    targetId: 'sahne-ordu',
  });

  entries.push({
    id: 'en-d05-battle-replay-3d',
    dossierBadge: 'DOSSIER 05',
    dossierTitle: '1121 Didgori & 1122 Tbilisi',
    category: 'Scene 03B · Interactive 3D Tactical Replay',
    title: '12 August 1121 Didgori 3D Battle Replay — Timber Barricade, 200 Kipchak Ruse & Ridge Pincer',
    snippet:
      'Five-phase interactive 3D terrain simulation over Mount Didgori (1,647 m) and Nichbisi Gorge: overnight ascent, timber barricade, 200 Kipchak musta’minun ruse, Prince Demetre’s northern ambush, and the three-hour rout toward Manglisi.',
    keywords:
      '3D battle replay tactical simulation Mount Didgori Trialeti Nichbisi Gorge Manglisi timber barricade 200 Kipchaks mustaminun ruse King David IV Prince Demetre monani Frankish knights Ilghazi Dubays Ganja Dvin three hours Blender Unreal Engine WGS84',
    href: `${didgoriHref}#sahne-canlandirma`,
    targetId: 'sahne-canlandirma',
  });

  // 6. Scene 04: Side-by-Side Primary Chronicles
  didgoriChronicleStagesEn.forEach((st, idx) => {
    const targetDomId = idx === 0 ? 'chronicle-stage' : st.id;
    const stageId = idx === 0 ? 'en-didgori-stage-4a' : 'en-didgori-stage-4b';
    const eastTitle = stripHtml(st.east.titleHtml);
    const westTitle = stripHtml(st.west.titleHtml);
    const summaryText = stripHtml(st.synthesisBridge.bodyHtml);
    const bodyTexts = [
      ...st.east.translationParagraphsHtml.map(stripHtml),
      ...st.west.translationParagraphsHtml.map(stripHtml),
      st.east.origScript,
      st.west.origScript,
      st.ransomTariffBox
        ? `${st.ransomTariffBox.title} ${st.ransomTariffBox.items.map((x) => `${x.label} ${x.value} ${x.note}`).join(' ')}`
        : '',
    ].join(' ');

    entries.push({
      id: stageId,
      dossierBadge: 'DOSSIER 05',
      dossierTitle: '1121 Didgori & 1122 Tbilisi',
      category: 'Scene 04 · Parallel Primary Chronicles',
      title: st.stageTitle || `${eastTitle} ⇄ ${westTitle}`,
      snippet: truncateText(`${eastTitle} ⇄ ${westTitle} — ${summaryText}`),
      keywords: `${st.stageBadge || ''} ${st.stageTitle || ''} ${eastTitle} ${westTitle} ${summaryText} ${bodyTexts}`,
      href: `${didgoriHref}#${targetDomId}`,
      targetId: targetDomId,
    });
  });

  // 7. Scene 05: Actor Fate Cards
  didgoriActorFatesEn.forEach((actor, idx) => {
    entries.push({
      id: `en-d05-fate-${idx}`,
      dossierBadge: 'DOSSIER 05',
      dossierTitle: '1121 Didgori & 1122 Tbilisi',
      category: 'Scene 05 · Historical Fate',
      title: `${actor.name} (${actor.endDate})`,
      snippet: truncateText(`${actor.role} — ${actor.historicalPayback}`),
      keywords: `${actor.name} ${actor.role} ${actor.badgeText || ''} ${actor.calculation1098} ${actor.historicalPayback} ${actor.endDate}`,
      href: `${didgoriHref}#fate-card-${idx}`,
      targetId: `fate-card-${idx}`,
      activate: { fateIndex: idx, flipFate: true },
    });
  });

  // 8. Scene 06: Post-1121 Fronts, Philology Spotlight & Bibliography
  for (const front of post1121FrontsEn) {
    entries.push({
      id: `en-d05-front-${front.id}`,
      dossierBadge: 'DOSSIER 05',
      dossierTitle: '1121 Didgori & 1122 Tbilisi',
      category: 'Scene 06 · Golden Age & Caucasus Legacy',
      title: `${front.tabTitle} (${front.period})`,
      snippet: truncateText(`${front.summary} ${front.keyFact}`),
      keywords: `${front.tabTitle} ${front.period} ${front.summary} ${front.keyFact}`,
      href: `${didgoriHref}#front-panel-${front.id}`,
      targetId: `front-panel-${front.id}`,
      activate: { frontTabId: front.id },
    });
  }

  const p = didgoriPhilologySpotlightEn;
  const pRes = stripHtml(p.resolutionHtml);
  entries.push({
    id: 'en-d05-philology',
    dossierBadge: 'DOSSIER 05',
    dossierTitle: '1121 Didgori & 1122 Tbilisi',
    category: 'Scene 06 · Philology & Chronology Lens',
    title: p.title,
    snippet: truncateText(pRes),
    keywords: `${p.badge} ${p.title} ${p.eastSource} ${p.eastText} ${p.westSource} ${p.westText} ${pRes}`,
    href: `${didgoriHref}#filoloji-mercegi`,
    targetId: 'filoloji-mercegi',
  });

  didgoriPrimarySourcesEn.forEach((src, sIdx) => {
    entries.push({
      id: `en-d05-source-${sIdx}`,
      dossierBadge: 'DOSSIER 05',
      dossierTitle: '1121 Didgori & 1122 Tbilisi',
      category: 'Primary Sources Library',
      title: src.name,
      snippet: truncateText(`${src.side} — ${src.desc}`),
      keywords: `${src.name} ${src.side} ${src.desc}`,
      href: `${didgoriHref}#kaynakca-cekmece`,
      targetId: 'kaynakca-cekmece',
      activate: { openSources: true },
    });
  });

  const modernRefsClean = stripHtml(didgoriModernRefsHtmlEn);
  entries.push({
    id: 'en-d05-modern-refs',
    dossierBadge: 'DOSSIER 05',
    dossierTitle: '1121 Didgori & 1122 Tbilisi',
    category: 'Modern Scholarship & Bibliography',
    title: 'Dossier 05 (1121 Didgori & 1122 Tbilisi) — Modern Scholarship & Critical Editions',
    snippet: truncateText(modernRefsClean),
    keywords: modernRefsClean,
    href: `${didgoriHref}#cagdas-arastirmalar`,
    targetId: 'cagdas-arastirmalar',
    activate: { openSources: true },
  });

  return entries;
}
