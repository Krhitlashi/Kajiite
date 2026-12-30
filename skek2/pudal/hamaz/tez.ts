// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ɭʃɔƴ 📃 ⧽≻

import * as THREE from "three";
import { kf2Bufehazace, vakox2qKefoHakek } from "../../p6kpu/hakox2q.js";
import { n2kFkabe, kf2FkabeCeq } from "./haqoxa.js";
import { WOPOL6DA } from "./havecax2l.js";
import { T2BANUL6DA, T2BANUSEFIH6KUNI, T2BANUL6DAH6KUNI, T2BANUJUFUH6KUNI, T2BANUSEFINI, TLAPIIWUPOSAIP2SOMANI, TLAPIIWUPOSAIL6DA, TLAPIIWUPOSAIFKABE, TLAPIIWUPOSAISAK, TLAPIIWUPOSAISEFINI, TLAPIIWUPOSAITERU, TU5EKANIT2BANUSAISEFINI, TU5EKANIT2BANUSAIKOF, T2BANUKOF, T2BANUKE1E, T2BANUXAQADIPAL6, TEZVEK2FE, t2banuPukaz } from "./t2banu.js";
import { s2karanuVem2 } from "./han2k.js";
import { kf2TezSakHa1aq } from "./m2f.js";
import type { TezHunaq } from "./soqhunaq.js";
import { LUKFENUHASAK, vefalLukfenuQan2k, vefalTezQan2k } from "./tez-cac2sex.js";

function tezKozunu(sefiH6kuni: number, l6daH6kuni: number, jufuH6kuni: number)
  : [ THREE.Vector3, THREE.Vector3, THREE.Vector3 ] {
  const p6kpu = new THREE.Vector3(sefiH6kuni, l6daH6kuni, jufuH6kuni).normalize();
  const tapu = new THREE.Vector3(0o0, 0o1, 0o0).cross(p6kpu).normalize();
  return [ tapu, p6kpu.clone().cross(tapu).normalize(), p6kpu ];
}

// ⟨ ɭʃɹ ʃᴜ }ʃw ʌ j͑ʃɹ ſɭᴜ ɽ͑ʃ'ᴜ }ʃw 📃 ⟩
interface T2banuSost2 {
  tapu: THREE.Vector3;
  l6daC2w2q: THREE.Vector3;
  p6kpu: THREE.Vector3;
  kozunu: THREE.Vector3;
  h0sef: number;
  h01elu: number;
  sefini: number;
  l6da: number;
  k2fL6da: ( l6da: number ) => number;
}

const vefalT2banuN2k = ( hunaq: TezHunaq ): [ sefi: number, l6da: number ] =>
  [ T2BANUSEFIH6KUNI + hunaq.t2banuH6kuni, T2BANUL6DAH6KUNI + hunaq.t2banuL6da ];

function vefalT2banuSost2( c2w2q: number, hunaq: TezHunaq ): T2banuSost2 {
  const [ sefi, l6da ] = vefalT2banuN2k(hunaq), s2sabo = c2w2q * ( T2BANUKE1E + hunaq.t2banuKe1e );
  const [ tapu, l6daC2w2q, p6kpu ] = tezKozunu(c2w2q * sefi, l6da, T2BANUJUFUH6KUNI);
  const [ kozunu ] = tlapiiwuposaiCeq(c2w2q * sefi, l6da, T2BANUJUFUH6KUNI);
  return { tapu, l6daC2w2q, p6kpu, kozunu, h0sef: Math.cos(s2sabo), h01elu: Math.sin(s2sabo),
    sefini: T2BANUSEFINI * hunaq.t2banuPal6 * hunaq.t2banuSefini, l6da: T2BANUL6DA * hunaq.t2banuPal6 * hunaq.t2banuKab6,
    k2fL6da: l6daKek => l6daKek > 0o0 ? hunaq.t2banuTlakak : hunaq.t2banuXaqadi };
}

function t2banuN2k( sost2: T2banuSost2, sefi: number, l6daSost2: number, kof: number ): THREE.Vector3 {
  const l6da = l6daSost2 * sost2.k2fL6da(l6daSost2);
  return sost2.kozunu.clone().addScaledVector(sost2.tapu, sefi * sost2.h0sef)
    .addScaledVector(sost2.l6daC2w2q, sefi * sost2.h01elu + l6da).addScaledVector(sost2.p6kpu, kof);
}

export function kf2T2banu( c2w2q: number, hunaq: TezHunaq ): THREE.BufferGeometry {
  const sost2 = vefalT2banuSost2(c2w2q, hunaq), fkabeVek2fe = 0o100, HAX2PA = [ 0o1, 0o7/0o10, 0o6/0o10, 0o5/0o10, 0o4/0o10, 0o2/0o10 ];
  const n2kWerek2p2: number[] = [], qan2k: number[] = [], qan2kSefi = ( 0o2 + c2w2q ) / 0o4;
  for ( const pal6 of HAX2PA ) for ( let bahaskek2 = 0o0; bahaskek2 < fkabeVek2fe; bahaskek2++ ) {
    const vepat6 = bahaskek2 / fkabeVek2fe * Math.PI * 0o2, sefi = Math.cos(vepat6), tlakakP2sa = Math.sin(vepat6) > 0o0;
    const l6da = t2banuPukaz(sefi * c2w2q, tlakakP2sa) * ( tlakakP2sa ? pal6 : -pal6 );
    n2kWerek2p2.push(...t2banuN2k(sost2, sefi * pal6 * sost2.sefini, l6da * sost2.l6da, T2BANUKOF * ( 0o1 - pal6 * pal6 )).toArray());
    qan2k.push(qan2kSefi + sefi * pal6 / 0o4, 0o1/0o2 + l6da / 0o2);
  }
  n2kWerek2p2.push(...t2banuN2k(sost2, 0o0, 0o0, T2BANUKOF).toArray());
  qan2k.push(qan2kSefi, 0o1/0o2);
  const bahaskek2Oxemani: number[] = [];
  for ( let hax2paKek = 0o0; hax2paKek < HAX2PA.length; hax2paKek++ ) for ( let bahaskek2 = 0o0; bahaskek2 < fkabeVek2fe; bahaskek2++ ) {
    const saxeni = hax2paKek * fkabeVek2fe, bahaskek2Koto = ( bahaskek2 + 0o1 ) % fkabeVek2fe, n2kT2xadi = saxeni + fkabeVek2fe + bahaskek2;
    if ( hax2paKek + 0o1 === HAX2PA.length ) bahaskek2Oxemani.push(saxeni + bahaskek2, saxeni + bahaskek2Koto, saxeni + fkabeVek2fe);
    else bahaskek2Oxemani.push(saxeni + bahaskek2, saxeni + bahaskek2Koto, n2kT2xadi, saxeni + bahaskek2Koto, saxeni + fkabeVek2fe + bahaskek2Koto, n2kT2xadi);
  }
  return kf2Bufehazace(n2kWerek2p2, bahaskek2Oxemani, { qan2k, tom6nu: Array.from({ length: n2kWerek2p2.length / 0o3 }, () => sost2.p6kpu.toArray()).flat() });
}

// ⟪ ɭʃw ſɭˬɔƽ ꞁȷ̀ᴜ }ʃꞇ ɭʃɹ ʃᴜ }ʃw j͑ʃᴜꞇ ʌ ſȷᴜ ɭʃᴜ 📃 ⟫

const FATATERU = 0o107/0o100, FATAPSAZ = -0o74/0o100, HAFATA = [ 0o0, 0o1/0o2, 0o1 ];

const fataL6da = ( fata: number ): number => FATATERU + ( FATAPSAZ - FATATERU ) * fata;
const fataPukaz = ( sefi: number, l6da: number ): number => l6da * t2banuPukaz(sefi, l6da > 0o0);

function fataKof( sefi: number, l6da: number ): number {
  const naxo = 0o3/0o2, h6kuni = Math.pow(Math.pow(Math.abs(sefi), naxo) + Math.pow(Math.abs(l6da > 0o0 ? l6da : l6da / T2BANUXAQADIPAL6), naxo), 0o1 / naxo);
  return T2BANUKOF * ( 0o1 - Math.pow(Math.min(0o1, h6kuni), 0o2) );
}

// ⟨ ſȷᴜ ɭʃᴜ ʌ ſɟɔȝ 📃 ⟩
export function kf2Tu5ekanit2banusai( hunaq: TezHunaq ): THREE.BufferGeometry {
  const SEFIVEK2FE = 0o30, L6DAVEK2FE = 0o14, KOF = 0o3/0o20;
  const tom6nu: number[] = [], havecax2lani: number[] = [], hahaxekuxa: number[][] = HAFATA.map(() => []);
  for ( const c2w2q of [ -0o1, 0o1 ] ) {
    const sost2 = vefalT2banuSost2(c2w2q, hunaq), saxeni = tom6nu.length / 0o3;
    for ( let l6daKek = 0o0; l6daKek <= L6DAVEK2FE; l6daKek++ ) for ( let sefiKek = 0o0; sefiKek <= SEFIVEK2FE; sefiKek++ ) {
      const sefi = -Math.cos(sefiKek / SEFIVEK2FE * Math.PI);
      HAFATA.forEach(( fata, kek ) => {
        const l6da = fataPukaz(sefi * c2w2q, FATATERU + ( fataL6da(fata) - FATATERU ) * l6daKek / L6DAVEK2FE);
        hahaxekuxa[kek].push(...t2banuN2k(sost2, sefi * sost2.sefini * 0o102/0o100, l6da * sost2.l6da, fataKof(sefi, l6da) + KOF * Math.min(0o1, l6daKek)).toArray());
      });
      const l6daKoto = fataPukaz(sefi * c2w2q, FATATERU + ( FATAPSAZ - FATATERU ) * l6daKek / L6DAVEK2FE);
      tom6nu.push(...sost2.p6kpu.clone().addScaledVector(sost2.tapu, sefi / 0o4).addScaledVector(sost2.l6daC2w2q, l6daKoto / 0o3).normalize().toArray());
      if ( l6daKek === 0o0 || sefiKek === 0o0 ) continue;
      const kek = saxeni + l6daKek * ( SEFIVEK2FE + 0o1 ) + sefiKek, hafe = kek - SEFIVEK2FE - 0o1;
      havecax2lani.push(kek - 0o1, kek, hafe, kek - 0o1, hafe, hafe - 0o1);
    }
  }
  const ceq = kf2Bufehazace(hahaxekuxa[0o0], havecax2lani, { tom6nu });
  ceq.morphAttributes.position = hahaxekuxa.slice(0o1).map(haxekuxa => new THREE.Float32BufferAttribute(haxekuxa, 0o3));
  return ceq;
}

// ⟨ ſȷᴜ ɭʃᴜ ʌ j͑ʃᴜƽ 📃 ⟩
export function kf2Tu5ekanit2banusaiSak( hunaq: TezHunaq ): THREE.BufferGeometry {
  const KOF = 0o3/0o20, SAKVEK2FE = 0o24;
  const hahazace = HAFATA.map(fata => vakox2qKefoHakek([ -0o1, 0o1 ].map(c2w2q => {
    const sost2 = vefalT2banuSost2(c2w2q, hunaq), sakN2k: THREE.Vector3[] = [], sefiniOxemani: number[] = [];
    for ( let bahaskek2 = 0o0; bahaskek2 < SAKVEK2FE - 0o1; bahaskek2++ ) {
      const sefi = -Math.cos(bahaskek2 / SAKVEK2FE * Math.PI), l6da = fataPukaz(sefi, Math.min(0o1, fataL6da(fata))), tsiitaniVem2 = Math.pow(Math.abs(sefi), 0o6);
      sakN2k.push(t2banuN2k(sost2, sefi * c2w2q * sost2.sefini, l6da * sost2.l6da, fataKof(sefi, l6da) + KOF * fata * 0o13/0o10));
      sefiniOxemani.push(TU5EKANIT2BANUSAISEFINI * hunaq.t2banuPal6 * ( 0o66/0o100 + Math.pow(( 0o1 + sefi ) / 0o2, 0o3) * 0o70/0o100 ) * ( 0o1 - tsiitaniVem2 * ( sefi < 0o0 ? 0o4/0o10 : 0o2/0o10 ) ));
    }
    // ⟨ ɭʃɹ ʃᴜ }ʃw ʌ ſᶘɹ ɭʃᴜ }ʃꞇ 📃 ⟩
    const vefalKoto = ( hahan2k: readonly ( readonly [ sefi: number, l6da: number, sefini: number ] )[] ): void => hahan2k.forEach(( [ sefi, l6da, sefini ] ) => {
      sakN2k.push(t2banuN2k(sost2, c2w2q * sost2.sefini * sefi, sost2.l6da * ( 0o1 - fata * 0o2 ) * l6da, 0o0));
      sefiniOxemani.push(TU5EKANIT2BANUSAISEFINI * hunaq.t2banuPal6 * sefini);
    });
    vefalKoto([ [ 0o112/0o100, 0o4/0o100, 0o70/0o100 ], [ 0o124/0o100, 0o3/0o100, 0o34/0o100 ], [ 0o134/0o100, 0o6/0o100, 0o14/0o100 ] ]);
    const kf2Sak = (): THREE.BufferGeometry => kf2TezSak(sakN2k, sakN2k.map(() => sost2.p6kpu), sefiniOxemani, TU5EKANIT2BANUSAIKOF), sak = kf2Sak();
    sakN2k.length = sefiniOxemani.length = 0o0;
    vefalKoto([ [ 0o76/0o100, 0o1/0o100, 0o50/0o100 ], [ 0o107/0o100, -0o6/0o100, 0o34/0o100 ], [ 0o115/0o100, -0o14/0o100, 0o13/0o100 ] ]);
    return vakox2qKefoHakek([ sak, kf2Sak() ]);
  })));
  hahazace[0o0].morphAttributes.position = hahazace.slice(0o1).map(hazace => hazace.getAttribute("position"));
  return hahazace[0o0];
}

// ⟨ ᶅſɜ ſןɜ ʌ j͐ʃэ ɭ(ᴜ 📃 ⟩
export function vefalQaroxema( l6da: number ): [ sefi: number, jufu: number, jufuSost2: number ] {
  const hal6da = WOPO3AC2WUC2SAIQAROXEMAOXEMANI, kek = Math.max(0o1, hal6da.findIndex(( [ koto ] ) => koto <= l6da)), kozunu = hal6da[kek - 0o1], koto = hal6da[kek];
  const vepat6 = Math.max(0o0, Math.min(0o1, ( kozunu[0o0] - l6da ) / ( kozunu[0o0] - koto[0o0] ))), k2f = ( bahaskek2: number ): number => kozunu[bahaskek2] + ( koto[bahaskek2] - kozunu[bahaskek2] ) * vepat6;
  return [ k2f(0o1) * WOPOSEFIVEM2, k2f(0o2) * WOPOJUFUVEM2, k2f(0o3) ];
}

export function tlapiiwuposaiCeq(sefiH6kuni: number, l6daH6kuni: number, jufuH6kuni: number)
  : [ THREE.Vector3, THREE.Vector3 ] {
  const [ ka5ikSefi, ka5ikJufu, jufuH6kuniVem2 ] = vefalQaroxema(l6daH6kuni);
  const h0sefVem2 = 0o1 / Math.hypot(sefiH6kuni / ka5ikSefi, jufuH6kuni / ka5ikJufu);
  return [ new THREE.Vector3(sefiH6kuni * h0sefVem2, WOPOL6DA + l6daH6kuni, jufuH6kuni * h0sefVem2 + jufuH6kuniVem2),
    new THREE.Vector3(sefiH6kuni, l6daH6kuni, jufuH6kuni).normalize() ];
}

function kf2TezSak(sost2: THREE.Vector3[], p6kpuOxemani: THREE.Vector3[],
  sefini: number[], kof: number): THREE.BufferGeometry {
  const vek2fe = 0o4;
  const n2kWerek2p2: number[] = [];
  const qan2k: number[] = [];
  const bahaskek2Oxemani: number[] = [];
  for ( let bahaskek2 = 0o0; bahaskek2 < sost2.length; bahaskek2++ ) {

    const sost2Kozunu = sost2[Math.max(0o0, bahaskek2 - 0o1)];
    const sost2Ksoz = sost2[Math.min(sost2.length - 0o1, bahaskek2 + 0o1)];
    const sakC2w2q = sost2Ksoz.clone().sub(sost2Kozunu).normalize();
    const p6kpu = p6kpuOxemani[bahaskek2];
    const sakSefi = new THREE.Vector3().crossVectors(p6kpu, sakC2w2q).normalize();
    const p2somaniSefini = sefini[bahaskek2] * 0o40, p2somaniKof = kof * 0o1/0o2;
    for ( const [ sefiVem2, kofVem2 ] of [ [ 0o1, 0o1 ], [ -0o1, 0o1 ], [ -0o1, -0o1 ], [ 0o1, -0o1 ] ] ) {
      n2kWerek2p2.push(sost2[bahaskek2].x + sakSefi.x * sefiVem2 * p2somaniSefini + p6kpu.x * kofVem2 * p2somaniKof,
        sost2[bahaskek2].y + sakSefi.y * sefiVem2 * p2somaniSefini + p6kpu.y * kofVem2 * p2somaniKof,
        sost2[bahaskek2].z + sakSefi.z * sefiVem2 * p2somaniSefini + p6kpu.z * kofVem2 * p2somaniKof);

      qan2k.push(bahaskek2 / ( sost2.length - 0o1 ), 0o1/0o2 + kofVem2 * 0o1/0o2);
    }
  }
  for ( let bahaskek2 = 0o0; bahaskek2 + 0o1 < sost2.length; bahaskek2++ ) {
    for ( let bahaskek2P2sadi = 0o0; bahaskek2P2sadi < vek2fe; bahaskek2P2sadi++ ) {
      const kekKozunu = bahaskek2 * vek2fe + bahaskek2P2sadi, kekKoto = bahaskek2 * vek2fe + ( bahaskek2P2sadi + 0o1 ) % vek2fe;
      const n2kT2xadi = ( bahaskek2 + 0o1 ) * vek2fe + bahaskek2P2sadi, jufuP2somani = ( bahaskek2 + 0o1 ) * vek2fe + ( bahaskek2P2sadi + 0o1 ) % vek2fe;
      bahaskek2Oxemani.push(kekKozunu, kekKoto, n2kT2xadi, kekKoto, jufuP2somani, n2kT2xadi);
    }
  }
  return kf2Bufehazace(n2kWerek2p2, bahaskek2Oxemani, { qan2k });
}

export function kf2TezSakOxemani( hunaq: TezHunaq ): THREE.BufferGeometry {
  const [ sefiT2banu, l6da ] = vefalT2banuN2k(hunaq), sefi = sefiT2banu + hunaq.tezSakH6kuni, pal6 = hunaq.t2banuPal6;
  return kf2TezSakHa1aq(hunaq.tezSakKek === 0o0 ? [] : [ -0o1, 0o1 ].map(c2w2q => {
    const [ tapu, l6daC2w2q ] = tezKozunu(c2w2q * sefi, l6da, T2BANUJUFUH6KUNI);
    const kozunu = new THREE.Vector3(c2w2q * sefi, l6da, T2BANUJUFUH6KUNI);
    return {
      kol2: hunaq.tezSakKek, sahakani: hunaq.tezSakSahakani, c2w2q: hunaq.tezSakC2w2q,
      n2k: ( vepat6, l6daVem2 ) => {
        const h01eluVem2 = -0o1 + 0o2 * vepat6;
        const n2k = kozunu.clone()
          .addScaledVector(tapu, c2w2q * h01eluVem2 * TLAPIIWUPOSAIP2SOMANI * pal6 * hunaq.tezSakSefini)
          .addScaledVector(l6daC2w2q, TLAPIIWUPOSAIL6DA * pal6 * ( 0o1 + hunaq.t2banuKab6 * hunaq.t2banuTlakak ) / 0o2 + hunaq.tezSakL6da + ( TLAPIIWUPOSAIFKABE + hunaq.tezSakFkabe ) * ( 0o1 - h01eluVem2 * h01eluVem2 )
            - ( TLAPIIWUPOSAISAK - hunaq.tezSakKe1e ) * h01eluVem2 + l6daVem2);
        const [ soza, p6kpu ] = tlapiiwuposaiCeq(n2k.x, n2k.y, n2k.z);
        return { n2k: soza.addScaledVector(p6kpu, TLAPIIWUPOSAITERU), p6kpu };
      },
      sefini: vepat6 => {
        const h01eluVem2 = -0o1 + 0o2 * vepat6;
        return TLAPIIWUPOSAISEFINI * 0o40 * hunaq.tezSakKof * ( 0o1 - 0o3/0o4 * h01eluVem2 * h01eluVem2 );
      },
    };
  }));
}

// ⟪ }ʃᴜƴ ꞁȷ̀ᴜ }ʃw 📃 ⟫

const NAZANUXAQADI = -0o52/0o10, NAZANUL6DA = 0o61/0o10, NAZANUKOF = 0o16/0o10, NAZANUKOTO = 0o10/0o100, NAZANUSEFINI = 0o25/0o10, TOM6NUVEM2 = 0o64/0o100;
const NAZANUP2SOMANI = [ 0o122/0o100, 0o13/0o100 ] as const, NAZANUP2SOMANIPAL6 = [ 0o56/0o100, 0o15/0o100 ] as const, NAZANUP2SOMANIKOF = 0o37/0o100;
const vefalFkabeKof = ( vem2: number, sost2: number, h6kuni: number ): number => Math.exp(-( vem2 - sost2 ) * ( vem2 - sost2 ) / ( h6kuni * h6kuni ));

const vefalNazanuKotoL6da = ( hunaq: TezHunaq ): number => Math.max(0o3/0o100, NAZANUKOTO + hunaq.nazanuKotoL6da * 0o6/0o10);

const vefalNazanuVem2 = ( vem2: number, kotoL6da: number ): number => vem2 < kotoL6da ? vem2 / kotoL6da * NAZANUKOTO : NAZANUKOTO + ( vem2 - kotoL6da ) / ( 0o1 - kotoL6da ) * ( 0o1 - NAZANUKOTO );
const vefalNazanuQan2k = ( sefi: number, vem2: number, kotoL6da: number ): [ number, number ] => vefalTezQan2k(sefi * NAZANUSEFINI, NAZANUXAQADI + vefalNazanuVem2(vem2, kotoL6da) * NAZANUL6DA);

// ⟨ }ʃᴜƴ ꞁȷ̀ᴜ }ʃw ʌ ſןɔ˞ᴜƴ 📃 ⟩
const vefalXaqadiSost2 = ( kanto: number, vem2: number ): number => ( 0o22/0o100 * vefalFkabeKof(kanto, 0o57/0o100, 0o20/0o100) + 0o6/0o100 * s2karanuVem2(kanto, 0o60/0o100, 0o110/0o100)
  + 0o13/0o10 * Math.pow(Math.max(0o0, Math.min(0o1, kanto - 0o134/0o100)), 0o2)
  + 0o7/0o100 * s2karanuVem2(kanto, 0o24/0o100, 0o130/0o100) ) * s2karanuVem2(-vem2, -0o30/0o100, 0o0);

function k2fTom6nuVem2( ceq: THREE.BufferGeometry, p6kpu: THREE.Vector3, vem2 = TOM6NUVEM2 ): THREE.BufferGeometry {
  const tom6nu = ceq.getAttribute("normal"), tom6nuKek = new THREE.Vector3();
  for ( let kek = 0o0; kek < tom6nu.count; kek++ ) {
    tom6nuKek.fromBufferAttribute(tom6nu, kek);
    tom6nuKek.lerp(p6kpu, vem2 * Math.max(0o0, tom6nuKek.dot(p6kpu))).normalize();
    tom6nu.setXYZ(kek, tom6nuKek.x, tom6nuKek.y, tom6nuKek.z);
  }
  return ceq;
}

type NazanuN2k = ( sefi: number, vem2: number, kof?: number ) => THREE.Vector3;

// ⟨ }ʃᴜƴ ꞁȷ̀ᴜ }ʃw ʌ j͑ʃп́ɔ ſɭɜʞ ꞁȷ̀ᴜ }ʃꞇ 📃 ⟩
function nazanuL6daKof( vem2: number ): number {
  const xaqadiVem2 = vem2 / NAZANUKOTO, tlakakVem2 = Math.max(0o0, ( 0o1 - vem2 ) / ( 0o1 - NAZANUKOTO ));
  if ( xaqadiVem2 <= 0o0 ) return 0o14/0o100 * s2karanuVem2(xaqadiVem2, -0o4/0o10, 0o0);
  const xaqadi = 0o14/0o100 + 0o64/0o100 * Math.sqrt(0o1 - Math.pow(0o1 - Math.min(0o1, xaqadiVem2), 0o2)) + 0o10/0o100 * Math.max(0o0, xaqadiVem2 - 0o1);
  const tlakak = Math.max(0o1/0o1000, ( 0o13/0o100 + Math.pow(tlakakVem2, 0o20/0o10) * 0o102/0o100 ) * s2karanuVem2(tlakakVem2, -0o1/0o100, 0o16/0o100));
  return Math.pow(Math.pow(xaqadi, -0o6) + Math.pow(tlakak, -0o6), -0o1/0o6);
}

// ⟨ }ʃᴜƴ ꞁȷ̀ᴜ }ʃw ʌ ſɟɔȝ 📃 ⟩
function vefalNazanuN2k( hunaq: TezHunaq ): NazanuN2k {
  const xaqadi = NAZANUXAQADI + hunaq.nazanuSost2, l6daPal6 = NAZANUL6DA * hunaq.nazanuL6da, kotoL6da = vefalNazanuKotoL6da(hunaq);
  return ( sefi, vem2, kofSost2 = 0o0 ) => {
    const l6da = xaqadi + vem2 * l6daPal6, kotoVem2 = vefalNazanuVem2(vem2, kotoL6da);
    const p6sVem2 = vefalFkabeKof(vem2, 0o54/0o100, 0o24/0o100), kotoSefini = 0o1 + hunaq.nazanuKotoSefini * vefalFkabeKof(vem2, 0o6/0o100, 0o24/0o100);
    const kanto = Math.abs(sefi) * NAZANUSEFINI, xaqadiSost2 = vefalXaqadiSost2(kanto, kotoVem2), l6daKof = nazanuL6daKof(kotoVem2) * ( 0o1 + hunaq.nazanuP6sJufu * p6sVem2 );
    // ⟨ }ʃᴜƴ ꞁȷ̀ᴜ }ʃw ʌ j͑ʃп́ɔ j͑ʃɔ ſȷꞇ }ʃꞇ 📃 ⟩
    const p6sSefini = 0o7/0o100 + 0o115/0o100 * Math.pow(Math.max(0o0, 0o1 - kotoVem2 * 0o11/0o10), 0o2);
    // ⟨ }ʃᴜƴ ꞁȷ̀ᴜ }ʃw ʌ ſןɔ˞ᴜƴ 📃 ⟩
    const kotoPal6 = vefalFkabeKof(kotoVem2, 0o11/0o100, 0o14/0o100), p6s = Math.exp(-Math.pow(kanto / ( p6sSefini + 0o4/0o100 * kotoPal6 ), 0o16/0o10 + 0o20/0o10 * kotoPal6) * 0o6/0o10), katsa = 0o40/0o100 * Math.exp(-Math.pow(kanto / ( 0o134/0o100 - 0o40/0o100 * kotoVem2 ), 0o2));
    // ⟨ }ʃᴜƴ ꞁȷ̀ᴜ }ʃw ʌ ɽ͑ʃ'ᴜ ſ͕ɭᴜ 📃 ⟩
    const p2somani = Math.max(0o0, 0o1 - Math.pow(( kanto - NAZANUP2SOMANI[0o0] + Math.max(0o0, kotoVem2 - NAZANUP2SOMANI[0o1]) * 0o24/0o10 ) / NAZANUP2SOMANIPAL6[0o0], 0o2) - Math.pow(( kotoVem2 - NAZANUP2SOMANI[0o1] ) / NAZANUP2SOMANIPAL6[0o1], 0o2));
    const p2somaniKof = NAZANUP2SOMANIKOF * Math.pow(p2somani, 0o60/0o100) * Math.min(0o1, nazanuL6daKof(kotoVem2) * 0o13/0o10);
    const kof = NAZANUKOF * hunaq.nazanuJufu * s2karanuVem2(-kanto, -0o23/0o10, -0o15/0o10) * Math.pow(Math.pow(l6daKof * p6s, 0o22/0o10) + Math.pow(l6daKof * katsa * s2karanuVem2(kotoVem2, -0o1/0o100, 0o14/0o100) * ( 0o1 - s2karanuVem2(kanto, 0o11/0o10, 0o17/0o10) * s2karanuVem2(-kotoVem2, -0o24/0o100, -0o4/0o100) ), 0o22/0o10) + Math.pow(p2somaniKof, 0o22/0o10), 0o10/0o22);
    // ⟨ j͑ʃɜ ſɭ,ᴜ v ſןᴜ ɭʃᴜ j͑ʃᴜꞇ 📃 ⟩
    const pataVem2 = s2karanuVem2(-vem2, -0o4/0o100, 0o0) * s2karanuVem2(vem2, -0o14/0o100, -0o1/0o100), pata = pataVem2 * 0o7/0o100 * vefalFkabeKof(kanto, 0o26/0o100 - vem2 * 0o24/0o10, 0o13/0o100);
    const sefiN2k = sefi * NAZANUSEFINI * hunaq.nazanuSefini * kotoSefini * ( 0o1 + hunaq.nazanuP6sSefini * p6sVem2 );
    // ⟨ }ʃᴜƴ ꞁȷ̀ᴜ }ʃw ʌ ſןw ſɭᴜƴ 📃 ⟩
    const kantoKof = 0o5/0o100 * s2karanuVem2(-kanto, -0o16/0o10, -0o10/0o10) * s2karanuVem2(vem2, -0o13/0o100, 0o0) * s2karanuVem2(-vem2, -0o1, -0o60/0o100);
    // ⟨ }ʃᴜƴ ꞁȷ̀ᴜ }ʃw ʌ ſןɔ˞ᴜƴ 📃 ⟩
    const l6daKoto = l6da + xaqadiSost2
      + 0o40/0o100 * vefalFkabeKof(kanto, 0o0, 0o66/0o100) * s2karanuVem2(kotoVem2, -0o2/0o100, NAZANUKOTO) * s2karanuVem2(-kotoVem2, -0o50/0o100, -NAZANUKOTO);
    const [ sefiKa5ik, jufuKa5ik, jufuSost2 ] = vefalQaroxema(l6daKoto);
    return new THREE.Vector3(sefiN2k, WOPOL6DA + l6daKoto, jufuKa5ik * Math.sqrt(Math.max(0o0, 0o1 - Math.pow(sefiN2k / sefiKa5ik, 0o2))) + jufuSost2 + kof + pata + kofSost2 + kantoKof);
  };
}

// ⟨ ſȷwɔ˞ ʌ j͑ʃɔ }ʃᴜƴ ꞁȷ̀ᴜ }ʃw 📃 ⟩
const NAZANUFUSN2K = [ 0o64/0o100, 0o66/0o100 ] as const, NAZANUFUSSEFINI = 0o33/0o100, NAZANUFUSL6DA = 0o15/0o100, NAZANUFUSKE1E = 0o104/0o100, NAZANUFUSTAF = 0o36/0o100, NAZANUFUSKOTO = 0o65/0o100, NAZANUFUSVEK2FE = 0o30;

function kf2NazanuFusHax2pa( hunaq: TezHunaq, hahax2pa: number[], haxekuxa: number[], havecax2lani: number[], qan2k1: number[] = [] ): void {
  const nazanuN2k = vefalNazanuN2k(hunaq), kotoL6da = vefalNazanuKotoL6da(hunaq), [ sefiSost2, l6daSost2 ] = NAZANUFUSN2K;
  for ( const c2w2q of [ -0o1, 0o1 ] ) hahax2pa.forEach(( vem2, hax2paKek ) => {
    const jufu = NAZANUFUSKOTO * Math.pow(Math.max(0o0, 0o1 - vem2 * vem2), 0o6/0o10), kof = 0o2/0o100 * s2karanuVem2(-vem2, -0o14/0o10, -0o11/0o10);
    for ( let kek = 0o0; kek < NAZANUFUSVEK2FE; kek++ ) {
      const tafkaq = kek / NAZANUFUSVEK2FE * Math.PI * 0o2, sefiVem2 = Math.cos(tafkaq) * vem2, l6daVem2 = Math.sin(tafkaq) * vem2 * ( 0o1 + Math.cos(tafkaq) * NAZANUFUSTAF ) + sefiVem2 * NAZANUFUSKE1E;
      const sefi = c2w2q * ( sefiSost2 + sefiVem2 * NAZANUFUSSEFINI ) / NAZANUSEFINI, vem2N2k = kotoL6da * ( 0o1 - Math.cos(l6daSost2 + l6daVem2 * NAZANUFUSL6DA) );
      const { x: sefiN2k, y: l6daN2k, z: jufuN2k } = nazanuN2k(sefi, vem2N2k, -0o2/0o100);
      qan2k1.push(...vefalNazanuQan2k(sefi, vem2N2k, kotoL6da));
      haxekuxa.push(sefiN2k, l6daN2k - kof + jufu, jufuN2k - jufu * 0o6/0o10);
    }
    if ( hax2paKek === 0o0 ) return;
    const saxeni = haxekuxa.length / 0o3 - NAZANUFUSVEK2FE;
    for ( let kek = 0o0; kek < NAZANUFUSVEK2FE; kek++ ) {
      const koto = saxeni + ( kek + 0o1 ) % NAZANUFUSVEK2FE, hacek = [ saxeni + kek - NAZANUFUSVEK2FE, saxeni + kek, koto - NAZANUFUSVEK2FE, koto - NAZANUFUSVEK2FE, saxeni + kek, koto ];
      havecax2lani.push(...( c2w2q > 0o0 ? hacek : hacek.reverse() ));
    }
  });
}

export function kf2Nazanu( hunaq: TezHunaq ): THREE.BufferGeometry {
  const SEFIVEK2FE = 0o140, L6DAVEK2FE = 0o40, n2k = vefalNazanuN2k(hunaq), kotoL6da = vefalNazanuKotoL6da(hunaq);
  const hal6da = [ ...Array.from({ length: 0o30 }, ( s2tona, kek ) => 0o1 - kek / 0o30 * ( 0o1 - kotoL6da * 0o3/0o2 )), ...[ 0o14/0o10, 0o11/0o10 ].map(vem2 => kotoL6da * vem2),
    ...Array.from({ length: L6DAVEK2FE }, ( s2tona, kek ) => kotoL6da * ( 0o1 - Math.sin(kek / L6DAVEK2FE * Math.PI / 0o2) )), ...Array.from({ length: 0o15 }, ( s2tona, kek ) => -kek / 0o14 * 0o14/0o100) ];
  const haxekuxa: number[] = [], havecax2lani: number[] = [], qan2k1: number[] = [], hafusP2sa: boolean[] = [];
  const fusP2sa = ( sefi: number, vem2: number ): boolean => {
    if ( vem2 <= 0o0 || vem2 >= kotoL6da ) return false;
    const sefiVem2 = ( Math.abs(sefi) * NAZANUSEFINI - NAZANUFUSN2K[0o0] ) / NAZANUFUSSEFINI, l6daVem2 = ( Math.acos(0o1 - vem2 / kotoL6da) - NAZANUFUSN2K[0o1] ) / NAZANUFUSL6DA - sefiVem2 * NAZANUFUSKE1E;
    return Math.hypot(sefiVem2, l6daVem2 / ( 0o1 + Math.max(-0o1, Math.min(0o1, sefiVem2)) * NAZANUFUSTAF )) < 0o11/0o10;
  };
  hal6da.forEach(( vem2, l6daKek ) => {
    for ( let sefiKek = 0o0; sefiKek <= SEFIVEK2FE; sefiKek++ ) {
      const sefiVem2 = sefiKek / SEFIVEK2FE * 0o2 - 0o1, sefi = sefiVem2 * Math.sqrt(Math.abs(sefiVem2));
      haxekuxa.push(...n2k(sefi, vem2, -0o2/0o100).toArray());
      qan2k1.push(...vefalNazanuQan2k(sefi, vem2, kotoL6da));
      hafusP2sa.push(fusP2sa(sefi, vem2));
      if ( l6daKek === 0o0 || sefiKek === 0o0 ) continue;
      const kek = l6daKek * ( SEFIVEK2FE + 0o1 ) + sefiKek, hafe = kek - SEFIVEK2FE - 0o1;
      for ( const hatlunak of [ [ hafe - 0o1, kek - 0o1, hafe ], [ hafe, kek - 0o1, kek ] ] ) if ( !hatlunak.some(tlunak => hafusP2sa[tlunak]) ) havecax2lani.push(...hatlunak);
    }
  });
  kf2NazanuFusHax2pa(hunaq, [ 0o76/0o100, 0o1, 0o11/0o10, 0o11/0o10, 0o14/0o10 ], haxekuxa, havecax2lani, qan2k1);
  return k2fTom6nuVem2(kf2Bufehazace(haxekuxa, havecax2lani).setAttribute("uv1", new THREE.Float32BufferAttribute(qan2k1, 0o2)), new THREE.Vector3(0o0, 0o0, 0o1));
}

// ⟨ ſȷwɔ˞ ʌ j͑ʃɔ }ʃᴜƴ ꞁȷ̀ᴜ }ʃw 📃 ⟩
export function kf2NazanuFus( hunaq: TezHunaq ): THREE.BufferGeometry {
  const haxekuxa: number[] = [], havecax2lani: number[] = [];
  kf2NazanuFusHax2pa(hunaq, [ 0o0, 0o20/0o100, 0o40/0o100, 0o54/0o100, 0o64/0o100, 0o72/0o100, 0o76/0o100 ], haxekuxa, havecax2lani);
  return kf2Bufehazace(haxekuxa, havecax2lani);
}

const WOPOHAX2PA: [ number, number, number, number ][] = [
  [ 0o54/0o4, 0o13/0o1000, 0o13/0o1000, 0o0 ],
  [ 0o1255/0o100, 0o27/0o1000, 0o27/0o1000, 0o0 ],
  [ 0o1216/0o100, 0o41/0o1000, 0o41/0o1000, 0o0 ],
  [ 0o1143/0o100, 0o54/0o1000, 0o54/0o1000, 0o0 ],
  [ 0o1055/0o100, 0o65/0o1000, 0o65/0o1000, 0o0 ],
  [ 0o755/0o100, 0o76/0o1000, 0o76/0o1000, 0o0 ],
  [ 0o644/0o100, 0o105/0o1000, 0o105/0o1000, 0o0 ],
  [  0o45/0o10,  0o116/0o1000, 0o116/0o1000, 0o0          ],
  [  0o2,  0o126/0o1000, 0o126/0o1000, 0o0          ],
  [ -0o1/0o2,   0o127/0o1000, 0o127/0o1000, 0o0          ],
    [ -0o7/0o2,  0o124/0o1000, 0o125/0o1000, 0o0           ],
  [ -0o27/0o4,  0o114/0o1000, 0o125/0o1000, 0o0           ],
  [ -0o37/0o4,  0o104/0o1000, 0o121/0o1000, 0o0           ],
  [ -0o23/0o2, 0o71/0o1000, 0o111/0o1000, 0o1/0o10 ],
  [ -0o25/0o2, 0o55/0o1000, 0o74/0o1000, 0o1 ],
  [ -0o55/0o4, 0o36/0o1000, 0o52/0o1000, 0o2 ],
  [ -0o137/0o10, 0o2/0o100, 0o26/0o1000, 0o13/0o4 ],
];

// ⟨ ɭʃɔƴ ʌ j͑ʃɔ ſȷꞇ }ʃꞇ 📃 ⟩
const HAX2PAKOZUNU = 0o1, HAX2PAKOL2 = 0o6;
export const WOPO3AC2WUC2SAIQAROXEMAOXEMANI: [ number, number, number, number ][] = WOPOHAX2PA.flatMap(( hax2pa, kek ) => {
  const koto = WOPOHAX2PA[kek + 0o1];
  if ( kek < HAX2PAKOZUNU || !koto ) return [ hax2pa ];
  const hafe = WOPOHAX2PA[kek - 0o1], psaz = WOPOHAX2PA[kek + 0o2] ?? koto;
  return Array.from({ length: HAX2PAKOL2 }, ( s2tona, bahaskek2 ) => {
    const vepat6 = bahaskek2 / HAX2PAKOL2;
    return hax2pa.map(( vem2, kanto ) => THREE.MathUtils.lerp(vem2, koto[kanto], vepat6) + ( kanto === 0o0 ? 0o0
      : ( ( vem2 * 0o2 - hafe[kanto] - koto[kanto] ) * ( 0o1 - vepat6 ) + ( koto[kanto] * 0o2 - vem2 - psaz[kanto] ) * vepat6 ) * vepat6 * ( 0o1 - vepat6 ) / 0o2)) as [ number, number, number, number ];
  });
});

const WOPOSEFIVEM2 = 0o75;
const WOPOJUFUVEM2 = 0o73, TEZRAQASEFINI = 0o13, TEZRAQAL6DA = 0o7;
// ⟨ ɭʃɔƴ ʌ j͑ʃɔ ſȷꞇ }ʃꞇ 📃 ⟩
function vefalTezTafkaq( kek: number ): number {
  const tafkaq = ( kek / TEZVEK2FE - 0o1/0o4 ) * Math.PI * 0o2;
  return Math.PI / 0o2 + tafkaq - Math.sin(tafkaq) * 0o36/0o100;
}

// ⟨ ɭʃɔƴ ʌ ſɟɔȝ 📃 ⟩
export function vefalWopoQan2k( { x: sefi, y: l6daN2k, z: jufu }: THREE.Vector3, hunaq: TezHunaq ): [ number, number ] {
  const l6da = l6daN2k - WOPOL6DA, kanto = Math.abs(sefi), nazanuVem2 = 0o1 - s2karanuVem2(kanto, 0o14/0o10, 0o34/0o10), t2banuVem2 = 0o1 - nazanuVem2;
  const sefini = THREE.MathUtils.lerp(0o1, hunaq.nazanuSefini, nazanuVem2), l6daPal6 = THREE.MathUtils.lerp(0o1, hunaq.nazanuL6da, nazanuVem2);
  const sefiKoto = Math.max(kanto / sefini - hunaq.t2banuH6kuni * t2banuVem2, TEZRAQASEFINI * ( 0o1 - s2karanuVem2(jufu, 0o3, 0o5) ));
  const l6daKoto = ( l6da - NAZANUXAQADI - hunaq.nazanuSost2 * nazanuVem2 - hunaq.t2banuL6da * t2banuVem2 ) / l6daPal6;
  return vefalTezQan2k(Math.sign(sefi) * sefiKoto, THREE.MathUtils.lerp(TEZRAQAL6DA, NAZANUXAQADI + l6daKoto - vefalXaqadiSost2(kanto / sefini, l6daKoto / NAZANUL6DA), s2karanuVem2(jufu, 0o0, 0o3)));
}

export function kf2Wopo3ac2wuc2sai( hunaq: TezHunaq ): THREE.BufferGeometry {
  const vek2fe = TEZVEK2FE;
  const qaroxemaOxemani = WOPO3AC2WUC2SAIQAROXEMAOXEMANI;
  const sost2 = ( l6da: number, jufuH6kuni: number ) => Array.from({ length: vek2fe },
    () => [ 0o0, WOPOL6DA + l6da, jufuH6kuni ] as [ number, number, number ]);
  const ceq = kf2FkabeCeq([ sost2(qaroxemaOxemani[0o0][0o0], qaroxemaOxemani[0o0][0o3]),
    ...qaroxemaOxemani.map(([ l6da, ka5ikSefi, ka5ikJufu, jufuH6kuni ]) => Array.from({ length: vek2fe }, ( s2tona, bahaskek2 ) => {
      const [ sefi, jufu ] = n2kFkabe(vefalTezTafkaq(bahaskek2),
        ka5ikSefi * WOPOSEFIVEM2, ka5ikJufu * WOPOJUFUVEM2, 0o2);
      return [ sefi, WOPOL6DA + l6da, jufu + jufuH6kuni ] as [ number, number, number ];
    })), sost2(qaroxemaOxemani[qaroxemaOxemani.length - 0o1][0o0], qaroxemaOxemani[qaroxemaOxemani.length - 0o1][0o3]) ]);
  const haxekuxa = ceq.getAttribute("position"), n2k = new THREE.Vector3();
  return ceq.setAttribute("uv1", new THREE.Float32BufferAttribute(Array.from({ length: haxekuxa.count }, ( s2tona, kek ) => vefalWopoQan2k(n2k.fromBufferAttribute(haxekuxa, kek), hunaq)).flat(), 0o2));
}

// ⟨ ᶅſɜ ſןɜ ʌ }ʃɹƽ 📃 ⟩
export function vefalWopoN2k( tafkaq: number, h6kuni: number, kof: number, koto: THREE.Vector3 ): THREE.Vector3 {
  let sahakani = 0o0, [ l6daKozunu, sefiKozunu, jufuKozunu, jufuSost2 ] = [ WOPO3AC2WUC2SAIQAROXEMAOXEMANI[0o0][0o0], 0o0, 0o0, 0o0 ];
  for ( const [ l6da, sefiVem2, jufuVem2, jufuH6kuni ] of WOPO3AC2WUC2SAIQAROXEMAOXEMANI ) {
    const sefi = sefiVem2 * WOPOSEFIVEM2, jufu = jufuVem2 * WOPOJUFUVEM2, pal6 = Math.hypot(l6da - l6daKozunu, ( sefi + jufu - sefiKozunu - jufuKozunu ) / 0o2);
    const vem2 = THREE.MathUtils.clamp(( h6kuni - sahakani ) / pal6, 0o0, 0o1), k2f = ( kozunu: number, wuk2: number ): number => kozunu + ( wuk2 - kozunu ) * vem2;
    if ( sahakani + pal6 >= h6kuni || l6da === WOPO3AC2WUC2SAIQAROXEMAOXEMANI.at(-0o1)![0o0] ) {
      const l6daC2w2q = ( sefi + jufu - sefiKozunu - jufuKozunu ) / 0o2 / pal6, kab6C2w2q = ( l6daKozunu - l6da ) / pal6;
      return koto.set(Math.sin(tafkaq) * ( k2f(sefiKozunu, sefi) + kof * kab6C2w2q ), WOPOL6DA + k2f(l6daKozunu, l6da) + kof * l6daC2w2q, Math.cos(tafkaq) * ( k2f(jufuKozunu, jufu) + kof * kab6C2w2q ) + k2f(jufuSost2, jufuH6kuni));
    }
    sahakani += pal6;
    [ l6daKozunu, sefiKozunu, jufuKozunu, jufuSost2 ] = [ l6da, sefi, jufu, jufuH6kuni ];
  }
  return koto;
}

// ⟪ j͐ʃw ſɭʞɔ }ʃw 📃 ⟫

export const LUKFENUSOST2 = [ 0o7/0o10, -0o21/0o10 ] as const, LUKFENUTAFKAQ = 0o26/0o100, LUKFENUSEFINI = 0o15/0o10, LUKFENUL6DA = 0o27/0o10;

interface LukfenuSost2 {
  kozunu: THREE.Vector3;
  sefini: THREE.Vector3;
  p6kpu: THREE.Vector3;
}

function vefalLukfenuSost2( c2w2q: number, hunaq: TezHunaq ): LukfenuSost2 {
  const [ jufu, l6daSost2 ] = LUKFENUSOST2, l6da = l6daSost2 + hunaq.lukfenuSost2, [ soza ] = tlapiiwuposaiCeq(c2w2q * 0o100, l6da, 0o0);
  const kanto = LUKFENUTAFKAQ + hunaq.lukfenuKanto;
  const sefini = new THREE.Vector3(c2w2q * Math.sin(kanto), 0o0, -Math.cos(kanto)), p6kpu = new THREE.Vector3(c2w2q * Math.cos(kanto), 0o0, Math.sin(kanto));
  return { kozunu: soza.setZ(jufu).addScaledVector(p6kpu, -0o1/0o4), sefini, p6kpu };
}

const lukfenuN2k = ( { kozunu, sefini, p6kpu }: LukfenuSost2, sefi: number, l6da: number, kof: number ): THREE.Vector3 =>
  kozunu.clone().addScaledVector(sefini, sefi).addScaledVector(p6kpu, kof).setY(kozunu.y + l6da);

// ⟨ j͐ʃw ſɭʞɔ }ʃw ʌ ſןw ſɭᴜƴ 📃 ⟩
const LUKFENUKA5IK = [ 0o64, 0o73, 0o105, 0o114, 0o117, 0o112, 0o105, 0o101, 0o77, 0o75, 0o75, 0o76, 0o100, 0o77, 0o73, 0o71, 0o76, 0o77, 0o74, 0o72, 0o75, 0o100, 0o101, 0o101, 0o101, 0o101, 0o102, 0o102, 0o73, 0o60, 0o54, 0o57 ];

function vefalLukfenuVem2( tafkaq: number, vem2: number ): [ sefi: number, l6da: number ] {
  const kol2nu = LUKFENUKA5IK.length, kek = ( tafkaq / ( Math.PI * 0o2 ) % 0o1 + 0o1 ) % 0o1 * kol2nu, kozunu = Math.floor(kek), kotoVem2 = kek - kozunu;
  const [ hafe, saxe, koto, psaz ] = [ -0o1, 0o0, 0o1, 0o2 ].map(sost2 => LUKFENUKA5IK[( kozunu + sost2 + kol2nu ) % kol2nu] / 0o100);
  const ka5ik = vem2 * ( saxe + kotoVem2 * ( ( koto - hafe ) / 0o2 + kotoVem2 * ( hafe - saxe * 0o5/0o2 + koto * 0o2 - psaz / 0o2 + kotoVem2 * ( ( saxe - koto ) * 0o3 + psaz - hafe ) / 0o2 ) ) );
  return [ Math.cos(tafkaq) * ka5ik, Math.sin(tafkaq) * ka5ik ];
}

function lukfenuPukaz( hunaq: TezHunaq, tafkaq: number, vem2: number ): [ sefi: number, l6da: number ] {
  const [ sefi, l6da ] = vefalLukfenuVem2(tafkaq, vem2), h01elu = Math.sin(tafkaq), p6s = ( tafkaq - Math.PI * 0o36/0o100 ) / ( hunaq.lukfenuTaf < 0o0 ? 0o1 : 0o30/0o100 );
  const l6daPal6 = h01elu > 0o0 ? 0o1 + hunaq.lukfenuTaf * Math.exp(-p6s * p6s) : 0o1 + hunaq.lukfenuCiq * h01elu * h01elu;
  return [ LUKFENUSEFINI * hunaq.lukfenuSefini * ( 0o1 + sefi ), LUKFENUL6DA * hunaq.lukfenuL6da * l6da * l6daPal6 ];
}

const kf2LukfenuCeq = ( hahax2pa: THREE.Vector3[][], c2w2q: number ): THREE.BufferGeometry =>
  kf2FkabeCeq(( c2w2q < 0o0 ? hahax2pa : hahax2pa.map(hax2pa => [ ...hax2pa ].reverse()) ).map(hax2pa => hax2pa.map(( { x: sefi, y: l6da, z: jufu } ) => [ sefi, l6da, jufu ])));

const k2fLukfenuPal6 = ( ceq: THREE.BufferGeometry, { kozunu: { x: sefi, y: l6da, z: jufu } }: LukfenuSost2, { lukfenuPal6 }: TezHunaq ): THREE.BufferGeometry =>
  lukfenuPal6 === 0o1 ? ceq : ceq.translate(-sefi, -l6da, -jufu).scale(lukfenuPal6, lukfenuPal6, lukfenuPal6).translate(sefi, l6da, jufu);

// ⟨ j͐ʃw ſɭʞɔ }ʃw ʌ ſɟɔȝ 📃 ⟩
type LukfenuSak = readonly ( readonly [ sefi: number, l6da: number ] )[];

function sakH6kuni( sak: LukfenuSak, sefi: number, l6da: number ): number {
  let koto = 0o1000;
  for ( let kek = 0o1; kek < sak.length; kek++ ) {
    const [ sefi1, l6da1 ] = sak[kek - 0o1], sefiH6kuni = sak[kek][0o0] - sefi1, l6daH6kuni = sak[kek][0o1] - l6da1;
    const vem2 = Math.max(0o0, Math.min(0o1, ( ( sefi - sefi1 ) * sefiH6kuni + ( l6da - l6da1 ) * l6daH6kuni ) / ( sefiH6kuni * sefiH6kuni + l6daH6kuni * l6daH6kuni )));
    koto = Math.min(koto, Math.hypot(sefi - sefi1 - sefiH6kuni * vem2, l6da - l6da1 - l6daH6kuni * vem2));
  }
  return koto;
}

const P6ZPA = 0o3;
function lukfenuKof( tafkaq: number, vem2: number ): number {
  const [ sefi, l6da ] = vefalLukfenuVem2(tafkaq, vem2), h6kuni = ( vem2 - 0o72/0o100 ) / ( 0o14/0o100 ), teru = Math.hypot(( sefi + 0o52/0o100 ) / ( 0o24/0o100 ), ( l6da + 0o6/0o100 ) / ( 0o16/0o100 ));
  // ⟨ ſןw ſɭᴜƴ 📃 ⟩
  const ciqVem2 = s2karanuVem2(-l6da, 0o44/0o100, 0o66/0o100), pukaz = 0o120/0o100 * Math.exp(-h6kuni * h6kuni) * ( 0o1 - ciqVem2 / 0o2 );
  const sak = LUKFENUHASAK.reduce(( tona, han2k ) => Math.max(tona, Math.exp(-Math.pow(sakH6kuni(han2k, sefi, l6da) / ( 0o10/0o100 ), 0o2))), 0o0);
  const kof = Math.pow(pukaz, P6ZPA) + Math.pow(0o64/0o100 * Math.exp(-teru * teru), P6ZPA) + Math.pow(( 0o44/0o100 * ( vem2 * vem2 ) + ciqVem2 * 0o34/0o100 ) * ( 0o1 - Math.max(0o0, vem2 - 0o64/0o100) * 0o3 ), P6ZPA);
  return 0o6/0o100 + Math.cbrt(kof) - sak * 0o14/0o100;
}

export function kf2Lukfenu( c2w2q: number, hunaq: TezHunaq ): THREE.BufferGeometry {
  const VEK2FE = 0o100, H6KUNIVEK2FE = 0o40, sost2 = vefalLukfenuSost2(c2w2q, hunaq);
  const kf2Hax2pa = ( vem2: number, vefalKof: ( tafkaq: number ) => number ): THREE.Vector3[] => Array.from({ length: VEK2FE }, ( s2tona, bahaskek2 ) => {
    const tafkaq = bahaskek2 / VEK2FE * Math.PI * 0o2, teruVem2 = Math.max(0o0, -Math.cos(tafkaq)), [ sefi, l6da ] = lukfenuPukaz(hunaq, tafkaq, vem2);
    return lukfenuN2k(sost2, sefi, l6da, vefalKof(tafkaq) * ( 0o1 - teruVem2 * vem2 * 0o1/0o2 ));
  });
  const hahax2pa = Array.from({ length: H6KUNIVEK2FE + 0o1 }, ( s2tona, kek ) => kf2Hax2pa(kek / H6KUNIVEK2FE, tafkaq => lukfenuKof(tafkaq, kek / H6KUNIVEK2FE)));
  for ( const [ vem2, kof ] of [ [ 0o102/0o100, 0o26/0o100 ], [ 0o76/0o100, 0o2/0o100 ], [ 0o66/0o100, -0o13/0o100 ], [ 0o50/0o100, -0o40/0o100 ], [ 0o40/0o100, -0o1 ] ] ) hahax2pa.push(kf2Hax2pa(vem2, () => kof));
  const ceq = k2fTom6nuVem2(kf2LukfenuCeq(hahax2pa, c2w2q), sost2.p6kpu, 0o24/0o100);
  ceq.setAttribute("uv1", new THREE.Float32BufferAttribute(hahax2pa.flatMap(( hax2pa, kek ) => hax2pa.flatMap(( s2tona, bahaskek2 ) =>
    kek > H6KUNIVEK2FE ? vefalLukfenuQan2k(0o2, 0o0) : vefalLukfenuQan2k(...vefalLukfenuVem2(( c2w2q < 0o0 ? bahaskek2 : VEK2FE - 0o1 - bahaskek2 ) / VEK2FE * Math.PI * 0o2, kek / H6KUNIVEK2FE)))), 0o2));
  return k2fLukfenuPal6(ceq, sost2, hunaq);
}

// ⟪ ɭʃᴜ j͐ʃɹ ɭʃɔ 📃 ⟫

const TAL2TETAFKAQ = 0o40, TAL2TEVEK2FE = 0o14, TAL2TEKA5IK = 0o27/0o100;
const TAL2TECIQ: [ l6da: number, ka5ik: number ][] = [ [ 0o4/0o100, 0o20/0o100 ], [ -0o26/0o100, 0o34/0o100 ], [ -0o1, 0o56/0o100 ], [ -0o200/0o100, 0o71/0o100 ], [ -0o300/0o100, 0o64/0o100 ], [ -0o370/0o100, 0o46/0o100 ], [ -0o440/0o100, 0o30/0o100 ], [ -0o500/0o100, 0o13/0o100 ], [ -0o510/0o100, 0o0 ] ];
const TAL2TEHACIQ: [ l6da: number, sahakani: number, tafkaq: number, kof: number ][] = [ [ -0o230/0o100, 0o146/0o100, 0o52/0o100, 0o3/0o100 ], [ -0o204/0o100, 0o70/0o100, 0o26/0o100, 0o6/0o100 ] ];

const ciqKa5ik = ( l6da: number ): number => {
  const kek = Math.max(0o1, TAL2TECIQ.findIndex(( [ ciqL6da ] ) => ciqL6da <= l6da));
  const [ l6da1, ka5ik1 ] = TAL2TECIQ[kek - 0o1], [ l6da2, ka5ik2 ] = TAL2TECIQ[kek];
  return ka5ik1 + ( ka5ik2 - ka5ik1 ) * ( l6da1 - l6da ) / ( l6da1 - l6da2 );
};

// ⟨ ɭʃᴜ j͐ʃɹ ɭʃɔ ʌ ſɟɔȝ 📃 ⟩
export function kf2Tal2te( c2w2q: number, hunaq: TezHunaq ): THREE.BufferGeometry {
  const sost2 = vefalLukfenuSost2(c2w2q, hunaq), HAKOZUNU: number[] = [], hahaceq: THREE.BufferGeometry[][] = [ [], [], [], [], [] ];
  // ⟨ j͐ʃw ſɭʞɔ }ʃw ʌ ſןw ſɭᴜƴ 📃 ⟩
  const sakN2k = Array.from({ length: TAL2TETAFKAQ }, ( s2tona, bahaskek2 ) => {
    const tafkaq = bahaskek2 / TAL2TETAFKAQ * Math.PI * 0o2, [ sefi, l6da ] = lukfenuPukaz(hunaq, tafkaq, 0o1);
    const n2k = lukfenuN2k(sost2, sefi * 0o75/0o100 - Math.max(0o0, -Math.cos(tafkaq)) * 0o20/0o100, l6da * 0o106/0o100, 0o0);
    const [ ceq ] = tlapiiwuposaiCeq(n2k.x, n2k.y - WOPOL6DA, n2k.z);
    return ceq.addScaledVector(sost2.p6kpu, TAL2TEKA5IK * 0o3/0o4);
  });
  const vefalSak = ( kek: number ): THREE.Vector3 => sakN2k[( kek % TAL2TETAFKAQ + TAL2TETAFKAQ ) % TAL2TETAFKAQ];
  const hax2pa = ( kek: number, ka5ik: number ): THREE.Vector3[] => {
    const k6h6 = vefalSak(kek + 0o1).clone().sub(vefalSak(kek - 0o1)).normalize();
    const p6kpu = sost2.p6kpu.clone().addScaledVector(k6h6, -k6h6.dot(sost2.p6kpu)).normalize(), kanto = k6h6.clone().cross(p6kpu);
    return Array.from({ length: TAL2TEVEK2FE }, ( s2tona, bahaskek2 ) => {
      const tafkaq = bahaskek2 / TAL2TEVEK2FE * Math.PI * 0o2;
      return vefalSak(kek).clone().addScaledVector(p6kpu, Math.cos(tafkaq) * ka5ik).addScaledVector(kanto, -c2w2q * Math.sin(tafkaq) * ka5ik);
    });
  };
  const kf2Sak = ( hakek: number[], ka5ik: number ): THREE.BufferGeometry => kf2LukfenuCeq(hakek.map(kek => hax2pa(kek, ka5ik)), c2w2q);
  hahaceq[0o0].push(kf2Sak(Array.from({ length: TAL2TETAFKAQ + 0o1 }, ( s2tona, kek ) => kek), TAL2TEKA5IK));
  // ⟨ ſɭᴜ̭ᴜ ſɭᴜ̭ᴜ ʌ ɭʃэʞ 📃 ⟩
  for ( const kozunu of [ 0o13, 0o23 ] ) hahaceq[0o1].push(kf2Sak([ kozunu, kozunu, kozunu + 0o1, kozunu + 0o2, kozunu + 0o2 ], TAL2TEKA5IK * 0o11/0o10));
  // ⟨ ſɟꞇȝ 📃 ⟩
  const ciqKozunu = vefalSak(0o27).clone().addScaledVector(sost2.p6kpu, TAL2TEKA5IK);
  const ciqN2k = ( l6da: number, tafkaq: number, kof: number ): THREE.Vector3 => {
    const ka5ik = ciqKa5ik(l6da) + kof;
    return ciqKozunu.clone().addScaledVector(sost2.sefini, Math.cos(tafkaq) * ka5ik).addScaledVector(sost2.p6kpu, Math.sin(tafkaq) * ka5ik).setY(ciqKozunu.y + l6da);
  };
  const vefalFkabe = ( n2k: ( tafkaq: number ) => THREE.Vector3 ): THREE.Vector3[] =>
    Array.from({ length: TAL2TEVEK2FE * 0o2 }, ( s2tona, bahaskek2 ) => n2k(-bahaskek2 / TAL2TEVEK2FE * Math.PI));
  hahaceq[0o2].push(kf2LukfenuCeq(TAL2TECIQ.map(( [ l6da ] ) => vefalFkabe(tafkaq => ciqN2k(l6da, tafkaq, 0o0))), c2w2q));
  TAL2TEHACIQ.forEach(( [ l6da, sahakani, tafkaqKoto, kof ], hax2paKek ) => {
    for ( let kanto = 0o0; kanto < 0o4; kanto++ ) hahaceq[0o3 + hax2paKek].push(kf2LukfenuCeq([ 0o1, 0o6/0o10, 0o3/0o10, 0o0 ].map(vem2 => vefalFkabe(tafkaq =>
      ciqN2k(l6da + Math.sin(tafkaq) * sahakani * vem2, kanto * Math.PI / 0o2 + Math.cos(tafkaq) * tafkaqKoto * vem2, kof))), -c2w2q));
  });
  const hafusCeq = hahaceq.map(vakox2qKefoHakek), ceq = vakox2qKefoHakek(hafusCeq);
  hafusCeq.forEach(( ceqKek, kek ) => {
    const kol2nu = ceqKek.index!.count, kozunu = HAKOZUNU.reduce(( tona, vem2 ) => tona + vem2, 0o0);
    ceq.addGroup(kozunu, kol2nu, kek);
    HAKOZUNU.push(kol2nu);
  });
  return k2fLukfenuPal6(ceq, sost2, hunaq);
}
