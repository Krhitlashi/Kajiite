// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſᶘᴜȝ 📃 ⧽≻

import * as THREE from "three";
import { kf2P2t6zoTahaq, ve3aqTahaq } from "./pukek.js";
import { weh2Ruva } from "../haweh2.js";

// ⟨ j͑ʃᴜƽ ʌ ſᶘᴜȝ 📃 ⟩
const HAN2K1AQSAK: [ weh2: number, sefini: number, sak: [ sefi: number, kozunu: number, koto: number ][] ][] = [
  [ 0xc8c8c8, 0o32, [ [ 0o100, 0o14, 0o354 ], [ 0o264, -0o40, 0o210 ], [ 0o264, 0o260, 0o440 ], [ 0o334, 0o70, 0o330 ] ] ],
  [ 0xf8f8f8, 0o10, [ [ 0o100, 0o34, 0o230 ], [ 0o100, 0o264, 0o334 ], [ 0o264, -0o40, 0o170 ], [ 0o264, 0o300, 0o440 ], [ 0o334, 0o120, 0o310 ] ] ],
];

export const kf2HaranCac2sex = ve3aqTahaq((): THREE.CanvasTexture => {
  const p2t6zoSefi = 0o400;
  const tahaq = kf2P2t6zoTahaq(p2t6zoSefi, p2t6zoSefi, p2t6zo => {
    p2t6zo.fillStyle = weh2Ruva(0x686868);
    p2t6zo.fillRect(0o0, 0o0, p2t6zoSefi, p2t6zoSefi);
    p2t6zo.fillStyle = weh2Ruva(0x989898);
    for ( const sefi of [ 0o0, 0o200 ] ) p2t6zo.fillRect(sefi + 0o14, 0o0, 0o200 - 0o30, p2t6zoSefi);
    p2t6zo.lineCap = "round";
    for ( const [ weh2, sefini, hasak ] of HAN2K1AQSAK ) {
      p2t6zo.strokeStyle = weh2Ruva(weh2);
      p2t6zo.lineWidth = sefini;
      for ( const [ sefi, kozunu, koto ] of hasak ) {
        p2t6zo.beginPath();
        p2t6zo.moveTo(sefi, kozunu);
        p2t6zo.lineTo(sefi, koto);
        p2t6zo.stroke();
      }
    }
  }, [ 0o1, 0o1 ], { s2haba: 0o4 });
  tahaq.minFilter = THREE.LinearMipmapLinearFilter;
  tahaq.generateMipmaps = true;
  return tahaq;
});
