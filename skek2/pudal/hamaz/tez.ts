// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ɭʃɔƴ 📃 ⧽≻

import * as THREE from "three";
import { kf2Bufehazace, vakox2qKefoHakek } from "../../p6kpu/hakox2q.js";
import { n2kFkabe, kf2FkabeCeq } from "./haqoxa.js";
import { WOPOL6DA } from "./havecax2l.js";
import { T2BANUL6DA, T2BANUSEFIH6TUNI, T2BANUL6DAH6TUNI, T2BANUJUFUH6TUNI, T2BANUSEFINI, TLAPIIWUPOSAIP2SOMANI, TLAPIIWUPOSAIL6DA, TLAPIIWUPOSAIFKABE, TLAPIIWUPOSAISAK, TLAPIIWUPOSAISEFINI, TLAPIIWUPOSAIKOF, TLAPIIWUPOSAICTA, TU5EKANIT2BANUSAISEFINI, TU5EKANIT2BANUSAIKOF, W6QAP2SOMANI, W6QATAFKAQ, W6QASOST2, W6QASEFINI, W6QAKOF, W6QACTA, W6QAVEPAT6, TEZSAKVEK2FE, T2BANUKOF, t2banu12tani } from "./t2banu.js";
import { s2karanuVem2 } from "./han2k.js";
import type { TezHunaq } from "./soqhunaq.js";

function tezKozunu(sefiH6tuni: number, l6daH6tuni: number, jufuH6tuni: number)
  : [ THREE.Vector3, THREE.Vector3, THREE.Vector3 ] {
  const p6kpu = new THREE.Vector3(sefiH6tuni, l6daH6tuni, jufuH6tuni).normalize();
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
}

const vefalT2banuN2k = ( hunaq: TezHunaq ): [ sefi: number, l6da: number ] =>
  [ T2BANUSEFIH6TUNI + hunaq.t2banuH6tuni, T2BANUL6DAH6TUNI + hunaq.t2banuL6da ];

function vefalT2banuSost2( c2w2q: number, hunaq: TezHunaq ): T2banuSost2 {
  const [ sefi, l6da ] = vefalT2banuN2k(hunaq), s2sabo = c2w2q * ( 0o1/0o10 + hunaq.t2banuKe1e );
  const [ tapu, l6daC2w2q, p6kpu ] = tezKozunu(c2w2q * sefi, l6da, T2BANUJUFUH6TUNI);
  const [ kozunu ] = tlapiiwuposaiCeq(c2w2q * sefi, l6da, T2BANUJUFUH6TUNI);
  return { tapu, l6daC2w2q, p6kpu, kozunu, h0sef: Math.cos(s2sabo), h01elu: Math.sin(s2sabo),
    sefini: T2BANUSEFINI * hunaq.t2banuPal6 * hunaq.t2banuSefini, l6da: T2BANUL6DA * hunaq.t2banuPal6 * hunaq.t2banuKab6 };
}

function t2banuN2k( sost2: T2banuSost2, sefi: number, l6da: number, kof: number ): THREE.Vector3 {
  return sost2.kozunu.clone().addScaledVector(sost2.tapu, sefi * sost2.h0sef - l6da * sost2.h01elu)
    .addScaledVector(sost2.l6daC2w2q, sefi * sost2.h01elu + l6da * sost2.h0sef).addScaledVector(sost2.p6kpu, kof);
}

export function kf2T2banu( c2w2q: number, hunaq: TezHunaq ): THREE.BufferGeometry {
  const { tapu, l6daC2w2q, p6kpu, kozunu: kozonu, h0sef, h01elu, sefini, l6da } = vefalT2banuSost2(c2w2q, hunaq);
  const fkabeVek2fe = 0o40;
  const KOF = 0o1/0o2;
  const n2kWerek2p2: number[] = [];

  const qan2k: number[] = [];

  for ( const [ pal6, kofH6tuni ] of [ [ 0o1, 0o0 ], [ 0o11/0o20, KOF * 0o7/0o10 ] ] as [ number, number ][] ) {

    const sefiPal6 = sefini * pal6, l6daPal6 = l6da * pal6;
    for ( let bahaskek2 = 0o0; bahaskek2 < fkabeVek2fe; bahaskek2++ ) {
      const vepat6 = bahaskek2 / fkabeVek2fe * Math.PI * 0o2;
      const h0sefVem2 = Math.cos(vepat6), h01eluVem2 = Math.sin(vepat6);

      const sefiN2k = sefiPal6 * h0sefVem2;
      const l6daN2k = Math.sign(h01eluVem2) * l6daPal6 * t2banu12tani(h0sefVem2);
      const sefiK6h6 = sefiN2k * h0sef - l6daN2k * h01elu, l6daK6h6 = sefiN2k * h01elu + l6daN2k * h0sef;
      n2kWerek2p2.push(
        kozonu.x + tapu.x * sefiK6h6 + l6daC2w2q.x * l6daK6h6 + p6kpu.x * kofH6tuni,
        kozonu.y + tapu.y * sefiK6h6 + l6daC2w2q.y * l6daK6h6 + p6kpu.y * kofH6tuni,
        kozonu.z + tapu.z * sefiK6h6 + l6daC2w2q.z * l6daK6h6 + p6kpu.z * kofH6tuni);
      qan2k.push(0o1/0o2 + sefiK6h6 / ( 0o2 * sefini ), 0o1/0o2 + l6daK6h6 / ( 0o2 * l6da ));
    }
  }
  n2kWerek2p2.push(kozonu.x + p6kpu.x * KOF, kozonu.y + p6kpu.y * KOF, kozonu.z + p6kpu.z * KOF);
  qan2k.push(0o1/0o2, 0o1/0o2);
  const bahaskek2Ca1ara: number[] = [];
  for ( let bahaskek2 = 0o0; bahaskek2 < fkabeVek2fe; bahaskek2++ ) {
    const katˬikSefi = bahaskek2, katˬikL6da = ( bahaskek2 + 0o1 ) % fkabeVek2fe, n2kT2xadi = fkabeVek2fe + bahaskek2, jufuP2somani = fkabeVek2fe + ( bahaskek2 + 0o1 ) % fkabeVek2fe;
    bahaskek2Ca1ara.push(katˬikSefi, katˬikL6da, n2kT2xadi, katˬikL6da, jufuP2somani, n2kT2xadi);
    bahaskek2Ca1ara.push(n2kT2xadi, jufuP2somani, fkabeVek2fe * 0o2);
  }
  return kf2Bufehazace(n2kWerek2p2, bahaskek2Ca1ara, { qan2k });
}

// ⟪ ɭʃw ſɭˬɔƽ ꞁȷ̀ᴜ }ʃꞇ ɭʃɹ ʃᴜ }ʃw j͑ʃᴜꞇ ʌ ſȷᴜ ɭʃᴜ 📃 ⟫

const FATATERU = 0o103/0o100, FATAMALTIK = -0o66/0o100, HAFATA = [ 0o0, 0o1/0o2, 0o1 ];

const fataL6da = ( fata: number ): number => FATATERU + ( FATAMALTIK - FATATERU ) * fata;

function fataKof( sefi: number, l6da: number ): number {
  const h6tuni = Math.pow(Math.pow(Math.abs(sefi), 0o3/0o2) + Math.pow(Math.abs(l6da), 0o3/0o2), 0o2/0o3);
  return T2BANUKOF * ( 0o1 - Math.pow(Math.min(0o1, h6tuni), 0o3) );
}

// ⟨ ſȷᴜ ɭʃᴜ ʌ ſɟɔȝ 📃 ⟩
export function kf2Tu5ekanit2banusai( hunaq: TezHunaq ): THREE.BufferGeometry {
  const SEFIVEK2FE = 0o30, L6DAVEK2FE = 0o10, KOF = 0o1/0o10;
  const tom6nu: number[] = [], havecax2lani: number[] = [], hahaxekuxa: number[][] = HAFATA.map(() => []);
  for ( const c2w2q of [ -0o1, 0o1 ] ) {
    const sost2 = vefalT2banuSost2(c2w2q, hunaq), saxeni = tom6nu.length / 0o3;
    for ( let l6daKek = 0o0; l6daKek <= L6DAVEK2FE; l6daKek++ ) for ( let sefiKek = 0o0; sefiKek <= SEFIVEK2FE; sefiKek++ ) {
      const sefi = -Math.cos(sefiKek / SEFIVEK2FE * Math.PI), pukaz = t2banu12tani(sefi);
      HAFATA.forEach(( fata, kek ) => {
        const l6da = ( FATATERU + ( fataL6da(fata) - FATATERU ) * l6daKek / L6DAVEK2FE ) * pukaz;
        hahaxekuxa[kek].push(...t2banuN2k(sost2, sefi * sost2.sefini, l6da * sost2.l6da, fataKof(sefi, l6da) + KOF * Math.min(0o1, l6daKek)).toArray());
      });
      const l6daKoto = ( FATATERU + ( FATAMALTIK - FATATERU ) * l6daKek / L6DAVEK2FE ) * pukaz;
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
  const KOF = 0o1/0o10, SAKVEK2FE = 0o24;
  const hahazace = HAFATA.map(fata => vakox2qKefoHakek([ -0o1, 0o1 ].map(c2w2q => {
    const sost2 = vefalT2banuSost2(c2w2q, hunaq), sakN2k: THREE.Vector3[] = [], sefiniCa1ara: number[] = [];
    for ( let bahaskek2 = 0o0; bahaskek2 <= SAKVEK2FE; bahaskek2++ ) {
      const sefi = Math.cos(bahaskek2 / SAKVEK2FE * Math.PI), l6da = Math.min(0o1, fataL6da(fata)) * t2banu12tani(sefi);
      sakN2k.push(t2banuN2k(sost2, sefi * sost2.sefini, l6da * sost2.l6da, fataKof(sefi, l6da) + KOF * fata));
      sefiniCa1ara.push(TU5EKANIT2BANUSAISEFINI * hunaq.t2banuPal6 * ( 0o1 - 0o5/0o10 * Math.pow(Math.abs(sefi), 0o4) ));
    }
    return kf2TezSak(sakN2k, sakN2k.map(() => sost2.p6kpu), sefiniCa1ara, TU5EKANIT2BANUSAIKOF);
  })));
  hahazace[0o0].morphAttributes.position = hahazace.slice(0o1).map(hazace => hazace.getAttribute("position"));
  return hahazace[0o0];
}

function tlapiiwuposaiCeq(sefiH6tuni: number, l6daH6tuni: number, jufuH6tuni: number)
  : [ THREE.Vector3, THREE.Vector3 ] {
  let qaroxemaKozunu = WOPO3AC2WUC2SAIQAROXEMACA1ARA[0o0], qaroxemaZ2hak = WOPO3AC2WUC2SAIQAROXEMACA1ARA[WOPO3AC2WUC2SAIQAROXEMACA1ARA.length - 0o1];
  for ( let bahaskek2 = 0o0; bahaskek2 + 0o1 < WOPO3AC2WUC2SAIQAROXEMACA1ARA.length; bahaskek2++ ) {
    if ( l6daH6tuni <= WOPO3AC2WUC2SAIQAROXEMACA1ARA[bahaskek2][0o0] && l6daH6tuni >= WOPO3AC2WUC2SAIQAROXEMACA1ARA[bahaskek2 + 0o1][0o0] ) {
      qaroxemaKozunu = WOPO3AC2WUC2SAIQAROXEMACA1ARA[bahaskek2]; qaroxemaZ2hak = WOPO3AC2WUC2SAIQAROXEMACA1ARA[bahaskek2 + 0o1];
      break;
    }
  }
  const vepat6 = ( qaroxemaKozunu[0o0] - l6daH6tuni ) / ( qaroxemaKozunu[0o0] - qaroxemaZ2hak[0o0] || 0o1 );
  const katˬikSefi = ( qaroxemaKozunu[0o1] + ( qaroxemaZ2hak[0o1] - qaroxemaKozunu[0o1] ) * vepat6 ) * WOPOSEFIVEM2;
  const katˬikL6da = ( qaroxemaKozunu[0o2] + ( qaroxemaZ2hak[0o2] - qaroxemaKozunu[0o2] ) * vepat6 ) * WOPOJUFUVEM2;
  const jufuH6tuniVem2 = qaroxemaKozunu[0o3] + ( qaroxemaZ2hak[0o3] - qaroxemaKozunu[0o3] ) * vepat6;
  const h0sefVem2 = 0o1 / Math.hypot(sefiH6tuni / katˬikSefi, jufuH6tuni / katˬikL6da);
  return [ new THREE.Vector3(sefiH6tuni * h0sefVem2, WOPOL6DA + l6daH6tuni, jufuH6tuni * h0sefVem2 + jufuH6tuniVem2),
    new THREE.Vector3(sefiH6tuni, l6daH6tuni, jufuH6tuni).normalize() ];
}

function kf2TezSak(sost2: THREE.Vector3[], p6kpuCa1ara: THREE.Vector3[],
  sefini: number[], kof: number): THREE.BufferGeometry {
  const vek2fe = 0o4;
  const n2kWerek2p2: number[] = [];
  const qan2k: number[] = [];
  const bahaskek2Ca1ara: number[] = [];
  for ( let bahaskek2 = 0o0; bahaskek2 < sost2.length; bahaskek2++ ) {

    const sost2Kozonu = sost2[Math.max(0o0, bahaskek2 - 0o1)];
    const sost2Ksoz = sost2[Math.min(sost2.length - 0o1, bahaskek2 + 0o1)];
    const sakC2w2q = sost2Ksoz.clone().sub(sost2Kozonu).normalize();
    const p6kpu = p6kpuCa1ara[bahaskek2];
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
      const katˬikSefi = bahaskek2 * vek2fe + bahaskek2P2sadi, katˬikL6da = bahaskek2 * vek2fe + ( bahaskek2P2sadi + 0o1 ) % vek2fe;
      const n2kT2xadi = ( bahaskek2 + 0o1 ) * vek2fe + bahaskek2P2sadi, jufuP2somani = ( bahaskek2 + 0o1 ) * vek2fe + ( bahaskek2P2sadi + 0o1 ) % vek2fe;
      bahaskek2Ca1ara.push(katˬikSefi, katˬikL6da, n2kT2xadi, katˬikL6da, jufuP2somani, n2kT2xadi);
    }
  }
  return kf2Bufehazace(n2kWerek2p2, bahaskek2Ca1ara, { qan2k });
}

export function kf2TezSakCa1ara( hunaq: TezHunaq ): THREE.BufferGeometry {
  const [ sefi, l6da ] = vefalT2banuN2k(hunaq), pal6 = hunaq.t2banuPal6;
  return vakox2qKefoHakek([ -0o1, 0o1 ].map(c2w2q => {
    const [ tapu, l6daC2w2q ] = tezKozunu(c2w2q * sefi, l6da, T2BANUJUFUH6TUNI);
    const kozonu = new THREE.Vector3(c2w2q * sefi, l6da, T2BANUJUFUH6TUNI);
    const sakN2k: THREE.Vector3[] = [], p6kpuCa1ara: THREE.Vector3[] = [], sefiniCa1ara: number[] = [];
    for ( let bahaskek2 = 0o0; bahaskek2 <= TEZSAKVEK2FE; bahaskek2++ ) {
      const h01eluVem2 = -0o1 + 0o2 * bahaskek2 / TEZSAKVEK2FE;
      const n2k = kozonu.clone()
        .addScaledVector(tapu, h01eluVem2 * TLAPIIWUPOSAIP2SOMANI * pal6 * hunaq.tezSakSefini)
        .addScaledVector(l6daC2w2q, TLAPIIWUPOSAIL6DA * pal6 * ( 0o1 + hunaq.t2banuKab6 ) / 0o2 + hunaq.tezSakL6da + ( TLAPIIWUPOSAIFKABE + hunaq.tezSakFkabe ) * ( 0o1 - h01eluVem2 * h01eluVem2 )
          - ( TLAPIIWUPOSAISAK - hunaq.tezSakKe1e ) * h01eluVem2 * c2w2q);
      const [ soza, p6kpu ] = tlapiiwuposaiCeq(n2k.x, n2k.y, n2k.z);
      sakN2k.push(soza.addScaledVector(p6kpu, TLAPIIWUPOSAICTA));
      p6kpuCa1ara.push(p6kpu);
      sefiniCa1ara.push(TLAPIIWUPOSAISEFINI * hunaq.tezSakKof * ( 0o1 - 0o3/0o4 * h01eluVem2 * h01eluVem2 ));
    }
    return kf2TezSak(sakN2k, p6kpuCa1ara, sefiniCa1ara, TLAPIIWUPOSAIKOF);
  }));
}

export function kf2W6qa( hunaq: TezHunaq ): THREE.BufferGeometry {
  const xekantaCa1ara: THREE.BufferGeometry[] = [];
  for ( const c2w2q of [ -0o1, 0o1 ] ) {
    const sost2: THREE.Vector3[] = [];
    const p6kpuCa1ara: THREE.Vector3[] = [];
    const sefini: number[] = [];
    for ( let bahaskek2 = 0o0; bahaskek2 <= W6QAVEPAT6; bahaskek2++ ) {
      const vepat6 = bahaskek2 / W6QAVEPAT6;

      const [ soza, p6kpu ] = tlapiiwuposaiCeq(c2w2q * W6QAP2SOMANI * hunaq.w6qaSefini * ( 0o1 - vepat6 ),
        W6QATAFKAQ + ( W6QASOST2 - W6QATAFKAQ ) * vepat6 + hunaq.w6qaL6da + hunaq.w6qaFkabe * ( 0o1/0o2 - vepat6 * ( 0o2 - vepat6 ) ), T2BANUJUFUH6TUNI);
      sost2.push(soza.addScaledVector(p6kpu, W6QACTA));
      p6kpuCa1ara.push(p6kpu);

      sefini.push(W6QASEFINI * hunaq.w6qaKof * ( 0o1/0o4 + 0o3/0o4 * vepat6 ));
    }
    xekantaCa1ara.push(kf2TezSak(sost2, p6kpuCa1ara, sefini, W6QAKOF));
  }
  const hazace = vakox2qKefoHakek(xekantaCa1ara);
  const qan2k = hazace.attributes.uv;
  for ( let bahaskek2 = 0o0; bahaskek2 < qan2k.count; bahaskek2++ ) qan2k.setXY(bahaskek2, 0o4/0o100, 0o4/0o100);
  return hazace;
}

export function kf2Nazanu( hunaq: TezHunaq ): THREE.BufferGeometry {

  const l6daH6tuni = -0o13/0o4 + hunaq.nazanuSost2, jufuH6tuni = 0o115/0o10;
  const [ tapu, l6daC2w2q ] = tezKozunu(0o0, l6daH6tuni, jufuH6tuni);
  const kozonu = new THREE.Vector3(0o0, WOPOL6DA + l6daH6tuni, jufuH6tuni);
  const NAZANUL6DA = 0o11/0o2 * hunaq.nazanuL6da, NAZANUSEFI = 0o3 * hunaq.nazanuSefini;
  const NAZANUKOF = 0o17/0o10 * hunaq.nazanuJufu;
  const vek2fe = 0o40;
  const pal6Ca1ara = [ 0o1, 0o31/0o40, 0o23/0o40, 0o13/0o40, 0o7/0o40, 0o1/0o10, 0o1/0o40, 0o1/0o100 ];
  const n2kWerek2p2: number[] = [];
  const bahaskek2Ca1ara: number[] = [];
  const vep2Kek = ( vep2Vem2: number ): [ number, number ] => {
    const kozonuL6da = 0o6/0o10, kotoL6da = 0o72/0o100;
    if ( vep2Vem2 <= kozonuL6da ) {
      const qaroxemaVem2 = vep2Vem2 / kozonuL6da;
      const eps = 0o3/0o200;
      return [ Math.sqrt( eps * qaroxemaVem2 + ( 0o1 - eps ) * Math.pow(qaroxemaVem2, 0o22/0o10) ),
        -0o1 + 0o156/0o100 * qaroxemaVem2 ];
    }
    if ( vep2Vem2 <= kotoL6da ) {
      const tafkaqVem2 = ( vep2Vem2 - kozonuL6da ) / ( kotoL6da - kozonuL6da ) * Math.PI * 0o1/0o2;
      return [ 0o56/0o100 + 0o22/0o100 * Math.cos(tafkaqVem2),
        0o56/0o100 + 0o22/0o100 * Math.sin(tafkaqVem2) ];
    }
    const vem2Koto = ( vep2Vem2 - kotoL6da ) / ( 0o1 - kotoL6da );
    return [ 0o56/0o100 * ( 0o1 - vem2Koto ), 0o1 ];
  };
  const vep2Ca1ara: [ number, number ][] = [];
  for ( let bahaskek2 = 0o0; bahaskek2 <= 0o20; bahaskek2++ ) {
    vep2Ca1ara.push(vep2Kek(bahaskek2 / 0o20));
  }
  for ( let bahaskek2 = 0o17; bahaskek2 >= 0o1; bahaskek2-- ) {
    const vep2N2k = vep2Ca1ara[bahaskek2];
    vep2Ca1ara.push([ -vep2N2k[0o0], vep2N2k[0o1] ]);
  }
  vep2Ca1ara.reverse();
  const n2kPos = ( sefiVem2: number, l6daH: number, kof: number ): [ number, number, number ] => {
    const kozunuN2k = kozonu.clone().addScaledVector(tapu, sefiVem2)
      .addScaledVector(l6daC2w2q, l6daH - l6daH6tuni);
    const [ soza, p6kpu ] = tlapiiwuposaiCeq(kozunuN2k.x, kozunuN2k.y - WOPOL6DA, kozunuN2k.z);
    const kofSefi = Math.hypot(p6kpu.x, p6kpu.z) || 0o1;
    return [ soza.x + p6kpu.x / kofSefi * kof, soza.y,
      soza.z + p6kpu.z / kofSefi * kof ];
  };
  const vBottom = 0o6/0o10, vTip = 0o4/0o10 - hunaq.nazanuKotoL6da;
  const kabVem2 = ( vem2: number, sost2: number, h6tuni: number ): number => Math.exp(-( vem2 - sost2 ) * ( vem2 - sost2 ) / ( h6tuni * h6tuni ));
  for ( const pal6 of pal6Ca1ara ) {
    const pal6Vem2 = 0o1 - pal6;
    const kofVem2 = 0o1 - Math.pow(0o1 - pal6Vem2 * pal6Vem2 * pal6Vem2 * pal6Vem2, 0o3);
    const kof = pal6 === 0o1 ? -0o1/0o10 : NAZANUKOF * kofVem2;
    for ( let bahaskek2 = 0o0; bahaskek2 < vek2fe; bahaskek2++ ) {
      const vep2 = vep2Ca1ara[bahaskek2];
      const vBase = vep2[0o1] > 0o0 ? vep2[0o1] * vBottom : vep2[0o1];
      const vNew = vTip + ( vBase - vTip ) * pal6;
      const l6daH = l6daH6tuni - NAZANUL6DA * vNew;
      const sefiVem2 = NAZANUSEFI * vep2[0o0] * pal6 * ( 0o1 + hunaq.nazanuKotoSefini * kabVem2(vNew, 0o4/0o10, 0o3/0o10) );
      const [ sefiN2k, l6daN2k, jufuN2k ] = n2kPos(sefiVem2, l6daH, pal6 === 0o1 ? kof : kof * ( 0o1 + hunaq.nazanuP6sJufu * kabVem2(vNew, -0o3/0o10, 0o3/0o10) ));
      n2kWerek2p2.push(sefiN2k, l6daN2k, jufuN2k);
    }
  }
  const n2kSost2 = pal6Ca1ara.length * vek2fe;
  const [ tx, ty, tz ] = n2kPos(0o0, l6daH6tuni - NAZANUL6DA * vTip, NAZANUKOF);
  n2kWerek2p2.push(tx, ty, tz);
  for ( let pal6K2fe = 0o0; pal6K2fe + 0o1 < pal6Ca1ara.length; pal6K2fe++ ) {
    for ( let bahaskek2 = 0o0; bahaskek2 < vek2fe; bahaskek2++ ) {
      const n2kA = pal6K2fe * vek2fe + bahaskek2, n2kB = pal6K2fe * vek2fe + ( bahaskek2 + 0o1 ) % vek2fe;
      const n2kC = ( pal6K2fe + 0o1 ) * vek2fe + bahaskek2, n2kD = ( pal6K2fe + 0o1 ) * vek2fe + ( bahaskek2 + 0o1 ) % vek2fe;
      bahaskek2Ca1ara.push(n2kA, n2kB, n2kC, n2kB, n2kD, n2kC);
    }
  }
  const lastSost2 = ( pal6Ca1ara.length - 0o1 ) * vek2fe;
  for ( let bahaskek2 = 0o0; bahaskek2 < vek2fe; bahaskek2++ ) {
    bahaskek2Ca1ara.push(lastSost2 + bahaskek2, lastSost2 + ( bahaskek2 + 0o1 ) % vek2fe, n2kSost2);
  }
  return kf2Bufehazace(n2kWerek2p2, bahaskek2Ca1ara);
}

const WOPO3AC2WUC2SAIQAROXEMACA1ARA: [ number, number, number, number ][] = [
  [  0o51/0o4, 0o40/0o1000,  0o40/0o1000, 0o0           ],
  [  0o11, 0o63/0o1000,  0o63/0o1000, 0o0           ],
  [  0o71/0o10,  0o103/0o1000, 0o103/0o1000, 0o0          ],
  [  0o45/0o10,  0o117/0o1000, 0o117/0o1000, 0o0          ],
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

const WOPOSEFIVEM2 = 0o75;
const WOPOJUFUVEM2 = 0o73;
export function kf2Wopo3ac2wuc2sai(): THREE.BufferGeometry {
  const vek2fe = 0o40;
  const qaroxemaCa1ara = WOPO3AC2WUC2SAIQAROXEMACA1ARA;
  const sost2 = ( l6da: number, jufuH6tuni: number ) => Array.from({ length: vek2fe },
    () => [ 0o0, WOPOL6DA + l6da, jufuH6tuni ] as [ number, number, number ]);
  return kf2FkabeCeq([ sost2(qaroxemaCa1ara[0o0][0o0], qaroxemaCa1ara[0o0][0o3]),
    ...qaroxemaCa1ara.map(([ l6da, katˬikSefi, katˬikL6da, jufuH6tuni ]) => Array.from({ length: vek2fe }, ( s2tona, bahaskek2 ) => {
      const [ sefi, jufu ] = n2kFkabe(bahaskek2 / vek2fe * Math.PI * 0o2,
        katˬikSefi * WOPOSEFIVEM2, katˬikL6da * WOPOJUFUVEM2, 0o2);
      return [ sefi, WOPOL6DA + l6da, jufu + jufuH6tuni ] as [ number, number, number ];
    })), sost2(qaroxemaCa1ara[qaroxemaCa1ara.length - 0o1][0o0], qaroxemaCa1ara[qaroxemaCa1ara.length - 0o1][0o3]) ]);
}

// ⟨ ᶅſɜ ſןɜ ʌ }ʃɹƽ 📃 ⟩
export function vefalWopoN2k( tafkaq: number, h6tuni: number, kof: number, koto: THREE.Vector3 ): THREE.Vector3 {
  let sahakani = 0o0, [ l6daKozunu, sefiKozunu, jufuKozunu, jufuSost2 ] = [ WOPO3AC2WUC2SAIQAROXEMACA1ARA[0o0][0o0], 0o0, 0o0, 0o0 ];
  for ( const [ l6da, sefiVem2, jufuVem2, jufuH6tuni ] of WOPO3AC2WUC2SAIQAROXEMACA1ARA ) {
    const sefi = sefiVem2 * WOPOSEFIVEM2, jufu = jufuVem2 * WOPOJUFUVEM2, pal6 = Math.hypot(l6da - l6daKozunu, ( sefi + jufu - sefiKozunu - jufuKozunu ) / 0o2);
    const vem2 = THREE.MathUtils.clamp(( h6tuni - sahakani ) / pal6, 0o0, 0o1), k2f = ( kozunu: number, wuk2: number ): number => kozunu + ( wuk2 - kozunu ) * vem2;
    if ( sahakani + pal6 >= h6tuni || l6da === WOPO3AC2WUC2SAIQAROXEMACA1ARA.at(-0o1)![0o0] ) {
      const l6daC2w2q = ( sefi + jufu - sefiKozunu - jufuKozunu ) / 0o2 / pal6, kab6C2w2q = ( l6daKozunu - l6da ) / pal6;
      return koto.set(Math.sin(tafkaq) * ( k2f(sefiKozunu, sefi) + kof * kab6C2w2q ), WOPOL6DA + k2f(l6daKozunu, l6da) + kof * l6daC2w2q, Math.cos(tafkaq) * ( k2f(jufuKozunu, jufu) + kof * kab6C2w2q ) + k2f(jufuSost2, jufuH6tuni));
    }
    sahakani += pal6;
    [ l6daKozunu, sefiKozunu, jufuKozunu, jufuSost2 ] = [ l6da, sefi, jufu, jufuH6tuni ];
  }
  return koto;
}

// ⟪ j͐ʃw ſɭʞɔ }ʃw 📃 ⟫

const LUKFENUSOST2 = [ 0o14/0o10, -0o13/0o4 ] as const, LUKFENUTAFKAQ = 0o26/0o100, LUKFENUSEFINI = 0o14/0o10, LUKFENUL6DA = 0o23/0o10;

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
function lukfenuPukaz( hunaq: TezHunaq, tafkaq: number, vem2: number ): [ sefi: number, l6da: number ] {
  const h0sef = Math.cos(tafkaq), h01elu = Math.sin(tafkaq), p6s = ( tafkaq - Math.PI * 0o43/0o100 ) / ( 0o30/0o100 );
  const sefiPal6 = h0sef > 0o0 ? 0o1 + h01elu * 0o17/0o100 - ( h01elu < 0o0 ? h01elu * h01elu * 0o6/0o100 : 0o0 ) : 0o1 + h01elu * 0o10/0o100;
  const l6daPal6 = h01elu > 0o0 ? 0o1 + hunaq.lukfenuTaf * Math.exp(-p6s * p6s) : 0o1 + hunaq.lukfenuCiq * h01elu * h01elu;
  const ciqSefi = h01elu < 0o0 ? Math.sign(h0sef) * Math.pow(Math.abs(h0sef), 0o1 - h01elu * h01elu * 0o17/0o100) : h0sef;
  return [ LUKFENUSEFINI * hunaq.lukfenuSefini * ( 0o1 + vem2 * ciqSefi * sefiPal6 ), LUKFENUL6DA * hunaq.lukfenuL6da * vem2 * h01elu * l6daPal6 ];
}

const kf2LukfenuCeq = ( hahax2pa: THREE.Vector3[][], c2w2q: number ): THREE.BufferGeometry =>
  kf2FkabeCeq(( c2w2q < 0o0 ? hahax2pa : hahax2pa.map(hax2pa => [ ...hax2pa ].reverse()) ).map(hax2pa => hax2pa.map(( { x: sefi, y: l6da, z: jufu } ) => [ sefi, l6da, jufu ])));

const k2fLukfenuPal6 = ( ceq: THREE.BufferGeometry, { kozunu: { x: sefi, y: l6da, z: jufu } }: LukfenuSost2, { lukfenuPal6 }: TezHunaq ): THREE.BufferGeometry =>
  lukfenuPal6 === 0o1 ? ceq : ceq.translate(-sefi, -l6da, -jufu).scale(lukfenuPal6, lukfenuPal6, lukfenuPal6).translate(sefi, l6da, jufu);

// ⟨ j͐ʃw ſɭʞɔ }ʃw ʌ ſɟɔȝ 📃 ⟩
type LukfenuSak = readonly ( readonly [ sefi: number, l6da: number ] )[];
const LUKFENUHASAK: [ sak: LukfenuSak, sefini: number, kof: number ][] = [
  [ [ [ 0o7/0o100, -0o50/0o100 ], [ 0o27/0o100, -0o30/0o100 ], [ 0o36/0o100, 0o0 ], [ 0o31/0o100, 0o24/0o100 ] ], 0o16/0o100, 0o64/0o100 ],
  [ [ [ 0o31/0o100, 0o24/0o100 ], [ 0o22/0o100, 0o40/0o100 ], [ 0o4/0o100, 0o50/0o100 ] ], 0o13/0o100, 0o50/0o100 ],
  [ [ [ 0o31/0o100, 0o24/0o100 ], [ 0o6/0o100, 0o27/0o100 ], [ -0o24/0o100, 0o25/0o100 ] ], 0o13/0o100, 0o50/0o100 ],
  [ [ [ -0o70/0o100, -0o10/0o100 ], [ -0o56/0o100, -0o20/0o100 ] ], 0o17/0o100, 0o76/0o100 ],
  [ [ [ -0o14/0o100, -0o52/0o100 ], [ 0o7/0o100, -0o50/0o100 ] ], 0o14/0o100, 0o54/0o100 ],
];

function sakH6tuni( sak: LukfenuSak, sefi: number, l6da: number ): number {
  let koto = 0o1000;
  for ( let kek = 0o1; kek < sak.length; kek++ ) {
    const [ sefi1, l6da1 ] = sak[kek - 0o1], sefiH6tuni = sak[kek][0o0] - sefi1, l6daH6tuni = sak[kek][0o1] - l6da1;
    const vem2 = Math.max(0o0, Math.min(0o1, ( ( sefi - sefi1 ) * sefiH6tuni + ( l6da - l6da1 ) * l6daH6tuni ) / ( sefiH6tuni * sefiH6tuni + l6daH6tuni * l6daH6tuni )));
    koto = Math.min(koto, Math.hypot(sefi - sefi1 - sefiH6tuni * vem2, l6da - l6da1 - l6daH6tuni * vem2));
  }
  return koto;
}

const HAPE = 0o3;
function lukfenuKof( tafkaq: number, vem2: number ): number {
  const h01elu = Math.sin(tafkaq), sefi = Math.cos(tafkaq) * vem2, l6da = h01elu * vem2, h6tuni = ( vem2 - 0o71/0o100 ) / ( 0o14/0o100 );
  // ⟨ ſןw ſɭᴜƴ 📃 ⟩
  const ciqVem2 = s2karanuVem2(-l6da, 0o44/0o100, 0o66/0o100), teruVem2 = s2karanuVem2(-Math.cos(tafkaq), 0o40/0o100, 0o70/0o100) * s2karanuVem2(-h01elu, -0o40/0o100, -0o10/0o100);
  let kof = Math.pow(0o103/0o100 * Math.exp(-h6tuni * h6tuni) * ( 0o1 - ciqVem2 * 0o3/0o4 ) * ( 0o1 - teruVem2 ), HAPE);
  for ( const [ sak, sefini, sakKof ] of LUKFENUHASAK ) {
    const sakVem2 = sakH6tuni(sak, sefi, l6da) / sefini;
    kof += Math.pow(sakKof * Math.exp(-sakVem2 * sakVem2), HAPE);
  }
  return 0o6/0o100 + Math.cbrt(kof + Math.pow(ciqVem2 * 0o50/0o100 * ( 0o1 - Math.max(0o0, vem2 - 0o64/0o100) * 0o3 ), HAPE));
}

export function kf2Lukfenu( c2w2q: number, hunaq: TezHunaq ): THREE.BufferGeometry {
  const VEK2FE = 0o60, H6TUNIVEK2FE = 0o24, sost2 = vefalLukfenuSost2(c2w2q, hunaq);
  const kf2Hax2pa = ( vem2: number, vefalKof: ( tafkaq: number ) => number ): THREE.Vector3[] => Array.from({ length: VEK2FE }, ( s2tona, bahaskek2 ) => {
    const tafkaq = bahaskek2 / VEK2FE * Math.PI * 0o2, teruVem2 = Math.max(0o0, -Math.cos(tafkaq)), [ sefi, l6da ] = lukfenuPukaz(hunaq, tafkaq, vem2);
    return lukfenuN2k(sost2, sefi, l6da, vefalKof(tafkaq) * ( 0o1 - teruVem2 * vem2 * 0o1/0o2 ));
  });
  const hahax2pa = Array.from({ length: H6TUNIVEK2FE + 0o1 }, ( s2tona, kek ) => kf2Hax2pa(kek / H6TUNIVEK2FE, tafkaq => lukfenuKof(tafkaq, kek / H6TUNIVEK2FE)));
  for ( const [ vem2, kof ] of [ [ 0o102/0o100, 0o26/0o100 ], [ 0o76/0o100, 0o2/0o100 ], [ 0o66/0o100, -0o12/0o100 ], [ 0o50/0o100, -0o40/0o100 ], [ 0o40/0o100, -0o1 ] ] ) hahax2pa.push(kf2Hax2pa(vem2, () => kof));
  return k2fLukfenuPal6(kf2LukfenuCeq(hahax2pa, c2w2q), sost2, hunaq);
}

// ⟪ ɭʃᴜ j͐ʃɹ ɭʃɔ 📃 ⟫

const TAL2TETAFKAQ = 0o40, TAL2TEVEK2FE = 0o14, TAL2TEKA5IK = 0o27/0o100;
const TAL2TECIQ: [ l6da: number, ka5ik: number ][] = [ [ 0o4/0o100, 0o20/0o100 ], [ -0o26/0o100, 0o34/0o100 ], [ -0o1, 0o56/0o100 ], [ -0o200/0o100, 0o71/0o100 ], [ -0o300/0o100, 0o64/0o100 ], [ -0o370/0o100, 0o46/0o100 ], [ -0o440/0o100, 0o30/0o100 ], [ -0o500/0o100, 0o12/0o100 ], [ -0o510/0o100, 0o0 ] ];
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
    const n2k = lukfenuN2k(sost2, sefi * ( sefi < 0o0 ? 0o116/0o100 : 0o75/0o100 ), l6da * 0o106/0o100, 0o0);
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
  const hacacek = hahaceq.map(vakox2qKefoHakek), ceq = vakox2qKefoHakek(hacacek);
  hacacek.forEach(( cacek, kek ) => {
    const kol2nu = cacek.index!.count, kozunu = HAKOZUNU.reduce(( tona, vem2 ) => tona + vem2, 0o0);
    ceq.addGroup(kozunu, kol2nu, kek);
    HAKOZUNU.push(kol2nu);
  });
  return k2fLukfenuPal6(ceq, sost2, hunaq);
}
