import * as THREE from 'three';

function tagSubtree(obj, meshId) {
  obj.traverse((child) => {
    if (child.isMesh) {
      child.userData.meshId = meshId;
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
}

function createHelicalSpring(radius, height, turns, wireRadius, material) {
  const pts = [];
  const steps = turns * 18;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const ang = t * turns * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(ang) * radius, t * height, Math.sin(ang) * radius));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  return new THREE.Mesh(new THREE.TubeGeometry(curve, steps, wireRadius, 8, false), material);
}

function createSocketBolt(radius, headH, shankL, material) {
  const g = new THREE.Group();
  const head = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, headH, 16), material);
  head.position.y = headH * 0.5;
  g.add(head);

  const socket = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.52, radius * 0.52, headH * 0.45, 6),
    new THREE.MeshStandardMaterial({ color: 0x161920, metalness: 0.4, roughness: 0.7 })
  );
  socket.position.y = headH * 0.84;
  g.add(socket);

  if (shankL > 0) {
    const shank = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.60, radius * 0.60, shankL, 12), material);
    shank.position.y = -shankL * 0.5;
    g.add(shank);
  }
  return g;
}

// Create a single 15° Siding Coil Nail (round flat head + slender 2.3~2.5mm shank + sharp point)
export function createSidingNailMesh(material, length = 0.54) {
  const g = new THREE.Group();
  const head = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.012, 12), material);
  head.position.y = 0;
  g.add(head);

  const shank = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.012, length, 10), material);
  shank.position.y = -length * 0.5;
  g.add(shank);

  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.038, 10), material);
  tip.rotation.x = Math.PI;
  tip.position.y = -length - 0.019;
  g.add(tip);

  return g;
}

// Create curved decal plane wrapped around a vertical cylinder of radius R (centered at angle thetaCenter)
function createCurvedDrumDecal(radius, height, arcSpanRad, thetaCenterRad, material) {
  const geo = new THREE.PlaneGeometry(radius * arcSpanRad, height, 28, 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const theta = thetaCenterRad + x / radius;
    pos.setXYZ(i, Math.sin(theta) * radius, y, Math.cos(theta) * radius);
  }
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, material);
}

export function buildJN65S(materials) {
  const root = new THREE.Group();
  root.name = 'JITOOL_JN65S';

  const parts = {};
  const explodeMap = [];
  const cutawayShellMeshes = [];

  const registerPart = (key, group, explodeVec) => {
    parts[key] = group;
    root.add(group);
    explodeMap.push({
      key,
      group,
      basePos: group.position.clone(),
      explodeVec: new THREE.Vector3(...explodeVec)
    });
  };

  // JN65S iconic forward-swept cylinder rake (~13.5 deg: top leans +X toward handle, nose points down-left!)
  const CYL_PIVOT = new THREE.Vector3(-0.92, 1.18, 0);
  const CYL_TILT = -0.22; // -12.6 deg clockwise around Z

  const makeCylAlignedGroup = () => {
    const outer = new THREE.Group();
    const inner = new THREE.Group();
    inner.position.copy(CYL_PIVOT);
    inner.rotation.z = CYL_TILT;
    outer.add(inner);
    return { outer, inner };
  };

  // Drum magazine center (sits under the handle, tilted gently ~4 deg to match 15 deg flat coil nails)
  const DRUM_POS = new THREE.Vector3(0.32, 0.78, 0.0);
  const DRUM_R = 0.62;
  const DRUM_H = 0.72;

  // =========================================================================
  // 1. TOP HEAD CAP & 360° ROTATING EXHAUST COVER (#1 ~ #7)
  // =========================================================================
  const { outer: capGroup, inner: capLocal } = makeCylAlignedGroup();
  {
    // #7 Gasket at cylinder top (local y = 1.12)
    const gasket = new THREE.Mesh(
      new THREE.CylinderGeometry(0.41, 0.41, 0.025, 32),
      materials.gasketBlack
    );
    gasket.position.y = 1.13;
    capLocal.add(gasket);

    // #6 Sculpted tapered crimson red cast head cap (signature JN65S tall conical dome!)
    const capPts = [
      new THREE.Vector2(0.0,  0.00),
      new THREE.Vector2(0.42, 0.00),
      new THREE.Vector2(0.43, 0.12),
      new THREE.Vector2(0.39, 0.34),
      new THREE.Vector2(0.33, 0.48),
      new THREE.Vector2(0.28, 0.52),
      new THREE.Vector2(0.0,  0.52)
    ];
    const redCap = new THREE.Mesh(new THREE.LatheGeometry(capPts, 36), materials.jitoolRedCap);
    redCap.position.y = 1.14;
    capLocal.add(redCap);

    // 4 sculpted corner bolt bosses + M5x25L socket bolts (#4)
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const bx = Math.cos(ang) * 0.33;
      const bz = Math.sin(ang) * 0.33;
      const boss = new THREE.Mesh(
        new THREE.CylinderGeometry(0.068, 0.082, 0.24, 16),
        materials.jitoolRedCap
      );
      boss.position.set(bx, 1.26, bz);
      capLocal.add(boss);

      const bolt = createSocketBolt(0.036, 0.044, 0.08, materials.chromeSteel);
      bolt.position.set(bx, 1.38, bz);
      capLocal.add(bolt);
    }

    // #3 Matte-Black 360° Rotating Top Exhaust Cover with vertical knurled grip ribs!
    const exhBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.26, 0.29, 0.14, 32),
      materials.matteBlack
    );
    exhBase.position.y = 1.69;
    capLocal.add(exhBase);

    for (let i = 0; i < 20; i++) {
      const ang = (i / 20) * Math.PI * 2;
      const rib = new THREE.Mesh(
        new THREE.BoxGeometry(0.022, 0.11, 0.024),
        materials.matteBlack
      );
      rib.position.set(Math.cos(ang) * 0.268, 1.69, Math.sin(ang) * 0.268);
      rib.rotation.y = -ang;
      capLocal.add(rib);
    }

    // Exhaust outlet grille scoop on front side
    const exhaustScoop = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.09, 0.16),
      materials.machinedSteel
    );
    exhaustScoop.position.set(0.18, 1.69, 0);
    capLocal.add(exhaustScoop);

    // #1 Top center M6x15L bolt + #2 washer
    const topBolt = createSocketBolt(0.048, 0.035, 0, materials.chromeSteel);
    topBolt.position.y = 1.76;
    capLocal.add(topBolt);

    // Animated air exhaust puff cloud
    const puffGroup = new THREE.Group();
    puffGroup.position.set(0, 1.84, 0);
    for (let i = 0; i < 5; i++) {
      const s = new THREE.Mesh(new THREE.SphereGeometry(0.09 + i * 0.024, 14, 12), materials.airPuff);
      s.position.set((i - 2) * 0.07, i * 0.05, (i % 2 === 0 ? 1 : -1) * 0.04);
      puffGroup.add(s);
    }
    capGroup.userData.exhaustPuff = puffGroup;
    capLocal.add(puffGroup);
  }
  tagSubtree(capGroup, 'cap');
  registerPart('cap', capGroup, [0.30, 1.28, 0]);

  // =========================================================================
  // 2. HEAD VALVE & PISTON STOPPER (#8 ~ #13)
  // =========================================================================
  const { outer: headValveGroup, inner: hvLocal } = makeCylAlignedGroup();
  {
    const stopper8 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.15, 0.18, 0.10, 24),
      materials.machinedSteel
    );
    stopper8.position.y = 1.44;
    hvLocal.add(stopper8);

    const spring9 = createHelicalSpring(0.13, 0.18, 4, 0.015, materials.chromeSteel);
    spring9.position.y = 1.22;
    hvLocal.add(spring9);

    const hv11 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.25, 0.18, 28),
      materials.machinedAluminum
    );
    hv11.position.y = 1.14;
    hvLocal.add(hv11);

    [1.20, 1.09].forEach((oy) => {
      const o = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.018, 12, 28), materials.gasketBlack);
      o.rotation.x = Math.PI / 2;
      o.position.y = oy;
      hvLocal.add(o);
    });
  }
  tagSubtree(headValveGroup, 'headValve');
  registerPart('headValve', headValveGroup, [0.22, 0.88, 0]);

  // =========================================================================
  // 3. CYLINDER & CYLINDER GUIDE (#17 ~ #20)
  // =========================================================================
  const { outer: cylinderGroup, inner: cylLocal } = makeCylAlignedGroup();
  {
    const cylPts = [
      new THREE.Vector2(0.21, 0.00),
      new THREE.Vector2(0.26, 0.00),
      new THREE.Vector2(0.26, 0.20),
      new THREE.Vector2(0.24, 0.23),
      new THREE.Vector2(0.24, 0.66),
      new THREE.Vector2(0.28, 0.70),
      new THREE.Vector2(0.28, 0.82),
      new THREE.Vector2(0.255, 0.85),
      new THREE.Vector2(0.255, 0.96),
      new THREE.Vector2(0.21, 0.96)
    ];
    const cylMesh = new THREE.Mesh(new THREE.LatheGeometry(cylPts, 32), materials.machinedAluminum);
    cylMesh.position.y = 0.14;
    cylLocal.add(cylMesh);

    const guide19 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.30, 0.12, 32),
      materials.machinedSteel
    );
    guide19.position.y = 0.20;
    cylLocal.add(guide19);

    [0.84, 0.20].forEach((oy, idx) => {
      const o = new THREE.Mesh(
        new THREE.TorusGeometry(idx === 0 ? 0.282 : 0.322, 0.016, 12, 28),
        materials.gasketBlack
      );
      o.rotation.x = Math.PI / 2;
      o.position.y = oy;
      cylLocal.add(o);
    });
  }
  tagSubtree(cylinderGroup, 'cylinder');
  registerPart('cylinder', cylinderGroup, [0.12, 0.42, 0]);

  // =========================================================================
  // 4. PISTON SET & SLENDER CYLINDRICAL NAIL DRIVER BLADE (#14 ~ #16)
  // =========================================================================
  const { outer: pistonGroup, inner: pistonLocal } = makeCylAlignedGroup();
  const pistonMotionGroup = new THREE.Group();
  pistonLocal.add(pistonMotionGroup);
  {
    const pHead = new THREE.Mesh(
      new THREE.CylinderGeometry(0.205, 0.205, 0.14, 28),
      materials.machinedAluminum
    );
    pHead.position.y = 0.88;
    pistonMotionGroup.add(pHead);

    const pOring = new THREE.Mesh(
      new THREE.TorusGeometry(0.208, 0.020, 12, 28),
      materials.gasketBlack
    );
    pOring.rotation.x = Math.PI / 2;
    pOring.position.y = 0.90;
    pistonMotionGroup.add(pOring);

    // Round hardened steel nail driver rod (#15)
    const driverRod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.028, 1.38, 16),
      materials.chromeSteel
    );
    driverRod.position.y = 0.18;
    pistonMotionGroup.add(driverRod);
  }
  tagSubtree(pistonGroup, 'piston');
  registerPart('piston', pistonGroup, [0.16, 0.68, 0]);

  // =========================================================================
  // 5. URETHANE SHOCK BUMPER (#21, #22)
  // =========================================================================
  const { outer: bumperGroup, inner: bumperLocal } = makeCylAlignedGroup();
  {
    const bPts = [
      new THREE.Vector2(0.05, 0.00),
      new THREE.Vector2(0.18, 0.00),
      new THREE.Vector2(0.21, 0.07),
      new THREE.Vector2(0.19, 0.19),
      new THREE.Vector2(0.14, 0.24),
      new THREE.Vector2(0.06, 0.24)
    ];
    const bumper = new THREE.Mesh(new THREE.LatheGeometry(bPts, 28), materials.urethaneBumper);
    bumper.position.y = -0.05;
    bumperLocal.add(bumper);

    const seal21 = new THREE.Mesh(
      new THREE.TorusGeometry(0.20, 0.022, 12, 24),
      materials.gasketBlack
    );
    seal21.rotation.x = Math.PI / 2;
    seal21.position.y = 0.18;
    bumperLocal.add(seal21);
  }
  tagSubtree(bumperGroup, 'bumper');
  registerPart('bumper', bumperGroup, [-0.18, -0.14, 0]);

  // =========================================================================
  // 6. MAIN CAST-ALUMINUM BODY (#25) — Split +Z Cutaway Shell & -Z Solid Shell
  // =========================================================================
  const bodyGroup = new THREE.Group();
  {
    // Tilted vertical cylinder barrel matching CYL_PIVOT & CYL_TILT
    const barrelHolder = new THREE.Group();
    barrelHolder.position.copy(CYL_PIVOT);
    barrelHolder.rotation.z = CYL_TILT;
    bodyGroup.add(barrelHolder);

    // Rear solid half (-Z: 2D +Y maps to -Z under rotateX(-PI/2))
    const rearHalf = new THREE.Shape();
    rearHalf.moveTo(-0.42, 0);
    rearHalf.lineTo(0.42, 0);
    rearHalf.lineTo(0.42, 0.18);
    rearHalf.quadraticCurveTo(0.42, 0.39, 0.20, 0.39);
    rearHalf.lineTo(-0.20, 0.39);
    rearHalf.quadraticCurveTo(-0.42, 0.39, -0.42, 0.18);
    rearHalf.closePath();

    const rearGeo = new THREE.ExtrudeGeometry(rearHalf, {
      depth: 1.18,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.025,
      bevelSegments: 3
    });
    rearGeo.rotateX(-Math.PI / 2);
    const rearCyl = new THREE.Mesh(rearGeo, materials.castAluminum);
    rearCyl.position.y = -0.05;
    barrelHolder.add(rearCyl);

    // Front cutaway half (+Z: 2D -Y maps to +Z under rotateX(-PI/2))
    const frontHalf = new THREE.Shape();
    frontHalf.moveTo(-0.42, 0);
    frontHalf.lineTo(0.42, 0);
    frontHalf.lineTo(0.42, -0.18);
    frontHalf.quadraticCurveTo(0.42, -0.39, 0.20, -0.39);
    frontHalf.lineTo(-0.20, -0.39);
    frontHalf.quadraticCurveTo(-0.42, -0.39, -0.42, -0.18);
    frontHalf.closePath();

    const frontGeo = new THREE.ExtrudeGeometry(frontHalf, {
      depth: 1.18,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.025,
      bevelSegments: 3
    });
    frontGeo.rotateX(-Math.PI / 2);
    const frontCyl = new THREE.Mesh(frontGeo, materials.castAluminumCutaway);
    frontCyl.position.y = -0.05;
    barrelHolder.add(frontCyl);
    cutawayShellMeshes.push(frontCyl);

    // Sculpted side ribs & bold vertical RED JITOOL embossed logo panels on both +Z & -Z sides
    for (const side of [-1, 1]) {
      const sideGroup = new THREE.Group();
      const targetMat = side > 0 ? materials.castAluminumCutaway : materials.castAluminum;

      for (const rx of [-0.20, 0.20]) {
        const rib = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.96, 0.038), targetMat);
        rib.position.set(rx, 0.56, side * 0.405);
        sideGroup.add(rib);
      }

      const logoPanel = new THREE.Mesh(
        new THREE.PlaneGeometry(0.28, 0.84),
        materials.bodyLogoDecal
      );
      logoPanel.position.set(0, 0.56, side * 0.420);
      if (side < 0) logoPanel.rotation.y = Math.PI;
      sideGroup.add(logoPanel);

      barrelHolder.add(sideGroup);
      if (side > 0) {
        sideGroup.traverse((c) => {
          if (c.isMesh) cutawayShellMeshes.push(c);
        });
      }
    }

    // Lower cast aluminum cylinder base collar
    const baseFlange = new THREE.Mesh(
      new THREE.CylinderGeometry(0.38, 0.31, 0.14, 28),
      materials.castAluminum
    );
    baseFlange.position.y = -0.11;
    barrelHolder.add(baseFlange);

    // --- Downward-raked Air Reservoir Handle Body (matches JN65S photo: slopes slightly down toward rear!) ---
    const handleHolder = new THREE.Group();
    handleHolder.position.set(-0.46, 2.02, 0);
    handleHolder.rotation.z = -0.18; // ~-10.3 deg sleek downward slope
    bodyGroup.add(handleHolder);

    const hPts = [
      new THREE.Vector2(0.185, 0.00),
      new THREE.Vector2(0.195, 0.50),
      new THREE.Vector2(0.210, 1.05),
      new THREE.Vector2(0.245, 1.25),
      new THREE.Vector2(0.255, 1.48),
      new THREE.Vector2(0.00,  1.48)
    ];
    const handleMesh = new THREE.Mesh(new THREE.LatheGeometry(hPts, 28), materials.castAluminum);
    handleMesh.rotation.z = -Math.PI / 2;
    handleMesh.scale.set(1.0, 1.0, 0.82);
    handleHolder.add(handleMesh);

    // Rear lower cast hanger boss connecting rear handle down to top of coil drum magazine!
    const rearHanger = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.56, 0.24),
      materials.castAluminum
    );
    rearHanger.position.set(0.84, 1.50, 0);
    rearHanger.rotation.z = 0.24;
    bodyGroup.add(rearHanger);

    // Trigger valve boss under cylinder/handle crotch
    const trigBoss = new THREE.Mesh(
      new THREE.BoxGeometry(0.36, 0.34, 0.26),
      materials.castAluminumCutaway
    );
    trigBoss.position.set(-0.38, 1.72, 0);
    bodyGroup.add(trigBoss);
    cutawayShellMeshes.push(trigBoss);
  }
  tagSubtree(bodyGroup, 'body');
  registerPart('body', bodyGroup, [0, 0, 0]);

  // =========================================================================
  // 7. ERGONOMIC BLACK RUBBER GRIP (#24)
  // =========================================================================
  const gripGroup = new THREE.Group();
  {
    const gHolder = new THREE.Group();
    gHolder.position.set(-0.18, 1.97, 0);
    gHolder.rotation.z = -0.18;

    const gPts = [
      new THREE.Vector2(0.205, 0.00),
      new THREE.Vector2(0.222, 0.14),
      new THREE.Vector2(0.236, 0.44),
      new THREE.Vector2(0.232, 0.72),
      new THREE.Vector2(0.246, 0.86),
      new THREE.Vector2(0.234, 0.94)
    ];
    const gMesh = new THREE.Mesh(new THREE.LatheGeometry(gPts, 32), materials.rubberGrip);
    gMesh.rotation.z = -Math.PI / 2;
    gMesh.scale.set(1.0, 1.0, 0.84);
    gHolder.add(gMesh);

    gripGroup.add(gHolder);
  }
  tagSubtree(gripGroup, 'grip');
  registerPart('grip', gripGroup, [0.10, 0.42, 0]);

  // =========================================================================
  // 8. REAR END CAP (#26, #27)
  // =========================================================================
  const endCapGroup = new THREE.Group();
  {
    const eHolder = new THREE.Group();
    eHolder.position.set(0.98, 1.76, 0);
    eHolder.rotation.z = -0.18;

    const endOring = new THREE.Mesh(
      new THREE.TorusGeometry(0.245, 0.018, 12, 28),
      materials.gasketBlack
    );
    endOring.rotation.y = Math.PI / 2;
    endOring.scale.set(0.82, 1.0, 1.0);
    eHolder.add(endOring);

    const endCapMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.255, 0.22, 0.14, 28),
      materials.castAluminum
    );
    endCapMesh.rotation.z = -Math.PI / 2;
    endCapMesh.scale.set(1.0, 1.0, 0.82);
    endCapMesh.position.x = 0.07;
    eHolder.add(endCapMesh);

    endCapGroup.add(eHolder);
  }
  tagSubtree(endCapGroup, 'endCap');
  registerPart('endCap', endCapGroup, [0.68, -0.06, 0]);

  // =========================================================================
  // 9. 1/4" NPT AIR PLUG & PLUG CAP (#28, #29)
  // =========================================================================
  const airPlugGroup = new THREE.Group();
  {
    const pHolder = new THREE.Group();
    pHolder.position.set(1.12, 1.73, 0);
    pHolder.rotation.z = -0.18;

    const hex = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.09, 6), materials.brass);
    hex.rotation.z = -Math.PI / 2;
    hex.position.x = 0.04;
    pHolder.add(hex);

    const plugPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.068, 0.0),
      new THREE.Vector2(0.068, 0.06),
      new THREE.Vector2(0.050, 0.08),
      new THREE.Vector2(0.050, 0.14),
      new THREE.Vector2(0.072, 0.16),
      new THREE.Vector2(0.072, 0.21),
      new THREE.Vector2(0.054, 0.27),
      new THREE.Vector2(0.036, 0.27)
    ];
    const nipple = new THREE.Mesh(new THREE.LatheGeometry(plugPts, 24), materials.chromeSteel);
    nipple.rotation.z = -Math.PI / 2;
    nipple.position.x = 0.085;
    pHolder.add(nipple);

    // #28 Tethered rubber dust cap
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.082, 0.013, 10, 20), materials.gasketBlack);
    ring.rotation.y = Math.PI / 2;
    ring.position.x = 0.085;
    pHolder.add(ring);

    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.016, 0.030), materials.gasketBlack);
    strap.position.set(0.15, -0.10, 0);
    strap.rotation.z = -0.58;
    pHolder.add(strap);

    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.066, 0.11, 16), materials.gasketBlack);
    cap.position.set(0.22, -0.16, 0);
    cap.rotation.z = 0.35;
    pHolder.add(cap);

    airPlugGroup.add(pHolder);
  }
  tagSubtree(airPlugGroup, 'airPlug');
  registerPart('airPlug', airPlugGroup, [1.08, -0.14, 0]);

  // =========================================================================
  // 10. CRIMSON RED TRIGGER (#49 ~ #52) & INTERNAL PILOT VALVE (#30 ~ #42)
  // =========================================================================
  const triggerGroup = new THREE.Group();
  const triggerPivot = new THREE.Group();
  triggerPivot.position.set(-0.44, 1.66, 0);
  triggerGroup.add(triggerPivot);
  {
    const tShape = new THREE.Shape();
    tShape.moveTo(0, 0);
    tShape.lineTo(0.27, -0.04);
    tShape.quadraticCurveTo(0.22, -0.18, 0.12, -0.26);
    tShape.lineTo(0.05, -0.23);
    tShape.quadraticCurveTo(0.11, -0.14, 0.04, -0.07);
    tShape.lineTo(-0.04, -0.05);
    tShape.closePath();

    const tGeo = new THREE.ExtrudeGeometry(tShape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.014,
      bevelSize: 0.010,
      bevelSegments: 3
    });
    tGeo.translate(0, 0, -0.07);
    const outerTrig = new THREE.Mesh(tGeo, materials.jitoolRedAccent);
    triggerPivot.add(outerTrig);

    const innerTrig = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.04, 0.06), materials.chromeSteel);
    innerTrig.position.set(0.10, -0.04, 0);
    triggerPivot.add(innerTrig);

    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.30, 12), materials.chromeSteel);
    pin.rotation.x = Math.PI / 2;
    triggerPivot.add(pin);
  }
  tagSubtree(triggerGroup, 'trigger');
  registerPart('trigger', triggerGroup, [0.22, -0.28, 0.24]);

  // #30~#42 Internal Brass Trigger Valve Cartridge
  const triggerValveGroup = new THREE.Group();
  {
    const vx = -0.36;
    const vy = 1.76;
    const housing = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.088, 0.20, 22), materials.brass);
    housing.position.set(vx, vy + 0.02, 0);
    triggerValveGroup.add(housing);

    [vy + 0.12, vy + 0.04, vy - 0.04].forEach((oy) => {
      const o = new THREE.Mesh(new THREE.TorusGeometry(0.096, 0.011, 10, 22), materials.gasketBlack);
      o.rotation.x = Math.PI / 2;
      o.position.set(vx, oy, 0);
      triggerValveGroup.add(o);
    });

    const plunger = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.22, 14), materials.chromeSteel);
    plunger.position.set(vx, vy - 0.12, 0);
    triggerValveGroup.add(plunger);

    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.065, 6), materials.brass);
    cap.position.set(vx, vy - 0.09, 0);
    triggerValveGroup.add(cap);
  }
  tagSubtree(triggerValveGroup, 'triggerValve');
  registerPart('triggerValve', triggerValveGroup, [0.34, -0.40, 0.48]);

  // =========================================================================
  // 11. RED KNURLED DEPTH DIAL (#43 ~ #48)
  // =========================================================================
  const depthDialGroup = new THREE.Group();
  {
    const housing = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.28, 0.24), materials.machinedSteel);
    housing.position.set(-0.56, 1.32, 0.02);
    depthDialGroup.add(housing);

    // Signature vibrant red knurled depth dial (#47, matches Manual p.12!)
    const dialWheel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.095, 0.095, 0.14, 24),
      materials.jitoolRedAccent
    );
    dialWheel.position.set(-0.54, 1.24, 0.14);
    depthDialGroup.add(dialWheel);

    for (let i = 0; i < 16; i++) {
      const ang = (i / 16) * Math.PI * 2;
      const ridge = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.12, 0.014), materials.jitoolRedCap);
      ridge.position.set(-0.54 + Math.cos(ang) * 0.094, 1.24, 0.14 + Math.sin(ang) * 0.094);
      ridge.rotation.y = -ang;
      depthDialGroup.add(ridge);
    }

    const connRod = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.26, 12), materials.chromeSteel);
    connRod.position.set(-0.54, 1.38, 0.14);
    depthDialGroup.add(connRod);
  }
  tagSubtree(depthDialGroup, 'depthDial');
  registerPart('depthDial', depthDialGroup, [-0.12, -0.22, 0.44]);

  // =========================================================================
  // 12. NOSE, DUST COVER & PROTECTOR (#23, #58 ~ #64, #73)
  // =========================================================================
  const { outer: noseGroup, inner: noseLocal } = makeCylAlignedGroup();
  {
    // Main heavy-duty cast dark-steel nose body (#64)
    const noseUpper = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.42, 0.36), materials.machinedSteel);
    noseUpper.position.set(0.02, -0.34, 0);
    noseLocal.add(noseUpper);

    // Tapered lower nail barrel muzzle extending down to tip
    const muzzle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.115, 0.095, 0.62, 20),
      materials.machinedSteel
    );
    muzzle.position.set(-0.04, -0.68, 0);
    noseLocal.add(muzzle);

    // #61 Protector / side nail guide shroud
    const protector = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.36, 0.12), materials.matteBlack);
    protector.position.set(0.16, -0.44, -0.14);
    noseLocal.add(protector);

    // #23 Front Dust Cover flap
    const dustCover = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.30, 0.24), materials.matteBlack);
    dustCover.position.set(-0.18, -0.58, 0);
    noseLocal.add(dustCover);

    // 4 M6x22L mounting bolts (#73)
    for (const sz of [-0.14, 0.14]) {
      for (const bx of [-0.14, 0.14]) {
        const b = createSocketBolt(0.026, 0.032, 0, materials.chromeSteel);
        b.rotation.x = Math.PI;
        b.position.set(bx, -0.16, sz);
        noseLocal.add(b);
      }
    }
  }
  tagSubtree(noseGroup, 'nose');
  registerPart('nose', noseGroup, [-0.24, -0.56, 0]);

  // =========================================================================
  // 13. FEED PISTON & FEED PAWL MECHANISM (#65 ~ #72, #92 ~ #94)
  // =========================================================================
  const { outer: feedPawlGroup, inner: fpLocal } = makeCylAlignedGroup();
  const feedPawlMotion = new THREE.Group();
  fpLocal.add(feedPawlMotion);
  {
    // Cylindrical pneumatic Feed Piston boss protruding on +Z side of nose (#67, #71)
    const fpHousing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.125, 0.125, 0.26, 22),
      materials.machinedSteel
    );
    fpHousing.rotation.z = Math.PI / 2;
    fpHousing.position.set(0.28, -0.34, 0.20);
    fpLocal.add(fpHousing);

    const fpCap71 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.115, 0.115, 0.05, 22),
      materials.chromeSteel
    );
    fpCap71.rotation.z = Math.PI / 2;
    fpCap71.position.set(0.42, -0.34, 0.20);
    fpLocal.add(fpCap71);

    // #93 Toothed Feed Pawl claw engaging coil nail strip
    const pawl93 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.08), materials.chromeSteel);
    pawl93.position.set(0.14, -0.46, 0.22);
    feedPawlMotion.add(pawl93);
  }
  tagSubtree(feedPawlGroup, 'feedPawl');
  registerPart('feedPawl', feedPawlGroup, [0.10, -0.52, 0.44]);

  // =========================================================================
  // 14. QUICK-OPEN HINGED FRONT DOOR & LATCH (#79 ~ #91)
  // =========================================================================
  const { outer: doorGroup, inner: doorLocal } = makeCylAlignedGroup();
  const doorPivot = new THREE.Group();
  doorPivot.position.set(-0.14, -0.48, 0.16);
  doorLocal.add(doorPivot);
  {
    // #81 Hinged heavy-duty dark steel front door
    const doorPlate = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.44, 0.11), materials.machinedSteel);
    doorPlate.position.set(0.10, -0.06, 0.04);
    doorPivot.add(doorPlate);

    // #89 Side door cover plate + M4 bolt (#91)
    const dCover = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.28, 0.04), materials.matteBlack);
    dCover.position.set(0.12, -0.06, 0.10);
    doorPivot.add(dCover);

    // #83 Ergonomic Quick-Release Door Latch Lever
    const latch83 = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, 0.08), materials.chromeSteel);
    latch83.position.set(0.22, 0.08, 0.08);
    doorPivot.add(latch83);
  }
  tagSubtree(doorGroup, 'door');
  registerPart('door', doorGroup, [-0.54, -0.44, 0.36]);

  // =========================================================================
  // 15. CONTACT ARM (#75 ~ #78) & REMOVABLE YELLOW NO-MAR PAD (#102)
  // =========================================================================
  const { outer: contactArmGroup, inner: caLocal } = makeCylAlignedGroup();
  const contactMotion = new THREE.Group();
  caLocal.add(contactMotion);
  {
    // #77 Slotted steel Contact Arm sliding along muzzle
    const armBar = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.68, 0.055), materials.chromeSteel);
    armBar.position.set(-0.12, -0.64, 0.08);
    contactMotion.add(armBar);

    // Serrated contact teeth tip
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.092, 0.07, 16), materials.machinedSteel);
    tip.position.set(-0.04, -0.98, 0);
    contactMotion.add(tip);

    // #75 Upper depth connecting bar
    const depthBar = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.045, 0.045), materials.chromeSteel);
    depthBar.position.set(0.04, -0.26, 0.12);
    contactMotion.add(depthBar);
  }
  tagSubtree(contactArmGroup, 'contactArm');
  registerPart('contactArm', contactArmGroup, [-0.46, -0.78, 0.16]);

  // #102 Removable Yellow Protective No-Mar Pad snapped onto Contact Arm Tip!
  const { outer: noMarPadGroup, inner: nmLocal } = makeCylAlignedGroup();
  const noMarMotion = new THREE.Group();
  nmLocal.add(noMarMotion);
  {
    const padOuter = new THREE.Mesh(
      new THREE.CylinderGeometry(0.105, 0.112, 0.12, 20),
      materials.noMarYellow
    );
    padOuter.position.set(-0.04, -1.03, 0);
    noMarMotion.add(padOuter);

    const padRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.106, 0.016, 10, 20),
      materials.noMarYellow
    );
    padRim.rotation.x = Math.PI / 2;
    padRim.position.set(-0.04, -1.08, 0);
    noMarMotion.add(padRim);
  }
  tagSubtree(noMarPadGroup, 'noMarPad');
  registerPart('noMarPad', noMarPadGroup, [-0.56, -1.02, 0.22]);

  // =========================================================================
  // 16. 15° CYLINDRICAL DRUM COIL MAGAZINE BODY (#63, #74, #100, #101)
  // =========================================================================
  const magazineGroup = new THREE.Group();
  const drumBaseFrame = new THREE.Group();
  drumBaseFrame.position.copy(DRUM_POS);
  drumBaseFrame.rotation.z = 0.05; // subtle 3 deg ergonomic tilt
  magazineGroup.add(drumBaseFrame);
  {
    // #100 Lower solid drum bowl (open-top hollow cylinder look!)
    const bottomDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(DRUM_R, DRUM_R * 0.96, 0.06, 40),
      materials.matteBlack
    );
    bottomDisc.position.y = -DRUM_H * 0.5;
    drumBaseFrame.add(bottomDisc);

    // Bottom center platform height adjuster stem boss
    const botBoss = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.16, 0.08, 20),
      materials.matteBlack
    );
    botBoss.position.y = -DRUM_H * 0.5 - 0.04;
    drumBaseFrame.add(botBoss);

    // Rear fixed semicircular wall of magazine body (-Z to rear +X)
    const rearWallGeo = new THREE.CylinderGeometry(
      DRUM_R,
      DRUM_R,
      DRUM_H,
      36,
      1,
      true,
      Math.PI * 0.55,
      Math.PI * 1.15
    );
    const rearWall = new THREE.Mesh(rearWallGeo, materials.matteBlack);
    rearWall.material = materials.matteBlack.clone();
    rearWall.material.side = THREE.DoubleSide;
    drumBaseFrame.add(rearWall);

    // Lower rim lip wrapping full 360° around bottom of drum
    const lowerLip = new THREE.Mesh(
      new THREE.CylinderGeometry(DRUM_R + 0.012, DRUM_R + 0.012, 0.14, 40, 1, true),
      materials.matteBlack
    );
    lowerLip.position.y = -DRUM_H * 0.5 + 0.07;
    drumBaseFrame.add(lowerLip);

    // Molded vertical reinforcing ribs on rear drum housing
    for (let i = 0; i < 6; i++) {
      const ang = Math.PI * 0.65 + (i / 5) * Math.PI * 0.95;
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.032, DRUM_H - 0.06, 0.04), materials.matteBlack);
      rib.position.set(Math.sin(ang) * (DRUM_R + 0.012), 0, Math.cos(ang) * (DRUM_R + 0.012));
      rib.rotation.y = ang;
      drumBaseFrame.add(rib);
    }

    // Front tangential nail-feed chute bridge linking drum smoothly to the nose (#64)!
    const chuteBridge = new THREE.Mesh(
      new THREE.BoxGeometry(0.86, 0.58, 0.18),
      materials.matteBlack
    );
    chuteBridge.position.set(-0.74, -0.04, 0.06);
    chuteBridge.rotation.z = -0.06;
    drumBaseFrame.add(chuteBridge);

    // Rear upper mounting ear connecting drum body to handle rear hanger
    const rearEar = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.24, 0.24), materials.matteBlack);
    rearEar.position.set(0.42, 0.44, 0);
    drumBaseFrame.add(rearEar);

    // #74 Magazine hinge pin
    const magPin = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.86, 12), materials.chromeSteel);
    magPin.position.set(0.60, 0.0, -0.10);
    drumBaseFrame.add(magPin);
  }
  tagSubtree(magazineGroup, 'magazine');
  registerPart('magazine', magazineGroup, [0.36, -0.44, -0.16]);

  // =========================================================================
  // 17. HINGED TRANSLUCENT DRUM MAGAZINE COVER + CURVED JN65S DECAL (#95)
  // =========================================================================
  const magCoverGroup = new THREE.Group();
  const magCoverFrame = new THREE.Group();
  magCoverFrame.position.copy(DRUM_POS);
  magCoverFrame.rotation.z = 0.05;
  magCoverGroup.add(magCoverFrame);

  // Hinge pivot at rear-right of drum (swings wide open ~105° around Y just like Manual Page 10!)
  const magCoverPivot = new THREE.Group();
  magCoverPivot.position.set(0.60, 0, -0.10);
  magCoverFrame.add(magCoverPivot);

  const coverOffset = new THREE.Group();
  coverOffset.position.set(-0.60, 0, 0.10);
  magCoverPivot.add(coverOffset);
  {
    // #95 Curved front semi-translucent dark-smoke polycarbonate cover wall (+Z side facing viewer!)
    const frontWallGeo = new THREE.CylinderGeometry(
      DRUM_R + 0.018,
      DRUM_R + 0.018,
      DRUM_H,
      36,
      1,
      true,
      -Math.PI * 0.42,
      Math.PI * 1.02
    );
    const frontMat = materials.smokeDrumCover.clone();
    frontMat.side = THREE.DoubleSide;
    const frontWall = new THREE.Mesh(frontWallGeo, frontMat);
    coverOffset.add(frontWall);

    // Top circular sculpted dome lid of magazine cover
    const topLid = new THREE.Mesh(
      new THREE.CylinderGeometry(DRUM_R * 0.92, DRUM_R + 0.018, 0.075, 40),
      materials.matteBlack
    );
    topLid.position.y = DRUM_H * 0.5 + 0.02;
    coverOffset.add(topLid);

    // Center molded hub cap on top lid
    const topHub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.22, 0.045, 24),
      materials.machinedSteel
    );
    topHub.position.y = DRUM_H * 0.5 + 0.065;
    coverOffset.add(topHub);

    // Curved Signature JN65S SIDING COIL NAILER Decal hugging the front drum wall!
    const drumDecal = createCurvedDrumDecal(
      DRUM_R + 0.026,
      0.46,
      1.18, // ~67 deg arc wrap
      0.08, // centered nicely facing front-right 3/4 view!
      materials.drumDecal
    );
    drumDecal.position.y = -0.02;
    coverOffset.add(drumDecal);

    // Front cover locking clasp tab
    const clasp = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.22, 0.08), materials.matteBlack);
    clasp.position.set(-0.56, 0.0, 0.28);
    coverOffset.add(clasp);
  }
  tagSubtree(magCoverGroup, 'magCover');
  registerPart('magCover', magCoverGroup, [0.46, -0.10, 0.62]);

  // =========================================================================
  // 18. 4-STEP ADJUSTABLE PLATFORM (#96 ~ #99) & 15° SIDING COIL NAIL ROLL!
  // =========================================================================
  const platformGroup = new THREE.Group();
  const platformFrame = new THREE.Group();
  platformFrame.position.copy(DRUM_POS);
  platformFrame.rotation.z = 0.05;
  platformGroup.add(platformFrame);

  // Height-adjustable & rotatable inner assembly (Step 1 ~ Step 4!)
  const platformLiftGroup = new THREE.Group();
  platformFrame.add(platformLiftGroup);
  {
    // #99 Iconic White Circular Coil Platform Disc & Central Spindle (matches Manual p.10!)
    const platDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(DRUM_R - 0.08, DRUM_R - 0.09, 0.045, 36),
      materials.platformWhite
    );
    platDisc.position.y = -0.26;
    platformLiftGroup.add(platDisc);

    const spindle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.44, 20),
      materials.platformWhite
    );
    spindle.position.y = -0.04;
    platformLiftGroup.add(spindle);

    // #97 Platform height spring
    const platSpring = createHelicalSpring(0.055, 0.26, 6, 0.010, materials.chromeSteel);
    platSpring.position.y = -0.32;
    platformLiftGroup.add(platSpring);

    // --- Gleaming 15° Siding Coil Nail Roll (rotates as nails fire!) ---
    const coilRollGroup = new THREE.Group();
    coilRollGroup.position.y = -0.23;
    platformLiftGroup.add(coilRollGroup);

    // Build 3 concentric spiral rings of 15° collated siding nails + twin vibrant yellow plastic bands!
    const ringConfigs = [
      { r: 0.44, count: 44 },
      { r: 0.34, count: 34 },
      { r: 0.24, count: 24 }
    ];
    const NAIL_H = 0.44;
    ringConfigs.forEach((rc) => {
      for (let i = 0; i < rc.count; i++) {
        const ang = (i / rc.count) * Math.PI * 2;
        const nx = Math.cos(ang) * rc.r;
        const nz = Math.sin(ang) * rc.r;

        // Nail shank (tilted slightly 15 deg along tangent!)
        const nail = new THREE.Mesh(
          new THREE.CylinderGeometry(0.011, 0.010, NAIL_H, 6),
          materials.coilNailSteel
        );
        nail.position.set(nx, NAIL_H * 0.5, nz);
        coilRollGroup.add(nail);

        // Flat circular siding nail head on top
        const head = new THREE.Mesh(
          new THREE.CylinderGeometry(0.028, 0.028, 0.010, 8),
          materials.coilNailSteel
        );
        head.position.set(nx, NAIL_H + 0.005, nz);
        coilRollGroup.add(head);
      }

      // Twin vibrant yellow plastic collation bands wrapping each nail ring (matches Manual p.11!)
      for (const bandY of [0.16, 0.32]) {
        const band = new THREE.Mesh(
          new THREE.CylinderGeometry(rc.r + 0.012, rc.r + 0.012, 0.036, 36, 1, true),
          materials.coilPlasticBand
        );
        band.position.y = bandY;
        coilRollGroup.add(band);
      }
    });

    // Leading strip of 8 nails feeding out of the coil drum into the nose chute!
    for (let i = 0; i < 8; i++) {
      const fx = -0.44 - i * 0.085;
      const nail = new THREE.Mesh(
        new THREE.CylinderGeometry(0.012, 0.010, NAIL_H, 8),
        materials.coilNailSteel
      );
      nail.position.set(fx, NAIL_H * 0.5, 0.14);
      nail.rotation.z = -0.22;
      platformLiftGroup.add(nail);

      const head = new THREE.Mesh(
        new THREE.CylinderGeometry(0.030, 0.030, 0.012, 10),
        materials.coilNailSteel
      );
      head.position.set(fx + 0.048, NAIL_H + 0.002, 0.14);
      head.rotation.z = -0.22;
      platformLiftGroup.add(head);
    }

    platformGroup.userData.coilRoll = coilRollGroup;
  }
  tagSubtree(platformGroup, 'platform');
  registerPart('platform', platformGroup, [0.38, -0.78, 0.24]);

  // =========================================================================
  // 19. FIRED SIDING NAIL PROJECTILE (aligned with 14° nose axis)
  // =========================================================================
  const { outer: firedNailHolder, inner: firedNailAxis } = makeCylAlignedGroup();
  const firedNail = createSidingNailMesh(materials.coilNailSteel, 0.54);
  firedNail.visible = false;
  firedNail.position.set(-0.04, -0.76, 0);
  firedNailAxis.add(firedNail);
  root.add(firedNailHolder);

  return {
    root,
    parts,
    explodeMap,
    cutawayShellMeshes,
    animRefs: {
      pistonMotionGroup,
      triggerPivot,
      contactMotion,
      noMarMotion,
      noMarPadGroup,
      doorPivot,
      magCoverPivot,
      platformLiftGroup,
      coilRoll: platformGroup.userData.coilRoll,
      feedPawlMotion,
      exhaustPuff: capGroup.userData.exhaustPuff,
      firedNail
    }
  };
}
