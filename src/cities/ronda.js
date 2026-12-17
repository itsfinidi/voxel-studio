/**
 * Voxel Studio v7.0 — Ciudad Modular #15: RONDA (3×3 · El Tajo, Puente Nuevo & Casas Colgadas)
 *
 * Distribución escénica sobre la meseta partida por el desfiladero del Tajo de Ronda:
 *   (-1,-1) Palacio de Mondragón       | (0,-1) Alameda del Tajo & Mirador  | (+1,-1) Iglesia Sta. María la Mayor
 *   (-1, 0) Casas Colgadas & Balcón    | (0, 0) Puente Nuevo & El Tajo      | (+1, 0) Real Maestranza (Plaza Toros)
 *   (-1,+1) Baños Árabes & Noria       | (0,+1) Puente Viejo & Arco Felipe  | (+1,+1) Serranía & Murallas Almocábar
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

const TAJO_ROCK = [152, 134, 108];
const TAJO_DARK = [114, 98, 78];
const BRIDGE_STONE = [196, 174, 136];
const CAL_BLANCA = [246, 242, 232];
const TEJA_SUR = [194, 92, 58];
const ALBERO = [234, 198, 128];
const GUADALEVIN = [42, 148, 156];
const AZULEJO_BLUE = [48, 118, 188];
const COATS = [
  [216, 68, 56], [52, 126, 188], [238, 184, 58], [64, 152, 88],
  [234, 232, 224], [198, 92, 132], [224, 124, 52], [74, 88, 146],
];

/* ============================================================================
 * TILE 0 (0, 0) — PUENTE NUEVO & DESFILADERO DEL TAJO DE RONDA (ICONO 3D!)
 * ============================================================================ */
function buildPuenteNuevo(b) {
  b.baseSlab(6.0, 1.15, TAJO_DARK, [102, 88, 72], [78, 68, 56]);

  // Fondo del cañón del Tajo con el río Guadalevín y poza turquesa (z = 0.18)
  b.box(-6.0, -2.55, -0.35, 6.0, 2.55, 0.18, GUADALEVIN, { mat: MAT_WATER, group: 251 });

  // Dos grandes farallones rocosos verticales enfrentados formando el abismo (altura +4.65!)
  const gCliff = b.nextGroup();
  // Acantilado Norte (-y: La Ciudad antigua)
  b.box(-6.0, -6.0, 0.0, 6.0, -2.25, 4.65, TAJO_ROCK, { mat: MAT_STONE, group: gCliff });
  b.box(-5.8, -2.65, 0.0, -1.4, -2.10, 4.45, TAJO_DARK, { mat: MAT_STONE, taper: 0.08, group: gCliff });
  b.box( 1.4, -2.65, 0.0,  5.8, -2.10, 4.45, TAJO_DARK, { mat: MAT_STONE, taper: 0.08, group: gCliff });
  // Acantilado Sur (+y: El Mercadillo / Parador)
  b.box(-6.0,  2.25, 0.0, 6.0,  6.0, 4.65, TAJO_ROCK, { mat: MAT_STONE, group: gCliff });
  b.box(-5.8,  2.10, 0.0, -1.4, 2.65, 4.45, TAJO_DARK, { mat: MAT_STONE, taper: 0.08, group: gCliff });
  b.box( 1.4,  2.10, 0.0,  5.8, 2.65, 4.45, TAJO_DARK, { mat: MAT_STONE, taper: 0.08, group: gCliff });

  // MONUMENTAL PUENTE NUEVO (98 m de caída · triple nivel de arcos en piedra dorada del Tajo!)
  const gP = b.nextGroup();
  // Arco inferior sobre la cascada del Guadalevín
  b.arch(0.0, 0.0, 0.12, 3.0, 2.15, 1.35, 2.05, 0.56, BRIDGE_STONE, { axis: 'y', atticH: 0.35, group: gP });
  // Gran arco central gigantesco + pilastras colosales
  b.arch(0.0, 0.0, 2.25, 4.6, 2.25, 3.95, 4.78, 0.72, BRIDGE_STONE, { axis: 'y', atticH: 0.62, group: gP });
  // Cámara central (antigua prisión sobre el arco con reja iluminada!)
  b.box(-0.55, -0.58, 4.82, 0.55, 0.58, 5.42, [74, 58, 44], { mat: MAT_STONE, group: gP });
  b.box(-0.28, -1.16, 4.92, 0.28, 1.16, 5.32, [255, 212, 134], { mat: MAT_EMISSIVE, param: 0.58, group: gP });
  // Dos arcos laterales superiores que enlazan con los farallones
  b.arch(-1.45, 0.0, 4.55, 1.45, 1.95, 5.15, 5.45, 0.24, BRIDGE_STONE, { axis: 'y', atticH: 0.20, group: gP });
  b.arch( 1.45, 0.0, 4.55, 1.45, 1.95, 5.15, 5.45, 0.24, BRIDGE_STONE, { axis: 'y', atticH: 0.20, group: gP });
  // Calzada superior + pretiles y balcones panorámicos sobre el abismo
  b.box(-1.35, -5.95, 5.52, 1.35, 5.95, 5.76, [186, 178, 166], { mat: MAT_ROAD, group: gP });
  b.box(-1.42, -3.2, 5.76, -1.18, 3.2, 6.18, BRIDGE_STONE, { mat: MAT_STONE, group: gP });
  b.box( 1.18, -3.2, 5.76,  1.42, 3.2, 6.18, BRIDGE_STONE, { mat: MAT_STONE, group: gP });

  // CASCADA DEL TAJO cayendo por la pared oeste bajo el arco
  b.box(-1.85, -0.65, 0.18, -1.35, 0.65, 2.30, [146, 224, 242], { mat: MAT_WATER, group: 252 });

  // Casas blancas andaluzas y Parador colgados a ambos lados del puente (z base 4.65 -> altura 8.0!)
  const gH = b.nextGroup();
  const cliffHouses = [
    [-5.6, -5.5, -1.8, -2.55, 7.6, CAL_BLANCA],
    [ 1.8, -5.5,  5.6, -2.55, 7.9, [242, 232, 214]],
    [-5.6,  2.55, -1.8, 5.5,  8.1, CAL_BLANCA],
    [ 1.8,  2.55,  5.6, 5.5,  7.5, [248, 242, 230]],
  ];
  for (let i = 0; i < cliffHouses.length; i++) {
    const [x0, y0, x1, y1, h, rgb] = cliffHouses[i];
    b.box(x0, y0, 4.65, x1, y1, h, rgb, { mat: MAT_WHITEWASH, group: gH });
    b.gableRoof(x0 - 0.06, y0 - 0.06, x1 + 0.06, y1 + 0.06, h, h + 0.72, TEJA_SUR, { axis: 'x', gableColor: rgb, group: gH });
    const wallY = y0 < 0 ? y1 : y0;
    const side = y0 < 0 ? 1 : -1;
    b.windowsOnWall('y', wallY, x0 + 0.4, x1 - 0.4, 5.3, h - 0.4, 3, 2, { side, winW: 0.26, winH: 0.44, seed: 19 + i * 23, group: gH });
  }

  // Farolas históricas sobre el Puente Nuevo + focos dorados bañando la garganta del Tajo!
  for (const fy of [-2.2, 0.0, 2.2]) {
    b.streetLamp(-1.26, fy, 6.18, 1.05, true);
    b.streetLamp( 1.26, fy, 6.18, 1.05, true);
  }
  b.addLight(0.0, 0.0, 3.8, 11.5, [255, 206, 128], 1.55);
  b.addLight(-3.6, 0.0, 5.6, 8.2, [255, 214, 146], 1.15);
  b.addLight( 3.6, 0.0, 5.6, 8.2, [255, 214, 146], 1.15);
}

function animPuenteNuevo(dyn, ox, oy, oz, t, boost, env) {
  // Espuma viva cayendo de la cascada del Tajo al fondo del desfiladero
  for (let i = 0; i < 6; i++) {
    const fall = (t * 1.45 + i * 0.167) % 1;
    const zf = 2.25 - fall * 2.02;
    const xf = -1.62 + Math.sin(i * 2.7 + t * 4.0) * 0.18;
    const yf = -0.35 + (i % 3) * 0.34;
    dyn.box(ox + xf - 0.11, oy + yf - 0.11, oz + zf - 0.12, ox + xf + 0.11, oy + yf + 0.11, oz + zf + 0.12, [224, 248, 255], {
      mat: MAT_EMISSIVE, param: 0.42 + boost * 0.3, group: 245,
    });
  }
  // Coche turístico y peatones cruzando lo alto del Puente Nuevo
  const u = (t * 0.11) % 1;
  dyn.vehicle(ox + 0.42, oy - 5.2 + u * 10.4, oz + 5.76, Math.PI * 0.5, 'taxi', env);
  for (let i = 0; i < 4; i++) {
    const pu = (t * 0.06 + i * 0.25) % 1;
    const py = -2.8 + (i % 2 === 0 ? pu : 1 - pu) * 5.6;
    dyn.pedestrian(ox + (i % 2 === 0 ? -0.92 : 0.92), oy + py, oz + 5.76, i % 2 === 0 ? Math.PI * 0.5 : -Math.PI * 0.5, t * 7.0 + i, COATS[i], [52, 58, 72], [58, 44, 34], env.weather);
  }
}

/* ============================================================================
 * TILE 1 (-1, 0) — CASAS COLGADAS & BALCÓN DEL TAJO
 * ============================================================================ */
function buildCasasColgadasRonda(b) {
  b.baseSlab(6.0, 1.15, TAJO_DARK, [104, 90, 74], [78, 68, 56]);
  b.box(-6.0, -2.55, -0.35, 6.0, 2.55, 0.18, GUADALEVIN, { mat: MAT_WATER, group: 251 });

  // Cornisas de roca caliza en ambas orillas
  b.box(-6.0, -6.0, 0.0, 6.0, -2.25, 4.65, TAJO_ROCK, { mat: MAT_STONE, group: 5 });
  b.box(-6.0,  2.25, 0.0, 6.0,  6.0, 4.65, TAJO_ROCK, { mat: MAT_STONE, group: 6 });

  // Fila icónica de casas blancas colgadas con voladizos, miradores y macetas azules!
  const gH = b.nextGroup();
  for (let i = 0; i < 4; i++) {
    const x0 = -5.4 + i * 2.72;
    const x1 = x0 + 2.48;
    const h = 7.4 + (i % 2) * 0.85 + (i === 1 ? 0.55 : 0);
    b.box(x0, 2.15, 4.65, x1, 5.4, h, i % 2 === 0 ? CAL_BLANCA : [244, 236, 222], { mat: MAT_WHITEWASH, group: gH });
    b.gableRoof(x0 - 0.06, 2.08, x1 + 0.06, 5.46, h, h + 0.72, TEJA_SUR, { axis: 'x', gableColor: CAL_BLANCA, group: gH });
    // Balcón en voladizo sobre el abismo
    b.box(x0 + 0.35, 1.80, 5.65, x1 - 0.35, 2.20, 5.82, [82, 64, 52], { mat: MAT_METAL, group: gH });
    b.windowsOnWall('y', 2.13, x0 + 0.3, x1 - 0.3, 5.25, h - 0.35, 2, 2, { side: -1, winW: 0.24, winH: 0.42, seed: 41 + i * 19, group: gH });
    b.flowerPot(x0 + 0.65, 1.98, 5.82, AZULEJO_BLUE, [224, 54, 88]);
  }
  // Huerto escalonado + cipreses al norte del tajo
  for (let i = 0; i < 3; i++) {
    const x0 = -5.0 + i * 3.4;
    b.box(x0, -5.4, 4.65, x0 + 2.8, -2.55, 7.0 + (i % 2) * 0.7, CAL_BLANCA, { mat: MAT_WHITEWASH, group: gH });
    b.gableRoof(x0 - 0.05, -5.45, x0 + 2.85, -2.50, 7.0 + (i % 2) * 0.7, 7.75 + (i % 2) * 0.7, TEJA_SUR, { axis: 'x', gableColor: CAL_BLANCA, group: gH });
  }
  b.tree(-3.6, -2.4, 4.65, 0.92, 'cypress', 12);
  b.tree( 2.6, -2.4, 4.65, 0.95, 'cypress', 29);
  b.addLight(0.0, 1.6, 6.2, 9.6, [255, 212, 142], 1.25);
}

/* ============================================================================
 * TILE 2 (+1, 0) — REAL MAESTRANZA DE CABALLERÍA (PLAZA DE TOROS DE RONDA)
 * ============================================================================ */
function buildPlazaTorosRonda(b) {
  b.baseSlab(6.0, 1.15, [218, 206, 184], [148, 136, 118], [94, 84, 72]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [218, 208, 188], { mat: MAT_STONE, group: 5 });

  const gP = b.nextGroup();
  // Anillo exterior monumental de sillería de piedra + doble galería interior + cubierta de teja circular!
  b.cylinder(0.0, 0.0, 0.12, 2.75, 4.75, 4.75, 20, CAL_BLANCA, { mat: MAT_WHITEWASH, group: gP });
  // Cubierta anular inclinada de teja roja (anillo de 20 segmentos con hueco central albero!)
  const segs = 20;
  for (let i = 0; i < segs; i++) {
    const a0 = (i / segs) * Math.PI * 2;
    const a1 = ((i + 1) / segs) * Math.PI * 2;
    const c0 = Math.cos(a0), s0 = Math.sin(a0);
    const c1 = Math.cos(a1), s1 = Math.sin(a1);
    // Tejado inclinado exterior -> interior
    b.quad(
      [c0 * 4.88, s0 * 4.88, 2.72],
      [c1 * 4.88, s1 * 4.88, 2.72],
      [c1 * 3.18, s1 * 3.18, 3.45],
      [c0 * 3.18, s0 * 3.18, 3.45],
      TEJA_SUR, MAT_SLATE, 0, gP
    );
    // Galería interior de arcos dorados
    b.quad(
      [c0 * 3.22, s0 * 3.22, 3.35],
      [c1 * 3.22, s1 * 3.22, 3.35],
      [c1 * 3.22, s1 * 3.22, 0.52],
      [c0 * 3.22, s0 * 3.22, 0.52],
      BRIDGE_STONE, MAT_STONE, 0, gP
    );
    // Barrera roja tradicional rodeando el ruedo de albero
    b.quad(
      [c0 * 2.85, s0 * 2.85, 0.65],
      [c1 * 2.85, s1 * 2.85, 0.65],
      [c1 * 2.85, s1 * 2.85, 0.14],
      [c0 * 2.85, s0 * 2.85, 0.14],
      [182, 42, 40], MAT_PLASTER, 0, gP
    );
  }
  // Ruedo circular de albero dorado
  b.cylinder(0.0, 0.0, 0.12, 0.24, 2.84, 2.84, 20, ALBERO, { mat: MAT_STONE, group: gP });
  // Portada principal barroca en piedra arenisca al sur
  b.box(-1.15, -5.05, 0.12, 1.15, -4.45, 3.45, BRIDGE_STONE, { mat: MAT_STONE, group: gP });
  b.pyramid(0.0, -4.75, 3.45, 4.15, 1.22, 0.35, TEJA_SUR, { mat: MAT_SLATE, group: gP });

  for (const [tx, ty] of [[-4.8, -4.8], [4.8, -4.8], [-4.8, 4.8], [4.8, 4.8]]) {
    b.tree(tx, ty, 0.12, 0.92, 'park', Math.round(tx * 3 + ty * 7));
  }
  b.streetLamp(-2.2, -5.2, 0.12, 1.4, true);
  b.streetLamp( 2.2, -5.2, 0.12, 1.4, true);
  b.addLight(0.0, 0.0, 3.8, 9.6, [255, 218, 146], 1.32);
}

/* ============================================================================
 * TILE 3 (0, -1) — ALAMEDA DEL TAJO & MIRADOR ROMÁNTICO
 * ============================================================================ */
function buildAlamedaTajo(b) {
  b.baseSlab(6.0, 1.15, [132, 166, 94], [114, 128, 86], [84, 82, 70]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [128, 164, 92], { mat: MAT_FOLIAGE, group: 5 });

  // Paseo central enlosado + glorieta mirador semicircular en voladizo!
  b.box(-1.6, -5.8, 0.12, 1.6, 5.8, 0.22, [224, 212, 188], { mat: MAT_STONE, group: 6 });
  b.cylinder(0.0, 3.8, 0.12, 0.45, 2.35, 2.35, 12, BRIDGE_STONE, { mat: MAT_STONE, group: 7 });
  // Pérgola de hierro y columnata blanca
  b.colonnade(-1.7, 3.8, 1.7, 3.8, 0.45, 2.35, 5, CAL_BLANCA, { radius: 0.11, group: 7 });
  b.dome(0.0, 3.8, 2.35, 1.85, 0.95, 10, 3, [64, 78, 88], { mat: MAT_METAL, group: 7 });
  // Estanque central con fuente de los patos
  b.cylinder(0.0, -1.5, 0.12, 0.42, 1.85, 1.85, 12, BRIDGE_STONE, { mat: MAT_STONE, group: 8 });
  b.cylinder(0.0, -1.5, 0.12, 0.36, 1.55, 1.55, 12, [64, 178, 206], { mat: MAT_WATER, group: 251 });

  for (const [tx, ty] of [[-3.8, -4.0], [-3.8, -0.5], [-3.8, 2.5], [3.8, -4.0], [3.8, -0.5], [3.8, 2.5]]) {
    b.tree(tx, ty, 0.12, 1.12, 'park', Math.round(tx * 5 + ty * 11));
  }
  b.bench(-2.1, -3.0, 0.22, 'y');
  b.bench( 2.1, -3.0, 0.22, 'y');
  b.streetLamp(-1.9, 0.8, 0.22, 1.4, true);
  b.streetLamp( 1.9, 0.8, 0.22, 1.4, true);
  b.addLight(0.0, 3.8, 2.8, 7.8, [255, 224, 152], 1.12);
}

function animAlamedaTajo(dyn, ox, oy, oz, t, boost) {
  dyn.fountainJets(ox, oy - 1.5, oz + 0.42, t, 0.72, 1.05, 6, boost);
}

/* ============================================================================
 * TILE 4 (-1, -1) — PALACIO DE MONDRAGÓN & JARDINES MUDÉJARES
 * ============================================================================ */
function buildPalacioMondragon(b) {
  b.baseSlab(6.0, 1.15, [216, 204, 182], [148, 134, 114], [94, 84, 72]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [212, 198, 174], { mat: MAT_STONE, group: 5 });

  const gM = b.nextGroup();
  // Claustro palaciego en U rodeando alberca de agua y azulejos
  b.box(-4.8, -4.8, 0.12,  4.8, -2.5, 3.45, CAL_BLANCA, { mat: MAT_WHITEWASH, group: gM });
  b.box(-4.8, -2.5, 0.12, -2.6,  3.8, 3.25, CAL_BLANCA, { mat: MAT_WHITEWASH, group: gM });
  b.box( 2.6, -2.5, 0.12,  4.8,  3.8, 3.25, CAL_BLANCA, { mat: MAT_WHITEWASH, group: gM });
  b.gableRoof(-4.88, -4.88, 4.88, -2.44, 3.45, 4.35, TEJA_SUR, { axis: 'x', gableColor: CAL_BLANCA, group: gM });
  b.gableRoof(-4.88, -2.55, -2.52, 3.88, 3.25, 4.05, TEJA_SUR, { axis: 'y', gableColor: CAL_BLANCA, group: gM });
  b.gableRoof( 2.52, -2.55,  4.88, 3.88, 3.25, 4.05, TEJA_SUR, { axis: 'y', gableColor: CAL_BLANCA, group: gM });
  // Torre mirador mudéjar con zócalo de azulejo
  b.box(-4.6, 2.2, 3.25, -2.6, 4.2, 5.45, BRIDGE_STONE, { mat: MAT_STONE, group: gM });
  b.pyramid(-3.6, 3.2, 5.45, 6.25, 1.08, 1.08, TEJA_SUR, { mat: MAT_SLATE, group: gM });
  b.box(-2.5, -2.45, 0.12, 2.5, -2.35, 1.15, AZULEJO_BLUE, { mat: MAT_AZULEJO, group: gM });

  // Alberca andalusí central con cipreses y macetas
  b.box(-1.2, -1.4, 0.10, 1.2, 2.8, 0.24, [52, 174, 198], { mat: MAT_WATER, group: 251 });
  b.tree(-1.8, 3.8, 0.12, 0.92, 'cypress', 7);
  b.tree( 1.8, 3.8, 0.12, 0.92, 'cypress', 19);
  b.flowerPot(-1.6, 0.5, 0.12, AZULEJO_BLUE, [232, 62, 84]);
  b.flowerPot( 1.6, 0.5, 0.12, AZULEJO_BLUE, [242, 168, 42]);
  b.addLight(0.0, 0.8, 3.4, 8.2, [255, 214, 140], 1.15);
}

/* ============================================================================
 * TILE 5 (+1, -1) — IGLESIA DE SANTA MARÍA LA MAYOR & PLAZA DUQUESA
 * ============================================================================ */
function buildPlazaDuquesa(b) {
  b.baseSlab(6.0, 1.15, [220, 210, 188], [152, 140, 122], [96, 86, 74]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [218, 208, 188], { mat: MAT_STONE, group: 5 });

  const gI = b.nextGroup();
  // Colegiata de Santa María la Mayor con su icónica triple galería porticada mirando a la plaza!
  b.box(-3.8, 0.6, 0.12, 3.8, 4.8, 4.45, BRIDGE_STONE, { mat: MAT_STONE, group: gI });
  b.gableRoof(-3.88, 0.52, 3.88, 4.88, 4.45, 5.55, TEJA_SUR, { axis: 'x', gableColor: BRIDGE_STONE, group: gI });
  // Galería porticada renacentista de arcos superpuestos (-y)
  b.colonnade(-3.2, 0.35, 3.2, 0.35, 0.12, 1.85, 6, CAL_BLANCA, { radius: 0.12, group: gI });
  b.colonnade(-3.2, 0.35, 3.2, 0.35, 2.05, 3.65, 6, CAL_BLANCA, { radius: 0.11, group: gI });
  b.box(-3.5, 0.22, 1.85, 3.5, 0.65, 2.05, BRIDGE_STONE, { mat: MAT_STONE, group: gI });
  // Torre campanario octogonal (antiguo alminar)
  b.box(2.3, 1.2, 4.45, 4.1, 3.0, 7.25, BRIDGE_STONE, { mat: MAT_STONE, group: gI });
  b.pyramid(3.2, 2.1, 7.25, 8.25, 0.96, 0.96, TEJA_SUR, { mat: MAT_SLATE, group: gI });
  b.box(2.85, 1.14, 6.25, 3.55, 3.06, 6.95, [255, 224, 146], { mat: MAT_EMISSIVE, param: 0.65, group: gI });

  // Naranjos en la Plaza Duquesa de Parcent + Ayuntamiento porticado
  for (const [tx, ty] of [[-4.2, -3.2], [-1.4, -3.2], [1.4, -3.2], [4.2, -3.2]]) {
    b.tree(tx, ty, 0.12, 0.88, 'park', Math.round(tx * 7));
  }
  b.bench(-2.6, -1.6, 0.12, 'x');
  b.bench( 2.6, -1.6, 0.12, 'x');
  b.streetLamp(0.0, -2.0, 0.12, 1.45, true);
  b.addLight(0.0, -0.4, 4.6, 9.2, [255, 218, 146], 1.28);
}

/* ============================================================================
 * TILE 6 (0, +1) — PUENTE VIEJO & ARCO DE FELIPE V
 * ============================================================================ */
function buildPuenteViejo(b) {
  b.baseSlab(6.0, 1.15, TAJO_DARK, [104, 90, 74], [80, 70, 58]);
  b.box(-6.0, -2.35, -0.35, 6.0, 2.35, 0.18, GUADALEVIN, { mat: MAT_WATER, group: 251 });

  b.box(-6.0, -6.0, 0.0, 6.0, -2.15, 2.85, TAJO_ROCK, { mat: MAT_STONE, group: 5 });
  b.box(-6.0,  2.15, 0.0, 6.0,  6.0, 2.85, TAJO_ROCK, { mat: MAT_STONE, group: 6 });

  const gV = b.nextGroup();
  // Puente Viejo de un solo ojo de piedra sobre el Guadalevín
  b.arch(0.0, 0.0, 0.10, 4.5, 1.85, 2.25, 3.05, 0.52, BRIDGE_STONE, { axis: 'y', atticH: 0.45, group: gV });
  b.box(-1.05, -5.8, 3.12, 1.05, 5.8, 3.36, [186, 178, 166], { mat: MAT_STONE, group: gV });
  // Arco de Felipe V (triple arco monumental con pináculos en la ribera sur)
  b.arch(0.0, 3.6, 2.85, 2.8, 0.85, 4.55, 5.25, 0.48, BRIDGE_STONE, { axis: 'x', atticH: 0.65, group: gV });
  for (const px of [-1.45, 0.0, 1.45]) {
    b.pyramid(px, 3.6, 5.90, 6.55, 0.24, 0.24, BRIDGE_STONE, { mat: MAT_STONE, group: gV });
  }
  b.tree(-4.2, -4.0, 2.85, 1.02, 'cypress', 15);
  b.tree( 4.2, -3.8, 2.85, 1.00, 'park', 31);
  b.streetLamp(-1.2, 2.6, 2.85, 1.4, true);
  b.streetLamp( 1.2, 2.6, 2.85, 1.4, true);
  b.addLight(0.0, 3.2, 4.8, 8.6, [255, 212, 140], 1.18);
}

/* ============================================================================
 * TILE 7 (-1, +1) — BAÑOS ÁRABES DE RONDA (BÓVEDAS CON LUCERNARIOS ESTRELLA)
 * ============================================================================ */
function buildBanosArabes(b) {
  b.baseSlab(6.0, 1.15, [144, 164, 96], [116, 126, 90], [84, 82, 70]);
  b.box(-6.0, -2.35, -0.35, 6.0, 1.65, 0.18, GUADALEVIN, { mat: MAT_WATER, group: 251 });
  b.box(-6.0, -6.0, 0.0, 6.0, -2.25, 0.65, [136, 166, 92], { mat: MAT_FOLIAGE, group: 5 });
  b.box(-6.0,  1.65, 0.0, 6.0,  6.0, 0.65, [198, 184, 156], { mat: MAT_STONE, group: 6 });

  const gB = b.nextGroup();
  // Conjunto nazarí de ladrillo con 3 bóvedas paralelas y lucernarios iluminados por la noche!
  b.box(-3.6, 2.0, 0.65, 3.2, 5.4, 2.35, [198, 118, 82], { mat: MAT_BRICK, group: gB });
  for (let i = 0; i < 3; i++) {
    const bx = -2.4 + i * 2.2;
    b.dome(bx, 3.7, 2.35, 0.96, 0.72, 10, 3, [186, 104, 72], { mat: MAT_BRICK, group: gB });
    b.box(bx - 0.14, 3.56, 3.00, bx + 0.14, 3.84, 3.16, [255, 224, 144], { mat: MAT_EMISSIVE, param: 0.72, group: gB });
  }
  // Torre de la noria hidráulica conectada al arroyo mediante acueductillo de ladrillo
  b.box(3.3, 2.2, 0.65, 4.9, 4.2, 4.15, [192, 112, 78], { mat: MAT_BRICK, group: gB });
  b.arch(2.2, 3.2, 0.65, 2.2, 0.62, 1.95, 2.45, 0.24, [192, 112, 78], { axis: 'x', group: gB });
  b.tree(-4.5, -4.0, 0.65, 1.05, 'cypress', 21);
  b.tree( 3.8, -4.2, 0.65, 1.05, 'park', 43);
  b.addLight(0.0, 3.7, 3.4, 8.0, [255, 206, 128], 1.15);
}

/* ============================================================================
 * TILE 8 (+1, +1) — SERRANÍA DE RONDA & PUERTA DE ALMOCÁBAR
 * ============================================================================ */
function buildSerraniaRonda(b) {
  b.baseSlab(6.0, 1.15, [154, 170, 96], [124, 134, 86], [88, 84, 72]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [148, 168, 92], { mat: MAT_FOLIAGE, group: 5 });

  // Puerta fortificada de Almocábar (dos torres cilíndricas flanqueando el arco)
  const gA = b.nextGroup();
  b.cylinder(-1.75, -1.2, 0.12, 4.35, 0.92, 0.88, 10, BRIDGE_STONE, { mat: MAT_STONE, group: gA });
  b.cylinder( 1.75, -1.2, 0.12, 4.35, 0.92, 0.88, 10, BRIDGE_STONE, { mat: MAT_STONE, group: gA });
  b.arch(0.0, -1.2, 0.12, 2.4, 1.15, 2.35, 3.15, 0.42, BRIDGE_STONE, { axis: 'x', atticH: 0.72, group: gA });
  b.box(-5.6, -1.65, 0.12, -2.4, -0.75, 2.85, BRIDGE_STONE, { mat: MAT_STONE, group: gA });
  b.box( 2.4, -1.65, 0.12,  5.6, -0.75, 2.85, BRIDGE_STONE, { mat: MAT_STONE, group: gA });

  // Cumbres calizas de la Serranía de Ronda + olivar andaluz
  b.pyramid(-2.4, 3.4, 0.12, 5.25, 3.2, 2.2, TAJO_ROCK, { mat: MAT_STONE, group: 8 });
  b.pyramid( 2.6, 3.6, 0.12, 4.35, 2.8, 2.0, [164, 148, 122], { mat: MAT_STONE, group: 8 });
  for (const [tx, ty] of [[-4.2, -4.2], [-1.2, -4.4], [1.8, -4.2], [4.4, -4.0], [0.2, 1.8]]) {
    b.tree(tx, ty, 0.12, 0.92, 'park', Math.round(tx * 9 + ty * 5));
  }
  b.streetLamp(0.0, -3.0, 0.12, 1.4, true);
  b.addLight(0.0, -1.2, 3.6, 8.2, [255, 214, 138], 1.15);
}

function animateRondaCrossTile(dyn, t, assemble) {
  if (assemble < 0.78) return;
  // Buitres / vencejos planeando sobre el abismo del Tajo de Ronda
  dyn.birdFlock(0.0, 0.0, 10.6, 8.8, t, 6, 0.36, 2.1);
}

export const RONDA_CITY = {
  id: 'ronda',
  name: 'Ronda',
  short: 'RON',
  coords: [36.74, -5.16],
  tileSize: TILE_SIZE,
  waterLevel: 0.18,
  mistBoost: 0.04,
  droneTour: [
    { target: [0.0, 0.0, 3.4], dist: 15.6, yaw: -1.25, pitch: 0.24 },
    { target: [-11.5, 1.5, 5.4], dist: 16.5, yaw: -0.68, pitch: 0.26 },
    { target: [12.0, 0.0, 2.8], dist: 17.5, yaw: 0.65, pitch: 0.34 },
    { target: [0.0, 11.5, 3.4], dist: 18.0, yaw: -2.10, pitch: 0.28 },
  ],
  tiles: [
    { id: 'puente-nuevo', title: 'Puente Nuevo & El Tajo', col: 0, row: 0, order: 0, build: buildPuenteNuevo, anim: animPuenteNuevo },
    { id: 'casas-colgadas-ronda', title: 'Casas Colgadas & Balcón', col: -1, row: 0, order: 1, build: buildCasasColgadasRonda },
    { id: 'plaza-toros-ronda', title: 'Real Maestranza (Plaza Toros)', col: 1, row: 0, order: 2, build: buildPlazaTorosRonda },
    { id: 'alameda-tajo', title: 'Alameda del Tajo', col: 0, row: -1, order: 3, build: buildAlamedaTajo, anim: animAlamedaTajo },
    { id: 'palacio-mondragon', title: 'Palacio de Mondragón', col: -1, row: -1, order: 4, build: buildPalacioMondragon },
    { id: 'plaza-duquesa', title: 'Santa María la Mayor', col: 1, row: -1, order: 5, build: buildPlazaDuquesa },
    { id: 'puente-viejo', title: 'Puente Viejo & Felipe V', col: 0, row: 1, order: 6, build: buildPuenteViejo },
    { id: 'banos-arabes', title: 'Baños Árabes', col: -1, row: 1, order: 7, build: buildBanosArabes },
    { id: 'serrania-ronda', title: 'Serranía & Almocábar', col: 1, row: 1, order: 8, build: buildSerraniaRonda },
  ],
  animateCrossTile: animateRondaCrossTile,
};
