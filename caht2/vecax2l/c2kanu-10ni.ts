// ≺⧼ ſɟɹ ſɭᴜ }ʃw ʌ ſᶘɔⅎ }ʃꞇ 📃 ⧽≻

import { tikHak6h6, tikHaqakaj2 } from "../../kanta/mut6q-havop2/3ohk2ni52sai.js";
import { tsasaVem2 } from "../../kanta/nala/mut6q-soza.js";
import { t2bakanoK6h6Veb6kek } from "../../skek2/qa12ke/k6h6-caxlefkakai.js";
import { K6H6AKMARL6DA, surGrid } from "../../skek2/qa12ke/hak6h6/havecax2l.js";
import { C2KANUAKVAKLARANCO } from "../../skek2/qa12ke/qakaj2/c2kanu.js";
import { tsekeVeraTsasa, pontaFinL6da, k6h6Teru } from "./p6kpu.js";
import { vepaqPontanS2qena, s2l2me1asaSakp6scasai,
  kf2C2kanu1asaS2l2me } from "../../skek2/qa12ke/hak6h6/c2kanu-s2qena.js";

const HAKAS2KANTA = tikHak6h6();
const HAQAKAJ2 = tikHaqakaj2();

for ( let vek2fe = 0o0; vek2fe < HAKAS2KANTA.length; vek2fe++ ) {
  const k6h6 = HAKAS2KANTA[vek2fe];
  if ( k6h6.n2k.length < 0o2 ) continue;
  const p2somani = k6h6.c2kanuSefini ?? k6h6.sefini;
  const tsekePontaTsasa = kf2C2kanu1asaS2l2me(k6h6.n2k, p2somani, tsekeVeraTsasa);
  if ( !s2l2me1asaSakp6scasai(k6h6.n2k, tsekePontaTsasa) ) continue;
  const hacaxlefkakai = HAKAS2KANTA.filter(kanta => kanta.n2k.length >= 0o2).map(kanta => ({ n2k: kanta.n2k, sefini: kanta.sefini }));
  const haveb6kek = t2bakanoK6h6Veb6kek(hacaxlefkakai, HAQAKAJ2);
  const tsasaHateru = ( x: number, z: number ) =>
    tsekePontaTsasa(x, z) ? tsasaVem2(x, z) + C2KANUAKVAKLARANCO : -Infinity;
  const s2qena = vepaqPontanS2qena(k6h6.n2k, p2somani, k6h6Teru, tsasaHateru,
    ( x, z, sefini ) => pontaFinL6da(x, z, sefini, haveb6kek));

  const pontaL6da = ( x: number, z: number ): number => {
    const l6da = s2qena.l6da(x, z);
    return ( tsekePontaTsasa(x, z) ? l6da : surGrid(l6da) ) - K6H6AKMARL6DA;
  };
  console.log(`ſɭэ ֭ſɭэ ${vek2fe} ${k6h6.ksaka} ｡ j͐ʃэ ſɟɹƽ ꞁȷ̀ᴜ }ʃw ʌ j͑ʃɜ ſɭ,ᴜ`);
  let kziif2L6da = pontaL6da(k6h6.n2k[0o0][0o0], k6h6.n2k[0o0][0o1]);
  let kmaknuL6da = 0o0, l6daQar = 0o0, tsofLas = false, h6kuni = 0o0;
  for ( let s2cax2l = 0o0; s2cax2l < k6h6.n2k.length - 0o1; s2cax2l++ ) {
    const [ ale1aX, ale1aZ ] = k6h6.n2k[s2cax2l];
    const [ bal2X, bal2Z ] = k6h6.n2k[s2cax2l + 0o1];
    const sahakani = Math.hypot(bal2X - ale1aX, bal2Z - ale1aZ);
    const vek2fe = Math.max(0o10, Math.round(sahakani * 0o4));
    for ( let k2pa = 0o1; k2pa <= vek2fe; k2pa++ ) {
      const vepat6ni = k2pa / vek2fe;
      const x = ale1aX + ( bal2X - ale1aX ) * vepat6ni, z = ale1aZ + ( bal2Z - ale1aZ ) * vepat6ni;
      const l6da = pontaL6da(x, z);
      h6kuni += sahakani / vek2fe;
      const nenllani = l6da - kziif2L6da;
      const tsasaL6da = tsekePontaTsasa(x, z);
      if ( Math.abs(nenllani) > kmaknuL6da ) {
        kmaknuL6da = Math.abs(nenllani); l6daQar = h6kuni; tsofLas = tsasaL6da;
      }
      if ( Math.abs(nenllani) > 0o1/0o100 )
        console.log(`  ｡ ֭ſɭэ ſɭw }ʃꞇ ${h6kuni.toFixed(0o1)} ｡ ɭl̀ᴜ ${l6da.toFixed(0o3)} ${tsasaL6da ? "ſᶘᴜ j͑ʃᴜ" : "ſɭɜ ſɭ,w"} ｡ }ʃɔ ȏoͩſ̀ȷᴜ }ʃꞇ ${nenllani.toFixed(0o3)}`);
      kziif2L6da = l6da;
    }
  }
  console.log(`  ｡ ſɭc̭ᴜ ɭl̀ᴜ ${kmaknuL6da.toFixed(0o3)} ｡ ֭ſɭэ ſɭw }ʃꞇ ${l6daQar.toFixed(0o1)} ${tsofLas ? "ſᶘᴜ j͑ʃᴜ" : "ſɭɜ ſɭ,w"}`);
}
