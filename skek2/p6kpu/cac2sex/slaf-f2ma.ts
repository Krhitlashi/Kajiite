// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſȷɜ j͐ʃꞇ j͑ʃᴜ ʞ ŋᷠᴜ 📃 ⧽≻

import * as THREE from "three";
import { kf2Sakxo } from "../caq2q.js";
import { k2fSiraq, kf2P2t6zoTahaq, kf2S2gelK6h6, ve3aqTahaq } from "./pukek.js";

export const kf2Kox2qSlafCac2sex = ve3aqTahaq((): THREE.CanvasTexture => {
  const pal6 = 0o200;
  return kf2P2t6zoTahaq(pal6, pal6, ( kuns2bana ) => {
    kuns2bana.clearRect(0o0, 0o0, pal6, pal6);
    const sakxo = kf2Sakxo(0o5232);
    const qan2kXSost2 = pal6 / 0o2, qan2kYSost2 = pal6 / 0o2;
    const weh2Cakamaha = [ 0xb0c098, 0xb8c8a8, 0xc8d0b0, 0x98b088 ];
    k2fSiraq(kuns2bana,
      kf2S2gelK6h6(qan2kXSost2, qan2kYSost2, pal6 * 0o16/0o100, 0o7, 0o25/0o100, sakxo() * Math.PI * 0o2),
      0x98b088, pal6 * 0o1/0o40, pal6 * 0o1/0o100);
    const slafVek2fe = 0o16;
    for ( let vek2fe = 0o0; vek2fe < slafVek2fe; vek2fe++ ) {
      const tafkaq = ( vek2fe / slafVek2fe + ( sakxo() - 0o5/0o10 ) * 0o1/0o10 ) * Math.PI * 0o2;
      const h6kuni = pal6 * ( 0o12/0o100 + sakxo() * 0o5/0o100 );
      const qan2kX = qan2kXSost2 + Math.cos(tafkaq) * h6kuni, qan2kY = qan2kYSost2 + Math.sin(tafkaq) * h6kuni;
      const ka5ik = pal6 * ( 0o4/0o100 + sakxo() * 0o3/0o100 );
      k2fSiraq(kuns2bana,
        kf2S2gelK6h6(qan2kX, qan2kY, ka5ik, 0o5, 0o3/0o10, sakxo() * Math.PI * 0o2),
        weh2Cakamaha[vek2fe % weh2Cakamaha.length], pal6 * 0o1/0o60, pal6 * 0o1/0o140);
    }
    const kawez2N2k = 0o7;
    for ( let vek2fe = 0o0; vek2fe < kawez2N2k; vek2fe++ ) {
      const tafkaq = sakxo() * Math.PI * 0o2;
      const h6kuni = pal6 * sakxo() * 0o12/0o100;
      const qan2kX = qan2kXSost2 + Math.cos(tafkaq) * h6kuni, qan2kY = qan2kYSost2 + Math.sin(tafkaq) * h6kuni;
      const ka5ik = pal6 * ( 0o15/0o1000 + sakxo() * 0o1/0o100 );
      const kox2q = new Path2D();
      kox2q.arc(qan2kX, qan2kY, ka5ik, 0o0, Math.PI * 0o2);
      k2fSiraq(kuns2bana, kox2q, 0xb87858, pal6 * 0o1/0o140, pal6 * 0o1/0o200);
    }
  }, [ 0o1, 0o1 ], { vas2flof: THREE.ClampToEdgeWrapping });
});
