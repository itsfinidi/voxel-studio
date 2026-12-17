/**
 * Voxel Studio v7.0 — Ciudad Modular #18: MÉRIDA (3×3 · Augusta Emerita Romana & Río Guadiana)
 *
 * Distribución monumental en torno al Teatro Romano, Acueducto de los Milagros y Río Guadiana:
 *   (-1,-1) Arco de Trajano & Plaza    | (0,-1) Acueducto de los Milagros  | (+1,-1) Museo Arte Romano & Circo
 *   (-1, 0) Templo de Diana            | (0, 0) Teatro Romano de Mérida    | (+1, 0) Anfiteatro Romano
 *   (-1,+1) Puente Romano & Guadiana   | (0,+1) Alcazaba Árabe & Ribera    | (+1,+1) Puente Lusitania (Calatrava)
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

const ROMAN_MARBLE = [238, 230, 214];
const ROMAN_GRANITE = [188, 176, 156];
const ROMAN_DARK = [142, 130, 114];
const ROMAN_BRICK = [186, 86, 58];
const GUADIANA_WATER = [44, 138, 148];
const CAL_EXTREM = [244, 240, 228];
const COATS = [
  [196, 54, 48], [52, 118, 182], [238, 186, 56], [68, 152, 86],
  [236, 232, 222], [176, 76, 124], [224, 122, 48], [82, 82, 138],
];

/* ============================================================================
 * TILE 0 (0, 0) — TEATRO ROMANO DE MÉRIDA (SCAENAE FRONS CORINTIA!)
 * ============================================================================ */
function buildTeatroRomano(b) {
  b.baseSlab(6.0, 1.15, [214, 202, 176], [154, 140, 118], [98, 88, 74]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [206, 194, 168], { mat: MAT_STONE, group: 5 });

  const gT = b.nextGroup();
  // CAVEA semicircular monumental (graderío romano escalonado hacia -y!)
  for (let tier = 0; tier < 6; tier++) {
    const rad = 1.85 + tier * 0.64;
    const zTop = 0.42 + tier * 0.44;
    const segs = 14;
    for (let i = 0; i < segs; i++) {
      const a0 = Math.PI + (i / segs) * Math.PI;
      const a1 = Math.PI + ((i + 1) / segs) * Math.PI;
      const am = (a0 + a1) * 0.5;
      const mx = Math.cos(am) * rad;
      const my = 0.65 + Math.sin(am) * rad;
      b.box(mx - 0.42, my - 0.42, 0.12, mx + 0.42, my + 0.42, zTop, tier % 2 === 0 ? ROMAN_GRANITE : ROMAN_MARBLE, { mat: MAT_STONE, group: gT });
    }
  }
  // Orchestra semicircular de mármol claro
  b.cylinder(0.0, 0.65, 0.12, 0.24, 1.65, 1.65, 16, ROMAN_MARBLE, { mat: MAT_STONE, group: gT });

  // FRENTE ESCÉNICO (Scaenae Frons — doble columnata corintia de mármol blanco y entablamentos!)
  b.box(-4.8, 1.45, 0.12, 4.8, 2.75, 1.05, ROMAN_GRANITE, { mat: MAT_STONE, group: gT });
  // Piso inferior de columnas corintias de mármol
  b.colonnade(-4.2, 1.85, 4.2, 1.85, 1.05, 3.45, 9, ROMAN_MARBLE, { radius: 0.15, group: gT });
  b.box(-4.65, 1.55, 3.45, 4.65, 2.45, 3.85, ROMAN_MARBLE, { mat: MAT_STONE, group: gT });
  // Piso superior de columnas corintias + frontón central clásico
  b.colonnade(-3.8, 1.85, 3.8, 1.85, 3.85, 5.65, 8, ROMAN_MARBLE, { radius: 0.13, group: gT });
  b.box(-4.35, 1.60, 5.65, 4.35, 2.40, 6.02, ROMAN_MARBLE, { mat: MAT_STONE, group: gT });
  b.pyramid(0.0, 2.0, 6.02, 6.85, 1.55, 0.42, ROMAN_MARBLE, { mat: MAT_STONE, group: gT });
  // Muro escénico posterior en ladrillo romano y mármol con 3 puertas (Valva Regia)
  b.box(-4.5, 2.45, 1.05, -1.2, 2.95, 5.55, ROMAN_BRICK, { mat: MAT_BRICK, group: gT });
  b.box( 1.2, 2.45, 1.05,  4.5, 2.95, 5.55, ROMAN_BRICK, { mat: MAT_BRICK, group: gT });

  // Jardines romanos con cipreses tras el peristilo (+y)
  for (const [tx, ty] of [[-4.4, 4.4], [-1.6, 4.6], [1.6, 4.6], [4.4, 4.4]]) {
    b.tree(tx, ty, 0.12, 1.05, 'cypress', Math.round(tx * 7 + ty * 3));
  }
  // Focos escénicos cálidos del Festival Internacional de Teatro Clásico!
  b.addLight(0.0, 0.8, 4.6, 11.4, [255, 218, 146], 1.55);
  b.addLight(-3.2, 1.4, 4.0, 8.2, [255, 206, 132], 1.20);
  b.addLight( 3.2, 1.4, 4.0, 8.2, [255, 206, 132], 1.20);
}

function animTeatroRomano(dyn, ox, oy, oz, t, boost, env) {
  // Espectadores y actores paseando por la orchestra y jardines del Teatro Romano
  for (let i = 0; i < 4; i++) {
    const a = t * 0.35 + i * 1.57;
    dyn.pedestrian(ox + Math.cos(a) * 1.15, oy + 0.65 + Math.sin(a) * 0.72, oz + 0.24, a + Math.PI * 0.5, t * 6.5 + i, [246, 242, 232], [218, 186, 128], [62, 46, 36], env.weather);
  }
}

/* ============================================================================
 * TILE 1 (0, -1) — ACUEDUCTO DE LOS MILAGROS (GRANITO + LADRILLO + CIGÜEÑAS!)
 * ============================================================================ */
function buildAcueductoMilagros(b) {
  b.baseSlab(6.0, 1.15, [142, 168, 92], [116, 132, 86], [84, 84, 70]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [136, 166, 90], { mat: MAT_FOLIAGE, group: 5 });
  // Arroyo Albarregas cruzando bajo el acueducto
  b.box(-1.6, -6.0, -0.25, 1.6, 6.0, 0.18, GUADIANA_WATER, { mat: MAT_WATER, group: 251 });

  // ACUEDUCTO DE LOS MILAGROS: bandas alternas de granito claro y ladrillo rojo + triple arquería!
  const gA = b.nextGroup();
  const spans = [-4.0, -2.0, 0.0, 2.0, 4.0];
  for (const sx of spans) {
    // Piso 1 (granito + hiladas de ladrillo rojo!)
    b.arch(sx, 0.0, 0.12, 2.02, 1.05, 2.45, 3.25, 0.36, ROMAN_GRANITE, { axis: 'x', atticH: 0.28, group: gA });
    b.box(sx - 1.02, -0.58, 1.55, sx + 1.02, 0.58, 1.82, ROMAN_BRICK, { mat: MAT_BRICK, group: gA });
    // Piso 2 (arcos de ladrillo rojo romanos)
    b.arch(sx, 0.0, 3.52, 2.02, 0.92, 5.25, 5.95, 0.32, ROMAN_BRICK, { axis: 'x', atticH: 0.28, group: gA });
    // Piso 3 (arcos superiores de granito y coronación)
    b.arch(sx, 0.0, 6.22, 2.02, 0.80, 7.45, 8.05, 0.28, ROMAN_GRANITE, { axis: 'x', atticH: 0.35, group: gA });
  }
  // Nidos de cigüeñas emblemáticos en lo alto de los pilares!
  for (const nx of [-4.0, 0.0, 4.0]) {
    b.cylinder(nx, 0.0, 8.38, 8.72, 0.48, 0.54, 8, [138, 106, 72], { mat: MAT_FOLIAGE, group: gA });
    // Cigüeña blanca con alas negras y pico rojo posada en el nido!
    b.box(nx - 0.14, -0.14, 8.72, nx + 0.14, 0.14, 9.22, [248, 248, 250], { mat: MAT_ACTOR, group: gA });
    b.box(nx + 0.12, -0.05, 9.06, nx + 0.36, 0.05, 9.14, [224, 62, 44], { mat: MAT_ACTOR, group: gA });
  }

  for (const [tx, ty] of [[-4.4, -3.6], [4.4, -3.6], [-4.4, 3.6], [4.4, 3.6]]) {
    b.tree(tx, ty, 0.12, 1.05, 'park', Math.round(tx * 5 + ty * 7));
  }
  b.addLight(0.0, -1.2, 5.4, 10.8, [255, 206, 134], 1.42);
}

/* ============================================================================
 * TILE 2 (+1, 0) — ANFITEATRO ROMANO DE MÉRIDA
 * ============================================================================ */
function buildAnfiteatroMerida(b) {
  b.baseSlab(6.0, 1.15, [212, 200, 174], [152, 138, 116], [96, 86, 72]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [196, 188, 164], { mat: MAT_STONE, group: 5 });

  const gAn = b.nextGroup();
  // Anillo elíptico de piedra romana con 3 anillos de gradas y fossa central de gladiadores!
  const segs = 20;
  for (let i = 0; i < segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    const cx = Math.cos(a);
    const sy = Math.sin(a);
    // Anillo exterior alto
    b.box(cx * 4.55 - 0.58, sy * 3.85 - 0.58, 0.12, cx * 4.55 + 0.58, sy * 3.85 + 0.58, 2.95, ROMAN_GRANITE, { mat: MAT_STONE, group: gAn });
    // Grada media
    b.box(cx * 3.55 - 0.52, sy * 2.95 - 0.52, 0.12, cx * 3.55 + 0.52, sy * 2.95 + 0.52, 1.85, ROMAN_MARBLE, { mat: MAT_STONE, group: gAn });
    // Grada inferior (ima cavea)
    b.box(cx * 2.65 - 0.44, sy * 2.15 - 0.44, 0.12, cx * 2.65 + 0.44, sy * 2.15 + 0.44, 0.95, ROMAN_GRANITE, { mat: MAT_STONE, group: gAn });
  }
  // Arena de albero + foso subterráneo central (fossa bestiaria)
  b.cylinder(0.0, 0.0, 0.12, 0.22, 2.25, 2.25, 16, [228, 202, 148], { mat: MAT_STONE, group: gAn });
  b.box(-1.1, -0.55, 0.14, 1.1, 0.55, 0.26, ROMAN_DARK, { mat: MAT_STONE, group: gAn });
  b.tree(-4.8, -4.6, 0.12, 0.95, 'cypress', 14);
  b.tree( 4.8,  4.6, 0.12, 0.95, 'cypress', 29);
  b.addLight(0.0, 0.0, 3.6, 9.6, [255, 212, 140], 1.28);
}

/* ============================================================================
 * TILE 3 (-1, 0) — TEMPLO DE DIANA (PODIO & COLUMNATA CORINTIA!)
 * ============================================================================ */
function buildTemploDiana(b) {
  b.baseSlab(6.0, 1.15, [220, 210, 188], [156, 144, 122], [98, 88, 74]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [218, 208, 188], { mat: MAT_STONE, group: 5 });

  const gD = b.nextGroup();
  // Gran podio elevado de granito + escalinata ceremonial (-y)
  b.box(-3.2, -3.4, 0.12, 3.2, 3.8, 1.65, ROMAN_GRANITE, { mat: MAT_STONE, group: gD });
  b.staircase(-2.4, -4.9, 2.4, -3.4, 0.12, 1.65, 6, '+y', ROMAN_MARBLE, { group: gD });
  // Columnata períptera corintia monumental (6 × 7 columnas!)
  b.colonnade(-2.7, -2.9,  2.7, -2.9, 1.65, 5.45, 6, ROMAN_GRANITE, { radius: 0.22, group: gD });
  b.colonnade(-2.7, -2.9, -2.7,  3.3, 1.65, 5.45, 7, ROMAN_GRANITE, { radius: 0.22, group: gD });
  b.colonnade( 2.7, -2.9,  2.7,  3.3, 1.65, 5.45, 7, ROMAN_GRANITE, { radius: 0.22, group: gD });
  b.box(-2.95, -3.15, 5.45, 2.95, 3.55, 5.95, ROMAN_GRANITE, { mat: MAT_STONE, group: gD });
  // Palacio renacentista del Conde de los Corbos integrado en la cella trasera
  b.box(-1.8, -0.4, 1.65, 1.8, 2.9, 4.85, [218, 198, 164], { mat: MAT_STONE, group: gD });
  b.gableRoof(-1.85, -0.45, 1.85, 2.95, 4.85, 5.55, ROMAN_BRICK, { axis: 'y', gableColor: [218, 198, 164], group: gD });

  // Estanque romano lateral rodeando el templo
  b.box(-5.2, -2.2, 0.08, -3.7, 2.8, 0.22, [58, 168, 192], { mat: MAT_WATER, group: 251 });
  b.streetLamp(-4.4, -4.4, 0.12, 1.4, true);
  b.streetLamp( 4.4, -4.4, 0.12, 1.4, true);
  b.addLight(0.0, -2.0, 5.2, 10.2, [255, 214, 138], 1.45);
}

/* ============================================================================
 * TILE 4 (-1, +1) — PUENTE ROMANO SOBRE EL RÍO GUADIANA (EL MÁS LARGO!)
 * ============================================================================ */
function buildPuenteRomanoMerida(b) {
  b.baseSlab(6.0, 1.15, [138, 168, 94], [116, 128, 88], [84, 82, 70]);
  b.box(-6.0, -2.8, -0.35, 6.0, 3.6, 0.18, GUADIANA_WATER, { mat: MAT_WATER, group: 251 });
  b.box(-6.0, -6.0, 0.0, 6.0, -2.8, 0.58, [132, 168, 90], { mat: MAT_FOLIAGE, group: 5 });
  b.box(-6.0,  3.6, 0.0, 6.0,  6.0, 0.58, [132, 168, 90], { mat: MAT_FOLIAGE, group: 6 });

  const gP = b.nextGroup();
  // Larga hilera continua de arcos romanos de granito cruzando el ancho Guadiana!
  for (const py of [-2.1, -0.6, 0.9, 2.4]) {
    b.arch(0.0, py, -0.1, 1.52, 1.55, 0.92, 1.48, 0.28, ROMAN_GRANITE, { axis: 'y', group: gP });
  }
  b.box(-0.88, -5.8, 1.54, 0.88, 5.8, 1.78, ROMAN_DARK, { mat: MAT_STONE, group: gP });

  for (const [tx, ty] of [[-4.0, -4.4], [4.0, -4.4], [-4.0, 4.8], [4.0, 4.8]]) {
    b.tree(tx, ty, 0.58, 1.05, 'park', Math.round(tx * 5 + ty * 7));
  }
  b.streetLamp(-0.85, -1.4, 1.78, 1.25, true);
  b.streetLamp( 0.85,  1.4, 1.78, 1.25, true);
  b.addLight(0.0, 0.0, 3.2, 8.6, [255, 214, 142], 1.18);
}

/* ============================================================================
 * TILE 5 (0, +1) — ALCAZABA ÁRABE DE MÉRIDA & RIBERA DEL GUADIANA
 * ============================================================================ */
function buildAlcazabaMerida(b) {
  b.baseSlab(6.0, 1.15, [138, 168, 94], [116, 128, 88], [84, 82, 70]);
  b.box(-6.0, 0.8, -0.35, 6.0, 6.0, 0.18, GUADIANA_WATER, { mat: MAT_WATER, group: 251 });
  b.box(-6.0, -6.0, 0.0, 6.0, 0.95, 0.62, [196, 184, 158], { mat: MAT_STONE, group: 5 });

  // Fortaleza cuadrangular omeya con sillares reutilizados de Roma y aljibe!
  const gAl = b.nextGroup();
  b.box(-4.2, -4.6, 0.62, 4.2, 0.45, 3.15, ROMAN_GRANITE, { mat: MAT_STONE, group: gAl });
  // Patio interior ajardinado excavado en el centro
  b.box(-3.2, -3.6, 0.62, 3.2, -0.55, 3.20, [136, 166, 90], { mat: MAT_FOLIAGE, group: gAl });
  for (const [tx, ty] of [[-4.0, -4.4], [0.0, -4.4], [4.0, -4.4], [-4.0, 0.2], [0.0, 0.2], [4.0, 0.2]]) {
    b.box(tx - 0.68, ty - 0.68, 0.62, tx + 0.68, ty + 0.68, 4.25, ROMAN_DARK, { mat: MAT_STONE, group: gAl });
  }
  b.tree(-1.8, -2.0, 3.18, 0.88, 'cypress', 13);
  b.tree( 1.8, -2.0, 3.18, 0.88, 'cypress', 27);
  b.addLight(0.0, 0.4, 4.4, 9.0, [255, 212, 138], 1.25);
}

/* ============================================================================
 * TILE 6 (+1, +1) — PUENTE LUSITANIA (CALATRAVA · ARCO BLANCO MODERNO!)
 * ============================================================================ */
function buildPuenteLusitania(b) {
  b.baseSlab(6.0, 1.15, [138, 168, 94], [116, 128, 88], [84, 82, 70]);
  b.box(-6.0, -2.8, -0.35, 6.0, 3.6, 0.18, GUADIANA_WATER, { mat: MAT_WATER, group: 251 });
  b.box(-6.0, -6.0, 0.0, 6.0, -2.8, 0.58, [134, 168, 92], { mat: MAT_FOLIAGE, group: 5 });
  b.box(-6.0,  3.6, 0.0, 6.0,  6.0, 0.58, [134, 168, 92], { mat: MAT_FOLIAGE, group: 6 });

  const gL = b.nextGroup();
  // Tablero moderno blanco + gran arco metálico parabólico de Calatrava cruzando el río!
  b.box(-1.55, -5.8, 1.55, 1.55, 5.8, 1.85, [238, 242, 248], { mat: MAT_WHITEWASH, group: gL });
  b.roadSegment(-1.25, -5.8, 1.25, 5.8, 'y', { z: 1.86 });
  // Gran arco central blanco inclinado con péndolas metálicas luminosas
  const segs = 12;
  for (let i = 0; i < segs; i++) {
    const u0 = i / segs;
    const u1 = (i + 1) / segs;
    const y0 = -4.2 + u0 * 8.4;
    const y1 = -4.2 + u1 * 8.4;
    const z0 = 1.85 + Math.sin(u0 * Math.PI) * 4.45;
    const z1 = 1.85 + Math.sin(u1 * Math.PI) * 4.45;
    b.box(-0.24, Math.min(y0, y1) - 0.12, Math.min(z0, z1), 0.24, Math.max(y0, y1) + 0.12, Math.max(z0, z1) + 0.34, [246, 248, 252], { mat: MAT_METAL, group: gL });
    if (i > 0 && i < segs) {
      b.cylinder(0.0, y0, 1.85, z0, 0.04, 0.04, 6, [224, 232, 242], { mat: MAT_METAL, group: gL });
    }
  }
  b.addLight(0.0, 0.4, 5.6, 9.6, [186, 232, 255], 1.32);
}

function animPuenteLusitania(dyn, ox, oy, oz, t, boost, env) {
  const u = (t * 0.13) % 1;
  dyn.vehicle(ox + 0.55, oy - 5.2 + u * 10.4, oz + 1.86, Math.PI * 0.5, 'taxi', env);
}

/* ============================================================================
 * TILE 7 (-1, -1) — ARCO DE TRAJANO & PLAZA DE ESPAÑA
 * ============================================================================ */
function buildArcoTrajano(b) {
  b.baseSlab(6.0, 1.15, [220, 210, 188], [156, 144, 122], [98, 88, 74]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [218, 208, 188], { mat: MAT_STONE, group: 5 });

  // Colosal Arco de Trajano de granito (15 m de altura!)
  const gA = b.nextGroup();
  b.arch(0.0, 0.0, 0.12, 4.8, 1.65, 3.85, 5.65, 1.05, ROMAN_GRANITE, { axis: 'x', atticH: 1.15, group: gA });
  // Casas blancas y ocres de la Plaza de España rodeando el entorno
  b.box(-5.5, 2.6, 0.12, -2.2, 5.4, 3.15, CAL_EXTREM, { mat: MAT_WHITEWASH, group: 7 });
  b.gableRoof(-5.55, 2.55, -2.15, 5.45, 3.15, 3.85, ROMAN_BRICK, { axis: 'x', gableColor: CAL_EXTREM, group: 7 });
  b.box( 2.2, 2.6, 0.12,  5.5, 5.4, 3.35, [238, 212, 164], { mat: MAT_PLASTER, group: 7 });
  b.gableRoof( 2.15, 2.55,  5.55, 5.45, 3.35, 4.05, ROMAN_BRICK, { axis: 'x', gableColor: [238, 212, 164], group: 7 });
  b.tree(-4.2, -3.6, 0.12, 0.96, 'park', 11);
  b.tree( 4.2, -3.6, 0.12, 0.96, 'park', 25);
  b.streetLamp(-2.6, -2.0, 0.12, 1.4, true);
  b.streetLamp( 2.6, -2.0, 0.12, 1.4, true);
  b.addLight(0.0, -1.0, 5.2, 9.6, [255, 214, 140], 1.32);
}

/* ============================================================================
 * TILE 8 (+1, -1) — MUSEO NACIONAL DE ARTE ROMANO (MONEO) & CIRCO ROMANO
 * ============================================================================ */
function buildMuseoRomano(b) {
  b.baseSlab(6.0, 1.15, [216, 204, 182], [154, 140, 118], [98, 88, 74]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [210, 198, 176], { mat: MAT_STONE, group: 5 });

  // Museo Nacional de Arte Romano (icónicas naves de ladrillo rojo de Rafael Moneo con grandes arcos!)
  const gM = b.nextGroup();
  b.box(-4.6, -0.4, 0.12, 4.6, 4.8, 4.25, ROMAN_BRICK, { mat: MAT_BRICK, group: gM });
  b.gableRoof(-4.65, -0.45, 4.65, 4.85, 4.25, 5.25, [156, 74, 52], { axis: 'x', gableColor: ROMAN_BRICK, group: gM });
  for (const ax of [-2.8, 0.0, 2.8]) {
    b.arch(ax, -0.45, 0.12, 1.95, 0.55, 2.45, 3.25, 0.28, ROMAN_BRICK, { axis: 'x', group: gM });
  }
  // Spina y obelisco del Circo Romano al sur (-y)
  b.box(-4.6, -4.4, 0.12, 4.6, -2.4, 0.48, ROMAN_GRANITE, { mat: MAT_STONE, group: 8 });
  b.cylinder(0.0, -3.4, 0.48, 3.65, 0.42, 0.14, 4, ROMAN_MARBLE, { mat: MAT_STONE, group: 8 });
  b.tree(-4.6, -5.0, 0.12, 0.92, 'cypress', 19);
  b.tree( 4.6, -5.0, 0.12, 0.92, 'cypress', 37);
  b.addLight(0.0, -1.4, 4.4, 8.8, [255, 206, 132], 1.25);
}

function animateMeridaCrossTile(dyn, t, assemble) {
  if (assemble < 0.78) return;
  // Bandada de cigüeñas blancas sobrevolando el Acueducto de los Milagros y el Teatro Romano!
  dyn.birdFlock(0.0, -6.0, 11.4, 8.8, t, 7, 0.34, 5.2);
  const rx = -15.5 + ((t * 0.044) % 1) * 31.0;
  dyn.rowboat(rx, 13.5, 0.17, 0, t, [164, 92, 52]);
}

export const MERIDA_CITY = {
  id: 'merida',
  name: 'Mérida',
  short: 'MER',
  coords: [38.92, -6.34],
  tileSize: TILE_SIZE,
  waterLevel: 0.18,
  mistBoost: 0.02,
  droneTour: [
    { target: [0.0, 0.6, 3.6], dist: 15.6, yaw: 0.48, pitch: 0.26 },
    { target: [0.0, -12.0, 5.2], dist: 17.5, yaw: 1.38, pitch: 0.24 },
    { target: [-12.0, 0.0, 3.8], dist: 16.5, yaw: 2.28, pitch: 0.28 },
    { target: [12.0, 12.0, 3.6], dist: 17.2, yaw: -0.45, pitch: 0.28 },
  ],
  tiles: [
    { id: 'teatro-romano', title: 'Teatro Romano de Mérida', col: 0, row: 0, order: 0, build: buildTeatroRomano, anim: animTeatroRomano },
    { id: 'acueducto-milagros', title: 'Acueducto de los Milagros', col: 0, row: -1, order: 1, build: buildAcueductoMilagros },
    { id: 'anfiteatro-merida', title: 'Anfiteatro Romano', col: 1, row: 0, order: 2, build: buildAnfiteatroMerida },
    { id: 'templo-diana', title: 'Templo de Diana', col: -1, row: 0, order: 3, build: buildTemploDiana },
    { id: 'puente-romano-merida', title: 'Puente Romano & Guadiana', col: -1, row: 1, order: 4, build: buildPuenteRomanoMerida },
    { id: 'alcazaba-merida', title: 'Alcazaba Árabe & Ribera', col: 0, row: 1, order: 5, build: buildAlcazabaMerida },
    { id: 'puente-lusitania', title: 'Puente Lusitania (Calatrava)', col: 1, row: 1, order: 6, build: buildPuenteLusitania, anim: animPuenteLusitania },
    { id: 'arco-trajano', title: 'Arco de Trajano', col: -1, row: -1, order: 7, build: buildArcoTrajano },
    { id: 'museo-romano', title: 'Museo Arte Romano & Circo', col: 1, row: -1, order: 8, build: buildMuseoRomano },
  ],
  animateCrossTile: animateMeridaCrossTile,
};
