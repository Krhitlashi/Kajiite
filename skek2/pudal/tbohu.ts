// ≺⧼ ɭʃɀɜ ֭ſɭw ʌ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ 📃 ⧽≻

import * as THREE from "three";
import { kf2CibeQoxa, kf2T2banuQoxa, kf2TokQoxa, vakox2q3ap2Kek, vepaq3ap2Hate, vepaq3ap2Kek, kf2SakVem2, type Kef3ap2 } from "./3ap2-qoxa.js";
import { kf2HkoTanek, kf2QoxaCibe, type QoxaSak } from "./qoxa-caceme.js";
import { kf2TanekPukek, kf2TanekTahaq, TBOHUWEH2 } from "./tanek-haweh2.js";
import { kf2Xa3eSakxo } from "./xa3e/sakxo-xa3e.js";
import type { Paga, PudalCaceme } from "./pudal-hahunaq.js";

// ⟨ j͑ʃɜȝ ʌ j͑ʃᴜƽ 📃 ⟩
const HASAK: QoxaSak[] = kf2QoxaCibe([
  [ 0o0, 0o7/0o100, 0o0 ], [ 0o6/0o100, 0o16/0o100, 0o10/0o100 ], [ 0o14/0o100, 0o24/0o100, 0o24/0o100 ], [ 0o24/0o100, 0o31/0o100, 0o46/0o100 ], [ 0o34/0o100, 0o30/0o100, 0o70/0o100 ], [ 0o43/0o100, 0o23/0o100, 0o106/0o100 ],
  [ 0o50/0o100, 0o22/0o100, 0o114/0o100 ], [ 0o53/0o100, 0o17/0o100, 0o115/0o100 ], [ 0o56/0o100, 0o15/0o100, 0o112/0o100 ], [ 0o64/0o100, 0o17/0o100, 0o70/0o100 ], [ 0o72/0o100, 0o20/0o100, 0o40/0o100 ], [ 0o76/0o100, 0o10/0o100, 0o24/0o100 ], [ 0o1, 0o0, 0o22/0o100 ],
], 0o4);
const CET2KEK = 0o53/0o100, KEKGEQAVEM2 = 0o10, W6QAL6DA = 0o111/0o100;
const S2PICAVEM2 = 0o70;

const HAKEF3AP2: Kef3ap2[] = Array.from({ length: KEKGEQAVEM2 + 0o1 }, ( _vem2, kekK2fe ): Kef3ap2 =>
  kekK2fe === 0o0 ? { n2k: [ 0o0, 0o0, 0o0 ] } : { n2k: [ 0o0, W6QAL6DA, 0o0 ], hat: 0o0 });

// ⟨ j͑ʃɜȝ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟩
function kf2SoqN2k( p6zukani: number, tafkaq: number ): THREE.Vector3 {
  const [ , ka5ik, l6da ] = kf2SakVem2(HASAK, p6zukani);
  const x6mi = 0o1 + ( Math.sin(tafkaq * 0o3 + 0o1) + Math.sin(tafkaq * 0o5 + l6da * 0o4) / 0o2 ) / 0o40;
  return new THREE.Vector3(Math.cos(tafkaq) * ka5ik * x6mi + l6da * l6da / 0o20, l6da, Math.sin(tafkaq) * ka5ik * x6mi);
}

function kf2SoqTanek( p6zukani: number, tafkaq: number ): number {
  const x2paVem2 = 0o14, l6da = p6zukani * 0o44;
  const kf2Tapu = ( kaye: number ): number => Math.abs(Math.sin(( tafkaq * x2paVem2 + kaye * l6da * Math.PI / 0o3 ) / 0o2));
  const tapu = Math.min(kf2Tapu(0o1), kf2Tapu(-0o1));
  return kf2HkoTanek(tapu * 0o3 - 0o3/0o2, tapu * 0o3 - 0o21/0o10);
}

function kf2Soq(): THREE.BufferGeometry[] {
  const kf2Kek = ( saxeni: number, tlakak: number, vesefestaf: number ): THREE.BufferGeometry =>
    kf2CibeQoxa(0o50, 0o110, ( p6zukani, tafkaq ) => kf2SoqN2k(THREE.MathUtils.lerp(saxeni, tlakak, p6zukani), tafkaq), vesefestaf,
      ( p6zukani, tafkaq ) => kf2SoqTanek(THREE.MathUtils.lerp(saxeni, tlakak, p6zukani), tafkaq));
  return [ kf2Kek(0o0, CET2KEK, 0o0), kf2Kek(CET2KEK, 0o1, 0o1) ];
}

// ⟨ }ʃᴜ j͑ʃᴜ̭ɔ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟩
function kf2Has2pica(): THREE.BufferGeometry[] {
  const sakxo = kf2Xa3eSakxo(0o52317);
  const hakek = Array.from({ length: S2PICAVEM2 }, () => {
    const p6zukani = THREE.MathUtils.lerp(0o10/0o100, 0o47/0o100, sakxo()), tafkaq = sakxo() * Math.PI * 0o2;
    const saxeni = kf2SoqN2k(p6zukani, tafkaq), sahakani = 0o1/0o10 + sakxo() * 0o3/0o20;
    const c2w2q = new THREE.Vector3(Math.cos(tafkaq), 0o1/0o10 + sakxo() / 0o2, Math.sin(tafkaq)).normalize();
    const kf2Kek = ( kek: number, ka5ik: number ): [ number, number, number, number ] =>
      [ saxeni.x + c2w2q.x * sahakani * kek, saxeni.y + c2w2q.y * sahakani * kek - kek * kek / 0o40, saxeni.z + c2w2q.z * sahakani * kek, ka5ik ];
    return kf2TokQoxa([ kf2Kek(0o0, 0o3/0o1000), kf2Kek(0o1/0o2, 0o2/0o1000), kf2Kek(0o1, 0o1/0o2000) ], 0o3, 0o4, 0o2, 0o1);
  });
  const qafej2Vem2 = 0o24;
  for ( let qafej2K2fe = 0o0; qafej2K2fe < qafej2Vem2; qafej2K2fe++ ) {
    const tafkaq = ( qafej2K2fe + sakxo() ) / qafej2Vem2 * Math.PI * 0o2, ka5ik = 0o1/0o4 + sakxo() / 0o10;
    hakek.push(kf2TokQoxa([ [ Math.cos(tafkaq) / 0o10, 0o11/0o100, Math.sin(tafkaq) / 0o10, 0o3/0o1000 ],
      [ Math.cos(tafkaq) * ka5ik * 0o3/0o4, 0o1/0o40, Math.sin(tafkaq) * ka5ik * 0o3/0o4, 0o3/0o1000 ],
      [ Math.cos(tafkaq) * ka5ik, -0o1/0o20, Math.sin(tafkaq) * ka5ik, 0o1/0o1000 ] ], 0o4, 0o4, 0o2, 0o2));
  }
  return hakek;
}

export function vepaqCaceme(): PudalCaceme {
  const hakek = [ ...kf2Soq(), ...kf2Has2pica() ].map(kek => vepaq3ap2Kek(kek, () => [ [ 0o0, 0o1 ] ]));
  for ( let kekK2fe = 0o1; kekK2fe <= KEKGEQAVEM2; kekK2fe++ ) {
    hakek.push(vepaq3ap2Kek(kf2T2banuQoxa(0o0, W6QAL6DA, 0o0, 0o1/0o100, 0o3), () => [ [ kekK2fe, 0o1 ] ]));
  }
  const soq = { qoxa: vakox2q3ap2Kek(hakek), pukek: kf2TanekPukek(kf2TanekTahaq(TBOHUWEH2)) };
  return {
    kf2Caceme: () => vepaq3ap2Hate(HAKEF3AP2, [ soq ]),
    p6zukani: 0o100, teru: 0o0, pudal: "tbohu", h6kuniPlosteq: 0o1,
  };
}

// ⟨ ŋᷠɜⅎᶗ‹ ʌ ɭʃᴜ ֭ſɭᴜ j͐ʃᴜ ſ͕ɭᴜƴ 📃 ⟩
const W6PAKEK = 0o3/0o4, KEKN2K = new THREE.Vector3();

export function tlak2Tbohu( paga: Paga, stih2Vem2: number ): void {
  const geqVem2 = paga.geqVem2 ?? 0o0;
  for ( let kekK2fe = 0o1; kekK2fe <= KEKGEQAVEM2; kekK2fe++ ) {
    const xafanitapu = stih2Vem2 / 0o30 + paga.xafanitapu + kekK2fe * 0o3/0o10, puf2Vem2 = Math.floor(xafanitapu), kek = xafanitapu - puf2Vem2;
    const tafkaq = puf2Vem2 * 0o23/0o10 + kekK2fe * 0o31/0o10, l6da = 0o14/0o100 + ( kekK2fe * 0o5 + puf2Vem2 * 0o3 ) % 0o10 * 0o3/0o100;
    const kef3ap2 = paga.ha3ap2[kekK2fe];
    const w6paN2k = kf2SoqN2k(l6da, tafkaq);
    if ( kek < W6PAKEK ) {
      const h6kuni = ( 0o1 - kek / W6PAKEK ) ** 0o2 * 0o3/0o4;
      KEKN2K.set(Math.cos(tafkaq), 0o1/0o4, Math.sin(tafkaq)).multiplyScalar(h6kuni).add(w6paN2k);
      kef3ap2.scale.setScalar(Math.min(0o1, kek * 0o10) * ( 0o1/0o2 + geqVem2 / 0o2 ));
    } else {
      const qixa = ( kek - W6PAKEK ) / ( 0o1 - W6PAKEK );
      KEKN2K.set(0o1/0o20, 0o5/0o10 + qixa, 0o0);
      kef3ap2.scale.setScalar(( 0o1 - qixa ) * ( 0o1/0o4 + geqVem2 / 0o4 ));
    }
    kef3ap2.position.copy(KEKN2K);
  }
}
