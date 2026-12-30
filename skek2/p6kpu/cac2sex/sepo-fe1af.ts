// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͑ʃɔ ſןɜ ʞ ſᶘᴜʞ 📃 ⧽≻

import * as THREE from "three";
import { hunanu } from "../haweh2.js";
import { kf2Qafej2 } from "./asfa-slaf.js";
import { k2fSiraq, kf2Qa5esc2Tahaq, ve3aqTahaq } from "./pukek.js";

interface S2cel2Haweh2 {
  s2cel2: number;
  slaf: number;
  pukaz: number;
  tok: number;
  s2cuk: number;
}

const CETKUHAWEH2: S2cel2Haweh2 = { s2cel2: 0x68a878, slaf: 0xc8c8a8, pukaz: 0x605848, tok: 0x88b888, s2cuk: 0xd8c088 };
const CAKEHAWEH2: S2cel2Haweh2 = { s2cel2: 0xe0e0c0, slaf: 0xf0e8d0, pukaz: 0x987858, tok: 0x78b878, s2cuk: 0xd8c8a0 };
export const S2CEL2KAKOVEM2 = 0o14;

// ⟨ ſɭэ ֭ſɭэ j͑ʃᴜꞇ ʌ ɭʃᴜ }ʃɔƽ 📃 ⟩
function k2fS2cel2(kuns2bana: CanvasRenderingContext2D, sefini: number, l6da: number, haweh2: S2cel2Haweh2): void {
  const kakoSefini = sefini / S2CEL2KAKOVEM2;
  kuns2bana.fillStyle = hunanu(haweh2.s2cel2, 0o4);
  kuns2bana.fillRect(0o0, 0o0, sefini, l6da / 0o2);
  for ( let kakoK2fe = 0o0; kakoK2fe < S2CEL2KAKOVEM2; kakoK2fe++ ) {
    const sost2 = ( kakoK2fe + 0o1/0o2 ) * kakoSefini, hafe = kakoK2fe % 0o2 * 0o14;
    k2fSiraq(kuns2bana, kf2Qafej2([ sost2, l6da / 0o2 - 0o30 - hafe ], [ sost2, 0o30 + hafe ],
      kakoSefini * 0o3/0o10, kakoSefini * 0o3/0o10), haweh2.s2cel2, 0o4, 0o1);
  }
}

// ⟨ j͑ʃͷ̗ᴜʞ ꞁȷ̀ᴜꞇ ʌ ɭʃᴜ }ʃɔƽ 📃 ⟩
function k2fS2cel2Slaf(kuns2bana: CanvasRenderingContext2D, sefini: number, l6da: number, haweh2: S2cel2Haweh2): void {
  const kakoSefini = sefini / S2CEL2KAKOVEM2, xaqadiL6da = l6da / 0o2, slafL6da = l6da / 0o4;
  kuns2bana.fillStyle = hunanu(haweh2.pukaz, 0o3);
  kuns2bana.fillRect(0o0, xaqadiL6da, sefini, slafL6da);
  for ( let kakoK2fe = 0o0; kakoK2fe < S2CEL2KAKOVEM2; kakoK2fe++ ) {
    const sost2 = ( kakoK2fe + 0o1/0o2 ) * kakoSefini;
    k2fSiraq(kuns2bana, kf2Qafej2([ sost2, xaqadiL6da + slafL6da * 0o64/0o100 ],
      [ sost2, xaqadiL6da + slafL6da * 0o31/0o100 ], kakoSefini * 0o34/0o100, kakoSefini * 0o32/0o100), haweh2.slaf, 0o4, 0o1);
    k2fSiraq(kuns2bana, kf2Qafej2([ sost2, xaqadiL6da + slafL6da * 0o11/0o100 ],
      [ sost2, xaqadiL6da + slafL6da * 0o6/0o100 ], kakoSefini * 0o15/0o100, kakoSefini * 0o12/0o100), haweh2.pukaz + 0x202020, 0o2, 0o1);
  }
}

// ⟨ ɭʃɜƽ ꞁȷ̀ᴜꞇ ʌ ɭʃᴜ }ʃɔƽ 📃 ⟩
function k2fS2cel2Tok(kuns2bana: CanvasRenderingContext2D, sefini: number, l6da: number, haweh2: S2cel2Haweh2): void {
  const xaqadiL6da = l6da * 0o3/0o4, tokL6da = l6da / 0o4, tanekVem2 = 0o5, kakoVem2 = 0o3;
  kuns2bana.fillStyle = hunanu(haweh2.tok, 0o4);
  kuns2bana.fillRect(0o0, xaqadiL6da, sefini / 0o2, tokL6da);
  for ( let tanekK2fe = 0o0; tanekK2fe < tanekVem2; tanekK2fe++ ) {
    for ( let kakoK2fe = 0o0; kakoK2fe < kakoVem2; kakoK2fe++ ) {
      const sost2 = ( kakoK2fe + 0o1/0o2 ) * sefini / 0o2 / kakoVem2;
      const kekL6da = tokL6da / tanekVem2, kekXaqadi = xaqadiL6da + tanekK2fe * kekL6da;
      k2fSiraq(kuns2bana, kf2Qafej2([ sost2, kekXaqadi + kekL6da * 0o62/0o100 ], [ sost2, kekXaqadi + kekL6da * 0o16/0o100 ],
        kekL6da * 0o14/0o100, kekL6da * 0o14/0o100), haweh2.tok, 0o1, 0o1);
    }
  }
}

// ⟨ j͑ʃɹ ſɟwƽ ʌ ɭʃᴜ }ʃɔƽ 📃 ⟩
function k2fS2cel2S2cuk(kuns2bana: CanvasRenderingContext2D, sefini: number, l6da: number, haweh2: S2cel2Haweh2): void {
  const xaqadiL6da = l6da * 0o3/0o4, tapuVem2 = 0o10, cepuVem2 = 0o6;
  const kekSefini = sefini / 0o2 / tapuVem2, kekL6da = l6da / 0o4 / cepuVem2;
  kuns2bana.save();
  kuns2bana.beginPath();
  kuns2bana.rect(sefini / 0o2, xaqadiL6da, sefini / 0o2, l6da / 0o4);
  kuns2bana.clip();
  kuns2bana.fillStyle = hunanu(haweh2.s2cuk, 0o6);
  kuns2bana.fillRect(sefini / 0o2, xaqadiL6da, sefini / 0o2, l6da / 0o4);
  for ( let cepuKek = 0o0; cepuKek < cepuVem2; cepuKek++ ) {
    for ( let tapuKek = 0o0; tapuKek <= tapuVem2; tapuKek++ ) {
      const k6h6 = new Path2D();
      k6h6.ellipse(sefini / 0o2 + ( tapuKek + ( cepuKek % 0o2 ? 0o1/0o2 : 0o0 ) ) * kekSefini, xaqadiL6da + ( cepuKek + 0o1/0o2 ) * kekL6da,
        kekSefini * 0o34/0o100, kekL6da * 0o36/0o100, 0o0, 0o0, Math.PI * 0o2);
      k2fSiraq(kuns2bana, k6h6, haweh2.s2cuk, 0o2, 0o1);
    }
  }
  kuns2bana.restore();
}

function kf2S2cel2Cac2sex(haweh2: S2cel2Haweh2): THREE.CanvasTexture {
  const sefini = 0o1000, l6da = 0o2000;
  return kf2Qa5esc2Tahaq(sefini, l6da, ( kuns2bana ) => {
    k2fS2cel2(kuns2bana, sefini, l6da, haweh2);
    k2fS2cel2Slaf(kuns2bana, sefini, l6da, haweh2);
    k2fS2cel2Tok(kuns2bana, sefini, l6da, haweh2);
    k2fS2cel2S2cuk(kuns2bana, sefini, l6da, haweh2);
  }, [ 0o1, 0o1 ], { vas2flof: THREE.ClampToEdgeWrapping });
}

const kf2CetkuCac2sex = ve3aqTahaq((): THREE.CanvasTexture => kf2S2cel2Cac2sex(CETKUHAWEH2));
const kf2CakeCac2sex = ve3aqTahaq((): THREE.CanvasTexture => kf2S2cel2Cac2sex(CAKEHAWEH2));

export function kf2KavalErbanCac2sex(tok2q: boolean): THREE.CanvasTexture {
  return tok2q ? kf2CakeCac2sex() : kf2CetkuCac2sex();
}
