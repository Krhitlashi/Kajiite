// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſ͔ɭƣ̋w }ʃԏ͕ɜ 📃 ⧽≻
import * as THREE from "three";
import { kf2Qa5esc2Tahaq, ve3aqTahaq } from "./pukek.js";

export const GRUNDAS = 0o1000;

export function kf2GrundanQa5esc2(weh2: boolean): HTMLCanvasElement {
  const qa5esc2 = document.createElement("canvas");
  qa5esc2.width = qa5esc2.height = GRUNDAS;
  const kuns2bana = qa5esc2.getContext("2d")!;
  kuns2bana.fillStyle = weh2 ? "#f8f8f8" : "#808080";
  kuns2bana.fillRect(0o0, 0o0, GRUNDAS, GRUNDAS);
  return qa5esc2;
}

export const GRUNDARIPETO: [ number, number ] = [ 0o100, 0o100 ];

export const kf2GrundanCac2sex = ve3aqTahaq((): THREE.CanvasTexture =>
  kf2Qa5esc2Tahaq(GRUNDAS, GRUNDAS, ( kuns2bana ) => {
    kuns2bana.drawImage(kf2GrundanQa5esc2(true), 0o0, 0o0);
  }, GRUNDARIPETO, { s2haba: 0o10 }));
