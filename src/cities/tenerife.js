/**
 * Voxel Studio v6.0 — Ciudad Modular #14: TENERIFE (3×3 · Islas Canarias)
 *
 * Distribución atlántica y volcánica (z = 0.18 con reflejos 3D planares):
 *   (-1,-1) Drago Milenario & Icod    | (0,-1) Volcán El Teide & Teleférico | (+1,-1) Macizo de Anaga & Faro
 *   (-1, 0) Plaza España & Lago       | (0, 0) Auditorio de Tenerife        | (+1, 0) La Laguna Colonial
 *   (-1,+1) Castillo Negro & Piscinas | (0,+1) Puerto Santa Cruz & Ferry    | (+1,+1) Playa Las Teresitas & Surf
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
  MAT_STONE,
  MAT_WATER,
  MAT_WHITEWASH,
} from '../webgl-voxel.js';

export const TILE_SIZE = 12.0;

const ATLANTIC = [28, 108, 158];
const LAGOON_WATER = [42, 174, 206];
const BASALT = [68, 66, 72];
const BASALT_LIGHT = [104, 96, 94];
const LAVA_OCHRE = [178, 128, 86];
const CAL_BLANCA = [248, 246, 242];
const COATS = [
  [234, 72, 64], [52, 138, 208], [246, 198, 56], [68, 168, 94],
  [244, 240, 232], [238, 134, 52], [186, 84, 146], [56, 176, 188],
];

/* ============================================================================
 * TILE 0 (0, 0) — AUDITORIO DE TENERIFE ADÁN MARTÍN (OLA BLANCA SOBRE EL MAR!)
 * ============================================================================ */
function buildAuditorioTenerife(b) {
  b.baseSlab(6.0, 1.15, [198, 196, 192], [134, 132, 130], [72, 70, 74]);

  // Océano Atlántico bañando el frente norte del Auditorio (y: +1.8 .. +6.0, z = 0.18!)
  b.box(-6.0, 1.8, -0.35, 6.0, 6.0, 0.18, ATLANTIC, { mat: MAT_WATER, group: 251 });
  // Gran plataforma de hormigón blanco y escollera de basalto volcánico negro
  b.box(-6.0, -6.0, 0.0, 6.0, 1.8, 0.68, [222, 220, 214], { mat: MAT_STONE, group: 5 });
  b.box(-6.0, 1.4, 0.0, 6.0, 2.3, 0.56, BASALT, { mat: MAT_STONE, group: 6 });

  // AUDITORIO DE TENERIFE (icónica ola blanca trencadís suspendida de 58 m!)
  const gA = b.nextGroup();
  // Basamento escalonado y plaza elevada
  b.box(-4.2, -3.6, 0.68, 4.2, 0.9, 1.35, [236, 234, 228], { mat: MAT_STONE, group: gA });
  b.staircase(-2.2, -4.6, 2.2, -3.4, 0.68, 1.35, 5, '+y', [232, 230, 224], { group: gA });
  // Sala Sinfónica cónica revestida de blanco brillante + acristalamiento cálido nocturno
  b.cylinder(0.0, -1.2, 1.35, 4.85, 2.55, 1.75, 12, CAL_BLANCA, { mat: MAT_AZULEJO, group: gA });
  b.cylinder(0.0, -1.2, 1.45, 2.85, 2.58, 2.38, 12, [166, 216, 244], { mat: MAT_GLASS, param: 0.45, group: gA });

  // GRAN ALA / OLA ESCULTURAL ARQUEADA CONTINUA (cinta curva cerrada de 14 segmentos sin huecos!)
  const wingSegs = 14;
  const wingPt = u => {
    // Desde la base oeste (-3.5) arqueándose sobre la sala hasta la punta afilada sobre el Atlántico (+4.2)
    const x = -3.45 + u * 7.65;
    const arch = Math.sin(u * Math.PI * 0.84);
    const zBot = 1.32 + arch * 5.35 + u * 0.65;
    const thick = 0.76 * (1 - u * 0.68) + 0.14;
    const halfY = 2.05 * (1 - u * 0.80) + 0.12;
    return { x, zBot, zTop: zBot + thick, halfY };
  };
  for (let i = 0; i < wingSegs; i++) {
    const a = wingPt(i / wingSegs);
    const c = wingPt((i + 1) / wingSegs);
    const yC = -1.2;
    // Cara superior de la ola
    b.quad([a.x, yC - a.halfY, a.zTop], [c.x, yC - c.halfY, c.zTop], [c.x, yC + c.halfY, c.zTop], [a.x, yC + a.halfY, a.zTop], CAL_BLANCA, MAT_AZULEJO, 0, gA);
    // Cara inferior (intrados)
    b.quad([a.x, yC + a.halfY, a.zBot], [c.x, yC + c.halfY, c.zBot], [c.x, yC - c.halfY, c.zBot], [a.x, yC - a.halfY, a.zBot], [218, 224, 232], MAT_WHITEWASH, 0, gA);
    // Flanco sur (-Y)
    b.quad([a.x, yC - a.halfY, a.zBot], [c.x, yC - c.halfY, c.zBot], [c.x, yC - c.halfY, c.zTop], [a.x, yC - a.halfY, a.zTop], [236, 240, 244], MAT_WHITEWASH, 0, gA);
    // Flanco norte (+Y)
    b.quad([c.x, yC + c.halfY, c.zBot], [a.x, yC + a.halfY, a.zBot], [a.x, yC + a.halfY, a.zTop], [c.x, yC + c.halfY, c.zTop], [236, 240, 244], MAT_WHITEWASH, 0, gA);
    // Remate de la punta afilada
    if (i === wingSegs - 1) {
      b.quad([c.x, yC - c.halfY, c.zBot], [c.x, yC + c.halfY, c.zBot], [c.x, yC + c.halfY, c.zTop], [c.x, yC - c.halfY, c.zTop], CAL_BLANCA, MAT_AZULEJO, 0, gA);
    }
  }
  // Aletas laterales de entrada (plazas-concha)
  b.box(-3.6, -2.8, 1.35, -1.8, 0.2, 2.85, CAL_BLANCA, { mat: MAT_WHITEWASH, skewX: -0.35, taper: 0.25, group: gA });
  b.box( 1.8, -2.8, 1.35,  3.6, 0.2, 2.85, CAL_BLANCA, { mat: MAT_WHITEWASH, skewX:  0.35, taper: 0.25, group: gA });

  // Palmeras canarias y luminarias bañando de blanco/dorado la gran ola sobre el océano
  b.palmTree(-4.8, -4.4, 0.68, 1.08, 3);
  b.palmTree( 4.8, -4.4, 0.68, 1.08, 11);
  b.streetLamp(-3.8, -4.6, 0.68, 1.4, true);
  b.streetLamp( 3.8, -4.6, 0.68, 1.4, true);
  b.addLight(0.6, 0.6, 5.8, 11.5, [224, 242, 255], 1.48);
  b.addLight(0.0, -3.4, 4.2, 9.2, [255, 224, 158], 1.25);
}

function animAuditorioTenerife(dyn, ox, oy, oz, t, boost, env) {
  dyn.waveSplash(ox - 1.5, oy + 2.4, oz + 0.18, t, 0, -1, 5.2, boost);
  dyn.waveSplash(ox + 2.5, oy + 2.4, oz + 0.18, t + 0.6, 0, -1, 4.4, boost);
  for (let i = 0; i < 5; i++) {
    const dir = i % 2 === 0 ? 1 : -1;
    const u = (t * (0.06 + (i % 3) * 0.01) + i * 0.2) % 1;
    const px = -4.2 + (dir > 0 ? u : 1 - u) * 8.4;
    dyn.pedestrian(ox + px, oy - 5.1, oz + 0.69, dir > 0 ? 0 : Math.PI, t * 7.2 + i, COATS[i % COATS.length], [56, 62, 74], [62, 46, 36], env.weather);
  }
}

/* ============================================================================
 * TILE 1 (0, -1) — VOLCÁN EL TEIDE (3.715 m), ROQUES DE GARCÍA & TELEFÉRICO
 * ============================================================================ */
function buildElTeide(b) {
  b.baseSlab(6.0, 1.15, [164, 126, 88], [116, 92, 74], [68, 62, 62]);
  // Caldera de Las Cañadas: malpaís volcánico ocre y basalto oscuro
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.18, LAVA_OCHRE, { mat: MAT_STONE, group: 5 });

  // GRAN CONO VOLCÁNICO DEL TEIDE (el pico más alto de España · silueta majestuosa!)
  const gV = b.nextGroup();
  // Base amplia de lava oscura y coladas volcánicas
  b.cylinder(0.0, -0.8, 0.18, 2.85, 5.35, 3.45, 12, [128, 94, 68], { mat: MAT_STONE, group: gV });
  b.cylinder(0.0, -0.8, 2.85, 5.65, 3.45, 1.95, 12, BASALT_LIGHT, { mat: MAT_STONE, group: gV });
  // Pilón de Azúcar (cono cumbrero nevado de 3.715 m!)
  b.cylinder(0.0, -0.8, 5.65, 8.85, 1.95, 0.58, 12, [242, 246, 252], { mat: MAT_WHITEWASH, group: gV });
  // Cráter volcánico sutil en la cima
  b.cylinder(0.0, -0.8, 8.75, 9.05, 0.58, 0.44, 10, [146, 134, 124], { mat: MAT_STONE, group: gV });

  // Pico Viejo secundario al oeste
  b.cylinder(-3.8, -3.4, 0.18, 3.85, 2.15, 0.72, 10, BASALT, { mat: MAT_STONE, group: gV });

  // ROQUE CINCHADO (Roques de García en primer plano +y · icónica roca en equilibrio!)
  const gR = b.nextGroup();
  b.box(-3.6, 3.2, 0.18, -2.9, 3.9, 1.35, [158, 114, 78], { mat: MAT_STONE, taper: 0.25, group: gR });
  b.box(-3.85, 3.05, 1.35, -2.65, 4.05, 2.65, [176, 126, 86], { mat: MAT_STONE, taper: -0.12, group: gR });
  b.box(-2.2, 3.8, 0.18, -1.3, 4.7, 2.05, [144, 104, 72], { mat: MAT_STONE, taper: 0.35, group: gR });

  // Estación base y estación superior del Teleférico del Teide
  b.box(3.2, 3.6, 0.18, 4.9, 5.1, 1.35, CAL_BLANCA, { mat: MAT_WHITEWASH, group: gR });
  b.box(1.1, 0.6, 5.25, 2.1, 1.5, 6.15, CAL_BLANCA, { mat: MAT_WHITEWASH, group: gR });
  b.addLight(0.0, -0.8, 8.6, 10.5, [224, 238, 255], 1.10);
  b.addLight(4.0, 4.3, 2.2, 6.5, [255, 224, 148], 0.95);
}

function animElTeide(dyn, ox, oy, oz, t) {
  // Cabina roja del Teleférico subiendo y bajando por la ladera del Teide!
  const u = (Math.sin(t * 0.55) + 1) * 0.5;
  const cx = 3.9 + (1.6 - 3.9) * u;
  const cy = 4.2 + (1.1 - 4.2) * u;
  const cz = 1.5 + (5.4 - 1.5) * u;
  dyn.cableCar(ox + cx, oy + cy, oz + cz, 0.6, [228, 58, 52]);
}

/* ============================================================================
 * TILE 2 (-1, +1) — CASTILLO NEGRO & PARQUE MARÍTIMO VOLCÁNICO
 * ============================================================================ */
function buildCastilloNegro(b) {
  b.baseSlab(6.0, 1.15, [164, 160, 156], [114, 110, 108], [66, 64, 68]);
  b.box(-6.0, -2.0, -0.35, 6.0, 6.0, 0.18, ATLANTIC, { mat: MAT_WATER, group: 251 });
  // Explanada volcánica + Piscina de agua salada turquesa del Parque Marítimo
  b.box(-6.0, -6.0, 0.0, 6.0, -1.6, 0.65, [212, 206, 196], { mat: MAT_STONE, group: 5 });
  b.box(-5.2, -5.2, 0.0, 0.6, -2.2, 0.18, LAGOON_WATER, { mat: MAT_WATER, group: 251 });

  // CASTILLO DE SAN JUAN BAUTISTA ("CASTILLO NEGRO" — fortaleza circular de piedra volcánica!)
  const gC = b.nextGroup();
  b.cylinder(2.6, 0.4, -0.1, 2.85, 2.05, 1.95, 12, BASALT, { mat: MAT_STONE, group: gC });
  b.cylinder(2.6, 0.4, 2.85, 3.25, 2.10, 2.08, 12, BASALT_LIGHT, { mat: MAT_STONE, group: gC });
  b.box(2.1, -1.9, 0.65, 3.1, -1.1, 1.65, BASALT_LIGHT, { mat: MAT_STONE, group: gC });

  b.palmTree(-4.8, -5.6, 0.65, 1.05, 7);
  b.palmTree(-1.8, -5.6, 0.65, 1.02, 13);
  b.palmTree( 4.6, -4.6, 0.65, 1.08, 21);
  b.streetLamp(1.4, -3.4, 0.65, 1.4, true);
  b.addLight(2.6, 0.4, 4.2, 8.8, [255, 218, 146], 1.25);
}

/* ============================================================================
 * TILE 3 (0, +1) — PUERTO DE SANTA CRUZ & FERRY ATLÁNTICO
 * ============================================================================ */
function buildPuertoTenerife(b) {
  b.baseSlab(6.0, 1.15, [186, 184, 180], [134, 132, 130], [72, 70, 74]);
  b.box(-6.0, -6.0, -0.35, 6.0, 6.0, 0.18, ATLANTIC, { mat: MAT_WATER, group: 251 });
  // Dique del Muelle Sur + grúas portuarias + faro de entrada
  const gP = b.nextGroup();
  b.box(-6.0, -6.0, 0.0, 6.0, -3.8, 0.68, [196, 194, 188], { mat: MAT_STONE, group: gP });
  b.box(-5.2, 3.6, 0.0, 5.2, 5.2, 0.72, BASALT_LIGHT, { mat: MAT_STONE, group: gP });
  // Faro portuario rojo y blanco
  b.cylinder(4.4, 4.4, 0.72, 2.85, 0.36, 0.28, 8, [224, 58, 52], { mat: MAT_ACTOR, group: gP });
  b.box(4.22, 4.22, 2.85, 4.58, 4.58, 3.25, [255, 234, 148], { mat: MAT_EMISSIVE, param: 0.94, group: gP });
  // Grúa pórtico portuaria estilizada
  b.box(-3.6, -5.2, 0.68, -3.3, -4.9, 3.45, [52, 128, 198], { mat: MAT_METAL, group: gP });
  b.box(-2.0, -5.2, 0.68, -1.7, -4.9, 3.45, [52, 128, 198], { mat: MAT_METAL, group: gP });
  b.box(-3.8, -5.3, 3.25, -1.5, -2.4, 3.58, [238, 186, 52], { mat: MAT_METAL, group: gP });

  b.streetLamp(1.5, -4.4, 0.68, 1.4, true);
  b.addLight(4.4, 4.4, 3.4, 7.6, [255, 224, 138], 1.15);
}

/* ============================================================================
 * TILE 4 (+1, +1) — PLAYA DE LAS TERESITAS, PALMERAS & SURF ATLÁNTICO
 * ============================================================================ */
function buildLasTeresitas(b) {
  b.baseSlab(6.0, 1.15, [228, 208, 158], [168, 152, 118], [94, 86, 74]);
  b.box(-6.0, -6.0, -0.35, 6.0, 6.0, 0.18, LAGOON_WATER, { mat: MAT_WATER, group: 251 });
  // Media luna de arena dorada + rompeolas volcánico negro
  b.box(-5.6, -6.0, 0.0, 5.6, -0.4, 0.44, [242, 214, 146], { mat: MAT_STONE, group: 5 });
  b.box(-5.2, 3.8, 0.0, 5.2, 4.8, 0.56, BASALT, { mat: MAT_STONE, group: 6 });

  // Bosque de palmeras canarias a pie de arena + sombrillas
  for (const px of [-4.4, -2.4, -0.4, 1.6, 3.8]) {
    b.palmTree(px, -4.4 + (Math.abs(px) % 1.4) * 0.5, 0.44, 1.06, Math.round(px * 11));
  }
  for (const [ux, uy, col] of [[-3.2, -1.8, [234, 68, 58]], [0.2, -2.0, [52, 146, 214]], [3.0, -1.6, [244, 196, 52]]]) {
    b.box(ux - 0.04, uy - 0.04, 0.44, ux + 0.04, uy + 0.04, 1.25, [224, 220, 214], { mat: MAT_METAL, group: 7 });
    b.pyramid(ux, uy, 1.15, 1.48, 0.56, 0.56, col, { mat: MAT_ACTOR, group: 7 });
  }
}

function animLasTeresitas(dyn, ox, oy, oz, t, boost) {
  dyn.waveSplash(ox, oy + 0.2, oz + 0.18, t, 0, -1, 6.4, boost);
  const sx = -3.4 + ((t * 0.14) % 1) * 6.8;
  dyn.surfer(ox + sx, oy + 1.8, oz + 0.19, 0.15, t, [248, 202, 48]);
}

/* ============================================================================
 * TILE 5 (-1, 0) — PLAZA DE ESPAÑA & LAGO DE SANTA CRUZ
 * ============================================================================ */
function buildPlazaEspanaTfn(b) {
  b.baseSlab(6.0, 1.15, [206, 202, 194], [148, 144, 136], [88, 86, 82]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [214, 210, 202], { mat: MAT_STONE, group: 5 });
  b.roadSegment(-5.95, -5.45, 5.95, -3.95, 'x', { z: 0.14 });

  // Gran lago-espejo circular de la Plaza de España (z = 0.18 con reflejos!)
  b.cylinder(0.0, 0.8, -0.1, 0.18, 3.65, 3.65, 14, LAGOON_WATER, { mat: MAT_WATER, group: 251 });
  // Monumento en torre-cruz de piedra volcánica
  const gM = b.nextGroup();
  b.box(-4.6, 2.4, 0.12, -2.8, 4.2, 1.15, BASALT_LIGHT, { mat: MAT_STONE, group: gM });
  b.box(-4.05, 2.95, 1.15, -3.35, 3.65, 5.65, [224, 218, 208], { mat: MAT_STONE, group: gM });
  b.box(-4.65, 3.05, 4.25, -2.75, 3.55, 4.75, [224, 218, 208], { mat: MAT_STONE, group: gM });

  // Palmeras y pabellones modernos
  b.palmTree( 4.2, 4.2, 0.12, 1.08, 6);
  b.palmTree( 4.4, -2.4, 0.12, 1.04, 14);
  b.palmTree(-4.4, -2.4, 0.12, 1.04, 22);
  b.streetLamp(-2.8, -3.0, 0.12, 1.4, true);
  b.streetLamp( 2.8, -3.0, 0.12, 1.4, true);
  b.addLight(0.0, 0.8, 3.2, 8.8, [186, 232, 255], 1.15);
}

function animPlazaEspanaTfn(dyn, ox, oy, oz, t, boost, env) {
  dyn.fountainJets(ox, oy + 0.8, oz + 0.22, t, 0.95, 1.25, 8, boost);
  const u = (t * 0.12 + 0.25) % 1;
  dyn.vehicle(ox - 5.2 + u * 10.4, oy - 4.70, oz + 0.14, 0, 'tfn-bus', env);
}

/* ============================================================================
 * TILE 6 (+1, 0) — SAN CRISTÓBAL DE LA LAGUNA (CASCO COLONIAL COLORIDO)
 * ============================================================================ */
function buildLaLaguna(b) {
  b.baseSlab(6.0, 1.15, [206, 198, 184], [148, 140, 128], [90, 84, 76]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [202, 196, 184], { mat: MAT_STONE, group: 5 });

  // Casas coloniales canarias de vivos colores con balcones de madera de tea!
  const gL = b.nextGroup();
  const houses = [
    [-5.2,  1.6, -2.0,  5.2, 3.35, [214, 88, 68]],
    [-1.7,  1.6,  1.5,  5.2, 3.55, [238, 186, 72]],
    [ 1.8,  1.6,  5.2,  5.2, 3.25, [76, 134, 194]],
    [-5.2, -5.2, -1.8, -1.6, 3.15, [86, 156, 108]],
    [ 1.8, -5.2,  5.2, -1.6, 3.45, [242, 224, 194]],
  ];
  for (let i = 0; i < houses.length; i++) {
    const [x0, y0, x1, y1, h, rgb] = houses[i];
    b.box(x0, y0, 0.12, x1, y1, h, rgb, { mat: MAT_PLASTER, group: gL });
    b.gableRoof(x0 - 0.05, y0 - 0.05, x1 + 0.05, y1 + 0.05, h, h + 0.72, [176, 86, 56], { axis: 'x', gableColor: rgb, group: gL });
    const sideY = y0 > 0 ? y0 : y1;
    b.windowsOnWall('y', sideY, x0 + 0.35, x1 - 0.35, 0.95, h - 0.4, 3, 2, { side: y0 > 0 ? -1 : 1, winW: 0.28, winH: 0.48, frameColor: [118, 76, 44], seed: 19 + i * 17, group: gL });
  }
  // Torre campanario de piedra volcánica de la Iglesia de la Concepción
  b.box(-1.1, -5.2, 0.12, 1.1, -3.0, 6.45, BASALT_LIGHT, { mat: MAT_STONE, group: gL });
  b.box(-0.42, -5.25, 5.05, 0.42, -2.95, 5.95, [255, 224, 148], { mat: MAT_EMISSIVE, param: 0.72, group: gL });
  b.dome(0.0, -4.1, 6.45, 0.92, 0.75, 8, 3, [178, 92, 58], { mat: MAT_SLATE, group: gL });

  b.streetLamp(-3.4, 0.0, 0.12, 1.4, true);
  b.streetLamp( 3.4, 0.0, 0.12, 1.4, true);
  b.addLight(0.0, -2.8, 5.2, 8.8, [255, 218, 144], 1.22);
}

function animLaLaguna(dyn, ox, oy, oz, t, boost, env) {
  for (let i = 0; i < 5; i++) {
    const dir = i % 2 === 0 ? 1 : -1;
    const u = (t * (0.062 + (i % 3) * 0.012) + i * 0.19) % 1;
    const px = -4.6 + (dir > 0 ? u : 1 - u) * 9.2;
    dyn.pedestrian(ox + px, oy + (i % 3 - 1) * 0.55, oz + 0.13, dir > 0 ? 0 : Math.PI, t * 7.2 + i, COATS[i % COATS.length], [56, 58, 68], [64, 48, 38], env.weather);
  }
}

/* ============================================================================
 * TILE 7 (-1, -1) — DRAGO MILENARIO DE ICOD & TERRAZAS CANARIAS
 * ============================================================================ */
function buildDragoMilenario(b) {
  b.baseSlab(6.0, 1.15, [136, 168, 92], [112, 134, 78], [78, 82, 68]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [126, 162, 86], { mat: MAT_FOLIAGE, group: 5 });

  // EL DRAGO MILENARIO (tronco grueso plateado ramificado en gran copa-paraguas verde azulada!)
  const gD = b.nextGroup();
  b.cylinder(0.0, 0.4, 0.12, 2.35, 1.15, 0.85, 10, [164, 156, 144], { mat: MAT_STONE, group: gD });
  // Ramas radiales + copa ancha en paraguas
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const rx = Math.cos(a) * 1.45, ry = 0.4 + Math.sin(a) * 1.45;
    b.box(rx - 0.25, ry - 0.25, 2.15, rx + 0.25, ry + 0.25, 3.05, [154, 146, 134], { mat: MAT_STONE, group: gD });
    b.dome(rx, ry, 2.95, 1.05, 0.82, 8, 2, [74, 136, 98], { mat: MAT_FOLIAGE, group: gD });
  }
  b.dome(0.0, 0.4, 3.25, 2.05, 1.15, 10, 3, [86, 152, 108], { mat: MAT_FOLIAGE, group: gD });

  // Iglesia blanca canaria de San Marcos al fondo (-y) y plataneras
  b.box(-4.6, -5.0, 0.12, -1.2, -2.6, 2.95, CAL_BLANCA, { mat: MAT_WHITEWASH, group: gD });
  b.gableRoof(-4.65, -5.05, -1.15, -2.55, 2.95, 3.75, [186, 92, 58], { axis: 'x', gableColor: CAL_BLANCA, group: gD });
  b.palmTree( 3.8, -3.6, 0.12, 1.05, 8);
  b.palmTree(-4.2,  3.8, 0.12, 1.02, 16);
  b.palmTree( 3.8,  3.8, 0.12, 1.05, 24);
  b.streetLamp(0.0, 3.6, 0.12, 1.4, true);
  b.addLight(0.0, 0.4, 3.4, 8.4, [255, 224, 152], 1.15);
}

/* ============================================================================
 * TILE 8 (+1, -1) — MACIZO DE ANAGA & FARO DE PUNTA DEL HIDALGO
 * ============================================================================ */
function buildAnagaFaro(b) {
  b.baseSlab(6.0, 1.15, [106, 144, 78], [86, 114, 68], [68, 72, 66]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [96, 138, 72], { mat: MAT_FOLIAGE, group: 5 });

  // Crestas verdes escarpadas de laurisilva del Macizo de Anaga
  const gA = b.nextGroup();
  b.pyramid(-2.4, -2.2, 0.12, 5.85, 3.2, 2.8, [72, 122, 64], { mat: MAT_FOLIAGE, group: gA });
  b.pyramid(-0.2, -3.4, 0.12, 4.65, 2.4, 2.2, [84, 136, 72], { mat: MAT_FOLIAGE, group: gA });
  // Casitas blancas colgadas en el barranco (Taganana)
  b.box(-3.6, 1.6, 0.12, -1.6, 3.4, 1.85, CAL_BLANCA, { mat: MAT_WHITEWASH, group: gA });
  b.box(-1.2, 2.2, 0.12,  0.4, 3.8, 1.65, CAL_BLANCA, { mat: MAT_WHITEWASH, group: gA });

  // FARO DE PUNTA DEL HIDALGO (icónica torre prismática escalonada blanca de hormigón!)
  const gF = b.nextGroup();
  b.box(2.2, 1.2, 0.12, 4.6, 3.6, 1.45, BASALT, { mat: MAT_STONE, group: gF });
  b.box(2.6, 1.6, 1.45, 4.2, 3.2, 4.15, CAL_BLANCA, { mat: MAT_WHITEWASH, group: gF });
  b.box(2.85, 1.85, 4.15, 3.95, 2.95, 6.65, CAL_BLANCA, { mat: MAT_WHITEWASH, group: gF });
  b.box(3.05, 2.05, 6.65, 3.75, 2.75, 7.35, [255, 238, 162], { mat: MAT_EMISSIVE, param: 0.96, group: gF });
  b.addLight(3.4, 2.4, 7.1, 11.2, [255, 234, 158], 1.42);
}

function animateTenerifeCrossTile(dyn, t, assemble, env) {
  if (assemble < 0.78) return;
  dyn.birdFlock(0.0, 4.0, 10.8, 8.6, t, 6, 0.35, 2.6);
  // Ferry interinsular canario cruzando frente al Auditorio y el Puerto!
  const fx = -16.4 + ((t * 0.046) % 1) * 32.8;
  dyn.ferry(fx, 12.0 + 0.6, 0.18, 0, t, env.nightFactor, [246, 248, 252], [234, 118, 42]);
}

export const TENERIFE_CITY = {
  id: 'tenerife',
  name: 'Tenerife',
  short: 'TFN',
  coords: [28.46, -16.25],
  tileSize: TILE_SIZE,
  waterLevel: 0.18,
  mistBoost: 0.03,
  droneTour: [
    { target: [0.6, -0.5, 4.2], dist: 15.8, yaw: 0.42, pitch: 0.24 },
    { target: [0.0, -12.0, 5.4], dist: 19.5, yaw: 0.85, pitch: 0.26 },
    { target: [12.0, 12.0, 2.0], dist: 16.5, yaw: -0.45, pitch: 0.32 },
    { target: [-12.0, 0.0, 2.8], dist: 17.5, yaw: 1.15, pitch: 0.30 },
  ],
  tiles: [
    { id: 'auditorio-tenerife', title: 'Auditorio de Tenerife', col: 0, row: 0, order: 0, build: buildAuditorioTenerife, anim: animAuditorioTenerife },
    { id: 'castillo-negro', title: 'Castillo Negro & Piscinas', col: -1, row: 1, order: 1, build: buildCastilloNegro },
    { id: 'puerto-tenerife', title: 'Puerto Santa Cruz & Ferry', col: 0, row: 1, order: 2, build: buildPuertoTenerife },
    { id: 'las-teresitas', title: 'Playa Las Teresitas & Surf', col: 1, row: 1, order: 3, build: buildLasTeresitas, anim: animLasTeresitas },
    { id: 'plaza-espana-tfn', title: 'Plaza España & Lago', col: -1, row: 0, order: 4, build: buildPlazaEspanaTfn, anim: animPlazaEspanaTfn },
    { id: 'la-laguna', title: 'La Laguna Colonial', col: 1, row: 0, order: 5, build: buildLaLaguna, anim: animLaLaguna },
    { id: 'drago-milenario', title: 'Drago Milenario & Icod', col: -1, row: -1, order: 6, build: buildDragoMilenario },
    { id: 'el-teide', title: 'Volcán El Teide & Teleférico', col: 0, row: -1, order: 7, build: buildElTeide, anim: animElTeide },
    { id: 'anaga-faro', title: 'Macizo de Anaga & Faro', col: 1, row: -1, order: 8, build: buildAnagaFaro },
  ],
  animateCrossTile: animateTenerifeCrossTile,
};
