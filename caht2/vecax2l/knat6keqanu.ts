// ≺⧼ ſ͕ɭɜ ı],ɹ }ʃɹƽ ʌ ſᶘᴜ j͐ʃɔ ſᶘᴜ 📃 ⧽≻

import "./ceh2kap2.mjs";
import { l6da } from "../../kanta/nala/mut6q-soza.js";
import { kf2KozuK6h6L6da } from "../../skek2/qa12ke/hak6h6/l6da.js";
import { kf2Tap2Vem2, tamc2kBrakHal6da, tap2L6daJe } from
  "../../skek2/qa12ke/hak6h6/haqoxa.js";
import { kf2Haknece, tamc2kTap2Vem2 } from "../../skek2/qa12ke/hak6h6/hapa12.js";
import { K6H6ADIORITAP2SOMANI } from "../../skek2/qa12ke/hak6h6/havecax2l.js";
import { kf2Vecax2lanNala } from "./p6kpu.js";

const nala = kf2Vecax2lanNala(false);
const kozunu = kf2KozuK6h6L6da(l6da);

const hakxawa: [ number, number ][] = [ [ 0o2400, -0o10000 ], [ 0o6500, -0o4400 ], [ 0o7000, -0o4400 ], [ 0o13400, -0o7400 ] ];
for ( const [ qx, qz ] of hakxawa ) {
  console.log(`\n}ʃɹƽ ${qx},${qz} ｡ ſɭɜ ſɭ,w ${l6da(qx, qz).toFixed(0o2)}`);
  for ( const veb6kek of nala.haveb6kek ) {
    const h6kuni = Math.hypot(veb6kek.x - qx, veb6kek.z - qz);
    if ( h6kuni > 0o1200 ) continue;
    const knece = kf2Haknece(nala.bal2.hac2w2q.get(veb6kek.x + "," + veb6kek.z) ?? [],
      nala.bal2.hapukxe.get(veb6kek.x + "," + veb6kek.z),
      nala.bal2.s2sabo.get(veb6kek.x + "," + veb6kek.z) ?? 0o0,
      nala.bal2.hap2somani.get(veb6kek.x + "," + veb6kek.z));
    const hap2somani = knece.map(kanta => kanta.p2somani);
    const hal6da = tamc2kBrakHal6da(veb6kek.x, veb6kek.z, knece.map(kanta => [ kanta.ux, kanta.uz ]), hap2somani, kozunu);
    const vem2 = tamc2kTap2Vem2(veb6kek.x, veb6kek.z, knece, nala.k6h6L6da);
    console.log(`  ｡ ſןᴜ ſᶘɹ ${veb6kek.x.toFixed(0o1)},${veb6kek.z.toFixed(0o1)} ｡ ֭ſɭэ ſɭw }ʃꞇ ${h6kuni.toFixed(0o1)}` +
      ` ｡ ſɭɜ ſɭ,w ${l6da(veb6kek.x, veb6kek.z).toFixed(0o2)} ｡ ᶅſɔ ɽ͑ʃ'ɔ ${nala.k6h6L6da(veb6kek.x, veb6kek.z).toFixed(0o2)}`);
    console.log(`    ｡ ſɭɜ ſɭ,w ʌ ᶅſэ ſ͕ɭᴜ ${hal6da.map(j6fini => j6fini.toFixed(0o2)).join(" ")}` +
      ` | ᶅſɔ ɽ͑ʃ'ɔ ʌ ᶅſэ ſ͕ɭᴜ ${vem2.hal6da.map(j6fini => j6fini.toFixed(0o2)).join(" ")}` +
      ` | j͑ʃɜ j͑ʃƨɹ ${vem2.l6da.toFixed(0o2)}`);
    console.log(`    ｡ ſɟɹ ᶅſɹȝ ${knece.map(kanta => `${kanta.ux.toFixed(0o2)}/${kanta.uz.toFixed(0o2)}`).join(" ")}`);
  }
  for ( const ox of [ -0o600, -0o300, 0o0, 0o300, 0o600 ] ) {
    const x2pa: string[] = [];
    for ( const oz of [ -0o600, -0o300, 0o0, 0o300, 0o600 ] ) {
      const px = qx + ox, pz = qz + oz;
      x2pa.push(`(${px},${pz}) ${nala.k6h6L6da(px, pz).toFixed(0o1)}/${l6da(px, pz).toFixed(0o1)}`);
    }
    console.log("  " + x2pa.join("  "));
  }
}
