// ≺⧼ ſ͕ɭɜ ı],ᴜ ʌ ŋᷠɜⅎᶗ‹ 📃 ⧽≻
import type * as THREE from "three";
import { kf2Ts6f6 } from "./16f6.js";
import { kf2Fasw2d2 } from "./fasw2d2.js";
import { kf2Pik } from "./pik.js";
import { kf2K2n2niCakamaha } from "../k2n2ni.js";
import { tsekeQa12ke, type MangxajxVop2 } from "./vop2.js";

export function kf2M7xCakamaha( vop2: MangxajxVop2 ): THREE.Group {
  if ( tsekeQa12ke(vop2) ) return kf2K2n2niCakamaha(vop2.key);
  if ( vop2.key.startsWith("fok") ) return kf2Ts6f6(vop2);
  return vop2.key.startsWith("tla") ? kf2Fasw2d2(vop2) : kf2Pik();
}
