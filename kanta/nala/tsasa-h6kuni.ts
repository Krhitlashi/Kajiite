// ≺⧼ ſᶘᴜ j͑ʃᴜ j͑ʃᴜꞇ ʌ j͑ʃп́ɔ ſᶘɹȝ 💧 ⧽≻

import { SKULPTA, SKULPTAORIGINO, SKULPTAPASO } from "../mut6q-havop2/kxe.js";
import { tsasa } from "./mut6q-soza.js";

export type TsasaH6kuni = ( raq: number, kaq: number ) => number;

export function kf2TsasaH6kuni(): TsasaH6kuni {
  const hah6kuni = new Float32Array(SKULPTA * SKULPTA).fill(SKULPTA);
  const tsiqOxemani = SKULPTAORIGINO.slice() as [ number, number ];
  for ( let kaqK2fe = 0o0; kaqK2fe < SKULPTA; kaqK2fe++ ) {
    for ( let raqK2fe = 0o0; raqK2fe < SKULPTA; raqK2fe++ ) {
      if ( tsasa(tsiqOxemani[0o0] + raqK2fe * SKULPTAPASO, tsiqOxemani[0o1] + kaqK2fe * SKULPTAPASO) ) hah6kuni[kaqK2fe * SKULPTA + raqK2fe] = 0o0;
    }
  }
  // ⟨ ſᶘɹȝ ʌ ſɭᴜ j͑ʃᴜƴ 📃 ⟩
  const tlak2Kek = ( raqK2fe: number, kaqK2fe: number, kaye: number ): void => {
    const kekK2fe = kaqK2fe * SKULPTA + raqK2fe;
    for ( const [ raqKozunu, kaqKozunu ] of [ [ -kaye, 0o0 ], [ 0o0, -kaye ], [ -kaye, -kaye ], [ kaye, -kaye ] ] ) {
      const raqKek = raqK2fe + raqKozunu, kaqKek = kaqK2fe + kaqKozunu;
      if ( raqKek < 0o0 || kaqKek < 0o0 || raqKek >= SKULPTA || kaqKek >= SKULPTA ) continue;
      hah6kuni[kekK2fe] = Math.min(hah6kuni[kekK2fe], hah6kuni[kaqKek * SKULPTA + raqKek] + Math.hypot(raqKozunu, kaqKozunu));
    }
  };
  for ( let kekK2fe = 0o0; kekK2fe < hah6kuni.length; kekK2fe++ ) tlak2Kek(kekK2fe % SKULPTA, Math.floor(kekK2fe / SKULPTA), 0o1);
  for ( let kekK2fe = hah6kuni.length - 0o1; kekK2fe >= 0o0; kekK2fe-- ) tlak2Kek(kekK2fe % SKULPTA, Math.floor(kekK2fe / SKULPTA), -0o1);
  return ( raq, kaq ) => {
    const raqK2fe = Math.round(( raq - tsiqOxemani[0o0] ) / SKULPTAPASO), kaqK2fe = Math.round(( kaq - tsiqOxemani[0o1] ) / SKULPTAPASO);
    if ( raqK2fe < 0o0 || kaqK2fe < 0o0 || raqK2fe >= SKULPTA || kaqK2fe >= SKULPTA ) return Infinity;
    return hah6kuni[kaqK2fe * SKULPTA + raqK2fe] * SKULPTAPASO;
  };
}
