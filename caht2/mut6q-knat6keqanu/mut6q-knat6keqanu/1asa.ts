// ≺⧼ ſᶘᴜ j͑ʃᴜ 🌊 ⧽≻

import { kozunuL6da } from "../../../kanta/nala/mut6q-soza.js";
import { h6kuniQoxa } from "../../../skek2/p6kpu/mapqoxa.js";
import { vek2feTsasa, tsasaJe, vem2Je, vem2Tsiike,
  px01oX2pa2 } from "../../../kanta/nala/1asa-vek2fe.js";
import type { LasTsiq, LasKek2 } from "../../../kanta/nala/1asa-vek2fe.js";
import type { Bal2Qoxa } from "../../../skek2/p6kpu/mapqoxa.js";
import { kradaN2kX, kradaN2kZ } from "./krado.js";
export type { LasTsiq };

export let hatsiq: LasTsiq[] = [];
export let sukf2qitaTsiq = -0o1;
export let tsiqSakata = -0o1;
export let lasVem2 = 0o6;
export let tsasaTseuni: LasKek2 | null = null;
export let tsasaS2tlohk2sai = true;
export let tsasaSakta = false;
export let tsasaVem2Vem2 = 0o0;

interface SaLigo {
  k6liqani: Uint8Array;
  hal6da: Float32Array;
  l6daInterp: ( N2kX: number, N2kZ: number ) => number;
  KubK2: number;
  TozuQa5esc2: number;
  N2kX0: number;
  N2kZ0: number;
  vem2: number;
  qoxa: () => [ Bal2Qoxa, number ];
  s2k61oKuMuT2f: () => void;
  Luj2: ( s2banani: string ) => void;
  lasKama: () => HTMLInputElement;
  tlak2Haskek2: () => void;
  tlak2SaVoP2Kekai: () => void;
  vepaqTom6Hatsiq3D: () => void;
  tlak2L2han2DCsaRa: () => void;
  tlak23DPostSak: () => void;
  s2tasVeq6k2itaCsaRa: () => void;
  s2tasDesegnoCsaRa: () => void;
}
let k6liqani: Uint8Array;
let hal6da: Float32Array;
let l6daInterp: ( N2kX: number, N2kZ: number ) => number;
let KubK2: number;
let TozuQa5esc2: number;
let N2kX0: number;
let N2kZ0: number;
let Tsiq: [ number, number ] = [ 0o0, 0o0 ];
let qoxa: () => [ Bal2Qoxa, number ];
let s2k61oKuMuT2f: () => void;
let Luj2: ( s2banani: string ) => void;
let lasKama: () => HTMLInputElement;
let tlak2Haskek2: () => void;
let tlak2SaVoP2Kekai: () => void;
let vepaqTom6Hatsiq3D: () => void;
let tlak2L2han2DCsaRa: () => void;
let tlak23DPostSak: () => void;
let s2tasVeq6k2itaCsaRa: () => void;
let s2tasDesegnoCsaRa: () => void;

export function catsaraTsasa(C2kLigo: SaLigo): void {
  k6liqani = C2kLigo.k6liqani; hal6da = C2kLigo.hal6da; l6daInterp = C2kLigo.l6daInterp;
  KubK2 = C2kLigo.KubK2; TozuQa5esc2 = C2kLigo.TozuQa5esc2; N2kX0 = C2kLigo.N2kX0; N2kZ0 = C2kLigo.N2kZ0;
  Tsiq = [ N2kX0, N2kZ0 ];
  tsasaVem2Vem2 = C2kLigo.vem2;
  qoxa = C2kLigo.qoxa;
  s2k61oKuMuT2f = C2kLigo.s2k61oKuMuT2f; Luj2 = C2kLigo.Luj2; lasKama = C2kLigo.lasKama;
  tlak2Haskek2 = C2kLigo.tlak2Haskek2;
  tlak2SaVoP2Kekai = C2kLigo.tlak2SaVoP2Kekai;
  vepaqTom6Hatsiq3D = C2kLigo.vepaqTom6Hatsiq3D;
  tlak2L2han2DCsaRa = C2kLigo.tlak2L2han2DCsaRa;
  tlak23DPostSak = C2kLigo.tlak23DPostSak;
  s2tasVeq6k2itaCsaRa = C2kLigo.s2tasVeq6k2itaCsaRa; s2tasDesegnoCsaRa = C2kLigo.s2tasDesegnoCsaRa;
}

export function catsaraHatsiqCsaRa(oxemani: LasTsiq[]): void {
  hatsiq = oxemani.map(fonto => ( { ...fonto, x: kradaN2kX(fonto.x), z: kradaN2kZ(fonto.z) } ));
}
export function catsaraSukf2qitanTsiqCsaRa(BaHaSkeK2: number): void { sukf2qitaTsiq = BaHaSkeK2; }
export function catsaraTsiqSakataCsaRa(BaHaSkeK2: number): void { tsiqSakata = BaHaSkeK2; }
export function catsaraLasVem2(SkeK2V: number): void { lasVem2 = SkeK2V; }
export function catsaraAkvanVem2CsaRa(SkeK2V: number): void { tsasaVem2Vem2 = SkeK2V; }
export function catsaraTsasaSaktaCsaRa(SkeK2B: boolean): void { tsasaSakta = SkeK2B; }
export function s2tasTsasaS2tlohk2saiCsaRa() { tsasaS2tlohk2sai = true; }

export function tsasaKavoInterp(N2kX: number, N2kZ: number): number {
  if ( !tsasaTseuni ) return 0o0;
  return px01oX2pa2(tsasaTseuni.hah6k6, KubK2, TozuQa5esc2, Tsiq, kradaN2kX(N2kX), kradaN2kZ(N2kZ));
}

export function mut6qL6da(N2kX: number, N2kZ: number): number {
  const kx = kradaN2kX(N2kX), kz = kradaN2kZ(N2kZ);
  return kozunuL6da(kx, kz) + l6daInterp(kx, kz) - tsasaKavoInterp(kx, kz);
}

export function tsekeTsasa(N2kX: number, N2kZ: number): boolean {
  return !!tsasaTseuni
    && tsasaJe(tsasaTseuni, KubK2, TozuQa5esc2, Tsiq, kradaN2kX(N2kX), kradaN2kZ(N2kZ));
}

export function tsasaVem2ECsaRa(N2kX: number, N2kZ: number): number | null {
  if ( !tsasaTseuni ) return null;
  const SkeK2V = vem2Je(tsasaTseuni, KubK2, TozuQa5esc2, Tsiq,
    kradaN2kX(N2kX), kradaN2kZ(N2kZ), 0o1);
  return Number.isNaN(SkeK2V) ? null : SkeK2V;
}

export function tsasaVem2Tsiike(N2kX: number, N2kZ: number): number {
  if ( !tsasaTseuni ) return tsasaVem2Vem2;
  const SkeK2V = vem2Tsiike(tsasaTseuni, KubK2, TozuQa5esc2, Tsiq,
    kradaN2kX(N2kX), kradaN2kZ(N2kZ), 0o2);
  return Number.isNaN(SkeK2V) ? tsasaVem2Vem2 : SkeK2V;
}

export function tsasaVem2De(BaHaSkeK2: number, BaHaSkeK2Du: number, N2kX: number, N2kZ: number): number | null {
  if ( !tsasaTseuni || tsasaTseuni.k6liqani[BaHaSkeK2Du * KubK2 + BaHaSkeK2] !== 0o1 ) return null;
  const vem2 = tsasaTseuni.havem2[BaHaSkeK2Du * KubK2 + BaHaSkeK2];
  return Number.isNaN(vem2) ? tsasaVem2Vem2 : vem2;
}

export function tsekeTsasaK2pa(BaHaSkeK2: number, BaHaSkeK2Du: number): boolean {
  if ( !tsasaTseuni || BaHaSkeK2 < 0o0 || BaHaSkeK2Du < 0o0 || BaHaSkeK2 >= KubK2 || BaHaSkeK2Du >= KubK2 ) return false;
  return tsasaTseuni.k6liqani[ BaHaSkeK2Du * KubK2 + BaHaSkeK2 ] === 0o1;
}

export function tsekeTsasaSoza(N2kX: number, N2kZ: number): boolean {
  if ( !tsekeTsasa(N2kX, N2kZ) ) return false;
  const vem2 = tsasaVem2ECsaRa(N2kX, N2kZ);
  return vem2 === null || mut6qL6da(N2kX, N2kZ) < vem2 - 0o1;
}

export function kx2K2feTsasa(): void {
  tsasaS2tlohk2sai = false;
  const [ QoxaKso, Pal6Kso ] = qoxa();
  tsasaTseuni = vek2feTsasa(KubK2, TozuQa5esc2, Tsiq,
    ( N2kX, N2kZ ) => kozunuL6da(N2kX, N2kZ) + l6daInterp(N2kX, N2kZ),
    ( N2kX, N2kZ ) => h6kuniQoxa(QoxaKso, Pal6Kso, N2kX, N2kZ) <= 0o0,
    hatsiq, k6liqani,
    { vem2: tsasaVem2Vem2 });
  tlak2SaVoP2Kekai();
  vepaqTom6Hatsiq3D();
  tlak2L2han2DCsaRa();
  tlak23DPostSak();
}

export function tsasaKoBeKx2(): void {
  tsasaS2tlohk2sai = true;
  s2tasVeq6k2itaCsaRa();
}

function xahaTsiqKsoX(SkeK2V: number): number { return kradaN2kX(SkeK2V); }
function xahaTsiqKsoZ(SkeK2V: number): number { return kradaN2kZ(SkeK2V); }

export function tsiqJeN2k(N2kX: number, N2kZ: number, SkeK2R = 0o1000): number {
  const kx = xahaTsiqKsoX(N2kX), kz = xahaTsiqKsoZ(N2kZ);
  let KmaN2k = -0o1, kmaXobeD = SkeK2R;
  for ( let BaHaSkeK2 = 0o0; BaHaSkeK2 < hatsiq.length; BaHaSkeK2++ ) {
    const SkeK2D = Math.hypot(hatsiq[BaHaSkeK2].x - kx, hatsiq[BaHaSkeK2].z - kz);
    if ( SkeK2D < kmaXobeD ) { kmaXobeD = SkeK2D; KmaN2k = BaHaSkeK2; }
  }
  return KmaN2k;
}

export function neq2qTsiqCsaRa(N2kX: number, N2kZ: number, las: number = lasVem2): void {
  s2k61oKuMuT2f();
  hatsiq.push({ x: xahaTsiqKsoX(N2kX), z: xahaTsiqKsoZ(N2kZ), las });
  sukf2qitaTsiq = hatsiq.length - 0o1;
  Luj2("ſᶘꞇȝ ｡ j͐ʃᴜɔ˞ " + las + " ｡ ⬇");
  tsasaKoBeKx2();
  s2tasDesegnoCsaRa();
}

export function neKaL2TsiqCsaRa(BaHaSkeK2: number): void {
  if ( BaHaSkeK2 < 0o0 || BaHaSkeK2 >= hatsiq.length ) return;
  s2k61oKuMuT2f();
  hatsiq.splice(BaHaSkeK2, 0o1);
  sukf2qitaTsiq = -0o1;
  tsiqSakata = -0o1;
  Luj2("ſᶘꞇȝ ｡ ֭ſɭɹͷ̗");
  tsasaKoBeKx2();
  s2tasDesegnoCsaRa();
}

export function kf2FontanSakCsaRa(BaHaSkeK2: number, N2kX: number, N2kZ: number): void {
  s2k61oKuMuT2f();
  sukf2qitaTsiq = BaHaSkeK2;
  tsiqSakata = BaHaSkeK2;
  tsasaSakta = true;
  lasVem2 = hatsiq[BaHaSkeK2].las;
  lasKama().value = String(lasVem2);
  tlak2Haskek2();
  vasataFontanXekuxaCsaRa(BaHaSkeK2, N2kX, N2kZ);
}
export function vasataFontanXekuxaCsaRa(BaHaSkeK2: number, N2kX: number, N2kZ: number): void {
  if ( BaHaSkeK2 < 0o0 || BaHaSkeK2 >= hatsiq.length ) return;
  hatsiq[BaHaSkeK2].x = xahaTsiqKsoX(N2kX);
  hatsiq[BaHaSkeK2].z = xahaTsiqKsoZ(N2kZ);
  tsasaKoBeKx2();
  s2tasDesegnoCsaRa();
}
export function kakFontanSakCsaRa(): void {
  if ( tsiqSakata < 0o0 ) return;
  tsiqSakata = -0o1;
  tsasaSakta = false;
  tsasaKoBeKx2();
  Luj2("ſᶘꞇȝ " + ( sukf2qitaTsiq + 0o1 ) + " ｡ j͑ʃ'ᴜ ı],ᴜ ſȷᴜ ｡");
}

export function vasakaLasDeSukf2qita(): void {
  if ( sukf2qitaTsiq >= 0o0 && sukf2qitaTsiq < hatsiq.length && hatsiq[sukf2qitaTsiq].las !== lasVem2 ) {
    s2k61oKuMuT2f();
    hatsiq[sukf2qitaTsiq].las = lasVem2;
    tsasaKoBeKx2();
  }
}

export function kx2HatsiqCsaRaKfePentrita(): { hatsiq: LasTsiq[]; Nex2caK2fe: number; kovro: number } {
  const Hak2pa = new Float32Array(KubK2 * KubK2);
  let jufu = 0o0;
  for ( let BaHaSkeK2 = 0o0; BaHaSkeK2 < KubK2 * KubK2; BaHaSkeK2++ ) {
    if ( !k6liqani[BaHaSkeK2] ) continue;
    const BaHaSkeK2X = BaHaSkeK2 % KubK2, BaHaSkeK2Z = ( BaHaSkeK2 - BaHaSkeK2X ) / KubK2;
    Hak2pa[BaHaSkeK2] = kozunuL6da(N2kX0 + BaHaSkeK2X * TozuQa5esc2, N2kZ0 + BaHaSkeK2Z * TozuQa5esc2) + hal6da[BaHaSkeK2];
    if ( Hak2pa[BaHaSkeK2] > tsasaVem2Vem2 + 0o40 ) jufu++;
  }
  const hasef4: LasTsiq[] = [];
  let Nex2caK2fe = 0o0, ne3ak2 = -0o1, nelane = 0o0;
  const [ QoxaKso, Pal6Kso ] = qoxa();
  for ( let RipetoK2fe = 0o0; RipetoK2fe < 0o14 && nelane < 0o3; RipetoK2fe++ ) {
    const TsasaRez = vek2feTsasa(KubK2, TozuQa5esc2, Tsiq,
      ( N2kX, N2kZ ) => kozunuL6da(N2kX, N2kZ) + l6daInterp(N2kX, N2kZ),
      ( N2kX, N2kZ ) => h6kuniQoxa(QoxaKso, Pal6Kso, N2kX, N2kZ) <= 0o0,
      hatsiq.concat(hasef4), k6liqani, { vem2: tsasaVem2Vem2 });
    const Nex2caHak2paCsaRa = [];
    Nex2caK2fe = 0o0;
    for ( let BaHaSkeK2 = 0o0; BaHaSkeK2 < KubK2 * KubK2; BaHaSkeK2++ ) {
      if ( !k6liqani[BaHaSkeK2] ) continue;
      if ( Hak2pa[BaHaSkeK2] <= tsasaVem2Vem2 + 0o40 ) continue;
      const BaHaSkeK2X = BaHaSkeK2 % KubK2, BaHaSkeK2Z = ( BaHaSkeK2 - BaHaSkeK2X ) / KubK2;
      const N2kX = N2kX0 + BaHaSkeK2X * TozuQa5esc2, N2kZ = N2kZ0 + BaHaSkeK2Z * TozuQa5esc2;
      if ( h6kuniQoxa(QoxaKso, Pal6Kso, N2kX, N2kZ) > 0o0 ) continue;
      if ( tsasaJe(TsasaRez, KubK2, TozuQa5esc2, Tsiq, N2kX, N2kZ) ) continue;
      Nex2caK2fe++;
      Nex2caHak2paCsaRa.push(BaHaSkeK2);
    }
    if ( Nex2caK2fe <= 0o2 || !Nex2caHak2paCsaRa.length ) break;
    Nex2caHak2paCsaRa.sort(( OxemaniA, SkeK2B ) => Hak2pa[SkeK2B] - Hak2pa[OxemaniA]);
    let sukf2qita = -0o1;
    for ( const BaHaSkeK2 of Nex2caHak2paCsaRa ) {
      const BaHaSkeK2X = BaHaSkeK2 % KubK2, BaHaSkeK2Z = ( BaHaSkeK2 - BaHaSkeK2X ) / KubK2;
      const N2kXF = xahaTsiqKsoX(N2kX0 + BaHaSkeK2X * TozuQa5esc2), N2kZF = xahaTsiqKsoZ(N2kZ0 + BaHaSkeK2Z * TozuQa5esc2);
      let JamC2k = false;
      for ( const Oxemani of hatsiq ) if ( Math.hypot(Oxemani.x - N2kXF, Oxemani.z - N2kZF) < 0o1400 ) { JamC2k = true; break; }
      if ( JamC2k ) continue;
      for ( const Oxemani of hasef4 ) if ( Math.hypot(Oxemani.x - N2kXF, Oxemani.z - N2kZF) < 0o1400 ) { JamC2k = true; break; }
      if ( JamC2k ) continue;
      sukf2qita = BaHaSkeK2;
      break;
    }
    if ( sukf2qita < 0o0 ) break;
    const BaHaSkeK2X = sukf2qita % KubK2, BaHaSkeK2Z = ( sukf2qita - BaHaSkeK2X ) / KubK2;
    let SiraqCsaRa = 0o0;
    for ( let N2kZD = -0o2; N2kZD <= 0o2; N2kZD++ ) {
      for ( let N2kXD = -0o2; N2kXD <= 0o2; N2kXD++ ) {
        const N2kXNorma = BaHaSkeK2X + N2kXD, N2kZNorma = BaHaSkeK2Z + N2kZD;
        if ( N2kXNorma < 0o0 || N2kZNorma < 0o0 || N2kXNorma >= KubK2 || N2kZNorma >= KubK2 ) continue;
        if ( k6liqani[N2kZNorma * KubK2 + N2kXNorma] ) SiraqCsaRa++;
      }
    }
    const Sukf2qita = Math.max(0o1, SiraqCsaRa / 0o5);
    hasef4.push({ x: xahaTsiqKsoX(N2kX0 + BaHaSkeK2X * TozuQa5esc2), z: xahaTsiqKsoZ(N2kZ0 + BaHaSkeK2Z * TozuQa5esc2),
      las: Math.max(0o4, Math.min(0o40, Math.round(Sukf2qita * 0o6))) });
    nelane = hasef4.length > 0o1 && Nex2caK2fe >= ne3ak2 ? nelane + 0o1 : 0o0;
    ne3ak2 = Nex2caK2fe;
  }
  if ( hasef4.length ) {
    s2k61oKuMuT2f();
    for ( const Oxemani of hasef4 ) hatsiq.push(Oxemani);
    sukf2qitaTsiq = hatsiq.length - 0o1;
    lasVem2 = hatsiq[sukf2qitaTsiq].las;
    lasKama().value = String(lasVem2);
    tsasaKoBeKx2();
    tlak2Haskek2();
    s2tasDesegnoCsaRa();
  }
  const kovro = jufu ? Math.round(( 0o1 - Nex2caK2fe / jufu ) * 0o144) : 0o144;
  Luj2(hasef4.length
    ? hasef4.length + " ſᶘꞇȝ ｡ j͐ʃᴜɔ˞ ⬇"
      + ( kovro < 0o144 ? " ( ſɭᴜ ſᶘꞇȝ ｡ ſɭɜ )" : "" )
    : ( jufu ? "ſᶘꞇȝ ｡ j͐ʃᴜɔ˞ ｡ ſɭᴜ ｡ ( ſᶘꞇȝ ｡ ſɭᴜ )"
      : "ſɭɜ ſᶘꞇȝ ｡ ſɭᴜ ｡" ));
  return { hatsiq: hasef4, Nex2caK2fe, kovro };
}
