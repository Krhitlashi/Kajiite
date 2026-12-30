// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ı],ᴜ ſ̀ȷɔ 📃 ⧽≻

import * as THREE from "three";
import { kf2HkoG2b2Pukek } from "../hko-weh2.js";
import {
  QOXAPAL6, HKOVESEFESTAF, kf2QoxaN2k, kf2HkoTok, vepaqHkoPukaz,
  kf2HkoTanek, kf2TokTanek, sfasaTanek,
} from "../qoxa-caceme.js";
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
const FKOHNEH6KUNI = 0o1600 + 0o10;

const ZACEOXEMANI: FkohneZace[][] = [
  [
    [ 0o2360, 0o2350, 0o17, 0o50 ], [ 0o2364, 0o2424, 0o22, 0o36 ], [ 0o2424, 0o2452, 0o21, 0o17 ],
    [ 0o2562, 0o2462, 0o31, 0o0 ], [ 0o2722, 0o2456, 0o21, -0o17 ], [ 0o2765, 0o2430, 0o22, -0o36 ],
    [ 0o2775, 0o2361, 0o17, -0o50 ],
  ],
  [
    [ 0o2577, 0o2234, 0o17, 0o0 ], [ 0o2571, 0o2342, 0o16, 0o0 ], [ 0o2564, 0o2414, 0o23, 0o0 ],
    [ 0o2561, 0o2460, 0o43, 0o0 ], [ 0o2554, 0o2524, 0o23, 0o0 ], [ 0o2553, 0o2562, 0o15, 0o0 ],
  ],
];

const WUK2OXEMANI: FkohneWuk2[] = [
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

const fkohneHko = kf2HkoG2b2Pukek(true);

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
  const qoxaOxemani: THREE.BufferGeometry[] = [];

  const kf2Tok = ( kanto: number, l6da: number, ka5ik: number, ksoko: number ): THREE.Vector4 => {
    const n2k = kf2N2k(kanto, l6da, ksoko);
    return new THREE.Vector4(n2k.x, n2k.y, n2k.z, ka5ik * QOXAPAL6);
  };

  // ⟨ ı],ᴜ ɽ͑ʃ'ᴜ 📃 ⟩
  ZACEOXEMANI.forEach(( zace, zaceK2fe ) => {
    const sost2P6zukani = 0o54/0o100;
    const zaceQoxa = kf2HkoTok(zace.map(( [ kanto, l6da, ka5ik, ksoko ] ) => kf2Tok(kanto, l6da, ka5ik, ksoko)),
      0o24, 0o14, HKOVESEFESTAF.huk, ( tafkaq, p6zukani ) => {
        const tokTanekVem2 = kf2TokTanek(zaceK2fe ? 0o3 : 0o7)(tafkaq, p6zukani);
        const sost2H6kuni = Math.abs(p6zukani - sost2P6zukani) / 0o14 * 0o100;
        if ( !zaceK2fe || sost2H6kuni > 0o1 ) return tokTanekVem2;
        const sost2Ruva = 0o1 - sost2H6kuni - Math.abs(Math.sin(tafkaq)) * 0o14/0o10;
        return kf2HkoTanek(sost2Ruva, sost2Ruva - 0o3/0o10);
      });
    qoxaOxemani.push(kf2FkohneFlakVem2(zaceQoxa, 0o0));
  });

  for ( const wuk2 of WUK2OXEMANI ) {
    const { sak, ksoko } = wuk2;
    const k2paL6da = kf2N2k(sak[0o0][0o0], sak[0o0][0o1]).y;
    const k3fL6da = kf2N2k(sak[0o0][0o0], sak[sak.length - 0o1][0o1] - 0o132).y;
    const kf2SakKanto = ( l6da: number ): number => {
      const xaqadi = Math.max(0o0, sak.findIndex(( [ , sakL6da ], sakK2fe ) =>
        sakK2fe === sak.length - 0o2 || ( l6da <= sakL6da && l6da >= sak[sakK2fe + 0o1][0o1] )));
      const [ kantoXaqadi, l6daXaqadi ] = sak[xaqadi], [ kantoP2sadi, l6daP2sadi ] = sak[xaqadi + 0o1];
      return THREE.MathUtils.lerp(kantoXaqadi, kantoP2sadi, ( l6da - l6daXaqadi ) / ( l6daP2sadi - l6daXaqadi ));
    };
    const hamaxema = Array.from({ length: wuk2.pata.length / 0o2 }, ( _, maxemaK2fe ) =>
      ( wuk2.pata[maxemaK2fe * 0o2][0o1] + wuk2.pata[maxemaK2fe * 0o2 + 0o1][0o1] ) / 0o2)
      .sort(( xaqadi, p2sadi ) => p2sadi - xaqadi);
    const [ cet2Kanto, cet2L6da ] = sak[sak.length - 0o1];
    const sakN2k = [ kf2Tok(sak[0o0][0o0], sak[0o0][0o1] + 0o2, 0o17, ksoko) ];
    for ( const maxemaL6da of hamaxema ) {
      sakN2k.push(kf2Tok(kf2SakKanto(maxemaL6da + 0o54), maxemaL6da + 0o54, 0o14, ksoko),
        kf2Tok(kf2SakKanto(maxemaL6da), maxemaL6da, 0o20, ksoko));
    }
    sakN2k.push(kf2Tok(cet2Kanto, cet2L6da, 0o14, ksoko));
    const sakQoxa = kf2HkoTok(sakN2k, hamaxema.length * 0o10 + 0o10, 0o14, HKOVESEFESTAF.homa,
      kf2TokTanek(hamaxema.length * 0o2 + 0o1));
    qoxaOxemani.push(kf2FkohneFlak(sakQoxa, k2paL6da, k3fL6da));

    // ⟨ ɭʃɜƽ ꞁȷ̀ᴜꞇ ʌ j͑ʃʞᴜ j͑ʃᴜ 📃 ⟩
    wuk2.pata.forEach(( [ , , pataKanto, pataL6da ], pataK2fe ) => {
      const maxemaK2fe = pataK2fe >> 0o1;
      const maxemaL6da = ( wuk2.pata[maxemaK2fe * 0o2][0o1] + wuk2.pata[maxemaK2fe * 0o2 + 0o1][0o1] ) / 0o2;
      const maxemaKanto = kf2SakKanto(maxemaL6da);
      const tafkaq = ( maxemaK2fe % 0o2 ? 0o1 : -0o1 ) * 0o36/0o100;
      const tafkaqKanto = Math.cos(tafkaq), tafkaqKsoko = Math.sin(tafkaq);
      const kf2TafkaqTok = ( kanto: number, l6da: number, ka5ik: number ): THREE.Vector4 =>
        kf2Tok(maxemaKanto + ( kanto - maxemaKanto ) * tafkaqKanto, l6da, ka5ik,
          ksoko + ( kanto - maxemaKanto ) * tafkaqKsoko);
      const [ kantoXaqadi, l6daXaqadi, kantoP2sadi, l6daP2sadi ] = wuk2.haqoxa[pataK2fe];
      const sahakani = Math.hypot(kantoP2sadi - kantoXaqadi, l6daP2sadi - l6daXaqadi);
      const kantoC2w2q = ( kantoP2sadi - kantoXaqadi ) / sahakani, l6daC2w2q = ( l6daP2sadi - l6daXaqadi ) / sahakani;
      const kf2SfasaTok = ( h6kuni: number, ka5ik: number ): THREE.Vector4 =>
        kf2TafkaqTok(pataKanto + kantoC2w2q * h6kuni, pataL6da + l6daC2w2q * h6kuni, ka5ik);

      const tokQoxa = kf2HkoTok([
        kf2TafkaqTok(maxemaKanto, maxemaL6da + 0o14, 0o13),
        kf2TafkaqTok(maxemaKanto + ( pataKanto - maxemaKanto ) * 0o5/0o10,
          maxemaL6da + ( pataL6da - maxemaL6da ) * 0o3/0o10, 0o14),
        kf2TafkaqTok(pataKanto, pataL6da, 0o20),
        kf2SfasaTok(0o14, 0o13), kf2SfasaTok(0o24, 0o6),
      ], 0o14, 0o12, HKOVESEFESTAF.homa, ( tokTafkaq, p6zukani ) => {
        const tapuVem2 = Math.sin(tokTafkaq) ** 0o2, sahakaniVem2 = ( ( p6zukani - 0o46/0o100 ) * 0o5 ) ** 0o2;
        return kf2HkoTanek(0o1 - tapuVem2 * 0o2 - sahakaniVem2, 0o1 - tapuVem2 * 0o10 - sahakaniVem2 * 0o6);
      });
      qoxaOxemani.push(kf2FkohneFlak(tokQoxa, k2paL6da, k3fL6da));

      const sfasaQoxa = kf2HkoTok([
        kf2SfasaTok(0o50, 0o17), kf2SfasaTok(0o50 + sahakani * 0o4/0o10, 0o21), kf2SfasaTok(0o50 + sahakani, 0o20),
      ], 0o10, 0o14, HKOVESEFESTAF.sfasa, sfasaTanek);
      qoxaOxemani.push(kf2FkohneFlak(sfasaQoxa, k2paL6da, k3fL6da));
    });
  }

  const qoxa = vepaqHkoPukaz(vakox2qB6Vecax2l(qoxaOxemani));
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
    h6kuni: FKOHNEH6KUNI, pal6K2pa: 0o1/0o10, pal6K3f: 0o3/0o10, jufuM2m2: 0o100/0o5, l6daK2rei: 0o40,
    kp6tafPal6: 0o400, kp6tafKa5ik: 0o300, s2tonaK6h6Ka5ik: 0o200, s2tonaPaqKa5ik: 0o200,
    tafkaqFlak: 0o51/0o1000, tk2ni,
  });
}
