import * as THREE from 'three';

function createSandCastBumpTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(256, 256);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 118 + Math.floor(Math.random() * 24);
    img.data[i] = v;
    img.data[i + 1] = v;
    img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  return tex;
}

function createGripBumpTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#707070';
  ctx.fillRect(0, 0, 256, 256);
  // Subtle micro-ribbed ergonomic rubber pattern
  for (let y = 0; y < 256; y += 10) {
    ctx.fillStyle = '#a8a8a8';
    ctx.fillRect(0, y, 256, 4);
    ctx.fillStyle = '#484848';
    ctx.fillRect(0, y + 4, 256, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 5);
  return tex;
}

// Vertical recessed JITOOL nameplate on cylinder side (matches official exploded diagram #20)
function createVerticalLogoTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 768;
  const ctx = c.getContext('2d');

  // Recessed black aluminum plate with subtle silver bevel border
  ctx.fillStyle = '#11141a';
  ctx.fillRect(0, 0, 256, 768);
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 10;
  ctx.strokeRect(10, 10, 236, 748);

  // Subtle crimson inner frame accent
  ctx.strokeStyle = '#c81e24';
  ctx.lineWidth = 4;
  ctx.strokeRect(22, 22, 212, 724);

  // Rotate and draw bold italic JITOOL wordmark vertically
  ctx.save();
  ctx.translate(128, 384);
  ctx.rotate(-Math.PI / 2);

  ctx.fillStyle = '#e1262e';
  ctx.font = '900 italic 114px "Arial Black", Impact, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('JITOOL', 0, -4);

  // Crisp metallic highlight edge
  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.strokeText('JITOOL', 0, -4);
  ctx.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

// Magazine side nameplate decal: JITOOL | JS2228  OD16mm PB PIPE STAPLER
function createMagDecalTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 180;
  const ctx = c.getContext('2d');

  // Dark anodized slate metallic background
  const grad = ctx.createLinearGradient(0, 0, 1024, 0);
  grad.addColorStop(0, '#141820');
  grad.addColorStop(0.5, '#1e2430');
  grad.addColorStop(1, '#12161d');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 180);

  // Top & bottom thin silver metallic pin-stripes
  ctx.fillStyle = 'rgba(226, 232, 240, 0.35)';
  ctx.fillRect(0, 8, 1024, 3);
  ctx.fillRect(0, 169, 1024, 3);

  // Crimson brand tab on left
  ctx.fillStyle = '#d11f26';
  ctx.fillRect(20, 26, 210, 128);
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 italic 48px "Arial Black", Impact, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('JITOOL', 125, 92);

  // Model name JS2228
  ctx.fillStyle = '#f8fafc';
  ctx.font = '900 66px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('JS2228', 256, 78);

  // Spec line
  ctx.fillStyle = '#38bdf8';
  ctx.font = '700 28px "Segoe UI", "Malgun Gothic", sans-serif';
  ctx.fillText('OD16mm PB PIPE STAPLER', 258, 134);

  // Right technical badge
  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.lineWidth = 3;
  ctx.strokeRect(758, 34, 238, 112);

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '700 24px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('CROWN 22mm', 877, 72);
  ctx.fillStyle = '#f87171';
  ctx.font = '800 26px monospace';
  ctx.fillText('LEG 28mm · AIR', 877, 114);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

// PB Heating Pipe texture with lengthwise red hot-water stripe along pipe axis (V)
function createPbPipeTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#ebe6da';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle pearlescent sheen band along pipe length
  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  ctx.fillRect(48, 0, 44, 512);

  // Crisp twin red heating-water stripes on both sides so visible from front & rear views!
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(96, 0, 14, 512);
  ctx.fillRect(116, 0, 5, 512);
  ctx.fillRect(352, 0, 14, 512);
  ctx.fillRect(372, 0, 5, 512);

  // Subtle rotated spec text running along pipe length
  ctx.save();
  ctx.translate(184, 256);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = '#64748b';
  ctx.font = '700 18px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('PB-16x2.2T  OD16mm  HEATING PIPE', 0, 0);
  ctx.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 2);
  tex.anisotropy = 8;
  return tex;
}

export function createMaterials() {
  const sandBump = createSandCastBumpTexture();
  const gripBump = createGripBumpTexture();
  const verticalLogoTex = createVerticalLogoTexture();
  const magDecalTex = createMagDecalTexture();
  const pbPipeTex = createPbPipeTexture();

  const materials = {
    // Iconic JITOOL Crimson Red Cast Top Head Cap (#2)
    jitoolRedCap: new THREE.MeshPhysicalMaterial({
      color: 0xc81e24,
      metalness: 0.24,
      roughness: 0.28,
      clearcoat: 0.55,
      clearcoatRoughness: 0.18,
      bumpMap: sandBump,
      bumpScale: 0.0025
    }),

    // Crimson matte accent (pusher, depth dial ring, safety detail)
    jitoolRedAccent: new THREE.MeshPhysicalMaterial({
      color: 0xdc2626,
      metalness: 0.15,
      roughness: 0.36,
      clearcoat: 0.35
    }),

    // Bead-blasted Silver Cast Aluminum Body (#20) & End Cap (#24)
    castAluminum: new THREE.MeshPhysicalMaterial({
      color: 0xd3dae3,
      metalness: 0.80,
      roughness: 0.33,
      clearcoat: 0.10,
      bumpMap: sandBump,
      bumpScale: 0.004
    }),

    // Cutaway translucent front housing shell for Body (#20)
    castAluminumCutaway: new THREE.MeshPhysicalMaterial({
      color: 0xd3dae3,
      metalness: 0.80,
      roughness: 0.33,
      clearcoat: 0.10,
      bumpMap: sandBump,
      bumpScale: 0.004
    }),

    // Ergonomic matte charcoal rubber grip (#21)
    rubberGrip: new THREE.MeshStandardMaterial({
      color: 0x1a1e26,
      metalness: 0.05,
      roughness: 0.86,
      bumpMap: gripBump,
      bumpScale: 0.012
    }),

    // Dark anodized extruded aluminum magazine (#61)
    magDarkAnodized: new THREE.MeshPhysicalMaterial({
      color: 0x222833,
      metalness: 0.72,
      roughness: 0.30,
      clearcoat: 0.16
    }),

    // Brushed metallic titanium-silver hinged magazine cover (#91)
    magCoverSilver: new THREE.MeshPhysicalMaterial({
      color: 0xbac4d0,
      metalness: 0.84,
      roughness: 0.26,
      clearcoat: 0.14
    }),

    // Hardened dark tool steel for PB-pipe arched nose (#54, #56, #58)
    machinedSteel: new THREE.MeshStandardMaterial({
      color: 0x353c48,
      metalness: 0.86,
      roughness: 0.28
    }),

    // Matte black polymer/steel (trigger, exhaust deflector, latch lever, depth dial)
    matteBlack: new THREE.MeshStandardMaterial({
      color: 0x191d24,
      metalness: 0.24,
      roughness: 0.56
    }),

    // Neoprene/nitrile rubber gaskets & O-rings
    gasketBlack: new THREE.MeshStandardMaterial({
      color: 0x111318,
      metalness: 0.04,
      roughness: 0.90
    }),

    // Mirror chrome steel (bolts, driver blade, contact foot, air plug)
    chromeSteel: new THREE.MeshStandardMaterial({
      color: 0xe6ecf4,
      metalness: 0.94,
      roughness: 0.14
    }),

    // Precision CNC aluminum (internal cylinder sleeve #11, piston head #14)
    machinedAluminum: new THREE.MeshStandardMaterial({
      color: 0xdfe6ef,
      metalness: 0.88,
      roughness: 0.20
    }),

    // CNC Brass (trigger valve cartridge #74, coupler base)
    brass: new THREE.MeshStandardMaterial({
      color: 0xd4a443,
      metalness: 0.92,
      roughness: 0.22
    }),

    // High-durometer amber urethane shock bumper (#19)
    urethaneBumper: new THREE.MeshPhysicalMaterial({
      color: 0xc26318,
      metalness: 0.06,
      roughness: 0.38,
      clearcoat: 0.35
    }),

    // Galvanized 22mm wide-crown staples
    stapleZinc: new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.90,
      roughness: 0.20
    }),

    // Side vertical JITOOL nameplate decal
    verticalLogoDecal: new THREE.MeshStandardMaterial({
      map: verticalLogoTex,
      roughness: 0.32,
      metalness: 0.28
    }),

    // Magazine side spec decal
    magDecal: new THREE.MeshStandardMaterial({
      map: magDecalTex,
      roughness: 0.30,
      metalness: 0.32
    }),

    // Optional OD16mm PB Heating Pipe
    pbPipe: new THREE.MeshPhysicalMaterial({
      map: pbPipeTex,
      roughness: 0.26,
      metalness: 0.04,
      clearcoat: 0.45,
      clearcoatRoughness: 0.16
    }),

    // Optional Floor Heating Insulation Board
    insulationBoard: new THREE.MeshStandardMaterial({
      color: 0x2a3648,
      roughness: 0.82,
      metalness: 0.05
    }),

    // Air exhaust puff particle material
    airPuff: new THREE.MeshBasicMaterial({
      color: 0xdbeafe,
      transparent: true,
      opacity: 0.0,
      depthWrite: false
    })
  };

  return materials;
}
