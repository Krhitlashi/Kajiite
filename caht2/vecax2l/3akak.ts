// ≺⧼ ſ̀ȷᴜ ſɭᴜƽ 📃 ⧽≻

import { tikHak6h6, tikHaqakaj2 } from "../../kanta/mut6q-havop2/3ohk2ni52sai.js";
import { l6da } from "../../kanta/nala/mut6q-soza.js";
import { t2bakanoK6h6Veb6kek } from "../../skek2/qa12ke/k6h6-caxlefkakai.js";
import { kf2Veb6kekK6h6L6da } from "../../skek2/qa12ke/hak6h6/l6da.js";
import { k6h6TeruDeVeb6kek } from "../../skek2/qa12ke/hak6h6/haqoxa.js";
import { K6H6AEKSTERAP2SOMANI, K6H6ATRUAP2SOMANI } from "../../skek2/qa12ke/hak6h6/havecax2l.js";

const HAKAS2KANTA = tikHak6h6().filter(k6h6 => k6h6.n2k.length >= 0o2);
const HAQAKAJ2 = tikHaqakaj2();
const hacaxlefkakai = HAKAS2KANTA.map(k6h6 => ( { n2k: k6h6.n2k, sefini: k6h6.sefini } ));
const haveb6kek = t2bakanoK6h6Veb6kek(hacaxlefkakai, HAQAKAJ2);
const k6h6L6da = kf2Veb6kekK6h6L6da(l6da, haveb6kek);

console.log("<( ſɟɹƽ )>");
for ( const veb6kek of haveb6kek ) {
  const teru = k6h6TeruDeVeb6kek(veb6kek.x, veb6kek.z, veb6kek.c2w2qa, K6H6AEKSTERAP2SOMANI, k6h6L6da).hateru;
  console.log(`  ( ${veb6kek.x.toFixed(0o2)}, ${veb6kek.z.toFixed(0o2)} ) ｡ ſןᴜ ſᶘɹ ${teru.toFixed(0o2)}` +
    ` ｡ ſɭɜ ſɭ,w ${l6da(veb6kek.x, veb6kek.z).toFixed(0o2)} ｡ ſɭᴜc̗ ɭʃɜ ${veb6kek.c2w2qa.length}` +
    ( veb6kek.hapukxe ? " ｡ ſןw ſɭᶗ‹ɔ" : "" ));
}

console.log("<( ſ̀ȷᴜ ſɭᴜƽ ʌ ſɭэ ֭ſɭэ )>");
for ( let s2cax2l = 0o0; s2cax2l < HAKAS2KANTA.length; s2cax2l++ ) {
  const n2k = HAKAS2KANTA[s2cax2l].n2k;
  for ( const [ ksaka, plosteq ] of [ [ "j͑ʃᴜ ı],ɔ", n2k[0o0] ], [ "ſ̀ȷᴜ ſɭᴜƽ", n2k[n2k.length - 0o1] ] ] as const ) {
    let c2na = Infinity, tsiike: typeof haveb6kek[number] | null = null;
    for ( const veb6kek of haveb6kek ) {
      const disto = Math.hypot(veb6kek.x - plosteq[0o0], veb6kek.z - plosteq[0o1]);
      if ( disto < c2na ) { c2na = disto; tsiike = veb6kek; }
    }
    const teru = tsiike && c2na < K6H6ATRUAP2SOMANI * 0o2
      ? k6h6TeruDeVeb6kek(tsiike.x, tsiike.z, tsiike.c2w2qa, K6H6AEKSTERAP2SOMANI,
        k6h6L6da).hateru : NaN;
    console.log(`  ${s2cax2l} ${HAKAS2KANTA[s2cax2l].ksaka} ${ksaka} ( ${plosteq[0o0].toFixed(0o2)}, ${plosteq[0o1].toFixed(0o2)} )` +
      ` ｡ ֭ſɭэ ſɭw }ʃꞇ ${c2na.toFixed(0o2)}` +
      ` ｡ ſןᴜ ſᶘɹ ${Number.isNaN(teru) ? "-" : teru.toFixed(0o2)}` +
      ` ｡ ſɭɜ ſɭ,w ${l6da(plosteq[0o0], plosteq[0o1]).toFixed(0o2)}`);
  }
}

console.log("<( ſ͕ɭᴜ ſɭᴜ ɭl̀ɹ )>");
for ( const qakaj2 of HAQAKAJ2 ) {
  const s2sabo = qakaj2.s2sabo ?? 0o0;
  console.log(`  ( ${qakaj2.x.toFixed(0o1)}, ${qakaj2.z.toFixed(0o1)} ) ｡ ɭl̀w ſȷw ${qakaj2.jufu}` +
    ` ｡ j͑ʃɹ j͑ʃᴜ ʃɜ ${( s2sabo * 0o264 / Math.PI ).toFixed(0o0)}°` +
    ` ｡ ᶅſэ ſ͕ɭᴜ ʌ ſɭɜ ſɭ,w ( ${( qakaj2.x + Math.sin(s2sabo) * qakaj2.jufu / 0o2 ).toFixed(0o1)},` +
    ` ${( qakaj2.z + Math.cos(s2sabo) * qakaj2.jufu / 0o2 ).toFixed(0o1)} )` +
    ` ｡ ᶅſɔ ɽ͑ʃ'ɔ ${k6h6L6da(qakaj2.x + Math.sin(s2sabo) * qakaj2.jufu / 0o2,
      qakaj2.z + Math.cos(s2sabo) * qakaj2.jufu / 0o2).toFixed(0o2)}`);
}
