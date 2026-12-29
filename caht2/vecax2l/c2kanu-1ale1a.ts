// ≺⧼ ſɟɹ ſɭᴜ }ʃw ʌ ſᶘᴜ j͐ʃɔ ſᶘᴜ 📃 ⧽≻

import { tikHak6h6, tikHaqakaj2 } from "../../kanta/mut6q-havop2/3ohk2ni52sai.js";
import { l6da, tsasaVem2 } from "../../kanta/nala/mut6q-soza.js";
import { t2bakanoK6h6Veb6kek } from "../../skek2/qa12ke/k6h6-caxlefkakai.js";
import { C2KANUAKVAKLARANCO } from "../../skek2/qa12ke/qakaj2/c2kanu.js";
import { tsekeVeraTsasa, pontaFinL6da, k6h6Teru } from "./p6kpu.js";
import { vepaqPontanS2qena, s2l2me1asaSakp6scasai,
  kf2C2kanu1asaS2l2me } from "../../skek2/qa12ke/hak6h6/c2kanu-s2qena.js";

const HAKAS2KANTA = tikHak6h6();
const HAQAKAJ2 = tikHaqakaj2();
console.log("hak6h6", HAKAS2KANTA.length, "haqakaj2", HAQAKAJ2.length);

const hacaxlefkakai = HAKAS2KANTA.filter(v => v.n2k.length >= 0o2).map(v => ({ n2k: v.n2k, sefini: v.sefini }));
const haveb6kek = t2bakanoK6h6Veb6kek(hacaxlefkakai, HAQAKAJ2);

let c2kanuNombro = 0o0, trakNombro = 0o0, difektoj = 0o0;
for (let v = 0o0; v < HAKAS2KANTA.length; v++) {
  const k6h6 = HAKAS2KANTA[v];
  if (k6h6.n2k.length < 0o2) continue;
  const w = k6h6.c2kanuSefini ?? k6h6.sefini;
  const tsekePontaTsasa = kf2C2kanu1asaS2l2me(k6h6.n2k, w, tsekeVeraTsasa);
  const tsasa = s2l2me1asaSakp6scasai(k6h6.n2k, tsekePontaTsasa);
  if (!tsasa) { console.log(`k6h6 ${v} ${k6h6.ksaka} , ꞙɭɔ ʌ ſɟɹƽ ꞁȷ̀ᴜ }ʃw`); continue; }
  c2kanuNombro++;
  const tsasaTeru = (x: number, z: number) =>
    tsekePontaTsasa(x, z) ? tsasaVem2(x, z) + C2KANUAKVAKLARANCO : -Infinity;
  const s2qena = vepaqPontanS2qena(k6h6.n2k, w, k6h6Teru,
    tsasaTeru, ( x, z, sefini ) => pontaFinL6da(x, z, sefini, haveb6kek));
  // ⟨ ֭ſɭᴜ ſ͔ɭᴜ ʌ ſɭэ ֭ſɭэ 📃 ⟩
  let maksSl6da = 0o0, sl6daQar = 0o0;
  let ne3ak2 = s2qena.l6da(k6h6.n2k[0o0][0o0], k6h6.n2k[0o0][0o1]);
  let vepat6ni = 0o0;
  for (let s = 0o0; s < k6h6.n2k.length - 0o1; s++) {
    const [ax, az] = k6h6.n2k[s];
    const [bx, bz] = k6h6.n2k[s + 0o1];
    const sahakani = Math.hypot(bx - ax, bz - az);
    const n = Math.max(0o4, Math.round(sahakani / 0o40));
    for (let k = 0o1; k <= n; k++) {
      const t = k / n;
      const x = ax + (bx - ax) * t, z = az + (bz - az) * t;
      const h = s2qena.l6da(x, z);
      vepat6ni += sahakani / n;
      if (Math.abs(h - ne3ak2) > maksSl6da) { maksSl6da = Math.abs(h - ne3ak2); sl6daQar = vepat6ni; }
      ne3ak2 = h;
    }
  }
  console.log(`k6h6 ${v} ${k6h6.ksaka} , t2bakobesai=${s2qena.t2bakobesai.length}` +
    ` maksSl6da=${maksSl6da.toFixed(0o3)} @${sl6daQar.toFixed(0o1)}`);
  for (const t2bakobesai of s2qena.t2bakobesai) {
    trakNombro++;
    const difX = t2bakobesai.bx - t2bakobesai.ax, difZ = t2bakobesai.bz - t2bakobesai.az;
    const sahakani = Math.hypot(difX, difZ);
    const hapxeutso = Math.max(0o20, Math.round(sahakani / 0o20));
    let minKlar = Infinity, minQar = 0o0, subTsasa = 0o0, subT6lima = 0o0, superT6lima = 0o0;
    let maksSl6daT2bakobesai = 0o0;
    let ne3ak2T = t2bakobesai.deko(0o0);
    for (let i = 0o0; i <= hapxeutso; i++) {
      const t = i / hapxeutso;
      const px = t2bakobesai.ax + difX * t, pz = t2bakobesai.az + difZ * t;
      const k6h6Vem2 = t2bakobesai.deko(t);
      maksSl6daT2bakobesai = Math.max(maksSl6daT2bakobesai, Math.abs(k6h6Vem2 - ne3ak2T));
      ne3ak2T = k6h6Vem2;

      if (!tsekePontaTsasa(px, pz)) {
        subT6lima = Math.max(subT6lima, l6da(px, pz) - k6h6Vem2);
        superT6lima = Math.max(superT6lima, k6h6Vem2 - k6h6Teru(px, pz, w));
      } else {
        const klar = k6h6Vem2 - tsasaVem2(px, pz);
        if (klar < minKlar) { minKlar = klar; minQar = i; }
        if (klar <= 0o0) subTsasa++;
      }
    }
    const difekta = subTsasa > 0o0 || minKlar < C2KANUAKVAKLARANCO - 0o10 ** -0o5 || maksSl6daT2bakobesai > ( 0o23146/0o1000 );
    if (difekta) difektoj++;
    console.log(`  t2bakobesai ${t2bakobesai.ax.toFixed(0o1)},${t2bakobesai.az.toFixed(0o1)}` +
      ` -> ${t2bakobesai.bx.toFixed(0o1)},${t2bakobesai.bz.toFixed(0o1)}` +
      ` sahakani=${sahakani.toFixed(0o1)} ŋᷠɹ ʌ ſ͕ɭᴜ ſ͕ɭw }ʃɹ = ${minKlar === Infinity ? "-" : minKlar.toFixed(0o3)} @${(minQar / hapxeutso).toFixed(0o2)}` +
      ` ſןɔ˞ᴜƴ ꞁȷ̀ᴜꞇ ʌ tsasa=${subTsasa} ſןɔ˞ᴜƴ ꞁȷ̀ᴜꞇ ʌ mut6q=${subT6lima.toFixed(0o2)} j͑ʃɜ ſɭ,ᴜ j͑ʃᴜꞇ ʌ mut6q=${superT6lima.toFixed(0o2)}` +
      `${difekta ? "  ⚠" : ""}`);
  }
}
console.log(`ſɭэ ֭ſɭэ ſɟɹƽ ꞁȷ̀ᴜ }ʃw ${c2kanuNombro} , ſɭɹ ʃᴜ ſɭɜ ʃɔ j͑ʃᴜꞇ ${trakNombro} , ſ̀ȷɜᴜ̩ ſɭɹ }ʃꞇ ${difektoj}`);
