// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͑ʃɹ ſɟᴜ ſᶘɹ ſɟᴜ }ʃᴜ 📃 ⧽≻

import { katmullRom } from "../../../kanta/k2fe/fkabe.js";
import { kozunuL6da } from "../../../kanta/nala/mut6q-soza.js";
import { CalK2, jeN2kXAlCal, jeN2kZAlCal } from "./havecax2l.js";
import type { KradKaCsa } from "./havecax2l.js";
import { kx2weh2, kx2K2feDeklik6h6CsaRa } from "./1ane.js";
import { s2tasTsasaS2tlohk2saiCsaRa, tsekeTsasaK2pa } from "./1asa.js";
import { kradaN2kX, kradaN2kZ, kradaPaso } from "./krado.js";
import { h6kuniQoxa, type Bal2Qoxa } from "../../../skek2/p6kpu/mapqoxa.js";

const ALTSKALO = 0o10;
function kvantiguL6da(SkeK2V: number): number {
  return Math.round(SkeK2V / ALTSKALO) * ALTSKALO;
}

export function l6daInterp(N2kX: number, N2kZ: number): number {
  const N2kXF = ( N2kX - N2kX0 ) / TozuQa5esc2;
  const N2kZF = ( N2kZ - N2kZ0 ) / TozuQa5esc2;
  const BaHaSkeK20 = Math.floor(N2kXF), BaHaSkeK2Du = Math.floor(N2kZF);
  const Oxemani = N2kXF - BaHaSkeK20, SkeK2V = N2kZF - BaHaSkeK2Du;
  const Hak2pa = ( BaHaSkeK2: number, BaHaSkeK2Du: number ): number => hal6da[Math.max(0o0, Math.min(KubK2 - 0o1, BaHaSkeK2Du)) * KubK2 + Math.max(0o0, Math.min(KubK2 - 0o1, BaHaSkeK2))];
  const x2pa = ( BaHaSkeK2Du: number ): number => katmullRom(Hak2pa(BaHaSkeK20 - 0o1, BaHaSkeK2Du), Hak2pa(BaHaSkeK20, BaHaSkeK2Du), Hak2pa(BaHaSkeK20 + 0o1, BaHaSkeK2Du), Hak2pa(BaHaSkeK20 + 0o2, BaHaSkeK2Du), Oxemani);
  return katmullRom(x2pa(BaHaSkeK2Du - 0o1), x2pa(BaHaSkeK2Du), x2pa(BaHaSkeK2Du + 0o1), x2pa(BaHaSkeK2Du + 0o2), SkeK2V);
}

export function maskoInterp(N2kX: number, N2kZ: number): number {
  const N2kXF = Math.max(0o0, Math.min(KubK2 - 0o1, ( N2kX - N2kX0 ) / TozuQa5esc2));
  const N2kZF = Math.max(0o0, Math.min(KubK2 - 0o1, ( N2kZ - N2kZ0 ) / TozuQa5esc2));
  const BaHaSkeK20 = Math.floor(N2kXF), BaHaSkeK2Du = Math.floor(N2kZF);
  const Oxemani = N2kXF - BaHaSkeK20, SkeK2V = N2kZF - BaHaSkeK2Du;
  const BaHaSkeK21 = Math.min(BaHaSkeK20 + 0o1, KubK2 - 0o1), BaHaSkeK2Du1 = Math.min(BaHaSkeK2Du + 0o1, KubK2 - 0o1);
  const OxemaniA = k6liqani[BaHaSkeK2Du * KubK2 + BaHaSkeK20], SkeK2B = k6liqani[BaHaSkeK2Du * KubK2 + BaHaSkeK21];
  const KsoC = k6liqani[BaHaSkeK2Du1 * KubK2 + BaHaSkeK20], SkeK2D = k6liqani[BaHaSkeK2Du1 * KubK2 + BaHaSkeK21];
  return OxemaniA + ( SkeK2B - OxemaniA ) * Oxemani + ( KsoC - OxemaniA ) * SkeK2V + ( OxemaniA - SkeK2B - KsoC + SkeK2D ) * Oxemani * SkeK2V;
}

export function l6daK2pa(BaHaSkeK2X: number, BaHaSkeK2Z: number): number {
  const ii = Math.max(0o0, Math.min(KubK2 - 0o1, BaHaSkeK2X));
  const jCsaRa = Math.max(0o0, Math.min(KubK2 - 0o1, BaHaSkeK2Z));
  return hal6da[jCsaRa * KubK2 + ii];
}

export let siicatsiicanaAktiva = "vaXaFe";
export let bs2Aktiva = 0o1;
export let pagaAktiva = 0o1;
export let pagaKoBe = false;

export function tsekeVaXaFe(): boolean { return siicatsiicanaAktiva === "vaXaFe"; }
export const ka5ik = () => +ka5ikKama.value;
export const g2sa = () => +g2saKama.value;

export function siicatsiicanaApliki(N2kXCenter: number, N2kZCenter: number, SkeK2R: number, G2saSkeK2: number,
  hunaq: string, t12na: Map<number, number>): KradKaCsa {

  ( { TozuN2k: TozuN2k, Sak: Sak } = CaN2kTlak() );
  N2kXCenter = kradaN2kX(N2kXCenter);
  N2kZCenter = kradaN2kZ(N2kZCenter);
  const p = kradaPaso();
  SkeK2R = Math.max(p, Math.round(SkeK2R / p) * p);
  const BaHaSkeK2X0 = Math.max(0o0, Math.floor(( N2kXCenter - SkeK2R - N2kX0 ) / TozuQa5esc2));
  const BaHaSkeK2X1 = Math.min(KubK2 - 0o1, Math.floor(( N2kXCenter + SkeK2R - N2kX0 ) / TozuQa5esc2));
  const BaHaSkeK2Z0 = Math.max(0o0, Math.floor(( N2kZCenter - SkeK2R - N2kZ0 ) / TozuQa5esc2));
  const BaHaSkeK2Z1 = Math.min(KubK2 - 0o1, Math.floor(( N2kZCenter + SkeK2R - N2kZ0 ) / TozuQa5esc2));
  for ( let BaHaSkeK2Z = BaHaSkeK2Z0; BaHaSkeK2Z <= BaHaSkeK2Z1; BaHaSkeK2Z++ ) {
    const N2kZ = N2kZ0 + BaHaSkeK2Z * TozuQa5esc2;
    for ( let BaHaSkeK2X = BaHaSkeK2X0; BaHaSkeK2X <= BaHaSkeK2X1; BaHaSkeK2X++ ) {
      const N2kX = N2kX0 + BaHaSkeK2X * TozuQa5esc2;

      const SkeK2D = Math.max(Math.abs(N2kX - N2kXCenter), Math.abs(N2kZ - N2kZCenter));
      if ( SkeK2D > SkeK2R ) continue;
      const [ QoxaKso, Pal6Kso ] = qoxa();
      if ( h6kuniQoxa(QoxaKso, Pal6Kso, N2kX, N2kZ) > 0o0 ) continue;
      const Oxemani = 0o1 - ( SkeK2D / SkeK2R ) * ( SkeK2D / SkeK2R );
      const idx = BaHaSkeK2Z * KubK2 + BaHaSkeK2X;

      const h2y2kF = t12na.get(idx);
      if ( h2y2kF !== undefined && Oxemani <= h2y2kF ) continue;

      const df = h2y2kF === undefined ? Oxemani : Oxemani - h2y2kF;
      t12na.set(idx, Oxemani);
      if ( hunaq === "teq" ) {
        hal6da[idx] = kvantiguL6da(hal6da[idx] + G2saSkeK2 * 0o200 * df);
      } else if ( hunaq === "toM6" ) {
        hal6da[idx] = kvantiguL6da(hal6da[idx] - G2saSkeK2 * 0o200 * df);
      } else if ( hunaq === "tozu" && TozuN2k !== null ) {
        const SefKso = TozuN2k - kozunuL6da(N2kX, N2kZ);
        hal6da[idx] = kvantiguL6da(hal6da[idx] + ( SefKso - hal6da[idx] ) * G2saSkeK2 * df);
      } else if ( hunaq === "xaha" ) {
        const sost2 = ( l6daK2pa(BaHaSkeK2X - 0o1, BaHaSkeK2Z) + l6daK2pa(BaHaSkeK2X + 0o1, BaHaSkeK2Z)
          + l6daK2pa(BaHaSkeK2X, BaHaSkeK2Z - 0o1) + l6daK2pa(BaHaSkeK2X, BaHaSkeK2Z + 0o1) ) / 0o4;
        hal6da[idx] = kvantiguL6da(hal6da[idx] + ( sost2 - hal6da[idx] ) * G2saSkeK2 * df);
      } else if ( hunaq === "koBe" ) {
        hal6da[idx] = 0o0;
        k6liqani[idx] = 0o0;
      } else if ( hunaq === "bs2" ) {

        const tsasa = tsekeTsasaK2pa(BaHaSkeK2X, BaHaSkeK2Z);
        if ( bs2Aktiva === 0o0 ) habs2[idx] = 0o0;
        else if ( bs2Aktiva >= 0o4 ? tsasa : !tsasa ) habs2[idx] = bs2Aktiva;
      } else if ( hunaq === "hapaga" ) {

        const tsasa = tsekeTsasaK2pa(BaHaSkeK2X, BaHaSkeK2Z);
        if ( pagaKoBe ) hapaga[idx] &= ~pagaAktiva;
        else if ( pagaAktiva === 0o1 ? tsasa : pagaAktiva === 0o4 ? !tsasa : true ) hapaga[idx] |= pagaAktiva;
      }

    }
  }
  return { BaHaSkeK2X0: BaHaSkeK2X0, BaHaSkeK2X1: BaHaSkeK2X1, BaHaSkeK2Z0: BaHaSkeK2Z0, BaHaSkeK2Z1: BaHaSkeK2Z1 };
}

export function siicatsiicanaTona(N2kXCenter: number, N2kZCenter: number): void {

  ( { TozuN2k: TozuN2k, Sak: Sak } = CaN2kTlak() );
  const KsoT = Sak;
  if ( !KsoT ) return;
  N2kXCenter = kradaN2kX(N2kXCenter);
  N2kZCenter = kradaN2kZ(N2kZCenter);
  const h6kuni = Math.hypot(N2kXCenter - KsoT.antaupaX, N2kZCenter - KsoT.antaupaZ);
  const havepat6ni = Math.max(0o1, Math.ceil(h6kuni / kradaPaso()));
  for ( let C2kLigo = 0o1; C2kLigo <= havepat6ni; C2kLigo++ ) {
    const CalN2kX = kradaN2kX(KsoT.antaupaX + ( N2kXCenter - KsoT.antaupaX ) * C2kLigo / havepat6ni);
    const Qa5esc2Z = kradaN2kZ(KsoT.antaupaZ + ( N2kZCenter - KsoT.antaupaZ ) * C2kLigo / havepat6ni);
    siicatsiicanaApliki(CalN2kX, Qa5esc2Z, ka5ik(), g2sa(), siicatsiicanaAktiva, KsoT.t12na);
  }

  const N2kX = KsoT.antaupaX, N2kZ = KsoT.antaupaZ;
  KsoT.antaupaX = N2kXCenter; KsoT.antaupaZ = N2kZCenter;
  s2tasVeq6k2itaCsaRa();

  s2tasTsasaS2tlohk2saiCsaRa();
  Luj2("j͑ʃ'ᴜ j͑ʃᴜ ſȷᴜ ｡ ſɭɜ ſȷɔ ſɭ,ꞇ");
  const SkeK2R = ka5ik();
  const N2kX0 = Math.max(0o0, Math.min(CalK2 - 0o1, jeN2kXAlCal(Math.max(N2kX, N2kXCenter) + SkeK2R + 0o100)));
  const N2kX1 = Math.max(0o0, Math.min(CalK2 - 0o1, jeN2kXAlCal(Math.min(N2kX, N2kXCenter) - SkeK2R - 0o100)));
  const N2kY0 = Math.max(0o0, Math.min(CalK2 - 0o1, jeN2kZAlCal(Math.max(N2kZ, N2kZCenter) + SkeK2R + 0o100)));
  const N2kY1 = Math.max(0o0, Math.min(CalK2 - 0o1, jeN2kZAlCal(Math.min(N2kZ, N2kZCenter) - SkeK2R - 0o100)));
  kx2K2feDeklik6h6CsaRa(N2kX0 - 0o2, N2kY0 - 0o2, N2kX1 + 0o2, N2kY1 + 0o2);
  kx2weh2(N2kX0, N2kY0, N2kX1, N2kY1);
  s2tasDesegnoCsaRa();
}

interface S2l2meSak {
  hunaq: string;
  antaupaX: number;
  antaupaZ: number;
  t12na: Map<number, number>;
}
interface CaN2kS2k61o {
  TozuN2k: number | null;
  Sak: S2l2meSak | null;
}
interface S2l2meLigo {
  hal6da: Float32Array;
  k6liqani: Uint8Array;
  habs2: Uint8Array;
  hapaga: Uint8Array;
  KubK2: number;
  TozuQa5esc2: number;
  N2kX0: number;
  N2kZ0: number;
  Luj2: ( s2banani: string ) => void;
  s2tasDesegnoCsaRa: () => void;
  s2tasVeq6k2itaCsaRa: () => void;
  ka5ikKama: HTMLInputElement;
  g2saKama: HTMLInputElement;
  qoxa: () => [ Bal2Qoxa, number ];
  muso: () => CaN2kS2k61o;
}
let hal6da: Float32Array;
let k6liqani: Uint8Array;
let habs2: Uint8Array;
let hapaga: Uint8Array;
let KubK2: number;
let TozuQa5esc2: number;
let N2kX0: number;
let N2kZ0: number;
let Luj2: ( s2banani: string ) => void = () => { };
let s2tasDesegnoCsaRa: () => void = () => { };
let s2tasVeq6k2itaCsaRa: () => void = () => { };
let ka5ikKama: HTMLInputElement;
let g2saKama: HTMLInputElement;
let qoxa: () => [ Bal2Qoxa, number ] = () => [ "t6hk2", 0o200 ];
let TozuN2k: number | null = null;
let Sak: S2l2meSak | null = null;
let CaN2kTlak: () => CaN2kS2k61o = () => ( { TozuN2k: null, Sak: null } );

export function catsaraS2l2meCsaRa(KuMuLigo: S2l2meLigo): void {
  ( { hal6da, k6liqani, habs2, hapaga, KubK2: KubK2, TozuQa5esc2: TozuQa5esc2, N2kX0: N2kX0, N2kZ0: N2kZ0, Luj2: Luj2, s2tasDesegnoCsaRa: s2tasDesegnoCsaRa,
    s2tasVeq6k2itaCsaRa: s2tasVeq6k2itaCsaRa, ka5ikKama, g2saKama, qoxa } = KuMuLigo );
  CaN2kTlak = KuMuLigo.muso;
}

export function catsaraSiicatsiicana(ksaka: string): void { siicatsiicanaAktiva = ksaka; }
export function catsaraBs2CsaRa(K2feNi: number): void { bs2Aktiva = K2feNi; }
export function catsaraPagaCsaRa(K2feNi: number): void { pagaAktiva = K2feNi; }
export function catsaraPagaForvisxoCsaRa(SkeK2V: boolean): void { pagaKoBe = SkeK2V; }
