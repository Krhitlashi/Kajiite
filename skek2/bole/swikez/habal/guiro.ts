// ≺⧼ j͑ʃп́ꞇ ſɭɔƴ ʌ ſ͔ɭw ꞁȷ̀ꞇ ɽ͑ʃ'ɜ 🎵 ⧽≻

import { vap6zukani } from "./hakfe-kx2keve.js";
import { BOLEVEK2FE, Tu5ekomani, g2satanek, kf2Ca3aq, kf2Muqsakxo, sakxobole, vaj6finiBole, vesax2zBole } from "./kf2-bole.js";

const J6FINI = 0o3/0o100;
const TLAKAKANI = 0o1/0o20;
const TANEKVEK2FE = 0o40;

// ⟪ ɭʃɜʞ 🎃 ⟫
const HATOF: [ number, number, number ][] = [
  [ 0o620, 0o140, 0o7/0o10 ],
  [ 0o1540, 0o220, 0o1 ],
  [ 0o3060, 0o340, 0o11/0o10 ],
  [ 0o5140, 0o540, 0o7/0o10 ],
  [ 0o7640, 0o1100, 0o4/0o10 ],
  [ 0o14200, 0o2200, 0o1/0o4 ],
];

function kf2Vop2(sahakani: number, g2sa: number, sabok: boolean): Float32Array {
  const vop2 = new Float32Array(Math.ceil(( sahakani + TLAKAKANI ) * BOLEVEK2FE));
  const muqni = kf2Muqsakxo(0o14, BOLEVEK2FE / TANEKVEK2FE);

  // ⟨ ſɭэ ɭʃᴜ 🦷 ⟩
  const k6tavek2fe = ( sahakani < 0o1/0o4 ? 0o154 : 0o74 ) * ( 0o7/0o10 + g2sa / 0o4 ) * vap6zukani(0o1/0o10);
  const vetacebole = new Float32Array(vop2.length);
  let k6taraqa = 0o1/0o2, h2y2kk6ta = 0o0;
  for ( let raqa = 0o0; raqa < sahakani * BOLEVEK2FE; raqa += TANEKVEK2FE ) {
    const kek = raqa / ( sahakani * BOLEVEK2FE );
    const seheni = sabok ? 0o1/0o2 + kek * 0o3/0o4 : ( 0o7/0o10 + 0o3/0o10 * Math.sin(Math.PI * kek) );
    k6taraqa += k6tavek2fe * seheni * ( 0o1 + muqni() * 0o1/0o20 ) * TANEKVEK2FE / BOLEVEK2FE;
    if ( Math.floor(k6taraqa) === h2y2kk6ta ) continue;
    h2y2kk6ta = Math.floor(k6taraqa);
    const sap2raqa = raqa + Math.floor(Math.random() * TANEKVEK2FE);
    const sap2g2sa = seheni * ( sabok ? 0o1/0o4 + kek * 0o3/0o4 : 0o1 - kek / 0o4 ) * vap6zukani(0o1/0o4);
    const sap2sahakani = Math.round(BOLEVEK2FE * 0o3/0o2000);
    const m2m2raqa = Math.round(BOLEVEK2FE / k6tavek2fe * 0o1/0o4 * vap6zukani(0o1/0o4));
    for ( let sap2ni = 0o0; sap2ni < sap2sahakani; sap2ni++ ) {
      const b6cam2ni = Math.exp(-0o6 * sap2ni / sap2sahakani) * sap2g2sa;
      const xaqadiraqa = sap2raqa + sap2ni, p2saraqa = xaqadiraqa + m2m2raqa;
      if ( xaqadiraqa < vop2.length ) vetacebole[xaqadiraqa] += ( sakxobole() + ( sap2ni < 0o4 ? 0o1 : 0o0 ) ) * b6cam2ni;
      if ( p2saraqa < vop2.length ) vetacebole[p2saraqa] += sakxobole() * b6cam2ni * 0o3/0o10;
    }
  }

  const hatof = HATOF.map(( [ tofj2wani, sefini, vem2 ] ) => ( { vem2, tu5ekomani: new Tu5ekomani(tofj2wani * vap6zukani(0o1/0o40), sefini) } ));
  for ( let raqa = 0o0; raqa < vop2.length; raqa++ ) {
    const vetaceni = vetacebole[raqa];
    let bole = vetaceni * 0o1/0o40;
    for ( const { vem2, tu5ekomani } of hatof ) bole += tu5ekomani.tu5ek(vetaceni) * vem2;
    vop2[raqa] = bole;
  }
  return vaj6finiBole(vop2, J6FINI, TLAKAKANI / 0o2);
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
