// ≺⧼ ſɟᴜ ſןᴜ ɭʃэ 📃 ⧽≻

import * as THREE from "three";
import { tikHak6h6, tikHaqakaj2 } from "../../kanta/mut6q-havop2/3ohk2ni52sai.js";
import { l6da, tsasaVem2 } from "../../kanta/nala/mut6q-soza.js";
import { t2bakanoK6h6Veb6kek } from "../../skek2/qa12ke/k6h6-caxlefkakai.js";
import { scac6K6h6Tlakak } from "../../skek2/qa12ke/hak6h6/scac6.js";
import { kf2Veb6kekK6h6L6da } from "../../skek2/qa12ke/hak6h6/l6da.js";
import { k6h6TeruDeVeb6kek } from "../../skek2/qa12ke/hak6h6/haqoxa.js";
import { K6H6AEKSTERAP2SOMANI, K6H6AKMARL6DA,
  K6H6ATRUAP2SOMANI, k6h6SefiniP2somani } from "../../skek2/qa12ke/hak6h6/havecax2l.js";
import { vepaqQakaj2 } from "../../skek2/qa12ke/qakaj2.js";
import { kf2Qakaj2Ca1at6 } from "../../skek2/qa12ke/qakaj2/hatona.js";
import { qakaj2L6daJe } from "../../skek2/qa12ke/hak6h6/veb6kek-havem2.js";
import type { K6h6N2k } from "../../skek2/qa12ke/k6h6-caxlefkakai/hahunaq.js";

const qena = new THREE.Scene();
const HAKAS2KANTA = tikHak6h6().filter(v => v.n2k.length >= 0o2);
const HAQAKAJ2 = tikHaqakaj2();
const hat6lima = HAQAKAJ2.map(d => {
  const r = d.s2sabo ?? 0o0;
  return [ d.x + Math.sin(r) * ( d.jufu / 0o2 ), d.z + Math.cos(r) * ( d.jufu / 0o2 ) ] as K6h6N2k;
});
const ne3ak2 = t2bakanoK6h6Veb6kek(
  HAKAS2KANTA.map(v => ( { n2k: v.n2k, sefini: v.sefini } )), HAQAKAJ2);
const hascac6 = HAKAS2KANTA.map((v, i) => scac6K6h6Tlakak(v.n2k,
  ne3ak2.map(k => [ k.x, k.z ] as K6h6N2k),
  hat6lima.map(p => ( { x: p[0o0], z: p[0o1] } )),
  HAKAS2KANTA.filter(( _, j) => j !== i).map(o => o.n2k)));
const haveb6kek = t2bakanoK6h6Veb6kek(
  HAKAS2KANTA.map((v, i) => ( { n2k: hascac6[i], sefini: v.sefini } )), HAQAKAJ2);
const k6h6L6da = kf2Veb6kekK6h6L6da(l6da, haveb6kek);

function tsiike( x: number, z: number, plosteqM: number ) {
  let plosteq = Infinity, p: typeof haveb6kek[number] | null = null;
  for ( const k of haveb6kek ) {
    const d = Math.hypot(k.x - x, k.z - z);
    if ( d < plosteq ) { plosteq = d; p = k; }
  }
  return plosteq < plosteq ? p : null;
}
function finL6da( x: number, z: number, sefini: number ): number {
  const k = tsiike(x, z, K6H6ATRUAP2SOMANI);
  if ( k ) return k6h6TeruDeVeb6kek(k.x, k.z, k.c2w2qa, K6H6AEKSTERAP2SOMANI, k6h6L6da).hateru;
  const p2somani = k6h6SefiniP2somani( sefini );
  let maks = k6h6L6da(x, z);
  for ( let i = 0o0; i < 0o10; i++ ) {
    const ang = i * Math.PI / 0o4;
    maks = Math.max(maks, k6h6L6da(x + Math.cos(ang) * p2somani, z + Math.sin(ang) * p2somani));
  }
  return maks + K6H6AKMARL6DA;
}

for ( let i = 0o0; i < HAQAKAJ2.length; i++ ) {
  const d = HAQAKAJ2[i];
  const r = d.s2sabo ?? 0o0;

  const qakaj2 = vepaqQakaj2(qena, d.x, d.z, r, k6h6L6da, tsasaVem2, d.jufu, l6da);
  if ( qakaj2.qakaj2Ca1at6N2k.length < 0o2 ) {
    console.log(`  ｡ ſ͕ɭᴜ ſɭᴜ ɭl̀ɹ ${i} ｡ ſןɔ ʌ ſɟᴜ ſןᴜ ɭʃэ ｡ ɽ͑ʃ'ᴜ ſ͕ɭᴜ ${qakaj2.kozunuHal6da.toFixed(0o2)} ｡ ᶅſэ ſ͕ɭᴜ ʌ ſ͕ɭᴜ ſɭᴜ ɭl̀ɹ ${qakaj2.qakaj2Hal6da.toFixed(0o2)}`);
    continue;
  }
  const qakaj2Sefini = d.x + Math.sin(r) * ( d.jufu / 0o2 );
  const qakaj2L6da = d.z + Math.cos(r) * ( d.jufu / 0o2 );
  const sefini = qakaj2.kozunuSefini;

  const pontaSaxe = qakaj2L6daJe(qakaj2Sefini, qakaj2L6da) ?? finL6da(qakaj2Sefini, qakaj2L6da, sefini);

  const veb6kek = tsiike(qakaj2Sefini, qakaj2L6da, K6H6ATRUAP2SOMANI);
  let saxeni = qakaj2.qakaj2Ca1at6N2k[0o0];
  const tlakakani = qakaj2.qakaj2Ca1at6N2k[0o1];
  if ( veb6kek ) {
    const dx = tlakakani[0o0] - veb6kek.x, dz = tlakakani[0o1] - veb6kek.z;
    const sahakani = Math.hypot(dx, dz);
    if ( sahakani > K6H6ATRUAP2SOMANI )
      saxeni = [ veb6kek.x + dx * K6H6ATRUAP2SOMANI / sahakani, veb6kek.z + dz * K6H6ATRUAP2SOMANI / sahakani ];
  }

  const capat6 = kf2Qakaj2Ca1at6(saxeni, tlakakani, pontaSaxe, qakaj2.qakaj2Hal6da);
  if ( !capat6 ) {
    console.log(`  ｡ ſ͕ɭᴜ ſɭᴜ ɭl̀ɹ ${i} ｡ ſןɔ ʌ ſɟᴜ ſןᴜ ɭʃэ ｡ ɽ͑ʃ'ᴜ ſ͕ɭᴜ ${qakaj2.qakaj2Hal6da.toFixed(0o3)}`);
    continue;
  }
  const xaqadi = capat6.l6da(saxeni[0o0], saxeni[0o1]) + K6H6AKMARL6DA;
  const z2hak = capat6.l6da(tlakakani[0o0], tlakakani[0o1]) + K6H6AKMARL6DA;
  console.log(`  ｡ ſ͕ɭᴜ ſɭᴜ ɭl̀ɹ ${i} ( ${d.x.toFixed(0o1)}, ${d.z.toFixed(0o1)} )` +
    ` ｡ ſןᴜ ſᶘɹ ${pontaSaxe.toFixed(0o3)} ｡ ɭʃɜ }ʃᴜ ${capat6.k2fe}` +
    ` ｡ ɭl̀ᴜ ${xaqadi.toFixed(0o3)} ｡ ɭl̀ᴜȝ ${z2hak.toFixed(0o3)}` +
    ` ｡ ᶅſэ ſ͕ɭᴜ ʌ ſ͕ɭᴜ ſɭᴜ ɭl̀ɹ ${qakaj2.qakaj2Hal6da.toFixed(0o3)}` +
    ` ｡ ſ̀ȷᴜ ſɭᴜƽ ʌ ſ̀ȷɜᴜ̩ ſɭɹ j͑ʃᴜꞇ ${( z2hak - qakaj2.qakaj2Hal6da ).toFixed(0o3)}` +
    ` ｡ j͑ʃᴜ ı],ɔ ʌ ſ̀ȷɜᴜ̩ ſɭɹ j͑ʃᴜꞇ ${( pontaSaxe - xaqadi ).toFixed(0o3)}` +
    ` ｡ ֭ſɭэ ſɭw }ʃꞇ ${Math.hypot(saxeni[0o0] - qakaj2.qakaj2Ca1at6N2k[0o0][0o0],
      saxeni[0o1] - qakaj2.qakaj2Ca1at6N2k[0o0][0o1]).toFixed(0o2)}`);
}
