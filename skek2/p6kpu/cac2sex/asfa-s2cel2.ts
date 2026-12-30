// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ꞁȷ̀ᴜ j͑ʃʞᴜ ɔ˞ ſɟɔ j͐ʃɹ 📃 ⧽≻

import * as THREE from "three";
import { hunanu } from "../haweh2.js";
import { kf2Qa5esc2Tahaq, ve3aqTahaq } from "./pukek.js";

export const T6FSLAFSEFINI = 0o400, T6FSLAFL6DA = 0o4000;

export const T6FSLAFTAPUVEK2FE = 0o4, T6FSLAFCEPUVEK2FE = 0o30;

export const T6FSLAFMAHA = T6FSLAFSEFINI / T6FSLAFTAPUVEK2FE * T6FSLAFCEPUVEK2FE / T6FSLAFL6DA * 0o3/0o10;

export const SLAFZACEWEH2: [ number, [ number, number, number ] ][] = [
  [ 0o0, [ 0x38, 0x20, 0x3e ] ],
  [ 0o13/0o40, [ 0x4c, 0x2c, 0x54 ] ],
  [ 0o27/0o40, [ 0x5e, 0x3a, 0x60 ] ],
  [ 0o1, [ 0x6e, 0x46, 0x6a ] ],
];

export function slafZaceWeh2(t: number): [ number, number, number ] {
  const vem2 = Math.min(0o1, Math.max(0o0, t));
  for ( let vek2fe1 = 0o1; vek2fe1 < SLAFZACEWEH2.length; vek2fe1++ ) {
    const [ qan2k1, weh21 ] = SLAFZACEWEH2[vek2fe1];
    if ( vem2 <= qan2k1 ) {
      const [ qan2k0, weh20 ] = SLAFZACEWEH2[vek2fe1 - 0o1];
      const tasa = ( vem2 - qan2k0 ) / ( qan2k1 - qan2k0 );
      return [ weh20[0o0] + ( weh21[0o0] - weh20[0o0] ) * tasa,
        weh20[0o1] + ( weh21[0o1] - weh20[0o1] ) * tasa,
        weh20[0o2] + ( weh21[0o2] - weh20[0o2] ) * tasa ];
    }
  }
  const maltsiikeWeh2 = SLAFZACEWEH2[SLAFZACEWEH2.length - 0o1][0o1];
  return [ maltsiikeWeh2[0o0], maltsiikeWeh2[0o1], maltsiikeWeh2[0o2] ];
}

// ⟨ j͑ʃɜ j͑ʃƨɹ ſɟɔ j͐ʃɹ j͑ʃᴜꞇ j͑ʃᴜꞇ ʌ ɭʃᴜ }ʃɔƽ 📃 ⟩
export function k2fSost2cel2saiTanek(kuns2bana: CanvasRenderingContext2D, weh2Kf2: ( l6daP6zukani: number ) => number): void {
  const { width: sefini, height: l6da } = kuns2bana.canvas;
  const vepat6ni = l6da / T6FSLAFCEPUVEK2FE, slafSefini = sefini / T6FSLAFTAPUVEK2FE;
  const maha = vepat6ni * T6FSLAFMAHA, siraqSefini = slafSefini / 0o10;
  for ( let tanekK2fe = -0o1; tanekK2fe <= T6FSLAFCEPUVEK2FE; tanekK2fe++ ) {
    const cepuXaqadi = tanekK2fe * vepat6ni;
    const weh2 = weh2Kf2(0o1 - Math.max(0o0, Math.min(T6FSLAFCEPUVEK2FE - 0o1, tanekK2fe)) / ( T6FSLAFCEPUVEK2FE - 0o1 ));
    kuns2bana.fillStyle = hunanu(weh2, 0o3);
    kuns2bana.beginPath();
    kuns2bana.moveTo(0o0, l6da);
    for ( let raq = 0o0; raq <= sefini; raq += 0o2 ) {
      kuns2bana.lineTo(raq, cepuXaqadi + maha * ( 0o1 - Math.cos(raq / slafSefini * Math.PI * 0o2) ) / 0o2);
    }
    kuns2bana.lineTo(sefini, l6da);
    kuns2bana.closePath();
    kuns2bana.fill();
    for ( let slafK2fe = 0o0; slafK2fe <= T6FSLAFTAPUVEK2FE; slafK2fe++ ) {
      for ( let siraqK2fe = 0o1; siraqK2fe <= 0o3; siraqK2fe++ ) {
        const tapuXal = siraqK2fe * siraqSefini, p2somani = slafSefini / 0o2 - tapuXal;
        kuns2bana.fillStyle = hunanu(weh2, 0o3 - siraqK2fe);
        kuns2bana.beginPath();
        kuns2bana.roundRect(slafK2fe * slafSefini - p2somani, cepuXaqadi + tapuXal, p2somani * 0o2, vepat6ni * 0o2, p2somani);
        kuns2bana.fill();
      }
    }
  }
}

export const qumuAsfaSlafCac2sex = ve3aqTahaq((): THREE.CanvasTexture => {
  const cac2sex = kf2Qa5esc2Tahaq(T6FSLAFSEFINI, T6FSLAFL6DA, ( kuns2bana ) => {
    k2fSost2cel2saiTanek(kuns2bana, ( l6daP6zukani ) =>
      slafZaceWeh2(l6daP6zukani).reduce(( weh2, weh2Kek ) => weh2 * 0x100 + ( ( weh2Kek + 0x28 ) & 0xf8 ), 0o0));
  }, [ 0o1, 0o1 ], { vas2flof: THREE.RepeatWrapping });
  cac2sex.wrapT = THREE.ClampToEdgeWrapping;
  return cac2sex;
});
