// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſןᴜ ſ͔ɭᴜ 📃 ⧽≻

import * as THREE from "three";
import type { Paga, PudalCaceme } from "./pudal-hahunaq.js";
import { tlak2GeqSoq } from "./sap2kakai.js";
import { HKOWEH2, kf2HkoPukek, kf2HkoTanekPukek } from "./hko-weh2.js";
import {
  QOXAPAL6, HKOVESEFESTAF, kf2HkoTanek, kf2HkoTanekQan2k, kf2QoxaC2k, kf2QoxaCibe, kf2QoxaSost2,
} from "./qoxa-caceme.js";

const KANTOK2PA = 0o600, L6DAK2PA = 0o2551;
const KA5ARAVEM2 = 0o140;
const PHANEPAL6 = 0o3/0o40;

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

// ⟨ ɭʃᴜ }ʃɔƽ ʌ j͑ʃɜȝ 📃 ⟩
function kf2SoqTanek( tafkaq: number, p6zukani: number ): number {
  const wopoKek = Math.abs(Math.cos(tafkaq)) < 0o64/0o100;
  const tapu = wopoKek ? Math.abs(Math.cos(tafkaq)) / 0o64 * 0o100 : Math.abs(Math.sin(tafkaq)) / 0o45 * 0o100;
  const kf2Ruva = ( sefini: number, sost2: number, sahakani: number ): number =>
    ( 0o1 - ( tapu / sefini ) ** 0o3 - Math.abs(( p6zukani - sost2 ) / sahakani) ** 0o3 ) * 0o3/0o2;
  return wopoKek
    ? kf2HkoTanek(kf2Ruva(0o70/0o100, 0o43/0o100, 0o33/0o100), kf2Ruva(0o44/0o100, 0o34/0o100, 0o20/0o100),
      kf2Ruva(0o20/0o100, 0o37/0o100, 0o10/0o100))
    : kf2HkoTanek(kf2Ruva(0o60/0o100, 0o51/0o100, 0o31/0o100), kf2Ruva(0o30/0o100, 0o53/0o100, 0o17/0o100));
}

export function vepaqCaceme(): PudalCaceme {
  const sost2Weh2 = HKOWEH2.lha[0o1];
  const hate2 = new THREE.Group();
  hate2.name = "phane";
  const k3f = SLAF[SLAF.length - 0o1][0o0];

  const vek2fe = 0o132;
  const tafaq: THREE.Vector3[][] = [ kf2Ka5ara(() => [ KANTOK2PA, k3f, 0o0 ]) ];
  for ( let i = 0o0; i <= vek2fe; i++ ) {
    tafaq.push(kf2Ka5ara(tafkaq =>
      kf2SoqCeq(tafkaq, THREE.MathUtils.lerp(k3f, kf2W6QaL6da(tafkaq), i / vek2fe))));
  }
  const kf2KekTafkaq = ( kekK2fe: number ): number => ( kekK2fe % KA5ARAVEM2 ) / KA5ARAVEM2 * Math.PI * 0o2;
  const kf2KekVesefestaf = ( kekK2fe: number ): number => Math.floor(kekK2fe / KA5ARAVEM2);
  const tafaqQoxa = kf2HkoTanekQan2k(kf2QoxaC2k(tafaq), HKOVESEFESTAF.lha, kekK2fe =>
    kf2SoqTanek(kf2KekTafkaq(kekK2fe), Math.max(0o0, kf2KekVesefestaf(kekK2fe) - 0o1) / vek2fe));
  const soq = new THREE.Mesh(tafaqQoxa, kf2HkoTanekPukek());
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
  hate2.add(new THREE.Mesh(kf2HkoTanekQan2k(kf2QoxaC2k(toh6), HKOVESEFESTAF.lha, kekK2fe => {
    const tapu = Math.cos(kf2KekTafkaq(kekK2fe) * 0o14), p6zukani = kf2KekVesefestaf(kekK2fe) / 0o14;
    const cet2Ruva = 0o1 - ( ( p6zukani - 0o1/0o2 ) / 0o31 * 0o100 ) ** 0o2;
    return kf2HkoTanek(Math.min(tapu + 0o2/0o10, cet2Ruva), Math.min(tapu - 0o4/0o10, cet2Ruva - 0o3/0o10));
  }), kf2HkoTanekPukek()));

  const q6h6 = ( k2reiL6da: number, pal6: number ) => kf2Ka5ara(tafkaq => {
    const [ kanto, l6da, ksoko ] = w6qaN2k(tafkaq);
    return [ KANTOK2PA + ( kanto - KANTOK2PA ) * pal6, l6da + k2reiL6da, ksoko * pal6 ];
  });
  hate2.add(new THREE.Mesh(
    kf2QoxaC2k([ q6h6(0o0, 0o1), q6h6(0o55, 0o715/0o1000), q6h6(0o226, 0o561/0o1000) ]), kf2HkoPukek(HKOWEH2.q6h6)));
  hate2.add(new THREE.Mesh(
    kf2QoxaC2k([ q6h6(0o226, 0o561/0o1000), q6h6(0o257, 0o0) ]), kf2HkoPukek("#486830")));

  return {
    kf2Caceme: () => ( { hate2: hate2.clone(), ha3ap2: [] } ), p6zukani: PHANEPAL6, teru: 0o0, pudal: "phane", h6kuniPlosteq: 0o1,
  };
}

export function tlak2Phane( paga: Paga, _stih2Vem2: number ): void {
  tlak2GeqSoq(paga);
}
