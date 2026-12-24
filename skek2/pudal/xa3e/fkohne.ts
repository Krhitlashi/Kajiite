// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ı],ᴜ ſ̀ȷɔ 📃 ⧽≻

import * as THREE from "three";
import { HKOWEH2, kf2HkoG2b2Pukek } from "../hko-weh2.js";
import { kf2QoxaN2k, kf2HkoKnece, kf2QoxaWeh2Kek } from "../qoxa-caceme.js";
import { vakox2qB6Vecax2l } from "../../p6kpu/hakox2q.js";
import { vepaqHkoXa3e } from "./hko-xa3e.js";

type FkohneWuk2Sak = [ number, number, number ];
type FkohnePata = [ number, number, number, number ];
type FkohneHaqoxa = [ number, number, number, number, number ];
type FkohneZace = [ number, number, number, number ];

interface FkohneWuk2 {
  ksoko: number;
  sak: FkohneWuk2Sak[];
  pata: FkohnePata[];
  haqoxa: FkohneHaqoxa[];
}

const KANTOK2PA = 0o2556, L6DAK2PA = 0o2572;
const FKOHNEH6TUNI = 0o16 + 0o10/0o100;

const ZACECA1ARA: FkohneZace[][] = [
  [
    [ 0o2360, 0o2350, 0o17, 0o50 ], [ 0o2364, 0o2424, 0o22, 0o36 ], [ 0o2424, 0o2452, 0o21, 0o17 ],
    [ 0o2562, 0o2462, 0o31, 0o0 ], [ 0o2722, 0o2456, 0o21, -0o17 ], [ 0o2765, 0o2430, 0o22, -0o36 ],
    [ 0o2775, 0o2361, 0o17, -0o50 ],
  ],
  [
    [ 0o2577, 0o2234, 0o20, 0o0 ], [ 0o2571, 0o2342, 0o16, 0o0 ], [ 0o2564, 0o2424, 0o30, 0o0 ],
    [ 0o2561, 0o2460, 0o31, 0o0 ],
  ],
  [
    [ 0o2561, 0o2460, 0o31, 0o0 ], [ 0o2554, 0o2524, 0o20, 0o0 ], [ 0o2553, 0o2552, 0o16, 0o0 ],
  ],
];

const WUK2CA1ARA: FkohneWuk2[] = [
  {
    ksoko: 0o50,
    sak: [
      [ 0o2361, 0o2314, 0o20 ], [ 0o2366, 0o2140, 0o16 ], [ 0o2373, 0o2020, 0o16 ], [ 0o2376, 0o1746, 0o17 ],
    ],
    pata: [
      [ 0o2374, 0o2004, 0o2350, 0o1734 ], [ 0o2375, 0o2004, 0o2424, 0o1740 ],
      [ 0o2367, 0o2157, 0o2331, 0o2125 ], [ 0o2370, 0o2157, 0o2425, 0o2124 ],
    ],
    haqoxa: [
      [ 0o2326, 0o1702, 0o2256, 0o1636, 0o17 ], [ 0o2454, 0o1715, 0o2523, 0o1641, 0o17 ],
      [ 0o2275, 0o2103, 0o2216, 0o2035, 0o17 ], [ 0o2464, 0o2107, 0o2524, 0o2050, 0o20 ],
    ],
  },
  {
    ksoko: 0o0,
    sak: [
      [ 0o2601, 0o2174, 0o20 ], [ 0o2612, 0o1762, 0o20 ], [ 0o2630, 0o1546, 0o21 ],
      [ 0o2642, 0o1320, 0o16 ], [ 0o2656, 0o1130, 0o15 ],
    ],
    pata: [
      [ 0o2653, 0o1161, 0o2641, 0o1104 ], [ 0o2654, 0o1161, 0o2676, 0o1110 ],
      [ 0o2645, 0o1274, 0o2610, 0o1237 ], [ 0o2646, 0o1304, 0o2701, 0o1244 ],
      [ 0o2636, 0o1426, 0o2576, 0o1365 ], [ 0o2640, 0o1433, 0o2671, 0o1372 ],
      [ 0o2626, 0o1577, 0o2556, 0o1527 ], [ 0o2630, 0o1623, 0o2665, 0o1560 ],
    ],
    haqoxa: [
      [ 0o2615, 0o1053, 0o2563, 0o1001, 0o17 ], [ 0o2722, 0o1060, 0o2755, 0o1016, 0o17 ],
      [ 0o2562, 0o1210, 0o2524, 0o1144, 0o20 ], [ 0o2731, 0o1225, 0o2771, 0o1166, 0o20 ],
      [ 0o2546, 0o1341, 0o2517, 0o1277, 0o20 ], [ 0o2726, 0o1355, 0o2763, 0o1325, 0o20 ],
      [ 0o2526, 0o1502, 0o2474, 0o1446, 0o21 ], [ 0o2723, 0o1542, 0o2763, 0o1510, 0o21 ],
    ],
  },
  {
    ksoko: -0o50,
    sak: [
      [ 0o2776, 0o2324, 0o17 ], [ 0o3004, 0o2176, 0o15 ], [ 0o3013, 0o2070, 0o15 ], [ 0o3020, 0o2025, 0o16 ],
    ],
    pata: [
      [ 0o3016, 0o2046, 0o2774, 0o2011 ], [ 0o3017, 0o2046, 0o3050, 0o2011 ],
      [ 0o3004, 0o2210, 0o2755, 0o2154 ], [ 0o3006, 0o2215, 0o3042, 0o2155 ],
    ],
    haqoxa: [
      [ 0o2753, 0o1757, 0o2724, 0o1701, 0o17 ], [ 0o3074, 0o1761, 0o3132, 0o1715, 0o17 ],
      [ 0o2730, 0o2130, 0o2676, 0o2062, 0o16 ], [ 0o3073, 0o2140, 0o3131, 0o2077, 0o16 ],
    ],
  },
];

const fkohneHko = kf2HkoG2b2Pukek();

function kf2FkohneFlak( qoxa: THREE.BufferGeometry, k2paL6da: number, k3fL6da: number ):
  THREE.BufferGeometry {
  const haxekuxa = qoxa.getAttribute("position") as THREE.BufferAttribute;
  const aFlak = new Float32Array(haxekuxa.count);
  for ( let i = 0o0; i < haxekuxa.count; i++ ) {
    const t = THREE.MathUtils.clamp(( haxekuxa.getY(i) - k2paL6da ) / ( k3fL6da - k2paL6da ), 0o0, 0o1);
    aFlak[i] = t * t;
  }
  qoxa.setAttribute("aFlak", new THREE.BufferAttribute(aFlak, 0o1));
  return qoxa;
}

function kf2FkohneFlakVem2( qoxa: THREE.BufferGeometry, flak: number ): THREE.BufferGeometry {
  const vek2fe = ( qoxa.getAttribute("position") as THREE.BufferAttribute ).count;
  qoxa.setAttribute("aFlak", new THREE.BufferAttribute(new Float32Array(vek2fe).fill(flak), 0o1));
  return qoxa;
}

let fkohneQoxaPabokai: THREE.BufferGeometry | null = null;

export function kf2FkohneQoxa(): THREE.BufferGeometry {
  if ( fkohneQoxaPabokai ) return fkohneQoxaPabokai;
  const kf2N2k = kf2QoxaN2k(KANTOK2PA, L6DAK2PA);
  const qoxaCa1ara: THREE.BufferGeometry[] = [];

  for ( const zace of ZACECA1ARA ) {
    const zaceQoxa = kf2HkoKnece(kf2N2k, zace, 0o20);
    kf2QoxaWeh2Kek(zaceQoxa, HKOWEH2.huk);
    qoxaCa1ara.push(kf2FkohneFlakVem2(zaceQoxa, 0o0));
  }

  for ( const wuk2 of WUK2CA1ARA ) {
    const k2paL6da = kf2N2k(wuk2.sak[0o0][0o0], wuk2.sak[0o0][0o1]).y;
    const k3fL6da = kf2N2k(wuk2.sak[0o0][0o0], wuk2.sak[wuk2.sak.length - 0o1][0o1] - 0o132).y;
    const sakQoxa = kf2HkoKnece(kf2N2k,
      wuk2.sak.map(( [ kanto, l6da, ka5ik ] ) => [ kanto, l6da, ka5ik, wuk2.ksoko ]), 0o20);
    kf2QoxaWeh2Kek(sakQoxa, HKOWEH2.homa);
    qoxaCa1ara.push(kf2FkohneFlak(sakQoxa, k2paL6da, k3fL6da));

    for ( const [ kantoXaqadi, l6daXaqadi, kantoP2sadi, l6daP2sadi ] of wuk2.pata ) {
      const pataQoxa = kf2HkoKnece(kf2N2k, [
        [ kantoXaqadi, l6daXaqadi, 0o14, wuk2.ksoko ],
        [ kantoP2sadi, l6daP2sadi, 0o20, wuk2.ksoko ],
      ], 0o16);
      kf2QoxaWeh2Kek(pataQoxa, HKOWEH2.homa);
      qoxaCa1ara.push(kf2FkohneFlak(pataQoxa, k2paL6da, k3fL6da));
    }

    wuk2.haqoxa.forEach(( [ kantoXaqadi, l6daXaqadi, kantoP2sadi, l6daP2sadi, ka5ik ], i ) => {
      const ksoko = wuk2.ksoko + ( i % 0o2 ? 0o10 : -0o10 );
      const haqoxaQoxa = kf2HkoKnece(kf2N2k, [
        [ kantoXaqadi, l6daXaqadi, ka5ik * 0o11/0o10, ksoko ],
        [ kantoP2sadi, l6daP2sadi, ka5ik * 0o12/0o10, ksoko ],
      ], 0o20);
      kf2QoxaWeh2Kek(haqoxaQoxa, HKOWEH2.sfasa);
      const l6da = kf2N2k(kantoXaqadi, l6daXaqadi, ksoko).y;
      const t = THREE.MathUtils.clamp(( l6da - k2paL6da ) / ( k3fL6da - k2paL6da ), 0o0, 0o1);
      qoxaCa1ara.push(kf2FkohneFlakVem2(haqoxaQoxa, t * t));
    });
  }

  const qoxa = vakox2qB6Vecax2l(qoxaCa1ara);
  fkohneQoxaPabokai = qoxa;
  return qoxa;
}

export function tlak2Fkohne( stih2Vem2: number ): void {
  fkohneHko.g2b2Tlak2.value = stih2Vem2;
}

export function kf2FkohneCakamaha(): THREE.Mesh {
  const cakamaha = new THREE.Mesh(kf2FkohneQoxa(), fkohneHko.pukek);
  cakamaha.name = "fkohne";
  cakamaha.userData.tlak2 = ( stih2Vem2: number ) => { fkohneHko.g2b2Tlak2.value = stih2Vem2; };
  return cakamaha;
}

export function vepaqFkohne(
  qena: THREE.Scene,
  vem2: number,
  l6daRaqa: ( raq: number, kaq: number ) => number,
  tsasaRaqa: ( raq: number, kaq: number ) => boolean,
  tsasaVem2Raqa: ( raq: number, kaq: number ) => number,
  s2tonaK6h6: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  s2tonaPaq: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  tk2ni: number = 0o53134,
): void {
  vepaqHkoXa3e(qena, vem2, {
    qoxa: kf2FkohneQoxa(), pukek: fkohneHko.pukek,
    l6daRaqa, tsasaRaqa, tsasaVem2Raqa, s2tonaK6h6, s2tonaPaq,
    h6tuni: FKOHNEH6TUNI, pal6K2pa: 0o1/0o10, pal6K3f: 0o3/0o10, jufuM2m2: 0o1/0o5, l6daK2rei: 0o1/0o2,
    kp6tafPal6: 0o4, kp6tafKa5ik: 0o3, s2tonaK6h6Ka5ik: 0o2, s2tonaPaqKa5ik: 0o2,
    tafkaqFlak: 0o51/0o1000, tk2ni,
  });
}
