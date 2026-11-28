// ≺⧼ ſɭc̗ᴜ ɭʃэ ſɭɔ ſ͕ɭᴜ }ʃw 📃 ⧽≻

import { tikHak6h6 } from "../../kanta/mut6q-havop2/3ohk2ni52sai.js";
import { l6da } from "../../kanta/nala/mut6q-soza.js";
import { kf2NivelanS2qena } from "../../skek2/qa12ke/hak6h6/havem2.js";
import { K6H6ABORDASEFINI } from "../../skek2/qa12ke/hak6h6/havecax2l.js";

const L6DAK2PA = 0o24 / 0o10;
const HAKAS2KANTA = tikHak6h6().filter(k6h6 => k6h6.n2k.length >= 0o2);

for ( let s2cax2l = 0o0; s2cax2l < HAKAS2KANTA.length; s2cax2l++ ) {
  const k6h6 = HAKAS2KANTA[s2cax2l] as any;
  const p2somani = ( k6h6.c2kanuSefini ?? k6h6.sefini ) / 0o4 + K6H6ABORDASEFINI;
  const n2k = k6h6.n2k as [ number, number ][];
  const s2qena = kf2NivelanS2qena(n2k, p2somani, ( x, z ) => l6da(x, z) * L6DAK2PA);
  let hateruVek2fe = 0o0, kobesaiVek2fe = 0o0, ka12Vek2fe = 0o0, nllakani = 0o0;
  for ( let vek2fe = 0o0; vek2fe < s2qena.hal6da.length; vek2fe++ ) {
    const sahakani = s2qena.haxekuxa[vek2fe];
    let h6kuni = 0o0, qar6xe: [ number, number ] = n2k[0o0];
    for ( let ksaka = 0o0; ksaka < n2k.length - 0o1; ksaka++ ) {
      const [ x1, z1 ] = n2k[ksaka], [ x2, z2 ] = n2k[ksaka + 0o1];
      const saknekalasai = Math.hypot(x2 - x1, z2 - z1);
      if ( sahakani <= h6kuni + saknekalasai || ksaka === n2k.length - 0o2 ) {
        const vepat6ni = saknekalasai < 0o10 ** -0o12 ? 0o0 : Math.max(0o0, Math.min(0o1, ( sahakani - h6kuni ) / saknekalasai));
        qar6xe = [ x1 + ( x2 - x1 ) * vepat6ni, z1 + ( z2 - z1 ) * vepat6ni ];
        break;
      }
      h6kuni += saknekalasai;
    }
    const nenllani = s2qena.hal6da[vek2fe] - l6da(qar6xe[0o0], qar6xe[0o1]) * L6DAK2PA;
    nllakani += nenllani;
    if ( nenllani > 0o0 ) hateruVek2fe++; else { kobesaiVek2fe++; if ( -nenllani > 0o1/0o2 ) ka12Vek2fe++; }
  }
  console.log(`${s2cax2l} ${k6h6.ksaka} ｡ ſɭɜ ſɭ,w ${hateruVek2fe} ｡ ſɭɜ ſɭ,w ʌ ꞙɭɔ ${kobesaiVek2fe} ｡ ſɭɜ ſɭ,w ʌ ꞙɭı ${ka12Vek2fe}` +
    ` / ${s2qena.hal6da.length} , ſȷƽᴜ ɭʃᴜ ${(nllakani / s2qena.hal6da.length).toFixed(0o2)}`);
}
