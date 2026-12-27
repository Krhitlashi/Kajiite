// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ꞁȷ̀ᴜ j͑ʃʞᴜ ʞᴜ̭ȝ 📃 ⧽≻

import * as THREE from "three";
import { kf2G2boCac2sex, type G2boKu1o } from "./xabe.js";

export type AsfaPudal = "buk2" | "wuk2" | "cel2";

const ASFAWEH2 = 0x9860c8;
const HAG2BOKU1O: Record<AsfaPudal, G2boKu1o> = {
  buk2: { weh2: ASFAWEH2, g2boVem2: 0o15, g2boSefini: 0o7/0o20, g2boTafkaq: Math.PI * 0o3/0o10, saxeP6zukani: 0o1/0o20, ruva: 0o2111 },
  wuk2: { weh2: ASFAWEH2, g2boVem2: 0o23, g2boSefini: 0o7/0o20, g2boTafkaq: Math.PI * 0o5/0o20, saxeP6zukani: 0o3/0o20, ruva: 0o2117 },
  cel2: { weh2: ASFAWEH2, g2boVem2: 0o27, g2boSefini: 0o7/0o20, g2boTafkaq: Math.PI * 0o3/0o10, saxeP6zukani: 0o1/0o10, ruva: 0o2125 },
};

const asfaG2boVecabok = new Map<AsfaPudal, THREE.CanvasTexture>();
export function qumuAsfaG2boCac2sex( pudal: AsfaPudal ): THREE.CanvasTexture {
  let cac2sex = asfaG2boVecabok.get(pudal);
  if ( !cac2sex ) {
    cac2sex = kf2G2boCac2sex(HAG2BOKU1O[pudal]);
    asfaG2boVecabok.set(pudal, cac2sex);
  }
  return cac2sex;
}
