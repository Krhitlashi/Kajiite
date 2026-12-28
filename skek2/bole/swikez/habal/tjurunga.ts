// ≺⧼ j͑ʃп́ꞇ ſɭɔƴ ʌ ɭʃᴎw ɽ͑ʃ'w }ʃɴᴜ 🎵 ⧽≻

import { vap6zukani } from "./hakfe-kx2keve.js";
import { C2Q, M2BOLEVEK2FE, Tu5ekomani, g2satanek, kf2Ca3aq, kf2Muqsakxo, sakxobole, vaj6finiBole, vesax2zBole } from "./kf2-bole.js";
import { kf2Tohtok } from "./tif.js";
import type { Tohtok } from "./tif.js";

const J6FINI = 0o14/0o100;
const J2WANIRAQA = 0o31/0o100;
const TANEKVEK2FE = 0o20;
const HAX6MI = [ 0o1, 0o7/0o10, 0o3/0o10, 0o1/0o4, 0o1/0o10, 0o3/0o40, 0o1/0o30, 0o1/0o40 ];

function kf2Vop2(sahakani: number, j2wani: number, g2sa: number, tohtok: Tohtok, saxeraqa: number): Float32Array {
  const vop2 = new Float32Array(Math.ceil(sahakani * M2BOLEVEK2FE));
  const muqni = kf2Muqsakxo(0o4, M2BOLEVEK2FE / TANEKVEK2FE), k2w2kni = kf2Muqsakxo(0o30, M2BOLEVEK2FE / TANEKVEK2FE);
  const g2b2tu5ekomani = new Tu5ekomani(j2wani * 0o6, j2wani * 0o4, M2BOLEVEK2FE);
  const x6micatanek = 0o4000;
  const x6mica = new Float32Array(x6micatanek + 0o1);
  HAX6MI.forEach(( vem2, x6miraqa ) => {
    const c2qraqa = Math.random() * C2Q;
    for ( let raqa = 0o0; raqa <= x6micatanek; raqa++ ) x6mica[raqa] += vem2 * Math.sin(C2Q * ( x6miraqa + 0o1 ) * raqa / x6micatanek + c2qraqa);
  });

  // ⟨ j͑ʃᴜ ʃɜ 🌀 ⟩
  const saboksahakani = Math.min(tohtok.tif * 0o3/0o2, sahakani / 0o20);
  const kufusahakani = Math.min(tohtok.tif * 0o3/0o2, sahakani / 0o4);
  const g2b2raqa = Math.random();
  let x6miraqa = 0o0, x6misakani = 0o0, saca = 0o0, sacasakani = 0o0, g2b2saca = 0o0;
  for ( let raqa = 0o0; raqa < vop2.length; raqa++ ) {
    if ( raqa % TANEKVEK2FE === 0o0 ) {
      const stih2 = raqa / M2BOLEVEK2FE;
      const sabokni = Math.min(0o1, stih2 / saboksahakani), kufu = Math.min(0o1, ( sahakani - stih2 ) / kufusahakani);
      const seheni = Math.sin(sabokni * Math.PI / 0o2) * ( 0o3/0o4 + kufu / 0o4 );
      const saboraqa = saxeraqa + stih2 / tohtok.tif;
      const tohtokni = 0o13/0o20 + Math.cos(C2Q * saboraqa / tohtok.hatohtok) * 0o5/0o20;
      const sabox6mi = Math.sin(C2Q * saboraqa), p2sabox6mi = Math.cos(C2Q * saboraqa);
      const jufuni = Math.sin(C2Q * ( stih2 * 0o3/0o20 + g2b2raqa ));
      const sakaj2wa = ( 0o5/0o10 + seheni * 0o3/0o10 ) * ( 0o1 + sabox6mi * 0o1/0o40 + p2sabox6mi * 0o1/0o100 + jufuni * 0o1/0o54 + muqni() * 0o1/0o200 );
      const sakasaca = seheni * seheni * tohtokni * ( 0o11/0o20 + p2sabox6mi * 0o7/0o20 ) * ( 0o1 + k2w2kni() * 0o1/0o14 ) * Math.min(0o1, kufu * 0o2);
      x6misakani = j2wani * sakaj2wa / M2BOLEVEK2FE;
      sacasakani = ( sakasaca - saca ) / TANEKVEK2FE;
      g2b2saca = 0o1/0o4 * seheni * ( 0o3/0o4 + g2sa / 0o4 );
      g2b2tu5ekomani.saka(j2wani * 0o6 * sakaj2wa * ( 0o1 + p2sabox6mi / 0o4 ), j2wani * 0o4);
    }
    saca += sacasakani;
    x6miraqa += x6misakani;
    if ( x6miraqa >= 0o1 ) x6miraqa -= 0o1;
    const x6micaraqa = x6miraqa * x6micatanek;
    const l2hani = x6micaraqa | 0o0;
    const x6mini = x6mica[l2hani] + ( x6mica[l2hani + 0o1] - x6mica[l2hani] ) * ( x6micaraqa - l2hani );
    const g2b2ni = g2b2tu5ekomani.tu5ek(sakxobole());
    vop2[raqa] = saca * ( x6mini + g2b2ni * g2b2saca * ( 0o4 + x6mini ) );
  }
  return vaj6finiBole(vop2, J6FINI, 0o1/0o10, M2BOLEVEK2FE);
}

export function tjurunga(qa12ke: BaseAudioContext, qa3akak: AudioNode, stih2: number, sahakani: number, j2wani: number, g2sa = 0o1, tohtok = kf2Tohtok(), saxetif = 0o0) {
  const tif = Math.max(0o1/0o4, sahakani);
  const tanek = g2satanek(g2sa);
  const saxeraqa = saxetif / tohtok.tif % tohtok.hatohtok;
  vesax2zBole(qa12ke, qa3akak, stih2, {
    ca3aq: kf2Ca3aq("tjurunga", tif, j2wani, tanek, saxeraqa, tohtok.tif, tohtok.hatohtok),
    hunaqvek2fe: 0o2,
    g2sa,
    vek2fe: M2BOLEVEK2FE,
    kf2Vop2: () => kf2Vop2(tif, j2wani * J2WANIRAQA, tanek, tohtok, saxeraqa),
  });
}
