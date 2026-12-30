// ≺⧼ j͑ʃɜȝ ɭʃɔ ʌ ſɭꞇ ı],ɹ 🧵 ⧽≻

import * as THREE from "three";
import { vepaqS2qena } from "../pudal/hamaz.js";
import type { S2qena } from "../pudal/hamaz.js";
import type { TsaqSak } from "../pudal/hamaz/1aqsak.js";
import { kf2Kix2Catu5ek, kf2Kix2Qena } from "./kix2.js";
import { catsaraHaba } from "./soqte-vop2.js";
import type { SoqteMasukf2q } from "./soqte-vop2.js";
import { HASOQTE, HATSAQHAXE, type TsaqHaxe } from "./hasoqte.js";

const TSAQKIX2KOF = 0o1;
const TSAQKIX2PALUK = 0o12/0o10;
const TSAQKIX2C2W2Q = new THREE.Vector3(0o300, 0o200, 0o600);

export function kf2TsaqKix2( haxe: TsaqHaxe, weh2 = haxe.weh2, hasak: readonly TsaqSak[] | null = null ): HTMLCanvasElement {
  const qena = kf2Kix2Qena(TSAQKIX2KOF);

  const s2qena = vepaqS2qena(HASOQTE[0o0], haxe.ksaka, 0o1);
  s2qena.catsara1aqWeh2(weh2);
  s2qena.catsaraTsaqHaxe(haxe, hasak);
  const hakek = [ s2qena.wopo, ...( s2qena.tsaqHate.children as THREE.Mesh[] ).filter(cakamaha => cakamaha.visible) ];
  s2qena.hate.traverse(cakamaha => { if ( ( cakamaha as THREE.Mesh ).isMesh ) cakamaha.visible = hakek.includes(cakamaha as THREE.Mesh); });

  qena.add(s2qena.hate);
  s2qena.hate.updateMatrixWorld(true);

  const h6kuni = new THREE.Box3();
  for ( const cakamaha of hakek ) h6kuni.expandByObject(cakamaha);
  return kf2Kix2Catu5ek(qena, h6kuni, TSAQKIX2C2W2Q, TSAQKIX2PALUK);
}

// ⟪ ſᶘᴜȝ ʌ j͑ʃᴜƽ 📃 ⟫

const TSAQSAKKIX2KOTO = 0o200;
const HATSAQSAKKIX2 = new Map<string, HTMLCanvasElement>();
let sakKix2: { qena: THREE.Scene; s2qena: S2qena } | null = null;

function vefalSakKix2(): { qena: THREE.Scene; s2qena: S2qena } {
  if ( sakKix2 ) return sakKix2;
  const qena = kf2Kix2Qena(TSAQKIX2KOF), s2qena = vepaqS2qena(HASOQTE[0o0], "saf", 0o1), tsaqHate: THREE.Object3D = s2qena.tsaqHate;
  s2qena.hate.traverse(cakamaha => {
    if ( ( cakamaha as THREE.Mesh ).isMesh && cakamaha.parent !== tsaqHate ) cakamaha.visible = cakamaha === s2qena.wopo;
  });
  qena.add(s2qena.hate);
  return sakKix2 = { qena, s2qena };
}

export function kf2TsaqSakKix2( sak: TsaqSak, weh2: number ): HTMLCanvasElement {
  const ca3aq = [ ...sak, weh2 ].join();
  let kix2Sak = HATSAQSAKKIX2.get(ca3aq);
  if ( !kix2Sak ) {
    const { qena, s2qena } = vefalSakKix2(), tafkaq = sak[0o0] / 0o40 * Math.PI, h6kuni = new THREE.Box3();
    s2qena.catsara1aqWeh2(weh2);
    s2qena.catsaraTsaqHaxe(HATSAQHAXE[0o0], [ sak ]);
    s2qena.hate.updateMatrixWorld(true);
    for ( const cakamaha of [ s2qena.wopo, ...s2qena.tsaqHate.children.filter(kek => kek.visible) ] ) h6kuni.expandByObject(cakamaha);
    kix2Sak = kf2Kix2Catu5ek(qena, h6kuni, new THREE.Vector3(Math.sin(tafkaq) * 0o600, 0o300, Math.cos(tafkaq) * 0o600), TSAQKIX2PALUK);
    if ( HATSAQSAKKIX2.size >= TSAQSAKKIX2KOTO ) HATSAQSAKKIX2.clear();
    HATSAQSAKKIX2.set(ca3aq, kix2Sak);
  }
  const qa5esc2 = document.createElement("canvas");
  qa5esc2.width = kix2Sak.width;
  qa5esc2.height = kix2Sak.height;
  qa5esc2.getContext("2d")!.drawImage(kix2Sak, 0o0, 0o0);
  return qa5esc2;
}

// ⟪ ŋᷠɹʞ 📃 ⟫

export function kf2M2fKix2( hahaba: readonly SoqteMasukf2q[] ): HTMLCanvasElement[] {
  const qena = kf2Kix2Qena(TSAQKIX2KOF), s2qena = vepaqS2qena(HASOQTE[0o0], "c2na1aq", 0o1), hakek = [ s2qena.wopo, s2qena.tez, s2qena.w6qa, s2qena.tezSak, s2qena.tu5ekanit2banusaiSak ];
  qena.add(s2qena.hate);
  return hahaba.map(haba => {
    catsaraHaba(s2qena, haba);
    s2qena.hate.traverse(cakamaha => { if ( ( cakamaha as THREE.Mesh ).isMesh && cakamaha !== s2qena.m2f ) cakamaha.visible = hakek.includes(cakamaha as THREE.Mesh); });
    s2qena.hate.updateMatrixWorld(true);
    return kf2Kix2Catu5ek(qena, new THREE.Box3().setFromObject(s2qena.wopo).expandByObject(s2qena.m2f), new THREE.Vector3(0o200, 0o0, 0o600), 0o1);
  });
}
