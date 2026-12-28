// ≺⧼ j͑ʃɜ ſ͕ɭƨɔ ʌ ſɭꞇ ı],ɹ 🧵 ⧽≻

import * as THREE from "three";
import { vepaqS2qena } from "../pudal/hamaz.js";
import type { S2qena } from "../pudal/hamaz.js";
import type { TsaqSak } from "../pudal/hamaz/1aqsak.js";
import { kf2KixKadro, kf2KixQena } from "./kix2.js";
import { HASOQTE, HATSAQHAXE, type TsaqHaxe } from "./hasoqte.js";

const TSAQKIXKOF = 0o1;
const TSAQKIXPALUK = 0o12/0o10;
const TSAQKIXC2W2Q = new THREE.Vector3(0o300, 0o200, 0o600);

export function kf2TsaqKix2( haxe: TsaqHaxe, weh2 = haxe.weh2, hasak: readonly TsaqSak[] | null = null ): HTMLCanvasElement {
  const qena = kf2KixQena(TSAQKIXKOF);

  const s2qena = vepaqS2qena(HASOQTE[0o0], haxe.ksaka, 0o1);
  s2qena.catsara1aqWeh2(weh2);
  s2qena.catsaraTsaqHaxe(haxe, hasak);
  const hakek = [ s2qena.wopo, ...( s2qena.tsaqHate.children as THREE.Mesh[] ).filter(cakamaha => cakamaha.visible) ];
  s2qena.hate.traverse(cakamaha => { if ( ( cakamaha as THREE.Mesh ).isMesh ) cakamaha.visible = hakek.includes(cakamaha as THREE.Mesh); });

  qena.add(s2qena.hate);
  s2qena.hate.updateMatrixWorld(true);

  const h6kuni = new THREE.Box3();
  for ( const cakamaha of hakek ) h6kuni.expandByObject(cakamaha);
  return kf2KixKadro(qena, h6kuni, TSAQKIXC2W2Q, TSAQKIXPALUK);
}

// ⟪ ſᶘᴜȝ ʌ j͑ʃᴜƽ 📃 ⟫

const TSAQSAKKIXKOTO = 0o200;
const HATSAQSAKKIX = new Map<string, HTMLCanvasElement>();
let sakKix: { qena: THREE.Scene; s2qena: S2qena } | null = null;

function vefalSakKix(): { qena: THREE.Scene; s2qena: S2qena } {
  if ( sakKix ) return sakKix;
  const qena = kf2KixQena(TSAQKIXKOF), s2qena = vepaqS2qena(HASOQTE[0o0], "saf", 0o1), tsaqHate: THREE.Object3D = s2qena.tsaqHate;
  s2qena.hate.traverse(cakamaha => {
    if ( ( cakamaha as THREE.Mesh ).isMesh && cakamaha.parent !== tsaqHate ) cakamaha.visible = cakamaha === s2qena.wopo;
  });
  qena.add(s2qena.hate);
  return sakKix = { qena, s2qena };
}

export function kf2TsaqSakKix( sak: TsaqSak, weh2: number ): HTMLCanvasElement {
  const ca3aq = [ ...sak, weh2 ].join();
  let kixSak = HATSAQSAKKIX.get(ca3aq);
  if ( !kixSak ) {
    const { qena, s2qena } = vefalSakKix(), tafkaq = sak[0o0] / 0o40 * Math.PI, h6kuni = new THREE.Box3();
    s2qena.catsara1aqWeh2(weh2);
    s2qena.catsaraTsaqHaxe(HATSAQHAXE[0o0], [ sak ]);
    s2qena.hate.updateMatrixWorld(true);
    for ( const cakamaha of [ s2qena.wopo, ...s2qena.tsaqHate.children.filter(kek => kek.visible) ] ) h6kuni.expandByObject(cakamaha);
    kixSak = kf2KixKadro(qena, h6kuni, new THREE.Vector3(Math.sin(tafkaq) * 0o600, 0o300, Math.cos(tafkaq) * 0o600), TSAQKIXPALUK);
    if ( HATSAQSAKKIX.size >= TSAQSAKKIXKOTO ) HATSAQSAKKIX.clear();
    HATSAQSAKKIX.set(ca3aq, kixSak);
  }
  const p2t6zo = document.createElement("canvas");
  p2t6zo.width = kixSak.width;
  p2t6zo.height = kixSak.height;
  p2t6zo.getContext("2d")!.drawImage(kixSak, 0o0, 0o0);
  return p2t6zo;
}
