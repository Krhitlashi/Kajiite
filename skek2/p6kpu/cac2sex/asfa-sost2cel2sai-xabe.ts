// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ꞁȷ̀ᴜ j͑ʃʞᴜ ɔ˞ j͑ʃƨɹ ſɟɔ j͐ʃɹ j͑ʃᴜꞇ ᶗ‹ ʃɔ 📃 ⧽≻

import * as THREE from "three";
import { hunanu } from "../haweh2.js";
import { kf2G2boCac2sex } from "./xabe.js";

export const asfaSost2cel2saiVecabok = new Map<boolean, THREE.CanvasTexture>();

export function qumuAsfaSost2cel2saiCac2sex(t6f: boolean = false): THREE.CanvasTexture {
  const vecabokCac2sex = asfaSost2cel2saiVecabok.get(t6f);
  if ( vecabokCac2sex ) return vecabokCac2sex;
  const cac2sex = kf2G2boCac2sex({
    p2t6zoPal6: 0o340,
    g2boVek2fe: t6f ? 0o36 : 0o42,
    g2boPal6: 0o75/0o100,
    g2boTafkaq: 0o35/0o100,
    g2boX6mi: 0o1/0o10,
    g2boPal6Cet2: t6f ? 0o3/0o20 : 0o7/0o40,
    x6miL6dax6misai: t6f ? 0o3/0o20 : 0o17/0o100,
    x6miVek2fe: 0o123/0o40,
    g2boWeh2Kf2: ( vem2, kox2q ) =>
      `rgb(${Math.round(0o150 + vem2 * 0o126 + ( kox2q > 0o0 ? 0o20 : 0o0 ))},${Math.round(0o74 + vem2 * 0o76)},${Math.round(0o236 + vem2 * 0o122)})`,
    g2boKozunu: hunanu(0x683898, 0o3, 0o35/0o100),
    qafej2: "rgba(208,176,240,0.28)",
    sost2cel2sai: "#482868",
    sost2cel2saiPal6: 0o3,
  });
  asfaSost2cel2saiVecabok.set(t6f, cac2sex);
  return cac2sex;
}
