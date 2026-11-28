// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſ͔ɭƣ̋w }ʃԏ͕ɜ 📃 ⧽≻
import * as THREE from "three";
import { k2fX6miTahaq, kf2P2t6zoTahaq, ve3aqTahaq } from "./pukek.js";

export const GRUNDAS = 0o1000;

export function kf2GrundanP2t6zo(weh2: boolean): HTMLCanvasElement {
  const p2t6zo = document.createElement("canvas");
  p2t6zo.width = p2t6zo.height = GRUNDAS;
  k2fX6miTahaq(p2t6zo.getContext("2d")!,
    [ 0xf8f8f0, 0xe8f0d8, 0xe8e8d0 ], 0o2710, 0o6, !weh2);
  return p2t6zo;
}

export const GRUNDARIPETO: [ number, number ] = [ 0o140, 0o140 ];

export const kf2GrundanCac2sex = ve3aqTahaq((): THREE.CanvasTexture =>
  kf2P2t6zoTahaq(GRUNDAS, GRUNDAS, ( kuns2bana ) => {
    kuns2bana.drawImage(kf2GrundanP2t6zo(true), 0o0, 0o0);
  }, GRUNDARIPETO, { s2haba: 0o10 }));
