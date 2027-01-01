// ≺⧼ ɭʃȝɹ ᶅſᴜ 🐟 ⧽≻

import * as THREE from "three";
import { kf2HkoTanek, kf2QoxaCibe, type QoxaSak } from "./qoxa-caceme.js";
import { kf2CerukTanek, kf2Cet2Ka5ik, kf2CibeQoxa, kf2KacaQoxa, kf2SakVem2, kf2T2banuQoxa, kf2TamceS2karanu, kf2TokQoxa,
  vakox2q3ap2Kek, vepaq3ap2Hate, vepaq3ap2Kek, vepaqW2d2Kek, type Kef3ap2, type N2kKa5ik, type S2karanuRuva } from "./3ap2-qoxa.js";
import { kf2TanekPukek, kf2TanekTahaq, kf2W2d2Pukek, TQ2WAK6SISAIWEH2, TQ2WAWEH2 } from "./tanek-haweh2.js";
import type { Paga, PudalCaceme } from "./pudal-hahunaq.js";

// ⟨ j͑ʃɜȝ ʌ j͑ʃᴜƽ 📃 ⟩
const HASAK: QoxaSak[] = kf2QoxaCibe([
  [ -0o73/0o100, 0o61/0o10000, 0o37/0o1000, -0o34/0o1000 ], [ -0o63/0o100, 0o213/0o10000, 0o4/0o100, -0o36/0o1000 ], [ -0o46/0o100, 0o42/0o1000, 0o57/0o1000, -0o55/0o1000 ], [ -0o23/0o100, 0o67/0o1000, 0o105/0o1000, -0o105/0o1000 ],
  [ 0o0, 0o11/0o100, 0o123/0o1000, -0o124/0o1000 ], [ 0o1/0o4, 0o124/0o1000, 0o132/0o1000, -0o13/0o100 ], [ 0o35/0o100, 0o13/0o100, 0o123/0o1000, -0o115/0o1000 ], [ 0o50/0o100, 0o12/0o100, 0o73/0o1000, -0o66/0o1000 ],
  [ 0o62/0o100, 0o103/0o1000, 0o315/0o10000, -0o37/0o1000 ], [ 0o73/0o100, 0o71/0o1000, 0o61/0o10000, -0o244/0o10000 ], [ 0o1, 0o54/0o1000, -0o203/0o100000, -0o213/0o10000 ],
], 0o4);
const TUSSAK: QoxaSak[] = kf2QoxaCibe([
  [ 0o315/0o1000, 0o56/0o1000, -0o37/0o1000, -0o75/0o1000 ], [ 0o424/0o1000, 0o112/0o1000, -0o44/0o1000, -0o11/0o100 ], [ 0o55/0o100, 0o107/0o1000, -0o4/0o100, -0o76/0o1000 ], [ 0o67/0o100, 0o75/0o1000, -0o213/0o10000, -0o55/0o1000 ], [ 0o77/0o100, 0o56/0o1000, -0o173/0o10000, -0o41/0o1000 ],
], 0o4);
const HAVESEFESTAF: ReadonlyArray<readonly [ number, number ]> = [
  [ 0o55/0o100, 0o146/0o1000 ], [ 0o27/0o100, 0o103/0o1000 ], [ 0o7/0o100, 0o63/0o1000 ], [ -0o7/0o100, 0o63/0o1000 ], [ -0o244/0o1000, 0o56/0o1000 ], [ -0o41/0o100, 0o51/0o1000 ], [ -0o54/0o100, 0o44/0o1000 ],
];
const T2BANU = { kanto: 0o67/0o1000, l6da: 0o63/0o1000, ksoko: 0o44/0o100, ka5ik: 0o244/0o10000 };

const HAKEF3AP2: Kef3ap2[] = [
  { n2k: [ 0o0, 0o0, 0o63/0o1000 ] },
  { n2k: [ 0o0, 0o0, -0o115/0o1000 ], hat: 0o0 },
  { n2k: [ 0o0, 0o0, -0o212/0o1000 ], hat: 0o1 },
  { n2k: [ 0o0, 0o0, -0o1/0o4 ], hat: 0o2 },
  { n2k: [ 0o0, 0o0, -0o1/0o4 ], hat: 0o3 },
  { n2k: [ 0o0, -0o51/0o1000, 0o27/0o100 ], hat: 0o0 },
  { n2k: [ 0o11/0o100, -0o315/0o10000, 0o11/0o100 ], hat: 0o0 },
  { n2k: [ -0o11/0o100, -0o315/0o10000, 0o11/0o100 ], hat: 0o0 },
  { n2k: [ 0o44/0o1000, -0o11/0o100, 0o173/0o1000 ], hat: 0o0 },
  { n2k: [ -0o44/0o1000, -0o11/0o100, 0o173/0o1000 ], hat: 0o0 },
];

// ⟨ ſ̀ȷᴜ ſןɹ ʌ j͑ʃɹ ſɭᴜ ɽ͑ʃ'ᴜ }ʃw 📃 ⟩
const kf21am2S2karanu: S2karanuRuva = n2k => kf2TamceS2karanu(-n2k.z, [ 0o0, 0o315/0o10000, 0o244/0o1000, 0o444/0o1000, 0o64/0o100 ], 0o11/0o100, [ 0o0, 0o1, 0o2, 0o3, 0o4 ]);

function kf2KacaS2karanu( k2fe3ap2: number, sahakaniRuva: ( n2k: THREE.Vector3 ) => number ): S2karanuRuva {
  return n2k => {
    const kaca = THREE.MathUtils.smoothstep(sahakaniRuva(n2k), 0o0, 0o51/0o1000);
    return [ [ 0o0, 0o1 - kaca ], [ k2fe3ap2, kaca ] ];
  };
}

// ⟨ j͑ʃɜȝ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟩
function kf2SakN2k( hasak: QoxaSak[], ksoko: number, tafkaq: number, cet2Ka5ik: number ): THREE.Vector3 {
  const [ , sefini, cepu, psaz ] = kf2SakVem2(hasak, ksoko);
  const cet2 = kf2Cet2Ka5ik(Math.min(ksoko - hasak[0o0][0o0], hasak[hasak.length - 0o1][0o0] - ksoko), cet2Ka5ik);
  const cepuCos = Math.cos(tafkaq), tapuSin = Math.sin(tafkaq);
  const kf2Qokuba = ( vem2: number ): number => Math.sign(vem2) * Math.abs(vem2) ** ( 0o7/0o10 );
  return new THREE.Vector3(kf2Qokuba(tapuSin) * sefini * cet2, ( cepu + psaz ) / 0o2 + kf2Qokuba(cepuCos) * ( cepu - psaz ) / 0o2 * cet2, ksoko);
}

function kf2SakQoxa( hasak: QoxaSak[], vesefestafVem2: number, tanekRuva: ( n2k: THREE.Vector3, tafkaq: number ) => number ): THREE.BufferGeometry {
  const kf2N2k = ( p6zukani: number, tafkaq: number ): THREE.Vector3 => {
    const kek = ( 0o1 - Math.cos(p6zukani * Math.PI) ) / 0o2 * 0o1/0o2 + p6zukani * 0o1/0o2;
    return kf2SakN2k(hasak, THREE.MathUtils.lerp(hasak[0o0][0o0], hasak[hasak.length - 0o1][0o0], kek), tafkaq, 0o315/0o10000);
  };
  return kf2CibeQoxa(vesefestafVem2, 0o40, kf2N2k, 0o0, ( p6zukani, tafkaq ) => tanekRuva(kf2N2k(p6zukani, tafkaq), tafkaq));
}

// ⟨ j͑ʃɜȝ ʌ ɭʃᴜ }ʃɔƽ 📃 ⟩
function kf2SoqTanek( n2k: THREE.Vector3, tafkaq: number ): number {
  const kaye = Math.abs(THREE.MathUtils.euclideanModulo(tafkaq + Math.PI, Math.PI * 0o2) - Math.PI);
  const kf2Ruva = ( pal6: number ): number => Math.max(...HAVESEFESTAF.map(( [ sost2, sahakani ] ) =>
    0o1 - Math.abs(( n2k.z - sost2 - ( kaye - 0o132/0o100 ) * 0o173/0o10000 ) / ( sahakani * pal6 )) ** 0o3 - Math.abs(( kaye - 0o126/0o100 ) / ( 0o103/0o100 * pal6 )) ** 0o3));
  const t2banuH6kuni = Math.hypot(Math.abs(n2k.x) - T2BANU.kanto, n2k.y - T2BANU.l6da, n2k.z - T2BANU.ksoko) / T2BANU.ka5ik - 0o7/0o4;
  return kf2HkoTanek(Math.min(kf2Ruva(0o1), t2banuH6kuni * 0o2), Math.min(kf2Ruva(0o55/0o100), t2banuH6kuni * 0o2 - 0o1), Math.min(kf2Ruva(0o3/0o10), t2banuH6kuni * 0o2 - 0o2));
}

// ⟨ ſɭᴜ ſɟᴜ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟩
function kf21am2Kaca( saxeni: number, tlakak: number, kaye: number, kf2L6da: ( kek: number ) => number, flak: number, cerukVem2: number ): THREE.BufferGeometry {
  return kf2KacaQoxa({
    kf2N2k: ( kek, l6da ) => {
      const ksoko = THREE.MathUtils.lerp(saxeni, tlakak, kek), [ , , cepu, psaz ] = kf2SakVem2(HASAK, ksoko);
      return new THREE.Vector3(0o0, ( kaye > 0o0 ? cepu : psaz ) + kaye * ( l6da * kf2L6da(kek) - 0o122/0o10000 ), ksoko - l6da * flak * ( 0o1/0o2 + kek / 0o2 ));
    },
    tanek: 0o35/0o10000, tohte: 0o132/0o10000, kekVem2: cerukVem2 * 0o4, l6daVem2: 0o10, vesefestaf: 0o1, tanekRuva: kf2CerukTanek(cerukVem2),
  });
}

function kf2Hakaca(): THREE.BufferGeometry[] {
  const kf2Fkabe = ( kek: number, sozui: number ): number => Math.sin(Math.min(0o1, kek / sozui) * Math.PI / 0o2) * ( 0o1 - Math.max(0o0, kek - sozui) / ( 0o1 - sozui ) * 0o1/0o2 ) * Math.sqrt(0o1 - kek ** 0o14);
  const hakaca = [
    vepaq3ap2Kek(kf21am2Kaca(0o303/0o1000, 0o122/0o1000, 0o1, kek => 0o173/0o10000 + 0o115/0o1000 * kf2Fkabe(kek, 0o3/0o10), 0o63/0o1000, 0o5), kf21am2S2karanu),
    vepaq3ap2Kek(kf21am2Kaca(0o56/0o1000, -0o57/0o100, 0o1, kek => 0o173/0o10000 + 0o103/0o1000 * kf2Fkabe(kek, 0o146/0o1000), 0o56/0o1000, 0o16), kf21am2S2karanu),
    vepaq3ap2Kek(kf21am2Kaca(-0o51/0o1000, -0o3/0o4, -0o1, kek => 0o173/0o10000 + 0o63/0o1000 * kf2Fkabe(kek, 0o146/0o1000), 0o51/0o1000, 0o14), kf21am2S2karanu),
    vepaq3ap2Kek(kf2KacaQoxa({
      kf2N2k: ( kek, l6da ) => {
        const tafkaq = ( kek - 0o1/0o2 ) * 0o3/0o2, sahakani = 0o23/0o100 - ( kek * 0o2 - 0o1 ) ** 0o6 * 0o56/0o1000;
        return new THREE.Vector3(0o0, ( kek - 0o1/0o2 ) * 0o56/0o1000 + Math.sin(tafkaq) * l6da * sahakani, -0o67/0o100 - Math.cos(tafkaq) * l6da * sahakani);
      },
      tanek: 0o41/0o10000, tohte: 0o122/0o10000, kekVem2: 0o40, l6daVem2: 0o10, vesefestaf: 0o1, tanekRuva: kf2CerukTanek(0o10),
    }), kf21am2S2karanu),
  ];
  for ( const [ kayeK2fe, kaye ] of [ 0o1, -0o1 ].entries() ) {
    hakaca.push(vepaq3ap2Kek(kf2KacaQoxa({
      kf2N2k: ( kek, l6da ) => {
        const tafkaq = 0o123/0o100 - kek * 0o2, sahakani = l6da * ( 0o315/0o1000 - ( kek * 0o2 - 0o1 ) ** 0o6 * 0o103/0o1000 );
        return new THREE.Vector3(kaye * ( 0o1/0o10 + Math.cos(tafkaq * 0o1/0o2 - 0o146/0o1000) * sahakani * 0o3/0o4 ),
          -0o315/0o10000 + ( 0o1/0o2 - kek ) * 0o103/0o1000 + Math.sin(tafkaq) * sahakani * 0o63/0o100, 0o205/0o1000 - ( 0o1/0o2 - Math.abs(kek - 0o1/0o2) ) * 0o244/0o10000 - sahakani * 0o46/0o100);
      },
      tanek: 0o41/0o10000, tohte: 0o122/0o10000, kekVem2: 0o50, l6daVem2: 0o10, vesefestaf: 0o1, tanekRuva: kf2CerukTanek(0o12),
    }), kf2KacaS2karanu(0o6 + kayeK2fe, n2k => Math.abs(n2k.x) - 0o75/0o1000)));
    hakaca.push(vepaq3ap2Kek(kf2KacaQoxa({
      kf2N2k: ( kek, l6da ) => {
        const tafkaq = 0o72/0o100 - kek * 0o106/0o100, sahakani = l6da * ( 0o1/0o4 - kek * 0o315/0o10000 - ( kek * 0o2 - 0o1 ) ** 0o6 * 0o44/0o1000 );
        return new THREE.Vector3(kaye * ( 0o41/0o1000 + Math.sin(tafkaq) * sahakani * 0o63/0o100 ), -0o103/0o1000 - Math.cos(tafkaq) * sahakani * 0o46/0o100, 0o275/0o1000 - kek * 0o44/0o1000 - sahakani * 0o3/0o4);
      },
      tanek: 0o41/0o10000, tohte: 0o102/0o10000, kekVem2: 0o24, l6daVem2: 0o7, vesefestaf: 0o1, tanekRuva: kf2CerukTanek(0o5),
    }), kf2KacaS2karanu(0o10 + kayeK2fe, n2k => -0o103/0o1000 - n2k.y)));
  }
  return hakaca;
}

// ⟨ ɭʃɔ ŋᷠɹ ʌ ֭ſɭᴜ ſ̀ȷᴜ ſןɹ 📃 ⟩
function kf2Hatem2(): THREE.BufferGeometry[] {
  const kf2L6da = ( ksoko: number ): number => 0o173/0o10000 + ( ksoko > 0o0 ? ksoko * 0o173/0o10000 : 0o0 ) + ksoko * 0o122/0o10000;
  const hakek = [ kf2TokQoxa(Array.from({ length: 0o14 }, ( _vem2, kekK2fe ): N2kKa5ik => {
    const ksoko = 0o1/0o2 - kekK2fe * 0o75/0o1000;
    return [ 0o0, kf2L6da(ksoko), ksoko, 0o116/0o10000 - kekK2fe * 0o41/0o100000 ];
  }), 0o50, 0o6, 0o2, 0o2) ];
  for ( let ksikK2fe = 0o0; ksikK2fe < 0o16; ksikK2fe++ ) {
    const ksoko = 0o22/0o100 - ksikK2fe * 0o47/0o1000, [ , sefini, cepu, psaz ] = kf2SakVem2(HASAK, ksoko);
    const cepuL6da = kf2L6da(ksoko);
    hakek.push(kf2TokQoxa([ [ 0o0, cepuL6da, ksoko, 0o41/0o10000 ], [ 0o0, ( cepuL6da + cepu ) / 0o2, ksoko - 0o173/0o10000, 0o35/0o10000 ], [ 0o0, cepu * 0o63/0o100, ksoko - 0o44/0o1000, 0o244/0o100000 ] ], 0o4, 0o5, 0o2, 0o1));
    for ( const kaye of [ 0o1, -0o1 ] ) {
      hakek.push(kf2TokQoxa([ [ 0o0, cepuL6da, ksoko, 0o41/0o10000 ], [ kaye * sefini * 0o46/0o100, cepuL6da - 0o122/0o10000, ksoko - 0o122/0o10000, 0o35/0o10000 ],
        [ kaye * sefini * 0o52/0o100, psaz * 0o315/0o1000, ksoko - 0o315/0o10000, 0o305/0o100000 ], [ kaye * sefini * 0o23/0o100, psaz * 0o3/0o4, ksoko - 0o51/0o1000, 0o244/0o100000 ] ], 0o7, 0o5, 0o2, 0o1));
    }
  }
  for ( const kaye of [ 0o1, -0o1 ] ) {
    for ( let kekK2fe = 0o0; kekK2fe < 0o3; kekK2fe++ ) {
      const ksoko = 0o35/0o100 - kekK2fe * 0o27/0o1000;
      hakek.push(kf2TokQoxa([ [ kaye * 0o37/0o1000, 0o37/0o1000, ksoko, 0o102/0o10000 ], [ kaye * 0o73/0o1000, 0o0, ksoko - 0o173/0o10000, 0o112/0o10000 ], [ kaye * 0o44/0o1000, -0o51/0o1000, ksoko + 0o122/0o10000, 0o102/0o10000 ] ], 0o7, 0o6, 0o3, 0o2 - kekK2fe % 0o2));
    }
  }
  return hakek;
}

function kf2HaSoqKek(): THREE.BufferGeometry[] {
  return [
    vepaq3ap2Kek(kf2SakQoxa(HASAK, 0o100, kf2SoqTanek), kf21am2S2karanu),
    vepaq3ap2Kek(kf2SakQoxa(TUSSAK, 0o30, ( n2k, tafkaq ) => {
      const tapu = Math.cos(tafkaq) + 0o1/0o4, sahakani = ( n2k.z - 0o61/0o100 ) / ( 0o134/0o1000 );
      return kf2HkoTanek(0o1 - ( ( tapu + 0o3/0o4 ) / ( 0o46/0o100 ) ) ** 0o2 - sahakani ** 0o4, 0o1 - ( ( tapu + 0o3/0o4 ) / ( 0o315/0o1000 ) ) ** 0o2 - ( sahakani / ( 0o55/0o100 ) ) ** 0o4);
    }), n2k => {
      const tus = THREE.MathUtils.smoothstep(n2k.z, 0o33/0o100, 0o41/0o100);
      return [ [ 0o0, 0o1 - tus ], [ 0o5, tus ] ];
    }),
    ...kf2Hakaca(),
  ];
}

function kf2Hat2banu(): THREE.BufferGeometry[] {
  return [ 0o1, -0o1 ].map(kaye =>
    vepaq3ap2Kek(kf2T2banuQoxa(kaye * T2BANU.kanto, T2BANU.l6da, T2BANU.ksoko, T2BANU.ka5ik, 0o3), () => [ [ 0o0, 0o1 ] ]));
}

export function vepaqTq2waCaceme(): PudalCaceme {
  const tahaq = kf2TanekTahaq(TQ2WAWEH2);
  const w2d2Kek = vepaqW2d2Kek(vakox2q3ap2Kek(kf2HaSoqKek()));
  const tem2Kek = vakox2q3ap2Kek([ ...kf2Hatem2().map(kek => vepaq3ap2Kek(kek, kf21am2S2karanu)), ...kf2Hat2banu() ]);
  const hakek = [ { qoxa: w2d2Kek, pukek: kf2W2d2Pukek(tahaq) }, { qoxa: tem2Kek, pukek: kf2TanekPukek(tahaq) } ];
  return {
    kf2Caceme: () => vepaq3ap2Hate(HAKEF3AP2, hakek),
    p6zukani: 0o100, teru: 0o35, pudal: "tq2wa", h6kuniPlosteq: 0o5/0o10, seheniP6zuk: 0o1/0o2, l6dax6misaiP6zuk: 0o3/0o4,
  };
}

// ⟨ ſɭэ j͑ʃꞇ ʌ j͑ʃɔ ɭʃȝɹ ᶅſᴜ 📃 ⟩
const K6SISAI = { laz: 0o3/0o10, lazPal6: 0o3/0o4, kaca: 0o5/0o40, kacaPal6: 0o5/0o10 };

function kf2K6sisaiKsoko( ksoko: number ): number {
  return ksoko <= K6SISAI.laz ? ksoko : K6SISAI.laz + ( ksoko - K6SISAI.laz ) * K6SISAI.lazPal6;
}

function kf2K6sisaiQoxa( qoxa: THREE.BufferGeometry ): THREE.BufferGeometry {
  const haxekuxa = qoxa.getAttribute("position");
  for ( let n2kK2fe = 0o0; n2kK2fe < haxekuxa.count; n2kK2fe++ ) {
    const kanto = haxekuxa.getX(n2kK2fe), kacaH6kuni = Math.max(0o0, Math.abs(kanto) - K6SISAI.kaca);
    haxekuxa.setXYZ(n2kK2fe, Math.sign(kanto) * ( Math.abs(kanto) - kacaH6kuni * ( 0o1 - K6SISAI.kacaPal6 ) ),
      haxekuxa.getY(n2kK2fe), kf2K6sisaiKsoko(haxekuxa.getZ(n2kK2fe)));
  }
  return qoxa;
}

function kf2Hageljo(): THREE.BufferGeometry[] {
  const ksoko = 0o25/0o100, [ , sefini, cepu, psaz ] = kf2SakVem2(HASAK, ksoko);
  return [ 0o1, -0o1 ].map(kaye => vepaq3ap2Kek(kf2TokQoxa([ [ kaye * sefini * 0o3/0o4, cepu * 0o5/0o10, ksoko, 0o41/0o10000 ],
    [ kaye * sefini * 0o75/0o100, 0o0, ksoko - 0o1/0o100, 0o1/0o100 ], [ kaye * sefini * 0o3/0o4, psaz * 0o3/0o4, ksoko + 0o1/0o40, 0o41/0o10000 ] ],
  0o14, 0o6, 0o3, 0o2), () => [ [ 0o0, 0o1 ] ]));
}

export function vepaqTq2waK6sisaiCaceme(): PudalCaceme {
  const hakek = [ { qoxa: kf2K6sisaiQoxa(vakox2q3ap2Kek([ ...kf2HaSoqKek(), ...kf2Hageljo(), ...kf2Hat2banu() ])),
    pukek: kf2TanekPukek(kf2TanekTahaq(TQ2WAK6SISAIWEH2)) } ];
  return {
    kf2Caceme: () => vepaq3ap2Hate(HAKEF3AP2, hakek),
    p6zukani: 0o20, teru: 0o14, pudal: "tq2wak6sisai", h6kuniPlosteq: 0o5/0o10, seheniP6zuk: 0o3/0o4, l6dax6misaiP6zuk: 0o1/0o2,
  };
}

// ⟨ ɭʃȝɹ ᶅſᴜ ʌ ɭʃᴜ ֭ſɭᴜ j͐ʃᴜ ſ͕ɭᴜƴ 📃 ⟩
export function tlak2Tq2wa( paga: Paga, stih2Vem2: number, stih2: number ): void {
  const seheniVem2 = Math.hypot(paga.seheniKanto, paga.seheniKsoko);
  if ( seheniVem2 > 0o1 ) {
    const c2w2qH6kuni = Math.atan2(paga.seheniKanto, paga.seheniKsoko) - paga.c2w2q;
    const b6 = Math.atan2(Math.sin(c2w2qH6kuni), Math.cos(c2w2qH6kuni)) * Math.min(0o1, stih2 * 0o3/0o2);
    paga.c2w2q += b6;
    paga.b6 += ( b6 / stih2 - paga.b6 ) * Math.min(0o1, stih2 * 0o2);
  } else {
    paga.b6 *= 0o1 - Math.min(0o1, stih2 * 0o2);
  }
  const b6 = THREE.MathUtils.clamp(paga.b6, -0o1, 0o1), geqVem2 = paga.geqVem2 ?? 0o0;
  paga.hate2.rotation.set(Math.sin(stih2Vem2 * 0o1/0o2 + paga.xafanitapu) * 0o1/0o20, paga.c2w2q, -b6 * 0o3/0o10 + Math.sin(stih2Vem2 * 0o5/0o10 + paga.xafanitapu) * 0o1/0o40);

  const kulaXafanitapu = stih2Vem2 * 0o11/0o4 + paga.xafanitapu;
  const kulaVem2 = 0o3/0o4 + Math.sin(stih2Vem2 * 0o3/0o10 + paga.xafanitapu * 0o2) * 0o1/0o4;
  for ( const [ kekK2fe, flak ] of [ 0o1/0o40, 0o1/0o20, 0o1/0o10, 0o3/0o20 ].entries() ) {
    paga.ha3ap2[0o1 + kekK2fe].rotation.y = Math.sin(kulaXafanitapu - kekK2fe * 0o7/0o10) * flak * kulaVem2 * ( 0o1 + geqVem2 / 0o2 ) + b6 * 0o1/0o10;
  }
  const geqXafanitapu = stih2Vem2 * 0o3 + paga.xafanitapu;
  paga.ha3ap2[0o5].rotation.x = 0o1/0o40 + ( 0o1 + Math.sin(stih2Vem2 * 0o5/0o4 + paga.xafanitapu) ) * 0o1/0o20
    + geqVem2 * ( 0o5/0o20 + Math.sin(geqXafanitapu) / 0o4 );
  paga.hate2.rotation.y += Math.sin(geqXafanitapu / 0o2) * geqVem2 * 0o3/0o20;
  for ( const [ kayeK2fe, kaye ] of [ 0o1, -0o1 ].entries() ) {
    const kacaXafanitapu = stih2Vem2 * 0o5/0o2 + paga.xafanitapu + kayeK2fe * 0o3/0o10;
    const kaca = paga.ha3ap2[0o6 + kayeK2fe], psazKaca = paga.ha3ap2[0o10 + kayeK2fe];
    kaca.rotation.set(Math.cos(kacaXafanitapu) * 0o1/0o4, -kaye * ( 0o1/0o10 + Math.sin(kacaXafanitapu) * 0o7/0o20 ), kaye * Math.cos(kacaXafanitapu - 0o1/0o2) * 0o3/0o20);
    psazKaca.rotation.set(Math.sin(kulaXafanitapu * 0o1/0o2 + kayeK2fe) * 0o1/0o10, 0o0, kaye * Math.sin(kulaXafanitapu * 0o1/0o2 - 0o1) * 0o1/0o10);
  }
}
