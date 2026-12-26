/**
 * Voxel Studio v10.0 — Exportador 3D Nativo (0 Dependencias)
 *
 * Convierte cualquier ciudad 3×3, Mezcla 3×3/4×4 o el Cubo de Rubik 3×3×3 completo
 * (respetando la rotación/disposición exacta actual) a:
 *  - Binario .STL (listo para impresión 3D en PrusaSlicer / Bambu Studio / Cura)
 *  - Binario .GLB (glTF 2.0 con colores de vértice COLOR_0 y normales para Blender / Three.js / visores 3D)
 */

const FLOATS_PER_VERT = 12; // pos(3), normal(3), color(3), mat(3)

/**
 * Empaqueta la geometría de un VoxelMeshBuilder en un ArrayBuffer binario .STL (little-endian).
 * Escala a milímetros amigables para impresión 3D (1 unidad mundo = 3.0 mm -> tablero 36×36 = ~108 mm).
 */
export function buildBinarySTL(builder, scaleMm = 3.0, headerText = 'Voxel Studio v10.0 - Spanish 3D Diorama') {
  const data = builder.getSlice();
  const triCount = Math.floor(builder.vertCount / 3);
  const byteLen = 84 + triCount * 50;
  const buf = new ArrayBuffer(byteLen);
  const view = new DataView(buf);

  for (let i = 0; i < Math.min(80, headerText.length); i++) {
    view.setUint8(i, headerText.charCodeAt(i) & 0x7f);
  }
  view.setUint32(80, triCount, true);

  let off = 84;
  for (let t = 0; t < triCount; t++) {
    const v0 = t * 3 * FLOATS_PER_VERT;
    const v1 = (t * 3 + 1) * FLOATS_PER_VERT;
    const v2 = (t * 3 + 2) * FLOATS_PER_VERT;

    // Normal del triángulo (primera vértice)
    view.setFloat32(off,      data[v0 + 3], true);
    view.setFloat32(off + 4,  data[v0 + 4], true);
    view.setFloat32(off + 8,  data[v0 + 5], true);

    // Vértice 0, 1, 2 (escalados a mm)
    view.setFloat32(off + 12, data[v0]     * scaleMm, true);
    view.setFloat32(off + 16, data[v0 + 1] * scaleMm, true);
    view.setFloat32(off + 20, data[v0 + 2] * scaleMm, true);

    view.setFloat32(off + 24, data[v1]     * scaleMm, true);
    view.setFloat32(off + 28, data[v1 + 1] * scaleMm, true);
    view.setFloat32(off + 32, data[v1 + 2] * scaleMm, true);

    view.setFloat32(off + 36, data[v2]     * scaleMm, true);
    view.setFloat32(off + 40, data[v2 + 1] * scaleMm, true);
    view.setFloat32(off + 44, data[v2 + 2] * scaleMm, true);

    view.setUint16(off + 48, 0, true);
    off += 50;
  }
  return buf;
}

/**
 * Empaqueta la geometría de un VoxelMeshBuilder en un archivo .GLB (glTF 2.0 binario) con
 * POSITION (Y-up estándar de glTF/Blender), NORMAL y COLOR_0 (colores lineales de vértice!).
 */
export function buildBinaryGLB(builder, scale = 0.1, sceneName = 'VoxelStudioDiorama') {
  const src = builder.getSlice();
  const count = builder.vertCount;
  const pos = new Float32Array(count * 3);
  const norm = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);

  let minX = Infinity, minY = Infinity, minZ = Infinity;
  let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;

  // Conversión Z-up (motor) -> Y-up (glTF/Blender): (x, y, z) -> (x, z, -y)
  for (let i = 0; i < count; i++) {
    const s = i * FLOATS_PER_VERT;
    const px = src[s] * scale;
    const py = src[s + 2] * scale;
    const pz = -src[s + 1] * scale;
    pos[i * 3]     = px;
    pos[i * 3 + 1] = py;
    pos[i * 3 + 2] = pz;
    if (px < minX) minX = px; if (px > maxX) maxX = px;
    if (py < minY) minY = py; if (py > maxY) maxY = py;
    if (pz < minZ) minZ = pz; if (pz > maxZ) maxZ = pz;

    norm[i * 3]     = src[s + 3];
    norm[i * 3 + 1] = src[s + 5];
    norm[i * 3 + 2] = -src[s + 4];

    // sRGB -> lineal para que los colores luzcan fieles en Blender / Three.js
    const r = src[s + 6], g = src[s + 7], b = src[s + 8];
    col[i * 3]     = Math.pow(Math.max(0, r), 2.2);
    col[i * 3 + 1] = Math.pow(Math.max(0, g), 2.2);
    col[i * 3 + 2] = Math.pow(Math.max(0, b), 2.2);
  }

  const posBytes = pos.byteLength;
  const normBytes = norm.byteLength;
  const colBytes = col.byteLength;
  const rawBinLen = posBytes + normBytes + colBytes;
  const binPadLen = (rawBinLen + 3) & ~3;

  const gltf = {
    asset: { version: '2.0', generator: 'Voxel Studio v10.0' },
    scene: 0,
    scenes: [{ name: sceneName, nodes: [0] }],
    nodes: [{ name: sceneName, mesh: 0 }],
    materials: [{
      name: 'DioramaVertexColor',
      pbrMetallicRoughness: {
        baseColorFactor: [1, 1, 1, 1],
        metallicFactor: 0.08,
        roughnessFactor: 0.78,
      },
      doubleSided: false,
    }],
    meshes: [{
      name: sceneName,
      primitives: [{
        attributes: { POSITION: 0, NORMAL: 1, COLOR_0: 2 },
        material: 0,
        mode: 4, // TRIANGLES
      }],
    }],
    buffers: [{ byteLength: binPadLen }],
    bufferViews: [
      { buffer: 0, byteOffset: 0, byteLength: posBytes, target: 34962 },
      { buffer: 0, byteOffset: posBytes, byteLength: normBytes, target: 34962 },
      { buffer: 0, byteOffset: posBytes + normBytes, byteLength: colBytes, target: 34962 },
    ],
    accessors: [
      {
        bufferView: 0, componentType: 5126, count, type: 'VEC3',
        min: [minX, minY, minZ], max: [maxX, maxY, maxZ],
      },
      { bufferView: 1, componentType: 5126, count, type: 'VEC3' },
      { bufferView: 2, componentType: 5126, count, type: 'VEC3' },
    ],
  };

  const jsonBytes = new TextEncoder().encode(JSON.stringify(gltf));
  const jsonPadLen = (jsonBytes.length + 3) & ~3;
  const totalLen = 12 + 8 + jsonPadLen + 8 + binPadLen;

  const out = new ArrayBuffer(totalLen);
  const dv = new DataView(out);
  const u8 = new Uint8Array(out);

  // Header GLB (12 bytes)
  dv.setUint32(0, 0x46546c67, true); // 'glTF'
  dv.setUint32(4, 2, true);          // version 2
  dv.setUint32(8, totalLen, true);

  // Chunk 0: JSON
  let ptr = 12;
  dv.setUint32(ptr, jsonPadLen, true);
  dv.setUint32(ptr + 4, 0x4e4f534a, true); // 'JSON'
  u8.set(jsonBytes, ptr + 8);
  for (let i = jsonBytes.length; i < jsonPadLen; i++) u8[ptr + 8 + i] = 0x20;
  ptr += 8 + jsonPadLen;

  // Chunk 1: BIN
  dv.setUint32(ptr, binPadLen, true);
  dv.setUint32(ptr + 4, 0x004e4942, true); // 'BIN\0'
  ptr += 8;
  u8.set(new Uint8Array(pos.buffer), ptr);
  u8.set(new Uint8Array(norm.buffer), ptr + posBytes);
  u8.set(new Uint8Array(col.buffer), ptr + posBytes + normBytes);

  return out;
}

export function triggerBinaryDownload(arrayBuffer, filename, mime = 'application/octet-stream') {
  const blob = new Blob([arrayBuffer], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.download = filename;
  a.href = url;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
