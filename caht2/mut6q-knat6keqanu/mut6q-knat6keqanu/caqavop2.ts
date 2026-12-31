// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ 📃 ⧽≻

import { Habal2 } from "../../../kanta/mut6q-havop2/bal2.js";
import caqavop2Oxemani from "../../../kanta/mut6q-havop2/caqavop2-oxemani.json" with { type: "json" };
import { bal2DeS2kanta, vefalQoxaSukf2q } from "../../../kanta/mut6q-havop2/bal2-s2kanta.js";
import { QOXA, qoxaPukazN2k, h6kuniQoxa, bsej2kuqQoxa } from "../../../skek2/p6kpu/mapqoxa.js";
import { kf2Int16, kf2K6liq, kf2Bit3 } from "../../../kanta/mut6q-havop2/3ohk2ni52sai.js";
import { catsaraHatsiqCsaRa, catsaraSukf2qitanTsiqCsaRa, catsaraTsiqSakataCsaRa, catsaraAkvanVem2CsaRa,
  tsasaVem2Vem2, hatsiq, s2tasTsasaS2tlohk2saiCsaRa, kx2K2feTsasa } from "./1asa.js";
import { kf2OxemaniCsaRa, catsaraSukf2qitanOxemaniCsaRa, tlak2OxemaniCatsara,
  vepaqTom6Oxemani, oxemani } from "./hazace.js";
import { catsaraKaxteCsaRa, catsaraSukf2qitanKaxteCsaRa, catsaraK6h6CsaRa, catsaraQakaj2CsaRa, sukf2qiKaxteCsaRa,
  tlak2K6h6HakamaCsaRa, kx2Hateru, hakaxte, hak6h6, haqakaj2, sukf2qitaKaxte } from "./haqox2n2k.js";
import { tlak2N2k3D } from "./p6kpu.js";
import { kfe } from "../../cas2tas/dom.js";
import { knak2fecajasai, KNAK2FECAJASAI, tboBar6q } from "../../../kanta/k2fe/s2cax2l.js";
import type { Bal2Qoxa } from "../../../skek2/p6kpu/mapqoxa.js";
import type { Bal2Vop2 } from "../../../kanta/mut6q-havop2/bal2-s2kanta.js";
import type { LasTsiq } from "./1asa.js";
import type { Neq2qObjekto, Knat6keqanuKuba, Knat6keqanuK6h6N2k, Knat6keqanuTap2S2qena } from "../../../kanta/nala/kaxte/hahunaq.js";
import type { K6h6N2k } from "../../../skek2/qa12ke/k6h6-caxlefkakai.js";
import type { KuMuN2k } from "./kumu.js";

export const bal2S2kanta = new URLSearchParams(location.search).get("bal2");
export const bal2Vop2 = bal2DeS2kanta(bal2S2kanta);
const qoxaSukf2qURL = vefalQoxaSukf2q();
export let bal2Qoxa: Bal2Qoxa = qoxaSukf2qURL ?? bal2Vop2.qoxa;
export let bal2Pal6: number = bal2Vop2.pal6;
export let bal2Havalaqaz: Bal2Vop2[] = Habal2.map(K2feM => ( { ...K2feM } ));
export let HunaqPukazCsaRa = qoxaPukazN2k(bal2Qoxa, bal2Pal6, 0o100);

export function K2fe(skek2: number): string {
  const K2feNi = Math.round(skek2 * 0o100);
  if ( K2feNi % 0o100 === 0o0 ) {
    const l2ha = K2feNi / 0o100;
    return knak2fecajasai(l2ha, 0o0);
  }
  return ( K2feNi < 0o0 ? "-" : "" ) + "ꞙɭ" + Math.abs(K2feNi).toString(0o10).replace( /[0-7]/g, KsoC => KNAK2FECAJASAI[ Number( KsoC ) ] ) + "/ꞙɭıɔɔ";
}
export function kalTok(OxemaniA: number, SkeK2B: number): number {
  OxemaniA = Math.abs(OxemaniA); SkeK2B = Math.abs(SkeK2B);
  while ( SkeK2B ) { const SkeK2R = OxemaniA % SkeK2B; OxemaniA = SkeK2B; SkeK2B = SkeK2R; }
  return OxemaniA || 0o1;
}
export function kf2K2fe(skek2: number): string {
  const K2feNi = Math.round(skek2 * 0o100);
  if ( K2feNi === 0o0 ) return "0o0";
  const h6kuni = Math.abs(K2feNi);
  return ( K2feNi < 0o0 ? "-" : "" ) + "0o"
    + ( h6kuni % 0o100 === 0o0 ? ( h6kuni / 0o100 ).toString(0o10) : h6kuni.toString(0o10) + "/0o100");
}
export function C2qSkeK2(skek2: number): string | null {
  if ( !Number.isFinite(skek2) ) return null;
  const SkeK2R = skek2 / Math.PI;
  for ( let SkeK2D = 0o1; SkeK2D <= 0o20; SkeK2D++ ) {
    const C2kLigo = Math.round(SkeK2R * SkeK2D);
    if ( C2kLigo === 0o0 ) continue;
    const SkeK2G = kalTok(C2kLigo, SkeK2D);
    const kk = C2kLigo / SkeK2G, dd = SkeK2D / SkeK2G;
    if ( kk * Math.PI / dd === skek2 ) {
      const kaatse = kk < 0o0 ? "-" : "";
      const abso = Math.abs(kk);
      if ( dd === 0o1 ) {
        return abso === 0o1 ? kaatse + "Math.PI" : kaatse + "0o" + abso.toString(0o10) + " * Math.PI";
      }
      return kaatse + ( abso === 0o1 ? "" : "0o" + abso.toString(0o10) + " * " ) + "Math.PI / 0o" + dd.toString(0o10);
    }
  }
  return null;
}
export function knak2feVem2(skek2: number): string {
  if ( !Number.isFinite(skek2) ) return "null";
  if ( skek2 === 0o0 ) return "0o0";
  const SkeK2P = C2qSkeK2(skek2);
  if ( SkeK2P !== null ) return SkeK2P;
  const n64 = skek2 * 0o100;
  if ( Number.isInteger(n64) && Math.abs(n64) <= 0o777777777777 ) return kf2K2fe(skek2);
  return String(skek2);
}

export function kf2Vem2(skek2: unknown): string {
  if ( skek2 === null || skek2 === undefined ) return "null";
  if ( typeof skek2 === "number" ) return knak2feVem2(skek2);
  if ( typeof skek2 === "boolean" ) return skek2 ? "true" : "false";
  if ( typeof skek2 === "string" ) return JSON.stringify(skek2);
  if ( Array.isArray(skek2) ) return "[ " + skek2.map(SkeK2V => kf2Vem2(SkeK2V)).join(", ") + " ]";
  const VoP2 = skek2 as Record<string, unknown>;
  const KsoCsaRa: string[] = [];
  for ( const C2kLigo in VoP2 ) {
    if ( VoP2[C2kLigo] === undefined ) continue;
    KsoCsaRa.push(JSON.stringify(C2kLigo) + ": " + kf2Vem2(VoP2[C2kLigo]));
  }
  return "{ " + KsoCsaRa.join(", ") + " }";
}

export function parzVem2(s2banani: string): any {
  let BaHaSkeK2 = 0o0;
  const sp = () => { while ( BaHaSkeK2 < s2banani.length && /\s/.test(s2banani[BaHaSkeK2]) ) BaHaSkeK2++; };
  const tlohk2nik2p2 = (): never => { throw new Error("( ſ̀ȷɜᴜ̩ ſɭɹ }ʃꞇ ) ſɟᴜ ſɭɹ ſȷɔ ｡ " + BaHaSkeK2 + " ｡ " + s2banani.slice(BaHaSkeK2, BaHaSkeK2 + 0o40)); };
  function k2fe(): number {
    sp();
    const K2feM = s2banani.slice(BaHaSkeK2).match(/^-?0o[0-7]+(?:\/0o[0-7]+)?|^-?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/);
    if ( !K2feM ) return tlohk2nik2p2();
    BaHaSkeK2 += K2feM[0o0].length;
    const KuMuS2k61o = K2feM[0o0];
    if ( /^0o/.test(KuMuS2k61o) ) {
      const neg = KuMuS2k61o.startsWith("-");
      const Kso = neg ? KuMuS2k61o.slice(0o1) : KuMuS2k61o;
      const KsoCsaRa = Kso.split("/");
      let SkeK2V = parseInt(KsoCsaRa[0o0].slice(0o2), 0o10);
      if ( KsoCsaRa.length > 0o1 ) SkeK2V = SkeK2V / parseInt(KsoCsaRa[0o1].slice(0o2), 0o10);
      return neg ? -SkeK2V : SkeK2V;
    }
    return parseFloat(KuMuS2k61o);
  }
  function vap6zukani(): number {
    sp();
    const KsoC = s2banani[BaHaSkeK2];
    if ( KsoC === "-" ) { BaHaSkeK2++; return -vap6zukani(); }
    if ( KsoC === "(" ) { BaHaSkeK2++; const SkeK2V = vasata(); sp(); if ( s2banani[BaHaSkeK2] !== ")" ) tlohk2nik2p2(); BaHaSkeK2++; return SkeK2V; }
    if ( s2banani.startsWith("Math.PI", BaHaSkeK2) ) { BaHaSkeK2 += "Math.PI".length; return Math.PI; }
    return k2fe();
  }
  function tlakak(): number {
    let SkeK2V = vap6zukani();
    for ( ;; ) {
      sp();
      const KsoC = s2banani[BaHaSkeK2];
      if ( KsoC === "*" ) { BaHaSkeK2++; SkeK2V = SkeK2V * vap6zukani(); }
      else if ( KsoC === "/" ) { BaHaSkeK2++; SkeK2V = SkeK2V / vap6zukani(); }
      else return SkeK2V;
    }
  }
  function vasata(): number {
    let SkeK2V = tlakak();
    for ( ;; ) {
      sp();
      const KsoC = s2banani[BaHaSkeK2];
      if ( KsoC === "+" ) { BaHaSkeK2++; SkeK2V = SkeK2V + tlakak(); }
      else if ( KsoC === "-" ) { BaHaSkeK2++; SkeK2V = SkeK2V - tlakak(); }
      else return SkeK2V;
    }
  }
  function KsoCsaRa(): string {
    sp();
    if ( s2banani[BaHaSkeK2] !== "\"" ) tlohk2nik2p2();
    let KuMuS2k61o = "";
    BaHaSkeK2++;
    for ( ;; ) {
      if ( BaHaSkeK2 >= s2banani.length ) tlohk2nik2p2();
      const KsoC = s2banani[BaHaSkeK2];
      if ( KsoC === "\"" ) { BaHaSkeK2++; return KuMuS2k61o; }
      if ( KsoC === "\\" ) {
        const K2feNi = s2banani[BaHaSkeK2 + 0o1];
        if ( K2feNi === undefined ) tlohk2nik2p2();
        if ( K2feNi === "n" ) KuMuS2k61o += "\n";
        else if ( K2feNi === "t" ) KuMuS2k61o += "\t";
        else if ( K2feNi === "r" ) KuMuS2k61o += "\r";
        else if ( K2feNi === "b" ) KuMuS2k61o += "\b";
        else if ( K2feNi === "f" ) KuMuS2k61o += "\f";
        else if ( K2feNi === "u" ) { KuMuS2k61o += String.fromCharCode(parseInt(s2banani.slice(BaHaSkeK2 + 0o2, BaHaSkeK2 + 0o6), 0o20)); BaHaSkeK2 += 0o4; }
        else KuMuS2k61o += K2feNi;
        BaHaSkeK2 += 0o2;
      } else { KuMuS2k61o += KsoC; BaHaSkeK2++; }
    }
  }
  function skek2(): unknown {
    sp();
    const KsoC = s2banani[BaHaSkeK2];
    if ( KsoC === "{" ) {
      BaHaSkeK2++;
      const Oxemani: Record<string, unknown> = {};
      sp();
      if ( s2banani[BaHaSkeK2] === "}" ) { BaHaSkeK2++; return Oxemani; }
      for ( ;; ) {
        sp();
        if ( s2banani[BaHaSkeK2] === "}" ) { BaHaSkeK2++; return Oxemani; }
        const C2kLigo = KsoCsaRa();
        sp();
        if ( s2banani[BaHaSkeK2] !== ":" ) tlohk2nik2p2();
        BaHaSkeK2++;
        Oxemani[C2kLigo] = skek2();
        sp();
        const SkeK2D = s2banani[BaHaSkeK2];
        if ( SkeK2D === "," ) { BaHaSkeK2++; continue; }
        if ( SkeK2D === "}" ) { BaHaSkeK2++; return Oxemani; }
        tlohk2nik2p2();
      }
    }
    if ( KsoC === "[" ) {
      BaHaSkeK2++;
      const OxemaniA: unknown[] = [];
      sp();
      if ( s2banani[BaHaSkeK2] === "]" ) { BaHaSkeK2++; return OxemaniA; }
      for ( ;; ) {
        sp();
        if ( s2banani[BaHaSkeK2] === "]" ) { BaHaSkeK2++; return OxemaniA; }
        OxemaniA.push(skek2());
        sp();
        const SkeK2D = s2banani[BaHaSkeK2];
        if ( SkeK2D === "," ) { BaHaSkeK2++; continue; }
        if ( SkeK2D === "]" ) { BaHaSkeK2++; return OxemaniA; }
        tlohk2nik2p2();
      }
    }
    if ( KsoC === "\"" ) return KsoCsaRa();
    if ( s2banani.startsWith("true", BaHaSkeK2) ) { BaHaSkeK2 += 0o4; return true; }
    if ( s2banani.startsWith("false", BaHaSkeK2) ) { BaHaSkeK2 += 0o5; return false; }
    if ( s2banani.startsWith("null", BaHaSkeK2) ) { BaHaSkeK2 += 0o4; return null; }
    return vasata();
  }
  sp();
  const SkeK2V = skek2();
  sp();
  if ( BaHaSkeK2 !== s2banani.length ) tlohk2nik2p2();
  return SkeK2V;
}
export function kozunu64DeCaCaCaja(caCaCaja: Uint8Array): string {
  let s2banani = "";
  const k6liq = 0o30000;
  for ( let BaHaSkeK2 = 0o0; BaHaSkeK2 < caCaCaja.length; BaHaSkeK2 += k6liq ) {
    s2banani += btoa(String.fromCharCode(...caCaCaja.subarray(BaHaSkeK2, BaHaSkeK2 + k6liq)));
  }
  return s2banani;
}
export function kozunu64DeInt16(hatK2fe: Int16Array): string {
  const caCaCaja = new Uint8Array(hatK2fe.length * 0o2);
  const kix2 = new DataView(caCaCaja.buffer);
  for ( let BaHaSkeK2 = 0o0; BaHaSkeK2 < hatK2fe.length; BaHaSkeK2++ ) kix2.setInt16(BaHaSkeK2 * 0o2, hatK2fe[BaHaSkeK2], true);
  return kozunu64DeCaCaCaja(caCaCaja);
}
export function kozunu64DeMasko(maskoVoP2: Uint8Array): string {
  const caCaCaja = new Uint8Array(Math.ceil(maskoVoP2.length / 0o10));
  for ( let BaHaSkeK2 = 0o0; BaHaSkeK2 < maskoVoP2.length; BaHaSkeK2++ ) if ( maskoVoP2[BaHaSkeK2] ) caCaCaja[BaHaSkeK2 >> 0o3] |= 0o1 << ( BaHaSkeK2 & 0o7 );
  return kozunu64DeCaCaCaja(caCaCaja);
}
export function kozunu64DeHabs2(bs2VoP2: Uint8Array): string {
  const caCaCaja = new Uint8Array(Math.ceil(( bs2VoP2.length * 0o3 ) / 0o10));
  for ( let BaHaSkeK2 = 0o0; BaHaSkeK2 < bs2VoP2.length; BaHaSkeK2++ ) {
    const SkeK2B = BaHaSkeK2 * 0o3;
    caCaCaja[SkeK2B >> 0o3] |= ( bs2VoP2[BaHaSkeK2] & 0o7 ) << ( SkeK2B & 0o7 );
    if ( ( SkeK2B & 0o7 ) > 0o5 ) caCaCaja[( SkeK2B >> 0o3 ) + 0o1] |= ( bs2VoP2[BaHaSkeK2] & 0o7 ) >> (0o10 - ( SkeK2B & 0o7 ));
  }
  return kozunu64DeCaCaCaja(caCaCaja);
}
export function kozunu64DeHapaga(pagaVoP2: Uint8Array): string {
  const caCaCaja = new Uint8Array(Math.ceil(pagaVoP2.length * 0o3 / 0o10));
  for ( let BaHaSkeK2 = 0o0; BaHaSkeK2 < pagaVoP2.length; BaHaSkeK2++ ) {
    const SkeK2B = BaHaSkeK2 * 0o3;
    const SkeK2V = pagaVoP2[BaHaSkeK2] & 0o7;
    caCaCaja[SkeK2B >> 0o3] |= SkeK2V << ( SkeK2B & 0o7 );
    if ( ( SkeK2B & 0o7 ) > 0o5 ) caCaCaja[( SkeK2B >> 0o3 ) + 0o1] |= SkeK2V >> (0o10 - ( SkeK2B & 0o7 ));
  }
  return kozunu64DeCaCaCaja(caCaCaja);
}
export function k2feKvantHal6daCsaRa(): Int16Array {
  const k2feKvantta = new Int16Array(KubK2 * KubK2);
  for ( let BaHaSkeK2 = 0o0; BaHaSkeK2 < hal6da.length; BaHaSkeK2++ ) {
    k2feKvantta[BaHaSkeK2] = Math.max(-0o77777, Math.min(0o77777, Math.round(hal6da[BaHaSkeK2] / 0o4)));
  }
  return k2feKvantta;
}
export function c2qB6teq(): boolean {
  try {
    const k2feKvantta = k2feKvantHal6daCsaRa();
    const SkeK2D = kf2Int16(kozunu64DeInt16(k2feKvantta));
    const K2feM = kf2K6liq(kozunu64DeMasko(k6liqani), KubK2 * KubK2);
    const SkeK2B = kf2Bit3(kozunu64DeHabs2(habs2), KubK2 * KubK2);
    const be = kf2Bit3(kozunu64DeHapaga(hapaga), KubK2 * KubK2);
    if ( !SkeK2D || !K2feM || !SkeK2B || !be || SkeK2D.length !== k2feKvantta.length ) return false;
    for ( let BaHaSkeK2 = 0o0; BaHaSkeK2 < k2feKvantta.length; BaHaSkeK2++ ) {
      if ( SkeK2D[BaHaSkeK2] !== k2feKvantta[BaHaSkeK2] ) return false;
    }
    for ( let BaHaSkeK2 = 0o0; BaHaSkeK2 < k6liqani.length; BaHaSkeK2++ ) {
      if ( K2feM[BaHaSkeK2] !== k6liqani[BaHaSkeK2] ) return false;
    }
    for ( let BaHaSkeK2 = 0o0; BaHaSkeK2 < habs2.length; BaHaSkeK2++ ) {
      if ( SkeK2B[BaHaSkeK2] !== habs2[BaHaSkeK2] ) return false;
    }
    for ( let BaHaSkeK2 = 0o0; BaHaSkeK2 < hapaga.length; BaHaSkeK2++ ) {
      if ( be[BaHaSkeK2] !== hapaga[BaHaSkeK2] ) return false;
    }
    return true;
  } catch { return false; }
}
export function c2qDeVoP2B6teq(): boolean {
  try {
    return JSON.stringify(parzVem2(kf2Vem2(oxemani))) === JSON.stringify(oxemani)
      && JSON.stringify(parzVem2(kf2Vem2(hatsiq))) === JSON.stringify(hatsiq)
      && JSON.stringify(parzVem2(kf2Vem2(hakaxte))) === JSON.stringify(hakaxte)
      && JSON.stringify(parzVem2(kf2Vem2(hak6h6))) === JSON.stringify(hak6h6)
      && JSON.stringify(parzVem2(kf2Vem2(haqakaj2))) === JSON.stringify(haqakaj2);
  } catch { return false; }
}

export const K2FEKSAKACAQAVOP2 = Object.keys(caqavop2Oxemani.k2fe).map(K2feNi => K2feNi.replace(/\.ts$/, ""));
export function qaVoP2Kuba(s2kanta: string): string { return "mut6q-havop2/" + s2kanta + "/"; }
export const bal2QaVoP2Kuba = qaVoP2Kuba(bal2Vop2.s2kanta);
export const CAQAVOP2KSAKA = {
  [bal2QaVoP2Kuba + "qox2n2k.ts"]: "// ≺⧼ ſ͕ɭɜᶗ‹ ꞁȷ̀ɹ }ʃɹƽ 📃 ⧽≻",
  [bal2QaVoP2Kuba + "1asa.ts"]: "// ≺⧼ ſᶘᴜ j͑ʃᴜ 📃 ⧽≻",
  [bal2QaVoP2Kuba + "1asaha1iq.ts"]: "// ≺⧼ ſᶘꞇȝ 🌊 ⧽≻",
  [bal2QaVoP2Kuba + "habs2.ts"]: "// ≺⧼ ʃɔ˞ɹ 📃 ⧽≻",
  [bal2QaVoP2Kuba + "hapaga.ts"]: "// ≺⧼ ſןᴜ ſ͔ɭᴜ 📃 ⧽≻",
  [bal2QaVoP2Kuba + "hazace.ts"]: "// ≺⧼ j͑ʃƽɔ ſɭɹ ı],ɔ ŋᷠᴜ j͑ʃᴜꞇ 📃 ⧽≻",
  [bal2QaVoP2Kuba + "hakaxte.ts"]: "// ≺⧼ ſɭᴜ ı],ƨɔ 📃 ⧽≻",
  [bal2QaVoP2Kuba + "hak6h6.ts"]: "// ≺⧼ ſɭэ ֭ſɭэ 📃 ⧽≻",
  "mut6q-havop2/bal2.ts": "// ≺⧼ ʃᴜ j͐ʃɹ 🗺️ ⧽≻",
  "mut6q-havop2/kxe.ts": "// ≺⧼ ʃᴜ j͐ʃɹ 📃 ⧽≻",
};
export function kf2Hacaqavop(s2kanta: string = bal2Vop2.s2kanta): Record<string, string> {
  const qaVoP2KubaElBal2 = qaVoP2Kuba(s2kanta);
  kx2Hateru();
  const k2feKvantta = k2feKvantHal6daCsaRa();
  let hal6daAktivaCsaRa = false, maskoAktiva = false, habs2AktivaCsaRa = false, hapagaAktivaCsaRa = false;
  for ( let BaHaSkeK2 = 0o0; BaHaSkeK2 < k2feKvantta.length; BaHaSkeK2++ ) if ( k2feKvantta[BaHaSkeK2] !== 0o0 ) { hal6daAktivaCsaRa = true; break; }
  for ( let BaHaSkeK2 = 0o0; BaHaSkeK2 < k6liqani.length; BaHaSkeK2++ ) if ( k6liqani[BaHaSkeK2] ) { maskoAktiva = true; break; }
  for ( let BaHaSkeK2 = 0o0; BaHaSkeK2 < habs2.length; BaHaSkeK2++ ) if ( habs2[BaHaSkeK2] ) { habs2AktivaCsaRa = true; break; }
  for ( let BaHaSkeK2 = 0o0; BaHaSkeK2 < hapaga.length; BaHaSkeK2++ ) if ( hapaga[BaHaSkeK2] ) { hapagaAktivaCsaRa = true; break; }
  const delta64 = hal6daAktivaCsaRa ? kozunu64DeInt16(k2feKvantta) : "";
  const masko64 = maskoAktiva ? kozunu64DeMasko(k6liqani) : "";
  const bs264 = habs2AktivaCsaRa ? kozunu64DeHabs2(habs2) : "";
  const paga64 = hapagaAktivaCsaRa ? kozunu64DeHapaga(hapaga) : "";
  const kxe = hal6daAktivaCsaRa || maskoAktiva || habs2AktivaCsaRa || hapagaAktivaCsaRa;
  const p6kpuKom = [
    "// ≺⧼ j͑ʃ'ɔ ſȷᴜͷ̗ ʌ caht2/mut6q-knat6keqanu/mut6q-knat6keqanu.html 📃 ⧽≻",
    "/* j͑ʃ'ɔ ſȷᴜͷ̗ ʌ ʃᴜ j͐ʃɹ ʌ j͑ʃ'ɜ ſןɹ ʌ ⺓ ʌ ꞁȷ̀ɔ caht2/mut6q-knat6keqanu/mut6q-knat6keqanu.html ſɭᴜͷ̗ ⟅ */",
    "/* ſɭɹʞ ʌ ʃᴜ j͐ʃɹ ʌ j͑ʃ'ɜ ſןɹ ʌ ⺓ ʌ ꞁȷ̀ɔ caqavop2.ts ſɭᴜͷ̗ ⟅ ſɭɜ ſɭɹʞ ʌ ꞁȷ̀ɹ ɭʃᴜ ŋᷠᴜ ⟅ */",
  ];
  const qox2n2kS2bana = [
    "// ≺⧼ ſ͕ɭɜᶗ‹ ꞁȷ̀ɹ }ʃɹƽ 📃 ⧽≻",
    ...p6kpuKom,
    "",
    "// ≺⧼ ſɭɹ ſןᴜ ʌ j͑ʃ'ɔ ſ̀ȷᴜȝ 📃 ⧽≻ ʌ ſɭᴜ ſןᴜ ʌ ſɭɜ ʌ ſᶘꞇȝ ʌ",
    "export const SKULPTAPASO = " + kf2K2fe(TozuQa5esc2) + ";",
    "export const SKULPTA = " + kf2K2fe(KubK2) + ";",
    "export const SKULPTAORIGINO = [ " + kf2K2fe(N2kX0) + ", " + kf2K2fe(N2kZ0) + " ];",
    "export const SKULPTAAKTIVA = " + ( kxe ? "true" : "false" ) + ";",
    "export const SKULPTADELTAJ = " + JSON.stringify(delta64) + ";",
    "",
  ].join("\n");
  const tsasaS2bana = [
    "// ≺⧼ ſᶘᴜ j͑ʃᴜ 📃 ⧽≻",
    ...p6kpuKom,
    "",
    "// ≺⧼ ſᶘᴜ j͑ʃᴜ ɭʃᴜ 📃 ⧽≻ ʌ ſᶘꞇȝ ʌ",
    "// ( ſᶘᴜ j͑ʃᴜ ʌ ſᶘᴜ j͑ʃᴜ ʌ",
    "// ſᶘꞇȝ ʌ kanta/nala/1asa-vek2fe.ts ) ⟅",
    "export const SKULPTAAKVANIVELO = " + kf2K2fe(tsasaVem2Vem2) + ";",
    "export const SKULPTAAKVAMASKO = " + JSON.stringify(masko64) + ";",
    "",
  ].join("\n");
  const tsiqS2bana = [
    "// ≺⧼ ſᶘꞇȝ 🌊 ⧽≻",
    ...p6kpuKom,
    "",
    "// ≺⧼ ſᶘꞇȝ ɭʃᴜ 📃 ⧽≻ ʌ ſᶘꞇȝ ʌ ſᶘᴜ j͑ʃᴜ ʌ",
    "// ſᶘꞇȝ ſɭɹ ſȷɔ ɭl̀ᴜ j͑ʃᴜ ( kanta/nala/1asa-vek2fe.ts ) ʌ",
    "// ſᶘᴜ j͑ʃᴜ ʌ j͑ʃɹ ı],w ɽ͑ʃ'w ⟅ ſᶘꞇȝ ɭʃᴜ - x, z ( }ʃᴜ j͐ʃᴜ",
    "// ) ʌ j͐ʃᴜɔ˞ ( j͐ʃᴜɔ˞ ſɭᴜ = ſɭэ j͑ʃꞇ ſɭɜ ſɟᴜ ) ⟅",
    "export const SKULPTAHAXAIQ = " + kf2Vem2(hatsiq) + ";",
    "",
  ].join("\n");
  const bs2QaVoP2 = [
    "// ≺⧼ ʃɔ˞ɹ 📃 ⧽≻",
    ...p6kpuKom,
    "",
    "// ≺⧼ ſɭɜ ſɭ,w j͑ʃƨɹ 📃 ⧽≻ ( 0 = ſɭᴜ ſןᴜ ɭʃᴜ ʌ 1 = ſɭƨw ֭ſɭᴜ ʌ 2 = j͐ʃɜ ɭʃᴜ ʌ 3 = ſ͕ɭw }ʃɹ ʌ",
    "// 4 = ı],ᴜ ſ̀ȷɔ ʌ ſᶘᴜ j͑ʃᴜ ʌ 5 = ſɭᴜ ſןɹ ɭʃɜ ) ⟅",
    "export const SKULPTABIOMOJ = " + JSON.stringify(bs264) + ";",
    "",
  ].join("\n");
  const pagaQaVoP2 = [
    "// ≺⧼ ſןᴜ ſ͔ɭᴜ 📃 ⧽≻",
    ...p6kpuKom,
    "",
    "// ≺⧼ ſɭɜ ſɭ,w ſןᴜ ſ͔ɭᴜ 📃 ⧽≻ ( 1 = ſןᴜ ſ͔ɭᴜ ʌ ſᶘᴜ j͑ʃᴜ ʌ 2 = ſᶘɹ ſɭᴜ ʌ 4 = NPC ) ⟅",
    "export const SKULPTABESTOJ = " + JSON.stringify(paga64) + ";",
    "",
  ].join("\n");
  const oxemaniS2bana = [
    "// ≺⧼ j͑ʃƽɔ ſɭɹ ı],ɔ ŋᷠᴜ j͑ʃᴜꞇ 📃 ⧽≻",
    ...p6kpuKom,
    "// ſɟᴜᴜ̩ ɭʃɹ ʌ j͑ʃ'ɔ ſ̀ȷᴜȝ ʌ ſɭᴜ ʌ",
    "// 🛶 ʌ 🚀 ʌ 🏮 ʌ ⭐ ʌ",
    "// 🏛️ ʌ ſɟᴜ ʌ ſɟᴜ ʌ ⟅",
    "// ſɭɹ ſȷɔ ɭʃᴜ - x, z ( 0.25 ) ʌ ( lam2v | taksal | tlexlefhxakai",
    "// | tlexlefp2sai | t6keq | xabe | akvapaga | temek | npco | qaman2 | kawuk2",
    "// | kap2 | geqqa | kasafeo | ka5asexaz | hxeuxfo | hxeuxfoPa12 | hxeuxfoC2na | caqa1asa | kekufxeso | s2kaj2 | spacosxipo ) ,",
    "// ſɭɜ ʌ j͑ʃɹ j͑ʃᴜ ʃɜ ʌ ſןᴜ ſ͔ɭᴜ ʌ ſɭᴜ ſɭˬꞇƽ ʌ ſɭᴜ ſןɹ ʌ ſᶘꞇȝ ʌ",
    "export const SKULPTAOBJEKTOJ = " + kf2Vem2(oxemani) + ";",
    "",
  ].join("\n");
  const kaxteS2bana = [
    "// ≺⧼ ſɭᴜ ı],ƨɔ 📃 ⧽≻",
    ...p6kpuKom,
    "// ſɭᴜ ı],ƨɔ ʌ }ʃᴜ j͐ʃᴜ ʌ ſɭɹ ſןᴜ ʌ",
    "// ſɭɹ ſןᴜ ʌ ſɭᴜ ı],ƨɔ ɭʃɜ ŋᷠэ ⟅ ſɭᴜ ı],ƨɔ ʌ ptaluPal6 ʌ",
    "// k6liqPal6 ( vakox2qita | kvar | sexi ) ʌ ofsX, ofsZ, kekufxeso ( ſɭᴜ ʌ",
    "// ſɭɹ ſȷɔ ) ʌ hahufwuk2 ( ſɭᴜ ʌ ) ʌ hateru ( ſןᴜ ɭʃᴜ ʌ ſɭɹ ſןᴜ",
    "// ʌ \"c,r\" ʌ \"c,r,SUB\" → ſɭᴜ ) ʌ tlunakHak6liq",
    "// ( x, z, hunaq, rot, c2w2q, kuk, c2k ) ⟅",
    "export const SKULPTAHAKAXTE = " + kf2Vem2(hakaxte) + ";",
    "",
  ].join("\n");
  const k6h6S2bana = [
    "// ≺⧼ ſɭэ ֭ſɭэ 📃 ⧽≻",
    ...p6kpuKom,
    "// ſɭэ ֭ſɭэ ʌ }ʃᴜ j͐ʃᴜ ( ſɭᴜ ʌ ſɭэ ֭ſɭэ ) ʌ",
    "// j͑ʃɔ ſȷꞇ }ʃꞇ ʌ ſ͕ɭᴜ ſɭᴜ ɭl̀ɹ ʌ ſɭɹ ſȷɔ ʌ",
    "// ſɭэ ֭ſɭэ ʌ ſɭᴜ ſןᴜ ʌ ⟅",
    "export const SKULPTAHAKAS2KANTA = " + kf2Vem2(hak6h6) + ";",
    "export const SKULPTAHAQAKAJ2 = " + kf2Vem2(haqakaj2) + ";",
    "",
  ].join("\n");

  const Bal2VoP2 = bal2Havalaqaz.find(K2feM => K2feM.s2kanta === bal2Vop2.s2kanta);
  if ( Bal2VoP2 ) { Bal2VoP2.qoxa = bal2Qoxa; Bal2VoP2.pal6 = bal2Pal6; }
  const bal2S2bana = [
    "// ≺⧼ ʃᴜ j͐ʃɹ 🗺️ ⧽≻",
    ...p6kpuKom,
    "",
    "// ≺⧼ ʃᴜ j͐ʃɹ ʌ }ʃᴜ j͐ʃᴜ 📃 ⧽≻ ʌ ʃᴜ j͐ʃɹ ɭʃᴜ ʌ",
    "// ( kanta/mut6q-havop2/<s2kanta>/ ʌ ſɭɹ ſןᴜ ʌ ſᶘᴜ j͑ʃᴜ ʌ ſɭɜ ſɭ,w j͑ʃƨɹ ʌ ſןᴜ ſ͔ɭᴜ ʌ",
    "// ſɭɹ ſȷɔ ʌ ſɭᴜ ı],ƨɔ ʌ ſɭэ ֭ſɭэ ) ⟅ ſɭᴜ ſןᴜ ʌ j͑ʃ'ɔ ſ̀ȷᴜȝ",
    "// ʃᴜ j͐ʃɹ ɭʃᴜ ʌ ſɭэ ᶗ‹ ʌ ſɭᴜ ʌ }ʃᴜ j͐ʃᴜ ʌ",
    "// ʃᴜ j͐ʃɹ ʌ j͑ʃw ſןͷ̗ɔͷ̗ ꞁȷ̀ᴜꞇ ( kxe.ts ) ⟅",
    "//",
    "// qoxa ʌ ſɭэ }ʃᴜ ʌ ſ͕ɭɜ ı],ᴜ ( skek2/p6kpu/mapqoxa.ts ) ʌ j͑ʃɹ j͑ʃᴜ ʃɜ (",
    "// ſɭɜ ſɭᴜ ) ʌ ſɭɜ ſɭᴜ ı],ᴜ ʌ ſɭɜ ı],ᴜ ⟅",
    "// pal6 ʌ ſɭэ }ʃᴜ ʌ ſ͕ɭɜ ı],ᴜ ʌ ſɭᴜ ſɭˬꞇƽ ʌ",
    "// ſɭэ }ʃᴜ ʌ ſɭɜ ſɭᴜ ı],ᴜ ʌ ſɭɜ ı],ᴜ ⟅",
    "//",
    "// ſɭɹ ſȷɔ ʌ ſɟᴜᴜ̩ ɭʃɹ ʌ kanta/mut6q-havop2/bal2-s2kanta.ts ⟅",
    "import type { Bal2Vop2 } from \"./bal2-s2kanta.js\";",
    "",
    "export const Habal2: Bal2Vop2[] = [",
    ...bal2Havalaqaz.map(K2feM => "  { s2kanta: " + JSON.stringify(K2feM.s2kanta) + ", ksaka: " + JSON.stringify(K2feM.ksaka)
      + ", kxe: " + ( K2feM.kxe ? "true" : "false" ) + ", qoxa: " + JSON.stringify(K2feM.qoxa)
      + ", pal6: " + kf2K2fe(K2feM.pal6) + " },"),
    "];",
    "",
  ].join("\n");
  const kxeS2kanta = ( bal2Havalaqaz.find(K2feM => K2feM.kxe) ?? bal2Havalaqaz[0o0] ).s2kanta;
  const kxeS2bana = [
    "// ≺⧼ ʃᴜ j͐ʃɹ 📃 ⧽≻",
    ...p6kpuKom,
    "",
    "// ≺⧼ ʃᴜ j͐ʃɹ ʌ j͑ʃw ſןͷ̗ɔͷ̗ ꞁȷ̀ᴜꞇ 📃 ⧽≻ ʌ ʃᴜ j͐ʃɹ ʌ",
    "// }ʃᴜ j͐ʃᴜ ɭʃɜ ⟅ ʃᴜ j͐ʃɹ ɭʃᴜ ( bal2.ts ) ʌ ſɟᴜ ʌ",
    "// ſɟᴜ ʌ " + knak2fecajasai(K2FEKSAKACAQAVOP2.length, 0o0) + " ʌ ſɭᴜ ı],ƨɔ ɭʃɜ ʌ",
    "// ( kozu.ts, kaxte.ts, ... ) ʌ ſɭᴜ ſןᴜ ʌ j͑ʃ'ɔ ſ̀ȷᴜȝ",
    "// ɭʃɜ ʌ ʃᴜ j͐ʃɹ ʌ j͑ʃw ſןͷ̗ɔͷ̗ ꞁȷ̀ᴜꞇ ⟅",
    ...K2FEKSAKACAQAVOP2.map(SkeK2D => "export * from \"./" + kxeS2kanta + "/" + SkeK2D + ".js\";"),
    "",
  ].join("\n");
  return {
    [qaVoP2KubaElBal2 + "qox2n2k.ts"]: qox2n2kS2bana,
    [qaVoP2KubaElBal2 + "1asa.ts"]: tsasaS2bana,
    [qaVoP2KubaElBal2 + "1asaha1iq.ts"]: tsiqS2bana,
    [qaVoP2KubaElBal2 + "habs2.ts"]: bs2QaVoP2,
    [qaVoP2KubaElBal2 + "hapaga.ts"]: pagaQaVoP2,
    [qaVoP2KubaElBal2 + "hazace.ts"]: oxemaniS2bana,
    [qaVoP2KubaElBal2 + "hakaxte.ts"]: kaxteS2bana,
    [qaVoP2KubaElBal2 + "hak6h6.ts"]: k6h6S2bana,
    "mut6q-havop2/bal2.ts": bal2S2bana,
    "mut6q-havop2/kxe.ts": kxeS2bana,
  };
}
// ⟨ ʃᴜ j͐ʃɹ j͑ʃᴜꞇ ʌ ſןᴜ j͐ʃэ 📃 ⟩
function tikPal6(kso: string, bit: number): number {
  return Math.floor(Math.sqrt(atob(kso).length * 0o10 / bit));
}

function s2tasSaxe(hac2w2q: Float32Array | Uint8Array, saxe: ArrayLike<number> | null, p6zukani: number): void {
  if ( !saxe ) return;
  const pal6 = Math.floor(Math.sqrt(saxe.length)), siraq = Math.floor(( KubK2 - pal6 ) / 0o2);
  if ( siraq < 0o0 ) return;
  for ( let kek = 0o0; kek < pal6 * pal6; kek++ ) {
    hac2w2q[( Math.floor(kek / pal6) + siraq ) * KubK2 + kek % pal6 + siraq] = saxe[kek] * p6zukani;
  }
}

export function b6tem2VoP2nKfeBal2(hacaqavop2: Record<string, string>): boolean {
  let hasukf2qani = 0o0;
  const bok = ( ...haksaka: string[] ): string | null => {
    for ( const ksaka of haksaka ) {
      const cakukkaj2sai = new RegExp("export const " + ksaka + "(?:: [^=]+)? = ([\\s\\S]*?);[ \\t]*(?:\\r?\\n|$)");
      for ( const KsoT of Object.values(hacaqavop2) ) {
        const kef = cakukkaj2sai.exec(KsoT);
        if ( !kef ) continue;
        hasukf2qani++;
        return kef[0o1].trim();
      }
    }
    return null;
  };
  const parzVoP2 = ( KuMuS2k61o: string | null ): any => {
    if ( KuMuS2k61o === null ) return null;
    try { return parzVem2(KuMuS2k61o); } catch { return undefined; }
  };
  const Paso = parzVoP2(bok("K6h6Sak", "SKULPTAPASO"));
  const Pal6 = parzVoP2(bok("K6h6", "SKULPTA"));
  const tsiq = parzVoP2(bok("K6h6SoSt2", "SKULPTAORIGINO"));
  if ( Paso !== null && Paso !== TozuQa5esc2 || Pal6 !== null && !( Pal6 > 0o0 && Pal6 <= KubK2 ) ) return false;
  const siraq = ( KubK2 - ( Pal6 ?? KubK2 ) ) / 0o2 * TozuQa5esc2;
  if ( tsiq !== null && ( !Array.isArray(tsiq) || tsiq[0o0] !== N2kX0 + siraq || tsiq[0o1] !== N2kZ0 + siraq ) ) return false;
  const vem22 = parzVoP2(bok("SaNivelK6h6", "SKULPTAAKVANIVELO"));
  const neKaL2Kuba = ( KuMuS2k61o: string | null ): string | null => ( KuMuS2k61o === null ? null : KuMuS2k61o.replace(/^"|"$/g, "") );
  const DeltaKso = neKaL2Kuba(bok("K6h6DeltaCsaRa", "SKULPTADELTAJ"));
  if ( DeltaKso !== null ) {
    s2tasSaxe(hal6da, kf2Int16(DeltaKso), 0o4);
  }
  const MaskKso = neKaL2Kuba(bok("SaMaskK6h6", "SKULPTAAKVAMASKO"));
  if ( MaskKso !== null ) {
    s2tasSaxe(k6liqani, kf2K6liq(MaskKso, tikPal6(MaskKso, 0o1) ** 0o2), 0o1);
  }
  const Bs2Kso = neKaL2Kuba(bok("K6h6BiomoCsaRa", "SKULPTABIOMOJ"));
  if ( Bs2Kso !== null ) {
    s2tasSaxe(habs2, kf2Bit3(Bs2Kso, tikPal6(Bs2Kso, 0o3) ** 0o2), 0o1);
  }
  const PagaKso = neKaL2Kuba(bok("K6h6BestoCsaRa", "SKULPTABESTOJ"));
  if ( PagaKso !== null ) {
    s2tasSaxe(hapaga, kf2Bit3(PagaKso, tikPal6(PagaKso, 0o3) ** 0o2), 0o1);
  }
  const SaTsiqKso = bok("SaTsiqK6h6", "SKULPTAHAXAIQ");
  if ( SaTsiqKso !== null ) {
    try {
      const ParzCsaRa = parzVem2(SaTsiqKso);
      if ( Array.isArray(ParzCsaRa) ) catsaraHatsiqCsaRa(ParzCsaRa.map(Oxemani => ( {
        x: Number(Oxemani && Oxemani.x) || 0o0,
        z: Number(Oxemani && Oxemani.z) || 0o0,
        las: Math.max(0o0, Number(Oxemani && Oxemani.las) || 0o0),
      } )));
    } catch { }
    catsaraSukf2qitanTsiqCsaRa(-0o1);
    catsaraTsiqSakataCsaRa(-0o1);
    tlak2SaVoP2Kekai();
  }
  const csaRa = bok("K6h6OxemaniCsaRa", "SKULPTAOBJEKTOJ");
  if ( csaRa !== null ) {
    try { kf2OxemaniCsaRa(parzVem2(csaRa) ?? []); } catch { }
    catsaraSukf2qitanOxemaniCsaRa(-0o1);
    tlak2OxemaniCatsara();
    vepaqTom6Oxemani();
  }
  const kas2kanta = bok("K6h6K6h6S2Kant", "SKULPTAHAKAS2KANTA");
  const dok = bok("K6h6Qakaj2", "SKULPTAHAQAKAJ2");
  const uCsaRa = bok("K6h6Kaxte", "SKULPTAHAKAXTE");
  if ( !hasukf2qani ) return false;
  try {
    const ParzCsaRa = uCsaRa !== null ? parzVem2(uCsaRa) : null;
    if ( ParzCsaRa && Array.isArray(ParzCsaRa) && ParzCsaRa.length ) catsaraKaxteCsaRa(ParzCsaRa.map(Oxemani => ( {
      ksaka: String(Oxemani && Oxemani.ksaka !== undefined ? Oxemani.ksaka : "ſɭᴜ ı],ƨɔ"),
      ptaluPal6: Number(Oxemani && Oxemani.ptaluPal6) || 0o1,
      k6liqPal6: Oxemani && ( Oxemani.k6liqPal6 === "kvar" || Oxemani.k6liqPal6 === "sexi" ) ? Oxemani.k6liqPal6 : "vakox2qita",
      ofsX: Number(Oxemani && Oxemani.ofsX) || 0o0,
      ofsZ: Number(Oxemani && Oxemani.ofsZ) || 0o0,
      kekufxeso: !!( Oxemani && Oxemani.kekufxeso ),
      hahufwuk2: !( Oxemani && Oxemani.hahufwuk2 === false ),
      hateru: Oxemani && Oxemani.hateru && typeof Oxemani.hateru === "object" && !Array.isArray(Oxemani.hateru) ? { ...Oxemani.hateru } : undefined,
      tlunakHak6liq: Array.isArray(Oxemani && Oxemani.tlunakHak6liq) ? Oxemani.tlunakHak6liq.map(( SkeK2B: any ) => ( {
        x: Number(SkeK2B && SkeK2B.x) || 0o0,
        z: Number(SkeK2B && SkeK2B.z) || 0o0,
        hunaq: SkeK2B && typeof SkeK2B.hunaq === "string" ? SkeK2B.hunaq : "qaman2",
        rot: Number(SkeK2B && SkeK2B.rot) || 0o0,
        c2w2q: SkeK2B && typeof SkeK2B.c2w2q === "string" ? SkeK2B.c2w2q : "sost2",
        kuk: !!( SkeK2B && SkeK2B.kuk ),
        c2k: !!( SkeK2B && SkeK2B.c2k ),
      } )) : [],
    } )));
  } catch { }
  if ( !hakaxte.length ) catsaraKaxteCsaRa([ { ksaka: "Geles", ptaluPal6: 0o3, k6liqPal6: "vakox2qita", ofsX: 0o0, ofsZ: 0o0 } ]);
  catsaraSukf2qitanKaxteCsaRa(Math.max(0o0, Math.min(sukf2qitaKaxte, hakaxte.length - 0o1)));
  sukf2qiKaxteCsaRa(sukf2qitaKaxte);
  try {
    const parzV = kas2kanta ? parzVem2(kas2kanta) : null;
    if ( parzV && Array.isArray(parzV) ) catsaraK6h6CsaRa(parzV.map(( SkeK2V: any ) => ( { ...SkeK2V, n2k: SkeK2V.n2k.map(( SkeK2P: any ) => [ SkeK2P[0o0], SkeK2P[0o1] ] as K6h6N2k) } )));
  } catch { }
  try {
    const parz = dok ? parzVem2(dok) : null;
    if ( parz && Array.isArray(parz) ) catsaraQakaj2CsaRa(parz.map(SkeK2D => ( { ...SkeK2D } )));
  } catch { }
  tlak2K6h6HakamaCsaRa();
  if ( typeof vem22 === "number" && Number.isFinite(vem22) ) {
    catsaraAkvanVem2CsaRa(vem22);
    vem2Kama.value = String(tsasaVem2Vem2);
  }
  tlak2Haskek2();
  KuMu.length = 0o0;
  NeKaL2S2KuMu.length = 0o0;
  s2tasTsasaS2tlohk2saiCsaRa();
  kx2K2feTsasa();
  return true;
}
export function b6tem2VoP2nKfeS2kanta(): void {
  const SkeK2D = kf2Int16(K6h6DeltaCsaRa);
  if ( SkeK2D ) for ( let BaHaSkeK2 = 0o0; BaHaSkeK2 < hal6da.length && BaHaSkeK2 < SkeK2D.length; BaHaSkeK2++ ) hal6da[BaHaSkeK2] = SkeK2D[BaHaSkeK2] * 0o4;
  const K2feM = kf2K6liq(SaMaskK6h6, KubK2 * KubK2);
  if ( K2feM ) k6liqani.set(K2feM);
  const SkeK2B = kf2Bit3(K6h6BiomoCsaRa, KubK2 * KubK2);
  if ( SkeK2B ) habs2.set(SkeK2B);
  const be = kf2Bit3(K6h6BestoCsaRa, KubK2 * KubK2);
  if ( be ) hapaga.set(be);
  try {
    catsaraHatsiqCsaRa(Array.isArray(SaTsiqK6h6) ? SaTsiqK6h6.map(Oxemani => ( { ...Oxemani } )) : []);
  } catch { catsaraHatsiqCsaRa([]); }
  kf2OxemaniCsaRa(K6h6OxemaniCsaRa.map(Oxemani => ( { ...Oxemani } )));
  catsaraSukf2qitanOxemaniCsaRa(-0o1);
  tlak2OxemaniCatsara();
  vepaqTom6Oxemani();
  try {
    catsaraKaxteCsaRa(Array.isArray(K6h6Kaxte) ? K6h6Kaxte.map(Oxemani => ( { ...Oxemani } )) : []);
  } catch { catsaraKaxteCsaRa([]); }
  if ( !hakaxte.length ) catsaraKaxteCsaRa([ { ksaka: "Geles", ptaluPal6: 0o3, k6liqPal6: "vakox2qita", ofsX: 0o0, ofsZ: 0o0 } ]);
  catsaraSukf2qitanKaxteCsaRa(0o0);
  sukf2qiKaxteCsaRa(0o0);
  try {
    if ( K6h6K6h6S2Kant && Array.isArray(K6h6K6h6S2Kant) ) catsaraK6h6CsaRa(K6h6K6h6S2Kant.map(SkeK2V => ( { ...SkeK2V, n2k: SkeK2V.n2k.map(SkeK2P => [ SkeK2P[0o0], SkeK2P[0o1] ] as K6h6N2k) } )));
  } catch { }
  try {
    const parz = K6h6Qakaj2;
    if ( parz && Array.isArray(parz) ) catsaraQakaj2CsaRa(parz.map(SkeK2D => ( { ...SkeK2D } )));
  } catch { }
  tlak2K6h6HakamaCsaRa();
}

export let QaVoP2KfeS2kanta: Record<string, FileSystemFileHandle> = {};

export function idbH6w6i(): Promise<IDBDatabase> {
  return new Promise(( xekema, rifuzi ) => {
    const vetace = indexedDB.open("mut6q-knat6keqanu", 0o1);
    vetace.onupgradeneeded = () => { vetace.result.createObjectStore("hacakuk"); };
    vetace.onsuccess = () => xekema(vetace.result);
    vetace.onerror = () => rifuzi(vetace.error);
  });
}
export async function FetchQaVoP2Kfe(cakuk: FileSystemFileHandle, ksaka: string): Promise<void> {
  try {
    const db = await idbH6w6i();
    await new Promise<void>(( xekema, rifuzi ) => {
      const tx = db.transaction("hacakuk", "readwrite");
      tx.objectStore("hacakuk").put(cakuk, "dosiero:" + ksaka);
      tx.oncomplete = () => xekema();
      tx.onerror = () => rifuzi(tx.error);
    });
  } catch { }
}
export async function vefalQaVoP2ElCaht2(): Promise<void> {
  try {
    const db = await idbH6w6i();
    const butiko = db.transaction("hacakuk").objectStore("hacakuk");
    const ca3aq = await new Promise<IDBValidKey[]>(( xekema ) => {
      const vetace = butiko.getAllKeys();
      vetace.onsuccess = () => xekema(vetace.result || []);
      vetace.onerror = () => xekema([]);
    });
    for ( const C2kLigo of ca3aq ) {
      const ksaka = String(C2kLigo).replace(/^dosiero:/, "");
      const KsoT = await new Promise<FileSystemFileHandle | null>(( xekema ) => {
        const vetace = butiko.get(C2kLigo);
        vetace.onsuccess = () => xekema(vetace.result || null);
        vetace.onerror = () => xekema(null);
      });
      if ( KsoT ) QaVoP2KfeS2kanta[ksaka] = KsoT;
    }
  } catch { }
}
export async function neVefalQaVoP2Kfe(ksaka: string): Promise<void> {
  delete QaVoP2KfeS2kanta[ksaka];
  try {
    const db = await idbH6w6i();
    await new Promise<void>(( xekema, rifuzi ) => {
      const tx = db.transaction("hacakuk", "readwrite");
      tx.objectStore("hacakuk").delete("dosiero:" + ksaka);
      tx.oncomplete = () => xekema();
      tx.onerror = () => rifuzi(tx.error);
    });
  } catch { }
}
export function vefal(s2banani: string, ksaka: string): void {
  const blobo = new Blob([ s2banani ], { type: "text/plain" });
  const url = URL.createObjectURL(blobo);
  const OxemaniA = document.createElement("a");
  OxemaniA.href = url;
  OxemaniA.download = ksaka;
  OxemaniA.click();
  setTimeout(() => URL.revokeObjectURL(url), tboBar6q(0o43/0o10));
}
export async function kf2PerKfe(cakuk: FileSystemFileHandle, s2banani: string): Promise<boolean> {
  try {
    const skribilo = await cakuk.createWritable();
    await skribilo.write(s2banani);
    await skribilo.close();
    Luj2("j͑ʃ'ɔ ſ̀ȷᴜȝ ʌ }ʃᴜ j͐ʃᴜ " + cakuk.name + " ✔️");
    return true;
  } catch { return false; }
}
function kefKsaka(ksaka: string): string { return ksaka.split("/").pop() ?? ksaka; }
export async function ve3aqQaVoP2(): Promise<void> {
  const hacaqavop2 = kf2Hacaqavop();
  if ( !c2qB6teq() || !c2qDeVoP2B6teq() ){
    Luj2("ſɭᴜ ſɭ,w ｡ ſɭɜ j͐ʃɹ ɭʃᴜ");
    return;
  }
  const masukf2q = window.showSaveFilePicker;
  if ( !masukf2q ) {
    for ( const [ ksaka, s2banani ] of Object.entries(hacaqavop2) ) vefal(s2banani, kefKsaka(ksaka));
    s2tasSavitaCsaRa();
    Luj2("ɭʃɜ ʌ ſɭᴜ ſ͕ɭᴜ ｡ kanta/ ｡ j͑ʃɹ ɭʃɜ j͑ʃᴜᶗ‹");
    return;
  }
  for ( const [ ksaka, s2banani ] of Object.entries(hacaqavop2) ) {
    let cakuk: FileSystemFileHandle | null = QaVoP2KfeS2kanta[ksaka] ?? null;
    if ( cakuk && !await kf2PerKfe(cakuk, s2banani) ) {
      Luj2("ſɟᴜ ｡ j͑ʃ'ᴜ ı],ᴜ ſȷᴜ");
      await neVefalQaVoP2Kfe(ksaka);
      cakuk = null;
    }
    if ( !cakuk ) {
      try {
        cakuk = await masukf2q({
          suggestedName: kefKsaka(ksaka),
          types: [ { description: "ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ TypeScript", accept: { "text/plain": [ ".ts" ] } } ],
        });
      } catch {
        Luj2("ſɭɜ j͐ʃɹ ʌ j͑ʃ'ᴜ ı],ᴜ ſȷᴜ ｡ j͑ʃ'ɔ ſ̀ȷᴜȝ ｡");
        return;
      }
      if ( !await kf2PerKfe(cakuk, s2banani) ) {
        vefal(s2banani, kefKsaka(ksaka));
        continue;
      }
      QaVoP2KfeS2kanta[ksaka] = cakuk;
      await FetchQaVoP2Kfe(cakuk, ksaka);
    }
  }
  s2tasSavitaCsaRa();
}
export async function xeMaQaVoP2(): Promise<void> {
  const masukf2q = window.showOpenFilePicker;
  if ( !masukf2q ) {
    Luj2("ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͑ʃɹ ɭʃɜ j͑ʃᴜᶗ‹ ｡ Chromium");
    return;
  }
  try {
    const hacakuk = await masukf2q({
      types: [ { description: "ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ TypeScript", accept: { "text/plain": [ ".ts" ] } } ],
      multiple: true,
    });
    const hacaqavop2: Record<string, string> = {};
    for ( const cakuk of hacakuk ) hacaqavop2[cakuk.name] = await ( await cakuk.getFile() ).text();
    if ( b6tem2VoP2nKfeBal2(hacaqavop2) ) {
      for ( const cakuk of hacakuk ) {
        const ksaka = Object.keys(CAQAVOP2KSAKA).find(K2feNi => kefKsaka(K2feNi) === cakuk.name) ?? cakuk.name;
        await FetchQaVoP2Kfe(cakuk, ksaka);
        QaVoP2KfeS2kanta[ksaka] = cakuk;
      }
      s2tasVeq6k2itaCsaRa();
      Luj2("j͑ʃɹ ɭʃɜ j͑ʃᴜᶗ‹ " + Object.keys(hacaqavop2).join(" ｡ ") + " 📂");
    } else {
      Luj2("ſɟᴜ ｡ ʌ j͑ʃ'ɔ ſ̀ȷᴜȝ ｡");
    }
  } catch { }
}

export const VETLAQILO = "http://127.0.0.1:4173/";
export async function ve3aqRekteAlQaVoP2(): Promise<void> {
  if ( !tsekeVasakata() ) {
    Luj2("ſɭɜ j͐ʃɹ ɭʃᴜ ｡ ſɭэ }ʃᴜ ʌ ſɟᴜ ✔️");
    return;
  }
  const hacaqavop2 = kf2Hacaqavop();
  if ( !c2qB6teq() || !c2qDeVoP2B6teq() ){
    Luj2("ſɭᴜ ſɭ,w ｡ ſɭɜ j͐ʃɹ ɭʃᴜ");
    return;
  }
  try {
    const Ca1iNi = await fetch(VETLAQILO, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ hacaqavop2 }),
    });
    const vop2lna = await Ca1iNi.text();
    if ( Ca1iNi.ok ) {
      s2tasSavitaCsaRa();
      Luj2("j͑ʃ'ɔ ſ̀ȷᴜȝ ʌ }ʃᴜ j͐ʃᴜ kanta/ ✔️ ( " + vop2lna + " )");
    } else {
      Luj2("ſɭᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ｡ " + vop2lna);
    }
  } catch {
    Luj2("ſɭᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ｡ npm run vetlaqilo");
  }
}

export const bal2Masukf2q = kfe<HTMLSelectElement>("bal2Masukf2q");
export const bal2QoxaMasukf2q = kfe<HTMLSelectElement>("bal2QoxaMasukf2q");
export const bal2Pal6Masukf2q = kfe<HTMLInputElement>("bal2Pal6");
export const bal2Pal6Vem2 = kfe<HTMLElement>("bal2Pal6Vem2");

export function s2kantaDeKsaka(ksaka: string): string {
  const VasataCsaRa: Record<string, string> = { "ĉ": "c", "ĝ": "g", "ĥ": "h", "ĵ": "j", "ŝ": "s", "ŭ": "u", "ä": "a", "ö": "o", "ü": "u" };
  return ksaka.toLowerCase()
    .replace(/[ĉĝĥĵŝŭäöü]/g, KsoC => VasataCsaRa[KsoC] ?? KsoC)
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0o0, 0o50);
}

export function tlak2Bal2Masukf2q(): void {
  bal2Masukf2q.innerHTML = "";
  for ( const K2feM of bal2Havalaqaz ) {
    const sukf2qani = document.createElement("option");
    sukf2qani.value = K2feM.s2kanta;
  sukf2qani.textContent = K2feM.ksaka + ( K2feM.kxe ? " ⭐" : "" ) + ( K2feM.s2kanta === bal2Vop2.s2kanta ? " ( ſɭэ ᶗ‹ )" : "" );
    bal2Masukf2q.appendChild(sukf2qani);
  }
  bal2Masukf2q.value = bal2Vop2.s2kanta;
  bal2QoxaMasukf2q.innerHTML = "";
  for ( const Oxemani of QOXA ) {
    const sukf2qani = document.createElement("option");
    sukf2qani.value = Oxemani.ruva;
    sukf2qani.textContent = Oxemani.ksaka;
    bal2QoxaMasukf2q.appendChild(sukf2qani);
  }
  bal2QoxaMasukf2q.value = bal2Qoxa;
  bal2Pal6Masukf2q.value = String(Math.round(bal2Pal6));
  bal2Pal6Vem2.textContent = K2fe(bal2Pal6) + " · " + Math.round(bal2Pal6) + " u";
}

tlak2Bal2Masukf2q();

export function tsiinanusabosaiBal2(s2kanta: string): void {
  if ( s2kanta === bal2Vop2.s2kanta ) return;
  if ( tsekeVasakata() && !confirm("ſɭɜ j͐ʃɹ ɭʃᴜ ｡ ʃᴜ j͐ʃɹ ɭʃɜ ɭʃᴜ ?") ) {
    tlak2Bal2Masukf2q();
    return;
  }
  s2tasSavitaCsaRa();
  location.search = "?bal2=" + encodeURIComponent(s2kanta);
}
bal2Masukf2q.addEventListener("change", () => tsiinanusabosaiBal2(bal2Masukf2q.value));

export async function kf2PerVetlaqilo(hacaqavop2: Record<string, string>): Promise<string | null> {
  try {
    const Ca1iNi = await fetch(VETLAQILO, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ hacaqavop2 }),
    });
    const vop2lna = await Ca1iNi.text();
    if ( Ca1iNi.ok ) return vop2lna;
    Luj2("ſɭᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ｡ " + vop2lna);
    return null;
  } catch {
    Luj2("ſɭᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ｡ ʃᴜ j͐ʃɹ ʌ j͑ʃɔ ſȷэⅎ ｡ ( npm run vetlaqilo )");
    return null;
  }
}

function sef4S2kanta(ksaka: string): string {
  const s2kanta = s2kantaDeKsaka(ksaka);
  if ( s2kanta.length > 0o2 ) return s2kanta;
  let k2feBal2 = bal2Havalaqaz.length + 0o1;
  while ( bal2Havalaqaz.some(K2feM => K2feM.s2kanta === "bal2-" + k2feBal2.toString(0o10)) ) k2feBal2++;
  return "bal2-" + k2feBal2.toString(0o10);
}

export async function bal2Sef4(): Promise<void> {
  const ksaka = prompt("ſɭɔ˞ᴜ ſɭᴜ ʌ ʃᴜ j͐ʃɹ ʌ j͑ʃɔ ſȷэⅎ", "ſɭᴜ ı],ƨɔ ʌ j͑ʃɔ ſȷэⅎ");
  if ( !ksaka ) return;
  const s2kanta = sef4S2kanta(ksaka);
  if ( bal2Havalaqaz.some(K2feM => K2feM.s2kanta === s2kanta) ) { Luj2("ʃᴜ j͐ʃɹ ɭʃɜ ｡"); return; }
  bal2Havalaqaz.push({ s2kanta, ksaka, kxe: false, qoxa: bal2Qoxa, pal6: bal2Pal6 });
  Luj2("ɭʃɜ ʌ ʃᴜ j͐ʃɹ " + s2kanta + " …");
  const tseuni = await kf2PerVetlaqilo(kf2Hacaqavop(s2kanta));
  if ( !tseuni ) {
    bal2Havalaqaz = bal2Havalaqaz.filter(K2feM => K2feM.s2kanta !== s2kanta);
    tlak2Bal2Masukf2q();
    return;
  }
  Luj2("ʃᴜ j͐ʃɹ " + ksaka + " ɭʃɜ ✔️ ｡ ɭʃɜ ʌ ｡");
  s2tasSavitaCsaRa();
  location.search = "?bal2=" + encodeURIComponent(s2kanta);
}

export function bal2KsakaCsaRa(): void {
  const KalCsaRa = bal2Havalaqaz.find(K2feM => K2feM.s2kanta === bal2Vop2.s2kanta);
  const ksaka = prompt("ſɭɔ˞ᴜ ʌ j͑ʃɔ ſȷэⅎ ʌ ʃᴜ j͐ʃɹ", KalCsaRa ? KalCsaRa.ksaka : bal2Vop2.s2kanta);
  if ( !ksaka ) return;
  if ( KalCsaRa ) KalCsaRa.ksaka = ksaka;
  s2tasVeq6k2itaCsaRa();
  tlak2Bal2Masukf2q();
  Luj2("ſɭɔ˞ᴜ ɭʃɜ ｡ j͑ʃ'ɔ ſ̀ȷᴜȝ ʌ bal2.ts");
}

export async function bal2NeKaL2(): Promise<void> {
  if ( bal2Havalaqaz.length <= 0o1 ) { Luj2("ʃᴜ j͐ʃɹ ｡ ſɭɜ ʃɔ ſɟᴜᴜ̩ ɭʃɹ"); return; }
  const KalCsaRa = bal2Havalaqaz.find(K2feM => K2feM.s2kanta === bal2Vop2.s2kanta);
  if ( !confirm("ı],ɔ j͑ʃᴜ̭ɔ ɭʃꞇ ʃᴜ j͐ʃɹ „" + ( KalCsaRa ? KalCsaRa.ksaka : bal2Vop2.s2kanta ) + "“ ? ( ſɟᴜ ｡ )") ) return;
  const xema = bal2Havalaqaz;
  bal2Havalaqaz = xema.filter(K2feM => K2feM.s2kanta !== bal2Vop2.s2kanta).map(K2feM => ( { ...K2feM } ));
  if ( !bal2Havalaqaz.some(K2feM => K2feM.kxe) ) bal2Havalaqaz[0o0].kxe = true;
  const ksoz = ( bal2Havalaqaz.find(K2feM => K2feM.kxe) ?? bal2Havalaqaz[0o0] ).s2kanta;
  const hacaqavop2 = kf2Hacaqavop();
  const tseuni = await kf2PerVetlaqilo({
    "mut6q-havop2/bal2.ts": hacaqavop2["mut6q-havop2/bal2.ts"],
    "mut6q-havop2/kxe.ts": hacaqavop2["mut6q-havop2/kxe.ts"],
  });
  if ( !tseuni ) {
    bal2Havalaqaz = xema;
    tlak2Bal2Masukf2q();
    return;
  }
  s2tasSavitaCsaRa();
  location.search = "?bal2=" + encodeURIComponent(ksoz);
}

export function bal2Sukf2qiAktivaCsaRa(): void {
  for ( const K2feM of bal2Havalaqaz ) K2feM.kxe = K2feM.s2kanta === bal2Vop2.s2kanta;
  s2tasVeq6k2itaCsaRa();
  tlak2Bal2Masukf2q();
  Luj2("ʃᴜ j͐ʃɹ ɭʃɜ ｡ ɭʃᴜ ɭl̀ɹ ɭʃɔ ⭐");
}

// ⟨ ꞙɭц }ʃᴜ }ʃw ʌ ſɟᴜ ſ͕ɭᴜ ı],ᴜ ʌ j͑ʃ'ᴜ j͐ʃᴜ̭ɔ }ʃᴜ ʌ ꞁɭɹ ↕ ⟅ 📃 ⟩
function filtruJtCnene<T>( arr: T[], restas: ( t: T ) => boolean ): boolean {
  let k = 0o0;
  for ( let i = 0o0; i < arr.length; i++ ) if ( restas(arr[i]) ) { if ( k !== i ) arr[k] = arr[i]; k++; }
  if ( k === arr.length ) return false;
  arr.length = k;
  return true;
}

export function qoxaClipCsaRa(): boolean {
  if ( !KubK2 || !TozuQa5esc2 || !hal6da || !k6liqani || !habs2 || !hapaga ) return false;
  const qoxa = bal2Qoxa, pal6 = bal2Pal6;
  const ene = ( x: number, z: number ): boolean => h6kuniQoxa(qoxa, pal6, x, z) <= 0o0;
  let sxangha = false;
  for ( let z = 0o0; z < KubK2; z++ ) {
    const wz = N2kZ0 + z * TozuQa5esc2;
    for ( let x = 0o0; x < KubK2; x++ ) {
      const wx = N2kX0 + x * TozuQa5esc2;
      if ( ene(wx, wz) ) continue;
      const i = z * KubK2 + x;
      if ( hal6da[i] !== 0o0 ) { hal6da[i] = 0o0; sxangha = true; }
      if ( k6liqani[i] !== 0o0 ) { k6liqani[i] = 0o0; sxangha = true; }
      if ( habs2[i] !== 0o0 ) { habs2[i] = 0o0; sxangha = true; }
      if ( hapaga[i] !== 0o0 ) { hapaga[i] = 0o0; sxangha = true; }
    }
  }
  if ( filtruJtCnene(hatsiq, p => ene(p.x, p.z)) ) {
    catsaraSukf2qitanTsiqCsaRa(-0o1);
    catsaraTsiqSakataCsaRa(-0o1);
    sxangha = true;
  }
  if ( filtruJtCnene(oxemani, p => ene(p.x, p.z)) ) {
    catsaraSukf2qitanOxemaniCsaRa(-0o1);
    sxangha = true;
  }
  for ( const Oxemani of hakaxte ) {
    if ( Array.isArray(Oxemani.tlunakHak6liq)
      && filtruJtCnene(Oxemani.tlunakHak6liq, p => ene(Oxemani.ofsX + p.x, Oxemani.ofsZ + p.z)) ) sxangha = true;
  }
  for ( const SkeK2V of hak6h6 ) {
    if ( Array.isArray(SkeK2V.n2k) && filtruJtCnene(SkeK2V.n2k, p => ene(p[0o0], p[0o1])) ) sxangha = true;
  }
  if ( filtruJtCnene(haqakaj2, p => ene(p.x, p.z)) ) sxangha = true;
  return sxangha;
}

export function qoxaCsaRaAktuala(): void {
  const sxangha = qoxaClipCsaRa();
  tlak2OxemaniCatsara();
  vepaqTom6Oxemani();
  tlak2K6h6HakamaCsaRa();
  if ( sxangha ) s2tasVeq6k2itaCsaRa();
}

export function tlak2QoxaCsaRa(klipe = false): void {
  HunaqPukazCsaRa = qoxaPukazN2k(bal2Qoxa, bal2Pal6, 0o100);
  bal2Pal6Vem2.textContent = K2fe(bal2Pal6) + " · " + Math.round(bal2Pal6) + " u";
  if ( klipe ) qoxaCsaRaAktuala();
  s2tasVeq6k2itaCsaRa();
  tlak2N2k3D();
  kx2K2feTsasa();
  Luj2("ſ͕ɭɜ ı],ᴜ " + bal2Qoxa + " ｡ ſןᴜ j͐ʃэ " + Math.round(bal2Pal6)
    + " ｡ j͑ʃ'ɔ ſ̀ȷᴜȝ ʌ bal2.ts");
}

bal2QoxaMasukf2q.addEventListener("change", () => {
  bal2Qoxa = bal2QoxaMasukf2q.value as Bal2Qoxa;
  tlak2QoxaCsaRa(true);
});
bal2Pal6Masukf2q.addEventListener("input", () => {
  bal2Pal6 = Number(bal2Pal6Masukf2q.value);
  tlak2QoxaCsaRa(false);
});
bal2Pal6Masukf2q.addEventListener("change", () => {
  bal2Pal6 = Number(bal2Pal6Masukf2q.value);
  tlak2QoxaCsaRa(true);
});
kfe<HTMLButtonElement>("bal2Sef4").addEventListener("click", bal2Sef4);
kfe<HTMLButtonElement>("bal2KsakaCsaRa").addEventListener("click", bal2KsakaCsaRa);
kfe<HTMLButtonElement>("bal2NeKaL2").addEventListener("click", bal2NeKaL2);
kfe<HTMLButtonElement>("bal2Aktiva").addEventListener("click", bal2Sukf2qiAktivaCsaRa);

kfe<HTMLButtonElement>("ve3aq").addEventListener("click", ve3aqQaVoP2);
kfe<HTMLButtonElement>("ve3aqRekte").addEventListener("click", ve3aqRekteAlQaVoP2);
kfe<HTMLButtonElement>("xeMa").addEventListener("click", xeMaQaVoP2);

interface DosieraLigo {
  TozuQa5esc2: number;
  KubK2: number;
  N2kX0: number;
  N2kZ0: number;
  hal6da: Float32Array;
  k6liqani: Uint8Array;
  habs2: Uint8Array;
  hapaga: Uint8Array;
  KuMu: KuMuN2k[];
  NeKaL2S2KuMu: KuMuN2k[];
  vem2Kama: HTMLInputElement;
  Luj2: ( s2banani: string ) => void;
  tlak2Haskek2: () => void;
  tlak2L2han2DCsaRa: () => void;
  tlak2SaVoP2Kekai: () => void;
  s2tasVeq6k2itaCsaRa: () => void;
  s2tasSavitaCsaRa: () => void;
  tsekeVasakata: () => boolean;
  K6h6DeltaCsaRa: string;
  SaMaskK6h6: string;
  K6h6BiomoCsaRa: string;
  K6h6BestoCsaRa: string;
  SaTsiqK6h6: LasTsiq[];
  K6h6OxemaniCsaRa: Neq2qObjekto[];
  K6h6Kaxte: Knat6keqanuKuba[];
  K6h6K6h6S2Kant: Knat6keqanuK6h6N2k[];
  K6h6Qakaj2: Knat6keqanuTap2S2qena[];
}
export let TozuQa5esc2: number;
export let KubK2: number;
export let N2kX0: number;
export let N2kZ0: number;
export let hal6da: Float32Array;
export let k6liqani: Uint8Array;
export let habs2: Uint8Array;
export let hapaga: Uint8Array;
export let KuMu: KuMuN2k[];
export let NeKaL2S2KuMu: KuMuN2k[];
export let vem2Kama: HTMLInputElement;
export let Luj2: ( s2banani: string ) => void;
export let tlak2Haskek2: () => void;
export let tlak2L2han2DCsaRa: () => void;
export let tlak2SaVoP2Kekai: () => void;
export let s2tasVeq6k2itaCsaRa: () => void;
export let s2tasSavitaCsaRa: () => void;
export let tsekeVasakata: () => boolean;
export let K6h6DeltaCsaRa: string;
export let SaMaskK6h6: string;
export let K6h6BiomoCsaRa: string;
export let K6h6BestoCsaRa: string;
export let SaTsiqK6h6: LasTsiq[];
export let K6h6OxemaniCsaRa: Neq2qObjekto[];
export let K6h6Kaxte: Knat6keqanuKuba[];
export let K6h6K6h6S2Kant: Knat6keqanuK6h6N2k[];
export let K6h6Qakaj2: Knat6keqanuTap2S2qena[];

export function catsaraHacaqavop(C2kLigo: DosieraLigo): void {
  ( { TozuQa5esc2: TozuQa5esc2, KubK2: KubK2, N2kX0: N2kX0, N2kZ0: N2kZ0, hal6da, k6liqani, habs2, hapaga, KuMu: KuMu, NeKaL2S2KuMu: NeKaL2S2KuMu,
    vem2Kama, Luj2: Luj2, tlak2Haskek2, tlak2L2han2DCsaRa: tlak2L2han2DCsaRa,
    tlak2SaVoP2Kekai: tlak2SaVoP2Kekai, s2tasVeq6k2itaCsaRa: s2tasVeq6k2itaCsaRa, s2tasSavitaCsaRa: s2tasSavitaCsaRa, tsekeVasakata,
    K6h6DeltaCsaRa, SaMaskK6h6, K6h6BiomoCsaRa: K6h6BiomoCsaRa, K6h6BestoCsaRa: K6h6BestoCsaRa,
    SaTsiqK6h6, K6h6OxemaniCsaRa: K6h6OxemaniCsaRa, K6h6Kaxte, K6h6K6h6S2Kant,
    K6h6Qakaj2 } = C2kLigo );
  tlak2Bal2Masukf2q();
}
