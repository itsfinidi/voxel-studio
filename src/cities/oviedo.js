/**
 * Voxel Studio v10.0 — Ciudad Modular #21: OVIEDO / ASTURIAS (3×3 · Catedral, Naranco, Fontán & Lagos de Covadonga)
 *
 * Distribución escénica en el corazón verde de Asturias:
 *   (-1,-1) San Miguel de Lillo        | (0,-1) Santa María del Naranco     | (+1,-1) Monte Naranco & Sagrado Corazón
 *   (-1, 0) Plaza del Fontán (Colores) | (0, 0) Catedral de San Salvador    | (+1, 0) Teatro Campoamor & Escandalera
 *   (-1,+1) Campo de San Francisco     | (0,+1) Calle Gascona (Sidrerías)   | (+1,+1) Lagos de Covadonga & Picos
 */

import {
  MAT_ACTOR,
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

const PIEDRA_ASTUR = [196, 184, 158];
const PIEDRA_OSC = [146, 138, 122];
const VERDE_ASTUR = [68, 132, 66];
const VERDE_PRADO = [96, 156, 78];
const TEJA_NORTE = [168, 76, 52];
const PIZARRA = [68, 78, 92];
const LAGO_AZUL = [36, 128, 166];
const COATS = [
  [216, 68, 56], [52, 126, 188], [238, 184, 58], [64, 152, 88],
  [234, 232, 224], [198, 92, 132], [224, 124, 52], [74, 88, 146],
];

/* ============================================================================
 * TILE 0 (0, 0) — CATEDRAL DE SAN SALVADOR (TORRE GÓTICA CALADA) & PLAZA ALFONSO II
 * ============================================================================ */
function buildCatedralOviedo(b) {
  b.baseSlab(6.0, 1.15, [202, 196, 182], [146, 140, 128], [88, 86, 78]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [198, 194, 184], { mat: MAT_STONE, group: 5 });

  const gC = b.nextGroup();
  // Nave gótica + crucero + Cámara Santa adosada al sur
  b.box(-3.6, -2.5, 0.12, 4.4, 2.5, 4.15, PIEDRA_ASTUR, { mat: MAT_STONE, group: gC });
  b.gableRoof(-3.66, -2.56, 4.46, 2.56, 4.15, 5.35, PIZARRA, { axis: 'x', gableColor: PIEDRA_ASTUR, group: gC });
  b.box(-0.6, -3.9, 0.12, 1.8, 3.9, 3.85, PIEDRA_ASTUR, { mat: MAT_STONE, group: gC });
  b.gableRoof(-0.66, -3.96, 1.86, 3.96, 3.85, 4.95, PIZARRA, { axis: 'y', gableColor: PIEDRA_ASTUR, group: gC });
  // Pórtico gótico triple en fachada oeste (-x)
  b.arch(-3.8, -1.5, 0.12, 1.35, 0.72, 1.45, 2.05, 0.24, PIEDRA_ASTUR, { axis: 'y', atticH: 0.35, group: gC });
  b.arch(-3.8,  0.0, 0.12, 1.55, 0.78, 1.65, 2.35, 0.26, PIEDRA_ASTUR, { axis: 'y', atticH: 0.40, group: gC });
  b.arch(-3.8,  1.5, 0.12, 1.35, 0.72, 1.45, 2.05, 0.24, PIEDRA_ASTUR, { axis: 'y', atticH: 0.35, group: gC });
  b.box(-3.95, -0.78, 2.95, -3.62, 0.78, 4.15, [218, 166, 98], { mat: MAT_STAINED_GLASS, param: 0.65, group: gC });

  // ICÓNICA TORRE GÓTICA ÚNICA DE 80 m (flamboyant con aguja calada escalonada en esquina sur-oeste!)
  b.box(-4.2, 1.35, 0.12, -2.2, 3.35, 5.45, [208, 196, 168], { mat: MAT_STONE, group: gC });
  b.box(-4.0, 1.55, 5.45, -2.4, 3.15, 7.25, [214, 202, 176], { mat: MAT_STONE, group: gC });
  b.box(-3.55, 1.48, 5.95, -2.85, 3.22, 6.85, [255, 224, 148], { mat: MAT_EMISSIVE, param: 0.68, group: gC });
  b.pyramid(-3.2, 2.35, 7.25, 10.15, 0.76, 0.76, [220, 208, 182], { mat: MAT_STONE, group: gC });
  // 4 pináculos rodeando la aguja
  for (const [px, py] of [[-4.05, 1.5], [-2.35, 1.5], [-4.05, 3.2], [-2.35, 3.2]]) {
    b.pyramid(px, py, 5.45, 6.75, 0.22, 0.22, PIEDRA_ASTUR, { mat: MAT_STONE, group: gC });
  }

  // Estatua de La Regenta en la Plaza de Alfonso II + farolas
  b.box(-5.0, -0.25, 0.12, -4.5, 0.25, 0.65, PIEDRA_OSC, { mat: MAT_STONE, group: 8 });
  b.box(-4.84, -0.09, 0.65, -4.66, 0.09, 1.35, [92, 82, 66], { mat: MAT_METAL, group: 8 });
  b.streetLamp(-5.1, -2.8, 0.12, 1.45, true);
  b.streetLamp(-5.1,  2.8, 0.12, 1.45, true);
  b.addLight(-3.8, 1.2, 6.2, 11.2, [255, 218, 146], 1.45);
}

function animCatedralOviedo(dyn, ox, oy, oz, t, boost, env) {
  for (let i = 0; i < 3; i++) {
    const a = t * 0.42 + i * 2.1;
    dyn.pedestrian(ox - 4.8 + Math.cos(a) * 0.7, oy + Math.sin(a) * 2.4, oz + 0.12, a + Math.PI * 0.5, t * 6.5 + i, COATS[i], [52, 58, 72], [58, 44, 34], env.weather);
  }
}

/* ============================================================================
 * TILE 1 (-1, 0) — PLAZA DEL FONTÁN (CASAS PORTICADAS DE COLORES ASTURIANAS!)
 * ============================================================================ */
function buildPlazaFontan(b) {
  b.baseSlab(6.0, 1.15, [202, 196, 184], [146, 140, 128], [88, 86, 78]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [196, 192, 182], { mat: MAT_STONE, group: 5 });

  const gF = b.nextGroup();
  const cols = [[218, 186, 74], [198, 76, 62], [86, 146, 186], [238, 224, 192]];
  // Tres alas coloridas con soportales de columnas en torno a la plaza del mercado
  for (let i = 0; i < 4; i++) {
    const x0 = -4.9 + i * 2.48;
    const x1 = x0 + 2.38;
    b.box(x0, -5.2, 1.45, x1, -2.8, 4.15, cols[i], { mat: MAT_PLASTER, group: gF });
    b.colonnade(x0 + 0.25, -2.95, x1 - 0.25, -2.95, 0.12, 1.45, 2, PIEDRA_ASTUR, { colW: 0.16, group: gF });
    b.box(x0, -5.2, 0.12, x1, -3.9, 1.45, PIEDRA_OSC, { mat: MAT_STONE, group: gF });
    b.gableRoof(x0 - 0.05, -5.26, x1 + 0.05, -2.74, 4.15, 4.85, TEJA_NORTE, { axis: 'x', gableColor: cols[i], group: gF });
    b.windowsOnWall('y', -2.78, x0 + 0.35, x1 - 0.35, 1.85, 3.85, 2, 2, { side: 1, winW: 0.28, winH: 0.44, seed: 21 + i * 13, group: gF });
  }
  // Casa de las Comedias / soportales laterales + puestos del mercado del Fontán
  b.box(-5.2, -2.2, 0.12, -3.2, 4.6, 3.65, [224, 152, 86], { mat: MAT_PLASTER, group: gF });
  b.gableRoof(-5.26, -2.26, -3.14, 4.66, 3.65, 4.35, TEJA_NORTE, { axis: 'y', gableColor: [224, 152, 86], group: gF });
  b.marketStall(-0.6, 0.8, 0.12, [218, 62, 56]);
  b.marketStall( 1.6, 0.8, 0.12, [64, 156, 88]);
  b.marketStall( 3.6, 0.8, 0.12, [242, 192, 52]);
  b.marketStall( 0.5, 3.0, 0.12, [58, 134, 198]);
  b.streetLamp(-1.4, -1.2, 0.12, 1.4, true);
  b.streetLamp( 2.8,  3.2, 0.12, 1.4, true);
  b.addLight(0.4, 0.8, 3.8, 9.2, [255, 214, 140], 1.24);
}

/* ============================================================================
 * TILE 2 (+1, 0) — TEATRO CAMPOAMOR (PREMIOS PRINCESA DE ASTURIAS!)
 * ============================================================================ */
function buildTeatroCampoamor(b) {
  b.baseSlab(6.0, 1.15, [206, 200, 188], [148, 142, 130], [88, 86, 78]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [204, 198, 186], { mat: MAT_STONE, group: 5 });

  const gT = b.nextGroup();
  // Fachada neoclásica monumental con alfombra azul real en la entrada!
  b.box(-4.2, -3.4, 0.12, 4.2, 3.6, 3.95, [232, 222, 198], { mat: MAT_STONE, group: gT });
  b.box(-2.4, -0.4, 3.95, 2.4, 3.2, 5.25, [216, 204, 178], { mat: MAT_STONE, group: gT });
  b.gableRoof(-2.48, -0.48, 2.48, 3.28, 5.25, 5.95, PIZARRA, { axis: 'x', gableColor: [216, 204, 178], group: gT });
  // Pórtico columnado y frontón triangular (-y)
  b.colonnade(-2.4, -3.65, 2.4, -3.65, 0.12, 3.55, 6, [242, 236, 218], { colW: 0.22, group: gT });
  b.pyramid(0.0, -3.45, 3.95, 4.85, 2.65, 0.45, [232, 222, 198], { mat: MAT_STONE, group: gT });
  // Alfombra azul de los Premios Princesa de Asturias desplegada!
  b.box(-1.15, -5.75, 0.12, 1.15, -3.4, 0.18, [34, 108, 194], { mat: MAT_ACTOR, group: gT });
  b.windowsOnWall('y', -3.42, -3.8, -2.7, 1.2, 3.4, 1, 2, { side: -1, winW: 0.34, winH: 0.50, seed: 11, group: gT });
  b.windowsOnWall('y', -3.42,  2.7,  3.8, 1.2, 3.4, 1, 2, { side: -1, winW: 0.34, winH: 0.50, seed: 29, group: gT });

  b.tree(-4.8, -4.6, 0.12, 0.92, 'park', 12);
  b.tree( 4.8, -4.6, 0.12, 0.92, 'park', 24);
  b.streetLamp(-2.0, -5.0, 0.12, 1.45, true);
  b.streetLamp( 2.0, -5.0, 0.12, 1.45, true);
  b.addLight(0.0, -4.2, 3.8, 9.6, [255, 224, 152], 1.38);
}

/* ============================================================================
 * TILE 3 (0, -1) — SANTA MARÍA DEL NARANCO (JOYA PRERROMÁNICA UNESCO!)
 * ============================================================================ */
function buildNaranco(b) {
  b.baseSlab(6.0, 1.15, VERDE_PRADO, [112, 134, 82], [78, 84, 68]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, VERDE_PRADO, { mat: MAT_FOLIAGE, group: 5 });
  // Pradera inclinada del Monte Naranco
  b.box(-4.8, -3.8, 0.12, 4.8, 3.8, 0.72, [104, 156, 82], { mat: MAT_FOLIAGE, group: 6 });

  const gN = b.nextGroup();
  // Palacio prerrománico de Ramiro I: dos plantas con contrafuertes estriados y miradores de 3 arcos!
  b.box(-3.6, -1.85, 0.72, 3.6, 1.85, 3.95, [214, 194, 156], { mat: MAT_STONE, group: gN });
  b.gableRoof(-3.72, -1.96, 3.72, 1.96, 3.95, 5.15, TEJA_NORTE, { axis: 'x', gableColor: [214, 194, 156], group: gN });
  // Contrafuertes característicos en las fachadas largas
  for (let i = -3; i <= 3; i++) {
    const cx = i * 1.02;
    b.box(cx - 0.14, -2.05, 0.72, cx + 0.14, -1.85, 3.85, [196, 176, 140], { mat: MAT_STONE, group: gN });
    b.box(cx - 0.14,  1.85, 0.72, cx + 0.14,  2.05, 3.85, [196, 176, 140], { mat: MAT_STONE, group: gN });
  }
  // Galerías mirador de triple arco en los dos extremos (este y oeste)
  b.arch(-3.65, 0.0, 2.05, 2.2, 0.55, 2.95, 3.55, 0.34, [224, 206, 168], { axis: 'y', atticH: 0.35, group: gN });
  b.arch( 3.65, 0.0, 2.05, 2.2, 0.55, 2.95, 3.55, 0.34, [224, 206, 168], { axis: 'y', atticH: 0.35, group: gN });
  // Doble escalinata exterior de acceso (+y)
  b.staircase(-1.6, 1.95, 1.6, 3.25, 0.72, 2.05, 5, '-y', [214, 194, 156], { group: gN });

  for (const [tx, ty] of [[-4.8, -4.4], [4.8, -4.4], [-4.8, 4.4], [4.8, 4.4]]) {
    b.tree(tx, ty, 0.12, 1.12, 'park', Math.round(tx * 7 + ty * 9));
  }
  b.addLight(0.0, 0.0, 4.6, 9.6, [255, 214, 140], 1.28);
}

/* ============================================================================
 * TILE 4 (-1, -1) — SAN MIGUEL DE LILLO & BOSQUE ASTURIANO
 * ============================================================================ */
function buildSanMiguelLillo(b) {
  b.baseSlab(6.0, 1.15, VERDE_ASTUR, [104, 126, 78], [76, 82, 66]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, VERDE_ASTUR, { mat: MAT_FOLIAGE, group: 5 });

  const gL = b.nextGroup();
  // Iglesia prerrománica alta y esbelta con celosías de piedra
  b.box(-2.2, -1.6, 0.12, 2.2, 1.6, 4.35, [206, 188, 154], { mat: MAT_STONE, group: gL });
  b.gableRoof(-2.28, -1.68, 2.28, 1.68, 4.35, 5.35, TEJA_NORTE, { axis: 'x', gableColor: [206, 188, 154], group: gL });
  b.box(-1.6, -2.5, 0.12, 1.6, -1.6, 3.15, [196, 178, 146], { mat: MAT_STONE, group: gL });
  b.gableRoof(-1.66, -2.56, 1.66, -1.56, 3.15, 3.75, TEJA_NORTE, { axis: 'x', gableColor: [196, 178, 146], group: gL });
  b.box(-0.42, 1.56, 2.65, 0.42, 1.72, 3.55, [255, 218, 138], { mat: MAT_EMISSIVE, param: 0.62, group: gL });

  for (const [tx, ty] of [[-4.2, -3.6], [4.0, -3.8], [-4.0, 3.6], [4.2, 3.4], [-3.8, 0.2], [3.9, 0.4]]) {
    b.tree(tx, ty, 0.12, 1.18, 'park', Math.round(tx * 11 + ty * 7));
  }
  b.addLight(0.0, 0.0, 4.2, 8.6, [255, 214, 140], 1.15);
}

/* ============================================================================
 * TILE 5 (+1, -1) — MONTE NARANCO & MONUMENTO AL SAGRADO CORAZÓN
 * ============================================================================ */
function buildMonteNaranco(b) {
  b.baseSlab(6.0, 1.15, VERDE_ASTUR, [104, 126, 78], [76, 82, 66]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, VERDE_ASTUR, { mat: MAT_FOLIAGE, group: 5 });

  // Cumbre escalonada del Monte Naranco mirando sobre Oviedo
  b.pyramid(0.0, 0.0, 0.12, 3.85, 5.4, 5.4, VERDE_PRADO, { mat: MAT_FOLIAGE, group: 6 });
  b.box(-1.6, -1.6, 3.15, 1.6, 1.6, 3.95, PIEDRA_ASTUR, { mat: MAT_STONE, group: 7 });
  // Pedestal y estatua monumental con brazos abiertos (30 m en la realidad!)
  const gS = b.nextGroup();
  b.box(-0.85, -0.85, 3.95, 0.85, 0.85, 5.65, [232, 226, 212], { mat: MAT_STONE, taper: 0.18, group: gS });
  b.box(-0.32, -0.28, 5.65, 0.32, 0.28, 7.85, [242, 238, 228], { mat: MAT_WHITEWASH, group: gS });
  b.box(-1.65, -0.18, 7.05, 1.65, 0.18, 7.42, [242, 238, 228], { mat: MAT_WHITEWASH, group: gS });
  b.box(-0.22, -0.22, 7.85, 0.22, 0.22, 8.35, [242, 238, 228], { mat: MAT_WHITEWASH, group: gS });
  b.addLight(0.0, 0.0, 7.6, 11.5, [255, 234, 168], 1.45);
}

/* ============================================================================
 * TILE 6 (0, +1) — CALLE GASCONA (BULEVAR DE LA SIDRA!)
 * ============================================================================ */
function buildCalleGascona(b) {
  b.baseSlab(6.0, 1.15, [196, 190, 178], [142, 136, 124], [88, 86, 78]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [186, 182, 174], { mat: MAT_STONE, group: 5 });

  const gG = b.nextGroup();
  // Dos hileras de sidrerías tradicionales asturianas con fachadas cálidas y toldos verdes/azules
  const colorsL = [[218, 178, 92], [198, 96, 68], [234, 224, 196]];
  const colorsR = [[116, 158, 108], [224, 148, 88], [98, 146, 184]];
  for (let i = 0; i < 3; i++) {
    const y0 = -5.2 + i * 3.55;
    const y1 = y0 + 3.35;
    b.box(-5.4, y0, 0.12, -2.1, y1, 3.6 + (i % 2) * 0.55, colorsL[i], { mat: MAT_PLASTER, group: gG });
    b.gableRoof(-5.46, y0 - 0.05, -2.04, y1 + 0.05, 3.6 + (i % 2) * 0.55, 4.3 + (i % 2) * 0.55, TEJA_NORTE, { axis: 'y', gableColor: colorsL[i], group: gG });
    b.windowsOnWall('x', -2.08, y0 + 0.4, y1 - 0.4, 1.35, 3.3, 2, 2, { side: 1, winW: 0.28, winH: 0.42, seed: 31 + i * 11, group: gG });
    // Toldo de sidrería + barriles de sidra en la acera!
    b.box(-2.1, y0 + 0.3, 1.05, -1.35, y1 - 0.3, 1.22, [46, 136, 72], { mat: MAT_ACTOR, group: gG });
    b.cylinder(-1.6, (y0 + y1) * 0.5, 0.12, 0.72, 0.24, 0.24, 8, [132, 86, 48], { mat: MAT_STONE, group: gG });

    b.box(2.1, y0, 0.12, 5.4, y1, 3.8 - (i % 2) * 0.45, colorsR[i], { mat: MAT_PLASTER, group: gG });
    b.gableRoof(2.04, y0 - 0.05, 5.46, y1 + 0.05, 3.8 - (i % 2) * 0.45, 4.5 - (i % 2) * 0.45, TEJA_NORTE, { axis: 'y', gableColor: colorsR[i], group: gG });
    b.windowsOnWall('x', 2.08, y0 + 0.4, y1 - 0.4, 1.35, 3.2, 2, 2, { side: -1, winW: 0.28, winH: 0.42, seed: 61 + i * 17, group: gG });
    b.box(1.35, y0 + 0.3, 1.05, 2.1, y1 - 0.3, 1.22, [42, 118, 186], { mat: MAT_ACTOR, group: gG });
  }
  // Guirnaldas cálidas cruzando el Bulevar de la Sidra!
  for (const gy of [-3.4, 0.0, 3.4]) {
    b.beam([-2.1, gy, 3.25], [2.1, gy, 3.25], 0.04, [255, 218, 126], { mat: MAT_EMISSIVE, param: 0.85, group: gG });
  }
  b.streetLamp(0.0, -4.6, 0.12, 1.4, true);
  b.streetLamp(0.0,  4.6, 0.12, 1.4, true);
  b.addLight(0.0, 0.0, 3.4, 9.6, [255, 208, 126], 1.35);
}

function animCalleGascona(dyn, ox, oy, oz, t, boost, env) {
  for (let i = 0; i < 4; i++) {
    const u = (t * 0.08 + i * 0.25) % 1;
    const py = i % 2 === 0 ? (-4.8 + u * 9.6) : (4.8 - u * 9.6);
    dyn.pedestrian(ox + (i % 2 === 0 ? -0.45 : 0.45), oy + py, oz + 0.12, i % 2 === 0 ? Math.PI * 0.5 : -Math.PI * 0.5, t * 6.8 + i, COATS[i + 1], [54, 62, 78], [58, 44, 34], env.weather);
  }
}

/* ============================================================================
 * TILE 7 (-1, +1) — CAMPO DE SAN FRANCISCO & ESTANQUE DE LOS PATOS
 * ============================================================================ */
function buildCampoSanFrancisco(b) {
  b.baseSlab(6.0, 1.15, VERDE_PRADO, [112, 134, 82], [78, 84, 68]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, VERDE_PRADO, { mat: MAT_FOLIAGE, group: 5 });
  // Paseos arbolados en cruz + estanque central + quiosco de la música (El Bombé!)
  b.box(-1.3, -5.8, 0.12, 1.3, 5.8, 0.20, [212, 202, 182], { mat: MAT_STONE, group: 6 });
  b.box(-5.8, -1.3, 0.12, 5.8, 1.3, 0.20, [212, 202, 182], { mat: MAT_STONE, group: 6 });
  b.cylinder(0.0, 0.0, 0.12, 0.42, 2.05, 2.05, 14, PIEDRA_ASTUR, { mat: MAT_STONE, group: 7 });
  b.cylinder(0.0, 0.0, 0.12, 0.36, 1.72, 1.72, 14, LAGO_AZUL, { mat: MAT_WATER, group: 251 });
  // Quiosco de música del Bombé en esquina norte
  b.cylinder(-3.4, -3.4, 0.12, 0.65, 1.35, 1.35, 8, [238, 232, 218], { mat: MAT_STONE, group: 8 });
  b.dome(-3.4, -3.4, 2.15, 1.45, 0.85, 8, 3, [64, 118, 92], { mat: MAT_METAL, group: 8 });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    b.box(-3.4 + Math.cos(a) * 1.1 - 0.06, -3.4 + Math.sin(a) * 1.1 - 0.06, 0.65,
          -3.4 + Math.cos(a) * 1.1 + 0.06, -3.4 + Math.sin(a) * 1.1 + 0.06, 2.15, [62, 68, 76], { mat: MAT_METAL, group: 8 });
  }
  for (const [tx, ty] of [[3.5, -3.5], [-3.6, 3.5], [3.5, 3.5], [3.8, -1.8], [-3.8, 1.8]]) {
    b.tree(tx, ty, 0.12, 1.15, 'park', Math.round(tx * 7 + ty * 13));
  }
  b.bench(-2.0, 2.2, 0.20, 'x');
  b.bench( 2.0, -2.2, 0.20, 'x');
  b.streetLamp(1.6, 1.6, 0.20, 1.4, true);
  b.addLight(0.0, 0.0, 3.2, 8.6, [255, 224, 152], 1.15);
}

function animCampoSanFrancisco(dyn, ox, oy, oz, t, boost) {
  dyn.fountainJets(ox, oy, oz + 0.42, t, 0.72, 1.05, 6, boost);
}

/* ============================================================================
 * TILE 8 (+1, +1) — LAGOS DE COVADONGA & PICOS DE EUROPA (ASTURIAS VERDE!)
 * ============================================================================ */
function buildLagosCovadonga(b) {
  b.baseSlab(6.0, 1.15, VERDE_ASTUR, [102, 122, 78], [74, 80, 66]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, VERDE_PRADO, { mat: MAT_FOLIAGE, group: 5 });

  // Lago Enol glaciar en el centro-sur
  b.cylinder(0.2, 1.6, 0.02, 0.18, 3.15, 3.15, 16, LAGO_AZUL, { mat: MAT_WATER, group: 251 });
  // Cumbres calizas espectaculares de los Picos de Europa con neveros blancos!
  const gP = b.nextGroup();
  b.pyramid(-2.8, -3.0, 0.12, 6.45, 3.2, 2.8, [156, 162, 168], { mat: MAT_STONE, group: gP });
  b.pyramid(-2.8, -3.0, 4.75, 6.50, 1.05, 0.95, [242, 246, 252], { mat: MAT_WHITEWASH, group: gP });
  b.pyramid( 2.4, -2.6, 0.12, 5.45, 3.0, 2.6, [144, 152, 160], { mat: MAT_STONE, group: gP });
  b.pyramid( 2.4, -2.6, 4.15, 5.50, 0.92, 0.82, [242, 246, 252], { mat: MAT_WHITEWASH, group: gP });
  b.pyramid( 0.0, -4.1, 0.12, 4.35, 2.4, 1.8, VERDE_ASTUR, { mat: MAT_FOLIAGE, group: gP });

  // Cabaña de pastor asturiana de piedra y teja junto a la orilla
  b.box(-4.6, 1.8, 0.12, -3.1, 3.4, 1.45, PIEDRA_OSC, { mat: MAT_STONE, group: 8 });
  b.gableRoof(-4.66, 1.74, -3.04, 3.46, 1.45, 2.15, TEJA_NORTE, { axis: 'x', gableColor: PIEDRA_OSC, group: 8 });

  for (const [tx, ty] of [[4.2, 2.6], [3.8, 4.4], [-3.8, 4.4], [-4.6, 0.2]]) {
    b.tree(tx, ty, 0.12, 1.05, 'cypress', Math.round(tx * 9 + ty * 5));
  }
  b.addLight(-3.8, 2.6, 2.2, 7.6, [255, 214, 138], 1.05);
}

function animateOviedoCrossTile(dyn, t, assemble) {
  if (assemble < 0.78) return;
  dyn.birdFlock(0.0, 0.0, 11.2, 9.0, t, 5, 0.36, 1.2);
}

export const OVIEDO_CITY = {
  id: 'oviedo',
  name: 'Oviedo',
  short: 'OVI',
  coords: [43.36, -5.85],
  tileSize: TILE_SIZE,
  waterLevel: 0.18,
  mistBoost: 0.06,
  droneTour: [
    { target: [-2.0, 1.5, 4.6], dist: 16.0, yaw: 0.55, pitch: 0.26 },
    { target: [0.0, -11.5, 3.2], dist: 15.8, yaw: 1.25, pitch: 0.28 },
    { target: [11.5, 11.5, 3.6], dist: 17.5, yaw: 2.35, pitch: 0.26 },
    { target: [0.0, 11.5, 2.8], dist: 15.5, yaw: -2.45, pitch: 0.30 },
  ],
  tiles: [
    { id: 'catedral-oviedo', title: 'Catedral San Salvador', col: 0, row: 0, order: 0, build: buildCatedralOviedo, anim: animCatedralOviedo },
    { id: 'plaza-fontan', title: 'Plaza del Fontán', col: -1, row: 0, order: 1, build: buildPlazaFontan },
    { id: 'teatro-campoamor', title: 'Teatro Campoamor', col: 1, row: 0, order: 2, build: buildTeatroCampoamor },
    { id: 'santa-maria-naranco', title: 'Santa María del Naranco', col: 0, row: -1, order: 3, build: buildNaranco },
    { id: 'san-miguel-lillo', title: 'San Miguel de Lillo', col: -1, row: -1, order: 4, build: buildSanMiguelLillo },
    { id: 'monte-naranco', title: 'Monte Naranco & Sagrado Corazón', col: 1, row: -1, order: 5, build: buildMonteNaranco },
    { id: 'calle-gascona', title: 'Calle Gascona (Sidrerías)', col: 0, row: 1, order: 6, build: buildCalleGascona, anim: animCalleGascona },
    { id: 'campo-san-francisco', title: 'Campo de San Francisco', col: -1, row: 1, order: 7, build: buildCampoSanFrancisco, anim: animCampoSanFrancisco },
    { id: 'lagos-covadonga', title: 'Lagos de Covadonga & Picos', col: 1, row: 1, order: 8, build: buildLagosCovadonga },
  ],
  animateCrossTile: animateOviedoCrossTile,
};
