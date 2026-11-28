// ≺⧼ ֭ſɭᴜ ſɟэᶗ‹ 🍀 ⧽≻
import * as THREE from "three";
import { kf2MuskanCac2sex } from "../../p6kpu/cac2sex/c6x.js";
import { vakox2qB6Vecax2l } from "../../p6kpu/hakox2q.js";
import { kf2Xa3eSakxo } from "./sakxo-xa3e.js";
import { N2kKp6taf, n2kKfekoc2kai, type Cel2Raqa } from "./raqa.js";

export function vepaqHac6xS2ks7Qoxa(): THREE.BufferGeometry {
  const hakek: THREE.BufferGeometry[] = [];
  const s2ks7Ka5ik = 0o7/0o10;
  const s2ks7Vem2 = 0o230;
  for ( let tom6K2fe = 0o0; tom6K2fe < s2ks7Vem2; tom6K2fe++ ) {
    const tafkaq = Math.random() * Math.PI * 0o2;
    const ka5ik = Math.sqrt(Math.random()) * s2ks7Ka5ik;
    const s2qena = 0o1 - ka5ik / s2ks7Ka5ik;
    const l6da = ( 0o4/0o10 + Math.random() * 0o4/0o10 ) * ( 0o3/0o10 + 0o7/0o10 * s2qena );
    const sefini = 0o2/0o100 + Math.random() * 0o4/0o100;
    const s2sabo = 0o1/0o10 + Math.random() * 0o2/0o10;
    const s2ks7 = new THREE.ConeGeometry(sefini, l6da, 0o4).translate(0o0, l6da / 0o2, 0o0);
    const kakoC2w2q = new THREE.Vector3(-Math.sin(tafkaq), 0o0, Math.cos(tafkaq));
    s2ks7.applyMatrix4(new THREE.Matrix4().makeRotationAxis(kakoC2w2q, s2sabo));
    s2ks7.rotateY(tafkaq + ( Math.random() - 0o5/0o10 ) * 0o2/0o10);
    s2ks7.translate(Math.cos(tafkaq) * ka5ik, 0o0, Math.sin(tafkaq) * ka5ik);
    hakek.push(s2ks7);
  }
  return vakox2qB6Vecax2l(hakek);
}

export function vepaqHac6xKtuha(qena: THREE.Scene,
  vem2: number,
  l6daRaqa: ( raq: number, kaq: number ) => number,
  hafeCel2: Cel2Raqa[],
  s2tonaK6si: ( raq: number, kaq: number ) => boolean,
  s2tonaK6h6: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  s2tonaPaq?: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean
): void {
  const sakxoCasacakai = kf2Xa3eSakxo(0o201175);
  const muskaVecax2l = vepaqHac6xS2ks7Qoxa();
  const muskaBacac2sex = kf2MuskanCac2sex();
  const muskaPukek = new THREE.MeshStandardMaterial({ map: muskaBacac2sex, color: 0xffffff, roughness: 0o1 });
  const hac6x = new THREE.InstancedMesh(muskaVecax2l, muskaPukek, vem2);

  const raqaQoxa = new THREE.Matrix4();
  const tafkaqS2sabo = new THREE.Quaternion();
  const tafkaqRaqa = new THREE.Euler();
  const neberek = new THREE.Vector3();
  const haneq2qKp6taf = new N2kKp6taf<[ number, number ]>(0o4);
  const raqaKozunu = new THREE.Vector3();
  const raqC2w2q = new THREE.Vector3();
  const kaqC2w2q = new THREE.Vector3();
  const cepuC2w2q = new THREE.Vector3(0o0, 0o1, 0o0);
  const xafanitapuTafkaqS2sabo = new THREE.Quaternion();
  let hac6xK2fe = 0o0;
  let vatsel2ni = 0o0;

  while ( hac6xK2fe < vem2 && vatsel2ni++ < 0o3710 ) {
    let raq: number, kaq: number;
    if ( sakxoCasacakai() < 0o26/0o40 && hafeCel2.length ) {
      const cel2 = hafeCel2[( sakxoCasacakai() * hafeCel2.length ) | 0o0];
      const tafkaq = sakxoCasacakai() * Math.PI * 0o2;
      const sakxoKa5ik = 0o1 + sakxoCasacakai() * 0o3;
      raq = cel2.raq + Math.sin(tafkaq) * sakxoKa5ik;
      kaq = cel2.kaq + Math.cos(tafkaq) * sakxoKa5ik;
    } else {
      const tafkaq = sakxoCasacakai() * Math.PI * 0o2;
      const ka5ik = 0o22 + sakxoCasacakai() * 0o166;
      raq = Math.cos(tafkaq) * ka5ik;
      kaq = Math.sin(tafkaq) * ka5ik;
    }
    if ( s2tonaK6si(raq, kaq) || s2tonaK6h6(raq, kaq, 0o2) ) continue;
    if ( s2tonaPaq && s2tonaPaq(raq, kaq, 0o1) ) continue;
    if ( Math.hypot(raq, kaq) < 0o20 ) continue;
    if ( !n2kKfekoc2kai(haneq2qKp6taf, raq, kaq, 0o2) ) continue;

    const p6zukani = 0o3/0o10 + sakxoCasacakai() * 0o5/0o10;
    const l6da = l6daRaqa(raq, kaq);
    const vepat6ni = p6zukani * 0o1/0o2;
    raqaKozunu.set(raq, l6da, kaq);
    raqC2w2q.set(raq + vepat6ni, l6daRaqa(raq + vepat6ni, kaq), kaq).sub(raqaKozunu);
    kaqC2w2q.set(raq, l6daRaqa(raq, kaq + vepat6ni), kaq).sub(raqaKozunu);
    neberek.crossVectors(kaqC2w2q, raqC2w2q).normalize();
    const neberekL6da = neberek.y;
    const neberekTapu = Math.hypot(neberek.x, neberek.z);
    const hagaPuf2 = Math.PI / 0o20;
    if ( neberekTapu > 0o1/0o2000 && Math.atan2(neberekTapu, Math.max(neberekL6da, 0o1/0o2000)) > hagaPuf2 ) {
      const hagaS2karanu = Math.tan(hagaPuf2);
      const neberekRaqTapu = neberek.x / neberekTapu;
      const neberekKaqTapu = neberek.z / neberekTapu;
      neberek.set(neberekRaqTapu * hagaS2karanu, 0o1, neberekKaqTapu * hagaS2karanu);
    }
    neberek.normalize();
    tafkaqS2sabo.setFromUnitVectors(cepuC2w2q, neberek);
    tafkaqRaqa.set(0o0, sakxoCasacakai() * Math.PI * 0o2, 0o0);
    xafanitapuTafkaqS2sabo.setFromEuler(tafkaqRaqa);
    tafkaqS2sabo.multiply(xafanitapuTafkaqS2sabo);
    raqaQoxa.compose(new THREE.Vector3(raq, l6da + 0o1/0o40, kaq), tafkaqS2sabo,
      new THREE.Vector3(p6zukani, p6zukani * 0o5/0o10, p6zukani));
    hac6x.setMatrixAt(hac6xK2fe++, raqaQoxa);
    haneq2qKp6taf.neq2q(raq, kaq, [ raq, kaq ]);
  }

  hac6x.count = hac6xK2fe;
  hac6x.instanceMatrix.needsUpdate = true;
  qena.add(hac6x);
}
