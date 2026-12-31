// ≺⧼ ſᶘᴜ j͑ʃᴜ 📃 ⧽≻

import * as THREE from "three";
import { vepaqKnat6keqanuitanTsasa } from "../../skek2/qa12ke/1asa.js";
import { vek2feTsasa as vek2feTsasaSef4 } from "../../kanta/nala/1asa-vek2fe.js";
import { vek2feTsasa as vek2feTsasaH2y2k } from "./h2y2k-1asavek2fe.js";
import type { LasKek2 } from "../../kanta/nala/1asa-vek2fe.js";
import { nex2caL6da } from "../../kanta/nala/mut6q-soza.js";
import { tikTsasahatsiq, tikAkvaMasko } from "../../kanta/mut6q-havop2/3ohk2ni52sai.js";
import { SKULPTAAKVANIVELO, SKULPTA, SKULPTAORIGINO, SKULPTAPASO }
  from "../../kanta/mut6q-havop2/kxe.js";
import { bsej2kuqQoxa } from "../../skek2/p6kpu/mapqoxa.js";
import { kxeBal2 } from "../../kanta/mut6q-havop2/bal2-s2kanta.js";
import { tbo, knak2fecajasai } from "../../kanta/k2fe/s2cax2l.js";

const K6H6VEK2FE = 0o11;
const bal2 = kxeBal2();
const enQoxa = ( x: number, z: number ) => bsej2kuqQoxa(bal2.qoxa, bal2.pal6, x, z);
const hatsiq = tikTsasahatsiq();
const hatk2ni = tikAkvaMasko();

type Vek2feKek2 = Omit<LasKek2, "hasefiniLas" | "hakaqLas">;

function kf2Vek2fe( vepaqKanta: "h2y2k" | "sef4" ): Vek2feKek2 {
  const vek2feTsasa = vepaqKanta === "h2y2k" ? vek2feTsasaH2y2k : vek2feTsasaSef4;
  return vek2feTsasa(SKULPTA, SKULPTAPASO, SKULPTAORIGINO as [number, number],
    nex2caL6da, enQoxa, hatsiq, hatk2ni,
    { vem2: SKULPTAAKVANIVELO, tsofLas: true });
}

function s2l2meKek2( ale1a: Vek2feKek2, bal2: Vek2feKek2 ): boolean {
  const s2l2meCa3aq = ( ca3aqA: Float32Array | Uint8Array, ca3aqB: Float32Array | Uint8Array ): boolean => {
    if ( ca3aqA.length !== ca3aqB.length ) return false;
    for ( let ruva = 0o0; ruva < ca3aqA.length; ruva++ ) if ( ca3aqA[ruva] !== ca3aqB[ruva] ) return false;
    return true;
  };
  return s2l2meCa3aq(ale1a.k6liqani, bal2.k6liqani) && s2l2meCa3aq(ale1a.havem2, bal2.havem2)
    && s2l2meCa3aq(ale1a.hah6k6, bal2.hah6k6) && s2l2meCa3aq(ale1a.havesukani, bal2.havesukani);
}

const h2y2k = kf2Vek2fe("h2y2k");
const sef4 = kf2Vek2fe("sef4");
console.log(`( ɭʃɹ ʃᴜ ſɭɹ ſןɹ ) ſɭᴜ }ʃᴜȝ ꞁȷ̀ᴜ }ʃꞇ = ${s2l2meKek2(h2y2k, sef4)} ſᶘᴜ j͑ʃᴜ = ${sef4.vop2kekai.hatsasa} ſɭɹ ſןᴜ = ${sef4.vop2kekai.haqar6xe}`);

let c2naH2y2k = Infinity, c2naSef4 = Infinity;
for ( let k6h6 = 0o0; k6h6 < K6H6VEK2FE; k6h6++ ) {
  const ale1aSef4 = ( k6h6 & 0o1 ) === 0o1;
  const stih2 = performance.now();
  if ( ale1aSef4 ) kf2Vek2fe("sef4"); else kf2Vek2fe("h2y2k");
  const stih2Sef4 = performance.now();
  if ( ale1aSef4 ) kf2Vek2fe("h2y2k"); else kf2Vek2fe("sef4");
  const stih2H2y2k = performance.now();
  const dSef4 = ale1aSef4 ? stih2Sef4 - stih2 : stih2H2y2k - stih2Sef4;
  const dH2y2k = ale1aSef4 ? stih2H2y2k - stih2Sef4 : stih2Sef4 - stih2;
  if ( dH2y2k < c2naH2y2k ) c2naH2y2k = dH2y2k;
  if ( dSef4 < c2naSef4 ) c2naSef4 = dSef4;
}
console.log(`( ɭʃɹ ʃᴜ ſɭɹ ſןɹ ) ſᶘᴜ j͑ʃᴜ ｡ ſɭˬɹ }ʃꞇ = ${knak2fecajasai(tbo(c2naH2y2k), 0o6)} He ſɭɔ˞ɜƴ ꞁȷ̀ᴜ }ʃꞇ = ${knak2fecajasai(tbo(c2naSef4), 0o6)} He j͑ʃɔ ֭ſɭɔ }ʃw = ${(c2naH2y2k / c2naSef4).toFixed(0o2)}x`);

const qena = new THREE.Scene();
const tsasaCakamaha = vepaqKnat6keqanuitanTsasa(qena, 0o0, 0o0, 0o200, 0o200, 0o200,
  () => 0o100, () => 0o100,
  ( x, z ) => x >= 0o100 && z >= 0o100 ? 0o0 : 0o200);
const tsasaHavecax2l = tsasaCakamaha.caxlefkakai.geometry.getIndex()!;
if ( tsasaHavecax2l.count !== 0o30 ) {
  throw new Error(`( ſ̀ȷɜᴜ̩ ſɭɹ }ʃꞇ ) ſᶘᴜ j͑ʃᴜ ʌ j͑ʃɜ j͑ʃƨɹ ${tsasaHavecax2l.count} ｡ ꞙɭɔ ʌ ꞙɭцɔ`);
}
console.log(`( ɭʃɹ ʃᴜ ſɭɹ ſןɹ ) ſᶘᴜ j͑ʃᴜ ſɭɹ ſןᴜ=ꞙɭэ/ꞙɭıı ſ͕ɭɜ ɭʃɹ ı],ɔ = ${tsasaHavecax2l.count / 0o3} ✅`);
