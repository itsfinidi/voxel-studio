/**
 * Voxel Studio v9.0 — Ciudad Modular #19: CUENCA (3×3 · Casas Colgadas, Puente de San Pablo & Ciudad Encantada)
 *
 * Distribución escénica sobre el espolón rocoso entre la Hoz del Huécar y la Hoz del Júcar:
 *   (-1,-1) Arco de Bezudo & Castillo  | (0,-1) Torre de Mangana & Casco    | (+1,-1) Hoz del Júcar & Mirador
 *   (-1, 0) Plaza Mayor & Colores      | (0, 0) Casas Colgadas & San Pablo  | (+1, 0) Catedral de Cuenca
 *   (-1,+1) Puente Descalzos & Ermita  | (0,+1) Parador Convento San Pablo  | (+1,+1) Ciudad Encantada (Karst)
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
  MAT_STAINED_GLASS,
  MAT_STONE,
  MAT_WATER,
  MAT_WHITEWASH,
} from '../webgl-voxel.js';

export const TILE_SIZE = 12.0;

const HOZ_ROCK = [166, 152, 128];
const HOZ_DARK = [124, 110, 90];
const PIEDRA_CUENCA = [212, 194, 158];
const CAL_CUENCA = [244, 238, 224];
const TEJA_SERRANA = [184, 86, 54];
const WOOD_DARK = [96, 62, 38];
const BRIDGE_RED = [174, 52, 42];
const RIO_HUECAR = [44, 146, 152];
const RIO_JUCAR = [38, 134, 148];
const COATS = [
  [216, 68, 56], [52, 126, 188], [238, 184, 58], [64, 152, 88],
  [234, 232, 224], [198, 92, 132], [224, 124, 52], [74, 88, 146],
];

/* ============================================================================
 * TILE 0 (0, 0) — CASAS COLGADAS & PUENTE DE SAN PABLO SOBRE LA HOZ DEL HUÉCAR
 * ============================================================================ */
function buildCasasColgadasCuenca(b) {
  b.baseSlab(6.0, 1.15, HOZ_DARK, [104, 92, 74], [78, 68, 56]);

  // Río Huécar en el fondo de la hoz (z = 0.18)
  b.box(-6.0, -2.5, -0.35, 6.0, 2.5, 0.18, RIO_HUECAR, { mat: MAT_WATER, group: 251 });

  // Dos farallones calizos espectaculares enfrentados con estratos geológicos
  const gCliff = b.nextGroup();
  // Acantilado Norte (-y: espolón del Casco Antiguo donde cuelgan las Casas Colgadas!)
  b.box(-6.0, -6.0, 0.0, 6.0, -2.35, 4.45, HOZ_ROCK, { mat: MAT_STONE, group: gCliff });
  b.box(-5.9, -2.85, 0.0, -2.0, -2.15, 4.15, HOZ_DARK, { mat: MAT_STONE, taper: 0.10, group: gCliff });
  b.box( 2.0, -2.85, 0.0,  5.9, -2.15, 4.15, HOZ_DARK, { mat: MAT_STONE, taper: 0.10, group: gCliff });
  b.box(-2.2, -2.65, 0.0,  2.2, -2.20, 3.65, [144, 128, 104], { mat: MAT_STONE, group: gCliff });

  // Acantilado Sur (+y: ladera del Parador de San Pablo con estratos rocosos escalonados)
  b.box(-6.0,  2.35, 0.0, 6.0,  6.0, 4.45, HOZ_ROCK, { mat: MAT_STONE, group: gCliff });
  b.box(-5.9,  2.15, 0.0, -1.8, 2.85, 4.10, HOZ_DARK, { mat: MAT_STONE, taper: 0.10, group: gCliff });
  b.box( 1.8,  2.15, 0.0,  5.9, 2.85, 4.10, HOZ_DARK, { mat: MAT_STONE, taper: 0.10, group: gCliff });
  b.box( 2.8,  2.85, 0.0,  6.0, 6.0, 2.55, [144, 128, 104], { mat: MAT_STONE, group: gCliff });
  b.box(-6.0,  2.85, 0.0, -2.8, 6.0, 2.55, [144, 128, 104], { mat: MAT_STONE, group: gCliff });

  // LAS ICONICAS CASAS COLGADAS (colgando sobre el vacío en el flanco noroeste, z = 4.25..8.3!)
  const gC = b.nextGroup();
  const casas = [
    { x0: -5.45, x1: -3.55, z0: 4.35, z1: 7.75, col: CAL_CUENCA, balY: -1.42 },
    { x0: -3.50, x1: -1.65, z0: 4.20, z1: 8.25, col: [238, 224, 198], balY: -1.30 },
    { x0: -1.60, x1: -0.05, z0: 4.45, z1: 7.35, col: [232, 212, 184], balY: -1.52 },
  ];
  for (let i = 0; i < casas.length; i++) {
    const c = casas[i];
    // Cuerpo principal en piedra/cal sobresaliendo sobre la cornisa
    b.box(c.x0, -5.25, c.z0, c.x1, -2.05, c.z1, c.col, { mat: MAT_WHITEWASH, group: gC });
    b.gableRoof(c.x0 - 0.06, -5.32, c.x1 + 0.06, -1.96, c.z1, c.z1 + 0.72, TEJA_SERRANA, { axis: 'x', gableColor: c.col, group: gC });
    // Balcones de madera volados en dos pisos sobre el precipicio!
    const zBal1 = c.z0 + 0.85;
    const zBal2 = c.z0 + 1.95;
    b.box(c.x0 + 0.12, -2.08, zBal1, c.x1 - 0.12, c.balY, zBal1 + 0.56, WOOD_DARK, { mat: MAT_STONE, group: gC });
    b.box(c.x0 + 0.16, -2.08, zBal2, c.x1 - 0.16, c.balY + 0.06, zBal2 + 0.52, WOOD_DARK, { mat: MAT_STONE, group: gC });
    // Ménsulas diagonales de madera sujetando los balcones a la roca!
    b.beam([c.x0 + 0.25, -2.28, c.z0 - 0.25], [c.x0 + 0.25, c.balY + 0.08, zBal1], 0.065, WOOD_DARK, { mat: MAT_STONE, group: gC });
    b.beam([c.x1 - 0.25, -2.28, c.z0 - 0.25], [c.x1 - 0.25, c.balY + 0.08, zBal1], 0.065, WOOD_DARK, { mat: MAT_STONE, group: gC });
    // Ventanas cálidas mirando al abismo
    b.windowsOnWall('y', c.balY + 0.02, c.x0 + 0.28, c.x1 - 0.28, zBal1 + 0.12, zBal2 + 0.45, 2, 2, {
      side: 1, winW: 0.24, winH: 0.36, seed: 31 + i * 19, group: gC,
    });
  }
  // Caserío adosado en el borde derecho (+x, -y)
  b.box(2.55, -5.5, 4.45, 5.55, -2.55, 7.25, [226, 178, 118], { mat: MAT_PLASTER, group: gC });
  b.gableRoof(2.48, -5.58, 5.62, -2.48, 7.25, 7.95, TEJA_SERRANA, { axis: 'x', gableColor: [226, 178, 118], group: gC });
  b.windowsOnWall('y', -2.53, 2.9, 5.2, 5.1, 6.9, 2, 2, { side: 1, winW: 0.26, winH: 0.42, seed: 83, group: gC });

  // PUENTE DE SAN PABLO (pasarela metálica roja de hierro sobre dos enormes pilares de piedra!)
  const gP = b.nextGroup();
  const bx = 1.25;
  // Pilares masivos de sillería naciendo del río Huécar
  b.box(bx - 0.56, -1.65, 0.08, bx + 0.56, -0.85, 4.45, PIEDRA_CUENCA, { mat: MAT_STONE, taper: 0.14, group: gP });
  b.box(bx - 0.56,  0.85, 0.08, bx + 0.56,  1.65, 4.45, PIEDRA_CUENCA, { mat: MAT_STONE, taper: 0.14, group: gP });
  // Tablero de madera/hierro cruzando toda la hoz
  b.box(bx - 0.52, -3.25, 4.48, bx + 0.52, 3.25, 4.66, [132, 92, 62], { mat: MAT_STONE, group: gP });
  // Vigas laterales rojas + barandillas + celosía en X metálica (beam!)
  for (const sx of [bx - 0.50, bx + 0.50]) {
    b.beam([sx, -3.20, 4.55], [sx, 3.20, 4.55], 0.055, BRIDGE_RED, { mat: MAT_METAL, group: gP });
    b.beam([sx, -3.20, 5.05], [sx, 3.20, 5.05], 0.045, BRIDGE_RED, { mat: MAT_METAL, group: gP });
    b.beam([sx, -3.20, 3.92], [sx, 3.20, 3.92], 0.045, BRIDGE_RED, { mat: MAT_METAL, group: gP });
    for (let k = -3; k < 3; k++) {
      const y0 = k * 1.05;
      const y1 = (k + 1) * 1.05;
      b.beam([sx, y0, 3.92], [sx, y1, 4.55], 0.036, BRIDGE_RED, { mat: MAT_METAL, group: gP });
      b.beam([sx, y1, 3.92], [sx, y0, 4.55], 0.036, BRIDGE_RED, { mat: MAT_METAL, group: gP });
      b.beam([sx, y0, 4.55], [sx, y0, 5.05], 0.032, BRIDGE_RED, { mat: MAT_METAL, group: gP });
    }
  }
  // Estribos de acceso en roca y farolas clásicas
  b.box(bx - 0.72, -5.85, 4.45, bx + 0.72, -3.15, 4.68, PIEDRA_CUENCA, { mat: MAT_STONE, group: gP });
  b.box(bx - 0.72,  3.15, 4.45, bx + 0.72,  5.85, 4.68, PIEDRA_CUENCA, { mat: MAT_STONE, group: gP });
  b.streetLamp(bx - 0.58, -2.8, 4.68, 1.05, true);
  b.streetLamp(bx + 0.58,  0.0, 4.66, 1.05, true);
  b.streetLamp(bx - 0.58,  2.8, 4.68, 1.05, true);

  // Pinos y vegetación serrana en las laderas
  b.tree(-3.8, 4.0, 4.45, 0.96, 'cypress', 11);
  b.tree( 4.0, 3.8, 4.45, 0.98, 'park', 27);
  b.addLight(-2.4, -1.0, 5.6, 10.5, [255, 208, 132], 1.50);
  b.addLight( 1.25, 0.0, 5.4, 9.2, [255, 194, 118], 1.25);
}

function animCasasColgadasCuenca(dyn, ox, oy, oz, t, boost, env) {
  // Peatones cruzando el Puente de San Pablo sobre el vacío
  for (let i = 0; i < 4; i++) {
    const u = (t * 0.07 + i * 0.25) % 1;
    const dir = i % 2 === 0 ? 1 : -1;
    const py = dir > 0 ? (-3.6 + u * 7.2) : (3.6 - u * 7.2);
    const px = 1.25 + (i % 2 === 0 ? -0.18 : 0.18);
    dyn.pedestrian(ox + px, oy + py, oz + 4.66, dir > 0 ? Math.PI * 0.5 : -Math.PI * 0.5, t * 6.8 + i * 1.4, COATS[i], [52, 58, 74], [58, 44, 34], env.weather);
  }
}

/* ============================================================================
 * TILE 1 (-1, 0) — PLAZA MAYOR & ICÓNICAS CASAS DE COLORES DE CUENCA
 * ============================================================================ */
function buildPlazaMayorCuenca(b) {
  b.baseSlab(6.0, 1.15, [206, 194, 174], [148, 136, 118], [94, 84, 72]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [208, 198, 180], { mat: MAT_STONE, group: 5 });

  // Fachadas multicolores emblemáticas de la Plaza Mayor (norte -y)
  const gF = b.nextGroup();
  const colors = [
    [198, 72, 62],   // Rojo carmín
    [232, 182, 72],  // Ocre dorado
    [94, 148, 196],  // Azul añil
    [118, 166, 114], // Verde menta
    [226, 128, 86],  // Terracota cálido
  ];
  for (let i = 0; i < 5; i++) {
    const x0 = -5.4 + i * 2.18;
    const x1 = x0 + 2.08;
    const h = 3.8 + (i % 2) * 0.85 + (i === 2 ? 0.55 : 0);
    b.box(x0, -5.4, 0.12, x1, -2.4, h, colors[i], { mat: MAT_PLASTER, group: gF });
    b.gableRoof(x0 - 0.05, -5.46, x1 + 0.05, -2.34, h, h + 0.65, TEJA_SERRANA, { axis: 'x', gableColor: colors[i], group: gF });
    b.windowsOnWall('y', -2.38, x0 + 0.28, x1 - 0.28, 0.9, h - 0.35, 2, 3, { side: 1, winW: 0.24, winH: 0.38, seed: 14 + i * 17, group: gF });
  }

  // Ayuntamiento barroco porticado con 3 arcos cerrando el lado oeste (-x)
  const gA = b.nextGroup();
  b.box(-5.4, -1.6, 0.12, -3.1, 4.8, 3.65, PIEDRA_CUENCA, { mat: MAT_STONE, group: gA });
  b.arch(-3.1, -0.3, 0.12, 1.5, 0.8, 1.4, 1.9, 0.26, PIEDRA_CUENCA, { axis: 'y', atticH: 0.25, group: gA });
  b.arch(-3.1,  1.6, 0.12, 1.5, 0.8, 1.4, 1.9, 0.26, PIEDRA_CUENCA, { axis: 'y', atticH: 0.25, group: gA });
  b.arch(-3.1,  3.5, 0.12, 1.5, 0.8, 1.4, 1.9, 0.26, PIEDRA_CUENCA, { axis: 'y', atticH: 0.25, group: gA });
  b.gableRoof(-5.48, -1.68, -3.02, 4.88, 3.65, 4.45, TEJA_SERRANA, { axis: 'y', gableColor: PIEDRA_CUENCA, group: gA });

  // Terrazas y puestos de artesanía en la plaza
  b.marketStall(0.6, 0.8, 0.12, [218, 68, 58]);
  b.marketStall(2.8, 0.8, 0.12, [238, 184, 58]);
  b.marketStall(1.7, 3.2, 0.12, [58, 134, 198]);
  b.bench(-0.8, 2.8, 0.12, 'x');
  b.streetLamp(-1.2, -0.8, 0.12, 1.45, true);
  b.streetLamp( 3.2, -0.8, 0.12, 1.45, true);
  b.streetLamp( 0.8,  4.4, 0.12, 1.45, true);
  b.addLight(0.5, 0.5, 4.0, 9.2, [255, 214, 138], 1.25);
}

function animPlazaMayorCuenca(dyn, ox, oy, oz, t, boost, env) {
  for (let i = 0; i < 4; i++) {
    const a = t * 0.45 + i * 1.57;
    const px = 1.0 + Math.cos(a) * 2.2;
    const py = 1.4 + Math.sin(a) * 1.6;
    dyn.pedestrian(ox + px, oy + py, oz + 0.12, a + Math.PI * 0.5, t * 6.5 + i, COATS[(i + 2) % COATS.length], [56, 62, 78], [58, 44, 34], env.weather);
  }
}

/* ============================================================================
 * TILE 2 (+1, 0) — CATEDRAL DE CUENCA (GÓTICO NORMANDO & ROSETÓN VIDRIERA)
 * ============================================================================ */
function buildCatedralCuenca(b) {
  b.baseSlab(6.0, 1.15, [214, 204, 184], [150, 138, 118], [94, 84, 72]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [214, 204, 184], { mat: MAT_STONE, group: 5 });

  const gCat = b.nextGroup();
  // Escalinata de acceso al oeste (-x)
  b.staircase(-5.2, -2.4, -3.9, 2.4, 0.12, 0.72, 4, '+x', PIEDRA_CUENCA, { group: gCat });
  // Nave principal gótica y crucero
  b.box(-3.9, -2.5, 0.12, 4.4, 2.5, 4.55, PIEDRA_CUENCA, { mat: MAT_STONE, group: gCat });
  b.gableRoof(-3.96, -2.56, 4.46, 2.56, 4.55, 5.85, TEJA_SERRANA, { axis: 'x', gableColor: PIEDRA_CUENCA, group: gCat });
  b.box(-0.6, -4.1, 0.12, 1.8, 4.1, 4.25, PIEDRA_CUENCA, { mat: MAT_STONE, group: gCat });
  b.gableRoof(-0.66, -4.16, 1.86, 4.16, 4.25, 5.35, TEJA_SERRANA, { axis: 'y', gableColor: PIEDRA_CUENCA, group: gCat });
  // Fachada neogótica frontal con torres gemelas y pináculos
  b.box(-4.25, -2.85, 0.12, -2.95, -1.55, 7.15, [224, 208, 174], { mat: MAT_STONE, group: gCat });
  b.box(-4.25,  1.55, 0.12, -2.95,  2.85, 7.15, [224, 208, 174], { mat: MAT_STONE, group: gCat });
  b.pyramid(-3.6, -2.2, 7.15, 8.65, 0.68, 0.68, [196, 180, 148], { mat: MAT_STONE, group: gCat });
  b.pyramid(-3.6,  2.2, 7.15, 8.65, 0.68, 0.68, [196, 180, 148], { mat: MAT_STONE, group: gCat });
  // Gran rosetón gótico iluminado + triple portada
  b.box(-4.32, -1.05, 3.45, -4.02, 1.05, 5.35, [216, 166, 98], { mat: MAT_STAINED_GLASS, param: 0.65, group: gCat });
  b.arch(-4.1, 0.0, 0.72, 1.85, 0.62, 2.15, 2.85, 0.34, [224, 208, 174], { axis: 'y', atticH: 0.35, group: gCat });
  // Contrafuertes laterales y ábside poligonal
  for (const cx of [-2.0, 0.6, 2.8]) {
    b.box(cx - 0.22, -2.95, 0.12, cx + 0.22, -2.5, 4.1, [196, 180, 148], { mat: MAT_STONE, group: gCat });
    b.box(cx - 0.22,  2.5,  0.12, cx + 0.22,  2.95, 4.1, [196, 180, 148], { mat: MAT_STONE, group: gCat });
  }
  b.cylinder(4.35, 0.0, 0.12, 3.85, 1.95, 1.95, 8, PIEDRA_CUENCA, { mat: MAT_STONE, group: gCat });
  b.dome(4.35, 0.0, 3.85, 1.98, 1.15, 8, 3, TEJA_SERRANA, { mat: MAT_SLATE, group: gCat });

  b.streetLamp(-4.9, -3.4, 0.12, 1.45, true);
  b.streetLamp(-4.9,  3.4, 0.12, 1.45, true);
  b.addLight(-4.6, 0.0, 4.8, 10.5, [255, 214, 142], 1.40);
}

/* ============================================================================
 * TILE 3 (0, -1) — TORRE DE MANGANA & PLAZA DEL MIRADOR
 * ============================================================================ */
function buildTorreMangana(b) {
  b.baseSlab(6.0, 1.15, [204, 192, 170], [146, 134, 114], [92, 82, 70]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [202, 190, 168], { mat: MAT_STONE, group: 5 });

  // Basamento rocoso y explanada elevada de Mangana
  b.box(-4.4, -4.4, 0.12, 4.4, 4.4, 0.95, HOZ_ROCK, { mat: MAT_STONE, group: 6 });
  b.staircase(-1.6, 4.4, 1.6, 5.6, 0.12, 0.95, 4, '-y', PIEDRA_CUENCA, { group: 6 });

  const gT = b.nextGroup();
  // Fuste icónico cuadrado de la Torre de Mangana (piedra + remate de ladrillo + campanario metálico!)
  b.box(-1.45, -1.45, 0.95, 1.45, 1.45, 6.25, PIEDRA_CUENCA, { mat: MAT_STONE, taper: 0.05, group: gT });
  b.box(-1.52, -1.52, 6.25, 1.52, 1.52, 6.65, [196, 106, 74], { mat: MAT_BRICK, group: gT });
  b.box(-1.32, -1.32, 6.65, 1.32, 1.32, 7.65, [206, 116, 82], { mat: MAT_BRICK, group: gT });
  // Esferas de reloj luminoso en las 4 caras
  b.box(-0.48, -1.50, 5.15, 0.48, 1.50, 5.95, [255, 240, 186], { mat: MAT_EMISSIVE, param: 0.85, group: gT });
  b.box(-1.50, -0.48, 5.15, 1.50, 0.48, 5.95, [255, 240, 186], { mat: MAT_EMISSIVE, param: 0.85, group: gT });
  // Templete de campana de hierro forjado en la cima
  b.colonnade(-0.55, -0.55, 0.55, -0.55, 7.65, 8.75, 2, [58, 62, 72], { colW: 0.10, mat: MAT_METAL, group: gT });
  b.colonnade(-0.55,  0.55, 0.55,  0.55, 7.65, 8.75, 2, [58, 62, 72], { colW: 0.10, mat: MAT_METAL, group: gT });
  b.dome(0.0, 0.0, 8.75, 0.65, 0.52, 8, 3, [58, 62, 72], { mat: MAT_METAL, group: gT });

  for (const [tx, ty] of [[-3.4, -3.2], [3.4, -3.2], [-3.4, 3.0], [3.4, 3.0]]) {
    b.tree(tx, ty, 0.95, 0.92, 'olive', Math.round(tx * 5 + ty * 7));
  }
  b.bench(-2.6, 1.8, 0.95, 'x');
  b.bench( 2.6, 1.8, 0.95, 'x');
  b.streetLamp(-2.5, -2.5, 0.95, 1.4, true);
  b.streetLamp( 2.5,  2.5, 0.95, 1.4, true);
  b.addLight(0.0, 0.0, 6.2, 10.2, [255, 218, 146], 1.32);
}

/* ============================================================================
 * TILE 4 (-1, -1) — ARCO DE BEZUDO & MURALLAS DEL CASTILLO
 * ============================================================================ */
function buildArcoBezudo(b) {
  b.baseSlab(6.0, 1.15, [158, 168, 102], [126, 134, 88], [88, 84, 72]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [152, 166, 98], { mat: MAT_FOLIAGE, group: 5 });
  b.roadSegment(-1.2, -5.95, 1.2, 5.95, 'y');

  const gM = b.nextGroup();
  // Arco de Bezudo cruzando la calle de acceso al Castillo
  b.arch(0.0, 0.0, 0.12, 3.6, 1.45, 2.35, 3.25, 0.65, PIEDRA_CUENCA, { axis: 'x', atticH: 0.85, group: gM });
  // Lienzos de muralla medieval y torreón almenado del Castillo
  b.box(-5.6, -0.75, 0.12, -1.75, 0.75, 3.45, HOZ_ROCK, { mat: MAT_STONE, group: gM });
  b.box( 1.75, -0.75, 0.12,  5.6, 0.75, 3.45, HOZ_ROCK, { mat: MAT_STONE, group: gM });
  b.box(-5.2, -1.6, 0.12, -2.6, 1.6, 5.35, PIEDRA_CUENCA, { mat: MAT_STONE, group: gM });
  for (let i = 0; i < 4; i++) {
    b.box(-5.1 + i * 0.72, -1.55, 5.35, -4.72 + i * 0.72, -1.25, 5.75, PIEDRA_CUENCA, { mat: MAT_STONE, group: gM });
    b.box(-5.1 + i * 0.72,  1.25, 5.35, -4.72 + i * 0.72,  1.55, 5.75, PIEDRA_CUENCA, { mat: MAT_STONE, group: gM });
  }
  b.tree(3.8, -3.6, 0.12, 1.08, 'park', 12);
  b.tree(3.8,  3.6, 0.12, 1.05, 'cypress', 24);
  b.tree(-3.8, 3.8, 0.12, 1.02, 'olive', 33);
  b.streetLamp(-1.55, -2.4, 0.12, 1.4, true);
  b.streetLamp( 1.55,  2.4, 0.12, 1.4, true);
  b.addLight(0.0, 0.0, 3.6, 8.6, [255, 212, 138], 1.18);
}

function animArcoBezudo(dyn, ox, oy, oz, t, boost, env) {
  const u = (t * 0.13) % 1;
  dyn.vehicle(ox + 0.45, oy - 5.2 + u * 10.4, oz + 0.04, Math.PI * 0.5, 'red', env);
}

/* ============================================================================
 * TILE 5 (+1, -1) — HOZ DEL JÚCAR & MIRADOR DE LA RONDA
 * ============================================================================ */
function buildHozJucar(b) {
  b.baseSlab(6.0, 1.15, HOZ_DARK, [104, 92, 74], [78, 68, 56]);
  b.box(-6.0, -6.0, -0.35, 6.0, 1.8, 0.18, RIO_JUCAR, { mat: MAT_WATER, group: 251 });

  // Cornisa rocosa escalonada mirando al río Júcar
  b.box(-6.0, 1.65, 0.0, 6.0, 6.0, 3.25, HOZ_ROCK, { mat: MAT_STONE, group: 6 });
  b.box(-5.6, -5.6, 0.0, -2.4, -2.4, 2.25, HOZ_DARK, { mat: MAT_STONE, taper: 0.25, group: 7 });
  // Balcón mirador con barandilla y pérgola de piedra
  b.box(-3.6, 1.45, 3.25, 3.6, 2.45, 3.55, PIEDRA_CUENCA, { mat: MAT_STONE, group: 8 });
  b.colonnade(-3.2, 1.55, 3.2, 1.55, 3.55, 4.15, 9, [62, 66, 76], { colW: 0.08, mat: MAT_METAL, group: 8 });
  // Casa mirador blanca sobre la roca
  b.box(-4.8, 3.0, 3.25, -1.2, 5.4, 5.85, CAL_CUENCA, { mat: MAT_WHITEWASH, group: 9 });
  b.gableRoof(-4.86, 2.94, -1.14, 5.46, 5.85, 6.55, TEJA_SERRANA, { axis: 'x', gableColor: CAL_CUENCA, group: 9 });
  b.windowsOnWall('y', 2.98, -4.4, -1.6, 3.8, 5.4, 2, 2, { side: -1, winW: 0.24, winH: 0.40, seed: 57, group: 9 });

  for (const [tx, ty] of [[1.6, 4.2], [4.2, 4.0], [4.0, 2.6]]) {
    b.tree(tx, ty, 3.25, 1.05, 'cypress', Math.round(tx * 9 + ty * 3));
  }
  b.streetLamp(0.0, 2.1, 3.55, 1.35, true);
  b.addLight(0.0, 1.6, 4.6, 8.8, [255, 214, 142], 1.18);
}

function animHozJucar(dyn, ox, oy, oz, t) {
  const u = (t * 0.09) % 1;
  dyn.rowboat(ox - 5.0 + u * 10.0, oy - 0.8 + Math.sin(t * 1.4) * 0.35, oz + 0.18, 0.0, t, [216, 86, 54]);
}

/* ============================================================================
 * TILE 6 (0, +1) — PARADOR DE CUENCA (CONVENTO DE SAN PABLO)
 * ============================================================================ */
function buildParadorSanPablo(b) {
  b.baseSlab(6.0, 1.15, [196, 186, 166], [142, 132, 114], [90, 82, 70]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [172, 180, 118], { mat: MAT_FOLIAGE, group: 5 });
  b.box(-5.2, -5.2, 0.12, 5.2, 5.2, 0.45, PIEDRA_CUENCA, { mat: MAT_STONE, group: 6 });

  const gP = b.nextGroup();
  // Claustro cuadrado renacentista del antiguo convento (actual Parador)
  b.box(-4.4, -4.4, 0.45,  4.4, -2.4, 3.85, PIEDRA_CUENCA, { mat: MAT_STONE, group: gP });
  b.box(-4.4,  2.2, 0.45,  4.4,  4.4, 3.85, PIEDRA_CUENCA, { mat: MAT_STONE, group: gP });
  b.box(-4.4, -2.4, 0.45, -2.4,  2.2, 3.85, PIEDRA_CUENCA, { mat: MAT_STONE, group: gP });
  b.box( 2.4, -2.4, 0.45,  4.4,  2.2, 3.85, PIEDRA_CUENCA, { mat: MAT_STONE, group: gP });
  b.gableRoof(-4.48, -4.48,  4.48, -2.32, 3.85, 4.75, TEJA_SERRANA, { axis: 'x', gableColor: PIEDRA_CUENCA, group: gP });
  b.gableRoof(-4.48,  2.12,  4.48,  4.48, 3.85, 4.75, TEJA_SERRANA, { axis: 'x', gableColor: PIEDRA_CUENCA, group: gP });
  b.gableRoof(-4.48, -2.48, -2.32,  2.28, 3.85, 4.65, TEJA_SERRANA, { axis: 'y', gableColor: PIEDRA_CUENCA, group: gP });
  b.gableRoof( 2.32, -2.48,  4.48,  2.28, 3.85, 4.65, TEJA_SERRANA, { axis: 'y', gableColor: PIEDRA_CUENCA, group: gP });
  // Torre campanario de la iglesia de San Pablo + patio interior con fuente y galería acristalada
  b.box(2.4, -4.2, 3.85, 4.2, -2.4, 6.75, PIEDRA_CUENCA, { mat: MAT_STONE, group: gP });
  b.pyramid(3.3, -3.3, 6.75, 7.65, 0.96, 0.96, TEJA_SERRANA, { mat: MAT_SLATE, group: gP });
  b.box(-2.2, -2.2, 0.45, 2.2, 2.0, 2.15, [148, 194, 218], { mat: MAT_GLASS, param: 0.45, group: gP });
  b.windowsOnWall('y', -4.42, -3.8, 2.0, 1.3, 3.5, 4, 2, { side: -1, winW: 0.28, winH: 0.46, seed: 71, group: gP });

  b.tree(-5.0, -5.0, 0.12, 1.02, 'cypress', 13);
  b.tree( 5.0,  5.0, 0.12, 1.02, 'cypress', 29);
  b.streetLamp(0.0, -5.0, 0.45, 1.4, true);
  b.addLight(0.0, -3.2, 4.4, 9.2, [255, 214, 140], 1.25);
}

/* ============================================================================
 * TILE 7 (-1, +1) — PUENTE DE LOS DESCALZOS & ERMITA DE LAS ANGUSTIAS
 * ============================================================================ */
function buildDescalzosCuenca(b) {
  b.baseSlab(6.0, 1.15, [142, 168, 96], [114, 128, 86], [84, 82, 70]);
  b.box(-6.0, -2.1, -0.35, 6.0, 2.1, 0.18, RIO_JUCAR, { mat: MAT_WATER, group: 251 });
  b.box(-6.0, -6.0, 0.0, 6.0, -1.95, 0.85, [138, 166, 92], { mat: MAT_FOLIAGE, group: 5 });
  b.box(-6.0,  1.95, 0.0, 6.0,  6.0, 1.35, HOZ_ROCK, { mat: MAT_STONE, group: 6 });

  const gD = b.nextGroup();
  // Puente de piedra de 2 arcos sobre el Júcar
  b.arch(0.0, -0.95, 0.12, 2.2, 1.55, 1.05, 1.48, 0.34, PIEDRA_CUENCA, { axis: 'y', atticH: 0.26, group: gD });
  b.arch(0.0,  0.95, 0.12, 2.2, 1.55, 1.05, 1.48, 0.34, PIEDRA_CUENCA, { axis: 'y', atticH: 0.26, group: gD });
  b.box(-0.92, -3.5, 1.55, 0.92, 3.2, 1.74, [192, 184, 168], { mat: MAT_STONE, group: gD });
  // Ermita de Nuestra Señora de las Angustias con espadaña y escalinata
  b.box(1.4, 2.6, 1.35, 4.8, 5.2, 3.85, CAL_CUENCA, { mat: MAT_WHITEWASH, group: gD });
  b.gableRoof(1.34, 2.54, 4.86, 5.26, 3.85, 4.65, TEJA_SERRANA, { axis: 'x', gableColor: CAL_CUENCA, group: gD });
  b.box(2.7, 2.55, 3.85, 3.5, 2.95, 5.35, PIEDRA_CUENCA, { mat: MAT_STONE, group: gD });
  b.box(2.96, 2.50, 4.45, 3.24, 3.00, 4.95, [255, 224, 144], { mat: MAT_EMISSIVE, param: 0.65, group: gD });

  for (const [tx, ty] of [[-4.0, -3.8], [-1.8, -4.2], [3.6, -3.8], [-3.8, 3.8], [-1.8, 4.2]]) {
    b.tree(tx, ty, ty < 0 ? 0.85 : 1.35, 1.08, 'park', Math.round(tx * 7 + ty * 11));
  }
  b.streetLamp(-1.0, 2.4, 1.35, 1.35, true);
  b.addLight(3.0, 3.2, 4.2, 8.4, [255, 212, 138], 1.15);
}

/* ============================================================================
 * TILE 8 (+1, +1) — CIUDAD ENCANTADA (EL TORMO ALTO & ESCULTURAS KÁRSTICAS!)
 * ============================================================================ */
function buildCiudadEncantada(b) {
  b.baseSlab(6.0, 1.15, [138, 162, 92], [116, 128, 84], [84, 82, 70]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [132, 158, 86], { mat: MAT_FOLIAGE, group: 5 });

  // Sendero de tierra serrana serpenteando entre rocas
  b.box(-4.8, -0.7, 0.12, 4.8, 0.7, 0.18, [196, 174, 136], { mat: MAT_STONE, group: 6 });

  const gK = b.nextGroup();
  // EL TORMO ALTO — Icónica roca gigante en forma de seta/copa de la Ciudad Encantada!
  b.cylinder(0.0, -2.5, 0.12, 1.05, 1.15, 0.62, 10, HOZ_DARK, { mat: MAT_STONE, group: gK });
  b.cylinder(0.0, -2.5, 1.05, 2.55, 0.62, 0.48, 10, HOZ_ROCK, { mat: MAT_STONE, group: gK });
  b.cylinder(0.0, -2.5, 2.55, 3.95, 0.54, 1.95, 10, [178, 164, 138], { mat: MAT_STONE, group: gK });
  b.cylinder(0.0, -2.5, 3.95, 5.25, 1.95, 1.42, 10, [188, 174, 146], { mat: MAT_STONE, group: gK });
  b.dome(0.0, -2.5, 5.25, 1.42, 0.45, 10, 2, [196, 184, 156], { mat: MAT_STONE, group: gK });

  // EL BARCO — Gran espolón pétreo inclinado como proa de navío
  b.box(-4.6, 1.8, 0.12, -1.6, 4.6, 2.85, HOZ_ROCK, { mat: MAT_STONE, skewX: 0.75, taper: 0.22, group: gK });
  b.box(-4.1, 2.1, 2.85, -2.0, 4.3, 4.05, [184, 170, 144], { mat: MAT_STONE, skewX: 0.55, taper: 0.35, group: gK });

  // EL PUENTE ROMANO NATURAL — Arco pétreo tallado por la erosión kárstica
  b.arch(2.8, 3.0, 0.12, 3.6, 1.45, 1.65, 2.55, 0.72, HOZ_ROCK, { axis: 'x', atticH: 0.72, group: gK });

  // Pinos laricios de la Serranía de Cuenca
  for (const [tx, ty] of [[-4.4, -3.6], [4.2, -3.8], [4.4, 0.8], [-4.5, 0.6], [0.2, 4.5]]) {
    b.tree(tx, ty, 0.12, 1.18, 'cypress', Math.round(tx * 11 + ty * 7));
  }
  b.addLight(0.0, -2.5, 4.8, 8.5, [255, 218, 146], 1.10);
}

function animateCuencaCrossTile(dyn, t, assemble) {
  if (assemble < 0.78) return;
  // Buitres leonados planeando sobre la Hoz del Huécar y las Casas Colgadas
  dyn.birdFlock(0.0, 0.0, 10.8, 8.6, t, 6, 0.35, 1.7);
}

export const CUENCA_CITY = {
  id: 'cuenca',
  name: 'Cuenca',
  short: 'CUE',
  coords: [40.07, -2.14],
  tileSize: TILE_SIZE,
  waterLevel: 0.18,
  mistBoost: 0.05,
  droneTour: [
    { target: [-1.2, -1.5, 5.2], dist: 15.2, yaw: 0.58, pitch: 0.24 },
    { target: [-11.5, -1.0, 2.6], dist: 16.5, yaw: 0.92, pitch: 0.30 },
    { target: [11.5, 0.0, 3.8], dist: 17.0, yaw: 2.15, pitch: 0.28 },
    { target: [11.5, 11.5, 3.4], dist: 16.5, yaw: 2.85, pitch: 0.32 },
  ],
  tiles: [
    { id: 'casas-colgadas-cuenca', title: 'Casas Colgadas & Puente San Pablo', col: 0, row: 0, order: 0, build: buildCasasColgadasCuenca, anim: animCasasColgadasCuenca },
    { id: 'plaza-mayor-cuenca', title: 'Plaza Mayor & Casas de Colores', col: -1, row: 0, order: 1, build: buildPlazaMayorCuenca, anim: animPlazaMayorCuenca },
    { id: 'catedral-cuenca', title: 'Catedral de Cuenca', col: 1, row: 0, order: 2, build: buildCatedralCuenca },
    { id: 'torre-mangana', title: 'Torre de Mangana', col: 0, row: -1, order: 3, build: buildTorreMangana },
    { id: 'arco-bezudo', title: 'Arco de Bezudo & Castillo', col: -1, row: -1, order: 4, build: buildArcoBezudo, anim: animArcoBezudo },
    { id: 'hoz-jucar', title: 'Hoz del Júcar & Mirador', col: 1, row: -1, order: 5, build: buildHozJucar, anim: animHozJucar },
    { id: 'parador-san-pablo', title: 'Parador Convento San Pablo', col: 0, row: 1, order: 6, build: buildParadorSanPablo },
    { id: 'puente-descalzos', title: 'Puente Descalzos & Ermita', col: -1, row: 1, order: 7, build: buildDescalzosCuenca },
    { id: 'ciudad-encantada', title: 'Ciudad Encantada (Tormo Alto)', col: 1, row: 1, order: 8, build: buildCiudadEncantada },
  ],
  animateCrossTile: animateCuencaCrossTile,
};
