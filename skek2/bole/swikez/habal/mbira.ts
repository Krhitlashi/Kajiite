// ≺⧼ j͑ʃп́ꞇ ſɭɔƴ ʌ ŋᷠɀꞇ ɽ͑ʃ'ᴜ 🎵 ⧽≻

import { vap6zukani } from "./hakfe-kx2keve.js";
import { BOLEVEK2FE, C2Q, g2satanek, kf2Ca3aq, kf2Tu5eksakxo, vaj6finiBole, vesax2zBole } from "./kf2-bole.js";

const J6FINI = 0o15/0o100;

// ⟪ ſɭɔ ſᶘɹ 🎼 ⟫
const HAKE12: [ number, number, number ][] = [
  [ 0o1, 0o1, 0o14/0o10 ],
  [ 0o1003/0o1000, 0o1/0o4, 0o23/0o10 ],
  [ 0o202/0o100, 0o3/0o40, 0o1/0o2 ],
  [ 0o554/0o100, 0o3/0o20, 0o1/0o2 ],
  [ 0o1630/0o100, 0o3/0o100, 0o1/0o14 ],
];

// ⟪ ſ͔ɭɔ ſןᴜ 🐚 ⟫
const HAGEPA: [ number, number, number ][] = [
  [ 0o3640, 0o700, 0o7/0o10 ],
  [ 0o6300, 0o1200, 0o6/0o10 ],
  [ 0o12700, 0o2300, 0o3/0o10 ],
];

function kf2Vop2(j2wani: number, g2sa: number): Float32Array {
  const l6dani = Math.pow(0o670 / j2wani, 0o1/0o4);
  const sahakani = 0o14/0o10 * l6dani * ( 0o3/0o4 + g2sa / 0o4 );
  const vop2 = new Float32Array(Math.ceil(sahakani * BOLEVEK2FE));

  const hake12 = HAKE12.map(( [ raqaj2wani, vem2, tif ] ) => {
    const ke12j2wani = j2wani * raqaj2wani * vap6zukani(0o1/0o2000);
    const b6cam2ni = Math.exp(-0o3 * Math.LN10 / ( tif * l6dani * vap6zukani(0o1/0o10) * BOLEVEK2FE ));
    const c2qni = C2Q * ke12j2wani / BOLEVEK2FE;
    return {
      xaqadivem2: 0o2 * b6cam2ni * Math.cos(c2qni),
      p2sadivem2: b6cam2ni * b6cam2ni,
      xaqadini: 0o0,
      p2sadini: -Math.sin(c2qni) * vem2 * vap6zukani(0o1/0o10) * ( ke12j2wani < BOLEVEK2FE * 0o3/0o10 ? 0o1 : 0o0 ),
    };
  });
  const hagepa = HAGEPA.map(( [ gepaj2wani, sefini, vem2 ] ) => ( { vem2, gepabole: kf2Tu5eksakxo(gepaj2wani * vap6zukani(0o1/0o20), sefini) } ));
  const tikbole = kf2Tu5eksakxo(0o4400 * vap6zukani(0o1/0o10), 0o4000);
  const soqc2qni = C2Q * 0o216 * vap6zukani(0o1/0o20) / BOLEVEK2FE;
  const xemasaca = 0o3/0o20 * vap6zukani(0o1/0o4);
  const gepab6cam2 = Math.exp(-0o1 / ( BOLEVEK2FE * 0o1/0o1000 ));

  let gepasaca = 0o0;
  for ( let raqa = 0o0; raqa < vop2.length; raqa++ ) {
    const stih2 = raqa / BOLEVEK2FE;
    let ke12bole = 0o0;
    for ( const ke12 of hake12 ) {
      const ke12ni = ke12.xaqadivem2 * ke12.xaqadini - ke12.p2sadivem2 * ke12.p2sadini;
      ke12.p2sadini = ke12.xaqadini;
      ke12.xaqadini = ke12ni;
      ke12bole += ke12ni;
    }

    // ⟨ ſ͔ɭɔ ſןᴜ 🐚 ⟩
    gepasaca = Math.max(gepasaca * gepab6cam2, ke12bole * g2sa - xemasaca);
    let bole = ke12bole;
    if ( gepasaca > 0o1/0o2000 ) for ( const { vem2, gepabole } of hagepa ) bole += gepabole() * gepasaca * vem2 * 0o1/0o2;

    if ( stih2 < 0o1/0o10 ) {
      bole += tikbole() * Math.exp(-stih2 * 0o1000) * ( 0o1/0o10 + g2sa * 0o1/0o10 );
      bole += Math.sin(soqc2qni * raqa) * Math.exp(-stih2 * 0o70) * Math.min(0o1, stih2 * 0o1000) * 0o1/0o4;
    }
    vop2[raqa] = bole * Math.min(0o1, raqa / 0o40);
  }
  return vaj6finiBole(vop2, J6FINI, sahakani * 0o3/0o10);
}

export function mbira(qa12ke: BaseAudioContext, qa3akak: AudioNode, stih2: number, j2wani: number, g2sa = 0o1) {
  const tanek = g2satanek(g2sa);
  vesax2zBole(qa12ke, qa3akak, stih2, {
    ca3aq: kf2Ca3aq("mbira", j2wani, tanek),
    hunaqvek2fe: 0o4,
    g2sa,
    kf2Vop2: () => kf2Vop2(j2wani, tanek),
  });
}
