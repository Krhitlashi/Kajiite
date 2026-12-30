// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ɭl̀ɜ ı],ᴜ̭ɔ 📃 ⧽≻

import * as THREE from "three";
import { hunanuWeh2 } from "../haweh2.js";
import { kf2Qa5esc2Tahaq } from "./pukek.js";

export const JOSCEWEH2 = {
  ceq: 0x987868,
  ceqHuna: 0x886858,
  ceqT6f: 0xa88878,
  gepa: 0xb0a898,
  gepaK2fe: 0xc0b8a8,
  gepaT6f: 0xd0c8b8,
  t2banu: 0x000000,
};

// ⟨ ɭʃᴜ ֭ſɭᴜȝ ʌ ſɭᴜc̗ ɭʃɜ 📃 ⟩
export const JOSCETAHAQ = { kanto: 0o750, l6da: 0o610, sefini: 0o2000, l6daVem2: 0o1000, cepuL6da: 0o54 };
const P6ZUKANI = 0o2;
const SIRAQVEPAT6NI = 0o2;
const CEQTANEK = [ 0o6, 0o30 ];

export function kf2JosceQan2k( kanto: number, l6da: number, gepa: boolean ): [ number, number ] {
  return [ ( kanto - JOSCETAHAQ.kanto ) / JOSCETAHAQ.sefini,
    0o1 - ( l6da - JOSCETAHAQ.l6da + ( gepa ? JOSCETAHAQ.l6daVem2 : 0o0 ) ) / ( JOSCETAHAQ.l6daVem2 * 0o2 ) ];
}

// ⟨ ſ͔ɭɔ ſןᴜ j͑ʃᴜꞇ ʌ ɭʃᴜ }ʃɔƽ 📃 ⟩
const GEPAK2FE: readonly number[][] = [
  [ 0o1243, 0o1206, 0o1234, 0o1202, 0o1233, 0o1171, 0o1237, 0o1161, 0o1255, 0o1142, 0o1301, 0o1123, 0o1314, 0o1116, 0o1327, 0o1115, 0o1336, 0o1120, 0o1340, 0o1127, 0o1325, 0o1152 ],
  [ 0o1363, 0o1141, 0o1356, 0o1140, 0o1353, 0o1134, 0o1357, 0o1120, 0o1356, 0o1105, 0o1341, 0o1077, 0o1340, 0o1073, 0o1342, 0o1066, 0o1352, 0o1060, 0o1406, 0o1046, 0o1434, 0o1041, 0o1445, 0o1042, 0o1450, 0o1046, 0o1450, 0o1057, 0o1433, 0o1106, 0o1421, 0o1120 ],
  [ 0o1464, 0o1114, 0o1455, 0o1114, 0o1452, 0o1106, 0o1465, 0o1055, 0o1462, 0o1033, 0o1464, 0o1025, 0o1505, 0o1014, 0o1545, 0o1003, 0o1567, 0o1004, 0o1600, 0o1012, 0o1602, 0o1017, 0o1601, 0o1024, 0o1562, 0o1045, 0o1517, 0o1077 ],
  [ 0o1620, 0o1104, 0o1565, 0o1104, 0o1555, 0o1101, 0o1552, 0o1074, 0o1553, 0o1070, 0o1570, 0o1055, 0o1611, 0o1033, 0o1613, 0o1016, 0o1607, 0o1000, 0o1612, 0o773, 0o1632, 0o770, 0o1701, 0o772, 0o1724, 0o1001, 0o1735, 0o1010, 0o1736, 0o1021, 0o1733, 0o1030, 0o1676, 0o1060, 0o1643, 0o1102 ],
  [ 0o1635, 0o1355, 0o1630, 0o1355, 0o1625, 0o1351, 0o1624, 0o1322, 0o1614, 0o1266, 0o1617, 0o1257, 0o1626, 0o1252, 0o1637, 0o1257, 0o1644, 0o1270, 0o1642, 0o1346 ],
  [ 0o1764, 0o1111, 0o1707, 0o1110, 0o1702, 0o1106, 0o1677, 0o1101, 0o1704, 0o1071, 0o1743, 0o1043, 0o1756, 0o1027, 0o1763, 0o1014, 0o1751, 0o776, 0o1754, 0o767, 0o1772, 0o765, 0o2027, 0o767, 0o2064, 0o777, 0o2102, 0o1010, 0o2106, 0o1022, 0o2077, 0o1036, 0o2023, 0o1074 ],
  [ 0o2022, 0o1350, 0o2015, 0o1347, 0o2012, 0o1342, 0o2012, 0o1303, 0o2007, 0o1264, 0o2014, 0o1254, 0o2023, 0o1250, 0o2035, 0o1260, 0o2040, 0o1266, 0o2032, 0o1315, 0o2027, 0o1342 ],
  [ 0o2045, 0o1112, 0o2040, 0o1112, 0o2034, 0o1106, 0o2037, 0o1076, 0o2114, 0o1044, 0o2131, 0o1030, 0o2132, 0o1022, 0o2120, 0o1000, 0o2125, 0o772, 0o2156, 0o771, 0o2213, 0o777, 0o2231, 0o1007, 0o2240, 0o1022, 0o2240, 0o1031, 0o2231, 0o1043, 0o2172, 0o1072, 0o2150, 0o1104, 0o2140, 0o1106, 0o2131, 0o1105 ],
  [ 0o2223, 0o1341, 0o2216, 0o1340, 0o2213, 0o1333, 0o2216, 0o1275, 0o2214, 0o1252, 0o2224, 0o1237, 0o2233, 0o1235, 0o2244, 0o1246, 0o2246, 0o1254, 0o2236, 0o1277, 0o2230, 0o1334 ],
  [ 0o2225, 0o1102, 0o2215, 0o1100, 0o2213, 0o1071, 0o2243, 0o1047, 0o2250, 0o1032, 0o2246, 0o1013, 0o2232, 0o777, 0o2237, 0o770, 0o2263, 0o767, 0o2335, 0o776, 0o2350, 0o1003, 0o2360, 0o1013, 0o2361, 0o1021, 0o2356, 0o1030, 0o2315, 0o1057, 0o2260, 0o1074 ],
  [ 0o2365, 0o1052, 0o2357, 0o1050, 0o2355, 0o1044, 0o2371, 0o1020, 0o2371, 0o1007, 0o2360, 0o776, 0o2363, 0o770, 0o2453, 0o754, 0o2466, 0o754, 0o2475, 0o760, 0o2477, 0o772, 0o2471, 0o1001, 0o2414, 0o1040 ],
];
const GEPAT6F: readonly number[][] = [
  [ 0o1263, 0o1170, 0o1256, 0o1170, 0o1253, 0o1164, 0o1253, 0o1157, 0o1261, 0o1151, 0o1306, 0o1133, 0o1321, 0o1135, 0o1322, 0o1143, 0o1317, 0o1147 ],
  [ 0o1400, 0o1125, 0o1372, 0o1125, 0o1367, 0o1120, 0o1372, 0o1073, 0o1377, 0o1067, 0o1417, 0o1062, 0o1430, 0o1063, 0o1433, 0o1071, 0o1431, 0o1100, 0o1423, 0o1107 ],
  [ 0o1501, 0o1102, 0o1473, 0o1101, 0o1470, 0o1073, 0o1505, 0o1034, 0o1541, 0o1022, 0o1555, 0o1025, 0o1556, 0o1034, 0o1550, 0o1044, 0o1526, 0o1064 ],
  [ 0o1621, 0o1075, 0o1604, 0o1075, 0o1600, 0o1071, 0o1600, 0o1064, 0o1623, 0o1033, 0o1631, 0o1012, 0o1643, 0o1006, 0o1657, 0o1006, 0o1707, 0o1020, 0o1711, 0o1025, 0o1710, 0o1033, 0o1676, 0o1047, 0o1645, 0o1070 ],
  [ 0o1634, 0o1314, 0o1625, 0o1312, 0o1622, 0o1273, 0o1623, 0o1266, 0o1630, 0o1263, 0o1636, 0o1266, 0o1642, 0o1302, 0o1641, 0o1310 ],
  [ 0o1745, 0o1101, 0o1735, 0o1077, 0o1734, 0o1067, 0o1766, 0o1037, 0o2002, 0o1007, 0o2013, 0o1004, 0o2026, 0o1005, 0o2042, 0o1011, 0o2055, 0o1020, 0o2056, 0o1030, 0o2053, 0o1037, 0o2017, 0o1065, 0o1770, 0o1076 ],
  [ 0o2026, 0o1311, 0o2020, 0o1310, 0o2014, 0o1275, 0o2014, 0o1264, 0o2021, 0o1260, 0o2027, 0o1263, 0o2032, 0o1275, 0o2033, 0o1304 ],
  [ 0o2117, 0o1076, 0o2107, 0o1074, 0o2105, 0o1065, 0o2127, 0o1051, 0o2135, 0o1042, 0o2141, 0o1030, 0o2142, 0o1014, 0o2145, 0o1010, 0o2171, 0o1011, 0o2211, 0o1016, 0o2215, 0o1025, 0o2215, 0o1034, 0o2200, 0o1053, 0o2157, 0o1066 ],
  [ 0o2232, 0o1274, 0o2224, 0o1273, 0o2222, 0o1265, 0o2224, 0o1251, 0o2232, 0o1246, 0o2237, 0o1251, 0o2240, 0o1257, 0o2237, 0o1270 ],
  [ 0o2266, 0o1064, 0o2260, 0o1064, 0o2254, 0o1056, 0o2263, 0o1037, 0o2264, 0o1014, 0o2266, 0o1007, 0o2274, 0o1006, 0o2332, 0o1014, 0o2337, 0o1017, 0o2341, 0o1026, 0o2334, 0o1036, 0o2316, 0o1051 ],
  [ 0o2414, 0o1032, 0o2406, 0o1032, 0o2402, 0o1024, 0o2410, 0o1000, 0o2441, 0o771, 0o2450, 0o773, 0o2453, 0o1001, 0o2450, 0o1010 ],
];

// ⟨ ſɟɔ ſןw j͑ʃᴜꞇ ʌ ſ͔ɭɔ ſןᴜ 📃 ⟩
const GEPACEPU = [ [ 0o1262, 0o1116 ], [ 0o1341, 0o1054 ], [ 0o1454, 0o1012 ], [ 0o1575, 0o760 ], [ 0o1726, 0o751 ], [ 0o2067, 0o754 ], [ 0o2227, 0o756 ], [ 0o2356, 0o753 ], [ 0o2501, 0o732 ] ];

// ⟨ ı],ᴜ ֭ſɭᴜ ʌ ſןw ſɭᴜƴ 📃 ⟩
function kf2XahaK6h6( n2kOxemani: readonly number[] ): Path2D {
  const k6h6 = new Path2D(), vem2 = n2kOxemani.length;
  k6h6.moveTo(( n2kOxemani[vem2 - 0o2] + n2kOxemani[0o0] ) / 0o2, ( n2kOxemani[vem2 - 0o1] + n2kOxemani[0o1] ) / 0o2);
  for ( let kekK2fe = 0o0; kekK2fe < vem2; kekK2fe += 0o2 ) {
    const kanto = n2kOxemani[kekK2fe], l6da = n2kOxemani[kekK2fe + 0o1];
    k6h6.quadraticCurveTo(kanto, l6da,
      ( kanto + n2kOxemani[( kekK2fe + 0o2 ) % vem2] ) / 0o2, ( l6da + n2kOxemani[( kekK2fe + 0o3 ) % vem2] ) / 0o2);
  }
  k6h6.closePath();
  return k6h6;
}

// ⟨ ſɟɔȝ ʌ ɭʃᴜ }ʃɔƽ 📃 ⟩
function k2fCeq( kumukalasai: CanvasRenderingContext2D, c2h2Ruva: ( kanto: number, l6da: number ) => number ): void {
  const sefini = JOSCETAHAQ.sefini * P6ZUKANI, l6daVem2 = JOSCETAHAQ.l6daVem2 * P6ZUKANI;
  const siraqSefini = JOSCETAHAQ.sefini / SIRAQVEPAT6NI + 0o2, siraqL6da = JOSCETAHAQ.l6daVem2 / SIRAQVEPAT6NI + 0o2;
  const c2h2Vop2 = new Float32Array(siraqSefini * siraqL6da);
  for ( let l6daK2fe = 0o0; l6daK2fe < siraqL6da; l6daK2fe++ ) {
    for ( let kantoK2fe = 0o0; kantoK2fe < siraqSefini; kantoK2fe++ ) {
      c2h2Vop2[l6daK2fe * siraqSefini + kantoK2fe] = c2h2Ruva(JOSCETAHAQ.kanto + kantoK2fe * SIRAQVEPAT6NI,
        JOSCETAHAQ.l6da + l6daK2fe * SIRAQVEPAT6NI);
    }
  }
  const tahaq = kumukalasai.createImageData(sefini, l6daVem2);
  const vepat6ni = P6ZUKANI * SIRAQVEPAT6NI;
  const haweh2 = [ JOSCEWEH2.ceqHuna, JOSCEWEH2.ceq, JOSCEWEH2.ceqT6f ];
  for ( let l6daN2k = 0o0; l6daN2k < l6daVem2; l6daN2k++ ) {
    const l6daK2fe = Math.floor(l6daN2k / vepat6ni), l6daKufu = l6daN2k / vepat6ni - l6daK2fe;
    for ( let kantoN2k = 0o0; kantoN2k < sefini; kantoN2k++ ) {
      const kantoK2fe = Math.floor(kantoN2k / vepat6ni), kantoKufu = kantoN2k / vepat6ni - kantoK2fe;
      const vecax2lani = l6daK2fe * siraqSefini + kantoK2fe;
      const soza = c2h2Vop2[vecax2lani] * ( 0o1 - kantoKufu ) + c2h2Vop2[vecax2lani + 0o1] * kantoKufu;
      const kozu = c2h2Vop2[vecax2lani + siraqSefini] * ( 0o1 - kantoKufu ) + c2h2Vop2[vecax2lani + siraqSefini + 0o1] * kantoKufu;
      const c2h2Vem2 = soza + ( kozu - soza ) * l6daKufu;
      const weh2 = haweh2[CEQTANEK.filter(tanekC2h2 => c2h2Vem2 > tanekC2h2).length];
      const n2kK2fe = ( l6daN2k * sefini + kantoN2k ) * 0o4;
      tahaq.data[n2kK2fe] = weh2 >> 0o20;
      tahaq.data[n2kK2fe + 0o1] = weh2 >> 0o10 & 0xff;
      tahaq.data[n2kK2fe + 0o2] = weh2 & 0xff;
      tahaq.data[n2kK2fe + 0o3] = 0xff;
    }
  }
  kumukalasai.putImageData(tahaq, 0o0, 0o0);
}

function kf2Weh2( weh2: number ): string {
  return "#" + hunanuWeh2(weh2, 0o0).toString(0o20).padStart(0o6, "0");
}

let josceCac2sexVop2: THREE.CanvasTexture | undefined;
export function kf2JosceCac2sex( c2h2Ruva: ( kanto: number, l6da: number ) => number,
  haxetKa5ik: readonly ( readonly [ number, number ] )[], hac2q: readonly ( readonly number[] )[] ): THREE.CanvasTexture {
  if ( josceCac2sexVop2 ) return josceCac2sexVop2;
  const { sefini, l6daVem2 } = JOSCETAHAQ;
  josceCac2sexVop2 = kf2Qa5esc2Tahaq(sefini * P6ZUKANI, l6daVem2 * 0o2 * P6ZUKANI, ( kumukalasai ) => {
    k2fCeq(kumukalasai, c2h2Ruva);
    kumukalasai.scale(P6ZUKANI, P6ZUKANI);
    kumukalasai.translate(-JOSCETAHAQ.kanto, -JOSCETAHAQ.l6da);
    kumukalasai.lineCap = kumukalasai.lineJoin = "round";

    // ⟨ ſɟɹȝ 📃 ⟩
    kumukalasai.strokeStyle = kf2Weh2(JOSCEWEH2.ceqT6f);
    kumukalasai.lineWidth = 0o14;
    for ( const [ saxeniKanto, saxeniL6da, sost2Kanto, sost2L6da, tlakakKanto, tlakakL6da ] of hac2q ) {
      kumukalasai.beginPath();
      kumukalasai.moveTo(saxeniKanto, saxeniL6da);
      kumukalasai.quadraticCurveTo(sost2Kanto, sost2L6da, tlakakKanto, tlakakL6da);
      kumukalasai.stroke();
    }

    // ⟨ ſ̀ȷᴜ ſɭᴜƽ 📃 ⟩
    for ( const [ weh2, ka5ik ] of [ [ JOSCEWEH2.ceq, 0o16 ], [ JOSCEWEH2.ceqT6f, 0o11 ] ] ) {
      kumukalasai.fillStyle = kf2Weh2(weh2);
      for ( const [ kanto, l6da ] of haxetKa5ik ) {
        kumukalasai.beginPath();
        kumukalasai.arc(kanto, l6da, ka5ik, 0o0, Math.PI * 0o2);
        kumukalasai.fill();
      }
    }

    // ⟨ ſ͔ɭɔ ſןᴜ 📃 ⟩
    kumukalasai.translate(0o0, l6daVem2);
    kumukalasai.fillStyle = kf2Weh2(JOSCEWEH2.gepa);
    kumukalasai.fillRect(JOSCETAHAQ.kanto, JOSCETAHAQ.l6da, sefini, l6daVem2);
    for ( const [ hak6h6, weh2 ] of [ [ GEPAK2FE, JOSCEWEH2.gepaK2fe ], [ GEPAT6F, JOSCEWEH2.gepaT6f ] ] as const ) {
      kumukalasai.fillStyle = kf2Weh2(weh2);
      for ( const n2kOxemani of hak6h6 ) kumukalasai.fill(kf2XahaK6h6(n2kOxemani));
    }

    for ( const [ weh2, tapuKa5ik, cepuKa5ik ] of [ [ JOSCEWEH2.gepaK2fe, 0o37, 0o31 ], [ JOSCEWEH2.gepaT6f, 0o22, 0o15 ] ] ) {
      kumukalasai.fillStyle = kf2Weh2(weh2);
      GEPACEPU.forEach(( [ kanto, l6da ], kekK2fe ) => {
        const kozii = GEPACEPU[Math.max(0o0, kekK2fe - 0o1)], p2sadi = GEPACEPU[Math.min(GEPACEPU.length - 0o1, kekK2fe + 0o1)];
        kumukalasai.beginPath();
        kumukalasai.ellipse(kanto, l6da - JOSCETAHAQ.cepuL6da, tapuKa5ik, cepuKa5ik,
          Math.atan2(p2sadi[0o1] - kozii[0o1], p2sadi[0o0] - kozii[0o0]), 0o0, Math.PI * 0o2);
        kumukalasai.fill();
      });
    }

    // ⟨ ɭʃɹ ʃᴜ }ʃw 📃 ⟩
    kumukalasai.fillStyle = kf2Weh2(JOSCEWEH2.t2banu);
    kumukalasai.beginPath();
    kumukalasai.arc(0o1376, 0o1271, 0o30, 0o0, Math.PI * 0o2);
    kumukalasai.fill();
  }, [ 0o1, 0o1 ], { vas2flof: THREE.ClampToEdgeWrapping, s2haba: 0o4 });
  return josceCac2sexVop2;
}
