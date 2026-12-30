// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſɟэᶗ‹ 📃 ⧽≻
import * as THREE from "three";
import { hunanu } from "../haweh2.js";
import { kf2Qa5esc2Tahaq, ve3aqTahaq } from "./pukek.js";

const C6XWEH2 = 0x88d0b8;

// ⟨ ɭʃɜƽ ʌ ֭ſɭᴜ ɭʃᴜ }ʃɔƽ 📃 ⟩
export const kf2MuskanCac2sex = ve3aqTahaq((): THREE.CanvasTexture => {
  const sefini = 0o200, l6da = 0o400, x6miVek2fe = 0o3;
  return kf2Qa5esc2Tahaq(sefini, l6da, ( kumukalasai ) => {
    kumukalasai.fillStyle = hunanu(C6XWEH2, 0o7);
    kumukalasai.fillRect(0o0, 0o0, sefini, l6da);
    const hatanek: [ number, number ][] = [ [ 0o5, 0o7/0o10 ], [ 0o4, 0o5/0o10 ], [ 0o2, 0o3/0o10 ], [ 0o0, 0o3/0o20 ] ];
    for ( const [ hunanuK2fe, kozuP6zukani ] of hatanek ) {
      kumukalasai.fillStyle = hunanu(C6XWEH2, hunanuK2fe);
      kumukalasai.beginPath();
      kumukalasai.moveTo(0o0, 0o0);
      for ( let raq = 0o0; raq <= sefini; raq += 0o2 ) {
        kumukalasai.lineTo(raq, l6da * ( kozuP6zukani + Math.sin(raq / sefini * x6miVek2fe * Math.PI * 0o2 + kozuP6zukani * 0o20) / 0o140 ));
      }
      kumukalasai.lineTo(sefini, 0o0);
      kumukalasai.fill();
    }
  }, [ 0o1, 0o1 ], { s2haba: 0o4 });
});
