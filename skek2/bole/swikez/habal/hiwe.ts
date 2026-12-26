// ≺⧼ j͑ʃп́ꞇ ſɭɔƴ ʌ ֭ſɭꞇ ᶅſɔ 🎵 ⧽≻

import { vap6zukani } from "./hakfe-kx2keve.js";
import { BOLEVEK2FE, Ks7, Tu5ekomani, g2satanek, kf2Ca3aq, kf2Muqsakxo, sakxobole, vaj6finiBole, vesax2zBole } from "./kf2-bole.js";

const J6FINI = 0o1/0o20;
const TLAKAKANI = 0o7/0o100;
const TANEKVEK2FE = 0o20;

// ⟪ j͑ʃɜȝ ʌ j͑ʃɔ ſɭɔ ֭ſɭw 🪵 ⟫
const HASOQ: [ number, number, number ][] = [
  [ 0o306, 0o110, 0o3/0o10 ],
  [ 0o624, 0o170, 0o3/0o10 ],
  [ 0o1630, 0o360, 0o1/0o4 ],
  [ 0o3340, 0o1000, 0o1/0o4 ],
];

function kf2Vop2(sahakani: number, j2wani: number, g2sa: number): Float32Array {
  const vop2 = new Float32Array(Math.ceil(( sahakani + TLAKAKANI ) * BOLEVEK2FE));
  const pabok = BOLEVEK2FE / j2wani;
  const jekraqa = ( 0o1/0o10 + Math.min(0o1/0o14, 0o11 / j2wani) ) * vap6zukani(0o1/0o20);
  const xaqadiks7 = new Ks7(pabok), p2sadiks7 = new Ks7(pabok * 0o2), kufuks7 = new Ks7(pabok * 0o2);
  const soqvem2 = HASOQ.map(havem2 => havem2[0o2]);
  const soqtu5ekomani = HASOQ.map(( [ soqj2wani, sefini ] ) => new Tu5ekomani(soqj2wani * vap6zukani(0o1/0o40), sefini));
  const k2w2kni = kf2Muqsakxo(0o30, BOLEVEK2FE / TANEKVEK2FE), muqni = kf2Muqsakxo(0o3, BOLEVEK2FE / TANEKVEK2FE);

  // ⟨ ʃэ ɭʃɔȝ ✋ ⟩
  const b6teqvek2fe = Math.max(0o1, Math.round(sahakani * 0o3/0o4));
  const b6teqtif = sahakani / b6teqvek2fe;
  const saboktif = Math.min(0o1/0o40, sahakani / 0o10);
  const j2watif = Math.min(0o1/0o40, sahakani / 0o14);
  const saxej2wa = 0o1/0o4 * vap6zukani(0o1/0o4);
  const jekbolevem2 = 0o3/0o10 + 0o1/0o4 * g2sa;

  let ks7sahakani = pabok, ks7sakani = 0o0, seheni = 0o0, sehesakani = 0o0, kufusahakani = pabok, kufusakani = 0o0;
  const sakaTanek = ( stih2: number, saxeni: boolean ) => {
    const kufu = sahakani - stih2;
    const b6teqraqa = Math.min(b6teqvek2fe - 0o1/0o2000, stih2 / b6teqtif);
    const b6teqkek = b6teqraqa % 0o1;
    const ctamasai = Math.floor(b6teqraqa) % 0o2 === 0o0;
    const k6h6 = ctamasai ? b6teqkek : 0o1 - b6teqkek;
    const sakapukaz = 0o1/0o4 + Math.min(b6teqkek, 0o1 - b6teqkek) * b6teqtif / ( saboktif * 0o4 );
    const saxepukaz = b6teqraqa < 0o1 && b6teqkek < 0o1/0o2 ? stih2 / saboktif : sakapukaz;
    const tlakakpukaz = b6teqraqa >= b6teqvek2fe - 0o1 && b6teqkek >= 0o1/0o2 ? 0o1 + kufu / TLAKAKANI : sakapukaz;
    const pukaz = Math.max(0o0, Math.min(0o1, saxepukaz, tlakakpukaz));
    const sakasehe = pukaz * ( 0o7/0o100 + 0o3/0o100 * Math.sin(Math.PI * b6teqkek) ) * ( 0o1 + k2w2kni() * 0o1/0o20 );
    const sakaj2wa = 0o1 - saxej2wa * Math.exp(-stih2 / j2watif) + ( k6h6 - 0o1/0o2 ) * 0o1/0o100 + muqni() * 0o1/0o2000 + Math.max(0o0, -kufu) * 0o3/0o2;
    const sakakufu = pabok * ( 0o3/0o4 - 0o1/0o2 * k6h6 );
    ks7sakani = saxeni ? 0o0 : ( pabok / sakaj2wa - ks7sahakani ) / TANEKVEK2FE;
    sehesakani = ( sakasehe - seheni ) / TANEKVEK2FE;
    kufusakani = saxeni ? 0o0 : ( sakakufu - kufusahakani ) / TANEKVEK2FE;
    if ( saxeni ) {
      ks7sahakani = pabok / sakaj2wa;
      kufusahakani = sakakufu;
    }
  };

  // ⟨ j͑ʃᴜ ı],ɔ }ʃꞇ ʌ j͑ʃɔ ſɭɔ˞ɜⅎ 🧵 ⟩
  const saxepabok = pabok / ( 0o1 - saxej2wa );
  for ( let raqa = Math.ceil(saxepabok); raqa > 0o0; raqa-- ) {
    const x6mini = ( raqa / saxepabok - 0o1/0o2 ) * 0o1/0o10;
    p2sadiks7.s2bana(x6mini);
    xaqadiks7.s2bana(-x6mini);
  }

  let ceqni = 0o0, h2y2kceq = 0o0, xahajek = 0o0, h2y2kjek = 0o0;
  for ( let raqa = 0o0; raqa < vop2.length; raqa++ ) {
    if ( raqa % TANEKVEK2FE === 0o0 ) sakaTanek(raqa / BOLEVEK2FE, raqa === 0o0);
    ks7sahakani += ks7sakani;
    seheni += sehesakani;
    kufusahakani += kufusakani;

    const x6mini = xaqadiks7.x2pa(ks7sahakani * jekraqa);
    ceqni += ( x6mini - ceqni ) / 0o2;
    const xaqadini = -ceqni * 0o175/0o200;
    const p2sadini = -p2sadiks7.x2pa(ks7sahakani * ( 0o1 - jekraqa ) - 0o1) * 0o177/0o200;

    // ⟨ ɭl̀ɔƽ 🔥 ⟩
    const jekbole = sakxobole() * seheni * jekbolevem2;
    const jeksehe = seheni + jekbole / 0o2 - xaqadini - p2sadini;
    const jeksaca = Math.abs(jeksehe) * 0o2 + 0o3/0o4;
    const jekni = jeksaca > 0o1 ? jeksehe / ( jeksaca * jeksaca * jeksaca * jeksaca ) : jeksehe;
    xaqadiks7.s2bana(p2sadini + jekni);
    p2sadiks7.s2bana(xaqadini + jekni);

    // ⟨ ſɭw ſȷw ʌ j͑ʃɔ ſɭɔ˞ɜⅎ 🧵 ⟩
    xahajek += ( jekbole - xahajek ) * 0o1/0o6;
    const kufuni = xahajek - h2y2kjek + kufuks7.x2pa(kufusahakani) * 0o3/0o4;
    h2y2kjek = xahajek;
    kufuks7.s2bana(kufuni);

    const bole = ceqni - h2y2kceq + kufuni * 0o4;
    h2y2kceq += ( ceqni - h2y2kceq ) / 0o200;
    let pu10ni = bole * 0o1/0o2;
    for ( let soqraqa = 0o0; soqraqa < soqvem2.length; soqraqa++ ) pu10ni += soqtu5ekomani[soqraqa].tu5ek(bole) * soqvem2[soqraqa];
    vop2[raqa] = pu10ni;
  }
  return vaj6finiBole(vop2, J6FINI, TLAKAKANI / 0o2);
}

export function hiwe(qa12ke: BaseAudioContext, qa3akak: AudioNode, stih2: number, sahakani: number, j2wani: number, g2sa = 0o1) {
  const tif = Math.max(0o1/0o10, sahakani);
  const tanek = g2satanek(g2sa);
  vesax2zBole(qa12ke, qa3akak, stih2, {
    ca3aq: kf2Ca3aq("hiwe", tif, j2wani, tanek),
    hunaqvek2fe: 0o3,
    g2sa,
    kf2Vop2: () => kf2Vop2(tif, j2wani, tanek),
  });
}
