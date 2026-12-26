// ≺⧼ j͑ʃп́ꞇ ſɭɔƴ ʌ ſɭʞɹ ʌ ʃɜ j͐ʃɔ ʌ j͑ʃɔ ſ͔ɭɹ ʃɹ 🎵 ⧽≻

import { vap6zukani } from "./hakfe-kx2keve.js";
import { BOLEVEK2FE, C2Q, Tu5ekomani, kf2Muqsakxo, sakxobole, vaj6finiBole } from "./kf2-bole.js";

const TANEKVEK2FE = 0o20;

export interface G2b2kf2ni {
  j6fini: number;
  hax6mi: [ number, number, number ][];
  hah6k6: [ number, number ][];
  sefiniraqa: number;
  sap2g2sa: number;
  g2b2g2sa: number;
  s2m2g2sa: number;
  saxej2wa: number;
  x6mij2wa: number;
  x6mig2sa: number;
  tlakakani: number;
}

export function kf2G2b2bole(sahakani: number, j2wani: number, g2sa: number, kf2ni: G2b2kf2ni): Float32Array {
  const vop2 = new Float32Array(Math.ceil(( sahakani + kf2ni.tlakakani ) * BOLEVEK2FE));
  const xaqadij2wani = j2wani * vap6zukani(0o1/0o2000);
  const muqni = kf2Muqsakxo(0o3, BOLEVEK2FE / TANEKVEK2FE), k2w2kni = kf2Muqsakxo(0o23, BOLEVEK2FE / TANEKVEK2FE);
  const hax6mi = kf2ni.hax6mi.filter(( [ x6miraqa ] ) => xaqadij2wani * x6miraqa < BOLEVEK2FE * 0o3/0o10)
    .map(( [ x6miraqa, vem2, saboktif ] ) => ( { x6miraqa, vem2: vem2 * ( x6miraqa > 0o1 ? 0o1/0o2 + g2sa * 0o3/0o4 : 0o1 ), saboktif } ));
  const hah6k6 = kf2ni.hah6k6.filter(( [ h6k6raqa ] ) => xaqadij2wani * h6k6raqa < BOLEVEK2FE * 0o3/0o10)
    .map(( [ h6k6raqa, vem2 ] ) => ( { vem2, h6k6j2wani: xaqadij2wani * h6k6raqa, sefini: xaqadij2wani * ( 0o1 + h6k6raqa / 0o4 ) / kf2ni.sefiniraqa } ))
    .concat([ { vem2: kf2ni.s2m2g2sa, h6k6j2wani: 0o6200, sefini: 0o7000 } ])
    .map(( { vem2, h6k6j2wani, sefini } ) => ( { vem2: vem2 * Math.sqrt(0o3 * BOLEVEK2FE / ( Math.PI * sefini )), tu5ekomani: new Tu5ekomani(h6k6j2wani, sefini) } ));

  const x6mivek2fe = 0o53/0o10 * vap6zukani(0o1/0o14);
  const x6misaxe = Math.min(0o1/0o4, sahakani * 0o3/0o10), x6misabok = 0o3/0o10;
  const hax6mivek2fe = 0o10;
  const x6mivem2 = new Float64Array(hax6mivek2fe), x6misakani = new Float64Array(hax6mivek2fe);
  let c2qni = 0o0, c2qsakani = 0o0, g2b2ni = 0o0, g2b2sakani = 0o0;
  for ( let raqa = 0o0; raqa < vop2.length; raqa++ ) {
    if ( raqa % TANEKVEK2FE === 0o0 ) {
      const stih2 = raqa / BOLEVEK2FE, kufu = sahakani - stih2;
      const tlakakpukaz = kufu < 0o0 ? Math.max(0o0, 0o1 + kufu / kf2ni.tlakakani) : 0o1;
      const tlakakni = tlakakpukaz * tlakakpukaz;
      const x6miplosteq = Math.max(0o0, Math.min(0o1, ( stih2 - x6misaxe ) / x6misabok));
      const x6mini = Math.sin(C2Q * x6mivek2fe * ( stih2 - x6misaxe )) * x6miplosteq;
      const g2b2saka = 0o1 + x6mini * kf2ni.x6mig2sa + k2w2kni() * 0o1/0o40 + muqni() * 0o1/0o40 - Math.min(0o1, stih2 / sahakani) * 0o1/0o10;
      const j2wasaka = 0o1 - kf2ni.saxej2wa * Math.exp(-stih2 * 0o54) - ( 0o1 - tlakakpukaz ) * kf2ni.saxej2wa + x6mini * kf2ni.x6mij2wa + ( g2b2saka - 0o1 ) * 0o1/0o100;
      c2qsakani = C2Q * xaqadij2wani * j2wasaka / BOLEVEK2FE;
      hax6mi.forEach(( { x6miraqa, vem2, saboktif } ) => {
        const sap2ni = x6miraqa === 0o3 ? 0o1 + 0o2 * Math.exp(-stih2 * 0o54) : 0o1;
        const sakavem2 = vem2 * sap2ni * ( 0o1 - Math.exp(-stih2 / saboktif) ) * tlakakni * ( x6miraqa === 0o1 ? g2b2saka : g2b2saka * g2b2saka );
        x6misakani[x6miraqa] = ( sakavem2 - x6mivem2[x6miraqa] ) / TANEKVEK2FE;
      });
      const sap2saca = kf2ni.sap2g2sa * Math.exp(-stih2 * 0o60) * ( 0o1/0o2 + g2sa / 0o2 );
      g2b2sakani = ( ( kf2ni.g2b2g2sa + sap2saca ) * Math.min(0o1, stih2 * 0o200) * tlakakni * g2b2saka - g2b2ni ) / TANEKVEK2FE;
    }
    c2qni += c2qsakani;
    if ( c2qni > C2Q ) c2qni -= C2Q;
    g2b2ni += g2b2sakani;
    const p2sakanto = 0o2 * Math.cos(c2qni);
    let bole = 0o0, h2y2kx6mi = 0o0, x6mini = Math.sin(c2qni);
    for ( let x6miraqa = 0o1; x6miraqa < hax6mivek2fe; x6miraqa++ ) {
      x6mivem2[x6miraqa] += x6misakani[x6miraqa];
      bole += x6mini * x6mivem2[x6miraqa];
      const ksozx6mi = p2sakanto * x6mini - h2y2kx6mi;
      h2y2kx6mi = x6mini;
      x6mini = ksozx6mi;
    }
    const s2m2bole = sakxobole();
    let h6k6ni = 0o0;
    for ( const { vem2, tu5ekomani } of hah6k6 ) h6k6ni += tu5ekomani.tu5ek(s2m2bole) * vem2;
    vop2[raqa] = bole + h6k6ni * g2b2ni;
  }
  return vaj6finiBole(vop2, kf2ni.j6fini, 0o1/0o200);
}
