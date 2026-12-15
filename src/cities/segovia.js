/**
 * Voxel Studio v6.0 — Ciudad Modular #11: SEGOVIA (3×3 · Alta Densidad de Detalle)
 *
 * Distribución monumental en torno al Acueducto Romano, el Alcázar sobre el peñón y el Río Eresma:
 *   (-1,-1) Muralla & Puerta San Andrés | (0,-1) Plaza Mayor & Teatro Bravo  | (+1,-1) Guadarrama & La Granja
 *   (-1, 0) Catedral (Dama Catedrales)  | (0, 0) Acueducto Romano & Azoguejo | (+1, 0) Casa de los Picos & C. Real
 *   (-1,+1) Alcázar sobre el Peñón      | (0,+1) Río Eresma & Vera Cruz      | (+1,+1) Pradera San Marcos & Parral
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

const GRANITE = [194, 184, 168];
const GRANITE_DARK = [148, 138, 124];
const GOLD_STONE = [228, 208, 168];
const SLATE_BLUE = [62, 74, 92];
const CASTILE_TILE = [188, 96, 62];
const ESGRAFIADO = [232, 218, 194];
const ERESMA_WATER = [46, 134, 146];
const COATS = [
  [212, 62, 56], [52, 118, 186], [238, 182, 52], [68, 152, 86],
  [172, 78, 126], [236, 232, 222], [224, 122, 48], [86, 78, 142],
];

/* ============================================================================
 * TILE 0 (0, 0) — ACUEDUCTO ROMANO DE SEGOVIA & PLAZA DEL AZOGUEJO
 * ============================================================================ */
function buildAcueducto(b) {
  b.baseSlab(6.0, 1.15, [212, 204, 188], [148, 138, 124], [94, 86, 76]);

  // Gran Plaza del Azoguejo empedrada + calzada que cruza bajo el Acueducto
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.10, [216, 208, 192], { mat: MAT_STONE, group: 5 });
  b.roadSegment(-5.95, -4.65, 5.95, -2.95, 'x', { z: 0.12, crosswalkStart: true, crosswalkEnd: true });

  // MONUMENTAL ACUEDUCTO ROMANO DE DOBLE ARQUERÍA (28 m · sillares de granito del Guadarrama!)
  const gA = b.nextGroup();
  const spans = [-4.4, -2.2, 0.0, 2.2, 4.4];
  for (const sx of spans) {
    // Piso inferior de arcos esbeltos (altura monumental)
    b.arch(sx, 0.4, 0.10, 2.22, 1.05, 3.05, 4.05, 0.34, GRANITE, { axis: 'x', atticH: 0.34, group: gA });
    // Imposta / cornisa de granito entre ambos pisos
    b.box(sx - 1.12, -0.18, 4.30, sx + 1.12, 0.98, 4.52, GRANITE_DARK, { mat: MAT_STONE, group: gA });
    // Piso superior de arcos romanos
    b.arch(sx, 0.4, 4.52, 2.22, 0.88, 6.25, 7.05, 0.28, GRANITE, { axis: 'x', atticH: 0.48, group: gA });
  }
  // Ático continuo + canal superior de agua del Acueducto (specus)
  b.box(-5.65, -0.08, 7.45, 5.65, 0.88, 7.92, GRANITE_DARK, { mat: MAT_STONE, group: gA });
  b.box(-5.55, 0.14, 7.88, 5.55, 0.66, 8.04, [66, 168, 196], { mat: MAT_WATER, group: gA });
  // Cartela central y hornacina dorada de la Virgen del Acueducto
  b.box(-0.62, -0.18, 7.12, 0.62, 0.98, 8.15, GOLD_STONE, { mat: MAT_STONE, group: gA });
  b.box(-0.22, -0.22, 7.36, 0.22, -0.10, 7.88, [255, 224, 146], { mat: MAT_EMISSIVE, param: 0.65, group: gA });

  // Escalinata del Postigo del Consuelo (sube por el flanco oeste hacia el casco histórico)
  b.staircase(-5.6, 1.4, -3.5, 4.9, 0.10, 2.15, 7, '+y', GRANITE, { group: b.nextGroup() });
  b.box(-5.6, 4.6, 0.10, -2.8, 5.7, 2.15, GRANITE_DARK, { mat: MAT_STONE, group: 8 });

  // Casas históricas del Azoguejo con tejados de teja y balcones
  const gH = b.nextGroup();
  const houses = [
    [-2.4, 2.8,  0.6, 5.5, 3.2, ESGRAFIADO],
    [ 0.9, 2.8,  3.5, 5.5, 3.5, [222, 192, 152]],
    [ 3.7, 2.6,  5.6, 5.5, 3.0, [214, 164, 128]],
  ];
  for (let i = 0; i < houses.length; i++) {
    const [x0, y0, x1, y1, h, rgb] = houses[i];
    b.box(x0, y0, 0.10, x1, y1, h, rgb, { mat: MAT_PLASTER, group: gH });
    b.gableRoof(x0 - 0.05, y0 - 0.05, x1 + 0.05, y1 + 0.05, h, h + 0.78, CASTILE_TILE, { axis: 'x', gableColor: rgb, group: gH });
    b.windowsOnWall('y', y0, x0 + 0.3, x1 - 0.3, 0.9, h - 0.45, 3, 2, { side: -1, winW: 0.24, winH: 0.44, seed: 11 + i * 17, group: gH });
  }

  // Farolas, bancos y focos monumentales iluminando los arcos de granito
  for (const fx of [-4.4, -1.5, 1.5, 4.4]) {
    b.streetLamp(fx, -1.8, 0.10, 1.42, true);
  }
  b.bench(-2.9, -2.0, 0.10, 'x');
  b.bench( 2.9, -2.0, 0.10, 'x');
  b.addLight(0.0, -1.2, 4.8, 10.5, [255, 214, 138], 1.42);
  b.addLight(-3.6, -1.0, 4.6, 8.2, [255, 206, 128], 1.15);
  b.addLight( 3.6, -1.0, 4.6, 8.2, [255, 206, 128], 1.15);
}

function animAcueducto(dyn, ox, oy, oz, t, boost, env) {
  // Autobús rojo segoviano y coches circulando por el Azoguejo frente a los arcos
  const u1 = (t * 0.11) % 1;
  dyn.vehicle(ox - 5.2 + u1 * 10.4, oy - 3.42, oz + 0.12, 0, 'seg-bus', env);
  const u2 = (t * 0.15 + 0.45) % 1;
  dyn.vehicle(ox + 5.2 - u2 * 10.4, oy - 4.22, oz + 0.12, Math.PI, 'ochre', env);

  // Visitantes caminando por debajo de los arcos romanos y por la plaza
  for (let i = 0; i < 6; i++) {
    const dir = i % 2 === 0 ? 1 : -1;
    const pu = (t * (0.06 + (i % 3) * 0.01) + i * 0.16) % 1;
    const px = -4.2 + (dir > 0 ? pu : 1 - pu) * 8.4;
    const py = i < 3 ? (-1.2 + i * 0.5) : (1.7 + (i - 3) * 0.42);
    dyn.pedestrian(ox + px, oy + py, oz + 0.11, dir > 0 ? 0 : Math.PI, t * 7.2 + i * 1.4, COATS[i % COATS.length], [56, 58, 68], [66, 52, 42], env.weather);
  }
}

/* ============================================================================
 * TILE 1 (-1, +1) — ALCÁZAR DE SEGOVIA SOBRE EL PEÑÓN (PROA + CHAPITELES)
 * ============================================================================ */
function buildAlcazarSegovia(b) {
  b.baseSlab(6.0, 1.15, [144, 162, 104], [120, 118, 108], [86, 80, 72]);

  // Confluencia de los ríos Eresma (norte/este) y Clamores (sur) rodeando el peñón (z = 0.18!)
  b.box(-6.0, -1.8, -0.35, 6.0, 6.0, 0.18, ERESMA_WATER, { mat: MAT_WATER, group: 251 });

  // GRAN PEÑÓN ROCOSO EN PROA DE BARCO
  const gR = b.nextGroup();
  b.box(-4.6, -5.2, 0.0, 3.8, 2.8, 2.25, [138, 126, 110], { mat: MAT_STONE, taper: 0.16, group: gR });
  b.box(-3.6, 1.6, 0.0, 2.2, 4.4, 2.15, [132, 122, 106], { mat: MAT_STONE, taper: 0.28, group: gR });
  b.box(-4.2, -5.0, 2.15, 3.4, 2.4, 2.55, [126, 162, 88], { mat: MAT_FOLIAGE, topColor: [142, 178, 98], group: gR });

  // CASTILLO-PALACIO DEL ALCÁZAR DE SEGOVIA (silueta de cuento de hadas!)
  const gC = b.nextGroup();
  // Cuerpo principal de piedra dorada sobre la roca
  b.box(-2.9, -2.6, 2.45, 2.1, 2.2, 5.15, GOLD_STONE, { mat: MAT_STONE, group: gC });
  b.gableRoof(-2.95, -2.65, 2.15, 2.25, 5.15, 6.15, SLATE_BLUE, { axis: 'y', gableColor: GOLD_STONE, group: gC });
  b.windowsOnWall('x', 2.12, -2.1, 1.8, 3.2, 4.8, 4, 2, { side: 1, winW: 0.24, winH: 0.42, seed: 31, group: gC });
  b.windowsOnWall('x', -2.92, -2.1, 1.8, 3.2, 4.8, 4, 2, { side: -1, winW: 0.24, winH: 0.42, seed: 47, group: gC });

  // TORRE DE JUAN II (gran torre cuadrada almenada con cubos y garitones en la entrada -y)
  b.box(-1.65, -4.25, 2.45, 0.95, -2.45, 7.65, GOLD_STONE, { mat: MAT_STONE, group: gC });
  for (const [cx, cy] of [[-1.65, -4.25], [0.95, -4.25], [-1.65, -2.45], [0.95, -2.45]]) {
    b.cylinder(cx, cy, 5.65, 7.95, 0.34, 0.34, 8, GOLD_STONE, { mat: MAT_STONE, group: gC });
    b.pyramid(cx, cy, 7.95, 9.15, 0.36, 0.36, SLATE_BLUE, { mat: MAT_SLATE, group: gC });
  }
  b.pyramid(-0.35, -3.35, 7.65, 9.45, 0.85, 0.72, SLATE_BLUE, { mat: MAT_SLATE, group: gC });

  // TORRE DEL HOMENAJE EN PROA (+y) con chapiteles cónicos de pizarra altísimos!
  b.cylinder(-0.4, 2.75, 2.20, 6.85, 1.25, 1.12, 10, GOLD_STONE, { mat: MAT_STONE, group: gC });
  b.cylinder(-0.4, 2.75, 6.85, 9.85, 1.18, 0.06, 10, SLATE_BLUE, { mat: MAT_SLATE, group: gC });
  // 4 torrecillas en voladizo rodeando la proa
  for (let i = 0; i < 4; i++) {
    const ang = -0.7 + i * 0.48 + Math.PI * 0.5;
    const tx = -0.4 + Math.cos(ang) * 1.32;
    const ty = 2.75 + Math.sin(ang) * 1.32;
    b.cylinder(tx, ty, 5.15, 7.05, 0.28, 0.28, 8, GOLD_STONE, { mat: MAT_STONE, group: gC });
    b.cylinder(tx, ty, 7.05, 8.55, 0.32, 0.04, 8, SLATE_BLUE, { mat: MAT_SLATE, group: gC });
  }
  // Puente de acceso sobre el foso (-y) + árboles rodeando el peñón
  b.arch(-0.35, -5.0, 0.10, 1.65, 1.35, 1.55, 2.25, 0.30, GRANITE, { axis: 'y', group: gC });
  b.tree(-4.5, -3.6, 2.2, 0.95, 'cypress', 13);
  b.tree( 3.2, -3.4, 2.2, 0.95, 'park', 27);
  b.tree( 4.6, -4.6, 0.1, 1.10, 'park', 41);

  b.addLight(-0.4, 3.2, 6.2, 10.5, [255, 218, 146], 1.45);
  b.addLight(-0.35, -3.8, 6.4, 8.8, [255, 212, 138], 1.25);
}

/* ============================================================================
 * TILE 2 (0, +1) — RÍO ERESMA & IGLESIA TEMPLARIA DE LA VERA CRUZ
 * ============================================================================ */
function buildEresmaVeraCruz(b) {
  b.baseSlab(6.0, 1.15, [138, 168, 96], [116, 126, 96], [84, 82, 72]);

  // Río Eresma continuo (y: -1.8 .. +3.2, z = 0.18 -> alineado con Alcázar y Pradera!)
  b.box(-6.0, -1.8, -0.35, 6.0, 3.2, 0.18, ERESMA_WATER, { mat: MAT_WATER, group: 251 });
  b.box(-6.0, -6.0, 0.0, 6.0, -1.8, 0.52, [134, 168, 92], { mat: MAT_FOLIAGE, topColor: [148, 182, 102], group: 5 });
  b.box(-6.0,  3.2, 0.0, 6.0,  6.0, 0.65, [186, 174, 148], { mat: MAT_STONE, group: 6 });

  // Puente medieval de piedra sobre el Eresma
  const gP = b.nextGroup();
  for (const py of [-0.9, 0.7, 2.3]) {
    b.arch(-2.8, py, -0.1, 1.68, 1.35, 0.72, 1.28, 0.26, GRANITE, { axis: 'y', group: gP });
  }
  b.box(-3.5, -2.0, 1.35, -2.1, 3.4, 1.56, GRANITE_DARK, { mat: MAT_STONE, group: gP });

  // IGLESIA DE LA VERA CRUZ (templaria · planta dodecagonal única + torre románica!)
  const gV = b.nextGroup();
  b.cylinder(2.1, 4.5, 0.65, 2.65, 1.72, 1.72, 12, GOLD_STONE, { mat: MAT_STONE, group: gV });
  b.cylinder(2.1, 4.5, 2.65, 3.35, 1.78, 0.92, 12, CASTILE_TILE, { mat: MAT_SLATE, group: gV });
  b.cylinder(2.1, 4.5, 3.35, 4.35, 0.88, 0.88, 12, GOLD_STONE, { mat: MAT_STONE, group: gV });
  b.cylinder(2.1, 4.5, 4.35, 4.95, 0.94, 0.08, 12, CASTILE_TILE, { mat: MAT_SLATE, group: gV });
  // Torre campanario románica adosada
  b.box(3.55, 3.65, 0.65, 4.75, 4.85, 5.45, GOLD_STONE, { mat: MAT_STONE, group: gV });
  b.pyramid(4.15, 4.25, 5.45, 6.35, 0.66, 0.66, CASTILE_TILE, { mat: MAT_SLATE, group: gV });
  b.box(3.92, 3.60, 4.45, 4.38, 4.90, 5.15, [255, 224, 148], { mat: MAT_EMISSIVE, param: 0.65, group: gV });

  // Alameda de chopos y paseos ribereños
  for (const [tx, ty] of [[-4.6, -3.4], [-0.4, -3.6], [2.4, -3.8], [4.6, -3.2], [-4.8, 4.6]]) {
    b.tree(tx, ty, 0.52, 1.02, 'autumn', Math.round(tx * 7 + ty * 3));
  }
  b.bench(0.5, -2.5, 0.52, 'x');
  b.streetLamp(-1.4, -2.4, 0.52, 1.4, true);
  b.streetLamp( 3.2, -2.4, 0.52, 1.4, true);
  b.addLight(2.1, 4.5, 4.2, 8.4, [255, 214, 142], 1.15);
}

/* ============================================================================
 * TILE 3 (+1, +1) — PRADERA DE SAN MARCOS & MONASTERIO DEL PARRAL
 * ============================================================================ */
function buildPraderaParral(b) {
  b.baseSlab(6.0, 1.15, [132, 166, 92], [110, 128, 86], [82, 84, 70]);

  b.box(-6.0, -1.8, -0.35, 6.0, 3.2, 0.18, ERESMA_WATER, { mat: MAT_WATER, group: 251 });
  b.box(-6.0, -6.0, 0.0, 6.0, -1.8, 0.52, [126, 164, 88], { mat: MAT_FOLIAGE, topColor: [142, 178, 98], group: 5 });
  b.box(-6.0,  3.2, 0.0, 6.0,  6.0, 0.58, [166, 176, 118], { mat: MAT_FOLIAGE, group: 6 });

  // Monasterio de Santa María del Parral (iglesia gótica + claustro)
  const gM = b.nextGroup();
  b.box(-2.8, 3.6, 0.58, 3.4, 5.6, 3.45, GOLD_STONE, { mat: MAT_STONE, group: gM });
  b.gableRoof(-2.88, 3.55, 3.48, 5.65, 3.45, 4.55, CASTILE_TILE, { axis: 'x', gableColor: GOLD_STONE, group: gM });
  b.box(2.2, 3.5, 0.58, 3.6, 4.9, 5.45, GOLD_STONE, { mat: MAT_STONE, group: gM });
  b.pyramid(2.9, 4.2, 5.45, 6.45, 0.76, 0.76, CASTILE_TILE, { mat: MAT_SLATE, group: gM });
  b.windowsOnWall('y', 3.58, -2.2, 1.8, 1.4, 2.9, 4, 1, { side: -1, winW: 0.28, winH: 0.72, seed: 61, group: gM });

  // Pradera verde con cipreses, paseo y bancos mirando al Alcázar
  b.box(-5.2, -4.2, 0.52, 5.2, -3.0, 0.58, [224, 212, 188], { mat: MAT_STONE, group: 7 });
  for (const [tx, ty, v] of [[-4.2, -5.0, 'park'], [-1.4, -5.0, 'cypress'], [1.6, -5.0, 'autumn'], [4.4, -4.8, 'park'], [-4.5, 4.6, 'cypress']]) {
    b.tree(tx, ty, 0.52, 1.05, v, Math.round(tx * 11));
  }
  b.bench(-2.4, -3.5, 0.58, 'x');
  b.bench( 2.4, -3.5, 0.58, 'x');
  b.streetLamp(0.0, -3.5, 0.58, 1.4, true);
  b.addLight(0.4, 3.8, 4.2, 8.2, [255, 218, 146], 1.15);
}

/* ============================================================================
 * TILE 4 (-1, 0) — CATEDRAL DE SEGOVIA ("LA DAMA DE LAS CATEDRALES")
 * ============================================================================ */
function buildCatedralSegovia(b) {
  b.baseSlab(6.0, 1.15, [218, 208, 188], [156, 144, 126], [96, 86, 76]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [216, 206, 188], { mat: MAT_STONE, group: 5 });

  const gC = b.nextGroup();
  // Nave gótica principal + crucero + ábside semicircular con pináculos
  b.box(-3.6, -2.2, 0.12, 3.6, 2.2, 3.65, GOLD_STONE, { mat: MAT_STONE, group: gC });
  b.box(-1.6, -3.5, 0.12, 1.6, 3.5, 4.15, GOLD_STONE, { mat: MAT_STONE, group: gC });
  b.gableRoof(-3.65, -2.25, 3.65, 2.25, 3.65, 4.85, CASTILE_TILE, { axis: 'x', gableColor: GOLD_STONE, group: gC });
  b.gableRoof(-1.65, -3.55, 1.65, 3.55, 4.15, 5.25, CASTILE_TILE, { axis: 'y', gableColor: GOLD_STONE, group: gC });
  // Cimborrio central + cúpula y linterna
  b.cylinder(0.0, 0.0, 4.85, 6.25, 1.18, 1.12, 8, GOLD_STONE, { mat: MAT_STONE, group: gC });
  b.dome(0.0, 0.0, 6.25, 1.14, 1.15, 8, 3, SLATE_BLUE, { mat: MAT_SLATE, group: gC });
  b.pyramid(0.0, 0.0, 7.35, 8.15, 0.24, 0.24, [242, 198, 72], { mat: MAT_METAL, group: gC });

  // GRAN TORRE DE LA CATEDRAL (88 m · piedra dorada + cúpula y aguja!)
  b.box(-4.2, -3.8, 0.12, -2.3, -1.9, 6.85, GOLD_STONE, { mat: MAT_STONE, group: gC });
  b.box(-4.3, -3.9, 6.65, -2.2, -1.8, 6.95, GRANITE, { mat: MAT_STONE, group: gC });
  b.cylinder(-3.25, -2.85, 6.95, 8.25, 0.84, 0.78, 8, GOLD_STONE, { mat: MAT_STONE, group: gC });
  b.dome(-3.25, -2.85, 8.25, 0.82, 0.95, 8, 3, SLATE_BLUE, { mat: MAT_SLATE, group: gC });
  b.pyramid(-3.25, -2.85, 9.15, 10.15, 0.22, 0.22, [248, 208, 78], { mat: MAT_EMISSIVE, param: 0.65, group: gC });
  b.box(-3.52, -3.86, 5.65, -2.98, -1.84, 6.45, [255, 224, 148], { mat: MAT_EMISSIVE, param: 0.72, group: gC });

  // Vidrieras góticas multicolores (MAT_STAINED_GLASS!) y pináculos alrededor
  for (const vx of [-2.4, -0.8, 0.8, 2.4]) {
    b.box(vx - 0.26, -2.26, 1.35, vx + 0.26, -2.16, 3.15, [216, 186, 128], { mat: MAT_STAINED_GLASS, param: vx + 3.0, group: gC });
    b.box(vx - 0.26,  2.16, 1.35, vx + 0.26,  2.26, 3.15, [216, 186, 128], { mat: MAT_STAINED_GLASS, param: vx + 7.0, group: gC });
    b.pyramid(vx, -2.32, 3.65, 4.75, 0.16, 0.16, GOLD_STONE, { mat: MAT_STONE, group: gC });
    b.pyramid(vx,  2.32, 3.65, 4.75, 0.16, 0.16, GOLD_STONE, { mat: MAT_STONE, group: gC });
  }
  // Rosetón en la fachada sur del crucero
  b.cylinder(0.0, -3.56, 2.65, 2.75, 0.68, 0.68, 10, [224, 172, 118], { mat: MAT_STAINED_GLASS, param: 0.5, group: gC });

  b.streetLamp(-4.8, -4.6, 0.12, 1.4, true);
  b.streetLamp( 4.6, -4.6, 0.12, 1.4, true);
  b.streetLamp( 4.6,  4.4, 0.12, 1.4, true);
  b.tree(4.6, 3.0, 0.12, 0.95, 'park', 19);
  b.addLight(0.0, -4.2, 5.2, 9.5, [255, 218, 146], 1.32);
  b.addLight(-3.25, -2.85, 7.6, 8.0, [255, 224, 152], 1.18);
}

/* ============================================================================
 * TILE 5 (+1, 0) — CASA DE LOS PICOS & CALLE REAL
 * ============================================================================ */
function buildCasaPicos(b) {
  b.baseSlab(6.0, 1.15, [212, 204, 188], [150, 140, 126], [92, 84, 74]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [214, 206, 190], { mat: MAT_STONE, group: 5 });
  // Calle Real empedrada cruzando de oeste a este
  b.box(-5.95, -1.6, 0.12, 5.95, 1.6, 0.16, [192, 184, 170], { mat: MAT_STONE, group: 6 });

  // CASA DE LOS PICOS (inconfundible fachada cubierta de puntas de diamante de granito!)
  const gP = b.nextGroup();
  b.box(-4.2, 1.8, 0.12, 1.6, 5.2, 4.65, GRANITE, { mat: MAT_STONE, group: gP });
  b.gableRoof(-4.28, 1.75, 1.68, 5.25, 4.65, 5.55, CASTILE_TILE, { axis: 'x', gableColor: GRANITE, group: gP });
  // Matriz de puntas de diamante en relieve sobre la fachada principal (-y)
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 8; col++) {
      const px = -3.75 + col * 0.72;
      const pz = 0.75 + row * 0.72;
      if (row === 0 && (col === 3 || col === 4)) continue; // Portada
      b.box(px - 0.24, 1.62, pz - 0.24, px + 0.24, 1.84, pz + 0.24, GRANITE_DARK, { mat: MAT_STONE, taper: 0.35, group: gP });
      b.box(px - 0.12, 1.54, pz - 0.12, px + 0.12, 1.66, pz + 0.12, GOLD_STONE, { mat: MAT_STONE, group: gP });
    }
  }
  b.arch(-1.25, 1.82, 0.12, 1.25, 0.34, 1.15, 1.68, 0.22, GRANITE_DARK, { axis: 'x', group: gP });

  // Casonas señoriales con esgrafiado segoviano al otro lado de la Calle Real
  const gC = b.nextGroup();
  b.box(2.1, 1.8, 0.12, 5.4, 5.2, 3.85, ESGRAFIADO, { mat: MAT_PLASTER, group: gC });
  b.gableRoof(2.05, 1.75, 5.45, 5.25, 3.85, 4.75, CASTILE_TILE, { axis: 'x', gableColor: ESGRAFIADO, group: gC });
  b.windowsOnWall('y', 1.78, 2.5, 5.0, 1.1, 3.3, 3, 2, { side: -1, winW: 0.28, winH: 0.48, seed: 71, group: gC });

  b.box(-4.8, -5.2, 0.12, 0.4, -2.0, 3.45, [224, 186, 146], { mat: MAT_PLASTER, group: gC });
  b.gableRoof(-4.85, -5.25, 0.45, -1.95, 3.45, 4.35, CASTILE_TILE, { axis: 'x', gableColor: [224, 186, 146], group: gC });
  b.windowsOnWall('y', -1.98, -4.3, -0.1, 0.9, 3.0, 4, 2, { side: 1, winW: 0.26, winH: 0.46, seed: 83, group: gC });

  b.box(1.1, -5.2, 0.12, 5.3, -2.0, 3.95, ESGRAFIADO, { mat: MAT_PLASTER, group: gC });
  b.gableRoof(1.05, -5.25, 5.35, -1.95, 3.95, 4.85, CASTILE_TILE, { axis: 'x', gableColor: ESGRAFIADO, group: gC });
  b.windowsOnWall('y', -1.98, 1.6, 4.9, 1.0, 3.4, 3, 2, { side: 1, winW: 0.28, winH: 0.48, seed: 91, group: gC });

  b.marketStall(-2.6, -0.9, 0.16, [206, 62, 52]);
  b.marketStall( 3.2, -0.9, 0.16, [232, 178, 52]);
  b.streetLamp(-4.6, 1.3, 0.16, 1.4, true);
  b.streetLamp( 0.8, 1.3, 0.16, 1.4, true);
  b.streetLamp( 4.6, 1.3, 0.16, 1.4, true);
  b.addLight(-1.2, 0.8, 3.6, 8.2, [255, 214, 138], 1.15);
}

function animCasaPicos(dyn, ox, oy, oz, t, boost, env) {
  for (let i = 0; i < 5; i++) {
    const dir = i % 2 === 0 ? 1 : -1;
    const u = (t * (0.065 + (i % 3) * 0.012) + i * 0.19) % 1;
    const px = -4.6 + (dir > 0 ? u : 1 - u) * 9.2;
    const py = -0.3 + (i % 3) * 0.52;
    dyn.pedestrian(ox + px, oy + py, oz + 0.17, dir > 0 ? 0 : Math.PI, t * 7.2 + i, COATS[i % COATS.length], [56, 58, 68], [64, 48, 38], env.weather);
  }
}

/* ============================================================================
 * TILE 6 (-1, -1) — MURALLA MEDIEVAL & PUERTA DE SAN ANDRÉS
 * ============================================================================ */
function buildMurallaSegovia(b) {
  b.baseSlab(6.0, 1.15, [194, 184, 166], [140, 132, 118], [88, 82, 74]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [198, 190, 174], { mat: MAT_STONE, group: 5 });

  // Gran muralla almenada de granito + Puerta de San Andrés con torre cuadrada y poligonal!
  const gW = b.nextGroup();
  b.box(-5.8, -0.9, 0.12, -1.6, 0.7, 3.45, GRANITE, { mat: MAT_STONE, group: gW });
  b.box( 1.6, -0.9, 0.12,  5.8, 0.7, 3.45, GRANITE, { mat: MAT_STONE, group: gW });
  for (let ax = -5.4; ax <= 5.4; ax += 0.9) {
    if (Math.abs(ax) < 1.8) continue;
    b.box(ax - 0.24, -0.94, 3.45, ax + 0.24, -0.58, 3.92, GRANITE_DARK, { mat: MAT_STONE, group: gW });
  }
  // Puerta de San Andrés en el centro
  b.arch(0.0, -0.1, 0.12, 3.2, 1.55, 1.85, 2.75, 0.55, GRANITE_DARK, { axis: 'x', atticH: 0.75, group: gW });
  // Torre cuadrada oeste + Torre poligonal este con chapitel
  b.box(-2.45, -1.35, 0.12, -0.95, 1.15, 5.25, GRANITE, { mat: MAT_STONE, group: gW });
  b.pyramid(-1.7, -0.1, 5.25, 6.25, 0.82, 1.25, CASTILE_TILE, { mat: MAT_SLATE, group: gW });
  b.cylinder(1.75, -0.1, 0.12, 5.45, 0.92, 0.88, 8, GOLD_STONE, { mat: MAT_STONE, group: gW });
  b.cylinder(1.75, -0.1, 5.45, 6.75, 0.96, 0.08, 8, SLATE_BLUE, { mat: MAT_SLATE, group: gW });

  // Casitas de la Judería intramuros (+y) y paseo arbolado extramuros (-y)
  b.box(-4.8, 2.2, 0.12, -1.2, 5.2, 3.1, ESGRAFIADO, { mat: MAT_PLASTER, group: gW });
  b.gableRoof(-4.85, 2.15, -1.15, 5.25, 3.1, 3.9, CASTILE_TILE, { axis: 'x', gableColor: ESGRAFIADO, group: gW });
  b.box(1.4, 2.2, 0.12, 4.9, 5.2, 3.3, [224, 198, 166], { mat: MAT_PLASTER, group: gW });
  b.gableRoof(1.35, 2.15, 4.95, 5.25, 3.3, 4.1, CASTILE_TILE, { axis: 'x', gableColor: [224, 198, 166], group: gW });

  b.tree(-4.2, -3.6, 0.12, 1.05, 'park', 14);
  b.tree( 4.2, -3.6, 0.12, 1.05, 'autumn', 28);
  b.streetLamp(-1.5, -2.4, 0.12, 1.4, true);
  b.streetLamp( 1.5, -2.4, 0.12, 1.4, true);
  b.addLight(0.0, -1.8, 4.2, 8.2, [255, 214, 138], 1.15);
}

/* ============================================================================
 * TILE 7 (0, -1) — PLAZA MAYOR, AYUNTAMIENTO & QUIOSCO DE MÚSICA
 * ============================================================================ */
function buildPlazaMayorSegovia(b) {
  b.baseSlab(6.0, 1.15, [218, 210, 194], [154, 144, 128], [94, 86, 76]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [222, 214, 196], { mat: MAT_STONE, group: 5 });

  // AYUNTAMIENTO DE SEGOVIA (dos torres con chapiteles de pizarra al estilo Habsburgo!)
  const gAy = b.nextGroup();
  b.box(-4.2, 2.2, 0.12, 4.2, 5.4, 3.45, [226, 208, 178], { mat: MAT_STONE, group: gAy });
  b.colonnade(-3.4, 2.15, 3.4, 2.15, 0.12, 1.45, 7, GRANITE, { colW: 0.18, group: gAy });
  b.windowsOnWall('y', 2.18, -3.4, 3.4, 1.7, 3.1, 7, 1, { side: -1, winW: 0.28, winH: 0.56, seed: 29, group: gAy });
  for (const tx of [-3.6, 3.6]) {
    b.box(tx - 0.65, 2.2, 3.45, tx + 0.65, 3.8, 4.65, GOLD_STONE, { mat: MAT_STONE, group: gAy });
    b.pyramid(tx, 3.0, 4.65, 6.25, 0.72, 0.85, SLATE_BLUE, { mat: MAT_SLATE, group: gAy });
  }
  b.gableRoof(-3.0, 2.2, 3.0, 5.4, 3.45, 4.35, SLATE_BLUE, { axis: 'x', gableColor: GOLD_STONE, group: gAy });

  // Quiosco de Música octogonal en el centro de la Plaza Mayor
  const gQ = b.nextGroup();
  b.cylinder(0.0, -0.6, 0.12, 0.62, 1.35, 1.35, 8, GRANITE, { mat: MAT_STONE, group: gQ });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const cx = Math.cos(a) * 1.12, cy = -0.6 + Math.sin(a) * 1.12;
    b.box(cx - 0.06, cy - 0.06, 0.62, cx + 0.06, cy + 0.06, 1.92, [48, 56, 68], { mat: MAT_METAL, group: gQ });
  }
  b.dome(0.0, -0.6, 1.92, 1.42, 0.85, 8, 3, [66, 118, 102], { mat: MAT_METAL, group: gQ });
  b.box(-0.12, -0.72, 1.72, 0.12, -0.48, 1.96, [255, 224, 146], { mat: MAT_EMISSIVE, param: 0.85, group: gQ });

  // Terrazas, árboles y bancos rodeando la plaza
  b.marketStall(-3.4, -3.2, 0.12, [218, 66, 56]);
  b.marketStall( 3.4, -3.2, 0.12, [58, 134, 198]);
  b.bench(-2.6, -0.6, 0.12, 'y');
  b.bench( 2.6, -0.6, 0.12, 'y');
  b.tree(-4.5, -1.6, 0.12, 0.92, 'park', 17);
  b.tree( 4.5, -1.6, 0.12, 0.92, 'park', 23);
  b.streetLamp(-2.4, 1.0, 0.12, 1.4, true);
  b.streetLamp( 2.4, 1.0, 0.12, 1.4, true);
  b.addLight(0.0, -0.6, 2.8, 8.2, [255, 218, 138], 1.22);
}

function animPlazaMayorSegovia(dyn, ox, oy, oz, t, boost, env) {
  for (let i = 0; i < 6; i++) {
    const a = t * 0.42 + i * (Math.PI * 2 / 6);
    const r = 2.4 + (i % 2) * 0.85;
    dyn.pedestrian(ox + Math.cos(a) * r, oy - 0.6 + Math.sin(a) * r, oz + 0.13, a + Math.PI * 0.5, t * 7.0 + i, COATS[i % COATS.length], [56, 58, 68], [64, 52, 42], env.weather);
  }
}

/* ============================================================================
 * TILE 8 (+1, -1) — SIERRA DE GUADARRAMA & JARDINES DE LA GRANJA
 * ============================================================================ */
function buildGuadarramaGranja(b) {
  b.baseSlab(6.0, 1.15, [132, 166, 94], [108, 132, 78], [80, 84, 68]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [122, 160, 86], { mat: MAT_FOLIAGE, topColor: [138, 174, 96], group: 5 });

  // Cumbres nevadas de la Sierra de Guadarrama (Peñalara / Mujer Muerta) al sur-este
  const gM = b.nextGroup();
  b.pyramid( 1.8, -3.2, 0.12, 6.85, 3.8, 2.6, [136, 140, 148], { mat: MAT_STONE, group: gM });
  b.pyramid( 1.8, -3.2, 4.55, 6.95, 1.45, 1.05, [242, 246, 252], { mat: MAT_WHITEWASH, group: gM });
  b.pyramid(-2.6, -3.8, 0.12, 5.15, 2.9, 2.1, [146, 148, 154], { mat: MAT_STONE, group: gM });
  b.pyramid(-2.6, -3.8, 3.45, 5.22, 1.05, 0.80, [242, 246, 252], { mat: MAT_WHITEWASH, group: gM });

  // Jardines reales de La Granja: estanque monumental con fuente + cipreses
  b.box(-3.6, 0.6, 0.0, 3.6, 4.6, 0.18, [54, 168, 198], { mat: MAT_WATER, group: 251 });
  b.box(-3.8, 0.4, 0.12, 3.8, 0.7, 0.42, GOLD_STONE, { mat: MAT_STONE, group: 8 });
  b.box(-3.8, 4.5, 0.12, 3.8, 4.8, 0.42, GOLD_STONE, { mat: MAT_STONE, group: 8 });
  b.cylinder(0.0, 2.6, 0.12, 1.15, 0.68, 0.46, 8, GOLD_STONE, { mat: MAT_STONE, group: 9 });

  for (const [tx, ty] of [[-4.8, 1.4], [-4.8, 3.6], [4.8, 1.4], [4.8, 3.6], [-4.5, -1.2], [4.6, -1.0]]) {
    b.tree(tx, ty, 0.12, 1.02, 'cypress', Math.round(tx * 5 + ty * 7));
  }
  b.streetLamp(-4.2, 0.2, 0.12, 1.4, true);
  b.streetLamp( 4.2, 0.2, 0.12, 1.4, true);
  b.addLight(0.0, 2.6, 2.8, 7.6, [186, 232, 255], 1.05);
}

function animGuadarramaGranja(dyn, ox, oy, oz, t, boost) {
  dyn.fountainJets(ox, oy + 2.6, oz + 1.15, t, 0.95, 1.35, 8, boost);
}

function animateSegoviaCrossTile(dyn, t, assemble) {
  if (assemble < 0.78) return;
  // Cigüeñas planeando entre el Acueducto y las torres del Alcázar
  dyn.birdFlock(-2.0, 4.0, 11.2, 8.2, t, 6, 0.34, 1.2);
  // Barquita navegando por el Río Eresma
  const rx = -15.5 + ((t * 0.048) % 1) * 31.0;
  dyn.rowboat(rx, 12.0 + 0.6, 0.17, 0, t, [168, 96, 54]);
}

export const SEGOVIA_CITY = {
  id: 'segovia',
  name: 'Segovia',
  short: 'SEG',
  coords: [40.95, -4.12],
  tileSize: TILE_SIZE,
  waterLevel: 0.18,
  mistBoost: 0.03,
  droneTour: [
    { target: [0.0, 0.2, 3.8], dist: 15.5, yaw: 0.52, pitch: 0.24 },
    { target: [-12.0, 12.0, 5.2], dist: 18.5, yaw: 1.45, pitch: 0.30 },
    { target: [-12.0, 0.0, 4.5], dist: 17.5, yaw: 0.25, pitch: 0.28 },
    { target: [6.0, -4.0, 3.2], dist: 21.0, yaw: -0.35, pitch: 0.34 },
  ],
  tiles: [
    { id: 'acueducto', title: 'Acueducto Romano', col: 0, row: 0, order: 0, build: buildAcueducto, anim: animAcueducto },
    { id: 'alcazar-segovia', title: 'Alcázar de Segovia', col: -1, row: 1, order: 1, build: buildAlcazarSegovia },
    { id: 'eresma-veracruz', title: 'Río Eresma & Vera Cruz', col: 0, row: 1, order: 2, build: buildEresmaVeraCruz },
    { id: 'pradera-parral', title: 'Pradera & El Parral', col: 1, row: 1, order: 3, build: buildPraderaParral },
    { id: 'catedral-segovia', title: 'Catedral de Segovia', col: -1, row: 0, order: 4, build: buildCatedralSegovia },
    { id: 'casa-picos', title: 'Casa de los Picos', col: 1, row: 0, order: 5, build: buildCasaPicos, anim: animCasaPicos },
    { id: 'muralla-segovia', title: 'Muralla & San Andrés', col: -1, row: -1, order: 6, build: buildMurallaSegovia },
    { id: 'plaza-mayor-seg', title: 'Plaza Mayor & Quiosco', col: 0, row: -1, order: 7, build: buildPlazaMayorSegovia, anim: animPlazaMayorSegovia },
    { id: 'guadarrama-granja', title: 'Guadarrama & La Granja', col: 1, row: -1, order: 8, build: buildGuadarramaGranja, anim: animGuadarramaGranja },
  ],
  animateCrossTile: animateSegoviaCrossTile,
};
