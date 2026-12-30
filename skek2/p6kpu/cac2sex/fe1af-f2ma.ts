// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſȷɔ ſᶘᴜʞ ſȷɹ ŋᷠᴜ 📃 ⧽≻

import * as THREE from "three";
import { hunanu } from "../haweh2.js";
import { k2fSiraq, kf2Qa5esc2Tahaq, ve3aqTahaq } from "./pukek.js";
import { k2fF2maXet7 } from "./slaf-f2ma.js";

// ⟨ ſȷɹ ŋᷠᴜ j͑ʃᴜꞇ ʌ ſɟɔȝ 📃 ⟩
function k2fTokCeq(kuns2bana: CanvasRenderingContext2D, sefini: number, l6da: number, weh2: number): void {
  const tapuVek2fe = 0o2, cepuVek2fe = 0o4;
  const kekSefini = sefini / tapuVek2fe, kekL6da = l6da / cepuVek2fe, xal = sefini / 0o40;
  kuns2bana.fillStyle = hunanu(weh2, 0o4);
  kuns2bana.fillRect(0o0, 0o0, sefini, l6da);
  for ( let cepuK2fe = -0o1; cepuK2fe <= cepuVek2fe; cepuK2fe++ ) {
    for ( let tapuK2fe = 0o0; tapuK2fe < tapuVek2fe; tapuK2fe++ ) {
      const ceq = new Path2D();
      ceq.roundRect(tapuK2fe * kekSefini + xal, ( cepuK2fe + tapuK2fe / 0o2 ) * kekL6da + xal,
        kekSefini - xal * 0o2, kekL6da - xal * 0o2, kekSefini * 0o3/0o10);
      k2fSiraq(kuns2bana, ceq, weh2, sefini / 0o40, sefini / 0o200);
    }
  }
}

export const kf2TokF2maCac2sex = ve3aqTahaq((): THREE.CanvasTexture => {
  const pal6 = 0o400;
  return kf2Qa5esc2Tahaq(pal6, pal6, ( kuns2bana ) => {
    const kekPal6 = pal6 / 0o2, tokWeh2 = 0xd0d8c0;
    kuns2bana.fillStyle = hunanu(tokWeh2, 0o4);
    kuns2bana.fillRect(0o0, 0o0, pal6, pal6);
    k2fF2maXet7(kuns2bana, kekPal6 * 0o3/0o2, kekPal6 / 0o2, kekPal6 / 0o2, 0xc06848, 0xb05840);
    k2fF2maXet7(kuns2bana, kekPal6 * 0o3/0o2, kekPal6 * 0o3/0o2, kekPal6 / 0o2, 0xa8b898, tokWeh2);
    kuns2bana.save();
    kuns2bana.beginPath();
    kuns2bana.rect(0o0, 0o0, kekPal6, pal6);
    kuns2bana.clip();
    k2fTokCeq(kuns2bana, kekPal6, pal6, tokWeh2);
    kuns2bana.restore();
  }, [ 0o1, 0o1 ], { vas2flof: THREE.ClampToEdgeWrapping });
});
