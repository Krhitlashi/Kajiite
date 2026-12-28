// ≺⧼ j͑ʃп́ꞇ ſɭɔƴ ʌ ꞁȷ̀ꞇ }ʃᴜ }ʃɴᴜ 🎵 ⧽≻

import { vap6zukani } from "./hakfe-kx2keve.js";
import { BOLEVEK2FE, C2Q, Ks7, Tu5ekomani, g2satanek, kf2Ca3aq, sakxobole, vaj6finiBole, vesax2zBole } from "./kf2-bole.js";

const J6FINI = 0o16/0o100;
const SAHAKANI = 0o75/0o100;
const SAHAKANIPLOSTEQ = 0o3;
const MUQNI = 0o1/0o2;
const KS7VEM2 = 0o6;

// ⟪ j͑ʃɜȝ ʌ j͑ʃɔ ſɭɔ ֭ſɭw 🪵 ⟫
const HASOQ: [ number, number, number ][] = [
  [ 0o154, 0o110, 0o3/0o10 ],
  [ 0o400, 0o170, 0o1 ],
  [ 0o1160, 0o300, 0o3/0o4 ],
  [ 0o2140, 0o600, 0o1/0o10 ],
];

// ⟪ ſɭɔ˞ɜⅎ 🧵 ⟫
const HAKS7 = [ 0o2/0o3, 0o3/0o4, 0o4/0o3, 0o3/0o2 ];

function kf2Vop2(sahakani: number, j2wani: number, g2sa: number): Float32Array {
  const vop2 = new Float32Array(Math.ceil(sahakani * 0o15/0o10 * BOLEVEK2FE));
  const pabok = BOLEVEK2FE / j2wani;
  const hasoq = HASOQ.map(( [ soqj2wani, sefini, vem2 ] ) => ( { vem2, tu5ekomani: new Tu5ekomani(soqj2wani * vap6zukani(0o1/0o40), sefini) } ));

  // ⟨ ɭʃꞇƽ 👆 ⟩
  const tiksahakani = Math.round(BOLEVEK2FE * 0o1/0o1200 * ( 0o1 + ( 0o1/0o2 - g2sa ) / 0o2 ) * vap6zukani(0o1/0o10));
  const teqraqa = Math.round(pabok * 0o17/0o100 * vap6zukani(0o1/0o10));
  const tikbole = new Float32Array(tiksahakani + teqraqa);
  for ( let raqa = 0o0; raqa < tiksahakani; raqa++ ) {
    const teqni = ( 0o1 - Math.cos(C2Q * ( raqa + 0o1/0o2 ) / tiksahakani) ) * ( 0o1 + sakxobole() * 0o1/0o10 );
    tikbole[raqa] += teqni;
    tikbole[raqa + teqraqa] -= teqni;
  }

  // ⟨ ſɭɔ˞ɜⅎ 🧵 ⟩
  const b6cam2tif = ( 0o3/0o2 + sahakani * 0o3/0o2 ) * Math.pow(0o334 / j2wani, 0o1/0o4);
  const hakaye = [
    { kayevem2: 0o1, ks7sahakani: pabok, kayetif: b6cam2tif },
    { kayevem2: 0o3/0o10, ks7sahakani: pabok * ( 0o1 + 0o3/0o1000 * vap6zukani(0o3/0o10) ), kayetif: b6cam2tif * 0o5/0o10 },
  ].map(( { kayevem2, ks7sahakani, kayetif } ) => ( {
    kayevem2,
    ks7sahakani,
    ks7: new Ks7(pabok * 0o2),
    b6cam2ni: Math.exp(-0o3 * Math.LN10 / ( kayetif * j2wani )),
    h2y2kni: 0o0,
  } ));
  const baz2ni = 0o3/0o40 * vap6zukani(0o1/0o10);
  const saxej2wa = 0o1/0o200 * ( 0o1/0o2 + g2sa / 0o2 );

  const haks7 = HAKS7.map(raqaj2wani => new Tu5ekomani(j2wani * raqaj2wani * vap6zukani(0o1/0o400), 0o1));

  let muqni = 0o0;
  for ( let raqa = 0o0; raqa < vop2.length; raqa++ ) {
    const tikni = raqa < tikbole.length ? tikbole[raqa] : 0o0;
    const j2wasaka = 0o1 - saxej2wa * Math.exp(-raqa / ( BOLEVEK2FE * 0o1/0o10 ));
    let ks7bole = 0o0;
    for ( const kaye of hakaye ) {
      const x6mini = kaye.ks7.x2paXaha(kaye.ks7sahakani * j2wasaka - baz2ni);
      const baz2x6mi = x6mini + ( kaye.h2y2kni - x6mini ) * baz2ni;
      kaye.h2y2kni = x6mini;
      kaye.ks7.s2bana(baz2x6mi * kaye.b6cam2ni + tikni);
      ks7bole += x6mini * kaye.kayevem2;
    }
    muqni += ( ks7bole - muqni ) * MUQNI;
    const teqbole = muqni + tikni * 0o1/0o20;
    let bole = teqbole / 0o4;
    for ( const { vem2, tu5ekomani } of hasoq ) bole += tu5ekomani.tu5ek(teqbole) * vem2;
    for ( const ks7 of haks7 ) bole += ks7.tu5ek(teqbole) * KS7VEM2;
    vop2[raqa] = bole;
  }
  return vaj6finiBole(vop2, J6FINI, sahakani * 0o3/0o10);
}

export function inanga(qa12ke: BaseAudioContext, qa3akak: AudioNode, stih2: number, j2wani: number, g2sa = 0o1, sukf2qni: { dur?: number } = {}) {
  const tif = Math.min(sukf2qni.dur || SAHAKANI, SAHAKANIPLOSTEQ);
  const tanek = g2satanek(g2sa);
  vesax2zBole(qa12ke, qa3akak, stih2, {
    ca3aq: kf2Ca3aq("inanga", tif, j2wani, tanek),
    hunaqvek2fe: 0o4,
    g2sa,
    kf2Vop2: () => kf2Vop2(tif, j2wani, tanek),
  });
}
