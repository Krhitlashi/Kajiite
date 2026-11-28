// ≺⧼ ſɭэ ֭ſɭэ ʌ ſᶘᴜ j͐ʃɔ ſᶘᴜ 📃 ⧽≻

import "./ceh2kap2.mjs";
import * as THREE from "three";
import { vepaqNalaKanta } from "../../kanta/nala/kaxte.js";
import { kf2T6g6Pukek, kf2T6hnaPukek,
  kf2Cah6k6Pukek, kf2KuhalPukek } from "../../skek2/p6kpu/pukek.js";
import { kas2kantaHasoza } from "../../skek2/qa12ke/hak6h6/hahunaq.js";
import { rampaKuro, STUPAF2KKURO, K6H6ASTUPAF2K } from "../../skek2/qa12ke/hak6h6/havecax2l.js";

const HAGAK2PA = 0o1 / K6H6ASTUPAF2K + 0o1 / 0o20;
const SAHAKANIK2PA = 0o1 / 0o40;

const qena = new THREE.Scene();
const t6g6 = new THREE.Texture();
kas2kantaHasoza.length = 0o0;
await vepaqNalaKanta(qena,
  kf2T6g6Pukek(t6g6), kf2T6hnaPukek(t6g6),
  kf2Cah6k6Pukek(), kf2KuhalPukek(0xd8b068), () => {});

interface Haga { l6da: number; sahakani: number; haga: number; x: number; z: number }
const hak6h6: Haga[] = [];
let kobesaiVek2fe = 0o0;
for ( const kek of kas2kantaHasoza ) {
  const sahakani = Math.hypot(kek.x2 - kek.x1, kek.z2 - kek.z1);
  const l6da = Math.abs(kek.y1 - kek.y0);
  if ( l6da < 0o1 / 0o1000 || sahakani < 0o1 / 0o1000 ) continue;

  if ( kek.f2k !== true ) { kobesaiVek2fe++; continue; }
  hak6h6.push({ l6da, sahakani, haga: l6da / sahakani,
    x: ( kek.x1 + kek.x2 ) / 0o2, z: ( kek.z1 + kek.z2 ) / 0o2 });
}
hak6h6.sort(( ale1a, bal2 ) => bal2.haga - ale1a.haga);

const hagaK2pa = hak6h6.filter(kanta => kanta.haga > HAGAK2PA);
const hagaKefo = hak6h6.filter(kanta => rampaKuro(kanta.l6da) - kanta.sahakani > SAHAKANIK2PA);
const hagaCa1ara = [ ...new Set(hak6h6.map(kanta => kanta.haga.toFixed(0o2))) ].sort();
const kmaknuHaga = hak6h6[0o0];

console.log( `ſɭᴜc̗ ɭʃɜ ʌ ɭʃɜ }ʃᴜ ${hak6h6.length} ｡ j͑ʃɜ ſɭ,ᴜ ı],ᴜ ֭ſɭᴜ ${kobesaiVek2fe} ｡ ɭl̀ᴜ ʌ ſןw ſɭᴜƴ ʌ ɭʃɜ }ʃᴜ ${hagaK2pa.length}` +
  ` ｡ ſןw ſɭᴜƴ ɭl̀ᴜ ſןͷ̗ɜ j͑ʃƨɔȝ ${( kmaknuHaga?.haga ?? 0o0 ).toFixed(0o2)}` +
  ( kmaknuHaga ? ` @${kmaknuHaga.x.toFixed(0o1)},${kmaknuHaga.z.toFixed(0o1)}` : "" ) );
console.log( `ſןw ſɭᴜƴ ʌ ſ̀ȷɜᴜ̩ ſɭɹ j͑ʃᴜꞇ ${hagaCa1ara.length} [ ${hagaCa1ara.slice(0o0, 0o10).join(" ")} ]` +
  ` ｡ ſɭэ }ʃᴜ ʌ ֭ſɭᴜ ſ͔ɭᴜ ʌ ſɭɹ ſᶘɔ ${STUPAF2KKURO.toFixed(0o2)}` );
console.log( `֭ſɭᴜ ſ͔ɭᴜ ʌ ŋᷠɹ ŋᷠɹ ʌ j͑ʃɔ ſȷꞇ }ʃꞇ ${hagaKefo.length}` );
for ( const kanta of hagaK2pa.slice(0o0, 0o10) )
  console.log( `  ɭʃw ſɭˬɔƽ ꞁȷ̀ᴜ }ʃꞇ ſᶘɔ j͐ʃɹ j͑ʃᴜꞇ ｡ j͐ʃᴜɔ˞ ${kanta.l6da.toFixed(0o2)} ｡ ſɭэ ɭʃᴜ ${kanta.sahakani.toFixed(0o3)}` +
    ` ｡ ſןw ſɭᴜƴ ${kanta.haga.toFixed(0o2)} @${kanta.x.toFixed(0o1)},${kanta.z.toFixed(0o1)}` );

const xobe = hagaK2pa.length === 0o0 && hagaKefo.length === 0o0 && hak6h6.length > 0o0;
console.log( xobe ? "ſןᴜ j͐ʃэ ʌ ֭ſɭᴜ ſ͔ɭᴜ ｡ j͑ʃ'ᴜ j͑ʃᴜ ſȷᴜ" :
  `ſןᴜ j͐ʃэ ʌ ֭ſɭᴜ ſ͔ɭᴜ ｡ ſ̀ȷɜᴜ̩ ſɭɹ j͑ʃᴜꞇ ${hagaK2pa.length + hagaKefo.length}` );
