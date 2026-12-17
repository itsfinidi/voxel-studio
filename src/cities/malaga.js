/**
 * Voxel Studio v7.0 — Ciudad Modular #17: MÁLAGA (3×3 · Costa del Sol, Alcazaba & Cubo Pompidou)
 *
 * Distribución mediterránea entre los montes de Gibralfaro y el Puerto de Málaga:
 *   (-1,-1) Calle Larios & Constitución | (0,-1) Mercado de Atarazanas      | (+1,-1) Jardín Botánico Concepción
 *   (-1, 0) Catedral «La Manquita»      | (0, 0) Alcazaba & Teatro Romano   | (+1, 0) Castillo de Gibralfaro
 *   (-1,+1) Palmera Sorpresas & Puerto  | (0,+1) Muelle Uno & Cubo Pompidou | (+1,+1) La Farola & La Malagueta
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

const ALCAZABA_STONE = [204, 172, 134];
const ALCAZABA_DARK = [164, 132, 98];
const SAND_GOLD = [238, 214, 162];
const MED_WATER = [36, 146, 188];
const CAL_COSTA = [246, 244, 236];
const TEJA_SOL = [194, 96, 60];
const COATS = [
  [234, 72, 68], [46, 152, 212], [244, 198, 52], [68, 174, 104],
  [244, 240, 230], [218, 86, 142], [238, 134, 48], [86, 98, 166],
];

/* ============================================================================
 * TILE 0 (0, 0) — ALCAZABA DE MÁLAGA & TEATRO ROMANO
 * ============================================================================ */
function buildAlcazabaTeatro(b) {
  b.baseSlab(6.0, 1.15, [196, 184, 162], [148, 132, 110], [96, 84, 70]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [212, 202, 182], { mat: MAT_STONE, group: 5 });

  // Colina escalonada de la Alcazaba al este/norte (+x)
  const gA = b.nextGroup();
  b.box(-0.6, -5.2, 0.12, 5.6, 5.2, 2.35, [136, 156, 88], { mat: MAT_FOLIAGE, topColor: [148, 172, 96], group: gA });
  b.box( 0.8, -4.4, 2.35, 5.4, 4.4, 4.15, ALCAZABA_STONE, { mat: MAT_STONE, group: gA });
  // Murallas almenadas dobles y Torres Nazaríes de la Alcazaba
  b.box(-0.75, -5.2, 0.12, -0.15, 5.2, 2.95, ALCAZABA_STONE, { mat: MAT_STONE, group: gA });
  for (const [tx, ty, h] of [[-0.45, -4.4, 4.25], [-0.45, 0.6, 4.45], [-0.45, 4.4, 4.25], [2.4, -3.4, 5.85], [4.4, 0.4, 6.45], [2.8, 3.6, 5.75]]) {
    b.box(tx - 0.72, ty - 0.72, 0.12, tx + 0.72, ty + 0.72, h, ALCAZABA_STONE, { mat: MAT_STONE, group: gA });
    b.box(tx - 0.78, ty - 0.78, h - 0.18, tx + 0.78, ty + 0.78, h + 0.08, ALCAZABA_DARK, { mat: MAT_STONE, group: gA });
  }
  // Palacios Nazaríes en la cima con patios y alberca
  b.box(1.4, -1.8, 4.15, 4.2, 2.2, 5.45, CAL_COSTA, { mat: MAT_WHITEWASH, group: gA });
  b.gableRoof(1.34, -1.86, 4.26, 2.26, 5.45, 6.15, TEJA_SOL, { axis: 'y', gableColor: CAL_COSTA, group: gA });

  // TEATRO ROMANO semicircular excavado al pie de la Alcazaba (oeste -x)!
  const gT = b.nextGroup();
  const tiers = 5;
  for (let r = 0; r < tiers; r++) {
    const rad = 1.6 + r * 0.65;
    const zH = 0.35 + r * 0.38;
    const segs = 10;
    for (let i = 0; i < segs; i++) {
      const a0 = -Math.PI * 0.5 + (i / segs) * Math.PI;
      const a1 = -Math.PI * 0.5 + ((i + 1) / segs) * Math.PI;
      const mx = -4.2 + Math.cos((a0 + a1) * 0.5) * rad;
      const my = Math.sin((a0 + a1) * 0.5) * rad;
      b.box(mx - 0.36, my - 0.36, 0.12, mx + 0.36, my + 0.36, zH, [224, 210, 182], { mat: MAT_STONE, group: gT });
    }
  }
  // Proscenio de piedra frente a la orchestra
  b.box(-5.3, -2.8, 0.12, -4.75, 2.8, 0.68, ALCAZABA_DARK, { mat: MAT_STONE, group: gT });

  b.tree(0.2, -3.4, 2.35, 0.92, 'cypress', 11);
  b.tree(0.2,  3.2, 2.35, 0.92, 'cypress', 23);
  b.palmTree(-5.2, -4.6, 0.12, 0.95, 7);
  b.palmTree(-5.2,  4.6, 0.12, 0.95, 19);
  b.addLight(2.4, 0.0, 6.2, 10.6, [255, 212, 136], 1.45);
  b.addLight(-3.2, 0.0, 2.8, 8.2, [255, 220, 148], 1.18);
}

/* ============================================================================
 * TILE 1 (0, +1) — MUELLE UNO & EL CUBO DEL CENTRE POMPIDOU (GUIÑO RUBIK!)
 * ============================================================================ */
function buildMuellePompidou(b) {
  b.baseSlab(6.0, 1.15, [224, 216, 200], [164, 156, 142], [96, 94, 88]);

  // Dársena azul del Puerto de Málaga (sur +y) + paseo peatonal de Muelle Uno (norte -y)
  b.box(-6.0, 0.8, -0.35, 6.0, 6.0, 0.18, MED_WATER, { mat: MAT_WATER, group: 251 });
  b.box(-6.0, -6.0, 0.0, 6.0, 0.95, 0.56, [228, 222, 208], { mat: MAT_STONE, group: 5 });

  // ICONO MUNDIAL: ¡EL CUBO DE COLORES DEL CENTRE POMPIDOU MÁLAGA (3×3 cristales de colores)!
  const gCube = b.nextGroup();
  // Basamento blanco moderno acristalado
  b.box(-3.6, -4.6, 0.56, 3.6, -0.2, 1.65, CAL_COSTA, { mat: MAT_WHITEWASH, group: gCube });
  // El gran Cubo de cristal multicolor (3.4 × 3.4 × 3.4 m) dividido en cuadrículas tipo Rubik!
  const pomColors = [
    [232, 54, 62], [42, 148, 224], [246, 204, 48],
    [52, 184, 104], [244, 128, 38], [168, 72, 206],
    [244, 242, 232], [38, 198, 212], [236, 78, 148],
  ];
  const cell = 1.04;
  for (let ix = 0; ix < 3; ix++) {
    for (let iz = 0; iz < 3; iz++) {
      const c1 = pomColors[(ix * 3 + iz) % pomColors.length];
      const c2 = pomColors[((ix + 2) * 3 + iz + 1) % pomColors.length];
      const x0 = -1.56 + ix * cell;
      const z0 = 1.65 + iz * cell;
      // Cara frontal (+y) y trasera (-y)
      b.box(x0 + 0.04, -3.96, z0 + 0.04, x0 + cell - 0.04, -0.84, z0 + cell - 0.04, c1, {
        mat: MAT_AZULEJO, group: gCube,
      });
      // Cara lateral alterna de colores vivos
      b.box(-1.58, -3.92 + ix * cell, z0 + 0.04, 1.58, -3.92 + (ix + 1) * cell - 0.08, z0 + cell - 0.04, c2, {
        mat: MAT_AZULEJO, group: gCube,
      });
    }
  }
  // Marco metálico blanco crispando las aristas del Cubo Pompidou + luz interior nocturna!
  b.box(-1.62, -4.02, 4.74, 1.62, -0.78, 4.86, [244, 246, 250], { mat: MAT_METAL, group: gCube });
  b.box(-0.9, -3.2, 2.2, 0.9, -1.6, 4.2, [255, 242, 198], { mat: MAT_EMISSIVE, param: 0.72, group: gCube });

  // Tiendas blancas de Muelle Uno + palmeras + bolardos del muelle
  b.box(-5.6, -5.6, 0.56, -4.0, -2.0, 2.25, CAL_COSTA, { mat: MAT_WHITEWASH, group: 8 });
  b.box( 4.0, -5.6, 0.56,  5.6, -2.0, 2.25, CAL_COSTA, { mat: MAT_WHITEWASH, group: 8 });
  b.palmTree(-4.8, -0.4, 0.56, 1.08, 12);
  b.palmTree( 4.8, -0.4, 0.56, 1.08, 28);
  b.streetLamp(-2.6, 0.4, 0.56, 1.35, true);
  b.streetLamp( 2.6, 0.4, 0.56, 1.35, true);
  b.addLight(0.0, -2.4, 4.6, 10.5, [255, 232, 186], 1.42);
}

function animMuellePompidou(dyn, ox, oy, oz, t, boost, env) {
  // Veleros y yates surcando la dársena frente al Cubo Pompidou
  const u = (t * 0.055) % 1;
  dyn.sailboat(ox - 4.8 + u * 9.6, oy + 3.6, oz + 0.18, 0, t, [244, 246, 250], [255, 248, 234]);
  dyn.sailboat(ox + 3.2, oy + 2.4, oz + 0.18, Math.PI * 0.85, t * 0.7, [52, 114, 186], [248, 244, 236]);
  for (let i = 0; i < 4; i++) {
    const pu = (t * 0.065 + i * 0.24) % 1;
    const px = -4.2 + (i % 2 === 0 ? pu : 1 - pu) * 8.4;
    dyn.pedestrian(ox + px, oy + 0.22, oz + 0.56, i % 2 === 0 ? 0 : Math.PI, t * 7.4 + i, COATS[i], [56, 62, 76], [58, 44, 34], env.weather);
  }
}

/* ============================================================================
 * TILE 2 (-1, 0) — CATEDRAL DE MÁLAGA («LA MANQUITA»)
 * ============================================================================ */
function buildCatedralMalaga(b) {
  b.baseSlab(6.0, 1.15, [224, 214, 194], [162, 148, 126], [102, 92, 78]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [222, 212, 192], { mat: MAT_STONE, group: 5 });

  const gC = b.nextGroup();
  // Gran basílica renacentista de piedra clara dorada
  b.box(-3.6, -2.6, 0.12, 3.8, 2.6, 4.45, [232, 216, 184], { mat: MAT_STONE, group: gC });
  b.gableRoof(-3.65, -2.65, 3.85, 2.65, 4.45, 5.35, TEJA_SOL, { axis: 'x', gableColor: [232, 216, 184], group: gC });
  b.windowsOnWall('y', -2.62, -2.8, 3.0, 1.5, 3.8, 5, 2, { side: -1, winW: 0.28, winH: 0.52, seed: 37, group: gC });

  // TORRE NORTE TERMINADA (84 m — altísima con cuerpo octogonal y cupulín!)
  b.box(-4.2, 0.8, 0.12, -2.2, 2.8, 6.85, [236, 222, 192], { mat: MAT_STONE, group: gC });
  b.cylinder(-3.2, 1.8, 6.85, 8.35, 0.86, 0.80, 8, [238, 226, 198], { mat: MAT_STONE, group: gC });
  b.dome(-3.2, 1.8, 8.35, 0.80, 0.95, 8, 3, TEJA_SOL, { mat: MAT_SLATE, group: gC });
  b.box(-3.55, 0.74, 5.65, -2.85, 2.86, 6.45, [255, 224, 148], { mat: MAT_EMISSIVE, param: 0.65, group: gC });

  // TORRE SUR INACABADA («La Manquita» — se queda a mitad de altura con remate plano!)
  b.box(-4.2, -2.8, 0.12, -2.2, -0.8, 4.95, [224, 206, 174], { mat: MAT_STONE, group: gC });

  // Jardines de la Catedral con naranjos y palmeras
  b.palmTree(4.6, -4.4, 0.12, 1.05, 5);
  b.palmTree(4.6,  4.4, 0.12, 1.05, 17);
  b.tree(-4.8, -4.6, 0.12, 0.92, 'park', 23);
  b.streetLamp(-4.6, 0.0, 0.12, 1.45, true);
  b.addLight(-1.2, 0.0, 6.2, 10.5, [255, 218, 148], 1.42);
}

/* ============================================================================
 * TILE 3 (+1, 0) — CASTILLO DE GIBRALFARO
 * ============================================================================ */
function buildGibralfaro(b) {
  b.baseSlab(6.0, 1.15, [132, 158, 86], [108, 126, 78], [82, 82, 68]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [126, 156, 84], { mat: MAT_FOLIAGE, group: 5 });

  // Monte Gibralfaro escalonado cubierto de pinos mediterráneos
  const gG = b.nextGroup();
  b.box(-4.6, -4.6, 0.12, 4.6, 4.6, 2.65, [138, 154, 90], { mat: MAT_FOLIAGE, taper: 0.18, group: gG });
  b.box(-3.2, -3.2, 2.65, 3.2, 3.2, 4.45, ALCAZABA_STONE, { mat: MAT_STONE, group: gG });
  // Murallas almenadas y Torre Mayor de Gibralfaro en lo más alto!
  b.box(-1.6, -1.6, 4.45, 1.6, 1.6, 6.85, ALCAZABA_STONE, { mat: MAT_STONE, group: gG });
  b.box(-1.72, -1.72, 6.65, 1.72, 1.72, 6.98, ALCAZABA_DARK, { mat: MAT_STONE, group: gG });
  // Coracha en zigzag bajando hacia la Alcazaba (-x)
  b.box(-5.8, -0.9, 0.12, -3.0, -0.2, 3.25, ALCAZABA_STONE, { mat: MAT_STONE, group: gG });
  b.box(-5.8,  0.4, 0.12, -3.0,  1.1, 3.25, ALCAZABA_STONE, { mat: MAT_STONE, group: gG });

  for (const [tx, ty] of [[-4.4, -4.4], [4.4, -4.4], [-4.4, 4.4], [4.4, 4.4], [0.0, -4.8], [0.0, 4.8]]) {
    b.tree(tx, ty, 0.12, 1.12, 'cypress', Math.round(tx * 7 + ty * 5));
  }
  b.addLight(0.0, 0.0, 7.2, 9.8, [255, 212, 138], 1.32);
}

/* ============================================================================
 * TILE 4 (+1, +1) — LA FAROLA & PLAYA DE LA MALAGUETA
 * ============================================================================ */
function buildFarolaMalagueta(b) {
  b.baseSlab(6.0, 1.15, SAND_GOLD, [186, 166, 128], [108, 98, 82]);

  // Mar Mediterráneo + playa dorada en curva + espigón de La Farola!
  b.box(-6.0, 0.8, -0.35, 6.0, 6.0, 0.18, MED_WATER, { mat: MAT_WATER, group: 251 });
  b.box(-6.0, -6.0, 0.0, 6.0, 1.15, 0.34, SAND_GOLD, { mat: MAT_STONE, group: 5 });
  // Espigón de piedra adentrándose en el mar al oeste (-x)
  b.box(-5.2, -2.4, 0.0, -2.4, 4.6, 0.62, [196, 188, 172], { mat: MAT_STONE, group: 6 });

  // LA FAROLA DE MÁLAGA (faro blanco icónico cilíndrico con linterna roja y luz giratoria!)
  const gF = b.nextGroup();
  b.box(-4.6, 1.4, 0.62, -3.0, 3.0, 1.85, CAL_COSTA, { mat: MAT_WHITEWASH, group: gF });
  b.cylinder(-3.8, 2.2, 1.85, 6.25, 0.66, 0.48, 12, CAL_COSTA, { mat: MAT_WHITEWASH, group: gF });
  b.cylinder(-3.8, 2.2, 6.25, 6.85, 0.52, 0.52, 12, [255, 240, 178], { mat: MAT_EMISSIVE, param: 0.95, group: gF });
  b.dome(-3.8, 2.2, 6.85, 0.56, 0.55, 10, 3, [202, 54, 48], { mat: MAT_METAL, group: gF });

  // Chiringuito de espetos + sombrillas coloridas + palmeral de La Malagueta
  b.box(1.2, -3.8, 0.34, 4.6, -1.8, 1.75, CAL_COSTA, { mat: MAT_WHITEWASH, group: 8 });
  b.gableRoof(1.0, -4.0, 4.8, -1.6, 1.75, 2.35, [214, 178, 108], { axis: 'x', gableColor: CAL_COSTA, group: 8 });
  for (const [ux, uy, col] of [[0.2, -0.2, [232, 68, 56]], [2.2, -0.1, [48, 146, 214]], [4.2, -0.2, [244, 198, 48]]]) {
    b.cylinder(ux, uy, 0.34, 1.15, 0.05, 0.05, 6, [142, 102, 62], { mat: MAT_STONE, group: 9 });
    b.pyramid(ux, uy, 1.05, 1.42, 0.62, 0.62, col, { mat: MAT_PLASTER, group: 9 });
  }
  b.palmTree(-1.2, -4.4, 0.34, 1.15, 3);
  b.palmTree( 1.8, -5.0, 0.34, 1.12, 14);
  b.palmTree( 4.8, -4.6, 0.34, 1.15, 29);
  b.addLight(-3.8, 2.2, 6.6, 11.5, [255, 236, 168], 1.55);
}

function animFarolaMalagueta(dyn, ox, oy, oz, t, boost) {
  dyn.waveSplash(ox + 2.2, oy + 1.05, oz + 0.19, t, 0, -1, 5.8, boost);
  dyn.surfer(ox + 2.6 + Math.sin(t * 0.7) * 1.4, oy + 3.4, oz + 0.20, 0.2, t, [244, 198, 48]);
}

/* ============================================================================
 * TILE 5 (-1, +1) — PALMERA DE LAS SORPRESAS & PUERTO DE MÁLAGA
 * ============================================================================ */
function buildPuertoMalaga(b) {
  b.baseSlab(6.0, 1.15, [224, 216, 200], [162, 154, 140], [96, 94, 88]);
  b.box(-6.0, 0.8, -0.35, 6.0, 6.0, 0.18, MED_WATER, { mat: MAT_WATER, group: 251 });
  b.box(-6.0, -6.0, 0.0, 6.0, 0.95, 0.56, [226, 220, 206], { mat: MAT_STONE, group: 5 });

  // Pérgola blanca ondulante de la Palmera de las Sorpresas (Muelle 2)
  const gP = b.nextGroup();
  for (let i = 0; i < 6; i++) {
    const px = -4.6 + i * 1.84;
    const waveZ = 2.65 + Math.sin(i * 1.15) * 0.42;
    b.cylinder(px, -1.6, 0.56, waveZ, 0.14, 0.14, 6, CAL_COSTA, { mat: MAT_METAL, group: gP });
    b.box(px - 0.96, -2.9, waveZ, px + 0.96, -0.3, waveZ + 0.22, CAL_COSTA, { mat: MAT_WHITEWASH, group: gP });
  }
  for (const px of [-4.4, -1.4, 1.6, 4.4]) {
    b.palmTree(px, -4.4, 0.56, 1.10, Math.round(px * 7));
  }
  b.streetLamp(-3.0, 0.4, 0.56, 1.35, true);
  b.streetLamp( 3.0, 0.4, 0.56, 1.35, true);
  b.addLight(0.0, -1.6, 3.2, 8.6, [224, 240, 255], 1.15);
}

function animPuertoMalaga(dyn, ox, oy, oz, t, boost, env) {
  const u = (t * 0.045 + 0.25) % 1;
  dyn.ferry(ox + 4.8 - u * 9.6, oy + 3.6, oz + 0.18, Math.PI, t, env.nightFactor, [246, 248, 252], [44, 128, 204]);
}

/* ============================================================================
 * TILE 6 (-1, -1) — CALLE LARIOS & PLAZA DE LA CONSTITUCIÓN
 * ============================================================================ */
function buildCalleLarios(b) {
  b.baseSlab(6.0, 1.15, [224, 214, 194], [164, 152, 132], [102, 92, 78]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [232, 224, 208], { mat: MAT_STONE, group: 5 });

  // Elegante avenida peatonal simétrica de Calle Larios con edificios decimonónicos y arcos de luces!
  const gL = b.nextGroup();
  for (const side of [-1, 1]) {
    const x0 = side < 0 ? -5.5 : 1.9;
    const x1 = side < 0 ? -1.9 : 5.5;
    b.box(x0, -5.2, 0.12, x1, 5.2, 3.95, [238, 214, 174], { mat: MAT_PLASTER, group: gL });
    b.gableRoof(x0 - 0.05, -5.25, x1 + 0.05, 5.25, 3.95, 4.65, TEJA_SOL, { axis: 'y', gableColor: [238, 214, 174], group: gL });
    b.windowsOnWall('x', side < 0 ? x1 : x0, -4.6, 4.6, 1.1, 3.5, 6, 2, { side: -side, winW: 0.26, winH: 0.48, seed: side < 0 ? 19 : 53, group: gL });
  }
  // Arcos luminosos festivos cruzando sobre Calle Larios (icónicos en Navidad y Feria!)
  for (const ly of [-3.4, -1.1, 1.2, 3.5]) {
    b.box(-1.9, ly - 0.08, 3.35, 1.9, ly + 0.08, 3.55, [255, 224, 132], { mat: MAT_EMISSIVE, param: 0.85, group: gL });
  }
  b.addLight(0.0, 0.0, 3.8, 10.2, [255, 218, 134], 1.42);
}

/* ============================================================================
 * TILE 7 (0, -1) — MERCADO DE ATARAZANAS (ARCO NAZARÍ & VIDRIERA!)
 * ============================================================================ */
function buildAtarazanas(b) {
  b.baseSlab(6.0, 1.15, [222, 212, 192], [160, 148, 128], [100, 90, 76]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [218, 208, 188], { mat: MAT_STONE, group: 5 });

  const gM = b.nextGroup();
  // Nave de hierro decimonónica + enorme vidriera multicolor de colores malagueños!
  b.box(-4.4, -2.6, 0.12, 4.4, 4.2, 3.25, [76, 98, 108], { mat: MAT_METAL, group: gM });
  b.gableRoof(-4.48, -2.68, 4.48, 4.28, 3.25, 4.75, [186, 198, 208], { axis: 'y', gableColor: [76, 98, 108], group: gM });
  b.box(-3.6, 4.18, 0.85, 3.6, 4.30, 3.65, [242, 184, 72], { mat: MAT_STAINED_GLASS, param: 0.45, group: gM });
  // Puerta Nazarí de mármol blanco en arco de herradura (-y)
  b.arch(0.0, -2.8, 0.12, 2.4, 0.85, 1.95, 2.75, 0.42, CAL_COSTA, { axis: 'x', atticH: 0.65, group: gM });
  // Puestos de frutas y flores fuera del mercado
  b.marketStall(-3.6, -4.4, 0.12, [232, 68, 56]);
  b.marketStall( 3.6, -4.4, 0.12, [46, 152, 208]);
  b.streetLamp(-1.8, -4.2, 0.12, 1.4, true);
  b.streetLamp( 1.8, -4.2, 0.12, 1.4, true);
  b.addLight(0.0, 4.0, 3.2, 8.6, [255, 212, 138], 1.25);
}

/* ============================================================================
 * TILE 8 (+1, -1) — JARDÍN BOTÁNICO LA CONCEPCIÓN
 * ============================================================================ */
function buildJardinConcepcion(b) {
  b.baseSlab(6.0, 1.15, [122, 166, 88], [102, 132, 76], [78, 84, 68]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [118, 164, 84], { mat: MAT_FOLIAGE, group: 5 });

  // Mirador clásico con cúpula blanca + estanque tropical + palmeras y glicinias!
  b.cylinder(0.0, 2.2, 0.12, 0.55, 2.25, 2.25, 12, CAL_COSTA, { mat: MAT_STONE, group: 6 });
  b.colonnade(-1.6, 2.2, 1.6, 2.2, 0.55, 2.55, 5, CAL_COSTA, { radius: 0.11, group: 6 });
  b.dome(0.0, 2.2, 2.55, 1.85, 1.15, 10, 3, [64, 152, 136], { mat: MAT_AZULEJO, group: 6 });
  b.box(-3.2, -3.6, 0.0, 3.2, -1.0, 0.18, [54, 178, 198], { mat: MAT_WATER, group: 251 });
  for (const [px, py] of [[-4.4, -4.2], [-4.4, 3.4], [4.4, -4.2], [4.4, 3.4]]) {
    b.palmTree(px, py, 0.12, 1.12, Math.round(px * 5 + py * 7));
  }
  b.tree(-3.8, 0.0, 0.12, 1.05, 'park', 11);
  b.tree( 3.8, 0.0, 0.12, 1.05, 'park', 27);
  b.addLight(0.0, 2.2, 3.0, 8.2, [196, 242, 232], 1.12);
}

function animateMalagaCrossTile(dyn, t, assemble) {
  if (assemble < 0.78) return;
  dyn.birdFlock(2.0, 8.0, 9.8, 8.2, t, 6, 0.38, 4.4);
}

export const MALAGA_CITY = {
  id: 'malaga',
  name: 'Málaga',
  short: 'MLG',
  coords: [36.72, -4.42],
  tileSize: TILE_SIZE,
  waterLevel: 0.18,
  mistBoost: 0.03,
  droneTour: [
    { target: [0.0, 12.0, 3.2], dist: 15.2, yaw: 0.62, pitch: 0.28 },
    { target: [0.0, 0.0, 4.0], dist: 16.5, yaw: 1.45, pitch: 0.28 },
    { target: [-12.0, 0.0, 4.6], dist: 17.5, yaw: 2.25, pitch: 0.26 },
    { target: [12.0, 12.0, 3.8], dist: 17.2, yaw: -0.42, pitch: 0.26 },
  ],
  tiles: [
    { id: 'alcazaba-teatro', title: 'Alcazaba & Teatro Romano', col: 0, row: 0, order: 0, build: buildAlcazabaTeatro },
    { id: 'muelle-pompidou', title: 'Muelle Uno & Cubo Pompidou', col: 0, row: 1, order: 1, build: buildMuellePompidou, anim: animMuellePompidou },
    { id: 'catedral-malaga', title: 'Catedral «La Manquita»', col: -1, row: 0, order: 2, build: buildCatedralMalaga },
    { id: 'gibralfaro', title: 'Castillo de Gibralfaro', col: 1, row: 0, order: 3, build: buildGibralfaro },
    { id: 'farola-malagueta', title: 'La Farola & Malagueta', col: 1, row: 1, order: 4, build: buildFarolaMalagueta, anim: animFarolaMalagueta },
    { id: 'puerto-malaga', title: 'Palmera Sorpresas & Puerto', col: -1, row: 1, order: 5, build: buildPuertoMalaga, anim: animPuertoMalaga },
    { id: 'calle-larios', title: 'Calle Larios & Luces', col: -1, row: -1, order: 6, build: buildCalleLarios },
    { id: 'mercado-atarazanas', title: 'Mercado de Atarazanas', col: 0, row: -1, order: 7, build: buildAtarazanas },
    { id: 'jardin-concepcion', title: 'Jardín La Concepción', col: 1, row: -1, order: 8, build: buildJardinConcepcion },
  ],
  animateCrossTile: animateMalagaCrossTile,
};
