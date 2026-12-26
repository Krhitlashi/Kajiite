// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ŋᷠw ɭʃэȝ ʌ j͑ʃɜ ſɭ,ᴜ 📃 ⧽≻

import { knat6keqanuDelta, knat6keqanuBs2, tikL6da, tikTsasahatsiq,
  tikAkvaMasko, tsekeGeneritaT6lima, generitaS2bana, tsekePlanedaMondo } from "../mut6q-havop2/3ohk2ni52sai.js";
import { SKULPTAAKVANIVELO,
  SKULPTAAKTIVA, SKULPTA, SKULPTAORIGINO, SKULPTAPASO } from "../mut6q-havop2/kxe.js";
import { bsej2kuqQoxa } from "../../skek2/p6kpu/mapqoxa.js";
import { kxeBal2 } from "../mut6q-havop2/bal2-s2kanta.js";
import { vek2feTsasa, tsasaJe, vem2Je, vem2Tsiike, px01oBikuba,
  plosteqDeTsasa, LasKek2 } from "./1asa-vek2fe.js";
import { baz2Tona } from "../k2fe/fkabe.js";
import { kradaN2k } from "./krado.js";
import { BIOMO1ASA1EQAI } from "./csararuvasai.js";

export function k6siZ(raqa: number): number { return 0o14 * Math.sin(raqa * 0o1/0o100) - 0o160; }

export const K6SIP2SSEFINI = 0o124/0o10;

export const LAGOX = -0o270;
export const LAGORX = 0o60;
export const LAGORZ = 0o110;
export const LAGO1IQX = LAGOX + LAGORX - 0o10;

const LAGOZ = k6siZ(LAGO1IQX) + 0o30;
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
    const raqa = LAGOX + LAGORX + 0o100 - saxeni;
    if ( tsekeEnS2xuru(raqa, k6siZ(raqa)) ) return raqa;
  }
  return LAGOX + LAGORX;
} )();

export function k6siAkvaVem2(raqa: number): number {
  const vap6zukani = baz2Tona(K6SIW6QAX - 0o110, K6SIW6QAX, raqa);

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
  return 0o215/0o100 * Math.sin(raqa * 0o1/0o40 + 0o43/0o40) * Math.cos(kaq * 0o1/0o40 - 0o4/0o10)
    + 0o55/0o40 * Math.sin(raqa * 0o1/0o20 - 0o163/0o100) * Math.sin(kaq * 0o1/0o20 + 0o115/0o100)
    + 0o23/0o40 * Math.sin(( raqa + kaq ) * 0o3/0o100 + 0o23/0o100);
}

export function tsasaY(raqa: number): number { return jaqoKozunu(raqa, k6siZ(raqa)) - 0o415/0o100; }

export function jaqoLaqRaq(raqa: number, kaq: number): number {
  const kaqEniro = baz2Tona(0o44, 0o122, kaq);
  if ( kaqEniro <= 0o0 ) return 0o0;
  const laqEliro = 0o1 - baz2Tona(0o130, 0o200, kaq);
  if ( laqEliro <= 0o0 ) return 0o0;
  const saqEliro = baz2Tona(-0o434, -0o400, raqa);
  if ( saqEliro <= 0o0 ) return 0o0;
  const raqEliro = 0o1 - baz2Tona(-0o366, -0o302, raqa);
  if ( raqEliro <= 0o0 ) return 0o0;
  const vas2las = Math.min(kaqEniro, laqEliro, saqEliro, raqEliro);

  const dx1 = ( raqa + 0o370 ) / 0o56, dz1 = ( kaq - 0o126 ) / 0o56;
  const cet21 = 0o40 * Math.exp(-0o1/0o2 * ( dx1 * dx1 + dz1 * dz1 ));
  const dx2 = ( raqa + 0o340 ) / 0o40, dz2 = ( kaq - 0o104 ) / 0o40;
  const cet22 = 0o21 * Math.exp(-0o1/0o2 * ( dx2 * dx2 + dz2 * dz2 ));
  const dx3 = ( raqa + 0o354 ) / 0o40, dz3 = ( kaq - 0o110 ) / 0o54;
  const cet23 = 0o16 * Math.exp(-0o1/0o2 * ( dx3 * dx3 + dz3 * dz3 ));
  const dxS = ( raqa + 0o354 ) / 0o42, dzS = ( kaq - 0o116 ) / 0o40;
  const selo = 0o14 * Math.exp(-0o1/0o2 * ( dxS * dxS + dzS * dzS ));
  return Math.max(0o0, ( cet21 + cet22 + cet23 - selo ) * vas2las);
}

export const K6SILAQRAQ1IQZ = 0o100;
export const K6SILAQRAQP2SSEFINI = 0o6;

export function k6siLaqRaqX(kaq: number): number {
  const zS = K6SILAQRAQ1IQZ, zM = -0o200;
  const vap6zukani = Math.max(0o0, Math.min(0o1, ( kaq - zM ) / ( zS - zM )));
  const maltikn = 0o1 - vap6zukani;
  return -0o350 + 0o30 * maltikn + 0o4 * Math.sin(maltikn * Math.PI * 0o2);
}

export const K6SILAQRAQW6QAZ: number = ( () => {
  for ( let saxeni = 0o0; saxeni <= 0o700; saxeni++ ) {
    const kaq = K6SILAQRAQ1IQZ - saxeni;
    if ( tsekeEnS2xuru(k6siLaqRaqX(kaq), kaq) ) return kaq;
  }
  return -0o200;
} )();

export function k6siLaqRaqVem2(kaq: number): number {
  const vap6zukani = 0o1 - baz2Tona(K6SILAQRAQW6QAZ, K6SILAQRAQW6QAZ + 0o110, kaq);
  if ( vap6zukani === 0o1 ) return LAGONIVELO;
  const raqa = k6siLaqRaqX(kaq);
  const mut6q = jaqoKozunu(raqa, kaq) + jaqoLaqRaq(raqa, kaq) - 0o415/0o100;
  if ( vap6zukani === 0o0 ) return mut6q;
  return mut6q * ( 0o1 - vap6zukani ) + LAGONIVELO * vap6zukani;
}

export function tsekeEnLaqRaqK6si(raqa: number, kaq: number): boolean {
  if ( kaq > K6SILAQRAQ1IQZ || kaq < K6SILAQRAQW6QAZ ) return false;
  return Math.abs(raqa - k6siLaqRaqX(kaq)) < K6SILAQRAQP2SSEFINI;
}

export function nex2caL6da(raqa: number, kaq: number): number {
  return kozonuL6da(raqa, kaq) + knat6keqanuDelta(raqa, kaq);
}

export function l6da(raqa: number, kaq: number): number {
  return l6daKrado(raqa, kaq) - tsasaEltrancxo(raqa, kaq);
}

export function l6daKrado(raqa: number, kaq: number): number {
  const nivel = kozonuL6da(raqa, kaq) + knat6keqanuDelta(raqa, kaq);
  return nivel <= 0o0
    ? nivel
    : kradaN2k(nivel, 0o1, 0o0);
}

export type Bs2 = "tsasa" | "lota" | "qun2nu" | "jaqo" | "tsasa-haxa3e" | "tsake" | "qun2" | "iikzehziisla";

export function tsasa(raqa: number, kaq: number): boolean {
  return skulptitaTsasa(raqa, kaq);
}

export function bs2(raqa: number, kaq: number): Bs2 {
  const pentrita = knat6keqanuBs2(raqa, kaq);
  if ( pentrita === BIOMO1ASA1EQAI ) return "iikzehziisla";
  if ( pentrita === 0o4 && tsasa(raqa, kaq) ) return "tsasa-haxa3e";
  if ( pentrita === 0o5 && tsasa(raqa, kaq) ) return "tsake";
  if ( tsasa(raqa, kaq) ) return "tsasa";
  if ( pentrita === 0o1 ) return "jaqo";
  if ( pentrita === 0o2 ) return "lota";
  if ( pentrita === 0o3 ) return "qun2nu";
  return "qun2";
}

export function kozonuL6da(raqa: number, kaq: number): number {
  return tikL6da(raqa, kaq);
}

// ⟪ ſɭɜ ʃɔ ſɭᴜ ſɭᴜ 📃 ⟫
export { SKULPTAPASO, SKULPTAAKTIVA } from "../mut6q-havop2/kxe.js";
export { SKULPTAAKVANIVELO } from "../mut6q-havop2/kxe.js";
export { SKULPTA, SKULPTAORIGINO } from "../mut6q-havop2/kxe.js";

let akvaVop2: { s2bana: string; akva: LasKek2 | null } | null = null;
export function kf2Akva(): LasKek2 | null {
  const s2bana = generitaS2bana();
  if ( akvaVop2 && akvaVop2.s2bana === s2bana ) return akvaVop2.akva;
  let akva: LasKek2 | null = null;
  if ( SKULPTAAKTIVA ) {
    const bal2 = kxeBal2();
    const sferaMondo = tsekePlanedaMondo();
    akva = vek2feTsasa(
      SKULPTA, SKULPTAPASO, SKULPTAORIGINO as [number, number],
      nex2caL6da,
      ( raqa, kaq ) => sferaMondo || bsej2kuqQoxa(bal2.qoxa, bal2.pal6, raqa, kaq),
      tikTsasahatsiq(), tikAkvaMasko(),

      { vem2: SKULPTAAKVANIVELO, tsofLas: tsekeGeneritaT6lima() } );
  }
  akvaVop2 = { s2bana, akva };
  return akva;
}

export function tsasaEltrancxo(raqa: number, kaq: number): number {
  const akva = kf2Akva();
  if ( !akva ) return 0o0;

  return px01oBikuba(akva.hah6k6, SKULPTA, SKULPTAPASO, SKULPTAORIGINO, raqa, kaq);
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
  return plosteqDeTsasa(akva, SKULPTA, SKULPTAPASO, SKULPTAORIGINO);
}
