export type SourcePerspective = 'all' | 'east' | 'west';

export type UnitSide = 'east' | 'west';

export type UnitType =
  | 'commander'
  | 'guard'
  | 'cavalry'
  | 'horse-archer'
  | 'heavy-infantry'
  | 'reserve';

export type UnitState =
  | 'hidden'
  | 'march'
  | 'engage'
  | 'feint'
  | 'ambush'
  | 'encircled'
  | 'retreat'
  | 'routed';

export interface UnitKeyframe {
  /** Normalized replay timeline time [0..1] */
  t: number;
  /** [longitude, latitude] in WGS84 (EPSG:4326) */
  coords: [number, number];
  /** Facing direction in degrees clockwise from North (0 = N, 90 = E, 180 = S, 270 = W) */
  headingDeg: number;
  /** Tactical formation frontage width in kilometers */
  widthKm: number;
  /** Tactical formation depth in kilometers */
  depthKm: number;
  /** Cohesion / opacity factor [0..1] */
  strength: number;
  state: UnitState;
}

export interface TacticalUnit {
  id: string;
  label: string;
  shortTag: string;
  /** Compact 1-2 word label shown directly on the 3D map canvas to avoid label crowding */
  mapTag?: string;
  /** Optional pixel offset [dx, dy] applied to the floating map marker */
  markerOffset?: [number, number];
  commander: string;
  side: UnitSide;
  unitType: UnitType;
  sizeNote: string;
  color: string;
  accentColor: string;
  /** Curved crescent shape for horse-archer/flanking formations */
  formationShape: 'block' | 'crescent' | 'diamond';
  sourceEmphasis?: SourcePerspective;
  keyframes: UnitKeyframe[];
}

export interface TacticalEvent {
  id: string;
  label: string;
  kind: 'volley' | 'charge' | 'ambush' | 'encircle' | 'retreat-arrow';
  tStart: number;
  tEnd: number;
  from: [number, number];
  to: [number, number];
  /** Optional midpoint bend offset factor (-0.35..0.35) for curved tactical arrows */
  curve?: number;
  color: string;
  sourceEmphasis?: SourcePerspective;
}

export interface TerrainZone {
  id: string;
  label: string;
  kind: 'blind-spot' | 'encirclement-basin' | 'fortified-camp' | 'fire-smoke' | 'barricade' | 'water-zone';
  color: string;
  outlineColor: string;
  /** Optional active timeline window */
  tStart?: number;
  tEnd?: number;
  polygon: [number, number][];
}

export interface ReplayLandmark {
  id: string;
  name: string;
  elevation?: string;
  role: string;
  coords: [number, number];
  kind: 'fortress' | 'ridge' | 'camp' | 'battle-core' | 'water';
  /** Optional pixel offset [dx, dy] to keep terrain labels clear of unit markers */
  labelOffset?: [number, number];
}

export interface PhasePerspectiveNote {
  badge: string;
  title: string;
  sourceCite: string;
  narrativeHtml: string;
  focusUnitIds: string[];
}

export interface ReplayPhase {
  id: string;
  indexLabel: string;
  shortTitle: string;
  timeLabel: string;
  tStart: number;
  tEnd: number;
  camera: {
    center: [number, number];
    zoom: number;
    pitch: number;
    bearing: number;
  };
  perspectives: {
    all: PhasePerspectiveNote;
    east: PhasePerspectiveNote;
    west: PhasePerspectiveNote;
  };
}

export interface BattleReplayScenario {
  id: string;
  eyebrow: string;
  title: string;
  leadHtml: string;
  dateLabel: string;
  terrainLabel: string;
  durationSeconds: number;
  terrainExaggeration: number;
  exportFilename: string;
  exportNotes: string;
  perspectiveLabels: {
    all: string;
    east: string;
    west: string;
  };
  sideLegend: {
    eastLabel: string;
    eastColor: string;
    westLabel: string;
    westColor: string;
    thirdLabel?: string;
    thirdColor?: string;
    ambushLabel: string;
    blindSpotLabel: string;
    /** Optional custom color for the toggleable terrain overlay swatch (defaults to amber) */
    blindSpotColor?: string;
    /** Optional shorter label for the top toolbar terrain-overlay toggle button */
    terrainToggleLabel?: string;
  };
  initialCamera: {
    center: [number, number];
    zoom: number;
    pitch: number;
    bearing: number;
  };
  landmarks: ReplayLandmark[];
  terrainZones: TerrainZone[];
  phases: ReplayPhase[];
  units: TacticalUnit[];
  tacticalEvents: TacticalEvent[];
}
