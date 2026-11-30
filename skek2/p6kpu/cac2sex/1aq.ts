// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſᶘᴜȝ 📃 ⧽≻

import * as THREE from "three";
import { kf2P2t6zoTahaq, ve3aqTahaq } from "./pukek.js";
import { weh2Ruva } from "../haweh2.js";

const N2K1AQVEK2FE = 0o10;

export const kf2HaranCac2sex = ve3aqTahaq((): THREE.CanvasTexture => {
  const p2t6zoSefi = 0o400;
  const tahaq = kf2P2t6zoTahaq(p2t6zoSefi, p2t6zoSefi, p2t6zo => {
    const weh2Ca1ara = [ 0xa8a8a8, 0xb8b8b8, 0xc8c8c8, 0xb8b8b8 ];
    p2t6zo.fillStyle = weh2Ruva(0x989898);
    p2t6zo.fillRect(0o0, 0o0, p2t6zoSefi, p2t6zoSefi);
    const sefiTahaq = p2t6zoSefi / N2K1AQVEK2FE;
    for ( let bahaskek2 = 0o0; bahaskek2 < N2K1AQVEK2FE; bahaskek2++ ) {
      const kozonu = Math.min(bahaskek2, N2K1AQVEK2FE - 0o1 - bahaskek2);
      p2t6zo.fillStyle = weh2Ruva(weh2Ca1ara[kozonu % 0o4]);
      p2t6zo.fillRect(bahaskek2 * sefiTahaq + sefiTahaq * 0o1/0o10, 0o0,
        sefiTahaq * 0o3/0o4, p2t6zoSefi);
    }
  }, [ 0o1, 0o1 ], { s2haba: 0o4 });
  tahaq.magFilter = THREE.NearestFilter;
  tahaq.minFilter = THREE.LinearMipmapLinearFilter;
  tahaq.generateMipmaps = true;
  return tahaq;
});