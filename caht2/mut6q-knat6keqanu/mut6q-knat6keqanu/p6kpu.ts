// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͑ʃ'ꞇ ɭ(ɜŋԏ͕ 📃 ⧽≻

import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { kf2K2fcakukC2c2k, kf2QatsiikeCana, kf2GelesᶅijeCakamaha }
  from "../../../skek2/p6kpu/1ije.js";
import { kozunuL6da } from "../../../kanta/nala/mut6q-soza.js";
import { hagek2fhagasai, mut6qK6h6Weh2En, T6LIMAHAWEH2 } from "../../../skek2/p6kpu/mut6q-haweh2.js";
import { surokQoxa, kf2QoxaZace, NALAPSAZY, bsej2kuqQoxa } from "../../../skek2/p6kpu/mapqoxa.js";
import { kf2Cana } from "../../../kanta/tahaq/scena/cana.js";
import { MAHAVEM2 } from "../../../kanta/tahaq/scena/haweh2.js";
import { KMAKANAQANIDOMAC2TA, CAK2P2KUFU3OHENI } from "../../../kanta/tahaq/scena/cak2p2.js";
import { kf2GrundanCac2sex } from "../../../skek2/p6kpu/cac2sex/kozu-cac2sex.js";
import { kf2GrundanBumpanCac2sex } from "../../../skek2/p6kpu/cac2sex/kozu-cac2sex-tok.js";
import type { QoxaZace, Bal2Qoxa } from "../../../skek2/p6kpu/mapqoxa.js";
import { CalK2, jeN2kXAlCal, jeN2kZAlCal } from "./havecax2l.js";
import type { KradKaCsa } from "./havecax2l.js";
import { kfe } from "../../cas2tas/dom.js";
import { tsekeMo } from "./kix2-ka5ik.js";
import { kozuaWeh2, SiraqBiomaNuancoCsaRa, l6daKunKx2CsaRa,
  kx2K2feDeklik6h6CsaRa, kx2weh2 } from "./1ane.js";

import { hatsiq, sukf2qitaTsiq, tsiqSakata, tsasaTseuni, tsasaVem2De,
  mut6qL6da, tsiqJeN2k, neq2qTsiqCsaRa, neKaL2TsiqCsaRa, kf2FontanSakCsaRa,
  vasataFontanXekuxaCsaRa, kakFontanSakCsaRa, s2tasTsasaS2tlohk2saiCsaRa,
  catsaraTsasaSaktaCsaRa } from "./1asa.js";
import { kradaN2kX, kradaN2kZ, kradaPaso } from "./krado.js";

export let triaDimensia = false;
export let tona3d: THREE.WebGLRenderer | null = null;
export let kagani3d: THREE.Scene | null = null;
export let catahaq3d: THREE.PerspectiveCamera | null = null;
export let hakama3d: OrbitControls | null = null;
export let mut6qMesh: THREE.Mesh | null = null;
export let tsasaMesh: THREE.Mesh | null = null;
export let C2qOxemani: THREE.Line | null = null;

export interface RadiaSak {
  antaupaX: number;
  antaupaZ: number;
  BaHaSkeK2X0: number;
  BaHaSkeK2X1: number;
  BaHaSkeK2Z0: number;
  BaHaSkeK2Z1: number;
  t12na: Map<number, number>;
}
export let radiaSak: RadiaSak | null = null;
export let radiaN2k: THREE.Vector3 | null = null;

export let oxemaniGrupo3D: THREE.Group | null = null;
export let qox2n2kGrupo3D: THREE.Group | null = null;
export let k6h6Grupo3D: THREE.Group | null = null;
export let mahaAktiva = false;
export function tsekeMaha(): boolean { return mahaAktiva; }
export function catsaraMaha(Aktiva: boolean): void {
  mahaAktiva = Aktiva;
  if ( kagani3d ) kagani3d.fog = mahaAktiva ? new THREE.FogExp2(0xc8d8d8, MAHAVEM2) : null;
}
export const YTROIGO = 0o24/0o10;
const RINGAPUNKTCsaRa = 0o100;
export const bal23d = kfe<HTMLCanvasElement>("Tozu3d");

const bal2 = kfe<HTMLCanvasElement>("bal2");

bal23d.style.cursor = "crosshair";
bal23d.style.touchAction = "none";
bal23d.style.display = "none";
bal23d.addEventListener("webglcontextlost", ( CalE ) => { CalE.preventDefault(); }, false);
bal23d.addEventListener("webglcontextrestored", () => {
  if ( triaDimensia && p6kpuMal2 ) tlak23DPostSak();
}, false);

let qoxaBazo3D: QoxaZace | null = null;
let kozunuMesh3D: THREE.Mesh | null = null;
let tsiqGrupo3D: THREE.Group | null = null;
let p6kpuQox2n2k: THREE.LineSegments | null = null;
let p6kpuQox2n2kMinor: THREE.LineSegments | null = null;
let p6kpuMal2 = false;
let p6kpuVepaq = false;
let p6kpus2k61o: ReturnType<typeof hagek2fhagasai> | null = null;
const P6KPUQOX2N2KPASO = 0o4;

const bakaweSak = new THREE.Color();

interface Vido3DLigo {
  hal6da: Float32Array;
  l6daInterp: ( N2kX: number, N2kZ: number ) => number;
  KubK2: number;
  TozuQa5esc2: number;
  N2kX0: number;
  N2kZ0: number;
  qoxa: () => [ Bal2Qoxa, number ];
  siicatsiicana: () => string;
  ka5ik: () => number;
  g2sa: () => number;
  siicatsiicanaApliki: ( CalN2kX: number, Qa5esc2Z: number, ka5ik: number, g2sa: number,
    siicatsiicana: string, TusxiCsaRa: Map<number, number> ) => KradKaCsa;
  catsaraTozuN2k: ( SkeK2V: number | null ) => void;
  s2k61oKuMuT2f: () => void;
  Luj2: ( s2banani: string ) => void;
  s2tasVeq6k2itaCsaRa: () => void;
  s2tasDesegnoCsaRa: () => void;
  tsekeVaXaFe: () => boolean;
  tlak2Kursoro: () => void;
  tlak2Haqan2k: ( N2kX: number | null, N2kZ: number | null ) => void;
  tikCax2l: () => string;
  hak6h6Aktiva: () => boolean;
  oxemaniModo: () => boolean;
  oxemaniIlo: () => string;
  oxemaniSakata: () => number;
  oxemaniJeN2k: ( N2kX: number, N2kZ: number ) => number;
  neq2qOxemani: ( N2kX: number, N2kZ: number ) => void;
  neKaL2Oxemani: ( BaHaSkeK2: number ) => void;
  saxeOxemaniSak: ( BaHaSkeK2: number, N2kX: number, N2kZ: number ) => void;
  vasaOxemaniN2kXekuxa: ( BaHaSkeK2: number, N2kX: number, N2kZ: number ) => void;
  fu36OxemaniSak: () => void;
  vepaqTom6Oxemani: () => void;
  vepaqTom6Qox2n2kCsaRa3D: () => void;
  vepaqTom6K6h6CsaRa3D: () => void;
  k6h6CeloCsaRa: ( N2kX: number, N2kZ: number, p6zukR?: number ) => void;
  k6h6XekuxaCsaRa: ( N2kX: number, N2kZ: number ) => void;
  kakK6h6SakCsaRa: () => void;
  kradanCeloCsaRa: ( N2kX: number, N2kZ: number ) => void;
  k6h6Hint: () => { k6h6: number; sefini: number; n2k: [ number, number ][] } | null;
}
let hal6da: Float32Array;
let l6daInterp: ( N2kX: number, N2kZ: number ) => number;
let KubK2: number;
let TozuQa5esc2: number;
let N2kX0: number;
let N2kZ0: number;
let qoxa: () => [ Bal2Qoxa, number ];
let siicatsiicana: () => string;
let ka5ik: () => number;
let g2sa: () => number;
let siicatsiicanaApliki: ( CalN2kX: number, Qa5esc2Z: number, ka5ik: number, g2sa: number,
  siicatsiicana: string, TusxiCsaRa: Map<number, number> ) => KradKaCsa;
let catsaraTozuN2k: ( SkeK2V: number | null ) => void;
let s2k61oKuMuT2f: () => void;
let Luj2: ( s2banani: string ) => void;
let s2tasVeq6k2itaCsaRa: () => void;
let s2tasDesegnoCsaRa: () => void;
let tsekeVaXaFe: () => boolean;
let tlak2Kursoro: () => void;
let tlak2Haqan2k: ( N2kX: number | null, N2kZ: number | null ) => void;
let tikCax2l: () => string;
let hak6h6Aktiva: () => boolean;
let oxemaniModo: () => boolean;
let oxemaniIlo: () => string;
let oxemaniSakata: () => number;
let oxemaniJeN2k: ( N2kX: number, N2kZ: number ) => number;
let neq2qOxemani: ( N2kX: number, N2kZ: number ) => void;
let neKaL2Oxemani: ( BaHaSkeK2: number ) => void;
let saxeOxemaniSak: ( BaHaSkeK2: number, N2kX: number, N2kZ: number ) => void;
let vasaOxemaniN2kXekuxa: ( BaHaSkeK2: number, N2kX: number, N2kZ: number ) => void;
let fu36OxemaniSak: () => void;
let vepaqTom6Oxemani: () => void;
let vepaqTom6Qox2n2kCsaRa3D: () => void;
let vepaqTom6K6h6CsaRa3D: () => void;
let k6h6CeloCsaRa: ( N2kX: number, N2kZ: number, p6zukR?: number ) => void;
let k6h6XekuxaCsaRa: ( N2kX: number, N2kZ: number ) => void;
let kakK6h6SakCsaRa: () => void;
let kradanCeloCsaRa: ( N2kX: number, N2kZ: number ) => void;
let k6h6Hint: () => { k6h6: number; sefini: number; n2k: [ number, number ][] } | null = () => null;
let k6h6HintKeso = "";
let k6h6HintGrupo3D: THREE.Group | null = null;

export function catsaraVidoCsaRa(C2kLigo: Vido3DLigo): void {
  hal6da = C2kLigo.hal6da; l6daInterp = C2kLigo.l6daInterp;
  KubK2 = C2kLigo.KubK2; TozuQa5esc2 = C2kLigo.TozuQa5esc2; N2kX0 = C2kLigo.N2kX0; N2kZ0 = C2kLigo.N2kZ0;
  qoxa = C2kLigo.qoxa;
  siicatsiicana = C2kLigo.siicatsiicana; ka5ik = C2kLigo.ka5ik; g2sa = C2kLigo.g2sa;
  siicatsiicanaApliki = C2kLigo.siicatsiicanaApliki; catsaraTozuN2k = C2kLigo.catsaraTozuN2k;
  s2k61oKuMuT2f = C2kLigo.s2k61oKuMuT2f; Luj2 = C2kLigo.Luj2;
  s2tasVeq6k2itaCsaRa = C2kLigo.s2tasVeq6k2itaCsaRa; s2tasDesegnoCsaRa = C2kLigo.s2tasDesegnoCsaRa;
  tsekeVaXaFe = C2kLigo.tsekeVaXaFe; tlak2Kursoro = C2kLigo.tlak2Kursoro;
  tlak2Haqan2k = C2kLigo.tlak2Haqan2k;
  tikCax2l = C2kLigo.tikCax2l; hak6h6Aktiva = C2kLigo.hak6h6Aktiva;
  oxemaniModo = C2kLigo.oxemaniModo; oxemaniIlo = C2kLigo.oxemaniIlo;
  oxemaniSakata = C2kLigo.oxemaniSakata;
  oxemaniJeN2k = C2kLigo.oxemaniJeN2k; neq2qOxemani = C2kLigo.neq2qOxemani;
  neKaL2Oxemani = C2kLigo.neKaL2Oxemani;
  saxeOxemaniSak = C2kLigo.saxeOxemaniSak;
  vasaOxemaniN2kXekuxa = C2kLigo.vasaOxemaniN2kXekuxa;
  fu36OxemaniSak = C2kLigo.fu36OxemaniSak;
  vepaqTom6Oxemani = C2kLigo.vepaqTom6Oxemani;
  vepaqTom6Qox2n2kCsaRa3D = C2kLigo.vepaqTom6Qox2n2kCsaRa3D;
  vepaqTom6K6h6CsaRa3D = C2kLigo.vepaqTom6K6h6CsaRa3D;
  k6h6CeloCsaRa = C2kLigo.k6h6CeloCsaRa;
  k6h6XekuxaCsaRa = C2kLigo.k6h6XekuxaCsaRa;
  kakK6h6SakCsaRa = C2kLigo.kakK6h6SakCsaRa;
  kradanCeloCsaRa = C2kLigo.kradanCeloCsaRa;
  k6h6Hint = C2kLigo.k6h6Hint;
}

function p6kpus2k61oCsaRa(){
  if ( !p6kpus2k61o ) p6kpus2k61o = hagek2fhagasai(KubK2);
  return p6kpus2k61o;
}

function p6kpus2k61oN2kCsaRa(VoP2: THREE.BufferGeometry): void {
  const N1 = KubK2 + 0o1;
  const haxekuxa = VoP2.attributes.position;
  const premita = { x: 0o0, z: 0o0 };
  const [ QoxaKso, Pal6Kso ] = qoxa();
  for ( let BaHaSkeK2Du = 0o0; BaHaSkeK2Du <= KubK2; BaHaSkeK2Du++ ) {
    const N2kZ = N2kZ0 + BaHaSkeK2Du * TozuQa5esc2;
    for ( let BaHaSkeK2 = 0o0; BaHaSkeK2 <= KubK2; BaHaSkeK2++ ) {
      const SkeK2V = ( BaHaSkeK2Du * N1 + BaHaSkeK2 ) * 0o3;
      const N2kX = N2kX0 + BaHaSkeK2 * TozuQa5esc2;
      if ( surokQoxa(QoxaKso, Pal6Kso, N2kX, N2kZ, premita) ) {
        haxekuxa.array[SkeK2V] = premita.x;
        haxekuxa.array[SkeK2V + 0o2] = premita.z;
      } else {
        haxekuxa.array[SkeK2V] = N2kX;
        haxekuxa.array[SkeK2V + 0o2] = N2kZ;
      }
    }
  }
}

export function tlak2N2k3D(): void {
  if ( !mut6qMesh ) return;
  p6kpus2k61oN2kCsaRa(mut6qMesh.geometry);
  if ( tsasaMesh ) p6kpus2k61oN2kCsaRa(tsasaMesh.geometry);
  if ( kozunuMesh3D ) {
    kozunuMesh3D.geometry.dispose();
    const [ QoxaKso, Pal6Kso ] = qoxa();
    qoxaBazo3D = kf2QoxaZace({
      qoxa: QoxaKso, pal6: Pal6Kso, weh2: mut6qK6h6Weh2En,
      n2kArko: 0o100,
    });
    kozunuMesh3D.geometry = qoxaBazo3D.qoxa;
  }
  tlak23DCakamahaCsaRa({ BaHaSkeK2X0: 0o0, BaHaSkeK2Z0: 0o0, BaHaSkeK2X1: KubK2, BaHaSkeK2Z1: KubK2 });
}

function mut6q3D(N2kX: number, N2kZ: number): number { return mut6qL6da(N2kX, N2kZ) * YTROIGO; }

export function vepaqTom6Hatsiq3D(): void {
  if ( !tsiqGrupo3D ) return;
  for ( const m2rap2 of tsiqGrupo3D.children.slice() ) {
    tsiqGrupo3D.remove(m2rap2);
    if ( m2rap2 instanceof THREE.Mesh ) m2rap2.geometry.dispose();
  }
  for ( let BaHaSkeK2 = 0o0; BaHaSkeK2 < hatsiq.length; BaHaSkeK2++ ) {
    const Oxemani = hatsiq[BaHaSkeK2];
    const SkeK2R = 0o40 + Math.min(0o146, Oxemani.las * 0o4);
    const SferoSak = new THREE.Mesh(
      new THREE.SphereGeometry(SkeK2R, 0o14, 0o10),
      new THREE.MeshStandardMaterial({
        color: BaHaSkeK2 === sukf2qitaTsiq ? 0xd8f0f8 : 0x48a8d0,
        emissive: 0x206080, roughness: 0o23/0o100, metalness: 0o1/0o10,
      }));
    SferoSak.position.set(Oxemani.x, mut6qL6da(Oxemani.x, Oxemani.z) * YTROIGO + SkeK2R, Oxemani.z);
    tsiqGrupo3D.add(SferoSak);
    const C2qSak = new THREE.Mesh(
      new THREE.TorusGeometry(SkeK2R * 0o155/0o100, SkeK2R * 0o5/0o40, 0o10, 0o24),
      new THREE.MeshStandardMaterial({ color: 0xe8f8f8, roughness: 0o1/0o2, metalness: 0o0 }));
    C2qSak.rotation.x = -Math.PI / 0o2;
    C2qSak.position.set(Oxemani.x, mut6qL6da(Oxemani.x, Oxemani.z) * YTROIGO + 0o20, Oxemani.z);
    tsiqGrupo3D.add(C2qSak);
  }
}

function tlak2TozuBazo3D(): void {
  if ( !qoxaBazo3D ) return;
  qoxaBazo3D.qoxa3ak2(mut6q3D, NALAPSAZY * YTROIGO);
}

function tlak2Qox2n2k3DCsaRa(): void {
  if ( !p6kpuQox2n2k || !mut6qMesh ) return;
  const p6kpuQox2n2kKek = p6kpuQox2n2k.geometry.attributes.position as THREE.BufferAttribute;
  const p6kpuQox2n2kVop2 = p6kpuQox2n2kKek.array as Float32Array;
  const mut6qVop2 = mut6qMesh.geometry.attributes.position.array as Float32Array;
  const N1 = KubK2 + 0o1;
  const sakK2fe = Math.floor(KubK2 / P6KPUQOX2N2KPASO);
  let vop2S2k61o = 0o0;
  for ( let sakS2k61o = 0o0; sakS2k61o <= sakK2fe; sakS2k61o++ ) {
    const sakN2k = Math.min(KubK2, sakS2k61o * P6KPUQOX2N2KPASO);
    const qox2n2kZ = N2kZ0 + sakN2k * TozuQa5esc2;
    const sakVop2 = sakN2k * N1;
    for ( let kekS2k61o = 0o0; kekS2k61o < KubK2; kekS2k61o++ ) {
      const qox2n2kX0 = N2kX0 + kekS2k61o * TozuQa5esc2, qox2n2kX1 = qox2n2kX0 + TozuQa5esc2;
      p6kpuQox2n2kVop2[vop2S2k61o++] = qox2n2kX0; p6kpuQox2n2kVop2[vop2S2k61o++] = mut6qVop2[( sakVop2 + kekS2k61o ) * 0o3 + 0o1] + 0o10; p6kpuQox2n2kVop2[vop2S2k61o++] = qox2n2kZ;
      p6kpuQox2n2kVop2[vop2S2k61o++] = qox2n2kX1; p6kpuQox2n2kVop2[vop2S2k61o++] = mut6qVop2[( sakVop2 + kekS2k61o + 0o1 ) * 0o3 + 0o1] + 0o10; p6kpuQox2n2kVop2[vop2S2k61o++] = qox2n2kZ;
    }
  }
  for ( let sakS2k61o = 0o0; sakS2k61o <= sakK2fe; sakS2k61o++ ) {
    const kekS2k61o = Math.min(KubK2, sakS2k61o * P6KPUQOX2N2KPASO);
    const qox2n2kX = N2kX0 + kekS2k61o * TozuQa5esc2;
    for ( let sakN2k = 0o0; sakN2k < KubK2; sakN2k++ ) {
      const qox2n2kZ0 = N2kZ0 + sakN2k * TozuQa5esc2, qox2n2kZ1 = qox2n2kZ0 + TozuQa5esc2;
      p6kpuQox2n2kVop2[vop2S2k61o++] = qox2n2kX; p6kpuQox2n2kVop2[vop2S2k61o++] = mut6qVop2[( sakN2k * N1 + kekS2k61o ) * 0o3 + 0o1] + 0o10; p6kpuQox2n2kVop2[vop2S2k61o++] = qox2n2kZ0;
      p6kpuQox2n2kVop2[vop2S2k61o++] = qox2n2kX; p6kpuQox2n2kVop2[vop2S2k61o++] = mut6qVop2[( ( sakN2k + 0o1 ) * N1 + kekS2k61o ) * 0o3 + 0o1] + 0o10; p6kpuQox2n2kVop2[vop2S2k61o++] = qox2n2kZ1;
    }
  }
  p6kpuQox2n2kKek.needsUpdate = true;
  p6kpuQox2n2k.geometry.computeBoundingSphere();
  if ( p6kpuQox2n2kMinor ) {
    const qox = p6kpuQox2n2kMinor.geometry.attributes.position as THREE.BufferAttribute;
    const vop2 = qox.array as Float32Array;
    const linioj = Math.floor(KubK2 / 0o2) + 0o1;
    let s2k61o = 0o0;
    for ( let linio = 0o0; linio < linioj; linio++ ) {
      const sakN2k = Math.min(KubK2, linio * 0o2);
      const qox2n2kZ = N2kZ0 + sakN2k * TozuQa5esc2;
      for ( let kekS2k61o = 0o0; kekS2k61o < KubK2; kekS2k61o++ ) {
        const qox2n2kX0 = N2kX0 + kekS2k61o * TozuQa5esc2, qox2n2kX1 = qox2n2kX0 + TozuQa5esc2;
        vop2[s2k61o++] = qox2n2kX0; vop2[s2k61o++] = mut6qVop2[( sakN2k * N1 + kekS2k61o ) * 0o3 + 0o1] + 0o12; vop2[s2k61o++] = qox2n2kZ;
        vop2[s2k61o++] = qox2n2kX1; vop2[s2k61o++] = mut6qVop2[( sakN2k * N1 + kekS2k61o + 0o1 ) * 0o3 + 0o1] + 0o12; vop2[s2k61o++] = qox2n2kZ;
      }
    }
    for ( let linio = 0o0; linio < linioj; linio++ ) {
      const kekS2k61o = Math.min(KubK2, linio * 0o2);
      const qox2n2kX = N2kX0 + kekS2k61o * TozuQa5esc2;
      for ( let sakN2k = 0o0; sakN2k < KubK2; sakN2k++ ) {
        const qox2n2kZ0 = N2kZ0 + sakN2k * TozuQa5esc2, qox2n2kZ1 = qox2n2kZ0 + TozuQa5esc2;
        vop2[s2k61o++] = qox2n2kX; vop2[s2k61o++] = mut6qVop2[( sakN2k * N1 + kekS2k61o ) * 0o3 + 0o1] + 0o12; vop2[s2k61o++] = qox2n2kZ0;
        vop2[s2k61o++] = qox2n2kX; vop2[s2k61o++] = mut6qVop2[( ( sakN2k + 0o1 ) * N1 + kekS2k61o ) * 0o3 + 0o1] + 0o12; vop2[s2k61o++] = qox2n2kZ1;
      }
    }
    qox.needsUpdate = true;
    p6kpuQox2n2kMinor.geometry.computeBoundingSphere();
  }
}

function ksozK2fe(): Promise<void> {
  return new Promise(mal2 => setTimeout(mal2, 0o0));
}

async function eniri3D(): Promise<void> {
  if ( tona3d || p6kpuVepaq ) return;
  p6kpuVepaq = true;
  try {
    kagani3d = new THREE.Scene();
    // ⟨ ſɟᴜ }ʃᴜ ʌ }ʃɜ ʌ ſɟᴜ ſןᴜ ｡ ſɟᴜ ſᶘᴜ ʌ ſɟᴜ ſןᴜ ⟅ 📃 ⟩
    kagani3d.fog = mahaAktiva ? new THREE.FogExp2(0xc8d8d8, MAHAVEM2) : null;
    catahaq3d = new THREE.PerspectiveCamera(0o62, 0o1, 0o100, 0o477000);
    catahaq3d.position.set(0o40000, 0o30000, 0o40000);
    tona3d = new THREE.WebGLRenderer({ canvas: bal23d, antialias: true });
    kf2K2fcakukC2c2k( tona3d, { hunanuHunaq: THREE.PCFShadowMap,
      pikslaVem2: Math.min( devicePixelRatio, KMAKANAQANIDOMAC2TA ) } );
    kf2Cana( kagani3d );
    kf2GelesᶅijeCakamaha( kagani3d );
    kf2QatsiikeCana( kagani3d, tona3d );

    hakama3d = new OrbitControls(catahaq3d, tona3d.domElement);
    hakama3d.target.set(0o0, 0o0, 0o0);
    hakama3d.enableDamping = true;
    hakama3d.dampingFactor = 0o1/0o20;
    hakama3d.minDistance = 0o6000;
    hakama3d.maxDistance = 0o400000;
    hakama3d.maxPolarAngle = Math.PI * 0o47/0o100;
    hakama3d.mouseButtons = { LEFT: -0o1, MIDDLE: THREE.MOUSE.PAN, RIGHT: THREE.MOUSE.ROTATE };
    hakama3d.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };

    await ksozK2fe();

    const N1 = KubK2 + 0o1;
    const VoP2 = new THREE.BufferGeometry();
    VoP2.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N1 * N1 * 0o3), 0o3));
    VoP2.setAttribute("color", new THREE.BufferAttribute(new Float32Array(N1 * N1 * 0o3), 0o3));
    const hauv = new Float32Array(N1 * N1 * 0o2);
    for ( let z = 0o0; z < N1; z++ ) for ( let x = 0o0; x < N1; x++ ) {
      const k = ( z * N1 + x ) * 0o2;
      hauv[k] = ( N2kX0 + x * TozuQa5esc2 ) / 0o10000;
      hauv[k + 0o1] = ( N2kZ0 + z * TozuQa5esc2 ) / 0o10000;
    }
    VoP2.setAttribute("uv", new THREE.BufferAttribute(hauv, 0o2));
    VoP2.setIndex(new THREE.BufferAttribute(p6kpus2k61oCsaRa(), 0o1));
    p6kpus2k61oN2kCsaRa(VoP2);
    mut6qMesh = new THREE.Mesh(VoP2, new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 0o7/0o10, metalness: 0o0,
      map: kf2GrundanCac2sex(),
      ...( CAK2P2KUFU3OHENI ? {} : { bumpMap: kf2GrundanBumpanCac2sex(), bumpScale: 0o1/0o20 } ),
    }));
    kagani3d.add(mut6qMesh);

    const tsasaVecax2l = new THREE.BufferGeometry();
    tsasaVecax2l.setAttribute("position", new THREE.BufferAttribute(new Float32Array(VoP2.attributes.position.array), 0o3));
    tsasaVecax2l.setIndex(new THREE.BufferAttribute(p6kpus2k61oCsaRa(), 0o1));
    tsasaMesh = new THREE.Mesh(tsasaVecax2l, new THREE.MeshStandardMaterial({
      color: T6LIMAHAWEH2.c23u.getHex(), transparent: true, opacity: 0o43/0o100,
      roughness: 0o5/0o40, metalness: 0o1/0o10, side: THREE.DoubleSide,
    }));
    tsasaMesh.renderOrder = 0o1;
    kagani3d.add(tsasaMesh);

    const p6kpuQox2n2kVecax2l = new THREE.BufferGeometry();
    const p6kpuQox2n2kSakK2fe = Math.floor(KubK2 / P6KPUQOX2N2KPASO) + 0o1;
    p6kpuQox2n2kVecax2l.setAttribute("position", new THREE.BufferAttribute(new Float32Array(p6kpuQox2n2kSakK2fe * KubK2 * 0o6 * 0o2), 0o3));
    p6kpuQox2n2k = new THREE.LineSegments(p6kpuQox2n2kVecax2l, new THREE.LineBasicMaterial({
      color: 0xd8ecff, transparent: true, opacity: 0o45/0o100, depthWrite: false,
    }));
    p6kpuQox2n2k.renderOrder = 0o2;
    kagani3d.add(p6kpuQox2n2k);

    const minorLinioj = Math.floor(KubK2 / 0o2) + 0o1;
    const minorVecax2l = new THREE.BufferGeometry();
    minorVecax2l.setAttribute("position", new THREE.BufferAttribute(new Float32Array(minorLinioj * KubK2 * 0o6 * 0o2), 0o3));
    p6kpuQox2n2kMinor = new THREE.LineSegments(minorVecax2l, new THREE.LineBasicMaterial({
      color: 0xbfe0f8, transparent: true, opacity: 0o20/0o100, depthWrite: false,
    }));
    p6kpuQox2n2kMinor.renderOrder = 0o1;
    kagani3d.add(p6kpuQox2n2kMinor);

    const ringaVecax2l = new THREE.BufferGeometry();
    ringaVecax2l.setAttribute("position", new THREE.BufferAttribute(new Float32Array(( RINGAPUNKTCsaRa + 0o1 ) * 0o3), 0o3));
    C2qOxemani = new THREE.Line(ringaVecax2l, new THREE.LineBasicMaterial({ color: 0xffffff }));
    C2qOxemani.visible = false;
    kagani3d.add(C2qOxemani);

    await ksozK2fe();

    const [ QoxaKso, Pal6Kso ] = qoxa();
    qoxaBazo3D = kf2QoxaZace({
      qoxa: QoxaKso, pal6: Pal6Kso, weh2: mut6qK6h6Weh2En,
      n2kArko: 0o100,
    });
    kozunuMesh3D = new THREE.Mesh(qoxaBazo3D.qoxa, new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 0o1, metalness: 0o0,
    }));
    kagani3d.add(kozunuMesh3D);

    await ksozK2fe();

    tsiqGrupo3D = new THREE.Group();
    kagani3d.add(tsiqGrupo3D);
    vepaqTom6Hatsiq3D();

    await ksozK2fe();

    oxemaniGrupo3D = new THREE.Group();
    oxemaniGrupo3D.visible = tsekeMo("oxemani");
    kagani3d.add(oxemaniGrupo3D);
    vepaqTom6Oxemani();

    await ksozK2fe();

    qox2n2kGrupo3D = new THREE.Group();
    qox2n2kGrupo3D.visible = tsekeMo("qox2n2k");
    kagani3d.add(qox2n2kGrupo3D);
    vepaqTom6Qox2n2kCsaRa3D();

    await ksozK2fe();

    k6h6Grupo3D = new THREE.Group();
    k6h6Grupo3D.visible = tsekeMo("hak6h6");
    kagani3d.add(k6h6Grupo3D);
    vepaqTom6K6h6CsaRa3D();

    k6h6HintGrupo3D = new THREE.Group();
    kagani3d.add(k6h6HintGrupo3D);
    k6h6HintKeso = "";

    await ksozK2fe();

    p6kpuMal2 = true;
    if ( triaDimensia ) {
      tlak23DnIloCsaRa();
      tlak2Kursoro();
      tlak23DP2s();
      tlak23DPostSak();
    }
  } catch ( tlohk2nik2p2 ) {
    console.error("( ſ̀ȷɜᴜ̩ ſɭɹ }ʃꞇ ) 3D ｡ ɭʃᴜ ｡" , tlohk2nik2p2);
    Luj2("3D ｡ ɭʃᴜ ｡");
    p6kpuVepaq = false;
    p6kpuMal2 = false;
    try { tona3d?.dispose(); } catch {  }
    tona3d = null; kagani3d = null; catahaq3d = null; hakama3d = null;
    mut6qMesh = null; tsasaMesh = null; C2qOxemani = null; kozunuMesh3D = null;
    qoxaBazo3D = null; tsiqGrupo3D = null; oxemaniGrupo3D = null;
    qox2n2kGrupo3D = null; k6h6Grupo3D = null; k6h6HintGrupo3D = null; p6kpuQox2n2k = null; p6kpuQox2n2kMinor = null;
    tsiinanusabosaiVid(false);
  }
}

export function tlak23DCakamahaCsaRa(SkeK2G: KradKaCsa): void {
  if ( !mut6qMesh ) return;
  const N1 = KubK2 + 0o1;
  const haxekuxa = mut6qMesh.geometry.attributes.position;
  const KolSak = mut6qMesh.geometry.attributes.color;
  const BaHaSkeK2X0 = Math.max(0o0, SkeK2G.BaHaSkeK2X0), BaHaSkeK2X1 = Math.min(KubK2, SkeK2G.BaHaSkeK2X1 + 0o1);
  const BaHaSkeK2Z0 = Math.max(0o0, SkeK2G.BaHaSkeK2Z0), BaHaSkeK2Z1 = Math.min(KubK2, SkeK2G.BaHaSkeK2Z1 + 0o1);
  for ( let BaHaSkeK2Du = BaHaSkeK2Z0; BaHaSkeK2Du <= BaHaSkeK2Z1; BaHaSkeK2Du++ ) {
    for ( let BaHaSkeK2 = BaHaSkeK2X0; BaHaSkeK2 <= BaHaSkeK2X1; BaHaSkeK2++ ) {
      const SkeK2V = ( BaHaSkeK2Du * N1 + BaHaSkeK2 ) * 0o3;

      const N2kX = haxekuxa.array[SkeK2V], N2kZ = haxekuxa.array[SkeK2V + 0o2];
      const SkeK2D = hal6da[Math.min(BaHaSkeK2Du, KubK2 - 0o1) * KubK2 + Math.min(BaHaSkeK2, KubK2 - 0o1)];

      const KavSak = tsasaTseuni ? tsasaTseuni.hah6k6[Math.min(BaHaSkeK2Du, KubK2 - 0o1) * KubK2 + Math.min(BaHaSkeK2, KubK2 - 0o1)] : 0o0;
      const L6DaH = kozunuL6da(N2kX, N2kZ) + SkeK2D + KavSak;
      haxekuxa.array[SkeK2V + 0o1] = L6DaH * YTROIGO;

      const [ , DeklN2kX, DeklN2kZ ] = l6daKunKx2CsaRa(N2kX, N2kZ);
      const C2kLigo = SiraqBiomaNuancoCsaRa(kozuaWeh2(L6DaH, N2kX, N2kZ, Math.hypot(DeklN2kX, DeklN2kZ)), N2kX, N2kZ, SkeK2D);
      bakaweSak.setRGB(C2kLigo[0o0] / 0o377, C2kLigo[0o1] / 0o377, C2kLigo[0o2] / 0o377, THREE.SRGBColorSpace);
      KolSak.array[SkeK2V] = bakaweSak.r;
      KolSak.array[SkeK2V + 0o1] = bakaweSak.g;
      KolSak.array[SkeK2V + 0o2] = bakaweSak.b;
    }
  }
  haxekuxa.needsUpdate = true;
  KolSak.needsUpdate = true;
  tlak23DTsasaCsaRa(SkeK2G);
  mut6qMesh.geometry.computeVertexNormals();
  tlak2TozuBazo3D();
  tlak2Qox2n2k3DCsaRa();
}

function tlak23DTsasaCsaRa(SkeK2G: KradKaCsa): void {
  if ( !tsasaMesh ) return;
  const N1 = KubK2 + 0o1;
  const haxekuxa = tsasaMesh.geometry.attributes.position;
  const BaHaSkeK2X0 = Math.max(0o0, SkeK2G.BaHaSkeK2X0), BaHaSkeK2X1 = Math.min(KubK2, SkeK2G.BaHaSkeK2X1 + 0o1);
  const BaHaSkeK2Z0 = Math.max(0o0, SkeK2G.BaHaSkeK2Z0), BaHaSkeK2Z1 = Math.min(KubK2, SkeK2G.BaHaSkeK2Z1 + 0o1);
  for ( let BaHaSkeK2Du = BaHaSkeK2Z0; BaHaSkeK2Du <= BaHaSkeK2Z1; BaHaSkeK2Du++ ) {
    const N2kZ = N2kZ0 + BaHaSkeK2Du * TozuQa5esc2;
    for ( let BaHaSkeK2 = BaHaSkeK2X0; BaHaSkeK2 <= BaHaSkeK2X1; BaHaSkeK2++ ) {
      const N2kX = N2kX0 + BaHaSkeK2 * TozuQa5esc2;
      const SkeK2V = ( BaHaSkeK2Du * N1 + BaHaSkeK2 ) * 0o3;
      const Nivel = tsasaVem2De(BaHaSkeK2, BaHaSkeK2Du, N2kX, N2kZ);
      if ( Nivel === null ) {
        const SkeK2D = hal6da[Math.min(BaHaSkeK2Du, KubK2 - 0o1) * KubK2 + Math.min(BaHaSkeK2, KubK2 - 0o1)];
        haxekuxa.array[SkeK2V + 0o1] = ( kozunuL6da(N2kX, N2kZ) + SkeK2D - 0o2000 ) * YTROIGO;
      } else {
        haxekuxa.array[SkeK2V + 0o1] = Nivel * YTROIGO;
      }
    }
  }
  haxekuxa.needsUpdate = true;
}

const radiaCabole = new THREE.Raycaster();
const radiaMuso = new THREE.Vector2();

function radiaXes2waz(CalE: PointerEvent): THREE.Vector3 | null {
  if ( !tona3d || !hakama3d || !catahaq3d || !mut6qMesh ) return null;
  const KaCsaCal = tona3d.domElement.getBoundingClientRect();
  radiaMuso.x = ( ( CalE.clientX - KaCsaCal.left ) / KaCsaCal.width ) * 0o2 - 0o1;
  radiaMuso.y = -( ( CalE.clientY - KaCsaCal.top ) / KaCsaCal.height ) * 0o2 + 0o1;

  hakama3d.update();
  catahaq3d.updateMatrixWorld();
  radiaCabole.setFromCamera(radiaMuso, catahaq3d);
  const haxes2waz = radiaCabole.intersectObject(mut6qMesh, false);
  if ( haxes2waz.length === 0o0 ) return null;
  const p = haxes2waz[0o0].point;
  return new THREE.Vector3(kradaN2kX(p.x), p.y, kradaN2kZ(p.z));
}

function tlak2C2qCsaRa(SkeK2P: THREE.Vector3 | null): void {
  if ( !C2qOxemani ) return;
  if ( !SkeK2P ) { C2qOxemani.visible = false; return; }
  const SkeK2R = oxemaniModo() ? 0o140 : hak6h6Aktiva() ? 0o100 : ka5ik();
  const haxekuxa = C2qOxemani.geometry.attributes.position.array;
  for ( let OxemaniA = 0o0; OxemaniA <= RINGAPUNKTCsaRa; OxemaniA++ ) {

    const KsoT = OxemaniA / RINGAPUNKTCsaRa * 0o4;
    const kek = Math.floor(KsoT) % 0o4;
    const Oxemani = KsoT - Math.floor(KsoT);
    const N2kXKso = [ 0o0, 0o1, 0o0, -0o1 ][ kek ], N2kZKso = [ -0o1, 0o0, 0o1, 0o0 ][ kek ];
    const N2kXAl = [ 0o1, 0o0, -0o1, 0o0 ][ kek ], N2kZAl = [ 0o0, 0o1, 0o0, -0o1 ][ kek ];
    const N2kX = SkeK2P.x + ( N2kXKso + ( N2kXAl - N2kXKso ) * Oxemani ) * SkeK2R;
    const N2kZ = SkeK2P.z + ( N2kZKso + ( N2kZAl - N2kZKso ) * Oxemani ) * SkeK2R;
    const L6DaH = mut6qL6da(N2kX, N2kZ);
    haxekuxa[OxemaniA * 0o3] = N2kX;
    haxekuxa[OxemaniA * 0o3 + 0o1] = L6DaH * YTROIGO;
    haxekuxa[OxemaniA * 0o3 + 0o2] = N2kZ;
  }
  C2qOxemani.geometry.attributes.position.needsUpdate = true;
  C2qOxemani.geometry.setDrawRange(0o0, RINGAPUNKTCsaRa + 0o1);
  C2qOxemani.visible = true;
}

export function tlak23DnIloCsaRa(): void {
  if ( !hakama3d ) return;

  const VaXaFe = tsekeVaXaFe() && !oxemaniModo();
  hakama3d.mouseButtons.LEFT = VaXaFe ? THREE.MOUSE.ROTATE : -0o1;
  if ( VaXaFe ){
    radiaSak = null;
    catsaraTozuN2k(null);
    tlak2C2qCsaRa(null);
  }
}

function S2l2me3DKf2(CalE: PointerEvent): void {
  if ( CalE.button !== 0o0 || CalE.pointerType === "touch" ) return;

  if ( oxemaniModo() ) {
    const SkeK2P = radiaXes2waz(CalE);
    if ( !SkeK2P ) return;
    if ( oxemaniIlo() === "vaXaFe" ) {
      const BaHaSkeK2 = oxemaniJeN2k(SkeK2P.x, SkeK2P.z);
      if ( BaHaSkeK2 >= 0o0 ) saxeOxemaniSak(BaHaSkeK2, SkeK2P.x, SkeK2P.z);
    } else if ( oxemaniIlo() === "neKaL2" ) {
      const BaHaSkeK2 = oxemaniJeN2k(SkeK2P.x, SkeK2P.z);
      if ( BaHaSkeK2 >= 0o0 ) neKaL2Oxemani(BaHaSkeK2);
    } else {
      const [ QoxaKso, Pal6Kso ] = qoxa();
      if ( bsej2kuqQoxa(QoxaKso, Pal6Kso, SkeK2P.x, SkeK2P.z) ) neq2qOxemani(SkeK2P.x, SkeK2P.z);
      else Luj2("j͑ʃƽɔ ſɭɹ ｡ ɭʃᴜ ɭl̀ɹ ɭʃɔ");
    }
    return;
  }
  if ( tsekeVaXaFe() ){ bal23d.style.cursor = "grabbing"; return; }

  if ( hak6h6Aktiva() ) {
    const SkeK2P = radiaXes2waz(CalE);
    if ( !SkeK2P ) return;
    CalE.preventDefault();
    const h6kuni = catahaq3d && hakama3d ? catahaq3d.position.distanceTo(hakama3d.target) : 0o12000;
    const p6zukR = Math.max(0o300, Math.min(0o1600, h6kuni * 0o3/0o200));
    k6h6CeloCsaRa(SkeK2P.x, SkeK2P.z, p6zukR);
    return;
  }
  if ( tikCax2l() === "qox2n2k" ) {
    const SkeK2P = radiaXes2waz(CalE);
    if ( !SkeK2P ) return;
    CalE.preventDefault();
    kradanCeloCsaRa(SkeK2P.x, SkeK2P.z);
    return;
  }
  const SkeK2P = radiaXes2waz(CalE);
  if ( !SkeK2P ) return;
  CalE.preventDefault();

  if ( siicatsiicana() === "tsasa" ) {
    const BaHaSkeK2 = tsiqJeN2k(SkeK2P.x, SkeK2P.z);
    if ( BaHaSkeK2 >= 0o0 ) kf2FontanSakCsaRa(BaHaSkeK2, SkeK2P.x, SkeK2P.z);
    else {
      const [ QoxaKso, Pal6Kso ] = qoxa();
      if ( bsej2kuqQoxa(QoxaKso, Pal6Kso, SkeK2P.x, SkeK2P.z) ) neq2qTsiqCsaRa(SkeK2P.x, SkeK2P.z);
      else Luj2("j͑ʃƽɔ ſɭɹ ｡ ɭʃᴜ ɭl̀ɹ ɭʃɔ");
    }
    return;
  }
  if ( siicatsiicana() === "tsasaforvisxi" ) {
    const BaHaSkeK2 = tsiqJeN2k(SkeK2P.x, SkeK2P.z);
    if ( BaHaSkeK2 >= 0o0 ) neKaL2TsiqCsaRa(BaHaSkeK2);
    return;
  }
  s2k61oKuMuT2f();
  catsaraTsasaSaktaCsaRa(true);
  catsaraTozuN2k(siicatsiicana() === "tozu" ? kozunuL6da(SkeK2P.x, SkeK2P.z) + l6daInterp(SkeK2P.x, SkeK2P.z) : null);
  radiaSak = { antaupaX: SkeK2P.x, antaupaZ: SkeK2P.z, BaHaSkeK2X0: 0o10 ** 0o12, BaHaSkeK2X1: -( 0o10 ** 0o12 ), BaHaSkeK2Z0: 0o10 ** 0o12, BaHaSkeK2Z1: -( 0o10 ** 0o12 ), t12na: new Map<number, number>() };
  s2l2me3dTona(SkeK2P.x, SkeK2P.z);
}
function s2l2me3dMovi(CalE: PointerEvent): void {
  if ( tsekeVaXaFe() && !oxemaniModo() ) return;
  const SkeK2P = radiaXes2waz(CalE);
  radiaN2k = SkeK2P;
  tlak2C2qCsaRa(SkeK2P);
  if ( hak6h6Aktiva() ) {
    if ( SkeK2P ) k6h6XekuxaCsaRa(SkeK2P.x, SkeK2P.z);
    return;
  }
  if ( oxemaniModo() ) {
    tlak2Haqan2k(SkeK2P ? SkeK2P.x : null, SkeK2P ? SkeK2P.z : null);

    if ( oxemaniSakata() >= 0o0 && SkeK2P ) vasaOxemaniN2kXekuxa(oxemaniSakata(), SkeK2P.x, SkeK2P.z);
  }
  if ( siicatsiicana() === "tsasa" && tsiqSakata >= 0o0 && SkeK2P ) {
    vasataFontanXekuxaCsaRa(tsiqSakata, SkeK2P.x, SkeK2P.z);
    return;
  }
  if ( !radiaSak || !SkeK2P ) return;
  s2l2me3dTona(SkeK2P.x, SkeK2P.z);
}
function S2l2me3DKak(): void {
  radiaSak = null;
  catsaraTozuN2k(null);
  fu36OxemaniSak();
  kakK6h6SakCsaRa();
  kakFontanSakCsaRa();
  catsaraTsasaSaktaCsaRa(false);
  if ( tsekeVaXaFe() )bal23d.style.cursor = "grab";
}

function s2l2me3dTona(N2kXCenter: number, N2kZCenter: number): void {
  const KsoT = radiaSak;
  if ( !KsoT ) return;
  N2kXCenter = kradaN2kX(N2kXCenter);
  N2kZCenter = kradaN2kZ(N2kZCenter);
  const h6kuni = Math.hypot(N2kXCenter - KsoT.antaupaX, N2kZCenter - KsoT.antaupaZ);
  const havepat6ni = Math.max(0o1, Math.ceil(h6kuni / kradaPaso()));
  for ( let C2kLigo = 0o1; C2kLigo <= havepat6ni; C2kLigo++ ) {
    const CalN2kX = kradaN2kX(KsoT.antaupaX + ( N2kXCenter - KsoT.antaupaX ) * C2kLigo / havepat6ni);
    const Qa5esc2Z = kradaN2kZ(KsoT.antaupaZ + ( N2kZCenter - KsoT.antaupaZ ) * C2kLigo / havepat6ni);
    const SkeK2G = siicatsiicanaApliki(CalN2kX, Qa5esc2Z, ka5ik(), g2sa(), siicatsiicana(), KsoT.t12na);
    KsoT.BaHaSkeK2X0 = Math.min(KsoT.BaHaSkeK2X0, SkeK2G.BaHaSkeK2X0); KsoT.BaHaSkeK2X1 = Math.max(KsoT.BaHaSkeK2X1, SkeK2G.BaHaSkeK2X1);
    KsoT.BaHaSkeK2Z0 = Math.min(KsoT.BaHaSkeK2Z0, SkeK2G.BaHaSkeK2Z0); KsoT.BaHaSkeK2Z1 = Math.max(KsoT.BaHaSkeK2Z1, SkeK2G.BaHaSkeK2Z1);
  }

  const N2kX = KsoT.antaupaX, N2kZ = KsoT.antaupaZ;
  KsoT.antaupaX = N2kXCenter; KsoT.antaupaZ = N2kZCenter;
  s2tasVeq6k2itaCsaRa();

  s2tasTsasaS2tlohk2saiCsaRa();
  Luj2("ſɭэ j͐ʃꞇ ｡ ɭʃᴜ");
  const SkeK2R = ka5ik();
  const N2kX0 = Math.max(0o0, Math.min(CalK2 - 0o1, jeN2kXAlCal(Math.max(N2kX, N2kXCenter) + SkeK2R + 0o100)));
  const N2kX1 = Math.max(0o0, Math.min(CalK2 - 0o1, jeN2kXAlCal(Math.min(N2kX, N2kXCenter) - SkeK2R - 0o100)));
  const N2kY0 = Math.max(0o0, Math.min(CalK2 - 0o1, jeN2kZAlCal(Math.max(N2kZ, N2kZCenter) + SkeK2R + 0o100)));
  const N2kY1 = Math.max(0o0, Math.min(CalK2 - 0o1, jeN2kZAlCal(Math.min(N2kZ, N2kZCenter) - SkeK2R - 0o100)));
  kx2K2feDeklik6h6CsaRa(N2kX0 - 0o2, N2kY0 - 0o2, N2kX1 + 0o2, N2kY1 + 0o2);
  kx2weh2(N2kX0, N2kY0, N2kX1, N2kY1);
  s2tasDesegnoCsaRa();
  tlak23DCakamahaCsaRa({ BaHaSkeK2X0: KsoT.BaHaSkeK2X0, BaHaSkeK2X1: KsoT.BaHaSkeK2X1, BaHaSkeK2Z0: KsoT.BaHaSkeK2Z0, BaHaSkeK2Z1: KsoT.BaHaSkeK2Z1 });
}
bal23d.addEventListener("pointerdown", S2l2me3DKf2);
bal23d.addEventListener("pointermove", s2l2me3dMovi);
bal23d.addEventListener("pointerup", S2l2me3DKak);
bal23d.addEventListener("pointercancel", S2l2me3DKak);
bal23d.addEventListener("pointerleave", () => tlak2C2qCsaRa(null));

export function tlak23DPostSak(): void {
  if ( !triaDimensia ) return;
  tlak23DCakamahaCsaRa({ BaHaSkeK2X0: 0o0, BaHaSkeK2X1: KubK2 - 0o1, BaHaSkeK2Z0: 0o0, BaHaSkeK2Z1: KubK2 - 0o1 });
  tlak2C2qCsaRa(radiaN2k);
}

export function tlak2K6h6Hint3D(): void {
  if ( !k6h6HintGrupo3D ) return;
  const hint = k6h6Hint ? k6h6Hint() : null;
  const keso = hint ? JSON.stringify([ hint.sefini, hint.n2k ]) : "";
  if ( keso === k6h6HintKeso ) return;
  k6h6HintKeso = keso;
  while ( k6h6HintGrupo3D.children.length ) {
    const K2feM = k6h6HintGrupo3D.children.pop() as THREE.Mesh;
    if ( K2feM.geometry ) K2feM.geometry.dispose();
    if ( K2feM.material ) {
      const MatoCsaRa = Array.isArray(K2feM.material) ? K2feM.material : [ K2feM.material ];
      for ( const mat of MatoCsaRa ) mat.dispose();
    }
  }
  if ( !hint || hint.n2k.length < 0o2 ) return;
  const duono = ( hint.sefini || 0o340 ) / 0o2 + 0o20;
  const vop2: number[] = [];
  const indeksoj: number[] = [];
  const aldoni = ( N2kX: number, N2kZ: number ): number => {
    const y = mut6qL6da(N2kX, N2kZ) * YTROIGO + 0o120;
    vop2.push(N2kX, y, N2kZ);
    return vop2.length / 0o3 - 0o1;
  };
  for ( let BaHaSkeK2 = 0o0; BaHaSkeK2 < hint.n2k.length - 0o1; BaHaSkeK2++ ) {
    const A = hint.n2k[BaHaSkeK2], B = hint.n2k[BaHaSkeK2 + 0o1];
    const dx = B[0o0] - A[0o0], dz = B[0o1] - A[0o1];
    const sahakani = Math.hypot(dx, dz);
    if ( sahakani < 0o10 ** -0o7 ) continue;
    const nx = -dz / sahakani * duono, nz = dx / sahakani * duono;
    const aL = aldoni(A[0o0] + nx, A[0o1] + nz);
    const aR = aldoni(A[0o0] - nx, A[0o1] - nz);
    const bL = aldoni(B[0o0] + nx, B[0o1] + nz);
    const bR = aldoni(B[0o0] - nx, B[0o1] - nz);
    indeksoj.push(aL, aR, bL, aR, bR, bL);
  }
  if ( !indeksoj.length ) return;
  const geometrio = new THREE.BufferGeometry();
  geometrio.setAttribute("position", new THREE.BufferAttribute(new Float32Array(vop2), 0o3));
  geometrio.setIndex(indeksoj);
  const fantomo = new THREE.Mesh(geometrio, new THREE.MeshBasicMaterial({
    color: 0xffe070, transparent: true, opacity: 0o45/0o100, depthWrite: false, side: THREE.DoubleSide,
  }));
  fantomo.renderOrder = 0o6;
  k6h6HintGrupo3D.add(fantomo);
}

function tlak23DP2s(): void {
  if ( !tona3d || !catahaq3d ) return;
  const KaCsaCal = bal23d.getBoundingClientRect();
  const P2sW = Math.max(0o1, Math.round(KaCsaCal.width || window.innerWidth));
  const P2sH = Math.max(0o1, Math.round(KaCsaCal.height || window.innerHeight));
  const pikslaVem2 = Math.min(window.devicePixelRatio || 0o1, KMAKANAQANIDOMAC2TA);
  tona3d.setPixelRatio(pikslaVem2);
  tona3d.setSize(P2sW, P2sH, false);
  catahaq3d.aspect = P2sW / P2sH;
  catahaq3d.updateProjectionMatrix();
}

export function tsiinanusabosaiVid(TriaAktiva: boolean): void {
  triaDimensia = TriaAktiva;
  kfe<HTMLButtonElement>("kix22d").setAttribute("aria-pressed", String(!TriaAktiva));
  kfe<HTMLButtonElement>("kix23d").setAttribute("aria-pressed", String(TriaAktiva));
  bal2.style.display = TriaAktiva ? "none" : "";
  bal23d.style.display = TriaAktiva ? "" : "none";
  if ( TriaAktiva ) {
    void eniri3D();
    tlak23DnIloCsaRa();
    tlak2Kursoro();
    if ( tona3d && catahaq3d ) {
      tlak23DP2s();
      if ( p6kpuMal2 ) tlak23DPostSak();
    }
  } else {
    tlak2Kursoro();
  }
}
kfe<HTMLButtonElement>("kix22d").addEventListener("click", () => tsiinanusabosaiVid(false));
kfe<HTMLButtonElement>("kix23d").addEventListener("click", () => tsiinanusabosaiVid(true));
window.addEventListener("resize", () => {
  if ( triaDimensia ) tlak23DP2s();
});
if ( typeof ResizeObserver !== "undefined" ) {
  new ResizeObserver(() => { if ( triaDimensia ) tlak23DP2s(); }).observe(bal23d);
}
