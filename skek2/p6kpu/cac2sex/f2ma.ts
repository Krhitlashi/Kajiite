// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſȷɹ ŋᷠᴜ 📃 ⧽≻

import * as THREE from "three";
import { k2fSlafF2ma } from "./slaf-f2ma.js";
import { ve3aqTahaq } from "./pukek.js";

export let likenaP2t6zo: HTMLCanvasElement | null = null;

export function kf2LikenanP2t6zo(): HTMLCanvasElement {
  if ( likenaP2t6zo ) return likenaP2t6zo;
  const s = 0o400;
  const kanvasa = document.createElement("canvas");
  kanvasa.width = kanvasa.height = s;
  k2fSlafF2ma(kanvasa.getContext("2d")!, s, [ 0xc8d8b8, 0xb8c8a8, 0xd0d8a0 ], 0xb89868);
  likenaP2t6zo = kanvasa;
  return kanvasa;
}

export const kf2LikenanCac2sex = ve3aqTahaq((): THREE.CanvasTexture => {
  const cac2sex = new THREE.CanvasTexture(kf2LikenanP2t6zo());
  cac2sex.colorSpace = THREE.SRGBColorSpace;
  return cac2sex;
});
