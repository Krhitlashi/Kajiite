// ≺⧼ ſɭᴜ ɭl̀ɹ ⟅ 📃 ⧽≻

import * as THREE from "three";
import { vakox2qKefoHakek } from "../p6kpu/hakox2q.js";

export interface S2tani {
  group: THREE.Group;
  x: number;
  z: number;
  c2w2q: number;
  saxeC2w2q: number;
  vx: number;
  vz: number;
  seheni: number;
  s2loVem2: number;
  kozunuSefini: number;
  kozunuL6da: number;
  kozunuHal6da: number;
}

const KAJ2SAHAKANI = 0o4;
const KAJ2K2FANUPAL6 = 0o4000;
const KAJ2K2FANUK2FE = 0o1000;
const KAJ2K2FANUSOST2 = 0o2126;
const KAJ2TSASAL6DA = 0o2241;
const KAJ2KOZUK2FANUL6DA = 0o600;
const KAJ2K2FANUPAL6KANAQANIDOMA = 0o136 / 0o100;
const KAJ2PSAZL6DA = 0o2256;
const KAJ2C2H2K2FANUL6DA = 0o3000;
const KAJ2WEH2K2FANUN2K = [ 0o40, 0o3640 ];
const KAJ2C2H2SEFINIKANAQANIDOMA = 0o7 / 0o10;
const KAJ2C2H2L6DAKANAQANIDOMA = 0o4 / 0o10;
const KAJ2CEL2NUKA5IK = 0o21;
const KAJ2CEL2NUSEFINIP2SOMANI = 0o27;
const KAJ2CEL2NU12TANI = 0o14;

interface Kaj2Weh2Csara {
  soq: number;
  huna: number;
  kanto: number;
  t6f: number;
  cel2nu: number;
  ceje: number;
}

const KAJ2SATALA: Kaj2Weh2Csara = {
  soq: 0x188868,
  huna: 0x087858,
  kanto: 0x289878,
  t6f: 0x38a888,
  cel2nu: 0x006848,
  ceje: 0xd0d868,
};

const KAJ2KOZUNU: Kaj2Weh2Csara = {
  soq: 0xc8b890,
  huna: 0xa88858,
  kanto: 0xc8b890,
  t6f: 0x886840,
  cel2nu: 0x886840,
  ceje: 0x886840,
};

const KAJ2K2FANUP2SOMANIN2KOJ: number[][] = [
  [ 0o305, 0o1520, 0o1546, 0o750, 0o26 ], [ 0o315, 0o1504, 0o1570, 0o755, 0o36 ], [ 0o350, 0o1471, 0o1602, 0o1000, 0o52 ],
  [ 0o442, 0o1471, 0o1620, 0o1050, 0o76 ], [ 0o505, 0o1471, 0o1640, 0o1077, 0o110 ], [ 0o644, 0o1471, 0o1777, 0o1200, 0o154 ],
  [ 0o771, 0o1471, 0o2124, 0o1272, 0o211 ], [ 0o1104, 0o1471, 0o2203, 0o1355, 0o240 ], [ 0o1231, 0o1471, 0o2237, 0o1447, 0o266 ],
  [ 0o1471, 0o1471, 0o2245, 0o1624, 0o320 ], [ 0o1666, 0o1471, 0o2252, 0o1751, 0o334 ], [ 0o2044, 0o1471, 0o2256, 0o2064, 0o342 ],
  [ 0o2075, 0o1471, 0o2271, 0o2105, 0o343 ], [ 0o2114, 0o1471, 0o2316, 0o2117, 0o343 ], [ 0o2126, 0o1471, 0o2316, 0o2126, 0o343 ],
];

const KAJ2K2FANUN2KOJ: number[][] = [
  ...KAJ2K2FANUP2SOMANIN2KOJ,
  ...KAJ2K2FANUP2SOMANIN2KOJ.slice(0o0, -0o1).reverse().map(([ k2fanuSahakani, sozaL6da, psazL6da, kozuK2fanuSahakani, k2fanuSefini ]) =>
    [ 0o2 * KAJ2K2FANUSOST2 - k2fanuSahakani, sozaL6da, psazL6da, 0o2 * KAJ2K2FANUSOST2 - kozuK2fanuSahakani, k2fanuSefini ]),
];

const KAJ2SOQK2FANUN2KOJ: number[][] = [
  [ 0o1, 0o0 ], [ 0o76 / 0o100, 0o2 / 0o10 ], [ 0o72 / 0o100, 0o36 / 0o100 ], [ 0o62 / 0o100, 0o54 / 0o100 ],
  [ 0o46 / 0o100, 0o66 / 0o100 ], [ 0o24 / 0o100, 0o76 / 0o100 ], [ 0o0, 0o1 ],
];

const KAJ2C2H2KANTON2KOJ: number[][] = [
  [ 0o1, 0o0 ], [ 0o76 / 0o100, 0o2 / 0o10 ], [ 0o74 / 0o100, 0o4 / 0o10 ], [ 0o7 / 0o10, 0o64 / 0o100 ], [ 0o6 / 0o10, 0o1 ],
];

const KAJ2KOZUN2KOJ: number[][] = [
  [ 0o6 / 0o10, 0o1 ], [ 0o3 / 0o10, 0o1 ], [ 0o0, 0o1 ],
];

// ⟪ ſɭɹʞ ꞁȷ̀ᴜ }ʃw ⟅ 📃 ⟫

type Kaj2K2fanuN2k = [ number, number ];

function kf2Kaj2K2fanuPeqeniP2somani( p2somaniN2koj: Kaj2K2fanuN2k[] ): Kaj2K2fanuN2k[] {
  return [
    ...p2somaniN2koj,
    ...p2somaniN2koj.map(([ k2fanuSahakani, k2fanuL6da ]): Kaj2K2fanuN2k => [ 0o2 * KAJ2K2FANUSOST2 - k2fanuSahakani, k2fanuL6da ]).reverse(),
  ];
}

function kf2Kaj2K2fanuPeqeniCsara( sakkaweN2koj: Kaj2K2fanuN2k[] ): Kaj2K2fanuN2k[] {
  return sakkaweN2koj.map(([ k2fanuSahakani, k2fanuL6da ]): Kaj2K2fanuN2k => [ 0o2 * KAJ2K2FANUSOST2 - k2fanuSahakani, k2fanuL6da ]);
}

function k2fKaj2K2fanu( weh2Csara: Kaj2Weh2Csara ): THREE.DataTexture {
  const vop2 = new Uint8Array(KAJ2K2FANUPAL6 * KAJ2K2FANUPAL6 * 0o4);

  const k2fN2k = ( k2fanuSahakani: number, k2fanuL6da: number, weh2: number ): void => {
    vop2.set([ weh2 >> 0o20, ( weh2 >> 0o10 ) & 0o377, weh2 & 0o377, 0o377 ], ( k2fanuL6da * KAJ2K2FANUPAL6 + k2fanuSahakani ) * 0o4);
  };

  for ( let l6da = 0o0; l6da < KAJ2K2FANUPAL6; l6da++ ) {
    for ( let sahakani = 0o0; sahakani < KAJ2K2FANUPAL6; sahakani++ ) k2fN2k(sahakani, l6da, weh2Csara.soq);
  }

  const k2fC2h2 = ( weh2: number, qoxaN2koj: Kaj2K2fanuN2k[] ): void => {
    const l6daCsaraj: number[][] = Array.from({ length: KAJ2K2FANUPAL6 }, () => []);
    qoxaN2koj.forEach(( n2k52, n2kK2fe ) => {
      const n2kKsoz = qoxaN2koj[( n2kK2fe + 0o1 ) % qoxaN2koj.length];
      let sahakani52 = n2k52[0o0];
      let l6da52 = n2k52[0o1];
      let sahakaniKsoz = n2kKsoz[0o0];
      let l6daKsoz = n2kKsoz[0o1];
      if ( l6da52 > l6daKsoz ) {
        [ sahakani52, sahakaniKsoz ] = [ sahakaniKsoz, sahakani52 ];
        [ l6da52, l6daKsoz ] = [ l6daKsoz, l6da52 ];
      }
      const l6daNenllani = l6daKsoz - l6da52;
      for ( let l6da = l6da52; l6da < l6daKsoz; l6da++ ) {
        const sahakaniNllakani = sahakani52 * l6daNenllani + ( l6da - l6da52 ) * ( sahakaniKsoz - sahakani52 );
        l6daCsaraj[l6da].push(( sahakaniNllakani - ( sahakaniNllakani % l6daNenllani ) ) / l6daNenllani);
      }
    });
    l6daCsaraj.forEach(( sahakaniN2koj, l6da ) => {
      sahakaniN2koj.sort(( sahakaniSaxe, sahakaniKsoz ) => sahakaniSaxe - sahakaniKsoz);
      for ( let sahakaniK2fe = 0o0; sahakaniK2fe < sahakaniN2koj.length; sahakaniK2fe += 0o2 ) {
        for ( let sahakani = sahakaniN2koj[sahakaniK2fe]; sahakani <= sahakaniN2koj[sahakaniK2fe + 0o1]; sahakani++ ) {
          k2fN2k(sahakani, l6da, weh2);
        }
      }
    });
  };

  const k2fSakkawe = ( weh2: number, ka5ik: number, sakkaweN2koj: Kaj2K2fanuN2k[] ): void => {
    const ka5ikBagejex = ka5ik * ka5ik;
    for ( let sakkaweK2fe = 0o1; sakkaweK2fe < sakkaweN2koj.length; sakkaweK2fe++ ) {
      const [ sahakani52, l6da52 ] = sakkaweN2koj[sakkaweK2fe - 0o1];
      const [ sahakaniKsoz, l6daKsoz ] = sakkaweN2koj[sakkaweK2fe];
      const sahakaniNenllani = sahakaniKsoz - sahakani52;
      const l6daNenllani = l6daKsoz - l6da52;
      const h6kuniBagejex = sahakaniNenllani * sahakaniNenllani + l6daNenllani * l6daNenllani;
      for ( let l6da = Math.min(l6da52, l6daKsoz) - ka5ik; l6da <= Math.max(l6da52, l6daKsoz) + ka5ik; l6da++ ) {
        for ( let sahakani = Math.min(sahakani52, sahakaniKsoz) - ka5ik; sahakani <= Math.max(sahakani52, sahakaniKsoz) + ka5ik; sahakani++ ) {
          const sahakaniNenllaniN2k = sahakani - sahakani52;
          const l6daNenllaniN2k = l6da - l6da52;
          const n2kNllakani = sahakaniNenllaniN2k * sahakaniNenllani + l6daNenllaniN2k * l6daNenllani;
          const n2kC2h2 = n2kNllakani <= 0o0 ? sahakaniNenllaniN2k * sahakaniNenllaniN2k + l6daNenllaniN2k * l6daNenllaniN2k <= ka5ikBagejex
            : n2kNllakani >= h6kuniBagejex ? ( sahakaniNenllaniN2k - sahakaniNenllani ) ** 0o2 + ( l6daNenllaniN2k - l6daNenllani ) ** 0o2 <= ka5ikBagejex
            : ( sahakaniNenllaniN2k * l6daNenllani - l6daNenllaniN2k * sahakaniNenllani ) ** 0o2 <= ka5ikBagejex * h6kuniBagejex;
          if ( n2kC2h2 ) k2fN2k(sahakani, l6da, weh2);
        }
      }
    }
  };

  const k2fC2q = ( saxeSahakani: number, saxeL6da: number, sahakani3akak: number, l6da3akak: number,
    ka5ikP6sca: number, ka5ikC2h2: number ): void => {
    for ( let l6da = saxeL6da - ka5ikP6sca; l6da <= l6da3akak + ka5ikP6sca; l6da++ ) {
      for ( let sahakani = saxeSahakani - ka5ikP6sca; sahakani <= sahakani3akak + ka5ikP6sca; sahakani++ ) {
        const h6kuniBagejex = Math.max(saxeSahakani - sahakani, 0o0, sahakani - sahakani3akak) ** 0o2
          + Math.max(saxeL6da - l6da, 0o0, l6da - l6da3akak) ** 0o2;
        if ( h6kuniBagejex <= ka5ikP6sca * ka5ikP6sca && h6kuniBagejex > ka5ikC2h2 * ka5ikC2h2 ) {
          k2fN2k(sahakani, l6da, weh2Csara.ceje);
        }
      }
    }
  };

  k2fC2h2(weh2Csara.huna, kf2Kaj2K2fanuPeqeniP2somani([
    [ 0o2126, 0o457 ], [ 0o2006, 0o457 ], [ 0o1604, 0o467 ], [ 0o1414, 0o511 ], [ 0o1200, 0o564 ], [ 0o1157, 0o601 ],
    [ 0o1157, 0o617 ], [ 0o1200, 0o634 ], [ 0o1414, 0o667 ], [ 0o1604, 0o711 ], [ 0o2006, 0o721 ], [ 0o2126, 0o721 ],
  ]));
  k2fC2q(0o1633, 0o561, 0o1700, 0o615, 0o50, 0o13);
  k2fC2q(0o2115, 0o554, 0o2137, 0o626, 0o43, 0o6);
  k2fC2q(0o2354, 0o561, 0o2421, 0o615, 0o50, 0o13);
  const qot2xeSakkawe: Kaj2K2fanuN2k[] = [[ 0o1310, 0o604 ], [ 0o1422, 0o552 ], [ 0o1422, 0o636 ], [ 0o1310, 0o604 ]];
  k2fSakkawe(weh2Csara.ceje, 0o15, qot2xeSakkawe);
  k2fSakkawe(weh2Csara.ceje, 0o15, kf2Kaj2K2fanuPeqeniCsara(qot2xeSakkawe));

  k2fC2h2(weh2Csara.huna, kf2Kaj2K2fanuPeqeniP2somani([[ 0o2126, 0o1527 ], [ 0o536, 0o1527 ], [ 0o517, 0o1544 ], [ 0o656, 0o1623 ], [ 0o1224, 0o1645 ], [ 0o2126, 0o1645 ]]));
  k2fC2h2(weh2Csara.kanto, kf2Kaj2K2fanuPeqeniP2somani([
    [ 0o2126, 0o1702 ], [ 0o634, 0o1702 ], [ 0o634, 0o1710 ], [ 0o726, 0o2025 ], [ 0o1077, 0o2126 ], [ 0o1274, 0o2171 ],
    [ 0o2020, 0o2222 ], [ 0o2126, 0o2222 ],
  ]));
  k2fC2h2(weh2Csara.t6f, kf2Kaj2K2fanuPeqeniP2somani([[ 0o2126, 0o2020 ], [ 0o1240, 0o2020 ], [ 0o1240, 0o2035 ], [ 0o2006, 0o2061 ], [ 0o2126, 0o2061 ]]));
  k2fSakkawe(weh2Csara.ceje, 0o21, [
    [ 0o742, 0o1740 ], [ 0o3312, 0o1740 ], [ 0o3150, 0o2044 ], [ 0o3011, 0o2107 ], [ 0o2664, 0o2122 ], [ 0o2234, 0o2145 ],
    [ 0o2020, 0o2145 ], [ 0o1370, 0o2122 ], [ 0o1243, 0o2107 ], [ 0o1104, 0o2044 ], [ 0o742, 0o1740 ],
  ]);
  const sakkawe3akak: Kaj2K2fanuN2k[] = [[ 0o666, 0o1565 ], [ 0o1147, 0o1565 ], [ 0o1171, 0o1610 ]];
  const sakkaweKsoz: Kaj2K2fanuN2k[] = [[ 0o1327, 0o1602 ], [ 0o1347, 0o1562 ], [ 0o1572, 0o1562 ], [ 0o1612, 0o1602 ]];
  for ( const sakkawe of [ sakkawe3akak, kf2Kaj2K2fanuPeqeniCsara(sakkawe3akak), sakkaweKsoz, kf2Kaj2K2fanuPeqeniCsara(sakkaweKsoz) ] ) {
    k2fSakkawe(weh2Csara.ceje, 0o17, sakkawe);
  }
  k2fSakkawe(weh2Csara.ceje, 0o17, [[ 0o1773, 0o1570 ], [ 0o2007, 0o1560 ], [ 0o2245, 0o1560 ], [ 0o2261, 0o1570 ]]);
  for ( const [ sahakani, sozaL6da, psazL6da ] of [[ 0o1246, 0o1560, 0o1612 ], [ 0o1700, 0o1552, 0o1576 ]] ) {
    k2fSakkawe(weh2Csara.cel2nu, 0o21, [[ sahakani, sozaL6da ], [ sahakani, psazL6da ]]);
    k2fSakkawe(weh2Csara.cel2nu, 0o21, kf2Kaj2K2fanuPeqeniCsara([[ sahakani, sozaL6da ], [ sahakani, psazL6da ]]));
  }

  k2fC2h2(weh2Csara.huna, kf2Kaj2K2fanuPeqeniP2somani([[ 0o2126, 0o3024 ], [ 0o656, 0o3024 ], [ 0o613, 0o3054 ], [ 0o613, 0o3400 ], [ 0o2126, 0o3400 ]]));
  const kantoSakkawe3akak: Kaj2K2fanuN2k[] = [[ 0o1010, 0o3064 ], [ 0o1217, 0o3064 ], [ 0o1237, 0o3104 ]];
  const kantoSakkaweKsoz: Kaj2K2fanuN2k[] = [[ 0o1404, 0o3102 ], [ 0o1424, 0o3062 ], [ 0o1637, 0o3062 ], [ 0o1657, 0o3102 ]];
  for ( const sakkawe of [ kantoSakkawe3akak, kf2Kaj2K2fanuPeqeniCsara(kantoSakkawe3akak), kantoSakkaweKsoz, kf2Kaj2K2fanuPeqeniCsara(kantoSakkaweKsoz) ] ) {
    k2fSakkawe(weh2Csara.ceje, 0o13, sakkawe);
  }
  k2fSakkawe(weh2Csara.ceje, 0o13, [[ 0o2027, 0o3074 ], [ 0o2043, 0o3060 ], [ 0o2211, 0o3060 ], [ 0o2225, 0o3074 ]]);
  k2fSakkawe(weh2Csara.ceje, 0o13, [[ 0o1027, 0o3142 ], [ 0o1274, 0o3204 ], [ 0o2760, 0o3204 ], [ 0o3225, 0o3142 ]]);

  k2fC2h2(weh2Csara.cel2nu, [[ 0o0, 0o3600 ], [ 0o100, 0o3600 ], [ 0o100, 0o3700 ], [ 0o0, 0o3700 ]]);

  const k2fanu = new THREE.DataTexture(vop2, KAJ2K2FANUPAL6, KAJ2K2FANUPAL6);
  k2fanu.colorSpace = THREE.SRGBColorSpace;
  k2fanu.magFilter = THREE.LinearFilter;
  k2fanu.minFilter = THREE.LinearMipmapLinearFilter;
  k2fanu.generateMipmaps = true;
  k2fanu.anisotropy = 0o10;
  k2fanu.needsUpdate = true;
  return k2fanu;
}

// ⟪ ſɭᴜ ɭl̀ɹ ⟅ 📃 ⟫

type Kaj2N2kVop2 = [ sahakani: number, l6da: number, sefini: number, k2fanuSahakani: number, k2fanuL6da: number ];

function c2kKaj2N2kCsaraj( csaraj: Kaj2N2kVop2[][], pukek: THREE.Material ): THREE.Mesh {
  const sahakaniL6daSefiniCsara: THREE.Vector3[] = [];
  const k2fanuSahakaniL6daCsara: number[] = [];
  const k2feCsara: number[] = [];
  const porCsaraN2kK2fe = csaraj[0o0].length;
  csaraj.forEach(( csara, csaraK2fe ) => csara.forEach(([ sahakani, l6da, sefini, k2fanuSahakani, k2fanuL6da ], n2kK2fe ) => {
    sahakaniL6daSefiniCsara.push(new THREE.Vector3(
      ( sahakani - KAJ2K2FANUSOST2 ) / KAJ2K2FANUK2FE,
      ( KAJ2TSASAL6DA - l6da ) / KAJ2K2FANUK2FE,
      sefini / KAJ2K2FANUK2FE,
    ));
    k2fanuSahakaniL6daCsara.push(k2fanuSahakani / KAJ2K2FANUPAL6, k2fanuL6da / KAJ2K2FANUPAL6);
    if ( csaraK2fe && n2kK2fe ) {
      const n2kCsaraK2fe = csaraK2fe * porCsaraN2kK2fe + n2kK2fe;
      k2feCsara.push(n2kCsaraK2fe - porCsaraN2kK2fe - 0o1, n2kCsaraK2fe - 0o1, n2kCsaraK2fe - porCsaraN2kK2fe, n2kCsaraK2fe - porCsaraN2kK2fe, n2kCsaraK2fe - 0o1, n2kCsaraK2fe);
    }
  }));
  const qoxa = new THREE.BufferGeometry().setFromPoints(sahakaniL6daSefiniCsara);
  qoxa.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(k2fanuSahakaniL6daCsara), 0o2));
  qoxa.setIndex(k2feCsara);
  qoxa.computeVertexNormals();
  const soza = new THREE.Mesh(qoxa, pukek);
  soza.castShadow = true;
  soza.receiveShadow = true;
  return soza;
}

const KAJ2KEKAF2N2KOJ: number[][] = [
  [ 0o1, 0o0 ], [ 0o73 / 0o100, 0o3 / 0o10 ], [ 0o55 / 0o100, 0o55 / 0o100 ], [ 0o3 / 0o10, 0o73 / 0o100 ], [ 0o0, 0o1 ],
];
const KAJ2KEKAF2P2SOMANIN2KOJ: number[][] = KAJ2KEKAF2N2KOJ.slice(0o0, -0o1);
const KAJ2C2QN2KOJ: number[][] = [
  ...KAJ2KEKAF2P2SOMANIN2KOJ,
  ...KAJ2KEKAF2P2SOMANIN2KOJ.map(([ kekaf2SahakaniKanaqanidoma, kekaf2L6daKanaqanidoma ]) => [ -kekaf2L6daKanaqanidoma, kekaf2SahakaniKanaqanidoma ]),
  ...KAJ2KEKAF2P2SOMANIN2KOJ.map(([ kekaf2SahakaniKanaqanidoma, kekaf2L6daKanaqanidoma ]) => [ -kekaf2SahakaniKanaqanidoma, -kekaf2L6daKanaqanidoma ]),
  ...KAJ2KEKAF2P2SOMANIN2KOJ.map(([ kekaf2SahakaniKanaqanidoma, kekaf2L6daKanaqanidoma ]) => [ kekaf2L6daKanaqanidoma, -kekaf2SahakaniKanaqanidoma ]),
];

// ⟨ ſɟɹ ֭ſɭɹ ⟅ 📃 ⟩

function kf2Kaj2Cel2nuSoza( cel2nuK2fanuSahakani: number, kozuL6da: number, sozaL6da: number, pukek: THREE.Material ): THREE.Mesh {
  const cel2nuSakp6scasaiN2koj: number[][] = [
    [ KAJ2CEL2NUKA5IK, kozuL6da ],
    ...KAJ2KEKAF2N2KOJ.map(([ kekaf2SahakaniKanaqanidoma, kekaf2L6daKanaqanidoma ]) =>
      [ KAJ2CEL2NU12TANI * ( 0o1 - kekaf2L6daKanaqanidoma ), kozuL6da - KAJ2CEL2NU12TANI * ( 0o1 - kekaf2SahakaniKanaqanidoma ) ]),
    ...KAJ2KEKAF2N2KOJ.map(([ kekaf2SahakaniKanaqanidoma, kekaf2L6daKanaqanidoma ]) =>
      [ KAJ2CEL2NU12TANI * ( 0o1 - kekaf2SahakaniKanaqanidoma ), sozaL6da + KAJ2CEL2NU12TANI * ( 0o1 - kekaf2L6daKanaqanidoma ) ]),
    [ KAJ2CEL2NUKA5IK, sozaL6da ],
  ];
  const cel2nuCsaraN2koj = cel2nuSakp6scasaiN2koj.map(([ h6kuni12tani, l6da ]) => {
    const ka5ik = KAJ2CEL2NUKA5IK - h6kuni12tani;
    const kf2Cel2nuN2k = ([ kekaf2SahakaniKanaqanidoma, kekaf2L6daKanaqanidoma ]: number[], kantoK2fe: number): Kaj2N2kVop2 => [
      KAJ2K2FANUSOST2 + ( cel2nuK2fanuSahakani - KAJ2K2FANUSOST2 + kekaf2SahakaniKanaqanidoma * ka5ik ) * KAJ2K2FANUPAL6KANAQANIDOMA,
      l6da,
      ( kantoK2fe * KAJ2CEL2NUSEFINIP2SOMANI + kekaf2L6daKanaqanidoma * ka5ik ) * KAJ2K2FANUPAL6KANAQANIDOMA,
      KAJ2WEH2K2FANUN2K[0o0],
      KAJ2WEH2K2FANUN2K[0o1],
    ];
    const n2k12keCsara = KAJ2C2QN2KOJ.slice(0o0, 0o11).map(( kekaf2N2k ) => kf2Cel2nuN2k(kekaf2N2k, 0o1));
    const n2kH6kuniCsara = [...KAJ2C2QN2KOJ.slice(0o10), KAJ2C2QN2KOJ[0o0]]
      .map(( kekaf2N2k ) => kf2Cel2nuN2k(kekaf2N2k, -0o1));
    return [ ...n2k12keCsara, ...n2kH6kuniCsara, n2k12keCsara[0o0] ];
  });
  return c2kKaj2N2kCsaraj(cel2nuCsaraN2koj, pukek);
}

// ⟨ ſןw ſɭɔƽ ⟅ 📃 ⟩

const kaj2PukekVepabok = new Map<"kozunu" | "satala", THREE.MeshStandardMaterial>();

function vefalKaj2Pukek( haxe: "kozunu" | "satala" ): THREE.MeshStandardMaterial {
  let pukek = kaj2PukekVepabok.get(haxe);
  if ( !pukek ) {
    pukek = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: k2fKaj2K2fanu(haxe === "satala" ? KAJ2SATALA : KAJ2KOZUNU),
      side: THREE.DoubleSide,
      roughness: 0o7 / 0o10,
      metalness: 0o1 / 0o20,
    });
    kaj2PukekVepabok.set(haxe, pukek);
  }
  return pukek;
}

function tlunakKaj2Objekton( group: THREE.Group, haxe: "kozunu" | "satala" ): void {
  const pukek = vefalKaj2Pukek(haxe);
  const kaj2 = new THREE.Group();
  const kaj2K2fanuSahakani = ( KAJ2K2FANUN2KOJ[KAJ2K2FANUN2KOJ.length - 0o1][0o0] - KAJ2K2FANUN2KOJ[0o0][0o0] ) / KAJ2K2FANUK2FE;
  kaj2.rotation.y = Math.PI / 0o2;
  kaj2.scale.setScalar(KAJ2SAHAKANI / kaj2K2fanuSahakani);

  const kf2KozuL6da = ( sozaL6da: number, psazL6da: number ): number =>
    sozaL6da + ( Math.min(psazL6da, KAJ2PSAZL6DA) - sozaL6da ) * KAJ2C2H2L6DAKANAQANIDOMA;

  for ( const kantoK2fe of [ -0o1, 0o1 ] ) {
    const soqCsaraj: Kaj2N2kVop2[][] = KAJ2K2FANUN2KOJ.map(([ k2fanuSahakani, sozaL6da, psazL6da, , k2fanuSefini ]) =>
      KAJ2SOQK2FANUN2KOJ.map(([ sahakaniKanaqanidoma, l6daKanaqanidoma ], sakp6scasaiK2fe): Kaj2N2kVop2 => {
        const psazL6da3akak = sakp6scasaiK2fe === KAJ2SOQK2FANUN2KOJ.length - 0o1 ? psazL6da : Math.min(psazL6da, KAJ2PSAZL6DA);
        const l6da = sozaL6da + ( psazL6da3akak - sozaL6da ) * l6daKanaqanidoma;
        return [ k2fanuSahakani, l6da, kantoK2fe * ( k2fanuSefini / 0o2 ) * KAJ2K2FANUPAL6KANAQANIDOMA * sahakaniKanaqanidoma, k2fanuSahakani, l6da ];
      }));

    const c2h2KantoCsaraj: Kaj2N2kVop2[][] = KAJ2K2FANUN2KOJ.map(([ k2fanuSahakani, sozaL6da, psazL6da, , k2fanuSefini ]) =>
      KAJ2C2H2KANTON2KOJ.map(([ sahakaniKanaqanidoma, l6daKanaqanidoma ]): Kaj2N2kVop2 => {
        const l6da = sozaL6da + ( kf2KozuL6da(sozaL6da, psazL6da) - sozaL6da ) * l6daKanaqanidoma;
        const sefini = kantoK2fe * ( k2fanuSefini / 0o2 ) * KAJ2C2H2SEFINIKANAQANIDOMA * sahakaniKanaqanidoma * KAJ2K2FANUPAL6KANAQANIDOMA;
        return [ k2fanuSahakani, l6da, sefini, k2fanuSahakani, KAJ2C2H2K2FANUL6DA + ( l6da - sozaL6da ) ];
      }));

    const kozuCsaraj: Kaj2N2kVop2[][] = KAJ2K2FANUN2KOJ.map(([ k2fanuSahakani, sozaL6da, psazL6da, kozuK2fanuSahakani, k2fanuSefini ]) =>
      KAJ2KOZUN2KOJ.map(([ sahakaniKanaqanidoma ]): Kaj2N2kVop2 => {
        const sefiniNenllani = kantoK2fe * ( k2fanuSefini / 0o2 ) * KAJ2C2H2SEFINIKANAQANIDOMA * sahakaniKanaqanidoma;
        return [ k2fanuSahakani, kf2KozuL6da(sozaL6da, psazL6da), sefiniNenllani * KAJ2K2FANUPAL6KANAQANIDOMA, kozuK2fanuSahakani, KAJ2KOZUK2FANUL6DA + sefiniNenllani ];
      }));

    const sozaCsaraj: Kaj2N2kVop2[][] = KAJ2K2FANUN2KOJ.map(([ k2fanuSahakani, sozaL6da, , , k2fanuSefini ]) =>
      [ 0o1, KAJ2C2H2SEFINIKANAQANIDOMA ].map(( sahakaniKanaqanidoma ): Kaj2N2kVop2 =>
        [ k2fanuSahakani, sozaL6da, kantoK2fe * ( k2fanuSefini / 0o2 ) * sahakaniKanaqanidoma * KAJ2K2FANUPAL6KANAQANIDOMA, k2fanuSahakani, KAJ2C2H2K2FANUL6DA ]));

    for ( const csara of [ soqCsaraj, c2h2KantoCsaraj, kozuCsaraj, sozaCsaraj ] ) kaj2.add(c2kKaj2N2kCsaraj(csara, pukek));
  }

  for ( const cel2nuK2fanuSahakani of [ 0o1515, 0o2007, 0o2245, 0o2537 ] ) {
    kaj2.add(kf2Kaj2Cel2nuSoza(cel2nuK2fanuSahakani, kf2KozuL6da(0o1471, KAJ2PSAZL6DA), 0o1642, pukek));
  }

  for ( const [ k2fanuSahakani12tani, sozaL6da12tani, psazL6da12tani, , k2fanuSefini12tani ] of
    [ KAJ2K2FANUN2KOJ[0o0], KAJ2K2FANUN2KOJ[KAJ2K2FANUN2KOJ.length - 0o1] ] ) {
    const csara12tani: Kaj2N2kVop2[][] = [ -0o1, 0o1 ].map(( kantoK2fe ) =>
      KAJ2SOQK2FANUN2KOJ.map(([ sahakaniKanaqanidoma, l6daKanaqanidoma ]): Kaj2N2kVop2 => {
        const l6da = sozaL6da12tani + ( psazL6da12tani - sozaL6da12tani ) * l6daKanaqanidoma;
        return [ k2fanuSahakani12tani, l6da, kantoK2fe * ( k2fanuSefini12tani / 0o2 ) * KAJ2K2FANUPAL6KANAQANIDOMA * sahakaniKanaqanidoma, k2fanuSahakani12tani, l6da ];
      }));
    kaj2.add(c2kKaj2N2kCsaraj(csara12tani, pukek));
  }

  group.add(kaj2);

  if ( haxe === "kozunu" ) {
    const kfezSahakaniQoxa = new THREE.CylinderGeometry(0o1 / 0o100, 0o1 / 0o100, 0o14 / 0o10, 0o6);
    kfezSahakaniQoxa.rotateX(Math.PI / 0o2);
    const kfezL6daQoxa = new THREE.BoxGeometry(0o5 / 0o40, 0o1 / 0o100, 0o27 / 0o100);
    kfezL6daQoxa.translate(0o0, 0o0, -0o33 / 0o40);

    const kfezQoxa = vakox2qKefoHakek([ kfezSahakaniQoxa, kfezL6daQoxa ]);
    const kfez = new THREE.Mesh(kfezQoxa,
      new THREE.MeshStandardMaterial({ color: 0x785838, roughness: 0o63 / 0o100, flatShading: true }));
    kfez.rotation.set(0o2 / 0o100, 0o14 / 0o100, 0o3 / 0o100);
    kfez.position.set(0o4 / 0o100, 0o44 / 0o100, 0o1 / 0o10);
    kfez.scale.setScalar(0o53 / 0o100);
    group.add(kfez);
  }
}

export function kf2S2tani( qena: THREE.Scene,
  pukazSefini: number,
  pukazL6da: number,
  c2w2q: number,
  pukek: THREE.MeshStandardMaterial,
  kozunuHal6da: number = 0o0,
  haxe: "kozunu" | "satala" = "kozunu",
): S2tani {
  const group = new THREE.Group();
  tlunakKaj2Objekton(group, haxe);
  qena.add(group);

  return {
    group,
    x: pukazSefini, z: pukazL6da, c2w2q,
    saxeC2w2q: Math.random() * 0o311 / 0o40,
    vx: 0o0, vz: 0o0,
    seheni: 0o0, s2loVem2: 0o0,
    kozunuSefini: NaN, kozunuL6da: NaN,
    kozunuHal6da,
  };
}

export function animaciiS2tani( s2taniKek: S2tani, ce3e: number, c2h2Kaj2: boolean ): void {
  const b6kaVem2 = Math.sin(ce3e * 0o63 / 0o100 + s2taniKek.saxeC2w2q) * 0o1 / 0o40;
  s2taniKek.group.position.set(s2taniKek.x, s2taniKek.kozunuHal6da - 0o2 / 0o10 + b6kaVem2, s2taniKek.z);
  s2taniKek.group.rotation.y = s2taniKek.c2w2q;
  s2taniKek.group.rotation.z = Math.sin(ce3e * 0o47 / 0o100 + s2taniKek.saxeC2w2q) * 0o3 / 0o100
    + ( s2taniKek.s2loVem2 || 0o0 );

  const vem2K2fe = Math.hypot(s2taniKek.vx, s2taniKek.vz);
  const s2saboVem2 = Math.sin(ce3e * 0o77 / 0o100 + s2taniKek.saxeC2w2q * 0o123 / 0o100) * 0o1 / 0o40;
  s2taniKek.group.rotation.x = s2saboVem2 - ( c2h2Kaj2 ? Math.min(vem2K2fe, 0o263 / 0o100) * 0o274 / 0o10000 : 0o0 );
}

export function tlunakKfezVem2Kaj2( s2taniKek: S2tani,
  ce3eNenllani: number,
  c2w2qSefini: number,
  c2w2qL6da: number,
  kantoC2w2qSefini: number,
  kantoC2w2qL6da: number,
  kfezVem2Sefini: number,
  kfezVem2L6da: number,
): void {
  s2taniKek.vx += ( c2w2qSefini * kfezVem2L6da + kantoC2w2qSefini * kfezVem2Sefini ) * 0o142 / 0o100 * ce3eNenllani;
  s2taniKek.vz += ( c2w2qL6da * kfezVem2L6da + kantoC2w2qL6da * kfezVem2Sefini ) * 0o142 / 0o100 * ce3eNenllani;

  const muqVem2 = Math.max(0o0, 0o1 - 0o55 / 0o100 * ce3eNenllani);
  s2taniKek.vx *= muqVem2;
  s2taniKek.vz *= muqVem2;
}
