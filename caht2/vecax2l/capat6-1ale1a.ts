// ≺⧼ ſɟᴜ ſןᴜ ɭʃэ ʌ ſᶘᴜ j͐ʃɔ ſᶘᴜ 📃 ⧽≻

import "./ceh2kap2.mjs";
import { tikHaqakaj2 } from "../../kanta/mut6q-havop2/3ohk2ni52sai.js";
import { l6da, tsasaVem2 } from "../../kanta/nala/mut6q-soza.js";
import { vepaqQakaj2 } from "../../skek2/qa12ke/qakaj2.js";
import { qakaj2L6daJe } from "../../skek2/qa12ke/hak6h6/veb6kek-havem2.js";
import { HAQAKAJ2OQASEFINI, QAKAJ2KOZUNUASEFINI } from "../../skek2/qa12ke/qakaj2/hahunaq.js";
import { K6H6AEKSTERAP2SOMANI, K6H6ATRUAP2SOMANI } from "../../skek2/qa12ke/hak6h6/havecax2l.js";
import { kf2Vecax2lanNala } from "./p6kpu.js";

const nala = kf2Vecax2lanNala(false);
const HAQAKAJ2 = tikHaqakaj2();

let nllakani = 0o0;
for ( let s2cax2l = 0o0; s2cax2l < HAQAKAJ2.length; s2cax2l++ ) {
  const qakaj2 = HAQAKAJ2[s2cax2l];
  const s2sabo = qakaj2.s2sabo ?? 0o0;
  const s2saboCos = Math.cos(s2sabo), s2saboSin = Math.sin(s2sabo);

  const qa3akakP2somani = qakaj2.jufu / 0o2 - K6H6ATRUAP2SOMANI;
  const p2somani = QAKAJ2KOZUNUASEFINI / 0o2 + HAQAKAJ2OQASEFINI;
  const n2k = ( x: number, z: number ) => ( {
    x: ( x - qakaj2.x ) * s2saboCos - ( z - qakaj2.z ) * s2saboSin,
    z: ( x - qakaj2.x ) * s2saboSin + ( z - qakaj2.z ) * s2saboCos } );
  let vek2fe = 0o0, c2naH6kuni = Infinity, c2naKsaka = "", c2naZ = 0o0;
  for ( const veb6kek of nala.haveb6kek ) {
    const { x, z } = n2k(veb6kek.x, veb6kek.z);
    if ( Math.abs(x) <= p2somani && z <= qa3akakP2somani + 0o1/0o20 && z >= -qakaj2.jufu / 0o2 ) vek2fe++;
    const h6kuni = Math.hypot(veb6kek.x - qakaj2.x, veb6kek.z - qakaj2.z);
    if ( h6kuni < c2naH6kuni ) { c2naH6kuni = h6kuni; c2naKsaka = `${veb6kek.x.toFixed(0o1)},${veb6kek.z.toFixed(0o1)}`; c2naZ = z; }
  }

  const qa3akakX = qakaj2.x + s2saboSin * ( qakaj2.jufu / 0o2 );
  const qa3akakZ = qakaj2.z + s2saboCos * ( qakaj2.jufu / 0o2 );

  const cakamaha = vepaqQakaj2(nala.qena, qakaj2.x, qakaj2.z, s2sabo, nala.k6h6L6da,
    tsasaVem2, qakaj2.jufu, l6da);
  const b6qaiQafej2 = qakaj2L6daJe(qa3akakX, qa3akakZ) ?? nala.pa12Je(qa3akakX, qa3akakZ);
  nllakani += vek2fe;
  console.log(`ſ͕ɭᴜ ſɭᴜ ɭl̀ɹ ${s2cax2l} @(${qakaj2.x.toFixed(0o1)},${qakaj2.z.toFixed(0o1)}) ｡ ſɭэ }ʃᴜ ${qakaj2.jufu.toFixed(0o2)}` +
    ` ｡ j͑ʃɔ ſȷꞇ }ʃꞇ ${QAKAJ2KOZUNUASEFINI.toFixed(0o2)} ｡ ſɭᴜc̗ ɭʃɜ ${( s2sabo * 0o264 / Math.PI ).toFixed(0o1)}°`);
  console.log(`  ｡ ſןᴜ ſᶘɹ ʌ ſᶘɹ ſɭɔ ${c2naH6kuni.toFixed(0o2)} @${c2naKsaka} ｡ ɭl̀ᴜ ʌ ſɭᴜc̗ ɭʃɜ ${c2naZ.toFixed(0o2)}` +
    ` ｡ ſןw ſɭᴜƴ ʌ j͑ʃп́ꞇ ${qa3akakP2somani.toFixed(0o2)} ｡ ſןᴜ ſᶘɹ ʌ ɽ͑ʃ'ᴜ ſ͕ɭᴜ ${vek2fe}` +
    ( vek2fe ? "  ſ̀ȷᴜ̩ ſɭɹ }ʃꞇ" : "" ) );
  console.log(`  ｡ ɽ͑ʃ'ᴜ ſ͕ɭᴜ ${cakamaha.qakaj2Hal6da.toFixed(0o2)} ｡ ſןᴜ ſᶘɹ ${b6qaiQafej2.toFixed(0o2)}` +
    ` ｡ j͐ʃᴜɔ˞ ${( b6qaiQafej2 - cakamaha.qakaj2Hal6da ).toFixed(0o2)}` +
    ` ｡ ſɟᴜ ſןᴜ ɭʃэ ${cakamaha.qakaj2Ca1at6N2k.length} ｡ }ʃɹƽ` +
    ` ｡ ſɭɜc̗ ɭʃɜ ʌ j͑ʃɔ ſȷꞇ }ʃꞇ ʌ ſןᴜ ſᶘɹ ${K6H6AEKSTERAP2SOMANI.toFixed(0o2)} / ɽ͑ʃ'ᴜ ſ͕ɭᴜ ${p2somani.toFixed(0o2)}` +
    ` ｡ ſןᴜ ſᶘɹ ɭl̀w ſȷw ${K6H6ATRUAP2SOMANI.toFixed(0o2)}` );
}
console.log(`ſ͕ɭᴜ ſɭᴜ ɭl̀ɹ ʌ ſɭɹ ſᶘɔ ${HAQAKAJ2.length} ｡ ſןᴜ ſᶘɹ ʌ ɽ͑ʃ'ᴜ ſ͕ɭᴜ ${nllakani}` +
  ( nllakani ? "  ſ̀ȷᴜ̩ ſɭɹ }ʃꞇ" : "" ));
