// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ꞁȷ̀ᴜ j͑ʃʞᴜ ʞᴜ̭ȝ 📃 ⧽≻

import * as THREE from "three";
import { hunanu } from "../haweh2.js";
import { kf2G2boCac2sex } from "./xabe.js";

export const asfaG2boVecabok = new Map<boolean, THREE.CanvasTexture>();

export function qumuAsfaG2boCac2sex(t6f: boolean = false): THREE.CanvasTexture {
  const vecabokCac2sex = asfaG2boVecabok.get(t6f);
  if ( vecabokCac2sex ) return vecabokCac2sex;
  const cac2sex = kf2G2boCac2sex({
    p2t6zoPal6: 0o400,
    g2boVek2fe: t6f ? 0o26 : 0o22,
    g2boPal6: t6f ? 0o67/0o100 : 0o77/0o100,
    g2boTafkaq: 0o33/0o100,
    g2boX6mi: 0o1/0o10,
    g2boPal6Cet2: t6f ? 0o3/0o20 : 0o17/0o100,
    x6miL6dax6misai: t6f ? 0o3/0o20 : 0o21/0o100,
    x6miVek2fe: 0o115/0o40,
    g2boWeh2Kf2: ( vem2, kox2q ) =>
      `rgb(${Math.round(0o140 + vem2 * 0o130 + ( kox2q > 0o0 ? 0o20 : 0o0 ))},${Math.round(0o70 + vem2 * 0o76)},${Math.round(0o226 + vem2 * 0o124)})`,
    g2boKozunu: hunanu(0x603890, 0o3, 0o35/0o100),
    qafej2: "rgba(208,176,240,0.30)",
    sost2cel2sai: "#482868",
    sost2cel2saiPal6: 0o4,
  });
  asfaG2boVecabok.set(t6f, cac2sex);
  return cac2sex;
}
