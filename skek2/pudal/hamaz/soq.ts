// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͑ʃɜȝ 📃 ⧽≻

import * as THREE from "three";
import { n2kFkabe, kf2FkabeCeq } from "./haqoxa.js";
import { HAN2KKTOP2, HAN2KZ23U, HAN2KWEPO, HAN2KKNECE, HAN2KTAFKNECE, HAN2KZAZ, HAN2KNASCE,
  HAN2KTAFNASCE, HAN2KKUKO1U, HAN2KTIKPAT6, kf2CeqTlunak, kf2Fkabe, kf2S2karanu, s2karanuVem2 } from "./han2k.js";
import type { CeqHax2pa, S2karanu } from "./han2k.js";
import { KNECEL6DA, KNECESEFI, NASCESEFI, PAT6L6DA, SASAY,
  TAFANITAMCESAIL6DA, TAFKNECEL6DA, ZAZL6DA } from "./havecax2l.js";

type SoqQaroxema = readonly [ l6da: number, sefi: number, jufu: number, jufuSost2: number ];

// ⟨ ſɭɜ ı],ɹȝ ʌ }ʃɹƽ 📃 ⟩

export const s2karanuSoqCeq = ( l6da: number ): S2karanu =>
  kf2S2karanu(HAN2KKTOP2, HAN2KZ23U, s2karanuVem2(l6da, 0o101, 0o121));

export function s2karanuKnece( kek: number, l6da: number ): S2karanu {
  const tafknece = KNECEL6DA + TAFKNECEL6DA, zaz = tafknece + ZAZL6DA;
  return l6da > tafknece - 0o6
    ? kf2S2karanu(HAN2KKNECE + kek, HAN2KTAFKNECE + kek, s2karanuVem2(l6da, tafknece + 0o4, tafknece - 0o4))
    : kf2S2karanu(HAN2KTAFKNECE + kek, HAN2KZAZ + kek, s2karanuVem2(l6da, zaz + 0o2, zaz - 0o2));
}

export function s2karanuNasce( kek: number, l6da: number ): S2karanu {
  const tafnasce = SASAY + TAFANITAMCESAIL6DA;
  if ( l6da > SASAY - 0o16 ) return kf2S2karanu(HAN2KKTOP2, HAN2KNASCE + kek, s2karanuVem2(l6da, SASAY + 0o2, SASAY - 0o14));
  if ( l6da > PAT6L6DA + 0o10 ) return kf2S2karanu(HAN2KNASCE + kek, HAN2KTAFNASCE + kek, s2karanuVem2(l6da, tafnasce + 0o6, tafnasce - 0o6));
  return kf2S2karanu(HAN2KTAFNASCE + kek, HAN2KKUKO1U + kek, s2karanuVem2(l6da, PAT6L6DA + 0o4, PAT6L6DA - 0o2));
}

// ⟨ j͑ʃɜȝ 📃 ⟩

const SOQQAROXEMA: SoqQaroxema[] = [
  [ 0o135, 0o455/0o100, 0o455/0o100, -0o1/0o2 ], [ 0o267/0o2, 0o615/0o100, 0o5, -0o1/0o2 ], [ 0o132, 0o1063/0o100, 0o532/0o100, -0o1/0o4 ], [ 0o130, 0o13, 0o563/0o100, 0o0 ],
  [ 0o253/0o2, 0o27/0o2, 0o623/0o100, 0o0 ], [ 0o122, 0o1246/0o100, 0o663/0o100, 0o1/0o4 ], [ 0o116, 0o1155/0o100, 0o655/0o100, 0o1/0o4 ], [ 0o111, 0o1055/0o100, 0o606/0o100, 0o0 ],
  [ 0o105, 0o1046/0o100, 0o606/0o100, 0o0 ], [ 0o101, 0o1115/0o100, 0o15/0o2, -0o1/0o4 ], [ 0o75, 0o1155/0o100, 0o672/0o100, -0o1/0o2 ], [ 0o71, 0o1132/0o100, 0o646/0o100, -0o1/0o4 ], [ 0o153/0o2, 0o6, 0o5, 0o0 ],
];

const KNECEQAROXEMA: SoqQaroxema[] = [
  [ 0o547/0o4, 0o3/0o2, 0o3/0o2, 0o0 ], [ 0o131, 0o13/0o4, 0o13/0o4, 0o0 ], [ 0o126, 0o4, 0o4, 0o0 ], [ 0o122, 0o372/0o100, 0o4, 0o0 ], [ 0o114, 0o7/0o2, 0o355/0o100, 0o1/0o4 ], [ 0o107, 0o306/0o100, 0o323/0o100, 0o0 ],
  [ 0o104, 0o3, 0o315/0o100, -0o1/0o4 ], [ 0o101, 0o306/0o100, 0o315/0o100, 0o0 ], [ 0o76, 0o306/0o100, 0o315/0o100, 0o1/0o4 ], [ 0o71, 0o5/0o2, 0o255/0o100, 0o1/0o4 ], [ 0o65, 0o2, 0o232/0o100, 0o1/0o4 ], [ 0o63, 0o155/0o100, 0o215/0o100, 0o1/0o4 ],
];

const NASCEQAROXEMA: SoqQaroxema[] = [
  [ 0o77, 0o3, 0o4, 0o0 ], [ 0o74, 0o463/0o100, 0o555/0o100, -0o1/0o4 ], [ 0o67, 0o5, 0o563/0o100, -0o1/0o4 ], [ 0o60, 0o446/0o100, 0o515/0o100, 0o1/0o4 ], [ 0o50, 0o4, 0o11/0o2, 0o1/0o4 ],
  [ 0o43, 0o355/0o100, 0o406/0o100, 0o1/0o2 ], [ 0o37, 0o346/0o100, 0o372/0o100, 0o1/0o4 ], [ 0o32, 0o355/0o100, 0o406/0o100, -0o1/0o2 ], [ 0o25, 0o7/0o2, 0o372/0o100, -0o1/0o2 ], [ 0o16, 0o255/0o100, 0o3, -0o1/0o4 ],
  [ 0o10, 0o246/0o100, 0o3, -0o1/0o4 ],
];

const PAT6QAROXEMA: [ jufu: number, sefi: number, l6da: number ][] = [
  [ -0o5, 0o3/0o2, 0o4 ], [ -0o4, 0o255/0o100, 0o7 ], [ -0o1, 0o3, 0o11 ], [ 0o2, 0o315/0o100, 0o10 ], [ 0o13/0o2, 0o355/0o100, 0o5 ], [ 0o21/0o2, 0o355/0o100, 0o7/0o2 ], [ 0o25/0o2, 0o5/0o2, 0o13/0o4 ],
];

// ⟨ ſɟɔȝ ʌ ſȷƽᴜ ʃɔ 📃 ⟩
export function hac2qHax2pa( qaroxemaHakek: readonly SoqQaroxema[], sefiSost2: number, fkabeVek2fe: number,
  s2karanu: ( l6da: number ) => S2karanu, vap6zukani = 0o2 ): CeqHax2pa[] {
  return qaroxemaHakek.map(([ l6da, sefi, jufu, jufuSost2 ]) => ( {
    hakuk: kf2Fkabe([ sefiSost2, l6da, jufuSost2 ], sefi, jufu, vap6zukani, fkabeVek2fe), vem2: 0o0, s2karanu: s2karanu(l6da) } ));
}

// ⟨ ſɭɜ ı],ɹȝ ʌ ſȷƽᴜ ʃɔ 📃 ⟩
export function qoxHax2pa( hax2pa: CeqHax2pa ): CeqHax2pa {
  const sost2 = [ 0o0, 0o0, 0o0 ], kol2nu = hax2pa.hakuk.length - 0o1;
  for ( let bahaskek2 = 0o0; bahaskek2 < kol2nu; bahaskek2++ )
    for ( let kek = 0o0; kek < 0o3; kek++ ) sost2[kek] += hax2pa.hakuk[bahaskek2][kek] / kol2nu;
  return { ...hax2pa, hakuk: hax2pa.hakuk.map(() => [ sost2[0o0], sost2[0o1], sost2[0o2] ]) };
}

export function kf2SoqCeq(): THREE.BufferGeometry {
  const fkabeVek2fe = 0o24;
  const ceq = kf2CeqTlunak();
  const tlunakQox = ( hahax2pa: CeqHax2pa[] ): void =>
    ceq.tlunak([ qoxHax2pa(hahax2pa[0o0]), ...hahax2pa, qoxHax2pa(hahax2pa[hahax2pa.length - 0o1]) ]);
  tlunakQox(hac2qHax2pa(SOQQAROXEMA, 0o0, fkabeVek2fe + 0o4, s2karanuSoqCeq));
  for ( let kek = 0o0; kek < 0o2; kek++ ) {
    const c2w2q = kek === 0o0 ? -0o1 : 0o1;
    tlunakQox(hac2qHax2pa(KNECEQAROXEMA, c2w2q * KNECESEFI, fkabeVek2fe, l6da => s2karanuKnece(kek, l6da)));
    tlunakQox(hac2qHax2pa(NASCEQAROXEMA, c2w2q * NASCESEFI, fkabeVek2fe, l6da => s2karanuNasce(kek, l6da)));
    const hapat6 = PAT6QAROXEMA.map(([ jufu, sefi, l6da ]): CeqHax2pa => ( {
      hakuk: kf2Fkabe([ 0o0, 0o0, 0o0 ], sefi, l6da / 0o2 - 0o3/0o4, 0o3, fkabeVek2fe)
        .map(([ fkabeSefi, , fkabeL6da ]) => [ c2w2q * NASCESEFI + fkabeSefi, l6da / 0o2 + 0o3/0o4 + fkabeL6da, jufu ]),
      vem2: 0o0, s2karanu: kf2S2karanu(HAN2KKUKO1U + kek, HAN2KTIKPAT6 + kek, s2karanuVem2(jufu, 0o5, 0o10)) } ));
    tlunakQox(hapat6);
  }
  return ceq.kf2Ceq();
}

export function kf2Laz(): THREE.BufferGeometry {
  const ceq = kf2CeqTlunak();
  const LAZQAROXEMA: SoqQaroxema[] = [
    [ 0o145, 0o415/0o100, 0o432/0o100, 0o1/0o4 ], [ 0o143, 0o423/0o100, 0o11/0o2, 0o0 ], [ 0o141, 0o432/0o100, 0o11/0o2, 0o0 ], [ 0o137, 0o11/0o2, 0o446/0o100, -0o1/0o4 ],
    [ 0o135, 0o455/0o100, 0o463/0o100, -0o1/0o4 ], [ 0o133, 0o532/0o100, 0o515/0o100, -0o1/0o4 ], [ 0o263/0o2, 0o6, 0o13/0o2, -0o1/0o4 ],
  ];
  ceq.tlunak(hac2qHax2pa(LAZQAROXEMA, 0o0, 0o30, l6da => kf2S2karanu(HAN2KZ23U, HAN2KWEPO, s2karanuVem2(l6da, 0o133, 0o143))));
  return ceq.kf2Ceq();
}

export interface SoqTikCa3aq {
  kozuN2k: [ number, number, number ];
  tamc2k1N2k: [ number, number, number ];
  tamc2k2N2k: [ number, number, number ];
  tamc2kKozu: THREE.BufferGeometry;
  tamc2k1: THREE.BufferGeometry;
  tamc2k2: THREE.BufferGeometry;
  hacavaxaha: THREE.BufferGeometry;
}

export function kf2SoqTama(): { tama: THREE.BufferGeometry; tikCa1ara: SoqTikCa3aq[] } {
  const fkabeVek2fe = 0o20;
  const sost2 = ( l6da: number, sefi: number, jufu = 0o0 ) => Array.from({ length: fkabeVek2fe },
    () => [ sefi, l6da, jufu ] as [ number, number, number ]);
  const soq12q = ( vap6zukani: number,
    qaroxemaCa1ara: [ number, number, number, number, number? ][] ) =>
    kf2FkabeCeq([ sost2(qaroxemaCa1ara[0o0][0o0], qaroxemaCa1ara[0o0][0o1], qaroxemaCa1ara[0o0][0o4]),
      ...qaroxemaCa1ara.map(([ l6da, sefiSost2, katˬikSefi, katˬikL6da, jufuSost2 ]) => Array.from({ length: fkabeVek2fe }, ( s2tona, bahaskek2 ) => {
        const [ sefi, jufu ] = n2kFkabe(bahaskek2 / fkabeVek2fe * Math.PI * 0o2, katˬikSefi, katˬikL6da, vap6zukani);
        return [ sefiSost2 + sefi, l6da, ( jufuSost2 ?? 0o0 ) + jufu ] as [ number, number, number ];
      })),
      sost2(qaroxemaCa1ara[qaroxemaCa1ara.length - 0o1][0o0], qaroxemaCa1ara[qaroxemaCa1ara.length - 0o1][0o1],
        qaroxemaCa1ara[qaroxemaCa1ara.length - 0o1][0o4]) ]);
  const tama12q = soq12q(0o3, [
    [  0o4,  0o0,          0o3/0o2, 0o5/0o4 ],
    [  0o25/0o10,  0o0,          0o23/0o10, 0o3/0o2 ],
    [  0o5/0o4,  0o0,          0o27/0o10, 0o3/0o2 ],
    [ -0o1/0o4,   0o0,          0o31/0o10, 0o3/0o2 ],
    [ -0o3/0o2,  0o0,          0o15/0o4, 0o13/0o10 ],
    [ -0o13/0o4,  0o0,          0o15/0o4, 0o5/0o4 ],
    [ -0o17/0o4, -0o1/0o10,   0o27/0o10, 0o11/0o10 ],
    [ -0o43/0o10, -0o1/0o10,   0o21/0o10, 0o7/0o10  ],
    [ -0o23/0o4, -0o1/0o10,   0o1, 0o1/0o2  ],
  ]);

  const sost2Vem2 = ( qaroxemaCa1ara: number[][], vepat6Kozonu: number ): number[] => {
    const c2w2q = qaroxemaCa1ara[0o0][0o0] > qaroxemaCa1ara[qaroxemaCa1ara.length - 0o1][0o0] ? -0o1 : 0o1;
    if ( ( vepat6Kozonu - qaroxemaCa1ara[0o0][0o0] ) * c2w2q <= 0o0 ) return qaroxemaCa1ara[0o0];
    for ( let bahaskek2 = 0o0; bahaskek2 + 0o1 < qaroxemaCa1ara.length; bahaskek2++ ) {
      const qaroxemaKozonu = qaroxemaCa1ara[bahaskek2], qaroxemaZ2hak = qaroxemaCa1ara[bahaskek2 + 0o1];
      if ( ( vepat6Kozonu - qaroxemaZ2hak[0o0] ) * c2w2q <= 0o0 ) {
        const vepat6Vem2 = ( vepat6Kozonu - qaroxemaKozonu[0o0] ) / ( qaroxemaZ2hak[0o0] - qaroxemaKozonu[0o0] );
        return qaroxemaKozonu.map(( vem2, bahaskek2P2sadi ) => vem2 + ( qaroxemaZ2hak[bahaskek2P2sadi] - vem2 ) * vepat6Vem2 );
      }
    }
    return qaroxemaCa1ara[qaroxemaCa1ara.length - 0o1];
  };

  const TIKQAROXEMACA1ARA: [ number, number, number ][] = [
    [ 0o0,           0o7/0o10, 0o3/0o4 ],
    [ 0o14/0o100,  0o3/0o4, 0o5/0o10 ],
    [ 0o32/0o100,  0o5/0o10, 0o5/0o10 ],
    [ 0o46/0o100,  0o3/0o4, 0o5/0o10 ],
    [ 0o54/0o100,  0o5/0o10, 0o5/0o10 ],
    [ 0o64/0o100,  0o3/0o4, 0o5/0o10 ],
    [ 0o72/0o100,  0o5/0o10, 0o1/0o2 ],
    [ 0o76/0o100,  0o1/0o2, 0o3/0o10 ],
    [ 0o1,         0o3/0o10, 0o1/0o4 ],
  ];
  const TIKKOZONUL6DA = -0o5/0o2;
  const tikL6da = ( vepat6: number, n2k: number ) =>
    TIKKOZONUL6DA + ( n2k - TIKKOZONUL6DA ) * vepat6;
  const tikSefi = ( vepat6: number, sefiKozonu: number, sefiZ2hak: number ) =>
    sefiKozonu + ( sefiZ2hak - sefiKozonu ) * vepat6;

  const tikJufu = ( vepat6: number ) => vepat6 * vepat6
    + vepat6 * vepat6 * vepat6 * vepat6;
  const tikQaroxema = ( vepat6: number ): [ number, number ] => {
    const qaroxemaN2k = sost2Vem2(TIKQAROXEMACA1ARA, vepat6);
    return [ qaroxemaN2k[0o1], qaroxemaN2k[0o2] ];
  };
  const TIKN2KCA1ARA: [ number, number, number ][] = [
    [ -0o11/0o4, -0o3, -0o10 ],
    [ -0o7/0o10,  -0o11/0o10, -0o45/0o4 ],
    [  0o3/0o4,   0o7/0o10,  -0o117/0o10 ],
    [  0o11/0o4,  0o13/0o4, -0o21/0o2 ],
  ];

  const TIKPUF2QAROXEMACA1ARA: [ number, number, number, number, number, number ][] = [
    [ 0o0,          0o13/0o10, 0o21/0o10, 0o5/0o4, 0o11/0o10, 0o1/0o10 ],
    [ 0o12/0o100,   0o1/0o2,  0o31/0o10, 0o11/0o10, 0o1, 0o1/0o4 ],
    [ 0o24/0o100,  -0o5/0o10,  0o37/0o10, 0o7/0o10,  0o7/0o10,  0o3/0o10 ],
    [ 0o37/0o100,  -0o7/0o4, 0o21/0o4, 0o3/0o4,  0o3/0o4,  0o5/0o10 ],
    [ 0o51/0o100,  -0o3, 0o41/0o10, 0o3/0o4,  0o5/0o10,  0o1 ],
    [ 0o62/0o100,  -0o4, 0o35/0o10, 0o5/0o10,  0o5/0o10,  0o13/0o10 ],
    [ 0o72/0o100,  -0o11/0o2, 0o31/0o10, 0o1/0o2,  0o1/0o2,  0o15/0o10 ],
    [ 0o1,         -0o23/0o4, 0o3, 0o1/0o4,  0o1/0o4,  0o7/0o4 ],
  ];

  const HACAVAXAHASANTA = 0o1/0o10;

  const HACAVAXAHAQAROXEMACA1ARA: [ number, number, number ][] = [
    [ 0o0,           0o6/0o7,   0o1/0o10  ],
    [ 0o1/0o10,    0o15/0o16, 0o3/0o10  ],
    [ 0o1/0o4,     0o1,       0o6/0o10  ],
    [ 0o1/0o2,     0o1,       0o10/0o10 ],
    [ 0o3/0o4,     0o1,       0o11/0o10 ],
    [ 0o7/0o10,    0o31/0o32, 0o12/0o10 ],
    [ 0o1,           0o31/0o32, 0o12/0o10 ],
  ];

  const HACAVAXAHAFKABE = 0o3/0o10;

  const hacavaxahaL6da = ( katˬikL6da: number, sefini: number ) =>
    katˬikL6da * Math.sqrt(Math.max(0o0, 0o1 - sefini * sefini));
  const hacavaxahaKof = ( katˬikL6da: number, sefini: number, santa: number ) =>
    katˬikL6da + HACAVAXAHASANTA * santa - hacavaxahaL6da(katˬikL6da, sefini);
  const kf2Tlepii = ( n2kKf2: ( vepat6: number ) => [ number, number, number ],
    qaroxema: ( vepat6: number ) => [ number, number ], kozonu: number, z2hak: number,
    ksokoC2w2q: [ number, number ], sefiniVem2 = 0o7/0o10 ) => {
    const fkabeVek2fe = 0o20;
    const [ sefiH6tuni, jufuH6tuni ] = ksokoC2w2q;
    const sefiK6h6 = -jufuH6tuni, jufuK6h6 = sefiH6tuni;
    const hacavaxahaFkabeH6tuni = ( sefini: number, vepat6Vem2: number ) => HACAVAXAHAFKABE * sefini * ( 0o2 * vepat6Vem2 - 0o1 );
    const sost2 = ( vepat6: number, fkabeVem2: number, vepat6Vem2: number ) => {
      const [ sefi, l6da, jufu ] = n2kKf2(vepat6);
      const [ katˬikSefi, katˬikL6da ] = qaroxema(vepat6);
      const l6daP2somani = hacavaxahaL6da(katˬikL6da, sefiniVem2 * fkabeVem2);
      const fkabeH6tuni = hacavaxahaFkabeH6tuni(katˬikSefi * sefiniVem2 * fkabeVem2, vepat6Vem2);
      return [ sefi + sefiH6tuni * l6daP2somani, l6da - fkabeH6tuni, jufu + jufuH6tuni * l6daP2somani ] as [ number, number, number ];
    };
    const hacavaxahaQaroxema = ( vepat6: number, fkabeVem2: number, santaVem2: number, vepat6Vem2: number ) => {
      const [ sefiSost2, l6daSost2, jufuSost2 ] = sost2(vepat6, fkabeVem2, vepat6Vem2);
      const [ katˬikSefi, katˬikL6da ] = qaroxema(vepat6);
      const sefini = katˬikSefi * sefiniVem2 * fkabeVem2;
      const kof = hacavaxahaKof(katˬikL6da, sefiniVem2 * fkabeVem2, santaVem2);
      const fkabeH6tuni = hacavaxahaFkabeH6tuni(sefini, vepat6Vem2);
      return Array.from({ length: fkabeVek2fe }, ( s2tona, bahaskek2 ) => {
        const tafkaq = bahaskek2 / fkabeVek2fe * Math.PI * 0o2;
        const h0sef = Math.cos(tafkaq), h01elu = Math.sin(tafkaq);

        return [ sefiSost2 + sefiK6h6 * sefini * h0sef - sefiH6tuni * kof * h01elu, l6daSost2 + fkabeH6tuni * h0sef * h0sef,
          jufuSost2 + jufuK6h6 * sefini * h0sef - jufuH6tuni * kof * h01elu ] as [ number, number, number ];
      });
    };
    const hacavaxahaSost2Ca1ara = ( vepat6: number, fkabeVem2: number, vepat6Vem2: number ):
      [ number, number, number ][] => Array.from({ length: fkabeVek2fe }, () => sost2(vepat6, fkabeVem2, vepat6Vem2));

    const h6tuni = ( z2hak - kozonu ) * 0o1/0o20;
    const z2hakQaroxema = HACAVAXAHAQAROXEMACA1ARA[HACAVAXAHAQAROXEMACA1ARA.length - 0o1];
    const k6h6Vem2 = 0o1 + h6tuni / ( z2hak - kozonu );
    return kf2FkabeCeq([
      hacavaxahaSost2Ca1ara(kozonu, HACAVAXAHAQAROXEMACA1ARA[0o0][0o1], 0o0),
      ...HACAVAXAHAQAROXEMACA1ARA.map(( [ vepat6Vem2, fkabeVem2, santaVem2 ] ) =>
        hacavaxahaQaroxema(kozonu + ( z2hak - kozonu ) * vepat6Vem2, fkabeVem2, santaVem2, vepat6Vem2)),
      hacavaxahaSost2Ca1ara(z2hak + h6tuni, z2hakQaroxema[0o1], k6h6Vem2) ]);
  };

  const HACAVAXAHAKOZONU = 0o66/0o100, HACAVAXAHAZ2HAK = 0o76/0o100;
  const TIKTAMC2K1 = 0o34/0o100, TIKTAMC2K2 = 0o61/0o100;
  const TIKTAMC2KKOF = 0o2/0o100;
  const TIKVEK2FE = 0o4;
  const soqTikCa1ara = ( qaroxemaKek: ( vepat6: number ) => [ number, number, number, number, number ],
    vKozonu: number, vZ2hak: number, n2kKozu: [ number, number, number ],
    vap6zukani: number ): THREE.BufferGeometry => {
    const qaroxemaCa1ara = Array.from({ length: TIKVEK2FE + 0o1 }, ( s2tona, bahaskek2 ) => {
      const vepat6 = vKozonu + ( vZ2hak - vKozonu ) * bahaskek2 / TIKVEK2FE;
      return qaroxemaKek(vepat6);
    });
    const ceq = soq12q(vap6zukani, qaroxemaCa1ara);
    ceq.translate(-n2kKozu[0o0], -n2kKozu[0o1], -n2kKozu[0o2]);
    return ceq;
  };
  const kf2TikCa3aq = ( qaroxemaKek: ( vepat6: number ) => [ number, number, number, number, number ],
    tikN2kKek: ( vepat6: number ) => [ number, number, number ],
    vap6zukani: number, hacavaxaha: THREE.BufferGeometry ): SoqTikCa3aq => {
    const kozuN2k = tikN2kKek(0o0);
    const tamc2kN2k1 = tikN2kKek(TIKTAMC2K1);
    const tamc2kN2k2 = tikN2kKek(TIKTAMC2K2);
    const tamc2k1N2k: [ number, number, number ] = [ tamc2kN2k1[0o0] - kozuN2k[0o0],
      tamc2kN2k1[0o1] - kozuN2k[0o1], tamc2kN2k1[0o2] - kozuN2k[0o2] ];
    const tamc2k2N2k: [ number, number, number ] = [ tamc2kN2k2[0o0] - tamc2kN2k1[0o0],
      tamc2kN2k2[0o1] - tamc2kN2k1[0o1], tamc2kN2k2[0o2] - tamc2kN2k1[0o2] ];
    const tamc2kKozu = soqTikCa1ara(qaroxemaKek, 0o0, Math.min(0o1, TIKTAMC2K1 + TIKTAMC2KKOF), kozuN2k, vap6zukani);
    const tamc2k1 = soqTikCa1ara(qaroxemaKek, Math.max(0o0, TIKTAMC2K1 - TIKTAMC2KKOF),
      Math.min(0o1, TIKTAMC2K2 + TIKTAMC2KKOF), tamc2kN2k1, vap6zukani);
    const tamc2k2 = soqTikCa1ara(qaroxemaKek, Math.max(0o0, TIKTAMC2K2 - TIKTAMC2KKOF), 0o1, tamc2kN2k2, vap6zukani);
    hacavaxaha.translate(-tamc2kN2k2[0o0], -tamc2kN2k2[0o1], -tamc2kN2k2[0o2]);
    return { kozuN2k, tamc2k1N2k, tamc2k2N2k, tamc2kKozu, tamc2k1, tamc2k2, hacavaxaha };
  };
  const tikCa1ara = TIKN2KCA1ARA.map(( [ sefiKozonu, sefiZ2hak, n2k ] ) => {
    const tikN2kKek = ( vepat6: number ): [ number, number, number ] =>
      [ tikSefi(vepat6, sefiKozonu, sefiZ2hak), tikL6da(vepat6, n2k), tikJufu(vepat6) ];
    const qaroxemaKek = ( vepat6: number ): [ number, number, number, number, number ] => {
      const qaroxemaN2k = tikQaroxema(vepat6);
      return [ tikL6da(vepat6, n2k), tikSefi(vepat6, sefiKozonu, sefiZ2hak),
        qaroxemaN2k[0o0], qaroxemaN2k[0o1], tikJufu(vepat6) ];
    };
    const hacavaxaha = kf2Tlepii(tikN2kKek, tikQaroxema, HACAVAXAHAKOZONU, HACAVAXAHAZ2HAK, [ 0o0, -0o1 ]);
    return kf2TikCa3aq(qaroxemaKek, tikN2kKek, 0o2, hacavaxaha);
  });
  const puf2Vem2 = ( vepat6: number ) => sost2Vem2(TIKPUF2QAROXEMACA1ARA, vepat6);
  const puf2N2k = ( vepat6: number ): [ number, number, number ] => {
    const qaroxemaN2k = puf2Vem2(vepat6);
    return [ qaroxemaN2k[0o2], qaroxemaN2k[0o1], qaroxemaN2k[0o5] ];
  };
  const puf2QaroxemaKek = ( vepat6: number ): [ number, number, number, number, number ] => {
    const qaroxemaN2k = puf2Vem2(vepat6);
    return [ qaroxemaN2k[0o1], qaroxemaN2k[0o2], qaroxemaN2k[0o3], qaroxemaN2k[0o4], qaroxemaN2k[0o5] ];
  };
  const puf2Qaroxema = ( vepat6: number ): [ number, number ] => {
    const qaroxemaN2k = puf2Vem2(vepat6);
    return [ qaroxemaN2k[0o3], qaroxemaN2k[0o4] ];
  };
  const puf2Hacavaxaha = kf2Tlepii(puf2N2k, puf2Qaroxema, 0o27/0o32, 0o37/0o40, [ 0o0, -0o1 ], 0o5/0o10);
  const tikPuf2 = kf2TikCa3aq(puf2QaroxemaKek, puf2N2k, 0o2, puf2Hacavaxaha);
  return { tama: tama12q, tikCa1ara: [ ...tikCa1ara, tikPuf2 ] };
}
