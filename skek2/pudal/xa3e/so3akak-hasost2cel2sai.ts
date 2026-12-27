// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͑ʃɜ ſ̀ȷᴜ ſɭᴜ ſɭᴜ̩ j͑ʃɜ j͑ʃƨɹ ſɟɔ j͐ʃɹ j͑ʃᴜꞇ 📃 ⧽≻

import * as THREE from "three";
import { kf2SlafCac2sex } from "../../p6kpu/cac2sex/s2cel2.js";
import { kf2S2cel2nBumpanCac2sex } from "../../p6kpu/cac2sex/s2cel2-tok.js";
import { kf2Xa3eSakxo } from "./sakxo-xa3e.js";
import { N2kKp6taf, n2kKfekoc2kai, type Cel2Raqa } from "./raqa.js";

export function vepaqSo3akakSost2cel2sai(qena: THREE.Scene,
  vem2: number,
  l6daRaqa: ( raq: number, kaq: number ) => number,
  hafeCel2: Cel2Raqa[],
  s2tonaK6si: ( raq: number, kaq: number ) => boolean,
  s2tonaK6h6: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  s2tonaPaq?: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean
): [ number, number ][][] {
  const sakxoCasacakai = kf2Xa3eSakxo(0o54623);
  const s2cel2Cac2sex = kf2SlafCac2sex();
  const s2cel2K2w2kBacac2sex = kf2S2cel2nBumpanCac2sex();
  const sost2cel2saiVecax2l = new THREE.CylinderGeometry(0o30, 0o40, 0o100, 0o7, 0o1);
  const sost2cel2saiPukek = new THREE.MeshStandardMaterial({ map: s2cel2Cac2sex, bumpMap: s2cel2K2w2kBacac2sex, bumpScale: 0o1/0o20, roughness: 0o67/0o100 });
  const hasost2cel2sai = new THREE.InstancedMesh(sost2cel2saiVecax2l, sost2cel2saiPukek, vem2);

  const raqaQoxa = new THREE.Matrix4();
  const tafkaqS2sabo = new THREE.Quaternion();
  const tafkaqRaqa = new THREE.Euler();
  const haneq2qKp6taf = new N2kKp6taf<[ number, number ]>(0o400);
  const so3akakKu1uq: [ number, number ][][] = [];
  let sost2cel2saiK2fe = 0o0;
  let vatsel2ni = 0o0;

  while ( sost2cel2saiK2fe < vem2 && vatsel2ni++ < 0o3710 ) {
    let raq: number, kaq: number;
    if ( sakxoCasacakai() < 0o26/0o40 && hafeCel2.length ) {
      const cel2 = hafeCel2[( sakxoCasacakai() * hafeCel2.length ) | 0o0];
      const tafkaq = sakxoCasacakai() * Math.PI * 0o2;
      const sakxoKa5ik = 0o100 + sakxoCasacakai() * 0o400;
      raq = cel2.raq + Math.sin(tafkaq) * sakxoKa5ik;
      kaq = cel2.kaq + Math.cos(tafkaq) * sakxoKa5ik;
    } else {
      const tafkaq = sakxoCasacakai() * Math.PI * 0o2;
      const ka5ik = 0o3000 + sakxoCasacakai() * 0o16000;
      raq = Math.cos(tafkaq) * ka5ik;
      kaq = Math.sin(tafkaq) * ka5ik;
    }
    if ( s2tonaK6si(raq, kaq) || s2tonaK6h6(raq, kaq, 0o300)
      || ( s2tonaPaq && s2tonaPaq(raq, kaq, 0o300) ) ) continue;
    if ( Math.hypot(raq, kaq) < 0o2000 ) continue;
    if ( !n2kKfekoc2kai(haneq2qKp6taf, raq, kaq, 0o300) ) continue;

    const sahakani = 0o12/0o10 + sakxoCasacakai() * 0o22/0o10;
    tafkaqRaqa.set(0o0, sakxoCasacakai() * Math.PI * 0o2, Math.PI / 0o2 + ( sakxoCasacakai() - 0o4/0o10 ) * 0o4/0o10);
    tafkaqS2sabo.setFromEuler(tafkaqRaqa);
    raqaQoxa.compose(new THREE.Vector3(raq, l6daRaqa(raq, kaq) + 0o40, kaq), tafkaqS2sabo, new THREE.Vector3(0o1, sahakani, 0o1));
    hasost2cel2sai.setMatrixAt(sost2cel2saiK2fe++, raqaQoxa);
    haneq2qKp6taf.neq2q(raq, kaq, [ raq, kaq ]);
    const tafkaq = tafkaqRaqa.y;
    const so3akakN2k: [ number, number ][] = [];
    for ( let n2kK2fe = 0o0; n2kK2fe < 0o5; n2kK2fe++ ) {
      const p6zukani = ( n2kK2fe + 0o1/0o2 ) / ( 0o5/0o100 ) - 0o40;
      so3akakN2k.push([ raq - Math.cos(tafkaq) * sahakani * p6zukani, kaq + Math.sin(tafkaq) * sahakani * p6zukani ]);
    }
    so3akakKu1uq.push(so3akakN2k);
  }

  hasost2cel2sai.count = sost2cel2saiK2fe;
  hasost2cel2sai.instanceMatrix.needsUpdate = true;

  qena.add(hasost2cel2sai);
  return so3akakKu1uq;
}
