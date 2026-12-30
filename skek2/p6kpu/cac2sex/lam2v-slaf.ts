// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͐ʃᴜ ŋᷠɹ j͑ʃ'ɔ˞ͷ̗ʞ 📃 ⧽≻
import * as THREE from "three";
import { hunanu } from "../haweh2.js";
import { kf2Qa5esc2Tahaq, ve3aqTahaq } from "./pukek.js";

const SLAFSEFINI = 0o1000, SLAFL6DA = 0o600;
const SLAFWEH2 = 0xa0b878;

// ⟨ j͑ʃͷ̗ᴜʞ 📃 ⟩
function kf2SlafK6h6( pukaz: number ): Path2D {
  const k6h6 = new Path2D(), sost2 = SLAFL6DA / 0o2, kaye = sost2 - 0o14 - pukaz;
  const kozui = 0o34 + pukaz * 0o3/0o4, sozui = SLAFSEFINI - 0o20 - pukaz * 0o2;
  k6h6.moveTo(kozui, sost2);
  k6h6.bezierCurveTo(kozui, sost2 - kaye * 0o3/0o4, kozui + 0o50, sost2 - kaye, kozui + 0o164, sost2 - kaye);
  k6h6.bezierCurveTo(kozui + 0o346, sost2 - kaye, sozui - 0o132, sost2 - kaye / 0o4, sozui, sost2);
  k6h6.bezierCurveTo(sozui - 0o132, sost2 + kaye / 0o4, kozui + 0o346, sost2 + kaye, kozui + 0o164, sost2 + kaye);
  k6h6.bezierCurveTo(kozui + 0o50, sost2 + kaye, kozui, sost2 + kaye * 0o3/0o4, kozui, sost2);
  k6h6.closePath();
  return k6h6;
}

export const kf2Lam2vnSlafCac2sex = ve3aqTahaq((): THREE.CanvasTexture =>
  kf2Qa5esc2Tahaq(SLAFSEFINI, SLAFL6DA, ( kumukalasai ) => {
    const sost2 = SLAFL6DA / 0o2;
    kumukalasai.clearRect(0o0, 0o0, SLAFSEFINI, SLAFL6DA);
    kumukalasai.lineCap = "round";
    // ⟨ ɭʃᴜ }ʃɔƽ ʌ ֭ſɭᴜ ᶅſɔ ֭ſɭɹ 📃 ⟩
    for ( const [ pukaz, hunanuK2fe ] of [ [ 0o0, 0o5 ], [ 0o22, 0o2 ], [ 0o46, 0o1 ] ] ) {
      kumukalasai.fillStyle = hunanu(SLAFWEH2, hunanuK2fe);
      kumukalasai.fill(kf2SlafK6h6(pukaz));
    }
    const k2fTapu = ( sefini: number, hunanuK2fe: number ): void => {
      kumukalasai.strokeStyle = hunanu(SLAFWEH2, hunanuK2fe);
      kumukalasai.lineWidth = sefini;
      kumukalasai.beginPath();
      kumukalasai.moveTo(0o10, sost2);
      kumukalasai.lineTo(SLAFSEFINI - 0o144, sost2);
      for ( const kaye of [ -0o1, 0o1 ] ) {
        for ( const [ saxeni, sahakani ] of [ [ 0o140, 0o134 ], [ 0o260, 0o124 ], [ 0o400, 0o64 ] ] ) {
          kumukalasai.moveTo(saxeni, sost2);
          kumukalasai.quadraticCurveTo(saxeni + sahakani * 0o5/0o10, sost2 + kaye * sahakani * 0o3/0o10, saxeni + sahakani * 0o7/0o10, sost2 + kaye * sahakani);
        }
      }
      kumukalasai.stroke();
    };
    k2fTapu(0o32, 0o0);
    k2fTapu(0o11, 0o4);
  }, [ 0o1, 0o1 ], { vas2flof: THREE.ClampToEdgeWrapping, s2haba: 0o4 }));
