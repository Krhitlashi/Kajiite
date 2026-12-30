// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ı],ᴜ̭ᴜ ʃɔ ſȷɹ ŋᷠᴜ 📃 ⧽≻

import * as THREE from "three";
import { kf2Sakxo } from "../caq2q.js";
import { k2fSiraq, k2fSiraqTahaq, kf2Qa5esc2Tahaq, kf2S2gelK6h6, ve3aqTahaq } from "./pukek.js";

// ⟨ ſȷɹ ŋᷠᴜ j͑ʃᴜꞇ ʌ ֭ſɭᴜ ſɭɹ ſןᴜ 📃 ⟩
function kf2K2paTahaq(pal6: number, weh2Ks2bu: readonly number[], ruva: number, vek2fe: number): HTMLCanvasElement {
  const tahaq = document.createElement("canvas");
  tahaq.width = tahaq.height = pal6;
  k2fSiraqTahaq(tahaq.getContext("2d")!, weh2Ks2bu, ruva, vek2fe, vek2fe);
  return tahaq;
}

export const kf2Kox2qSlafCac2sex = ve3aqTahaq((): THREE.CanvasTexture => {
  const pal6 = 0o1000;
  return kf2Qa5esc2Tahaq(pal6, pal6, ( kuns2bana ) => {
    const sakxo = kf2Sakxo(0o5233);
    kuns2bana.drawImage(kf2K2paTahaq(pal6, [ 0x808078, 0x888880, 0x787878 ], 0o5235, 0o5), 0o0, 0o0);
    const hak2pa = [
      kf2K2paTahaq(pal6, [ 0xc8d0a0, 0xd0d8a8, 0xc0c898 ], 0o5236, 0o14),
      kf2K2paTahaq(pal6, [ 0xc8d0c0, 0xd0d8c8, 0xc0c8b8 ], 0o5237, 0o16),
    ];
    const hatN2k: [ number, number, number ][] = [
      [ 0o24, 0o27, 0o17 ], [ 0o55, 0o22, 0o14 ], [ 0o46, 0o53, 0o17 ], [ 0o15, 0o57, 0o12 ], [ 0o70, 0o43, 0o7 ], [ 0o41, 0o7, 0o6 ],
    ];
    hatN2k.forEach(( [ raq, l6da, ka5ik ], n2kK2fe ) => {
      const sost2Raq = raq / 0o100 * pal6, sost2L6da = l6da / 0o100 * pal6, kxaKa5ik = ka5ik / 0o100 * pal6;
      const xafanitapu = sakxo() * Math.PI * 0o2, x6miVek2fe = 0o5 + n2kK2fe % 0o3;
      k2fSiraq(kuns2bana, kf2S2gelK6h6(sost2Raq, sost2L6da, kxaKa5ik, x6miVek2fe, 0o6/0o100, xafanitapu),
        0x687060, pal6 / 0o400, pal6 / 0o1000);
      kuns2bana.save();
      kuns2bana.clip(kf2S2gelK6h6(sost2Raq, sost2L6da, kxaKa5ik * 0o7/0o10, x6miVek2fe, 0o6/0o100, xafanitapu));
      kuns2bana.drawImage(hak2pa[n2kK2fe % 0o2], 0o0, 0o0);
      kuns2bana.restore();
      const xet7Vem2 = ka5ik >> 0o1;
      for ( let xet7K2fe = 0o0; xet7K2fe < xet7Vem2; xet7K2fe++ ) {
        const tafkaq = xet7K2fe * Math.PI * 0o2 * 0o47/0o100 + xafanitapu;
        const h6kuni = kxaKa5ik * 0o5/0o10 * Math.sqrt(( xet7K2fe + 0o1/0o2 ) / xet7Vem2);
        const xet7 = new Path2D();
        xet7.arc(sost2Raq + Math.cos(tafkaq) * h6kuni, sost2L6da + Math.sin(tafkaq) * h6kuni, pal6 / 0o100 * ( 0o3/0o4 + sakxo() / 0o2 ), 0o0, Math.PI * 0o2);
        k2fSiraq(kuns2bana, xet7, n2kK2fe % 0o2 ? 0x886858 : 0x585850, pal6 / 0o1000, pal6 / 0o2000);
      }
    });
  }, [ 0o1, 0o1 ], { vas2flof: THREE.MirroredRepeatWrapping });
});
