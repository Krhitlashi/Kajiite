// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſןw ſɭɔƽ 📃 ⧽≻

import * as THREE from "three";
import { kf2LederanCac2sex } from "../../p6kpu/cac2sex/1uha.js";
import { kf2SxtofanBumpanCac2sex } from "../../p6kpu/cac2sex/lassiraq.js";
import { type Soqte } from "../../hasoqte/hasoqte.js";
import { soqteCac2sex } from "./kx2weh2ani.js";

const UNGAWEH2 = 0x987880;
let ungaPukekStoko: THREE.MeshStandardMaterial | null = null;
export function ungaPukek(): THREE.MeshStandardMaterial {
  if ( !ungaPukekStoko ) ungaPukekStoko = new THREE.MeshStandardMaterial({
    color: UNGAWEH2, roughness: 0o25/0o100 });
  return ungaPukekStoko;
}

let kf2CeqPukekStoko: THREE.MeshStandardMaterial | null = null;
export function kf2CeqPukek(): THREE.MeshStandardMaterial {
  if ( !kf2CeqPukekStoko ) kf2CeqPukekStoko = new THREE.MeshStandardMaterial({
    color: 0x605050, roughness: 0o55/0o100 });
  return kf2CeqPukekStoko;
}

interface Pat6Hapukek {
  pat6Pukek: THREE.MeshStandardMaterial;
  tokhaxPukek: THREE.MeshStandardMaterial;
}
const PAT6HAPUKEK = new Map<string, Pat6Hapukek>();
export function pat6Hapukek(soqteHaxe: Soqte): Pat6Hapukek {
  const ca3aq = soqteHaxe.pat6te + ":" + soqteHaxe.tokhaxesai;
  let pukekHakek = PAT6HAPUKEK.get(ca3aq);
  if ( !pukekHakek ) {
    pukekHakek = {
      pat6Pukek: new THREE.MeshStandardMaterial({
        color: soqteHaxe.pat6te, map: kf2LederanCac2sex(), bumpMap: kf2LederanCac2sex(),
        bumpScale: 0o1/0o50, roughness: 0o33/0o40,
      }),
      tokhaxPukek: new THREE.MeshStandardMaterial({
        color: soqteHaxe.tokhaxesai, map: kf2LederanCac2sex(),
        bumpMap: kf2LederanCac2sex(), bumpScale: 0o1/0o400, roughness: 0o63/0o100,
      }),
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
}
const soqteHapukekStoko = new Map<string, SoqteHapukek>();
export function soqteHapukek(soqteHaxe: Soqte): SoqteHapukek {
  const ca3aq = soqteHaxe.ksaka + "|" + soqteHaxe.soqteWeh2 + "|" + soqteHaxe.tokhaxesai + "|" + soqteHaxe.c2h2 + "|" + soqteHaxe.nascete;
  let pukekHakek = soqteHapukekStoko.get(ca3aq);
  if ( !pukekHakek ) {
    const pukekCac2sex = kf2SxtofanBumpanCac2sex();
    const soqte = ( pudal: string, pukekSozaKof: number ): THREE.MeshStandardMaterial =>
      new THREE.MeshStandardMaterial({
        map: soqteCac2sex(soqteHaxe, pudal),
        bumpMap: pukekCac2sex, bumpScale: 0o1/0o400,
        roughness: pukekSozaKof,
        side: THREE.DoubleSide,
      });
    pukekHakek = {
      c2h2Pukek: soqte("c2h2", 0o33/0o40),
      sozaPukek: soqte("soza", 0o63/0o100),
      nascetePukek: soqte("nascete", 0o63/0o100),
      tamasoqtesaiPukek: soqte("tamasoqtesai", 0o63/0o100),
    };
    soqteHapukekStoko.set(ca3aq, pukekHakek);
  }
  return pukekHakek;
}
