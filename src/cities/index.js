/**
 * Registro central de Ciudades de España modulares (18 Ciudades · 162 Tiles · 3 Cubos Rubik)
 * + Metadatos geográficos (Península, Baleares y Canarias) para el Mapa de España interactivo
 * + Presets temáticos "Mezcla tu España" 3×3 y "Mega España" 4×4 para Voxel Studio v7.0.
 */

import { MADRID_CITY } from './madrid.js';
import { BARCELONA_CITY } from './barcelona.js';
import { SEVILLA_CITY } from './sevilla.js';
import { BILBAO_CITY } from './bilbao.js';
import { VALENCIA_CITY } from './valencia.js';
import { GRANADA_CITY } from './granada.js';
import { SANSEBASTIAN_CITY } from './sansebastian.js';
import { TOLEDO_CITY } from './toledo.js';
import { SANTIAGO_CITY } from './santiago.js';
import { ZARAGOZA_CITY } from './zaragoza.js';
import { SEGOVIA_CITY } from './segovia.js';
import { CORDOBA_CITY } from './cordoba.js';
import { PALMA_CITY } from './palma.js';
import { TENERIFE_CITY } from './tenerife.js';
import { RONDA_CITY } from './ronda.js';
import { SALAMANCA_CITY } from './salamanca.js';
import { MALAGA_CITY } from './malaga.js';
import { MERIDA_CITY } from './merida.js';
import { CUENCA_CITY } from './cuenca.js';
import { CADIZ_CITY } from './cadiz.js';
import { OVIEDO_CITY } from './oviedo.js';
import { ALICANTE_CITY } from './alicante.js';
import { LEON_CITY } from './leon.js';
import { CACERES_CITY } from './caceres.js';

export const CITY_LIST = [
  MADRID_CITY,
  BARCELONA_CITY,
  SEVILLA_CITY,
  BILBAO_CITY,
  VALENCIA_CITY,
  GRANADA_CITY,
  SANSEBASTIAN_CITY,
  TOLEDO_CITY,
  SANTIAGO_CITY,
  ZARAGOZA_CITY,
  SEGOVIA_CITY,
  CORDOBA_CITY,
  PALMA_CITY,
  TENERIFE_CITY,
  RONDA_CITY,
  SALAMANCA_CITY,
  MALAGA_CITY,
  MERIDA_CITY,
  CUENCA_CITY,
  CADIZ_CITY,
  OVIEDO_CITY,
  ALICANTE_CITY,
  LEON_CITY,
  CACERES_CITY,
];
export const CITY_MAP = Object.fromEntries(CITY_LIST.map(c => [c.id, c]));

// Metadatos geográficos y etiquetas para el Mapa de España interactivo (24 ciudades · 4 Cubos completos!)
export const CITY_GEO = {
  santiago:     { lat: 42.88, lon: -8.54, region: 'Galicia',            tagline: 'Catedral · Obradoiro · Camino',    isNew: false, labelDir: [-1, -1] },
  oviedo:       { lat: 43.36, lon: -5.85, region: 'Asturias',           tagline: 'Naranco · Catedral · Covadonga',   isNew: true,  labelDir: [ 0, -1] },
  leon:         { lat: 42.60, lon: -5.57, region: 'Castilla y León',    tagline: 'Vidrieras · Gaudí · MUSAC',        isNew: true,  labelDir: [-1,  0] },
  bilbao:       { lat: 43.26, lon: -2.93, region: 'País Vasco',         tagline: 'Guggenheim · Ría · Colgante',      isNew: false, labelDir: [-1, -1] },
  sansebastian: { lat: 43.32, lon: -1.98, region: 'País Vasco',         tagline: 'La Concha · Kursaal · Olas',       isNew: false, labelDir: [ 1, -1] },
  zaragoza:     { lat: 41.65, lon: -0.88, region: 'Aragón',             tagline: 'El Pilar · Ebro · Aljafería',      isNew: false, labelDir: [ 0, -1] },
  barcelona:    { lat: 41.38, lon:  2.17, region: 'Cataluña',           tagline: 'Sagrada Familia · Port Vell',      isNew: false, labelDir: [ 1, -1] },
  salamanca:    { lat: 40.97, lon: -5.66, region: 'Castilla y León',    tagline: 'Plaza Mayor · Catedrales · Lis',   isNew: false, labelDir: [-1,  0] },
  segovia:      { lat: 40.95, lon: -4.12, region: 'Castilla y León',    tagline: 'Acueducto · Alcázar · Catedral',   isNew: false, labelDir: [ 0, -1] },
  madrid:       { lat: 40.42, lon: -3.70, region: 'Comunidad de Madrid',tagline: 'Sol · Cibeles · Retiro',           isNew: false, labelDir: [ 1,  0] },
  cuenca:       { lat: 40.07, lon: -2.14, region: 'Castilla-La Mancha', tagline: 'Casas Colgadas · San Pablo · Hoz', isNew: true,  labelDir: [ 1, -1] },
  toledo:       { lat: 39.86, lon: -4.02, region: 'Castilla-La Mancha', tagline: 'Alcázar · Catedral · Río Tajo',    isNew: false, labelDir: [ 0,  1] },
  caceres:      { lat: 39.47, lon: -6.37, region: 'Extremadura',        tagline: 'Torre Bujaco · San Jorge · UNESCO',isNew: true,  labelDir: [-1, -1] },
  merida:       { lat: 38.92, lon: -6.34, region: 'Extremadura',        tagline: 'Teatro Romano · Milagros · Diana', isNew: false, labelDir: [-1,  1] },
  valencia:     { lat: 39.47, lon: -0.38, region: 'C. Valenciana',      tagline: 'Hemisfèric · Fallas · Albufera',   isNew: false, labelDir: [ 1, -1] },
  alicante:     { lat: 38.35, lon: -0.49, region: 'C. Valenciana',      tagline: 'Sta. Bárbara · Explanada · Mar',   isNew: true,  labelDir: [ 1,  1] },
  palma:        { lat: 39.57, lon:  2.65, region: 'Islas Baleares',     tagline: 'La Seu · Bellver · Molinos',       isNew: false, labelDir: [ 1,  1] },
  cordoba:      { lat: 37.88, lon: -4.78, region: 'Andalucía',          tagline: 'Mezquita · Puente Romano · Patios',isNew: false, labelDir: [ 0, -1] },
  sevilla:      { lat: 37.39, lon: -5.99, region: 'Andalucía',          tagline: 'Giralda · Plaza España · Río',     isNew: false, labelDir: [-1, -1] },
  granada:      { lat: 37.18, lon: -3.60, region: 'Andalucía',          tagline: 'Alhambra · Sierra Nevada · Darro', isNew: false, labelDir: [ 1,  0] },
  cadiz:        { lat: 36.53, lon: -6.29, region: 'Andalucía',          tagline: 'Catedral Dorada · Caleta · Pepa',  isNew: true,  labelDir: [-1,  1] },
  ronda:        { lat: 36.74, lon: -5.16, region: 'Andalucía',          tagline: 'Puente Nuevo · El Tajo · Cal',     isNew: false, labelDir: [ 0,  1] },
  malaga:       { lat: 36.72, lon: -4.42, region: 'Andalucía',          tagline: 'Alcazaba · Pompidou · Farola',     isNew: false, labelDir: [ 1,  1] },
  tenerife:     { lat: 28.46, lon: -16.25, region: 'Islas Canarias',    tagline: 'Auditorio · Volcán Teide · Mar',   isNew: false, insetCanarias: true, labelDir: [ 1, -1] },
};

// Catálogo plano de las 162 piezas modulares (18 ciudades × 9 tiles)
export const ALL_TILES = CITY_LIST.flatMap(city =>
  city.tiles.map(t => ({
    key: `${city.id}:${t.id}`,
    cityId: city.id,
    cityName: city.name,
    cityShort: city.short,
    tileId: t.id,
    title: t.title,
  }))
);

export const MIX_SLOTS = [
  { col: 0,  row: 0,  order: 0, label: 'Centro' },
  { col: 0,  row: -1, order: 1, label: 'Norte' },
  { col: -1, row: -1, order: 2, label: 'Noroeste' },
  { col: 1,  row: -1, order: 3, label: 'Nordeste' },
  { col: -1, row: 0,  order: 4, label: 'Oeste' },
  { col: 1,  row: 0,  order: 5, label: 'Este' },
  { col: -1, row: 1,  order: 6, label: 'Suroeste' },
  { col: 0,  row: 1,  order: 7, label: 'Sur' },
  { col: 1,  row: 1,  order: 8, label: 'Sureste' },
];

// 16 slots centrados simétricamente para el tablero 4×4 "Mega España"
export const MIX_SLOTS_4X4 = [
  // 4 piezas centrales (order 0..3)
  { col: -0.5, row: -0.5, order: 0, label: 'C1' },
  { col:  0.5, row: -0.5, order: 1, label: 'C2' },
  { col: -0.5, row:  0.5, order: 2, label: 'C3' },
  { col:  0.5, row:  0.5, order: 3, label: 'C4' },
  // 12 piezas del anillo exterior (order 4..15)
  { col: -1.5, row: -1.5, order: 4,  label: 'F1C1' },
  { col: -0.5, row: -1.5, order: 5,  label: 'F1C2' },
  { col:  0.5, row: -1.5, order: 6,  label: 'F1C3' },
  { col:  1.5, row: -1.5, order: 7,  label: 'F1C4' },
  { col: -1.5, row: -0.5, order: 8,  label: 'F2C1' },
  { col:  1.5, row: -0.5, order: 9,  label: 'F2C4' },
  { col: -1.5, row:  0.5, order: 10, label: 'F3C1' },
  { col:  1.5, row:  0.5, order: 11, label: 'F3C4' },
  { col: -1.5, row:  1.5, order: 12, label: 'F4C1' },
  { col: -0.5, row:  1.5, order: 13, label: 'F4C2' },
  { col:  0.5, row:  1.5, order: 14, label: 'F4C3' },
  { col:  1.5, row:  1.5, order: 15, label: 'F4C4' },
];

export const MIX_PRESETS = {
  iconica: {
    id: 'iconica',
    name: 'España Icónica',
    grid: 3,
    slots: [
      'segovia:acueducto',
      'cordoba:mezquita',
      'palma:la-seu',
      'tenerife:auditorio-tenerife',
      'granada:alhambra',
      'barcelona:sagrada-familia',
      'sevilla:giralda',
      'zaragoza:el-pilar',
      'santiago:obradoiro',
    ],
  },
  agua: {
    id: 'agua',
    name: 'Ruta del Agua',
    grid: 3,
    slots: [
      'palma:la-seu',
      'tenerife:auditorio-tenerife',
      'valencia:hemisferic',
      'sansebastian:la-concha',
      'bilbao:guggenheim',
      'cordoba:puente-romano',
      'zaragoza:puente-piedra',
      'palma:cala-portopi',
      'tenerife:las-teresitas',
    ],
  },
  medieval: {
    id: 'medieval',
    name: 'España Medieval',
    grid: 3,
    slots: [
      'segovia:alcazar-segovia',
      'segovia:acueducto',
      'cordoba:mezquita',
      'toledo:alcazar-toledo',
      'granada:alhambra',
      'palma:castillo-bellver',
      'santiago:obradoiro',
      'zaragoza:aljaferia',
      'cordoba:patios-cordoba',
    ],
  },
  islas: {
    id: 'islas',
    name: 'Islas y Volcanes',
    grid: 3,
    slots: [
      'tenerife:el-teide',
      'palma:la-seu',
      'tenerife:auditorio-tenerife',
      'palma:castillo-bellver',
      'tenerife:drago-milenario',
      'palma:es-jonquet',
      'tenerife:las-teresitas',
      'palma:cala-portopi',
      'tenerife:anaga-faro',
    ],
  },
  norteSur: {
    id: 'norteSur',
    name: 'Norte y Sur',
    grid: 3,
    slots: [
      'santiago:obradoiro',
      'granada:sierra-veleta',
      'sansebastian:buen-pastor',
      'madrid:alcala-cibeles',
      'cordoba:mezquita',
      'barcelona:sagrada-familia',
      'bilbao:puente-colgante',
      'sevilla:torre-oro',
      'tenerife:el-teide',
    ],
  },
  mega16: {
    id: 'mega16',
    name: 'Mega España 4×4',
    grid: 4,
    slots: [
      // 4 centrales: Cuenca, Cádiz, Ronda y Salamanca!
      'cuenca:casas-colgadas-cuenca',
      'cadiz:catedral-cadiz',
      'ronda:puente-nuevo',
      'salamanca:plaza-mayor-sal',
      // Anillo exterior (12): representa toda España de norte a sur y las islas!
      'segovia:acueducto',
      'santiago:obradoiro',
      'zaragoza:el-pilar',
      'barcelona:sagrada-familia',
      'madrid:alcala-cibeles',
      'valencia:hemisferic',
      'palma:la-seu',
      'bilbao:guggenheim',
      'sevilla:giralda',
      'granada:alhambra',
      'tenerife:el-teide',
      'cadiz:puente-la-pepa',
    ],
  },
};
