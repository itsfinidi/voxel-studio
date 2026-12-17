/**
 * Voxel Studio v7.0 — Ciudad Modular #16: SALAMANCA (3×3 · La Ciudad Dorada de Villamayor)
 *
 * Distribución monumental bañada en piedra arenisca dorada de Villamayor y el Río Tormes:
 *   (-1,-1) Convento de San Esteban    | (0,-1) Universidad & La Rana       | (+1,-1) Torre Clavero & Monterrey
 *   (-1, 0) Catedral Nueva & Vieja     | (0, 0) Plaza Mayor de Salamanca    | (+1, 0) Casa Conchas & Clerecía
 *   (-1,+1) Puente Romano & Río Tormes | (0,+1) Casa Lis (Vidrieras)        | (+1,+1) Huerto Calixto y Melibea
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

const VILLAMAYOR = [234, 198, 134];
const VILLAMAYOR_DARK = [194, 152, 92];
const VILLAMAYOR_HI = [244, 214, 156];
const SLATE_DARK = [58, 66, 82];
const CASTILE_TILE = [184, 92, 58];
const TORMES_WATER = [46, 136, 154];
const COATS = [
  [198, 56, 52], [52, 114, 182], [236, 186, 54], [64, 148, 86],
  [148, 68, 128], [236, 232, 220], [218, 118, 48], [68, 76, 126],
];

/* ============================================================================
 * TILE 0 (0, 0) — PLAZA MAYOR DE SALAMANCA (BARROCO DORADO ILUMINADO!)
 * ============================================================================ */
function buildPlazaMayorSal(b) {
  b.baseSlab(6.0, 1.15, [224, 212, 188], [164, 144, 112], [104, 90, 72]);

  // Gran pavimento de losas claras de la Plaza Mayor con medallón central
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [226, 214, 190], { mat: MAT_STONE, group: 5 });
  b.box(-2.8, -2.8, 0.10, 2.8, 2.8, 0.14, [212, 198, 170], { mat: MAT_STONE, group: 5 });

  // Los 4 pabellones barrocos porticados cerrando la plaza cuadrada dorada!
  const gP = b.nextGroup();
  // Pabellón Norte (Ayuntamiento · espadaña central con reloj y campanas!)
  b.box(-5.4, 3.6, 0.12, 5.4, 5.6, 3.65, VILLAMAYOR, { mat: MAT_STONE, group: gP });
  b.gableRoof(-5.46, 3.55, 5.46, 5.66, 3.65, 4.35, SLATE_DARK, { axis: 'x', gableColor: VILLAMAYOR, group: gP });
  // Espadaña barroca del Ayuntamiento coronando el centro norte
  b.box(-1.55, 3.45, 3.65, 1.55, 4.45, 5.45, VILLAMAYOR_HI, { mat: MAT_STONE, group: gP });
  b.pyramid(0.0, 3.95, 5.45, 6.25, 1.15, 0.45, VILLAMAYOR_HI, { mat: MAT_STONE, group: gP });
  b.box(-0.34, 3.38, 4.35, 0.34, 3.50, 4.95, [255, 232, 152], { mat: MAT_EMISSIVE, param: 0.78, group: gP });

  // Pabellones Sur, Oeste y Este (con arcos de paso al centro de cada lado)
  b.box(-5.4, -5.6, 0.12, -1.1, -3.6, 3.35, VILLAMAYOR, { mat: MAT_STONE, group: gP });
  b.box( 1.1, -5.6, 0.12,  5.4, -3.6, 3.35, VILLAMAYOR, { mat: MAT_STONE, group: gP });
  b.arch(0.0, -4.6, 0.12, 2.3, 2.0, 1.65, 2.25, 0.32, VILLAMAYOR, { axis: 'x', atticH: 1.10, group: gP });
  b.gableRoof(-5.46, -5.66, 5.46, -3.55, 3.35, 4.02, SLATE_DARK, { axis: 'x', gableColor: VILLAMAYOR, group: gP });

  b.box(-5.6, -3.6, 0.12, -3.6, 3.6, 3.35, VILLAMAYOR, { mat: MAT_STONE, group: gP });
  b.box( 3.6, -3.6, 0.12,  5.6, 3.6, 3.35, VILLAMAYOR, { mat: MAT_STONE, group: gP });
  b.gableRoof(-5.66, -3.65, -3.55, 3.65, 3.35, 4.02, SLATE_DARK, { axis: 'y', gableColor: VILLAMAYOR, group: gP });
  b.gableRoof( 3.55, -3.65,  5.66, 3.65, 3.35, 4.02, SLATE_DARK, { axis: 'y', gableColor: VILLAMAYOR, group: gP });

  // Soportales con arcos de medio punto luminosos en el perímetro interior
  b.windowsOnWall('y', 3.58, -4.8, 4.8, 1.55, 3.25, 7, 2, { side: -1, winW: 0.28, winH: 0.44, seed: 13, group: gP });
  b.windowsOnWall('y', -3.58, -4.8, 4.8, 1.55, 3.05, 7, 2, { side: 1, winW: 0.28, winH: 0.44, seed: 29, group: gP });
  b.windowsOnWall('x', -3.58, -3.1, 3.1, 1.55, 3.05, 5, 2, { side: 1, winW: 0.28, winH: 0.44, seed: 47, group: gP });
  b.windowsOnWall('x',  3.58, -3.1, 3.1, 1.55, 3.05, 5, 2, { side: -1, winW: 0.28, winH: 0.44, seed: 61, group: gP });

  // Iluminación cálida de los soportales de la Plaza Mayor (el icono nocturno de Salamanca!)
  for (const [lx, ly] of [[-2.8, 3.45], [0.0, 3.45], [2.8, 3.45], [-3.45, 0.0], [3.45, 0.0], [0.0, -3.45]]) {
    b.box(lx - 0.16, ly - 0.16, 1.25, lx + 0.16, ly + 0.16, 1.55, [255, 214, 126], { mat: MAT_EMISSIVE, param: 0.85, group: gP });
  }
  b.addLight(0.0, 0.0, 3.8, 11.2, [255, 206, 118], 1.55);
  b.addLight(0.0, 3.2, 4.2, 8.8, [255, 214, 132], 1.25);
}

function animPlazaMayorSal(dyn, ox, oy, oz, t, boost, env) {
  // Estudiantes y paseantes charlando y caminando en la Plaza Mayor
  for (let i = 0; i < 8; i++) {
    const ang = t * (0.28 + (i % 3) * 0.06) * (i % 2 === 0 ? 1 : -1) + i * 0.82;
    const rad = 1.45 + (i % 3) * 0.65;
    const px = Math.cos(ang) * rad;
    const py = Math.sin(ang) * rad;
    const yaw = ang + (i % 2 === 0 ? Math.PI * 0.5 : -Math.PI * 0.5);
    dyn.pedestrian(ox + px, oy + py, oz + 0.14, yaw, t * 7.2 + i * 1.3, COATS[i % COATS.length], [48, 52, 66], [60, 44, 34], env.weather);
  }
}

/* ============================================================================
 * TILE 1 (-1, 0) — CATEDRAL NUEVA & CATEDRAL VIEJA (TORRE DEL GALLO!)
 * ============================================================================ */
function buildCatedralesSal(b) {
  b.baseSlab(6.0, 1.15, [220, 208, 184], [160, 140, 108], [100, 88, 70]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [218, 206, 184], { mat: MAT_STONE, group: 5 });

  const gC = b.nextGroup();
  // Nave monumental de la Catedral Nueva en arenisca dorada
  b.box(-3.4, -2.0, 0.12, 3.6, 2.4, 4.25, VILLAMAYOR, { mat: MAT_STONE, group: gC });
  b.box(-1.2, -3.4, 0.12, 1.8, 3.6, 4.65, VILLAMAYOR, { mat: MAT_STONE, group: gC });
  b.gableRoof(-3.45, -2.05, 3.65, 2.45, 4.25, 5.25, CASTILE_TILE, { axis: 'x', gableColor: VILLAMAYOR, group: gC });
  // Cimborrio barroco de la Catedral Nueva
  b.cylinder(0.3, 0.2, 4.65, 6.45, 1.25, 1.18, 8, VILLAMAYOR_HI, { mat: MAT_STONE, group: gC });
  b.dome(0.3, 0.2, 6.45, 1.18, 1.25, 8, 3, SLATE_DARK, { mat: MAT_SLATE, group: gC });
  b.cylinder(0.3, 0.2, 7.65, 8.45, 0.26, 0.08, 8, VILLAMAYOR_HI, { mat: MAT_STONE, group: gC });

  // Gran Torre de las Campanas (110 m — altísima en el flanco oeste!)
  b.box(-4.6, -2.4, 0.12, -2.4, -0.2, 6.65, VILLAMAYOR, { mat: MAT_STONE, group: gC });
  b.cylinder(-3.5, -1.3, 6.65, 8.35, 0.92, 0.85, 8, VILLAMAYOR_HI, { mat: MAT_STONE, group: gC });
  b.dome(-3.5, -1.3, 8.35, 0.86, 1.15, 8, 3, SLATE_DARK, { mat: MAT_SLATE, group: gC });
  b.box(-3.82, -2.45, 5.45, -3.18, -0.15, 6.25, [255, 224, 146], { mat: MAT_EMISSIVE, param: 0.62, group: gC });

  // CATEDRAL VIEJA adosada al sur (+y) con su icónica TORRE DEL GALLO cónica escamada!
  b.box(-2.4, 2.4, 0.12, 2.6, 5.0, 2.95, VILLAMAYOR_DARK, { mat: MAT_STONE, group: gC });
  b.cylinder(0.1, 3.7, 2.95, 4.45, 1.05, 1.02, 10, VILLAMAYOR_HI, { mat: MAT_STONE, group: gC });
  b.cylinder(0.1, 3.7, 4.45, 6.65, 1.08, 0.08, 10, VILLAMAYOR_DARK, { mat: MAT_STONE, group: gC });
  // Vidrieras góticas
  b.box(-2.2, -2.04, 1.45, 2.8, -1.96, 3.35, [242, 198, 92], { mat: MAT_STAINED_GLASS, param: 0.4, group: gC });

  b.addLight(-0.8, 0.0, 6.2, 11.0, [255, 212, 134], 1.48);
  b.addLight(-3.5, -1.3, 7.6, 8.5, [255, 220, 146], 1.22);
}

/* ============================================================================
 * TILE 2 (+1, 0) — CASA DE LAS CONCHAS & LA CLERECÍA
 * ============================================================================ */
function buildCasaConchas(b) {
  b.baseSlab(6.0, 1.15, [222, 210, 186], [160, 142, 110], [100, 88, 70]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [218, 206, 184], { mat: MAT_STONE, group: 5 });

  // Calle de la Compañía separando la Casa de las Conchas y las torres de La Clerecía
  b.roadSegment(-0.85, -5.95, 0.85, 5.95, 'y', { z: 0.12 });

  // CASA DE LAS CONCHAS (oeste: fachada con retícula tridimensional de conchas doradas!)
  const gK = b.nextGroup();
  b.box(-5.4, -4.4, 0.12, -1.1, 4.4, 3.55, VILLAMAYOR, { mat: MAT_STONE, group: gK });
  b.gableRoof(-5.46, -4.46, -1.04, 4.46, 3.55, 4.35, CASTILE_TILE, { axis: 'y', gableColor: VILLAMAYOR, group: gK });
  // Patrón en relieve de 24 conchas escultóricas sobre la fachada este (-1.1)
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 6; col++) {
      const cy = -3.6 + col * 1.44 + (row % 2) * 0.42;
      const cz = 0.72 + row * 0.72;
      b.box(-1.12, cy - 0.16, cz - 0.14, -0.96, cy + 0.16, cz + 0.14, VILLAMAYOR_HI, { mat: MAT_STONE, group: gK });
    }
  }

  // LA CLERECÍA (este: fachada barroca + DOS TORRES GEMELAS altísimas!)
  const gCl = b.nextGroup();
  b.box(1.1, -4.4, 0.12, 5.4, 4.4, 4.25, VILLAMAYOR, { mat: MAT_STONE, group: gCl });
  b.gableRoof(1.05, -4.45, 5.45, 4.45, 4.25, 5.15, CASTILE_TILE, { axis: 'y', gableColor: VILLAMAYOR, group: gCl });
  for (const ty of [-2.4, 2.4]) {
    b.box(1.15, ty - 0.95, 4.25, 2.85, ty + 0.95, 7.25, VILLAMAYOR_HI, { mat: MAT_STONE, group: gCl });
    b.dome(2.0, ty, 7.25, 0.88, 1.05, 8, 3, SLATE_DARK, { mat: MAT_SLATE, group: gCl });
    b.box(1.08, ty - 0.34, 6.05, 2.92, ty + 0.34, 6.85, [255, 224, 146], { mat: MAT_EMISSIVE, param: 0.65, group: gCl });
  }
  b.streetLamp(-0.95, -2.5, 0.12, 1.4, true);
  b.streetLamp( 0.95,  2.5, 0.12, 1.4, true);
  b.addLight(0.0, 0.0, 5.2, 9.6, [255, 212, 138], 1.32);
}

/* ============================================================================
 * TILE 3 (0, -1) — UNIVERSIDAD DE SALAMANCA (FACHADA PLATERESCA & LA RANA!)
 * ============================================================================ */
function buildUniversidadSal(b) {
  b.baseSlab(6.0, 1.15, [222, 210, 186], [158, 140, 108], [98, 86, 70]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [220, 208, 184], { mat: MAT_STONE, group: 5 });

  const gU = b.nextGroup();
  // Escuelas Mayores con la célebre Fachada Plateresca esculpida en oro
  b.box(-4.8, 0.8, 0.12, 4.8, 5.2, 4.25, VILLAMAYOR, { mat: MAT_STONE, group: gU });
  b.gableRoof(-4.88, 0.72, 4.88, 5.28, 4.25, 5.15, CASTILE_TILE, { axis: 'x', gableColor: VILLAMAYOR, group: gU });
  // Retablo plateresco central en triple cuerpo + crestería
  b.box(-1.75, 0.45, 0.12, 1.75, 0.92, 5.55, VILLAMAYOR_HI, { mat: MAT_STONE, group: gU });
  b.box(-1.95, 0.42, 2.05, 1.95, 0.96, 2.25, VILLAMAYOR_DARK, { mat: MAT_STONE, group: gU });
  b.box(-1.95, 0.42, 3.65, 1.95, 0.96, 3.85, VILLAMAYOR_DARK, { mat: MAT_STONE, group: gU });
  // Easter egg: ¡la famosa RANA verde sobre la calavera en la pilastra derecha!
  b.box(1.22, 0.36, 2.48, 1.48, 0.50, 2.72, [242, 236, 220], { mat: MAT_STONE, group: gU });
  b.box(1.26, 0.34, 2.72, 1.44, 0.48, 2.86, [74, 178, 72], { mat: MAT_ACTOR, group: gU });

  // Estatua de Fray Luis de León en el Patio de Escuelas
  b.box(-0.55, -2.55, 0.12, 0.55, -1.45, 1.25, VILLAMAYOR_DARK, { mat: MAT_STONE, group: 7 });
  b.cylinder(0.0, -2.0, 1.25, 2.35, 0.24, 0.18, 8, [72, 78, 74], { mat: MAT_METAL, group: 7 });

  b.tree(-4.2, -3.4, 0.12, 0.95, 'park', 11);
  b.tree( 4.2, -3.4, 0.12, 0.95, 'park', 27);
  b.streetLamp(-2.2, -1.2, 0.12, 1.4, true);
  b.streetLamp( 2.2, -1.2, 0.12, 1.4, true);
  b.addLight(0.0, -0.4, 4.0, 9.0, [255, 216, 138], 1.32);
}

/* ============================================================================
 * TILE 4 (-1, +1) — PUENTE ROMANO & RÍO TORMES
 * ============================================================================ */
function buildPuenteRomanoSal(b) {
  b.baseSlab(6.0, 1.15, [138, 168, 94], [116, 128, 88], [84, 82, 70]);

  // Río Tormes ancho y navegable (y: -2.6..+3.2, z = 0.18)
  b.box(-6.0, -2.6, -0.35, 6.0, 3.2, 0.18, TORMES_WATER, { mat: MAT_WATER, group: 251 });
  b.box(-6.0, -6.0, 0.0, 6.0, -2.6, 0.55, [134, 168, 92], { mat: MAT_FOLIAGE, group: 5 });
  b.box(-6.0,  3.2, 0.0, 6.0,  6.0, 0.58, [138, 172, 96], { mat: MAT_FOLIAGE, group: 6 });

  // PUENTE ROMANO DE SALAMANCA (arcos de medio punto de piedra dorada y tajamares)
  const gB = b.nextGroup();
  for (const py of [-1.6, 0.0, 1.6]) {
    b.arch(-0.4, py, -0.1, 1.65, 1.55, 0.85, 1.42, 0.30, VILLAMAYOR, { axis: 'y', group: gB });
  }
  b.box(-1.25, -3.2, 1.48, 0.45, 3.8, 1.72, VILLAMAYOR_DARK, { mat: MAT_STONE, group: gB });
  // Verraco vetón de piedra junto a la entrada del puente!
  b.box(1.3, -3.5, 0.55, 2.3, -2.9, 1.25, [168, 162, 152], { mat: MAT_STONE, group: 7 });

  for (const [tx, ty] of [[-4.2, -4.4], [3.6, -4.4], [-4.2, 4.6], [3.6, 4.6]]) {
    b.tree(tx, ty, 0.55, 1.05, 'autumn', Math.round(tx * 7 + ty * 3));
  }
  b.streetLamp(-1.2, -2.6, 1.72, 1.2, true);
  b.streetLamp( 0.4,  2.6, 1.72, 1.2, true);
  b.addLight(-0.4, 0.0, 3.0, 8.2, [255, 214, 138], 1.15);
}

/* ============================================================================
 * TILE 5 (0, +1) — CASA LIS (PALACETE MODERNISTA DE VIDRIERAS ART NOUVEAU!)
 * ============================================================================ */
function buildCasaLis(b) {
  b.baseSlab(6.0, 1.15, [144, 168, 96], [122, 132, 92], [86, 84, 72]);

  // Río Tormes + muralla medieval de Salamanca sobre la que se asienta Casa Lis!
  b.box(-6.0,  0.4, -0.35, 6.0, 6.0, 0.18, TORMES_WATER, { mat: MAT_WATER, group: 251 });
  b.box(-6.0, -6.0, 0.0, 6.0, 0.4, 2.25, VILLAMAYOR_DARK, { mat: MAT_STONE, group: 5 });

  // PALACETE MODERNISTA DE CASA LIS (hierro forjado + fachadas de vidrieras multicolor!)
  const gL = b.nextGroup();
  b.box(-3.6, -3.6, 2.25, 3.6, 0.25, 5.15, [56, 78, 86], { mat: MAT_METAL, group: gL });
  // Gran galería sur de vidrieras Art Nouveau brillando sobre el río!
  b.box(-3.3, 0.22, 2.55, 3.3, 0.34, 4.85, [92, 198, 224], { mat: MAT_STAINED_GLASS, param: 0.62, group: gL });
  b.box(-3.65, -3.2, 2.55, -3.55, 0.0, 4.85, [224, 152, 88], { mat: MAT_STAINED_GLASS, param: 0.25, group: gL });
  b.box( 3.55, -3.2, 2.55,  3.65, 0.0, 4.85, [224, 152, 88], { mat: MAT_STAINED_GLASS, param: 0.85, group: gL });
  // Lucernario piramidal de vidriera multicolor coronando el patio interior!
  b.pyramid(0.0, -1.7, 5.15, 6.65, 2.85, 1.65, [118, 212, 232], { mat: MAT_STAINED_GLASS, param: 0.5, group: gL });

  b.tree(-4.8, -4.5, 2.25, 0.95, 'cypress', 19);
  b.tree( 4.8, -4.5, 2.25, 0.95, 'autumn', 33);
  b.addLight(0.0, 0.4, 4.6, 9.4, [168, 228, 255], 1.38);
  b.addLight(0.0, -1.7, 5.8, 7.6, [255, 206, 138], 1.12);
}

/* ============================================================================
 * TILE 6 (+1, +1) — HUERTO DE CALIXTO Y MELIBEA
 * ============================================================================ */
function buildHuertoCalixto(b) {
  b.baseSlab(6.0, 1.15, [132, 168, 92], [110, 128, 86], [82, 82, 70]);
  b.box(-6.0, 0.4, -0.35, 6.0, 6.0, 0.18, TORMES_WATER, { mat: MAT_WATER, group: 251 });
  b.box(-6.0, -6.0, 0.0, 6.0, 0.4, 1.65, VILLAMAYOR_DARK, { mat: MAT_STONE, group: 5 });
  b.box(-5.6, -5.6, 1.65, 5.6, 0.1, 1.80, [118, 164, 84], { mat: MAT_FOLIAGE, group: 5 });

  // Pozo romántico + pérgola de flores + sendero empedrado
  b.box(-0.7, -5.4, 1.78, 0.7, -0.2, 1.86, [224, 212, 188], { mat: MAT_STONE, group: 6 });
  b.cylinder(0.0, -2.8, 1.80, 2.55, 0.65, 0.65, 10, VILLAMAYOR, { mat: MAT_STONE, group: 7 });
  b.box(-0.75, -2.9, 2.55, -0.62, -2.7, 3.65, [72, 72, 76], { mat: MAT_METAL, group: 7 });
  b.box( 0.62, -2.9, 2.55,  0.75, -2.7, 3.65, [72, 72, 76], { mat: MAT_METAL, group: 7 });
  b.box(-0.75, -2.9, 3.58,  0.75, -2.7, 3.72, [72, 72, 76], { mat: MAT_METAL, group: 7 });

  for (const [tx, ty, v] of [[-4.0, -4.2, 'cypress'], [-3.8, -1.2, 'park'], [3.8, -4.0, 'autumn'], [3.8, -1.2, 'cypress']]) {
    b.tree(tx, ty, 1.78, 1.02, v, Math.round(tx * 7 + ty * 3));
  }
  b.bench(-2.0, -2.8, 1.80, 'y');
  b.bench( 2.0, -2.8, 1.80, 'y');
  b.streetLamp(0.0, -0.6, 1.80, 1.4, true);
}

/* ============================================================================
 * TILE 7 (-1, -1) — CONVENTO DE SAN ESTEBAN
 * ============================================================================ */
function buildSanEsteban(b) {
  b.baseSlab(6.0, 1.15, [220, 208, 184], [158, 140, 108], [98, 86, 70]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [218, 206, 184], { mat: MAT_STONE, group: 5 });

  const gS = b.nextGroup();
  // Gran arco triunfal plateresco de San Esteban + nave gótica
  b.box(-3.6, -1.4, 0.12, 3.8, 4.6, 4.45, VILLAMAYOR, { mat: MAT_STONE, group: gS });
  b.gableRoof(-3.65, -1.45, 3.85, 4.65, 4.45, 5.55, CASTILE_TILE, { axis: 'y', gableColor: VILLAMAYOR, group: gS });
  b.arch(0.1, -1.6, 0.12, 3.6, 0.95, 3.65, 4.85, 0.55, VILLAMAYOR_HI, { axis: 'x', atticH: 0.72, group: gS });
  // Claustro de los Reyes al este
  b.box(-4.6, -4.8, 0.12, -2.2, -2.0, 2.35, VILLAMAYOR_DARK, { mat: MAT_STONE, group: gS });
  b.tree( 3.6, -3.6, 0.12, 0.98, 'cypress', 9);
  b.streetLamp(-1.8, -3.8, 0.12, 1.4, true);
  b.streetLamp( 1.8, -3.8, 0.12, 1.4, true);
  b.addLight(0.1, -2.2, 3.8, 8.6, [255, 212, 136], 1.22);
}

/* ============================================================================
 * TILE 8 (+1, -1) — TORRE DEL CLAVERO & PALACIO DE MONTERREY
 * ============================================================================ */
function buildTorreClavero(b) {
  b.baseSlab(6.0, 1.15, [220, 208, 184], [158, 140, 108], [98, 86, 70]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [218, 206, 184], { mat: MAT_STONE, group: 5 });

  const gT = b.nextGroup();
  // TORRE DEL CLAVERO (base cuadrada + cuerpo octogonal con garitones volados!)
  b.box(-3.6, -1.8, 0.12, -0.6, 1.2, 3.45, VILLAMAYOR, { mat: MAT_STONE, group: gT });
  b.cylinder(-2.1, -0.3, 3.45, 7.65, 1.48, 1.42, 8, VILLAMAYOR_HI, { mat: MAT_STONE, group: gT });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const gx = -2.1 + Math.cos(a) * 1.56;
    const gy = -0.3 + Math.sin(a) * 1.56;
    b.cylinder(gx, gy, 5.45, 7.85, 0.24, 0.24, 6, VILLAMAYOR_DARK, { mat: MAT_STONE, group: gT });
  }
  // Palacio de Monterrey con torres esquinadas + crestería calada
  b.box(0.8, -3.8, 0.12, 4.9, 3.8, 3.25, VILLAMAYOR, { mat: MAT_STONE, group: gT });
  b.box(0.8, 2.2, 3.25, 2.4, 3.8, 5.15, VILLAMAYOR_HI, { mat: MAT_STONE, group: gT });
  b.box(3.3, -3.8, 3.25, 4.9, -2.2, 5.15, VILLAMAYOR_HI, { mat: MAT_STONE, group: gT });
  b.windowsOnWall('x', 0.78, -3.2, 3.2, 0.9, 2.8, 4, 2, { side: -1, winW: 0.26, winH: 0.44, seed: 73, group: gT });

  b.tree(-4.2, 3.8, 0.12, 0.96, 'autumn', 17);
  b.streetLamp(-2.1, -3.4, 0.12, 1.4, true);
  b.addLight(-2.1, -0.3, 5.8, 8.8, [255, 214, 136], 1.22);
}

function animateSalamancaCrossTile(dyn, t, assemble) {
  if (assemble < 0.78) return;
  // Cigüeñas sobrevolando las catedrales y el Tormes
  dyn.birdFlock(-4.0, 2.0, 10.6, 8.4, t, 5, 0.34, 3.3);
  const rx = -15.5 + ((t * 0.045) % 1) * 31.0;
  dyn.rowboat(rx, 13.0, 0.17, 0, t, [168, 92, 52]);
}

export const SALAMANCA_CITY = {
  id: 'salamanca',
  name: 'Salamanca',
  short: 'SAL',
  coords: [40.97, -5.66],
  tileSize: TILE_SIZE,
  waterLevel: 0.18,
  mistBoost: 0.02,
  droneTour: [
    { target: [0.0, 0.0, 3.0], dist: 15.8, yaw: 0.52, pitch: 0.28 },
    { target: [-12.0, 0.0, 4.8], dist: 18.2, yaw: 1.35, pitch: 0.26 },
    { target: [0.0, 12.0, 3.6], dist: 16.5, yaw: 2.35, pitch: 0.28 },
    { target: [12.0, 0.0, 4.4], dist: 17.5, yaw: -0.45, pitch: 0.28 },
  ],
  tiles: [
    { id: 'plaza-mayor-sal', title: 'Plaza Mayor de Salamanca', col: 0, row: 0, order: 0, build: buildPlazaMayorSal, anim: animPlazaMayorSal },
    { id: 'catedrales-sal', title: 'Catedral Nueva & Vieja', col: -1, row: 0, order: 1, build: buildCatedralesSal },
    { id: 'casa-conchas', title: 'Casa Conchas & Clerecía', col: 1, row: 0, order: 2, build: buildCasaConchas },
    { id: 'universidad-sal', title: 'Universidad & La Rana', col: 0, row: -1, order: 3, build: buildUniversidadSal },
    { id: 'puente-romano-sal', title: 'Puente Romano & Tormes', col: -1, row: 1, order: 4, build: buildPuenteRomanoSal },
    { id: 'casa-lis', title: 'Casa Lis (Vidrieras)', col: 0, row: 1, order: 5, build: buildCasaLis },
    { id: 'huerto-calixto', title: 'Huerto Calixto y Melibea', col: 1, row: 1, order: 6, build: buildHuertoCalixto },
    { id: 'convento-san-esteban', title: 'Convento San Esteban', col: -1, row: -1, order: 7, build: buildSanEsteban },
    { id: 'torre-clavero', title: 'Torre Clavero & Monterrey', col: 1, row: -1, order: 8, build: buildTorreClavero },
  ],
  animateCrossTile: animateSalamancaCrossTile,
};
