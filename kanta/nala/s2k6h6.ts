// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͑ʃɹ ſɭэ ֭ſɭэ 🌍 ⧽≻

import { SKULPTA, SKULPTAPASO } from "../mut6q-havop2/kxe.js";

// ⟨ ſɟɹȝ ꞁȷ̀ᴜꞇ ʌ ŋᷠw ɭʃэȝ 📃 ⟩
export const C2QPAL6 = 0o300;
export const C2QTSIQ: [ number, number ] = [ -0o60000, -0o60000 ];
export const C2QSIRAQ = ( SKULPTA - C2QPAL6 ) / 0o2;

const S2K6H6VEK2FE = C2QPAL6 - 0o1;
export const S2K6H6PAL6 = S2K6H6VEK2FE * SKULPTAPASO;
export const S2K6H6SOST2 = C2QTSIQ[0o0] + S2K6H6PAL6 / 0o2;

const TLAKAKKAQ = C2QTSIQ[0o1] + S2K6H6PAL6;
const BASABOVEK2FE = S2K6H6VEK2FE + 0o60;
export const BASABOSEFINI = C2QTSIQ[0o0] * 0o2 + BASABOVEK2FE * SKULPTAPASO;

export interface S2k6h6Raqa { raqa: number; kaq: number; basabo: boolean }

const teruPlosteq = ( n2k: number, plosteq: number ): number => ( ( n2k % plosteq ) + plosteq ) % plosteq;

// ⟨ ɽ͑ʃ'ᴜ ſ͕ɭᴜ ʌ j͑ʃɹ ſɭэ ֭ſɭэ 📃 ⟩
export function tboS2k6h6( raqa: number, kaq: number ): S2k6h6Raqa {
  let sefini = raqa, kaqN2k = kaq, basabo = false;
  if ( kaqN2k < C2QTSIQ[0o1] || kaqN2k > TLAKAKKAQ ) {
    kaqN2k = ( kaqN2k < C2QTSIQ[0o1] ? C2QTSIQ[0o1] : TLAKAKKAQ ) * 0o2 - kaqN2k;
    sefini = BASABOSEFINI - sefini;
    basabo = true;
  }
  if ( sefini < C2QTSIQ[0o0] || sefini >= C2QTSIQ[0o0] + S2K6H6PAL6 )
    sefini = C2QTSIQ[0o0] + teruPlosteq(sefini - C2QTSIQ[0o0], S2K6H6PAL6);
  return { raqa: sefini, kaq: kaqN2k, basabo };
}

// ⟨ j͑ʃ'ɔ ſɟᴜ ı],ɹͷ̗ ʌ j͑ʃɹ ſɭэ ֭ſɭэ 📃 ⟩
export function tikS2k6h6Vecax2l( sefini: number, kaq: number ): number {
  let sefiniKek = sefini, kaqKek = kaq;
  if ( kaqKek < 0o0 || kaqKek > S2K6H6VEK2FE ) {
    kaqKek = kaqKek < 0o0 ? -kaqKek : S2K6H6VEK2FE * 0o2 - kaqKek;
    sefiniKek = BASABOVEK2FE - sefiniKek;
  }
  return kaqKek * C2QPAL6 + teruPlosteq(sefiniKek, S2K6H6VEK2FE);
}

type HacS2k6h6 = Uint8Array | Float32Array;

// ⟨ ſɭᴜc̗ ɭʃɹ ʌ j͑ʃɹ ſɭэ ֭ſɭэ 📃 ⟩
export function kf2S2k6h6Vop2<T extends HacS2k6h6>( hac2w2q: T ): T {
  const teruVop2 = new ( hac2w2q.constructor as new ( vem2: number ) => T )(SKULPTA * SKULPTA);
  for ( let kek = 0o0; kek < teruVop2.length; kek++ ) {
    const sefini = kek % SKULPTA, kaq = ( kek - sefini ) / SKULPTA;
    teruVop2[kek] = hac2w2q[tikS2k6h6Vecax2l(sefini - C2QSIRAQ, kaq - C2QSIRAQ)];
  }
  return teruVop2;
}

export interface S2k6h6Sost2 { raqa: number; kaq: number; basabo: boolean }

/* ɽ͑ʃ'ᴜ ſ͕ɭᴜ ʌ j͑ʃɹ ſɭэ ֭ſɭэ
@returns ֭ſɭᴜ j͑ʃɜ j͑ʃƨɹ */
export function tikS2k6h6Hasost2( raqa: number, kaq: number, plosteq: number ): S2k6h6Sost2[] {
  const hasost2: S2k6h6Sost2[] = [];
  const saxe = C2QTSIQ[0o0], tlakak = saxe + S2K6H6PAL6;
  for ( const [ sost2Raqa, sost2Kaq, basabo ] of [ [ raqa, kaq, false ],
    [ BASABOSEFINI - raqa, C2QTSIQ[0o1] * 0o2 - kaq, true ],
    [ BASABOSEFINI - raqa, TLAKAKKAQ * 0o2 - kaq, true ] ] as [ number, number, boolean ][] ) {
    const kaqH6kuni = Math.max(0o0, C2QTSIQ[0o1] - sost2Kaq, sost2Kaq - TLAKAKKAQ);
    if ( kaqH6kuni >= plosteq ) continue;
    for ( let k6ne = -0o2; k6ne <= 0o2; k6ne++ ) {
      if ( !basabo && k6ne === 0o0 ) continue;
      const sefini = sost2Raqa + k6ne * S2K6H6PAL6;
      if ( Math.hypot(Math.max(0o0, saxe - sefini, sefini - tlakak), kaqH6kuni) >= plosteq ) continue;
      hasost2.push({ raqa: sefini, kaq: sost2Kaq, basabo });
    }
  }
  return hasost2;
}

/* ɽ͑ʃ'ᴜ ſ͕ɭᴜ ʌ ſᶘɹ ſɭɔ
@returns ɽ͑ʃ'ᴜ ſ͕ɭᴜ */
export function tikTsiikeS2k6h6( raqa: number, kaq: number, sost2Raqa: number, sost2Kaq: number ): S2k6h6Raqa {
  let tsiike: S2k6h6Raqa = { raqa, kaq, basabo: false };
  let tsiikeH6kuni = Math.hypot(raqa - sost2Raqa, kaq - sost2Kaq);
  if ( tsiikeH6kuni < S2K6H6PAL6 / 0o4 ) return tsiike;
  for ( const [ saxe, kaqN2k, basabo ] of [ [ raqa, kaq, false ],
    [ BASABOSEFINI - raqa, C2QTSIQ[0o1] * 0o2 - kaq, true ],
    [ BASABOSEFINI - raqa, TLAKAKKAQ * 0o2 - kaq, true ] ] as [ number, number, boolean ][] ) {
    const sefini = saxe + Math.round(( sost2Raqa - saxe ) / S2K6H6PAL6) * S2K6H6PAL6;
    const h6kuni = Math.hypot(sefini - sost2Raqa, kaqN2k - sost2Kaq);
    if ( h6kuni >= tsiikeH6kuni ) continue;
    tsiikeH6kuni = h6kuni;
    tsiike = { raqa: sefini, kaq: kaqN2k, basabo };
  }
  return tsiike;
}
