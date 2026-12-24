// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſןᴜ ſ͔ɭᴜ 📃 ⧽≻

import * as THREE from "three";
import type { Paga, PudalCaceme } from "./pudal-hahunaq.js";
import { HKOWEH2, HKOQOXAPUKEK, kf2HkoPukek } from "./hko-weh2.js";
import {
  QOXAPAL6, kf2QoxaC2k, kf2QoxaCibe, kf2QoxaSost2, kf2QoxaWeh2Kek,
} from "./qoxa-caceme.js";

const KANTOK2PA = 0o600, L6DAK2PA = 0o2551;
const KA5ARAVEM2 = 0o120;

const SLAF: [ number, number ][] = [
  [ 0o1034, 0o350 ], [ 0o1051, 0o342 ], [ 0o1130, 0o324 ], [ 0o1224, 0o260 ], [ 0o1332, 0o226 ], [ 0o1464, 0o216 ], [ 0o1630, 0o242 ],
  [ 0o1774, 0o274 ], [ 0o2126, 0o304 ], [ 0o2246, 0o270 ], [ 0o2354, 0o226 ], [ 0o2450, 0o150 ], [ 0o2506, 0o132 ],
  [ 0o2534, 0o142 ], [ 0o2551, 0o130 ],
];
const SOQ = {
  kantoK2pa: KANTOK2PA, l6daK2pa: L6DAK2PA, jufu: 0o741/0o1000,
  sak: kf2QoxaCibe(SLAF.map(( [ l6da, fkabe ] ) => [ l6da, KANTOK2PA - fkabe, KANTOK2PA + fkabe ])),
};
const W6QA = { fkabeKanto: 0o132, l6da: 0o1210, s2sabo: 0o36, fkabeJufu: 0o112 };

function kf2W6QaL6da( tafkaq: number ): number {
  const u = Math.abs(Math.cos(tafkaq));
  const tafaqL6da = 0o1334 - 0o263 * THREE.MathUtils.smoothstep(u, 0o63/0o400, 0o1);
  const p2sadiL6da = 0o1131 - 0o60 * u ** 0o4;
  return Math.sin(tafkaq) >= 0o0 ? tafaqL6da : p2sadiL6da;
}

const kf2Ka5ara = ( kekN2k: ( tafkaq: number ) => [ number, number, number ] ) =>
  Array.from({ length: KA5ARAVEM2 }, ( _, j ) => {
    const [ kanto, l6da, ksoko ] = kekN2k(( j / KA5ARAVEM2 ) * Math.PI * 0o2);
    return new THREE.Vector3(( kanto - KANTOK2PA ) * QOXAPAL6, ( L6DAK2PA - l6da ) * QOXAPAL6, ksoko * QOXAPAL6);
  });

const kf2SoqCeq = ( tafkaq: number, l6daKek: number, k2rei: number = 0o0 ):
  [ number, number, number ] => {
  const { sost2, fkabe, jufu } = kf2QoxaSost2(SOQ, l6daKek);
  return [ sost2 + ( fkabe - k2rei ) * Math.cos(tafkaq), l6daKek,
    ( jufu - k2rei ) * Math.sin(tafkaq) ];
};

export function vepaqCaceme(): PudalCaceme {
  const weh2 = HKOWEH2.lha;
  const [ tafaqWeh2, sost2Weh2 ] = weh2;
  const hate2 = new THREE.Group();
  hate2.name = "phane";
  const k3f = SLAF[SLAF.length - 0o1][0o0];

  const vek2fe = 0o132;
  const tafaq: THREE.Vector3[][] = [ kf2Ka5ara(() => [ KANTOK2PA, k3f, 0o0 ]) ];
  for ( let i = 0o0; i <= vek2fe; i++ ) {
    tafaq.push(kf2Ka5ara(tafkaq =>
      kf2SoqCeq(tafkaq, THREE.MathUtils.lerp(k3f, kf2W6QaL6da(tafkaq), i / vek2fe))));
  }
  const tafaqQoxa = kf2QoxaC2k(tafaq);
  kf2QoxaWeh2Kek(tafaqQoxa, weh2, [ 0o51/0o100, 0o675/0o1000 ]);
  const soq = new THREE.Mesh(tafaqQoxa, HKOQOXAPUKEK);
  soq.name = "soq";
  hate2.add(soq);

  const pata = [
    kf2Ka5ara(tafkaq => kf2SoqCeq(tafkaq, kf2W6QaL6da(tafkaq))),
    kf2Ka5ara(tafkaq => kf2SoqCeq(tafkaq, kf2W6QaL6da(tafkaq) - 0o13, 0o7)),
    kf2Ka5ara(tafkaq => kf2SoqCeq(tafkaq, kf2W6QaL6da(tafkaq) - 0o11, 0o23)),
    kf2Ka5ara(tafkaq => kf2SoqCeq(tafkaq, kf2W6QaL6da(tafkaq) + 0o3, 0o32)),
  ];
  hate2.add(new THREE.Mesh(kf2QoxaC2k(pata), kf2HkoPukek(sost2Weh2)));

  const pataCox = ( tafkaq: number ) => kf2SoqCeq(tafkaq, kf2W6QaL6da(tafkaq) + 0o3, 0o32);
  const w6qaN2k = ( tafkaq: number ): [ number, number, number ] => [
    KANTOK2PA + W6QA.fkabeKanto * Math.cos(tafkaq), W6QA.l6da + W6QA.s2sabo * Math.sin(tafkaq),
    W6QA.fkabeJufu * Math.sin(tafkaq),
  ];
  const toh6 = Array.from({ length: 0o15 }, ( _, i ) => kf2Ka5ara(tafkaq => {
    const s = i / 0o14, a = pataCox(tafkaq), b = w6qaN2k(tafkaq);
    const p = [ 0o0, 0o1, 0o2 ].map(k => THREE.MathUtils.lerp(a[k], b[k], s)) as [ number, number, number ];
    p[0o1] += 0o7 * Math.sin(Math.PI * s);
    return p;
  }));
  hate2.add(new THREE.Mesh(kf2QoxaC2k(toh6), kf2HkoPukek(tafaqWeh2)));

  const q6h6 = ( k2reiL6da: number, pal6: number ) => kf2Ka5ara(tafkaq => {
    const [ kanto, l6da, ksoko ] = w6qaN2k(tafkaq);
    return [ KANTOK2PA + ( kanto - KANTOK2PA ) * pal6, l6da + k2reiL6da, ksoko * pal6 ];
  });
  hate2.add(new THREE.Mesh(
    kf2QoxaC2k([ q6h6(0o0, 0o1), q6h6(0o55, 0o715/0o1000), q6h6(0o226, 0o561/0o1000) ]), kf2HkoPukek(HKOWEH2.lha[0o0])));
  hate2.add(new THREE.Mesh(
    kf2QoxaC2k([ q6h6(0o226, 0o561/0o1000), q6h6(0o257, 0o0) ]), kf2HkoPukek(HKOWEH2.q6h6)));

  return {
    caceme: hate2, tap2: new THREE.Vector3(0o1, 0o1, 0o1), teru: 0o0, pudal: "phane", h6kuniPlosteq: 0o1,
  };
}

export function tlak2Phane( _paga: Paga, _stih2Vem2: number ): void {}
