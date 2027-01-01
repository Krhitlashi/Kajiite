// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſɭ,ᴜ ſɟɔᴎ 📃 ⧽≻

import * as THREE from "three";
import { kradaN2kX as xahaKrado, kradaN2kZ as xahaKradoZ } from "./krado.js";
import { JeP2s, CalK2 } from "./havecax2l.js";
import { kx2weh2 } from "./1ane.js";
import { mut6qL6da, tsasaVem2De, tsekeTsasaSoza } from "./1asa.js";
import { triaDimensia, mut6qMesh, oxemaniGrupo3D, YTROIGO,
  tlak23DCakamahaCsaRa, tlak23DnIloCsaRa } from "./p6kpu.js";
import { vepaqPaq } from "../../../skek2/hapaq/satalaj-hapaq.js";
import { HAVEM2K2FE } from "../../../skek2/hapaq/satalaj/hahunaq.js";
import { vepaqHxeuxfoHatoxemani } from "../../../skek2/hapaq/hx0xfa/hahufwuk2.js";
import { vepaqKekufxeso } from "../../../skek2/w2ta/kubes.js";
import { vepaqCaqa1asa } from "../../../skek2/w2ta/caqa1asa.js";
import { vepaqKrasesxagxon } from "../../../skek2/hapaq/krasesxagxa-kosmosxipo.js";
import { vepaqQacel2 } from "../../../skek2/pudal/xa3e/halam2v/qacel2.js";
import { vepaqLarika } from "../../../skek2/pudal/xa3e/hataksal.js";
import { vepaqTlexlefhxakai } from "../../../skek2/pudal/xa3e/3exlefhxakai.js";
import { vepaqTlexlefP2sa } from "../../../skek2/pudal/xa3e/3exlefp2sai.js";
import { vepaqNeq2qHat6keq } from "../../../skek2/pudal/xa3e/hat6keq.js";
import { vepaqNeq2qXabe } from "../../../skek2/pudal/xa3e/haxabe.js";
import { vepaqNeq2qnPaga, vepaqNeq2qnTemek } from "../../../skek2/pudal/hapaga.js";
import { vepaqS2qena } from "../../../skek2/pudal/hamaz.js";
import { kf2S2tani } from "../../../skek2/qa12ke/b6tem2-kas2kanta.js";
import { vepaqXalKawoniQoxa } from "../../../skek2/qa12ke/hak6h6/neteru-pukaz.js";
import { kf2T6hnaPukek } from "../../../skek2/p6kpu/pukek.js";
import { vefalSoqte } from "../../../skek2/hasoqte/hasoqte.js";
import { kfe, hakfe, xaqadi } from "../../cas2tas/dom.js";
import { kf2K2fcakukC2c2k, kf2QatsiikeCana, kf2GelesᶅijeCakamaha }
  from "../../../skek2/p6kpu/1ije.js";
import type { Neq2qObjekto } from "../../../kanta/nala/kaxte/hahunaq.js";

export let oxemani: Neq2qObjekto[] = [];
export let oxemaniModo = false;
export let oxemaniIlo = "neq2q";
export let oxemaniSakata = -0o1;
export let oxemaniAktiva = "lam2v";
export let sukf2qitaOxemani = -0o1;
const oxemaniS2Ha: Record<string, number> = { p6zukani: 0o1, s2sabo: 0o0, pagapudal: 0o0, cabole: 0o400, soqte: 0o0, tsaqHaxe: 0o0, xabePudal: 0o0, haxe: 0o0 };
export const OxemaniHunaqCsaRa: Record<string, { ksaka: string; weh2: string }> = {
  lam2v:       { ksaka: "ſɟɔ j͑ʃɹ ʌ ſɭɜ 🌳",     weh2: "#a8d8a8" },
  taksal:       { ksaka: "ſɟɔ j͑ʃɹ ʌ j͐ʃэ ɭ(ᴜ 🌲",     weh2: "#68a868" },
  tlexlefhxakai: { ksaka: "ı],ᴜ ſ̀ȷɔ 🥬", weh2: "#b880d0" },
  tlexlefp2sai:    { ksaka: "ı],ᴜ ſ̀ȷɔ ʌ ſɟᴜ 🌱",  weh2: "#d8b0e8" },
  t6keq:         { ksaka: "ʃэ ſɭᴜ 🪨",       weh2: "#a0a0a0" },
  xabe:       { ksaka: "ſɭᴜ ſןᴜ 🌿",     weh2: "#70c870" },
  akvapaga:    { ksaka: "ſןᴜ ſ͔ɭᴜ ʌ ſᶘᴜ j͑ʃᴜ 🐟", weh2: "#80d0e8" },
  temek:      { ksaka: "ſᶘɹ ſɭᴜ ɭʃɜ 🕊️",   weh2: "#e8e8e8" },
  npco:         { ksaka: "NPC 🧍",        weh2: "#e0b070" },
  qaman2:     { ksaka: "ſɭᴜ ſɭ,ɔ ŋᷠɹ ɽ͑ʃ'ꞇɔ˞ 🛕",   weh2: "#184038" },
  kawuk2:         { ksaka: "ſɭᴜ ᶅſw ſɭɹ 🏢",       weh2: "#205040" },
  kap2:         { ksaka: "ſɭᴜ ſןɹ 🏠",       weh2: "#184838" },
  geqqa:     { ksaka: "ſɭᴜ ɭʃɜ ʌ ſɭᴜ ɭʃɜ 🍽️",   weh2: "#584028" },
  kasafeo:      { ksaka: "ſᶘᴜ j͑ʃᴜ ʌ j͑ʃɹ ɭʃɜ 🏛️",   weh2: "#d8c898" },
  ka5asexaz:       { ksaka: "ſɭᴜ ſɭˬᴜ j͑ʃɔ ı],ᴜƴ 🚀",     weh2: "#c8c8c8" },
  hxeuxfo:      { ksaka: "֭ſɭwʞ ᶅſw ſɭɹ 🏮",      weh2: "#d8b068" },
  hxeuxfoPa12: { ksaka: "֭ſɭwʞ ᶅſw ſɭɹ ʌ ſɭэ ŋᷠɹ 🏮", weh2: "#b8c8c8" },
  hxeuxfoC2na: { ksaka: "ſɟɹ }ʃᴜ ʌ ֭ſɭwʞ 🏮", weh2: "#b84050" },
  caqa1asa:    { ksaka: "ſɟᴜ ſ͕ɭᴜ ſᶘᴜ j͑ʃᴜ ⛲", weh2: "#4888e0" },
  kekufxeso:   { ksaka: "ſɭᴜ ſןɜ ⭐",   weh2: "#60a0b8" },
  s2kaj2:        { ksaka: "ſᶘᴜ j͑ʃᴜ ｡ ſɭᴜ 🛶",      weh2: "#c8b890" },
  spacosxipo:   { ksaka: "ſɭᴜ j͑ʃɔ ı],ᴜƴ 🛰️", weh2: "#d8b068" },
};
const OxemaniBestoHunaqCsaRa = [ "Liixkupukai", "Liixcaxlefai", "Pleŭrobrakia", "Tq2wa", "Tolxu", "Phane", "Pha3e", "Liixkozusai", "Tbohu", "Tq2wak6sisai" ];
const OxemaniHasoqteCsaRa = [ "ſɭɜ ɭʃᴜ", "ſɭэ ſ͕ɭᴜ", "ſɭᴜ ſןɜ", "ſɟᴜ ꞁȷ̀ᴜ", "ſᶘᴜ j͑ʃᴜ", "j͑ʃɹ ı],w", "ſᶘꞇ ɭl̀ɔ", "ſɭɜ ı],ᴜ", "ſɭᴜ ſןᴜ", "ſᶘᴜ j͑ʃᴜ ʌ ſɭɜ" ];
const OxemaniKanuoHaxeCsaRa = [ "ſɭɜ ſɭᴜ", "ſɭᴜ ſןɜ" ];

export let oxemaniGrupo2D: THREE.Group | null = null;
let oxemaniBakaKagani: THREE.Scene | null = null;
let oxemaniBakaCatahaq: THREE.OrthographicCamera | null = null;
let oxemaniBakaMak2f: THREE.WebGLRenderer | null = null;
export let oxemaniBakaQa5esc2: HTMLCanvasElement | null = null;

interface OxemaniLigo {
  l6daInterp: ( N2kX: number, N2kZ: number ) => number;
  kix2P6zuk: () => number;
  KubK2: number;
  TozuQa5esc2: number;
  N2kX0: number;
  N2kZ0: number;
  ORAPUKEK: THREE.MeshStandardMaterial;
  ENIRAPUKEK: THREE.MeshStandardMaterial;
  dioritaPukek: () => THREE.MeshStandardMaterial;
  s2k61oKuMuT2f: () => void;
  Luj2: ( s2banani: string ) => void;
  s2tasVeq6k2itaCsaRa: () => void;
  s2tasDesegnoCsaRa: () => void;
  tlak2S2l2meSak: () => void;
  tsiinanusabosaiIlSak: ( cax2l: string ) => void;
  tlak2Haku1o: () => void;
  tlak2Kursoro: () => void;
}
let l6daInterp: ( N2kX: number, N2kZ: number ) => number;
let kix2P6zuk: () => number;
let KubK2: number;
let TozuQa5esc2: number;
let N2kX0: number;
let N2kZ0: number;
let ORAPUKEK: THREE.MeshStandardMaterial;
let ENIRAPUKEK: THREE.MeshStandardMaterial;
let dioritaPukek: () => THREE.MeshStandardMaterial;
let s2k61oKuMuT2f: () => void;
let Luj2: ( s2banani: string ) => void;
let s2tasVeq6k2itaCsaRa: () => void;
let s2tasDesegnoCsaRa: () => void;
let tlak2S2l2meSak: () => void;
let tsiinanusabosaiIlSak: ( cax2l: string ) => void;
let tlak2Haku1o: () => void;
let tlak2Kursoro: () => void;

export function c2kOxemaniLigo(C2kLigo: OxemaniLigo): void {
  l6daInterp = C2kLigo.l6daInterp;
  kix2P6zuk = C2kLigo.kix2P6zuk;
  KubK2 = C2kLigo.KubK2; TozuQa5esc2 = C2kLigo.TozuQa5esc2; N2kX0 = C2kLigo.N2kX0; N2kZ0 = C2kLigo.N2kZ0;
  ORAPUKEK = C2kLigo.ORAPUKEK; ENIRAPUKEK = C2kLigo.ENIRAPUKEK;
  dioritaPukek = C2kLigo.dioritaPukek;
  s2k61oKuMuT2f = C2kLigo.s2k61oKuMuT2f; Luj2 = C2kLigo.Luj2;
  s2tasVeq6k2itaCsaRa = C2kLigo.s2tasVeq6k2itaCsaRa; s2tasDesegnoCsaRa = C2kLigo.s2tasDesegnoCsaRa;
  tlak2S2l2meSak = C2kLigo.tlak2S2l2meSak; tsiinanusabosaiIlSak = C2kLigo.tsiinanusabosaiIlSak;
  tlak2Haku1o = C2kLigo.tlak2Haku1o; tlak2Kursoro = C2kLigo.tlak2Kursoro;
}

export function kf2OxemaniCsaRa(hatoxemani: Neq2qObjekto[]): void {
  oxemani = Array.isArray(hatoxemani)
    ? hatoxemani.map(zace => ( { ...zace, x: xahaKrado(zace.x), z: xahaKradoZ(zace.z) } ))
    : [];
}

export function catsaraSukf2qitanOxemaniCsaRa(BaHaSkeK2: number): void { sukf2qitaOxemani = BaHaSkeK2; }

const Haku1oCaKe = kfe<HTMLElement>("Haku1oCaKe");
export const oxemaniCaKe = kfe<HTMLElement>("oxemaniCaKe");
const oxemaniPudalCsaRa = kfe<HTMLElement>("oxemaniPudalCsaRa");
const oxemaniS2HaCsaRa = kfe<HTMLElement>("oxemaniS2HaCsaRa");
const oxemaniCatsara = kfe<HTMLElement>("oxemaniCatsara");
const N2kCsaRaKfe = kfe<HTMLElement>("haqan2k");
const oxemaniN2kXMasukf2q = kfe<HTMLInputElement>("oxemaniN2kX");
const oxemaniN2kZMasukf2q = kfe<HTMLInputElement>("oxemaniN2kZ");
const oxemaniMetuCa1iNi = kfe<HTMLButtonElement>("oxemaniMetu");

export function tlak2Haqan2k(N2kX: number | null, N2kZ: number | null): void {
  if ( !N2kCsaRaKfe ) return;
  if ( N2kX === null || N2kZ === null ) { N2kCsaRaKfe.textContent = "⋯"; return; }
  const kx = xahaKrado(N2kX), kz = xahaKradoZ(N2kZ);
  const L6DaH = mut6qL6da(kx, kz);

  const tsasa = tsekeTsasaSoza(kx, kz);
  N2kCsaRaKfe.textContent = "x " + kx.toFixed(0o2) + "   z " + kz.toFixed(0o2)
    + "   y " + L6DaH.toFixed(0o2) + ( tsasa ? "   ( ſᶘᴜ j͑ʃᴜ )" : "" );
}

export function neq2qOxemani(N2kX: number, N2kZ: number): void {
  if ( Math.abs(N2kX) > JeP2s || Math.abs(N2kZ) > JeP2s ) return;
  s2k61oKuMuT2f();
  const Oxemani: Neq2qObjekto = { x: xahaKrado(N2kX), z: xahaKradoZ(N2kZ), pudal: oxemaniAktiva };
  const OxemaniVoP2 = Oxemani as unknown as Record<string, number>;
  for ( const C2kLigo of Object.keys(oxemaniS2Ha) ) OxemaniVoP2[C2kLigo] = oxemaniS2Ha[C2kLigo];
  if ( Oxemani.pudal === "s2kaj2" ) Oxemani.haxe = oxemaniS2Ha.haxe === 0o1 ? "satala" : "kozunu";
  oxemani.push(Oxemani);
  s2tasVeq6k2itaCsaRa();
    Luj2("ſɭэ j͐ʃꞇ ｡ ɭʃᴜ");
  tlak2OxemaniCatsara();
  vepaqTom6Oxemani();
  s2tasDesegnoCsaRa();
}

export function oxemaniJeN2k(N2kX2: number, N2kZ2: number): number {
  N2kX2 = xahaKrado(N2kX2); N2kZ2 = xahaKradoZ(N2kZ2);
  const h6kuni = Math.max(0o240, 0o10 / kix2P6zuk());
  let N2kPlosteq = -0o1, KmaL6Da = h6kuni;
  for ( let BaHaSkeK2 = 0o0; BaHaSkeK2 < oxemani.length; BaHaSkeK2++ ) {
    const Oxemani = oxemani[BaHaSkeK2];
    const SkeK2D = Math.hypot(Oxemani.x - N2kX2, Oxemani.z - N2kZ2);
    if ( SkeK2D < KmaL6Da ) { KmaL6Da = SkeK2D; N2kPlosteq = BaHaSkeK2; }
  }
  return N2kPlosteq;
}

export function neKaL2Oxemani(BaHaSkeK2: number): void {
  s2k61oKuMuT2f();
  oxemani.splice(BaHaSkeK2, 0o1);
  if ( sukf2qitaOxemani === BaHaSkeK2 ) sukf2qitaOxemani = -0o1;
  else if ( sukf2qitaOxemani > BaHaSkeK2 ) sukf2qitaOxemani--;
  s2tasVeq6k2itaCsaRa();
    Luj2("ſɭэ j͐ʃꞇ ｡ ɭʃᴜ");
  tlak2OxemaniCatsara();
  vefalOxemaniCsaRaHap2d2();
  vepaqTom6Oxemani();
  s2tasDesegnoCsaRa();
}

export function vefalOxemaniCsaRaHap2d2(): void {
  if ( !oxemaniN2kXMasukf2q ) return;
  if ( sukf2qitaOxemani >= 0o0 && sukf2qitaOxemani < oxemani.length ) {
    const Oxemani = oxemani[sukf2qitaOxemani];
    oxemaniN2kXMasukf2q.value = String(Oxemani.x);
    oxemaniN2kZMasukf2q.value = String(Oxemani.z);
      oxemaniMetuCa1iNi.textContent = "ſɟᴜꞁȷ̀ɜ ʌ j͑ʃ'ᴜ ı],ᴜ ſȷᴜ ➡️";
  } else {
      oxemaniMetuCa1iNi.textContent = "j͑ʃƽɔ ſɭɹ ʌ j͑ʃ'ɔ ſ̀ȷᴜȝ ➕";
  }
}
oxemaniMetuCa1iNi.addEventListener("click", () => {
  const N2kX = parseFloat(oxemaniN2kXMasukf2q.value);
  const N2kZ = parseFloat(oxemaniN2kZMasukf2q.value);
    if ( !isFinite(N2kX) || !isFinite(N2kZ) ) { Luj2("ſɭɜ ſɭᴜ x ｡ z"); return; }
  if ( Math.abs(N2kX) > JeP2s || Math.abs(N2kZ) > JeP2s ) {
    Luj2("j͑ʃƽɔ ſɭɹ ｡ ɭʃᴜ ɭl̀ɹ ɭʃɔ");
    return;
  }
  if ( sukf2qitaOxemani >= 0o0 && sukf2qitaOxemani < oxemani.length ) {
    s2k61oKuMuT2f();
    const Oxemani = oxemani[sukf2qitaOxemani];
    Oxemani.x = xahaKrado(N2kX);
    Oxemani.z = xahaKradoZ(N2kZ);
    s2tasVeq6k2itaCsaRa();
    Luj2("ſɭᴜ ｡ ſɭэ j͐ʃꞇ ｡ ɭʃᴜ");
    tlak2OxemaniCatsara();
    vefalOxemaniCsaRaHap2d2();
    vepaqTom6Oxemani();
    s2tasDesegnoCsaRa();
  } else {
    neq2qOxemani(N2kX, N2kZ);
  }
});

hakfe<HTMLButtonElement>("#oxemaniHacaht2 button").forEach(SkeK2B => {
  SkeK2B.addEventListener("click", () => {
    oxemaniIlo = SkeK2B.dataset.oxemaniIlo ?? "neq2q";
    hakfe<HTMLButtonElement>("#oxemaniHacaht2 button").forEach(N2kX => N2kX.setAttribute("aria-pressed", String(N2kX === SkeK2B)));
  });
});
// ⟪ ꞁȷ̀ɜ ı],ɔ ŋᷠᴜ }ʃꞇ 📃 ⟫
const OxemaniPudalCa1iNiCsaRa = new Map<string, HTMLButtonElement>();

function K2feOxemaniPudal(pudal: string): void {
  oxemaniAktiva = pudal;
  OxemaniPudalCa1iNiCsaRa.forEach(( ca1iNi, ksaka ) =>
    ca1iNi.setAttribute("aria-pressed", String(ksaka === pudal)));
  tlak2OxemaniS2HaCsaRa();
  vepaqTom6OxemaniAntaupaVid();
  s2tasDesegnoCsaRa();
}

export function tlak2OxemaniPudalCsaRa(): void {
  oxemaniPudalCsaRa.innerHTML = "";
  OxemaniPudalCa1iNiCsaRa.clear();
  for ( const pudal of Object.keys(OxemaniHunaqCsaRa) ) {
    const hunaq = OxemaniHunaqCsaRa[pudal];
    const ca1iNi = document.createElement("button");
    ca1iNi.type = "button";
    ca1iNi.dataset.oxemaniPudal = pudal;
    ca1iNi.setAttribute("aria-pressed", String(pudal === oxemaniAktiva));
    ca1iNi.title = hunaq.ksaka;
    const ne3ak2Vid = document.createElement("img");
    ne3ak2Vid.alt = hunaq.ksaka;
    const voP2 = kf2OxemaniNe3ak2VoP2(pudal);
    if ( voP2 ) ne3ak2Vid.src = voP2;
    const ksakaKfe = document.createElement("span");
    ksakaKfe.textContent = hunaq.ksaka;
    ca1iNi.append(ne3ak2Vid, ksakaKfe);
    ca1iNi.addEventListener("click", () => K2feOxemaniPudal(pudal));
    OxemaniPudalCa1iNiCsaRa.set(pudal, ca1iNi);
    oxemaniPudalCsaRa.append(ca1iNi);
  }
  vepaqTom6OxemaniAntaupaVid();
}

export function saxeOxemaniSak(BaHaSkeK2: number, N2kX: number, N2kZ: number): void {
  if ( oxemaniSakata >= 0o0 ) return;
  s2k61oKuMuT2f();
  oxemaniSakata = BaHaSkeK2;
  sukf2qitaOxemani = BaHaSkeK2;
  s2tasVeq6k2itaCsaRa();
    Luj2("ſɭэ j͐ʃꞇ ｡ ɭʃᴜ");
  tlak2OxemaniCatsara();
  vefalOxemaniCsaRaHap2d2();
  vasaOxemaniN2kXekuxa(BaHaSkeK2, N2kX, N2kZ);
}

export function vasaOxemaniN2kXekuxa(BaHaSkeK2: number, N2kX: number, N2kZ: number): void {
  const Oxemani = oxemani[BaHaSkeK2];
  Oxemani.x = xahaKrado(N2kX);
  Oxemani.z = xahaKradoZ(N2kZ);
  vepaqTom6Oxemani();
  s2tasDesegnoCsaRa();
}
export function fu36OxemaniSak(): void {
  if ( oxemaniSakata < 0o0 ) return;
  oxemaniSakata = -0o1;
  tlak2OxemaniCatsara();
  vefalOxemaniCsaRaHap2d2();
  s2tasDesegnoCsaRa();
}

const OxemaniKonstruCsaRa: Record<string, number> = { qaman2: 0o1, kawuk2: 0o1, kap2: 0o1, geqqa: 0o1, kasafeo: 0o1, ka5asexaz: 0o1 };

interface VepaqHasukf2qani {
  l6da?: ( N2kX: number, N2kZ: number ) => number;
  vaknesmiL6da?: number;
}

function vepaqOxemani(hate2: THREE.Object3D, Oxemani: Neq2qObjekto, hasukf2qani: VepaqHasukf2qani = {}): void {
  const temp = new THREE.Scene();
  const L6DaH = hasukf2qani.l6da ? hasukf2qani.l6da : ( N2kX: number, N2kZ: number ) => {
    const kx = xahaKrado(N2kX), kz = xahaKradoZ(N2kZ);
    return mut6qL6da(kx, kz) * YTROIGO;
  };
  const vaknesmiL6da = hasukf2qani.vaknesmiL6da !== undefined ? hasukf2qani.vaknesmiL6da : 0o4000 * YTROIGO;
  const KuMuS2k61o = Oxemani.p6zukani ?? 0o1;
  if ( Oxemani.pudal === "lam2v" ) vepaqQacel2(temp, [ { raq: Oxemani.x, kaq: Oxemani.z, l6da: L6DaH(Oxemani.x, Oxemani.z), p6zukani: KuMuS2k61o } ]);
  else if ( Oxemani.pudal === "taksal" ) vepaqLarika(temp, [ { raq: Oxemani.x, kaq: Oxemani.z, l6da: L6DaH(Oxemani.x, Oxemani.z), p6zukani: KuMuS2k61o } ]);
  else if ( Oxemani.pudal === "tlexlefhxakai" ) vepaqTlexlefhxakai(temp, [ { raq: Oxemani.x, kaq: Oxemani.z, l6da: L6DaH(Oxemani.x, Oxemani.z), p6zukani: KuMuS2k61o } ]);
  else if ( Oxemani.pudal === "tlexlefp2sai" ) vepaqTlexlefP2sa(temp, [ { raq: Oxemani.x, kaq: Oxemani.z, l6da: L6DaH(Oxemani.x, Oxemani.z), p6zukani: KuMuS2k61o } ]);
  else if ( Oxemani.pudal === "t6keq" ) vepaqNeq2qHat6keq(temp, Oxemani.x, Oxemani.z, L6DaH, KuMuS2k61o, Oxemani.s2sabo ?? -0o1);
  else if ( Oxemani.pudal === "xabe" ) vepaqNeq2qXabe(temp, Oxemani.x, Oxemani.z, L6DaH, KuMuS2k61o, Oxemani.xabePudal ?? 0o0);
  else if ( Oxemani.pudal === "akvapaga" ) {
    const BaHaSkeK2 = Math.max(0o0, Math.min(KubK2 - 0o1, Math.floor(( Oxemani.x - N2kX0 ) / TozuQa5esc2)));
    const BaHaSkeK2Du = Math.max(0o0, Math.min(KubK2 - 0o1, Math.floor(( Oxemani.z - N2kZ0 ) / TozuQa5esc2)));
    const Nivel = tsasaVem2De(BaHaSkeK2, BaHaSkeK2Du, Oxemani.x, Oxemani.z);
    const SkeK2B = vepaqNeq2qnPaga(temp, Oxemani.pagapudal ?? 0o0, Oxemani.x, Oxemani.z,
      Nivel === null ? L6DaH(Oxemani.x, Oxemani.z) : Nivel * YTROIGO, KuMuS2k61o);
    if ( SkeK2B ) { temp.remove(SkeK2B.hate2); hate2.add(SkeK2B.hate2); }
  } else if ( Oxemani.pudal === "temek" ) {
    const SkeK2P = vepaqNeq2qnTemek(temp, Oxemani.x, Oxemani.z, L6DaH, Oxemani.cabole ?? 0o400, KuMuS2k61o);
    if ( SkeK2P ) { temp.remove(SkeK2P.hate2); hate2.add(SkeK2P.hate2); }
  } else if ( Oxemani.pudal === "npco" ) {
    const s2qena = vepaqS2qena(vefalSoqte(Oxemani.soqte ?? 0o0),
      ( Oxemani.tsaqHaxe ?? 0o0 ) === 0o1 ? "saf" : "c2na1aq");
    s2qena.hate.position.set(Oxemani.x, L6DaH(Oxemani.x, Oxemani.z), Oxemani.z);
    s2qena.hate.rotation.y = Oxemani.s2sabo ?? 0o0;
    hate2.add(s2qena.hate);
  } else if ( Oxemani.pudal === "s2kaj2" ) {
    const BaHaSkeK2 = Math.max(0o0, Math.min(KubK2 - 0o1, Math.floor(( Oxemani.x - N2kX0 ) / TozuQa5esc2)));
    const BaHaSkeK2Du = Math.max(0o0, Math.min(KubK2 - 0o1, Math.floor(( Oxemani.z - N2kZ0 ) / TozuQa5esc2)));
    const Nivel = tsasaVem2De(BaHaSkeK2, BaHaSkeK2Du, Oxemani.x, Oxemani.z);
    const s2tani = kf2S2tani(temp, Oxemani.x, Oxemani.z, Oxemani.s2sabo ?? 0o0, ORAPUKEK,
      Nivel === null ? L6DaH(Oxemani.x, Oxemani.z) : Nivel * YTROIGO, Oxemani.haxe === "satala" ? "satala" : "kozunu");
    s2tani.group.position.set(Oxemani.x, Nivel === null ? L6DaH(Oxemani.x, Oxemani.z) : Nivel * YTROIGO, Oxemani.z);
    s2tani.group.rotation.y = Oxemani.s2sabo ?? 0o0;
  } else if ( Oxemani.pudal === "spacosxipo" ) {
    vepaqKrasesxagxon(temp, Oxemani.x, vaknesmiL6da, Oxemani.z, ORAPUKEK, ENIRAPUKEK);
  } else if ( OxemaniKonstruCsaRa[Oxemani.pudal] ) {
    const hunaq = Oxemani.pudal === "ka5asexaz" ? "ka5asexazxipo" : Oxemani.pudal;
    const havem2 = hunaq === "ka5asexazxipo" ? HAVEM2K2FE.ka5asexazxipo : hunaq === "qaman2" ? 0o7 : hunaq === "kawuk2" ? 0o10 : 0o4;
    const Hunaq = {
      x: Oxemani.x, z: Oxemani.z, type: hunaq, name: "zace",
      havem2, w: 0o1000 * KuMuS2k61o, d: 0o1000 * KuMuS2k61o,
      b6k61oL6da: hunaq === "ka5asexazxipo" ? 0o332 : hunaq === "kawuk2" ? 0o300 : hunaq === "kasafeo" ? 0o332 : 0o315,
      rot: Oxemani.s2sabo ?? 0o0, diamond: true, h0: L6DaH(Oxemani.x, Oxemani.z),
      psaz: hunaq === "ka5asexazxipo" ? 0o0 : havem2, b6k61oL6daSub: 0o246,
    };
    vepaqPaq(Hunaq, temp, [], L6DaH);
  } else if ( Oxemani.pudal === "hxeuxfo" || Oxemani.pudal === "hxeuxfoPa12" ) {
    if ( Oxemani.pudal === "hxeuxfoPa12" ) {
      vepaqXalKawoniQoxa(temp, [ [ Oxemani.x, Oxemani.z ] ], L6DaH, dioritaPukek(), kf2T6hnaPukek());
      vepaqHxeuxfoHatoxemani(temp, [ { x: Oxemani.x, z: Oxemani.z, y: L6DaH(Oxemani.x, Oxemani.z) + 0o40 - 0o2, s2sabo: Oxemani.s2sabo ?? Math.PI / 0o4 } ], dioritaPukek(), ORAPUKEK);
    } else {
      vepaqHxeuxfoHatoxemani(temp, [ { x: Oxemani.x, z: Oxemani.z, y: L6DaH(Oxemani.x, Oxemani.z), s2sabo: Oxemani.s2sabo ?? Math.PI / 0o4 } ], dioritaPukek(), ORAPUKEK);
    }
  } else if ( Oxemani.pudal === "hxeuxfoC2na" ) {
    vepaqHxeuxfoHatoxemani(temp, [ { x: Oxemani.x, z: Oxemani.z, y: L6DaH(Oxemani.x, Oxemani.z), s2sabo: Oxemani.s2sabo ?? 0o0, qoxa: "c2na" } ], dioritaPukek(), ORAPUKEK);
  } else if ( Oxemani.pudal === "caqa1asa" ) {
    vepaqCaqa1asa(temp, [ { x: Oxemani.x, z: Oxemani.z, s2sabo: Oxemani.s2sabo, p6zukani: KuMuS2k61o } ], L6DaH, dioritaPukek(), kf2T6hnaPukek());
  } else if ( Oxemani.pudal === "kekufxeso" ) {
    vepaqKekufxeso(temp, [ { x: Oxemani.x, z: Oxemani.z, s2sabo: Oxemani.s2sabo ?? 0o0 } ], L6DaH, ORAPUKEK);
  }
  while ( temp.children.length ) hate2.add(temp.children[0o0]);
}

function kf2OxemaniTozu() {
  if ( oxemaniBakaMak2f ) return;
  oxemaniBakaMak2f = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  kf2K2fcakukC2c2k( oxemaniBakaMak2f );
  oxemaniBakaMak2f.setSize(0o2000, 0o2000);
  oxemaniBakaMak2f.setClearColor(0x000000, 0o0);
  oxemaniBakaCatahaq = new THREE.OrthographicCamera(-JeP2s, JeP2s, JeP2s, -JeP2s, 0o100, 0o60000);
  oxemaniBakaCatahaq.up.set(0o0, 0o0, 0o1);
  oxemaniBakaCatahaq.position.set(0o0, 0o47000, 0o0);
  oxemaniBakaCatahaq.lookAt(0o0, 0o0, 0o0);
  oxemaniBakaKagani = new THREE.Scene();

  kf2GelesᶅijeCakamaha( oxemaniBakaKagani, {
    canaWeh2: 0xb8d8e8, kozuWeh2: 0x384838, canaVem2: 0o35/0o40,
    sunaWeh2: 0xf8f0d8, sunaVem2: 0o43/0o40,
    sunaHaxekuxa: [ -0o40000, 0o47000, 0o30000 ],
    vetem2Weh2: 0x404848, vetem2Vem2: 0o15/0o40,
  } );

  kf2QatsiikeCana( oxemaniBakaKagani, oxemaniBakaMak2f, { vem2: 0o1/0o10 } );
  oxemaniGrupo2D = new THREE.Group();
  oxemaniBakaKagani.add(oxemaniGrupo2D);
  oxemaniBakaQa5esc2 = oxemaniBakaMak2f.domElement;
}

export function vepaqTom6Oxemani(): void {
  if ( oxemani.length > 0o0 ) kf2OxemaniTozu();
  if ( oxemaniGrupo2D && oxemaniBakaMak2f && oxemaniBakaKagani && oxemaniBakaCatahaq ) {
    while ( oxemaniGrupo2D.children.length ) oxemaniGrupo2D.remove(oxemaniGrupo2D.children[0o0]);
    for ( const Oxemani of oxemani ) vepaqOxemani(oxemaniGrupo2D, Oxemani);
    oxemaniBakaMak2f.render(oxemaniBakaKagani, oxemaniBakaCatahaq);
  }
  if ( oxemaniGrupo3D ) {
    while ( oxemaniGrupo3D.children.length ) oxemaniGrupo3D.remove(oxemaniGrupo3D.children[0o0]);
    for ( const Oxemani of oxemani ) vepaqOxemani(oxemaniGrupo3D, Oxemani);
  }
}

const oxemaniAntaupaVid = kfe<HTMLCanvasElement>("oxemaniAntaupaVid");
export let oxemaniNe3ak2Mak2f: THREE.WebGLRenderer | null = null;
export let oxemaniNe3ak2Kagani: THREE.Scene | null = null;
export let oxemaniNe3ak2Catahaq: THREE.PerspectiveCamera | null = null;
export let oxemaniNe3ak2Hate: THREE.Group | null = null;
function kf2OxemaniAntaupaVid(): void {
  if ( oxemaniNe3ak2Mak2f ) return;
  oxemaniNe3ak2Mak2f = new THREE.WebGLRenderer({ canvas: oxemaniAntaupaVid, antialias: true, alpha: true, preserveDrawingBuffer: true });
  kf2K2fcakukC2c2k( oxemaniNe3ak2Mak2f );
  oxemaniNe3ak2Mak2f.setClearColor(0x000000, 0o0);
  oxemaniNe3ak2Kagani = new THREE.Scene();
  oxemaniNe3ak2Catahaq = new THREE.PerspectiveCamera(0o50, 0o1, 0o100, 0o76400);
  oxemaniNe3ak2Catahaq.position.set(0o2000, 0o1400, 0o2000);

  kf2GelesᶅijeCakamaha( oxemaniNe3ak2Kagani );

  kf2QatsiikeCana( oxemaniNe3ak2Kagani, oxemaniNe3ak2Mak2f, { vem2: 0o1/0o4 } );
  oxemaniNe3ak2Hate = new THREE.Group();
  oxemaniNe3ak2Kagani.add(oxemaniNe3ak2Hate);
}
const OxemaniNe3ak2VoP2CsaRa = new Map<string, string>();

function kf2OxemaniNe3ak2VoP2(pudal: string): string | null {
  const voP2Zace = OxemaniNe3ak2VoP2CsaRa.get(pudal);
  if ( voP2Zace ) return voP2Zace;
  kf2OxemaniAntaupaVid();
  if ( !oxemaniNe3ak2Mak2f || !oxemaniNe3ak2Kagani || !oxemaniNe3ak2Catahaq || !oxemaniNe3ak2Hate ) return null;
  vepaqOxemaniNe3ak2(pudal);
  oxemaniNe3ak2Hate.rotation.y = 0o0;
  oxemaniNe3ak2Mak2f.render(oxemaniNe3ak2Kagani, oxemaniNe3ak2Catahaq);
  const voP2 = oxemaniNe3ak2Mak2f.domElement.toDataURL("image/png");
  OxemaniNe3ak2VoP2CsaRa.set(pudal, voP2);
  return voP2;
}

function vepaqOxemaniNe3ak2(pudal: string): void {
  if ( !oxemaniNe3ak2Hate || !oxemaniNe3ak2Catahaq ) return;
  while ( oxemaniNe3ak2Hate.children.length ) oxemaniNe3ak2Hate.remove(oxemaniNe3ak2Hate.children[0o0]);
  oxemaniNe3ak2Hate.position.set(0o0, 0o0, 0o0);
  oxemaniNe3ak2Hate.rotation.set(0o0, 0o0, 0o0);
  const Oxemani = { x: 0o0, z: 0o0, pudal, p6zukani: oxemaniS2Ha.p6zukani,
    s2sabo: oxemaniS2Ha.s2sabo, pagapudal: oxemaniS2Ha.pagapudal, cabole: oxemaniS2Ha.cabole,
    soqte: oxemaniS2Ha.soqte, tsaqHaxe: oxemaniS2Ha.tsaqHaxe, xabePudal: oxemaniS2Ha.xabePudal,
    haxe: oxemaniS2Ha.haxe === 0o1 ? "satala" : "kozunu" };
  vepaqOxemani(oxemaniNe3ak2Hate, Oxemani, { l6da: () => 0o0, vaknesmiL6da: 0o1000 });
  const kesto = new THREE.Box3().setFromObject(oxemaniNe3ak2Hate);
  const pal6 = kesto.getSize(new THREE.Vector3()).length() || 0o1000;
  const sost2 = kesto.getCenter(new THREE.Vector3());
  oxemaniNe3ak2Hate.position.sub(sost2);
  const h6kuni = Math.max(0o1400, pal6 * 0o35/0o40);
  oxemaniNe3ak2Catahaq.near = Math.max(0o100, h6kuni * 0o1/0o20);
  oxemaniNe3ak2Catahaq.far = h6kuni * 0o10 + 0o20000;
  oxemaniNe3ak2Catahaq.position.set(h6kuni * 0o63/0o100, h6kuni * 0o25/0o40, h6kuni * 0o63/0o100);
  oxemaniNe3ak2Catahaq.updateProjectionMatrix();
  oxemaniNe3ak2Catahaq.lookAt(0o0, 0o0, 0o0);
}

export function vepaqTom6OxemaniAntaupaVid(): void {
  kf2OxemaniAntaupaVid();
  vepaqOxemaniNe3ak2(oxemaniAktiva);
}

export function tlak2OxemaniCatsara(): void {
  oxemaniCatsara.innerHTML = "";
  if ( oxemani.length === 0o0 ) {
    const qun2 = document.createElement("p");
    qun2.className = "kefhuruq";
    qun2.textContent = "ſɟᴜ ｡ ʃᴜ j͐ʃɹ ｡ ſɭᴜ ſןᴜ ｡";
    oxemaniCatsara.append(qun2);
    return;
  }
  oxemani.forEach(( Oxemani, BaHaSkeK2 ) => {
    const x2pa = document.createElement("sabosuc2w2q");
    const pudal = OxemaniHunaqCsaRa[Oxemani.pudal];
    const ksaka = pudal ? pudal.ksaka : Oxemani.pudal;
    const ne3ak2Vid = document.createElement("img");
    const voP2 = kf2OxemaniNe3ak2VoP2(Oxemani.pudal);
    if ( voP2 ) ne3ak2Vid.src = voP2;
    ne3ak2Vid.alt = "";
    const catsiina = document.createElement("button");
    catsiina.textContent = ksaka + "  ( " + Oxemani.x.toFixed(0o2) + ", " + Oxemani.z.toFixed(0o2) + " )";
    catsiina.setAttribute("aria-pressed", String(BaHaSkeK2 === sukf2qitaOxemani));
    catsiina.addEventListener("click", () => {
      sukf2qitaOxemani = sukf2qitaOxemani === BaHaSkeK2 ? -0o1 : BaHaSkeK2;
      tlak2OxemaniCatsara();
      vefalOxemaniCsaRaHap2d2();
      s2tasDesegnoCsaRa();
    });
    const neKaL2 = document.createElement("button");
      neKaL2.textContent = "ı],ɔ j͑ʃᴜ̭ɔ ɭʃꞇ ✕";
    neKaL2.addEventListener("click", () => neKaL2Oxemani(BaHaSkeK2));
    x2pa.append(ne3ak2Vid, catsiina, neKaL2);
    oxemaniCatsara.append(x2pa);
  });
}

export function tlak2OxemaniS2HaCsaRa(): void {
  const KuMuS2k61o = oxemaniAktiva;
  let html = "";
  const glitilo = ( ksaka: string, ca3aq: string, P2s: number, max: number, vepat6ni: number, sufikso: string ): string => {
    const SkeK2V = oxemaniS2Ha[ca3aq];
    return "<label> " + ksaka + " <span id=\"s2HaSkeK2" + ca3aq + "\"></span>" + ( sufikso || "" )
      + "<input type=\"range\" data-oxemani-s2-ha=\"" + ca3aq + "\" min=\"" + P2s + "\" max=\"" + max
      + "\" step=\"" + vepat6ni + "\" value=\"" + SkeK2V + "\"></label>";
  };
  const masukf2q = ( ksaka: string, ca3aq: string, hasukf2qani: string[] ): string => {
    return "<label> " + ksaka + " <select data-oxemani-s2-ha=\"" + ca3aq + "\">"
      + hasukf2qani.map(( op, BaHaSkeK2 ) => "<option value=\"" + BaHaSkeK2 + "\"" + ( oxemaniS2Ha[ca3aq] === BaHaSkeK2 ? " selected" : "" ) + ">" + op + "</option>").join("")
      + "</select></label>";
  };
  html += glitilo("ſןᴜ j͐ʃэ", "p6zukani", 0o1/0o4, 0o3, 0o1/0o20, "");
  if ( KuMuS2k61o === "npco" ) {
  html += glitilo("j͑ʃɹ j͑ʃᴜ ʃɜ", "s2sabo", 0o0, 0o311/0o40, 0o1/0o20, " rad");
  html += masukf2q("ſɭᴜ ſןɹ", "soqte", OxemaniHasoqteCsaRa);
  html += masukf2q("ſɭᴜ ſןɹ ｡ ſᶘᴜ", "tsaqHaxe", [ "ſɟᴜ", "ſɟᴜ ᶗ‹" ]);
  } else if ( KuMuS2k61o === "akvapaga" ) {
  html += masukf2q("ſ͕ɭɜ ı],ᴜ", "pagapudal", OxemaniBestoHunaqCsaRa);
  } else if ( KuMuS2k61o === "temek" ) {
  html += glitilo("ſɭᴜ ſɭˬꞇƽ", "cabole", 0o100, 0o2400, 0o40, " un");
  } else if ( KuMuS2k61o === "t6keq" ) {
  html += glitilo("j͑ʃɹ j͑ʃᴜ ʃɜ", "s2sabo", 0o0, 0o311/0o40, 0o1/0o20, " rad");
  } else if ( KuMuS2k61o === "xabe" ) {
  html += masukf2q("ſᶘꞇ ɭl̀ɔ", "xabePudal", [ "ſɭɜ ɭʃᴜ", "j͑ʃɹ ı],w" ]);
  } else if ( KuMuS2k61o === "s2kaj2" ) {
  html += glitilo("j͑ʃɹ j͑ʃᴜ ʃɜ", "s2sabo", -0o315/0o100, 0o315/0o100, 0o1/0o20, " rad");
  html += masukf2q("ſɭᴜ ſןᴜ ɭʃᴜ", "haxe", OxemaniKanuoHaxeCsaRa);
  } else if ( OxemaniKonstruCsaRa[KuMuS2k61o] || KuMuS2k61o === "hxeuxfo" || KuMuS2k61o === "hxeuxfoPa12" || KuMuS2k61o === "hxeuxfoC2na" || KuMuS2k61o === "caqa1asa" || KuMuS2k61o === "kekufxeso" ) {
  html += glitilo("j͑ʃɹ j͑ʃᴜ ʃɜ", "s2sabo", 0o0, 0o311/0o40, 0o1/0o20, " rad");
  }
  oxemaniS2HaCsaRa.innerHTML = html;
  hakfe<HTMLInputElement | HTMLSelectElement>("input[data-oxemani-s2-ha], select[data-oxemani-s2-ha]", oxemaniS2HaCsaRa).forEach(el => {
    el.addEventListener("input", () => {
      oxemaniS2Ha[el.dataset.oxemaniS2Ha ?? ""] = +el.value;
      tlak2S2HaHaskek2();
    });
    el.addEventListener("change", () => {
      oxemaniS2Ha[el.dataset.oxemaniS2Ha ?? ""] = +el.value;
      tlak2S2HaHaskek2();
      vepaqTom6OxemaniAntaupaVid();
    });
  });
  tlak2S2HaHaskek2();
}
function tlak2S2HaHaskek2(): void {
  hakfe<HTMLInputElement>("input[type=range]", oxemaniS2HaCsaRa).forEach(el => {
    const sp = xaqadi<HTMLElement>("#s2HaSkeK2" + String(el.dataset.oxemaniS2Ha));
    if ( sp ) sp.textContent = ( +el.value ).toFixed(0o2);
  });
}

export function tsiinanusabosaiHatoxemani(AktivaCsaRa: boolean): void {
  oxemaniModo = AktivaCsaRa;
  tlak2S2l2meSak();
  if ( AktivaCsaRa ) {
    tsiinanusabosaiIlSak("oxemani");
    vepaqTom6OxemaniAntaupaVid();
  }
  oxemaniCaKe.classList.toggle("kobe", !AktivaCsaRa);
  Haku1oCaKe.classList.toggle("kobe", AktivaCsaRa);
  tlak2Haku1o();
  tlak2Kursoro();
  tlak23DnIloCsaRa();
  if ( !AktivaCsaRa ) { tlak2Haqan2k(null, null); sukf2qitaOxemani = -0o1; tlak2OxemaniCatsara(); }
  vefalOxemaniCsaRaHap2d2();
  kx2weh2(0o0, 0o0, CalK2 - 0o1, CalK2 - 0o1);
  s2tasDesegnoCsaRa();
  if ( triaDimensia && mut6qMesh ) tlak23DCakamahaCsaRa({ BaHaSkeK2X0: 0o0, BaHaSkeK2X1: KubK2 - 0o1, BaHaSkeK2Z0: 0o0, BaHaSkeK2Z1: KubK2 - 0o1 });
}
