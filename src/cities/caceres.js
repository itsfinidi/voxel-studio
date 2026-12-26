/**
 * Voxel Studio v10.0 — Ciudad Modular #24: CÁCERES (3×3 · Ciudad Monumental UNESCO, Torre Bujaco, San Jorge & Los Barruecos)
 *
 * Distribución escénica en la joya medieval de piedra dorada de Extremadura:
 *   (-1,-1) Palacio de las Veletas     | (0,-1) Concatedral Santa María     | (+1,-1) Palacio de los Golfines
 *   (-1, 0) Arco de la Estrella        | (0, 0) Plaza Mayor & Torre Bujaco  | (+1, 0) Plaza San Jorge (Torres Blancas)
 *   (-1,+1) Torre Pozos & Muralla      | (0,+1) Barrio Judío San Antonio    | (+1,+1) Los Barruecos (Bolos Graníticos)
 */

import {
  MAT_ACTOR,
  MAT_BRICK,
  MAT_EMISSIVE,
  MAT_FOLIAGE,
  MAT_GLASS,
  MAT_METAL,
  MAT_PLASTER,
  MAT_ROAD,
  MAT_SLATE,
  MAT_STONE,
  MAT_WATER,
  MAT_WHITEWASH,
} from '../webgl-voxel.js';

export const TILE_SIZE = 12.0;

const PIEDRA_CACERES = [208, 184, 144];
const PIEDRA_MIEL = [188, 162, 122];
const CAL_BLANCA = [248, 244, 234];
const TEJA_EXTREM = [184, 86, 54];
const DEHESA_VERDE = [138, 158, 86];
const CHARCA_AGUA = [48, 144, 162];
const COATS = [
  [216, 68, 56], [52, 126, 188], [238, 184, 58], [64, 152, 88],
  [234, 232, 224], [198, 92, 132], [224, 124, 52], [74, 88, 146],
];

/* ============================================================================
 * TILE 0 (0, 0) — PLAZA MAYOR, TORRE DE BUJACO & ERMITA DE LA PAZ (ICONO UNESCO!)
 * ============================================================================ */
function buildPlazaMayorCaceres(b) {
  b.baseSlab(6.0, 1.15, [218, 206, 184], [150, 138, 118], [94, 84, 72]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [214, 204, 184], { mat: MAT_STONE, group: 5 });

  const gB = b.nextGroup();
  // Muralla almohade y escalinata que separa la Plaza Mayor de la Ciudad Monumental (-y)
  b.box(-5.8, -4.6, 0.12, 5.8, -2.8, 2.85, PIEDRA_MIEL, { mat: MAT_STONE, group: gB });
  b.staircase(-1.6, -2.8, 1.6, -1.2, 0.12, 1.15, 5, '-y', PIEDRA_CACERES, { group: gB });

  // ICÓNICA TORRE DE BUJACO (torre albarrana almohade de 25 m con balcón de los Fueros y almenas!)
  b.box(-4.6, -4.8, 0.12, -1.8, -2.0, 7.65, PIEDRA_CACERES, { mat: MAT_STONE, group: gB });
  for (let i = 0; i < 4; i++) {
    b.box(-4.5 + i * 0.78, -4.75, 7.65, -4.1 + i * 0.78, -4.45, 8.15, PIEDRA_CACERES, { mat: MAT_STONE, group: gB });
    b.box(-4.5 + i * 0.78, -2.35, 7.65, -4.1 + i * 0.78, -2.05, 8.15, PIEDRA_CACERES, { mat: MAT_STONE, group: gB });
  }
  // Nido de cigüeñas cacereño en lo alto de la Torre de Bujaco!
  b.cylinder(-3.2, -3.4, 7.65, 8.15, 0.62, 0.72, 10, [118, 86, 52], { mat: MAT_STONE, group: gB });
  // Balcón renacentista de los Fueros adosado
  b.box(-3.8, -2.02, 2.65, -2.6, -1.55, 3.95, [226, 208, 174], { mat: MAT_STONE, group: gB });

  // Ermita blanca de la Paz con triple arco junto a Bujaco + Torre de la Yerba
  b.box(-1.6, -3.4, 0.12, 1.6, -1.6, 2.95, CAL_BLANCA, { mat: MAT_WHITEWASH, group: gB });
  b.gableRoof(-1.66, -3.46, 1.66, -1.54, 2.95, 3.65, TEJA_EXTREM, { axis: 'x', gableColor: CAL_BLANCA, group: gB });
  b.arch(0.0, -1.62, 0.12, 1.45, 0.45, 1.35, 1.95, 0.24, CAL_BLANCA, { axis: 'x', atticH: 0.25, group: gB });
  b.box(3.2, -4.8, 0.12, 5.2, -2.8, 5.65, PIEDRA_MIEL, { mat: MAT_STONE, group: gB });

  // Soportales blancos cacereños cerrando el sur (+y)
  b.box(-5.4, 3.4, 1.25, 5.4, 5.4, 3.45, CAL_BLANCA, { mat: MAT_WHITEWASH, group: gB });
  b.colonnade(-5.0, 3.55, 5.0, 3.55, 0.12, 1.25, 8, PIEDRA_CACERES, { colW: 0.16, group: gB });
  b.gableRoof(-5.46, 3.34, 5.46, 5.46, 3.45, 4.15, TEJA_EXTREM, { axis: 'x', gableColor: CAL_BLANCA, group: gB });

  b.streetLamp(-2.6, 1.2, 0.12, 1.45, true);
  b.streetLamp( 2.6, 1.2, 0.12, 1.45, true);
  b.addLight(-2.8, -1.2, 5.8, 11.2, [255, 212, 134], 1.48);
}

function animPlazaMayorCaceres(dyn, ox, oy, oz, t, boost, env) {
  for (let i = 0; i < 4; i++) {
    const u = (t * 0.08 + i * 0.25) % 1;
    const px = i % 2 === 0 ? (-4.6 + u * 9.2) : (4.6 - u * 9.2);
    dyn.pedestrian(ox + px, oy + (i % 2 === 0 ? 0.6 : 2.0), oz + 0.12, i % 2 === 0 ? 0 : Math.PI, t * 6.5 + i, COATS[i], [56, 62, 76], [58, 44, 34], env.weather);
  }
}

/* ============================================================================
 * TILE 1 (+1, 0) — PLAZA DE SAN JORGE & IGLESIA SAN FRANCISCO JAVIER (TORRES BLANCAS!)
 * ============================================================================ */
function buildPlazaSanJorge(b) {
  b.baseSlab(6.0, 1.15, [216, 204, 182], [150, 138, 118], [94, 84, 72]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [212, 202, 182], { mat: MAT_STONE, group: 5 });

  const gJ = b.nextGroup();
  // Escalinata monumental subiendo desde la Plaza de San Jorge hasta la iglesia barroca blanca!
  b.staircase(-2.6, -0.4, 2.6, 2.2, 0.12, 1.35, 6, '-y', PIEDRA_CACERES, { group: gJ });
  b.box(-4.2, -5.2, 1.35, 4.2, -0.4, 4.95, CAL_BLANCA, { mat: MAT_WHITEWASH, group: gJ });
  b.gableRoof(-4.26, -5.26, 4.26, -0.34, 4.95, 5.85, TEJA_EXTREM, { axis: 'x', gableColor: CAL_BLANCA, group: gJ });
  // DOS ICÓNICAS TORRES BARROCAS BLANCAS CON REMATE DE TEJA Y CIGÜEÑAS!
  for (const tx of [-3.2, 3.2]) {
    b.box(tx - 0.95, -1.8, 1.35, tx + 0.95, -0.1, 7.65, CAL_BLANCA, { mat: MAT_WHITEWASH, group: gJ });
    b.box(tx - 0.42, -1.86, 6.25, tx + 0.42, -0.04, 7.05, [255, 224, 148], { mat: MAT_EMISSIVE, param: 0.68, group: gJ });
    b.pyramid(tx, -0.95, 7.65, 8.95, 0.98, 0.98, TEJA_EXTREM, { mat: MAT_SLATE, group: gJ });
  }
  b.arch(0.0, -0.42, 1.35, 1.85, 0.55, 2.65, 3.35, 0.32, PIEDRA_CACERES, { axis: 'x', atticH: 0.35, group: gJ });

  // Palacio de los Becerra en la plaza inferior
  b.box(-5.2, 2.8, 0.12, -1.8, 5.2, 3.15, PIEDRA_CACERES, { mat: MAT_STONE, group: gJ });
  b.gableRoof(-5.26, 2.74, -1.74, 5.26, 3.15, 3.85, TEJA_EXTREM, { axis: 'x', gableColor: PIEDRA_CACERES, group: gJ });
  b.streetLamp(-2.8, 2.0, 0.12, 1.4, true);
  b.streetLamp( 2.8, 2.0, 0.12, 1.4, true);
  b.addLight(0.0, 0.2, 5.4, 10.5, [255, 218, 146], 1.38);
}

/* ============================================================================
 * TILE 2 (-1, 0) — ARCO DE LA ESTRELLA (PUERTA OBLICUA DE CHURRIGUERA!)
 * ============================================================================ */
function buildArcoEstrella(b) {
  b.baseSlab(6.0, 1.15, [212, 200, 178], [148, 136, 118], [92, 84, 72]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [208, 198, 178], { mat: MAT_STONE, group: 5 });

  const gA = b.nextGroup();
  // Muralla monumental con el Arco de la Estrella y su templete superior
  b.box(-5.6, -1.2, 0.12, -1.8, 1.2, 4.15, PIEDRA_MIEL, { mat: MAT_STONE, group: gA });
  b.box( 1.8, -1.2, 0.12,  5.6, 1.2, 4.15, PIEDRA_MIEL, { mat: MAT_STONE, group: gA });
  b.arch(0.0, 0.0, 0.12, 3.6, 2.35, 2.25, 3.35, 0.58, PIEDRA_CACERES, { axis: 'x', atticH: 1.05, group: gA });
  b.box(-0.75, -0.65, 4.40, 0.75, 0.65, 5.55, CAL_BLANCA, { mat: MAT_WHITEWASH, group: gA });
  b.pyramid(0.0, 0.0, 5.55, 6.25, 0.84, 0.74, TEJA_EXTREM, { mat: MAT_SLATE, group: gA });
  // Caserío medieval intramuros
  b.box(-4.8, -5.2, 0.12, -1.2, -2.4, 3.55, PIEDRA_CACERES, { mat: MAT_STONE, group: gA });
  b.gableRoof(-4.86, -5.26, -1.14, -2.34, 3.55, 4.25, TEJA_EXTREM, { axis: 'x', gableColor: PIEDRA_CACERES, group: gA });
  b.streetLamp(-1.8, 2.2, 0.12, 1.4, true);
  b.streetLamp( 1.8, 2.2, 0.12, 1.4, true);
  b.addLight(0.0, 0.6, 4.2, 9.2, [255, 214, 138], 1.24);
}

/* ============================================================================
 * TILE 3 (0, -1) — CONCATEDRAL DE SANTA MARÍA & PLAZA MEDIEVAL
 * ============================================================================ */
function buildSantaMariaCaceres(b) {
  b.baseSlab(6.0, 1.15, [214, 202, 180], [148, 136, 118], [92, 84, 72]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [212, 202, 182], { mat: MAT_STONE, group: 5 });

  const gM = b.nextGroup();
  b.box(-3.6, -2.4, 0.12, 4.2, 2.4, 4.25, PIEDRA_CACERES, { mat: MAT_STONE, group: gM });
  b.gableRoof(-3.66, -2.46, 4.26, 2.46, 4.25, 5.35, TEJA_EXTREM, { axis: 'x', gableColor: PIEDRA_CACERES, group: gM });
  // Torre campanario renacentista de tres cuerpos + nido de cigüeñas
  b.box(-4.4, -1.4, 0.12, -2.2, 0.8, 7.65, PIEDRA_CACERES, { mat: MAT_STONE, group: gM });
  b.box(-4.2, -1.2, 7.65, -2.4, 0.6, 8.25, PIEDRA_MIEL, { mat: MAT_STONE, group: gM });
  b.cylinder(-3.3, -0.3, 8.25, 8.65, 0.56, 0.65, 8, [118, 86, 52], { mat: MAT_STONE, group: gM });
  b.streetLamp(-4.8, 2.4, 0.12, 1.45, true);
  b.addLight(-2.6, 0.0, 5.8, 10.2, [255, 214, 138], 1.32);
}

/* ============================================================================
 * TILE 4 (-1, -1) — PALACIO DE LAS VELETAS (ALJIBE HISPANO-ÁRABE & GÁRGOLAS)
 * ============================================================================ */
function buildPalacioVeletas(b) {
  b.baseSlab(6.0, 1.15, [212, 200, 178], [148, 136, 118], [92, 84, 72]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [210, 200, 180], { mat: MAT_STONE, group: 5 });

  const gV = b.nextGroup();
  b.box(-4.6, -4.4, 0.12, 4.6, 4.4, 3.65, PIEDRA_CACERES, { mat: MAT_STONE, group: gV });
  // Claustro abierto con alberca sobre el histórico aljibe almohade
  b.box(-2.0, -2.0, 0.12, 2.0, 2.0, 3.72, [196, 184, 162], { mat: MAT_STONE, group: gV });
  b.box(-1.5, -1.5, 3.60, 1.5, 1.5, 3.75, CHARCA_AGUA, { mat: MAT_WATER, group: 251 });
  // Crestería de pináculos barrocos coronando toda la fachada!
  for (let i = -4; i <= 4; i += 2) {
    b.pyramid(i, -4.3, 3.65, 4.35, 0.24, 0.24, CAL_BLANCA, { mat: MAT_WHITEWASH, group: gV });
    b.pyramid(i,  4.3, 3.65, 4.35, 0.24, 0.24, CAL_BLANCA, { mat: MAT_WHITEWASH, group: gV });
  }
  b.windowsOnWall('y', -4.42, -3.8, 3.8, 1.1, 3.2, 4, 2, { side: -1, winW: 0.28, winH: 0.44, seed: 27, group: gV });
  b.addLight(0.0, 0.0, 4.4, 9.2, [255, 214, 138], 1.24);
}

/* ============================================================================
 * TILE 5 (+1, -1) — PALACIO DE LOS GOLFINES DE ABAJO
 * ============================================================================ */
function buildPalacioGolfines(b) {
  b.baseSlab(6.0, 1.15, [214, 202, 180], [148, 136, 118], [92, 84, 72]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [212, 202, 182], { mat: MAT_STONE, group: 5 });

  const gG = b.nextGroup();
  b.box(-4.2, -3.2, 0.12, 4.2, 3.2, 3.85, PIEDRA_CACERES, { mat: MAT_STONE, group: gG });
  b.gableRoof(-4.26, -3.26, 4.26, 3.26, 3.85, 4.75, TEJA_EXTREM, { axis: 'x', gableColor: PIEDRA_CACERES, group: gG });
  // Dos torres desiguales + crestería plateresca frontal
  b.box(-4.4, -3.4, 0.12, -2.4, -1.4, 6.45, PIEDRA_MIEL, { mat: MAT_STONE, group: gG });
  b.box( 2.4, -3.4, 0.12,  4.4, -1.4, 5.35, PIEDRA_MIEL, { mat: MAT_STONE, group: gG });
  b.pyramid(0.0, -3.2, 3.85, 4.95, 1.45, 0.35, [226, 206, 168], { mat: MAT_STONE, group: gG });
  b.windowsOnWall('y', -3.22, -2.0, 2.0, 1.2, 3.4, 3, 2, { side: -1, winW: 0.28, winH: 0.44, seed: 51, group: gG });
  b.streetLamp(0.0, -4.6, 0.12, 1.4, true);
  b.addLight(0.0, -3.4, 4.6, 9.2, [255, 214, 138], 1.24);
}

/* ============================================================================
 * TILE 6 (-1, +1) — TORRE DE LOS POZOS & MURALLA ALMOHADE
 * ============================================================================ */
function buildTorrePozos(b) {
  b.baseSlab(6.0, 1.15, DEHESA_VERDE, [122, 130, 84], [84, 82, 68]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, DEHESA_VERDE, { mat: MAT_FOLIAGE, group: 5 });

  const gT = b.nextGroup();
  // Muralla + puente albarrán elevado conectando con la altísima Torre de los Pozos (30 m!)
  b.box(-5.8, -4.2, 0.12, 5.8, -2.4, 3.25, PIEDRA_MIEL, { mat: MAT_STONE, group: gT });
  b.arch(0.0, 0.2, 0.12, 3.8, 1.35, 2.35, 3.15, 0.48, PIEDRA_MIEL, { axis: 'y', atticH: 0.45, group: gT });
  b.box(-1.35, 1.8, 0.12, 1.35, 4.5, 7.85, PIEDRA_CACERES, { mat: MAT_STONE, group: gT });
  for (const [tx, ty] of [[-4.2, 2.8], [4.2, 2.8], [-3.8, -0.4], [3.8, -0.4]]) {
    b.tree(tx, ty, 0.12, 1.02, 'olive', Math.round(tx * 7 + ty * 9));
  }
  b.addLight(0.0, 3.0, 6.2, 9.6, [255, 214, 138], 1.25);
}

/* ============================================================================
 * TILE 7 (0, +1) — BARRIO JUDÍO DE SAN ANTONIO (CALLEJUELAS ENCALADAS)
 * ============================================================================ */
function buildBarrioJudio(b) {
  b.baseSlab(6.0, 1.15, [216, 206, 186], [150, 138, 120], [94, 84, 72]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [212, 202, 182], { mat: MAT_STONE, group: 5 });

  const gJ = b.nextGroup();
  const houses = [
    [-5.2, -5.2, -1.4, -1.6, 3.25], [1.4, -5.2, 5.2, -1.6, 3.55],
    [-5.2,  1.2, -1.4,  5.0, 3.05], [1.4,  1.2, 5.2,  5.0, 3.35],
  ];
  for (let i = 0; i < houses.length; i++) {
    const [x0, y0, x1, y1, h] = houses[i];
    b.box(x0, y0, 0.12, x1, y1, h, CAL_BLANCA, { mat: MAT_WHITEWASH, group: gJ });
    b.gableRoof(x0 - 0.05, y0 - 0.05, x1 + 0.05, y1 + 0.05, h, h + 0.65, TEJA_EXTREM, { axis: 'x', gableColor: CAL_BLANCA, group: gJ });
    b.flowerPot(x0 < 0 ? x1 + 0.18 : x0 - 0.18, (y0 + y1) * 0.5, 0.12, [46, 114, 198], [226, 56, 82]);
  }
  b.arch(0.0, -0.2, 0.12, 2.8, 0.72, 1.85, 2.45, 0.32, CAL_BLANCA, { axis: 'x', atticH: 0.25, group: gJ });
  b.streetLamp(0.0, -3.4, 0.12, 1.35, true);
  b.streetLamp(0.0,  3.2, 0.12, 1.35, true);
  b.addLight(0.0, 0.0, 3.4, 8.8, [255, 214, 138], 1.20);
}

/* ============================================================================
 * TILE 8 (+1, +1) — LOS BARRUECOS (BOLOS GRANÍTICOS GIGANTES & CHARCA!)
 * ============================================================================ */
function buildLosBarruecos(b) {
  b.baseSlab(6.0, 1.15, DEHESA_VERDE, [122, 130, 84], [84, 82, 68]);
  b.box(-6.0, -6.0, -0.35, 6.0, 6.0, 0.18, CHARCA_AGUA, { mat: MAT_WATER, group: 251 });
  b.box(-6.0, -6.0, 0.0, -1.8, 6.0, 0.45, DEHESA_VERDE, { mat: MAT_FOLIAGE, group: 5 });
  b.box(-6.0, 2.6, 0.0, 6.0, 6.0, 0.45, DEHESA_VERDE, { mat: MAT_FOLIAGE, group: 5 });

  // Escultóricos bolos de granito de Los Barruecos emergiendo de la charca (escenario de Juego de Tronos!)
  const gR = b.nextGroup();
  const granite = [166, 158, 144];
  const granLight = [184, 176, 162];
  b.cylinder(1.4, -1.2, 0.0, 3.65, 2.15, 1.45, 12, granite, { mat: MAT_STONE, group: gR });
  b.dome(1.4, -1.2, 3.65, 1.48, 1.35, 12, 4, granLight, { mat: MAT_STONE, group: gR });
  // Bolo en equilibrio sobre otro granito (Peña del Equilibrio!)
  b.cylinder(3.6, -3.2, 0.0, 2.15, 1.35, 0.85, 10, granite, { mat: MAT_STONE, group: gR });
  b.dome(3.6, -3.2, 2.15, 1.15, 1.05, 10, 4, granLight, { mat: MAT_STONE, group: gR });
  b.cylinder(-0.8, 0.6, 0.0, 2.25, 1.25, 0.92, 10, [154, 146, 132], { mat: MAT_STONE, group: gR });
  b.dome(-0.8, 0.6, 2.25, 0.94, 0.78, 10, 3, granite, { mat: MAT_STONE, group: gR });

  // Encinas de la dehesa extremeña
  for (const [tx, ty] of [[-4.2, -3.6], [-4.2, 1.2], [-3.6, 4.2], [2.8, 4.2]]) {
    b.tree(tx, ty, 0.45, 1.08, 'olive', Math.round(tx * 9 + ty * 7));
  }
  b.addLight(1.4, -1.2, 4.6, 9.0, [255, 214, 140], 1.15);
}

function animateCaceresCrossTile(dyn, t, assemble) {
  if (assemble < 0.78) return;
  // Cigüeñas blancas planeando sobre la Ciudad Monumental de Cáceres
  dyn.birdFlock(0.0, 0.0, 11.4, 8.8, t, 7, 0.34, 1.9);
}

export const CACERES_CITY = {
  id: 'caceres',
  name: 'Cáceres',
  short: 'CAC',
  coords: [39.47, -6.37],
  tileSize: TILE_SIZE,
  waterLevel: 0.18,
  mistBoost: 0.04,
  droneTour: [
    { target: [-1.5, -1.5, 4.6], dist: 16.0, yaw: 0.52, pitch: 0.26 },
    { target: [11.5, 0.0, 4.6], dist: 16.5, yaw: 1.05, pitch: 0.25 },
    { target: [11.5, 11.5, 2.6], dist: 16.5, yaw: 2.35, pitch: 0.28 },
    { target: [-11.5, 11.5, 4.2], dist: 17.0, yaw: -2.25, pitch: 0.28 },
  ],
  tiles: [
    { id: 'plaza-mayor-caceres', title: 'Plaza Mayor & Torre Bujaco', col: 0, row: 0, order: 0, build: buildPlazaMayorCaceres, anim: animPlazaMayorCaceres },
    { id: 'arco-estrella', title: 'Arco de la Estrella', col: -1, row: 0, order: 1, build: buildArcoEstrella },
    { id: 'plaza-san-jorge', title: 'Plaza San Jorge & Torres', col: 1, row: 0, order: 2, build: buildPlazaSanJorge },
    { id: 'santa-maria-caceres', title: 'Concatedral Santa María', col: 0, row: -1, order: 3, build: buildSantaMariaCaceres },
    { id: 'palacio-veletas', title: 'Palacio de las Veletas', col: -1, row: -1, order: 4, build: buildPalacioVeletas },
    { id: 'palacio-golfines', title: 'Palacio de los Golfines', col: 1, row: -1, order: 5, build: buildPalacioGolfines },
    { id: 'barrio-judio-caceres', title: 'Barrio Judío San Antonio', col: 0, row: 1, order: 6, build: buildBarrioJudio },
    { id: 'torre-pozos', title: 'Torre de los Pozos', col: -1, row: 1, order: 7, build: buildTorrePozos },
    { id: 'los-barruecos', title: 'Los Barruecos (Granito)', col: 1, row: 1, order: 8, build: buildLosBarruecos },
  ],
  animateCrossTile: animateCaceresCrossTile,
};
