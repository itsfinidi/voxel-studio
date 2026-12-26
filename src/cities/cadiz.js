/**
 * Voxel Studio v9.0 — Ciudad Modular #20: CÁDIZ (3×3 · La Tacita de Plata, Catedral Dorada, La Caleta & La Pepa)
 *
 * Distribución escénica en la península gaditana rodeada por el Atlántico y la Bahía de Cádiz:
 *   (-1,-1) Castillo Santa Catalina    | (0,-1) Torre Tavira & Azoteas      | (+1,-1) Plaza de las Flores & Mercado
 *   (-1, 0) Playa La Caleta & Balneario| (0, 0) Catedral (Cúpula Dorada)    | (+1, 0) Gran Teatro Falla
 *   (-1,+1) Puerta de Tierra & Muralla | (0,+1) Castillo San Sebastián Faro | (+1,+1) Puente de la Pepa (1812)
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

const OSTIONERA = [212, 192, 152];
const OSTIONERA_DARK = [166, 148, 114];
const CAL_GADITANA = [248, 245, 236];
const CUPULA_ORO = [238, 186, 46];
const FALLA_BRICK = [182, 62, 48];
const ATLANTICO = [32, 132, 178];
const CALETA_SAND = [238, 216, 166];
const AZULEJO_MAR = [44, 128, 196];
const COATS = [
  [216, 68, 56], [52, 126, 188], [238, 184, 58], [64, 152, 88],
  [234, 232, 224], [198, 92, 132], [224, 124, 52], [74, 88, 146],
];

/* ============================================================================
 * TILE 0 (0, 0) — CATEDRAL DE CÁDIZ (CÚPULA DORADA DE AZULEJO) & CAMPO DEL SUR
 * ============================================================================ */
function buildCatedralCadiz(b) {
  b.baseSlab(6.0, 1.15, [224, 214, 192], [156, 144, 124], [94, 84, 72]);

  // Océano Atlántico bañando el paseo del Campo del Sur (+y)
  b.box(-6.0, 2.75, -0.35, 6.0, 6.0, 0.18, ATLANTICO, { mat: MAT_WATER, group: 251 });
  // Muralla marítima de piedra ostionera y balaustrada del Campo del Sur
  b.box(-6.0, -6.0, 0.0, 6.0, 2.85, 0.72, OSTIONERA_DARK, { mat: MAT_STONE, topColor: [224, 214, 192], group: 5 });
  b.box(-6.0, 2.65, 0.72, 6.0, 2.95, 1.08, OSTIONERA, { mat: MAT_STONE, group: 5 });

  const gC = b.nextGroup();
  // Cuerpo principal de la Catedral (barroco + neoclásico en piedra ostionera dorada)
  b.box(-3.8, -3.4, 0.72, 3.8, 1.65, 3.95, OSTIONERA, { mat: MAT_STONE, group: gC });
  b.box(-4.2, -2.4, 0.72, 4.2, 0.65, 3.55, OSTIONERA, { mat: MAT_STONE, group: gC });
  // Frontón neoclásico monumental (-y, mirando a la Plaza de la Catedral)
  b.box(-2.1, -3.75, 0.72, 2.1, -3.25, 4.45, [226, 210, 174], { mat: MAT_STONE, group: gC });
  b.colonnade(-1.6, -3.82, 1.6, -3.82, 0.72, 3.65, 4, [238, 226, 198], { colW: 0.24, group: gC });
  b.pyramid(0.0, -3.50, 4.45, 5.25, 2.15, 0.42, [226, 210, 174], { mat: MAT_STONE, group: gC });
  // Dos torres gemelas cilíndricas (Torre de Poniente y Torre del Reloj!)
  for (const tx of [-3.35, 3.35]) {
    b.box(tx - 0.85, -3.85, 0.72, tx + 0.85, -2.15, 5.25, OSTIONERA, { mat: MAT_STONE, group: gC });
    b.cylinder(tx, -3.0, 5.25, 7.05, 0.76, 0.72, 12, [228, 212, 178], { mat: MAT_STONE, group: gC });
    b.dome(tx, -3.0, 7.05, 0.76, 0.92, 12, 4, CUPULA_ORO, { mat: MAT_AZULEJO, group: gC });
    b.box(tx - 0.22, -3.78, 5.95, tx + 0.22, -2.22, 6.45, [255, 228, 152], { mat: MAT_EMISSIVE, param: 0.72, group: gC });
  }
  // LA ICÓNICA GRAN CÚPULA DORADA DE AZULEJO AMARILLO BRILLANDO SOBRE EL ATLÁNTICO!
  b.cylinder(0.0, -0.8, 3.95, 5.35, 1.95, 1.92, 16, [230, 214, 180], { mat: MAT_STONE, group: gC });
  b.dome(0.0, -0.8, 5.35, 1.98, 2.35, 16, 6, CUPULA_ORO, { mat: MAT_AZULEJO, ribColor: [248, 216, 98], group: gC });
  // Linterna y cruz superior
  b.cylinder(0.0, -0.8, 7.65, 8.45, 0.36, 0.32, 8, [238, 226, 196], { mat: MAT_STONE, group: gC });
  b.box(-0.08, -0.88, 8.45, 0.08, -0.72, 9.05, [255, 232, 148], { mat: MAT_EMISSIVE, param: 0.85, group: gC });

  // Palmeras en la Plaza de la Catedral + farolas del Campo del Sur
  b.palmTree(-4.8, -4.8, 0.72, 0.95, 4);
  b.palmTree( 4.8, -4.8, 0.72, 0.98, 11);
  b.streetLamp(-2.4, -4.9, 0.72, 1.4, true);
  b.streetLamp( 2.4, -4.9, 0.72, 1.4, true);
  b.streetLamp( 0.0,  2.3, 0.72, 1.4, true);
  b.addLight(0.0, -0.8, 7.2, 12.0, [255, 216, 128], 1.55);
  b.addLight(0.0, -4.4, 3.8, 8.8, [255, 220, 148], 1.25);
}

function animCatedralCadiz(dyn, ox, oy, oz, t, boost, env) {
  dyn.waveSplash(ox - 2.6, oy + 3.2, oz + 0.18, t, 0, -1, 3.4, boost);
  dyn.waveSplash(ox + 2.6, oy + 3.2, oz + 0.18, t + 0.4, 0, -1, 3.4, boost);
  for (let i = 0; i < 3; i++) {
    const u = (t * 0.08 + i * 0.33) % 1;
    dyn.pedestrian(ox - 4.6 + u * 9.2, oy + 2.15, oz + 0.72, 0.0, t * 6.5 + i, COATS[i], [56, 62, 78], [58, 44, 34], env.weather);
  }
}

/* ============================================================================
 * TILE 1 (-1, 0) — PLAYA DE LA CALETA & BALNEARIO DE LA PALMA
 * ============================================================================ */
function buildLaCaleta(b) {
  b.baseSlab(6.0, 1.15, CALETA_SAND, [166, 148, 116], [96, 86, 74]);
  // Bahía turquesa de La Caleta + arena dorada en curva
  b.box(-6.0, -6.0, -0.35, 6.0, 6.0, 0.18, [44, 158, 192], { mat: MAT_WATER, group: 251 });
  b.box(-6.0, -6.0, 0.0, 6.0, -1.6, 0.34, CALETA_SAND, { mat: MAT_STONE, group: 5 });
  b.box(-5.2, -2.1, 0.0, 5.2, -0.6, 0.28, CALETA_SAND, { mat: MAT_STONE, group: 5 });
  // Paseo marítimo elevado detrás de la playa
  b.box(-6.0, -6.0, 0.34, 6.0, -4.4, 0.92, OSTIONERA, { mat: MAT_STONE, group: 6 });

  const gB = b.nextGroup();
  // ICÓNICO BALNEARIO DE NUESTRA SEÑORA DE LA PALMA (blanco sobre pilotes entrando al mar!)
  b.box(-1.55, -2.6, 0.32, 1.55, 0.65, 2.35, CAL_GADITANA, { mat: MAT_WHITEWASH, group: gB });
  b.box(-0.95, -2.4, 2.35, 0.95, 0.25, 3.65, CAL_GADITANA, { mat: MAT_WHITEWASH, group: gB });
  b.dome(0.0, -1.05, 3.65, 0.88, 0.65, 10, 3, AZULEJO_MAR, { mat: MAT_AZULEJO, group: gB });
  // Dos alas porticadas abrazando la playa hacia el mar
  b.box(-4.4, -2.3, 0.95, -1.55, -1.2, 2.15, CAL_GADITANA, { mat: MAT_WHITEWASH, group: gB });
  b.box( 1.55, -2.3, 0.95,  4.4, -1.2, 2.15, CAL_GADITANA, { mat: MAT_WHITEWASH, group: gB });
  b.colonnade(-4.2, -1.7, -1.7, -1.7, 0.18, 1.05, 5, OSTIONERA, { colW: 0.16, group: gB });
  b.colonnade( 1.7, -1.7,  4.2, -1.7, 0.18, 1.05, 5, OSTIONERA, { colW: 0.16, group: gB });
  b.windowsOnWall('y', 0.67, -1.25, 1.25, 1.15, 2.1, 3, 1, { side: 1, winW: 0.28, winH: 0.52, seed: 22, group: gB });

  // Sombrillas coloridas gaditanas sobre la arena
  const umbCols = [[224, 62, 58], [244, 194, 48], [46, 134, 208], [62, 168, 104]];
  for (let i = 0; i < 4; i++) {
    const ux = -4.2 + i * 2.8;
    const uy = -3.2 + (i % 2) * 0.45;
    b.box(ux - 0.04, uy - 0.04, 0.34, ux + 0.04, uy + 0.04, 1.08, [226, 224, 218], { mat: MAT_METAL, group: 8 });
    b.pyramid(ux, uy, 0.96, 1.28, 0.58, 0.58, umbCols[i], { mat: MAT_ACTOR, group: 8 });
  }
  b.palmTree(-4.8, -5.1, 0.92, 0.95, 7);
  b.palmTree( 4.8, -5.1, 0.92, 0.95, 19);
  b.streetLamp(-2.6, -4.8, 0.92, 1.4, true);
  b.streetLamp( 2.6, -4.8, 0.92, 1.4, true);
  b.addLight(0.0, -0.5, 3.8, 9.6, [255, 218, 146], 1.30);
}

function animLaCaleta(dyn, ox, oy, oz, t, boost) {
  // Barquitas tradicionales de pescadores gaditanos meciéndose en La Caleta
  dyn.rowboat(ox - 2.6 + Math.sin(t * 0.6) * 0.35, oy + 2.8, oz + 0.18, 0.35, t, [226, 78, 56]);
  dyn.rowboat(ox + 2.2 + Math.cos(t * 0.55) * 0.35, oy + 3.4, oz + 0.18, -0.42, t + 1.1, [48, 128, 198]);
  dyn.waveSplash(ox, oy - 0.5, oz + 0.18, t, 0, -1, 4.6, boost);
}

/* ============================================================================
 * TILE 2 (+1, 0) — GRAN TEATRO FALLA (LADRILLO ROJO NEOMUDÉJAR & CARNAVAL!)
 * ============================================================================ */
function buildTeatroFalla(b) {
  b.baseSlab(6.0, 1.15, [222, 212, 190], [154, 142, 122], [94, 84, 72]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [220, 210, 188], { mat: MAT_STONE, group: 5 });

  const gF = b.nextGroup();
  // Gran volumen rectangular de ladrillo rojo neomudéjar con franjas blancas
  b.box(-4.2, -3.6, 0.12, 4.2, 3.8, 4.35, FALLA_BRICK, { mat: MAT_BRICK, group: gF });
  b.box(-4.3, -3.7, 2.20, 4.3, 3.9, 2.42, CAL_GADITANA, { mat: MAT_STONE, group: gF });
  b.box(-4.3, -3.7, 4.15, 4.3, 3.9, 4.42, CAL_GADITANA, { mat: MAT_STONE, group: gF });
  // Torre escénica central más alta con cubierta inclinada
  b.box(-2.4, -0.4, 4.35, 2.4, 3.2, 5.95, FALLA_BRICK, { mat: MAT_BRICK, group: gF });
  b.gableRoof(-2.48, -0.48, 2.48, 3.28, 5.95, 6.75, [156, 68, 46], { axis: 'x', gableColor: FALLA_BRICK, group: gF });
  // Triple portada de arcos de herradura en ladrillo/blanco mirando a Plaza Fragela (-y)
  for (const ax of [-2.2, 0.0, 2.2]) {
    b.arch(ax, -3.65, 0.12, 1.65, 0.65, 1.45, 2.10, 0.28, CAL_GADITANA, { axis: 'x', atticH: 0.26, group: gF });
    b.box(ax - 0.42, -3.72, 2.75, ax + 0.42, -3.45, 3.75, [255, 216, 134], { mat: MAT_STAINED_GLASS, param: 0.72, group: gF });
  }
  // Ventanales laterales neomudéjares
  b.windowsOnWall('x', -4.22, -2.8, 3.0, 1.0, 3.8, 4, 2, { side: -1, winW: 0.30, winH: 0.48, seed: 39, group: gF });
  b.windowsOnWall('x',  4.22, -2.8, 3.0, 1.0, 3.8, 4, 2, { side:  1, winW: 0.30, winH: 0.48, seed: 47, group: gF });

  // Palmeras y farolas de Plaza Fragela
  b.palmTree(-4.8, -4.8, 0.12, 0.94, 8);
  b.palmTree( 4.8, -4.8, 0.12, 0.94, 15);
  b.streetLamp(-2.0, -4.8, 0.12, 1.45, true);
  b.streetLamp( 2.0, -4.8, 0.12, 1.45, true);
  b.addLight(0.0, -4.0, 3.6, 9.6, [255, 206, 128], 1.38);
}

/* ============================================================================
 * TILE 3 (0, -1) — TORRE TAVIRA & AZOTEAS BLANCAS GADITANAS
 * ============================================================================ */
function buildTorreTavira(b) {
  b.baseSlab(6.0, 1.15, [218, 208, 188], [150, 138, 120], [94, 84, 72]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [216, 206, 186], { mat: MAT_STONE, group: 5 });

  const gT = b.nextGroup();
  // Palacio Marqués de Recaño + manzanas de casas gaditanas con azoteas planas y colores pastel
  const blocks = [
    [-5.3, -5.3, -0.5, -0.4, 3.55, [246, 224, 174]],
    [ 0.4, -5.3,  5.3, -0.4, 3.35, CAL_GADITANA],
    [-5.3,  0.5, -0.5,  5.3, 3.25, [238, 198, 172]],
    [ 0.4,  0.5,  5.3,  5.3, 3.65, [244, 240, 228]],
  ];
  for (let i = 0; i < blocks.length; i++) {
    const [x0, y0, x1, y1, h, rgb] = blocks[i];
    b.box(x0, y0, 0.12, x1, y1, h, rgb, { mat: MAT_WHITEWASH, group: gT });
    // Pretil de azotea transitable + castillete mirador típico de Cádiz
    b.box(x0, y0, h, x1, y0 + 0.16, h + 0.34, CAL_GADITANA, { mat: MAT_STONE, group: gT });
    b.box(x0, y1 - 0.16, h, x1, y1, h + 0.34, CAL_GADITANA, { mat: MAT_STONE, group: gT });
    b.windowsOnWall('y', y0 < 0 ? y1 : y0, x0 + 0.5, x1 - 0.5, 0.9, h - 0.4, 3, 2, {
      side: y0 < 0 ? 1 : -1, winW: 0.28, winH: 0.46, seed: 61 + i * 17, group: gT,
    });
  }
  // LA ICÓNICA TORRE TAVIRA (cámara oscura y torre-vigía más alta de Cádiz!)
  b.box(-1.55, -1.55, 3.35, 1.55, 1.55, 7.65, [242, 232, 206], { mat: MAT_WHITEWASH, group: gT });
  b.box(-1.68, -1.68, 7.55, 1.68, 1.68, 7.95, OSTIONERA, { mat: MAT_STONE, group: gT });
  // Garita superior + bandera/mástil de señales marítimas
  b.box(-0.78, -0.78, 7.95, 0.78, 0.78, 9.05, CAL_GADITANA, { mat: MAT_WHITEWASH, group: gT });
  b.box(-0.62, -0.82, 8.25, 0.62, 0.82, 8.75, [255, 224, 144], { mat: MAT_EMISSIVE, param: 0.72, group: gT });
  b.box(-0.05, -0.05, 9.05, 0.05, 0.05, 10.1, [82, 88, 98], { mat: MAT_METAL, group: gT });
  // Pequeña torre mirador vecina
  b.box(2.6, 2.2, 3.65, 4.2, 3.8, 5.45, [242, 214, 168], { mat: MAT_WHITEWASH, group: gT });

  b.streetLamp(0.0, -0.1, 0.12, 1.4, true);
  b.addLight(0.0, 0.0, 7.8, 9.6, [255, 218, 146], 1.28);
}

/* ============================================================================
 * TILE 4 (-1, -1) — CASTILLO DE SANTA CATALINA (FORTALEZA ESTRELLADA EN EL MAR)
 * ============================================================================ */
function buildSantaCatalina(b) {
  b.baseSlab(6.0, 1.15, OSTIONERA_DARK, [126, 114, 92], [86, 78, 66]);
  b.box(-6.0, -6.0, -0.35, 6.0, 6.0, 0.18, ATLANTICO, { mat: MAT_WATER, group: 251 });

  const gS = b.nextGroup();
  // Espolón rocoso + fortaleza pentagonal en piedra ostionera con baluartes en punta
  b.cylinder(0.0, 0.0, 0.0, 2.35, 4.45, 4.25, 5, OSTIONERA, { mat: MAT_STONE, group: gS });
  b.cylinder(0.0, 0.0, 2.35, 2.65, 4.32, 4.32, 5, [226, 212, 178], { mat: MAT_STONE, group: gS });
  // Patio de armas interior hundido + capilla blanca
  b.cylinder(0.0, 0.0, 2.30, 2.42, 2.95, 2.95, 5, CALETA_SAND, { mat: MAT_STONE, group: gS });
  b.box(-1.2, -1.0, 2.42, 1.2, 1.0, 3.95, CAL_GADITANA, { mat: MAT_WHITEWASH, group: gS });
  b.gableRoof(-1.26, -1.06, 1.26, 1.06, 3.95, 4.55, [186, 86, 56], { axis: 'x', gableColor: CAL_GADITANA, group: gS });
  // 5 garitas vigía en los vértices del castillo
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const gx = Math.cos(a) * 3.85;
    const gy = Math.sin(a) * 3.85;
    b.cylinder(gx, gy, 2.35, 3.45, 0.36, 0.36, 8, OSTIONERA, { mat: MAT_STONE, group: gS });
    b.dome(gx, gy, 3.45, 0.38, 0.42, 8, 2, [226, 212, 178], { mat: MAT_STONE, group: gS });
  }
  // Puente de acceso hacia tierra (+x)
  b.box(3.4, -0.95, 0.18, 6.0, 0.95, 1.45, OSTIONERA_DARK, { mat: MAT_STONE, group: gS });
  b.palmTree(2.0, -1.4, 2.42, 0.85, 9);
  b.streetLamp(0.0, 1.8, 2.42, 1.35, true);
  b.addLight(0.0, 0.0, 4.2, 9.2, [255, 214, 140], 1.22);
}

function animSantaCatalina(dyn, ox, oy, oz, t, boost) {
  dyn.waveSplash(ox - 4.4, oy - 2.0, oz + 0.18, t, 1, 0.4, 3.2, boost);
  dyn.waveSplash(ox - 1.5, oy + 4.4, oz + 0.18, t + 0.5, 0.3, -1, 3.2, boost);
}

/* ============================================================================
 * TILE 5 (+1, -1) — PLAZA DE LAS FLORES & MERCADO CENTRAL
 * ============================================================================ */
function buildPlazaFlores(b) {
  b.baseSlab(6.0, 1.15, [224, 214, 192], [154, 142, 122], [94, 84, 72]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [224, 214, 194], { mat: MAT_STONE, group: 5 });

  const gM = b.nextGroup();
  // Mercado Central neoclásico porticado rodeando el patio de abastos
  b.box(-4.8, -4.8, 0.12,  4.8, -3.2, 2.65, [238, 224, 192], { mat: MAT_STONE, group: gM });
  b.box(-4.8,  3.2, 0.12,  4.8,  4.8, 2.65, [238, 224, 192], { mat: MAT_STONE, group: gM });
  b.box(-4.8, -3.2, 0.12, -3.2,  3.2, 2.65, [238, 224, 192], { mat: MAT_STONE, group: gM });
  b.box( 3.2, -3.2, 0.12,  4.8,  3.2, 2.65, [238, 224, 192], { mat: MAT_STONE, group: gM });
  // Pabellón central acristalado de pescadería y flores
  b.box(-2.0, -1.6, 0.12, 2.0, 1.6, 2.15, [152, 198, 222], { mat: MAT_CURTAIN_GLASS, param: 0.55, group: gM });
  b.gableRoof(-2.1, -1.7, 2.1, 1.7, 2.15, 2.95, [68, 92, 114], { axis: 'x', mat: MAT_METAL, group: gM });

  // Puestos de flores llenos de color y macetas gaditanas
  const fCols = [[226, 54, 82], [244, 186, 48], [218, 96, 178], [246, 118, 52]];
  for (let i = 0; i < 4; i++) {
    const px = -2.4 + i * 1.6;
    b.marketStall(px, -2.45, 0.12, fCols[i]);
    b.flowerPot(px - 0.35, 2.45, 0.12, AZULEJO_MAR, fCols[i]);
    b.flowerPot(px + 0.35, 2.45, 0.12, AZULEJO_MAR, fCols[(i + 1) % 4]);
  }
  b.palmTree(-5.0, -5.0, 0.12, 0.90, 3);
  b.palmTree( 5.0,  5.0, 0.12, 0.90, 14);
  b.streetLamp(-2.5, 0.0, 0.12, 1.4, true);
  b.streetLamp( 2.5, 0.0, 0.12, 1.4, true);
  b.addLight(0.0, 0.0, 3.6, 9.2, [255, 220, 146], 1.24);
}

/* ============================================================================
 * TILE 6 (0, +1) — CASTILLO DE SAN SEBASTIÁN & FARO EN EL ATLÁNTICO
 * ============================================================================ */
function buildSanSebastianCadiz(b) {
  b.baseSlab(6.0, 1.15, OSTIONERA_DARK, [118, 106, 88], [82, 74, 62]);
  b.box(-6.0, -6.0, -0.35, 6.0, 6.0, 0.18, ATLANTICO, { mat: MAT_WATER, group: 251 });

  const gF = b.nextGroup();
  // Paseo/escollera icónica de Fernando Quiñones cruzando el mar desde La Caleta (-y)
  b.box(-0.75, -6.0, 0.0, 0.75, -1.6, 0.85, OSTIONERA, { mat: MAT_STONE, group: gF });
  b.box(-0.92, -6.0, 0.0, -0.75, -1.6, 1.05, OSTIONERA_DARK, { mat: MAT_STONE, group: gF });
  b.box( 0.75, -6.0, 0.0,  0.92, -1.6, 1.05, OSTIONERA_DARK, { mat: MAT_STONE, group: gF });
  // Islote rocoso + Castillo de San Sebastián
  b.cylinder(0.0, 1.2, 0.0, 1.65, 3.65, 3.35, 10, OSTIONERA_DARK, { mat: MAT_STONE, group: gF });
  b.box(-2.4, -0.9, 1.65, 2.4, 3.2, 2.85, OSTIONERA, { mat: MAT_STONE, group: gF });
  b.arch(0.0, -0.92, 1.65, 1.6, 0.55, 2.35, 2.75, 0.28, [226, 212, 178], { axis: 'x', atticH: 0.25, group: gF });
  // ESBELTO FARO METÁLICO DE SAN SEBASTIÁN (estructura blanca/roja con linterna luminosa!)
  b.cylinder(0.0, 1.35, 2.85, 5.25, 0.78, 0.54, 12, CAL_GADITANA, { mat: MAT_WHITEWASH, group: gF });
  b.cylinder(0.0, 1.35, 5.25, 7.65, 0.54, 0.36, 12, [212, 62, 54], { mat: MAT_METAL, group: gF });
  b.cylinder(0.0, 1.35, 7.65, 8.35, 0.44, 0.44, 12, [255, 242, 176], { mat: MAT_EMISSIVE, param: 1.0, group: gF });
  b.dome(0.0, 1.35, 8.35, 0.48, 0.42, 10, 3, [58, 66, 78], { mat: MAT_METAL, group: gF });

  b.streetLamp(0.0, -4.6, 0.85, 1.25, true);
  b.streetLamp(0.0, -2.8, 0.85, 1.25, true);
  b.addLight(0.0, 1.35, 8.2, 14.5, [255, 236, 152], 1.75);
}

function animSanSebastianCadiz(dyn, ox, oy, oz, t, boost, env) {
  // Velero gaditano bordeando el faro de San Sebastián
  const ang = t * 0.24;
  const vx = Math.cos(ang) * 4.7;
  const vy = 0.6 + Math.sin(ang) * 4.2;
  dyn.sailboat(ox + vx, oy + vy, oz + 0.18, ang + Math.PI * 0.5, t);
  // Haz rotativo del faro al atardecer/noche
  if ((env.nightFactor ?? 0) > 0.25) {
    const ba = t * 1.4;
    const tx = Math.cos(ba) * 3.6;
    const ty = Math.sin(ba) * 3.6;
    dyn.beam([ox, oy + 1.35, oz + 8.0], [ox + tx, oy + 1.35 + ty, oz + 7.85], 0.14, [255, 242, 168], { mat: MAT_EMISSIVE, param: 0.72 });
  }
}

/* ============================================================================
 * TILE 7 (-1, +1) — PUERTA DE TIERRA & MURALLAS DE CÁDIZ
 * ============================================================================ */
function buildPuertaTierra(b) {
  b.baseSlab(6.0, 1.15, [214, 204, 184], [148, 136, 118], [94, 84, 72]);
  b.box(-5.95, -5.95, 0.0, 5.95, 5.95, 0.12, [212, 202, 182], { mat: MAT_STONE, group: 5 });
  b.roadSegment(-2.4, -5.95, 2.4, 5.95, 'y');

  const gP = b.nextGroup();
  // Gran lienzo de muralla abaluartada atravesando de oeste a este
  b.box(-5.8, -1.35, 0.12, -2.55, 1.35, 3.85, OSTIONERA, { mat: MAT_STONE, group: gP });
  b.box( 2.55, -1.35, 0.12,  5.8, 1.35, 3.85, OSTIONERA, { mat: MAT_STONE, group: gP });
  // Dos grandes arcos de tráfico bajo la fachada-retablo central
  b.arch(-1.25, 0.0, 0.12, 2.35, 2.65, 1.75, 2.55, 0.42, OSTIONERA, { axis: 'x', atticH: 1.30, group: gP });
  b.arch( 1.25, 0.0, 0.12, 2.35, 2.65, 1.75, 2.55, 0.42, OSTIONERA, { axis: 'x', atticH: 1.30, group: gP });
  // Portada-retablo central de mármol blanco y Torreón del Telégrafo Óptico (Mathé)
  b.box(-1.35, -1.48, 3.85, 1.35, 1.48, 5.85, [238, 232, 218], { mat: MAT_STONE, group: gP });
  b.box(-0.78, -0.78, 5.85, 0.78, 0.78, 7.45, CAL_GADITANA, { mat: MAT_WHITEWASH, group: gP });
  b.pyramid(0.0, 0.0, 7.45, 8.15, 0.84, 0.84, OSTIONERA, { mat: MAT_STONE, group: gP });

  b.palmTree(-4.4, -3.8, 0.12, 0.96, 5);
  b.palmTree( 4.4, -3.8, 0.12, 0.96, 17);
  b.palmTree(-4.4,  3.8, 0.12, 0.96, 23);
  b.palmTree( 4.4,  3.8, 0.12, 0.96, 31);
  b.streetLamp(-2.8, -3.2, 0.12, 1.4, true);
  b.streetLamp( 2.8,  3.2, 0.12, 1.4, true);
  b.addLight(0.0, 0.0, 5.2, 9.6, [255, 218, 146], 1.30);
}

function animPuertaTierra(dyn, ox, oy, oz, t, boost, env) {
  const u1 = (t * 0.14) % 1;
  const u2 = (t * 0.11 + 0.5) % 1;
  dyn.vehicle(ox + 1.25, oy - 5.2 + u1 * 10.4, oz + 0.04, Math.PI * 0.5, 'taxi', env);
  dyn.vehicle(ox - 1.25, oy + 5.2 - u2 * 10.4, oz + 0.04, -Math.PI * 0.5, 'bus', env);
}

/* ============================================================================
 * TILE 8 (+1, +1) — PUENTE DE LA CONSTITUCIÓN DE 1812 ("LA PEPA" ATIRANTADO!)
 * ============================================================================ */
function buildPuenteLaPepa(b) {
  b.baseSlab(6.0, 1.15, [142, 152, 166], [110, 120, 134], [78, 86, 98]);
  // Bahía de Cádiz con aguas azules profundas
  b.box(-6.0, -6.0, -0.35, 6.0, 6.0, 0.18, ATLANTICO, { mat: MAT_WATER, group: 251 });

  const gP = b.nextGroup();
  const pylonWhite = [242, 244, 248];
  const cableCol = [226, 232, 242];

  // Tablero metálico elevado cruzando toda la bahía de oeste a este (z = 2.65!)
  b.box(-6.0, -1.25, 2.35, 6.0, 1.25, 2.65, [196, 202, 212], { mat: MAT_METAL, group: gP });
  b.box(-6.0, -1.05, 2.65, 6.0, 1.05, 2.74, [78, 84, 94], { mat: MAT_ROAD, group: gP });
  // Dos monumentales pilonos blancos en forma de diamante / A invertida (x = -3.1 y +3.1, altura 9.6!)
  for (const px of [-3.1, 3.1]) {
    // Basamento marino
    b.box(px - 0.65, -2.15, 0.0, px + 0.65, 2.15, 0.85, [148, 154, 162], { mat: MAT_STONE, group: gP });
    // Patas inferiores inclinadas hacia afuera -> hacia dentro en la cima
    b.beam([px, -1.55, 0.75], [px, -1.75, 2.55], 0.24, pylonWhite, { mat: MAT_STONE, group: gP });
    b.beam([px,  1.55, 0.75], [px,  1.75, 2.55], 0.24, pylonWhite, { mat: MAT_STONE, group: gP });
    b.beam([px, -1.75, 2.55], [px, -0.18, 7.65], 0.22, pylonWhite, { mat: MAT_STONE, group: gP });
    b.beam([px,  1.75, 2.55], [px,  0.18, 7.65], 0.22, pylonWhite, { mat: MAT_STONE, group: gP });
    // Mástil superior vertical unificado + baliza roja de aviación
    b.box(px - 0.24, -0.26, 7.45, px + 0.24, 0.26, 9.55, pylonWhite, { mat: MAT_STONE, group: gP });
    b.box(px - 0.14, -0.14, 9.55, px + 0.14, 0.14, 9.78, [255, 68, 62], { mat: MAT_EMISSIVE, param: 0.95, group: gP });
    // Travesaños horizontales entre las dos piernas
    b.box(px - 0.22, -1.65, 2.20, px + 0.22, 1.65, 2.50, pylonWhite, { mat: MAT_STONE, group: gP });
    b.box(px - 0.18, -0.88, 5.45, px + 0.18, 0.88, 5.72, pylonWhite, { mat: MAT_STONE, group: gP });

    // Abanico de 8 pares de cables atirantados diagonales reales (beam!)
    for (let k = 1; k <= 4; k++) {
      const zAnchor = 6.95 + k * 0.54;
      const dx = k * 0.68;
      for (const sy of [-1.12, 1.12]) {
        b.beam([px, sy * 0.20, zAnchor], [px - dx, sy, 2.68], 0.032, cableCol, { mat: MAT_METAL, group: gP });
        b.beam([px, sy * 0.20, zAnchor], [px + dx, sy, 2.68], 0.032, cableCol, { mat: MAT_METAL, group: gP });
      }
    }
  }
  b.addLight(-3.1, 0.0, 6.2, 10.5, [196, 224, 255], 1.25);
  b.addLight( 3.1, 0.0, 6.2, 10.5, [196, 224, 255], 1.25);
}

function animPuenteLaPepa(dyn, ox, oy, oz, t, boost, env) {
  // Tráfico cruzando el tablero elevado de La Pepa + ferry navegando por la Bahía de Cádiz debajo!
  const uCar = (t * 0.18) % 1;
  dyn.vehicle(ox - 5.4 + uCar * 10.8, oy + 0.45, oz + 2.74, 0.0, 'taxi', env);
  dyn.vehicle(ox + 5.4 - ((uCar + 0.42) % 1) * 10.8, oy - 0.45, oz + 2.74, Math.PI, 'navy', env);
  const uFerry = (t * 0.065) % 1;
  dyn.ferry(ox + 0.0, oy - 5.0 + uFerry * 10.0, oz + 0.18, Math.PI * 0.5, t, env.nightFactor ?? 0, [246, 248, 252], [38, 122, 198]);
}

function animateCadizCrossTile(dyn, t, assemble) {
  if (assemble < 0.78) return;
  // Gaviotas atlánticas planeando sobre la Catedral, La Caleta y la Bahía de Cádiz
  dyn.birdFlock(0.0, 1.5, 11.2, 9.4, t, 7, 0.40, 2.3);
}

export const CADIZ_CITY = {
  id: 'cadiz',
  name: 'Cádiz',
  short: 'CAD',
  coords: [36.53, -6.29],
  tileSize: TILE_SIZE,
  waterLevel: 0.18,
  mistBoost: 0.06,
  droneTour: [
    { target: [0.0, -0.8, 4.4], dist: 16.0, yaw: 0.48, pitch: 0.25 },
    { target: [-11.5, 0.0, 2.2], dist: 16.5, yaw: 1.05, pitch: 0.28 },
    { target: [11.5, 11.5, 4.8], dist: 18.2, yaw: 2.35, pitch: 0.24 },
    { target: [0.0, 11.5, 4.2], dist: 17.5, yaw: -2.20, pitch: 0.28 },
  ],
  tiles: [
    { id: 'catedral-cadiz', title: 'Catedral (Cúpula Dorada)', col: 0, row: 0, order: 0, build: buildCatedralCadiz, anim: animCatedralCadiz },
    { id: 'la-caleta', title: 'Playa La Caleta & Balneario', col: -1, row: 0, order: 1, build: buildLaCaleta, anim: animLaCaleta },
    { id: 'teatro-falla', title: 'Gran Teatro Falla', col: 1, row: 0, order: 2, build: buildTeatroFalla },
    { id: 'torre-tavira', title: 'Torre Tavira & Azoteas', col: 0, row: -1, order: 3, build: buildTorreTavira },
    { id: 'santa-catalina', title: 'Castillo de Santa Catalina', col: -1, row: -1, order: 4, build: buildSantaCatalina, anim: animSantaCatalina },
    { id: 'plaza-flores', title: 'Plaza Flores & Mercado', col: 1, row: -1, order: 5, build: buildPlazaFlores },
    { id: 'san-sebastian-cadiz', title: 'Castillo San Sebastián & Faro', col: 0, row: 1, order: 6, build: buildSanSebastianCadiz, anim: animSanSebastianCadiz },
    { id: 'puerta-tierra', title: 'Puerta de Tierra & Muralla', col: -1, row: 1, order: 7, build: buildPuertaTierra, anim: animPuertaTierra },
    { id: 'puente-la-pepa', title: 'Puente de la Pepa (1812)', col: 1, row: 1, order: 8, build: buildPuenteLaPepa, anim: animPuenteLaPepa },
  ],
  animateCrossTile: animateCadizCrossTile,
};
