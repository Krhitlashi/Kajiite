// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſןw ſɭɔƽ 📃 ⧽≻

import * as THREE from "three";
import { HACEQWEH2, type Soqte } from "../../hasoqte/hasoqte.js";
import { veb6qaiWeh2 } from "../../p6kpu/haweh2.js";
import { soqteCac2sex, soqteCa3aq } from "./kx2weh2ani.js";
import type { SoqtePudal } from "./kx2weh2ani.js";
import { tezCac2sex } from "./tez-cac2sex.js";
import { k6taCac2sex, pataCac2sex, slalCac2sex } from "./w6qa-cac2sex.js";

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
export const CEQWEH2SAK = HACEQWEH2[0o0].weh2;
export function kf2CeqPukek( weh2 = CEQWEH2SAK ): THREE.MeshStandardMaterial {
  const pukek = kf2SoqPukek(weh2, 0o55/0o100);
  if ( !pukek.aoMap ) {
    pukek.aoMap = tezCac2sex();
    pukek.aoMap.channel = 0o1;
  }
  return pukek;
}

const TLEP2WEH2 = [ 0x38, 0x28, 0x30 ];
export function tlep2Pukek( ceqWeh2 = CEQWEH2SAK ): THREE.MeshStandardMaterial {
  return kf2SoqPukek([ 0o20, 0o10, 0o0 ].reduce(( weh2, kek, bahaskek2 ) => weh2 | Math.min(0o370, ( ceqWeh2 >> kek & 0o377 ) + TLEP2WEH2[bahaskek2]) << kek, 0o0), 0o25/0o100);
}

// ⟨ ɭʃᴜ j͐ʃɹ ɭʃɔ ʌ ᶅſɔ ֭ſɭɹ 📃 ⟩
const k2fWeh2 = ( weh2: number, sost2: number ): number =>
  [ 0o20, 0o10, 0o0 ].reduce(( koto, kek ) => koto | Math.max(0o0, Math.min(0o370, ( weh2 >> kek & 0o377 ) + sost2)) << kek, 0o0);
export const hatal2tePukek = ( [ sakWeh2, ciqWeh2 ]: readonly [ number, number ] ): THREE.MeshStandardMaterial[] => [
  kf2SoqPukek(sakWeh2, 0o30/0o100, 0o14/0o100), kf2SoqPukek(k2fWeh2(sakWeh2, 0o20), 0o30/0o100, 0o14/0o100),
  ...[ 0o0, -0o20, -0o40 ].map(sost2 => kf2SoqPukek(k2fWeh2(ciqWeh2, sost2), 0o30/0o100)) ];

// ⟨ ᶅſэ ſ͕ɭᴜ ʌ ᶅſɔ ֭ſɭɹ 📃 ⟩
const HAPATAPUKEK = new Map<number, THREE.MeshStandardMaterial>();
let hafusPukek: THREE.MeshStandardMaterial[] | null = null;
export function hanw6qaPukek( ceqWeh2 = CEQWEH2SAK ): THREE.MeshStandardMaterial[] {
  const kf2Pukek = ( map: THREE.CanvasTexture, roughness: number ): THREE.MeshStandardMaterial => new THREE.MeshStandardMaterial({ map, roughness });
  let pataPukek = HAPATAPUKEK.get(ceqWeh2);
  if ( !pataPukek ) {
    pataPukek = kf2Pukek(pataCac2sex(ceqWeh2), 0o44/0o100);
    HAPATAPUKEK.set(ceqWeh2, pataPukek);
  }
  hafusPukek ??= [ Object.assign(kf2SoqPukek(0x280810, 0o1).clone(), { side: THREE.DoubleSide }), kf2Pukek(k6taCac2sex(), 0o30/0o100), kf2SoqPukek(0xa09080, 0o50/0o100), kf2SoqPukek(0xa05058, 0o44/0o100), kf2Pukek(slalCac2sex(), 0o44/0o100) ];
  return [ pataPukek, ...hafusPukek ];
}

// ⟨ ſᶘᴜȝ ʌ ſȷɹʞ ʌ ᶅſɔ ֭ſɭɹ 📃 ⟩
const HAM2FF2FPUKEK = new Map<string, THREE.MeshStandardMaterial>();
export function m2fF2fPukek( weh2: number, vem2: number ): THREE.MeshStandardMaterial {
  const ca3aq = weh2 + ":" + vem2, pukekTlaq = HAM2FF2FPUKEK.get(ca3aq);
  if ( pukekTlaq ) return pukekTlaq;
  const pukek = new THREE.MeshStandardMaterial({ color: veb6qaiWeh2(weh2), roughness: 0o55/0o100, transparent: true, opacity: 0o6/0o100 + vem2 * 0o2/0o100, depthWrite: false });
  HAM2FF2FPUKEK.set(ca3aq, pukek);
  return pukek;
}

interface Pat6Hapukek {
  pat6Pukek: THREE.MeshStandardMaterial;
  tokhaxesaiPukek: THREE.MeshStandardMaterial;
}
const PAT6HAPUKEK = new Map<string, Pat6Hapukek>();
export function pat6Hapukek(soqteHaxe: Soqte): Pat6Hapukek {
  const pat6Weh2 = soqteHaxe.pat6te;
  const pat6Tokhaxesai = soqteHaxe.pat6Tokhaxesai ?? soqteHaxe.tokhaxesai;
  const pat6Hunaq = soqteHaxe.pat6Hunaq ?? 0o0;
  const kuhalai = pat6Hunaq % 0o2 === 0o1;
  const ca3aq = pat6Hunaq + ":" + pat6Weh2 + ":" + pat6Tokhaxesai;
  let pukekHakek = PAT6HAPUKEK.get(ca3aq);
  if ( !pukekHakek ) {
    pukekHakek = {
      pat6Pukek: new THREE.MeshStandardMaterial({ map: soqteCac2sex(soqteHaxe, "pat6"), roughness: 0o33/0o40 }),
      tokhaxesaiPukek: new THREE.MeshStandardMaterial({ color: kuhalai ? pat6Weh2 : pat6Tokhaxesai, roughness: 0o33/0o40 }),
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
const soqteHapukekTlaq = new Map<string, SoqteHapukek>();
export function soqteHapukek(soqteHaxe: Soqte): SoqteHapukek {
  const ca3aq = soqteCa3aq(soqteHaxe);
  let pukekHakek = soqteHapukekTlaq.get(ca3aq);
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
    soqteHapukekTlaq.set(ca3aq, pukekHakek);
  }
  return pukekHakek;
}
