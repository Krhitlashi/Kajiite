// ≺⧼ ɭʃɔ ŋᷠɔƽ ꞁȷ̀ᴜꞇ ʌ ſɟᴜ ſɟɔ ŋᷠɔ ʌ ɭʃɔ ŋᷠɔ ſɭc̭ j͐ʃc̗ɔ ɭʃɜ 🕊️ ⧽≻

import * as THREE from "three";
import { kf2HkoTanek, kf2QoxaCibe, type QoxaSak } from "./qoxa-caceme.js";
import { kf2CerukTanek, kf2Cet2Ka5ik, kf2CibeQoxa, kf2KacaQoxa, kf2SakVem2, kf2T2banuQoxa, kf2TamceS2karanu, kf2TokQoxa,
  vakox2q3ap2Kek, vepaq3ap2Hate, vepaq3ap2Kek, type Hate3ap2, type Kef3ap2, type N2kKa5ik, type S2karanuRuva } from "./3ap2-qoxa.js";
import { kf2TanekPukek, kf2TanekTahaq, TEMEKQACEL2SAIWEH2, TEMEKWEH2, type TanekVesefestaf } from "./tanek-haweh2.js";

// ⟨ j͑ʃɜȝ ʌ j͑ʃᴜƽ 📃 ⟩
const HASAK: QoxaSak[] = kf2QoxaCibe([
  [ -0o27/0o100, 0o122/0o10000, 0o41/0o10000, 0o102/0o10000 ], [ -0o205/0o1000, 0o37/0o1000, 0o102/0o100000, 0o264/0o10000 ], [ -0o75/0o1000, 0o63/0o1000, 0o0, 0o52/0o1000 ], [ 0o122/0o10000, 0o74/0o1000, 0o203/0o100000, 0o64/0o1000 ], [ 0o11/0o100, 0o67/0o1000, 0o71/0o10000, 0o61/0o1000 ],
  [ 0o16/0o100, 0o52/0o1000, 0o163/0o10000, 0o5/0o100 ], [ 0o22/0o100, 0o46/0o1000, 0o254/0o10000, 0o45/0o1000 ], [ 0o26/0o100, 0o47/0o1000, 0o315/0o10000, 0o46/0o1000 ], [ 0o31/0o100, 0o4/0o100, 0o31/0o1000, 0o4/0o100 ], [ 0o334/0o1000, 0o223/0o10000, 0o254/0o10000, 0o234/0o10000 ], [ 0o354/0o1000, 0o61/0o10000, 0o234/0o10000, 0o71/0o10000 ],
], 0o4);
const T2BANU = { kanto: 0o36/0o1000, l6da: 0o42/0o1000, ksoko: 0o30/0o100, ka5ik: 0o102/0o10000 };
const TOHTE = 0o44/0o1000, TAFANITAMCESAI = 0o244/0o1000, ZAZ = 0o41/0o100, CETSOG = 0o1;

export const TEMEKKEK = { laz: 0o1, nar2sa: 0o2, pat6: 0o3, hatsog: [ 0o4, 0o7 ] } as const;

const HAKEF3AP2: Kef3ap2[] = [
  { n2k: [ 0o0, 0o0, 0o0 ] },
  { n2k: [ 0o0, 0o173/0o10000, 0o146/0o1000 ], hat: 0o0 },
  { n2k: [ 0o0, 0o51/0o10000, -0o23/0o100 ], hat: 0o0 },
  { n2k: [ 0o0, -0o315/0o10000, -0o122/0o1000 ], hat: 0o0 },
  ...[ 0o1, -0o1 ].flatMap(( kaye, kayeK2fe ): Kef3ap2[] => [
    { n2k: [ kaye * TOHTE, 0o22/0o1000, 0o51/0o1000 ], hat: 0o0 },
    { n2k: [ kaye * ( TAFANITAMCESAI - TOHTE ), 0o0, 0o315/0o10000 ], hat: 0o4 + kayeK2fe * 0o3 },
    { n2k: [ kaye * ( ZAZ - TAFANITAMCESAI ), 0o0, 0o0 ], hat: 0o5 + kayeK2fe * 0o3 },
  ]),
];

const kf2SoqS2karanu: S2karanuRuva = n2k => {
  const laz = THREE.MathUtils.smoothstep(n2k.z, 0o122/0o1000, 0o23/0o100);
  return [ [ 0o0, 0o1 - laz ], [ 0o1, laz ] ];
};

// ⟨ j͑ʃɜȝ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟩
function kf2SoqN2k( p6zukani: number, tafkaq: number ): THREE.Vector3 {
  const ksoko = THREE.MathUtils.lerp(HASAK[0o0][0o0], HASAK[HASAK.length - 0o1][0o0], ( 0o1 - Math.cos(p6zukani * Math.PI) ) / 0o4 + p6zukani / 0o2);
  const [ , sefini, sost2, l6da ] = kf2SakVem2(HASAK, ksoko);
  const cet2 = kf2Cet2Ka5ik(Math.min(ksoko - HASAK[0o0][0o0], HASAK[HASAK.length - 0o1][0o0] - ksoko), 0o122/0o10000);
  return new THREE.Vector3(Math.sin(tafkaq) * sefini * cet2, sost2 + Math.cos(tafkaq) * l6da * cet2, ksoko);
}

function kf2SoqTanek( n2k: THREE.Vector3 ): number {
  const kanto = Math.abs(n2k.x);
  const t2banuH6kuni = Math.hypot(kanto - T2BANU.kanto, n2k.y - T2BANU.l6da, ( n2k.z - T2BANU.ksoko - 0o51/0o10000 ) * 0o3/0o4);
  const kf2Ruva = ( pal6: number ): number => Math.max(0o1 - ( ( n2k.z + 0o315/0o10000 ) / ( 0o173/0o1000 * pal6 ) ) ** 0o2 - ( kanto / ( 0o7/0o100 * pal6 ) ) ** 0o4,
    0o1 - ( ( n2k.z - 0o26/0o100 ) / ( 0o63/0o1000 * pal6 ) ) ** 0o2 - ( kanto / ( 0o54/0o1000 * pal6 ) ) ** 0o4);
  const t2banuVem2 = t2banuH6kuni * 0o60 - 0o5/0o4;
  return kf2HkoTanek(Math.min(kf2Ruva(0o1), t2banuVem2), Math.min(kf2Ruva(0o3/0o4), t2banuVem2 - 0o1/0o2), Math.min(kf2Ruva(0o1/0o2), t2banuVem2 - 0o1));
}

// ⟨ ſᶘɜ ſ͔ɭɹ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟩
const TSOGSAK: QoxaSak[] = kf2QoxaCibe([
  [ 0o0, 0o103/0o1000, -0o11/0o100, 0o112/0o10000 ], [ 0o11/0o100, 0o115/0o1000, -0o115/0o1000, 0o106/0o10000 ], [ 0o244/0o1000, 0o132/0o1000, -0o103/0o1000, 0o71/0o10000 ], [ 0o41/0o100, 0o124/0o1000, -0o73/0o1000, 0o55/0o10000 ],
  [ 0o56/0o100, 0o63/0o1000, -0o75/0o1000, 0o35/0o10000 ], [ 0o70/0o100, 0o244/0o100000, -0o11/0o100, 0o203/0o100000 ], [ 0o1, -0o7/0o100, -0o12/0o100, 0o142/0o100000 ],
], 0o4);
const CERUKVEM2 = 0o22;

function kf2CerukKek( l6da: number ): number {
  return l6da * CERUKVEM2;
}

function kf2Tsog2( kaye: number ): THREE.BufferGeometry {
  const kf2N2k = ( kek: number, l6da: number ): THREE.Vector3 => {
    const [ , xaqadi, p2sadi ] = kf2SakVem2(TSOGSAK, l6da);
    const ceruk = kf2CerukKek(l6da), cerukL6da = Math.abs(Math.sin(ceruk * Math.PI));
    const p2sadiVem2 = p2sadi - 0o132/0o10000 * cerukL6da * ( 0o1 - l6da * 0o1/0o2 );
    const saksat = Math.sin(kek * Math.PI) * 0o132/0o10000 * ( 0o1 - l6da * 0o3/0o4 );
    const flak = Math.max(0o0, l6da - 0o55/0o100) * kek * 0o75/0o1000;
    return new THREE.Vector3(kaye * ( 0o173/0o10000 + l6da * ( CETSOG - 0o173/0o10000 ) + flak ), 0o22/0o1000 + saksat - kek * 0o61/0o10000, THREE.MathUtils.lerp(xaqadi, p2sadiVem2, kek));
  };
  const hat = TEMEKKEK.hatsog[kaye > 0o0 ? 0o0 : 0o1];
  return vepaq3ap2Kek(kf2KacaQoxa({
    kf2N2k, tanek: 0o305/0o100000, tohte: 0o122/0o10000, kekVem2: 0o30, l6daVem2: CERUKVEM2 * 0o5, vesefestaf: 0o1,
    tanekRuva: ( kek, l6da ) => {
      const ceruk = kf2CerukKek(l6da), tapu = Math.abs(ceruk - Math.floor(ceruk) - 0o1/0o2) * 0o2;
      const kf2G2bo = ( sost2: number, sahakani: number, sefini: number ): number => 0o1 - ( tapu / sefini ) ** 0o2 - ( ( kek - sost2 ) / sahakani ) ** 0o2;
      const kf2Cepu = ( pal6: number ): number => 0o1 - ( ( kek - 0o16/0o100 ) / ( 0o115/0o1000 * pal6 ) ) ** 0o2 - ( ( l6da - 0o315/0o1000 ) / ( 0o33/0o100 * pal6 ) ) ** 0o4;
      return kf2HkoTanek(Math.max(kf2G2bo(0o55/0o100, 0o23/0o100, 0o64/0o100), kf2Cepu(0o1)), Math.max(kf2G2bo(0o56/0o100, 0o16/0o100, 0o1/0o2), kf2Cepu(0o3/0o4)), kf2Cepu(0o315/0o1000));
    },
  }), n2k => kf2TamceS2karanu(Math.abs(n2k.x), [ 0o0, TOHTE, TAFANITAMCESAI, ZAZ ], 0o63/0o1000, [ 0o0, hat, hat + 0o1, hat + 0o2 ]));
}

// ⟨ }ʃᴜ ɽ͑ʃ'ɹ j͑ʃᴜ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟩
function kf2Nar2sa(): THREE.BufferGeometry {
  const cerukVem2 = 0o11;
  return vepaq3ap2Kek(kf2KacaQoxa({
    kf2N2k: ( kek, l6da ) => {
      const tafkaq = ( kek - 0o1/0o2 ) * 0o72/0o100;
      const sahakani = 0o212/0o1000 - ( kek * 0o2 - 0o1 ) ** 0o6 * 0o315/0o10000 + Math.abs(Math.sin(kek * cerukVem2 * Math.PI)) * 0o102/0o10000;
      return new THREE.Vector3(( kek - 0o1/0o2 ) * 0o46/0o1000 + Math.sin(tafkaq) * l6da * sahakani, 0o61/0o10000 - ( kek * 0o2 - 0o1 ) ** 0o2 * 0o41/0o10000, -0o212/0o1000 - Math.cos(tafkaq) * l6da * sahakani);
    },
    tanek: 0o305/0o100000, tohte: 0o61/0o10000, kekVem2: cerukVem2 * 0o6, l6daVem2: 0o11, vesefestaf: 0o1, tanekRuva: kf2CerukTanek(cerukVem2, 0o46/0o100, 0o303/0o1000),
  }), n2k => {
    const nar2sa = THREE.MathUtils.smoothstep(-n2k.z, 0o205/0o1000, 0o26/0o100);
    return [ [ 0o0, 0o1 - nar2sa ], [ TEMEKKEK.nar2sa, nar2sa ] ];
  });
}

// ⟨ ſɟƨɹƽ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟩
function kf2Ct2k(): THREE.BufferGeometry[] {
  const hakek = [
    kf2TokQoxa([ [ 0o0, 0o254/0o10000, 0o34/0o100, 0o152/0o10000 ], [ 0o0, 0o25/0o1000, 0o36/0o100, 0o132/0o10000 ], [ 0o0, 0o223/0o10000, 0o40/0o100, 0o106/0o10000 ], [ 0o0, 0o142/0o10000, 0o42/0o100, 0o65/0o10000 ], [ 0o0, 0o305/0o100000, 0o42/0o100, 0o244/0o100000 ] ], 0o20, 0o12, 0o3, 0o1),
    kf2TokQoxa([ [ 0o0, 0o132/0o10000, 0o34/0o100, 0o112/0o10000 ], [ 0o0, 0o116/0o10000, 0o37/0o100, 0o65/0o10000 ], [ 0o0, 0o71/0o10000, 0o41/0o100, 0o41/0o10000 ] ], 0o10, 0o10, 0o3, 0o0),
    kf2TokQoxa([ [ 0o0, 0o41/0o1000, 0o35/0o100, 0o65/0o10000 ], [ 0o0, 0o37/0o1000, 0o36/0o100, 0o65/0o10000 ], [ 0o0, 0o335/0o10000, 0o37/0o100, 0o51/0o10000 ] ], 0o6, 0o10, 0o3, 0o2),
  ];
  for ( const kaye of [ 0o1, -0o1 ] ) hakek.push(kf2T2banuQoxa(kaye * T2BANU.kanto, T2BANU.l6da, T2BANU.ksoko, T2BANU.ka5ik, 0o3));
  return hakek.map(kek => vepaq3ap2Kek(kek, () => [ [ TEMEKKEK.laz, 0o1 ] ]));
}

// ⟨ ſןᴜ ɭʃэ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟩
function kf2Hapat6(): THREE.BufferGeometry[] {
  return [ 0o1, -0o1 ].flatMap(kaye => {
    const kf2Kaye = ( n2kOxemani: N2kKa5ik[] ): N2kKa5ik[] => n2kOxemani.map(( [ kanto, l6da, ksoko, ka5ik ] ) => [ kanto * kaye, l6da, ksoko, ka5ik ]);
    return [
      kf2TokQoxa(kf2Kaye([ [ 0o22/0o1000, -0o27/0o1000, -0o11/0o100, 0o71/0o10000 ], [ 0o213/0o10000, -0o4/0o100, -0o146/0o1000, 0o51/0o10000 ], [ 0o203/0o10000, -0o325/0o10000, -0o212/0o1000, 0o45/0o10000 ] ]), 0o12, 0o6, 0o2, 0o1),
      kf2KacaQoxa({
        kf2N2k: ( kek, l6da ) => {
          const tafkaq = ( kek - 0o1/0o2 ) * 0o63/0o100;
          return new THREE.Vector3(kaye * 0o203/0o10000 + ( kek - 0o1/0o2 ) * 0o71/0o10000 + Math.sin(tafkaq) * l6da * 0o54/0o1000,
            -0o325/0o10000 + l6da * 0o61/0o10000, -0o206/0o1000 - Math.cos(tafkaq) * l6da * ( 0o54/0o1000 + Math.abs(Math.sin(kek * 0o3 * Math.PI)) * 0o61/0o10000 ));
        },
        tanek: 0o244/0o100000, tohte: 0o203/0o100000, kekVem2: 0o22, l6daVem2: 0o6, vesefestaf: 0o2, tanekRuva: kf2CerukTanek(0o3),
      }),
    ];
  }).map(kek => vepaq3ap2Kek(kek, n2k => {
    const pat6 = THREE.MathUtils.smoothstep(-n2k.z, 0o11/0o100, 0o146/0o1000);
    return [ [ 0o0, 0o1 - pat6 ], [ TEMEKKEK.pat6, pat6 ] ];
  }));
}

// ⟨ ſɟɔ j͐ʃɹ ʌ j͑ʃɔ ɭʃɔ ŋᷠɔƽ 📃 ⟩
export type TemekPudal = "temek" | "temekqacel2sai";
const QACEL2SAI = { tsog2: 0o3/0o4, tsog2Ksoko: 0o1/0o10, nar2sa: -0o15/0o100, nar2saPal6: 0o7/0o4 };

function kf2Qacel2saiN2k( n2k: THREE.Vector3 ): THREE.Vector3 {
  const { tsog2, tsog2Ksoko, nar2sa, nar2saPal6 } = QACEL2SAI;
  if ( n2k.z < nar2sa ) return n2k.setZ(nar2sa + ( n2k.z - nar2sa ) * nar2saPal6);
  const tsog2H6kuni = Math.max(0o0, Math.abs(n2k.x) - TOHTE);
  return n2k.set(Math.sign(n2k.x) * ( Math.abs(n2k.x) - tsog2H6kuni * ( 0o1 - tsog2 ) ), n2k.y,
    n2k.z * ( 0o1 + THREE.MathUtils.smoothstep(tsog2H6kuni, 0o0, 0o1/0o10) * tsog2Ksoko ));
}

function kf2Qacel2saiQoxa( qoxa: THREE.BufferGeometry ): THREE.BufferGeometry {
  const haxekuxa = qoxa.getAttribute("position"), n2k = new THREE.Vector3();
  for ( let n2kK2fe = 0o0; n2kK2fe < haxekuxa.count; n2kK2fe++ ) {
    kf2Qacel2saiN2k(n2k.fromBufferAttribute(haxekuxa, n2kK2fe));
    haxekuxa.setXYZ(n2kK2fe, n2k.x, n2k.y, n2k.z);
  }
  return qoxa;
}

function kf2Qacel2sai3ap2(): Kef3ap2[] {
  const haxaqadi: THREE.Vector3[] = [], hap2sadi: THREE.Vector3[] = [];
  return HAKEF3AP2.map(( { n2k, hat }, k2fe3ap2 ) => {
    haxaqadi[k2fe3ap2] = new THREE.Vector3(...n2k);
    if ( hat !== undefined ) haxaqadi[k2fe3ap2].add(haxaqadi[hat]);
    hap2sadi[k2fe3ap2] = kf2Qacel2saiN2k(haxaqadi[k2fe3ap2].clone());
    const sost2 = hap2sadi[k2fe3ap2].clone();
    if ( hat !== undefined ) sost2.sub(hap2sadi[hat]);
    return { n2k: [ sost2.x, sost2.y, sost2.z ], hat };
  });
}

interface TemekKekVop2 { qoxa: THREE.BufferGeometry; pukek: THREE.Material; hakef3ap2: readonly Kef3ap2[]; }
const HATEMEKKEKVOP2 = new Map<TemekPudal, TemekKekVop2>();

function kf2TemekKekVop2( pudal: TemekPudal ): TemekKekVop2 {
  const qacel2sai = pudal === "temekqacel2sai";
  const haweh2: readonly TanekVesefestaf[] = qacel2sai ? TEMEKQACEL2SAIWEH2 : TEMEKWEH2;
  const temekKekVop2 = {
    hakef3ap2: qacel2sai ? kf2Qacel2sai3ap2() : HAKEF3AP2,
    qoxa: vakox2q3ap2Kek([
      vepaq3ap2Kek(kf2CibeQoxa(0o70, 0o40, kf2SoqN2k, 0o0, ( p6zukani, tafkaq ) => kf2SoqTanek(kf2SoqN2k(p6zukani, tafkaq))), kf2SoqS2karanu),
      kf2Tsog2(0o1), kf2Tsog2(-0o1), kf2Nar2sa(), ...kf2Ct2k(), ...kf2Hapat6(),
    ]),
    pukek: kf2TanekPukek(kf2TanekTahaq(haweh2)),
  };
  if ( qacel2sai ) kf2Qacel2saiQoxa(temekKekVop2.qoxa);
  HATEMEKKEKVOP2.set(pudal, temekKekVop2);
  return temekKekVop2;
}

export function vepaqTemekCaceme( pudal: TemekPudal = "temek" ): Hate3ap2 {
  const temekKekVop2 = HATEMEKKEKVOP2.get(pudal) ?? kf2TemekKekVop2(pudal);
  const caceme = vepaq3ap2Hate(temekKekVop2.hakef3ap2, [ temekKekVop2 ]);
  k2reiTsog2(caceme.ha3ap2, 0o1/0o10, 0o0, 0o0);
  return caceme;
}

// ⟨ ſᶘɜ ſ͔ɭɹ ʌ ſȷͷ̗ᴜƽ 📃 ⟩
export function k2reiTsog2( ha3ap2: THREE.Bone[], tafkaq: number, flak: number, b6ka: number ): void {
  for ( const [ kayeK2fe, kaye ] of [ 0o1, -0o1 ].entries() ) {
    const hat = TEMEKKEK.hatsog[kayeK2fe];
    const [ tohte, tafanitamcesai, zaz ] = [ ha3ap2[hat], ha3ap2[hat + 0o1], ha3ap2[hat + 0o2] ];
    tohte.rotation.set(b6ka * 0o1/0o4, -kaye * flak * 0o1/0o4, kaye * tafkaq);
    tafanitamcesai.rotation.set(b6ka * 0o1/0o4, kaye * flak * 0o1/0o2, -kaye * ( flak * 0o1/0o2 + tafkaq * 0o3/0o10 ));
    zaz.rotation.set(b6ka * 0o3/0o10, kaye * flak * 0o5/0o10, -kaye * ( flak * 0o1/0o2 + tafkaq * 0o1/0o10 ));
  }
}
