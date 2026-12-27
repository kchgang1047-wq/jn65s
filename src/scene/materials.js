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
  ctx.fillStyle = '#6c6c6c';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 12) {
    ctx.fillStyle = '#a4a4a4';
    ctx.fillRect(0, y, 256, 5);
    ctx.fillStyle = '#424242';
    ctx.fillRect(0, y + 5, 256, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 4);
  return tex;
}

// Direct red embossed JITOOL vertical logo on silver cast body (matches Catalog p.19 & Manual p.3)
function createBodyLogoTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 768;
  const ctx = c.getContext('2d');

  // Subtle recessed cast-aluminum panel tone
  ctx.fillStyle = '#c9d1dc';
  ctx.fillRect(0, 0, 256, 768);

  // Subtle recessed panel border groove
  ctx.strokeStyle = 'rgba(71, 85, 105, 0.45)';
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 10, 236, 748);

  ctx.save();
  ctx.translate(128, 384);
  ctx.rotate(-Math.PI / 2);

  // Drop bevel shadow for embossed cast-metal feel
  ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
  ctx.font = '900 italic 128px "Arial Black", Impact, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('JITOOL', 4, 4);

  // Signature crimson red JITOOL lettering
  ctx.fillStyle = '#c81e24';
  ctx.fillText('JITOOL', 0, 0);

  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
  ctx.strokeText('JITOOL', 0, 0);
  ctx.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

// Iconic curved JN65S SIDING COIL NAILER drum magazine specification decal (matches Manual p.1, p.11, Catalog p.19)
function createDrumDecalTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext('2d');

  // Matte black label base with rounded frame
  ctx.fillStyle = '#11141a';
  ctx.fillRect(0, 0, 1024, 512);
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 8;
  ctx.strokeRect(8, 8, 1008, 496);

  // Crisp top white/silver header band
  ctx.fillStyle = '#f1f5f9';
  ctx.fillRect(20, 22, 984, 110);

  // Bold red JN65S model title on left
  ctx.fillStyle = '#c81e24';
  ctx.font = '900 78px "Arial Black", "Segoe UI", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('JN65S', 44, 78);

  // SIDING COIL NAILER subtitle on right
  ctx.fillStyle = '#1e293b';
  ctx.font = '800 40px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('SIDING COIL NAILER', 976, 78);

  // Left Column: NAIL LENGTH / SHANK / AIR PRESSURE specs
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(30, 152, 230, 32);
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 20px Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('NAIL SPECIFICATIONS', 40, 169);

  ctx.fillStyle = '#e2e8f0';
  ctx.font = '700 22px monospace';
  ctx.fillText('• 15° WIRE WELDED: 45~65mm', 34, 218);
  ctx.fillText('• 15° PLASTIC SHEET: 32~65mm', 34, 254);
  ctx.fillText('• SHANK DIA: Ø2.3~2.5mm', 34, 290);
  ctx.fillText('• CAPACITY: 200~300 NAILS', 34, 326);

  ctx.fillStyle = '#dc2626';
  ctx.fillRect(30, 356, 230, 32);
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 20px Arial, sans-serif';
  ctx.fillText('AIR PRESSURE', 40, 373);

  ctx.fillStyle = '#38bdf8';
  ctx.font = '800 26px monospace';
  ctx.fillText('70~120 PSI (5~8 kgf/cm²)', 34, 418);

  // Right Column: ▲ DANGER warning box
  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = 4;
  ctx.strokeRect(530, 152, 464, 278);

  ctx.fillStyle = '#dc2626';
  ctx.fillRect(530, 152, 464, 48);
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 28px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('▲ DANGER  SAFETY', 762, 178);

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '600 19px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('• Always wear ANSI safety goggles.', 550, 236);
  ctx.fillText('• Disconnect air before loading/jam.', 550, 272);
  ctx.fillText('• Never exceed 120 PSI (8 kgf/cm²).', 550, 308);
  ctx.fillText('• Use compressed air only.', 550, 344);
  ctx.fillText('• Keep fingers off trigger when moving.', 550, 380);

  // Bottom brand bar
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(20, 448, 984, 44);
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 italic 26px "Arial Black", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('JITOOL', 40, 472);
  ctx.font = '700 22px Arial, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('MADE IN KOREA  ·  www.jitool.com', 980, 472);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export function createMaterials() {
  const sandBump = createSandCastBumpTexture();
  const gripBump = createGripBumpTexture();
  const bodyLogoTex = createBodyLogoTexture();
  const drumDecalTex = createDrumDecalTexture();

  return {
    // Crimson red cast top head cap (#6)
    jitoolRedCap: new THREE.MeshPhysicalMaterial({
      color: 0xc81e24,
      metalness: 0.24,
      roughness: 0.26,
      clearcoat: 0.58,
      clearcoatRoughness: 0.16,
      bumpMap: sandBump,
      bumpScale: 0.0025
    }),

    // Vibrant red trigger (#50) & red knurled depth dial (#47)
    jitoolRedAccent: new THREE.MeshPhysicalMaterial({
      color: 0xdc2626,
      metalness: 0.14,
      roughness: 0.34,
      clearcoat: 0.38
    }),

    // Bright cast-aluminum silver body (#25) & end cap (#27)
    castAluminum: new THREE.MeshPhysicalMaterial({
      color: 0xd4dbe4,
      metalness: 0.80,
      roughness: 0.32,
      clearcoat: 0.12,
      bumpMap: sandBump,
      bumpScale: 0.004
    }),

    // Front cutaway shell (+Z) for cast-aluminum body
    castAluminumCutaway: new THREE.MeshPhysicalMaterial({
      color: 0xd4dbe4,
      metalness: 0.80,
      roughness: 0.32,
      clearcoat: 0.12,
      bumpMap: sandBump,
      bumpScale: 0.004
    }),

    // Ergonomic matte charcoal rubber grip (#24)
    rubberGrip: new THREE.MeshStandardMaterial({
      color: 0x191d25,
      metalness: 0.05,
      roughness: 0.88,
      bumpMap: gripBump,
      bumpScale: 0.012
    }),

    // Matte black rotating top exhaust cover (#3), dust cover (#23), drum body (#100)
    matteBlack: new THREE.MeshStandardMaterial({
      color: 0x1a1e26,
      metalness: 0.18,
      roughness: 0.56
    }),

    // Semi-translucent dark-smoke polycarbonate magazine cover (#95)
    smokeDrumCover: new THREE.MeshPhysicalMaterial({
      color: 0x1f2633,
      metalness: 0.08,
      roughness: 0.24,
      clearcoat: 0.55,
      transparent: true,
      opacity: 0.82
    }),

    // Hardened dark gunmetal steel nose (#64), door (#81), feed piston cap
    machinedSteel: new THREE.MeshStandardMaterial({
      color: 0x343c48,
      metalness: 0.86,
      roughness: 0.28
    }),

    // Mirror chrome steel (driver blade #15, bolts, air plug #29, contact arm #77)
    chromeSteel: new THREE.MeshStandardMaterial({
      color: 0xe6ecf4,
      metalness: 0.94,
      roughness: 0.14
    }),

    // CNC machined aluminum (internal cylinder #17, piston head #15, head valve #11)
    machinedAluminum: new THREE.MeshStandardMaterial({
      color: 0xe0e7f0,
      metalness: 0.88,
      roughness: 0.20
    }),

    // CNC Brass (internal trigger valve #30, air coupler hex base)
    brass: new THREE.MeshStandardMaterial({
      color: 0xd4a443,
      metalness: 0.92,
      roughness: 0.22
    }),

    // Amber urethane shock bumper (#22)
    urethaneBumper: new THREE.MeshPhysicalMaterial({
      color: 0xc26318,
      metalness: 0.06,
      roughness: 0.36,
      clearcoat: 0.35
    }),

    // White/light-grey nylon 4-step adjustable coil platform (#99)
    platformWhite: new THREE.MeshStandardMaterial({
      color: 0xe5e9f0,
      metalness: 0.08,
      roughness: 0.42
    }),

    // Removable yellow/cream protective No-Mar Pad (#102)
    noMarYellow: new THREE.MeshPhysicalMaterial({
      color: 0xeab308,
      metalness: 0.05,
      roughness: 0.40,
      clearcoat: 0.25
    }),

    // 15° Siding Coil Nails (galvanized/bronze steel shanks + yellow plastic collation band!)
    coilNailSteel: new THREE.MeshStandardMaterial({
      color: 0xd1b072,
      metalness: 0.88,
      roughness: 0.24
    }),

    coilPlasticBand: new THREE.MeshStandardMaterial({
      color: 0xd9b310,
      metalness: 0.05,
      roughness: 0.48
    }),

    // Rubber gaskets & O-rings
    gasketBlack: new THREE.MeshStandardMaterial({
      color: 0x111318,
      metalness: 0.04,
      roughness: 0.90
    }),

    // Side vertical red JITOOL embossed logo decal
    bodyLogoDecal: new THREE.MeshStandardMaterial({
      map: bodyLogoTex,
      roughness: 0.34,
      metalness: 0.52
    }),

    // Curved JN65S SIDING COIL NAILER drum decal
    drumDecal: new THREE.MeshStandardMaterial({
      map: drumDecalTex,
      roughness: 0.32,
      metalness: 0.16,
      side: THREE.FrontSide
    }),

    // Top exhaust puff cloud
    airPuff: new THREE.MeshBasicMaterial({
      color: 0xdbeafe,
      transparent: true,
      opacity: 0.0,
      depthWrite: false
    })
  };
}
