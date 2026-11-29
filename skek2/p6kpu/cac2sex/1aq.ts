// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſᶘᴜȝ 📃 ⧽≻

import * as THREE from "three";
import { vas2flof, kf2P2t6zoTahaq, ve3aqTahaq } from "./pukek.js";

export const kf2HaranCac2sex = ve3aqTahaq((): THREE.CanvasTexture => {
  const p2t6zoSefi = 0o400;
  return kf2P2t6zoTahaq(p2t6zoSefi, p2t6zoSefi, p2t6zo => {
    const weh2Ca1ara = [ "#606060", "#888888", "#d8d8d8", "#e8e8e8" ];
    p2t6zo.fillStyle = "#b8b8b8";
    p2t6zo.fillRect(0o0, 0o0, p2t6zoSefi, p2t6zoSefi);
    p2t6zo.lineCap = "round";
    p2t6zo.lineJoin = "round";
    for ( let bahaskek2 = 0o0; bahaskek2 < 0o100; bahaskek2++ ) {
      const sefi = ( bahaskek2 + 0o1/0o2 ) * p2t6zoSefi / 0o100;
      const s2sabo = Math.sin(bahaskek2 * 0o5) * p2t6zoSefi / 0o100;
      p2t6zo.strokeStyle = weh2Ca1ara[bahaskek2 % weh2Ca1ara.length];
      p2t6zo.lineWidth = bahaskek2 % 0o4 === 0o0 ? 0o2 : 0o1;
      vas2flof(p2t6zo, p2t6zoSefi, () => {
        p2t6zo.beginPath();
        p2t6zo.moveTo(sefi, 0o0);
        p2t6zo.bezierCurveTo(sefi + s2sabo, p2t6zoSefi * 0o1/0o4,
          sefi - s2sabo, p2t6zoSefi * 0o3/0o4, sefi + s2sabo * 0o1/0o2, p2t6zoSefi);
        p2t6zo.stroke();
      });
    }
  }, [ 0o3, 0o1 ], { s2haba: 0o4 });
});
