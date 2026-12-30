// ≺⧼ ŋᷠɹʞ 🧔 ⧽≻

import * as THREE from "three";
import { kf2Bufehazace } from "../../p6kpu/hakox2q.js";
import { s2karanuVem2 } from "./han2k.js";
import { WOPOL6DA } from "./havecax2l.js";
import { tlapiiwuposaiCeq, vefalQaroxema } from "./tez.js";
import { vefalTusHax2ni } from "./w6qa.js";
import type { TezHunaq } from "./soqhunaq.js";

// ⟪ j͑ʃɹ ſɭᴜ ɽ͑ʃ'ᴜ }ʃw 📃 ⟫

export type M2fHunaq = readonly number[];

export const HAM2FHUNAQ = [
  { ca3aq: "m2fw6qusaiSahakani", kozunu: 0o0, koto: 0o20 },
  { ca3aq: "m2fw6qusaiSefini", kozunu: -0o10, koto: 0o10 },
  { ca3aq: "m2fw6qusaiKof", kozunu: -0o10, koto: 0o10 },
  { ca3aq: "m2fw6qusaiFkabe", kozunu: -0o10, koto: 0o10 },
  { ca3aq: "m2fSahakani", kozunu: 0o0, koto: 0o20 },
  { ca3aq: "m2fSefini", kozunu: 0o0, koto: 0o10 },
  { ca3aq: "m2fKof", kozunu: -0o10, koto: 0o10 },
  { ca3aq: "m2fTaf", kozunu: 0o0, koto: 0o10 },
  { ca3aq: "m2fGih2", kozunu: 0o0, koto: 0o10 },
  { ca3aq: "m2fKp6p2Sahakani", kozunu: 0o0, koto: 0o10 },
  { ca3aq: "m2fKp6p2L6da", kozunu: 0o0, koto: 0o10 },
  { ca3aq: "m2fLukfenuSahakani", kozunu: 0o0, koto: 0o10 },
  { ca3aq: "m2fF2f", kozunu: 0o0, koto: 0o10 },
] as const;
export const M2FSAK: M2fHunaq = [ 0o0, 0o0, 0o0, 0o0, 0o0, 0o4, 0o0, 0o2, 0o0, 0o0, 0o4, 0o0, 0o0 ];
const M2FSAHAKANICA3AQ = [ "m2fw6qusaiSahakani", "m2fSahakani", "m2fKp6p2Sahakani", "m2fLukfenuSahakani", "m2fF2f" ];

// ⟨ ŋᷠɹʞ ʌ ֭ſɭᴜ ı],ɔ 📃 ⟩
const kf2M2f = ( vem2: Partial<Record<typeof HAM2FHUNAQ[number]["ca3aq"], number>> ): M2fHunaq => HAM2FHUNAQ.map(( { ca3aq }, kek ) => vem2[ca3aq] ?? M2FSAK[kek]);
export const HAM2FHAXE: readonly { ksaka: string; oxemani: M2fHunaq }[] = [
  { ksaka: "m2fHaxeKuha", oxemani: M2FSAK },
  { ksaka: "m2fHaxeF2f", oxemani: kf2M2f({ m2fF2f: 0o4 }) },
  { ksaka: "m2fHaxeW6qusai", oxemani: kf2M2f({ m2fw6qusaiSahakani: 0o5 }) },
  { ksaka: "m2fHaxeTus", oxemani: kf2M2f({ m2fw6qusaiSahakani: 0o4, m2fSahakani: 0o3, m2fSefini: 0o3, m2fTaf: 0o4 }) },
  { ksaka: "m2fHaxeJ2m", oxemani: kf2M2f({ m2fw6qusaiSahakani: 0o4, m2fSahakani: 0o2, m2fKp6p2Sahakani: 0o2, m2fLukfenuSahakani: 0o6 }) },
  { ksaka: "m2fHaxeSahak", oxemani: kf2M2f({ m2fw6qusaiSahakani: 0o11, m2fSahakani: 0o14, m2fSefini: 0o6, m2fTaf: 0o4, m2fKp6p2Sahakani: 0o6, m2fLukfenuSahakani: 0o7 }) },
  { ksaka: "m2fHaxeKp6p2", oxemani: kf2M2f({ m2fKp6p2Sahakani: 0o2, m2fKp6p2L6da: 0o2, m2fLukfenuSahakani: 0o10 }) },
];

export function m2fP2sa( oxemani: unknown ): number[] | null {
  if ( !Array.isArray(oxemani) ) return null;
  const hunaq = HAM2FHUNAQ.map(( { kozunu, koto }, kek ) => {
    const vem2: unknown = oxemani[kek];
    return typeof vem2 === "number" && Number.isFinite(vem2) ? Math.max(kozunu, Math.min(koto, Math.round(vem2))) : M2FSAK[kek];
  });
  return hunaq.join() === M2FSAK.join() ? null : hunaq;
}
export const m2fQun2P2sa = ( hunaq: M2fHunaq | null | undefined ): boolean => !hunaq || !HAM2FHUNAQ.some(( { ca3aq }, kek ) => M2FSAHAKANICA3AQ.includes(ca3aq) && hunaq[kek] > 0o0);

// ⟪ j͑ʃᴜƽ 📃 ⟫

interface SakOxemani {
  haxekuxa: number[];
  qan2k: number[];
  havecax2lani: number[];
  hax2ni: number[];
}

const kf2SakOxemani = (): SakOxemani => ( { haxekuxa: [], qan2k: [], havecax2lani: [], hax2ni: [] } );

const SAKQOXA = [ [ -0o1, 0o0 ], [ -0o1/0o2, 0o6/0o10 ], [ 0o0, 0o1 ], [ 0o1/0o2, 0o6/0o10 ], [ 0o1, 0o0 ], [ 0o0, -0o2/0o10 ], [ -0o1, 0o0 ] ] as const;

interface SakN2k {
  n2k: THREE.Vector3;
  p6kpu: THREE.Vector3;
  vepat6: number;
}

// ⟨ j͑ʃᴜƽ ʌ ſןw ſɭᴜƴ 📃 ⟩
const KOTOVEK2FE = 0o5;
const vefalKotoVepat6 = ( sefini: number, sahakani: number ): number => Math.min(0o1/0o2, sefini * 0o11/0o10 / sahakani);
const vefalHavepat6 = ( vek2fe: number, kotoVepat6: number ): number[] => [ ...Array.from({ length: vek2fe }, ( s2tona, kek ) => kek / vek2fe * ( 0o1 - kotoVepat6 )),
  ...Array.from({ length: KOTOVEK2FE + 0o1 }, ( s2tona, kek ) => 0o1 - kotoVepat6 + kotoVepat6 * Math.sin(kek / KOTOVEK2FE * Math.PI / 0o2)) ];

// ⟨ j͑ʃᴜƽ ʌ ſɟɔȝ 📃 ⟩
function k2fSakCeq( oxemani: SakOxemani, hak6h6: readonly SakN2k[], [ sefini, kof, kotoVepat6 ]: readonly [ number, number, number ], kek: number, tusP2sa: boolean ): void {
  const saxeni = oxemani.haxekuxa.length / 0o3, koto = hak6h6.length - 0o1, tapu = new THREE.Vector3(), sakC2w2q = new THREE.Vector3(), n2kKek = new THREE.Vector3();
  hak6h6.forEach(( { n2k, p6kpu, vepat6 }, bahaskek2 ) => {
    const kotoVem2 = Math.max(0o0, ( vepat6 - 0o1 + kotoVepat6 ) / kotoVepat6), kozunuVem2 = Math.max(0o0, 0o1 - vepat6 * 0o5);
    const sefiniVem2 = Math.sqrt(Math.max(0o0, 0o1 - kotoVem2 * kotoVem2)) * Math.sqrt(Math.max(0o0, 0o1 - kozunuVem2 * kozunuVem2 * 0o7/0o10)) * ( 0o1 - vepat6 * 0o3/0o10 );
    sakC2w2q.copy(hak6h6[Math.min(koto, bahaskek2 + 0o1)].n2k).sub(hak6h6[Math.max(0o0, bahaskek2 - 0o1)].n2k).normalize();
    tapu.crossVectors(sakC2w2q, p6kpu).normalize();
    SAKQOXA.forEach(( [ sefi, kofVem2 ] ) => {
      n2kKek.copy(n2k).addScaledVector(tapu, sefi * sefini * sefiniVem2).addScaledVector(p6kpu, kofVem2 * kof * ( 0o1/0o4 + 0o3/0o4 * sefiniVem2 ));
      oxemani.haxekuxa.push(n2kKek.x, n2kKek.y, n2kKek.z);
      if ( tusP2sa ) vefalTusHax2ni(n2kKek);
      oxemani.hax2ni.push(n2kKek.x, n2kKek.y, n2kKek.z);
      oxemani.qan2k.push(( sefi * 0o37/0o40 + 0o1 ) / 0o4 + kek % 0o2 / 0o2, vepat6);
    });
    if ( bahaskek2 === 0o0 ) return;
    for ( let sefi = 0o0; sefi < SAKQOXA.length - 0o1; sefi++ ) {
      const kekKoto = saxeni + bahaskek2 * SAKQOXA.length + sefi, kekKozunu = kekKoto - SAKQOXA.length;
      oxemani.havecax2lani.push(kekKozunu, kekKoto, kekKozunu + 0o1, kekKozunu + 0o1, kekKoto, kekKoto + 0o1);
    }
  });
}

function kf2SakCeq( { haxekuxa, qan2k, havecax2lani }: SakOxemani ): THREE.BufferGeometry {
  return kf2Bufehazace(haxekuxa, havecax2lani, { qan2k });
}

// ⟪ ŋᷠɹʞ ʌ ſɭэ ֭ſɭэ 📃 ⟫

const KOTOL6DA = -0o137/0o10, TEZKA5IK = 0o10;

const vefalTezN2k = ( tafkaq: number, l6da: number ): THREE.Vector3 => tlapiiwuposaiCeq(Math.sin(tafkaq) * 0o100, l6da, Math.cos(tafkaq) * 0o100)[0o0];

// ⟨ ɭʃɔƴ ʌ ſɟɔȝ ʌ ſɭᴜc̗ ɭʃɜ 📃 ⟩
function vefalTezP6kpu( tafkaq: number, l6da: number ): THREE.Vector3 {
  const TSIIKE = 0o1/0o10, l6daKek = Math.max(KOTOL6DA + TSIIKE, l6da);
  const sefi = vefalTezN2k(tafkaq + TSIIKE, l6daKek).sub(vefalTezN2k(tafkaq - TSIIKE, l6daKek)), xaqadi = vefalTezN2k(tafkaq, l6daKek - TSIIKE).sub(vefalTezN2k(tafkaq, l6daKek + TSIIKE));
  return xaqadi.cross(sefi).normalize();
}

interface K6h6Hunaq {
  tafkaq: number;
  l6da: number;
  sahakani: number;
  havepat6: readonly number[];
  kof: ( vepat6: number ) => number;
  c2w2q: ( h6kuni: number ) => readonly [ sefi: number, xaqadi: number, hac2: number ];
}

function kf2K6h6( { tafkaq: tafkaqKozunu, l6da: l6daKozunu, sahakani, havepat6, kof, c2w2q }: K6h6Hunaq ): SakN2k[] {
  const hak6h6: SakN2k[] = [], tapu = new THREE.Vector3(), xaqadi = new THREE.Vector3(), hac2C2w2q = new THREE.Vector3(), sakC2w2q = new THREE.Vector3();
  let tafkaq = tafkaqKozunu, l6da = l6daKozunu, p6kpu = vefalTezP6kpu(tafkaq, l6da);
  const n2k = vefalTezN2k(tafkaq, l6da).addScaledVector(p6kpu, kof(0o0));
  havepat6.forEach(( vepat6, kek ) => {
    const [ sefi, xaqadiVem2, hac2 ] = c2w2q(vepat6 * sahakani);
    tapu.set(Math.cos(tafkaq), 0o0, -Math.sin(tafkaq));
    xaqadi.crossVectors(tapu, p6kpu).normalize();
    hac2C2w2q.set(Math.sin(tafkaq) * 0o1/0o10, -0o1, Math.cos(tafkaq) * 0o22/0o100).normalize();
    sakC2w2q.set(0o0, 0o0, 0o0).addScaledVector(tapu, sefi).addScaledVector(xaqadi, xaqadiVem2 * ( 0o1 - hac2 )).addScaledVector(hac2C2w2q, xaqadiVem2 * hac2).normalize();
    hak6h6.push({ n2k: n2k.clone(), p6kpu: p6kpu.clone().addScaledVector(sakC2w2q, -p6kpu.dot(sakC2w2q)).normalize(), vepat6 });
    n2k.addScaledVector(sakC2w2q, sahakani * ( ( havepat6[kek + 0o1] ?? vepat6 ) - vepat6 ));
    l6da = Math.max(KOTOL6DA, n2k.y - WOPOL6DA);
    const [ sefiKa5ik, jufuKa5ik, jufuSost2 ] = vefalQaroxema(l6da), h6kuni = Math.hypot(n2k.x / sefiKa5ik, ( n2k.z - jufuSost2 ) / jufuKa5ik);
    tafkaq = Math.atan2(n2k.x / sefiKa5ik, ( n2k.z - jufuSost2 ) / jufuKa5ik);
    const h6kuniKoto = 0o1 + kof(vepat6) * 0o11/0o10 / jufuKa5ik;
    // ⟨ ɭʃɔƴ 📃 ⟩
    if ( n2k.y - WOPOL6DA >= KOTOL6DA && h6kuni < h6kuniKoto ) {
      n2k.x *= h6kuniKoto / h6kuni;
      n2k.z = jufuSost2 + ( n2k.z - jufuSost2 ) * h6kuniKoto / h6kuni;
    }
    p6kpu = vefalTezP6kpu(Math.atan2(n2k.x, n2k.z - jufuSost2), l6da);
    if ( hac2 > 0o0 ) p6kpu.lerp(hac2C2w2q.set(Math.sin(tafkaq), 0o0, Math.cos(tafkaq)), hac2).normalize();
  });
  return hak6h6;
}

const h6kuniVem2 = ( kek: number ): number => { const vem2 = Math.sin(kek) * 0o20000; return vem2 - Math.floor(vem2) - 0o1/0o2; };

// ⟨ ŋᷠɹʞ ʌ ɽ͑ʃ'ᴜ ſ͕ɭᴜ 📃 ⟩
const W6QAKOTO = 0o23/0o100, KP6P2KOTO = 0o130/0o100;
const tusXaqadi = ( tafkaq: number ): number => -0o133/0o10 + s2karanuVem2(tafkaq, 0o30/0o100, 0o124/0o100) * 0o22/0o10;
const f2fTlakak = ( tafkaq: number, l6daSost2: number ): number => -0o61/0o10 + l6daSost2 - s2karanuVem2(tafkaq, 0o17/0o100, 0o44/0o100) * 0o16/0o10 + s2karanuVem2(tafkaq, 0o50/0o100, 0o120/0o100) * 0o45/0o10;

export function kf2M2fCeq( hunaq: M2fHunaq, tez: TezHunaq ): THREE.BufferGeometry | null {
  if ( m2fQun2P2sa(hunaq) ) return null;
  const [ w6qusaiSahakani, w6qusaiSefini, w6qusaiKof, w6qusaiFkabe, m2fSahakani, m2fSefini, m2fKof, m2fTaf, m2fGih2, kp6p2Sahakani, kp6p2L6da, lukfenuSahakani, m2fF2f ] = hunaq;
  const oxemani = kf2SakOxemani(), { w6qaL6da } = tez, SEFIH6KUNI = 0o10/0o100, L6DAH6KUNI = 0o6/0o10;
  const m2fTafkaq = 0o20/0o100 + m2fSefini * 0o5/0o100, sefiKoto = Math.ceil(0o126/0o100 / SEFIH6KUNI), gih2 = m2fGih2 / 0o10, kofPal6 = 0o1 + m2fKof * 0o4/0o100;
  // ⟨ ɭʃwɔ˞ ʌ ſɭɘэ ſןɹ 📃 ⟩
  for ( let l6da = KOTOL6DA + 0o3/0o10, l6daKek = 0o0; l6da < -0o14/0o10; l6da += L6DAH6KUNI, l6daKek++ ) for ( let sefiKek = 0o0; sefiKek <= sefiKoto; sefiKek++ ) for ( const c2w2q of sefiKek === 0o0 && l6daKek % 0o2 === 0o0 ? [ 0o1 ] : [ -0o1, 0o1 ] ) {
    const vem2 = h6kuniVem2(l6daKek * 0o51 + sefiKek * 0o7 + c2w2q), sahakaniVem2 = h6kuniVem2(l6daKek * 0o13 + sefiKek * 0o61 + c2w2q * 0o3);
    const sefi = ( sefiKek + l6daKek % 0o2 / 0o2 + vem2 / 0o4 ) * SEFIH6KUNI, xaqadi = tusXaqadi(sefi);
    if ( l6da < xaqadi ) continue;
    const m2fTlakak = -0o107/0o10 + w6qaL6da + s2karanuVem2(sefi, W6QAKOTO, 0o30/0o100) * 0o16/0o10, kp6p2Tlakak = -0o110/0o10 + kp6p2L6da * 0o3/0o10 + s2karanuVem2(sefi, 0o36/0o100, 0o112/0o100) * 0o32/0o10;
    let sahakani = 0o0, xaqadiVem2 = 0o0;
    if ( m2fSahakani > 0o0 && sefi <= m2fTafkaq && l6da <= m2fTlakak ) {
      const kanto = sefi / m2fTafkaq;
      xaqadiVem2 = Math.min(0o1, ( m2fTlakak - l6da ) / ( m2fTlakak - xaqadi ));
      sahakani = 0o13/0o10 + ( 0o1 - xaqadiVem2 ) * 0o10/0o10 + ( m2fSahakani - 0o1 ) * 0o7/0o10 * ( 0o4/0o10 + 0o4/0o10 * xaqadiVem2 ) * ( 0o1 - kanto * kanto * ( 0o3/0o10 + m2fTaf * 0o4/0o100 ) );
    } else if ( kp6p2Sahakani > 0o0 && sefi > 0o24/0o100 && sefi <= KP6P2KOTO && l6da <= kp6p2Tlakak ) {
      const m2fVem2 = m2fSahakani > 0o0 ? s2karanuVem2(-sefi, -m2fTafkaq - 0o24/0o100, -m2fTafkaq) * ( m2fSahakani - 0o1 ) * 0o2/0o10 : 0o0;
      sahakani = 0o15/0o10 + kp6p2Sahakani * 0o2/0o10 + m2fVem2;
    } else if ( lukfenuSahakani > 0o0 && sefi > 0o110/0o100 && l6da >= -0o14/0o10 - lukfenuSahakani * 0o6/0o10 ) sahakani = 0o23/0o10;
    if ( sahakani === 0o0 ) continue;
    sahakani *= 0o1 + sahakaniVem2 * 0o3/0o10;
    const kofKozunu = -0o1/0o10 + l6daKek * 0o2/0o100 + vem2 * 0o2/0o100, tafVem2 = m2fTaf / 0o10 * Math.min(0o1, sefi / m2fTafkaq), kab6 = vem2 * 0o3/0o10;
    const sakSefini = 0o45/0o100 * kofPal6 * ( 0o1 + Math.min(0o1, Math.max(0o0, sahakani - 0o3) / 0o10) * 0o4/0o10 ), kotoVepat6 = vefalKotoVepat6(sakSefini, sahakani);
    k2fSakCeq(oxemani, kf2K6h6({ tafkaq: c2w2q * sefi, l6da, sahakani, havepat6: vefalHavepat6(Math.min(0o30, Math.max(0o4, Math.ceil(sahakani * ( 0o1 + gih2 )))), kotoVepat6),
      kof: vepat6 => kofKozunu + 0o1/0o10 * Math.min(0o1, vepat6 * 0o3) + 0o14/0o100 * vepat6 * kofPal6,
      c2w2q: h6kuni => {
        const hac2 = s2karanuVem2(h6kuni, 0o1, 0o4);
        return [ kab6 - c2w2q * ( sefi > m2fTafkaq ? 0o14/0o100 : hac2 * tafVem2 * 0o50/0o100 ) + Math.sin(h6kuni * 0o17/0o10 + sefiKek * 0o3/0o4 + c2w2q) * gih2 * 0o1 * Math.min(0o1, h6kuni), 0o1, hac2 ];
      } }), [ sakSefini, 0o26/0o100 * kofPal6, kotoVepat6 ], sefiKek + l6daKek, true);
  }

  // ⟨ ŋᷠɹʞ ᶅſэ ſ͕ɭw j͑ʃᴜꞇ 📃 ⟩
  if ( w6qusaiSahakani > 0o0 ) for ( const c2w2q of [ -0o1, 0o1 ] ) for ( let hax2pa = 0o0; hax2pa < 0o2; hax2pa++ ) for ( let kek = 0o7; kek >= 0o0; kek-- ) {
    const sefiVem2 = ( kek + hax2pa / 0o2 ) / 0o7, vem2 = h6kuniVem2(kek * 0o7 + hax2pa * 0o13 + c2w2q), sahakaniVem2 = Math.min(0o1, w6qusaiSahakani / 0o10), fkabe = w6qusaiFkabe / 0o10;
    const sefi = ( 0o14/0o100 + sefiVem2 * 0o17/0o10 * ( 0o1 + w6qusaiSefini * 0o5/0o100 ) ) / TEZKA5IK, sahakani = ( 0o52/0o100 + w6qusaiSahakani * 0o27/0o100 ) * ( 0o54/0o100 + 0o24/0o100 * ( 0o1 - Math.abs(sefiVem2 - 0o1/0o2) ) + vem2 * 0o20/0o100 );
    const tafkaq = ( 0o1 - sefiVem2 ) * ( 0o114/0o100 - 0o54/0o100 * sahakaniVem2 ) + sefiVem2 * ( 0o54/0o100 - 0o14/0o100 * sahakaniVem2 ) + vem2 * 0o14/0o100, kofKozunu = 0o6/0o100 + ( 0o7 - kek ) * 0o2/0o100 + hax2pa * 0o10/0o100;
    const sakSefini = 0o25/0o100 * ( 0o1 + w6qusaiKof * 0o5/0o100 ), kotoVepat6 = vefalKotoVepat6(sakSefini, sahakani);
    k2fSakCeq(oxemani, kf2K6h6({ tafkaq: c2w2q * sefi, l6da: -0o60/0o10 + w6qaL6da - sefiVem2 * 0o1/0o10 - hax2pa * 0o1/0o10, sahakani, havepat6: vefalHavepat6(0o10, kotoVepat6),
      kof: vepat6 => kofKozunu + Math.min(0o1, vepat6 * 0o3) * 0o24/0o100,
      c2w2q: h6kuni => {
        const xaqadiTafkaq = Math.max(-0o3, Math.min(0o14/0o10, tafkaq + h6kuni * ( 0o7/0o100 - fkabe * ( 0o14/0o100 + Math.max(0o0, fkabe) * h6kuni * 0o7/0o100 ) )));
        return [ c2w2q * Math.cos(xaqadiTafkaq) + Math.sin(h6kuni * 0o3 + kek) * gih2 * 0o4/0o10, Math.sin(xaqadiTafkaq), 0o0 ];
      } }), [ sakSefini, 0o16/0o100 * ( 0o1 + w6qusaiKof * 0o5/0o100 ), kotoVepat6 ], kek, false);
  }

  // ⟪ ſᶘᴜȝ ʌ ſȷɹʞ 📃 ⟫
  const f2fKozunu = oxemani.havecax2lani.length;
  let sakKoto = f2fKozunu;
  if ( m2fF2f > 0o0 ) {
    const SEFIVEK2FE = 0o60, L6DAVEK2FE = 0o14, F2FH6KUNI = 0o5/0o10, F2FHAVEPAT6 = [ 0o0, 0o1/0o4, 0o3/0o4, 0o7/0o10, 0o1 ], f2fVem2 = m2fF2f / 0o10, n2kKek = new THREE.Vector3();
    for ( let l6da = KOTOL6DA + 0o2/0o10, l6daKek = 0o0; l6da < -0o14/0o10; l6da += F2FH6KUNI, l6daKek++ ) for ( let sefiKek = -0o24; sefiKek <= 0o24; sefiKek++ ) {
      const vem2 = h6kuniVem2(l6daKek * 0o51 + sefiKek * 0o7 + 0o1), l6daVem2 = h6kuniVem2(l6daKek * 0o13 + sefiKek * 0o61 + 0o3);
      const tafkaq = ( sefiKek + l6daKek % 0o2 / 0o2 + vem2 / 0o2 ) * F2FH6KUNI / TEZKA5IK, sefi = Math.abs(tafkaq), l6daKoto = l6da + l6daVem2 * F2FH6KUNI / 0o2;
      if ( sefi > KP6P2KOTO || l6daKoto > f2fTlakak(sefi, w6qaL6da) - 0o2/0o10 || l6daKoto < tusXaqadi(sefi) - 0o2/0o10 || sefi < 0o24/0o100 && l6daKoto > -0o107/0o10 + w6qaL6da && l6daKoto < -0o63/0o10 + w6qaL6da ) continue;
      k2fSakCeq(oxemani, kf2K6h6({ tafkaq, l6da: l6daKoto, sahakani: 0o20/0o100 + f2fVem2 * 0o30/0o100, havepat6: F2FHAVEPAT6, kof: vepat6 => vepat6 * 0o4/0o100,
        c2w2q: () => [ vem2, 0o1, 0o0 ] }), [ 0o6/0o100, 0o6/0o100, 0o1/0o4 ], sefiKek & 0o1, l6daKoto < -0o63/0o10 + w6qaL6da);
    }
    sakKoto = oxemani.havecax2lani.length;
    const saxeni = oxemani.haxekuxa.length / 0o3;
    for ( let l6daKek = 0o0; l6daKek <= L6DAVEK2FE; l6daKek++ ) for ( let sefiKek = 0o0; sefiKek <= SEFIVEK2FE; sefiKek++ ) {
      const tafkaq = ( sefiKek / SEFIVEK2FE * 0o2 - 0o1 ) * KP6P2KOTO, sefi = Math.abs(tafkaq), tlakak = f2fTlakak(sefi, w6qaL6da), kanto = s2karanuVem2(sefi, KP6P2KOTO - 0o14/0o100, KP6P2KOTO);
      const l6da = tlakak - kanto * 0o4/0o10 + ( tusXaqadi(sefi) - 0o4/0o10 - tlakak + kanto ) * l6daKek / L6DAVEK2FE;
      n2kKek.copy(vefalTezN2k(tafkaq, Math.max(KOTOL6DA, l6da))).addScaledVector(vefalTezP6kpu(tafkaq, l6da), 0o3/0o100);
      oxemani.haxekuxa.push(n2kKek.x, n2kKek.y, n2kKek.z);
      vefalTusHax2ni(n2kKek);
      oxemani.hax2ni.push(n2kKek.x, n2kKek.y, n2kKek.z);
      oxemani.qan2k.push(0o0, 0o0);
      if ( l6daKek === 0o0 || sefiKek === 0o0 ) continue;
      const koto = saxeni + l6daKek * ( SEFIVEK2FE + 0o1 ) + sefiKek, kozunu = koto - SEFIVEK2FE - 0o1;
      oxemani.havecax2lani.push(kozunu - 0o1, koto - 0o1, kozunu, kozunu, koto - 0o1, koto);
    }
  }
  const ceq = kf2SakCeq(oxemani);
  ceq.morphAttributes.position = [ new THREE.Float32BufferAttribute(oxemani.hax2ni, 0o3) ];
  ceq.addGroup(0o0, sakKoto, 0o0);
  if ( oxemani.havecax2lani.length > sakKoto ) ceq.addGroup(sakKoto, oxemani.havecax2lani.length - sakKoto, 0o1);
  return ceq;
}

// ⟪ ſ̀ȷᴜ ſɟɔ ɭʃɹ ʃᴜ }ʃw j͑ʃᴜꞇ 📃 ⟫

interface TezSakK6h6 {
  n2k: ( vepat6: number, l6daVem2: number ) => Omit<SakN2k, "vepat6">;
  sefini: ( vepat6: number ) => number;
  kol2: number;
  sahakani: number;
  c2w2q: number;
}

// ⟨ ſ̀ȷᴜ ſɟɔ ɭʃɹ ʃᴜ }ʃw j͑ʃᴜꞇ ʌ j͑ʃᴜƽ 📃 ⟩
export function kf2TezSakHa1aq( hak6h6: readonly TezSakK6h6[] ): THREE.BufferGeometry {
  const oxemani = kf2SakOxemani(), VEK2FE = 0o4;
  for ( const { n2k, sefini, kol2, sahakani, c2w2q } of hak6h6 ) for ( let hax2pa = 0o0; hax2pa < 0o2; hax2pa++ ) for ( let kek = 0o0; kek < kol2; kek++ ) {
    const vem2 = h6kuniVem2(kek * 0o13 + hax2pa * 0o7 + 0o1), kozunu = ( kek + ( hax2pa + vem2 ) / 0o2 ) / kol2 * ( 0o1 - sahakani / 0o2 ), koto = Math.min(0o1, kozunu + sahakani * ( 0o1 + vem2 / 0o4 ));
    const xaqadi = hax2pa === 0o0 ? -0o1 : -0o1/0o10, tlakak = ( hax2pa === 0o0 ? 0o1/0o4 : 0o1 ) * ( 0o1 - c2w2q * kozunu );
    const sakSefini = Math.max(0o4/0o100, sefini(( kozunu + koto ) / 0o2) * 0o4/0o10), KOTOVEPAT6 = 0o1/0o4;
    const sakN2k = vefalHavepat6(VEK2FE, KOTOVEPAT6).map(vepat6 => {
      const sakVepat6 = kozunu + ( koto - kozunu ) * vepat6;
      return { ...n2k(sakVepat6, ( xaqadi + ( tlakak - xaqadi ) * vepat6 ) * sefini(sakVepat6) * 0o6/0o10), vepat6 };
    });
    k2fSakCeq(oxemani, sakN2k, [ sakSefini, 0o13/0o100, KOTOVEPAT6 ], kek + hax2pa, false);
  }
  return kf2SakCeq(oxemani);
}
