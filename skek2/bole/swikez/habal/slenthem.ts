// ≺⧼ j͑ʃп́ꞇ ſɭɔƴ ʌ j͑ʃͷ̗ɔ }ʃƨᴜ̩ɔc̭ 🎵 ⧽≻

import { vap6zukani } from "./hakfe-kx2keve.js";
import { C2Q, M2BOLEVEK2FE, g2satanek, kf2Ca3aq, kf2Tu5eksakxo, vaj6finiBole, vesax2zBole } from "./kf2-bole.js";

const J6FINI = 0o23/0o100;
const SAHAKANI = 0o110/0o20;

// ⟪ ſɭɔ ſᶘɹ 🎼 ⟫
const HAKE12: [ number, number, number, number ][] = [
  [ 0o1, 0o1, 0o6, 0o1/0o40 ],
  [ 0o2, 0o3/0o400, 0o5, 0o1/0o40 ],
  [ 0o541/0o200, 0o3/0o1000, 0o4, 0o1/0o200 ],
  [ 0o3, 0o3/0o200, 0o5, 0o1/0o20 ],
  [ 0o573/0o100, 0o3/0o100, 0o3, 0o1/0o1000 ],
  [ 0o1154/0o100, 0o3/0o400, 0o1, 0o1/0o1000 ],
  [ 0o1610/0o100, 0o1/0o200, 0o3/0o4, 0o1/0o1000 ],
];

function kf2Vop2(j2wani: number, g2sa: number): Float32Array {
  const vop2 = new Float32Array(Math.ceil(SAHAKANI * M2BOLEVEK2FE));
  for ( const [ raqaj2wani, vem2, tif, saboktif ] of HAKE12 ) {
    const saxeke12 = raqaj2wani === 0o1;
    const c2qni = C2Q * j2wani * raqaj2wani * ( saxeke12 ? 0o1 : vap6zukani(0o1/0o200) ) / M2BOLEVEK2FE;
    if ( c2qni > Math.PI * 0o7/0o10 ) continue;
    const g2sani = saxeke12 ? 0o1 : ( 0o1/0o4 + g2sa * 0o3/0o4 ) * vap6zukani(0o3/0o10);
    const b6cam2ni = Math.exp(-0o3 * Math.LN10 / ( tif * vap6zukani(0o1/0o10) * M2BOLEVEK2FE ));
    const sabokni = Math.exp(-0o1 / ( saboktif * M2BOLEVEK2FE ));
    const xaqadivem2 = 0o2 * Math.cos(c2qni);
    let xaqadini = 0o0, p2sadini = -Math.sin(c2qni), saca = vem2 * g2sani, kufusabok = saxeke12 ? 0o3/0o4 : 0o1;
    for ( let raqa = 0o0; raqa < vop2.length; raqa++ ) {
      const ke12ni = xaqadivem2 * xaqadini - p2sadini;
      p2sadini = xaqadini;
      xaqadini = ke12ni;
      saca *= b6cam2ni;
      kufusabok *= sabokni;
      vop2[raqa] += ke12ni * saca * ( 0o1 - kufusabok );
    }
  }

  // ⟨ ſɟᴜ ſ̀ȷɔƽ 🔨 ⟩
  const ca3ekbole = kf2Tu5eksakxo(0o600, 0o600, M2BOLEVEK2FE), xaqadica3ek = kf2Tu5eksakxo(0o4400, 0o6000, M2BOLEVEK2FE);
  const soqc2qni = C2Q * 0o130 / M2BOLEVEK2FE;
  for ( let raqa = 0o0; raqa < M2BOLEVEK2FE / 0o4; raqa++ ) {
    const stih2 = raqa / M2BOLEVEK2FE;
    const sabokni = Math.min(0o1, stih2 * 0o400);
    const ca3ekni = ca3ekbole() * Math.exp(-stih2 * 0o120) / 0o14 + xaqadica3ek() * Math.exp(-stih2 * 0o240) * ( 0o1/0o4 + g2sa * 0o3/0o4 ) / 0o14;
    vop2[raqa] += sabokni * ( ca3ekni + Math.sin(soqc2qni * raqa) * Math.exp(-stih2 * 0o54) / 0o14 );
  }
  return vaj6finiBole(vop2, J6FINI, 0o14/0o10, M2BOLEVEK2FE);
}

export function slenthem(qa12ke: BaseAudioContext, qa3akak: AudioNode, stih2: number, j2wani: number, g2sa = 0o1) {
  const tanek = g2satanek(g2sa);
  vesax2zBole(qa12ke, qa3akak, stih2, {
    ca3aq: kf2Ca3aq("slenthem", j2wani, tanek),
    hunaqvek2fe: 0o2,
    g2sa,
    vek2fe: M2BOLEVEK2FE,
    kf2Vop2: () => kf2Vop2(j2wani, tanek),
  });
}
