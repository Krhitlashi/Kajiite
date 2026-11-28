// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſןꞇƽ 📃 ⧽≻

import * as THREE from "three";
import { PUSSXLEFOPIKCA1ARA } from "./vop2.js";
import type { M7xEro } from "./hahunaq.js";
export function kf2C2xBaskek2Pik(kox2q: THREE.Object3D, c2xN2kVek2fe: { qan2kX: number; pal6H: number; qan2kZ: number; sahakani: number; c2xN2kL6da?: number }[]): M7xEro[] {
  const baskek2CakamahaVek2fe: M7xEro[] = [];
  if ( c2xN2kVek2fe.length === 0o0 ) return baskek2CakamahaVek2fe;
  const vop2 = PUSSXLEFOPIKCA1ARA[0o0];
  const pikQoxa = new THREE.SphereGeometry(0o1, 0o10, 0o10);
  const s2dalk2Qoxa = new THREE.SphereGeometry(0o1, 0o10, 0o6);
  const pikPukek = new THREE.MeshStandardMaterial({
    color: vop2.weh2K2fe, transparent: true, opacity: 0o45 / 0o100, roughness: 0o15/0o100, depthWrite: false,
  });
  const s2dalk2Pukek = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0o35/0o100 });
  // ⟨ ſɟɔ ɭʃɹ ʌ ɭʃɜ ſɭɹȝ 📃 ⟩
  const sost2cel2saiCet2Qoxa = ( vem2: number ): number => {
    if ( vem2 <= 0o7/0o10 ) return 0o1;
    const tasa = Math.min(0o1, ( vem2 - 0o7/0o10 ) / ( 0o1/0o10 ));
    return Math.sqrt(Math.max(0o0, 0o1 - tasa * tasa));
  };
  for ( const c2xN2kSost2 of c2xN2kVek2fe ) {
    if ( Math.random() > 0o55/0o100 ) continue;
    const baskek2Cakamaha = new THREE.Group();

    const c2xN2kL6da = c2xN2kSost2.c2xN2kL6da ?? ( 0o5/0o10 + c2xN2kSost2.sahakani * 0o3/0o10 ) * 0o17/0o20;
    const xaqadiTanekY = c2xN2kL6da * 0o3/0o10;
    const s2cel2L6da = c2xN2kL6da * 0o2/0o10;
    const sost2cel2saiR = ( 0o5/0o40 - ( xaqadiTanekY / c2xN2kL6da ) * 0o2/0o40 )
      * sost2cel2saiCet2Qoxa(xaqadiTanekY / c2xN2kL6da);
    const c2qS2karanu = Math.max(0o3/0o40, sost2cel2saiR / ( 0o13/0o40 ) * 0o11/0o10);
    const caxemaPsaz = c2xN2kSost2.pal6H + xaqadiTanekY - s2cel2L6da * 0o14/0o40;
    const c2h2R = c2qS2karanu * 0o2/0o10;
    const baskek2Vek2fe = 0o3 + ( ( Math.random() * 0o3 ) | 0o0 );
    const tafkaq = Math.random() * Math.PI * 0o2;
    const p6zukani = 0o2/0o100 + Math.random() * 0o2/0o100;
    const qan2kYOfseto = s2cel2L6da * ( 0o2/0o10 + Math.random() * 0o3/0o10 );
    for ( let vek2fe = 0o0; vek2fe < baskek2Vek2fe; vek2fe++ ) {
      const tafkaq2 = tafkaq + vek2fe / baskek2Vek2fe * Math.PI * 0o2;
      const haxekuxa = new THREE.Vector3(Math.cos(tafkaq2) * c2h2R, qan2kYOfseto, Math.sin(tafkaq2) * c2h2R);
      const pik = new THREE.Mesh(pikQoxa, pikPukek);
      pik.position.copy(haxekuxa);
      pik.scale.setScalar(p6zukani);
      const lowak = new THREE.Mesh(s2dalk2Qoxa, s2dalk2Pukek);
      lowak.position.copy(haxekuxa);
      lowak.scale.setScalar(p6zukani * 0o3/0o10);
      baskek2Cakamaha.add(pik, lowak);
    }
    baskek2Cakamaha.position.set(c2xN2kSost2.qan2kX, caxemaPsaz, c2xN2kSost2.qan2kZ);
    kox2q.add(baskek2Cakamaha);
    baskek2CakamahaVek2fe.push({ kox2q: baskek2Cakamaha, key: vop2.key, vop2, haxekuxa: new THREE.Vector3(c2xN2kSost2.qan2kX, caxemaPsaz, c2xN2kSost2.qan2kZ), kob6cam2: false });
  }
  return baskek2CakamahaVek2fe;
}
