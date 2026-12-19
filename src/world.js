/**
 * Voxel Studio v7.0 — Orquestador de Ciudades Modulares (18 Ciudades · 162 Tiles · Cubo Rubik 3×3×3 · Mapa · Dron 3D)
 * - Caché GPU de las 162 piezas (18 ciudades × 9 tiles) para cambio instantáneo, mezclas 3×3 / 4×4 y 3 Cubos Rubik
 * - Cámara isométrica ortográfica + Modo Dron 3D + Cubo de Rubik 3×3×3 flotante con 6 temáticas y Reto Diario
 */

import { VoxelMeshBuilder, WebGLVoxelEngine } from './webgl-voxel.js';
import { CITY_LIST, CITY_MAP, MIX_PRESETS, MIX_SLOTS, MIX_SLOTS_4X4 } from './cities/index.js';
import { RUBIK_PRESETS, RubikCubeController } from './rubik.js';
import { STYLES, RETRO_STYLE_IDS, sampleTimeOfDay } from './styles.js';

const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = t => {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
};
const easeInCubic = t => {
  const c = clamp(t, 0, 1);
  return c * c * c;
};
const easeOutCubic = t => {
  const c = clamp(t, 0, 1);
  return 1 - (1 - c) * (1 - c) * (1 - c);
};

export const REEL_DURATION = 30.0;
export const MIX_REEL_DURATION = 24.0;

const MIX_REEL_SWAPS = [
  { t: 5.5, slot: 6, key: 'sevilla:torre-oro' },
  { t: 6.7, slot: 4, key: 'madrid:sol' },
  { t: 7.9, slot: 8, key: 'bilbao:puente-colgante' },
  { t: 9.1, slot: 3, key: 'valencia:ayuntamiento-falla' },
];

export class ModularCityWorld {
  constructor(canvas, width = 960, height = 540) {
    this.engine = new WebGLVoxelEngine(canvas, width, height);
    this.dynBuilder = new VoxelMeshBuilder(20480);
    this.cityCache = new Map();
    this.city = null;
    this.tileMeshes = [];
    this.actionBoost = 0;

    // Estado interactivo de ensamblado y cámara (yaw + pitch libre!)
    this.assembleMode = 'assembled';
    this.assembleValue = 1.0;
    this.explodeGap = 0.0;
    this.focusTileId = 'all';

    // Estado del modo "Mezcla tu España" (3×3 = 9 slots o 4×4 = 16 slots!)
    this.mixGridSize = 3;
    this.mixKeys = MIX_PRESETS.iconica.slots.slice();
    this.mixPrevKeys = MIX_PRESETS.iconica.slots.slice();
    this.mixSwapProgress = new Array(16).fill(1.0);
    this.mixPresetName = MIX_PRESETS.iconica.name;

    this.camTarget = [0, 0, 1.35];
    this.camHalfH = 17.6;
    this.camPitch = 0.60;
    this.lastCamera = { yaw: Math.PI * 0.25, pitch: 0.60, target: [0, 0, 1.35], orthoHalfH: 17.6, perspective: false };

    this.rubik = new RubikCubeController(this.engine, key => this._resolveTileMesh(key));
    this.loadCity('ronda');
  }

  /**
   * Interpola suavemente un Vuelo Guiado en Dron (Tour cinematográfico) entre monumentos de cada ciudad.
   */
  _sampleDroneTour(city, time, isMega4) {
    const defaultTour = isMega4
      ? [
          { target: [-6.0, -6.0, 3.4], dist: 24.5, yaw: 0.45, pitch: 0.30 },
          { target: [ 6.0, -6.0, 3.8], dist: 23.0, yaw: 1.25, pitch: 0.28 },
          { target: [ 6.0,  6.0, 3.6], dist: 24.0, yaw: 2.05, pitch: 0.32 },
          { target: [-6.0,  6.0, 3.4], dist: 25.0, yaw: 2.85, pitch: 0.28 },
        ]
      : [
          { target: [0.0, 0.0, 3.2], dist: 16.5, yaw: 0.52, pitch: 0.26 },
          { target: [-10.0, 8.0, 3.6], dist: 18.0, yaw: 1.32, pitch: 0.30 },
          { target: [10.0, 6.0, 3.0], dist: 17.5, yaw: 2.18, pitch: 0.28 },
          { target: [0.0, -10.0, 3.2], dist: 18.5, yaw: 3.05, pitch: 0.32 },
        ];
    const pts = (!isMega4 && city?.droneTour?.length) ? city.droneTour : defaultTour;
    const segDur = 4.6;
    const total = pts.length;
    const raw = (time / segDur) % total;
    const idx = Math.floor(raw);
    const nextIdx = (idx + 1) % total;
    const u = smoothstep(raw - idx);
    const a = pts[idx], b = pts[nextIdx];
    // Ángulo continuo más corto en yaw
    let dyaw = b.yaw - a.yaw;
    while (dyaw > Math.PI) dyaw -= Math.PI * 2;
    while (dyaw < -Math.PI) dyaw += Math.PI * 2;
    return {
      target: [
        lerp(a.target[0], b.target[0], u),
        lerp(a.target[1], b.target[1], u),
        lerp(a.target[2], b.target[2], u),
      ],
      dist: lerp(a.dist, b.dist, u),
      yaw: a.yaw + dyaw * u,
      pitch: lerp(a.pitch, b.pitch, u),
    };
  }

  _getOrBuildCity(cityId) {
    if (this.cityCache.has(cityId)) return this.cityCache.get(cityId);
    const city = CITY_MAP[cityId];
    if (!city) return null;
    const tileMeshes = [];
    for (const def of city.tiles) {
      const builder = new VoxelMeshBuilder(4096);
      def.build(builder);
      const mesh = this.engine.uploadStaticMesh(builder);
      tileMeshes.push({ def, mesh });
    }
    const entry = { city, tileMeshes };
    this.cityCache.set(cityId, entry);
    return entry;
  }

  _resolveTileMesh(key) {
    const [cityId, tileId] = (key || 'madrid:sol').split(':');
    const entry = this._getOrBuildCity(cityId);
    if (!entry) return this._getOrBuildCity('madrid').tileMeshes[0];
    return entry.tileMeshes.find(tm => tm.def.id === tileId) || entry.tileMeshes[0];
  }

  loadCity(cityId) {
    const entry = this._getOrBuildCity(cityId);
    if (!entry) return;
    this.city = entry.city;
    this.tileMeshes = entry.tileMeshes;
  }

  getActiveMixSlots() {
    return this.mixGridSize === 4 ? MIX_SLOTS_4X4 : MIX_SLOTS;
  }

  setMixGridSize(size, instant = false) {
    const nextSize = size === 4 ? 4 : 3;
    if (nextSize === this.mixGridSize && this.mixKeys.length === nextSize * nextSize) return;
    this.mixGridSize = nextSize;
    if (nextSize === 4) {
      this.applyMixPreset('mega16', instant);
    } else {
      this.applyMixPreset('iconica', instant);
    }
  }

  setMixSlot(slotIdx, key, instant = false) {
    const count = this.mixGridSize * this.mixGridSize;
    if (slotIdx < 0 || slotIdx >= count) return;
    this.mixPrevKeys[slotIdx] = this.mixKeys[slotIdx];
    this.mixKeys[slotIdx] = key;
    this.mixSwapProgress[slotIdx] = instant ? 1.0 : 0.0;
    this.mixPresetName = this.mixGridSize === 4 ? 'Mega 4×4' : 'Personalizada';
  }

  setMixKeysFromArray(keys, gridSize = 3, label = 'Compartida') {
    const count = gridSize === 4 ? 16 : 9;
    this.mixGridSize = gridSize === 4 ? 4 : 3;
    const fallback = (gridSize === 4 ? MIX_PRESETS.mega16 : MIX_PRESETS.iconica).slots;
    this.mixKeys = Array.from({ length: count }, (_, i) => keys[i] || fallback[i]);
    this.mixPrevKeys = this.mixKeys.slice();
    this.mixSwapProgress = new Array(count).fill(1.0);
    this.mixPresetName = label;
  }

  applyMixPreset(presetId, instant = false) {
    const preset = MIX_PRESETS[presetId];
    if (!preset) return;
    const nextGrid = preset.grid || 3;
    const count = nextGrid * nextGrid;
    const prev = this.mixKeys.slice();
    this.mixGridSize = nextGrid;
    this.mixKeys = preset.slots.slice(0, count);
    this.mixPrevKeys = Array.from({ length: count }, (_, i) => prev[i] || this.mixKeys[i]);
    this.mixPresetName = preset.name;
    this.mixSwapProgress = new Array(count).fill(1.0);
    for (let i = 0; i < count; i++) {
      this.mixSwapProgress[i] = instant ? 1.0 : (i === 0 ? -0.14 : -(count - 1 - i) * 0.02);
    }
  }

  randomizeMix() {
    const count = this.mixGridSize * this.mixGridSize;
    const picked = [];
    const used = new Set();
    // Garantiza representación de las 10 ciudades (en 3×3 toma 9 distintas, en 4×4 las 10 + 6 extras)
    const shuffledCities = CITY_LIST.slice().sort(() => Math.random() - 0.5);
    for (const c of shuffledCities) {
      if (picked.length >= count) break;
      const t = c.tiles[(Math.random() * c.tiles.length) | 0];
      const key = `${c.id}:${t.id}`;
      picked.push(key);
      used.add(key);
    }
    const pool = CITY_LIST.flatMap(c => c.tiles.map(t => `${c.id}:${t.id}`));
    while (picked.length < count) {
      const k = pool[(Math.random() * pool.length) | 0];
      if (!used.has(k)) { picked.push(k); used.add(k); }
    }
    for (let i = picked.length - 1; i > 0; i--) {
      const j = (Math.random() * (i + 1)) | 0;
      [picked[i], picked[j]] = [picked[j], picked[i]];
    }
    this.mixPrevKeys = this.mixKeys.slice();
    this.mixKeys = picked.slice(0, count);
    this.mixPresetName = this.mixGridSize === 4 ? 'Mega Aleatoria' : 'Aleatoria';
    this.mixSwapProgress = new Array(count).fill(1.0);
    for (let i = 0; i < count; i++) {
      this.mixSwapProgress[i] = i === 0 ? -0.14 : -(count - 1 - i) * 0.02;
    }
  }

  resize(w, h) {
    this.engine.resize(w, h);
  }

  triggerAction() {
    this.actionBoost = 1.0;
  }

  getCenterTileId() {
    return this.city?.tiles[0]?.id || 'sol';
  }

  setAssembleMode(mode) {
    this.assembleMode = mode;
    const centerId = this.getCenterTileId();
    if (mode === 'single') this.focusTileId = centerId;
    else if (this.focusTileId === centerId && mode === 'assembled') this.focusTileId = 'all';
  }

  setFocusTile(tileId) {
    this.focusTileId = tileId || 'all';
  }

  /**
   * Raycasting 3D exacto sobre las 6 caras del Cubo de Rubik para girar capas arrastrando con el ratón/dedo.
   */
  pickRubikFace(ndcX, ndcY, time = 0) {
    const ray = this.engine.getCameraRay(ndcX, ndcY, this.lastCamera);
    return this.rubik.pickCubeFace(ray.origin, ray.dir, time);
  }

  /**
   * Traduce un clic en el canvas al slot exacto de la cuadrícula 3×3 o 4×4.
   */
  pickGridCoord(ndcX, ndcY, isMix = false) {
    const [wx, wy] = this.engine.pickGround(ndcX, ndcY, this.lastCamera, 0.8);
    const step = (this.city?.tileSize || 12.0) + this.explodeGap;
    if (isMix && this.mixGridSize === 4) {
      const col = Math.floor(wx / step) + 0.5;
      const row = Math.floor(wy / step) + 0.5;
      if (col < -1.6 || col > 1.6 || row < -1.6 || row > 1.6) return null;
      return { col, row };
    }
    const col = Math.round(wx / step);
    const row = Math.round(wy / step);
    if (col < -1 || col > 1 || row < -1 || row > 1) return null;
    return { col, row };
  }

  update(dt, isMix = false, isRubik = false) {
    this.actionBoost = Math.max(0, this.actionBoost - dt * 0.42);
    if (isRubik) {
      this.rubik.update(dt);
      return;
    }

    for (let i = 0; i < this.mixSwapProgress.length; i++) {
      if (this.mixSwapProgress[i] < 1.0) {
        this.mixSwapProgress[i] = Math.min(1.0, this.mixSwapProgress[i] + dt * 1.05);
      }
    }

    const targetAssemble = this.assembleMode === 'single' ? 0.0 : 1.0;
    const targetGap = this.assembleMode === 'exploded' ? 2.6 : 0.0;
    const k = Math.min(1, dt * 2.4);
    this.assembleValue = lerp(this.assembleValue, targetAssemble, k);
    this.explodeGap = lerp(this.explodeGap, targetGap, Math.min(1, dt * 4.5));

    const is4 = isMix && this.mixGridSize === 4;
    let tx = 0, ty = 0, tz = 1.35;
    let halfH = is4
      ? (this.assembleMode === 'exploded' ? 26.8 : 23.0)
      : (this.assembleMode === 'exploded' ? 20.2 : 17.6);
    if (!isMix && this.focusTileId !== 'all' && this.city) {
      const tDef = this.city.tiles.find(t => t.id === this.focusTileId);
      if (tDef) {
        const s = this.city.tileSize + this.explodeGap;
        tx = tDef.col * s * (this.assembleMode === 'single' ? 0 : 1);
        ty = tDef.row * s * (this.assembleMode === 'single' ? 0 : 1);
        tz = 1.8;
        halfH = 7.4;
      }
    }
    const ck = Math.min(1, dt * 4.2);
    this.camTarget[0] = lerp(this.camTarget[0], tx, ck);
    this.camTarget[1] = lerp(this.camTarget[1], ty, ck);
    this.camTarget[2] = lerp(this.camTarget[2], tz, ck);
    this.camHalfH = lerp(this.camHalfH, halfH, ck);
  }

  _computeTileDraws(tileSize, tileEntries, assembleProgress, gap, swapProgressArr = null) {
    const S = tileSize;
    const total = tileEntries.length;
    const draws = [];
    for (let i = 0; i < total; i++) {
      const item = tileEntries[i];
      const { col, row, order } = item.slot;
      const finalX = col * (S + gap);
      const finalY = row * (S + gap);
      const isCenter = Math.abs(col) < 0.01 && Math.abs(row) < 0.01;
      const dirLen = Math.hypot(col, row) || 1;
      const dirX = isCenter ? 0.7071 : col / dirLen;
      const dirY = isCenter ? 0.7071 : row / dirLen;

      if (swapProgressArr && swapProgressArr[i] < 0.999) {
        const sp = clamp(swapProgressArr[i], 0, 1);
        const split = isCenter ? 0.42 : 0.45;
        if (sp < split) {
          const uOut = sp / split;
          if (uOut >= 0.995) {
            draws.push({ tm: item.prevTm || item.tm, visible: false, offset: [finalX + dirX * 30, finalY + dirY * 30, -10], localProgress: 0 });
            continue;
          }
          const eOut = easeInCubic(uOut);
          const slideDist = 26.0 * eOut;
          draws.push({
            tm: item.prevTm || item.tm,
            visible: true,
            offset: [finalX + dirX * slideDist, finalY + dirY * slideDist, Math.sin(uOut * Math.PI) * 1.10 * (1 - uOut * 0.45)],
            localProgress: 1 - eOut,
          });
          continue;
        } else {
          const inSpan = isCenter ? 0.36 : (1 - split);
          const uIn = clamp((sp - split) / inSpan, 0, 1);
          const p = easeOutCubic(uIn);
          const slideDist = 26.0 * (1 - p);
          draws.push({
            tm: item.tm,
            visible: true,
            offset: [finalX + dirX * slideDist, finalY + dirY * slideDist, Math.sin(p * Math.PI) * 1.15 * (1 - p * 0.55)],
            localProgress: p,
          });
          continue;
        }
      }

      if (order === 0 && total <= 9) {
        draws.push({ tm: item.tm, visible: true, offset: [finalX, finalY, 0], localProgress: 1 });
        continue;
      }
      const stepSpan = total > 9 ? 0.044 : 0.085;
      const startP = total > 9 ? order * stepSpan : 0.06 + (order - 1) * stepSpan;
      const endP = startP + (total > 9 ? 0.30 : 0.34);
      const raw = clamp((assembleProgress - startP) / (endP - startP), 0, 1);
      if (raw <= 0.002) {
        draws.push({ tm: item.tm, visible: false, offset: [finalX + dirX * 32, finalY + dirY * 32, -10], localProgress: 0 });
        continue;
      }
      const p = easeOutCubic(raw);
      const slideDist = (total > 9 ? 28.0 : 24.0) * (1 - p);
      draws.push({
        tm: item.tm,
        visible: true,
        offset: [finalX + dirX * slideDist, finalY + dirY * slideDist, Math.sin(p * Math.PI) * 1.15 * (1 - p * 0.55)],
        localProgress: p,
      });
    }
    return draws;
  }

  /**
   * REEL v7.0 (30,0 s): Cubo de Rubik 3×3×3 (Gancho 0–5.6 s) + Ronda + Salamanca + Málaga + Mérida
   * + Cubo 6 Climas (Día/Noche/Nieve) + Mapa 18 Ciudades + Clímax Nocturno Auto-Solve & Fuegos!
   */
  getReelState(reelTime) {
    const t = reelTime % REEL_DURATION;
    const baseYaw = Math.PI * 0.25;

    /* ==================== ACTO 0: GANCHO CUBO DE RUBIK 3×3×3 EN ESTUDIO (0.0 – 5.6 s) ==================== */
    if (t < 5.6) {
      const u = t / 5.6;
      const eu = smoothstep(u);
      // 3 giros en vivo + micro-pausa + Auto-Solve en cámara rápida!
      const introMoves = [
        { t0: 0.55, dur: 0.62, axis: 'z', layer:  1, dir: -1 },
        { t0: 1.40, dur: 0.62, axis: 'x', layer:  1, dir: -1 },
        { t0: 2.25, dur: 0.62, axis: 'y', layer:  1, dir: -1 },
        { t0: 3.35, dur: 0.45, axis: 'y', layer:  1, dir:  1 },
        { t0: 3.90, dur: 0.45, axis: 'x', layer:  1, dir:  1 },
        { t0: 4.45, dur: 0.45, axis: 'z', layer:  1, dir:  1 },
      ];
      return {
        isRubik: true,
        rubikPreset: 'nuevas',
        rubikMoves: introMoves,
        rubikTime: t,
        plaqueText: 'SPAIN RUBIK CUBE · 6 CITIES · 54 MODULAR TILES',
        cityId: 'ronda', assemble: 1.0, gap: 0.0, styleId: 'estudio', todHour: null, weather: 'clear', fireworks: false,
        target: [0, 0, 0.5], halfH: 34.0, perspective: true, fov: 36 * Math.PI / 180,
        dist: lerp(124.0, 108.0, Math.sin(eu * Math.PI)),
        yaw: baseYaw - 0.16 + eu * 0.56,
        pitch: lerp(0.48, 0.38, Math.sin(eu * Math.PI)),
        caption: t < 3.2 ? '18 SPANISH CITIES · LIVE GRAVITY RUBIK CUBE' : 'DRAG ANY FACE TO TWIST · PURE WEBGL2 · ZERO LIBS',
        endCard: false,
      };
    }

    /* ==================== ACTO 1: RONDA — PUENTE NUEVO & EL TAJO (5.6 – 8.8 s) ==================== */
    if (t < 8.8) {
      const u = (t - 5.6) / 3.2;
      const eu = smoothstep(u);
      return {
        cityId: 'ronda', assemble: clamp(u * 1.65, 0, 1), gap: 0.0, styleId: 'hora-dorada', todHour: lerp(17.4, 18.4, eu), weather: 'clear', fireworks: false,
        target: [0.0, 0.0, lerp(2.8, 1.8, eu)], halfH: lerp(9.8, 17.6, Math.min(1, eu * 1.35)),
        yaw: baseYaw - 1.65 + eu * 0.26, pitch: 0.56, perspective: false,
        caption: 'NEW CITY #15 · RONDA · PUENTE NUEVO & EL TAJO GORGE', endCard: false,
      };
    }

    /* ==================== ACTO 2: SALAMANCA — PIEDRA DORADA & CASA LIS (8.8 – 12.0 s) ==================== */
    if (t < 12.0) {
      const u = (t - 8.8) / 3.2;
      const eu = smoothstep(u);
      return {
        cityId: 'salamanca', assemble: clamp(u * 1.65, 0, 1), gap: 0.0, styleId: 'hora-dorada', todHour: lerp(17.8, 19.6, eu), weather: 'clear', fireworks: false,
        target: [lerp(0.0, -4.5, eu), lerp(0.0, 4.5, eu), lerp(2.2, 1.8, eu)], halfH: lerp(8.8, 17.6, Math.min(1, eu * 1.4)),
        yaw: baseYaw + 0.08 - eu * 0.22, pitch: 0.54, perspective: false,
        caption: 'NEW CITY #16 · SALAMANCA · GOLDEN SANDSTONE & CASA LIS', endCard: false,
      };
    }

    /* ==================== ACTO 3: MÁLAGA — ALCAZABA & CUBO POMPIDOU (12.0 – 15.2 s) ==================== */
    if (t < 15.2) {
      const u = (t - 12.0) / 3.2;
      const eu = smoothstep(u);
      return {
        cityId: 'malaga', assemble: 1.0, gap: 0.0, styleId: 'sol-agosto', todHour: 15.4, weather: 'clear', fireworks: false,
        target: [lerp(0.0, 2.4, eu), lerp(10.0, 2.0, eu), lerp(2.6, 3.6, eu)], halfH: 15.0,
        perspective: true, fov: 45 * Math.PI / 180, dist: lerp(15.5, 19.2, eu),
        yaw: baseYaw + 0.24 - eu * 0.56, pitch: 0.28,
        caption: 'NEW CITY #17 · MÁLAGA · POMPIDOU CUBE & ALCAZABA', endCard: false,
      };
    }

    /* ==================== ACTO 4: MÉRIDA — TEATRO ROMANO & MILAGROS (15.2 – 18.4 s) ==================== */
    if (t < 18.4) {
      const u = (t - 15.2) / 3.2;
      const eu = smoothstep(u);
      return {
        cityId: 'merida', assemble: clamp(u * 1.65, 0, 1), gap: 0.0, styleId: 'hora-dorada', todHour: lerp(17.6, 20.4, eu), weather: 'clear', fireworks: false,
        target: [0.0, lerp(0.0, -4.2, eu), lerp(2.4, 2.2, eu)], halfH: lerp(9.0, 17.6, Math.min(1, eu * 1.4)),
        yaw: baseYaw - 0.10 + eu * 0.26, pitch: 0.54, perspective: false,
        caption: 'NEW CITY #18 · MÉRIDA · ROMAN THEATER & STORK AQUEDUCT', endCard: false,
      };
    }

    /* ==================== ACTO 5: CUBO 6 CLIMAS (DÍA + NOCHE + NIEVE INVIERNO!) (18.4 – 23.2 s) ==================== */
    if (t < 23.2) {
      const lt = t - 18.4;
      const u = lt / 4.8;
      const eu = smoothstep(u);
      const isSnowBeat = lt >= 2.8;
      const climaMoves = [
        { t0: 0.30, dur: 0.65, axis: 'x', layer:  1, dir: -1 },
        { t0: 1.25, dur: 0.65, axis: 'z', layer:  1, dir:  1 },
        { t0: 2.30, dur: 0.65, axis: 'y', layer:  1, dir: -1 },
        { t0: 3.35, dur: 0.65, axis: 'z', layer: -1, dir:  1 },
      ];
      return {
        isRubik: true,
        rubikPreset: 'climas',
        rubikMoves: climaMoves,
        rubikTime: lt,
        plaqueText: isSnowBeat ? 'WINTER SNOW SHADER · LIVE ON ALL 6 FACES' : '6-CLIMATE RUBIK CUBE · DAY · NIGHT · WINTER SNOW',
        cityId: 'ronda', assemble: 1.0, gap: 0.0,
        styleId: isSnowBeat ? 'sol-agosto' : 'estudio',
        todHour: null,
        weather: isSnowBeat ? 'snow' : 'clear',
        fireworks: false,
        target: [0, 0, 0.5], halfH: 34.0, perspective: true, fov: 36 * Math.PI / 180,
        dist: lerp(120.0, 110.0, eu),
        yaw: baseYaw - 0.16 + eu * 0.50,
        pitch: lerp(0.46, 0.38, eu),
        caption: isSnowBeat ? 'REAL-TIME LOCAL-SPACE SNOW ON ALL 18 CITIES' : 'TWIST NIGHT & WINTER TILES ONTO SUNNY FACES',
        endCard: false,
      };
    }

    /* ==================== ACTO 6: MAPA INTERACTIVO 18 CIUDADES (23.2 – 25.4 s) ==================== */
    if (t < 25.4) {
      const lt = t - 23.2;
      const mapProgress = clamp(lt / 1.55, 0, 1);
      const activePin = lt > 1.75 ? 'merida' : lt > 1.45 ? 'malaga' : lt > 1.15 ? 'salamanca' : lt > 0.85 ? 'ronda' : null;
      return {
        mapIntro: true,
        mapProgress,
        mapActiveCity: activePin,
        cityId: 'ronda', assemble: 1.0, gap: 0.0, styleId: 'hora-dorada', todHour: 18.2, weather: 'clear', fireworks: false,
        target: [0, 0, 2.0], halfH: 17.6, yaw: baseYaw, pitch: 0.56, perspective: false,
        caption: null, endCard: false,
      };
    }

    /* ==================== ACTO 7: CLÍMAX NOCTURNO CUBO + FUEGOS + END CARD (25.4 – 30.0 s) ==================== */
    const lt = t - 25.4;
    const u = lt / 4.6;
    const eu = smoothstep(u);
    const finaleMoves = [
      { t0: 0.15, dur: 0.52, axis: 'z', layer:  1, dir: -1 },
      { t0: 0.78, dur: 0.52, axis: 'x', layer:  1, dir:  1 },
      { t0: 1.45, dur: 0.44, axis: 'x', layer:  1, dir: -1 },
      { t0: 1.98, dur: 0.44, axis: 'z', layer:  1, dir:  1 },
    ];
    return {
      isRubik: true,
      rubikPreset: 'clasicos',
      rubikMoves: finaleMoves,
      rubikTime: lt,
      plaqueText: 'VOXEL STUDIO 8.0 · 18 CIUDADES · GRAVEDAD LOCAL',
      cityId: 'madrid', assemble: 1.0, gap: 0.0, styleId: 'noche-verbena', todHour: null, weather: 'clear', fireworks: true,
      target: [0, 0, 0.5], halfH: 34.0, perspective: true, fov: 36 * Math.PI / 180,
      dist: lerp(114.0, 126.0, eu),
      yaw: baseYaw - 0.14 + eu * 0.64,
      pitch: lerp(0.44, 0.48, eu),
      caption: t < 27.9 ? 'DAILY SPAIN CUBE · TOUCH TWIST · NATIVE 9:16' : null,
      endCard: t >= 27.9,
      endTitle: 'VOXEL STUDIO 8.0 · SPAIN RUBIK CUBE',
      endSub: '18 CITIES · LIVE 6-FACE GRAVITY · TOUCH TWIST · MIT',
    };
  }

  /**
   * Coreografía perfecta de 6,0 s en bucle sin cortes para el botón "Loop 6s" (3 giros + Auto-Solve + órbita 90°).
   */
  getRubikLoopState(loopTime, presetId = 'nuevas') {
    const t = ((loopTime % 6.0) + 6.0) % 6.0;
    const u = t / 6.0;
    const loopMoves = [
      { t0: 0.35, dur: 0.65, axis: 'z', layer:  1, dir: -1 },
      { t0: 1.25, dur: 0.65, axis: 'x', layer:  1, dir: -1 },
      { t0: 2.15, dur: 0.65, axis: 'y', layer:  1, dir: -1 },
      { t0: 3.30, dur: 0.55, axis: 'y', layer:  1, dir:  1 },
      { t0: 4.05, dur: 0.55, axis: 'x', layer:  1, dir:  1 },
      { t0: 4.80, dur: 0.55, axis: 'z', layer:  1, dir:  1 },
    ];
    return {
      isRubik: true,
      rubikPreset: presetId,
      rubikMoves: loopMoves,
      rubikTime: t,
      yaw: Math.PI * 0.25 + u * Math.PI * 0.5, // bucle exacto 90° en cubo simétrico!
      pitch: 0.44 + Math.sin(u * Math.PI * 2) * 0.06,
      dist: 118.0 - Math.sin(u * Math.PI) * 8.0,
    };
  }

  /**
   * REEL 2 (24,0 s): Modo "Mezcla tu España" — Intercambio radial + Ruta del Agua + Fuegos
   */
  getMixReelState(reelTime) {
    const t = reelTime % MIX_REEL_DURATION;
    const baseYaw = Math.PI * 0.25;

    let keys = MIX_PRESETS.iconica.slots.slice();
    let prevKeys = MIX_PRESETS.iconica.slots.slice();
    let swaps = new Array(9).fill(1.0);
    let plaqueText = 'MEZCLA TU ESPAÑA · 8 CIUDADES';

    const afterSwapsKeys = MIX_PRESETS.iconica.slots.slice();
    for (const sw of MIX_REEL_SWAPS) afterSwapsKeys[sw.slot] = sw.key;

    if (t >= 5.5 && t < 14.2) {
      for (const sw of MIX_REEL_SWAPS) {
        if (t >= sw.t) {
          prevKeys[sw.slot] = keys[sw.slot];
          keys[sw.slot] = sw.key;
          swaps[sw.slot] = clamp((t - sw.t) / 1.05, 0, 1);
        }
      }
      plaqueText = 'MEZCLA TU ESPAÑA · SANDBOX 3×3';
    } else if (t >= 14.2) {
      prevKeys = afterSwapsKeys.slice();
      keys = MIX_PRESETS.agua.slots.slice();
      for (let i = 0; i < 9; i++) {
        if (i === 0) {
          swaps[i] = clamp((t - 14.34) / 1.15, 0, 1);
        } else {
          const delay = (8 - i) * 0.035;
          const rawT = t - 14.2 - delay;
          if (rawT < 0.55) swaps[i] = clamp(rawT / 0.55, 0, 1) * 0.45;
          else if (rawT < 0.85) swaps[i] = 0.449;
          else swaps[i] = 0.45 + clamp((rawT - 0.85) / 0.72, 0, 1) * 0.55;
        }
      }
      plaqueText = 'MEZCLA TU ESPAÑA · RUTA DEL AGUA';
    }

    if (t < 1.1) {
      const u = smoothstep(t / 1.1);
      return {
        mixKeys: keys, mixPrevKeys: prevKeys, mixSwaps: swaps, plaqueText,
        assemble: 0.0, gap: 0.0, styleId: 'hora-dorada', weather: 'clear', fireworks: false,
        target: [0, 0, 2.4], halfH: lerp(6.9, 7.6, u), yaw: baseYaw - 0.06 + u * 0.06, pitch: 0.58,
        caption: null, endCard: false,
      };
    }
    if (t < 5.5) {
      const u = (t - 1.1) / 4.4;
      const eu = smoothstep(u);
      return {
        mixKeys: keys, mixPrevKeys: prevKeys, mixSwaps: swaps, plaqueText,
        assemble: clamp(u * 1.06, 0, 1), gap: 0.0, styleId: 'hora-dorada', weather: 'clear', fireworks: false,
        target: [0, 0, lerp(2.4, 1.5, eu)], halfH: lerp(7.6, 17.8, eu),
        yaw: baseYaw + Math.sin(eu * Math.PI) * 0.08, pitch: lerp(0.58, 0.60, eu),
        caption: t > 2.2 ? 'MEZCLA TU ESPAÑA · 8 CITIES ON ONE BOARD' : null, endCard: false,
      };
    }
    if (t < 10.4) {
      const u = (t - 5.5) / 4.9;
      const eu = smoothstep(u);
      return {
        mixKeys: keys, mixPrevKeys: prevKeys, mixSwaps: swaps, plaqueText,
        assemble: 1.0, gap: 0.0, styleId: 'hora-dorada', weather: 'clear', fireworks: false,
        target: [0, 0, 1.5], halfH: 17.8,
        yaw: baseYaw - 0.05 + eu * 0.28, pitch: 0.60,
        caption: 'SWAP ANY PIECE LIVE · 72 MODULAR LANDMARKS', endCard: false,
      };
    }
    if (t < 14.2) {
      const u = (t - 10.4) / 3.8;
      const eu = smoothstep(u);
      return {
        mixKeys: keys, mixPrevKeys: prevKeys, mixSwaps: swaps, plaqueText,
        assemble: 1.0, gap: 0.0, styleId: 'sol-agosto', weather: 'clear', fireworks: false,
        target: [lerp(-7.5, 7.5, eu), lerp(-6.5, 7.8, eu), 1.8], halfH: lerp(9.2, 8.6, Math.sin(eu * Math.PI)),
        yaw: baseYaw + 0.14 - eu * 0.24, pitch: 0.56,
        caption: 'ALHAMBRA + SAGRADA FAMILIA + ALCÁZAR + LA CONCHA', endCard: false,
      };
    }
    if (t < 17.6) {
      const u = (t - 14.2) / 3.4;
      const eu = smoothstep(u);
      return {
        mixKeys: keys, mixPrevKeys: prevKeys, mixSwaps: swaps, plaqueText,
        assemble: 1.0, gap: 0.0, styleId: 'hora-dorada', weather: 'clear', fireworks: false,
        target: [0, 0.4, 1.4], halfH: lerp(17.8, 17.0, eu),
        yaw: baseYaw - 0.10 + eu * 0.22, pitch: 0.59,
        caption: 'PRESET: RUTA DEL AGUA · REAL-TIME REFLECTIONS', endCard: false,
      };
    }
    if (t < 21.8) {
      const u = (t - 17.6) / 4.2;
      const eu = smoothstep(u);
      return {
        mixKeys: keys, mixPrevKeys: prevKeys, mixSwaps: swaps, plaqueText,
        assemble: 1.0, gap: 0.0, styleId: 'noche-verbena', weather: 'clear', fireworks: true,
        target: [0, 0.4, 1.5], halfH: lerp(17.0, 18.0, eu),
        yaw: baseYaw + 0.12 + eu * (Math.PI * 0.52), pitch: 0.60,
        caption: 'SHARE URL · 3×3 OR 4×4 MEGA ESPAÑA · 1080P PNG', endCard: false,
      };
    }

    const u = (t - 21.8) / 2.2;
    const eu = smoothstep(u);
    return {
      mixKeys: keys, mixPrevKeys: prevKeys, mixSwaps: swaps, plaqueText,
      assemble: 1.0, gap: lerp(0.0, 2.4, eu), styleId: 'hora-dorada', weather: 'clear', fireworks: false,
      target: [0, 0, 1.5], halfH: lerp(18.0, 20.0, eu),
      yaw: baseYaw + 0.52 * (1 - eu), pitch: 0.60,
      caption: null, endCard: t >= 22.1,
      endTitle: 'MEZCLA TU ESPAÑA · VOXEL STUDIO 4.0',
      endSub: '8 CITIES · 72 MODULAR TILES · 3×3 & 4×4 · MIT',
    };
  }

  render({
    time,
    mode = 'city',
    reelTime = 0,
    styleId = 'hora-dorada',
    todHour = null,
    weather = 'clear',
    fireworks = false,
    drone = false,
    droneTour = false,
    yawOffset = 0,
    pitchOffset = 0,
    zoomBias = 1.0,
    orbit = false,
    demo = true,
  }) {
    let isMix = mode === 'mix' || mode === 'mix-reel';
    let isRubik = mode === 'rubik' || mode === 'rubik-loop';
    let isMega4 = isMix && this.mixGridSize === 4;
    let activeCity = this.city;
    let activeStyleId = styleId;
    let activeTodHour = todHour;
    let activeWeather = weather === 'auto' ? 'clear' : weather;
    let activeFireworks = fireworks;
    let assemble = this.assembleValue;
    let gap = this.explodeGap;
    let target = this.camTarget;
    let halfH = this.camHalfH;
    let perspective = !!(drone || droneTour || isRubik);
    let fov = isRubik ? (36 * Math.PI / 180) : (44 * Math.PI / 180);
    let dist = isRubik ? clamp(116.0 * zoomBias, 48.0, 158.0) : clamp(halfH * 1.38, 10.5, 52.0);
    let yaw = Math.PI * 0.25 + yawOffset + (orbit ? time * 0.34 : (demo ? Math.sin(time * 0.42) * 0.07 : 0));
    let pitch = isRubik
      ? clamp(0.42 + pitchOffset, -1.08, 1.12)
      : perspective
        ? clamp(0.32 + pitchOffset, 0.14, 0.90)
        : clamp(this.camPitch + pitchOffset, 0.28, 1.04);
    if (isRubik) {
      target = [0, 0, 0.4];
    }
    if (droneTour && mode !== 'reel' && mode !== 'mix-reel' && !isRubik) {
      const tour = this._sampleDroneTour(activeCity, time, isMega4);
      target = tour.target;
      dist = tour.dist;
      yaw = tour.yaw + yawOffset;
      pitch = clamp(tour.pitch + pitchOffset, 0.14, 0.85);
      fov = 45 * Math.PI / 180;
    }
    let reelMeta = null;
    let mixKeys = this.mixKeys;
    let mixPrevKeys = this.mixPrevKeys;
    let mixSwaps = this.mixSwapProgress;

    if (mode === 'rubik-loop') {
      const lp = this.getRubikLoopState(reelTime, this.rubik.presetId);
      this.rubik.applyDeterministicSequence(lp.rubikPreset, lp.rubikMoves, lp.rubikTime);
      yaw = lp.yaw;
      pitch = lp.pitch;
      dist = lp.dist;
    } else if (mode === 'reel') {
      reelMeta = this.getReelState(reelTime);
      if (reelMeta.isRubik) {
        isRubik = true;
        isMix = false;
        isMega4 = false;
        this.rubik.applyDeterministicSequence(reelMeta.rubikPreset, reelMeta.rubikMoves, reelMeta.rubikTime);
      } else if (reelMeta.isMega4) {
        isRubik = false;
        isMix = true;
        isMega4 = true;
        mixKeys = reelMeta.mixKeys;
        mixPrevKeys = reelMeta.mixPrevKeys;
        mixSwaps = reelMeta.mixSwaps;
      } else {
        isRubik = false;
        const entry = this._getOrBuildCity(reelMeta.cityId);
        if (entry) activeCity = entry.city;
      }
      assemble = reelMeta.assemble;
      gap = reelMeta.gap;
      activeStyleId = reelMeta.styleId;
      activeTodHour = reelMeta.todHour ?? null;
      activeWeather = reelMeta.weather;
      activeFireworks = !!reelMeta.fireworks;
      target = reelMeta.target;
      halfH = reelMeta.halfH;
      yaw = reelMeta.yaw;
      pitch = reelMeta.pitch;
      perspective = !!reelMeta.perspective;
      if (reelMeta.fov) fov = reelMeta.fov;
      if (reelMeta.dist) dist = reelMeta.dist;
    } else if (mode === 'mix-reel') {
      reelMeta = this.getMixReelState(reelTime);
      isMix = true;
      isRubik = false;
      isMega4 = false;
      mixKeys = reelMeta.mixKeys;
      mixPrevKeys = reelMeta.mixPrevKeys;
      mixSwaps = reelMeta.mixSwaps;
      assemble = reelMeta.assemble;
      gap = reelMeta.gap;
      activeStyleId = reelMeta.styleId;
      activeTodHour = null;
      activeWeather = reelMeta.weather;
      activeFireworks = !!reelMeta.fireworks;
      target = reelMeta.target;
      halfH = reelMeta.halfH;
      yaw = reelMeta.yaw;
      pitch = reelMeta.pitch;
      perspective = false;
    }

    const isRetroStyle = RETRO_STYLE_IDS.includes(activeStyleId);
    const theme = (activeTodHour !== null && !isRetroStyle)
      ? sampleTimeOfDay(activeTodHour)
      : (STYLES[activeStyleId] || STYLES['hora-dorada']);
    const env = { weather: activeWeather, nightFactor: theme.nightFactor, fireworks: activeFireworks };

    this.dynBuilder.reset();
    let staticDraws = [];
    let waterLevel = 0.18;
    let mistBoost = 0.0;

    if (isRubik) {
      staticDraws = this.rubik.buildStaticDraws(time, this.dynBuilder, this.actionBoost, env);
      if (activeFireworks) {
        this.dynBuilder.fireworks(time, [
          { x: -24.0, y:  22.0, z0: 14.0, zPeak: 30.0, radius: 5.5, period: 2.8, offset: 0.2 },
          { x:  24.0, y: -22.0, z0: 12.0, zPeak: 28.0, radius: 5.2, period: 3.1, offset: 1.0 },
          { x:  22.0, y:  24.0, z0: 15.0, zPeak: 31.0, radius: 5.4, period: 3.3, offset: 1.8 },
          { x: -22.0, y: -20.0, z0: 14.0, zPeak: 29.0, radius: 5.0, period: 2.9, offset: 2.4 },
        ], Math.max(0.85, theme.nightFactor));
      }
    } else {
      let tileEntries;
      if (isMix) {
        const slotDefs = isMega4 ? MIX_SLOTS_4X4 : MIX_SLOTS;
        tileEntries = slotDefs.map((slot, i) => ({
          slot,
          tm: this._resolveTileMesh(mixKeys[i] || 'madrid:sol'),
          prevTm: this._resolveTileMesh(mixPrevKeys[i] || mixKeys[i] || 'madrid:sol'),
        }));
        mistBoost = 0.03;
      } else {
        const entry = this._getOrBuildCity(activeCity.id);
        tileEntries = entry.tileMeshes.map(tm => ({ slot: tm.def, tm }));
        waterLevel = activeCity.waterLevel ?? 0.18;
        mistBoost = activeCity.mistBoost ?? 0.0;
      }

      const draws = this._computeTileDraws(12.0, tileEntries, assemble, gap, isMix ? mixSwaps : null);

      for (const d of draws) {
        staticDraws.push({ mesh: d.tm.mesh, offset: d.offset, visible: d.visible });
        if (d.visible && d.tm.def.anim) {
          d.tm.def.anim(this.dynBuilder, d.offset[0], d.offset[1], d.offset[2], time, this.actionBoost, env);
        }
      }

      if (!isMix && gap < 0.25 && activeCity.animateCrossTile) {
        activeCity.animateCrossTile(this.dynBuilder, time, assemble, env);
      }

      if (isMix && assemble > 0.75) {
        this.dynBuilder.birdFlock(0.0, 2.0, isMega4 ? 10.2 : 8.6, isMega4 ? 10.5 : 7.2, time, 6, 0.34, 0.7);
      }
      if (activeFireworks && (isMix || (activeCity.id !== 'valencia' && activeCity.id !== 'granada'))) {
        const spread = isMega4 ? 14.5 : 10.5;
        this.dynBuilder.fireworks(time, [
          { x: 0.0, y: 0.0, z0: 4.5, zPeak: 11.4, radius: 3.2, period: 3.2, offset: 0.2 },
          { x: -spread, y: spread * 0.85, z0: 3.5, zPeak: 10.4, radius: 2.9, period: 3.6, offset: 1.3 },
          { x: spread, y: -spread * 0.85, z0: 4.0, zPeak: 10.8, radius: 2.9, period: 3.5, offset: 2.3 },
          { x: spread, y: spread * 0.85, z0: 3.5, zPeak: 10.2, radius: 2.8, period: 3.9, offset: 0.8 },
        ], Math.max(0.85, theme.nightFactor));
      }
    }

    // Encuadre inteligente automático para formato vertical nativo 9:16 (540×960 ×2 = 1080×1920 móvil X!)
    const isPortrait = this.engine.h > this.engine.w;
    if (isPortrait) {
      if (isRubik) {
        fov = 48 * Math.PI / 180;
        dist *= 1.18;
      } else if (perspective) {
        fov = 56 * Math.PI / 180;
        dist *= 1.48;
      } else {
        halfH *= 1.88;
      }
    }

    const camObj = { yaw, pitch, target, orthoHalfH: halfH, perspective, fov, dist };
    this.lastCamera = { yaw, pitch, target: target.slice(), orthoHalfH: halfH, perspective, fov, dist };

    this.engine.render({
      camera: camObj,
      theme,
      weather: activeWeather,
      time,
      staticDraws,
      dynamicBuilder: this.dynBuilder,
      waterLevel,
      mistBoost,
      shadowExtent: isRubik ? 42 : isMega4 ? 42 : 30,
      isCube: isRubik,
    });

    return {
      theme,
      styleId: activeStyleId,
      cityId: isRubik ? 'rubik' : isMix ? 'mix' : activeCity.id,
      reelMeta,
    };
  }
}
