/**
 * Voxel Studio v7.0 — Motor Cubo de Rubik 3×3×3 de Ciudades de España (54 Tiles 3D · 0 Dependencias)
 *
 * - 26 cubies reales con matrices enteras exactas (cero deriva numérica tras miles de giros)
 * - 6 caras × 9 tiles = 54 dioramas arquitectónicos en relieve perpendicular 3D
 * - Micro-expansión elástica + ligero rebote mecánico al girar capas (evita colisiones entre torres)
 * - 6 presets temáticos (3 Cubos sin repetir las 18 ciudades + 6 Colores/Biomas + 6 Climas + Reto Diario)
 * - Historial de giros con Auto-Solve animado y reproducción determinista para Vídeo 60 fps / Loop 6 s
 */

import { CITY_MAP } from './cities/index.js';
import { MAT_METAL, MAT_STONE, VoxelMeshBuilder } from './webgl-voxel.js';

export const RUBIK_PITCH = 12.76; // 12.0 tile + 0.76 ranura metálica biselada entre casillas
export const RUBIK_STICKER_DIST = 6.26; // Posición del suelo z=0 de cada tile respecto al centro del cubie

// 6 caras del Cubo con bases ortonormales derechas exactas (U × V = N)
export const RUBIK_FACES = [
  { id: 'U', label: 'Arriba',    N: [ 0,  0,  1], U: [ 1,  0,  0], V: [ 0,  1,  0], axis: 'z', layer:  1 },
  { id: 'R', label: 'Derecha',   N: [ 1,  0,  0], U: [ 0,  1,  0], V: [ 0,  0,  1], axis: 'x', layer:  1 },
  { id: 'F', label: 'Frente',    N: [ 0,  1,  0], U: [-1,  0,  0], V: [ 0,  0,  1], axis: 'y', layer:  1 },
  { id: 'L', label: 'Izquierda', N: [-1,  0,  0], U: [ 0, -1,  0], V: [ 0,  0,  1], axis: 'x', layer: -1 },
  { id: 'B', label: 'Atrás',     N: [ 0, -1,  0], U: [ 1,  0,  0], V: [ 0,  0,  1], axis: 'y', layer: -1 },
  { id: 'D', label: 'Abajo',     N: [ 0,  0, -1], U: [ 1,  0,  0], V: [ 0, -1,  0], axis: 'z', layer: -1 },
];

// 7 Presets curados: 4 Cubos completos cubriendo las 24 ciudades sin repetir + 6 Climas + 6 Biomas + Reto Diario!
export const RUBIK_PRESETS = {
  nuevas: {
    id: 'nuevas',
    name: 'Cubo 4 · v10 Nuevas (24 Ciudades)',
    short: 'Cubo 4 ★',
    faces: ['cuenca', 'cadiz', 'oviedo', 'alicante', 'leon', 'caceres'],
    moods: null,
  },
  cubo3: {
    id: 'cubo3',
    name: 'Cubo 3 · Sur, Plata & Islas',
    short: 'Cubo 3',
    faces: ['ronda', 'salamanca', 'malaga', 'merida', 'palma', 'tenerife'],
    moods: null,
  },
  clasicos: {
    id: 'clasicos',
    name: 'Cubo 1 · Clásicos España',
    short: 'Clásicos',
    faces: ['madrid', 'barcelona', 'sevilla', 'bilbao', 'granada', 'valencia'],
    moods: null,
  },
  historia: {
    id: 'historia',
    name: 'Cubo 2 · Historia & Norte',
    short: 'Historia',
    faces: ['segovia', 'toledo', 'cordoba', 'santiago', 'zaragoza', 'sansebastian'],
    moods: null,
  },
  climas: {
    id: 'climas',
    name: 'Cubo 6 Climas · Día/Noche/Nieve',
    short: '6 Climas',
    faces: ['cuenca', 'cadiz', 'segovia', 'ronda', 'madrid', 'tenerife'],
    // [nightOverride, snowOverride, warmShift] por cara (viaja con cada tile al girar capas!)
    moods: [
      [0.00, 0.0,  0.14], // U: Cuenca — Sol sobre la Hoz del Huécar
      [0.24, 0.0,  0.65], // R: Cádiz — Atardecer dorado sobre La Caleta y la Catedral
      [0.08, 1.0, -0.45], // F: Segovia — Invierno nevado!
      [0.00, 0.0,  0.18], // L: Ronda — Sol brillante sobre el Tajo
      [0.98, 0.0,  0.00], // B: Madrid — Noche de Verbena con farolas y neones!
      [0.92, 0.0,  0.10], // D: Tenerife — Noche Atlántica iluminada
    ],
  },
  colores: {
    id: 'colores',
    name: 'Cubo 6 Biomas · Estilo Clásico',
    short: '6 Biomas',
    // Cada cara agrupa 9 tiles de un mismo color/bioma dominante (igual que las 6 pegatinas del Rubik!)
    customFaces: [
      // Cara U (Piedra Dorada): Salamanca + Segovia + Toledo
      [
        'salamanca:plaza-mayor-sal', 'salamanca:catedrales-sal', 'salamanca:casa-conchas',
        'segovia:acueducto', 'segovia:alcazar-segovia', 'segovia:catedral-segovia',
        'toledo:alcazar-toledo', 'salamanca:universidad-sal', 'salamanca:torre-clavero',
      ],
      // Cara R (Azul Mar & Islas): Palma + Tenerife + Málaga costa
      [
        'malaga:muelle-pompidou', 'palma:la-seu', 'tenerife:auditorio-tenerife',
        'palma:cala-portopi', 'tenerife:las-teresitas', 'malaga:farola-malagueta',
        'sansebastian:la-concha', 'valencia:hemisferic', 'malaga:puerto-malaga',
      ],
      // Cara F (Cal Blanca & Vértigo): Ronda + Córdoba Patios + Cádiz/Sur
      [
        'ronda:puente-nuevo', 'ronda:casas-colgadas-ronda', 'ronda:plaza-toros-ronda',
        'cordoba:patios-cordoba', 'ronda:palacio-mondragon', 'ronda:plaza-duquesa',
        'tenerife:la-laguna', 'cordoba:mezquita', 'ronda:puente-viejo',
      ],
      // Cara L (Terracota & Imperio Romano): Mérida + Granada + Sevilla
      [
        'merida:teatro-romano', 'merida:acueducto-milagros', 'merida:anfiteatro-merida',
        'merida:templo-diana', 'granada:alhambra', 'sevilla:giralda',
        'merida:arco-trajano', 'merida:museo-romano', 'sevilla:plaza-espana',
      ],
      // Cara B (Verde Atlántico & Norte): Santiago + Bilbao + San Sebastián
      [
        'santiago:obradoiro', 'bilbao:guggenheim', 'sansebastian:buen-pastor',
        'bilbao:puente-colgante', 'santiago:alameda', 'segovia:guadarrama-granja',
        'ronda:alameda-tajo', 'malaga:jardin-concepcion', 'salamanca:huerto-calixto',
      ],
      // Cara D (Metrópolis & Vanguardia): Madrid + Barcelona + Valencia + Zaragoza
      [
        'barcelona:sagrada-familia', 'madrid:sol', 'madrid:alcala-cibeles',
        'madrid:cuatro-torres', 'barcelona:torre-glories', 'zaragoza:el-pilar',
        'malaga:calle-larios', 'salamanca:casa-lis', 'merida:puente-lusitania',
      ],
    ],
    moods: null,
  },
  diario: {
    id: 'diario',
    name: 'Reto Diario · Daily Spain Cube',
    short: 'Reto Diario',
    faces: ['cuenca', 'cadiz', 'ronda', 'salamanca', 'madrid', 'barcelona'],
    moods: null,
    isDaily: true,
  },
};

export const RUBIK_PRESET_ORDER = ['nuevas', 'cubo3', 'climas', 'clasicos', 'historia', 'colores', 'diario'];

// Mapeo rápido de notación estándar Rubik (U, D, R, L, F, B y primas ')
export const RUBIK_MOVES = {
  U:  { axis: 'z', layer:  1, dir: -1, code: 'U' },
  Up: { axis: 'z', layer:  1, dir:  1, code: "U'" },
  D:  { axis: 'z', layer: -1, dir:  1, code: 'D' },
  Dp: { axis: 'z', layer: -1, dir: -1, code: "D'" },
  R:  { axis: 'x', layer:  1, dir: -1, code: 'R' },
  Rp: { axis: 'x', layer:  1, dir:  1, code: "R'" },
  L:  { axis: 'x', layer: -1, dir:  1, code: 'L' },
  Lp: { axis: 'x', layer: -1, dir: -1, code: "L'" },
  F:  { axis: 'y', layer:  1, dir: -1, code: 'F' },
  Fp: { axis: 'y', layer:  1, dir:  1, code: "F'" },
  B:  { axis: 'y', layer: -1, dir:  1, code: 'B' },
  Bp: { axis: 'y', layer: -1, dir: -1, code: "B'" },
  M:  { axis: 'x', layer:  0, dir:  1, code: 'M' },
  E:  { axis: 'z', layer:  0, dir:  1, code: 'E' },
};

/* =========================== ÁLGEBRA 3D COMPACTA =========================== */

function mat3Identity() {
  return [1, 0, 0, 0, 1, 0, 0, 0, 1]; // column-major: [c0x,c0y,c0z, c1x,c1y,c1z, c2x,c2y,c2z]
}

function mat3RotAxis(axis, rad) {
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  if (axis === 'x') return [1, 0, 0, 0, c, s, 0, -s, c];
  if (axis === 'y') return [c, 0, -s, 0, 1, 0, s, 0, c];
  return [c, s, 0, -s, c, 0, 0, 0, 1];
}

function mat3Mul(a, b) {
  const out = new Array(9);
  for (let col = 0; col < 3; col++) {
    const bx = b[col * 3], by = b[col * 3 + 1], bz = b[col * 3 + 2];
    out[col * 3]     = a[0] * bx + a[3] * by + a[6] * bz;
    out[col * 3 + 1] = a[1] * bx + a[4] * by + a[7] * bz;
    out[col * 3 + 2] = a[2] * bx + a[5] * by + a[8] * bz;
  }
  return out;
}

function mat3Vec(m, v) {
  return [
    m[0] * v[0] + m[3] * v[1] + m[6] * v[2],
    m[1] * v[0] + m[4] * v[1] + m[7] * v[2],
    m[2] * v[0] + m[5] * v[1] + m[8] * v[2],
  ];
}

function mat3SnapInt(m) {
  return m.map(v => {
    const r = Math.round(v);
    return r === 0 ? 0 : r;
  });
}

function makeMat4FromBasis(U, V, N, O) {
  return new Float32Array([
    U[0], U[1], U[2], 0,
    V[0], V[1], V[2], 0,
    N[0], N[1], N[2], 0,
    O[0], O[1], O[2], 1,
  ]);
}

function makeMat4FromMat3Pos(m, pos) {
  return new Float32Array([
    m[0], m[1], m[2], 0,
    m[3], m[4], m[5], 0,
    m[6], m[7], m[8], 0,
    pos[0], pos[1], pos[2], 1,
  ]);
}

// Curva táctil con suave ease-in-out y ligero rebote elástico al encajar (2.4%)
function easeRubik(u) {
  const t = Math.max(0, Math.min(1, u));
  if (t < 0.82) {
    const p = t / 0.82;
    const s = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
    return s * 1.024;
  }
  const q = (t - 0.82) / 0.18;
  return 1.024 - 0.024 * (q * q * (3 - 2 * q));
}

// PRNG determinista para el Reto Diario (semilla = YYYYMMDD)
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function getTodayDateTag() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/**
 * Construye la malla sólida metálica biselada de cada cubie del Cubo de Rubik
 * (crea las icónicas ranuras oscuras limpias entre los 9 tiles de cada cara).
 */
export function buildCubieCoreMesh(engine) {
  const b = new VoxelMeshBuilder(512);
  const bodyRGB = [24, 28, 38];
  const bevelRGB = [42, 48, 64];
  const gCore = b.nextGroup();
  // Bloque central sólido ligeramente metido para no chocar con el suelo de los tiles
  b.box(-6.12, -6.12, -6.12, 6.12, 6.12, 6.12, bodyRGB, { mat: MAT_METAL, group: gCore });
  // Marcos biselados sutiles en los 3 ejes para el brillo de arista arquitectónica
  b.box(-6.34, -5.85, -5.85, 6.34, 5.85, 5.85, bevelRGB, { mat: MAT_STONE, group: gCore });
  b.box(-5.85, -6.34, -5.85, 5.85, 6.34, 5.85, bevelRGB, { mat: MAT_STONE, group: gCore });
  b.box(-5.85, -5.85, -6.34, 5.85, 5.85, 6.34, bevelRGB, { mat: MAT_STONE, group: gCore });
  return engine.uploadStaticMesh(b);
}

/**
 * Malla del núcleo central del cubo (tapa el hueco interior cuando gira una capa!).
 */
export function buildInnerHubMesh(engine) {
  const b = new VoxelMeshBuilder(128);
  b.box(-10.5, -10.5, -10.5, 10.5, 10.5, 10.5, [18, 21, 30], { mat: MAT_METAL, group: 1 });
  return engine.uploadStaticMesh(b);
}

export class RubikCubeController {
  constructor(engine, resolveTileMesh) {
    this.engine = engine;
    this.resolveTileMesh = resolveTileMesh;
    this.cubieCoreMesh = buildCubieCoreMesh(engine);
    this.innerHubMesh = buildInnerHubMesh(engine);

    this.presetId = 'nuevas';
    this.cubies = [];
    this.queue = [];
    this.activeMove = null;
    this.history = [];
    this.onSnapSound = null;
    this.onSolved = null;

    // Estado del Reto Diario (Daily Spain Cube)
    this.dailyMode = false;
    this.dailyDateTag = getTodayDateTag();
    this.dailyMoves = 0;
    this.dailyElapsed = 0;
    this.dailySolved = false;
    this.dailyPar = 5;

    this.loadPreset('nuevas');
  }

  /**
   * Construye las 26 piezas cubies con sus 54 tiles de ciudades españolas.
   */
  loadPreset(presetId = 'nuevas', opts = {}) {
    const preset = RUBIK_PRESETS[presetId] || RUBIK_PRESETS.nuevas;
    this.presetId = preset.id;
    this.queue.length = 0;
    this.activeMove = null;
    this.history.length = 0;
    this.dailyMode = !!preset.isDaily;
    this.dailyDateTag = getTodayDateTag();
    this.dailyMoves = 0;
    this.dailyElapsed = 0;
    this.dailySolved = false;

    // Mapa temporal de los 26 cubies indexados por "ix,iy,iz"
    const cubieMap = new Map();
    for (let ix = -1; ix <= 1; ix++) {
      for (let iy = -1; iy <= 1; iy++) {
        for (let iz = -1; iz <= 1; iz++) {
          if (ix === 0 && iy === 0 && iz === 0) continue;
          const key = `${ix},${iy},${iz}`;
          cubieMap.set(key, {
            pos: [ix, iy, iz],
            rot: mat3Identity(),
            stickers: [],
          });
        }
      }
    }

    // Asignar los 9 tiles de cada una de las 6 caras a sus cubies correspondientes
    for (let fi = 0; fi < 6; fi++) {
      const face = RUBIK_FACES[fi];
      const mood = preset.moods ? preset.moods[fi] : null;
      const customList = preset.customFaces ? preset.customFaces[fi] : null;
      const cityId = preset.faces ? preset.faces[fi] : null;
      const city = cityId ? CITY_MAP[cityId] : null;

      // Posiciones ordenadas (col, row) para customFaces (9 slots en orden visual)
      const gridCoords = [
        [0, 0], [0, -1], [-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [0, 1], [1, 1],
      ];

      for (let ti = 0; ti < 9; ti++) {
        let col, row, tileKey, sourceCityId;
        if (customList) {
          [col, row] = gridCoords[ti];
          tileKey = customList[ti];
          sourceCityId = tileKey.split(':')[0];
        } else if (city) {
          const def = city.tiles[ti];
          col = def.col;
          row = def.row;
          tileKey = `${city.id}:${def.id}`;
          sourceCityId = city.id;
        } else {
          continue;
        }

        const ix = face.N[0] + col * face.U[0] + row * face.V[0];
        const iy = face.N[1] + col * face.U[1] + row * face.V[1];
        const iz = face.N[2] + col * face.U[2] + row * face.V[2];
        const cubie = cubieMap.get(`${ix},${iy},${iz}`);
        if (!cubie) continue;
        cubie.stickers.push({
          homeFace: fi,
          sourceCityId,
          tileKey,
          tm: this.resolveTileMesh(tileKey),
          U: face.U.slice(),
          V: face.V.slice(),
          N: face.N.slice(),
          mood: mood ? mood.slice() : null,
        });
      }
    }

    this.cubies = Array.from(cubieMap.values());

    // Si es Reto Diario (y no se pide sin mezclar), aplicar la mezcla determinista del día (5 giros)
    if (this.dailyMode && !opts.skipDailyScramble) {
      this._applyDailyScramble();
    }
  }

  _applyDailyScramble() {
    const numSeed = parseInt(this.dailyDateTag.replace(/-/g, ''), 10) || 20261216;
    const rng = mulberry32(numSeed * 2654435761);
    const axes = ['x', 'y', 'z'];
    const layers = [-1, 1];
    let lastAxis = '';
    this.dailyPar = 5;
    for (let i = 0; i < this.dailyPar; i++) {
      let axis = axes[(rng() * axes.length) | 0];
      while (axis === lastAxis) axis = axes[(rng() * axes.length) | 0];
      lastAxis = axis;
      const layer = layers[(rng() * layers.length) | 0];
      const dir = rng() < 0.5 ? 1 : -1;
      this._commitMoveInstant({ axis, layer, dir });
      this.history.push({ axis, layer, dir });
    }
    this.dailyMoves = 0;
    this.dailyElapsed = 0;
    this.dailySolved = false;
  }

  /**
   * Encola un giro de capa 90° con animación elástica y sonido táctil.
   */
  enqueueMove(moveSpec, opts = {}) {
    const m = typeof moveSpec === 'string' ? RUBIK_MOVES[moveSpec] : moveSpec;
    if (!m) return;
    this.queue.push({
      axis: m.axis,
      layer: m.layer,
      dir: m.dir,
      duration: opts.duration ?? 0.44,
      recordHistory: opts.recordHistory !== false,
      isSolveStep: !!opts.isSolveStep,
      isUserMove: !!opts.isUserMove,
      elapsed: 0,
    });
  }

  scramble(count = 7) {
    const axes = ['x', 'y', 'z'];
    const layers = [-1, 1];
    let lastAxis = '';
    for (let i = 0; i < count; i++) {
      let axis = axes[(Math.random() * axes.length) | 0];
      while (axis === lastAxis) axis = axes[(Math.random() * axes.length) | 0];
      lastAxis = axis;
      const layer = layers[(Math.random() * layers.length) | 0];
      const dir = Math.random() < 0.5 ? 1 : -1;
      this.enqueueMove({ axis, layer, dir }, { duration: 0.28, recordHistory: true });
    }
    if (this.dailyMode) {
      this.dailyMoves = 0;
      this.dailyElapsed = 0;
      this.dailySolved = false;
    }
  }

  /**
   * Auto-Solve animado en cámara rápida: revierte limpiamente toda la pila de giros.
   */
  autoSolve() {
    // Terminar cualquier giro pendiente en cola primero (o descartarlo)
    if (this.queue.length > 0) {
      for (const q of this.queue) {
        if (q.recordHistory) this.history.push({ axis: q.axis, layer: q.layer, dir: q.dir });
      }
      this.queue.length = 0;
    }
    if (this.activeMove && this.activeMove.recordHistory && !this.activeMove.pushedToHistory) {
      this.history.push({ axis: this.activeMove.axis, layer: this.activeMove.layer, dir: this.activeMove.dir });
      this.activeMove.pushedToHistory = true;
    }
    const rev = this.history.slice().reverse();
    this.history.length = 0;
    for (const h of rev) {
      this.enqueueMove({ axis: h.axis, layer: h.layer, dir: -h.dir }, { duration: 0.24, recordHistory: false, isSolveStep: true });
    }
  }

  _commitMoveInstant(move) {
    const axisIdx = move.axis === 'x' ? 0 : move.axis === 'y' ? 1 : 2;
    const R = mat3SnapInt(mat3RotAxis(move.axis, move.dir * Math.PI * 0.5));
    for (const c of this.cubies) {
      if (c.pos[axisIdx] !== move.layer) continue;
      const np = mat3Vec(R, c.pos);
      c.pos = [Math.round(np[0]), Math.round(np[1]), Math.round(np[2])];
      c.rot = mat3SnapInt(mat3Mul(R, c.rot));
    }
  }

  /**
   * Comprueba si cada una de las 6 caras actuales tiene sus 9 tiles del mismo grupo original.
   */
  isSolved() {
    const faceBuckets = new Map();
    for (const c of this.cubies) {
      for (const st of c.stickers) {
        const wn = mat3Vec(c.rot, st.N);
        const key = `${Math.round(wn[0])},${Math.round(wn[1])},${Math.round(wn[2])}`;
        if (!faceBuckets.has(key)) faceBuckets.set(key, st.homeFace);
        else if (faceBuckets.get(key) !== st.homeFace) return false;
      }
    }
    return true;
  }

  /**
   * Devuelve el ID de la ciudad actualmente centrada en la cara superior (+Z) para "Aterrizar en Dron".
   */
  getTopFaceCityId() {
    for (const c of this.cubies) {
      if (c.pos[0] === 0 && c.pos[1] === 0 && c.pos[2] === 1 && c.stickers[0]) {
        return c.stickers[0].sourceCityId || 'ronda';
      }
    }
    return 'ronda';
  }

  getDailyShareText() {
    const secs = Math.max(1, Math.round(this.dailyElapsed));
    const status = this.dailySolved ? `Solved in ${this.dailyMoves} moves · ${secs}s` : `${this.dailyMoves} moves · ${secs}s`;
    return `Voxel Spain Cube #${this.dailyDateTag}\n${status}\nhttps://itsfinidi.github.io/voxel-studio/?view=rubik&cube=diario`;
  }

  update(dt) {
    if (this.dailyMode && !this.dailySolved) {
      this.dailyElapsed += dt;
    }

    if (!this.activeMove && this.queue.length > 0) {
      this.activeMove = this.queue.shift();
      this.activeMove.elapsed = 0;
    }

    if (this.activeMove) {
      this.activeMove.elapsed += dt;
      if (this.activeMove.elapsed >= this.activeMove.duration) {
        const m = this.activeMove;
        this._commitMoveInstant(m);
        if (m.recordHistory && !m.pushedToHistory) {
          this.history.push({ axis: m.axis, layer: m.layer, dir: m.dir });
        }
        if (m.isUserMove && this.dailyMode && !this.dailySolved) {
          this.dailyMoves++;
        }
        this.activeMove = null;
        if (this.onSnapSound) this.onSnapSound(m.isSolveStep ? 1.24 : 1.0);
        if (this.dailyMode && !this.dailySolved && this.isSolved()) {
          this.dailySolved = true;
          if (this.onSolved) this.onSolved();
        }
      }
    }
  }

  /**
   * Evalúa una secuencia de giros 100 % determinista para un tiempo exacto `t` (usado en Reel 60 fps y Loop 6 s!).
   */
  applyDeterministicSequence(presetId, moves, t) {
    this.loadPreset(presetId, { skipDailyScramble: true });
    for (const step of moves) {
      const t0 = step.t0;
      const dur = step.dur ?? 0.55;
      if (t >= t0 + dur) {
        this._commitMoveInstant(step);
      } else if (t > t0) {
        this.activeMove = {
          axis: step.axis,
          layer: step.layer,
          dir: step.dir,
          duration: dur,
          elapsed: t - t0,
        };
        break;
      }
    }
  }

  /**
   * Intersección rayo-caja contra la envolvente del Cubo Rubik 3×3×3.
   * Devuelve { hitP, hitN, cubiePos: [ix, iy, iz] } si toca una cara, o null si cae fuera (para orbitar cámara).
   */
  pickCubeFace(rayOrigin, rayDir, time = 0) {
    const bobZ = Math.sin(time * 1.45) * 0.35;
    const half = RUBIK_PITCH * 1.5 + 0.35;
    const minB = [-half, -half, -half + bobZ];
    const maxB = [ half,  half,  half + bobZ];

    let tNear = -Infinity;
    let tFar = Infinity;
    let hitAxis = -1;
    let hitSign = 0;

    for (let i = 0; i < 3; i++) {
      const o = rayOrigin[i];
      const d = rayDir[i];
      if (Math.abs(d) < 1e-6) {
        if (o < minB[i] || o > maxB[i]) return null;
      } else {
        let t1 = (minB[i] - o) / d;
        let t2 = (maxB[i] - o) / d;
        let s1 = -1;
        if (t1 > t2) {
          const tmp = t1; t1 = t2; t2 = tmp;
          s1 = 1;
        }
        if (t1 > tNear) {
          tNear = t1;
          hitAxis = i;
          hitSign = s1;
        }
        if (t2 < tFar) tFar = t2;
        if (tNear > tFar || tFar < 0) return null;
      }
    }
    if (hitAxis < 0 || tNear < 0) return null;

    const hitP = [
      rayOrigin[0] + rayDir[0] * tNear,
      rayOrigin[1] + rayDir[1] * tNear,
      rayOrigin[2] + rayDir[2] * tNear,
    ];
    const hitN = [0, 0, 0];
    hitN[hitAxis] = hitSign;

    const clampI = v => Math.max(-1, Math.min(1, Math.round(v)));
    const cubiePos = [
      hitAxis === 0 ? hitSign : clampI(hitP[0] / RUBIK_PITCH),
      hitAxis === 1 ? hitSign : clampI(hitP[1] / RUBIK_PITCH),
      hitAxis === 2 ? hitSign : clampI((hitP[2] - bobZ) / RUBIK_PITCH),
    ];
    return { hitP, hitN, cubiePos };
  }

  /**
   * Traduce un arrastre 2D en pantalla sobre una cara tocada del cubo al giro exacto { axis, layer, dir } por regla de la mano derecha!
   */
  resolveDragMove(pick, screenDx, screenDy) {
    if (!pick) return null;
    const { hitP, hitN, cubiePos } = pick;
    const aspect = this.engine.w / Math.max(1, this.engine.h);
    // Vector de arrastre en coordenadas cuadradas proporcionales (Y pantalla invertida respecto a NDC)
    const dragLen = Math.hypot(screenDx, screenDy);
    if (dragLen < 1) return null;
    const dnx = screenDx / dragLen;
    const dny = -screenDy / dragLen;

    // Los dos ejes tangentes del cubo perpendiculares a la normal hitN
    const tangents = [];
    if (hitN[0] === 0) tangents.push([1, 0, 0]);
    if (hitN[1] === 0) tangents.push([0, 1, 0]);
    if (hitN[2] === 0) tangents.push([0, 0, 1]);

    const p0 = this.engine.projectToNDC(hitP);
    let bestT = null;
    let bestScore = 0;
    let bestSign = 1;

    for (const T of tangents) {
      const p1 = this.engine.projectToNDC([hitP[0] + T[0] * 4.0, hitP[1] + T[1] * 4.0, hitP[2] + T[2] * 4.0]);
      // Escalar X por aspect para que el producto escalar coincida exactamente con píxeles reales de pantalla
      const sx = (p1[0] - p0[0]) * aspect;
      const sy = (p1[1] - p0[1]);
      const sl = Math.hypot(sx, sy);
      if (sl < 1e-5) continue;
      const dot = (dnx * sx + dny * sy) / sl;
      if (Math.abs(dot) > bestScore) {
        bestScore = Math.abs(dot);
        bestT = T;
        bestSign = dot >= 0 ? 1 : -1;
      }
    }
    if (!bestT || bestScore < 0.25) return null;

    const pull = [bestT[0] * bestSign, bestT[1] * bestSign, bestT[2] * bestSign];
    // Regla de la mano derecha: rotVec = hitN × pull
    const rx = hitN[1] * pull[2] - hitN[2] * pull[1];
    const ry = hitN[2] * pull[0] - hitN[0] * pull[2];
    const rz = hitN[0] * pull[1] - hitN[1] * pull[0];

    if (Math.abs(rx) > 0.5) return { axis: 'x', layer: cubiePos[0], dir: rx > 0 ? 1 : -1 };
    if (Math.abs(ry) > 0.5) return { axis: 'y', layer: cubiePos[1], dir: ry > 0 ? 1 : -1 };
    if (Math.abs(rz) > 0.5) return { axis: 'z', layer: cubiePos[2], dir: rz > 0 ? 1 : -1 };
    return null;
  }

  /**
   * Genera todos los staticDraws (26 cubies metálicos + núcleo + 54 dioramas arquitectónicos)
   * y anima en vivo con gravedad local los actores dinámicos (coches, barcos, teleférico, cascadas, molinos) en las 6 caras!
   */
  buildStaticDraws(time = 0, dynBuilder = null, boost = 0, env = null) {
    const draws = [];
    // Flotación levísima del cubo en el espacio de estudio
    const bobZ = Math.sin(time * 1.45) * 0.35;

    // Núcleo central oscuro (evita cualquier rendija al girar)
    draws.push({
      mesh: this.innerHubMesh,
      model: makeMat4FromMat3Pos(mat3Identity(), [0, 0, bobZ]),
      visible: true,
    });

    const mv = this.activeMove;
    let axisIdx = -1;
    let animR = null;
    let expandAmt = 0;
    if (mv) {
      axisIdx = mv.axis === 'x' ? 0 : mv.axis === 'y' ? 1 : 2;
      const u = Math.max(0, Math.min(1, mv.elapsed / mv.duration));
      const ang = easeRubik(u) * mv.dir * Math.PI * 0.5;
      animR = mat3RotAxis(mv.axis, ang);
      // Micro-expansión elástica durante el giro para que torres altas libren limpiamente!
      expandAmt = Math.sin(u * Math.PI) * 1.15;
    }

    for (const c of this.cubies) {
      const inSlice = mv && c.pos[axisIdx] === mv.layer;
      let cx = c.pos[0] * RUBIK_PITCH;
      let cy = c.pos[1] * RUBIK_PITCH;
      let cz = c.pos[2] * RUBIK_PITCH;
      let rot = c.rot;

      if (inSlice && animR) {
        // Expansión axial y radial sutil durante el giro
        const rBoost = 1.0 + expandAmt * 0.032;
        cx *= rBoost;
        cy *= rBoost;
        cz *= rBoost;
        if (axisIdx === 0) cx += mv.layer * expandAmt;
        else if (axisIdx === 1) cy += mv.layer * expandAmt;
        else cz += mv.layer * expandAmt;
        [cx, cy, cz] = mat3Vec(animR, [cx, cy, cz]);
        rot = mat3Mul(animR, c.rot);
      }
      cz += bobZ;

      // 1. Bloque metálico biselado del cubie
      draws.push({
        mesh: this.cubieCoreMesh,
        model: makeMat4FromMat3Pos(rot, [cx, cy, cz]),
        visible: true,
      });

      // 2. Cada diorama 3D pegado a sus caras exteriores + vida animada con gravedad local!
      for (const st of c.stickers) {
        const wU = mat3Vec(rot, st.U);
        const wV = mat3Vec(rot, st.V);
        const wN = mat3Vec(rot, st.N);
        const ox = cx + wN[0] * RUBIK_STICKER_DIST;
        const oy = cy + wN[1] * RUBIK_STICKER_DIST;
        const oz = cz + wN[2] * RUBIK_STICKER_DIST;
        const model = makeMat4FromBasis(wU, wV, wN, [ox, oy, oz]);
        draws.push({
          mesh: st.tm.mesh,
          model,
          mood: st.mood,
          visible: true,
        });
        // Gravedad local viva en las 6 caras (coches, veleros, teleférico Teide, cascada Ronda, molinos, fuentes!)
        if (dynBuilder && st.tm.def.anim) {
          const stEnv = (st.mood && st.mood[0] >= 0 && env)
            ? { ...env, nightFactor: st.mood[0] }
            : (env || { weather: 'clear', nightFactor: 0, fireworks: false });
          dynBuilder.setTransform(model);
          st.tm.def.anim(dynBuilder, 0, 0, 0, time, boost, stEnv);
        }
      }
    }

    if (dynBuilder) dynBuilder.setTransform(null);
    return draws;
  }
}
