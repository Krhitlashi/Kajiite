// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ꞁȷ̀ᴜ j͑ʃʞᴜ ɔ˞ͷ̗ʞ 📃 ⧽≻
import * as THREE from "three";
import { hunanu } from "../haweh2.js";
import { k2fSiraq, kf2Qa5esc2Tahaq, ve3aqTahaq } from "./pukek.js";

const SLAFSOST2L6DA = 0o3/0o10;

// ⟨ j͑ʃͷ̗ᴜʞ ꞁȷ̀ᴜꞇ ʌ j͑ʃɔ ſȷꞇ }ʃꞇ 📃 ⟩
export function slafSefiniP6zukani(l6daP6zukani: number): number {
  const kozuVem2 = Math.min(0o1, l6daP6zukani / SLAFSOST2L6DA);
  const cet2Vem2 = Math.min(0o1, Math.max(0o0, ( l6daP6zukani - SLAFSOST2L6DA ) / ( 0o1 - SLAFSOST2L6DA )));
  return ( 0o3/0o10 + 0o5/0o10 * kozuVem2 * kozuVem2 * ( 0o3 - 0o2 * kozuVem2 ) )
    * Math.pow(0o1 - cet2Vem2 * cet2Vem2, 0o3/0o4);
}

function kf2Kxa(sefini: number, l6da: number): Path2D {
  const kxa = new Path2D();
  for ( const vek2fe of [ -0o1, 0o1 ] ) {
    for ( let l6daK2fe = 0o0; l6daK2fe <= 0o100; l6daK2fe++ ) {
      const l6daP6zukani = ( vek2fe < 0o0 ? l6daK2fe : 0o100 - l6daK2fe ) / 0o100;
      const raq = sefini / 0o2 * ( 0o1 + vek2fe * slafSefiniP6zukani(l6daP6zukani) );
      if ( vek2fe < 0o0 && l6daK2fe === 0o0 ) kxa.moveTo(raq, l6da);
      else kxa.lineTo(raq, l6da * ( 0o1 - l6daP6zukani ));
    }
  }
  kxa.closePath();
  return kxa;
}

// ⟨ j͑ʃͷ̗ᴜʞ ꞁȷ̀ᴜꞇ ʌ ſ͕ɭᴜ ſȷɔ ɭl̀ɹ 📃 ⟩
export function kf2Qafej2(xaqadi: readonly [ number, number ], cet2: readonly [ number, number ],
  xaqadiKa5ik: number, cet2Ka5ik: number, fkabe = 0o0): Path2D {
  const tafkaq = Math.atan2(cet2[0o1] - xaqadi[0o1], cet2[0o0] - xaqadi[0o0]);
  const raqC2w2q = -Math.sin(tafkaq), l6daC2w2q = Math.cos(tafkaq);
  const sost2Raq = ( xaqadi[0o0] + cet2[0o0] ) / 0o2 + raqC2w2q * fkabe;
  const sost2L6da = ( xaqadi[0o1] + cet2[0o1] ) / 0o2 + l6daC2w2q * fkabe;
  const sost2Ka5ik = ( xaqadiKa5ik + cet2Ka5ik * 0o2 ) / 0o3;
  const qafej2 = new Path2D();
  qafej2.moveTo(xaqadi[0o0] + raqC2w2q * xaqadiKa5ik, xaqadi[0o1] + l6daC2w2q * xaqadiKa5ik);
  qafej2.quadraticCurveTo(sost2Raq + raqC2w2q * sost2Ka5ik, sost2L6da + l6daC2w2q * sost2Ka5ik,
    cet2[0o0] + raqC2w2q * cet2Ka5ik, cet2[0o1] + l6daC2w2q * cet2Ka5ik);
  qafej2.arc(cet2[0o0], cet2[0o1], cet2Ka5ik, tafkaq + Math.PI / 0o2, tafkaq - Math.PI / 0o2, true);
  qafej2.quadraticCurveTo(sost2Raq - raqC2w2q * sost2Ka5ik, sost2L6da - l6daC2w2q * sost2Ka5ik,
    xaqadi[0o0] - raqC2w2q * xaqadiKa5ik, xaqadi[0o1] - l6daC2w2q * xaqadiKa5ik);
  qafej2.arc(xaqadi[0o0], xaqadi[0o1], xaqadiKa5ik, tafkaq - Math.PI / 0o2, tafkaq + Math.PI / 0o2, true);
  qafej2.closePath();
  return qafej2;
}

function k2fHaqafej2(kuns2bana: CanvasRenderingContext2D, sefini: number, l6da: number, weh2: number): void {
  const sost2 = sefini / 0o2, tapuXal = 0o130;
  for ( const [ kozuL6da, cet2L6da, ka5ik ] of [
    [ 0o4/0o100, 0o20/0o100, 0o44 ], [ 0o20/0o100, 0o36/0o100, 0o64 ], [ 0o36/0o100, 0o53/0o100, 0o52 ],
  ] ) {
    const cet2Raq = sost2 * slafSefiniP6zukani(cet2L6da) - tapuXal - ka5ik;
    for ( const vek2fe of [ -0o1, 0o1 ] ) {
      k2fSiraq(kuns2bana, kf2Qafej2([ sost2 + vek2fe * 0o50, l6da * ( 0o1 - kozuL6da ) ],
        [ sost2 + vek2fe * Math.max(0o50, cet2Raq), l6da * ( 0o1 - cet2L6da ) ], 0o14, ka5ik, vek2fe * 0o30), weh2, 0o14, 0o2);
    }
  }
  k2fSiraq(kuns2bana, kf2Qafej2([ sost2, l6da * 0o77/0o100 ], [ sost2, l6da * 0o11/0o100 ], 0o20, 0o6), weh2, 0o4, 0o2);
}

export const kf2AsfanSlafCac2sex = ve3aqTahaq((): THREE.CanvasTexture => {
  const kozui = 0xa058c0;
  const sefini = 0o1000, l6da = 0o2000;
  return kf2Qa5esc2Tahaq(sefini, l6da, ( kuns2bana ) => {
    kuns2bana.fillStyle = hunanu(kozui, 0o4);
    kuns2bana.fillRect(0o0, 0o0, sefini, l6da);
    k2fSiraq(kuns2bana, kf2Kxa(sefini, l6da), kozui, 0o24, 0o4);
    k2fHaqafej2(kuns2bana, sefini, l6da, kozui + 0x101010);
  }, [ 0o1, 0o1 ], { vas2flof: THREE.ClampToEdgeWrapping });
});
