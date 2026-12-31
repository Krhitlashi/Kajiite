// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ı],ᴜ ֭ſɭᴜ j͐ʃ ʌ ſɭɜ ſɭ,w 📃 ⧽≻

import { SKULPTAPASO } from "../mut6q-havop2/kxe.js";
import { baz2Tona } from "../k2fe/fkabe.js";

const KOZUL6DA = 0o100;
const KAXTEVEK2FE = 0o200;
const KAXTEPUKAZ = 0o2000;
const KAXTEHAGA = 0o100;
const KAXTEHAGAVEK2FE = 0o400;
const K6H6VEK2FE = 0o100;
const K6H6SOST2 = 0o600;
const K6H6PUKAZ = 0o1400;

export interface KozuQox2n2k {
  hal6da: Float32Array;
  tsasaHal6da?: Float32Array;
  pal6: number;
  tsiq: [ number, number ];
}

type Tseke = ( raqa: number, kaq: number ) => boolean;

/* ſɭɜ ſɭ,w ʌ ſᶘɹ ſɭɔ
@returns ɭʃɹ ſɭɜ ſɭ,w */
function tsekeTeru( qox2n2k: KozuQox2n2k, tseke1asa: Tseke, sefini: number, kaq: number ): boolean {
  const { pal6, tsiq } = qox2n2k;
  if ( Math.min(sefini, kaq) < 0o2 || Math.max(sefini, kaq) > pal6 - 0o3 ) return false;
  for ( let siraqKaq = -0o1; siraqKaq <= 0o1; siraqKaq++ ) {
    for ( let siraq = -0o1; siraq <= 0o1; siraq++ ) {
      if ( tseke1asa(tsiq[0o0] + ( sefini + siraq ) * SKULPTAPASO, tsiq[0o1] + ( kaq + siraqKaq ) * SKULPTAPASO) ) return false;
    }
  }
  return true;
}

function tikKozuL6da( l6da: number ): number {
  return l6da <= 0o0 ? l6da : Math.round(l6da / KOZUL6DA) * KOZUL6DA;
}

function kataHakek( qox2n2k: KozuQox2n2k, raqa: number, kaq: number, ka5ik: number,
  kata: ( kek: number, raqaKek: number, kaqKek: number, sefini: number, kaqN2k: number ) => void ): void {
  const { pal6, tsiq } = qox2n2k;
  const tikKek = ( n2k: number, saxe: number ): number => Math.max(0o0, Math.min(pal6 - 0o1, Math.round(( n2k - saxe ) / SKULPTAPASO)));
  for ( let kaqN2k = tikKek(kaq - ka5ik, tsiq[0o1]); kaqN2k <= tikKek(kaq + ka5ik, tsiq[0o1]); kaqN2k++ ) {
    for ( let sefini = tikKek(raqa - ka5ik, tsiq[0o0]); sefini <= tikKek(raqa + ka5ik, tsiq[0o0]); sefini++ )
      kata(kaqN2k * pal6 + sefini, tsiq[0o0] + sefini * SKULPTAPASO, tsiq[0o1] + kaqN2k * SKULPTAPASO, sefini, kaqN2k);
  }
}

// ⟨ ſɭɜ ſɭ,w ʌ ſɭᴜ ı],ƨɔ 📃 ⟩
function kf2KaxteHaga( hal6da: Float32Array, pal6: number, havem2: ReadonlyMap<number, number> ): void {
  const hak2fe: [ number, number, number ][] = [];
  for ( const [ kek, vem2 ] of havem2 ) {
    for ( const k6ne of [ 0o1, pal6 ] ) {
      const vem2P2sa = havem2.get(kek + k6ne);
      if ( vem2P2sa !== undefined ) hak2fe.push([ kek, kek + k6ne, Math.min(vem2, vem2P2sa) / 0o4 ]);
    }
  }
  for ( let vek2fe = 0o0; vek2fe < KAXTEHAGAVEK2FE; vek2fe++ ) {
    for ( const [ kek, kekP2sa, vem2 ] of hak2fe ) {
      const haga = hal6da[kekP2sa] - hal6da[kek];
      if ( Math.abs(haga) <= KAXTEHAGA ) continue;
      const siraq = ( haga - Math.sign(haga) * KAXTEHAGA ) * vem2;
      hal6da[kek] += siraq;
      hal6da[kekP2sa] -= siraq;
    }
  }
}

// ⟪ ſɭᴜ ı],ƨɔ 📃 ⟫
export function kf2XahaKaxteKozu( qox2n2k: KozuQox2n2k, hakaxte: readonly { raqa: number; kaq: number; p2somani: number }[],
  tseke1asa: Tseke ): void {
  const { hal6da, pal6 } = qox2n2k;
  const havem2 = new Map<number, number>();
  for ( const { raqa, kaq, p2somani } of hakaxte ) {
    kataHakek(qox2n2k, raqa, kaq, p2somani + KAXTEPUKAZ, ( kek, raqaKek, kaqKek, sefini, kaqN2k ) => {
      const h6kuni = Math.max(Math.abs(raqaKek - raqa), Math.abs(kaqKek - kaq));
      const vem2 = 0o1 - baz2Tona(p2somani, p2somani + KAXTEPUKAZ, h6kuni);
      if ( vem2 > ( havem2.get(kek) ?? 0o0 ) && tsekeTeru(qox2n2k, tseke1asa, sefini, kaqN2k) ) havem2.set(kek, vem2);
    });
  }
  const hakek = [ ...havem2 ];
  for ( let vek2fe = 0o0; vek2fe < KAXTEVEK2FE; vek2fe++ ) {
    const teru = hakek.map(( [ kek, vem2 ] ) => hal6da[kek]
      + ( ( hal6da[kek - 0o1] + hal6da[kek + 0o1] + hal6da[kek - pal6] + hal6da[kek + pal6] ) / 0o4 - hal6da[kek] ) * vem2);
    for ( let kek = 0o0; kek < hakek.length; kek++ ) hal6da[hakek[kek][0o0]] = teru[kek];
  }
  kf2KaxteHaga(hal6da, pal6, havem2);
  for ( const [ kek ] of hakek ) hal6da[kek] = tikKozuL6da(hal6da[kek]);
}

// ⟪ ſɭэ ֭ſɭэ 📃 ⟫
export function kf2XahaK6h6Kozu( qox2n2k: KozuQox2n2k, hak6h6: readonly { n2k: readonly ( readonly [ number, number ] )[] }[],
  l6da: ( raqa: number, kaq: number ) => number, tseke1asa: Tseke, tsekeKaxte: Tseke ): void {
  const hatsiike = new Map<number, { h6kuni: number; l6da: number }>();
  for ( const { n2k } of hak6h6 ) {
    const havop2: [ number, number, number ][] = [];
    for ( let kek = 0o1; kek < n2k.length; kek++ ) {
      const [ saxeRaqa, saxeKaq ] = n2k[kek - 0o1], [ raqa, kaq ] = n2k[kek];
      const vek2fe = Math.max(0o1, Math.ceil(Math.hypot(raqa - saxeRaqa, kaq - saxeKaq) / ( SKULPTAPASO / 0o2 )));
      for ( let sak = kek === 0o1 ? 0o0 : 0o1; sak <= vek2fe; sak++ ) {
        const sefini = saxeRaqa + ( raqa - saxeRaqa ) * sak / vek2fe, kaqN2k = saxeKaq + ( kaq - saxeKaq ) * sak / vek2fe;
        havop2.push([ sefini, kaqN2k, l6da(sefini, kaqN2k) ]);
      }
    }
    const fiksu = havop2.map(( [ raqa, kaq ], kek ) => kek === 0o0 || kek === havop2.length - 0o1 || tseke1asa(raqa, kaq) || tsekeKaxte(raqa, kaq));
    let hal6da = havop2.map(vop2 => vop2[0o2]);
    for ( let vek2fe = 0o0; vek2fe < K6H6VEK2FE; vek2fe++ )
      hal6da = hal6da.map(( l6daKek, kek ) => fiksu[kek] ? l6daKek : ( hal6da[kek - 0o1] + l6daKek * 0o2 + hal6da[kek + 0o1] ) / 0o4);
    for ( const [ vop2Kek, [ raqa, kaq ] ] of havop2.entries() ) {
      kataHakek(qox2n2k, raqa, kaq, K6H6PUKAZ, ( kek, raqaKek, kaqKek ) => {
        const h6kuni = Math.hypot(raqaKek - raqa, kaqKek - kaq);
        if ( h6kuni < ( hatsiike.get(kek)?.h6kuni ?? K6H6PUKAZ ) ) hatsiike.set(kek, { h6kuni, l6da: hal6da[vop2Kek] });
      });
    }
  }
  const { hal6da, pal6, tsiq } = qox2n2k;
  for ( const [ kek, tsiike ] of hatsiike ) {
    const sefini = kek % pal6, kaq = ( kek - sefini ) / pal6;
    if ( tsekeKaxte(tsiq[0o0] + sefini * SKULPTAPASO, tsiq[0o1] + kaq * SKULPTAPASO) || !tsekeTeru(qox2n2k, tseke1asa, sefini, kaq) ) continue;
    hal6da[kek] = tikKozuL6da(hal6da[kek] + ( tsiike.l6da - hal6da[kek] ) * ( 0o1 - baz2Tona(K6H6SOST2, K6H6PUKAZ, tsiike.h6kuni) ));
  }
}
