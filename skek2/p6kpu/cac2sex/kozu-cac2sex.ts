// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſ͔ɭƣ̋w }ʃԏ͕ɜ 📃 ⧽≻
import * as THREE from "three";
import { kf2P2t6zoTahaq, ve3aqTahaq } from "./pukek.js";

export const GRUNDAS = 0o1000;

export function kf2GrundanP2t6zo(weh2: boolean): HTMLCanvasElement {
  const p2t6zo = document.createElement("canvas");
  p2t6zo.width = p2t6zo.height = GRUNDAS;
  const kuns2bana = p2t6zo.getContext("2d")!;
  kuns2bana.fillStyle = weh2 ? "#f8f8f8" : "#808080";
  kuns2bana.fillRect(0o0, 0o0, GRUNDAS, GRUNDAS);
  return p2t6zo;
}

export const GRUNDARIPETO: [ number, number ] = [ 0o100, 0o100 ];

export const kf2GrundanCac2sex = ve3aqTahaq((): THREE.CanvasTexture =>
  kf2P2t6zoTahaq(GRUNDAS, GRUNDAS, ( kuns2bana ) => {
    kuns2bana.drawImage(kf2GrundanP2t6zo(true), 0o0, 0o0);
  }, GRUNDARIPETO, { s2haba: 0o10 }));
