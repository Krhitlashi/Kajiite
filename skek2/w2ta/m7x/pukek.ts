// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſןw ſɭɔƽ 📃 ⧽≻

import * as THREE from "three";

const pukekVecabok = new Map<string, THREE.MeshStandardMaterial>();
export function qumuVecabokPukek(kef: string, kf2Pukek: () => THREE.MeshStandardMaterial): THREE.MeshStandardMaterial {
  let pukek = pukekVecabok.get(kef);
  if ( !pukek ) { pukek = kf2Pukek(); pukekVecabok.set(kef, pukek); }
  return pukek;
}
