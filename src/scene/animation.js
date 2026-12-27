// Real-time interactive animation controller for JITOOL JN65S Siding Coil Nailer
// Features:
//  - 3D Exploded View (0~100%)
//  - Pneumatic Firing Cycle (Contact arm up -> Red trigger squeeze -> Driver strike ->
//    15° siding nail launch -> Top 360° exhaust puff -> Feed pawl advance -> Coil roll spin)
//  - Quick-Open Door (#81) + Swinging Drum Magazine Cover (#95)
//  - 4-Step Height-Adjustable Coil Platform (#99: 32~65mm nails)
//  - Removable Yellow No-Mar Pad (#102)

export class JN65SAnimator {
  constructor(model, materials) {
    this.model = model;
    this.materials = materials;
    this.refs = model.animRefs;

    this.targetExplode = 0;
    this.currentExplode = 0;

    // Magazine & Door open state
    this.magOpen = false;
    this.magOpenProgress = 0;

    // 4-step platform height (1 = Bottom 60~65mm, 2 = 50~57mm, 3 = 40~45mm, 4 = Top 32~38mm)
    this.platformStep = 1;
    this.platformLiftCur = 0;
    this.platformSpinCur = 0;

    // Removable No-Mar Pad (#102)
    this.noMarAttached = true;

    // Coil capacity (1 Roll = 200 nails)
    this.maxNails = 200;
    this.nailsLeft = 200;
    this.coilSpinTarget = 0;
    this.coilSpinCurrent = 0;

    // Firing cycle
    this.firing = false;
    this.fireTimer = 0;
    this.fireDuration = 0.40;

    this.onNailChange = null;
  }

  setExplode(val) {
    this.targetExplode = Math.max(0, Math.min(1, val));
  }

  toggleMagazine() {
    this.magOpen = !this.magOpen;
    return this.magOpen;
  }

  cyclePlatformStep() {
    this.platformStep = (this.platformStep % 4) + 1;
    return this.platformStep;
  }

  toggleNoMarPad() {
    this.noMarAttached = !this.noMarAttached;
    this.refs.noMarPadGroup.visible = this.noMarAttached;
    return this.noMarAttached;
  }

  triggerFire() {
    if (this.firing) return false;
    if (this.nailsLeft <= 0) {
      this.nailsLeft = this.maxNails;
    }
    this.firing = true;
    this.fireTimer = 0;
    this.nailsLeft = Math.max(0, this.nailsLeft - 1);
    this.coilSpinTarget += 0.14; // Advance coil drum by 1 nail pitch
    if (this.onNailChange) this.onNailChange(this.nailsLeft);
    return true;
  }

  update(dt) {
    // 1. Exploded View interpolation
    const expDiff = this.targetExplode - this.currentExplode;
    if (Math.abs(expDiff) > 0.0005) {
      this.currentExplode += expDiff * Math.min(1, dt * 8.5);
    } else {
      this.currentExplode = this.targetExplode;
    }
    const e = this.currentExplode;
    for (const item of this.model.explodeMap) {
      item.group.position.copy(item.basePos).addScaledVector(item.explodeVec, e);
    }

    // 2. Smooth Quick-Open Front Door (#81) & Swinging Drum Magazine Cover (#95)
    const targetOpen = this.magOpen ? 1 : 0;
    this.magOpenProgress += (targetOpen - this.magOpenProgress) * Math.min(1, dt * 8.5);
    if (this.refs.doorPivot) {
      // Door swings open forward-outward around its hinge
      this.refs.doorPivot.rotation.y = -this.magOpenProgress * 1.45;
    }
    if (this.refs.magCoverPivot) {
      // Drum cover swings wide open ~105° around rear hinge pin (matches Manual p.10!)
      this.refs.magCoverPivot.rotation.y = this.magOpenProgress * 1.85;
    }

    // 3. Smooth 4-Step Coil Platform Height & Twist Adjustment (#99)
    const targetLift = (this.platformStep - 1) * 0.068;
    const targetSpin = (this.platformStep - 1) * (Math.PI * 0.35);
    this.platformLiftCur += (targetLift - this.platformLiftCur) * Math.min(1, dt * 8);
    this.platformSpinCur += (targetSpin - this.platformSpinCur) * Math.min(1, dt * 8);
    if (this.refs.platformLiftGroup) {
      this.refs.platformLiftGroup.position.y = this.platformLiftCur;
    }

    // 4. Coil Nail Roll smooth advance spin
    this.coilSpinCurrent += (this.coilSpinTarget - this.coilSpinCurrent) * Math.min(1, dt * 10);
    if (this.refs.coilRoll) {
      this.refs.coilRoll.rotation.y = this.coilSpinCurrent + this.platformSpinCur;
    }

    // 5. Pneumatic Firing Cycle
    if (this.firing) {
      this.fireTimer += dt;
      const p = Math.min(1, this.fireTimer / this.fireDuration);

      let contactLift = 0;
      let triggerPull = 0;
      let pistonDrop = 0;
      let recoilY = 0;
      let feedKick = 0;
      let puffOpacity = 0;
      let puffScale = 0.4;

      if (p < 0.20) {
        const t = p / 0.20;
        contactLift = Math.sin(t * Math.PI * 0.5) * 0.095;
        triggerPull = Math.sin(t * Math.PI * 0.5) * 0.44;
      } else if (p < 0.36) {
        const t = (p - 0.20) / 0.16;
        contactLift = 0.095;
        triggerPull = 0.44;
        pistonDrop = Math.sin(t * Math.PI) * 0.78;
        recoilY = Math.sin(t * Math.PI) * 0.10;
        puffOpacity = t * 0.65;
        puffScale = 0.5 + t * 0.95;
      } else {
        const t = (p - 0.36) / 0.64;
        contactLift = (1 - t) * 0.095;
        triggerPull = (1 - t) * 0.44;
        recoilY = Math.max(0, 1 - t * 2.2) * 0.04;
        feedKick = Math.sin(t * Math.PI) * 0.075; // Feed pawl strokes forward to index next coil nail!
        puffOpacity = Math.max(0, 1 - t * 1.4) * 0.65;
        puffScale = 1.45 + t * 1.05;
      }

      this.refs.contactMotion.position.y = contactLift;
      this.refs.noMarMotion.position.y = contactLift;
      this.refs.triggerPivot.rotation.z = -triggerPull;
      this.refs.pistonMotionGroup.position.y = -pistonDrop;
      this.refs.feedPawlMotion.position.x = -feedKick;
      this.model.root.position.y = recoilY;
      this.model.root.rotation.z = -recoilY * 0.42;

      this.materials.airPuff.opacity = puffOpacity;
      this.refs.exhaustPuff.scale.setScalar(puffScale);
      this.refs.exhaustPuff.position.y = 1.84 + (puffScale - 0.5) * 0.28;

      if (p >= 0.22 && p <= 0.86) {
        const st = (p - 0.22) / 0.64;
        this.refs.firedNail.visible = true;
        this.refs.firedNail.position.y = -0.82 - st * 1.05;
      } else {
        this.refs.firedNail.visible = false;
      }

      if (p >= 1) {
        this.firing = false;
        this.refs.contactMotion.position.y = 0;
        this.refs.noMarMotion.position.y = 0;
        this.refs.triggerPivot.rotation.z = 0;
        this.refs.pistonMotionGroup.position.y = 0;
        this.refs.feedPawlMotion.position.x = 0;
        this.model.root.position.y = 0;
        this.model.root.rotation.z = 0;
        this.materials.airPuff.opacity = 0;
        this.refs.firedNail.visible = false;
      }
    }
  }
}
