/**
 * Voxel Studio v6.0 — Ciudad Modular #13: PALMA DE MALLORCA (3×3 · Islas Baleares)
 *
 * Distribución mediterránea frente a la Bahía de Palma (z = 0.18 con reflejos 3D planares):
 *   (-1,-1) Molinos de Es Jonquet      | (0,-1) La Lonja & Plaza Mayor      | (+1,-1) Serra Tramuntana & Tranvía
 *   (-1, 0) Castillo de Bellver        | (0, 0) Catedral La Seu & Parc Mar  | (+1, 0) Palacio Almudaina & Jardines
 *   (-1,+1) Paseo Marítimo & Marina    | (0,+1) Bahía de Palma & Veleros    | (+1,+1) Cala Turquesa & Faro Portopí
 */

import {
  MAT_ACTOR,
  MAT_AZULEJO,
  MAT_BRICK,
  MAT_EMISSIVE,
  MAT_FOLIAGE,
  MAT_GLASS,
  MAT_METAL,
  MAT_PLASTER,
  MAT_ROAD,
  MAT_SLATE,
  MAT_STAINED_GLASS,
  MAT_STONE,
  MAT_WATER,
  MAT_WHITEWASH,
} from '../webgl-voxel.js';

export const TILE_SIZE = 12.0;

const MARES_GOLD = [232, 206, 158];
const MARES_DARK = [194, 166, 122];
const MED_WATER = [36, 154, 186];
const CALA_WATER = [48, 192, 208];
const CAL_BLANCA = [248, 244, 236];
const MALLORCA_TILE = [196, 106, 68];
const COATS = [
  [234, 78, 72], [52, 134, 204], [246, 198, 62], [72, 166, 98],
  [244, 240, 232], [236, 132, 58], [174, 88, 148], [62, 174, 184],
];

/* ============================================================================
 * TILE 0 (0, 0) — CATEDRAL DE LA SEU & PARC DE LA MAR (REFLEJO 3D EN LAGO!)
 * ============================================================================ */
function buildLaSeu(b) {
  b.baseSlab(6.0, 1.15, [218, 208, 186], [156, 146, 126], [96, 88, 76]);

  // PARC DE LA MAR: gran lago salado frente a la muralla (y: +1.6 .. +6.0, z = 0.18 -> refleja La Seu!)
  b.box(-6.0, 1.6, -0.35, 6.0, 6.0, 0.18, MED_WATER, { mat: MAT_WATER, group: 251 });
  // Gran terraza y muralla renacentista de piedra marés dorada
  b.box(-6.0, -6.0, 0.0, 6.0, 1.6, 0.95, MARES_DARK, { mat: MAT_STONE, group: 5 });
  b.box(-5.95, -5.95, 0.95, 5.95, 1.55, 1.05, [224, 214, 194], { mat: MAT_STONE, group: 5 });

  // CATEDRAL DE SANTA MARÍA DE PALMA (LA SEU — piedra marés dorada, arbotantes y Gran Rosetón!)
  const gC = b.nextGroup();
  // Nave central altísima + naves laterales escalonadas
  b.box(-4.2, -3.5, 1.05, 4.2, 0.1, 3.35, MARES_GOLD, { mat: MAT_STONE, group: gC });
  b.box(-3.9, -2.7, 3.35, 3.9, -0.7, 5.45, MARES_GOLD, { mat: MAT_STONE, group: gC });
  b.gableRoof(-3.95, -2.75, 3.95, -0.65, 5.45, 6.35, MALLORCA_TILE, { axis: 'x', gableColor: MARES_GOLD, group: gC });

  // 7 contrafuertes, arbotantes y pináculos góticos mirando al mar (+y) — silueta icónica de Palma!
  for (let i = 0; i < 7; i++) {
    const px = -3.6 + i * 1.2;
    b.box(px - 0.18, 0.05, 1.05, px + 0.18, 0.65, 4.95, MARES_GOLD, { mat: MAT_STONE, group: gC });
    b.pyramid(px, 0.35, 4.95, 6.15, 0.22, 0.22, MARES_GOLD, { mat: MAT_STONE, group: gC });
    // Arbotante uniendo el contrafuerte con la nave alta
    b.box(px - 0.12, -0.75, 3.95, px + 0.12, 0.25, 4.35, MARES_DARK, { mat: MAT_STONE, group: gC });
    // Contrafuerte lado sur (-y)
    b.box(px - 0.16, -3.95, 1.05, px + 0.16, -3.45, 4.75, MARES_GOLD, { mat: MAT_STONE, group: gC });
    b.pyramid(px, -3.70, 4.75, 5.85, 0.20, 0.20, MARES_GOLD, { mat: MAT_STONE, group: gC });
  }

  // GRAN ROSETÓN GÓTICO ("El Ojo del Gótico" · MAT_STAINED_GLASS multicolor!) + vidrieras laterales
  b.box(4.18, -2.35, 2.55, 4.32, -1.05, 3.85, [238, 186, 128], { mat: MAT_STAINED_GLASS, param: 0.7, group: gC });
  b.box(-4.32, -2.35, 2.55, -4.18, -1.05, 3.85, [238, 186, 128], { mat: MAT_STAINED_GLASS, param: 0.2, group: gC });
  for (const vx of [-2.4, -1.2, 0.0, 1.2, 2.4]) {
    b.box(vx - 0.24, -0.72, 3.65, vx + 0.24, -0.62, 5.05, [224, 178, 124], { mat: MAT_STAINED_GLASS, param: vx + 4.1, group: gC });
  }

  // Torre campanario gótica en el flanco norte-oeste
  b.box(-4.65, -4.45, 1.05, -3.15, -2.95, 7.65, MARES_GOLD, { mat: MAT_STONE, group: gC });
  b.box(-4.15, -4.50, 5.95, -3.65, -2.90, 7.05, [255, 224, 148], { mat: MAT_EMISSIVE, param: 0.72, group: gC });
  for (const [cx, cy] of [[-4.55, -4.35], [-3.25, -4.35], [-4.55, -3.05], [-3.25, -3.05]]) {
    b.pyramid(cx, cy, 7.65, 8.75, 0.20, 0.20, MARES_GOLD, { mat: MAT_STONE, group: gC });
  }

  // Palmeras a lo largo de la muralla y farolas reflejándose en el Parc de la Mar
  b.palmTree(-5.1, 0.85, 1.05, 1.02, 5);
  b.palmTree( 5.1, 0.85, 1.05, 1.05, 11);
  b.streetLamp(-3.2, 1.2, 1.05, 1.35, true);
  b.streetLamp( 0.0, 1.2, 1.05, 1.35, true);
  b.streetLamp( 3.2, 1.2, 1.05, 1.35, true);
  b.addLight(0.0, 2.4, 5.2, 11.2, [255, 218, 138], 1.48);
  b.addLight(-3.9, -3.7, 7.2, 8.2, [255, 224, 148], 1.20);
}

function animLaSeu(dyn, ox, oy, oz, t, boost, env) {
  // Géiser / chorro del Parc de la Mar reflejándose frente a La Seu
  dyn.fountainJets(ox - 2.6, oy + 3.8, oz + 0.20, t, 0.72, 1.28, 6, boost);
  for (let i = 0; i < 6; i++) {
    const dir = i % 2 === 0 ? 1 : -1;
    const u = (t * (0.06 + (i % 3) * 0.01) + i * 0.17) % 1;
    const px = -4.6 + (dir > 0 ? u : 1 - u) * 9.2;
    dyn.pedestrian(ox + px, oy + 1.08, oz + 1.06, dir > 0 ? 0 : Math.PI, t * 7.2 + i, COATS[i % COATS.length], [56, 62, 74], [64, 48, 38], env.weather);
  }
}

/* ============================================================================
 * TILE 1 (-1, +1) — PASEO MARÍTIMO & MARINA DE VELEROS
 * ============================================================================ */
function buildPaseoMaritimo(b) {
  b.baseSlab(6.0, 1.15, [202, 198, 186], [148, 144, 134], [90, 88, 80]);
  b.box(-6.0, -1.6, -0.35, 6.0, 6.0, 0.18, MED_WATER, { mat: MAT_WATER, group: 251 });
  b.box(-6.0, -6.0, 0.0, 6.0, -1.6, 0.62, [218, 212, 198], { mat: MAT_STONE, group: 5 });
  b.roadSegment(-5.95, -5.25, 5.95, -3.55, 'x', { z: 0.65 });

  // Pantalanes de madera para yates y veleros en la marina
  const gM = b.nextGroup();
  for (const px of [-3.4, 0.4, 4.0]) {
    b.box(px - 0.35, -1.6, 0.20, px + 0.35, 3.6, 0.48, [166, 122, 78], { mat: MAT_STONE, group: gM });
    b.streetLamp(px, 3.2, 0.48, 1.2, true);
  }
  // Palmeras del Paseo Marítimo
  for (const px of [-4.6, -1.6, 1.6, 4.6]) {
    b.palmTree(px, -2.4, 0.62, 1.08, Math.round(px * 9));
  }
  b.bench(-3.0, -2.4, 0.62, 'x');
  b.bench( 3.0, -2.4, 0.62, 'x');
}

function animPaseoMaritimo(dyn, ox, oy, oz, t, boost, env) {
  const u = (t * 0.12 + 0.15) % 1;
  dyn.vehicle(ox - 5.2 + u * 10.4, oy - 4.0, oz + 0.65, 0, 'pmi-bus', env);
  dyn.sailboat(ox - 1.6, oy + 2.2, oz + 0.18, 0.35, t, [244, 246, 250], [250, 246, 236]);
  dyn.sailboat(ox + 2.2, oy + 3.4, oz + 0.18, -0.25, t + 1.1, [238, 242, 248], [242, 198, 72]);
}

/* ============================================================================
 * TILE 2 (0, +1) — BAHÍA DE PALMA & ESPIGÓN DE VELEROS
 * ============================================================================ */
function buildBahiaPalma(b) {
  b.baseSlab(6.0, 1.15, [196, 194, 184], [142, 140, 132], [88, 88, 82]);
  // Gran lámina de mar Mediterráneo continuo (z = 0.18)
  b.box(-6.0, -6.0, -0.35, 6.0, 6.0, 0.18, MED_WATER, { mat: MAT_WATER, group: 251 });
  // Paseo del dique del Parc de la Mar conectando con el tile central (-y)
  b.box(-6.0, -6.0, 0.0, 6.0, -4.4, 0.58, [218, 210, 192], { mat: MAT_STONE, group: 5 });
  b.box(-4.6, 3.6, 0.0, 4.6, 4.8, 0.62, [192, 186, 174], { mat: MAT_STONE, group: 6 });
  // Farola de baliza portuaria en el espigón
  b.cylinder(4.2, 4.2, 0.62, 2.35, 0.36, 0.28, 8, CAL_BLANCA, { mat: MAT_WHITEWASH, group: 7 });
  b.box(4.02, 4.02, 2.35, 4.38, 4.38, 2.75, [76, 238, 138], { mat: MAT_EMISSIVE, param: 0.92, group: 7 });
  b.palmTree(-4.2, -5.2, 0.58, 1.0, 14);
  b.palmTree( 4.2, -5.2, 0.58, 1.0, 22);
  b.streetLamp(0.0, -5.0, 0.58, 1.35, true);
  b.addLight(4.2, 4.2, 2.8, 6.5, [86, 242, 148], 0.95);
}

function animBahiaPalma(dyn, ox, oy, oz, t, boost, env) {
  const sx = -4.2 + ((t * 0.075) % 1) * 8.4;
  dyn.sailboat(ox + sx, oy - 1.2, oz + 0.18, 0.08, t, [246, 248, 252], [255, 250, 238]);
  dyn.waveSplash(ox, oy + 3.4, oz + 0.18, t, 0, -1, 4.2, boost);
}

/* ============================================================================
 * TILE 3 (+1, +1) — CALA TURQUESA & FARO DE PORTOPÍ
 * ============================================================================ */
function buildCalaPortopi(b) {
  b.baseSlab(6.0, 1.15, [224, 212, 178], [166, 152, 126], [104, 94, 78]);
  // Agua cristalina turquesa de cala mallorquina (z = 0.18)
  b.box(-6.0, -6.0, -0.35, 6.0, 6.0, 0.18, CALA_WATER, { mat: MAT_WATER, group: 251 });
  // Acantilado dorado de piedra marés + playa de arena fina
  const gC = b.nextGroup();
  b.box(-1.8, -6.0, 0.0, 6.0, -1.8, 0.42, [242, 224, 174], { mat: MAT_STONE, group: gC });
  b.box( 1.6, -6.0, 0.0, 6.0,  2.6, 1.85, MARES_DARK, { mat: MAT_STONE, taper: 0.14, group: gC });

  // FARO DE PORTOPÍ (el 3º faro en funcionamiento más antiguo del mundo · torre octogonal!)
  const gF = b.nextGroup();
  b.box(2.4, -0.4, 1.85, 5.2, 2.0, 3.05, CAL_BLANCA, { mat: MAT_WHITEWASH, group: gF });
  b.cylinder(3.8, 0.8, 3.05, 6.85, 0.72, 0.62, 8, MARES_GOLD, { mat: MAT_STONE, group: gF });
  b.cylinder(3.8, 0.8, 6.85, 7.65, 0.56, 0.56, 8, [255, 238, 164], { mat: MAT_EMISSIVE, param: 0.96, group: gF });
  b.dome(3.8, 0.8, 7.65, 0.62, 0.55, 8, 3, [64, 72, 84], { mat: MAT_METAL, group: gF });

  // Sombrillas de cala y pinos mediterráneos sobre el acantilado
  for (const [ux, uy, col] of [[-0.6, -4.4, [234, 74, 68]], [0.9, -4.8, [56, 152, 218]], [0.2, -3.2, [246, 198, 56]]]) {
    b.box(ux - 0.04, uy - 0.04, 0.42, ux + 0.04, uy + 0.04, 1.25, [218, 214, 206], { mat: MAT_METAL, group: gC });
    b.pyramid(ux, uy, 1.15, 1.48, 0.56, 0.56, col, { mat: MAT_ACTOR, group: gC });
  }
  b.tree(4.4, -4.2, 1.85, 0.96, 'olive', 17);
  b.tree(3.0, -3.4, 1.85, 0.90, 'park', 29);
  b.addLight(3.8, 0.8, 7.4, 11.5, [255, 234, 162], 1.45);
}

function animCalaPortopi(dyn, ox, oy, oz, t, boost) {
  dyn.waveSplash(ox - 1.2, oy - 1.6, oz + 0.18, t, 0.6, -0.8, 3.2, boost);
  dyn.rowboat(ox - 3.2 + Math.sin(t * 0.7) * 0.6, oy + 2.4, oz + 0.18, 0.4, t, [232, 118, 62]);
}

/* ============================================================================
 * TILE 4 (-1, 0) — CASTILLO DE BELLVER (PLANTA CIRCULAR ÚNICA EN ESPAÑA!)
 * ============================================================================ */
function buildCastilloBellver(b) {
  b.baseSlab(6.0, 1.15, [122, 158, 86], [104, 130, 76], [78, 82, 68]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [118, 154, 82], { mat: MAT_FOLIAGE, group: 5 });

  // Colina boscosa de Bellver
  const gH = b.nextGroup();
  b.cylinder(0.0, 0.0, 0.12, 1.65, 5.45, 4.35, 14, [138, 152, 92], { mat: MAT_FOLIAGE, topColor: [188, 178, 154], group: gH });

  // CASTILLO CIRCULAR DE BELLVER (anillo cilíndrico + 3 torres semicirculares + Torre del Homenaje!)
  const gB = b.nextGroup();
  // Anillo exterior circular de piedra marés (12 segmentos alrededor del patio!)
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const cx = Math.cos(a) * 2.45;
    const cy = Math.sin(a) * 2.45;
    b.box(cx - 0.72, cy - 0.56, 1.65, cx + 0.72, cy + 0.56, 4.05, MARES_GOLD, { mat: MAT_STONE, rotZ: a, group: gB });
    // Almena superior
    b.box(cx - 0.24, cy - 0.58, 4.05, cx + 0.24, cy - 0.34, 4.35, MARES_DARK, { mat: MAT_STONE, rotZ: a, group: gB });
  }
  // 3 torres adosadas a 120°
  for (let i = 0; i < 3; i++) {
    const a = i * (Math.PI * 2 / 3) + 0.5;
    b.cylinder(Math.cos(a) * 3.05, Math.sin(a) * 3.05, 1.65, 4.95, 0.68, 0.64, 8, MARES_GOLD, { mat: MAT_STONE, group: gB });
  }
  // TORRE DEL HOMENAJE exenta al norte (+y) unida por puente aéreo de arco!
  b.cylinder(0.0, 4.25, 1.25, 6.45, 0.88, 0.82, 10, MARES_GOLD, { mat: MAT_STONE, group: gB });
  b.box(-0.34, 2.65, 3.45, 0.34, 3.65, 3.85, MARES_DARK, { mat: MAT_STONE, group: gB });
  b.box(-0.22, 3.35, 5.15, 0.22, 5.15, 5.85, [255, 224, 148], { mat: MAT_EMISSIVE, param: 0.68, group: gB });

  // Pinar mediterráneo rodeando la colina
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.2;
    b.tree(Math.cos(a) * 4.9, Math.sin(a) * 4.9, 0.12, 1.02, i % 2 === 0 ? 'park' : 'olive', i * 11);
  }
  b.addLight(0.0, 0.0, 5.2, 9.8, [255, 218, 142], 1.32);
}

/* ============================================================================
 * TILE 5 (+1, 0) — PALACIO REAL DE LA ALMUDAINA & S'HORT DEL REI
 * ============================================================================ */
function buildAlmudaina(b) {
  b.baseSlab(6.0, 1.15, [216, 206, 186], [154, 144, 126], [94, 86, 76]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [218, 208, 190], { mat: MAT_STONE, group: 5 });

  // Palacio Real de la Almudaina (-x)
  const gA = b.nextGroup();
  b.box(-5.2, -3.6, 0.12, 0.8, 2.8, 3.85, MARES_GOLD, { mat: MAT_STONE, group: gA });
  b.box(-5.2, -3.6, 3.85, -3.4, -1.8, 5.95, MARES_GOLD, { mat: MAT_STONE, group: gA });
  b.box(-4.45, -2.85, 5.95, -4.15, -2.55, 6.85, [242, 202, 74], { mat: MAT_METAL, group: gA }); // Ángel dorado
  // Arcos góticos apuntados mirando al jardín (+x)
  for (let i = 0; i < 4; i++) {
    b.arch(0.82, -2.4 + i * 1.6, 0.12, 1.48, 0.34, 1.65, 2.45, 0.22, MARES_DARK, { axis: 'y', group: gA });
  }
  b.windowsOnWall('y', 2.82, -4.4, 0.2, 1.6, 3.3, 4, 1, { side: 1, winW: 0.28, winH: 0.62, seed: 27, group: gA });

  // Jardines de S'Hort del Rei (+x) con estanque espejo (z = 0.18), pérgola y cipreses
  b.box(1.8, -3.6, 0.0, 4.6, 2.8, 0.18, [52, 174, 202], { mat: MAT_WATER, group: 251 });
  b.tree(5.1, -2.6, 0.12, 0.96, 'cypress', 13);
  b.tree(5.1,  0.0, 0.12, 0.96, 'cypress', 23);
  b.tree(5.1,  2.4, 0.12, 0.96, 'cypress', 33);
  b.palmTree(2.8, 4.4, 0.12, 1.05, 9);
  b.streetLamp(1.4, 3.8, 0.12, 1.4, true);
  b.addLight(-1.8, 0.0, 4.6, 8.8, [255, 218, 146], 1.22);
}

function animAlmudaina(dyn, ox, oy, oz, t, boost) {
  dyn.fountainJets(ox + 3.2, oy - 0.4, oz + 0.22, t, 0.62, 0.92, 6, boost);
}

/* ============================================================================
 * TILE 6 (-1, -1) — MOLINOS DE ES JONQUET (ASPAS GIRATORIAS EN VIVO!)
 * ============================================================================ */
function buildEsJonquet(b) {
  b.baseSlab(6.0, 1.15, [216, 208, 190], [154, 146, 130], [96, 88, 78]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [218, 210, 194], { mat: MAT_STONE, group: 5 });
  // Talud elevado tradicional donde se alzan los 3 molinos harineros de Es Jonquet
  b.box(-5.4, -0.8, 0.12, 5.4, 4.8, 1.25, MARES_DARK, { mat: MAT_STONE, group: 6 });

  // 3 molinos blancos tradicionales (sus aspas giran en animEsJonquet!)
  b.windmill(-3.4, 2.0, 1.25, 1.08);
  b.windmill( 0.0, 2.2, 1.25, 1.15);
  b.windmill( 3.4, 2.0, 1.25, 1.05);

  // Casitas marineras de cal blanca (MAT_WHITEWASH) con persianas mallorquinas verdes
  const gH = b.nextGroup();
  for (const [x0, x1, h] of [[-4.8, -1.6, 2.45], [-1.2, 1.6, 2.65], [2.0, 4.8, 2.35]]) {
    b.box(x0, -4.8, 0.12, x1, -1.8, h, CAL_BLANCA, { mat: MAT_WHITEWASH, group: gH });
    b.gableRoof(x0 - 0.05, -4.85, x1 + 0.05, -1.75, h, h + 0.65, MALLORCA_TILE, { axis: 'x', gableColor: CAL_BLANCA, group: gH });
    b.windowsOnWall('y', -4.82, x0 + 0.35, x1 - 0.35, 0.85, h - 0.4, 3, 1, { side: -1, winW: 0.28, winH: 0.52, frameColor: [54, 132, 74], seed: Math.round(x0 * 13), group: gH });
  }
  b.palmTree(-4.8, 4.2, 1.25, 0.95, 4);
  b.streetLamp(0.0, -1.2, 0.12, 1.4, true);
  b.addLight(0.0, 2.0, 4.2, 8.8, [255, 220, 146], 1.18);
}

function animEsJonquet(dyn, ox, oy, oz, t) {
  dyn.windmillBlades(ox - 3.4, oy + 2.0, oz + 2.95, 1.08, -Math.PI * 0.5, t);
  dyn.windmillBlades(ox + 0.0, oy + 2.2, oz + 3.05, 1.15, -Math.PI * 0.5, t + 0.6);
  dyn.windmillBlades(ox + 3.4, oy + 2.0, oz + 2.90, 1.05, -Math.PI * 0.5, t + 1.2);
}

/* ============================================================================
 * TILE 7 (0, -1) — LA LONJA DE PALMA & PLAZA MAYOR
 * ============================================================================ */
function buildLonjaPalma(b) {
  b.baseSlab(6.0, 1.15, [218, 210, 192], [154, 146, 128], [94, 86, 76]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [222, 214, 196], { mat: MAT_STONE, group: 5 });

  // LA LONJA DE PALMA (joya del gótico civil · torres octogonales en las 4 esquinas!)
  const gL = b.nextGroup();
  b.box(-3.6, -1.8, 0.12, 3.6, 3.4, 3.95, MARES_GOLD, { mat: MAT_STONE, group: gL });
  for (const [tx, ty] of [[-3.6, -1.8], [3.6, -1.8], [-3.6, 3.4], [3.6, 3.4]]) {
    b.cylinder(tx, ty, 0.12, 5.25, 0.54, 0.52, 8, MARES_GOLD, { mat: MAT_STONE, group: gL });
    b.pyramid(tx, ty, 5.25, 6.05, 0.52, 0.52, MARES_DARK, { mat: MAT_STONE, group: gL });
  }
  for (const vx of [-2.0, 0.0, 2.0]) {
    b.box(vx - 0.36, -1.86, 1.25, vx + 0.36, -1.76, 3.15, [224, 186, 134], { mat: MAT_STAINED_GLASS, param: vx + 2.5, group: gL });
  }
  b.marketStall(-3.0, -3.8, 0.12, [234, 72, 62]);
  b.marketStall( 0.0, -3.8, 0.12, [242, 188, 54]);
  b.marketStall( 3.0, -3.8, 0.12, [54, 146, 198]);
  b.palmTree(-4.8, 4.4, 0.12, 1.0, 12);
  b.palmTree( 4.8, 4.4, 0.12, 1.0, 18);
  b.streetLamp(-4.4, -2.4, 0.12, 1.4, true);
  b.streetLamp( 4.4, -2.4, 0.12, 1.4, true);
  b.addLight(0.0, -1.2, 4.2, 8.6, [255, 218, 142], 1.22);
}

/* ============================================================================
 * TILE 8 (+1, -1) — SERRA DE TRAMUNTANA & TRANVÍA DE SÓLLER
 * ============================================================================ */
function buildTramuntanaSoller(b) {
  b.baseSlab(6.0, 1.15, [142, 172, 98], [116, 138, 84], [84, 86, 70]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [132, 166, 92], { mat: MAT_FOLIAGE, group: 5 });

  // Cumbres calcáreas de la Serra de Tramuntana + bancales de piedra seca (marges)
  const gT = b.nextGroup();
  b.pyramid(-1.6, -2.8, 0.12, 6.25, 3.6, 2.5, [186, 176, 158], { mat: MAT_STONE, group: gT });
  b.pyramid( 2.6, -3.4, 0.12, 5.05, 2.8, 2.1, [174, 166, 148], { mat: MAT_STONE, group: gT });
  b.box(-5.2, -0.4, 0.12, 5.2, 1.4, 0.85, MARES_DARK, { mat: MAT_STONE, group: gT });

  // Vía del histórico Tranvía de Sóller (eje X en y = +3.2) entre naranjos y palmeras!
  b.roadSegment(-5.95, 2.4, 5.95, 4.0, 'x', { z: 0.14 });
  for (const [tx, ty] of [[-4.2, 0.6], [-1.4, 0.6], [1.4, 0.6], [4.2, 0.6]]) {
    b.tree(tx, ty, 0.85, 0.88, 'olive', Math.round(tx * 13));
  }
  b.palmTree(-4.2, 5.0, 0.12, 1.0, 7);
  b.palmTree( 4.2, 5.0, 0.12, 1.0, 19);
  b.streetLamp(0.0, 4.8, 0.12, 1.4, true);
}

function animTramuntanaSoller(dyn, ox, oy, oz, t, boost, env) {
  const u = (t * 0.10 + 0.1) % 1;
  dyn.vehicle(ox - 5.2 + u * 10.4, oy + 3.2, oz + 0.15, 0, 'soller-tram', env);
}

function animatePalmaCrossTile(dyn, t, assemble, env) {
  if (assemble < 0.78) return;
  // Gaviotas planeando sobre La Seu y la Bahía de Palma
  dyn.birdFlock(0.0, 5.0, 10.6, 8.4, t, 7, 0.36, 1.4);
  // Ferry mediterráneo cruzando la bahía frente a la Catedral!
  const fx = -16.2 + ((t * 0.044) % 1) * 32.4;
  dyn.ferry(fx, 12.0 + 1.8, 0.18, 0, t, env.nightFactor, [246, 248, 252], [38, 126, 202]);
}

export const PALMA_CITY = {
  id: 'palma',
  name: 'Palma',
  short: 'PMI',
  coords: [39.57, 2.65],
  tileSize: TILE_SIZE,
  waterLevel: 0.18,
  mistBoost: 0.02,
  droneTour: [
    { target: [0.0, 1.0, 3.8], dist: 16.5, yaw: 0.45, pitch: 0.25 },
    { target: [-12.0, 0.0, 4.2], dist: 17.5, yaw: 1.35, pitch: 0.32 },
    { target: [-12.0, -12.0, 2.8], dist: 15.5, yaw: 0.15, pitch: 0.26 },
    { target: [10.0, 10.0, 3.2], dist: 19.5, yaw: -0.55, pitch: 0.28 },
  ],
  tiles: [
    { id: 'la-seu', title: 'Catedral La Seu & Lago', col: 0, row: 0, order: 0, build: buildLaSeu, anim: animLaSeu },
    { id: 'paseo-maritimo', title: 'Paseo Marítimo & Marina', col: -1, row: 1, order: 1, build: buildPaseoMaritimo, anim: animPaseoMaritimo },
    { id: 'bahia-palma', title: 'Bahía de Palma & Veleros', col: 0, row: 1, order: 2, build: buildBahiaPalma, anim: animBahiaPalma },
    { id: 'cala-portopi', title: 'Cala Turquesa & Portopí', col: 1, row: 1, order: 3, build: buildCalaPortopi, anim: animCalaPortopi },
    { id: 'castillo-bellver', title: 'Castillo de Bellver', col: -1, row: 0, order: 4, build: buildCastilloBellver },
    { id: 'almudaina', title: 'Palacio de la Almudaina', col: 1, row: 0, order: 5, build: buildAlmudaina, anim: animAlmudaina },
    { id: 'es-jonquet', title: 'Molinos de Es Jonquet', col: -1, row: -1, order: 6, build: buildEsJonquet, anim: animEsJonquet },
    { id: 'lonja-palma', title: 'La Lonja de Palma', col: 0, row: -1, order: 7, build: buildLonjaPalma },
    { id: 'tramuntana-soller', title: 'Tramuntana & Tranvía', col: 1, row: -1, order: 8, build: buildTramuntanaSoller, anim: animTramuntanaSoller },
  ],
  animateCrossTile: animatePalmaCrossTile,
};
