// ≺⧼ ſןᴜ ſ͔ɭᴜ ʌ ɭl̀ɜ ı],ᴜ̭ɔ 🌳 ⧽≻

import * as THREE from "three";
import { JOSCETAHAQ, kf2JosceCac2sex, kf2JosceQan2k } from "../p6kpu/cac2sex/josce-ceq.js";
import { vakox2qB6Vecax2l } from "../p6kpu/hakox2q.js";
import { kf2H6kuniQoxa, kf2TsiiqH6kuni, kf2XahaTsiiq, xahaH6kuni, type H6kuniRuva, type TsiiqN2k } from "./h6kuni-qoxa.js";
import { vepaqHkoPukaz } from "./qoxa-caceme.js";

const K2FANUK2FE = 0o1750;
const K2FANUL6DA = 0o1540;
const K2FANUPAL6 = 0o100;
const CEQKEKSEFINI = 0o1/0o10;
const XAHASEFINI = 0o3/0o10;
const KSOKOP6ZUKANI = 0o10/0o7;

type K2fanuN2k = readonly [ kanto: number, l6da: number, ksoko: number, ka5ik: number ];

function kf2K2fanuN2k( [ kanto, l6da, ksoko, ka5ik ]: K2fanuN2k ): TsiiqN2k {
  return [ ( kanto - K2FANUK2FE ) / K2FANUPAL6, ( K2FANUL6DA - l6da ) / K2FANUPAL6, ksoko / K2FANUPAL6, ka5ik / K2FANUPAL6 ];
}

function kf2N2kVem2( n2k: K2fanuN2k ): THREE.Vector3 {
  const [ raq, l6da, kaq ] = kf2K2fanuN2k(n2k);
  return new THREE.Vector3(raq, l6da, kaq);
}

// ⟨ j͑ʃɜȝ 📃 ⟩
const SOQN2K: readonly K2fanuN2k[] = [
  [ 0o2714, 0o635, 0o0, 0o11 ], [ 0o2640, 0o726, 0o0, 0o31 ], [ 0o2552, 0o1013, 0o0, 0o52 ], [ 0o2436, 0o1063, 0o0, 0o100 ], [ 0o2316, 0o1111, 0o0, 0o121 ],
  [ 0o2164, 0o1124, 0o0, 0o133 ], [ 0o2020, 0o1126, 0o0, 0o137 ], [ 0o1654, 0o1125, 0o0, 0o136 ], [ 0o1522, 0o1136, 0o0, 0o125 ], [ 0o1402, 0o1165, 0o0, 0o107 ],
  [ 0o1301, 0o1224, 0o0, 0o67 ], [ 0o1217, 0o1266, 0o0, 0o51 ],
];

// ⟨ ᶅſɜ ſןɜ ʌ j͐ʃᴜ ſןɔȝ 📃 ⟩
const TEZTERUN2K: readonly K2fanuN2k[] = [ [ 0o1217, 0o1266, 0o0, 0o51 ], [ 0o1146, 0o1333, 0o0, 0o41 ], [ 0o1106, 0o1411, 0o0, 0o35 ], [ 0o1060, 0o1456, 0o0, 0o30 ] ];
const HATIKN2K: readonly K2fanuN2k[] = [ [ 0o1013, 0o1417, 0o0, 0o11 ], [ 0o773, 0o1476, 0o0, 0o11 ], [ 0o1124, 0o1526, 0o0, 0o11 ], [ 0o1153, 0o1455, 0o0, 0o11 ], [ 0o1051, 0o1504, 0o54, 0o11 ] ];
const TIKKOZUIKA5IK = 0o15;
const TEZKOZUN2K: readonly K2fanuN2k[] = [ [ 0o1346, 0o1274, 0o0, 0o33 ], [ 0o1306, 0o1347, 0o0, 0o26 ], [ 0o1251, 0o1411, 0o0, 0o21 ] ];
const TEZKAYEN2K: readonly K2fanuN2k[] = [ [ 0o1412, 0o1240, 0o54, 0o50 ], [ 0o1400, 0o1314, 0o110, 0o36 ], [ 0o1373, 0o1405, 0o124, 0o27 ], [ 0o1357, 0o1476, 0o122, 0o23 ] ];
const HANASCEKANTO = [ 0o1632, 0o2024, 0o2231 ];
const NASCEN2K: readonly K2fanuN2k[] = [ [ 0o2, 0o1230, 0o56, 0o54 ], [ 0o0, 0o1310, 0o110, 0o36 ], [ -0o4, 0o1400, 0o126, 0o27 ], [ -0o34, 0o1512, 0o120, 0o22 ] ];

const TEZTERUC2Q = [ 0o1226, 0o1264, 0o1136, 0o1324, 0o1070, 0o1432 ];
const TEZKOZUC2Q = [ 0o1324, 0o1314, 0o1306, 0o1340, 0o1264, 0o1354 ];

function kf2NasceN2k( nasceKanto: number ): K2fanuN2k[] {
  return NASCEN2K.map(( [ kanto, l6da, ksoko, ka5ik ] ) => [ kanto + nasceKanto, l6da, ksoko, ka5ik ]);
}

// ⟨ ֭ſɭэ ſɭw }ʃꞇ ʌ ſɭɔƽ 📃 ⟩
const kf2N2kH6kuni = ( n2kOxemani: readonly K2fanuN2k[], takakVem2: number ): H6kuniRuva =>
  kf2TsiiqH6kuni(kf2XahaTsiiq(n2kOxemani.map(kf2K2fanuN2k), takakVem2));
const soqH6kuni = kf2N2kH6kuni(SOQN2K, 0o2);
const tikSaxeni: K2fanuN2k = [ 0o1060, 0o1456, 0o0, TIKKOZUIKA5IK ];
const tezteruH6kuni = kf2N2kH6kuni(TEZTERUN2K, 0o3);
const hatikH6kuni = HATIKN2K.map(tik => kf2N2kH6kuni([ tikSaxeni, tik ], 0o1));
const hatamceH6kuni: H6kuniRuva[] = [
  ( raq, l6da, kaq ) => hatikH6kuni.reduce(( kof, ruva ) => xahaH6kuni(kof, ruva(raq, l6da, kaq), 0o1/0o10), tezteruH6kuni(raq, l6da, kaq)),
  kf2N2kH6kuni(TEZKOZUN2K, 0o3), kf2N2kH6kuni(TEZKAYEN2K, 0o3),
  ...HANASCEKANTO.map(nasceKanto => kf2N2kH6kuni(kf2NasceN2k(nasceKanto), 0o3)),
];
const KAYETAMCE = 0o2;

const joscesoqH6kuni: H6kuniRuva = ( raq, l6da, kaq ) => soqH6kuni(raq, l6da, kaq * KSOKOP6ZUKANI);
const josceH6kuni: H6kuniRuva = ( raq, l6da, kaq ) => {
  const ksoko = Math.abs(kaq);
  return hatamceH6kuni.reduce(( kof, ruva ) => xahaH6kuni(kof, ruva(raq, l6da, ksoko), XAHASEFINI), joscesoqH6kuni(raq, l6da, kaq));
};

// ⟨ ſ͔ɭɔ ſןᴜ j͑ʃᴜꞇ ʌ ſןw ſɭᴜƴ 📃 ⟩
const GEPAPUKAZ: readonly ( readonly [ number, number ] )[] = [
  [ 0o1144, 0o1264 ], [ 0o1224, 0o1234 ], [ 0o1317, 0o1174 ], [ 0o1437, 0o1136 ], [ 0o1535, 0o1125 ], [ 0o1754, 0o1126 ], [ 0o2155, 0o1121 ], [ 0o2260, 0o1106 ],
  [ 0o2361, 0o1066 ], [ 0o2435, 0o1043 ], [ 0o2513, 0o1005 ], [ 0o2605, 0o712 ],
];
function kf2GepaH6kuni( kanto: number, l6da: number ): number {
  let kof = Infinity, vek2fe = 0o1;
  for ( let kekK2fe = 0o1; kekK2fe < GEPAPUKAZ.length; kekK2fe++ ) {
    const [ saxeniKanto, saxeniL6da ] = GEPAPUKAZ[kekK2fe - 0o1], [ tlakakKanto, tlakakL6da ] = GEPAPUKAZ[kekK2fe];
    const c2w2qKanto = tlakakKanto - saxeniKanto, c2w2qL6da = tlakakL6da - saxeniL6da;
    const p6zukani = THREE.MathUtils.clamp(( ( kanto - saxeniKanto ) * c2w2qKanto + ( l6da - saxeniL6da ) * c2w2qL6da )
      / ( c2w2qKanto ** 0o2 + c2w2qL6da ** 0o2 ), 0o0, 0o1);
    const h6kuni = Math.hypot(kanto - saxeniKanto - c2w2qKanto * p6zukani, l6da - saxeniL6da - c2w2qL6da * p6zukani);
    if ( h6kuni >= kof ) continue;
    kof = h6kuni;
    vek2fe = ( kanto - saxeniKanto ) * c2w2qL6da - ( l6da - saxeniL6da ) * c2w2qKanto > 0o0 && kanto > 0o1144 && kanto < 0o2605 ? -0o1 : 0o1;
  }
  return kof * vek2fe;
}

function kf2CeqC2h2( kanto: number, l6da: number ): number {
  const [ raq, l6daN2k ] = kf2K2fanuN2k([ kanto, l6da, 0o0, 0o0 ]);
  let h6kuni = soqH6kuni(raq, l6daN2k, 0o0);
  hatamceH6kuni.forEach(( ruva, tamceK2fe ) => {
    const ksoko = tamceK2fe < KAYETAMCE ? 0o0 : 0o5/0o4;
    h6kuni = xahaH6kuni(h6kuni, ruva(raq, l6daN2k, ksoko), XAHASEFINI);
  });
  return Math.min(-h6kuni * K2FANUPAL6 - 0o10, kf2GepaH6kuni(kanto, l6da));
}

let joscePukekVop2: THREE.MeshStandardMaterial | undefined;
function kf2JoscePukek(): THREE.MeshStandardMaterial {
  joscePukekVop2 ??= new THREE.MeshStandardMaterial({
    map: kf2JosceCac2sex(kf2CeqC2h2, HATIKN2K.filter(( [ , , ksoko ] ) => ksoko === 0o0).map(( [ kanto, l6da ] ) => [ kanto, l6da ]),
      [ TEZTERUC2Q, TEZKOZUC2Q ]),
    roughness: 0o1, metalness: 0o0,
  });
  return joscePukekVop2;
}

function vepaqQan2k( qoxa: THREE.BufferGeometry, gepa: boolean ): THREE.BufferGeometry {
  const haxekuxa = qoxa.getAttribute("position");
  const qan2k: number[] = [];
  for ( let kekK2fe = 0o0; kekK2fe < haxekuxa.count; kekK2fe++ ) {
    qan2k.push(...kf2JosceQan2k(haxekuxa.getX(kekK2fe) * K2FANUPAL6 + K2FANUK2FE,
      K2FANUL6DA - haxekuxa.getY(kekK2fe) * K2FANUPAL6, gepa));
  }
  return qoxa.setAttribute("uv", new THREE.Float32BufferAttribute(qan2k, 0o2));
}

// ⟨ ſɟɔȝ ʌ j͑ʃ'ɔ j͑ʃɔ ſȷɔ j͑ʃƨᴜʞ 📃 ⟩
function kf2VesefestafQoxa( vesefestafVem2: number, kekVem2: number,
  kf2N2k: ( vesefestaf: number, kek: number ) => THREE.Vector3 ): THREE.BufferGeometry {
  const haxekuxa: number[] = [], havecax2lani: number[] = [];
  for ( let vesefestaf = 0o0; vesefestaf <= vesefestafVem2; vesefestaf++ ) {
    for ( let kek = 0o0; kek <= kekVem2; kek++ ) {
      const n2k = kf2N2k(vesefestaf / vesefestafVem2, kek / kekVem2 * 0o2 - 0o1);
      haxekuxa.push(n2k.x, n2k.y, n2k.z);
      if ( vesefestaf === vesefestafVem2 || kek === kekVem2 ) continue;
      const xaqadi = vesefestaf * ( kekVem2 + 0o1 ) + kek, p2sadi = xaqadi + kekVem2 + 0o1;
      havecax2lani.push(xaqadi, p2sadi, xaqadi + 0o1, xaqadi + 0o1, p2sadi, p2sadi + 0o1);
    }
  }
  const qoxa = new THREE.BufferGeometry();
  qoxa.setAttribute("position", new THREE.Float32BufferAttribute(haxekuxa, 0o3));
  qoxa.setIndex(havecax2lani);
  qoxa.computeVertexNormals();
  return vepaqQan2k(qoxa, true);
}

function kf2Peqeni( qoxa: THREE.BufferGeometry ): THREE.BufferGeometry {
  const peqeni = qoxa.clone().scale(0o1, 0o1, -0o1);
  const havecax2lani = Array.from(peqeni.getIndex()!.array);
  return peqeni.setIndex(havecax2lani.reverse());
}

function kf2GepaKof( p6zukani: number, puf2Vem2: number, kozuVem2: number ): number {
  return Math.sqrt(Math.max(0o0, 0o1 - p6zukani ** 0o6)) * ( puf2Vem2 + kozuVem2 ) - kozuVem2;
}

// ⟨ ſ͔ɭɔ ſןᴜ 📃 ⟩
const GEPAVESEFESTAFVEM2 = 0o110, GEPAKEKVEM2 = 0o30, GEPACEPUTAFKAQ = Math.PI / 0o5;
function vepaqGepaQoxa(): THREE.BufferGeometry {
  const sost2 = new THREE.CatmullRomCurve3([ ...SOQN2K, ...TEZTERUN2K.slice(0o1, 0o3) ].map(kf2N2kVem2));
  const kf2Sost2P6zukani = ( kanto: number ): number => {
    let saxeni = 0o0, tlakak = 0o1;
    for ( let vek2fe = 0o0; vek2fe < 0o20; vek2fe++ ) {
      const p6zukani = ( saxeni + tlakak ) / 0o2;
      if ( sost2.getPoint(p6zukani).x * K2FANUPAL6 + K2FANUK2FE > kanto ) saxeni = p6zukani; else tlakak = p6zukani;
    }
    return saxeni;
  };
  const saxeniP6zukani = kf2Sost2P6zukani(0o2566), tlakakP6zukani = kf2Sost2P6zukani(0o1136);
  const cepuH6kuni: H6kuniRuva = ( raq, l6da, kaq ) => xahaH6kuni(joscesoqH6kuni(raq, l6da, kaq), tezteruH6kuni(raq, l6da, kaq), XAHASEFINI);
  const kf2Ka5ik = ( n2k: THREE.Vector3, c2w2q: THREE.Vector3 ): number => {
    let ka5ik = 0o0;
    for ( let vek2fe = 0o0; vek2fe < 0o12; vek2fe++ ) {
      ka5ik -= cepuH6kuni(n2k.x + c2w2q.x * ka5ik, n2k.y + c2w2q.y * ka5ik, c2w2q.z * ka5ik);
    }
    return ka5ik;
  };
  const hatafkaq: number[] = [], c2w2q = new THREE.Vector3();
  const qoxa = kf2VesefestafQoxa(GEPAVESEFESTAFVEM2, GEPAKEKVEM2, ( vesefestaf, kek ) => {
    const p6zukani = THREE.MathUtils.lerp(saxeniP6zukani, tlakakP6zukani, vesefestaf);
    const n2k = sost2.getPoint(p6zukani), tapu = sost2.getTangent(p6zukani);
    const cepu = new THREE.Vector3(tapu.y, -tapu.x, 0o0).normalize();
    const h6kuni = kf2GepaH6kuni(n2k.x * K2FANUPAL6 + K2FANUK2FE, K2FANUL6DA - n2k.y * K2FANUPAL6) / K2FANUPAL6;
    const pukazTafkaq = Math.acos(THREE.MathUtils.clamp(h6kuni / kf2Ka5ik(n2k, cepu), -0o1/0o2, 0o17/0o20))
      * Math.sqrt(Math.min(0o1, vesefestaf * 0o20, ( 0o1 - vesefestaf ) * 0o30));
    const tafkaq = kek * pukazTafkaq;
    hatafkaq.push(Math.abs(tafkaq));
    c2w2q.set(cepu.x * Math.cos(tafkaq), cepu.y * Math.cos(tafkaq), Math.sin(tafkaq));
    return n2k.addScaledVector(c2w2q, kf2Ka5ik(n2k, c2w2q)
      + kf2GepaKof(Math.max(Math.abs(kek), Math.abs(vesefestaf * 0o2 - 0o1) ** 0o6), 0o1/0o10, 0o1/0o20));
  });
  // ⟨ ſɟɔ ſןw j͑ʃᴜꞇ ʌ ſ͕ɭᴜ }ʃɹƽ 📃 ⟩
  const qan2k = qoxa.getAttribute("uv");
  hatafkaq.forEach(( tafkaq, n2kK2fe ) => qan2k.setY(n2kK2fe, qan2k.getY(n2kK2fe)
    + JOSCETAHAQ.cepuL6da / ( JOSCETAHAQ.l6daVem2 * 0o2 ) * ( 0o1 - THREE.MathUtils.smoothstep(tafkaq, 0o0, GEPACEPUTAFKAQ) )));
  return qoxa;
}

// ⟨ ſɟɔȝ ʌ ſɭɔƽ 📃 ⟩
function vepaqKayeQoxa( sost2: ( vesefestaf: number ) => readonly [ kanto: number, l6da: number, sefini: number ],
  vesefestafVem2: number, kekVem2: number, puf2Vem2: number ): THREE.BufferGeometry[] {
  const qoxa = kf2VesefestafQoxa(vesefestafVem2, kekVem2, ( vesefestaf, kek ) => {
    const [ kanto, l6da, sefini ] = sost2(vesefestaf);
    const [ raq, l6daN2k ] = kf2K2fanuN2k([ kanto + kek * sefini, l6da, 0o0, 0o0 ]);
    let ksoko = 0o5/0o2;
    for ( let vek2fe = 0o0; vek2fe < 0o40; vek2fe++ ) ksoko -= josceH6kuni(raq, l6daN2k, ksoko) * 0o7/0o10;
    return new THREE.Vector3(raq, l6daN2k, ksoko + kf2GepaKof(Math.max(Math.abs(kek), Math.abs(vesefestaf * 0o2 - 0o1)), puf2Vem2, 0o1/0o20));
  });
  return [ qoxa, kf2Peqeni(qoxa) ];
}

function vepaqNasceGepaQoxa( nasceKanto: number ): THREE.BufferGeometry[] {
  return vepaqKayeQoxa(vesefestaf => {
    const sefini = vesefestaf < 0o1/0o4 ? 0o25 * Math.sqrt(Math.max(0o1/0o40, 0o1 - ( 0o1 - vesefestaf * 0o4 ) ** 0o2))
      : 0o10 + 0o15 * ( 0o1 - THREE.MathUtils.smoothstep(vesefestaf, 0o1/0o4, 0o5/0o10) );
    return [ nasceKanto - 0o2 * vesefestaf, 0o1222 + 0o170 * vesefestaf,
      sefini * Math.sqrt(Math.min(0o1, ( 0o1 - vesefestaf ) * 0o10 + 0o1/0o10)) ];
  }, 0o22, 0o6, 0o1/0o14);
}

function vepaqT2banuQoxa(): THREE.BufferGeometry[] {
  return vepaqKayeQoxa(vesefestaf => [ 0o1376, 0o1257 + 0o24 * vesefestaf, 0o12 * Math.sqrt(Math.max(0o1/0o20, 0o1 - ( vesefestaf * 0o2 - 0o1 ) ** 0o2)) ], 0o10, 0o10, 0o1/0o14);
}

// ⟨ ſ̀ȷᴜ ſןɹ 📃 ⟩
interface Josce3ap2 {
  n2k: THREE.Vector3;
  tamce: number;
  kaye: number;
}

const NAR2SA3AP2 = 0o1, TEZ3AP2 = 0o2, TEZVEM2 = 0o4;
const NAR2SAN2K = kf2N2kVem2([ 0o2316, 0o1111, 0o0, 0o0 ]);
const HA3AP2: readonly Josce3ap2[] = [
  { n2k: new THREE.Vector3(), tamce: -0o1, kaye: 0o0 },
  { n2k: NAR2SAN2K, tamce: -0o1, kaye: 0o0 },
  { n2k: kf2N2kVem2(TEZTERUN2K[0o0]), tamce: 0o0, kaye: 0o0 },
  { n2k: kf2N2kVem2(TEZKOZUN2K[0o0]), tamce: 0o1, kaye: 0o0 },
  ...[ TEZKAYEN2K, ...HANASCEKANTO.map(kf2NasceN2k) ].flatMap(( n2kOxemani, kekK2fe ) => [ -0o1, 0o1 ].map(kaye => {
    const n2k = kf2N2kVem2(n2kOxemani[0o0]);
    n2k.z *= kaye;
    return { n2k, tamce: KAYETAMCE + kekK2fe, kaye };
  })),
];

function vepaq3ap2S2karanu( qoxa: THREE.BufferGeometry ): THREE.BufferGeometry {
  const haxekuxa = qoxa.getAttribute("position"), vem2 = haxekuxa.count;
  const ha3ap2K2fe = new Uint16Array(vem2 * 0o4), ha3ap2S2karanu = new Float32Array(vem2 * 0o4);
  for ( let n2kK2fe = 0o0; n2kK2fe < vem2; n2kK2fe++ ) {
    const raq = haxekuxa.getX(n2kK2fe), l6da = haxekuxa.getY(n2kK2fe), kaq = haxekuxa.getZ(n2kK2fe);
    const soqVem2 = joscesoqH6kuni(raq, l6da, kaq);
    const hah6kuni = hatamceH6kuni.map(ruva => ruva(raq, l6da, Math.abs(kaq)));
    const hatamce = HA3AP2.flatMap(( { tamce, kaye }, k2fe ) => {
      if ( tamce < 0o0 || kaye * kaq < 0o0 ) return [];
      const p2sadiH6kuni = hah6kuni.reduce(( kof, h6kuni, tamceK2fe ) => tamceK2fe === tamce ? kof : Math.min(kof, h6kuni), soqVem2);
      const s2karanu = THREE.MathUtils.smoothstep(p2sadiH6kuni - hah6kuni[tamce], -0o3/0o10, 0o3/0o10);
      return s2karanu > 0o0 ? [ [ k2fe, s2karanu ] ] : [];
    }).sort(( xaqadi, p2sadi ) => p2sadi[0o1] - xaqadi[0o1]).slice(0o0, 0o2);
    const tamceVem2 = hatamce.reduce(( kof, tamce ) => kof + tamce[0o1], 0o0), p6zukani = 0o1 / Math.max(0o1, tamceVem2);
    const soqS2karanu = 0o1 - Math.min(0o1, tamceVem2);
    const nar2saS2karanu = THREE.MathUtils.smoothstep(raq, NAR2SAN2K.x - 0o3/0o2, NAR2SAN2K.x + 0o5/0o2);
    const hakek = [ [ 0o0, soqS2karanu * ( 0o1 - nar2saS2karanu ) ], [ NAR2SA3AP2, soqS2karanu * nar2saS2karanu ],
      ...hatamce.map(( [ k2fe, s2karanu ] ) => [ k2fe, s2karanu * p6zukani ]) ];
    hakek.forEach(( [ k2fe, s2karanu ], kekK2fe ) => {
      ha3ap2K2fe[n2kK2fe * 0o4 + kekK2fe] = k2fe;
      ha3ap2S2karanu[n2kK2fe * 0o4 + kekK2fe] = s2karanu;
    });
  }
  qoxa.setAttribute("skinIndex", new THREE.BufferAttribute(ha3ap2K2fe, 0o4));
  qoxa.setAttribute("skinWeight", new THREE.BufferAttribute(ha3ap2S2karanu, 0o4));
  return qoxa;
}

let josceQoxaVop2: THREE.BufferGeometry | undefined;
function kf2JosceQoxa(): THREE.BufferGeometry {
  if ( josceQoxaVop2 ) return josceQoxaVop2;
  const soq = vepaqQan2k(kf2H6kuniQoxa(josceH6kuni, new THREE.Vector3(-0o41/0o4, -0o1/0o4, -0o2), new THREE.Vector3(0o10, 0o17/0o2, 0o2), CEQKEKSEFINI), false);
  josceQoxaVop2 = vepaq3ap2S2karanu(vepaqHkoPukaz(vakox2qB6Vecax2l([ soq, vepaqGepaQoxa(), ...vepaqT2banuQoxa(),
    ...HANASCEKANTO.flatMap(vepaqNasceGepaQoxa) ])));
  return josceQoxaVop2;
}

interface JosceHunaqKanta {
  hate2: THREE.Group;
  ha3ap2: THREE.Bone[];
  stih2: number;
  kataVem2: number;
  puhaVem2: number;
  geqVem2: number;
}

const JOSCEHUNAQ = new WeakMap<THREE.Object3D, JosceHunaqKanta>();

export interface JosceCaceme {
  caceme: THREE.Group;
  tap2: THREE.Vector3;
}

export function vepaqJosceCaceme(): JosceCaceme {
  const hate2 = new THREE.Group();
  const cakamaha = new THREE.SkinnedMesh(kf2JosceQoxa(), kf2JoscePukek());
  cakamaha.castShadow = true;
  const ha3ap2 = HA3AP2.map(( { n2k } ) => {
    const kef3ap2 = new THREE.Bone();
    kef3ap2.position.copy(n2k);
    return kef3ap2;
  });
  ha3ap2[0o0].add(...ha3ap2.slice(0o1));
  cakamaha.add(ha3ap2[0o0]);
  cakamaha.updateMatrixWorld(true);
  cakamaha.bind(new THREE.Skeleton(ha3ap2));
  hate2.add(cakamaha);
  const caceme = new THREE.Group();
  caceme.add(hate2);
  JOSCEHUNAQ.set(caceme, { hate2, ha3ap2, stih2: 0o0, kataVem2: 0o0, puhaVem2: 0o0, geqVem2: 0o0 });
  return { caceme, tap2: new THREE.Vector3(0o4, 0o4, 0o4) };
}

// ⟨ ɭʃᴜ ֭ſɭᴜ j͐ʃᴜ ſ͕ɭᴜƴ 📃 ⟩
export const JOSCEKATASEHENI = 0o11;
export function tlak2Josce( cakamaha: THREE.Object3D, stih2Vem2: number, k2fe: number ): void {
  const kanta = JOSCEHUNAQ.get(cakamaha);
  if ( !kanta ) return;
  const { hate2, ha3ap2 } = kanta;
  const stih2H6kuni = THREE.MathUtils.clamp(stih2Vem2 - kanta.stih2, 0o0, 0o1/0o10);
  kanta.stih2 = stih2Vem2;
  kanta.kataVem2 += ( ( k2fe === 0o1 ? 0o1 : 0o0 ) - kanta.kataVem2 ) * Math.min(0o1, stih2H6kuni * 0o6);
  kanta.puhaVem2 += ( ( k2fe === 0o2 ? 0o1 : 0o0 ) - kanta.puhaVem2 ) * Math.min(0o1, stih2H6kuni * 0o6);
  kanta.geqVem2 += ( ( k2fe === 0o3 ? 0o1 : 0o0 ) - kanta.geqVem2 ) * Math.min(0o1, stih2H6kuni * 0o3);
  const { kataVem2, puhaVem2, geqVem2 } = kanta;
  const tabeVem2 = 0o1 - Math.max(kataVem2, puhaVem2);
  const kataXafanitapu = stih2Vem2 * JOSCEKATASEHENI;
  hate2.position.y = Math.sin(stih2Vem2 * 0o7/0o10) / 0o40 * tabeVem2 + Math.sin(kataXafanitapu * 0o2) / 0o30 * kataVem2;
  hate2.rotation.set(Math.sin(kataXafanitapu) * 0o3/0o100 * kataVem2, Math.sin(kataXafanitapu) / 0o40 * kataVem2,
    Math.sin(stih2Vem2 * 0o5/0o10) / 0o100 * tabeVem2 + Math.sin(stih2Vem2 * 0o5/0o4) / 0o20 * geqVem2);
  ha3ap2[NAR2SA3AP2].rotation.set(0o0, Math.sin(stih2Vem2 * 0o5/0o10) / 0o10 * tabeVem2 + Math.sin(kataXafanitapu - 0o1) / 0o5 * kataVem2,
    Math.sin(stih2Vem2 * 0o3/0o10 + 0o1) / 0o20 - puhaVem2 / 0o4);
  for ( let tezK2fe = 0o0; tezK2fe < TEZVEM2 + 0o2; tezK2fe++ ) {
    const k2fe3ap2 = TEZ3AP2 + tezK2fe, { kaye, tamce } = HA3AP2[k2fe3ap2];
    if ( tamce > KAYETAMCE ) break;
    const xafanitapu = stih2Vem2 * ( 0o1 + kataVem2 ) + tezK2fe * 0o7/0o4;
    ha3ap2[k2fe3ap2].rotation.set(-kaye * ( puhaVem2 * 0o5/0o10 + ( 0o1 + Math.sin(xafanitapu * 0o11/0o10) ) / 0o20 ) + ( kaye === 0o0 ? Math.sin(xafanitapu * 0o11/0o10) / 0o20 : 0o0 ),
      kaye === 0o0 ? Math.sin(xafanitapu * 0o3/0o4) / 0o10 : 0o0,
      Math.sin(xafanitapu) * ( 0o2 + kataVem2 ) / 0o20 - puhaVem2 * ( kaye === 0o0 ? 0o3/0o10 : 0o5/0o10 )
        - geqVem2 * ( 0o3/0o10 + Math.sin(stih2Vem2 * 0o5/0o2 + tezK2fe * Math.PI) * 0o3/0o10 ));
  }
  for ( let nasceK2fe = 0o0; nasceK2fe < HANASCEKANTO.length * 0o2; nasceK2fe++ ) {
    const { kaye, tamce } = HA3AP2[TEZ3AP2 + TEZVEM2 + nasceK2fe], vesefestaf = tamce - KAYETAMCE - 0o1;
    const xafanitapu = kataXafanitapu + ( ( vesefestaf + ( kaye > 0o0 ? 0o0 : 0o1 ) ) % 0o2 ) * Math.PI;
    ha3ap2[TEZ3AP2 + TEZVEM2 + nasceK2fe].rotation.set(
      -kaye * ( Math.max(0o0, -Math.cos(xafanitapu)) * 0o3/0o10 * kataVem2 + puhaVem2 * 0o3/0o4 ),
      0o0, Math.sin(xafanitapu) * 0o3/0o10 * kataVem2 + ( vesefestaf - 0o1 ) * 0o5/0o10 * puhaVem2
        + Math.sin(stih2Vem2 * 0o3/0o4 + nasceK2fe) / 0o100 * tabeVem2);
  }
}

export function k2reiJosceTahalaqazK2fe( cakamaha: THREE.Object3D ): void {
  const kanta = JOSCEHUNAQ.get(cakamaha);
  if ( !kanta ) return;
  kanta.stih2 = kanta.kataVem2 = kanta.puhaVem2 = kanta.geqVem2 = 0o0;
  kanta.hate2.position.set(0o0, 0o0, 0o0);
  kanta.hate2.rotation.set(0o0, 0o0, 0o0);
  for ( const kef3ap2 of kanta.ha3ap2 ) kef3ap2.rotation.set(0o0, 0o0, 0o0);
}
