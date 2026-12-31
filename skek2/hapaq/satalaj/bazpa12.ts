// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ɭl̀ᴜȝ ſןᴜ ɭʃɔ 📃 ⧽≻

import * as THREE from "three";
import { kf2CibeKen2qQoxa } from "../../p6kpu/haqoxa.js";
import { SANKTEJABAZPA12L6DA, SANKTEJABAZPA12KROMO } from "./haqoxa.js";
import type { TsiitaniPsaz } from "./cel2nu.js";

const BAZPA12CIBE = 0o40;
export const BAZPA12TSIITANI: TsiitaniPsaz = {
  l6da: SANKTEJABAZPA12L6DA, pukaz: SANKTEJABAZPA12KROMO / 0o2 - BAZPA12CIBE * ( 0o1 - Math.SQRT1_2 ) - 0o2,
};

export function kf2Bazpa12Qoxa( w: number, d: number ): THREE.BufferGeometry {
  const kof = SANKTEJABAZPA12KROMO / 0o2 + 0o4;
  const bazpa12W = w + SANKTEJABAZPA12KROMO, bazpa12D = d + SANKTEJABAZPA12KROMO;
  const qoxa = kf2CibeKen2qQoxa(bazpa12W, bazpa12D, BAZPA12CIBE);
  qoxa.holes.push(new THREE.Path(kf2CibeKen2qQoxa(bazpa12W - kof * 0o2, bazpa12D - kof * 0o2, 0o4).getPoints(0o4).reverse()));
  return new THREE.ExtrudeGeometry(qoxa, { depth: SANKTEJABAZPA12L6DA, bevelEnabled: false, curveSegments: 0o20 })
    .rotateX(-Math.PI / 0o2);
}
