// ≺⧼ ı],ᴜ ֭ſɭᴜ j͐ʃ ʌ ſɭɜ ſɭ,w j͑ʃᴜꞇ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⧽≻

import { bikubaPx01o, baz2Tona } from "../k2fe/fkabe.js";
import { SKULPTAAKVANIVELO, SKULPTA, SKULPTAORIGINO, SKULPTAPASO } from "../mut6q-havop2/kxe.js";
import { l6da, nex2caL6da, tsasaEltrancxo, kf2Akva } from "./mut6q-soza.js";
import type { LasKek2 } from "./1asa-vek2fe.js";

const TSASAKA5IK = 0o11/0o4;
const TANEKQUN2 = 0o3/0o20;
const XALL6DA = 0o3/0o2;
const TSASASOZA = 0o1/0o20;

export interface TsasaQoxa { vem2: number; k6liq: number }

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

// ⟨ ſᶘᴜ j͑ʃᴜ j͑ʃᴜꞇ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟩
export function tikTsasaQoxa(raqa: number, kaq: number): TsasaQoxa {
  const akva = kf2Akva();
  if ( !akva ) return { vem2: SKULPTAAKVANIVELO, k6liq: 0o0 };
  const sefiniN2k = ( raqa - SKULPTAORIGINO[0o0] ) / SKULPTAPASO, kaqN2k = ( kaq - SKULPTAORIGINO[0o1] ) / SKULPTAPASO;
  let hat = 0o0, hatVem2 = 0o0;
  for ( let kaqKek = Math.max(0o0, Math.ceil(kaqN2k - TSASAKA5IK)); kaqKek <= Math.min(SKULPTA - 0o1, kaqN2k + TSASAKA5IK); kaqKek++ ) {
    for ( let sefiniKek = Math.max(0o0, Math.ceil(sefiniN2k - TSASAKA5IK)); sefiniKek <= Math.min(SKULPTA - 0o1, sefiniN2k + TSASAKA5IK); sefiniKek++ ) {
      const kek = kaqKek * SKULPTA + sefiniKek;
      if ( !akva.k6liqani[kek] ) continue;
      const h6kuniVem2 = 0o1 - ( ( sefiniKek - sefiniN2k ) ** 0o2 + ( kaqKek - kaqN2k ) ** 0o2 ) / ( TSASAKA5IK * TSASAKA5IK );
      if ( h6kuniVem2 <= 0o0 ) continue;
      hat += h6kuniVem2 * h6kuniVem2;
      hatVem2 += h6kuniVem2 * h6kuniVem2 * akva.havem2[kek];
    }
  }
  if ( hat <= 0o0 ) return { vem2: SKULPTAAKVANIVELO, k6liq: 0o0 };
  return { vem2: hatVem2 / hat, k6liq: Math.min(0o1, hat) };
}

// ⟨ ſᶘᴜ j͑ʃᴜ j͑ʃᴜꞇ ʌ j͐ʃэ ɭ(ᴜ 📃 ⟩
export function tsasaVem2Qoxa(raqa: number, kaq: number): number {
  const tsasa = tikTsasaQoxa(raqa, kaq);
  return tsasa.vem2 - ( 0o1 - baz2Tona(0o1/0o10, 0o3/0o10, tsasa.k6liq) ) * 0o2;
}

// ⟨ ſɟꞇ ʃɔ j͐ʃ ʌ ſɭɜ ſɭ,w j͑ʃᴜꞇ ʌ ɭʃᴜ }ʃɔƽ 📃 ⟩
function tanekQoxa(l6daKek: number): number {
  if ( l6daKek <= 0o0 ) return l6daKek;
  const tanek = Math.round(l6daKek), haga = l6daKek - tanek;
  const qun2 = Math.max(0o0, Math.abs(haga) - TANEKQUN2) / ( 0o1/0o2 - TANEKQUN2 );
  return tanek + Math.sign(haga) * qun2 * qun2 / 0o2;
}

export function l6daQoxa(raqa: number, kaq: number): number {
  const akva = kf2Akva();
  if ( !akva ) return l6da(raqa, kaq);
  const l6daKek = nex2caL6da(raqa, kaq), catasaiL6da = tsasaEltrancxo(raqa, kaq);
  const tsasa = tikTsasaQoxa(raqa, kaq);
  const tsasaKek = baz2Tona(0o1/0o20, 0o3/0o10, tsasa.k6liq);
  const tanek = tanekQoxa(l6daKek);
  const l6daVem2 = tanek + ( l6daKek - tanek ) * tsasaKek - catasaiL6da;
  const xalVem2 = ( 0o1 - baz2Tona(0o0, XALL6DA, Math.abs(l6daVem2 - tsasa.vem2)) ) * tsasaKek * ( 0o1 - baz2Tona(0o0, 0o1/0o10, catasaiL6da) );
  if ( xalVem2 <= 0o0 ) return l6daVem2;
  const m2m2L6da = bikubaPx01o(kf2M2m2Hal6da(akva), SKULPTA,
    ( raqa - SKULPTAORIGINO[0o0] ) / SKULPTAPASO, ( kaq - SKULPTAORIGINO[0o1] ) / SKULPTAPASO);
  return l6daVem2 + ( m2m2L6da - l6daVem2 ) * xalVem2 * 0o7/0o10;
}

// ⟨ ſᶘᴜ j͑ʃᴜ j͑ʃᴜꞇ j͐ʃ ʌ ſɭɜ ſɭ,w j͑ʃᴜꞇ ʌ j͐ʃэ ɭ(ᴜ 📃 ⟩
export function teruTsasa(raqa: number, kaq: number, l6daKek: number): number {
  return l6daKek - tsasaVem2Qoxa(raqa, kaq) - TSASASOZA;
}

// ⟪ ı],ᴜͷ̗ ꞁȷ̀ᴜꞇ ʌ ֭ſɭэ ſɭw }ʃꞇ 📃 ⟫

export const XALKAGANI = 0o400;
const KAGANIPAL6 = 0o1400;
const KMAXAL = 0o100;

// ⟨ ſ͕ɭɜᶗ‹ ꞁȷ̀ɹ }ʃɹƽ ꞁȷ̀ᴜꞇ ʌ ֭ſɭэ ſɭw }ʃꞇ 📃 ⟩
function kf2XalH6kuni(hateru: Float32Array, vepat6ni: number): Float32Array {
  const pal6 = XALKAGANI;
  const hah6kuni = new Float32Array(hateru.length).fill(0o2000);
  for ( let kek = 0o0; kek < hateru.length; kek++ ) {
    const sefini = kek % pal6;
    for ( const [ c2h2Pal6, k6ne ] of [ [ sefini > 0o0, -0o1 ], [ sefini < pal6 - 0o1, 0o1 ], [ kek >= pal6, -pal6 ], [ kek < hateru.length - pal6, pal6 ] ] as const ) {
      if ( !c2h2Pal6 || hateru[kek] > 0o0 === hateru[kek + k6ne] > 0o0 ) continue;
      const h6kuni = Math.abs(hateru[kek]) / Math.max(Math.abs(hateru[kek] - hateru[kek + k6ne]), 0o1/0o1000) * vepat6ni;
      hah6kuni[kek] = Math.min(hah6kuni[kek], h6kuni);
    }
  }
  for ( let sak = 0o0; sak < 0o10; sak++ ) {
    const c2w2qSefini = ( sak & 0o1 ) === 0o0, c2w2qKaq = ( sak & 0o2 ) === 0o0;
    for ( let kaqKek = 0o0; kaqKek < pal6; kaqKek++ ) {
      const kaq = c2w2qKaq ? kaqKek : pal6 - 0o1 - kaqKek;
      for ( let sefiniKek = 0o0; sefiniKek < pal6; sefiniKek++ ) {
        const sefini = c2w2qSefini ? sefiniKek : pal6 - 0o1 - sefiniKek, kek = kaq * pal6 + sefini;
        const sefiniH6kuni = Math.min(sefini > 0o0 ? hah6kuni[kek - 0o1] : 0o2000, sefini < pal6 - 0o1 ? hah6kuni[kek + 0o1] : 0o2000);
        const kaqH6kuni = Math.min(kaq > 0o0 ? hah6kuni[kek - pal6] : 0o2000, kaq < pal6 - 0o1 ? hah6kuni[kek + pal6] : 0o2000);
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
export function kf2XalKagani(): Float32Array {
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
    let ruva = h6kuni + ( m2m2Tsiike[kek] - h6kuni ) * baz2Tona(0o4, 0o20, h6kuni);
    ruva += ( m2m2Maha[kek] - ruva ) * baz2Tona(0o20, 0o60, h6kuni);
    const ruvaMaha = Math.round(ruva / 0o10) * 0o10;
    kagani[kek * 0o4] = ruvaMaha;
    kagani[kek * 0o4 + 0o1] = ruva - ruvaMaha;
    kagani[kek * 0o4 + 0o2] = c2w2q * Math.min(KMAXAL, h6kuni);
    kagani[kek * 0o4 + 0o3] = m2m2L6da[kek];
  }
  return kagani;
}
