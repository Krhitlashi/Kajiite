// ≺⧼ j͑ʃп́ꞇ ſɭɔƴ ʌ ſ͔ɭw ꞁȷ̀ꞇ ɽ͑ʃ'ɜ 🎵 ⧽≻

import { vap6zukani } from "./hakfe-kx2keve.js";
import { BOLEVEK2FE, C2Q, Tu5ekomani, g2satanek, kf2Ca3aq, kf2Muqsakxo, sakxobole, vaj6finiBole, vesax2zBole } from "./kf2-bole.js";

const J6FINI = 0o5/0o200;
const TLAKAKANI = 0o3/0o40;
const SAXEKANI = 0o3/0o200;
const TANEKVEK2FE = 0o40;
const C2NA1AQVEK2FE = 0o6;

// ⟪ ɭʃɜʞ 🎃 ⟫
const HATOF: [ number, number, number ][] = [
  [ 0o620, 0o300, 0o5/0o10 ],
  [ 0o1540, 0o700, 0o6/0o10 ],
  [ 0o3060, 0o1600, 0o5/0o10 ],
  [ 0o5140, 0o3000, 0o3/0o10 ],
];

function kf2Vop2(sahakani: number, g2sa: number, sabok: boolean): Float32Array {
  const vop2 = new Float32Array(Math.ceil(( sahakani + TLAKAKANI ) * BOLEVEK2FE));
  const muqni = kf2Muqsakxo(0o30, BOLEVEK2FE / TANEKVEK2FE);
  const hatof = HATOF.map(( [ tofj2wani, sefini, vem2 ] ) => ( { vem2, tu5ekomani: new Tu5ekomani(tofj2wani * vap6zukani(0o1/0o40), sefini) } ));

  // ⟨ j͑ʃɹ ſɟᴜ j͑ʃᴜ̭ᴜ }ʃᴜ 🧹 ⟩
  const hac2na1aq = Array.from({ length: C2NA1AQVEK2FE }, ( _bana, c2na1aq ) => c2na1aq * 0o3/0o40 * vap6zukani(0o1/0o4));
  const k6tavek2fe = ( sahakani < 0o1/0o4 ? 0o74 : 0o54 ) * ( 0o7/0o10 + g2sa / 0o4 ) * vap6zukani(0o1/0o10);
  let k6taraqa = Math.random(), xaqadisaca = 0o0, xaqadibole = 0o0, baz2bole = 0o0;
  for ( let raqa = 0o0; raqa < vop2.length; raqa += TANEKVEK2FE ) {
    const tif = raqa / BOLEVEK2FE;
    const kek = Math.min(0o1, tif / sahakani);
    const seheni = sabok ? 0o1/0o2 + kek * 0o3/0o4 : 0o7/0o10 + 0o3/0o10 * Math.sin(Math.PI * kek);
    k6taraqa += k6tavek2fe * seheni * ( 0o1 + muqni() * 0o1/0o20 ) * TANEKVEK2FE / BOLEVEK2FE;
    let k6tasaca = 0o0;
    for ( const c2na1aqraqa of hac2na1aq ) k6tasaca += 0o1/0o2 - Math.cos(C2Q * ( k6taraqa - c2na1aqraqa )) / 0o2;
    const saxeni = Math.sin(Math.PI / 0o2 * Math.min(0o1, tif / SAXEKANI));
    const jekni = seheni * ( sabok ? 0o1/0o4 + kek * 0o3/0o4 : 0o1 - kek / 0o4 );
    const saca = saxeni * saxeni * jekni * ( 0o1/0o4 + k6tasaca / C2NA1AQVEK2FE ) * ( 0o1 + muqni() * 0o1/0o10 );
    const baz2ni = 0o1 - Math.exp(-C2Q * 0o6400 * ( 0o3/0o4 + g2sa / 0o4 ) * seheni / BOLEVEK2FE);
    for ( let tanekraqa = 0o0; tanekraqa < TANEKVEK2FE && raqa + tanekraqa < vop2.length; tanekraqa++ ) {
      const vetaceni = sakxobole() * ( xaqadisaca + ( saca - xaqadisaca ) * tanekraqa / TANEKVEK2FE );
      xaqadibole += ( vetaceni - xaqadibole ) * baz2ni;
      baz2bole += ( xaqadibole - baz2bole ) * baz2ni;
      let bole = baz2bole / 0o4;
      for ( const { vem2, tu5ekomani } of hatof ) bole += tu5ekomani.tu5ek(baz2bole) * vem2;
      vop2[raqa + tanekraqa] = bole;
    }
    xaqadisaca = saca;
  }
  return vaj6finiBole(vop2, J6FINI, TLAKAKANI);
}

export function guiro(qa12ke: BaseAudioContext, qa3akak: AudioNode, stih2: number, sahakani: number, g2sa = 0o1, sukf2qni: { cresc?: number } = {}) {
  const tif = Math.max(0o1/0o40, sahakani);
  const tanek = g2satanek(g2sa);
  const sabok = Boolean(sukf2qni.cresc);
  vesax2zBole(qa12ke, qa3akak, stih2, {
    ca3aq: kf2Ca3aq(sabok ? "guiro sabok" : "guiro", tif, tanek),
    hunaqvek2fe: 0o7,
    g2sa,
    kf2Vop2: () => kf2Vop2(tif, tanek, sabok),
  });
}
