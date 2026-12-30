// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſᶘᴜȝ 📃 ⧽≻

import * as THREE from "three";
import { kf2Qa5esc2Tahaq, ve3aqTahaq } from "./pukek.js";
import { weh2Ruva } from "../haweh2.js";

// ⟨ j͑ʃᴜƽ ʌ ſᶘᴜȝ 📃 ⟩
const HAN2K1AQSAK: [ weh2: number, sefini: number, sak: [ sefi: number, kozunu: number, koto: number ][] ][] = [
  [ 0xc8c8c8, 0o32, [ [ 0o100, 0o14, 0o354 ], [ 0o264, -0o40, 0o210 ], [ 0o264, 0o260, 0o440 ], [ 0o334, 0o70, 0o330 ] ] ],
  [ 0xf8f8f8, 0o10, [ [ 0o100, 0o34, 0o230 ], [ 0o100, 0o264, 0o334 ], [ 0o264, -0o40, 0o170 ], [ 0o264, 0o300, 0o440 ], [ 0o334, 0o120, 0o310 ] ] ],
];

export const kf2HaranCac2sex = ve3aqTahaq((): THREE.CanvasTexture => {
  const qa5esc2Sefi = 0o400;
  const tahaq = kf2Qa5esc2Tahaq(qa5esc2Sefi, qa5esc2Sefi, qa5esc2 => {
    qa5esc2.fillStyle = weh2Ruva(0x686868);
    qa5esc2.fillRect(0o0, 0o0, qa5esc2Sefi, qa5esc2Sefi);
    qa5esc2.fillStyle = weh2Ruva(0x989898);
    for ( const sefi of [ 0o0, 0o200 ] ) qa5esc2.fillRect(sefi + 0o14, 0o0, 0o200 - 0o30, qa5esc2Sefi);
    qa5esc2.lineCap = "round";
    for ( const [ weh2, sefini, hasak ] of HAN2K1AQSAK ) {
      qa5esc2.strokeStyle = weh2Ruva(weh2);
      qa5esc2.lineWidth = sefini;
      for ( const [ sefi, kozunu, koto ] of hasak ) {
        qa5esc2.beginPath();
        qa5esc2.moveTo(sefi, kozunu);
        qa5esc2.lineTo(sefi, koto);
        qa5esc2.stroke();
      }
    }
  }, [ 0o1, 0o1 ], { s2haba: 0o4 });
  tahaq.minFilter = THREE.LinearMipmapLinearFilter;
  tahaq.generateMipmaps = true;
  return tahaq;
});
