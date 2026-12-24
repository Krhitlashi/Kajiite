// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͑ʃɜȝ 📃 ⧽≻

import * as THREE from "three";
import { vakox2qKefoHakek } from "../../p6kpu/hakox2q.js";
import { n2kFkabe, kf2FkabeCeq, kf2L6kCeq } from "./haqoxa.js";

export function kf2SoqCeq(): THREE.BufferGeometry {
  const fkabeVek2fe = 0o20;
  const qaroxemaCa1ara: [ number, number, number, number ][] = [
    [ 0o140/0o100, 0o22/0o400, 0o24/0o400,  0o0        ],
    [ 0o136/0o100, 0o23/0o400, 0o25/0o400,  0o0        ],
    [ 0o134/0o100, 0o33/0o400, 0o31/0o400,  0o1/0o400 ],
    [ 0o263/0o200, 0o51/0o400, 0o37/0o400,  0o3/0o400 ],
    [ 0o131/0o100, 0o51/0o400, 0o37/0o400,  0o3/0o400 ],

    [ 0o256/0o200, 0o44/0o400, 0o36/0o400,  0o3/0o400 ],
    [ 0o241/0o200, 0o42/0o400, 0o35/0o400,  0o2/0o400 ],
    [ 0o225/0o200, 0o40/0o400, 0o33/0o400,  0o1/0o400 ],
    [ 0o212/0o200, 0o36/0o400, 0o32/0o400,  0o0        ],
    [ 0o204/0o200, 0o40/0o400, 0o33/0o400,  0o0        ],
    [ 0o175/0o200, 0o44/0o400, 0o35/0o400, -0o1/0o400 ],
    [ 0o167/0o200, 0o46/0o400, 0o37/0o400, -0o3/0o400 ],

    [ 0o161/0o200, 0o51/0o400, 0o37/0o400, -0o4/0o400 ],
    [ 0o155/0o200, 0o44/0o400, 0o34/0o400,  0o0        ],
    [ 0o153/0o200, 0o37/0o400, 0o27/0o400,  0o0        ],
    [ 0o151/0o200, 0o31/0o400, 0o21/0o400,  0o0        ],
    [ 0o150/0o200, 0o23/0o400, 0o16/0o400,  0o0        ],
    [ 0o147/0o200, 0o15/0o400, 0o11/0o400,  0o0        ],
  ];
  const sost2 = ( l6da: number, jufuH6tuni: number ) => Array.from({ length: fkabeVek2fe },
    () => [ 0o0, l6da, jufuH6tuni ] as [ number, number, number ]);
  return kf2FkabeCeq([ sost2(qaroxemaCa1ara[0o0][0o0], qaroxemaCa1ara[0o0][0o3]),
    ...qaroxemaCa1ara.map(([ l6da, katˬikSefi, katˬikL6da, jufuH6tuni ]) => Array.from({ length: fkabeVek2fe }, ( s2tona, bahaskek2 ) => {
      const [ sefi, jufu ] = n2kFkabe(bahaskek2 / fkabeVek2fe * Math.PI * 0o2, katˬikSefi, katˬikL6da, 0o2);
      return [ sefi, l6da, jufu + jufuH6tuni ] as [ number, number, number ];
    })), sost2(qaroxemaCa1ara[qaroxemaCa1ara.length - 0o1][0o0], qaroxemaCa1ara[qaroxemaCa1ara.length - 0o1][0o3]) ]);
}

export function kf2SoqNasce(): { teru: THREE.BufferGeometry; ksoto: THREE.BufferGeometry } {
  const fkabeVek2fe = 0o20;
  const TAFANITAMCESAI = 0o4;

  const qaroxemaCa1ara: [ number, number, number, number ][] = [
    [  0o67/0o200, 0o21/0o400, 0o20/0o400,  0o0           ],
    [  0o51/0o200, 0o26/0o400, 0o25/0o400,  0o1/0o400   ],
    [  0o30/0o200, 0o26/0o400, 0o25/0o400,  0o1/0o400   ],
    [  0o14/0o200, 0o23/0o400, 0o23/0o400,  0o0           ],
    [  0o0,          0o21/0o400, 0o21/0o400,  0o2/0o400   ],
    [ -0o15/0o200, 0o20/0o400, 0o21/0o400, -0o1/0o400   ],
    [ -0o27/0o200, 0o17/0o400, 0o21/0o400, -0o1/0o400   ],
    [ -0o37/0o200, 0o16/0o400, 0o21/0o400, -0o1/0o400   ],
    [ -0o52/0o200, 0o14/0o400, 0o16/0o400, -0o1/0o400   ],
    [ -0o64/0o200, 0o13/0o400, 0o14/0o400,  0o0           ],
  ];
  const sost2 = ( l6da: number, jufu: number ) => Array.from({ length: fkabeVek2fe },
    () => [ 0o0, l6da, jufu ] as [ number, number, number ]);
  const sost2Ca1ara = qaroxemaCa1ara.map(([ l6da, katˬikSefi, katˬikL6da, jufuH6tuni ]) => Array.from({ length: fkabeVek2fe }, ( s2tona, bahaskek2 ) => {
    const [ sefi, jufu ] = n2kFkabe(bahaskek2 / fkabeVek2fe * Math.PI * 0o2, katˬikSefi, katˬikL6da, 0o2);
    return [ sefi, l6da, jufu + jufuH6tuni ] as [ number, number, number ];
  }));
  const z2hak = qaroxemaCa1ara[qaroxemaCa1ara.length - 0o1][0o0];
  const teru = kf2FkabeCeq([ sost2(qaroxemaCa1ara[0o0][0o0], 0o0),
    ...sost2Ca1ara.slice(0o0, TAFANITAMCESAI + 0o1) ]);
  const ksoto = kf2FkabeCeq([ ...sost2Ca1ara.slice(TAFANITAMCESAI), sost2(z2hak, 0o0) ]);

  const tafanitamcesaiN2k = qaroxemaCa1ara[TAFANITAMCESAI];
  const tafanitamcesaiL6k = kf2L6kCeq([ 0o0, 0o0, tafanitamcesaiN2k[0o3] ], tafanitamcesaiN2k[0o1] - 0o1/0o1000, 0o7/0o10);
  return { teru, ksoto: vakox2qKefoHakek([ ksoto, tafanitamcesaiL6k ]) };
}

export function kf2SoqKnece(): { teru: THREE.BufferGeometry; ksoto: THREE.BufferGeometry } {

  const fkabeVek2fe = 0o20;

  const qaroxemaCa1ara: [ number, number, number, number, number ][] = [
    [  0o14/0o1000,  0o4/0o1000,  0o4/0o1000,  0o0,          -0o112/0o1000 ],
    [  0o10/0o1000,  0o6/0o1000,  0o6/0o1000,  0o0,          -0o100/0o1000 ],
    [  0o4/0o1000,   0o11/0o1000, 0o10/0o1000, 0o0,          -0o66/0o1000  ],
    [  0o0,            0o17/0o1000, 0o16/0o1000, 0o0,          -0o54/0o1000  ],
    [ -0o12/0o1000,  0o25/0o1000, 0o22/0o1000, 0o0,          -0o40/0o1000  ],
    [ -0o15/0o1000,  0o33/0o1000, 0o30/0o1000, 0o0,          -0o17/0o1000  ],
    [ -0o26/0o1000,  0o40/0o1000, 0o34/0o1000, 0o0,          -0o5/0o1000   ],
    [ -0o42/0o1000,  0o37/0o1000, 0o33/0o1000, 0o0,          -0o2/0o1000   ],
    [ -0o103/0o1000, 0o37/0o1000, 0o35/0o1000, 0o2/0o1000,  0o0            ],
    [ -0o160/0o1000, 0o35/0o1000, 0o35/0o1000, 0o3/0o1000,  0o0           ],
    [ -0o227/0o1000, 0o34/0o1000, 0o34/0o1000, 0o1/0o1000,  0o0           ],
    [ -0o256/0o1000, 0o33/0o1000, 0o33/0o1000, -0o3/0o1000, 0o0           ],
    [ -0o277/0o1000, 0o32/0o1000, 0o32/0o1000, -0o2/0o1000, 0o0           ],
    [ -0o334/0o1000, 0o31/0o1000, 0o32/0o1000, 0o1/0o1000,  0o0           ],
    [ -0o400/0o1000, 0o30/0o1000, 0o31/0o1000, 0o2/0o1000,  0o0           ],
    [ -0o437/0o1000, 0o21/0o1000, 0o24/0o1000, 0o2/0o1000,  0o0           ],
    [ -0o473/0o1000, 0o10/0o1000, 0o12/0o1000, 0o0,           0o0           ],
  ];
  const sost2 = ( l6da: number, jufuH6tuni: number, sefiSost2: number ) => Array.from({ length: fkabeVek2fe },
    () => [ sefiSost2, l6da, jufuH6tuni ] as [ number, number, number ]);
  const sost2Ca1ara = qaroxemaCa1ara.map(([ l6da, katˬikSefi, katˬikL6da, jufuH6tuni, sefiSost2 ]) => Array.from({ length: fkabeVek2fe }, ( s2tona, bahaskek2 ) => {
    const [ sefi, jufu ] = n2kFkabe(bahaskek2 / fkabeVek2fe * Math.PI * 0o2, katˬikSefi, katˬikL6da, 0o2);
    return [ sefiSost2 + sefi, l6da, jufu + jufuH6tuni ] as [ number, number, number ];
  }));

  const TAFANITAMCESAI = 0o13;
  const z2hak = qaroxemaCa1ara[qaroxemaCa1ara.length - 0o1];
  const teru = kf2FkabeCeq([ sost2(qaroxemaCa1ara[0o0][0o0], qaroxemaCa1ara[0o0][0o3], qaroxemaCa1ara[0o0][0o4]),
    ...sost2Ca1ara.slice(0o0, TAFANITAMCESAI + 0o1) ]);
  const tafanitamcesaiL6da = qaroxemaCa1ara[TAFANITAMCESAI][0o0];
  const ksoto = kf2FkabeCeq([ ...sost2Ca1ara.slice(TAFANITAMCESAI),
    sost2(z2hak[0o0], z2hak[0o3], z2hak[0o4]) ]);
  ksoto.translate(0o0, -tafanitamcesaiL6da, 0o0);

  const tafanitamcesai = qaroxemaCa1ara[TAFANITAMCESAI];
  const tafanitamcesaiL6k = kf2L6kCeq([ 0o0, 0o0, tafanitamcesai[0o3] ],
    tafanitamcesai[0o1] - 0o1/0o1000, 0o7/0o10);
  return { teru, ksoto: vakox2qKefoHakek([ ksoto, tafanitamcesaiL6k ]) };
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
    [  0o40/0o1000,  0o0,          0o14/0o1000, 0o12/0o1000 ],
    [  0o25/0o1000,  0o0,          0o23/0o1000, 0o14/0o1000 ],
    [  0o12/0o1000,  0o0,          0o27/0o1000, 0o14/0o1000 ],
    [ -0o2/0o1000,   0o0,          0o31/0o1000, 0o14/0o1000 ],
    [ -0o14/0o1000,  0o0,          0o32/0o1000, 0o13/0o1000 ],
    [ -0o26/0o1000,  0o0,          0o32/0o1000, 0o12/0o1000 ],
    [ -0o36/0o1000, -0o1/0o1000,   0o27/0o1000, 0o11/0o1000 ],
    [ -0o43/0o1000, -0o1/0o1000,   0o21/0o1000, 0o7/0o1000  ],
    [ -0o46/0o1000, -0o1/0o1000,   0o10/0o1000, 0o4/0o1000  ],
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
    [ 0o0,           0o7/0o1000, 0o6/0o1000 ],
    [ 0o14/0o100,  0o6/0o1000, 0o5/0o1000 ],
    [ 0o32/0o100,  0o5/0o1000, 0o5/0o1000 ],
    [ 0o46/0o100,  0o6/0o1000, 0o5/0o1000 ],
    [ 0o54/0o100,  0o5/0o1000, 0o5/0o1000 ],
    [ 0o64/0o100,  0o6/0o1000, 0o5/0o1000 ],
    [ 0o72/0o100,  0o5/0o1000, 0o4/0o1000 ],
    [ 0o76/0o100,  0o4/0o1000, 0o3/0o1000 ],
    [ 0o1,         0o3/0o1000, 0o2/0o1000 ],
  ];
  const TIKKOZONUL6DA = -0o24/0o1000;
  const tikL6da = ( vepat6: number, n2k: number ) =>
    TIKKOZONUL6DA + ( n2k - TIKKOZONUL6DA ) * vepat6;
  const tikSefi = ( vepat6: number, sefiKozonu: number, sefiZ2hak: number ) =>
    sefiKozonu + ( sefiZ2hak - sefiKozonu ) * vepat6;

  const tikJufu = ( vepat6: number ) => 0o10/0o1000 * vepat6 * vepat6
    + 0o10/0o1000 * vepat6 * vepat6 * vepat6 * vepat6;
  const tikQaroxema = ( vepat6: number ): [ number, number ] => {
    const qaroxemaN2k = sost2Vem2(TIKQAROXEMACA1ARA, vepat6);
    return [ qaroxemaN2k[0o1], qaroxemaN2k[0o2] ];
  };
  const TIKN2KCA1ARA: [ number, number, number ][] = [
    [ -0o22/0o1000, -0o30/0o1000, -0o100/0o1000 ],
    [ -0o7/0o1000,  -0o11/0o1000, -0o112/0o1000 ],
    [  0o6/0o1000,   0o7/0o1000,  -0o117/0o1000 ],
    [  0o22/0o1000,  0o26/0o1000, -0o104/0o1000 ],
  ];

  const TIKPUF2QAROXEMACA1ARA: [ number, number, number, number, number, number ][] = [
    [ 0o0,          0o13/0o1000, 0o21/0o1000, 0o12/0o1000, 0o11/0o1000, 0o1/0o1000 ],
    [ 0o12/0o100,   0o4/0o1000,  0o31/0o1000, 0o11/0o1000, 0o10/0o1000, 0o2/0o1000 ],
    [ 0o24/0o100,  -0o5/0o1000,  0o37/0o1000, 0o7/0o1000,  0o7/0o1000,  0o3/0o1000 ],
    [ 0o37/0o100,  -0o16/0o1000, 0o42/0o1000, 0o6/0o1000,  0o6/0o1000,  0o5/0o1000 ],
    [ 0o51/0o100,  -0o30/0o1000, 0o41/0o1000, 0o6/0o1000,  0o5/0o1000,  0o10/0o1000 ],
    [ 0o62/0o100,  -0o40/0o1000, 0o35/0o1000, 0o5/0o1000,  0o5/0o1000,  0o13/0o1000 ],
    [ 0o72/0o100,  -0o44/0o1000, 0o31/0o1000, 0o4/0o1000,  0o4/0o1000,  0o15/0o1000 ],
    [ 0o1,         -0o46/0o1000, 0o30/0o1000, 0o2/0o1000,  0o2/0o1000,  0o16/0o1000 ],
  ];

  const HACAVAXAHASANTA = 0o1/0o1000;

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

export function kf2SoqPat6(): THREE.BufferGeometry {
  const fkabeVek2fe = 0o20;
  const sost2 = ( l6da: number, jufu: number ) => Array.from({ length: fkabeVek2fe },
    () => [ 0o0, l6da, jufu ] as [ number, number, number ]);

  const PAT6L6DAKOZONU = -0o74/0o200;
  const pat6QaroxemaCa1ara: [ number, number, number ][] = [
    [ -0o11/0o200, 0o6/0o200,  -0o72/0o200 ],
    [ -0o5/0o200,  0o7/0o200,  -0o71/0o200 ],
    [  0o1/0o200,  0o10/0o200, -0o70/0o200 ],
    [  0o16/0o200, 0o7/0o200,  -0o72/0o200 ],
    [  0o25/0o200, 0o5/0o200,  -0o73/0o200 ],
  ];
  const sost2Pat6 = ( qaroxema: [ number, number, number ]) =>
    sost2(( qaroxema[0o2] + PAT6L6DAKOZONU ) / 0o2, qaroxema[0o0]);
  const pat6 = kf2FkabeCeq([ sost2Pat6(pat6QaroxemaCa1ara[0o0]),
    ...pat6QaroxemaCa1ara.map(([ jufu, katˬikSefi, teru ]) => {
      const l6daP2somani = ( teru - PAT6L6DAKOZONU ) / 0o2, l6daSost2 = ( teru + PAT6L6DAKOZONU ) / 0o2;
      return Array.from({ length: fkabeVek2fe }, ( s2tona, bahaskek2 ) => {
        const [ sefi, l6da ] = n2kFkabe(bahaskek2 / fkabeVek2fe * Math.PI * 0o2, katˬikSefi, l6daP2somani, 0o4);
        return [ sefi, l6daSost2 + l6da, jufu ] as [ number, number, number ];
      });
    }), sost2Pat6(pat6QaroxemaCa1ara[pat6QaroxemaCa1ara.length - 0o1]) ]);
  return pat6;
}

export function kf2Nascete(): { teru: THREE.BufferGeometry; ksoto: THREE.BufferGeometry } {
  const fkabeVek2fe = 0o20;

  const qaroxemaCa1ara: [ number, number, number, number ][] = [
    [  0o67/0o200, 0o30/0o400, 0o30/0o400,  0o0        ],
    [  0o51/0o200, 0o30/0o400, 0o30/0o400,  0o0        ],
    [  0o32/0o200, 0o32/0o400, 0o30/0o400,  0o0        ],
    [  0o15/0o200, 0o31/0o400, 0o30/0o400,  0o0        ],
    [  0o0,          0o30/0o400, 0o31/0o400,  0o1/0o100 ],
    [ -0o15/0o200, 0o24/0o400, 0o24/0o400, -0o1/0o400 ],
    [ -0o34/0o200, 0o23/0o400, 0o23/0o400,  0o0        ],
    [ -0o27/0o100, 0o21/0o400, 0o21/0o400,  0o0        ],
  ];

  const sost2 = ( l6da: number ) => Array.from({ length: fkabeVek2fe },
    () => [ 0o0, l6da, 0o0 ] as [ number, number, number ]);
  const sost2Ca1ara = qaroxemaCa1ara.map(([ l6da, katˬikSefi, katˬikL6da, jufuH6tuni ]) => Array.from({ length: fkabeVek2fe }, ( s2tona, bahaskek2 ) => {

    const [ sefi, jufu ] = n2kFkabe(bahaskek2 / fkabeVek2fe * Math.PI * 0o2, katˬikSefi, katˬikL6da, 0o2);
    return [ sefi, l6da, jufu + jufuH6tuni ] as [ number, number, number ];
  }));

  const TAFANITAMCESAI = 0o4;
  const z2hak = qaroxemaCa1ara[qaroxemaCa1ara.length - 0o1][0o0];
  const teru = kf2FkabeCeq([ sost2(qaroxemaCa1ara[0o0][0o0]),
    ...sost2Ca1ara.slice(0o0, TAFANITAMCESAI + 0o1) ]);
  const ksoto = kf2FkabeCeq([ ...sost2Ca1ara.slice(TAFANITAMCESAI), sost2(z2hak) ]);

  const tafanitamcesaiN2k = qaroxemaCa1ara[TAFANITAMCESAI];
  const tafanitamcesaiL6k = kf2L6kCeq([ 0o0, 0o0, tafanitamcesaiN2k[0o3] ], tafanitamcesaiN2k[0o1] - 0o1/0o1000, 0o7/0o10);
  // ⟨ ſ͕ɭᴜ }ʃɹƽ 📃 ⟩

  const sost2Vek2feL2ha = qaroxemaCa1ara.length + 0o2;
  const kf2NasceteQan2k = ( xekanta: THREE.BufferGeometry, bahaskek2Ca1ara: number[] ) => {
    const qan2k: number[] = [];
    for ( const vem2 of bahaskek2Ca1ara ) {
      const qan2kVem2 = 0o1 - vem2 / ( sost2Vek2feL2ha - 0o1 );
      for ( let bahaskek2 = 0o0; bahaskek2 < fkabeVek2fe; bahaskek2++ ) qan2k.push(bahaskek2 / fkabeVek2fe, qan2kVem2);
    }
    xekanta.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(qan2k), 0o2));
    return xekanta;
  };
  const teruBahaskek2Ca1ara = Array.from({ length: TAFANITAMCESAI + 0o2 }, ( s2tona, bahaskek2 ) => bahaskek2 );
  const ksotoBahaskek2Ca1ara = Array.from({ length: sost2Vek2feL2ha - TAFANITAMCESAI - 0o1 },
    ( s2tona, bahaskek2 ) => bahaskek2 + TAFANITAMCESAI + 0o1 );
  return { teru: kf2NasceteQan2k(teru, teruBahaskek2Ca1ara),
    ksoto: vakox2qKefoHakek([ kf2NasceteQan2k(ksoto, ksotoBahaskek2Ca1ara), tafanitamcesaiL6k ]) };
}
