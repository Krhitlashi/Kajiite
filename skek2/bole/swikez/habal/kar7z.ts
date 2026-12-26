// ≺⧼ j͑ʃп́ꞇ ſɭɔƴ ʌ ɭ(ꞇԏ͕ᴎ 🎵 ⧽≻

import { vap6zukani } from "./hakfe-kx2keve.js";
import { C2Q, M2BOLEVEK2FE, Tu5ekomani, g2satanek, kf2Ca3aq, kf2Muqsakxo, sakxobole, vaj6finiBole, vesax2zBole } from "./kf2-bole.js";

const J6FINI = 0o1/0o20;
const T6FJ6FINI = 0o1/0o40;
const TANEKVEK2FE = 0o40;
const G2B2PLOSTEQ = 0o6;
const G2B2C2KANU = 0o1/0o10;

// ⟪ ᶅſэ ſ͕ɭᴜ 👄 ⟫
const HAW6QA: [ number, number, number ][] = [
  [ 0o660, 0o2400, 0o4400 ],
  [ 0o1100, 0o3440, 0o5000 ],
  [ 0o540, 0o4000, 0o5400 ],
  [ 0o1260, 0o2700, 0o4600 ],
];

function kf2Vop2(sahakani: number, j2wani: number, g2sa: number, t6f: boolean): Float32Array {
  const vop2 = new Float32Array(Math.ceil(sahakani * M2BOLEVEK2FE));
  const pataj2wani = t6f ? j2wani * 0o3 : j2wani;
  const muqni = kf2Muqsakxo(0o4, M2BOLEVEK2FE / TANEKVEK2FE), k2w2kni = kf2Muqsakxo(0o30, M2BOLEVEK2FE / TANEKVEK2FE);

  const ha12q = [ 0o1, 0o271/0o100, 0o455/0o100, 0o646/0o100 ].map(( raqa, vek2fe ) => new Tu5ekomani(j2wani * raqa * ( t6f && vek2fe === 0o1 ? 0o3/( 0o271/0o100 ) : 0o1 ), j2wani * ( 0o1 + vek2fe ) / 0o6, M2BOLEVEK2FE));
  const havem2 = t6f ? [ 0o1/0o10, 0o1, 0o3/0o10, 0o1/0o4 ] : [ 0o1/0o2, 0o1/0o2, 0o3/0o10, 0o1/0o4 ];
  const haw6qa = [ 0o150, 0o220, 0o440 ].map(( sefini, raqa ) => new Tu5ekomani(HAW6QA[0o0][raqa], sefini, M2BOLEVEK2FE));
  const w6qavem2 = [ 0o1, 0o15/0o10, 0o3/0o4 ];

  // ⟨ ɭʃɀɹ 💨 ⟩
  const saboksahakani = t6f ? 0o1/0o40 : Math.min(0o3/0o40, sahakani / 0o4);
  const tlakakani = Math.min(t6f ? 0o3/0o40 : 0o1/0o10, sahakani / 0o4);
  const w6qavek2fe = 0o23/0o10 * vap6zukani(0o1/0o10);
  const saxew6qa = Math.floor(Math.random() * HAW6QA.length);
  let pataraqa = 0o0, patasakani = 0o0, saca = 0o0, sacasakani = 0o0, pabokg2sa = 0o1, h2y2kpata = 0o0;
  for ( let raqa = 0o0; raqa < vop2.length; raqa++ ) {
    if ( raqa % TANEKVEK2FE === 0o0 ) {
      const stih2 = raqa / M2BOLEVEK2FE, kufu = sahakani - stih2;
      const sabokni = 0o1 - Math.exp(-stih2 * 0o3 / saboksahakani);
      const w6qaraqa = stih2 * w6qavek2fe, w6qakek = ( 0o1 - Math.cos(Math.PI * ( w6qaraqa % 0o1 )) ) / 0o2;
      const xaqadiw6qa = HAW6QA[( saxew6qa + Math.floor(w6qaraqa) ) % HAW6QA.length], p2saw6qa = HAW6QA[( saxew6qa + Math.floor(w6qaraqa) + 0o1 ) % HAW6QA.length];
      haw6qa.forEach(( tu5ekomani, w6qani ) => tu5ekomani.saka(xaqadiw6qa[w6qani] + ( p2saw6qa[w6qani] - xaqadiw6qa[w6qani] ) * w6qakek, [ 0o150, 0o220, 0o440 ][w6qani]));
      const g2b2ni = 0o7/0o10 + Math.sin(C2Q * w6qaraqa) / 0o14 + k2w2kni() * 0o1/0o40;
      const sakasaca = sabokni * Math.min(0o1, kufu / tlakakani) * g2b2ni;
      sacasakani = ( sakasaca - saca ) / TANEKVEK2FE;
      patasakani = pataj2wani * ( 0o1 - ( 0o1 - sabokni ) * 0o1/0o20 + ( g2b2ni - 0o7/0o10 ) * 0o1/0o20 + muqni() * 0o1/0o1000 ) / M2BOLEVEK2FE;
    }
    saca += sacasakani;
    pataraqa += patasakani;
    if ( pataraqa >= 0o1 ) {
      pataraqa -= 0o1;
      pabokg2sa = vap6zukani(0o1/0o30);
    }

    // ⟨ ſןᴜ ɭʃᴜ 👄 ⟩
    const pata = pataraqa < 0o5/0o10 ? Math.sin(Math.PI * Math.pow(pataraqa * 0o10/0o5, 0o3/0o2)) : 0o0;
    const patani = pata * Math.sqrt(pata) * pabokg2sa * saca;
    const vetaceni = patani - h2y2kpata + sakxobole() * ( 0o1/0o400 + patani * 0o1/0o40 );
    h2y2kpata = patani;
    let w6qabole = 0o0, tsiiqbole = 0o0;
    for ( let w6qani = 0o0; w6qani < haw6qa.length; w6qani++ ) w6qabole += haw6qa[w6qani].tu5ek(vetaceni) * w6qavem2[w6qani];
    for ( let tsiiqni = 0o0; tsiiqni < ha12q.length; tsiiqni++ ) tsiiqbole += ha12q[tsiiqni].tu5ek(vetaceni) * havem2[tsiiqni];
    vop2[raqa] = tsiiqbole + w6qabole * ( 0o1/0o2 + g2sa / 0o2 ) + vetaceni * 0o1/0o10;
  }
  return vaj6finiBole(vop2, t6f ? T6FJ6FINI : J6FINI, tlakakani / 0o4, M2BOLEVEK2FE);
}

export function kar7z(qa12ke: BaseAudioContext, qa3akak: AudioNode, stih2: number, sahakani: number, j2wani: number, g2sa = 0o1, t6f = false) {
  const tanek = g2satanek(g2sa);
  const g2b2vek2fe = Math.max(0o1, Math.ceil(sahakani / G2B2PLOSTEQ));
  const g2b2tif = sahakani / g2b2vek2fe;
  for ( let g2b2raqa = 0o0; g2b2raqa < g2b2vek2fe; g2b2raqa++ ) {
    const tif = Math.max(0o1/0o10, g2b2raqa < g2b2vek2fe - 0o1 ? g2b2tif + G2B2C2KANU : g2b2tif);
    vesax2zBole(qa12ke, qa3akak, stih2 + g2b2raqa * g2b2tif, {
      ca3aq: kf2Ca3aq(t6f ? "kar7z t6f" : "kar7z", tif, j2wani, tanek),
      hunaqvek2fe: 0o2,
      g2sa,
      vek2fe: M2BOLEVEK2FE,
      kf2Vop2: () => kf2Vop2(tif, j2wani, tanek, t6f),
    });
  }
}
