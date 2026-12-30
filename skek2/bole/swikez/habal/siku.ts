// ≺⧼ j͑ʃп́ꞇ ſɭɔƴ ʌ j͑ʃꞇ ſɭw 🎵 ⧽≻

import { vap6zukani } from "./hakfe-kx2keve.js";
import { BOLEVEK2FE, C2Q, Tu5ekomani, g2satanek, kf2Ca3aq, kf2Muqsakxo, sakxobole, vaj6finiBole, vesax2zBole } from "./kf2-bole.js";

const J6FINI = 0o15/0o100;
const TANEKVEK2FE = 0o20;
const TLAKAKANI = 0o1/0o10;
const SAXETIF = 0o1/0o100;
const SAP2TIF = 0o1/0o60;
const J2WAPLOSTEQ = 0o1600;

const HAX6MI: [ number, number, number ][] = [
  [ 0o1, 0o1, 0o1/0o40 ],
  [ 0o3/0o400, 0o3/0o100, 0o1/0o23 ],
  [ 0o1/0o2, 0o5/0o200, 0o1/0o21 ],
  [ 0o5/0o400, 0o1/0o70, 0o1/0o17 ],
  [ 0o5/0o40, 0o3/0o200, 0o1/0o15 ],
  [ 0o5/0o400, 0o3/0o400, 0o1/0o15 ],
  [ 0o3/0o100, 0o1/0o200, 0o1/0o14 ],
  [ 0o1/0o200, 0o1/0o400, 0o1/0o14 ],
  [ 0o5/0o200, 0o1/0o400, 0o1/0o14 ],
];
const HAH6K6: [ number, number, number, number ][] = [
  [ 0o3, 0o1/0o40, 0o7/0o100, 0o7/0o100 ],
  [ 0o5, 0o1/0o20, 0o11/0o200, 0o5/0o40 ],
  [ 0o7, 0o3/0o40, 0o7/0o200, 0o3/0o20 ],
  [ 0o11, 0o3/0o40, 0o11/0o200, 0o1/0o10 ],
  [ 0o13, 0o1/0o10, 0o3/0o100, 0o3/0o40 ],
  [ 0o15, 0o3/0o20, 0o3/0o200, 0o3/0o100 ],
  [ 0o17, 0o1/0o4, 0o1/0o100, 0o1/0o40 ],
];

function kf2Muqni(): () => number {
  const muqsakxo = kf2Muqsakxo(0o3, BOLEVEK2FE / TANEKVEK2FE);
  let muqni = muqsakxo();
  return () => muqni += ( muqsakxo() - muqni ) / 0o100;
}

function kf2Sikubole(sahakani: number, j2wani: number, g2sa: number): Float32Array {
  const vop2 = new Float32Array(Math.ceil(( sahakani + TLAKAKANI ) * BOLEVEK2FE));
  const xaqadij2wani = j2wani * vap6zukani(0o1/0o2000);
  const j2wakek = Math.max(0o0, Math.min(0o1, Math.log2(j2wani / J2WAPLOSTEQ) * 0o5/0o4));
  const saxeg2sa = ( 0o3/0o4 + g2sa * 0o3/0o10 ) / Math.max(0o1/0o2, Math.min(0o1, sahakani * 0o2));
  const hax6mi = HAX6MI.map(( [ nalavem2, kaxtevem2, saboktif ], raqa ) => ( { x6miraqa: raqa + 0o1, vem2: nalavem2 * ( kaxtevem2 / nalavem2 ) ** j2wakek, saboktif: saboktif / saxeg2sa } ))
    .filter(( { x6miraqa } ) => xaqadij2wani * x6miraqa < BOLEVEK2FE * 0o3/0o10)
    .map(( { x6miraqa, vem2, saboktif } ) => {
      const x6misaka = Math.sin(Math.round(j2wani) * x6miraqa) / 0o2;
      const g2savem2 = vem2 * 0o2 ** x6misaka * vap6zukani(0o1/0o10) * ( 0o1/0o2 + g2sa * 0o3/0o4 );
      return { x6miraqa, vem2: x6miraqa > 0o1 ? g2savem2 : vem2, saboktif, muqni: kf2Muqni(), muqg2sa: x6miraqa > 0o1 ? 0o1/0o6 : 0o1/0o20 };
    });
  const h6k6saka = 0o1 - j2wakek * 0o3/0o4;
  const hah6k6 = HAH6K6.filter(( [ h6k6raqa ] ) => xaqadij2wani * h6k6raqa < BOLEVEK2FE * 0o3/0o10).map(( [ h6k6raqa, sefinisaka, g2b2vem2, sap2vem2 ] ) => {
    const sefini = xaqadij2wani * sefinisaka, vem2 = h6k6saka * Math.sqrt(0o3 * BOLEVEK2FE / ( Math.PI * sefini ));
    const h6k6j2wani = xaqadij2wani * h6k6raqa * ( 0o1 + ( h6k6raqa > 0o5 ? 0o1/0o100 : 0o1/0o1000 ) );
    return { g2b2vem2: g2b2vem2 * vem2, sap2vem2: sap2vem2 * vem2, tu5ekomani: new Tu5ekomani(h6k6j2wani, sefini) };
  });

  const muqg2b2ni = kf2Muqni();
  const j2wasaxe = ( 0o1/0o2 + Math.random() ) / 0o100, j2watif = 0o1/0o30 * vap6zukani(0o1/0o4);
  const x6mivem2 = new Float64Array(HAX6MI.length + 0o1), x6misakani = new Float64Array(HAX6MI.length + 0o1);
  let c2qni = 0o0, c2qsakani = 0o0, g2b2ni = 0o0, g2b2sakani = 0o0, sap2ni = 0o0, sap2sakani = 0o0;
  for ( let raqa = 0o0; raqa < vop2.length; raqa++ ) {
    if ( raqa % TANEKVEK2FE === 0o0 ) {
      const stih2 = raqa / BOLEVEK2FE, x6mistih2 = Math.max(0o0, stih2 - SAXETIF);
      const tlakakni = Math.max(0o0, Math.min(0o1, 0o1 + ( sahakani - stih2 ) / TLAKAKANI));
      const g2b2saka = 0o1 + muqg2b2ni() / 0o5;
      const j2wasaka = 0o1 + j2wasaxe * Math.exp(-x6mistih2 / j2watif) + ( g2b2saka - 0o1 ) / 0o60 - ( 0o1 - tlakakni ) * 0o1/0o200;
      c2qsakani = C2Q * xaqadij2wani * j2wasaka / BOLEVEK2FE;
      for ( const { x6miraqa, vem2, saboktif, muqni, muqg2sa } of hax6mi ) {
        const sabokni = 0o1 - Math.exp(-x6mistih2 / saboktif);
        const saxeni = x6miraqa === 0o1 ? sabokni * 0o5/0o10 + ( 0o1 - Math.exp(-x6mistih2 * 0o7) ) * 0o3/0o10 : x6miraqa === 0o2 ? sabokni : sabokni * sabokni;
        const sakavem2 = vem2 * saxeni * ( 0o1 + muqni() * muqg2sa ) * ( x6miraqa === 0o1 ? g2b2saka : g2b2saka * g2b2saka ) * tlakakni ** ( x6miraqa === 0o1 ? 0o2 : 0o3 );
        x6misakani[x6miraqa] = ( sakavem2 - x6mivem2[x6miraqa] ) / TANEKVEK2FE;
      }
      const g2b2tlakak = g2b2saka * tlakakni * tlakakni;
      g2b2sakani = ( Math.min(0o1, stih2 / SAP2TIF) * g2b2tlakak - g2b2ni ) / TANEKVEK2FE;
      sap2sakani = ( stih2 / SAP2TIF * Math.exp(0o1 - stih2 / SAP2TIF) * ( 0o1/0o2 + g2sa / 0o2 ) * g2b2tlakak - sap2ni ) / TANEKVEK2FE;
    }
    c2qni += c2qsakani;
    if ( c2qni > C2Q ) c2qni -= C2Q;
    g2b2ni += g2b2sakani;
    sap2ni += sap2sakani;
    const p2sakanto = 0o2 * Math.cos(c2qni);
    let bole = 0o0, h2y2kx6mi = 0o0, x6mini = Math.sin(c2qni);
    for ( let x6miraqa = 0o1; x6miraqa < x6mivem2.length; x6miraqa++ ) {
      x6mivem2[x6miraqa] += x6misakani[x6miraqa];
      bole += x6mini * x6mivem2[x6miraqa];
      const ksozx6mi = p2sakanto * x6mini - h2y2kx6mi;
      h2y2kx6mi = x6mini;
      x6mini = ksozx6mi;
    }
    const s2m2bole = sakxobole();
    let h6k6ni = 0o0;
    for ( const { g2b2vem2, sap2vem2, tu5ekomani } of hah6k6 ) h6k6ni += tu5ekomani.tu5ek(s2m2bole) * ( g2b2vem2 * g2b2ni + sap2vem2 * sap2ni );
    vop2[raqa] = bole + h6k6ni;
  }
  return vaj6finiBole(vop2, J6FINI, 0o1/0o200);
}

export function siku(qa12ke: BaseAudioContext, qa3akak: AudioNode, stih2: number, sahakani: number, j2wani: number, g2sa = 0o1) {
  const tif = Math.max(0o1/0o10, sahakani);
  const tanek = g2satanek(g2sa);
  vesax2zBole(qa12ke, qa3akak, stih2, {
    ca3aq: kf2Ca3aq("siku", tif, j2wani, tanek),
    hunaqvek2fe: 0o4,
    g2sa,
    kf2Vop2: () => kf2Sikubole(tif, j2wani, tanek),
  });
}
