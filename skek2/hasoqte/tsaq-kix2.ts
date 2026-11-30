// ≺⧼ j͑ʃɜ ſ͕ɭƨɔ ʌ ſɭꞇ ı],ɹ 🧵 ⧽≻

import * as THREE from "three";
import { vepaqS2qena } from "../pudal/hamaz.js";
import { n2k1aqPukek } from "../pudal/hamaz/1aq.js";
import { kf2KixKadro, kf2KixQena, kf2KixVexo } from "./kix2.js";
import { HASOQTE, type TsaqHaxe } from "./hasoqte.js";

const TSAQKIXKOF = 0o1;
const TSAQKIXVEXOKOF = 0o1/0o2;
const TSAQKIXPALUK = 0o12/0o10;
const TSAQKIXC2W2Q = new THREE.Vector3(0o3, 0o2, 0o6);

export function kf2TsaqKix2( haxe: TsaqHaxe, weh2?: number ): HTMLCanvasElement {
  const qena = kf2KixQena(TSAQKIXKOF);
  kf2KixVexo(qena, TSAQKIXVEXOKOF);

  const s2qena = vepaqS2qena(HASOQTE[0o0], haxe.ksaka, 0o1);
  const tsaqPukek = n2k1aqPukek(weh2 ?? haxe.weh2);

  const tsaqHakek: THREE.Mesh[] = [];
  for ( const cakamaha of s2qena.tsaqHate.children as THREE.Mesh[] ) if ( cakamaha.visible ) tsaqHakek.push(cakamaha);
  s2qena.hate.traverse( cakamaha => { if ( ( cakamaha as THREE.Mesh ).isMesh ) cakamaha.visible = false; } );

  const hakek: THREE.Mesh[] = [ s2qena.wepo ];
  s2qena.wepo.visible = true;
  for ( const cakamaha of tsaqHakek ) {
    cakamaha.visible = true;
    cakamaha.material = tsaqPukek;
    hakek.push(cakamaha);
  }

  qena.add(s2qena.hate);
  s2qena.hate.updateMatrixWorld(true);

  const h6kuni = new THREE.Box3();
  for ( const cakamaha of hakek ) h6kuni.expandByObject(cakamaha);
  return kf2KixKadro(qena, h6kuni, TSAQKIXC2W2Q, TSAQKIXPALUK);
}
