// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͐ʃɹ ı],ᴜ̩ ı],ɹ ı],ɹȝ 📃 ⧽≻

import * as THREE from "three";
import type { Paga } from "./pudal-hahunaq.js";
import { kf2HkoTanek, kf2HkoTanekQan2k, kf2QoxaCibe, type QoxaSak } from "./qoxa-caceme.js";
import { kf2CibeQoxa, kf2SakVem2, vakox2q3ap2Kek, vepaq3ap2Hate, vepaq3ap2Kek, vepaqW2d2Kek,
  type Hate3ap2, type Kef3ap2, type S2karanuRuva } from "./3ap2-qoxa.js";
import { kf2S2cascanaPukek, kf2TanekPukek, kf2TanekTahaq, kf2W2d2Pukek, type TanekVesefestaf } from "./tanek-haweh2.js";

export const X2PAVEM2 = 0o10;
const X2PATAFKAQ = Math.PI * 0o2 / X2PAVEM2;

export interface S2cascanaN2k {
  n2k: THREE.Vector3;
  haneberek: THREE.Vector3;
  c2w2q: THREE.Vector3;
}

export interface L2xSoq {
  hasak: QoxaSak[];
  ksokoPal6: number;
}

export interface L2xSukf2q {
  haweh2: readonly TanekVesefestaf[];
  hakef3ap2: readonly Kef3ap2[];
  s2karanuRuva: S2karanuRuva;
  tem2S2karanuRuva?: S2karanuRuva;
  soq: THREE.BufferGeometry;
  hatem2: THREE.BufferGeometry[];
  has2cascana: THREE.BufferGeometry[];
}

// ⟨ ı],ɹ ſןᴜ ʌ ɭʃᴜ ſȷƽᴜȝ 📃 ⟩
export function kf2X2paTafkaq( x2paK2fe: number ): number {
  return ( x2paK2fe + 0o1/0o2 ) * X2PATAFKAQ;
}

export function kf2X2paH6kuni( tafkaq: number ): number {
  const kek = tafkaq / X2PATAFKAQ;
  return Math.abs(kek - Math.round(kek)) * 0o2;
}

// ⟨ j͑ʃɜȝ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟩
export function kf2SoqN2k( soq: L2xSoq, p6zukani: number, tafkaq: number ): THREE.Vector3 {
  const [ , ka5ik, l6da ] = kf2SakVem2(soq.hasak, p6zukani);
  const x2paKa5ik = ka5ik * ( 0o1 + Math.cos(tafkaq * X2PAVEM2) / 0o40 );
  return new THREE.Vector3(Math.cos(tafkaq) * x2paKa5ik, l6da, Math.sin(tafkaq) * x2paKa5ik * soq.ksokoPal6);
}

export function kf2L2xSoq( hasak: QoxaSak[], ksokoPal6: number ): L2xSoq {
  return { hasak: kf2QoxaCibe(hasak, 0o4), ksokoPal6 };
}

export function kf2L2xSoqQoxa( soq: L2xSoq, vesefestafVem2: number, sost2: number, sahakani: number ): THREE.BufferGeometry {
  return kf2CibeQoxa(vesefestafVem2, 0o100, ( p6zukani, tafkaq ) => kf2SoqN2k(soq, p6zukani, tafkaq), 0o0,
    ( p6zukani, tafkaq ) => {
      const tapu = kf2X2paH6kuni(tafkaq), sefini = Math.abs(p6zukani - sost2) / sahakani;
      return kf2HkoTanek(0o1 - ( tapu / ( 0o3/0o4 ) ) ** 0o2 - sefini ** 0o4, 0o1 - ( tapu / ( 0o1/0o2 ) ) ** 0o2 - ( sefini / ( 0o3/0o4 ) ) ** 0o4,
        0o1 - ( tapu / ( 0o1/0o4 ) ) ** 0o2 - ( sefini / ( 0o1/0o2 ) ) ** 0o4);
    });
}

// ⟨ j͑ʃɹ ſɟᴜ j͑ʃᴜ̭ᴜ }ʃᴜ ʌ }ʃɹƽ 📃 ⟩
export function kf2SoqS2cascanaN2k( soq: L2xSoq, p6zukani: number, tafkaq: number ): S2cascanaN2k {
  const vepat6ni = 0o1/0o200;
  const n2k = kf2SoqN2k(soq, p6zukani, tafkaq);
  const c2w2q = kf2SoqN2k(soq, p6zukani + vepat6ni, tafkaq).sub(kf2SoqN2k(soq, p6zukani - vepat6ni, tafkaq)).normalize();
  const tapu = kf2SoqN2k(soq, p6zukani, tafkaq + vepat6ni).sub(kf2SoqN2k(soq, p6zukani, tafkaq - vepat6ni)).normalize();
  const haneberek = tapu.cross(c2w2q).normalize();
  if ( haneberek.x * n2k.x + haneberek.z * n2k.z < 0o0 ) haneberek.negate();
  return { n2k, haneberek, c2w2q };
}

// ⟨ j͑ʃɹ ſɟᴜ j͑ʃᴜ̭ᴜ }ʃᴜ ʌ ſɭɔƽ 📃 ⟩
export function kf2S2cascanaKek( { n2k, haneberek, c2w2q }: S2cascanaN2k, sefini: number, sahakani: number,
  kekVek2fe: number ): THREE.BufferGeometry {
  const tapu = new THREE.Vector3().crossVectors(c2w2q, haneberek).normalize();
  const qoxa = new THREE.SphereGeometry(0o1, 0o4, 0o6).rotateZ(Math.PI / 0o2).scale(sefini, sahakani / 0o2, sahakani);
  kf2HkoTanekQan2k(qoxa, 0o0, () => 0o0);
  const qan2k = qoxa.getAttribute("uv");
  for ( let n2kK2fe = 0o0; n2kK2fe < qan2k.count; n2kK2fe++ ) qan2k.setXY(n2kK2fe, kekVek2fe, 0o1/0o2);
  return qoxa.applyMatrix4(new THREE.Matrix4().makeBasis(tapu, haneberek, c2w2q.clone().negate())
    .setPosition(n2k.clone().addScaledVector(haneberek, sahakani / 0o4)));
}

// ⟨ ı],ɹ ſןᴜ ʌ j͑ʃɹ ſɟᴜ j͑ʃᴜ̭ᴜ }ʃᴜ 📃 ⟩
export function kf2SoqX2pa( soq: L2xSoq, x2paK2fe: number, saxeni: number, tlakak: number, kekVem2: number,
  sefini: number ): THREE.BufferGeometry[] {
  return Array.from({ length: kekVem2 }, ( _vem2, kekK2fe ) => {
    const kek = kekK2fe / ( kekVem2 - 0o1 );
    return kf2S2cascanaKek(kf2SoqS2cascanaN2k(soq, THREE.MathUtils.lerp(saxeni, tlakak, kek), kf2X2paTafkaq(x2paK2fe)),
      sefini * ( 0o1/0o2 + Math.sin(kek * Math.PI) / 0o2 ), 0o1/0o140, kek * 0o3/0o2);
  });
}

// ⟨ j͐ʃɹ ı],ᴜ̩ ı],ɹ ı],ɹȝ ʌ ֭ſɭᴜ ɭʃɔ 📃 ⟩
export function kf2L2xKf2Caceme( sukf2q: L2xSukf2q ): () => Hate3ap2 {
  const tahaq = kf2TanekTahaq(sukf2q.haweh2);
  const kf2Kek = ( hakek: THREE.BufferGeometry[], s2karanuRuva = sukf2q.s2karanuRuva ): THREE.BufferGeometry =>
    vakox2q3ap2Kek(hakek.map(kek => vepaq3ap2Kek(kek, s2karanuRuva)));
  const hakek = [
    { qoxa: vepaqW2d2Kek(kf2Kek([ sukf2q.soq ])), pukek: kf2W2d2Pukek(tahaq) },
    { qoxa: kf2Kek(sukf2q.hatem2, sukf2q.tem2S2karanuRuva), pukek: kf2TanekPukek(tahaq) },
    { qoxa: kf2Kek(sukf2q.has2cascana), pukek: kf2S2cascanaPukek() },
  ];
  return () => vepaq3ap2Hate(sukf2q.hakef3ap2, hakek);
}

// ⟨ j͑ʃɜȝ ʌ ɭʃᴜ ֭ſɭᴜ j͐ʃᴜ ſ͕ɭᴜƴ 📃 ⟩
export function tlak2L2xSoq( paga: Paga, stih2Vem2: number, seheniVem2: number ): void {
  const xafanitapu = stih2Vem2 * 0o1/0o4 + paga.xafanitapu * 0o3;
  const c2w2qCos = Math.cos(paga.hate2.rotation.y), c2w2qSin = Math.sin(paga.hate2.rotation.y);
  const xaqadiSeheni = paga.seheniKanto * c2w2qSin + paga.seheniKsoko * c2w2qCos;
  const tapuSeheni = paga.seheniKanto * c2w2qCos - paga.seheniKsoko * c2w2qSin;
  paga.hate2.rotation.x = Math.sin(xafanitapu) / 0o20 - THREE.MathUtils.clamp(xaqadiSeheni * seheniVem2, -0o3/0o10, 0o3/0o10);
  paga.hate2.rotation.z = Math.cos(xafanitapu * 0o3/0o4) / 0o20 + THREE.MathUtils.clamp(tapuSeheni * seheniVem2, -0o3/0o10, 0o3/0o10);
}
