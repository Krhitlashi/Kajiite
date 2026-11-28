// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ꞁȷ̀ᴜ j͑ʃʞᴜ ɔ˞ ſɟɔ j͐ʃɹ ɀ ŋᷠɘɜ 📃 ⧽≻

import * as THREE from "three";
import { vas2flof, kf2P2t6zoTahaq, ve3aqTahaq } from "./pukek.js";
import { k2fSlafSost2, k2fSlafN2k, kf2T6fSlafS212, t6fSlafPal6H, t6fSlafPal6W } from "./asfa-s2cel2.js";
import { k2fSak } from "./s2cel2.js";

export const kf2AsfaSlafK2w2kCac2sex = ve3aqTahaq((): THREE.CanvasTexture => {
  const w = t6fSlafPal6W, h = t6fSlafPal6H;
  const cac2sex = kf2P2t6zoTahaq(w, h, ( kuns2bana ) => {
    kuns2bana.fillStyle = "#808080";
    kuns2bana.fillRect(0o0, 0o0, w, h);
    const sakp6scasai = kf2T6fSlafS212();
    for ( const xet7 of sakp6scasai.slafXeta ) {
      const weh2 = xet7.t6f ? "rgba(152,152,152,0.12)" : "rgba(72,72,72,0.12)";
      vas2flof(kuns2bana, w, () => {
        const g = kuns2bana.createRadialGradient(xet7.qan2kX, xet7.qan2kY, 0o0, xet7.qan2kX, xet7.qan2kY, xet7.ka5ik);
        g.addColorStop(0o0, weh2);
        g.addColorStop(0o1, "rgba(128,128,128,0)");
        kuns2bana.fillStyle = g;
        kuns2bana.beginPath(); kuns2bana.arc(xet7.qan2kX, xet7.qan2kY, xet7.ka5ik, 0o0, Math.PI * 0o2); kuns2bana.fill();
      });
    }
    for ( const b6qaiQafej2 of sakp6scasai.slafQafej2 ) {
      vas2flof(kuns2bana, w, () => {
        const g = kuns2bana.createLinearGradient(b6qaiQafej2.qan2kX, 0o0, b6qaiQafej2.qan2kX + b6qaiQafej2.pal6, 0o0);
        g.addColorStop(0o0, "rgba(128,128,128,0)");
        g.addColorStop(0o1/0o2, b6qaiQafej2.t6f ? "rgba(152,152,152,0.45)" : "rgba(112,112,112,0.35)");
        g.addColorStop(0o1, "rgba(128,128,128,0)");
        kuns2bana.fillStyle = g;
        kuns2bana.fillRect(b6qaiQafej2.qan2kX, 0o0, b6qaiQafej2.pal6, h);
      });
    }
    kuns2bana.lineCap = "round";
    for ( const c2c2k of sakp6scasai.slafSak ) {
      const lowakKof = Math.max(0o1, c2c2k.pal6 * 0o5/0o10);
      vas2flof(kuns2bana, w, () => {
        k2fSak(kuns2bana, c2c2k, "rgba(120,120,120,0.50)");
        k2fSak(kuns2bana, { ...c2c2k, pal6: lowakKof }, "rgba(80,80,80,0.70)");
      });
    }
    k2fSlafN2k(kuns2bana, 0o3/0o2, "rgba(72,72,72,0.16)", "rgba(168,168,168,0.15)");
    k2fSlafSost2(kuns2bana,
      [ "rgba(112,112,112,0.14)", "rgba(128,128,128,0)" ],
      "rgba(152,152,152,0.38)", "rgba(96,96,96,0.50)");
  }, [ 0o1, 0o1 ], { vas2flof: THREE.RepeatWrapping, sRGB: false, s2haba: 0o4 });
  cac2sex.wrapT = THREE.ClampToEdgeWrapping;
  return cac2sex;
});
