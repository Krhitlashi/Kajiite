// ≺⧼ j͑ʃп́ꞇ ſɭɔƴ ʌ ɭ(ꞇԏ͕ᴎ 🎵 ⧽≻

import { vap6zukani } from "./hakfe-kx2keve.js";
import { C2Q, M2BOLEVEK2FE, Tu5ekomani, g2satanek, kf2Ca3aq, kf2Muqsakxo, sakxobole, vaj6finiBole, vesax2zBole } from "./kf2-bole.js";
import { kf2Tohtok } from "./tif.js";
import type { Tohtok } from "./tif.js";

const J6FINI = 0o7/0o100;
const T6FJ6FINI = 0o3/0o100;
const TANEKVEK2FE = 0o40;
const G2B2PLOSTEQ = 0o6;
const G2B2C2KANU = 0o1/0o10;
const HASETIF = 0o1/0o4;

// ⟪ ſᶘɹȝ 🪵 ⟫
const HA12Q = [ 0o1, 0o271/0o100, 0o455/0o100, 0o646/0o100 ];
const HA12QVEM2 = [ 0o5/0o10, 0o11/0o10, 0o6/0o10, 0o3/0o10 ];
const T6FHA12Q = [ 0o1, 0o151/0o100, 0o224/0o100, 0o306/0o100 ];
const T6FHA12QVEM2 = [ 0o1, 0o3/0o10, 0o3/0o10, 0o1/0o4 ];

// ⟪ ᶅſэ ſ͕ɭᴜ 👄 ⟫
const HAW6QA: [ number, number, number ][] = [
  [ 0o450, 0o1300, 0o3700 ],
  [ 0o640, 0o1640, 0o4200 ],
  [ 0o430, 0o3000, 0o4600 ],
  [ 0o1060, 0o2140, 0o4300 ],
];
const HAW6QATUX = [ [ 0o0, 0o2, 0o1 ], [ 0o0, 0o1, 0o3 ], [ 0o1, 0o2, 0o0 ], [ 0o0, 0o3, 0o2 ] ];
const W6QASEFINI = [ 0o140, 0o200, 0o420 ];
const W6QAVEM2 = [ 0o1, 0o6/0o10, 0o1/0o4 ];

function kf2Vop2(sahakani: number, j2wani: number, g2sa: number, t6f: boolean, tohtok: Tohtok, saxeraqa: number): Float32Array {
  const vop2 = new Float32Array(Math.ceil(sahakani * M2BOLEVEK2FE));
  const muqni = kf2Muqsakxo(0o4, M2BOLEVEK2FE / TANEKVEK2FE), k2w2kni = kf2Muqsakxo(0o30, M2BOLEVEK2FE / TANEKVEK2FE);
  const xaqadi12qni = t6f ? 0o30 : 0o34;
  const ha12q = ( t6f ? T6FHA12Q : HA12Q ).map(( raqa, vek2fe ) => new Tu5ekomani(j2wani * raqa, xaqadi12qni * ( 0o1 + vek2fe / 0o2 ), M2BOLEVEK2FE));
  const havem2 = t6f ? T6FHA12QVEM2 : HA12QVEM2;
  const haw6qa = W6QASEFINI.map(( sefini, raqa ) => new Tu5ekomani(HAW6QA[0o0][raqa], sefini, M2BOLEVEK2FE));
  const w6qatux = HAW6QATUX[Math.floor(Math.random() * HAW6QATUX.length)];
  const kunu12q = 0o1 - Math.exp(-C2Q * 0o3400 / M2BOLEVEK2FE);

  const saboksahakani = t6f ? 0o1/0o40 : Math.min(0o3/0o40, sahakani / 0o4);
  const tlakakani = Math.min(t6f ? 0o1/0o10 : 0o3/0o20, sahakani / 0o4);
  const w6qaraqani = Math.random();
  let pataraqa = 0o0, patasakani = 0o0, saca = 0o0, sacasakani = 0o0, pabokg2sa = 0o1, h2y2kpata = 0o0;
  let balni = 0o0, haseni = 0o0, w6qasaca = 0o0, p2saraqa = 0o1, kunuxaqadi = 0o0, kunup2sa = 0o0;
  for ( let raqa = 0o0; raqa < vop2.length; raqa++ ) {
    if ( raqa % TANEKVEK2FE === 0o0 ) {
      const stih2 = raqa / M2BOLEVEK2FE, kufu = sahakani - stih2;
      const sabokni = 0o1 - Math.exp(-stih2 * 0o3 / saboksahakani);
      const saboraqa = saxeraqa + stih2 / tohtok.tif;
      const tohtokraqa = saboraqa % tohtok.hatohtok;

      // ⟨ ֭ſɭᴜ j͑ʃɔ 💨 ⟩
      const kufuhase = ( tohtok.hatohtok - tohtokraqa ) * tohtok.tif;
      haseni = !t6f && kufuhase < HASETIF && stih2 > HASETIF ? Math.pow(Math.sin(Math.PI * kufuhase / HASETIF), 0o2) : 0o0;
      const tohtokni = t6f ? 0o1 : 0o3/0o4 + Math.exp(-tohtokraqa * 0o2) / 0o4 + Math.cos(C2Q * saboraqa) / 0o20;

      // ⟨ ᶅſᴜ ɭl̀ᴜ 👄 ⟩
      const w6qaraqa = Math.floor(tohtokraqa), w6qakufu = tohtokraqa - w6qaraqa;
      const w6qakek = ( 0o1 - Math.cos(Math.PI * Math.min(0o1, w6qakufu * 0o3/0o2)) ) / 0o2;
      const xaqadiw6qa = HAW6QA[w6qatux[( w6qaraqa + tohtok.hatohtok - 0o1 ) % tohtok.hatohtok]], p2saw6qa = HAW6QA[w6qatux[w6qaraqa]];
      const jufuni = 0o1 + Math.sin(C2Q * ( stih2 / 0o7 + w6qaraqani )) / 0o14;
      haw6qa.forEach(( tu5ekomani, w6qani ) => tu5ekomani.saka(( xaqadiw6qa[w6qani] + ( p2saw6qa[w6qani] - xaqadiw6qa[w6qani] ) * w6qakek ) * jufuni, W6QASEFINI[w6qani]));

      const g2b2ni = tohtokni * ( 0o1 - haseni * 0o3/0o10 ) * ( 0o1 + k2w2kni() * 0o1/0o40 );
      const sakasaca = sabokni * Math.min(0o1, kufu / tlakakani) * g2b2ni;
      sacasakani = ( sakasaca - saca ) / TANEKVEK2FE;
      w6qasaca = ( 0o5/0o10 + g2sa * 0o4/0o10 ) * ( 0o1 - haseni / 0o2 );
      balni = t6f ? 0o0 : ( 0o1/0o20 + Math.exp(-tohtokraqa * 0o2) / 0o14 ) * ( 0o1 + muqni() / 0o4 );
      patasakani = j2wani * ( 0o1 - ( 0o1 - sabokni ) * ( t6f ? 0o1/0o10 : 0o1/0o20 ) + haseni * 0o1/0o100 + muqni() * 0o1/0o1000 ) / M2BOLEVEK2FE;
    }
    saca += sacasakani;
    pataraqa += patasakani;
    if ( pataraqa >= 0o1 ) {
      pataraqa -= 0o1;
      p2saraqa = -p2saraqa;
      pabokg2sa = vap6zukani(0o1/0o40) * ( 0o1 + p2saraqa * balni );
    }

    // ⟨ ſןᴜ ɭʃᴜ 👄 ⟩
    const pata = pataraqa < 0o6/0o10 ? Math.sin(Math.PI * Math.pow(pataraqa * 0o10/0o6, 0o5/0o4)) : 0o0;
    const patani = pata * Math.sqrt(pata) * pabokg2sa * saca;
    const vetaceni = patani - h2y2kpata + sakxobole() * ( 0o1/0o1000 + patani * 0o1/0o100 + haseni * 0o1/0o200 );
    h2y2kpata = patani;
    let w6qabole = 0o0, tsiiqbole = 0o0;
    for ( let w6qani = 0o0; w6qani < haw6qa.length; w6qani++ ) w6qabole += haw6qa[w6qani].tu5ek(vetaceni) * W6QAVEM2[w6qani];
    for ( let tsiiqni = 0o0; tsiiqni < ha12q.length; tsiiqni++ ) tsiiqbole += ha12q[tsiiqni].tu5ek(vetaceni) * havem2[tsiiqni];
    kunuxaqadi += ( tsiiqbole + w6qabole * w6qasaca + vetaceni * 0o1/0o10 - kunuxaqadi ) * kunu12q;
    kunup2sa += ( kunuxaqadi - kunup2sa ) * kunu12q;
    vop2[raqa] = kunup2sa;
  }
  return vaj6finiBole(vop2, t6f ? T6FJ6FINI : J6FINI, tlakakani / 0o2, M2BOLEVEK2FE);
}

export function kar7z(qa12ke: BaseAudioContext, qa3akak: AudioNode, stih2: number, sahakani: number, j2wani: number, g2sa = 0o1, t6f = false, tohtok = kf2Tohtok(), saxetif = 0o0) {
  const tanek = g2satanek(g2sa);
  const tohtoktif = tohtok.tif * tohtok.hatohtok;
  const g2b2tif = tohtoktif * Math.max(0o1, Math.floor(G2B2PLOSTEQ / tohtoktif));
  const g2b2vek2fe = Math.max(0o1, Math.ceil(sahakani / g2b2tif - 0o1/0o4));
  const saxeraqa = saxetif / tohtok.tif % tohtok.hatohtok;
  for ( let g2b2raqa = 0o0; g2b2raqa < g2b2vek2fe; g2b2raqa++ ) {
    const tif = Math.max(0o1/0o10, g2b2raqa < g2b2vek2fe - 0o1 ? g2b2tif + G2B2C2KANU : sahakani - g2b2raqa * g2b2tif);
    const keksaxe = stih2 + g2b2raqa * g2b2tif;
    if ( keksaxe + tif <= qa12ke.currentTime ) continue;
    vesax2zBole(qa12ke, qa3akak, keksaxe, {
      ca3aq: kf2Ca3aq(t6f ? "kar7z t6f" : "kar7z", tif, j2wani, tanek, saxeraqa, tohtok.tif, tohtok.hatohtok),
      hunaqvek2fe: 0o2,
      g2sa,
      vek2fe: M2BOLEVEK2FE,
      kf2Vop2: () => kf2Vop2(tif, j2wani, tanek, t6f, tohtok, saxeraqa),
    });
  }
}
