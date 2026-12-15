/**
 * Voxel Studio v6.0 — Ciudad Modular #12: CÓRDOBA (3×3 · Alta Densidad de Detalle)
 *
 * Distribución monumental a orillas del Guadalquivir (z = 0.18 con reflejos 3D planares):
 *   (-1,-1) Medina Azahara (Salón Rico) | (0,-1) Plaza Corredera & Templo  | (+1,-1) Tendillas & Malmuerta
 *   (-1, 0) Alcázar Reyes Cristianos    | (0, 0) Mezquita-Catedral         | (+1, 0) Patios Cordobeses & Flores
 *   (-1,+1) Torre de la Calahorra       | (0,+1) Puente Romano & Triunfo   | (+1,+1) Molino Albolafia & Río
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

const CALIPH_STONE = [232, 212, 168];
const CALIPH_RED = [188, 66, 52];
const CAL_BLANCA = [248, 244, 236];
const AZULEJO_BLUE = [44, 114, 196];
const CORDOBA_TILE = [194, 98, 62];
const RIVER_WATER = [42, 138, 146];
const COATS = [
  [218, 62, 58], [52, 122, 192], [242, 184, 52], [68, 156, 88],
  [184, 72, 128], [242, 238, 228], [228, 124, 48], [86, 78, 146],
];

/* ============================================================================
 * TILE 0 (0, 0) — MEZQUITA-CATEDRAL & PATIO DE LOS NARANJOS
 * ============================================================================ */
function buildMezquita(b) {
  b.baseSlab(6.0, 1.15, [222, 210, 186], [158, 144, 122], [98, 86, 74]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [224, 212, 188], { mat: MAT_STONE, group: 5 });

  const gM = b.nextGroup();
  // GRAN RECINTO AMURALLADO CALIFAL con contrafuertes y almenas escalonadas
  b.box(-4.85, -4.65, 0.12, 4.85, 4.65, 2.35, CALIPH_STONE, { mat: MAT_STONE, group: gM });
  // Patio de los Naranjos (mitad norte -y): hueco abierto con empedrado y filas de naranjos
  b.box(-4.35, -4.15, 0.12, 4.35, -1.25, 2.38, [226, 216, 194], { mat: MAT_STONE, group: gM });
  // Muro norte del patio con arcos de entrada + almenas califales
  b.box(-4.85, -4.75, 0.12, 4.85, -4.25, 2.55, CALIPH_STONE, { mat: MAT_STONE, group: gM });
  for (let ax = -4.5; ax <= 4.5; ax += 0.75) {
    b.box(ax - 0.18, -4.78, 2.55, ax + 0.18, -4.28, 2.86, CALIPH_STONE, { mat: MAT_STONE, group: gM });
    b.box(ax - 0.18,  4.28, 2.35, ax + 0.18,  4.68, 2.68, CALIPH_STONE, { mat: MAT_STONE, group: gM });
  }

  // Galería frontal abierta mostrando los INCONFUNDIBLES ARCOS BICOLORES (rojo ladrillo / piedra blanca!)
  for (let i = 0; i < 6; i++) {
    const ax = -3.75 + i * 1.5;
    b.arch(ax, -1.25, 0.12, 1.48, 0.42, 1.35, 2.05, 0.22, i % 2 === 0 ? CALIPH_RED : CAL_BLANCA, { axis: 'x', atticH: 0.24, group: gM });
    // Dovelas alternas bicolores visibles sobre el dintel
    b.box(ax - 0.32, -1.48, 1.85, ax + 0.32, -1.02, 2.18, i % 2 === 0 ? CAL_BLANCA : CALIPH_RED, { mat: MAT_BRICK, group: gM });
  }
  // Naves de cubiertas a dos aguas paralelas de la sala de oración (+y)
  for (let k = -3; k <= 3; k++) {
    const nx = k * 1.28;
    b.gableRoof(nx - 0.62, -1.15, nx + 0.62, 4.55, 2.35, 2.95, CORDOBA_TILE, { axis: 'y', gableColor: CALIPH_STONE, group: gM });
  }

  // CRUCERO CATEDRALICIO RENACENTISTA emergiendo del bosque de tejados!
  b.box(-2.05, 0.35, 2.35, 2.05, 3.25, 4.95, CALIPH_STONE, { mat: MAT_STONE, group: gM });
  b.gableRoof(-2.12, 0.30, 2.12, 3.30, 4.95, 5.85, CORDOBA_TILE, { axis: 'x', gableColor: CALIPH_STONE, group: gM });
  b.cylinder(0.0, 1.8, 5.45, 6.45, 0.88, 0.84, 8, CALIPH_STONE, { mat: MAT_STONE, group: gM });
  b.dome(0.0, 1.8, 6.45, 0.86, 0.88, 8, 3, [218, 186, 134], { mat: MAT_STONE, group: gM });
  // Vidrieras iluminadas en el crucero
  b.box(-1.2, 0.30, 3.45, 1.2, 0.40, 4.45, [224, 186, 128], { mat: MAT_STAINED_GLASS, param: 0.3, group: gM });

  // GRAN TORRE CAMPANARIO (antiguo alminar de Abderramán III · 54 m!)
  b.box(-0.78, -5.05, 0.12, 0.78, -3.55, 5.65, CALIPH_STONE, { mat: MAT_STONE, group: gM });
  b.box(-0.84, -5.12, 5.45, 0.84, -3.48, 5.75, CALIPH_RED, { mat: MAT_AZULEJO, group: gM });
  b.box(-0.56, -4.82, 5.75, 0.56, -3.78, 7.65, CALIPH_STONE, { mat: MAT_STONE, group: gM });
  b.box(-0.24, -4.86, 6.05, 0.24, -3.74, 7.25, [255, 224, 146], { mat: MAT_EMISSIVE, param: 0.72, group: gM });
  b.dome(0.0, -4.3, 7.65, 0.58, 0.72, 8, 3, [238, 194, 74], { mat: MAT_METAL, group: gM });

  // Naranjos en el Patio de los Naranjos + fuente central
  for (const nx of [-3.2, -1.6, 1.6, 3.2]) {
    b.tree(nx, -2.7, 2.38, 0.62, 'park', Math.round(nx * 11));
  }
  b.streetLamp(-5.3, -5.1, 0.12, 1.4, true);
  b.streetLamp( 5.3, -5.1, 0.12, 1.4, true);
  b.streetLamp(-5.3,  5.1, 0.12, 1.4, true);
  b.streetLamp( 5.3,  5.1, 0.12, 1.4, true);
  b.addLight(0.0, -2.4, 4.8, 10.5, [255, 214, 134], 1.42);
  b.addLight(0.0, 2.2, 5.6, 9.2, [255, 220, 146], 1.28);
}

function animMezquita(dyn, ox, oy, oz, t, boost, env) {
  for (let i = 0; i < 6; i++) {
    const dir = i % 2 === 0 ? 1 : -1;
    const u = (t * (0.058 + (i % 3) * 0.012) + i * 0.17) % 1;
    const px = -4.8 + (dir > 0 ? u : 1 - u) * 9.6;
    const py = i < 3 ? -5.35 : 5.35;
    dyn.pedestrian(ox + px, oy + py, oz + 0.13, dir > 0 ? 0 : Math.PI, t * 7.2 + i, COATS[i % COATS.length], [56, 58, 68], [64, 48, 38], env.weather);
  }
}

/* ============================================================================
 * TILE 1 (0, +1) — PUENTE ROMANO, PUERTA DEL PUENTE & GUADALQUIVIR
 * ============================================================================ */
function buildPuenteRomano(b) {
  b.baseSlab(6.0, 1.15, [206, 198, 180], [150, 140, 124], [92, 84, 74]);

  // RÍO GUADALQUIVIR CONTINUO (y: -3.2 .. +3.6, z = 0.18 -> reflejos 3D exactos!)
  b.box(-6.0, -3.2, -0.35, 6.0, 3.6, 0.18, RIVER_WATER, { mat: MAT_WATER, group: 251 });
  b.box(-6.0, -6.0, 0.0, 6.0, -3.2, 0.56, [218, 206, 186], { mat: MAT_STONE, group: 5 });
  b.box(-6.0,  3.6, 0.0, 6.0,  6.0, 0.56, [154, 174, 104], { mat: MAT_FOLIAGE, group: 6 });

  // PUENTE ROMANO DE CÓRDOBA (arcos de piedra dorada + tajamares + Triunfo de San Rafael!)
  const gP = b.nextGroup();
  b.box(-1.55, -6.0, 0.0, 1.55, -3.2, 1.48, CALIPH_STONE, { mat: MAT_STONE, group: gP });
  b.box(-1.55,  3.6, 0.0, 1.55,  6.0, 1.48, CALIPH_STONE, { mat: MAT_STONE, group: gP });
  for (const py of [-2.35, -0.78, 0.78, 2.35]) {
    b.arch(0.0, py, -0.1, 1.58, 2.95, 0.72, 1.32, 0.28, CALIPH_STONE, { axis: 'y', atticH: 0.24, group: gP });
    b.pyramid(-1.52, py - 0.78, -0.1, 1.25, 0.36, 0.26, [186, 170, 142], { mat: MAT_STONE, group: gP });
    b.pyramid( 1.52, py - 0.78, -0.1, 1.25, 0.36, 0.26, [186, 170, 142], { mat: MAT_STONE, group: gP });
  }
  // Pretiles del puente + estatua central de San Rafael iluminada
  b.box(-1.52, -5.8, 1.50, -1.32, 5.8, 1.88, CALIPH_STONE, { mat: MAT_STONE, group: gP });
  b.box( 1.32, -5.8, 1.50,  1.52, 5.8, 1.88, CALIPH_STONE, { mat: MAT_STONE, group: gP });
  b.box(1.18, -0.28, 1.50, 1.62, 0.28, 2.85, CALIPH_STONE, { mat: MAT_STONE, group: gP });
  b.box(1.28, -0.14, 2.85, 1.52, 0.14, 3.45, [242, 206, 86], { mat: MAT_METAL, group: gP });

  // PUERTA DEL PUENTE (arco triunfal renacentista frente a la Mezquita en y = -4.6)
  b.arch(0.0, -4.65, 1.48, 3.25, 0.95, 2.75, 3.45, 0.65, CALIPH_STONE, { axis: 'x', atticH: 0.75, group: gP });
  b.box(-1.72, -5.18, 4.15, 1.72, -4.12, 4.48, [186, 168, 138], { mat: MAT_STONE, group: gP });

  for (const py of [-2.4, 0.0, 2.4]) {
    b.streetLamp(-1.42, py, 1.88, 1.15, true);
  }
  b.palmTree(-4.2, -4.6, 0.56, 1.05, 7);
  b.palmTree( 4.2, -4.6, 0.56, 1.05, 13);
  b.addLight(0.0, 0.0, 3.8, 9.8, [255, 214, 136], 1.32);
}

function animPuenteRomano(dyn, ox, oy, oz, t, boost, env) {
  for (let i = 0; i < 6; i++) {
    const dir = i % 2 === 0 ? 1 : -1;
    const u = (t * (0.055 + (i % 3) * 0.01) + i * 0.16) % 1;
    const py = -5.2 + (dir > 0 ? u : 1 - u) * 10.4;
    dyn.pedestrian(ox + (dir > 0 ? -0.45 : 0.45), oy + py, oz + 1.52, dir > 0 ? Math.PI * 0.5 : -Math.PI * 0.5, t * 7.0 + i, COATS[i % COATS.length], [56, 58, 68], [64, 48, 38], env.weather);
  }
}

/* ============================================================================
 * TILE 2 (-1, +1) — TORRE DE LA CALAHORRA & RIBERA DEL GUADALQUIVIR
 * ============================================================================ */
function buildCalahorra(b) {
  b.baseSlab(6.0, 1.15, [196, 188, 172], [142, 134, 120], [88, 82, 74]);
  b.box(-6.0, -3.2, -0.35, 6.0, 3.6, 0.18, RIVER_WATER, { mat: MAT_WATER, group: 251 });
  b.box(-6.0, -6.0, 0.0, 6.0, -3.2, 0.56, [212, 202, 182], { mat: MAT_STONE, group: 5 });
  b.box(-6.0,  3.6, 0.0, 6.0,  6.0, 0.56, [188, 178, 158], { mat: MAT_STONE, group: 6 });

  // TORRE DE LA CALAHORRA (fortaleza islámica con doble torreón y almenas!)
  const gT = b.nextGroup();
  b.box(-2.2, 3.7, 0.56, 2.2, 5.6, 3.85, CALIPH_STONE, { mat: MAT_STONE, group: gT });
  b.cylinder(-2.15, 4.65, 0.56, 5.25, 1.05, 1.02, 10, CALIPH_STONE, { mat: MAT_STONE, group: gT });
  b.cylinder( 2.15, 4.65, 0.56, 5.25, 1.05, 1.02, 10, CALIPH_STONE, { mat: MAT_STONE, group: gT });
  b.box(-0.95, 3.6, 0.56, 0.95, 5.5, 5.65, [218, 198, 158], { mat: MAT_STONE, group: gT });
  // Almenas + vanos iluminados
  for (let ax = -2.8; ax <= 2.8; ax += 0.72) {
    b.box(ax - 0.16, 3.55, 3.85, ax + 0.16, 3.85, 4.18, CALIPH_STONE, { mat: MAT_STONE, group: gT });
  }
  b.box(-0.32, 3.55, 4.25, 0.32, 3.72, 5.05, [255, 220, 142], { mat: MAT_EMISSIVE, param: 0.68, group: gT });

  // Paseo de la ribera con palmeras y naranjos
  b.palmTree(-4.2, -4.6, 0.56, 1.08, 3);
  b.palmTree( 0.0, -4.6, 0.56, 1.02, 9);
  b.palmTree( 4.2, -4.6, 0.56, 1.08, 15);
  b.tree(-4.5, 4.8, 0.56, 0.96, 'olive', 22);
  b.tree( 4.5, 4.8, 0.56, 0.96, 'olive', 34);
  b.streetLamp(-3.2, -3.8, 0.56, 1.4, true);
  b.streetLamp( 3.2, -3.8, 0.56, 1.4, true);
  b.addLight(0.0, 4.0, 4.5, 9.2, [255, 212, 134], 1.25);
}

/* ============================================================================
 * TILE 3 (+1, +1) — MOLINO DE LA ALBOLAFIA & SOTOS DEL GUADALQUIVIR
 * ============================================================================ */
function buildAlbolafia(b) {
  b.baseSlab(6.0, 1.15, [156, 174, 108], [132, 136, 106], [88, 84, 74]);
  b.box(-6.0, -3.2, -0.35, 6.0, 3.6, 0.18, RIVER_WATER, { mat: MAT_WATER, group: 251 });
  b.box(-6.0, -6.0, 0.0, 6.0, -3.2, 0.56, [212, 202, 182], { mat: MAT_STONE, group: 5 });
  b.box(-6.0,  3.6, 0.0, 6.0,  6.0, 0.56, [132, 168, 92], { mat: MAT_FOLIAGE, topColor: [148, 182, 102], group: 6 });

  // Molino medieval de la Albolafia sobre el agua con acueductillo
  const gA = b.nextGroup();
  b.box(-2.4, -3.3, -0.2, 1.8, -1.2, 2.35, CALIPH_STONE, { mat: MAT_STONE, group: gA });
  b.gableRoof(-2.48, -3.35, 1.88, -1.15, 2.35, 3.15, CORDOBA_TILE, { axis: 'x', gableColor: CALIPH_STONE, group: gA });
  b.arch(2.6, -2.2, -0.1, 1.9, 0.65, 1.25, 1.85, 0.25, CALIPH_STONE, { axis: 'x', group: gA });

  // Islotes verdes de los Sotos de la Albolafia en el río
  b.box(-4.8, 0.6, 0.0, -2.2, 2.2, 0.45, [118, 158, 84], { mat: MAT_FOLIAGE, group: 7 });
  b.tree(-3.6, 1.4, 0.45, 0.88, 'park', 12);
  b.tree(-4.2, -4.6, 0.56, 0.96, 'olive', 25);
  b.tree( 3.8, -4.6, 0.56, 0.96, 'palm', 31);
  b.tree( 2.8,  4.8, 0.56, 1.05, 'park', 43);
  b.streetLamp(-1.2, -4.4, 0.56, 1.4, true);
  b.streetLamp( 3.0, -4.4, 0.56, 1.4, true);
  b.addLight(-0.3, -1.6, 2.8, 7.8, [255, 214, 138], 1.12);
}

function animAlbolafia(dyn, ox, oy, oz, t) {
  // Rueda de agua giratoria de madera del Molino de la Albolafia!
  const cx = ox - 0.3, cy = oy - 0.85, cz = oz + 1.05;
  const g = dyn.nextGroup();
  for (let i = 0; i < 8; i++) {
    const a = t * 1.1 + i * (Math.PI * 0.25);
    const px = cx + Math.cos(a) * 0.88;
    const pz = cz + Math.sin(a) * 0.88;
    dyn.box(px - 0.14, cy - 0.16, pz - 0.14, px + 0.14, cy + 0.16, pz + 0.14, [132, 86, 52], { mat: MAT_ACTOR, group: g });
  }
}

/* ============================================================================
 * TILE 4 (-1, 0) — ALCÁZAR DE LOS REYES CRISTIANOS & JARDINES DE ESTANQUES
 * ============================================================================ */
function buildAlcazarCordoba(b) {
  b.baseSlab(6.0, 1.15, [138, 168, 96], [122, 134, 96], [88, 84, 72]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [130, 166, 92], { mat: MAT_FOLIAGE, group: 5 });

  // Fortaleza cuadrada con Torre de los Leones y del Homenaje (-y)
  const gA = b.nextGroup();
  b.box(-4.6, -5.2, 0.12, 4.6, -1.6, 3.25, CALIPH_STONE, { mat: MAT_STONE, group: gA });
  b.box(-4.9, -5.4, 0.12, -3.1, -3.6, 5.45, CALIPH_STONE, { mat: MAT_STONE, group: gA });
  b.box( 3.1, -5.4, 0.12,  4.9, -3.6, 5.15, CALIPH_STONE, { mat: MAT_STONE, group: gA });
  for (let ax = -4.6; ax <= 4.6; ax += 0.8) {
    b.box(ax - 0.18, -1.78, 3.25, ax + 0.18, -1.52, 3.58, CALIPH_STONE, { mat: MAT_STONE, group: gA });
  }
  b.windowsOnWall('y', -1.58, -2.6, 2.6, 1.2, 2.7, 4, 1, { side: 1, winW: 0.28, winH: 0.56, seed: 19, group: gA });

  // Dos grandes estanques espejados simétricos (z = 0.18 con reflejos!) + avenidas de cipreses
  b.box(-3.8, -0.4, 0.0, -0.7, 4.8, 0.18, [52, 166, 194], { mat: MAT_WATER, group: 251 });
  b.box( 0.7, -0.4, 0.0,  3.8, 4.8, 0.18, [52, 166, 194], { mat: MAT_WATER, group: 251 });
  b.box(-0.7, -1.2, 0.12, 0.7, 5.4, 0.20, [226, 214, 190], { mat: MAT_STONE, group: 7 });

  for (const cy of [0.2, 2.2, 4.2]) {
    b.tree(-4.7, cy, 0.12, 1.02, 'cypress', Math.round(cy * 11));
    b.tree( 4.7, cy, 0.12, 1.02, 'cypress', Math.round(cy * 17));
  }
  b.streetLamp(-0.55, 1.2, 0.20, 1.35, true);
  b.streetLamp( 0.55, 3.8, 0.20, 1.35, true);
  b.addLight(0.0, -2.2, 4.4, 8.6, [255, 214, 138], 1.22);
}

function animAlcazarCordoba(dyn, ox, oy, oz, t, boost) {
  dyn.fountainJets(ox - 2.25, oy + 2.2, oz + 0.22, t, 0.55, 0.92, 4, boost);
  dyn.fountainJets(ox + 2.25, oy + 2.2, oz + 0.22, t + 0.4, 0.55, 0.92, 4, boost);
}

/* ============================================================================
 * TILE 5 (+1, 0) — PATIOS CORDOBESES & CALLEJA DE LAS FLORES (CAL + AZULEJO!)
 * ============================================================================ */
function buildPatiosCordoba(b) {
  b.baseSlab(6.0, 1.15, [218, 210, 196], [156, 146, 132], [96, 88, 78]);
  // Empedrado tradicional chino cordobés
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [214, 208, 198], { mat: MAT_STONE, group: 5 });

  // Casas andaluzas encaladas (MAT_WHITEWASH) rodeando un gran patio central florido!
  const gP = b.nextGroup();
  const blocks = [
    [-5.4,  2.2,  5.4,  5.4, 3.45],
    [-5.4, -5.4, -2.6,  2.2, 3.15],
    [ 2.6, -5.4,  5.4,  2.2, 3.25],
  ];
  for (let i = 0; i < blocks.length; i++) {
    const [x0, y0, x1, y1, h] = blocks[i];
    // Zócalo de azulejo azul andaluz
    b.box(x0 - 0.03, y0 - 0.03, 0.12, x1 + 0.03, y1 + 0.03, 0.78, AZULEJO_BLUE, { mat: MAT_AZULEJO, group: gP });
    // Muros de cal blanca impecable
    b.box(x0, y0, 0.78, x1, y1, h, CAL_BLANCA, { mat: MAT_WHITEWASH, group: gP });
    b.gableRoof(x0 - 0.06, y0 - 0.06, x1 + 0.06, y1 + 0.06, h, h + 0.78, CORDOBA_TILE, { axis: i === 0 ? 'x' : 'y', gableColor: CAL_BLANCA, group: gP });
  }
  b.windowsOnWall('y', 2.18, -4.4, 4.4, 1.4, 2.9, 5, 1, { side: -1, winW: 0.30, winH: 0.56, seed: 33, group: gP });
  b.windowsOnWall('x', -2.58, -4.2, 1.6, 1.3, 2.7, 3, 1, { side: 1, winW: 0.28, winH: 0.52, seed: 47, group: gP });
  b.windowsOnWall('x',  2.58, -4.2, 1.6, 1.3, 2.7, 3, 1, { side: -1, winW: 0.28, winH: 0.52, seed: 59, group: gP });

  // Arco de la Calleja de las Flores en la entrada sur (-y)
  b.arch(0.0, -4.2, 0.12, 5.2, 0.72, 2.15, 3.05, 0.65, CAL_BLANCA, { axis: 'x', mat: MAT_WHITEWASH, group: gP });

  // DECENAS DE MACETAS AZULES CON GERANIOS ROJOS Y FUCSIAS colgando en muros y patio!
  const flowers = [[226, 52, 74], [244, 86, 134], [246, 198, 54], [214, 44, 96]];
  for (let i = 0; i < 6; i++) {
    const fx = -3.8 + i * 1.52;
    b.flowerPot(fx, 1.98, 1.15 + (i % 2) * 0.55, AZULEJO_BLUE, flowers[i % flowers.length]);
    b.flowerPot(fx, 1.92, 0.12, [196, 98, 56], flowers[(i + 1) % flowers.length]);
  }
  for (let i = 0; i < 4; i++) {
    const fy = -3.2 + i * 1.45;
    b.flowerPot(-2.36, fy, 1.25 + (i % 2) * 0.45, AZULEJO_BLUE, flowers[i % flowers.length]);
    b.flowerPot( 2.36, fy, 1.25 + ((i + 1) % 2) * 0.45, AZULEJO_BLUE, flowers[(i + 2) % flowers.length]);
  }
  // Pozo de azulejo azul en el centro del patio + naranjo + farolillos cálidos
  b.cylinder(0.0, -0.6, 0.12, 0.78, 0.56, 0.56, 8, AZULEJO_BLUE, { mat: MAT_AZULEJO, group: gP });
  b.box(-0.52, -0.64, 0.78, -0.44, -0.56, 1.78, [46, 52, 60], { mat: MAT_METAL, group: gP });
  b.box( 0.44, -0.64, 0.78,  0.52, -0.56, 1.78, [46, 52, 60], { mat: MAT_METAL, group: gP });
  b.box(-0.54, -0.64, 1.72,  0.54, -0.56, 1.82, [46, 52, 60], { mat: MAT_METAL, group: gP });
  b.tree(-1.4, -1.8, 0.12, 0.72, 'park', 15);
  for (let k = -2; k <= 2; k++) {
    b.box(k * 0.9 - 0.08, -0.6 - 0.08, 2.55, k * 0.9 + 0.08, -0.6 + 0.08, 2.71, [255, 214, 122], { mat: MAT_EMISSIVE, param: 0.92, group: gP });
  }
  b.addLight(0.0, -0.4, 2.8, 8.2, [255, 206, 124], 1.28);
}

/* ============================================================================
 * TILE 6 (-1, -1) — MEDINA AZAHARA (TERRAZAS & SALÓN RICO)
 * ============================================================================ */
function buildMedinaAzahara(b) {
  b.baseSlab(6.0, 1.15, [186, 178, 148], [142, 134, 114], [90, 84, 72]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [196, 186, 158], { mat: MAT_STONE, group: 5 });

  // Terrazas escalonadas califales + Salón Rico con arcos bicolores
  const gS = b.nextGroup();
  b.box(-5.2, -5.2, 0.12, 5.2, -0.4, 1.15, CALIPH_STONE, { mat: MAT_STONE, group: gS });
  b.staircase(-1.6, -0.5, 1.6, 1.2, 0.12, 1.15, 5, '-y', CALIPH_STONE, { group: gS });
  b.box(-4.2, -4.6, 1.15, 4.2, -1.4, 3.25, CALIPH_STONE, { mat: MAT_STONE, group: gS });
  b.gableRoof(-4.28, -4.65, 4.28, -1.35, 3.25, 4.15, CORDOBA_TILE, { axis: 'x', gableColor: CALIPH_STONE, group: gS });
  for (let i = 0; i < 5; i++) {
    const ax = -3.2 + i * 1.6;
    b.arch(ax, -1.38, 1.15, 1.56, 0.36, 2.25, 2.88, 0.22, i % 2 === 0 ? CALIPH_RED : CAL_BLANCA, { axis: 'x', group: gS });
  }
  // Alberca espejo frente al Salón Rico (z = 0.18!)
  b.box(-3.2, 1.8, 0.0, 3.2, 4.8, 0.18, [56, 168, 192], { mat: MAT_WATER, group: 251 });
  b.tree(-4.5, 3.4, 0.12, 0.96, 'olive', 12);
  b.tree( 4.5, 3.4, 0.12, 0.96, 'olive', 29);
  b.streetLamp(-3.6, 1.4, 0.12, 1.35, true);
  b.streetLamp( 3.6, 1.4, 0.12, 1.35, true);
  b.addLight(0.0, -1.0, 3.4, 8.2, [255, 214, 138], 1.15);
}

/* ============================================================================
 * TILE 7 (0, -1) — PLAZA DE LA CORREDERA & TEMPLO ROMANO
 * ============================================================================ */
function buildCorrederaTemplo(b) {
  b.baseSlab(6.0, 1.15, [218, 208, 188], [154, 144, 126], [94, 86, 76]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [224, 212, 188], { mat: MAT_STONE, group: 5 });
  b.roadSegment(-5.95, -5.45, 5.95, -3.95, 'x', { z: 0.13 });

  // Plaza de la Corredera (fachadas ocre-rojo vivo porticadas)
  const gC = b.nextGroup();
  b.box(-5.2, 2.2, 0.12, 5.2, 5.2, 3.55, [198, 76, 56], { mat: MAT_PLASTER, group: gC });
  b.colonnade(-4.6, 2.15, 4.6, 2.15, 0.12, 1.45, 9, CALIPH_STONE, { colW: 0.18, group: gC });
  b.windowsOnWall('y', 2.18, -4.4, 4.4, 1.75, 3.15, 8, 1, { side: -1, winW: 0.28, winH: 0.56, seed: 41, group: gC });
  b.gableRoof(-5.25, 2.15, 5.25, 5.25, 3.55, 4.35, CORDOBA_TILE, { axis: 'x', gableColor: [198, 76, 56], group: gC });

  // Columnata del TEMPLO ROMANO DE CÓRDOBA (columnas corintias monumentales!)
  const gT = b.nextGroup();
  b.box(-4.4, -2.6, 0.12, -0.4, 0.6, 0.85, CALIPH_STONE, { mat: MAT_STONE, group: gT });
  b.colonnade(-4.0, -2.2, -0.8, -2.2, 0.85, 3.65, 5, [242, 236, 222], { colW: 0.22, group: gT });
  b.colonnade(-4.0,  0.2, -0.8,  0.2, 0.85, 3.65, 5, [242, 236, 222], { colW: 0.22, group: gT });

  // Mercado / terrazas en la Corredera
  b.marketStall(1.8, -0.8, 0.12, [238, 184, 54]);
  b.marketStall(3.8, -0.8, 0.12, [54, 146, 88]);
  b.streetLamp(-2.4, -3.2, 0.12, 1.4, true);
  b.streetLamp( 2.8, -3.2, 0.12, 1.4, true);
  b.addLight(-2.4, -1.0, 3.4, 7.8, [255, 220, 148], 1.18);
}

function animCorrederaTemplo(dyn, ox, oy, oz, t, boost, env) {
  const u = (t * 0.12 + 0.2) % 1;
  dyn.vehicle(ox - 5.2 + u * 10.4, oy - 4.70, oz + 0.13, 0, 'cor-bus', env);
}

/* ============================================================================
 * TILE 8 (+1, -1) — PLAZA DE LAS TENDILLAS & TORRE DE LA MALMUERTA
 * ============================================================================ */
function buildTendillasMalmuerta(b) {
  b.baseSlab(6.0, 1.15, [218, 210, 192], [154, 144, 126], [94, 86, 76]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [224, 216, 198], { mat: MAT_STONE, group: 5 });

  // Torre octogonal de la Malmuerta (+x, +y)
  const gT = b.nextGroup();
  b.cylinder(2.8, 2.8, 0.12, 4.95, 1.45, 1.40, 8, CALIPH_STONE, { mat: MAT_STONE, group: gT });
  b.arch(1.0, 2.8, 0.12, 2.2, 0.85, 1.65, 2.35, 0.32, CALIPH_STONE, { axis: 'x', group: gT });
  b.box(2.5, 1.32, 3.25, 3.1, 1.44, 4.15, [255, 224, 148], { mat: MAT_EMISSIVE, param: 0.65, group: gT });

  // Fuente monumental de Las Tendillas (estanque + estatua ecuestre del Gran Capitán)
  b.box(-3.6, -2.6, 0.0, 0.4, 1.4, 0.18, [54, 168, 198], { mat: MAT_WATER, group: 251 });
  b.box(-2.1, -1.1, 0.12, -1.1, -0.1, 1.65, CALIPH_STONE, { mat: MAT_STONE, group: 8 });
  b.box(-1.82, -0.82, 1.65, -1.38, -0.38, 2.55, [76, 84, 78], { mat: MAT_METAL, group: 8 });

  // Casas blancas cordobesas y palmeras
  b.box(-5.2, 2.6, 0.12, -1.2, 5.2, 3.35, CAL_BLANCA, { mat: MAT_WHITEWASH, group: gT });
  b.gableRoof(-5.25, 2.55, -1.15, 5.25, 3.35, 4.15, CORDOBA_TILE, { axis: 'x', gableColor: CAL_BLANCA, group: gT });
  b.palmTree(-4.4, -4.2, 0.12, 1.05, 5);
  b.palmTree( 3.6, -4.0, 0.12, 1.08, 17);
  b.bench(1.6, -2.0, 0.12, 'y');
  b.streetLamp(1.4, -0.6, 0.12, 1.4, true);
  b.addLight(-1.6, -0.6, 2.8, 7.6, [255, 218, 142], 1.12);
}

function animTendillasMalmuerta(dyn, ox, oy, oz, t, boost) {
  dyn.fountainJets(ox - 1.6, oy - 0.6, oz + 0.24, t, 0.95, 0.95, 6, boost);
}

function animateCordobaCrossTile(dyn, t, assemble, env) {
  if (assemble < 0.78) return;
  dyn.birdFlock(0.0, 2.0, 9.8, 7.6, t, 6, 0.36, 2.1);
  // Barco fluvial navegando bajo el Puente Romano por el Guadalquivir
  const rx = -16.5 + ((t * 0.048) % 1) * 33.0;
  dyn.riverboat(rx, 12.0 + 0.4, 0.17, 0, t, [244, 246, 250], [188, 66, 52], env.nightFactor);
}

export const CORDOBA_CITY = {
  id: 'cordoba',
  name: 'Córdoba',
  short: 'COR',
  coords: [37.88, -4.78],
  tileSize: TILE_SIZE,
  waterLevel: 0.18,
  mistBoost: 0.02,
  droneTour: [
    { target: [0.0, 12.0, 2.2], dist: 16.5, yaw: 0.55, pitch: 0.26 },
    { target: [0.0, 0.0, 3.8], dist: 17.5, yaw: 1.25, pitch: 0.34 },
    { target: [12.0, 0.0, 2.2], dist: 14.5, yaw: -0.45, pitch: 0.38 },
    { target: [-12.0, 0.0, 2.8], dist: 18.0, yaw: 0.72, pitch: 0.30 },
  ],
  tiles: [
    { id: 'mezquita', title: 'Mezquita-Catedral', col: 0, row: 0, order: 0, build: buildMezquita, anim: animMezquita },
    { id: 'calahorra', title: 'Torre de la Calahorra', col: -1, row: 1, order: 1, build: buildCalahorra },
    { id: 'puente-romano', title: 'Puente Romano & Río', col: 0, row: 1, order: 2, build: buildPuenteRomano, anim: animPuenteRomano },
    { id: 'albolafia', title: 'Molino de la Albolafia', col: 1, row: 1, order: 3, build: buildAlbolafia, anim: animAlbolafia },
    { id: 'alcazar-cordoba', title: 'Alcázar Reyes Cristianos', col: -1, row: 0, order: 4, build: buildAlcazarCordoba, anim: animAlcazarCordoba },
    { id: 'patios-cordoba', title: 'Patios & Calleja Flores', col: 1, row: 0, order: 5, build: buildPatiosCordoba },
    { id: 'medina-azahara', title: 'Medina Azahara', col: -1, row: -1, order: 6, build: buildMedinaAzahara },
    { id: 'corredera-templo', title: 'Corredera & Templo', col: 0, row: -1, order: 7, build: buildCorrederaTemplo, anim: animCorrederaTemplo },
    { id: 'tendillas-malmuerta', title: 'Tendillas & Malmuerta', col: 1, row: -1, order: 8, build: buildTendillasMalmuerta, anim: animTendillasMalmuerta },
  ],
  animateCrossTile: animateCordobaCrossTile,
};
