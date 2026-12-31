// ≺⧼ ʃᴜ j͐ʃɹ ʌ j͑ʃɔ ı],ꞇ ʌ ſɭᴜ ı],ƨɔ ⭐ ⧽≻

import type { K2paHunaq, Qox2n2kK2pa } from "./hahunaq.js";
import { kf2SexiHan2k } from "../../../skek2/p6kpu/haqoxa.js";

export type SexiN2k = [ number, number ];
export interface SexiCaqa1asa { x: number; z: number; p6zukani: number; }
export interface SexiKozunu { x: number; z: number; s2sabo: number; }

export const SEXITONA = 0o200;
export const SEXILAQN2K = 0o75 * SEXITONA;
export const SEXIP6SCA = 0o70 * SEXITONA;
export const SEXIKUBESKA5IK = 0o1240;

const CIBEVEK2FE = 0o10;

// ⟨ ֭ſɭᴜ ſןᴜȝ 📃 ⟩
const HAPAQ: readonly [ kanto: number, kaq: number, hunaq: K2paHunaq, kevKanto: number, kevKaq: number ][] = [
  [ 0o7, 0o22, "kawuk2", -0o1, 0o0 ], [ 0o22, 0o7, "kawuk2", 0o0, -0o1 ],
  [ 0o7, 0o33, "geqqa", -0o1, 0o0 ], [ 0o16, 0o33, "kasafeo", 0o1, 0o0 ],
  [ 0o33, 0o16, "geqqa", 0o0, 0o1 ], [ 0o33, 0o7, "kasafeo", 0o0, -0o1 ],
  [ 0o34, 0o34, "qaman2", 0o0, 0o1 ],
  [ 0o33, 0o45, "kap2", 0o0, 0o1 ], [ 0o45, 0o33, "kap2", 0o1, 0o0 ],
  [ 0o7, 0o61, "kap2", -0o1, 0o0 ], [ 0o61, 0o7, "kap2", 0o0, -0o1 ],
  [ 0o7, 0o51, "kap2", -0o1, 0o0 ], [ 0o51, 0o7, "kap2", 0o0, -0o1 ],
  [ 0o16, 0o51, "kap2", 0o1, 0o0 ], [ 0o51, 0o16, "kap2", 0o0, 0o1 ],
];

const HACAQA1ASA: readonly [ kanto: number, kaq: number, p6zukani: number ][] = [
  [ 0o20, 0o20, 0o1 ], [ 0o44, 0o44, 0o3 / 0o4 ],
  [ 0o16, 0o62, 0o3 / 0o4 ], [ 0o62, 0o16, 0o3 / 0o4 ],
];

const KOZUNURAQA = 0o11;

const HACSARA: readonly SexiN2k[] = [ [ 0o1, 0o1 ], [ -0o1, 0o1 ], [ -0o1, -0o1 ], [ 0o1, -0o1 ] ];

export function kf2SexiK2pojn(): Qox2n2kK2pa[] {
  const haKekkozusai: Qox2n2kK2pa[] = [ [ 0o0, 0o0, "qaman2" ] ];
  for ( const [ kanto, kaq, hunaq ] of HAPAQ ) {
    for ( const [ csaraKanto, csaraKaq ] of HACSARA ) haKekkozusai.push([ kanto * csaraKanto, kaq * csaraKaq, hunaq ]);
  }
  return haKekkozusai;
}

export function sexiS2sabo( kanto: number, kaq: number ): number {
  const paq = HAPAQ.find(paqKek => paqKek[ 0o0 ] === Math.abs(kanto) && paqKek[ 0o1 ] === Math.abs(kaq));
  if ( !paq ) return 0o0;
  return Math.atan2(paq[ 0o3 ] * Math.sign(kanto), paq[ 0o4 ] * Math.sign(kaq));
}

export function kf2SexiCaqa1asa(): SexiCaqa1asa[] {
  return HACAQA1ASA.flatMap(( [ kanto, kaq, p6zukani ] ) => HACSARA.map(( [ csaraKanto, csaraKaq ] ) =>
    ( { x: kanto * csaraKanto * SEXITONA, z: kaq * csaraKaq * SEXITONA, p6zukani } )));
}

export function kf2SexiHakozunu(): SexiKozunu[] {
  return HACSARA.map(( [ csaraKanto, csaraKaq ] ) => ( { x: KOZUNURAQA * csaraKanto * SEXITONA,
    z: KOZUNURAQA * csaraKaq * SEXITONA, s2sabo: Math.atan2(csaraKaq, csaraKanto) } ));
}

function kf2CibeHan2k( han2k: readonly SexiN2k[], ka5ik: number, haveb6kek: readonly SexiN2k[] = [] ): SexiN2k[] {
  const tseuni: SexiN2k[] = [];
  han2k.forEach(( n2k, kek ) => {
    const saxe = han2k[ kek - 0o1 ], tsiike = han2k[ kek + 0o1 ];
    if ( !saxe || !tsiike || haveb6kek.includes(n2k) ) { tseuni.push([ n2k[ 0o0 ], n2k[ 0o1 ] ]); return; }
    const saxeSahakani = Math.hypot(n2k[ 0o0 ] - saxe[ 0o0 ], n2k[ 0o1 ] - saxe[ 0o1 ]);
    const tsiikeSahakani = Math.hypot(tsiike[ 0o0 ] - n2k[ 0o0 ], tsiike[ 0o1 ] - n2k[ 0o1 ]);
    const saxeKanto = ( saxe[ 0o0 ] - n2k[ 0o0 ] ) / saxeSahakani, saxeKaq = ( saxe[ 0o1 ] - n2k[ 0o1 ] ) / saxeSahakani;
    const tsiikeKanto = ( tsiike[ 0o0 ] - n2k[ 0o0 ] ) / tsiikeSahakani, tsiikeKaq = ( tsiike[ 0o1 ] - n2k[ 0o1 ] ) / tsiikeSahakani;
    for ( let vek2fe = 0o0; vek2fe <= CIBEVEK2FE; vek2fe++ ) {
      const tafkaq = vek2fe / CIBEVEK2FE * Math.PI / 0o2;
      const saxeVem2 = ( 0o1 - Math.sin(tafkaq) ) * ka5ik, tsiikeVem2 = ( 0o1 - Math.cos(tafkaq) ) * ka5ik;
      tseuni.push([ n2k[ 0o0 ] + saxeKanto * saxeVem2 + tsiikeKanto * tsiikeVem2,
        n2k[ 0o1 ] + saxeKaq * saxeVem2 + tsiikeKaq * tsiikeVem2 ]);
    }
  });
  return tseuni;
}

// ⟨ ſןᴜ ſᶘɹ ʌ ſɭэ ֭ſɭэ 📃 ⟩
function tlunakVeb6kek( han2k: readonly SexiN2k[], haveb6kek: readonly SexiN2k[] ): SexiN2k[] {
  const tseuni: SexiN2k[] = [ han2k[ 0o0 ] ];
  for ( let kek = 0o1; kek < han2k.length; kek++ ) {
    const saxe = han2k[ kek - 0o1 ], tsiike = han2k[ kek ];
    const sahakani = Math.hypot(tsiike[ 0o0 ] - saxe[ 0o0 ], tsiike[ 0o1 ] - saxe[ 0o1 ]);
    const tikVem2 = ( n2k: SexiN2k ): number => Math.hypot(n2k[ 0o0 ] - saxe[ 0o0 ], n2k[ 0o1 ] - saxe[ 0o1 ]);
    tseuni.push(...haveb6kek.filter(n2k => {
      const saxeVem2 = tikVem2(n2k), tsiikeVem2 = Math.hypot(tsiike[ 0o0 ] - n2k[ 0o0 ], tsiike[ 0o1 ] - n2k[ 0o1 ]);
      return Math.min(saxeVem2, tsiikeVem2) > 0o1 / 0o100 && saxeVem2 + tsiikeVem2 - sahakani < 0o1 / 0o1000;
    }).sort(( xaqadi, siraq ) => tikVem2(xaqadi) - tikVem2(siraq)));
    tseuni.push(tsiike);
  }
  return tseuni;
}

// ⟨ ſɭэ ֭ſɭэ 📃 ⟩
export function kf2SexiHak6h6(): SexiN2k[][] {
  const TLAKAK = 0o27 / 0o2, TLAKAKSAHAKANI = 0o23 / 0o10, TLAKAKTAFKAQ = 0o51 / 0o100;
  // ⟨ ſןᴜ ſᶘɹ ʌ j͑ʃɔ ı],ꞇ 📃 ⟩
  const sost2Sexi = kf2SexiHan2k(TLAKAK, 0o7, 0o5 / 0o4, 0o14).flatMap(( n2k ): SexiN2k[] => {
    const tlakak = ( [ [ 0o1, 0o0 ], [ 0o0, 0o1 ], [ -0o1, 0o0 ], [ 0o0, -0o1 ] ] as SexiN2k[] )
      .find(c2w2q => Math.hypot(n2k[ 0o0 ] - c2w2q[ 0o0 ] * TLAKAK, n2k[ 0o1 ] - c2w2q[ 0o1 ] * TLAKAK) < TLAKAKSAHAKANI * 0o11 / 0o10);
    if ( !tlakak ) return [ n2k ];
    if ( Math.hypot(n2k[ 0o0 ] - tlakak[ 0o0 ] * TLAKAK, n2k[ 0o1 ] - tlakak[ 0o1 ] * TLAKAK) > 0o1 / 0o100 ) return [];
    const teru = TLAKAK - Math.cos(TLAKAKTAFKAQ) * TLAKAKSAHAKANI, kanto = Math.sin(TLAKAKTAFKAQ) * TLAKAKSAHAKANI;
    return [ -kanto, 0o0, kanto ].map(( kantoKek, kek ): SexiN2k => {
      const teruKek = kek === 0o1 ? TLAKAK : teru;
      return [ tlakak[ 0o0 ] * teruKek - tlakak[ 0o1 ] * kantoKek, tlakak[ 0o1 ] * teruKek + tlakak[ 0o0 ] * kantoKek ];
    });
  });
  const sost2Kek = Math.round(sost2Sexi.length * 0o3 / 0o20);
  const hak6h6: SexiN2k[][] = [ [ ...sost2Sexi.slice(sost2Kek), ...sost2Sexi.slice(0o0, sost2Kek + 0o1) ] ];
  const k2q2: SexiN2k[] = [ [ 0o0, 0o41 ], [ 0o23, 0o41 ], [ 0o23, 0o23 ], [ 0o41, 0o23 ], [ 0o41, -0o23 ],
    [ 0o23, -0o23 ], [ 0o23, -0o41 ], [ -0o23, -0o41 ], [ -0o23, -0o23 ], [ -0o41, -0o23 ], [ -0o41, 0o23 ],
    [ -0o23, 0o23 ], [ -0o23, 0o41 ], [ 0o0, 0o41 ] ];
  hak6h6.push(tlunakVeb6kek(kf2CibeHan2k(k2q2, 0o4, k2q2.filter(( [ kanto, kaq ] ) => Math.abs(kanto) !== Math.abs(kaq))),
    [ [ 0o41, 0o0 ], [ 0o0, -0o41 ], [ -0o41, 0o0 ] ]));
  const p6sca = SEXIP6SCA / SEXITONA;
  const hap6sca = tlunakVeb6kek(kf2CibeHan2k([ [ -0o23, 0o41 ], [ -0o23, p6sca ], [ 0o23, p6sca ], [ 0o23, 0o41 ] ], 0o5),
    [ [ -0o23, 0o53 ], [ 0o0, p6sca ], [ 0o23, 0o53 ] ]);
  const hac12tani = kf2CibeHan2k([ [ 0o23, 0o53 ], [ 0o53, 0o53 ], [ 0o53, 0o23 ] ], 0o6);
  for ( const kek of [ hap6sca, hac12tani, [ [ 0o0, 0o27 / 0o2 ], [ 0o0, 0o41 ] ], [ [ 0o0, 0o41 ], [ 0o0, p6sca ] ] ] as SexiN2k[][] ) {
    let n2kKek = kek;
    for ( let csaraKek = 0o0; csaraKek < 0o4; csaraKek++ ) {
      hak6h6.push(n2kKek);
      n2kKek = n2kKek.map(( [ kanto, kaq ] ): SexiN2k => [ -kaq, kanto ]);
    }
  }
  return hak6h6.map(han2k => han2k.map(( [ kanto, kaq ] ): SexiN2k =>
    [ kanto * SEXITONA, kaq * SEXITONA ]));
}

const KOZUKMA = 0o4 * SEXITONA, KOZUVEK2FE = 0o10, KOZUP2SOMANI = 0o6, KOZUTONA = 0o200;

const tsekeSaq = ( xaqadi: SexiN2k, siraq: SexiN2k ): boolean =>
  Math.hypot(xaqadi[ 0o0 ] - siraq[ 0o0 ], xaqadi[ 0o1 ] - siraq[ 0o1 ]) < 0o1;

// ⟨ ſɭᴜ ֭ſɭэ ʌ ſɭэ ֭ſɭэ 📃 ⟩
function kozuKek( han2k: readonly SexiN2k[], tseke: ( saxe: SexiN2k, tsiike: SexiN2k ) => boolean ): SexiN2k[] | null {
  const hakek: SexiN2k[] = [ han2k[ 0o0 ] ];
  for ( let kek = 0o1; kek < han2k.length; kek++ ) {
    const saxe = han2k[ kek - 0o1 ], tsiike = han2k[ kek ];
    const vek2fe = Math.max(0o1, Math.round(Math.hypot(tsiike[ 0o0 ] - saxe[ 0o0 ], tsiike[ 0o1 ] - saxe[ 0o1 ]) / KOZUTONA));
    for ( let vek2feKek = 0o1; vek2feKek <= vek2fe; vek2feKek++ ) hakek.push([
      saxe[ 0o0 ] + ( tsiike[ 0o0 ] - saxe[ 0o0 ] ) * vek2feKek / vek2fe, saxe[ 0o1 ] + ( tsiike[ 0o1 ] - saxe[ 0o1 ] ) * vek2feKek / vek2fe ]);
  }
  for ( let kozu = 0o1; kozu <= KOZUVEK2FE; kozu++ ) {
    const tseuni = hakek.map(( n2k, kek ): SexiN2k => {
      const vem2 = 0o1 - KOZUKMA * kozu / KOZUVEK2FE * Math.sin(Math.PI * kek / ( hakek.length - 0o1 )) / Math.max(0o1, Math.hypot(n2k[ 0o0 ], n2k[ 0o1 ]));
      return [ n2k[ 0o0 ] * vem2, n2k[ 0o1 ] * vem2 ];
    });
    if ( tseuni.every(( n2k, kek ) => kek === 0o0 || tseke(tseuni[ kek - 0o1 ], n2k)) ) return tseuni;
  }
  return null;
}

/* ſɭᴜ ֭ſɭэ ʌ ſɭэ ֭ſɭэ */
function kozuHak6h6( han2k: readonly SexiN2k[], haveb6kek: readonly SexiN2k[], tseke: ( saxe: SexiN2k, tsiike: SexiN2k ) => boolean ): SexiN2k[] {
  const hatseke = han2k.map(( n2k, kek ) => kek === 0o0 || tseke(han2k[ kek - 0o1 ], n2k));
  const tseuni: SexiN2k[] = [ han2k[ 0o0 ] ];
  for ( let kek = 0o1; kek < han2k.length; kek++ ) {
    if ( hatseke[ kek ] ) { tseuni.push(han2k[ kek ]); continue; }
    let tlakak = kek;
    while ( tlakak + 0o1 < han2k.length && !hatseke[ tlakak + 0o1 ] ) tlakak++;
    let kozuni: SexiN2k[] | null = null, saxe = kek - 0o1, sai = tlakak;
    for ( let p2somani = 0o0; p2somani < KOZUP2SOMANI * KOZUP2SOMANI && !kozuni; p2somani++ ) {
      saxe = kek - 0o1 - p2somani % KOZUP2SOMANI; sai = tlakak + Math.floor(p2somani / KOZUP2SOMANI);
      if ( saxe < 0o0 || sai >= han2k.length ) continue;
      if ( han2k.slice(saxe + 0o1, sai).some(n2k => haveb6kek.some(veb6kek => tsekeSaq(n2k, veb6kek))) ) continue;
      kozuni = kozuKek(han2k.slice(saxe, sai + 0o1), tseke);
    }
    if ( kozuni ) {
      while ( tseuni.length > 0o1 && tseuni[ tseuni.length - 0o1 ] !== han2k[ saxe ] ) tseuni.pop();
      tseuni.push(...kozuni.slice(0o1, -0o1), han2k[ sai ]);
      kek = sai;
      continue;
    }
    tseuni.push(...han2k.slice(kek, tlakak + 0o1));
    kek = tlakak;
  }
  return tseuni;
}

/* ſɭэ ֭ſɭэ ʌ ſןᴜ ſᶘɹ
@returns ſɭэ ֭ſɭэ */
function tamc2kHak6h6( hak6h6: SexiN2k[][] ): SexiN2k[][] {
  const tikSahakani = ( han2k: SexiN2k[] ): number => sexiHak6h6Sahakani([ han2k ]);
  const tsekeN2k = ( n2k: SexiN2k, han2k: SexiN2k[] ): boolean =>
    han2k.some(tsiike => tsekeSaq(n2k, tsiike));
  const tsekeTamc2k = ( xaqadi: SexiN2k[], siraq: SexiN2k[] ): boolean =>
    [ xaqadi[ 0o0 ], xaqadi[ xaqadi.length - 0o1 ] ].some(n2k => tsekeN2k(n2k, siraq))
    || [ siraq[ 0o0 ], siraq[ siraq.length - 0o1 ] ].some(n2k => tsekeN2k(n2k, xaqadi));
  let kma: SexiN2k[][] = [], kmaSahakani = 0o0;
  const nex2ca = new Set(hak6h6);
  for ( const saxe of hak6h6 ) {
    if ( !nex2ca.delete(saxe) ) continue;
    const hatamc2k = [ saxe ];
    for ( const xaqadi of hatamc2k ) {
      for ( const siraq of [ ...nex2ca ] ) {
        if ( !tsekeTamc2k(xaqadi, siraq) ) continue;
        nex2ca.delete(siraq);
        hatamc2k.push(siraq);
      }
    }
    const sahakani = hatamc2k.reduce(( vem2, han2k ) => vem2 + tikSahakani(han2k), 0o0);
    if ( sahakani > kmaSahakani ) { kma = hatamc2k; kmaSahakani = sahakani; }
  }
  return hak6h6.filter(han2k => kma.includes(han2k));
}

// ⟨ ſɭɔƽ ʌ ſɭэ ֭ſɭэ 📃 ⟩
export function sukf2qiSexiHak6h6( hak6h6: readonly SexiN2k[][], tseke: ( saxe: SexiN2k, tsiike: SexiN2k ) => boolean,
  tsekeC2kanu: ( saxe: SexiN2k, tsiike: SexiN2k ) => boolean ): { hak6h6: SexiN2k[][]; hac2kanu: SexiN2k[][] } {
  const tseuni: SexiN2k[][] = [], hac2kanu: SexiN2k[][] = [];
  const haveb6kek = hak6h6.flatMap(han2k => [ han2k[ 0o0 ], han2k[ han2k.length - 0o1 ] ]);
  for ( const han2kKek of hak6h6 ) {
    const han2k = kozuHak6h6(han2kKek, haveb6kek, tseke);
    const hakek: SexiN2k[] = [ han2k[ 0o0 ] ];
    for ( let kek = 0o1; kek < han2k.length; kek++ ) {
      const saxe = han2k[ kek - 0o1 ], tsiike = han2k[ kek ];
      const vek2fe = Math.max(0o1, Math.round(Math.hypot(tsiike[ 0o0 ] - saxe[ 0o0 ], tsiike[ 0o1 ] - saxe[ 0o1 ]) / ( SEXITONA * 0o6 )));
      for ( let vek2feKek = 0o1; vek2feKek <= vek2fe; vek2feKek++ ) {
        const vem2 = vek2feKek / vek2fe;
        hakek.push([ saxe[ 0o0 ] + ( tsiike[ 0o0 ] - saxe[ 0o0 ] ) * vem2, saxe[ 0o1 ] + ( tsiike[ 0o1 ] - saxe[ 0o1 ] ) * vem2 ]);
      }
    }
    const hanama: SexiN2k[][] = [];
    let nama: SexiN2k[] = [ hakek[ 0o0 ] ];
    for ( let kek = 0o1; kek < hakek.length; kek++ ) {
      if ( tseke(hakek[ kek - 0o1 ], hakek[ kek ]) ) { nama.push(hakek[ kek ]); continue; }
      if ( nama.length > 0o1 ) hanama.push(nama);
      nama = [ hakek[ kek ] ];
    }
    if ( nama.length > 0o1 ) hanama.push(nama);
    if ( hanama.length === 0o1 && hanama[ 0o0 ].length === hakek.length ) { tseuni.push(han2k.map(( n2k ): SexiN2k => [ n2k[ 0o0 ], n2k[ 0o1 ] ])); continue; }
    // ⟨ }ʃɹƽ ʌ ſɭэ ֭ſɭэ 📃 ⟩
    const hasaxe = [ hakek[ 0o0 ], ...hanama.map(kek => kek[ kek.length - 0o1 ]) ];
    const hatsiike = [ ...hanama.map(kek => kek[ 0o0 ]), hakek[ hakek.length - 0o1 ] ];
    hasaxe.forEach(( saxe, kek ) => { if ( saxe !== hatsiike[ kek ] && tsekeC2kanu(saxe, hatsiike[ kek ]) ) hac2kanu.push([ saxe, hatsiike[ kek ] ]); });
    const xaqadi = hanama[ 0o0 ], z2hak = hanama[ hanama.length - 0o1 ];
    if ( hanama.length > 0o1 && xaqadi[ 0o0 ][ 0o0 ] === z2hak[ z2hak.length - 0o1 ][ 0o0 ]
      && xaqadi[ 0o0 ][ 0o1 ] === z2hak[ z2hak.length - 0o1 ][ 0o1 ] ) {
      hanama[ 0o0 ] = [ ...z2hak, ...xaqadi.slice(0o1) ];
      hanama.pop();
    }
    tseuni.push(...hanama);
  }
  const tsekeTamc2k = ( n2k: SexiN2k ): boolean => tseuni.some(han2k => han2k.some(tsiike => tsekeSaq(n2k, tsiike)));
  const hatamc2k = tamc2kHak6h6([ ...tseuni, ...hac2kanu.filter(han2k => han2k.every(tsekeTamc2k)) ]);
  return { hak6h6: hatamc2k.filter(han2k => !hac2kanu.includes(han2k)), hac2kanu: hatamc2k.filter(han2k => hac2kanu.includes(han2k)) };
}

export function sexiHak6h6Sahakani( hak6h6: readonly SexiN2k[][] ): number {
  let sahakani = 0o0;
  for ( const han2k of hak6h6 ) {
    for ( let kek = 0o1; kek < han2k.length; kek++ )
      sahakani += Math.hypot(han2k[ kek ][ 0o0 ] - han2k[ kek - 0o1 ][ 0o0 ], han2k[ kek ][ 0o1 ] - han2k[ kek - 0o1 ][ 0o1 ]);
  }
  return sahakani;
}

// ⟨ ſןᴜ ſᶘɹ ʌ ſɭэ ֭ſɭэ 📃 ⟩
export function sexiHatlakak( hak6h6: readonly SexiN2k[][] ): { n2k: SexiN2k; c2w2q: SexiN2k }[] {
  const tseuni: { n2k: SexiN2k; c2w2q: SexiN2k }[] = [];
  for ( const c2w2q of [ [ 0o0, 0o1 ], [ 0o0, -0o1 ], [ 0o1, 0o0 ], [ -0o1, 0o0 ] ] as SexiN2k[] ) {
    const n2k: SexiN2k = [ c2w2q[ 0o0 ] * SEXIP6SCA, c2w2q[ 0o1 ] * SEXIP6SCA ];
    const tseke = hak6h6.some(han2k => han2k.some(( tsiike, kek ) => {
      const saxe = han2k[ kek - 0o1 ];
      if ( !saxe ) return false;
      const kanto = tsiike[ 0o0 ] - saxe[ 0o0 ], kaq = tsiike[ 0o1 ] - saxe[ 0o1 ];
      const vem2 = Math.max(0o0, Math.min(0o1, ( ( n2k[ 0o0 ] - saxe[ 0o0 ] ) * kanto + ( n2k[ 0o1 ] - saxe[ 0o1 ] ) * kaq )
        / Math.max(0o1, kanto * kanto + kaq * kaq)));
      return Math.hypot(saxe[ 0o0 ] + kanto * vem2 - n2k[ 0o0 ], saxe[ 0o1 ] + kaq * vem2 - n2k[ 0o1 ]) < 0o1;
    }));
    if ( tseke ) tseuni.push({ n2k, c2w2q });
  }
  return tseuni;
}
