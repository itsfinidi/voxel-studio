/**
 * Voxel Studio v10.0 — Ciudad Modular #22: ALICANTE (3×3 · Castillo Santa Bárbara, Explanada, Postiguet & Tabarca)
 *
 * Distribución escénica entre el Monte Benacantil y el Mediterráneo luminoso:
 *   (-1,-1) Barrio de Santa Cruz       | (0,-1) Concatedral San Nicolás     | (+1,-1) Mercado Central Modernista
 *   (-1, 0) Ayuntamiento & Plaza       | (0, 0) Castillo Santa Bárbara      | (+1, 0) Playa del Postiguet
 *   (-1,+1) Explanada de España        | (0,+1) Puerto Deportivo & Marina   | (+1,+1) Isla de Tabarca & Faro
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
  MAT_STONE,
  MAT_WATER,
  MAT_WHITEWASH,
} from '../webgl-voxel.js';

export const TILE_SIZE = 12.0;

const BENACANTIL = [184, 166, 134];
const BENACANTIL_DARK = [138, 122, 96];
const CASTILLO_STONE = [218, 198, 158];
const CAL_LEVANTINA = [248, 244, 234];
const CUPULA_AZUL = [38, 114, 194];
const MEDITERRANEO = [34, 152, 188];
const ARENA_ORO = [242, 218, 164];
const TEJA_MED = [194, 96, 58];
const COATS = [
  [216, 68, 56], [52, 126, 188], [238, 184, 58], [64, 152, 88],
  [234, 232, 224], [198, 92, 132], [224, 124, 52], [74, 88, 146],
];

/* ============================================================================
 * TILE 0 (0, 0) — CASTILLO DE SANTA BÁRBARA SOBRE EL MONTE BENACANTIL!
 * ============================================================================ */
function buildSantaBarbara(b) {
  b.baseSlab(6.0, 1.15, BENACANTIL_DARK, [122, 108, 86], [84, 76, 64]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [196, 182, 150], { mat: MAT_STONE, group: 5 });

  // Peñón esculpido escalonado del Monte Benacantil (166 m sobre el mar!)
  const gR = b.nextGroup();
  b.box(-5.2, -5.2, 0.12, 5.2, 5.2, 2.25, BENACANTIL, { mat: MAT_STONE, taper: 0.18, group: gR });
  b.box(-4.2, -4.0, 2.25, 4.2, 4.0, 4.35, [194, 176, 142], { mat: MAT_STONE, taper: 0.16, group: gR });

  const gC = b.nextGroup();
  // Recinto fortificado escalonado: Torreta (Torre del Homenaje), Baluarte de la Mina y murallas almenadas
  b.box(-3.4, -3.1, 4.35, 3.4, 3.1, 5.95, CASTILLO_STONE, { mat: MAT_STONE, group: gC });
  b.box(-1.65, -1.65, 5.95, 1.65, 1.65, 8.35, [226, 208, 168], { mat: MAT_STONE, group: gC });
  for (let i = 0; i < 4; i++) {
    b.box(-1.55 + i * 0.85, -1.62, 8.35, -1.15 + i * 0.85, -1.32, 8.75, CASTILLO_STONE, { mat: MAT_STONE, group: gC });
    b.box(-1.55 + i * 0.85,  1.32, 8.35, -1.15 + i * 0.85,  1.62, 8.75, CASTILLO_STONE, { mat: MAT_STONE, group: gC });
  }
  // Torreón cilíndrico vigía + estandarte luminoso
  b.cylinder(2.6, 2.2, 4.35, 7.15, 0.92, 0.86, 12, CASTILLO_STONE, { mat: MAT_STONE, group: gC });
  b.box(-0.05, -0.05, 8.35, 0.05, 0.05, 9.75, [76, 82, 92], { mat: MAT_METAL, group: gC });
  b.box(0.05, -0.04, 9.15, 0.92, 0.04, 9.65, [224, 56, 52], { mat: MAT_ACTOR, group: gC });
  // Pinos mediterráneos en la falda del Benacantil
  for (const [tx, ty] of [[-4.4, -4.4], [4.4, -4.4], [-4.4, 4.4], [4.4, 4.4]]) {
    b.tree(tx, ty, 0.12, 1.05, 'park', Math.round(tx * 7 + ty * 5));
  }
  b.addLight(0.0, 0.0, 7.6, 12.0, [255, 214, 134], 1.55);
}

/* ============================================================================
 * TILE 1 (-1, +1) — EXPLANADA DE ESPAÑA (ICÓNICO MOSAICO ONDULADO TRICOLOR + PALMERAS!)
 * ============================================================================ */
function buildExplanadaEspana(b) {
  b.baseSlab(6.0, 1.15, [228, 220, 202], [156, 146, 128], [94, 86, 74]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [218, 210, 194], { mat: MAT_STONE, group: 5 });

  // Mosaico ondulado icónico de 6,5 millones de teselas (rojo Alicante, crema marfil y negro Marquina!)
  const gE = b.nextGroup();
  const waveCols = [[182, 56, 52], [244, 238, 224], [48, 54, 66]];
  for (let ix = 0; ix < 12; ix++) {
    for (let iy = 0; iy < 6; iy++) {
      const x0 = -5.6 + ix * 0.93;
      const yOff = Math.sin(ix * 0.85) * 0.32;
      const y0 = -2.8 + iy * 0.92 + yOff;
      const col = waveCols[(iy + Math.round(Math.sin(ix * 0.85) * 0.5 + 3)) % 3];
      b.box(x0, y0, 0.12, x0 + 0.90, y0 + 0.88, 0.19, col, { mat: MAT_AZULEJO, group: gE });
    }
  }
  // Casa Carbonell (emblemático palacete blanco con cúpula pizarra al borde de la Explanada!)
  b.box(-5.4, -5.6, 0.12, 0.8, -3.2, 4.25, CAL_LEVANTINA, { mat: MAT_WHITEWASH, group: gE });
  b.dome(-2.3, -4.4, 4.25, 1.15, 1.45, 12, 4, [58, 72, 92], { mat: MAT_SLATE, group: gE });
  b.windowsOnWall('y', -3.18, -5.0, 0.4, 1.0, 3.8, 4, 3, { side: 1, winW: 0.28, winH: 0.44, seed: 33, group: gE });

  // Doble hilera de palmeras mediterráneas + auditorio Concha de la Explanada
  for (let i = 0; i < 4; i++) {
    const px = -4.2 + i * 2.8;
    b.palmTree(px, -2.5, 0.19, 1.02, i * 5 + 2);
    b.palmTree(px,  3.2, 0.19, 1.02, i * 7 + 9);
  }
  b.streetLamp(-2.6, 0.2, 0.19, 1.4, true);
  b.streetLamp( 2.6, 0.2, 0.19, 1.4, true);
  b.addLight(0.0, 0.0, 3.8, 10.2, [255, 218, 146], 1.32);
}

function animExplanadaEspana(dyn, ox, oy, oz, t, boost, env) {
  for (let i = 0; i < 4; i++) {
    const u = (t * 0.09 + i * 0.25) % 1;
    const px = i % 2 === 0 ? (-5.0 + u * 10.0) : (5.0 - u * 10.0);
    dyn.pedestrian(ox + px, oy + (i % 2 === 0 ? -0.5 : 0.9), oz + 0.19, i % 2 === 0 ? 0 : Math.PI, t * 6.8 + i, COATS[i], [52, 58, 74], [58, 44, 34], env.weather);
  }
}

/* ============================================================================
 * TILE 2 (+1, 0) — PLAYA DEL POSTIGUET (ARENA DORADA & MEDITERRÁNEO!)
 * ============================================================================ */
function buildPostiguet(b) {
  b.baseSlab(6.0, 1.15, ARENA_ORO, [168, 152, 118], [94, 86, 74]);
  b.box(-6.0, -6.0, -0.35, 6.0, 6.0, 0.18, MEDITERRANEO, { mat: MAT_WATER, group: 251 });
  b.box(-6.0, -6.0, 0.0, 2.2, 6.0, 0.34, ARENA_ORO, { mat: MAT_STONE, group: 5 });
  b.box(-6.0, -6.0, 0.34, -3.8, 6.0, 0.92, [224, 214, 194], { mat: MAT_STONE, group: 6 });

  const umbs = [[226, 62, 58], [244, 194, 48], [46, 134, 208], [62, 174, 104], [234, 112, 162]];
  for (let i = 0; i < 5; i++) {
    const uy = -4.2 + i * 2.1;
    const ux = -1.6 + (i % 2) * 1.4;
    b.box(ux - 0.04, uy - 0.04, 0.34, ux + 0.04, uy + 0.04, 1.08, [228, 228, 232], { mat: MAT_METAL, group: 8 });
    b.pyramid(ux, uy, 0.96, 1.28, 0.62, 0.62, umbs[i], { mat: MAT_ACTOR, group: 8 });
  }
  for (const py of [-4.2, -1.4, 1.4, 4.2]) {
    b.palmTree(-4.8, py, 0.92, 0.96, Math.round(py * 5 + 10));
  }
  b.streetLamp(-4.2, 0.0, 0.92, 1.4, true);
  b.addLight(-2.0, 0.0, 3.6, 8.8, [255, 224, 152], 1.15);
}

function animPostiguet(dyn, ox, oy, oz, t, boost) {
  dyn.waveSplash(ox + 2.4, oy - 2.2, oz + 0.18, t, -1, 0, 3.8, boost);
  dyn.waveSplash(ox + 2.4, oy + 2.2, oz + 0.18, t + 0.4, -1, 0, 3.8, boost);
  dyn.surfer(ox + 4.0, oy + Math.sin(t * 0.9) * 3.2, oz + 0.18, Math.PI * 0.5, t, [244, 194, 48]);
}

/* ============================================================================
 * TILE 3 (0, -1) — CONCATEDRAL DE SAN NICOLÁS (CÚPULA AZUL MEDITERRÁNEA!)
 * ============================================================================ */
function buildSanNicolas(b) {
  b.baseSlab(6.0, 1.15, [222, 212, 192], [154, 142, 122], [94, 84, 72]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [220, 210, 190], { mat: MAT_STONE, group: 5 });

  const gS = b.nextGroup();
  b.box(-3.8, -2.6, 0.12, 3.8, 2.6, 3.85, CASTILLO_STONE, { mat: MAT_STONE, group: gS });
  b.box(-1.8, -4.0, 0.12, 1.8, 4.0, 3.75, CASTILLO_STONE, { mat: MAT_STONE, group: gS });
  // Gran cúpula azul vidriada sobre tambor octogonal (45 m de altura!)
  b.cylinder(0.0, 0.0, 3.85, 5.25, 1.85, 1.82, 14, [232, 218, 186], { mat: MAT_STONE, group: gS });
  b.dome(0.0, 0.0, 5.25, 1.88, 2.15, 16, 6, CUPULA_AZUL, { mat: MAT_AZULEJO, ribColor: [242, 246, 252], group: gS });
  b.cylinder(0.0, 0.0, 7.35, 8.05, 0.34, 0.30, 8, [238, 228, 202], { mat: MAT_STONE, group: gS });

  b.palmTree(-4.8, -4.6, 0.12, 0.92, 4);
  b.palmTree( 4.8,  4.6, 0.12, 0.92, 16);
  b.streetLamp(-4.4, 0.0, 0.12, 1.45, true);
  b.addLight(0.0, 0.0, 6.4, 10.6, [255, 220, 148], 1.38);
}

/* ============================================================================
 * TILE 4 (-1, -1) — BARRIO DE SANTA CRUZ (CASITAS BLANCAS, FLORES Y ESCALINATAS)
 * ============================================================================ */
function buildBarrioSantaCruz(b) {
  b.baseSlab(6.0, 1.15, [218, 208, 188], [150, 138, 118], [94, 84, 72]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [214, 204, 184], { mat: MAT_STONE, group: 5 });

  // Terrazas escalonadas subiendo hacia el Benacantil con casitas blancas y macetas azules!
  const gB = b.nextGroup();
  const tiers = [
    { y0: -5.4, y1: -2.0, z0: 2.0, z1: 4.45, col: CAL_LEVANTINA },
    { y0: -2.0, y1:  1.4, z0: 1.0, z1: 3.35, col: [246, 236, 214] },
    { y0:  1.4, y1:  4.8, z0: 0.12, z1: 2.35, col: [232, 242, 248] },
  ];
  for (let r = 0; r < tiers.length; r++) {
    const tr = tiers[r];
    b.box(-5.6, tr.y0, 0.12, 5.6, tr.y1, tr.z0, [196, 186, 166], { mat: MAT_STONE, group: gB });
    for (let c = 0; c < 3; c++) {
      const x0 = -5.2 + c * 3.6;
      const x1 = x0 + 2.85;
      b.box(x0, tr.y0 + 0.3, tr.z0, x1, tr.y1 - 0.5, tr.z1 + (c % 2) * 0.45, tr.col, { mat: MAT_WHITEWASH, group: gB });
      b.gableRoof(x0 - 0.05, tr.y0 + 0.25, x1 + 0.05, tr.y1 - 0.45, tr.z1 + (c % 2) * 0.45, tr.z1 + 0.55 + (c % 2) * 0.45, TEJA_MED, { axis: 'x', gableColor: tr.col, group: gB });
      b.flowerPot(x0 + 0.5, tr.y1 - 0.35, tr.z0, CUPULA_AZUL, [226, 56, 86]);
      b.flowerPot(x1 - 0.5, tr.y1 - 0.35, tr.z0, CUPULA_AZUL, [242, 164, 48]);
    }
  }
  b.staircase(-0.7, -4.8, 0.7, 4.8, 0.12, 2.05, 8, '-y', CAL_LEVANTINA, { group: gB });
  b.addLight(0.0, 0.0, 4.4, 9.2, [255, 214, 140], 1.24);
}

/* ============================================================================
 * TILE 5 (+1, -1) — MERCADO CENTRAL MODERNISTA DE ALICANTE
 * ============================================================================ */
function buildMercadoAlicante(b) {
  b.baseSlab(6.0, 1.15, [220, 210, 190], [152, 140, 122], [94, 84, 72]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [218, 208, 188], { mat: MAT_STONE, group: 5 });

  const gM = b.nextGroup();
  b.box(-4.4, -3.2, 0.12, 4.4, 3.2, 3.65, [234, 212, 168], { mat: MAT_PLASTER, group: gM });
  b.gableRoof(-4.48, -3.28, 4.48, 3.28, 3.65, 4.65, TEJA_MED, { axis: 'x', gableColor: [234, 212, 168], group: gM });
  // Rotonda modernista central con cúpula verde-azulada de escamas
  b.cylinder(0.0, -3.2, 0.12, 4.25, 1.55, 1.55, 12, [242, 224, 184], { mat: MAT_STONE, group: gM });
  b.dome(0.0, -3.2, 4.25, 1.62, 1.75, 14, 5, [58, 146, 134], { mat: MAT_AZULEJO, group: gM });
  b.windowsOnWall('y', 3.22, -3.8, 3.8, 1.1, 3.2, 5, 2, { side: 1, winW: 0.30, winH: 0.46, seed: 44, group: gM });

  b.marketStall(-3.2, -4.6, 0.12, [224, 66, 56]);
  b.marketStall( 3.2, -4.6, 0.12, [242, 184, 52]);
  b.palmTree(-4.8, 4.4, 0.12, 0.94, 6);
  b.palmTree( 4.8, 4.4, 0.12, 0.94, 18);
  b.addLight(0.0, -3.4, 4.8, 9.6, [255, 218, 146], 1.28);
}

/* ============================================================================
 * TILE 6 (-1, 0) — AYUNTAMIENTO BARROCO & COTA CERO DE ESPAÑA
 * ============================================================================ */
function buildAyuntamientoAlicante(b) {
  b.baseSlab(6.0, 1.15, [224, 214, 194], [154, 142, 124], [94, 84, 72]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [222, 212, 192], { mat: MAT_STONE, group: 5 });

  const gA = b.nextGroup();
  // Fachada barroca simétrica con dos torres laterales rematadas en cúpula azul!
  b.box(-4.6, -2.2, 0.12, 4.6, 2.8, 3.75, CASTILLO_STONE, { mat: MAT_STONE, group: gA });
  b.box(-4.7, -2.3, 0.12, -3.0, -0.4, 5.25, [228, 210, 172], { mat: MAT_STONE, group: gA });
  b.box( 3.0, -2.3, 0.12,  4.7, -0.4, 5.25, [228, 210, 172], { mat: MAT_STONE, group: gA });
  b.dome(-3.85, -1.35, 5.25, 0.85, 0.95, 12, 4, CUPULA_AZUL, { mat: MAT_AZULEJO, group: gA });
  b.dome( 3.85, -1.35, 5.25, 0.85, 0.95, 12, 4, CUPULA_AZUL, { mat: MAT_AZULEJO, group: gA });
  b.arch(0.0, -2.25, 0.12, 1.85, 0.65, 1.55, 2.25, 0.32, [236, 220, 184], { axis: 'x', atticH: 0.35, group: gA });
  b.windowsOnWall('y', -2.22, -2.6, 2.6, 1.4, 3.4, 4, 2, { side: -1, winW: 0.28, winH: 0.44, seed: 52, group: gA });

  b.streetLamp(-2.6, -4.4, 0.12, 1.45, true);
  b.streetLamp( 2.6, -4.4, 0.12, 1.45, true);
  b.addLight(0.0, -3.0, 4.0, 9.2, [255, 218, 146], 1.25);
}

/* ============================================================================
 * TILE 7 (0, +1) — PUERTO DEPORTIVO & MARINA DE ALICANTE
 * ============================================================================ */
function buildPuertoAlicante(b) {
  b.baseSlab(6.0, 1.15, [186, 180, 170], [136, 130, 122], [86, 82, 76]);
  b.box(-6.0, -6.0, -0.35, 6.0, 6.0, 0.18, MEDITERRANEO, { mat: MAT_WATER, group: 251 });
  // Muelle principal y pantalanes de madera
  b.box(-6.0, -6.0, 0.0, 6.0, -3.4, 0.72, [218, 210, 194], { mat: MAT_STONE, group: 5 });
  b.box(-4.2, -3.4, 0.18, -3.4, 3.8, 0.46, [156, 114, 72], { mat: MAT_STONE, group: 6 });
  b.box( 2.6, -3.4, 0.18,  3.4, 3.8, 0.46, [156, 114, 72], { mat: MAT_STONE, group: 6 });
  // Edificio terminal / Casino del puerto acristalado
  b.box(-2.4, -5.6, 0.72, 2.4, -3.8, 2.65, [146, 198, 224], { mat: MAT_CURTAIN_GLASS, param: 0.55, group: 7 });
  b.box(-2.5, -5.7, 2.65, 2.5, -3.7, 2.95, CAL_LEVANTINA, { mat: MAT_WHITEWASH, group: 7 });
  b.palmTree(-4.8, -4.6, 0.72, 0.94, 5);
  b.palmTree( 4.8, -4.6, 0.72, 0.94, 13);
  b.streetLamp(-3.8, 2.4, 0.46, 1.2, true);
  b.streetLamp( 3.0, 2.4, 0.46, 1.2, true);
  b.addLight(0.0, -2.0, 3.6, 9.6, [255, 218, 146], 1.25);
}

function animPuertoAlicante(dyn, ox, oy, oz, t, boost, env) {
  const u = (t * 0.08) % 1;
  dyn.sailboat(ox - 0.6, oy - 2.0 + u * 7.2, oz + 0.18, Math.PI * 0.5, t);
  dyn.ferry(ox + 4.5, oy + 4.8 - ((u + 0.4) % 1) * 9.0, oz + 0.18, -Math.PI * 0.5, t, env.nightFactor ?? 0, [246, 248, 252], [38, 128, 198]);
}

/* ============================================================================
 * TILE 8 (+1, +1) — ISLA DE TABARCA (MURALLA, IGLESIA & FARO EN EL MAR!)
 * ============================================================================ */
function buildIslaTabarca(b) {
  b.baseSlab(6.0, 1.15, [152, 142, 118], [116, 108, 92], [82, 78, 68]);
  b.box(-6.0, -6.0, -0.35, 6.0, 6.0, 0.18, MEDITERRANEO, { mat: MAT_WATER, group: 251 });

  const gI = b.nextGroup();
  // Isla amurallada de Tabarca rodeada de calas turquesa
  b.box(-4.2, -2.8, 0.0, 4.2, 2.8, 0.92, [212, 192, 152], { mat: MAT_STONE, group: gI });
  b.box(-3.6, -2.3, 0.92, 3.6, 2.3, 1.55, CASTILLO_STONE, { mat: MAT_STONE, group: gI });
  // Pueblito blanco marinero + Iglesia de San Pedro + Faro de Tabarca!
  b.box(-3.0, -1.6, 1.55, -0.6, 1.4, 2.95, CAL_LEVANTINA, { mat: MAT_WHITEWASH, group: gI });
  b.gableRoof(-3.06, -1.66, -0.54, 1.46, 2.95, 3.55, TEJA_MED, { axis: 'x', gableColor: CAL_LEVANTINA, group: gI });
  b.box(-1.8, -1.4, 2.95, -0.8, -0.4, 4.45, CASTILLO_STONE, { mat: MAT_STONE, group: gI });
  // Faro blanco en el extremo este
  b.cylinder(2.5, 0.0, 1.55, 5.45, 0.56, 0.36, 12, CAL_LEVANTINA, { mat: MAT_WHITEWASH, group: gI });
  b.cylinder(2.5, 0.0, 5.45, 6.05, 0.42, 0.42, 12, [255, 242, 174], { mat: MAT_EMISSIVE, param: 1.0, group: gI });
  b.dome(2.5, 0.0, 6.05, 0.45, 0.38, 10, 3, [58, 68, 82], { mat: MAT_METAL, group: gI });

  b.addLight(2.5, 0.0, 5.9, 12.5, [255, 234, 152], 1.55);
}

function animIslaTabarca(dyn, ox, oy, oz, t, boost, env) {
  const a = t * 0.28;
  dyn.sailboat(ox + Math.cos(a) * 4.8, oy + Math.sin(a) * 4.2, oz + 0.18, a + Math.PI * 0.5, t);
  if ((env.nightFactor ?? 0) > 0.25) {
    const ba = t * 1.5;
    dyn.beam([ox + 2.5, oy, oz + 5.75], [ox + 2.5 + Math.cos(ba) * 3.2, oy + Math.sin(ba) * 3.2, oz + 5.6], 0.13, [255, 242, 168], { mat: MAT_EMISSIVE, param: 0.72 });
  }
}

function animateAlicanteCrossTile(dyn, t, assemble) {
  if (assemble < 0.78) return;
  dyn.birdFlock(0.0, 1.0, 11.4, 9.2, t, 6, 0.38, 0.9);
}

export const ALICANTE_CITY = {
  id: 'alicante',
  name: 'Alicante',
  short: 'ALC',
  coords: [38.35, -0.49],
  tileSize: TILE_SIZE,
  waterLevel: 0.18,
  mistBoost: 0.05,
  droneTour: [
    { target: [0.0, 0.0, 5.0], dist: 16.5, yaw: 0.52, pitch: 0.28 },
    { target: [-11.5, 11.5, 2.2], dist: 16.0, yaw: 1.15, pitch: 0.30 },
    { target: [0.0, -11.5, 4.2], dist: 16.5, yaw: 2.05, pitch: 0.26 },
    { target: [11.5, 11.5, 3.0], dist: 16.8, yaw: -2.25, pitch: 0.28 },
  ],
  tiles: [
    { id: 'castillo-santa-barbara', title: 'Castillo de Santa Bárbara', col: 0, row: 0, order: 0, build: buildSantaBarbara },
    { id: 'ayuntamiento-alicante', title: 'Ayuntamiento Barroco', col: -1, row: 0, order: 1, build: buildAyuntamientoAlicante },
    { id: 'playa-postiguet', title: 'Playa del Postiguet', col: 1, row: 0, order: 2, build: buildPostiguet, anim: animPostiguet },
    { id: 'san-nicolas-alicante', title: 'Concatedral San Nicolás', col: 0, row: -1, order: 3, build: buildSanNicolas },
    { id: 'barrio-santa-cruz', title: 'Barrio de Santa Cruz', col: -1, row: -1, order: 4, build: buildBarrioSantaCruz },
    { id: 'mercado-alicante', title: 'Mercado Central Modernista', col: 1, row: -1, order: 5, build: buildMercadoAlicante },
    { id: 'puerto-alicante', title: 'Puerto Deportivo & Marina', col: 0, row: 1, order: 6, build: buildPuertoAlicante, anim: animPuertoAlicante },
    { id: 'explanada-espana', title: 'Explanada de España', col: -1, row: 1, order: 7, build: buildExplanadaEspana, anim: animExplanadaEspana },
    { id: 'isla-tabarca', title: 'Isla de Tabarca & Faro', col: 1, row: 1, order: 8, build: buildIslaTabarca, anim: animIslaTabarca },
  ],
  animateCrossTile: animateAlicanteCrossTile,
};
