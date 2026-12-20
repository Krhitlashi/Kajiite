// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſɭ,ᴜ ſɟɔᴎ 📃 ⧽≻

import * as THREE from "three";
import { kradaN2kX as xahaKrado, kradaN2kZ as xahaKradoZ } from "./krado.js";
import { JeP2s, CalK2 } from "./havecax2l.js";
import { kx2weh2 } from "./1ane.js";
import { mut6qL6da, tsasaVem2De, tsekeTsasaSoza } from "./1asa.js";
import { triaDimensia, mut6qMesh, ca1araGrupo3D, YTROIGO,
  tlak23DCakamahaCsaRa, tlak23DnIloCsaRa } from "./p6kpu.js";
import { vepaqPaq } from "../../../skek2/hapaq/satalaj-hapaq.js";
import { HAVEM2K2FE } from "../../../skek2/hapaq/satalaj/hahunaq.js";
import { vepaqHxeuxfoHatoxemani } from "../../../skek2/hapaq/hx0xfa/hahufwuk2.js";
import { vepaqKekufxeso } from "../../../skek2/w2ta/kubes.js";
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

export let ca1ara: Neq2qObjekto[] = [];
export let ca1araModo = false;
export let ca1araIlo = "neq2q";
export let ca1araSakata = -0o1;
export let ca1araAktiva = "lam2v";
export let sukf2qitaCa1ara = -0o1;
const ca1araS2Ha: Record<string, number> = { p6zukani: 0o1, s2sabo: 0o0, pagapudal: 0o0, cabole: 0o4, soqte: 0o0, tsaqHaxe: 0o0, xabePudal: 0o0, haxe: 0o0 };
export const Ca1araHunaqCsaRa: Record<string, { ksaka: string; weh2: string }> = {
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
  kekufxeso:   { ksaka: "ſɭᴜ ſןɜ ⭐",   weh2: "#60a0b8" },
  s2kaj2:        { ksaka: "ſᶘᴜ j͑ʃᴜ ｡ ſɭᴜ 🛶",      weh2: "#c8b890" },
  spacosxipo:   { ksaka: "}ʃᴜ j͐ʃᴜ ｡ ſɟᴜ 🚀", weh2: "#d8b068" },
};
const Ca1araBestoHunaqCsaRa = [ "Liixkupukai", "Liixcaxlefai", "Pleŭrobrakia", "Tq2wa", "Tolxu" ];
const Ca1araHasoqteCsaRa = [ "ſɭɜ ɭʃᴜ", "ſɭэ ſ͕ɭᴜ", "ſɭᴜ ſןɜ", "ſɟᴜ ꞁȷ̀ᴜ", "ſᶘᴜ j͑ʃᴜ", "j͑ʃɹ ı],w", "ſᶘꞇ ɭl̀ɔ", "ſɭɜ ı],ᴜ", "ſɭᴜ ſןᴜ", "ſᶘᴜ j͑ʃᴜ ʌ ſɭɜ" ];
const Ca1araKanuoHaxeCsaRa = [ "ſɭɜ ſɭᴜ", "ſɭᴜ ſןɜ" ];

export let ca1araGrupo2D: THREE.Group | null = null;
let ca1araBakaKagani: THREE.Scene | null = null;
let ca1araBakaCatahaq: THREE.OrthographicCamera | null = null;
let ca1araBakaMak2f: THREE.WebGLRenderer | null = null;
export let ca1araBakaP2t6zo: HTMLCanvasElement | null = null;

interface Ca1araLigo {
  l6daInterp: ( N2kX: number, N2kZ: number ) => number;
  kix2P6zuk: () => number;
  KubK2: number;
  TozuP2t6: number;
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
let TozuP2t6: number;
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

export function c2kCa1araLigo(C2kLigo: Ca1araLigo): void {
  l6daInterp = C2kLigo.l6daInterp;
  kix2P6zuk = C2kLigo.kix2P6zuk;
  KubK2 = C2kLigo.KubK2; TozuP2t6 = C2kLigo.TozuP2t6; N2kX0 = C2kLigo.N2kX0; N2kZ0 = C2kLigo.N2kZ0;
  ORAPUKEK = C2kLigo.ORAPUKEK; ENIRAPUKEK = C2kLigo.ENIRAPUKEK;
  dioritaPukek = C2kLigo.dioritaPukek;
  s2k61oKuMuT2f = C2kLigo.s2k61oKuMuT2f; Luj2 = C2kLigo.Luj2;
  s2tasVeq6k2itaCsaRa = C2kLigo.s2tasVeq6k2itaCsaRa; s2tasDesegnoCsaRa = C2kLigo.s2tasDesegnoCsaRa;
  tlak2S2l2meSak = C2kLigo.tlak2S2l2meSak; tsiinanusabosaiIlSak = C2kLigo.tsiinanusabosaiIlSak;
  tlak2Haku1o = C2kLigo.tlak2Haku1o; tlak2Kursoro = C2kLigo.tlak2Kursoro;
}

export function kf2Ca1araCsaRa(hatCa1ara: Neq2qObjekto[]): void {
  ca1ara = Array.isArray(hatCa1ara)
    ? hatCa1ara.map(zace => ( { ...zace, x: xahaKrado(zace.x), z: xahaKradoZ(zace.z) } ))
    : [];
}

export function catsaraSukf2qitanCa1araCsaRa(BaHaSkeK2: number): void { sukf2qitaCa1ara = BaHaSkeK2; }

const Haku1oCaKe = kfe<HTMLElement>("Haku1oCaKe");
export const ca1araCaKe = kfe<HTMLElement>("ca1araCaKe");
const ca1araPudalCsaRa = kfe<HTMLElement>("ca1araPudalCsaRa");
const ca1araS2HaCsaRa = kfe<HTMLElement>("ca1araS2HaCsaRa");
const ca1araCatsara = kfe<HTMLElement>("ca1araCatsara");
const N2kCsaRaKfe = kfe<HTMLElement>("haqan2k");
const ca1araN2kXMasukf2q = kfe<HTMLInputElement>("ca1araN2kX");
const ca1araN2kZMasukf2q = kfe<HTMLInputElement>("ca1araN2kZ");
const ca1araMetuCa1iNi = kfe<HTMLButtonElement>("ca1araMetu");

export function tlak2Haqan2k(N2kX: number | null, N2kZ: number | null): void {
  if ( !N2kCsaRaKfe ) return;
  if ( N2kX === null || N2kZ === null ) { N2kCsaRaKfe.textContent = "⋯"; return; }
  const kx = xahaKrado(N2kX), kz = xahaKradoZ(N2kZ);
  const L6DaH = mut6qL6da(kx, kz);

  const tsasa = tsekeTsasaSoza(kx, kz);
  N2kCsaRaKfe.textContent = "x " + kx.toFixed(0o2) + "   z " + kz.toFixed(0o2)
    + "   y " + L6DaH.toFixed(0o2) + ( tsasa ? "   ( ſᶘᴜ j͑ʃᴜ )" : "" );
}

export function neq2qCa1ara(N2kX: number, N2kZ: number): void {
  if ( Math.abs(N2kX) > JeP2s || Math.abs(N2kZ) > JeP2s ) return;
  s2k61oKuMuT2f();
  const Ca1ara: Neq2qObjekto = { x: xahaKrado(N2kX), z: xahaKradoZ(N2kZ), pudal: ca1araAktiva };
  const Ca1araVoP2 = Ca1ara as unknown as Record<string, number>;
  for ( const C2kLigo of Object.keys(ca1araS2Ha) ) Ca1araVoP2[C2kLigo] = ca1araS2Ha[C2kLigo];
  if ( Ca1ara.pudal === "s2kaj2" ) Ca1ara.haxe = ca1araS2Ha.haxe === 0o1 ? "satala" : "kozunu";
  ca1ara.push(Ca1ara);
  s2tasVeq6k2itaCsaRa();
    Luj2("ſɭэ j͐ʃꞇ ｡ ɭʃᴜ");
  tlak2Ca1araCatsara();
  vepaqTom6Ca1ara();
  s2tasDesegnoCsaRa();
}

export function ca1araJeN2k(N2kX2: number, N2kZ2: number): number {
  N2kX2 = xahaKrado(N2kX2); N2kZ2 = xahaKradoZ(N2kZ2);
  const h6kuni = Math.max(0o5/0o2, 0o10 / kix2P6zuk());
  let N2kPlosteq = -0o1, KmaL6Da = h6kuni;
  for ( let BaHaSkeK2 = 0o0; BaHaSkeK2 < ca1ara.length; BaHaSkeK2++ ) {
    const Ca1ara = ca1ara[BaHaSkeK2];
    const SkeK2D = Math.hypot(Ca1ara.x - N2kX2, Ca1ara.z - N2kZ2);
    if ( SkeK2D < KmaL6Da ) { KmaL6Da = SkeK2D; N2kPlosteq = BaHaSkeK2; }
  }
  return N2kPlosteq;
}

export function neKaL2Ca1ara(BaHaSkeK2: number): void {
  s2k61oKuMuT2f();
  ca1ara.splice(BaHaSkeK2, 0o1);
  if ( sukf2qitaCa1ara === BaHaSkeK2 ) sukf2qitaCa1ara = -0o1;
  else if ( sukf2qitaCa1ara > BaHaSkeK2 ) sukf2qitaCa1ara--;
  s2tasVeq6k2itaCsaRa();
    Luj2("ſɭэ j͐ʃꞇ ｡ ɭʃᴜ");
  tlak2Ca1araCatsara();
  vefalCa1araCsaRaHap2d2();
  vepaqTom6Ca1ara();
  s2tasDesegnoCsaRa();
}

export function vefalCa1araCsaRaHap2d2(): void {
  if ( !ca1araN2kXMasukf2q ) return;
  if ( sukf2qitaCa1ara >= 0o0 && sukf2qitaCa1ara < ca1ara.length ) {
    const Ca1ara = ca1ara[sukf2qitaCa1ara];
    ca1araN2kXMasukf2q.value = String(Ca1ara.x);
    ca1araN2kZMasukf2q.value = String(Ca1ara.z);
      ca1araMetuCa1iNi.textContent = "ſɟᴜꞁȷ̀ɜ ʌ j͑ʃ'ᴜ ı],ᴜ ſȷᴜ ➡️";
  } else {
      ca1araMetuCa1iNi.textContent = "j͑ʃƽɔ ſɭɹ ʌ j͑ʃ'ɔ ſ̀ȷᴜȝ ➕";
  }
}
ca1araMetuCa1iNi.addEventListener("click", () => {
  const N2kX = parseFloat(ca1araN2kXMasukf2q.value);
  const N2kZ = parseFloat(ca1araN2kZMasukf2q.value);
    if ( !isFinite(N2kX) || !isFinite(N2kZ) ) { Luj2("ſɭɜ ſɭᴜ x ｡ z"); return; }
  if ( Math.abs(N2kX) > JeP2s || Math.abs(N2kZ) > JeP2s ) {
    Luj2("j͑ʃƽɔ ſɭɹ ｡ ɭʃᴜ ɭl̀ɹ ɭʃɔ");
    return;
  }
  if ( sukf2qitaCa1ara >= 0o0 && sukf2qitaCa1ara < ca1ara.length ) {
    s2k61oKuMuT2f();
    const Ca1ara = ca1ara[sukf2qitaCa1ara];
    Ca1ara.x = xahaKrado(N2kX);
    Ca1ara.z = xahaKradoZ(N2kZ);
    s2tasVeq6k2itaCsaRa();
    Luj2("ſɭᴜ ｡ ſɭэ j͐ʃꞇ ｡ ɭʃᴜ");
    tlak2Ca1araCatsara();
    vefalCa1araCsaRaHap2d2();
    vepaqTom6Ca1ara();
    s2tasDesegnoCsaRa();
  } else {
    neq2qCa1ara(N2kX, N2kZ);
  }
});

hakfe<HTMLButtonElement>("#ca1araHacaht2 button").forEach(SkeK2B => {
  SkeK2B.addEventListener("click", () => {
    ca1araIlo = SkeK2B.dataset.ca1araIlo ?? "neq2q";
    hakfe<HTMLButtonElement>("#ca1araHacaht2 button").forEach(N2kX => N2kX.setAttribute("aria-pressed", String(N2kX === SkeK2B)));
  });
});
// ⟪ ꞁȷ̀ɜ ı],ɔ ŋᷠᴜ }ʃꞇ 📃 ⟫
const Ca1araPudalCa1iNiCsaRa = new Map<string, HTMLButtonElement>();

function K2feCa1araPudal(pudal: string): void {
  ca1araAktiva = pudal;
  Ca1araPudalCa1iNiCsaRa.forEach(( ca1iNi, ksaka ) =>
    ca1iNi.setAttribute("aria-pressed", String(ksaka === pudal)));
  tlak2Ca1araS2HaCsaRa();
  vepaqTom6Ca1araAntaupaVid();
  s2tasDesegnoCsaRa();
}

export function tlak2Ca1araPudalCsaRa(): void {
  ca1araPudalCsaRa.innerHTML = "";
  Ca1araPudalCa1iNiCsaRa.clear();
  for ( const pudal of Object.keys(Ca1araHunaqCsaRa) ) {
    const hunaq = Ca1araHunaqCsaRa[pudal];
    const ca1iNi = document.createElement("button");
    ca1iNi.type = "button";
    ca1iNi.dataset.ca1araPudal = pudal;
    ca1iNi.setAttribute("aria-pressed", String(pudal === ca1araAktiva));
    ca1iNi.title = hunaq.ksaka;
    const ne3ak2Vid = document.createElement("img");
    ne3ak2Vid.alt = hunaq.ksaka;
    const voP2 = kf2Ca1araNe3ak2VoP2(pudal);
    if ( voP2 ) ne3ak2Vid.src = voP2;
    const ksakaKfe = document.createElement("span");
    ksakaKfe.textContent = hunaq.ksaka;
    ca1iNi.append(ne3ak2Vid, ksakaKfe);
    ca1iNi.addEventListener("click", () => K2feCa1araPudal(pudal));
    Ca1araPudalCa1iNiCsaRa.set(pudal, ca1iNi);
    ca1araPudalCsaRa.append(ca1iNi);
  }
  vepaqTom6Ca1araAntaupaVid();
}

export function saxeCa1araSak(BaHaSkeK2: number, N2kX: number, N2kZ: number): void {
  if ( ca1araSakata >= 0o0 ) return;
  s2k61oKuMuT2f();
  ca1araSakata = BaHaSkeK2;
  sukf2qitaCa1ara = BaHaSkeK2;
  s2tasVeq6k2itaCsaRa();
    Luj2("ſɭэ j͐ʃꞇ ｡ ɭʃᴜ");
  tlak2Ca1araCatsara();
  vefalCa1araCsaRaHap2d2();
  vasaCa1aranN2kXekuxa(BaHaSkeK2, N2kX, N2kZ);
}

export function vasaCa1aranN2kXekuxa(BaHaSkeK2: number, N2kX: number, N2kZ: number): void {
  const Ca1ara = ca1ara[BaHaSkeK2];
  Ca1ara.x = xahaKrado(N2kX);
  Ca1ara.z = xahaKradoZ(N2kZ);
  vepaqTom6Ca1ara();
  s2tasDesegnoCsaRa();
}
export function fu36Ca1araSak(): void {
  if ( ca1araSakata < 0o0 ) return;
  ca1araSakata = -0o1;
  tlak2Ca1araCatsara();
  vefalCa1araCsaRaHap2d2();
  s2tasDesegnoCsaRa();
}

const Ca1araKonstruCsaRa: Record<string, number> = { qaman2: 0o1, kawuk2: 0o1, kap2: 0o1, geqqa: 0o1, kasafeo: 0o1, ka5asexaz: 0o1 };

interface VepaqHasukf2qani {
  l6da?: ( N2kX: number, N2kZ: number ) => number;
  vaknesmiL6da?: number;
}

function vepaqCa1ara(hate2: THREE.Object3D, Ca1ara: Neq2qObjekto, hasukf2qani: VepaqHasukf2qani = {}): void {
  const temp = new THREE.Scene();
  const L6DaH = hasukf2qani.l6da ? hasukf2qani.l6da : ( N2kX: number, N2kZ: number ) => {
    const kx = xahaKrado(N2kX), kz = xahaKradoZ(N2kZ);
    return mut6qL6da(kx, kz) * YTROIGO;
  };
  const vaknesmiL6da = hasukf2qani.vaknesmiL6da !== undefined ? hasukf2qani.vaknesmiL6da : 0o40 * YTROIGO;
  const KuMuS2k61o = Ca1ara.p6zukani ?? 0o1;
  if ( Ca1ara.pudal === "lam2v" ) vepaqQacel2(temp, [ { raq: Ca1ara.x, kaq: Ca1ara.z, l6da: L6DaH(Ca1ara.x, Ca1ara.z), p6zukani: KuMuS2k61o } ]);
  else if ( Ca1ara.pudal === "taksal" ) vepaqLarika(temp, [ { raq: Ca1ara.x, kaq: Ca1ara.z, l6da: L6DaH(Ca1ara.x, Ca1ara.z), p6zukani: KuMuS2k61o } ]);
  else if ( Ca1ara.pudal === "tlexlefhxakai" ) vepaqTlexlefhxakai(temp, [ { raq: Ca1ara.x, kaq: Ca1ara.z, l6da: L6DaH(Ca1ara.x, Ca1ara.z), p6zukani: KuMuS2k61o } ]);
  else if ( Ca1ara.pudal === "tlexlefp2sai" ) vepaqTlexlefP2sa(temp, [ { raq: Ca1ara.x, kaq: Ca1ara.z, l6da: L6DaH(Ca1ara.x, Ca1ara.z), p6zukani: KuMuS2k61o } ]);
  else if ( Ca1ara.pudal === "t6keq" ) vepaqNeq2qHat6keq(temp, Ca1ara.x, Ca1ara.z, L6DaH, KuMuS2k61o, Ca1ara.s2sabo ?? -0o1);
  else if ( Ca1ara.pudal === "xabe" ) vepaqNeq2qXabe(temp, Ca1ara.x, Ca1ara.z, L6DaH, KuMuS2k61o, Ca1ara.xabePudal ?? 0o0);
  else if ( Ca1ara.pudal === "akvapaga" ) {
    const BaHaSkeK2 = Math.max(0o0, Math.min(KubK2 - 0o1, Math.floor(( Ca1ara.x - N2kX0 ) / TozuP2t6)));
    const BaHaSkeK2Du = Math.max(0o0, Math.min(KubK2 - 0o1, Math.floor(( Ca1ara.z - N2kZ0 ) / TozuP2t6)));
    const Nivel = tsasaVem2De(BaHaSkeK2, BaHaSkeK2Du, Ca1ara.x, Ca1ara.z);
    const SkeK2B = vepaqNeq2qnPaga(temp, Ca1ara.pagapudal ?? 0o0, Ca1ara.x, Ca1ara.z,
      Nivel === null ? L6DaH(Ca1ara.x, Ca1ara.z) : Nivel * YTROIGO, KuMuS2k61o);
    if ( SkeK2B ) { temp.remove(SkeK2B.hate2); hate2.add(SkeK2B.hate2); }
  } else if ( Ca1ara.pudal === "temek" ) {
    const SkeK2P = vepaqNeq2qnTemek(temp, Ca1ara.x, Ca1ara.z, L6DaH, Ca1ara.cabole ?? 0o4, KuMuS2k61o);
    if ( SkeK2P ) { temp.remove(SkeK2P.hate2); hate2.add(SkeK2P.hate2); }
  } else if ( Ca1ara.pudal === "npco" ) {
    const s2qena = vepaqS2qena(vefalSoqte(Ca1ara.soqte ?? 0o0),
      ( Ca1ara.tsaqHaxe ?? 0o0 ) === 0o1 ? "saf" : "c2na1aq");
    s2qena.hate.position.set(Ca1ara.x, L6DaH(Ca1ara.x, Ca1ara.z), Ca1ara.z);
    s2qena.hate.rotation.y = Ca1ara.s2sabo ?? 0o0;
    hate2.add(s2qena.hate);
  } else if ( Ca1ara.pudal === "s2kaj2" ) {
    const BaHaSkeK2 = Math.max(0o0, Math.min(KubK2 - 0o1, Math.floor(( Ca1ara.x - N2kX0 ) / TozuP2t6)));
    const BaHaSkeK2Du = Math.max(0o0, Math.min(KubK2 - 0o1, Math.floor(( Ca1ara.z - N2kZ0 ) / TozuP2t6)));
    const Nivel = tsasaVem2De(BaHaSkeK2, BaHaSkeK2Du, Ca1ara.x, Ca1ara.z);
    const s2tani = kf2S2tani(temp, Ca1ara.x, Ca1ara.z, Ca1ara.s2sabo ?? 0o0, ORAPUKEK,
      Nivel === null ? L6DaH(Ca1ara.x, Ca1ara.z) : Nivel * YTROIGO, Ca1ara.haxe === "satala" ? "satala" : "kozunu");
    s2tani.group.position.set(Ca1ara.x, Nivel === null ? L6DaH(Ca1ara.x, Ca1ara.z) : Nivel * YTROIGO, Ca1ara.z);
    s2tani.group.rotation.y = Ca1ara.s2sabo ?? 0o0;
  } else if ( Ca1ara.pudal === "spacosxipo" ) {
    vepaqKrasesxagxon(temp, Ca1ara.x, vaknesmiL6da, Ca1ara.z, ORAPUKEK, ENIRAPUKEK);
  } else if ( Ca1araKonstruCsaRa[Ca1ara.pudal] ) {
    const hunaq = Ca1ara.pudal === "ka5asexaz" ? "ka5asexazxipo" : Ca1ara.pudal;
    const havem2 = hunaq === "ka5asexazxipo" ? HAVEM2K2FE.ka5asexazxipo : hunaq === "qaman2" ? 0o7 : hunaq === "kawuk2" ? 0o10 : 0o4;
    const Hunaq = {
      x: Ca1ara.x, z: Ca1ara.z, type: hunaq, name: "zace",
      havem2, w: 0o10 * KuMuS2k61o, d: 0o10 * KuMuS2k61o,
      b6k61oL6da: hunaq === "ka5asexazxipo" ? 0o155/0o40 : hunaq === "kawuk2" ? 0o30/0o10 : hunaq === "kasafeo" ? 0o155/0o40 : 0o315/0o100,
      rot: Ca1ara.s2sabo ?? 0o0, diamond: true, h0: L6DaH(Ca1ara.x, Ca1ara.z),
      psaz: hunaq === "ka5asexazxipo" ? 0o0 : havem2, b6k61oL6daSub: 0o123/0o40,
    };
    vepaqPaq(Hunaq, temp, [], L6DaH);
  } else if ( Ca1ara.pudal === "hxeuxfo" || Ca1ara.pudal === "hxeuxfoPa12" ) {
    if ( Ca1ara.pudal === "hxeuxfoPa12" ) {
      vepaqXalKawoniQoxa(temp, [ [ Ca1ara.x, Ca1ara.z ] ], L6DaH, dioritaPukek(), kf2T6hnaPukek());
      vepaqHxeuxfoHatoxemani(temp, [ { x: Ca1ara.x, z: Ca1ara.z, y: L6DaH(Ca1ara.x, Ca1ara.z) + 0o4/0o10 - 0o1/0o40, s2sabo: Ca1ara.s2sabo ?? Math.PI / 0o4 } ], dioritaPukek(), ORAPUKEK);
    } else {
      vepaqHxeuxfoHatoxemani(temp, [ { x: Ca1ara.x, z: Ca1ara.z, y: L6DaH(Ca1ara.x, Ca1ara.z), s2sabo: Ca1ara.s2sabo ?? Math.PI / 0o4 } ], dioritaPukek(), ORAPUKEK);
    }
  } else if ( Ca1ara.pudal === "kekufxeso" ) {
    vepaqKekufxeso(temp, [ { x: Ca1ara.x, z: Ca1ara.z, s2sabo: Ca1ara.s2sabo ?? 0o0 } ], L6DaH, ORAPUKEK);
  }
  while ( temp.children.length ) hate2.add(temp.children[0o0]);
}

function kf2Ca1araTozu() {
  if ( ca1araBakaMak2f ) return;
  ca1araBakaMak2f = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  kf2K2fcakukC2c2k( ca1araBakaMak2f );
  ca1araBakaMak2f.setSize(0o2000, 0o2000);
  ca1araBakaMak2f.setClearColor(0x000000, 0o0);
  ca1araBakaCatahaq = new THREE.OrthographicCamera(-JeP2s, JeP2s, JeP2s, -JeP2s, 0o1, 0o600);
  ca1araBakaCatahaq.up.set(0o0, 0o0, 0o1);
  ca1araBakaCatahaq.position.set(0o0, 0o470, 0o0);
  ca1araBakaCatahaq.lookAt(0o0, 0o0, 0o0);
  ca1araBakaKagani = new THREE.Scene();

  kf2GelesᶅijeCakamaha( ca1araBakaKagani, {
    canaWeh2: 0xb8d8e8, kozuWeh2: 0x384838, canaVem2: 0o35/0o40,
    sunaWeh2: 0xf8f0d8, sunaVem2: 0o43/0o40,
    sunaHaxekuxa: [ -0o400, 0o470, 0o300 ],
    vetem2Weh2: 0x404848, vetem2Vem2: 0o15/0o40,
  } );

  kf2QatsiikeCana( ca1araBakaKagani, ca1araBakaMak2f, { vem2: 0o1/0o10 } );
  ca1araGrupo2D = new THREE.Group();
  ca1araBakaKagani.add(ca1araGrupo2D);
  ca1araBakaP2t6zo = ca1araBakaMak2f.domElement;
}

export function vepaqTom6Ca1ara(): void {
  if ( ca1ara.length > 0o0 ) kf2Ca1araTozu();
  if ( ca1araGrupo2D && ca1araBakaMak2f && ca1araBakaKagani && ca1araBakaCatahaq ) {
    while ( ca1araGrupo2D.children.length ) ca1araGrupo2D.remove(ca1araGrupo2D.children[0o0]);
    for ( const Ca1ara of ca1ara ) vepaqCa1ara(ca1araGrupo2D, Ca1ara);
    ca1araBakaMak2f.render(ca1araBakaKagani, ca1araBakaCatahaq);
  }
  if ( ca1araGrupo3D ) {
    while ( ca1araGrupo3D.children.length ) ca1araGrupo3D.remove(ca1araGrupo3D.children[0o0]);
    for ( const Ca1ara of ca1ara ) vepaqCa1ara(ca1araGrupo3D, Ca1ara);
  }
}

const ca1araAntaupaVid = kfe<HTMLCanvasElement>("ca1araAntaupaVid");
export let ca1araNe3ak2Mak2f: THREE.WebGLRenderer | null = null;
export let ca1araNe3ak2Kagani: THREE.Scene | null = null;
export let ca1araNe3ak2Catahaq: THREE.PerspectiveCamera | null = null;
export let ca1araNe3ak2Hate: THREE.Group | null = null;
function kf2Ca1araAntaupaVid(): void {
  if ( ca1araNe3ak2Mak2f ) return;
  ca1araNe3ak2Mak2f = new THREE.WebGLRenderer({ canvas: ca1araAntaupaVid, antialias: true, alpha: true, preserveDrawingBuffer: true });
  kf2K2fcakukC2c2k( ca1araNe3ak2Mak2f );
  ca1araNe3ak2Mak2f.setClearColor(0x000000, 0o0);
  ca1araNe3ak2Kagani = new THREE.Scene();
  ca1araNe3ak2Catahaq = new THREE.PerspectiveCamera(0o50, 0o1, 0o1, 0o764);
  ca1araNe3ak2Catahaq.position.set(0o20, 0o14, 0o20);

  kf2GelesᶅijeCakamaha( ca1araNe3ak2Kagani, {
    canaWeh2: 0xc8e0f0, kozuWeh2: 0x404840, canaVem2: 0o1,
    sunaWeh2: 0xf8f0d8, sunaVem2: 0o115/0o100,
    sunaHaxekuxa: [ -0o12, 0o24, 0o10 ],
    vetem2Weh2: 0x505858, vetem2Vem2: 0o1/0o2,
  } );

  kf2QatsiikeCana( ca1araNe3ak2Kagani, ca1araNe3ak2Mak2f, { vem2: 0o1/0o4 } );
  ca1araNe3ak2Hate = new THREE.Group();
  ca1araNe3ak2Kagani.add(ca1araNe3ak2Hate);
}
const Ca1araNe3ak2VoP2CsaRa = new Map<string, string>();

function kf2Ca1araNe3ak2VoP2(pudal: string): string | null {
  const voP2Zace = Ca1araNe3ak2VoP2CsaRa.get(pudal);
  if ( voP2Zace ) return voP2Zace;
  kf2Ca1araAntaupaVid();
  if ( !ca1araNe3ak2Mak2f || !ca1araNe3ak2Kagani || !ca1araNe3ak2Catahaq || !ca1araNe3ak2Hate ) return null;
  vepaqCa1araNe3ak2(pudal);
  ca1araNe3ak2Hate.rotation.y = 0o0;
  ca1araNe3ak2Mak2f.render(ca1araNe3ak2Kagani, ca1araNe3ak2Catahaq);
  const voP2 = ca1araNe3ak2Mak2f.domElement.toDataURL("image/png");
  Ca1araNe3ak2VoP2CsaRa.set(pudal, voP2);
  return voP2;
}

function vepaqCa1araNe3ak2(pudal: string): void {
  if ( !ca1araNe3ak2Hate || !ca1araNe3ak2Catahaq ) return;
  while ( ca1araNe3ak2Hate.children.length ) ca1araNe3ak2Hate.remove(ca1araNe3ak2Hate.children[0o0]);
  ca1araNe3ak2Hate.position.set(0o0, 0o0, 0o0);
  ca1araNe3ak2Hate.rotation.set(0o0, 0o0, 0o0);
  const Ca1ara = { x: 0o0, z: 0o0, pudal, p6zukani: ca1araS2Ha.p6zukani,
    s2sabo: ca1araS2Ha.s2sabo, pagapudal: ca1araS2Ha.pagapudal, cabole: ca1araS2Ha.cabole,
    soqte: ca1araS2Ha.soqte, tsaqHaxe: ca1araS2Ha.tsaqHaxe, xabePudal: ca1araS2Ha.xabePudal,
    haxe: ca1araS2Ha.haxe === 0o1 ? "satala" : "kozunu" };
  vepaqCa1ara(ca1araNe3ak2Hate, Ca1ara, { l6da: () => 0o0, vaknesmiL6da: 0o10 });
  const kesto = new THREE.Box3().setFromObject(ca1araNe3ak2Hate);
  const pal6 = kesto.getSize(new THREE.Vector3()).length() || 0o10;
  const sost2 = kesto.getCenter(new THREE.Vector3());
  ca1araNe3ak2Hate.position.sub(sost2);
  const h6kuni = Math.max(0o14, pal6 * 0o35/0o40);
  ca1araNe3ak2Catahaq.near = Math.max(0o1, h6kuni * 0o1/0o20);
  ca1araNe3ak2Catahaq.far = h6kuni * 0o10 + 0o200;
  ca1araNe3ak2Catahaq.position.set(h6kuni * 0o63/0o100, h6kuni * 0o25/0o40, h6kuni * 0o63/0o100);
  ca1araNe3ak2Catahaq.updateProjectionMatrix();
  ca1araNe3ak2Catahaq.lookAt(0o0, 0o0, 0o0);
}

export function vepaqTom6Ca1araAntaupaVid(): void {
  kf2Ca1araAntaupaVid();
  vepaqCa1araNe3ak2(ca1araAktiva);
}

export function tlak2Ca1araCatsara(): void {
  ca1araCatsara.innerHTML = "";
  if ( ca1ara.length === 0o0 ) {
    const qun2 = document.createElement("p");
    qun2.className = "kefhuruq";
    qun2.textContent = "ſɟᴜ ｡ ʃᴜ j͐ʃɹ ｡ ſɭᴜ ſןᴜ ｡";
    ca1araCatsara.append(qun2);
    return;
  }
  ca1ara.forEach(( Ca1ara, BaHaSkeK2 ) => {
    const x2pa = document.createElement("sabosuc2w2q");
    const pudal = Ca1araHunaqCsaRa[Ca1ara.pudal];
    const ksaka = pudal ? pudal.ksaka : Ca1ara.pudal;
    const ne3ak2Vid = document.createElement("img");
    const voP2 = kf2Ca1araNe3ak2VoP2(Ca1ara.pudal);
    if ( voP2 ) ne3ak2Vid.src = voP2;
    ne3ak2Vid.alt = "";
    const catsiina = document.createElement("button");
    catsiina.textContent = ksaka + "  ( " + Ca1ara.x.toFixed(0o2) + ", " + Ca1ara.z.toFixed(0o2) + " )";
    catsiina.setAttribute("aria-pressed", String(BaHaSkeK2 === sukf2qitaCa1ara));
    catsiina.addEventListener("click", () => {
      sukf2qitaCa1ara = sukf2qitaCa1ara === BaHaSkeK2 ? -0o1 : BaHaSkeK2;
      tlak2Ca1araCatsara();
      vefalCa1araCsaRaHap2d2();
      s2tasDesegnoCsaRa();
    });
    const neKaL2 = document.createElement("button");
      neKaL2.textContent = "ı],ɔ j͑ʃᴜ̭ɔ ɭʃꞇ ✕";
    neKaL2.addEventListener("click", () => neKaL2Ca1ara(BaHaSkeK2));
    x2pa.append(ne3ak2Vid, catsiina, neKaL2);
    ca1araCatsara.append(x2pa);
  });
}

export function tlak2Ca1araS2HaCsaRa(): void {
  const KuMuS2k61o = ca1araAktiva;
  let html = "";
  const glitilo = ( ksaka: string, ca3aq: string, P2s: number, max: number, vepat6ni: number, sufikso: string ): string => {
    const SkeK2V = ca1araS2Ha[ca3aq];
    return "<label> " + ksaka + " <span id=\"s2HaSkeK2" + ca3aq + "\"></span>" + ( sufikso || "" )
      + "<input type=\"range\" data-ca1ara-s2-ha=\"" + ca3aq + "\" min=\"" + P2s + "\" max=\"" + max
      + "\" step=\"" + vepat6ni + "\" value=\"" + SkeK2V + "\"></label>";
  };
  const masukf2q = ( ksaka: string, ca3aq: string, hasukf2qani: string[] ): string => {
    return "<label> " + ksaka + " <select data-ca1ara-s2-ha=\"" + ca3aq + "\">"
      + hasukf2qani.map(( op, BaHaSkeK2 ) => "<option value=\"" + BaHaSkeK2 + "\"" + ( ca1araS2Ha[ca3aq] === BaHaSkeK2 ? " selected" : "" ) + ">" + op + "</option>").join("")
      + "</select></label>";
  };
  html += glitilo("ſןᴜ j͐ʃэ", "p6zuk", 0o1/0o4, 0o3, 0o1/0o20, "");
  if ( KuMuS2k61o === "npco" ) {
  html += glitilo("j͑ʃɹ j͑ʃᴜ ʃɜ", "s2sabo", 0o0, 0o311/0o40, 0o1/0o20, " rad");
  html += masukf2q("ſɭᴜ ſןɹ", "soqte", Ca1araHasoqteCsaRa);
  html += masukf2q("ſɭᴜ ſןɹ ｡ ſᶘᴜ", "tsaqHaxe", [ "ſɟᴜ", "ſɟᴜ ᶗ‹" ]);
  } else if ( KuMuS2k61o === "akvapaga" ) {
  html += masukf2q("ſ͕ɭɜ ı],ᴜ", "pagapudal", Ca1araBestoHunaqCsaRa);
  } else if ( KuMuS2k61o === "temek" ) {
  html += glitilo("ſɭᴜ ſɭˬꞇƽ", "cabole", 0o1, 0o24, 0o1/0o2, " un");
  } else if ( KuMuS2k61o === "t6keq" ) {
  html += glitilo("j͑ʃɹ j͑ʃᴜ ʃɜ", "s2sabo", 0o0, 0o311/0o40, 0o1/0o20, " rad");
  } else if ( KuMuS2k61o === "xabe" ) {
  html += masukf2q("ſᶘꞇ ɭl̀ɔ", "xabePudal", [ "ſɭɜ ɭʃᴜ", "j͑ʃɹ ı],w" ]);
  } else if ( KuMuS2k61o === "s2kaj2" ) {
  html += glitilo("j͑ʃɹ j͑ʃᴜ ʃɜ", "s2sabo", -0o315/0o100, 0o315/0o100, 0o1/0o20, " rad");
  html += masukf2q("ſɭᴜ ſןᴜ ɭʃᴜ", "haxe", Ca1araKanuoHaxeCsaRa);
  } else if ( Ca1araKonstruCsaRa[KuMuS2k61o] || KuMuS2k61o === "hxeuxfo" || KuMuS2k61o === "hxeuxfoPa12" || KuMuS2k61o === "kekufxeso" ) {
  html += glitilo("j͑ʃɹ j͑ʃᴜ ʃɜ", "s2sabo", 0o0, 0o311/0o40, 0o1/0o20, " rad");
  }
  ca1araS2HaCsaRa.innerHTML = html;
  hakfe<HTMLInputElement | HTMLSelectElement>("input[data-ca1ara-s2-ha], select[data-ca1ara-s2-ha]", ca1araS2HaCsaRa).forEach(el => {
    el.addEventListener("input", () => {
      ca1araS2Ha[el.dataset.ca1araS2Ha ?? ""] = +el.value;
      tlak2S2HaHaskek2();
    });
    el.addEventListener("change", () => {
      ca1araS2Ha[el.dataset.ca1araS2Ha ?? ""] = +el.value;
      tlak2S2HaHaskek2();
      vepaqTom6Ca1araAntaupaVid();
    });
  });
  tlak2S2HaHaskek2();
}
function tlak2S2HaHaskek2(): void {
  hakfe<HTMLInputElement>("input[type=range]", ca1araS2HaCsaRa).forEach(el => {
    const sp = xaqadi<HTMLElement>("#s2HaSkeK2" + String(el.dataset.ca1araS2Ha));
    if ( sp ) sp.textContent = ( +el.value ).toFixed(0o2);
  });
}

export function tsiinanusabosaiHatca1ara(AktivaCsaRa: boolean): void {
  ca1araModo = AktivaCsaRa;
  tlak2S2l2meSak();
  if ( AktivaCsaRa ) {
    tsiinanusabosaiIlSak("ca1ara");
    vepaqTom6Ca1araAntaupaVid();
  }
  ca1araCaKe.classList.toggle("kobe", !AktivaCsaRa);
  Haku1oCaKe.classList.toggle("kobe", AktivaCsaRa);
  tlak2Haku1o();
  tlak2Kursoro();
  tlak23DnIloCsaRa();
  if ( !AktivaCsaRa ) { tlak2Haqan2k(null, null); sukf2qitaCa1ara = -0o1; tlak2Ca1araCatsara(); }
  vefalCa1araCsaRaHap2d2();
  kx2weh2(0o0, 0o0, CalK2 - 0o1, CalK2 - 0o1);
  s2tasDesegnoCsaRa();
  if ( triaDimensia && mut6qMesh ) tlak23DCakamahaCsaRa({ BaHaSkeK2X0: 0o0, BaHaSkeK2X1: KubK2 - 0o1, BaHaSkeK2Z0: 0o0, BaHaSkeK2Z1: KubK2 - 0o1 });
}
