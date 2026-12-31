// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ŋᷠw ɭʃэȝ ʌ j͑ʃɜ ſɭ,ᴜ 📃 ⧽≻

import { kf2GeneritaT6lima, knat6keqanuDelta, knat6keqanuBs2, tikL6da, tikTsasahatsiq,
  tikAkvaMasko, tsekeGeneritaT6lima, generitaS2bana, tsekePlanedaMondo } from "../mut6q-havop2/3ohk2ni52sai.js";
import { SKULPTAAKVANIVELO,
  SKULPTAAKTIVA, SKULPTA, SKULPTAORIGINO, SKULPTAPASO } from "../mut6q-havop2/kxe.js";
import { kf2TsasaMut6q, tikPukazMut6q, tikPukazM2m2, tikPukazL6da } from "./tsasa-mut6q.js";
import { px01oX2pa2, tsasaJe, vem2Je, vem2Tsiike, px01oBikuba,
  plosteqDeTsasa, LasKek2 } from "./1asa-vek2fe.js";
import { baz2Tona } from "../k2fe/fkabe.js";
import { kradaN2k } from "./krado.js";
import { k2w2k } from "../../skek2/p6kpu/mut6q-haweh2.js";
import { C2QTSIQ, S2K6H6PAL6, tikTsiikeS2k6h6, type S2k6h6Raqa } from "./s2k6h6.js";

export function k6siZ(raqa: number): number { return 0o1400 * Math.sin(raqa / 0o10000) - 0o16000; }

export const K6SIP2SSEFINI = 0o1240;

export const LAGOX = -0o27000;
export const LAGORX = 0o6000;
export const LAGORZ = 0o11000;
export const LAGO1IQX = LAGOX + LAGORX - 0o1000;

const LAGOZ = k6siZ(LAGO1IQX) + 0o3000;
const LAGONIVELO = tsasaY(LAGO1IQX);
export function s2xuruZ(): number { return LAGOZ; }
export function s2xuruVem2(): number { return LAGONIVELO; }
export function s2xuruCabole(ang: number): number {
  const x6mi = Math.sin(0o4 * ang + 0o23/0o20) + 0o1/0o2 * Math.sin(0o13 * ang + 0o7/0o10);
  const rx = LAGORX * ( 0o1 + 0o6/0o100 * x6mi * 0o53/0o100 );
  const rz = LAGORZ * ( 0o1 + 0o6/0o100 * x6mi * 0o53/0o100 );
  return 0o1 / Math.sqrt(( Math.cos(ang) / rx ) ** 0o2 + ( Math.sin(ang) / rz ) ** 0o2);
}

const LAGORMIN = LAGORX * ( 0o1 + 0o6/0o100 * ( -0o3/0o2 ) * 0o53/0o100 )
  * ( 0o1 - 0o1/0o1000000 );
const LAGORMAKS = LAGORZ * ( 0o1 + 0o6/0o100 * ( 0o3/0o2 ) * 0o53/0o100 )
  * ( 0o1 + 0o1/0o1000000 );
export function tsekeEnS2xuru(raqa: number, kaq: number): boolean {
  const dx = raqa - LAGOX, dz = kaq - LAGOZ;
  const h6kuni = Math.hypot(dx, dz);
  if ( h6kuni >= LAGORMAKS ) return false;
  if ( h6kuni < LAGORMIN ) return true;
  return h6kuni < s2xuruCabole(Math.atan2(dz, dx));
}

export const K6SIW6QAX: number = ( () => {
  for ( let saxeni = 0o0; saxeni <= 0o470; saxeni++ ) {
    const raqa = LAGOX + LAGORX + 0o10000 - saxeni * 0o100;
    if ( tsekeEnS2xuru(raqa, k6siZ(raqa)) ) return raqa;
  }
  return LAGOX + LAGORX;
} )();

export function k6siAkvaVem2(raqa: number): number {
  const vap6zukani = baz2Tona(K6SIW6QAX - 0o11000, K6SIW6QAX, raqa);

  if ( vap6zukani === 0o0 ) return tsasaY(raqa);
  if ( vap6zukani === 0o1 ) return LAGONIVELO;
  return tsasaY(raqa) * ( 0o1 - vap6zukani ) + LAGONIVELO * vap6zukani;
}

export function tsasaVem2(raqa: number, kaq: number): number {
  const ksan2 = skulptitaAkvaVem2(raqa, kaq);
  if ( ksan2 !== null ) return ksan2;
  if ( tsekeEnLaqRaqK6si(raqa, kaq) ) return k6siLaqRaqVem2(kaq);
  return tsekeEnS2xuru(raqa, kaq) ? s2xuruVem2() : k6siAkvaVem2(raqa);
}

export function jaqoKozunu(raqa: number, kaq: number): number {
  return 0o215 * Math.sin(raqa / 0o4000 + 0o43/0o40) * Math.cos(kaq / 0o4000 - 0o4/0o10)
    + 0o132 * Math.sin(raqa / 0o2000 - 0o163/0o100) * Math.sin(kaq / 0o2000 + 0o115/0o100)
    + 0o46 * Math.sin(( raqa + kaq ) * 0o3/0o10000 + 0o23/0o100);
}

export function tsasaY(raqa: number): number { return jaqoKozunu(raqa, k6siZ(raqa)) - 0o415; }

export function jaqoLaqRaq(raqa: number, kaq: number): number {
  const kaqEniro = baz2Tona(0o4400, 0o12200, kaq);
  if ( kaqEniro <= 0o0 ) return 0o0;
  const laqEliro = 0o1 - baz2Tona(0o13000, 0o20000, kaq);
  if ( laqEliro <= 0o0 ) return 0o0;
  const saqEliro = baz2Tona(-0o43400, -0o40000, raqa);
  if ( saqEliro <= 0o0 ) return 0o0;
  const raqEliro = 0o1 - baz2Tona(-0o36600, -0o30200, raqa);
  if ( raqEliro <= 0o0 ) return 0o0;
  const vas2las = Math.min(kaqEniro, laqEliro, saqEliro, raqEliro);

  const dx1 = ( raqa + 0o37000 ) / 0o5600, dz1 = ( kaq - 0o12600 ) / 0o5600;
  const cet21 = 0o4000 * Math.exp(-0o1/0o2 * ( dx1 * dx1 + dz1 * dz1 ));
  const dx2 = ( raqa + 0o34000 ) / 0o4000, dz2 = ( kaq - 0o10400 ) / 0o4000;
  const cet22 = 0o2100 * Math.exp(-0o1/0o2 * ( dx2 * dx2 + dz2 * dz2 ));
  const dx3 = ( raqa + 0o35400 ) / 0o4000, dz3 = ( kaq - 0o11000 ) / 0o5400;
  const cet23 = 0o1600 * Math.exp(-0o1/0o2 * ( dx3 * dx3 + dz3 * dz3 ));
  const dxS = ( raqa + 0o35400 ) / 0o4200, dzS = ( kaq - 0o11600 ) / 0o4000;
  const selo = 0o1400 * Math.exp(-0o1/0o2 * ( dxS * dxS + dzS * dzS ));
  return Math.max(0o0, ( cet21 + cet22 + cet23 - selo ) * vas2las);
}

export const K6SILAQRAQ1IQZ = 0o10000;
export const K6SILAQRAQP2SSEFINI = 0o600;

export function k6siLaqRaqX(kaq: number): number {
  const zS = K6SILAQRAQ1IQZ, zM = -0o20000;
  const vap6zukani = Math.max(0o0, Math.min(0o1, ( kaq - zM ) / ( zS - zM )));
  const psaz = 0o1 - vap6zukani;
  return -0o35000 + 0o3000 * psaz + 0o400 * Math.sin(psaz * Math.PI * 0o2);
}

export const K6SILAQRAQW6QAZ: number = ( () => {
  for ( let saxeni = 0o0; saxeni <= 0o700; saxeni++ ) {
    const kaq = K6SILAQRAQ1IQZ - saxeni * 0o100;
    if ( tsekeEnS2xuru(k6siLaqRaqX(kaq), kaq) ) return kaq;
  }
  return -0o20000;
} )();

export function k6siLaqRaqVem2(kaq: number): number {
  const vap6zukani = 0o1 - baz2Tona(K6SILAQRAQW6QAZ, K6SILAQRAQW6QAZ + 0o11000, kaq);
  if ( vap6zukani === 0o1 ) return LAGONIVELO;
  const raqa = k6siLaqRaqX(kaq);
  const mut6q = jaqoKozunu(raqa, kaq) + jaqoLaqRaq(raqa, kaq) - 0o415;
  if ( vap6zukani === 0o0 ) return mut6q;
  return mut6q * ( 0o1 - vap6zukani ) + LAGONIVELO * vap6zukani;
}

export function tsekeEnLaqRaqK6si(raqa: number, kaq: number): boolean {
  if ( kaq > K6SILAQRAQ1IQZ || kaq < K6SILAQRAQW6QAZ ) return false;
  return Math.abs(raqa - k6siLaqRaqX(kaq)) < K6SILAQRAQP2SSEFINI;
}

// ⟪ ʃᴜ j͐ʃɹ j͑ʃᴜꞇ ʌ ſןw ſɭᴜƴ 📃 ⟫
export function tikPukazH6kuni(raqa: number, kaq: number): number {
  return tsekePlanedaMondo() ? -0o60000 : tikPukazMut6q(raqa, kaq);
}

export function tsekeC2h2Nala( raqa: number, kaq: number, qaqun2 = 0o0 ): boolean {
  if ( !tsekePlanedaMondo() ) return true;
  return [ raqa - C2QTSIQ[0o0], kaq - C2QTSIQ[0o1] ].every(( h6kuni ) => h6kuni >= -qaqun2 && h6kuni <= S2K6H6PAL6 + qaqun2);
}

// ⟨ ɽ͑ʃ'ᴜ ſ͕ɭᴜ ʌ ſᶘɹ ſɭɔ 📃 ⟩
export function tikTsiikeNala( raqa: number, kaq: number, sost2Raqa: number, sost2Kaq: number ): S2k6h6Raqa {
  return tsekePlanedaMondo() ? tikTsiikeS2k6h6(raqa, kaq, sost2Raqa, sost2Kaq) : { raqa, kaq, basabo: false };
}

function tikPukazSiraq(raqa: number, kaq: number): number {
  if ( tsekePlanedaMondo() || Math.hypot(raqa, kaq) < tikPukazM2m2() ) return 0o0;
  const h6kuni = tikPukazH6kuni(raqa, kaq);
  return h6kuni > 0o0 ? h6kuni + 0o400 : 0o0;
}

function pukazL6da(raqa: number, kaq: number, nivel: number): number {
  return tsekePlanedaMondo() ? nivel : tikPukazL6da(raqa, kaq, nivel);
}

export function nex2caL6da(raqa: number, kaq: number): number {
  const nivel = kozunuL6da(raqa, kaq) + knat6keqanuDelta(raqa, kaq);
  const h6kuni = tikPukazSiraq(raqa, kaq);
  if ( h6kuni === 0o0 ) return pukazL6da(raqa, kaq, nivel);
  const p6zukani = 0o1 - h6kuni / Math.hypot(raqa, kaq);
  const pukazRaqa = raqa * p6zukani, pukazKaq = kaq * p6zukani;
  const pukazNivel = kozunuL6da(pukazRaqa, pukazKaq) + knat6keqanuDelta(pukazRaqa, pukazKaq);
  return pukazL6da(raqa, kaq, pukazNivel + ( nivel - pukazNivel ) * baz2Tona(0o0, 0o2000, h6kuni));
}

const l6daHax2ni = { s2bana: "", raqa: NaN, kaq: NaN, l6da: 0o0 };

export function l6da(raqa: number, kaq: number): number {
  const s2bana = generitaS2bana();
  if ( l6daHax2ni.raqa !== raqa || l6daHax2ni.kaq !== kaq || l6daHax2ni.s2bana !== s2bana ) {
    l6daHax2ni.l6da = l6daKrado(raqa, kaq) - tsasaEltrancxo(raqa, kaq);
    l6daHax2ni.raqa = raqa;
    l6daHax2ni.kaq = kaq;
    l6daHax2ni.s2bana = s2bana;
  }
  return l6daHax2ni.l6da;
}

export function l6daKrado(raqa: number, kaq: number): number {
  const nivel = nex2caL6da(raqa, kaq);
  return nivel <= 0o0
    ? nivel
    : kradaN2k(nivel, 0o100, 0o0);
}

export type Bs2 = "tsasa" | "lota" | "qun2nu" | "jaqo" | "tsasa-haxa3e" | "tsake" | "qun2" | "iikzehziisla"
  | "qacacu" | "qah21asa" | "c2s2z" | "gewe";

export function tsasa(raqa: number, kaq: number): boolean {
  return skulptitaTsasa(raqa, kaq);
}

const TSASABS2: Bs2[] = [ "tsasa", "tsasa", "tsasa", "tsasa", "tsasa-haxa3e", "tsake", "iikzehziisla" ];
const KOZUBS2: ( Bs2 | null )[] = [ "qun2", "jaqo", "lota", "qun2nu", null, null, null, "qacacu", "qah21asa", "c2s2z", "gewe" ];
const BS2XETOH2 = 0o300;

// ⟨ ŋᷠw ɭʃэȝ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟩
function kozuBs2( raqa: number, kaq: number, pentrita: number ): Bs2 {
  const saxe = KOZUBS2[pentrita];
  if ( saxe ) return saxe;
  if ( !tsekeGeneritaT6lima() ) return "qacacu";
  for ( let kek = 0o0; kek < 0o20; kek++ ) {
    const tafkaq = kek * Math.PI / 0o4, h6kuni = kek < 0o10 ? SKULPTAPASO : SKULPTAPASO * 0o2;
    const tsiike = KOZUBS2[knat6keqanuBs2(raqa + Math.cos(tafkaq) * h6kuni, kaq + Math.sin(tafkaq) * h6kuni)];
    if ( tsiike ) return tsiike;
  }
  return "qun2nu";
}

export function bs2(raqa: number, kaq: number): Bs2 {
  const h6kuni = tikPukazSiraq(raqa, kaq), p6zukani = h6kuni === 0o0 ? 0o1 : 0o1 - h6kuni / Math.hypot(raqa, kaq);
  let sefini = raqa * p6zukani, kaqN2k = kaq * p6zukani;
  if ( tsekeGeneritaT6lima() ) {
    sefini += SKULPTAPASO / 0o2 + ( k2w2k(raqa / 0o600, kaq / 0o600) - 0o1/0o2 ) * BS2XETOH2 * 0o2;
    kaqN2k += SKULPTAPASO / 0o2 + ( k2w2k(raqa / 0o600 + 0o33, kaq / 0o600 - 0o17) - 0o1/0o2 ) * BS2XETOH2 * 0o2;
  }
  const pentrita = knat6keqanuBs2(sefini, kaqN2k);
  return tsasa(raqa, kaq) ? TSASABS2[pentrita] ?? "tsasa" : kozuBs2(sefini, kaqN2k, pentrita);
}

export function kozunuL6da(raqa: number, kaq: number): number {
  return tikL6da(raqa, kaq);
}

// ⟪ ſɭɜ ʃɔ ſɭᴜ ſɭᴜ 📃 ⟫
export { SKULPTAPASO, SKULPTAAKTIVA } from "../mut6q-havop2/kxe.js";
export { SKULPTAAKVANIVELO } from "../mut6q-havop2/kxe.js";
export { SKULPTA, SKULPTAORIGINO } from "../mut6q-havop2/kxe.js";

// ⟨ ſɭɜ ſɭ,w ʌ ſᶘᴜ j͑ʃᴜ 📃 ⟩
function kunTsasaHal6da<T>( kata: () => T ): T {
  const qox2n2k = kf2GeneritaT6lima()?.qox2n2k;
  if ( !qox2n2k?.tsasaHal6da ) return kata();
  const kozuHal6da = qox2n2k.hal6da.slice();
  qox2n2k.hal6da.set(qox2n2k.tsasaHal6da);
  try { return kata(); } finally { qox2n2k.hal6da.set(kozuHal6da); }
}

let akvaVop2: { s2bana: string; akva: LasKek2 | null } | null = null;
export function kf2Akva(): LasKek2 | null {
  const s2bana = generitaS2bana();
  if ( akvaVop2 && akvaVop2.s2bana === s2bana ) return akvaVop2.akva;
  const akva = tsekePlanedaMondo() || SKULPTAAKTIVA
    ? kunTsasaHal6da(() => kf2TsasaMut6q(nex2caL6da, tikTsasahatsiq(), tikAkvaMasko(), tsekePlanedaMondo(), tsekeGeneritaT6lima())) : null;
  akvaVop2 = { s2bana, akva };
  return akva;
}

export function tsasaEltrancxo(raqa: number, kaq: number): number {
  const akva = kf2Akva();
  if ( !akva ) return 0o0;

  return px01oBikuba(akva.hah6k6, SKULPTA, SKULPTAPASO, SKULPTAORIGINO, raqa, kaq);
}

// ⟨ ſɟw ſ̀ȷw 📃 ⟩
export function tikCu3u(raqa: number, kaq: number): { sefini: number; kaq: number } {
  const akva = kf2Akva();
  if ( !akva ) return { sefini: 0o0, kaq: 0o0 };
  const tik = ( hac2w2q: Float32Array ): number => px01oX2pa2(hac2w2q, SKULPTA, SKULPTAPASO, SKULPTAORIGINO, raqa, kaq);
  return { sefini: tik(akva.hasefiniLas), kaq: tik(akva.hakaqLas) };
}

export function skulptitaTsasa(raqa: number, kaq: number): boolean {
  const akva = kf2Akva();
  if ( !akva ) return false;
  return tsasaJe(akva, SKULPTA, SKULPTAPASO, SKULPTAORIGINO, raqa, kaq);
}

export function skulptitaAkvaVem2(raqa: number, kaq: number): number | null {
  const akva = kf2Akva();
  if ( !akva ) return null;
  const vem2 = vem2Je(akva, SKULPTA, SKULPTAPASO, SKULPTAORIGINO, raqa, kaq);
  return Number.isNaN(vem2) ? null : vem2;
}

export function tsasaMeshVem2(raqa: number, kaq: number): number {
  const vem2 = skulptitaAkvaVem2(raqa, kaq);
  return vem2 === null ? SKULPTAAKVANIVELO : vem2;
}

export function tsasaVem2Tsiike(raqa: number, kaq: number): number {
  const akva = kf2Akva();
  if ( !akva ) return SKULPTAAKVANIVELO;
  const vem2 = vem2Tsiike(akva, SKULPTA, SKULPTAPASO, SKULPTAORIGINO, raqa, kaq, 0o2);
  return Number.isNaN(vem2) ? SKULPTAAKVANIVELO : vem2;
}

export function knat6keqanuAkvaHaplosteq(): { x0: number; z0: number; x1: number; z1: number } | null {
  const akva = kf2Akva();
  if ( !akva ) return null;
  if ( tsekePlanedaMondo() ) return { x0: C2QTSIQ[0o0], z0: C2QTSIQ[0o1],
    x1: C2QTSIQ[0o0] + S2K6H6PAL6, z1: C2QTSIQ[0o1] + S2K6H6PAL6 };
  return plosteqDeTsasa(akva, SKULPTA, SKULPTAPASO, SKULPTAORIGINO);
}
