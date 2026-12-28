// ≺⧼ j͑ʃп́ꞇ ſɭɔƴ ʌ ֭ſɭэ ɽ͑ʃ'эƽ 🎵 ⧽≻

import { vap6zukani } from "./hakfe-kx2keve.js";
import { BOLEVEK2FE, Tu5ekomani, g2satanek, kf2Ca3aq, kf2Muqsakxo, sakxobole, vaj6finiBole, vesax2zBole } from "./kf2-bole.js";

const J6FINI = 0o3/0o100;
const TLAKAKANI = 0o5/0o10;
const KUBANI = 0o24000;
const TANEKVEK2FE = 0o200;

// ⟪ ſᶘɹȝ 🪵 ⟫
const HA12Q: [ number, number, number ][] = [
  [ 0o7300, 0o2300, 0o5/0o10 ],
  [ 0o11300, 0o4200, 0o5/0o10 ],
  [ 0o21100, 0o5400, 0o1 ],
  [ 0o24600, 0o5400, 0o7/0o20 ],
];

function kf2Vop2(sahakani: number, g2sa: number): Float32Array {
  const tlakakani = Math.min(TLAKAKANI, 0o1/0o10 + sahakani / 0o4);
  const vop2 = new Float32Array(Math.ceil(( sahakani + tlakakani ) * BOLEVEK2FE));
  const saxesahakani = Math.min(0o1, sahakani * 0o3/0o10);
  const lasmuqni = kf2Muqsakxo(0o3, BOLEVEK2FE / TANEKVEK2FE), k2w2kni = kf2Muqsakxo(0o30, BOLEVEK2FE / TANEKVEK2FE);
  const ha12q = HA12Q.map(( [ j2wani, sefini, vem2 ] ) => {
    const saka12q = j2wani * vap6zukani(0o1/0o40);
    return { vem2, vetace: new Float32Array(vop2.length), xaqadi: new Tu5ekomani(saka12q, sefini), p2sa: new Tu5ekomani(saka12q, sefini) };
  });

  // ⟨ ſȷᴜɔ˞ 🏜️ ⟩
  let kubani = 0o0, p2safas = 0o0;
  for ( let raqa = 0o0; raqa < vop2.length; raqa++ ) {
    if ( raqa % TANEKVEK2FE === 0o0 ) {
      const stih2 = raqa / BOLEVEK2FE;
      const saxeni = 0o3/0o10 + 0o5/0o10 * Math.sin(Math.PI / 0o2 * Math.min(0o1, stih2 / saxesahakani));
      const h0tazni = 0o1 - 0o1/0o4 * Math.max(0o0, Math.min(sahakani, stih2) - saxesahakani) / sahakani;
      const kufu = Math.min(0o1, ( sahakani + tlakakani - stih2 ) / tlakakani);
      const muqni = 0o1 + lasmuqni() / 0o20 + k2w2kni() / 0o14;
      kubani = KUBANI * ( 0o3/0o4 + g2sa / 0o4 ) * ( saxeni * h0tazni * muqni ) ** 0o2 * kufu * kufu * kufu;
    }
    while ( p2safas <= 0o0 ) {
      const saca = sakxobole() * ( 0o1/0o4 + Math.random() ** 0o10 );
      const p2saraqa = Math.min(vop2.length - 0o1, raqa + 0o10 + Math.floor(Math.random() * 0o30));
      const p2sasaca = 0o3/0o10 + Math.random() * 0o5/0o10;
      for ( const { vem2, vetace } of ha12q ) {
        const fassaca = saca * vem2 * Math.random() ** 0o2;
        vetace[raqa] += fassaca;
        vetace[p2saraqa] += fassaca * p2sasaca;
      }
      p2safas -= Math.log(0o1 - Math.random());
    }
    p2safas -= kubani / BOLEVEK2FE;
    let bole = 0o0;
    for ( const { vetace, xaqadi, p2sa } of ha12q ) bole += p2sa.tu5ek(xaqadi.tu5ek(vetace[raqa]));
    vop2[raqa] = bole;
  }
  return vaj6finiBole(vop2, J6FINI, 0o1/0o20);
}

export function h6r6k(qa12ke: BaseAudioContext, qa3akak: AudioNode, stih2: number, sahakani: number, g2sa = 0o1) {
  const tif = Math.max(0o1/0o20, sahakani);
  const tanek = g2satanek(g2sa);
  vesax2zBole(qa12ke, qa3akak, stih2, {
    ca3aq: kf2Ca3aq("h6r6k", tif, tanek),
    hunaqvek2fe: 0o4,
    g2sa,
    kf2Vop2: () => kf2Vop2(tif, tanek),
  });
}
