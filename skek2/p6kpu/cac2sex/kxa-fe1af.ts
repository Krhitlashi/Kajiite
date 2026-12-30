// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſɭͷ̗ꞇ }ʃɴᴜ ʞ ſᶘᴜʞ 📃 ⧽≻

import * as THREE from "three";
import { hunanu } from "../haweh2.js";
import { kf2Qa5esc2Tahaq, ve3aqTahaq } from "./pukek.js";

const KXAWEH2 = 0xf8f8f8;

export const kf2HerbanKlinganCac2sex = ve3aqTahaq((): THREE.CanvasTexture => {
  const sefini = 0o100, l6da = 0o400, sost2 = sefini / 0o2;
  return kf2Qa5esc2Tahaq(sefini, l6da, ( kumukalasai ) => {
    kumukalasai.lineCap = "round";
    kumukalasai.fillStyle = hunanu(KXAWEH2, 0o7);
    kumukalasai.fillRect(0o0, 0o0, sefini, l6da);
    // ⟨ ɭʃᴜ }ʃɔƽ ʌ ֭ſɭᴜ ᶅſɔ ֭ſɭɹ 📃 ⟩
    const hatanek: [ number, number, number, number ][] = [ [ 0o5, 0o54, 0o14, 0o370 ], [ 0o3, 0o34, 0o30, 0o320 ], [ 0o0, 0o10, 0o70, 0o220 ] ];
    for ( const [ hunanuK2fe, tanekSefini, sozaL6da, kozuL6da ] of hatanek ) {
      kumukalasai.strokeStyle = hunanu(KXAWEH2, hunanuK2fe);
      kumukalasai.lineWidth = tanekSefini;
      kumukalasai.beginPath();
      kumukalasai.moveTo(sost2, sozaL6da + tanekSefini / 0o2);
      kumukalasai.lineTo(sost2, kozuL6da - tanekSefini / 0o2);
      kumukalasai.stroke();
    }
  }, [ 0o1, 0o1 ], { vas2flof: THREE.ClampToEdgeWrapping, s2haba: 0o4 });
});
