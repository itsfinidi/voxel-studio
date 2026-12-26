/**
 * Voxel Studio v10.0 — Ciudad Modular #23: LEÓN (3×3 · Catedral Vidrieras, Casa Botines Gaudí, San Marcos & MUSAC)
 *
 * Distribución escénica en el Camino de Santiago leonés:
 *   (-1,-1) Basílica de San Isidoro    | (0,-1) Muralla Romana & Cubos      | (+1,-1) Palacio de los Guzmanes
 *   (-1, 0) Casa Botines (Gaudí)       | (0, 0) Catedral «Pulchra Leonina» | (+1, 0) Plaza Mayor de León
 *   (-1,+1) Hostal San Marcos & Río    | (0,+1) Barrio Húmedo & Grano       | (+1,+1) MUSAC (Vidriera Moderna)
 */

import {
  MAT_ACTOR,
  MAT_AZULEJO,
  MAT_BRICK,
  MAT_CURTAIN_GLASS,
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

const PIEDRA_LEON = [224, 202, 162];
const PIEDRA_DOR = [208, 182, 138];
const PIZARRA_GAUDI = [56, 66, 84];
const TEJA_MESETA = [184, 88, 54];
const BERNESGA = [46, 138, 162];
const COATS = [
  [216, 68, 56], [52, 126, 188], [238, 184, 58], [64, 152, 88],
  [234, 232, 224], [198, 92, 132], [224, 124, 52], [74, 88, 146],
];

/* ============================================================================
 * TILE 0 (0, 0) — CATEDRAL DE LEÓN ("PULCHRA LEONINA" · 1.800 m² DE VIDRIERAS!)
 * ============================================================================ */
function buildCatedralLeon(b) {
  b.baseSlab(6.0, 1.15, [216, 206, 186], [152, 140, 120], [94, 84, 72]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [214, 204, 186], { mat: MAT_STONE, group: 5 });

  const gC = b.nextGroup();
  // Cuerpo gótico luminoso con enormes muros de vidriera multicolor!
  b.box(-3.6, -2.4, 0.12, 4.4, 2.4, 4.65, PIEDRA_LEON, { mat: MAT_STONE, group: gC });
  b.gableRoof(-3.66, -2.46, 4.46, 2.46, 4.65, 5.95, PIZARRA_GAUDI, { axis: 'x', gableColor: PIEDRA_LEON, group: gC });
  b.box(-0.6, -3.9, 0.12, 1.8, 3.9, 4.45, PIEDRA_LEON, { mat: MAT_STONE, group: gC });
  b.gableRoof(-0.66, -3.96, 1.86, 3.96, 4.45, 5.65, PIZARRA_GAUDI, { axis: 'y', gableColor: PIEDRA_LEON, group: gC });

  // GRANDES VIDRIERAS MULTICOLORES GÓTICAS EN TODO EL PERÍMETRO (se encienden mágicas al anochecer!)
  b.box(-2.4, -2.46, 1.65, 3.6, -2.35, 4.25, [238, 188, 92], { mat: MAT_STAINED_GLASS, param: 0.72, group: gC });
  b.box(-2.4,  2.35, 1.65, 3.6,  2.46, 4.25, [238, 188, 92], { mat: MAT_STAINED_GLASS, param: 0.54, group: gC });
  b.box(-3.82, -1.15, 2.85, -3.52, 1.15, 4.95, [242, 192, 96], { mat: MAT_STAINED_GLASS, param: 0.85, group: gC });
  b.box(-0.35, -3.96, 2.05, 1.55, -3.84, 4.15, [242, 192, 96], { mat: MAT_STAINED_GLASS, param: 0.62, group: gC });
  b.box(-0.35,  3.84, 2.05, 1.55,  3.96, 4.15, [242, 192, 96], { mat: MAT_STAINED_GLASS, param: 0.44, group: gC });

  // Dos altísimas torres góticas desiguales (Torre de las Campanas + Torre del Reloj!) con agujas caladas
  b.box(-4.2, -3.15, 0.12, -2.6, -1.55, 6.85, PIEDRA_LEON, { mat: MAT_STONE, group: gC });
  b.pyramid(-3.4, -2.35, 6.85, 9.55, 0.76, 0.76, [232, 212, 172], { mat: MAT_STONE, group: gC });
  b.box(-4.2,  1.55, 0.12, -2.6,  3.15, 7.25, PIEDRA_LEON, { mat: MAT_STONE, group: gC });
  b.pyramid(-3.4,  2.35, 7.25, 10.15, 0.78, 0.78, [232, 212, 172], { mat: MAT_STONE, group: gC });
  // Triple pórtico occidental + arbotantes laterales
  b.arch(-3.85, 0.0, 0.12, 2.2, 0.72, 1.65, 2.45, 0.34, PIEDRA_LEON, { axis: 'y', atticH: 0.38, group: gC });
  for (const cx of [-1.8, 0.6, 2.8]) {
    b.beam([cx, -3.1, 1.8], [cx, -2.4, 4.1], 0.14, PIEDRA_DOR, { mat: MAT_STONE, group: gC });
    b.beam([cx,  3.1, 1.8], [cx,  2.4, 4.1], 0.14, PIEDRA_DOR, { mat: MAT_STONE, group: gC });
  }
  b.streetLamp(-5.0, -3.2, 0.12, 1.45, true);
  b.streetLamp(-5.0,  3.2, 0.12, 1.45, true);
  b.addLight(-3.8, 0.0, 5.2, 12.0, [255, 214, 134], 1.55);
  b.addLight( 0.6, 0.0, 4.4, 10.5, [255, 198, 120], 1.32);
}

function animCatedralLeon(dyn, ox, oy, oz, t, boost, env) {
  // Peregrinos del Camino de Santiago llegando a la Plaza de Regla
  for (let i = 0; i < 3; i++) {
    const u = (t * 0.07 + i * 0.33) % 1;
    dyn.pilgrim(ox - 5.1, oy - 4.2 + u * 8.4, oz + 0.12, Math.PI * 0.5, t * 6.5 + i, COATS[i + 1], env.weather);
  }
}

/* ============================================================================
 * TILE 1 (-1, 0) — CASA BOTINES DE ANTONI GAUDÍ (CASTILLO NEOGÓTICO DE PIZARRA!)
 * ============================================================================ */
function buildCasaBotines(b) {
  b.baseSlab(6.0, 1.15, [212, 204, 188], [148, 140, 124], [92, 86, 76]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [210, 202, 186], { mat: MAT_STONE, group: 5 });

  const gB = b.nextGroup();
  // Cuerpo trapezoidal de sillería rústica gris-dorada + cubierta empinada de pizarra negra
  b.box(-3.6, -2.8, 0.12, 3.6, 2.8, 4.65, [188, 182, 168], { mat: MAT_STONE, group: gB });
  b.gableRoof(-3.68, -2.88, 3.68, 2.88, 4.65, 6.25, PIZARRA_GAUDI, { axis: 'x', gableColor: [188, 182, 168], group: gB });
  // 4 icónicos torreones circulares en las esquinas coronados por chapiteles cónicos de pizarra!
  for (const [tx, ty] of [[-3.65, -2.85], [3.65, -2.85], [-3.65, 2.85], [3.65, 2.85]]) {
    b.cylinder(tx, ty, 0.12, 5.25, 0.78, 0.74, 12, [196, 190, 176], { mat: MAT_STONE, group: gB });
    b.cylinder(tx, ty, 5.25, 8.15, 0.84, 0.05, 12, PIZARRA_GAUDI, { mat: MAT_SLATE, group: gB });
  }
  b.windowsOnWall('y', -2.82, -2.8, 2.8, 1.0, 4.2, 4, 3, { side: -1, winW: 0.28, winH: 0.48, seed: 18, group: gB });
  b.windowsOnWall('y',  2.82, -2.8, 2.8, 1.0, 4.2, 4, 3, { side:  1, winW: 0.28, winH: 0.48, seed: 34, group: gB });

  b.bench(0.0, -4.4, 0.12, 'x');
  b.tree(-4.8, -4.6, 0.12, 0.94, 'park', 7);
  b.tree( 4.8, -4.6, 0.12, 0.94, 'park', 21);
  b.streetLamp(-2.2, -4.5, 0.12, 1.45, true);
  b.streetLamp( 2.2, -4.5, 0.12, 1.45, true);
  b.addLight(0.0, -3.6, 4.6, 9.6, [255, 218, 146], 1.32);
}

/* ============================================================================
 * TILE 2 (+1, 0) — PLAZA MAYOR DE LEÓN (PORTICADA & MERCADO)
 * ============================================================================ */
function buildPlazaMayorLeon(b) {
  b.baseSlab(6.0, 1.15, [216, 206, 186], [150, 138, 120], [94, 84, 72]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [214, 204, 184], { mat: MAT_STONE, group: 5 });

  const gP = b.nextGroup();
  // Consistorio Viejo con dos torres con chapitel de pizarra al oeste (-x)
  b.box(-5.2, -3.8, 0.12, -3.1, 3.8, 3.75, PIEDRA_LEON, { mat: MAT_STONE, group: gP });
  b.pyramid(-4.15, -3.2, 3.75, 5.55, 0.95, 0.85, PIZARRA_GAUDI, { mat: MAT_SLATE, group: gP });
  b.pyramid(-4.15,  3.2, 3.75, 5.55, 0.95, 0.85, PIZARRA_GAUDI, { mat: MAT_SLATE, group: gP });
  // Soportales porticados de casas tradicionales leonesas en el borde norte y sur
  b.box(-2.8, -5.3, 1.35, 5.2, -3.3, 3.65, [224, 178, 112], { mat: MAT_PLASTER, group: gP });
  b.colonnade(-2.4, -3.45, 4.8, -3.45, 0.12, 1.35, 7, PIEDRA_LEON, { colW: 0.16, group: gP });
  b.gableRoof(-2.86, -5.36, 5.26, -3.24, 3.65, 4.35, TEJA_MESETA, { axis: 'x', gableColor: [224, 178, 112], group: gP });
  b.windowsOnWall('y', -3.28, -2.4, 4.8, 1.75, 3.35, 5, 2, { side: 1, winW: 0.26, winH: 0.42, seed: 63, group: gP });

  b.marketStall(0.6, 0.2, 0.12, [216, 68, 56]);
  b.marketStall(2.8, 0.2, 0.12, [238, 184, 58]);
  b.marketStall(1.7, 2.4, 0.12, [58, 134, 198]);
  b.streetLamp(-1.4, 1.2, 0.12, 1.45, true);
  b.streetLamp( 3.8, 3.4, 0.12, 1.45, true);
  b.addLight(0.8, 0.4, 3.8, 9.2, [255, 214, 140], 1.24);
}

/* ============================================================================
 * TILE 3 (0, -1) — MURALLA ROMANA DE LEÓN (CUBOS MEDIEVALES)
 * ============================================================================ */
function buildMurallaLeon(b) {
  b.baseSlab(6.0, 1.15, [156, 172, 102], [126, 136, 88], [88, 84, 72]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [148, 168, 96], { mat: MAT_FOLIAGE, group: 5 });
  b.roadSegment(-5.95, 2.4, 5.95, 4.6, 'x');

  const gM = b.nextGroup();
  b.box(-5.95, -1.35, 0.12, 5.95, 0.55, 3.45, PIEDRA_DOR, { mat: MAT_STONE, group: gM });
  // 4 cubos cilíndricos romanos característicos de la muralla de Legio VII Gemina
  for (const cx of [-4.2, -1.4, 1.4, 4.2]) {
    b.cylinder(cx, 0.65, 0.12, 4.05, 1.05, 1.02, 12, PIEDRA_LEON, { mat: MAT_STONE, group: gM });
  }
  for (const [tx, ty] of [[-4.2, -3.6], [0.0, -3.8], [4.2, -3.6]]) {
    b.tree(tx, ty, 0.12, 1.08, 'park', Math.round(tx * 7 + 15));
  }
  b.streetLamp(-2.8, 2.0, 0.12, 1.4, true);
  b.streetLamp( 2.8, 2.0, 0.12, 1.4, true);
  b.addLight(0.0, 1.4, 4.0, 9.0, [255, 214, 138], 1.18);
}

function animMurallaLeon(dyn, ox, oy, oz, t, boost, env) {
  const u = (t * 0.15) % 1;
  dyn.vehicle(ox - 5.2 + u * 10.4, oy + 3.5, oz + 0.04, 0.0, 'taxi', env);
}

/* ============================================================================
 * TILE 4 (-1, -1) — BASÍLICA DE SAN ISIDORO (PANTEÓN DE REYES)
 * ============================================================================ */
function buildSanIsidoro(b) {
  b.baseSlab(6.0, 1.15, [214, 204, 184], [150, 138, 120], [94, 84, 72]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [212, 202, 182], { mat: MAT_STONE, group: 5 });

  const gI = b.nextGroup();
  b.box(-4.2, -2.2, 0.12, 3.8, 2.2, 3.65, PIEDRA_DOR, { mat: MAT_STONE, group: gI });
  b.gableRoof(-4.26, -2.26, 3.86, 2.26, 3.65, 4.75, TEJA_MESETA, { axis: 'x', gableColor: PIEDRA_DOR, group: gI });
  // Torre del Gallo románica cuadrada
  b.box(-4.2, -1.8, 3.65, -2.2, 0.2, 6.85, PIEDRA_LEON, { mat: MAT_STONE, group: gI });
  b.pyramid(-3.2, -0.8, 6.85, 8.05, 1.06, 1.06, TEJA_MESETA, { mat: MAT_SLATE, group: gI });
  b.arch(0.2, 2.22, 0.12, 1.85, 0.55, 1.45, 2.05, 0.30, PIEDRA_LEON, { axis: 'x', atticH: 0.32, group: gI });

  b.tree(4.4, -3.8, 0.12, 1.02, 'cypress', 9);
  b.tree(-4.4, 4.0, 0.12, 1.02, 'park', 23);
  b.streetLamp(0.2, 3.6, 0.12, 1.4, true);
  b.addLight(-1.0, 0.8, 4.8, 9.2, [255, 214, 140], 1.24);
}

/* ============================================================================
 * TILE 5 (+1, -1) — PALACIO DE LOS GUZMANES (RENACIMIENTO LEONÉS)
 * ============================================================================ */
function buildPalacioGuzmanes(b) {
  b.baseSlab(6.0, 1.15, [214, 204, 184], [150, 138, 120], [94, 84, 72]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [212, 202, 182], { mat: MAT_STONE, group: 5 });

  const gG = b.nextGroup();
  b.box(-4.4, -4.0, 0.12, 4.4, 4.0, 3.45, PIEDRA_LEON, { mat: MAT_STONE, group: gG });
  // 4 torres esquineras renacentistas ligeramente sobresalientes
  for (const [tx, ty] of [[-4.0, -3.6], [4.0, -3.6], [-4.0, 3.6], [4.0, 3.6]]) {
    b.box(tx - 0.95, ty - 0.95, 3.45, tx + 0.95, ty + 0.95, 4.55, PIEDRA_DOR, { mat: MAT_STONE, group: gG });
    b.pyramid(tx, ty, 4.55, 5.35, 1.02, 1.02, TEJA_MESETA, { mat: MAT_SLATE, group: gG });
  }
  b.windowsOnWall('y', -4.02, -3.2, 3.2, 1.0, 3.1, 5, 2, { side: -1, winW: 0.28, winH: 0.44, seed: 41, group: gG });
  b.streetLamp(0.0, -4.9, 0.12, 1.4, true);
  b.addLight(0.0, -3.2, 4.0, 8.8, [255, 214, 140], 1.20);
}

/* ============================================================================
 * TILE 6 (-1, +1) — HOSTAL DE SAN MARCOS (PARADOR PLATERESCO & RÍO BERNESGA)
 * ============================================================================ */
function buildSanMarcos(b) {
  b.baseSlab(6.0, 1.15, [196, 188, 168], [140, 132, 114], [88, 82, 70]);
  b.box(-6.0, 2.2, -0.35, 6.0, 6.0, 0.18, BERNESGA, { mat: MAT_WATER, group: 251 });
  b.box(-6.0, -6.0, 0.0, 6.0, 2.35, 0.55, [214, 204, 184], { mat: MAT_STONE, group: 5 });

  const gS = b.nextGroup();
  // Larga fachada plateresca dorada + iglesia y puente de piedra sobre el río Bernesga!
  b.box(-5.2, -4.4, 0.55, 5.2, -1.2, 4.15, PIEDRA_LEON, { mat: MAT_STONE, group: gS });
  b.gableRoof(-5.26, -4.46, 5.26, -1.14, 4.15, 4.95, TEJA_MESETA, { axis: 'x', gableColor: PIEDRA_LEON, group: gS });
  // Peineta barroca central sobre el portal
  b.box(-1.35, -1.35, 4.15, 1.35, -1.05, 5.65, [232, 214, 176], { mat: MAT_STONE, group: gS });
  b.windowsOnWall('y', -1.18, -4.6, 4.6, 1.35, 3.75, 7, 2, { side: 1, winW: 0.28, winH: 0.48, seed: 77, group: gS });
  // Puente de San Marcos cruzando el Bernesga
  b.arch(-2.8, 4.1, 0.12, 3.6, 1.65, 1.05, 1.55, 0.44, PIEDRA_DOR, { axis: 'y', atticH: 0.25, group: gS });

  b.tree(3.8, 0.8, 0.55, 1.02, 'park', 15);
  b.streetLamp(0.0, 0.6, 0.55, 1.4, true);
  b.addLight(0.0, -1.0, 4.4, 10.2, [255, 214, 138], 1.32);
}

/* ============================================================================
 * TILE 7 (0, +1) — BARRIO HÚMEDO & PLAZA DEL GRANO (EMPEDRADO & TAPAS!)
 * ============================================================================ */
function buildBarrioHumedo(b) {
  b.baseSlab(6.0, 1.15, [202, 192, 174], [146, 136, 120], [92, 84, 72]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [196, 186, 170], { mat: MAT_STONE, group: 5 });

  const gH = b.nextGroup();
  // Fuente histórica central de los Dos Niños en la Plaza del Grano + iglesia del Mercado
  b.cylinder(0.0, 0.0, 0.12, 0.55, 1.35, 1.35, 10, PIEDRA_DOR, { mat: MAT_STONE, group: gH });
  b.cylinder(0.0, 0.0, 0.12, 0.46, 1.08, 1.08, 10, BERNESGA, { mat: MAT_WATER, group: 251 });
  b.box(-4.8, -5.2, 0.12, 4.8, -2.8, 3.65, [218, 136, 86], { mat: MAT_PLASTER, group: gH });
  b.gableRoof(-4.86, -5.26, 4.86, -2.74, 3.65, 4.45, TEJA_MESETA, { axis: 'x', gableColor: [218, 136, 86], group: gH });
  b.windowsOnWall('y', -2.78, -4.2, 4.2, 1.0, 3.3, 6, 2, { side: 1, winW: 0.26, winH: 0.42, seed: 89, group: gH });
  b.box(2.8, 1.6, 0.12, 5.2, 5.2, 3.25, [232, 198, 132], { mat: MAT_PLASTER, group: gH });
  b.gableRoof(2.74, 1.54, 5.26, 5.26, 3.25, 3.95, TEJA_MESETA, { axis: 'y', gableColor: [232, 198, 132], group: gH });

  b.tree(-3.6, 3.4, 0.12, 1.05, 'park', 12);
  b.streetLamp(-2.0, -1.6, 0.12, 1.4, true);
  b.streetLamp( 2.0,  1.6, 0.12, 1.4, true);
  b.addLight(0.0, 0.0, 3.6, 9.2, [255, 212, 136], 1.25);
}

function animBarrioHumedo(dyn, ox, oy, oz, t, boost) {
  dyn.fountainJets(ox, oy, oz + 0.55, t, 0.52, 0.85, 4, boost);
}

/* ============================================================================
 * TILE 8 (+1, +1) — MUSAC (MUSEO DE ARTE CONTEMPORÁNEO · VIDRIERA MULTICOLOR!)
 * ============================================================================ */
function buildMUSAC(b) {
  b.baseSlab(6.0, 1.15, [208, 212, 218], [148, 152, 160], [92, 96, 106]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [208, 212, 218], { mat: MAT_STONE, group: 5 });

  const gM = b.nextGroup();
  // Pabellón moderno de hormigón blanco + la célebre fachada de paneles de vidrio de 37 colores inspirados en la Catedral!
  b.box(-4.8, -3.6, 0.12, 4.8, 4.0, 3.15, [234, 236, 240], { mat: MAT_WHITEWASH, group: gM });
  b.box(-4.4, -3.2, 3.15, 4.4, 3.6, 3.45, [196, 202, 210], { mat: MAT_METAL, group: gM });
  const musacCols = [
    [232, 62, 66], [244, 154, 42], [246, 214, 52], [92, 192, 86],
    [48, 154, 224], [156, 86, 212], [238, 92, 158], [62, 206, 192],
  ];
  for (let i = 0; i < 8; i++) {
    const x0 = -4.6 + i * 1.15;
    b.box(x0, -3.72, 0.25, x0 + 1.06, -3.52, 3.05, musacCols[i], { mat: MAT_AZULEJO, group: gM });
    b.box(x0 + 0.14, -3.76, 1.05, x0 + 0.92, -3.50, 2.25, musacCols[(i + 3) % 8], { mat: MAT_EMISSIVE, param: 0.42, group: gM });
  }
  b.streetLamp(-3.4, -4.8, 0.12, 1.4, true);
  b.streetLamp( 3.4, -4.8, 0.12, 1.4, true);
  b.addLight(0.0, -4.2, 3.4, 9.6, [218, 232, 255], 1.32);
}

function animateLeonCrossTile(dyn, t, assemble) {
  if (assemble < 0.78) return;
  dyn.birdFlock(0.0, 0.0, 11.4, 8.8, t, 5, 0.36, 2.5);
}

export const LEON_CITY = {
  id: 'leon',
  name: 'León',
  short: 'LEO',
  coords: [42.60, -5.57],
  tileSize: TILE_SIZE,
  waterLevel: 0.18,
  mistBoost: 0.04,
  droneTour: [
    { target: [-2.0, 0.0, 4.8], dist: 16.0, yaw: 0.56, pitch: 0.25 },
    { target: [-11.5, 0.0, 4.2], dist: 16.2, yaw: 1.12, pitch: 0.28 },
    { target: [11.5, 11.5, 2.6], dist: 16.5, yaw: 2.35, pitch: 0.28 },
    { target: [-11.5, 11.5, 3.2], dist: 17.0, yaw: -2.20, pitch: 0.28 },
  ],
  tiles: [
    { id: 'catedral-leon', title: 'Catedral (Vidrieras)', col: 0, row: 0, order: 0, build: buildCatedralLeon, anim: animCatedralLeon },
    { id: 'casa-botines', title: 'Casa Botines (Gaudí)', col: -1, row: 0, order: 1, build: buildCasaBotines },
    { id: 'plaza-mayor-leon', title: 'Plaza Mayor de León', col: 1, row: 0, order: 2, build: buildPlazaMayorLeon },
    { id: 'muralla-leon', title: 'Muralla Romana', col: 0, row: -1, order: 3, build: buildMurallaLeon, anim: animMurallaLeon },
    { id: 'san-isidoro', title: 'Basílica San Isidoro', col: -1, row: -1, order: 4, build: buildSanIsidoro },
    { id: 'palacio-guzmanes', title: 'Palacio de los Guzmanes', col: 1, row: -1, order: 5, build: buildPalacioGuzmanes },
    { id: 'barrio-humedo', title: 'Barrio Húmedo & Grano', col: 0, row: 1, order: 6, build: buildBarrioHumedo, anim: animBarrioHumedo },
    { id: 'san-marcos-leon', title: 'Hostal de San Marcos', col: -1, row: 1, order: 7, build: buildSanMarcos },
    { id: 'musac-leon', title: 'MUSAC (Arte Contemporáneo)', col: 1, row: 1, order: 8, build: buildMUSAC },
  ],
  animateCrossTile: animateLeonCrossTile,
};
