/**
 * Voxel Studio v7.0 — Orquestador Multi-Modo (Cubo Rubik 3×3×3 · 18 Ciudades · Mapa · Dron 3D · 6 Climas)
 */

import { VoxelCanvas } from './raster.js';
import { ModularCityWorld } from './world.js';
import { StudioAudio } from './audio.js';
import { computeStormLightning } from './webgl-voxel.js';
import { buildBinaryGLB, buildBinarySTL, triggerBinaryDownload } from './exporter3d.js';
import { ALL_TILES, CITY_GEO, CITY_LIST, CITY_MAP, MIX_SLOTS, MIX_SLOTS_4X4 } from './cities/index.js';
import { RUBIK_MOVES, RUBIK_PRESETS } from './rubik.js';
import { hitTestSpainMap, renderSpainMap } from './spain-map.js';
import { RETRO_STYLE_IDS, STYLES, STYLE_ORDER } from './styles.js';
import * as plazaToros from './scenes/plaza-toros.js';
import * as patioAndaluz from './scenes/patio-andaluz.js';
import * as chiringuito from './scenes/chiringuito.js';
import * as sagradaFamilia from './scenes/sagrada-familia.js';
import * as verbena from './scenes/verbena.js';
import * as semanaSanta from './scenes/semana-santa.js';
import * as reyesMagos from './scenes/reyes-magos.js';
import * as clasico from './scenes/clasico.js';

export const SCENE_LIST = [
  plazaToros,
  patioAndaluz,
  chiringuito,
  sagradaFamilia,
  verbena,
  semanaSanta,
  reyesMagos,
  clasico,
];
export const SCENE_MAP = Object.fromEntries(SCENE_LIST.map(s => [s.meta.id, s]));

const RES_PRESETS = {
  ultra: { city: [1920, 1080], city9x16: [1080, 1920], single: [960, 540], quad: [480, 270], oct: [240, 270] },
  hd:    { city: [960, 540],   city9x16: [540, 960],   single: [640, 360], quad: [480, 270], oct: [240, 270] },
  retro: { city: [640, 360],   city9x16: [360, 640],   single: [384, 216], quad: [240, 135], oct: [160, 180] },
};

const BASE_YAW = Math.PI * 0.25;

// Mapeo visual de cuadrícula 3×3 (row -1..+1, col -1..+1) al índice en MIX_SLOTS
const GRID3_TO_SLOT = [2, 1, 3, 4, 0, 5, 6, 7, 8];
// Mapeo visual de cuadrícula 4×4 (row -1.5..+1.5, col -1.5..+1.5) al índice en MIX_SLOTS_4X4
const GRID4_TO_SLOT = [
  4, 5, 6, 7,
  8, 0, 1, 9,
  10, 2, 3, 11,
  12, 13, 14, 15,
];

function formatHour(h) {
  const hr = ((h % 24) + 24) % 24;
  return `${String(Math.floor(hr)).padStart(2, '0')}:${String(Math.floor((hr % 1) * 60)).padStart(2, '0')}`;
}

export function mountStudio() {
  const params = new URLSearchParams(location.search);
  const clean = params.get('clean') === '1';
  if (clean) document.body.classList.add('clean');

  const stage = document.getElementById('stage');
  const gridEl = document.getElementById('grid');
  const cityHud = document.getElementById('city-hud');
  const mixPanel = document.getElementById('mix-panel');
  const rubikPanel = document.getElementById('rubik-panel');
  const mapOverlay = document.getElementById('map-overlay');
  const mapCanvas = document.getElementById('map-canvas');
  const mapCtx = mapCanvas ? mapCanvas.getContext('2d', { alpha: false }) : null;
  const audio = new StudioAudio();

  const validViews = ['rubik', 'rubik-loop', 'city', 'mix', 'reel', 'mix-reel', 'gallery', 'quadA', 'quadB', 'styles', 'hero'];
  const urlHour = params.has('hour') ? parseFloat(params.get('hour')) : null;
  const defaultView = params.has('city') && !params.has('view') ? 'city' : 'rubik';
  const initView = validViews.includes(params.get('view')) ? params.get('view') : defaultView;
  const initCube = RUBIK_PRESETS[params.get('cube')] ? params.get('cube') : 'nuevas';
  const defaultStyle = initView === 'rubik' ? 'estudio' : 'hora-dorada';
  const urlRes = params.get('res');
  const initRes = ['ultra', 'hd', 'retro'].includes(urlRes) ? urlRes : 'ultra';
  const state = {
    view: initView,
    cityId: CITY_MAP[params.get('city')] ? params.get('city') : 'cuenca',
    rubikPreset: initCube,
    tileId: params.get('tile') || 'all',
    assemble: ['assembled', 'exploded', 'single'].includes(params.get('assemble')) ? params.get('assemble') : 'assembled',
    sceneId: SCENE_MAP[params.get('scene')] ? params.get('scene') : 'sagrada-familia',
    styleId: STYLES[params.get('style')] ? params.get('style') : defaultStyle,
    todHour: Number.isFinite(urlHour) ? urlHour : null,
    timelapse: params.get('timelapse') === '1',
    weather: ['auto', 'clear', 'rain', 'storm', 'snow'].includes(params.get('weather')) ? params.get('weather') : 'clear',
    fireworks: params.get('fireworks') === '1',
    drone: params.get('drone') === '1',
    droneTour: params.get('tour') === '1',
    tiltShift: params.get('tilt') === '1',
    xray: params.get('xray') === '1',
    walk: params.get('walk') === '1',
    splitCompare: params.get('split') === '1',
    splitX: 0.5,
    mapOpen: params.get('view') === 'map' || params.get('map') === '1',
    hoveredMapCity: null,
    res: initRes,
    aspect: params.get('aspect') === '9x16' ? '9x16' : '16x9',
    demo: params.get('demo') !== '0',
    orbit: params.get('orbit') === '1',
    selectedMixSlot: 0,
    yawOffset: 0,
    pitchOffset: 0,
    zoomBias: 1.0,
    time: 0,
    reelTime: 0,
  };
  if (state.timelapse && state.todHour === null) state.todHour = 10.0;

  const urlMixGrid = parseInt(params.get('grid') || '3', 10) === 4 ? 4 : 3;
  const urlMixSlots = params.get('slots') ? params.get('slots').split(',').filter(Boolean) : null;

  const instances = Object.fromEntries(SCENE_LIST.map(s => [s.meta.id, s.createScene()]));
  let slots = [];
  let cityWorld = null;
  let cityCanvas = null;
  let cityPlaqueEl = null;
  let lastCityRender = null;

  function isWebGLView() {
    return state.view === 'rubik' || state.view === 'rubik-loop' || state.view === 'city' || state.view === 'mix' || state.view === 'reel' || state.view === 'mix-reel';
  }
  function isReelView() {
    return state.view === 'reel' || state.view === 'mix-reel' || state.view === 'rubik-loop';
  }

  function getCityPlaqueText() {
    if (isReelView() && lastCityRender?.reelMeta?.plaqueText) {
      return lastCityRender.reelMeta.plaqueText;
    }
    if (state.view === 'rubik' || state.view === 'rubik-loop') {
      const p = RUBIK_PRESETS[state.rubikPreset] || RUBIK_PRESETS.nuevas;
      if (state.view === 'rubik' && cityWorld?.rubik?.dailyMode) {
        return cityWorld.rubik.dailySolved
          ? `RETO DIARIO RESUELTO · ${cityWorld.rubik.dailyMoves} MOVIMIENTOS`
          : `RETO DIARIO #${cityWorld.rubik.dailyDateTag} · CUBO ESPAÑA`;
      }
      const retroTag = RETRO_STYLE_IDS.includes(state.styleId) ? ` · ${STYLES[state.styleId].name.toUpperCase()}` : '';
      return `${p.name.toUpperCase()}${retroTag}`;
    }
    if (state.view === 'mix') {
      const pName = (cityWorld?.mixPresetName || 'SANDBOX').toUpperCase();
      if (cityWorld?.mixGridSize === 4) {
        return pName.includes('4×4') ? `${pName} · 24 CIUDADES` : `MEGA ESPAÑA 4×4 · ${pName}`;
      }
      return `MEZCLA TU ESPAÑA 3×3 · ${pName}`;
    }
    const activeCityId = (state.view === 'reel' && lastCityRender?.cityId && CITY_MAP[lastCityRender.cityId])
      ? lastCityRender.cityId
      : state.cityId;
    const city = CITY_MAP[activeCityId];
    if (!city) return 'CUENCA';
    if (state.view === 'city' && state.tileId !== 'all') {
      const tDef = city.tiles.find(t => t.id === state.tileId);
      if (tDef) return `${city.name.toUpperCase()} · ${tDef.title.toUpperCase()}`;
    }
    const suffix = (state.view === 'city' && state.walk)
      ? ' · PASEO A PIE DE CALLE'
      : (state.view === 'city' && state.xray)
        ? ' · CORTE GEOLÓGICO SUBSUELO'
        : (state.view === 'city' && state.droneTour)
          ? ' · TOUR DRON 3D'
          : (state.view === 'city' && state.drone)
            ? ' · MODO DRON 3D'
            : (state.view === 'city' && RETRO_STYLE_IDS.includes(state.styleId))
              ? ` · ${STYLES[state.styleId].name.toUpperCase()}`
              : '';
    return `${city.name.toUpperCase()}${suffix}`;
  }

  function populateCitySelect() {
    const citySel = document.getElementById('city-select');
    if (!citySel) return;
    if (citySel.options.length === 0) {
      CITY_LIST.forEach((c, idx) => {
        const opt = document.createElement('option');
        opt.value = c.id;
        const star = CITY_GEO[c.id]?.isNew ? ' ★' : '';
        opt.textContent = `${String(idx + 1).padStart(2, '0')} · ${c.name}${star}`;
        citySel.appendChild(opt);
      });
    }
    citySel.value = state.cityId;
  }

  function populateTileSelect() {
    const tileSel = document.getElementById('tile-select');
    const city = CITY_MAP[state.cityId];
    if (!tileSel || !city) return;
    tileSel.innerHTML = '';
    const optAll = document.createElement('option');
    optAll.value = 'all';
    optAll.textContent = `Todo ${city.name}`;
    tileSel.appendChild(optAll);
    for (const t of city.tiles) {
      const opt = document.createElement('option');
      opt.value = t.id;
      opt.textContent = t.title;
      tileSel.appendChild(opt);
    }
    tileSel.value = city.tiles.some(t => t.id === state.tileId) ? state.tileId : 'all';
  }

  function populateMixTileSelect() {
    const sel = document.getElementById('mix-tile-select');
    if (!sel) return;
    if (sel.options.length === 0) {
      for (const c of CITY_LIST) {
        const og = document.createElement('optgroup');
        og.label = c.name;
        for (const t of c.tiles) {
          const opt = document.createElement('option');
          opt.value = `${c.id}:${t.id}`;
          opt.textContent = `${c.short} · ${t.title}`;
          og.appendChild(opt);
        }
        sel.appendChild(og);
      }
    }
    if (cityWorld) {
      sel.value = cityWorld.mixKeys[state.selectedMixSlot] || 'granada:alhambra';
    }
  }

  function renderMixMiniGrid() {
    const grid = document.getElementById('mix-mini');
    if (!grid || !cityWorld) return;
    const is4 = cityWorld.mixGridSize === 4;
    grid.classList.toggle('grid4', is4);
    grid.innerHTML = '';
    const orderMap = is4 ? GRID4_TO_SLOT : GRID3_TO_SLOT;
    const slotDefs = is4 ? MIX_SLOTS_4X4 : MIX_SLOTS;
    for (const slotIdx of orderMap) {
      const key = cityWorld.mixKeys[slotIdx] || '';
      const info = ALL_TILES.find(t => t.key === key);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mix-cell' + (slotIdx === state.selectedMixSlot ? ' selected' : '');
      btn.textContent = info ? info.cityShort : `${slotIdx + 1}`;
      btn.title = info ? `${slotDefs[slotIdx].label}: ${info.cityName} · ${info.title}` : slotDefs[slotIdx].label;
      btn.addEventListener('click', () => {
        state.selectedMixSlot = slotIdx;
        renderMixMiniGrid();
        populateMixTileSelect();
      });
      grid.appendChild(btn);
    }
    document.querySelectorAll('[data-mix-grid]').forEach(b => {
      b.classList.toggle('active', parseInt(b.dataset.mixGrid, 10) === cityWorld.mixGridSize);
    });
  }

  function drawCityPlaqueOnCtx(ctx, text) {
    const cw = ctx.canvas.width;
    const ch = ctx.canvas.height;
    const isPort = ch > cw;
    ctx.save();
    ctx.font = isPort
      ? '800 22px ui-monospace, "Cascadia Mono", Consolas, Menlo, monospace'
      : '800 32px ui-monospace, "Cascadia Mono", Consolas, Menlo, monospace';
    const label = `·  ${text}  ·`;
    const tw = Math.ceil(ctx.measureText(label).width);
    const padX = isPort ? 18 : 28;
    const bw = Math.min(cw - 32, tw + padX * 2);
    const bh = isPort ? 44 : 52;
    const bx = Math.round((cw - bw) * 0.5);
    const by = ch - bh - (isPort ? 46 : 26);

    ctx.fillStyle = 'rgba(14, 13, 18, 0.92)';
    ctx.fillRect(bx, by, bw, bh);
    ctx.strokeStyle = '#6e5624';
    ctx.lineWidth = 4;
    ctx.strokeRect(bx + 2, by + 2, bw - 4, bh - 4);
    ctx.strokeStyle = '#e8be58';
    ctx.lineWidth = 2;
    ctx.strokeRect(bx + 7, by + 7, bw - 14, bh - 14);

    ctx.fillStyle = '#fff0b8';
    for (const [rx, ry] of [[bx + 12, by + 12], [bx + bw - 16, by + 12], [bx + 12, by + bh - 16], [bx + bw - 16, by + bh - 16]]) {
      ctx.fillRect(rx, ry, 4, 4);
    }

    ctx.fillStyle = '#fff4c8';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, cw * 0.5, by + bh * 0.5 + 1, bw - 24);
    ctx.restore();
  }

  function resolveWeather(sceneMeta) {
    return state.weather === 'auto' ? (sceneMeta?.defaultWeather || 'clear') : state.weather;
  }

  function configureCameraV1(rc, sceneId, yaw) {
    const isOct = rc.w <= 240 && rc.h >= 180;
    const minDim = Math.min(rc.w * (isOct ? 0.84 : 0.86), rc.h);
    const baseScale = minDim * (isOct ? 0.075 : 0.080);
    const isTall = sceneId === 'sagrada-familia';
    const cyRatio = isTall ? 0.70 : 0.57;
    const scaleMul = isTall ? 0.82 : sceneId === 'chiringuito' || sceneId === 'clasico' ? 0.90 : 0.91;
    rc.setCamera({ yaw, scale: baseScale * scaleMul, cx: rc.w * 0.5, cy: rc.h * cyRatio });
  }

  function getCityCanvasSize() {
    return state.aspect === '9x16' ? RES_PRESETS[state.res].city9x16 : RES_PRESETS[state.res].city;
  }

  function buildCitySlot() {
    gridEl.innerHTML = '';
    gridEl.className = state.aspect === '9x16' ? 'layout-single aspect-9x16' : 'layout-single';
    slots = [];

    const [w, h] = getCityCanvasSize();
    const cell = document.createElement('div');
    cell.className = 'cell';
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    canvas.classList.toggle('smooth', state.res === 'ultra');
    cell.appendChild(canvas);
    gridEl.appendChild(cell);

    cityCanvas = canvas;
    cityWorld = new ModularCityWorld(canvas, w, h);
    cityWorld.rubik.loadPreset(state.rubikPreset);
    cityWorld.rubik.onSnapSound = p => audio.playRubikClack(p);
    cityWorld.rubik.onSolved = () => {
      audio.playChime();
      audio.playFireworkPop();
      state.fireworks = true;
      syncUI();
    };

    if (urlMixSlots && urlMixSlots.length > 0) {
      cityWorld.setMixKeysFromArray(urlMixSlots, urlMixGrid, 'Compartida');
    } else if (urlMixGrid === 4) {
      cityWorld.applyMixPreset('mega16', true);
    }

    canvas.addEventListener('click', e => {
      if (draggingMoved || !cityWorld || isReelView()) return;
      const rect = canvas.getBoundingClientRect();
      const ndcX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ndcY = 1 - ((e.clientY - rect.top) / rect.height) * 2;
      const hit = cityWorld.pickGridCoord(ndcX, ndcY, state.view === 'mix');
      if (!hit) return;

      if (state.view === 'mix') {
        const slotDefs = cityWorld.getActiveMixSlots();
        const idx = slotDefs.findIndex(s => Math.abs(s.col - hit.col) < 0.1 && Math.abs(s.row - hit.row) < 0.1);
        if (idx >= 0) {
          state.selectedMixSlot = idx;
          audio.playSnap(1.05);
          renderMixMiniGrid();
          populateMixTileSelect();
        }
      } else if (state.view === 'city') {
        const city = CITY_MAP[state.cityId];
        const tDef = city?.tiles.find(t => t.col === hit.col && t.row === hit.row);
        if (tDef) {
          state.tileId = (state.tileId === tDef.id) ? 'all' : tDef.id;
          state.zoomBias = 1.0;
          cityWorld.setFocusTile(state.tileId);
          audio.playSnap(state.tileId === 'all' ? 0.85 : 1.15);
          syncUI();
          renderFrame();
        }
      }
    });

    const plaque = document.createElement('div');
    plaque.className = 'city-plaque';
    plaque.textContent = `·  ${getCityPlaqueText()}  ·`;
    cell.appendChild(plaque);
    cityPlaqueEl = plaque;
    cityWorld.loadCity(state.cityId);
    cityWorld.setAssembleMode(state.assemble);
    cityWorld.setFocusTile(state.tileId);
    if (state.assemble === 'assembled') cityWorld.assembleValue = 1.0;
    else if (state.assemble === 'single') cityWorld.assembleValue = 0.0;
    else if (state.assemble === 'exploded') { cityWorld.assembleValue = 1.0; cityWorld.explodeGap = 2.6; }

    slots.push({ cell, canvas, isCity: true });
    renderMixMiniGrid();
    populateMixTileSelect();
  }

  function buildV1Slots(layout) {
    gridEl.innerHTML = '';
    gridEl.className = `layout-${layout}`;
    slots = [];
    cityWorld = null;
    cityCanvas = null;

    const count = layout === 'single' ? 1 : layout === 'quad' ? 4 : 8;
    const [w, h] = RES_PRESETS[state.res][layout];

    for (let i = 0; i < count; i++) {
      const cell = document.createElement('div');
      cell.className = 'cell';
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const rc = new VoxelCanvas(canvas, w, h);
      const badge = document.createElement('div');
      badge.className = 'cell-badge';
      cell.append(canvas, badge);
      gridEl.appendChild(cell);

      cell.addEventListener('click', () => {
        if (draggingMoved) return;
        const cfg = getV1SlotConfig(i);
        if (cfg) instances[cfg.sceneId].trigger();
      });
      cell.addEventListener('dblclick', () => {
        const cfg = getV1SlotConfig(i);
        if (!cfg) return;
        state.sceneId = cfg.sceneId;
        state.styleId = SCENE_MAP[cfg.sceneId].meta.defaultStyle;
        state.view = 'hero';
        syncUI();
        renderFrame();
      });
      slots.push({ cell, canvas, rc, badge, index: i, isCity: false });
    }
  }

  function getV1SlotConfig(i) {
    if (state.view === 'hero') {
      const sc = SCENE_MAP[state.sceneId];
      return { sceneId: state.sceneId, styleId: state.styleId, weather: resolveWeather(sc.meta), label: `${sc.meta.title} · ${STYLES[state.styleId].name}` };
    }
    if (state.view === 'styles') {
      const stId = STYLE_ORDER[i];
      return { sceneId: state.sceneId, styleId: stId, weather: resolveWeather(SCENE_MAP[state.sceneId].meta), label: STYLES[stId].name };
    }
    if (state.view === 'quadA' || state.view === 'quadB') {
      const offset = state.view === 'quadB' ? 4 : 0;
      const sc = SCENE_LIST[offset + i];
      return { sceneId: sc.meta.id, styleId: sc.meta.defaultStyle, weather: resolveWeather(sc.meta), label: sc.meta.title };
    }
    const sc = SCENE_LIST[i];
    return { sceneId: sc.meta.id, styleId: sc.meta.defaultStyle, weather: resolveWeather(sc.meta), label: sc.meta.title };
  }

  let currentLayout = '';
  function ensureLayout() {
    if (isWebGLView()) {
      const key = `city:${state.res}:${state.aspect}`;
      if (key !== currentLayout) {
        currentLayout = key;
        gridEl.classList.toggle('aspect-9x16', state.aspect === '9x16');
        const [w, h] = getCityCanvasSize();
        if (cityWorld && cityCanvas) {
          cityCanvas.classList.toggle('smooth', state.res === 'ultra');
          cityWorld.resize(w, h);
        } else {
          buildCitySlot();
        }
      }
      return;
    }
    gridEl.classList.remove('aspect-9x16');
    const want = state.view === 'hero' ? 'single' : state.view === 'gallery' ? 'oct' : 'quad';
    const key = `v1:${want}:${state.res}`;
    if (key !== currentLayout) {
      currentLayout = key;
      buildV1Slots(want);
    }
  }

  function updateThemeChrome(activeStyle) {
    const st = activeStyle || STYLES[state.styleId] || STYLES['hora-dorada'];
    document.body.dataset.theme = st.nightFactor > 0.5 ? 'dark' : 'light';
    document.body.style.background = st.pageBg;
  }

  function renderFrame() {
    ensureLayout();

    if (isWebGLView() && cityWorld) {
      const savedHalfH = cityWorld.camHalfH;
      if (state.view === 'city' || state.view === 'mix') {
        cityWorld.camHalfH = Math.max(4.8, Math.min(28.0, savedHalfH * state.zoomBias));
      }
      lastCityRender = cityWorld.render({
        time: state.time,
        mode: state.view,
        reelTime: state.reelTime,
        styleId: state.styleId,
        todHour: state.todHour,
        weather: state.weather,
        fireworks: state.fireworks,
        drone: state.drone,
        droneTour: state.droneTour,
        yawOffset: state.yawOffset,
        pitchOffset: state.pitchOffset,
        zoomBias: state.zoomBias,
        orbit: state.orbit,
        demo: state.demo,
        smoothMode: state.res === 'ultra',
        tiltShift: state.tiltShift ? 0.85 : 0.0,
        splitX: (state.splitCompare && state.res === 'ultra') ? state.splitX : -1.0,
        xray: state.xray,
        walk: state.walk,
      });
      if (state.view === 'city' || state.view === 'mix') cityWorld.camHalfH = savedHalfH;
      updateThemeChrome(lastCityRender.theme);

      const reelMapIntro = state.view === 'reel' && !!lastCityRender?.reelMeta?.mapIntro;
      if (mapOverlay && mapCtx && mapCanvas) {
        const showMap = state.mapOpen || reelMapIntro;
        mapOverlay.classList.toggle('hidden', !showMap);
        if (showMap) {
          renderSpainMap(mapCtx, mapCanvas.width, mapCanvas.height, {
            time: state.time,
            activeCityId: reelMapIntro ? lastCityRender.reelMeta.mapActiveCity : state.cityId,
            hoveredCityId: reelMapIntro ? null : state.hoveredMapCity,
            revealProgress: reelMapIntro ? lastCityRender.reelMeta.mapProgress : 1.0,
            subtitle: reelMapIntro
              ? 'VOXEL STUDIO 10.0 · 24 CIUDADES DE ESPAÑA · 216 PIEZAS · 4 CUBOS'
              : 'CLIC EN CUALQUIER CIUDAD (PENÍNSULA, BALEARES O CANARIAS) PARA ENSAMBLAR',
          });
        }
      }

      if (cityPlaqueEl) {
        const hidePlaque = state.mapOpen || reelMapIntro || (isReelView() && !!lastCityRender?.reelMeta?.endCard);
        cityPlaqueEl.style.display = hidePlaque ? 'none' : '';
        cityPlaqueEl.textContent = `·  ${getCityPlaqueText()}  ·`;
      }
      const dailyBox = document.getElementById('rubik-daily-box');
      const dailyStatus = document.getElementById('rubik-daily-status');
      if (dailyBox && dailyStatus && state.view === 'rubik' && cityWorld?.rubik?.dailyMode) {
        dailyBox.classList.remove('hidden');
        const secs = Math.floor(cityWorld.rubik.dailyElapsed);
        dailyStatus.textContent = cityWorld.rubik.dailySolved
          ? `🏆 RESUELTO · ${cityWorld.rubik.dailyMoves} mov · ${secs}s`
          : `Reto #${cityWorld.rubik.dailyDateTag} · ${cityWorld.rubik.dailyMoves} mov · ${secs}s`;
      } else if (dailyBox) {
        dailyBox.classList.add('hidden');
      }
      const todLabel = document.getElementById('tod-label');
      const todSlider = document.getElementById('tod-slider');
      if (todLabel && state.todHour !== null) {
        todLabel.textContent = formatHour(state.todHour);
        if (todSlider && document.activeElement !== todSlider) todSlider.value = String((state.todHour % 24).toFixed(1));
      }
      if (cityHud) {
        const camTag = state.drone ? 'DRON 3D · ' : '';
        if (state.mapOpen) {
          cityHud.style.display = 'none';
        } else if (state.view === 'rubik') {
          cityHud.style.display = '';
          const topCity = CITY_MAP[cityWorld.rubik.getTopFaceCityId()]?.name || 'Ronda';
          cityHud.textContent = `CUBO RUBIK 3×3×3 · Arriba: ${topCity} · Arrastra sobre cara para girar · Fuera para orbitar · Teclas U/D/R/L/F/B`;
        } else if (state.view === 'mix') {
          cityHud.style.display = '';
          const slotDefs = cityWorld.getActiveMixSlots();
          const info = ALL_TILES.find(t => t.key === cityWorld.mixKeys[state.selectedMixSlot]);
          cityHud.textContent = `${camTag}MEZCLA ${cityWorld.mixGridSize}×${cityWorld.mixGridSize} · ${slotDefs[state.selectedMixSlot]?.label || ''}: ${info ? info.cityName + ' · ' + info.title : ''} · Arrastra X/Y`;
        } else if (state.view === 'city') {
          const city = CITY_MAP[state.cityId];
          const tDef = city.tiles.find(t => t.id === state.tileId);
          cityHud.style.display = '';
          cityHud.textContent = state.walk
            ? `PASEO 1.ª PERSONA · ${city.name.toUpperCase()} · W/A/S/D para caminar · Arrastra para mirar · Pulsa P para salir`
            : state.xray
              ? `SUBSUELO X-RAY · ${city.name.toUpperCase()} · Corte geológico 3D activo · Pulsa X para bajar`
              : state.splitCompare
                ? `COMPARADOR EN VIVO · Arrastra la línea dorada: PIXEL RETRO (izq) vs MAQUETA ULTRA HD (der)`
                : tDef
                  ? `${camTag}${city.name.toUpperCase()} · ${tDef.title} · Clic para volver · Arrastra X/Y`
                  : `${camTag}${city.name.toUpperCase()} 3×3 · Clic en monumento · D: Dron · X: Subsuelo · P: Paseo · V: Split`;
        } else {
          cityHud.style.display = 'none';
        }
      }
      if (recording) blitComposite();
      return;
    }

    if (cityHud) cityHud.style.display = 'none';
    updateThemeChrome(state.view === 'hero' ? STYLES[state.styleId] : STYLES['noche-verbena']);
    const sway = state.orbit ? state.time * 0.42 : (state.demo ? Math.sin(state.time * 0.55) * 0.09 : 0);

    for (const slot of slots) {
      const cfg = getV1SlotConfig(slot.index);
      const theme = STYLES[cfg.styleId];
      const inst = instances[cfg.sceneId];
      configureCameraV1(slot.rc, cfg.sceneId, BASE_YAW + state.yawOffset + sway);
      slot.rc.plaqueTitle = SCENE_MAP[cfg.sceneId].meta.title;
      slot.rc.beginFrame(theme, state.time);
      inst.render(slot.rc, state.time, cfg.weather);
      slot.rc.present();
      const showStyleBadge = state.view === 'styles';
      slot.badge.textContent = showStyleBadge ? STYLES[cfg.styleId].name : cfg.label;
      slot.badge.style.display = showStyleBadge ? '' : 'none';
      slot.badge.dataset.dark = theme.nightFactor > 0.5 ? '1' : '0';
    }
    if (recording) blitComposite();
  }

  /* ---------- Exportador integrado: PNG 1920×1080 y Grabador WebM 60 fps ---------- */
  const compCanvas = document.createElement('canvas');
  compCanvas.width = 1920;
  compCanvas.height = 1080;
  const compCtx = compCanvas.getContext('2d', { alpha: false });
  compCtx.imageSmoothingEnabled = false;

  let recording = false;
  let recorder = null;
  let recChunks = [];
  let recStartMs = 0;

  function blitComposite() {
    const outW = (state.aspect === '9x16' && isWebGLView()) ? 1080 : 1920;
    const outH = (state.aspect === '9x16' && isWebGLView()) ? 1920 : 1080;
    if (compCanvas.width !== outW || compCanvas.height !== outH) {
      compCanvas.width = outW;
      compCanvas.height = outH;
    }
    const isPort = outH > outW;
    compCtx.imageSmoothingEnabled = state.res === 'ultra';
    compCtx.fillStyle = '#0e1222';
    compCtx.fillRect(0, 0, outW, outH);

    const reelMapIntro = state.view === 'reel' && !!lastCityRender?.reelMeta?.mapIntro;
    if (state.mapOpen || reelMapIntro) {
      renderSpainMap(compCtx, outW, outH, {
        time: state.time,
        activeCityId: reelMapIntro ? lastCityRender.reelMeta.mapActiveCity : state.cityId,
        hoveredCityId: reelMapIntro ? null : state.hoveredMapCity,
        revealProgress: reelMapIntro ? lastCityRender.reelMeta.mapProgress : 1.0,
        subtitle: reelMapIntro
          ? 'VOXEL STUDIO 10.0 · 24 CIUDADES · 216 PIEZAS · 4 CUBOS RUBIK'
          : '24 CIUDADES DE ESPAÑA · 216 PIEZAS · MAQUETA ULTRA HD · 4 CUBOS RUBIK',
      });
      if (recording) {
        const sec = Math.floor((performance.now() - recStartMs) / 1000);
        const recBtn = document.getElementById('btn-rec');
        if (recBtn) recBtn.textContent = `⏹ ${String(sec).padStart(2, '0')}s`;
      }
      return;
    }

    const n = slots.length;
    if (n === 1) {
      compCtx.drawImage(slots[0].canvas, 0, 0, outW, outH);
    } else if (n === 4) {
      const gap = 4, cw = (outW - gap) / 2, ch = (outH - gap) / 2;
      for (let i = 0; i < 4; i++) compCtx.drawImage(slots[i].canvas, (i % 2) * (cw + gap), ((i / 2) | 0) * (ch + gap), cw, ch);
    } else if (n === 8) {
      const gap = 4, cw = (outW - gap * 3) / 4, ch = (outH - gap) / 2;
      for (let i = 0; i < 8; i++) compCtx.drawImage(slots[i].canvas, (i % 4) * (cw + gap), ((i / 4) | 0) * (ch + gap), cw, ch);
    }

    if (isWebGLView()) {
      const hidePlaque = isReelView() && !!lastCityRender?.reelMeta?.endCard;
      if (!hidePlaque) drawCityPlaqueOnCtx(compCtx, getCityPlaqueText());
      const activeSplitX = (isReelView() && lastCityRender?.reelMeta?.splitX !== undefined)
        ? lastCityRender.reelMeta.splitX
        : (state.splitCompare && state.res === 'ultra' ? state.splitX : -1);
      if (activeSplitX > 0.02 && activeSplitX < 0.98 && !state.mapOpen) {
        const sx = Math.round(outW * activeSplitX);
        const drawPill = (text, x, align) => {
          compCtx.save();
          compCtx.font = isPort
            ? '800 18px ui-monospace, "Cascadia Mono", Consolas, Menlo, monospace'
            : '800 22px ui-monospace, "Cascadia Mono", Consolas, Menlo, monospace';
          const tw = Math.ceil(compCtx.measureText(text).width) + (isPort ? 18 : 24);
          const bx = align === 'right' ? (x - tw - 12) : (x + 12);
          const by = isPort ? 124 : 96;
          compCtx.fillStyle = 'rgba(12, 16, 28, 0.88)';
          compCtx.fillRect(bx, by, tw, 36);
          compCtx.strokeStyle = '#e8be58';
          compCtx.lineWidth = 2;
          compCtx.strokeRect(bx, by, tw, 36);
          compCtx.fillStyle = '#fff4c8';
          compCtx.textAlign = 'center';
          compCtx.textBaseline = 'middle';
          compCtx.fillText(text, bx + tw * 0.5, by + 19);
          compCtx.restore();
        };
        if (sx > (isPort ? 130 : 180)) drawPill('◀ PIXEL', sx, 'right');
        if (outW - sx > (isPort ? 150 : 200)) drawPill('ULTRA HD ▶', sx, 'left');
      }
    }

    if (isReelView() && lastCityRender?.reelMeta) {
      const r = lastCityRender.reelMeta;
      if (r.caption) {
        compCtx.save();
        compCtx.font = isPort
          ? '700 22px ui-monospace, "Cascadia Mono", Consolas, Menlo, monospace'
          : '700 28px ui-monospace, "Cascadia Mono", Consolas, Menlo, monospace';
        const tw = compCtx.measureText(r.caption).width;
        const padX = isPort ? 18 : 26;
        const boxW = Math.min(outW - 36, tw + padX * 2);
        const boxH = isPort ? 44 : 50;
        const bx = (outW - boxW) * 0.5;
        const by = isPort ? 64 : 32;
        compCtx.fillStyle = 'rgba(11, 14, 25, 0.86)';
        compCtx.fillRect(bx, by, boxW, boxH);
        compCtx.strokeStyle = '#e8be58';
        compCtx.lineWidth = 3;
        compCtx.strokeRect(bx, by, boxW, boxH);
        compCtx.fillStyle = '#fff6ce';
        compCtx.textAlign = 'center';
        compCtx.textBaseline = 'middle';
        compCtx.fillText(r.caption, outW * 0.5, by + boxH * 0.5 + 1, boxW - 20);
        compCtx.restore();
      }
      if (r.endCard) {
        compCtx.save();
        compCtx.fillStyle = 'rgba(11, 14, 25, 0.90)';
        const bw = isPort ? outW - 64 : 1120;
        const bh = isPort ? 200 : 216;
        const bx = (outW - bw) * 0.5;
        const by = (outH - bh) * 0.5;
        compCtx.fillRect(bx, by, bw, bh);
        compCtx.strokeStyle = '#e8be58';
        compCtx.lineWidth = 4;
        compCtx.strokeRect(bx, by, bw, bh);
        compCtx.textAlign = 'center';
        compCtx.textBaseline = 'middle';
        compCtx.fillStyle = '#fff6ce';
        compCtx.font = isPort
          ? '700 34px ui-monospace, "Cascadia Mono", Consolas, Menlo, monospace'
          : '700 44px ui-monospace, "Cascadia Mono", Consolas, Menlo, monospace';
        compCtx.fillText(r.endTitle || 'VOXEL STUDIO 8.0 · SPAIN RUBIK CUBE', outW * 0.5, by + (isPort ? 72 : 78), bw - 36);
        compCtx.fillStyle = '#9cc4ff';
        compCtx.font = isPort
          ? '600 20px ui-monospace, "Cascadia Mono", Consolas, Menlo, monospace'
          : '600 26px ui-monospace, "Cascadia Mono", Consolas, Menlo, monospace';
        compCtx.fillText(r.endSub || '18 CITIES · LIVE 6-FACE GRAVITY · TOUCH TWIST · MIT', outW * 0.5, by + (isPort ? 136 : 148), bw - 36);
        compCtx.restore();
      }
    }

    if (recording) {
      const sec = Math.floor((performance.now() - recStartMs) / 1000);
      const recBtn = document.getElementById('btn-rec');
      if (recBtn) recBtn.textContent = `⏹ ${String(sec).padStart(2, '0')}s`;
    }
  }

  function exportPNG() {
    blitComposite();
    const a = document.createElement('a');
    a.download = `voxel-studio-v10-${state.mapOpen ? 'mapa-espana' : (state.view === 'rubik' ? `cubo-${state.rubikPreset}` : state.view === 'mix' ? 'mezcla-espana' : state.cityId)}.png`;
    a.href = compCanvas.toDataURL('image/png');
    a.click();
  }

  function export3DModel(format = 'glb') {
    if (!cityWorld || !isWebGLView()) return;
    const tag = state.view === 'rubik' ? `cubo-${state.rubikPreset}` : state.view === 'mix' ? `mezcla-${cityWorld.mixGridSize}x${cityWorld.mixGridSize}` : state.cityId;
    const builder = cityWorld.buildExportGeometry(state.view, state.time);
    if (format === 'stl') {
      const buf = buildBinarySTL(builder, 3.0, `Voxel Studio v10 - ${tag}`);
      triggerBinaryDownload(buf, `voxel-studio-${tag}.stl`, 'model/stl');
    } else {
      const buf = buildBinaryGLB(builder, 0.1, `VoxelStudio_${tag}`);
      triggerBinaryDownload(buf, `voxel-studio-${tag}.glb`, 'model/gltf-binary');
    }
    audio.playChime();
  }

  let loopStopTimer = null;
  function recordRubikLoop6s() {
    if (recording) return;
    if (typeof MediaRecorder === 'undefined' || !compCanvas.captureStream) {
      alert('Tu navegador no soporta MediaRecorder sobre Canvas.');
      return;
    }
    const prevView = state.view;
    state.view = 'rubik-loop';
    state.reelTime = 0;
    syncUI();
    renderFrame();
    toggleRecord();
    const loopBtn = document.getElementById('btn-rubik-loop');
    if (loopBtn) loopBtn.classList.add('recording');
    clearTimeout(loopStopTimer);
    loopStopTimer = setTimeout(() => {
      if (recording) toggleRecord();
      state.view = prevView === 'rubik-loop' ? 'rubik' : prevView;
      if (loopBtn) loopBtn.classList.remove('recording');
      syncUI();
      renderFrame();
    }, 6050);
  }

  function toggleRecord() {
    const recBtn = document.getElementById('btn-rec');
    if (recording && recorder) {
      recorder.stop();
      recording = false;
      if (recBtn) { recBtn.textContent = '🎥'; recBtn.classList.remove('recording'); }
      return;
    }
    if (typeof MediaRecorder === 'undefined' || !compCanvas.captureStream) {
      alert('Tu navegador no soporta MediaRecorder sobre Canvas.');
      return;
    }
    blitComposite();
    const stream = compCanvas.captureStream(60);
    const mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp9') ? 'video/webm;codecs=vp9' : 'video/webm';
    recChunks = [];
    recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 18_000_000 });
    recorder.ondataavailable = e => { if (e.data && e.data.size > 0) recChunks.push(e.data); };
    recorder.onstop = () => {
      const blob = new Blob(recChunks, { type: mime });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.download = `voxel-studio-v7-${state.view}-${state.view === 'rubik' ? state.rubikPreset : state.cityId}.webm`;
      a.href = url;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    };
    recording = true;
    recStartMs = performance.now();
    if (recBtn) { recBtn.textContent = '⏹ 00s'; recBtn.classList.add('recording'); }
    recorder.start(250);
  }

  function buildShareURL() {
    const u = new URL(location.href);
    u.search = '';
    u.searchParams.set('view', 'mix');
    if (cityWorld) {
      u.searchParams.set('grid', String(cityWorld.mixGridSize));
      u.searchParams.set('slots', cityWorld.mixKeys.join(','));
    }
    if (state.todHour !== null) u.searchParams.set('hour', state.todHour.toFixed(1));
    else u.searchParams.set('style', state.styleId);
    if (state.weather !== 'clear') u.searchParams.set('weather', state.weather);
    if (state.fireworks) u.searchParams.set('fireworks', '1');
    return u.toString();
  }

  const pressedKeys = new Set();
  let prevLightning = 0;
  function step(dt, skipRender = false) {
    state.time += dt;
    if (isReelView()) state.reelTime += dt;
    if (state.timelapse && !isReelView()) {
      state.todHour = ((state.todHour ?? 10.0) + dt * 1.15) % 24;
    }
    if (state.walk && cityWorld && (state.view === 'city' || state.view === 'mix')) {
      let fwd = 0, strafe = 0;
      if (pressedKeys.has('w') || pressedKeys.has('arrowup')) fwd += 1;
      if (pressedKeys.has('s') || pressedKeys.has('arrowdown')) fwd -= 1;
      if (pressedKeys.has('d') || pressedKeys.has('arrowright')) strafe += 1;
      if (pressedKeys.has('a') || pressedKeys.has('arrowleft')) strafe -= 1;
      if (fwd !== 0 || strafe !== 0) {
        cityWorld.moveWalk(fwd, strafe, dt, state.view === 'mix' && cityWorld.mixGridSize === 4);
      }
    }
    if (state.weather === 'storm' && !isReelView()) {
      const bolt = computeStormLightning(state.time, 'storm');
      if (bolt > 0.72 && prevLightning <= 0.72) audio.playThunder();
      prevLightning = bolt;
    } else {
      prevLightning = 0;
    }

    ensureLayout();
    if (isWebGLView() && cityWorld) {
      cityWorld.update(dt, state.view === 'mix', state.view === 'rubik');
    } else {
      const visibleIds = new Set();
      for (let i = 0; i < slots.length; i++) {
        const cfg = getV1SlotConfig(i);
        if (cfg) visibleIds.add(cfg.sceneId);
      }
      for (const id of visibleIds) {
        const sc = SCENE_MAP[id];
        instances[id].update(dt, state.demo, resolveWeather(sc.meta));
      }
    }
    if (!skipRender) renderFrame();
  }

  // Arrastre X/Y (1 dedo/ratón) + Cortina Split + Raycast Cubo Rubik + Paseo 1.ª persona + Multi-touch + zoom
  let dragging = false, draggingMoved = false, dragStartX = 0, dragStartY = 0, dragStartYaw = 0, dragStartPitch = 0;
  let rubikDragPick = null, rubikDragTriggered = false, draggingSplit = false;
  const activePointers = new Map();
  let pinchStartDist = 0, pinchStartZoom = 1.0, pinchStartAng = 0, pinchStartYaw = 0;

  function clientToCanvasNDC(clientX, clientY) {
    if (!cityCanvas) return null;
    const rect = cityCanvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    return [
      ((clientX - rect.left) / rect.width) * 2 - 1,
      1 - ((clientY - rect.top) / rect.height) * 2,
    ];
  }

  stage.addEventListener('pointerdown', e => {
    if (e.target.closest('#bar') || e.target.closest('#mix-panel') || e.target.closest('#rubik-panel') || e.target.closest('#map-overlay')) return;
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (activePointers.size === 2) {
      const pts = [...activePointers.values()];
      pinchStartDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
      pinchStartZoom = state.zoomBias;
      pinchStartAng = Math.atan2(pts[1].y - pts[0].y, pts[1].x - pts[0].x);
      pinchStartYaw = state.yawOffset;
      dragging = false;
      rubikDragPick = null;
      draggingMoved = true;
      return;
    }
    dragging = true;
    draggingMoved = false;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragStartYaw = state.walk && cityWorld ? cityWorld.walkYaw : state.yawOffset;
    dragStartPitch = state.walk && cityWorld ? cityWorld.walkPitch : state.pitchOffset;
    rubikDragPick = null;
    rubikDragTriggered = false;
    draggingSplit = false;

    // Si el comparador Split está activo y el usuario agarra cerca de la línea divisoria dorada, arrastra la cortina!
    if (state.splitCompare && state.res === 'ultra' && cityCanvas) {
      const rect = cityCanvas.getBoundingClientRect();
      const normX = (e.clientX - rect.left) / Math.max(1, rect.width);
      if (Math.abs(normX - state.splitX) < 0.045) {
        draggingSplit = true;
        draggingMoved = true;
        return;
      }
    }

    // En modo Cubo Rubik: si el usuario toca una cara del cubo (sin botón derecho), prepara giro directo de capa!
    if (state.view === 'rubik' && cityWorld && cityCanvas && e.button !== 2) {
      const ndc = clientToCanvasNDC(e.clientX, e.clientY);
      if (ndc) {
        const hit = cityWorld.pickRubikFace(ndc[0], ndc[1], state.time);
        if (hit) rubikDragPick = hit;
      }
    }
  });
  window.addEventListener('pointermove', e => {
    if (activePointers.has(e.pointerId)) {
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }
    if (activePointers.size === 2) {
      const pts = [...activePointers.values()];
      const d = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
      const ang = Math.atan2(pts[1].y - pts[0].y, pts[1].x - pts[0].x);
      state.zoomBias = Math.max(0.42, Math.min(1.55, pinchStartZoom * (pinchStartDist / d)));
      state.yawOffset = pinchStartYaw + (ang - pinchStartAng) * 0.9;
      return;
    }
    if (!dragging) {
      // Cursor táctil inteligente al pasar el ratón por las caras del Cubo de Rubik
      if (state.view === 'rubik' && cityWorld && cityCanvas && !state.mapOpen) {
        const ndc = clientToCanvasNDC(e.clientX, e.clientY);
        const overCube = ndc && Math.abs(ndc[0]) <= 1 && Math.abs(ndc[1]) <= 1 && !!cityWorld.pickRubikFace(ndc[0], ndc[1], state.time);
        stage.style.cursor = overCube ? 'pointer' : 'grab';
      } else {
        stage.style.cursor = 'grab';
      }
      return;
    }
    const dx = e.clientX - dragStartX;
    const dy = e.clientY - dragStartY;
    if (Math.abs(dx) > 5 || Math.abs(dy) > 5) draggingMoved = true;

    if (draggingSplit && cityCanvas) {
      const rect = cityCanvas.getBoundingClientRect();
      state.splitX = Math.max(0.04, Math.min(0.96, (e.clientX - rect.left) / Math.max(1, rect.width)));
      renderFrame();
      return;
    }

    if (rubikDragPick) {
      if (!rubikDragTriggered && Math.hypot(dx, dy) >= 22) {
        const move = cityWorld?.rubik?.resolveDragMove(rubikDragPick, dx, dy);
        if (move) {
          cityWorld.rubik.enqueueMove(move, { isUserMove: true });
          rubikDragTriggered = true;
          renderFrame();
        }
      }
      return;
    }

    if (state.walk && cityWorld) {
      cityWorld.walkYaw = dragStartYaw - dx * 0.0065;
      cityWorld.walkPitch = Math.max(-0.45, Math.min(0.68, dragStartPitch - dy * 0.005));
      return;
    }

    state.yawOffset = dragStartYaw + dx * 0.008;
    const minP = state.view === 'rubik' ? -1.42 : -0.30;
    const maxP = state.view === 'rubik' ?  0.72 :  0.42;
    state.pitchOffset = Math.max(minP, Math.min(maxP, dragStartPitch + dy * 0.0055));
  });
  const endPointer = e => {
    activePointers.delete(e.pointerId);
    if (activePointers.size < 2) {
      dragging = false;
      draggingSplit = false;
      rubikDragPick = null;
      rubikDragTriggered = false;
    }
  };
  window.addEventListener('pointerup', endPointer);
  window.addEventListener('pointercancel', endPointer);

  stage.addEventListener('wheel', e => {
    if (state.view !== 'city' && state.view !== 'mix' && state.view !== 'rubik') return;
    e.preventDefault();
    state.zoomBias = Math.max(0.42, Math.min(1.55, state.zoomBias * (e.deltaY > 0 ? 1.08 : 0.92)));
  }, { passive: false });

  function syncUI() {
    document.querySelectorAll('[data-view]').forEach(b => b.classList.toggle('active', b.dataset.view === state.view));
    document.querySelectorAll('[data-city]').forEach(b => b.classList.toggle('active', state.view === 'city' && b.dataset.city === state.cityId));
    document.querySelectorAll('[data-assemble]').forEach(b => b.classList.toggle('active', b.dataset.assemble === state.assemble));
    document.querySelectorAll('[data-style]').forEach(b => b.classList.toggle('active', state.todHour === null && b.dataset.style === state.styleId));
    document.querySelectorAll('[data-weather]').forEach(b => b.classList.toggle('active', b.dataset.weather === state.weather));
    document.querySelectorAll('[data-rubik-preset]').forEach(b => b.classList.toggle('active', b.dataset.rubikPreset === state.rubikPreset));

    const grpCity = document.getElementById('grp-city');
    const grpV1 = document.getElementById('grp-v1');
    if (grpCity) grpCity.classList.toggle('hidden', state.view !== 'city' && state.view !== 'mix');
    if (grpV1) grpV1.classList.toggle('hidden', isWebGLView());
    if (mixPanel) mixPanel.classList.toggle('hidden', state.view !== 'mix');
    if (rubikPanel) rubikPanel.classList.toggle('hidden', state.view !== 'rubik');

    const tileSel = document.getElementById('tile-select');
    if (tileSel) tileSel.style.display = state.view === 'mix' ? 'none' : '';
    populateCitySelect();
    populateTileSelect();
    if (state.view === 'mix') {
      renderMixMiniGrid();
      populateMixTileSelect();
    }

    const sceneSel = document.getElementById('scene-select');
    if (sceneSel) sceneSel.value = state.sceneId;

    const singleBtn = document.querySelector('[data-assemble="single"]');
    if (singleBtn) {
      const labels = {
        madrid: 'Km 0', barcelona: 'Sagrada', sevilla: 'Giralda', bilbao: 'Gugg',
        valencia: 'Hemisfèric', granada: 'Alhambra', sansebastian: 'La Concha', toledo: 'Alcázar',
        santiago: 'Obradoiro', zaragoza: 'El Pilar', segovia: 'Acueducto', cordoba: 'Mezquita',
        palma: 'La Seu', tenerife: 'Auditorio', ronda: 'El Tajo', salamanca: 'Plaza Mayor',
        malaga: 'Alcazaba', merida: 'Teatro', cuenca: 'Colgadas', cadiz: 'Catedral',
        oviedo: 'Naranco', alicante: 'Castillo', leon: 'Vidrieras', caceres: 'Bujaco',
      };
      singleBtn.textContent = state.view === 'mix' ? 'Centro' : (labels[state.cityId] || 'Centro');
    }

    const retroSel = document.getElementById('retro-select');
    if (retroSel) {
      retroSel.value = RETRO_STYLE_IDS.includes(state.styleId) ? state.styleId : '';
    }

    document.getElementById('btn-map')?.classList.toggle('active', state.mapOpen);
    document.getElementById('btn-drone')?.classList.toggle('active', state.drone);
    document.getElementById('btn-drone-tour')?.classList.toggle('active', state.droneTour);

    const btn24h = document.getElementById('btn-24h');
    if (btn24h) btn24h.classList.toggle('active', state.timelapse || state.todHour !== null);

    const todLabel = document.getElementById('tod-label');
    if (todLabel) {
      const defaultH = state.styleId === 'sol-agosto' ? 13.0 : state.styleId === 'noche-verbena' ? 23.0 : 18.5;
      todLabel.textContent = formatHour(state.todHour ?? defaultH);
    }

    document.getElementById('btn-orbit')?.classList.toggle('active', state.orbit);
    document.getElementById('btn-fireworks')?.classList.toggle('active', state.fireworks);
    const audBtn = document.getElementById('btn-audio');
    if (audBtn) {
      audBtn.textContent = audio.enabled ? '🔊' : '🔇';
      audBtn.classList.toggle('active', audio.enabled);
    }

    const resBtn = document.getElementById('btn-res');
    if (resBtn) {
      resBtn.textContent = state.res === 'ultra' ? 'Ultra' : state.res === 'hd' ? 'Pixel' : 'Retro';
      resBtn.classList.toggle('active', state.res === 'ultra');
    }

    const tiltBtn = document.getElementById('btn-tilt');
    if (tiltBtn) {
      tiltBtn.classList.toggle('active', state.tiltShift);
    }
    document.getElementById('btn-xray')?.classList.toggle('active', state.xray);
    document.getElementById('btn-walk')?.classList.toggle('active', state.walk);
    document.getElementById('btn-split')?.classList.toggle('active', state.splitCompare);

    const splitOverlay = document.getElementById('split-badges');
    if (splitOverlay) {
      const showSplit = state.splitCompare && state.res === 'ultra' && !state.mapOpen && isWebGLView();
      splitOverlay.classList.toggle('hidden', !showSplit);
      if (showSplit) {
        const handle = document.getElementById('split-handle');
        if (handle) handle.style.left = `${(state.splitX * 100).toFixed(2)}%`;
      }
    }

    const aspBtn = document.getElementById('btn-aspect');
    if (aspBtn) {
      aspBtn.textContent = state.aspect === '9x16' ? '📱 9:16' : '16:9';
      aspBtn.classList.toggle('active', state.aspect === '9x16');
    }

    const cleanLink = document.getElementById('btn-clean');
    if (cleanLink) {
      cleanLink.href = `?clean=1&demo=1&view=${state.view}&city=${state.cityId}&tile=${state.tileId}&assemble=${state.assemble}&style=${state.styleId}&weather=${state.weather}&fireworks=${state.fireworks ? 1 : 0}&res=${state.res}&aspect=${state.aspect}`;
    }
  }

  function selectCityAndAssemble(id) {
    if (!CITY_MAP[id]) return;
    state.mapOpen = false;
    state.cityId = id;
    state.view = 'city';
    state.tileId = 'all';
    state.assemble = 'assembled';
    state.zoomBias = 1.0;
    if (cityWorld) {
      cityWorld.loadCity(id);
      cityWorld.setAssembleMode('assembled');
      cityWorld.setFocusTile('all');
      cityWorld.assembleValue = 0.0;
      if (state.walk) cityWorld.resetWalkPosition(id);
    }
    audio.playSnap(1.1);
    syncUI();
    renderFrame();
  }

  document.querySelectorAll('[data-view]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.mapOpen = false;
      state.view = btn.dataset.view;
      if (isReelView()) state.reelTime = 0;
      if (state.view === 'rubik') {
        state.zoomBias = 1.0;
        state.pitchOffset = 0;
        if (cityWorld) cityWorld.rubik.loadPreset(state.rubikPreset);
      }
      if (state.view === 'mix' && cityWorld) {
        state.tileId = 'all';
        state.assemble = 'assembled';
        state.zoomBias = 1.0;
        cityWorld.setAssembleMode('assembled');
        cityWorld.setFocusTile('all');
      }
      audio.playSnap(1.0);
      syncUI();
      renderFrame();
    });
  });

  // Panel "Cubo de Rubik de España" (Presets, Giros de capa, Scramble, Auto-Solve, Aterrizar Dron, Loop 6s, Reto Diario)
  document.querySelectorAll('[data-rubik-preset]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.rubikPreset = btn.dataset.rubikPreset;
      state.view = 'rubik';
      state.fireworks = false;
      if (cityWorld) cityWorld.rubik.loadPreset(state.rubikPreset);
      audio.playRubikClack(1.15);
      syncUI();
      renderFrame();
    });
  });

  document.querySelectorAll('[data-rubik-move]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!cityWorld) return;
      state.view = 'rubik';
      cityWorld.rubik.enqueueMove(btn.dataset.rubikMove, { isUserMove: true });
      renderFrame();
    });
  });

  document.getElementById('btn-rubik-scramble')?.addEventListener('click', () => {
    if (!cityWorld) return;
    state.fireworks = false;
    cityWorld.rubik.scramble(7);
    renderFrame();
  });

  document.getElementById('btn-rubik-solve')?.addEventListener('click', () => {
    if (!cityWorld) return;
    cityWorld.rubik.autoSolve();
    renderFrame();
  });

  document.getElementById('btn-rubik-land')?.addEventListener('click', () => {
    if (!cityWorld) return;
    const topCity = cityWorld.rubik.getTopFaceCityId();
    state.cityId = CITY_MAP[topCity] ? topCity : 'ronda';
    state.view = 'city';
    state.tileId = 'all';
    state.assemble = 'assembled';
    state.drone = true;
    state.droneTour = true;
    state.zoomBias = 1.0;
    state.yawOffset = 0;
    state.pitchOffset = 0;
    if (state.styleId === 'estudio') state.styleId = 'hora-dorada';
    cityWorld.loadCity(state.cityId);
    cityWorld.setAssembleMode('assembled');
    cityWorld.assembleValue = 1.0;
    cityWorld.explodeGap = 0.0;
    audio.playDroneWhoosh();
    syncUI();
    renderFrame();
  });

  document.getElementById('btn-rubik-loop')?.addEventListener('click', recordRubikLoop6s);

  document.getElementById('btn-rubik-share')?.addEventListener('click', async () => {
    if (!cityWorld) return;
    const txt = cityWorld.rubik.getDailyShareText();
    const btn = document.getElementById('btn-rubik-share');
    try {
      await navigator.clipboard.writeText(txt);
      if (btn) { btn.textContent = '✓'; setTimeout(() => { btn.textContent = '📋 X'; }, 1500); }
    } catch {
      window.prompt('Copia tu resultado para X:', txt);
    }
    audio.playChime();
  });

  document.getElementById('city-select')?.addEventListener('change', e => {
    selectCityAndAssemble(e.target.value);
  });

  document.getElementById('btn-map')?.addEventListener('click', () => {
    state.mapOpen = !state.mapOpen;
    if (state.mapOpen && isReelView()) state.view = 'city';
    audio.playSnap(state.mapOpen ? 1.15 : 0.9);
    syncUI();
    renderFrame();
  });

  document.getElementById('btn-map-close')?.addEventListener('click', () => {
    state.mapOpen = false;
    syncUI();
    renderFrame();
  });

  document.querySelectorAll('[data-map-route]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.mapOpen = false;
      state.view = 'mix';
      state.selectedMixSlot = 0;
      cityWorld?.applyMixPreset(btn.dataset.mapRoute);
      audio.playSwapSequence();
      syncUI();
      renderFrame();
    });
  });

  document.getElementById('btn-map-mix3')?.addEventListener('click', () => {
    state.mapOpen = false;
    state.view = 'mix';
    cityWorld?.setMixGridSize(3);
    audio.playSwapSequence();
    syncUI();
    renderFrame();
  });

  document.getElementById('btn-map-mix4')?.addEventListener('click', () => {
    state.mapOpen = false;
    state.view = 'mix';
    cityWorld?.setMixGridSize(4);
    audio.playSwapSequence();
    syncUI();
    renderFrame();
  });

  if (mapCanvas) {
    mapCanvas.addEventListener('pointermove', e => {
      if (!state.mapOpen) return;
      const r = mapCanvas.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width;
      const ny = (e.clientY - r.top) / r.height;
      const hit = hitTestSpainMap(nx, ny, mapCanvas.width, mapCanvas.height);
      if (hit !== state.hoveredMapCity) {
        state.hoveredMapCity = hit;
        mapCanvas.style.cursor = hit ? 'pointer' : 'default';
      }
    });
    mapCanvas.addEventListener('pointerleave', () => { state.hoveredMapCity = null; });
    mapCanvas.addEventListener('click', e => {
      if (!state.mapOpen) return;
      const r = mapCanvas.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width;
      const ny = (e.clientY - r.top) / r.height;
      const hit = hitTestSpainMap(nx, ny, mapCanvas.width, mapCanvas.height);
      if (hit) selectCityAndAssemble(hit);
    });
  }

  document.getElementById('btn-drone')?.addEventListener('click', () => {
    state.drone = !state.drone;
    if (!state.drone) state.droneTour = false;
    state.pitchOffset = 0;
    if (isReelView()) state.view = 'city';
    audio.playSnap(state.drone ? 1.25 : 0.85);
    syncUI();
    renderFrame();
  });

  document.getElementById('btn-drone-tour')?.addEventListener('click', () => {
    state.droneTour = !state.droneTour;
    if (state.droneTour) {
      state.drone = true;
      state.yawOffset = 0;
      state.pitchOffset = 0;
      if (isReelView()) state.view = 'city';
      audio.playDroneWhoosh();
    } else {
      audio.playSnap(0.9);
    }
    syncUI();
    renderFrame();
  });

  document.getElementById('retro-select')?.addEventListener('change', e => {
    const val = e.target.value;
    state.styleId = val && STYLES[val] ? val : 'hora-dorada';
    state.todHour = null;
    state.timelapse = false;
    if (isReelView()) state.view = 'city';
    audio.playSnap(val ? 1.18 : 0.92);
    syncUI();
    renderFrame();
  });

  document.querySelectorAll('[data-assemble]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.assemble = btn.dataset.assemble;
      if (isReelView()) state.view = 'city';
      state.zoomBias = 1.0;
      const centerId = cityWorld?.getCenterTileId() || 'sol';
      if (state.view === 'city') {
        if (state.assemble === 'single') state.tileId = centerId;
        else if (state.tileId === centerId) state.tileId = 'all';
      }
      if (cityWorld) {
        cityWorld.setAssembleMode(state.assemble);
        cityWorld.setFocusTile(state.view === 'mix' ? 'all' : state.tileId);
      }
      audio.playSnap(0.95);
      syncUI();
      renderFrame();
    });
  });

  document.getElementById('tile-select')?.addEventListener('change', e => {
    state.tileId = e.target.value;
    state.view = 'city';
    state.zoomBias = 1.0;
    const centerId = cityWorld?.getCenterTileId() || 'sol';
    if (state.tileId !== 'all' && state.assemble === 'single' && state.tileId !== centerId) {
      state.assemble = 'assembled';
      cityWorld?.setAssembleMode('assembled');
    }
    cityWorld?.setFocusTile(state.tileId);
    audio.playSnap(1.12);
    syncUI();
    renderFrame();
  });

  // Panel "Mezcla tu España" (3×3 / 4×4 / Share URL)
  document.getElementById('mix-tile-select')?.addEventListener('change', e => {
    if (!cityWorld) return;
    cityWorld.setMixSlot(state.selectedMixSlot, e.target.value);
    audio.playSwapSequence();
    renderMixMiniGrid();
    renderFrame();
  });

  document.querySelectorAll('[data-mix-grid]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!cityWorld) return;
      const g = parseInt(btn.dataset.mixGrid, 10);
      state.selectedMixSlot = 0;
      cityWorld.setMixGridSize(g);
      audio.playSwapSequence();
      renderMixMiniGrid();
      populateMixTileSelect();
      renderFrame();
    });
  });

  document.querySelectorAll('[data-mix-preset]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!cityWorld) return;
      state.selectedMixSlot = 0;
      cityWorld.applyMixPreset(btn.dataset.mixPreset);
      audio.playSwapSequence();
      renderMixMiniGrid();
      populateMixTileSelect();
      renderFrame();
    });
  });

  document.getElementById('btn-mix-rand')?.addEventListener('click', () => {
    if (!cityWorld) return;
    cityWorld.randomizeMix();
    audio.playSwapSequence();
    renderMixMiniGrid();
    populateMixTileSelect();
    renderFrame();
  });

  document.getElementById('btn-mix-share')?.addEventListener('click', async () => {
    const shareBtn = document.getElementById('btn-mix-share');
    const url = buildShareURL();
    try {
      await navigator.clipboard.writeText(url);
      if (shareBtn) { shareBtn.textContent = '✓'; setTimeout(() => { shareBtn.textContent = '🔗'; }, 1500); }
    } catch {
      window.prompt('Copia el enlace de tu Mezcla:', url);
    }
    history.replaceState(null, '', url);
    audio.playChime();
  });

  document.getElementById('scene-select')?.addEventListener('change', e => {
    state.sceneId = e.target.value;
    state.styleId = SCENE_MAP[state.sceneId].meta.defaultStyle;
    if (state.view !== 'styles') state.view = 'hero';
    syncUI();
    renderFrame();
  });

  document.querySelectorAll('[data-style]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.styleId = btn.dataset.style;
      state.todHour = null;
      state.timelapse = false;
      if (!isWebGLView() && state.view !== 'hero') state.view = 'hero';
      if (isReelView()) state.view = state.view === 'mix-reel' ? 'mix' : 'city';
      syncUI();
      renderFrame();
    });
  });

  document.getElementById('btn-24h')?.addEventListener('click', () => {
    state.timelapse = !state.timelapse;
    if (state.timelapse) {
      if (state.todHour === null) state.todHour = 9.5;
      if (isReelView()) state.view = 'city';
    }
    syncUI();
    renderFrame();
  });

  document.getElementById('tod-slider')?.addEventListener('input', e => {
    state.todHour = parseFloat(e.target.value);
    state.timelapse = false;
    if (isReelView()) state.view = 'city';
    syncUI();
    renderFrame();
  });

  document.querySelectorAll('[data-weather]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.weather = btn.dataset.weather;
      audio.setAmbience(state.weather);
      syncUI();
      renderFrame();
    });
  });

  document.getElementById('btn-rot-l')?.addEventListener('click', () => { state.yawOffset -= Math.PI * 0.25; });
  document.getElementById('btn-rot-r')?.addEventListener('click', () => { state.yawOffset += Math.PI * 0.25; });
  document.getElementById('btn-orbit')?.addEventListener('click', () => { state.orbit = !state.orbit; syncUI(); });
  document.getElementById('btn-fireworks')?.addEventListener('click', () => {
    state.fireworks = !state.fireworks;
    if (state.fireworks && state.styleId !== 'noche-verbena' && state.todHour === null) state.styleId = 'noche-verbena';
    if (state.fireworks) audio.playFireworkPop();
    syncUI();
    renderFrame();
  });
  document.getElementById('btn-audio')?.addEventListener('click', () => {
    audio.toggle();
    audio.setAmbience(state.weather);
    syncUI();
  });
  document.getElementById('btn-res')?.addEventListener('click', () => {
    state.res = state.res === 'ultra' ? 'hd' : state.res === 'hd' ? 'retro' : 'ultra';
    audio.playSnap(state.res === 'ultra' ? 1.25 : 0.95);
    syncUI();
    renderFrame();
  });
  document.getElementById('btn-tilt')?.addEventListener('click', () => {
    state.tiltShift = !state.tiltShift;
    audio.playSnap(state.tiltShift ? 1.18 : 0.9);
    syncUI();
    renderFrame();
  });
  document.getElementById('btn-xray')?.addEventListener('click', () => {
    state.xray = !state.xray;
    if (state.xray && (state.view === 'rubik' || isReelView())) state.view = 'city';
    audio.playSnap(state.xray ? 1.28 : 0.86);
    syncUI();
    renderFrame();
  });
  document.getElementById('btn-walk')?.addEventListener('click', () => {
    state.walk = !state.walk;
    if (state.walk) {
      if (state.view !== 'city' && state.view !== 'mix') state.view = 'city';
      state.drone = false;
      state.droneTour = false;
      cityWorld?.resetWalkPosition(state.cityId);
      audio.playDroneWhoosh();
    } else {
      audio.playSnap(0.9);
    }
    syncUI();
    renderFrame();
  });
  document.getElementById('btn-split')?.addEventListener('click', () => {
    state.splitCompare = !state.splitCompare;
    if (state.splitCompare) state.res = 'ultra';
    audio.playSnap(state.splitCompare ? 1.22 : 0.9);
    syncUI();
    renderFrame();
  });
  document.getElementById('btn-stl')?.addEventListener('click', () => export3DModel('stl'));
  document.getElementById('btn-glb')?.addEventListener('click', () => export3DModel('glb'));
  document.getElementById('btn-aspect')?.addEventListener('click', () => {
    state.aspect = state.aspect === '9x16' ? '16x9' : '9x16';
    audio.playSnap(state.aspect === '9x16' ? 1.2 : 0.9);
    syncUI();
    renderFrame();
  });
  document.getElementById('btn-action')?.addEventListener('click', () => {
    audio.playChime();
    if (isWebGLView() && cityWorld) cityWorld.triggerAction();
    else if (state.view === 'gallery') SCENE_LIST.forEach(s => instances[s.meta.id].trigger());
    else instances[state.sceneId].trigger();
  });
  document.getElementById('btn-png')?.addEventListener('click', exportPNG);
  document.getElementById('btn-rec')?.addEventListener('click', toggleRecord);

  window.addEventListener('keyup', e => {
    pressedKeys.delete(e.key.toLowerCase());
  });
  window.addEventListener('keydown', e => {
    const lk = e.key.toLowerCase();
    pressedKeys.add(lk);
    if (state.walk && ['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(lk)) {
      e.preventDefault();
      return;
    }
    if (e.key === ' ') {
      e.preventDefault();
      audio.playChime();
      if (isWebGLView() && cityWorld) cityWorld.triggerAction();
      else instances[state.sceneId].trigger();
    } else if (e.key === 'ArrowLeft') state.yawOffset -= Math.PI * 0.25;
    else if (e.key === 'ArrowRight') state.yawOffset += Math.PI * 0.25;
    else if (e.key === 'ArrowUp') state.pitchOffset = Math.max(-0.30, state.pitchOffset - 0.08);
    else if (e.key === 'ArrowDown') state.pitchOffset = Math.min(0.42, state.pitchOffset + 0.08);
    else if (lk === 'x') {
      state.xray = !state.xray;
      if (state.xray && (state.view === 'rubik' || isReelView())) state.view = 'city';
      syncUI(); renderFrame();
    }
    else if (lk === 'p') {
      state.walk = !state.walk;
      if (state.walk) {
        if (state.view !== 'city' && state.view !== 'mix') state.view = 'city';
        state.drone = false; state.droneTour = false;
        cityWorld?.resetWalkPosition(state.cityId);
      }
      syncUI(); renderFrame();
    }
    else if (lk === 'v') {
      state.splitCompare = !state.splitCompare;
      if (state.splitCompare) state.res = 'ultra';
      syncUI(); renderFrame();
    }
    else if (e.key === 'd' || e.key === 'D') {
      if (state.view === 'rubik' && cityWorld) {
        cityWorld.rubik.enqueueMove(e.shiftKey ? 'Dp' : 'D', { isUserMove: true });
      } else {
        state.drone = !state.drone; if (!state.drone) state.droneTour = false; state.pitchOffset = 0; syncUI(); renderFrame();
      }
    }
    else if (state.view === 'rubik' && cityWorld && ['u', 'U', 'r', 'R', 'l', 'L', 'f', 'F', 'b', 'B'].includes(e.key)) {
      const base = e.key.toUpperCase();
      cityWorld.rubik.enqueueMove(e.shiftKey ? `${base}p` : base, { isUserMove: true });
    }
    else if (e.key === 'c' || e.key === 'C') {
      state.mapOpen = false;
      state.view = state.view === 'rubik' ? 'city' : 'rubik';
      state.zoomBias = 1.0;
      state.pitchOffset = 0;
      syncUI();
      renderFrame();
    }
    else if (e.key === 't' || e.key === 'T') { state.droneTour = !state.droneTour; if (state.droneTour) { state.drone = true; state.yawOffset = 0; state.pitchOffset = 0; } syncUI(); renderFrame(); }
    else if (e.key === 'm' || e.key === 'M') { state.mapOpen = !state.mapOpen; syncUI(); renderFrame(); }
    else if (e.key === 'Escape' && state.mapOpen) { state.mapOpen = false; syncUI(); renderFrame(); }
  });

  // API determinista para capturas nativas 1920×1080 y grabación 60 fps
  let pausedForCapture = false;
  window.__studio = {
    step,
    renderFrame,
    setPaused(p) { pausedForCapture = !!p; },
    setView(v) { state.view = v; state.reelTime = 0; syncUI(); renderFrame(); },
    setCity(id) {
      if (CITY_MAP[id]) {
        state.cityId = id;
        state.view = 'city';
        state.tileId = 'all';
        if (cityWorld) { cityWorld.loadCity(id); cityWorld.setFocusTile('all'); }
        syncUI();
        renderFrame();
      }
    },
    setTile(id) {
      state.tileId = id || 'all';
      if (cityWorld) {
        cityWorld.setFocusTile(state.tileId);
        for (let k = 0; k < 45; k++) cityWorld.update(0.1, state.view === 'mix');
      }
      syncUI();
      renderFrame();
    },
    setAssemble(mode, instant = false) {
      state.assemble = mode;
      if (cityWorld) {
        cityWorld.setAssembleMode(mode);
        if (instant) {
          cityWorld.assembleValue = mode === 'single' ? 0 : 1;
          cityWorld.explodeGap = mode === 'exploded' ? 2.6 : 0;
          for (let k = 0; k < 45; k++) cityWorld.update(0.1, state.view === 'mix');
        }
      }
      syncUI();
      renderFrame();
    },
    setMixPreset(presetId, instant = true) {
      state.view = 'mix';
      if (cityWorld) {
        cityWorld.applyMixPreset(presetId, instant);
        cityWorld.setAssembleMode('assembled');
        cityWorld.assembleValue = 1.0;
        cityWorld.explodeGap = 0.0;
        for (let k = 0; k < 45; k++) cityWorld.update(0.1, true);
      }
      syncUI();
      renderFrame();
    },
    setMixSlot(slotIdx, key, instant = false) {
      if (cityWorld) cityWorld.setMixSlot(slotIdx, key, instant);
      renderMixMiniGrid();
      renderFrame();
    },
    setHour(h) { state.todHour = h; state.timelapse = false; syncUI(); renderFrame(); },
    setPitch(offset) { state.pitchOffset = offset; renderFrame(); },
    setDrone(on) { state.drone = !!on; if (!on) state.droneTour = false; syncUI(); renderFrame(); },
    setDroneTour(on) { state.droneTour = !!on; if (on) state.drone = true; syncUI(); renderFrame(); },
    setMapOpen(on) { state.mapOpen = !!on; syncUI(); renderFrame(); },
    setZoom(bias) { state.zoomBias = Math.max(0.42, Math.min(1.55, bias)); renderFrame(); },
    setReelTime(sec) { state.mapOpen = false; state.view = 'reel'; state.reelTime = sec; state.time = sec; renderFrame(); },
    setMixReelTime(sec) { state.view = 'mix-reel'; state.reelTime = sec; state.time = sec; renderFrame(); },
    setRubik(presetId = 'nuevas', moves = [], t = 0) {
      state.mapOpen = false;
      state.view = 'rubik';
      state.rubikPreset = RUBIK_PRESETS[presetId] ? presetId : 'nuevas';
      state.time = t;
      if (cityWorld) {
        cityWorld.rubik.applyDeterministicSequence(state.rubikPreset, moves, t);
      }
      syncUI();
      renderFrame();
    },
    setRubikLoopTime(sec, presetId = 'nuevas') {
      state.mapOpen = false;
      state.view = 'rubik-loop';
      state.rubikPreset = RUBIK_PRESETS[presetId] ? presetId : 'nuevas';
      state.reelTime = sec;
      state.time = sec;
      renderFrame();
    },
    setAspect(asp) {
      state.aspect = asp === '9x16' ? '9x16' : '16x9';
      syncUI();
      renderFrame();
    },
    setRes(mode) {
      if (['ultra', 'hd', 'retro'].includes(mode)) {
        state.res = mode;
        syncUI();
        renderFrame();
      }
    },
    setTiltShift(on) {
      state.tiltShift = !!on;
      syncUI();
      renderFrame();
    },
    setXRay(on, instant = true) {
      state.xray = !!on;
      if (cityWorld) {
        cityWorld.xrayActive = state.xray;
        if (instant) cityWorld.xrayProgress = state.xray ? 1.0 : 0.0;
      }
      syncUI();
      renderFrame();
    },
    setWalk(on, pos = null, yaw = null, pitch = null) {
      state.walk = !!on;
      if (cityWorld) {
        if (state.walk) {
          state.drone = false;
          state.droneTour = false;
          cityWorld.resetWalkPosition(state.cityId);
          if (pos) cityWorld.walkPos = pos.slice();
          if (yaw !== null) cityWorld.walkYaw = yaw;
          if (pitch !== null) cityWorld.walkPitch = pitch;
        }
      }
      syncUI();
      renderFrame();
    },
    setSplit(on, x = 0.5) {
      state.splitCompare = !!on;
      state.splitX = Math.max(0.05, Math.min(0.95, x));
      if (state.splitCompare) state.res = 'ultra';
      syncUI();
      renderFrame();
    },
    testExports() {
      if (!cityWorld) return null;
      const b = cityWorld.buildExportGeometry(state.view, state.time);
      const stl = buildBinarySTL(b, 3.0);
      const glb = buildBinaryGLB(b, 0.1);
      const dvStl = new DataView(stl);
      const dvGlb = new DataView(glb);
      return {
        vertCount: b.vertCount,
        stlBytes: stl.byteLength,
        stlTris: dvStl.getUint32(80, true),
        glbBytes: glb.byteLength,
        glbMagic: dvGlb.getUint32(0, true),
        glbVersion: dvGlb.getUint32(4, true),
      };
    },
    testRubikDrag(ndcX, ndcY, dx, dy) {
      if (!cityWorld) return null;
      const pick = cityWorld.pickRubikFace(ndcX, ndcY, state.time);
      if (!pick) return null;
      const move = cityWorld.rubik.resolveDragMove(pick, dx, dy);
      if (move) cityWorld.rubik.enqueueMove(move, { isUserMove: true });
      return { pick, move };
    },
    setFireworks(on) { state.fireworks = !!on; syncUI(); renderFrame(); },
    setScene(id) { if (SCENE_MAP[id]) { state.sceneId = id; syncUI(); renderFrame(); } },
    setStyle(id) { if (STYLES[id]) { state.styleId = id; state.todHour = null; state.timelapse = false; syncUI(); renderFrame(); } },
    setWeather(w) { state.weather = w; syncUI(); renderFrame(); },
    setYaw(rad) { state.yawOffset = rad; renderFrame(); },
    trigger() { if (cityWorld) cityWorld.triggerAction(); else instances[state.sceneId]?.trigger(); },
    exportPNG,
    toggleRecord,
    captureFrameDataURL() { blitComposite(); return compCanvas.toDataURL('image/png'); },
    getState: () => ({ ...state }),
  };

  syncUI();
  step(0.016);

  let last = performance.now();
  function loop(now) {
    if (!pausedForCapture) {
      const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
      step(dt);
    }
    last = now;
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}
