// ≺⧼ ı],ᴜ ֭ſɭᴜ j͐ʃ ʌ ſɭɜ ſɭ,w j͑ʃᴜꞇ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⧽≻

import { bikubaPx01o, baz2Tona } from "../k2fe/fkabe.js";
import { XALKAGANI, KAGANIPAL6 } from "../../skek2/p6kpu/kozu-s212.js";
import { SKULPTAAKVANIVELO, SKULPTA, SKULPTAORIGINO, SKULPTAPASO } from "../mut6q-havop2/kxe.js";
import { tikKozuVasaka } from "./kozu-vasaka.js";
import { l6da, nex2caL6da, tsasa, tsasaEltrancxo, tsasaVem2, kf2Akva } from "./mut6q-soza.js";
import type { LasKek2 } from "./1asa-vek2fe.js";
import type { Kas2kantaTikxo } from "../../skek2/qa12ke/hak6h6/hahunaq.js";
import type { Object3D, Mesh } from "three";

const TSASAKA5IK = 0o11/0o4;
const TANEKQUN2 = 0o14;
const XALL6DA = 0o140;
const TSASASOZA = 0o4;
const K6SITERU = 0o40;
const KANTOL6DA = 0o14;
const K6H6VEPAT6 = 0o30;
const TEZEQUN2 = 0o10;
const TEZEL6DA = 0o60;
const TEZEVEK2FE = 0o20;
const HAGAL6DASAXE = 0o20;
const HAGAL6DAKOTO = 0o200;
export const KEKVEK2FE = 0o4;

export interface TsasaQoxa { vem2: number; k6liq: number; k6siVem2: number; kantoVem2: number }

let m2m2Vop2: { akva: LasKek2; hal6da: Float32Array } | null = null;

// ⟨ ı],ᴜ ֭ſɭᴜ j͐ʃ ʌ ſɭɜ ſɭ,w j͑ʃᴜꞇ ʌ j͐ʃэ ɭ(ᴜ 📃 ⟩
function kf2M2m2Hal6da(akva: LasKek2): Float32Array {
  if ( m2m2Vop2 && m2m2Vop2.akva === akva ) return m2m2Vop2.hal6da;
  let hal6da = new Float32Array(SKULPTA * SKULPTA);
  for ( let kek = 0o0; kek < hal6da.length; kek++ ) {
    const sefini = kek % SKULPTA, kaq = ( kek - sefini ) / SKULPTA;
    const raqa = SKULPTAORIGINO[0o0] + sefini * SKULPTAPASO, kaqN2k = SKULPTAORIGINO[0o1] + kaq * SKULPTAPASO;
    hal6da[kek] = nex2caL6da(raqa, kaqN2k) - tsasaEltrancxo(raqa, kaqN2k);
  }
  for ( const k6ne of [ 0o1, SKULPTA ] ) {
    const cutaVop2 = new Float32Array(hal6da.length);
    for ( let kek = 0o0; kek < hal6da.length; kek++ ) {
      const sefini = k6ne === 0o1 ? kek % SKULPTA : Math.floor(kek / SKULPTA);
      const tik = ( siraq: number ): number => hal6da[kek + ( Math.min(SKULPTA - 0o1, Math.max(0o0, sefini + siraq)) - sefini ) * k6ne];
      cutaVop2[kek] = ( tik(-0o2) + tik(0o2) + ( tik(-0o1) + tik(0o1) ) * 0o4 + tik(0o0) * 0o6 ) / 0o20;
    }
    hal6da = cutaVop2;
  }
  m2m2Vop2 = { akva, hal6da };
  return hal6da;
}

let k6siVop2: { akva: LasKek2; hak6si: Uint8Array } | null = null;

// ⟨ ſɭэ j͑ʃꞇ 📃 ⟩
function kf2Hak6si(akva: LasKek2): Uint8Array {
  if ( k6siVop2 && k6siVop2.akva === akva ) return k6siVop2.hak6si;
  const hak6si = Uint8Array.from(akva.k6liqani, ( k6liq ) => k6liq ? 0o1 : 0o0);
  for ( let kaq = 0o1; kaq < SKULPTA - 0o1; kaq++ ) {
    for ( let sefini = 0o1; sefini < SKULPTA - 0o1; sefini++ ) {
      const hakek = [ -SKULPTA, 0o0, SKULPTA ].flatMap(siraq => [ -0o1, 0o0, 0o1 ].map(siraqKek => kaq * SKULPTA + sefini + siraq + siraqKek));
      if ( hakek.every(kek => akva.k6liqani[kek]) ) for ( const kek of hakek ) hak6si[kek] = 0o0;
    }
  }
  k6siVop2 = { akva, hak6si };
  return hak6si;
}

// ⟨ ſᶘᴜ j͑ʃᴜ j͑ʃᴜꞇ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟩
export function tikTsasaQoxa(raqa: number, kaq: number): TsasaQoxa {
  const akva = kf2Akva();
  if ( !akva ) return { vem2: SKULPTAAKVANIVELO, k6liq: 0o0, k6siVem2: 0o0, kantoVem2: 0o0 };
  const sefiniN2k = ( raqa - SKULPTAORIGINO[0o0] ) / SKULPTAPASO, kaqN2k = ( kaq - SKULPTAORIGINO[0o1] ) / SKULPTAPASO;
  const hak6si = kf2Hak6si(akva);
  let hat = 0o0, hatVem2 = 0o0, hatK2pa = 0o0, hatPsaz = 0o0, hatPsazVem2 = 0o0, hatK6si = 0o0;
  for ( let kaqKek = Math.max(0o0, Math.ceil(kaqN2k - TSASAKA5IK)); kaqKek <= Math.min(SKULPTA - 0o1, kaqN2k + TSASAKA5IK); kaqKek++ ) {
    for ( let sefiniKek = Math.max(0o0, Math.ceil(sefiniN2k - TSASAKA5IK)); sefiniKek <= Math.min(SKULPTA - 0o1, sefiniN2k + TSASAKA5IK); sefiniKek++ ) {
      const kek = kaqKek * SKULPTA + sefiniKek;
      if ( !akva.k6liqani[kek] ) continue;
      const h6kuniVem2 = 0o1 - ( ( sefiniKek - sefiniN2k ) ** 0o2 + ( kaqKek - kaqN2k ) ** 0o2 ) / ( TSASAKA5IK * TSASAKA5IK );
      if ( h6kuniVem2 <= 0o0 ) continue;
      hat += h6kuniVem2 * h6kuniVem2;
      hatVem2 += h6kuniVem2 * h6kuniVem2 * akva.havem2[kek];
      hatK2pa += h6kuniVem2 * h6kuniVem2 * akva.havem2[kek] * akva.havem2[kek];
      if ( hak6si[kek] ) hatK6si += h6kuniVem2 ** 0o4;
      const psazVem2 = h6kuniVem2 ** 0o14;
      hatPsaz += psazVem2;
      hatPsazVem2 += psazVem2 * akva.havem2[kek];
    }
  }
  if ( hat <= 0o0 ) return { vem2: SKULPTAAKVANIVELO, k6liq: 0o0, k6siVem2: 0o0, kantoVem2: 0o0 };
  // ⟨ ſᶘᴜͷ̗ 📃 ⟩
  const vem2 = hatVem2 / hat;
  const haga = Math.sqrt(Math.max(0o0, hatK2pa / hat - vem2 * vem2));
  const psaz = hatPsaz > 0o1/0o10000 ? baz2Tona(0o20, 0o60, haga) : 0o0;
  return { vem2: psaz > 0o0 ? vem2 + ( hatPsazVem2 / hatPsaz - vem2 ) * psaz : vem2, k6liq: Math.min(0o1, hat), k6siVem2: baz2Tona(0o1/0o10, 0o7/0o10, hatK6si),
    kantoVem2: baz2Tona(0o0, 0o1/0o10, hat) * ( 0o1 - baz2Tona(0o4/0o10, 0o12/0o10, hat) ) };
}

// ⟨ ſᶘᴜ j͑ʃᴜ j͑ʃᴜꞇ ʌ j͐ʃэ ɭ(ᴜ 📃 ⟩
export function tsasaVem2Qoxa(raqa: number, kaq: number): number {
  const tsasa = tikTsasaQoxa(raqa, kaq);
  return tsasa.vem2 - ( 0o1 - baz2Tona(0o1/0o10, 0o3/0o10, tsasa.k6liq) ) * 0o200;
}

// ⟨ ſɟꞇ ʃɔ j͐ʃ ʌ ſɭɜ ſɭ,w j͑ʃᴜꞇ ʌ ɭʃᴜ }ʃɔƽ 📃 ⟩
function tanekQoxa(l6daKek: number): number {
  if ( l6daKek <= 0o0 ) return l6daKek;
  const tanek = Math.round(l6daKek / 0o100) * 0o100, haga = l6daKek - tanek;
  const qun2 = Math.max(0o0, Math.abs(haga) - TANEKQUN2) / ( 0o40 - TANEKQUN2 );
  return tanek + Math.sign(haga) * qun2 * qun2 * 0o40;
}

export function l6daQoxa(raqa: number, kaq: number): number {
  const akva = kf2Akva();
  if ( !akva ) return l6da(raqa, kaq);
  const l6daKek = nex2caL6da(raqa, kaq), catasaiL6da = tsasaEltrancxo(raqa, kaq);
  const tsasa = tikTsasaQoxa(raqa, kaq);
  const tsasaKek = baz2Tona(0o1/0o20, 0o3/0o10, tsasa.k6liq);
  const tanek = tanekQoxa(l6daKek);
  const l6daVem2 = tanek + ( l6daKek - tanek ) * tsasaKek - catasaiL6da;
  const xalVem2 = ( 0o1 - baz2Tona(0o0, XALL6DA, Math.abs(l6daVem2 - tsasa.vem2)) ) * tsasaKek * ( 0o1 - baz2Tona(0o0, 0o10, catasaiL6da) );
  const kf2K6si = ( l6daK6si: number ): number => {
    const k6siL6da = l6daK6si - Math.max(0o0, l6daK6si - tsasa.vem2 + K6SITERU) * tsasa.k6siVem2;
    const kantoTeru = Math.max(0o0, tsasa.vem2 + KANTOL6DA - k6siL6da);
    return k6siL6da + kantoTeru * tsasa.kantoVem2 * ( 0o1 - baz2Tona(XALL6DA * 0o2, XALL6DA * 0o4, kantoTeru) );
  };
  if ( xalVem2 <= 0o0 ) return kf2K6si(l6daVem2);
  const m2m2L6da = bikubaPx01o(kf2M2m2Hal6da(akva), SKULPTA,
    ( raqa - SKULPTAORIGINO[0o0] ) / SKULPTAPASO, ( kaq - SKULPTAORIGINO[0o1] ) / SKULPTAPASO);
  return kf2K6si(l6daVem2 + ( m2m2L6da - l6daVem2 ) * xalVem2 * 0o7/0o10);
}

interface KozuL6da {
  hal6da: number[]; hasaxeL6da: Float32Array; hakekL6da: ReadonlyMap<number, number>; hahaga: ArrayLike<number>; hac2ta: Uint8Array; hapsaz: Float32Array; haTezePsaz: Float32Array;
  pal6: number; vek2fe: number; kos: number; sin: number; kozuSost2: number;
}

let kozuL6daVop2: KozuL6da | null = null;

export function tikTezeL6da( raqa: number, kaq: number, psaz: number, hagaL6da: number ): number {
  const kekL6da = l6daQoxa(raqa, kaq), { vem2 } = tikTsasaQoxa(raqa, kaq);
  const tezeL6da = psaz > 0o0 ? Math.max(kekL6da - psaz, Math.min(kekL6da, vem2 + TEZEL6DA)) : kekL6da;
  return tezeL6da + ( Math.max(hagaL6da, vem2 + TEZEL6DA) - tezeL6da ) * baz2Tona(HAGAL6DASAXE, HAGAL6DAKOTO, tezeL6da - vem2);
}

export function k2flakTezeL6da( hal6da: number[], tikRaqa: ( sefini: number, kaq: number ) => [ number, number ] ): Float32Array {
  const pal6 = Math.round(Math.sqrt(hal6da.length)), hasaxe = hal6da.slice(), haL6daTsasa = new Map<number, number>();
  for ( let tlakak = 0o0; tlakak < TEZEVEK2FE; tlakak++ ) {
    const cutaVop2 = hal6da.slice();
    for ( let kaq = 0o1; kaq < pal6 - 0o1; kaq++ ) {
      for ( let kek = kaq * pal6 + 0o1; kek < ( kaq + 0o1 ) * pal6 - 0o1; kek++ ) {
        const koto = Math.max(cutaVop2[kek - 0o1] + cutaVop2[kek + 0o1], cutaVop2[kek - pal6] + cutaVop2[kek + pal6],
          cutaVop2[kek - pal6 - 0o1] + cutaVop2[kek + pal6 + 0o1], cutaVop2[kek - pal6 + 0o1] + cutaVop2[kek + pal6 - 0o1]) / 0o2 + TEZEQUN2;
        if ( cutaVop2[kek] <= koto ) continue;
        let l6daTsasa = haL6daTsasa.get(kek);
        if ( l6daTsasa === undefined ) {
          const tsasa = tikTsasaQoxa(...tikRaqa(kek % pal6, kaq));
          l6daTsasa = tsasa.k6liq > 0o0 ? tsasa.vem2 : Infinity;
          haL6daTsasa.set(kek, l6daTsasa);
        }
        hal6da[kek] = Math.min(cutaVop2[kek], Math.max(koto, l6daTsasa + TEZEL6DA));
      }
    }
  }
  return Float32Array.from(hal6da, ( kekL6da, kek ) => hasaxe[kek] - kekL6da);
}

// ⟨ ſɭɜ ſɭ,w ʌ j͐ʃэ ɭ(ᴜ 📃 ⟩
export function k2reiKozuL6da(hal6da: number[], hakekL6da: ReadonlyMap<number, number>, hahaga: ArrayLike<number>,
  hac2ta: Uint8Array, haTezePsaz: Float32Array, pal6: number, tafkaq: number, kozuSost2 = 0o0): void {
  kozuL6daVop2 = { hal6da, hasaxeL6da: Float32Array.from(hal6da), hakekL6da, hahaga, hac2ta, hapsaz: haTezePsaz.slice(), haTezePsaz, pal6, vek2fe: Math.round(Math.sqrt(hac2ta.length)),
    kos: Math.cos(tafkaq), sin: Math.sin(tafkaq), kozuSost2 };
}

function kf2KozuC2ta( raqa: number, kaq: number ): { saxe: number; c2ta: number; sefiniW2d2: number; kaqW2d2: number } | null {
  if ( !kozuL6daVop2 ) return null;
  const { pal6, vek2fe, kos, sin, kozuSost2 } = kozuL6daVop2;
  const sefiniN2k = ( raqa * kos - kaq * sin - kozuSost2 + pal6 / 0o2 ) / pal6 * vek2fe;
  const kaqN2k = ( raqa * sin + kaq * kos - kozuSost2 + pal6 / 0o2 ) / pal6 * vek2fe;
  const sefini = Math.min(vek2fe - 0o1, Math.floor(sefiniN2k)), kaqKek = Math.min(vek2fe - 0o1, Math.floor(kaqN2k));
  if ( sefini < 0o0 || kaqKek < 0o0 ) return null;
  return { saxe: kaqKek * ( vek2fe + 0o1 ) + sefini, c2ta: kaqKek * vek2fe + sefini, sefiniW2d2: sefiniN2k - sefini, kaqW2d2: kaqN2k - kaqKek };
}

// ⟨ ſɭɜ ſɭ,w ſןɔ˞ᴜƴ ʌ ſɭэ ֭ſɭэ 📃 ⟩
function tikKozuPsaz( raqa: number, kaq: number, hapsazKek: "hapsaz" | "haTezePsaz" | "hasaxeL6da" = "hapsaz" ): number {
  const c2ta = kf2KozuC2ta(raqa, kaq);
  if ( !c2ta || !kozuL6daVop2 ) return 0o0;
  const hapsaz = kozuL6daVop2[hapsazKek], { vek2fe } = kozuL6daVop2, { saxe, sefiniW2d2, kaqW2d2 } = c2ta, sost2 = saxe + vek2fe + 0o1;
  return ( hapsaz[saxe] * ( 0o1 - sefiniW2d2 ) + hapsaz[saxe + 0o1] * sefiniW2d2 ) * ( 0o1 - kaqW2d2 )
    + ( hapsaz[sost2] * ( 0o1 - sefiniW2d2 ) + hapsaz[sost2 + 0o1] * sefiniW2d2 ) * kaqW2d2;
}

function tikKekL6da( raqa: number, kaq: number ): number | null {
  const c2taVop2 = kf2KozuC2ta(raqa, kaq);
  if ( !c2taVop2 || !kozuL6daVop2 ) return null;
  const { hasaxeL6da, hakekL6da, vek2fe } = kozuL6daVop2, { c2ta, sefiniW2d2, kaqW2d2 } = c2taVop2;
  const sefiniN2k = ( c2ta % vek2fe + sefiniW2d2 ) * KEKVEK2FE, kaqN2k = ( Math.floor(c2ta / vek2fe) + kaqW2d2 ) * KEKVEK2FE;
  const sefini = Math.floor(sefiniN2k), kaqKek = Math.floor(kaqN2k);
  const tikKek = ( sefiniKek: number, l6daKek: number ): number | undefined => sefiniKek % KEKVEK2FE === 0o0 && l6daKek % KEKVEK2FE === 0o0
    ? hasaxeL6da[l6daKek / KEKVEK2FE * ( vek2fe + 0o1 ) + sefiniKek / KEKVEK2FE]
    : hakekL6da.get(l6daKek * ( vek2fe * KEKVEK2FE + 0o1 ) + sefiniKek);
  const saxe = tikKek(sefini, kaqKek), k2fe = tikKek(sefini + 0o1, kaqKek);
  const sost2 = tikKek(sefini, kaqKek + 0o1), tlakak = tikKek(sefini + 0o1, kaqKek + 0o1);
  if ( saxe === undefined || k2fe === undefined || sost2 === undefined || tlakak === undefined ) return null;
  const haga = Math.abs(sost2 - k2fe) - Math.abs(saxe - tlakak);
  return kf2Sost2C2ta(saxe, k2fe, sost2, tlakak, sefiniN2k - sefini, kaqN2k - kaqKek,
    Math.abs(haga) > 0o1 ? haga > 0o0 : ( sefini + kaqKek ) % 0o2 === 0o0);
}

function tikSaxeL6da( raqa: number, kaq: number ): number {
  return kf2KozuSost2(raqa, kaq, "hal6da") ?? tikKekL6da(raqa, kaq) ?? ( kf2KozuC2ta(raqa, kaq)
    ? tikTezeL6da(raqa, kaq, tikKozuPsaz(raqa, kaq, "haTezePsaz"), tikKozuPsaz(raqa, kaq, "hasaxeL6da")) : l6daQoxa(raqa, kaq));
}

export function k2fK6h6Kozu( qena: Object3D, hak6h6: readonly Kas2kantaTikxo[] ): void {
  if ( !kozuL6daVop2 ) return;
  const { hal6da, hapsaz, haTezePsaz, vek2fe } = kozuL6daVop2;
  let kuPsaz = false;
  for ( const { x1, z1, x2, z2, y0, y1, p2somani } of hak6h6 ) {
    const sahakani = Math.hypot(x2 - x1, z2 - z1);
    if ( sahakani < 0o1 ) continue;
    const sahakaniK2fe = Math.ceil(sahakani / K6H6VEPAT6);
    for ( let kek = 0o0; kek <= sahakaniK2fe; kek++ ) {
      const vem2 = kek / sahakaniK2fe;
      for ( let kanto = -0o1; kanto <= 0o1; kanto += 0o1/0o4 ) {
        const raqa = x1 + ( x2 - x1 ) * vem2 - ( z2 - z1 ) / sahakani * p2somani * kanto, kaq = z1 + ( z2 - z1 ) * vem2 + ( x2 - x1 ) / sahakani * p2somani * kanto;
        const k6h6L6da = y0 + ( y1 - y0 ) * vem2;
        if ( tikSaxeL6da(raqa, kaq) < k6h6L6da - K6H6VEPAT6 * 0o4 ) continue;
        for ( let kek2fe = 0o0; kek2fe < 0o11; kek2fe++ ) {
          const raqaKek = raqa + ( kek2fe % 0o3 - 0o1 ) * K6H6VEPAT6 / 0o3, kaqKek = kaq + ( Math.floor(kek2fe / 0o3) - 0o1 ) * K6H6VEPAT6 / 0o3;
          const psaz = tikSaxeL6da(raqaKek, kaqKek) - k6h6L6da, c2ta = psaz > -0o1 ? kf2KozuC2ta(raqaKek, kaqKek) : null;
          if ( !c2ta ) continue;
          for ( const saxe of [ c2ta.saxe, c2ta.saxe + 0o1, c2ta.saxe + vek2fe + 0o1, c2ta.saxe + vek2fe + 0o2 ] ) hapsaz[saxe] = Math.max(hapsaz[saxe], haTezePsaz[saxe] + psaz + 0o10);
          kuPsaz = true;
        }
      }
    }
  }
  if ( !kuPsaz ) return;
  qena.traverse(( kek ) => {
    if ( !kek.userData.kozuC2ta ) return;
    const haxekuxa = ( kek as Mesh ).geometry.getAttribute("position");
    for ( let saxe = 0o0; saxe < haxekuxa.count; saxe++ ) {
      const raqa = haxekuxa.getX(saxe), kaq = haxekuxa.getZ(saxe), psaz = tikKozuPsaz(raqa, kaq) - tikKozuPsaz(raqa, kaq, "haTezePsaz");
      if ( psaz > 0o0 ) haxekuxa.setY(saxe, haxekuxa.getY(saxe) - psaz);
    }
    haxekuxa.needsUpdate = true;
  });
  for ( let saxe = 0o0; saxe < hal6da.length; saxe++ ) hal6da[saxe] -= hapsaz[saxe] - haTezePsaz[saxe];
}

function kf2Sost2C2ta( saxe: number, k2fe: number, sost2: number, tlakak: number, sefiniW2d2: number, kaqW2d2: number, hat6: boolean ): number {
  if ( hat6 ) {
    return kaqW2d2 > sefiniW2d2
      ? saxe + ( tlakak - sost2 ) * sefiniW2d2 + ( sost2 - saxe ) * kaqW2d2
      : saxe + ( k2fe - saxe ) * sefiniW2d2 + ( tlakak - k2fe ) * kaqW2d2;
  }
  return sefiniW2d2 + kaqW2d2 < 0o1
    ? saxe + ( k2fe - saxe ) * sefiniW2d2 + ( sost2 - saxe ) * kaqW2d2
    : tlakak + ( sost2 - tlakak ) * ( 0o1 - sefiniW2d2 ) + ( k2fe - tlakak ) * ( 0o1 - kaqW2d2 );
}

function kf2KozuSost2( raqa: number, kaq: number, hac2w2qKek: "hal6da" | "hahaga" ): number | null {
  if ( !kozuL6daVop2 ) return null;
  const { hac2ta, pal6, vek2fe, kos, sin, kozuSost2 } = kozuL6daVop2, hac2w2q = kozuL6daVop2[hac2w2qKek];
  const sefiniN2k = ( raqa * kos - kaq * sin - kozuSost2 + pal6 / 0o2 ) / pal6 * vek2fe;
  const kaqN2k = ( raqa * sin + kaq * kos - kozuSost2 + pal6 / 0o2 ) / pal6 * vek2fe;
  const sefini = Math.floor(sefiniN2k), kaqKek = Math.floor(kaqN2k);
  if ( sefini < 0o0 || kaqKek < 0o0 || sefini >= vek2fe || kaqKek >= vek2fe ) return null;
  if ( hac2w2qKek === "hal6da" && hac2ta[kaqKek * vek2fe + sefini] === 0o1 ) return null;
  const saxe = kaqKek * ( vek2fe + 0o1 ) + sefini, sost2 = saxe + vek2fe + 0o1;
  return kf2Sost2C2ta(hac2w2q[saxe], hac2w2q[saxe + 0o1], hac2w2q[sost2], hac2w2q[sost2 + 0o1],
    sefiniN2k - sefini, kaqN2k - kaqKek, ( sefini + kaqKek ) % 0o2 === 0o0);
}

// ⟨ ſɭɜ ſɭ,w ʌ j͐ʃэ ɭ(ᴜ 📃 ⟩
export function tikKozuL6da(raqa: number, kaq: number): number {
  return ( kf2KozuSost2(raqa, kaq, "hal6da") ?? tikSaxeL6da(raqa, kaq) - tikKozuPsaz(raqa, kaq) + tikKozuPsaz(raqa, kaq, "haTezePsaz") ) + tikKozuVasaka(raqa, kaq);
}

export function tikKozuHaga(raqa: number, kaq: number): number {
  return kf2KozuSost2(raqa, kaq, "hahaga") ?? 0o0;
}

// ⟨ ſᶘᴜ j͑ʃᴜ j͑ʃᴜꞇ ʌ j͐ʃэ ɭ(ᴜ 📃 ⟩
export function tikKozuTsasa(raqa: number, kaq: number): number {
  return kf2Akva() ? tsasaVem2Qoxa(raqa, kaq) : tsasaVem2(raqa, kaq);
}

export function tsekeKozuTsasa(raqa: number, kaq: number): boolean {
  return kf2Akva() ? tsasaVem2Qoxa(raqa, kaq) > tikKozuL6da(raqa, kaq) : tsasa(raqa, kaq);
}

// ⟨ ſᶘᴜ j͑ʃᴜ j͑ʃᴜꞇ j͐ʃ ʌ ſɭɜ ſɭ,w j͑ʃᴜꞇ ʌ j͐ʃэ ɭ(ᴜ 📃 ⟩
export function teruTsasa(raqa: number, kaq: number, l6daKek: number): number {
  return l6daKek - tsasaVem2Qoxa(raqa, kaq) - TSASASOZA;
}

// ⟪ ı],ᴜͷ̗ ꞁȷ̀ᴜꞇ ʌ ֭ſɭэ ſɭw }ʃꞇ 📃 ⟫

const KMAXAL = 0o10000;

// ⟨ ſ͕ɭɜᶗ‹ ꞁȷ̀ɹ }ʃɹƽ ꞁȷ̀ᴜꞇ ʌ ֭ſɭэ ſɭw }ʃꞇ 📃 ⟩
function kf2XalH6kuni(hateru: Float32Array, vepat6ni: number): Float32Array {
  const pal6 = XALKAGANI;
  const hah6kuni = new Float32Array(hateru.length).fill(0o200000);
  for ( let kek = 0o0; kek < hateru.length; kek++ ) {
    const sefini = kek % pal6;
    for ( const [ c2h2Pal6, k6ne ] of [ [ sefini > 0o0, -0o1 ], [ sefini < pal6 - 0o1, 0o1 ], [ kek >= pal6, -pal6 ], [ kek < hateru.length - pal6, pal6 ] ] as const ) {
      if ( !c2h2Pal6 || hateru[kek] > 0o0 === hateru[kek + k6ne] > 0o0 ) continue;
      const h6kuni = Math.abs(hateru[kek]) / Math.max(Math.abs(hateru[kek] - hateru[kek + k6ne]), 0o1/0o10) * vepat6ni;
      hah6kuni[kek] = Math.min(hah6kuni[kek], h6kuni);
    }
  }
  for ( let sak = 0o0; sak < 0o10; sak++ ) {
    const c2w2qSefini = ( sak & 0o1 ) === 0o0, c2w2qKaq = ( sak & 0o2 ) === 0o0;
    for ( let kaqKek = 0o0; kaqKek < pal6; kaqKek++ ) {
      const kaq = c2w2qKaq ? kaqKek : pal6 - 0o1 - kaqKek;
      for ( let sefiniKek = 0o0; sefiniKek < pal6; sefiniKek++ ) {
        const sefini = c2w2qSefini ? sefiniKek : pal6 - 0o1 - sefiniKek, kek = kaq * pal6 + sefini;
        const sefiniH6kuni = Math.min(sefini > 0o0 ? hah6kuni[kek - 0o1] : 0o200000, sefini < pal6 - 0o1 ? hah6kuni[kek + 0o1] : 0o200000);
        const kaqH6kuni = Math.min(kaq > 0o0 ? hah6kuni[kek - pal6] : 0o200000, kaq < pal6 - 0o1 ? hah6kuni[kek + pal6] : 0o200000);
        const haga = sefiniH6kuni - kaqH6kuni;
        const h6kuni = Math.abs(haga) >= vepat6ni ? Math.min(sefiniH6kuni, kaqH6kuni) + vepat6ni
          : ( sefiniH6kuni + kaqH6kuni + Math.sqrt(0o2 * vepat6ni * vepat6ni - haga * haga) ) / 0o2;
        if ( h6kuni < hah6kuni[kek] ) hah6kuni[kek] = h6kuni;
      }
    }
  }
  return hah6kuni;
}

function m2m2Kagani(hah6kuni: Float32Array, ka5ik: number): Float32Array {
  const pal6 = XALKAGANI;
  let hasoza = hah6kuni;
  for ( let sak = 0o0; sak < 0o4; sak++ ) {
    const k6ne = sak % 0o2 === 0o0 ? 0o1 : pal6, tsiike = sak % 0o2 === 0o0 ? pal6 : 0o1;
    const cutaVop2 = new Float32Array(hasoza.length);
    for ( let kaq = 0o0; kaq < pal6; kaq++ ) {
      const tik = ( sefini: number ): number => hasoza[kaq * tsiike + Math.min(pal6 - 0o1, Math.max(0o0, sefini)) * k6ne];
      let hat = 0o0;
      for ( let sefini = -ka5ik; sefini <= ka5ik; sefini++ ) hat += tik(sefini);
      for ( let sefini = 0o0; sefini < pal6; sefini++ ) {
        cutaVop2[kaq * tsiike + sefini * k6ne] = hat / ( ka5ik * 0o2 + 0o1 );
        hat += tik(sefini + ka5ik + 0o1) - tik(sefini - ka5ik);
      }
    }
    hasoza = cutaVop2;
  }
  return hasoza;
}

/* ı],ᴜͷ̗ ꞁȷ̀ᴜꞇ j͐ʃ ʌ ֭ſɭэ ſɭw }ʃꞇ j͑ʃᴜꞇ ʌ j͑ʃ'ɜ ſןɹ
@returns ſןɹ j͑ʃᴜ j͑ʃᴜꞇ j͐ʃ ʌ ֭ſɭэ ſɭw }ʃꞇ j͑ʃᴜꞇ ʌ j͑ʃ'ɜ ſןɹ */
export function kf2XalKagani(): { kagani: Float32Array; hatsasa: Float32Array } {
  const pal6 = XALKAGANI, vepat6ni = KAGANIPAL6 / pal6;
  const hateru = new Float32Array(pal6 * pal6), hal6da = new Float32Array(pal6 * pal6);
  for ( let kek = 0o0; kek < hateru.length; kek++ ) {
    const sefini = kek % pal6, kaq = ( kek - sefini ) / pal6;
    const raqaN2k = ( sefini + 0o1/0o2 ) * vepat6ni - KAGANIPAL6 / 0o2, kaqN2k = ( kaq + 0o1/0o2 ) * vepat6ni - KAGANIPAL6 / 0o2;
    hal6da[kek] = l6daQoxa(raqaN2k, kaqN2k);
    hateru[kek] = teruTsasa(raqaN2k, kaqN2k, hal6da[kek]);
  }
  const hah6kuni = kf2XalH6kuni(hateru, vepat6ni);
  const m2m2L6da = m2m2Kagani(hal6da, 0o1);
  const m2m2Tsiike = m2m2Kagani(hah6kuni, 0o3), m2m2Maha = m2m2Kagani(hah6kuni, 0o10);
  const kagani = new Float32Array(hateru.length * 0o4);
  for ( let kek = 0o0; kek < hateru.length; kek++ ) {
    const h6kuni = hah6kuni[kek], c2w2q = hateru[kek] > 0o0 ? 0o1 : -0o1;
    let ruva = h6kuni + ( m2m2Tsiike[kek] - h6kuni ) * baz2Tona(0o400, 0o2000, h6kuni);
    ruva += ( m2m2Maha[kek] - ruva ) * baz2Tona(0o2000, 0o6000, h6kuni);
    const ruvaMaha = Math.min(0o177000, Math.round(ruva / 0o1000) * 0o1000);
    kagani[kek * 0o4] = ruvaMaha;
    kagani[kek * 0o4 + 0o1] = ruva - ruvaMaha;
    kagani[kek * 0o4 + 0o2] = c2w2q * Math.min(KMAXAL, h6kuni);
    kagani[kek * 0o4 + 0o3] = m2m2L6da[kek];
  }
  const hatsasa = hal6da.map(( l6daKek, kek ) => l6daKek - hateru[kek] - TSASASOZA);
  return { kagani, hatsasa };
}
