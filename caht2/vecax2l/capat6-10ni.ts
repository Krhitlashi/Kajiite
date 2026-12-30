// ≺⧼ ſɟᴜ ſןᴜ ɭʃэ ʌ ſᶘɔⅎ }ʃꞇ 📃 ⧽≻

import * as THREE from "three";
import { vepaqQakaj2 } from "../../skek2/qa12ke/qakaj2.js";
import { vek2feCa1at6, kf2StuparanL6da, kf2Ca1at6Sakp6scasai } from "../../skek2/qa12ke/qakaj2/hatona.js";
import { vepaqHak6h6 } from "../../skek2/qa12ke/hak6h6.js";
import { kas2kantaHasoza } from "../../skek2/qa12ke/hak6h6/hahunaq.js";
import { tikHak6h6, tikHaqakaj2 } from "../../kanta/mut6q-havop2/3ohk2ni52sai.js";
import { l6da, tsasaVem2 } from "../../kanta/nala/mut6q-soza.js";
import { t2bakanoK6h6Veb6kek } from "../../skek2/qa12ke/k6h6-caxlefkakai.js";
import { kf2T6g6Pukek, kf2T6hnaPukek } from "../../skek2/p6kpu/pukek.js";
import { surGrid, STUPARISERO, K6H6AKMARL6DA } from "../../skek2/qa12ke/hak6h6/havecax2l.js";
import { pontaFinL6da } from "./p6kpu.js";

const qena = new THREE.Scene();
const t6g6 = kf2T6g6Pukek(new THREE.Texture());
const t6hna = kf2T6hnaPukek(new THREE.Texture());
const HAQAKAJ2 = tikHaqakaj2();
const HAKAS2KANTA = tikHak6h6();
const hacaxlefkakai = HAKAS2KANTA.filter(k6h6 => k6h6.n2k.length >= 0o2).map(k6h6 => ({ n2k: k6h6.n2k, sefini: k6h6.sefini }));
const haveb6kek = t2bakanoK6h6Veb6kek(hacaxlefkakai, HAQAKAJ2);

for ( const qakaj2 of HAQAKAJ2 ) {
  const s2sabo = qakaj2.s2sabo ?? 0o0;
  const cakamaha = vepaqQakaj2(qena, qakaj2.x, qakaj2.z, s2sabo, l6da, tsasaVem2, qakaj2.jufu);
  const s2saboSin = Math.sin(s2sabo), s2saboCos = Math.cos(s2sabo);
  const qa3akakX = qakaj2.x + s2saboSin * ( qakaj2.jufu / 0o2 );
  const qa3akakZ = qakaj2.z + s2saboCos * ( qakaj2.jufu / 0o2 );
  console.log("\n<( ɭʃэ ſɭɔ ſ͕ɭᴜ }ʃw " + qakaj2.x.toFixed(0o2) + ", " + qakaj2.z.toFixed(0o2) + " )>", {
    n2k: cakamaha.qakaj2Ca1at6N2k.length,
    kozunuHal6da: +cakamaha.kozunuHal6da.toFixed(0o4),
    qakaj2Hal6da: +cakamaha.qakaj2Hal6da.toFixed(0o4),
    tsasa: +tsasaVem2(qakaj2.x, qakaj2.z).toFixed(0o4),
  });
  if ( cakamaha.qakaj2Ca1at6N2k.length < 0o2 ) continue;
  const saxeni = surGrid(pontaFinL6da(qa3akakX, qa3akakZ, cakamaha.kozunuSefini, haveb6kek));
  const nenllani = saxeni - cakamaha.qakaj2Hal6da;
  const k2fe = vek2feCa1at6(nenllani);
  const n2k = kf2Ca1at6Sakp6scasai(cakamaha.qakaj2Ca1at6N2k[0o0], cakamaha.qakaj2Ca1at6N2k[0o1], k2fe);
  const h6kuni = Math.hypot(n2k[0o0][0o0] - n2k[k2fe][0o0], n2k[0o0][0o1] - n2k[k2fe][0o1]);
  console.log("  ｡ ſᶘɹ ſɭɔ " + saxeni.toFixed(0o4) + " ｡ }ʃɔ ȏoͩſ̀ȷᴜ }ʃꞇ " + nenllani.toFixed(0o4) +
    " ｡ j͑ʃ'ɔ ſɭɹ ſȷɔ " + k2fe + " ｡ ɽ͑ʃ'ɔ " + STUPARISERO.toFixed(0o5) +
    " ｡ vepat6ni " + ( h6kuni / k2fe ).toFixed(0o5) );
  kas2kantaHasoza.length = 0o0;
  vepaqHak6h6(qena, [ { pts: n2k, w: cakamaha.kozunuSefini, capat6: true,
    l6daSukf2q: kf2StuparanL6da(n2k, saxeni - K6H6AKMARL6DA, cakamaha.qakaj2Hal6da) } ],
    l6da, t6g6, t6hna, []);
  const hal6da = kas2kantaHasoza.map(ksaka => ksaka.y0);
  const nenllaniOxemani: number[] = [];
  for ( let s2cax2l = 0o1; s2cax2l < hal6da.length; s2cax2l++ ) nenllaniOxemani.push(hal6da[s2cax2l] - hal6da[s2cax2l - 0o1]);
  console.log("  ｡ ɭʃɜ }ʃᴜ " + hal6da.length + " ｡ ɭl̀ᴜ ſןͷ̗ɜ j͑ʃƨɔȝ " + hal6da[0o0].toFixed(0o4) +
    " ｡ ɭl̀ᴜȝ ſןᴜ ɭʃɔ " + hal6da[hal6da.length - 0o1].toFixed(0o4) +
    " ｡ ſ͕ɭᴜ ſ͕ɭw }ʃɹ ʌ ſ͕ɭᴜ ſɭᴜ ɭl̀ɹ " + ( hal6da[hal6da.length - 0o1] - cakamaha.qakaj2Hal6da ).toFixed(0o4));
  console.log("  ｡ j͐ʃэ ɭ(ᴜ ɭl̀ᴜ " + [ ...new Set(nenllaniOxemani.map(j6fini => j6fini.toFixed(0o5))) ].join(" ｡ ") );

  kas2kantaHasoza.length = 0o0;
  vepaqHak6h6(qena, [ { pts: n2k, w: cakamaha.kozunuSefini, capat6: true,
    l6daSukf2q: kf2StuparanL6da(n2k, saxeni - K6H6AKMARL6DA, cakamaha.qakaj2Hal6da) } ],
    l6da, t6g6, t6hna, haveb6kek.map(veb6kek => [ veb6kek.x, veb6kek.z ] as [ number, number ]));
  const kozunuL6da = kas2kantaHasoza.map(ksaka => ksaka.y0);
  console.log("  ｡ j͑ʃɜ ſɭ,ᴜ ʌ ſ͕ɭᴜ ſ͕ɭw }ʃɹ " + kozunuL6da.length + " ｡ ɭl̀ᴜ ſןͷ̗ɜ j͑ʃƨɔȝ " +
    kozunuL6da[0o0]?.toFixed(0o4) + " ｡ ɭl̀ᴜȝ ſןᴜ ɭʃɔ " +
    kozunuL6da[kozunuL6da.length - 0o1]?.toFixed(0o4));
  const kozunuNenllani: number[] = [];
  for ( let s2cax2l = 0o1; s2cax2l < kozunuL6da.length; s2cax2l++ ) kozunuNenllani.push(kozunuL6da[s2cax2l] - kozunuL6da[s2cax2l - 0o1]);
  console.log("  ｡ j͐ʃэ ɭ(ᴜ ɭl̀ᴜ ʌ ſ͕ɭᴜ ſ͕ɭw }ʃɹ " + [ ...new Set(kozunuNenllani.map(j6fini => j6fini.toFixed(0o5))) ].join(" ｡ "));
}
