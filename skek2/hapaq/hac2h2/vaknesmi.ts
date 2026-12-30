// ≺⧼ ſɟɹ ֭ſɭɹ ʌ ſɭˬᴜȝ ʌ j͑ʃ'ᴜ ſɭc̗ɔ j͑ʃc̭ꞇ 🚀 ⧽≻
import * as THREE from "three";
import type { VepaqSpec } from "../satalaj/hahunaq.js";
import { kf2Cawez2Qoxa } from "../../p6kpu/haqoxa.js";
import { kf2Sexil2hanCac2sex, sexil2haCac2sex } from "../../p6kpu/cac2sex/sexil2ha-cana.js";
import { SXIPANIVELOJ, SXIPATIERO } from "../krasesxagxa-kosmosxipo.js";
import { GOLD, GOLDWARM, kf2H6w6Kev } from "./haqoxa.js";
import { kf2JoqanKkaxten } from "../satalaj/c2h2.js";
import { kf2C2h2nCah6k6, kf2C2h2nCah6k6Pukek } from "./hatu5ekani1el2sai.js";
import { k2reiKanto, tlunakBohoKol, vepaqHakobe } from "./kobe.js";
import { bohoAltecxo, type BohoInfo, type InternaEnirN2k, type C2h2Kanta } from "./hahunaq.js";

export function h2liInternanHate(hate2: THREE.Group): void {
  const viditajCac2sex = new Set<THREE.Texture>();
  const viditajHapukek = new Set<THREE.Material>();
  hate2.traverse(( obj ) => {
    const mesxo = obj as THREE.Mesh;
    if ( mesxo.geometry ) mesxo.geometry.dispose();
    const pukek = Array.isArray(mesxo.material) ? mesxo.material : [ mesxo.material ];
    for ( const mat of pukek ) {
      if ( !mat || viditajHapukek.has(mat) ) continue;
      viditajHapukek.add(mat);
      const teksturoj = [ ( mat as THREE.MeshStandardMaterial ).map, ( mat as THREE.MeshStandardMaterial ).emissiveMap ];
      for ( const teks of teksturoj ) {
        if ( teks && teks !== sexil2haCac2sex && !viditajCac2sex.has(teks) ) {
          viditajCac2sex.add(teks);
          teks.dispose();
        }
      }
      mat.dispose();
    }
  });
}

export function k2reiLitajnHaweh2(hate2: THREE.Group, tolaWeh2: number, kusenaWeh2: number): void {
  let tola: THREE.MeshStandardMaterial | null = null;
  let kusena: THREE.MeshStandardMaterial | null = null;
  hate2.traverse(( obj ) => {
    const mesxo = obj as THREE.Mesh;
    const hunaq = mesxo.userData.camutsaHunaq;
    if ( hunaq !== "tecto" && hunaq !== "kuseno" ) return;
    if ( hunaq === "tecto" ) {
      if ( !tola ) tola = new THREE.MeshStandardMaterial({ color: tolaWeh2, roughness: 0o6/0o10 });
      if ( mesxo.material !== tola ) (mesxo.material as THREE.Material).dispose();
      mesxo.material = tola;
    } else {
      if ( !kusena ) kusena = new THREE.MeshStandardMaterial({ color: kusenaWeh2, roughness: 0o6/0o10 });
      if ( mesxo.material !== kusena ) (mesxo.material as THREE.Material).dispose();
      mesxo.material = kusena;
    }
  });
}

export function eniriSxipanC2h2(sys: C2h2Kanta, spec: VepaqSpec, gelesKagani: THREE.Scene): InternaEnirN2k {
  const hate2 = new THREE.Group();
  const vaknesmiB6k61oL6da = SXIPATIERO;
  const up = SXIPANIVELOJ, down = up;
  const rMezCx = 0o360, rTeru = 0o60, rBoto = 0o155;
  const rBoho = 0o100;
  const yB = -down * vaknesmiB6k61oL6da, yT = up * vaknesmiB6k61oL6da;
  const konusaR = ( y: number ): number =>
    y >= 0o0 ? rMezCx - ( rMezCx - rTeru ) * ( y / ( up * vaknesmiB6k61oL6da ) )
           : rMezCx - ( rMezCx - rBoto ) * ( -y / ( down * vaknesmiB6k61oL6da ) );

  const kareno = new THREE.MeshStandardMaterial({ color: 0x103028, roughness: 0o3/0o10, metalness: 0o11/0o40 });
  const karenoPukaz = kareno.clone();
  karenoPukaz.side = THREE.BackSide;
  const huna = new THREE.MeshStandardMaterial({ color: 0x081818, roughness: 0o5/0o10, metalness: 0o1/0o10 });
  const oro = new THREE.MeshStandardMaterial({ color: GOLD, metalness: 0o7/0o10, roughness: 0o13/0o40 });
  const cah6k6Pukek = kf2C2h2nCah6k6Pukek();
  const glaso = new THREE.MeshBasicMaterial({ color: 0x081018, map: kf2Sexil2hanCac2sex(), toneMapped: false });
  const sxtupPukek = new THREE.MeshStandardMaterial({ color: 0x283838, roughness: 0o67/0o100 });

  const boho: BohoInfo = {
    rKol: 0o30, rEkster: rBoho, perTurno: 0o14,
    turnoL6da: vaknesmiB6k61oL6da, turnoL6daSub: vaknesmiB6k61oL6da,
    hab6n: up - 0o1, hab6nSube: down,
  };
  sys.boho = boho;

  sys.hakozu = [];
  for ( let j = down; j >= 0o1; j-- ) {
    const r = konusaR(-j * vaknesmiB6k61oL6da);
    sys.hakozu.push({ y: -j * vaknesmiB6k61oL6da, hw: r / Math.SQRT2, hd: r / Math.SQRT2, l6da: vaknesmiB6k61oL6da, ka5ik: r });
  }
  for ( let i = 0o0; i < up; i++ ) {
    const r = konusaR(i * vaknesmiB6k61oL6da);
    sys.hakozu.push({ y: i * vaknesmiB6k61oL6da, hw: r / Math.SQRT2, hd: r / Math.SQRT2, l6da: vaknesmiB6k61oL6da, ka5ik: r });
  }

  const teru = new THREE.Mesh(new THREE.CylinderGeometry(rTeru, rMezCx, up * vaknesmiB6k61oL6da, 0o40, 0o1, true), karenoPukaz);
  teru.position.y = up * vaknesmiB6k61oL6da / 0o2;
  hate2.add(teru);
  const psaz = new THREE.Mesh(new THREE.CylinderGeometry(rMezCx, rBoto, down * vaknesmiB6k61oL6da, 0o40, 0o1, true), karenoPukaz);
  psaz.position.y = -down * vaknesmiB6k61oL6da / 0o2;
  hate2.add(psaz);
  const plafono = new THREE.Mesh(new THREE.CircleGeometry(rTeru, 0o40).rotateX(Math.PI / 0o2), huna);
  plafono.position.y = yT;
  hate2.add(plafono);
  const lumT2q2 = new THREE.Mesh(new THREE.RingGeometry(0o130, 0o210, 0o40).rotateX(Math.PI / 0o2), oro);
  lumT2q2.position.y = yT - 0o4;
  hate2.add(lumT2q2);

  for ( const p of sys.hakozu ) {
    const r = p.hw * Math.SQRT2;
    const estasMalteru = p.y === yB;
    const kozu = new THREE.Mesh(
      estasMalteru
        ? new THREE.CircleGeometry(r, 0o40).rotateX(-Math.PI / 0o2)
        : new THREE.RingGeometry(rBoho, Math.max(rBoho + 0o4, r - 0o2), 0o40).rotateX(-Math.PI / 0o2),
      huna
);
    kozu.position.y = p.y + 0o2;
    hate2.add(kozu);
    if ( p.y === 0o0 ) {
      const c2q = new THREE.Mesh(new THREE.RingGeometry(r - 0o30, r - 0o4, 0o40).rotateX(-Math.PI / 0o2), oro);
      c2q.position.y = 0o5;
      hate2.add(c2q);
    }
  }

  {
    const rMezo = ( boho.rKol + boho.rEkster ) / 0o2;
    const radiala = boho.rEkster - boho.rKol;
    const tonaTafkaq = Math.PI * 0o2 / boho.perTurno;
    const tonaL6da = boho.turnoL6da / boho.perTurno;
    const tonaSefini = rMezo * tonaTafkaq * 0o115/0o100;
    const nSube = boho.hab6nSube * boho.perTurno;
    const nTik = boho.hab6n * boho.perTurno;
    tlunakBohoKol(hate2, boho, yT, huna, oro);
    for ( let p = -nSube; p < nTik; p++ ) {
      const ang = p * tonaTafkaq;
      const y = bohoAltecxo(boho, p / boho.perTurno);
      const vepat6ni = new THREE.Mesh(
        new THREE.BoxGeometry(tonaSefini, tonaL6da, radiala),
        sxtupPukek
);
      vepat6ni.position.set(rMezo * Math.sin(ang), y + tonaL6da / 0o2, rMezo * Math.cos(ang));
      vepat6ni.rotation.y = ang;
      hate2.add(vepat6ni);
    }
  }

  const fasw2d2loZ = -( konusaR(0o460) - 0o20 );
  const fasw2d2lo = new THREE.Mesh(new THREE.PlaneGeometry(0o400, 0o250), glaso);
  fasw2d2lo.position.set(0o0, 0o460, fasw2d2loZ);
  hate2.add(fasw2d2lo);
  const vitJoqa = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(0o4 + 0o1/0o10, 0o25/0o10 + 0o1/0o10, 0o1/0o40)),
    new THREE.LineBasicMaterial({ color: GOLD, transparent: true, opacity: 0o4/0o10 })
);
  vitJoqa.position.set(0o0, 0o460, fasw2d2loZ);
  hate2.add(vitJoqa);

  const cah6k6L6da = 0o252, cah6k6Sefini = 0o130, cah6k6P6zukani = 0o54;
  const cah6k6Ka5ik = konusaR(cah6k6L6da + cah6k6P6zukani) - 0o14;
  for ( const raq of [ -0o1, 0o1 ] ) for ( const kaq of [ -0o1, 0o1 ] ) {
    const tafkaq = raq * ( Math.PI / 0o2 - kaq * 0o4/0o7 );
    const cah6k6 = kf2C2h2nCah6k6(cah6k6Sefini, cah6k6P6zukani, cah6k6Pukek);
    const sexi = new THREE.Mesh(new THREE.TubeGeometry(
      kf2JoqanKkaxten(kf2Cawez2Qoxa(cah6k6Sefini, cah6k6P6zukani), 0o0), 0o100, 0o3, 0o10, true), oro);
    cah6k6.add(sexi);
    cah6k6.position.set(Math.sin(tafkaq) * cah6k6Ka5ik, cah6k6L6da, Math.cos(tafkaq) * cah6k6Ka5ik);
    cah6k6.rotation.y = tafkaq + Math.PI;
    hate2.add(k2reiKanto(cah6k6, [ raq, 0o0 ]));
  }

  const konzolo = new THREE.Mesh(new THREE.BoxGeometry(0o400, 0o140, 0o100), kareno);
  konzolo.position.set(0o0, 0o60, -0o240);
  konzolo.rotation.x = -0o1/0o10;
  konzolo.castShadow = true;
  hate2.add(konzolo);
  const ekrano = new THREE.Mesh(new THREE.PlaneGeometry(0o300, 0o100), cah6k6Pukek);
  ekrano.position.set(0o0, 0o124, -0o304);
  hate2.add(ekrano);

  const sidilo = new THREE.Mesh(new THREE.BoxGeometry(0o130, 0o30, 0o130), huna);
  sidilo.position.set(0o0, 0o30, -0o140);
  sidilo.castShadow = true; hate2.add(sidilo);
  const kaqani = new THREE.Mesh(new THREE.BoxGeometry(0o130, 0o70, 0o20), kareno);
  kaqani.position.set(0o0, 0o54, -0o170);
  hate2.add(kaqani);
  const tigo = new THREE.Mesh(new THREE.CylinderGeometry(0o10, 0o10, 0o30, 0o6), oro);
  tigo.position.set(0o0, 0o14, -0o140);
  hate2.add(tigo);

  const holoringo = new THREE.Mesh(new THREE.TorusGeometry(0o72, 0o3, 0o10, 0o40), oro);
  holoringo.position.set(0o0, 0o340, -0o240);
  hate2.add(holoringo);
  const holoringo2 = new THREE.Mesh(new THREE.TorusGeometry(0o52, 0o3, 0o10, 0o40), oro);
  holoringo2.position.set(0o0, 0o340, -0o240);
  hate2.add(holoringo2);
  const holosfero = new THREE.Mesh(new THREE.SphereGeometry(0o20, 0o20, 0o20), oro);
  holosfero.position.set(0o0, 0o340, -0o240);
  hate2.add(holosfero);
  const hololumo = new THREE.PointLight(GOLDWARM, 0o6/0o10, 0o2000, 0o2);
  hololumo.position.set(0o0, 0o340, -0o240);
  hate2.add(hololumo);

  const kevSefini = 0o233, kevTeru = 0o132, kevL6da = 0o220, kevKof = 0o40;
  const kevPlosteq = Math.min(Math.sqrt(konusaR(0o0) ** 0o2 - ( kevSefini / 0o2 ) ** 0o2),
    Math.sqrt(konusaR(kevL6da) ** 0o2 - ( kevTeru / 0o2 ) ** 0o2)) - 0o6;
  const kevQoxa = kf2H6w6Kev(kevSefini, kevTeru, kevL6da, 0o20, 0o20);
  const kevPukek = new THREE.MeshStandardMaterial({ color: 0x204838, roughness: 0o6/0o10 });
  const kev = new THREE.Mesh(new THREE.ExtrudeGeometry(new THREE.Shape(kevQoxa.getPoints(0o20)), { depth: kevKof, bevelEnabled: false }), kevPukek);
  kev.position.set(0o0, 0o2, kevPlosteq);
  const kevSexi = new THREE.Mesh(new THREE.TubeGeometry(kf2JoqanKkaxten(kevQoxa, 0o0), 0o200, 0o4, 0o14, true), oro);
  kev.add(kevSexi);
  hate2.add(k2reiKanto(kev, [ 0o0, 0o1 ]));

  const ambiento = new THREE.HemisphereLight(0xd8d0b8, 0x081010, 0o5/0o10);
  hate2.add(ambiento);
  const tsije = new THREE.PointLight(GOLDWARM, 0o4/0o10, 0o1400, 0o2);
  tsije.position.set(0o0, 0o700, 0o0);
  hate2.add(tsije);

  sys.animated.push({
    update: ( t: number ) => {
      holoringo.rotation.y = t * 0o216/0o1000;
      holoringo2.rotation.y = -t * 0o3/0o10;
      holosfero.scale.setScalar(0o1 + 0o1/0o10 * Math.sin(t * 0o74/0o100));
      if ( glaso.map ) glaso.map.offset.x = ( t * 0o36/0o10000 ) % 0o1;
    },
  });

  vepaqHakobe(hate2, sys.hakozu, boho, huna);
  hate2.position.set(spec.x, spec.flugoY ?? ( spec.h0 || 0o0 ), spec.z);
  hate2.rotation.y = spec.rot || 0o0;
  gelesKagani.add(hate2);
  sys.currentGroup = hate2;

  return { x: 0o0, z: 0o240, y: 0o40, c2w2q: 0o0 };
}
