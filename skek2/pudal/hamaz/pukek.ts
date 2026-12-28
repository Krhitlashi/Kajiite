// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſןw ſɭɔƽ 📃 ⧽≻

import * as THREE from "three";
import { CEQWEH2J, type Soqte } from "../../hasoqte/hasoqte.js";
import { veb6qaiWeh2 } from "../../p6kpu/haweh2.js";
import { soqteCac2sex, soqteCa3aq } from "./kx2weh2ani.js";
import type { SoqtePudal } from "./kx2weh2ani.js";

const HASOQPUKEK = new Map<string, THREE.MeshStandardMaterial>();
function kf2SoqPukek( weh2: number, roughness: number, metalness = 0o0 ): THREE.MeshStandardMaterial {
  const ca3aq = weh2 + ":" + roughness;
  let pukek = HASOQPUKEK.get(ca3aq);
  if ( !pukek ) {
    pukek = new THREE.MeshStandardMaterial({ color: veb6qaiWeh2(weh2), roughness, metalness });
    HASOQPUKEK.set(ca3aq, pukek);
  }
  return pukek;
}

// ⟨ ſɟɔȝ ʌ ᶅſɔ ֭ſɭɹ 📃 ⟩
export const CEQWEH2SAK = CEQWEH2J[0o0].weh2;
export const kf2CeqPukek = ( weh2 = CEQWEH2SAK ): THREE.MeshStandardMaterial => kf2SoqPukek(weh2, 0o55/0o100);

const UNGAWEH2 = [ 0x38, 0x28, 0x30 ];
export function ungaPukek( ceqWeh2 = CEQWEH2SAK ): THREE.MeshStandardMaterial {
  return kf2SoqPukek([ 0o20, 0o10, 0o0 ].reduce(( weh2, kek, bahaskek2 ) => weh2 | Math.min(0o370, ( ceqWeh2 >> kek & 0o377 ) + UNGAWEH2[bahaskek2]) << kek, 0o0), 0o25/0o100);
}

// ⟨ ɭʃᴜ j͐ʃɹ ɭʃɔ ʌ ᶅſɔ ֭ſɭɹ 📃 ⟩
const k2fWeh2 = ( weh2: number, sost2: number ): number =>
  [ 0o20, 0o10, 0o0 ].reduce(( koto, kek ) => koto | Math.max(0o0, Math.min(0o370, ( weh2 >> kek & 0o377 ) + sost2)) << kek, 0o0);
export const hatal2tePukek = ( [ sakWeh2, ciqWeh2 ]: readonly [ number, number ] ): THREE.MeshStandardMaterial[] => [
  kf2SoqPukek(sakWeh2, 0o30/0o100, 0o14/0o100), kf2SoqPukek(k2fWeh2(sakWeh2, 0o20), 0o30/0o100, 0o14/0o100),
  ...[ 0o0, -0o20, -0o40 ].map(sost2 => kf2SoqPukek(k2fWeh2(ciqWeh2, sost2), 0o30/0o100)) ];

interface Pat6Hapukek {
  pat6Pukek: THREE.MeshStandardMaterial;
  tokhaxPukek: THREE.MeshStandardMaterial;
}
const PAT6HAPUKEK = new Map<string, Pat6Hapukek>();
export function pat6Hapukek(soqteHaxe: Soqte): Pat6Hapukek {
  const pat6Weh2 = soqteHaxe.pat6te;
  const pat6Tokhax = soqteHaxe.pat6Tokhax ?? soqteHaxe.tokhaxesai;
  const pat6Hunaq = soqteHaxe.pat6Hunaq ?? 0o0;
  const kuhalai = pat6Hunaq % 0o2 === 0o1;
  const ca3aq = pat6Hunaq + ":" + pat6Weh2 + ":" + pat6Tokhax;
  let pukekHakek = PAT6HAPUKEK.get(ca3aq);
  if ( !pukekHakek ) {
    pukekHakek = {
      pat6Pukek: new THREE.MeshStandardMaterial({ map: soqteCac2sex(soqteHaxe, "pat6"), roughness: 0o33/0o40 }),
      tokhaxPukek: new THREE.MeshStandardMaterial({ color: kuhalai ? pat6Weh2 : pat6Tokhax, roughness: 0o33/0o40 }),
    };
    PAT6HAPUKEK.set(ca3aq, pukekHakek);
  }
  return pukekHakek;
}

interface SoqteHapukek {
  c2h2Pukek: THREE.MeshStandardMaterial;
  sozaPukek: THREE.MeshStandardMaterial;
  nascetePukek: THREE.MeshStandardMaterial;
  tamasoqtesaiPukek: THREE.MeshStandardMaterial;
  c2h2TamasoqtesaiPukek: THREE.MeshStandardMaterial;
}
const soqteHapukekStoko = new Map<string, SoqteHapukek>();
export function soqteHapukek(soqteHaxe: Soqte): SoqteHapukek {
  const ca3aq = soqteCa3aq(soqteHaxe);
  let pukekHakek = soqteHapukekStoko.get(ca3aq);
  if ( !pukekHakek ) {
    const soqte = ( pudal: SoqtePudal ): THREE.MeshStandardMaterial =>
      new THREE.MeshStandardMaterial({ map: soqteCac2sex(soqteHaxe, pudal), roughness: 0o33/0o40, side: THREE.DoubleSide });
    pukekHakek = {
      c2h2Pukek: soqte("c2h2"),
      sozaPukek: soqte("soza"),
      nascetePukek: soqte("nascete"),
      tamasoqtesaiPukek: soqte("tamasoqtesai"),
      c2h2TamasoqtesaiPukek: soqte("c2h2Tamasoqtesai"),
    };
    soqteHapukekStoko.set(ca3aq, pukekHakek);
  }
  return pukekHakek;
}
