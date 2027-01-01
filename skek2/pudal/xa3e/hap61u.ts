// ≺⧼ ſןэ ſᶘw ʌ j͑ʃᴜ }ʃᴜƴ ʌ ſȷɹ ŋᷠᴜ 🍄 ⧽≻

import * as THREE from "three";
import { bs2 } from "../../../kanta/nala/mut6q-soza.js";
import { vakox2qB6Vecax2l } from "../../p6kpu/hakox2q.js";
import { kf2CibeQoxa, kf2SakVem2, kf2TokQoxa } from "../3ap2-qoxa.js";
import { kf2HkoTanek, kf2QoxaCibe, type QoxaSak } from "../qoxa-caceme.js";
import { kf2TanekPukek, kf2TanekTahaq, P61UF2MASAIWEH2 } from "../tanek-haweh2.js";
import { LOTABS2 } from "./habs2.js";
import { N2kKp6taf, kf2KozuNeberek, n2kKfekoc2kai, type Cel2Raqa } from "./raqa.js";
import { kf2Xa3eSakxo } from "./sakxo-xa3e.js";

// ⟨ ſɟᴜ ı],ɔ ŋᷠᴜ ʌ j͑ʃᴜƽ 📃 ⟩
const HASAK: QoxaSak[] = kf2QoxaCibe([
  [ 0o0, 0o5/0o40, 0o0 ], [ 0o1/0o10, 0o3/0o40, 0o1/0o4 ], [ 0o2/0o10, 0o3/0o40, 0o4/0o10 ], [ 0o3/0o10, 0o5/0o40, 0o6/0o10 ], [ 0o4/0o10, 0o11/0o40, 0o7/0o10 ], [ 0o5/0o10, 0o14/0o40, 0o1 ],
  [ 0o53/0o100, 0o13/0o40, 0o1 ], [ 0o6/0o10, 0o7/0o40, 0o7/0o10 ], [ 0o7/0o10, 0o3/0o40, 0o63/0o100 ], [ 0o1, 0o0, 0o61/0o100 ],
], 0o3);
const CET2KEK = 0o53/0o100;

function vepaqCaxemaKek( sost2: THREE.Vector3, l6da: number, flak: THREE.Vector3, sakxo: () => number ): THREE.BufferGeometry[] {
  const xafanitapu = sakxo() * Math.PI * 0o2, sefini = l6da * ( 0o3/0o4 + sakxo() / 0o4 );
  const kf2N2k = ( p6zukani: number, tafkaq: number ): THREE.Vector3 => {
    const [ , ka5ik, l6daKek ] = kf2SakVem2(HASAK, p6zukani);
    const x6mi = 0o1 + Math.sin(tafkaq * 0o5 + xafanitapu) * ka5ik / 0o4;
    return new THREE.Vector3(Math.cos(tafkaq) * ka5ik * sefini * x6mi, l6daKek * l6da + Math.sin(tafkaq * 0o3 + xafanitapu) * ka5ik * l6da / 0o20, Math.sin(tafkaq) * ka5ik * sefini * x6mi)
      .addScaledVector(flak, l6daKek * l6daKek).add(sost2);
  };
  const kf2Kek = ( saxeni: number, tlakak: number, vekVem2: number, vesefestaf: number ): THREE.BufferGeometry =>
    kf2CibeQoxa(vekVem2, 0o12, ( p6zukani, tafkaq ) => kf2N2k(THREE.MathUtils.lerp(saxeni, tlakak, p6zukani), tafkaq), vesefestaf,
      ( p6zukani, tafkaq ) => vesefestaf === 0o0 ? kf2HkoTanek(Math.sin(tafkaq * 0o6) - p6zukani * 0o2 + 0o3/0o10, 0o1/0o4 - p6zukani * 0o4) : kf2HkoTanek(p6zukani * 0o3 - 0o1, p6zukani * 0o4 - 0o5/0o2));
  return [ kf2Kek(0o0, CET2KEK, 0o11, 0o0), kf2Kek(CET2KEK, 0o1, 0o4, 0o1) ];
}

export function vepaqP61uQoxa(): THREE.BufferGeometry {
  const sakxo = kf2Xa3eSakxo(0o52741), hakek: THREE.BufferGeometry[] = [];
  const caxemaVem2 = 0o11;
  for ( let kekK2fe = 0o0; kekK2fe < caxemaVem2; kekK2fe++ ) {
    const tafkaq = kekK2fe * 0o23/0o10 + sakxo() / 0o2, h6kuni = 0o23 * Math.sqrt(kekK2fe / caxemaVem2);
    const l6da = ( 0o44 - h6kuni * 0o3/0o4 ) * ( 0o6/0o10 + sakxo() * 0o3/0o10 );
    const sost2 = new THREE.Vector3(Math.cos(tafkaq) * h6kuni, -0o1, Math.sin(tafkaq) * h6kuni), flak = new THREE.Vector3(Math.cos(tafkaq), 0o0, Math.sin(tafkaq)).multiplyScalar(h6kuni / 0o3);
    hakek.push(...vepaqCaxemaKek(sost2, l6da, flak, sakxo));
    if ( kekK2fe % 0o3 === 0o0 ) {
      const p2sadiSost2 = sost2.clone().add(flak).add(new THREE.Vector3(Math.cos(tafkaq) * l6da / 0o4, l6da * 0o7/0o10, Math.sin(tafkaq) * l6da / 0o4));
      hakek.push(...vepaqCaxemaKek(p2sadiSost2, l6da * 0o3/0o10, flak.clone().multiplyScalar(0o1/0o4), sakxo));
    }
  }
  const qafej2Vem2 = 0o14;
  for ( let qafej2K2fe = 0o0; qafej2K2fe < qafej2Vem2; qafej2K2fe++ ) {
    const tafkaq = ( qafej2K2fe + sakxo() ) / qafej2Vem2 * Math.PI * 0o2, sahakani = 0o24 + sakxo() * 0o24;
    hakek.push(kf2TokQoxa([ 0o0, 0o1, 0o2, 0o3 ].map(kek => [ Math.cos(tafkaq + kek * ( sakxo() - 0o1/0o2 ) / 0o4) * sahakani * kek / 0o3, 0o3/0o4 - kek / 0o2, Math.sin(tafkaq) * sahakani * kek / 0o3, ( 0o4 - kek ) / 0o4 ]), 0o5, 0o4, 0o2, 0o0));
  }
  return vakox2qB6Vecax2l(hakek);
}

let p61uPukekVop2: THREE.MeshStandardMaterial | undefined;
export function kf2P61uPukek(): THREE.MeshStandardMaterial {
  return p61uPukekVop2 ??= kf2TanekPukek(kf2TanekTahaq(P61UF2MASAIWEH2));
}

// ⟨ ſןэ ſᶘw ʌ ɽ͑ʃ'ᴜ ſ͕ɭᴜ 📃 ⟩
const P61UKA5IK = 0o24, P61UTU5EKANI = 0o100;

export function vepaqHap61u( qena: THREE.Scene, vem2: number,
  l6daRaqa: ( raq: number, kaq: number ) => number,
  hafeCel2: readonly Cel2Raqa[],
  s2tonaK6si: ( raq: number, kaq: number ) => boolean,
  s2tonaK6h6: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  s2tonaPaq: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  tikKnocal: ( raq: number, kaq: number ) => number
): THREE.InstancedMesh {
  const sakxoCasacakai = kf2Xa3eSakxo(0o72345), hafeLota = hafeCel2.filter(cel2 => LOTABS2.includes(bs2(cel2.raq, cel2.kaq)));
  const cakamaha = new THREE.InstancedMesh(vepaqP61uQoxa(), kf2P61uPukek(), vem2);
  cakamaha.userData.k2n2 = "pudalP61uf2masai";
  const haneq2qKp6taf = new N2kKp6taf<[ number, number ]>(0o400);
  const raqaQoxa = new THREE.Matrix4(), raqa = new THREE.Vector3(), cepu = new THREE.Vector3(0o0, 0o1, 0o0);
  const tafkaqS2sabo = new THREE.Quaternion(), c2w2qS2sabo = new THREE.Quaternion(), p6zukaniRaqa = new THREE.Vector3();
  let p61uK2fe = 0o0;
  for ( let tsale1a = 0o0; tsale1a < vem2 * 0o20 && p61uK2fe < vem2 && hafeLota.length > 0o0; tsale1a++ ) {
    const cel2 = hafeLota[( sakxoCasacakai() * hafeLota.length ) | 0o0];
    if ( sakxoCasacakai() >= tikKnocal(cel2.raq, cel2.kaq) ) continue;
    const pagVem2 = 0o1 + Math.floor(sakxoCasacakai() * 0o4);
    for ( let pagK2fe = 0o0; pagK2fe < pagVem2 && p61uK2fe < vem2; pagK2fe++ ) {
      const tafkaq = sakxoCasacakai() * Math.PI * 0o2, h6kuni = 0o50 + sakxoCasacakai() * 0o140;
      const raq = cel2.raq + Math.cos(tafkaq) * h6kuni, kaq = cel2.kaq + Math.sin(tafkaq) * h6kuni;
      if ( s2tonaK6si(raq, kaq) || s2tonaK6h6(raq, kaq, 0o100) || s2tonaPaq(raq, kaq, 0o100) || !n2kKfekoc2kai(haneq2qKp6taf, raq, kaq, P61UTU5EKANI) ) continue;
      const p6zukani = 0o3/0o10 + sakxoCasacakai() * 0o5/0o10, kozu = kf2KozuNeberek(l6daRaqa, raq, kaq, p6zukani * P61UKA5IK);
      if ( !kozu ) continue;
      tafkaqS2sabo.setFromUnitVectors(cepu, kozu.neberek).multiply(c2w2qS2sabo.setFromAxisAngle(cepu, sakxoCasacakai() * Math.PI * 0o2));
      cakamaha.setMatrixAt(p61uK2fe++, raqaQoxa.compose(raqa.set(raq, kozu.l6da, kaq), tafkaqS2sabo, p6zukaniRaqa.setScalar(p6zukani)));
      haneq2qKp6taf.neq2q(raq, kaq, [ raq, kaq ]);
    }
  }
  cakamaha.count = p61uK2fe;
  cakamaha.instanceMatrix.needsUpdate = true;
  qena.add(cakamaha);
  return cakamaha;
}
