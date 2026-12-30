// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſȷɜ j͐ʃꞇ j͑ʃᴜ ʞ ŋᷠᴜ 📃 ⧽≻

import * as THREE from "three";
import { hunanu } from "../haweh2.js";
import { kf2Qafej2 } from "./asfa-slaf.js";
import { k2fSiraq, kf2Qa5esc2Tahaq, ve3aqTahaq } from "./pukek.js";

// ⟨ ſȷɹ ŋᷠᴜ j͑ʃᴜꞇ ʌ j͑ʃͷ̗ᴜʞ 📃 ⟩
function kf2SlafKxa(sost2Raq: number, sost2L6da: number, pal6: number, tokVem2: number): Path2D {
  const kxa = new Path2D();
  for ( let kxaK2fe = 0o0; kxaK2fe <= 0o200; kxaK2fe++ ) {
    const tafkaq = kxaK2fe / 0o200 * Math.PI * 0o2;
    const cepuVem2 = Math.sin(tafkaq), kozuVem2 = Math.max(0o0, -cepuVem2);
    const ka5ik = pal6 * ( 0o24/0o100 + 0o11/0o100 * Math.sqrt(Math.abs(Math.cos(( tafkaq - Math.PI / 0o2 ) * tokVem2 / 0o2))) * ( 0o1 - kozuVem2 ) );
    const raq = sost2Raq + Math.cos(tafkaq) * ka5ik * ( 0o1 - kozuVem2 / 0o4 );
    const l6da = sost2L6da - cepuVem2 * ka5ik;
    if ( kxaK2fe === 0o0 ) kxa.moveTo(raq, l6da); else kxa.lineTo(raq, l6da);
  }
  kxa.closePath();
  return kxa;
}

// ⟨ ſȷɹ ŋᷠᴜ j͑ʃᴜꞇ ʌ ı],ɔ ɭʃɜⅎ 📃 ⟩
export function k2fF2maXet7(kuns2bana: CanvasRenderingContext2D, sost2Raq: number, sost2L6da: number,
  ka5ik: number, weh2: number, pukazWeh2: number): void {
  const xet7 = new Path2D(), sost2 = new Path2D();
  xet7.arc(sost2Raq, sost2L6da, ka5ik, 0o0, Math.PI * 0o2);
  sost2.arc(sost2Raq, sost2L6da, ka5ik * 0o6/0o10, 0o0, Math.PI * 0o2);
  k2fSiraq(kuns2bana, xet7, pukazWeh2, ka5ik / 0o20, ka5ik / 0o40);
  k2fSiraq(kuns2bana, sost2, weh2, ka5ik / 0o14, ka5ik / 0o40);
}

export function k2fSlafF2ma(kuns2bana: CanvasRenderingContext2D, pal6: number,
  weh2Cakamaha: readonly [ number, number, number ], xet7Weh2: number): void {
  kuns2bana.clearRect(0o0, 0o0, pal6, pal6);
  const kekPal6 = pal6 / 0o2;
  weh2Cakamaha.forEach(( weh2, slafK2fe ) => {
    const sost2Raq = kekPal6 * ( 0o1/0o2 + slafK2fe % 0o2 ), sost2L6da = kekPal6 * ( 0o1/0o2 + ( slafK2fe >> 0o1 ) );
    const tokVem2 = slafK2fe === 0o1 ? 0o6 : 0o5;
    k2fSiraq(kuns2bana, kf2SlafKxa(sost2Raq, sost2L6da, kekPal6, tokVem2), weh2, kekPal6 / 0o40, kekPal6 / 0o100);
    const kozuL6da = sost2L6da + kekPal6 * 0o14/0o100;
    for ( let tokK2fe = -0o1; tokK2fe <= 0o1; tokK2fe++ ) {
      const tafkaq = tokK2fe * Math.PI * 0o2 / tokVem2;
      const sahakani = kekPal6 * 0o22/0o100;
      const qafej2 = kf2Qafej2([ sost2Raq + tokK2fe * kekPal6 * 0o5/0o100, kozuL6da ],
        [ sost2Raq + Math.sin(tafkaq) * sahakani, sost2L6da - Math.cos(tafkaq) * sahakani ],
        kekPal6 / 0o50, kekPal6 * 0o5/0o100, -tokK2fe * kekPal6 / 0o40);
      kuns2bana.fillStyle = hunanu(weh2, 0o1);
      kuns2bana.fill(qafej2);
      k2fSiraq(kuns2bana, qafej2, weh2 + 0x101010, kekPal6 / 0o200, kekPal6 / 0o400);
    }
  });
  k2fF2maXet7(kuns2bana, kekPal6 * 0o3/0o2, kekPal6 * 0o3/0o2, kekPal6 * 0o34/0o100, xet7Weh2, weh2Cakamaha[0o0]);
}

export const kf2Kox2qSlafCac2sex = ve3aqTahaq((): THREE.CanvasTexture => {
  const pal6 = 0o1000;
  return kf2Qa5esc2Tahaq(pal6, pal6, ( kuns2bana ) => {
    k2fSlafF2ma(kuns2bana, pal6, [ 0xc0d0b0, 0xb0c0a0, 0xa0b890 ], 0xb87850);
  }, [ 0o1, 0o1 ], { vas2flof: THREE.ClampToEdgeWrapping });
});
