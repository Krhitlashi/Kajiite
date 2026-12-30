// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͑ʃɹ ſɟɔ j͐ʃɹ 📃 ⧽≻

import * as THREE from "three";
import { hunanu } from "../haweh2.js";
import { kf2Sakxo } from "../caq2q.js";
import { kf2Qa5esc2Tahaq, ve3aqTahaq } from "./pukek.js";

export const s2cel2W = 0o400, s2cel2H = 0o3000;

export const S2CEL2HAWEH2 = [ 0xf0f0e8, 0xe0e0d8, 0xc8c0b8, 0x887870, 0x585048 ].map(weh2 => hunanu(weh2, 0o0));

// ⟨ j͑ʃɹ ſɟɔ j͐ʃɹ ʌ ꞁȷ̀ɔ ʌ j͐ʃᴜ ŋᷠɹⰱ 📃 ⟩
export function k2fS2cel2( kumukalasai: CanvasRenderingContext2D, kaweh2: string[] ): void {
  const sakxo = kf2Sakxo(0o5413), haneq2q: [ number, number, number, number ][] = [];
  const kf2Raqa = ( tapu: number, l6da: number, sozaL6da: number, kozuL6da: number ): [ number, number ] | null => {
    for ( let vatsel2ni = 0o0; vatsel2ni < 0o30; vatsel2ni++ ) {
      const raq = sakxo() * s2cel2W, kaq = sozaL6da + sakxo() * ( kozuL6da - sozaL6da );
      if ( haneq2q.some(( [ kekRaq, kekKaq, kekTapu, kekL6da ] ) => {
        const raqH6kuni = Math.abs(raq - kekRaq);
        return Math.min(raqH6kuni, s2cel2W - raqH6kuni) < tapu + kekTapu && Math.abs(kaq - kekKaq) < l6da + kekL6da;
      }) ) continue;
      haneq2q.push([ raq, kaq, tapu, l6da ]);
      return [ raq, kaq ];
    }
    return null;
  };
  const k2fB6qai = ( raq: number, kaq: number, tapu: number, l6da: number, weh2: string ): void => {
    kumukalasai.fillStyle = weh2;
    for ( const h6kuni of [ -s2cel2W, 0o0, s2cel2W ] ) {
      kumukalasai.beginPath();
      kumukalasai.roundRect(raq + h6kuni - tapu, kaq - l6da, tapu * 0o2, l6da * 0o2, Math.min(tapu, l6da));
      kumukalasai.fill();
    }
  };
  kumukalasai.fillStyle = kaweh2[0o0];
  kumukalasai.fillRect(0o0, 0o0, s2cel2W, s2cel2H);
  const kozuL6da = s2cel2H * 0o7/0o10;
  // ⟨ ɭʃɜ ſɭɹȝ ʌ ɭʃɹ ʃᴜ }ʃw 📃 ⟩
  for ( let kek = 0o0; kek < 0o11; kek++ ) {
    const tapu = 0o36 + sakxo() * 0o20, l6da = tapu * ( 0o5/0o10 + sakxo() / 0o10 ), raqa = kf2Raqa(tapu + 0o14, l6da + 0o14, 0o50, kozuL6da - 0o50);
    if ( !raqa ) continue;
    [ [ 0o0, 0o1 ], [ 0o7, 0o2 ], [ 0o16, 0o4 ], [ 0o24, 0o3 ] ].forEach(( [ pukaz, weh2K2fe ] ) => {
      if ( l6da > pukaz ) k2fB6qai(raqa[0o0], raqa[0o1], tapu - pukaz, l6da - pukaz, kaweh2[weh2K2fe]);
    });
  }
  // ⟨ ɭʃᴜ ſןw j͑ʃᴜꞇ ʌ ſןw ſɭᴜƴ 📃 ⟩
  for ( let kek = 0o0; kek < 0o226; kek++ ) {
    const puf2 = sakxo() < 0o3/0o10, tapu = puf2 ? 0o34 + sakxo() * 0o30 : 0o10 + sakxo() * 0o16, l6da = puf2 ? 0o10 : 0o4;
    const raqa = kf2Raqa(tapu + 0o7, l6da + 0o6, 0o0, kozuL6da);
    if ( !raqa ) continue;
    if ( puf2 ) k2fB6qai(raqa[0o0], raqa[0o1], tapu, l6da, kaweh2[0o1]);
    k2fB6qai(raqa[0o0], raqa[0o1], puf2 ? tapu - 0o6 : tapu, puf2 ? 0o3 : l6da, kaweh2[puf2 ? 0o3 : 0o2]);
  }
  // ⟨ ſɭɜ ſɭ,w j͑ʃᴜꞇ ʌ j͑ʃɹ ſɟɔ j͐ʃɹ 📃 ⟩
  const kozuVem2 = 0o7;
  for ( const [ pukaz, weh2K2fe ] of [ [ 0o0, 0o1 ], [ 0o6, 0o3 ], [ 0o14, 0o4 ] ] ) {
    kumukalasai.fillStyle = kaweh2[weh2K2fe];
    kumukalasai.beginPath();
    kumukalasai.moveTo(0o0, s2cel2H);
    for ( let raq = 0o0; raq <= s2cel2W; raq += 0o2 ) {
      const x6mi = Math.sin(raq / s2cel2W * Math.PI * 0o10) * 0o22 + Math.sin(raq / s2cel2W * Math.PI * 0o4 + 0o1) * 0o26;
      kumukalasai.lineTo(raq, kozuL6da + 0o70 + x6mi + pukaz);
    }
    kumukalasai.lineTo(s2cel2W, s2cel2H);
    kumukalasai.fill();
  }
  const vemaiSefini = s2cel2W / kozuVem2;
  for ( let tanekK2fe = 0o0; tanekK2fe < 0o2; tanekK2fe++ ) {
    for ( let vemaiK2fe = 0o0; vemaiK2fe < kozuVem2; vemaiK2fe++ ) {
      const raq = ( vemaiK2fe + tanekK2fe / 0o2 + 0o1/0o4 ) * vemaiSefini, kaq = s2cel2H - 0o110 + tanekK2fe * 0o60;
      k2fB6qai(raq, kaq, vemaiSefini / 0o2 - 0o4, 0o24, kaweh2[0o3]);
      k2fB6qai(raq, kaq, vemaiSefini / 0o2 - 0o11, 0o16, kaweh2[0o2]);
    }
  }
}

export const kf2SlafCac2sex = ve3aqTahaq((): THREE.CanvasTexture =>
  kf2Qa5esc2Tahaq(s2cel2W, s2cel2H, ( kumukalasai ) => k2fS2cel2(kumukalasai, S2CEL2HAWEH2), [ 0o1, 0o1 ], { s2haba: 0o4 }));
