// ≺⧼ j͑ʃп́ꞇ ſɭɔƴ ʌ ŋᷠɀꞇ ɽ͑ʃ'ᴜ 🎵 ⧽≻

import { vap6zukani } from "./hakfe-kx2keve.js";
import { BOLEVEK2FE, C2Q, Tu5ekomani, g2satanek, kf2Ca3aq, kf2Tu5eksakxo, vaj6finiBole, vesax2zBole } from "./kf2-bole.js";

const J6FINI = 0o15/0o100;

// ⟪ ſɭɔ ſᶘɹ 🎼 ⟫
const HAKE12: [ number, number, number ][] = [
  [ 0o1, 0o5/0o10, 0o7/0o10 ],
  [ 0o1, 0o3/0o10, 0o24/0o10 ],
  [ 0o1003/0o1000, 0o1/0o14, 0o26/0o10 ],
  [ 0o1003/0o400, 0o1/0o50, 0o14/0o10 ],
];
const P2SAKE12: [ number, number, number ][] = [
  [ 0o1, 0o3/0o40, 0o13/0o100 ],
  [ 0o243/0o100, 0o1/0o40, 0o5/0o100 ],
];

function kf2Vop2(j2wani: number, g2sa: number): Float32Array {
  const l6dani = Math.pow(0o670 / j2wani, 0o5/0o10);
  const sahakani = Math.min(0o30/0o10, 0o17/0o10 * l6dani) * ( 0o3/0o4 + g2sa / 0o4 );
  const vop2 = new Float32Array(Math.ceil(sahakani * BOLEVEK2FE));
  const p2sadij2wa = 0o4 + 0o14/0o10 / ( 0o1 + Math.pow(j2wani / 0o560, 0o4) );
  const p2sadivem2 = 0o5/0o10 + g2sa / 0o2;

  const kf2Ke12 = ( ke12j2wani: number, vem2: number, tif: number ) => {
    const b6cam2ni = Math.exp(-0o3 * Math.LN10 / ( tif * vap6zukani(0o1/0o10) * BOLEVEK2FE ));
    const c2qni = C2Q * ke12j2wani / BOLEVEK2FE;
    return {
      xaqadivem2: 0o2 * b6cam2ni * Math.cos(c2qni),
      p2sadivem2: b6cam2ni * b6cam2ni,
      xaqadini: 0o0,
      p2sadini: -Math.sin(c2qni) * vem2 * vap6zukani(0o1/0o10) * ( ke12j2wani < BOLEVEK2FE * 0o3/0o10 ? 0o1 : 0o0 ),
    };
  };
  const hake12 = [
    ...HAKE12.map(( [ raqaj2wani, vem2, tif ] ) => kf2Ke12(j2wani * raqaj2wani * vap6zukani(0o1/0o4000), vem2, tif * l6dani)),
    ...P2SAKE12.map(( [ raqaj2wani, vem2, tif ] ) => kf2Ke12(j2wani * p2sadij2wa * raqaj2wani * vap6zukani(0o1/0o40), vem2 * p2sadivem2, tif * l6dani)),
  ];
  const tikbole = kf2Tu5eksakxo(0o3400 * vap6zukani(0o1/0o10), 0o4400);
  const soqni = new Tu5ekomani(0o234 * vap6zukani(0o1/0o20), 0o50), p2sasoqni = new Tu5ekomani(0o560 * vap6zukani(0o1/0o20), 0o200);
  const sabokni = Math.exp(-0o1 / ( BOLEVEK2FE * 0o1/0o1000 ));

  let kufusaca = 0o1;
  for ( let raqa = 0o0; raqa < vop2.length; raqa++ ) {
    const stih2 = raqa / BOLEVEK2FE;
    let ke12bole = 0o0;
    for ( const ke12 of hake12 ) {
      const ke12ni = ke12.xaqadivem2 * ke12.xaqadini - ke12.p2sadivem2 * ke12.p2sadini;
      ke12.p2sadini = ke12.xaqadini;
      ke12.xaqadini = ke12ni;
      ke12bole += ke12ni;
    }

    // ⟨ ɭʃɜʞ 🎃 ⟩
    const tikni = stih2 < 0o1/0o10 ? tikbole() * Math.exp(-stih2 * 0o700) * ( 0o1/0o40 + g2sa * 0o1/0o20 ) : 0o0;
    const soqvetace = ke12bole + ( raqa < 0o100 ? 0o4 : 0o0 );
    kufusaca *= sabokni;
    vop2[raqa] = ke12bole * ( 0o1 - kufusaca ) + tikni + soqni.tu5ek(soqvetace) * 0o3/0o10 + p2sasoqni.tu5ek(soqvetace) * 0o3/0o20;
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
