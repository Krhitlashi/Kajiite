// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ɭʃɔƴ 📃 ⧽≻

import * as THREE from "three";
import { kf2Bufehazace, vakox2qKefoHakek } from "../../p6kpu/hakox2q.js";
import { n2kFkabe, kf2FkabeCeq } from "./haqoxa.js";
import { WEPOL6DA, LAZL6DA } from "./havecax2l.js";
import { T2BANUL6DA, T2BANUSEFIH6TUNI, T2BANUL6DAH6TUNI, T2BANUJUFUH6TUNI, T2BANUSEFINI, TLAPIIWUPOSAIP2SOMANI, TLAPIIWUPOSAIL6DA, TLAPIIWUPOSAIFKABE, TLAPIIWUPOSAISAK, TLAPIIWUPOSAISEFINI, TLAPIIWUPOSAIKOF, TLAPIIWUPOSAICTA, TU5EKANIT2BANUSAISEFINI, TU5EKANIT2BANUSAIKOF, TU5EKANIT2BANUSAICTA, W6QAP2SOMANI, W6QATAFKAQ, W6QASOST2, W6QASEFINI, W6QAKOF, W6QACTA, W6QAVEPAT6, TEZSAKVEK2FE, T2BANUKOF, TU5EKANIT2BANUSAIPUF2, TU5EKANIT2BANUSAIHAZACE, T2BANUP6KPUL6DA, TU5EKANIT2BANUSAISAK, t2banu12tani } from "./t2banu.js";

function tezKozunu(sefiH6tuni: number, l6daH6tuni: number, jufuH6tuni: number)
  : [ THREE.Vector3, THREE.Vector3, THREE.Vector3 ] {
  const p6kpu = new THREE.Vector3(sefiH6tuni, l6daH6tuni, jufuH6tuni).normalize();
  const tapu = new THREE.Vector3(0o0, 0o1, 0o0).cross(p6kpu).normalize();
  return [ tapu, p6kpu.clone().cross(tapu).normalize(), p6kpu ];
}

export function kf2T2banu(c2w2q: number, sefiH6tuni: number, l6daH6tuni: number, jufuH6tuni: number,
  sefini: number, l6da: number, s2sabo: number): THREE.BufferGeometry {
  const [ tapu, l6daC2w2q, p6kpu ] = tezKozunu(c2w2q * sefiH6tuni, l6daH6tuni, jufuH6tuni);

  const fkabeVek2fe = 0o40;
  const KOF = 0o1/0o200;
  const [ kozonu ] = tlapiiwuposaiCeq(c2w2q * sefiH6tuni, l6daH6tuni, jufuH6tuni);
  const h0sef = Math.cos(s2sabo), h01elu = Math.sin(s2sabo);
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

export function tu5ekanit2banusaiN2k(): number {
  return WEPOL6DA + T2BANUL6DAH6TUNI + TU5EKANIT2BANUSAISAK - LAZL6DA;
}

export function kf2Tu5ekanit2banusai(): THREE.BufferGeometry {
  const fkabeVek2fe = 0o40;
  const sefini = T2BANUSEFINI * TU5EKANIT2BANUSAIPUF2;
  const l6da = T2BANUL6DA * TU5EKANIT2BANUSAIPUF2;
  const kofH6tuni = T2BANUKOF + TU5EKANIT2BANUSAIHAZACE;
  const l6daSost2 = TU5EKANIT2BANUSAISAK + T2BANUP6KPUL6DA * kofH6tuni;
  const xekantaCa1ara: THREE.BufferGeometry[] = [];
  for ( const c2w2q of [ -0o1, 0o1 ] ) {
    const [ tapu, l6daC2w2q, p6kpu ] = tezKozunu(c2w2q * T2BANUSEFIH6TUNI,
      T2BANUL6DAH6TUNI, T2BANUJUFUH6TUNI);
    const [ kozonuSefi ] = tlapiiwuposaiCeq(c2w2q * T2BANUSEFIH6TUNI, T2BANUL6DAH6TUNI, T2BANUJUFUH6TUNI);

    const s2sabo = c2w2q * 0o1/0o10;
    const h0sef = Math.cos(s2sabo), h01elu = Math.sin(s2sabo);
    const n2kWerek2p2: number[] = [], qan2k: number[] = [], bahaskek2Ca1ara: number[] = [];
    for ( let bahaskek2 = 0o0; bahaskek2 < fkabeVek2fe; bahaskek2++ ) {
      const vepat6 = bahaskek2 / fkabeVek2fe * Math.PI * 0o2, h0sefVem2 = Math.cos(vepat6), h01eluVem2 = Math.sin(vepat6);
      const sefiN2k = sefini * h0sefVem2;
      const l6daN2k = Math.sign(h01eluVem2) * l6da * t2banu12tani(h0sefVem2);
      const sefiK6h6 = sefiN2k * h0sef - l6daN2k * h01elu, l6daK6h6 = sefiN2k * h01elu + l6daN2k * h0sef;
      n2kWerek2p2.push(kozonuSefi.x + tapu.x * sefiK6h6 + l6daC2w2q.x * l6daK6h6
        + p6kpu.x * kofH6tuni, l6daC2w2q.y * l6daK6h6 + p6kpu.y * kofH6tuni - l6daSost2,
        kozonuSefi.z + tapu.z * sefiK6h6 + l6daC2w2q.z * l6daK6h6 + p6kpu.z * kofH6tuni);
      qan2k.push(0o1/0o2 + sefiK6h6 / ( 0o2 * sefini ), 0o1/0o2 + l6daK6h6 / ( 0o2 * l6da ));
    }
    n2kWerek2p2.push(kozonuSefi.x + p6kpu.x * kofH6tuni, p6kpu.y * kofH6tuni - l6daSost2,
      kozonuSefi.z + p6kpu.z * kofH6tuni);
    qan2k.push(0o1/0o2, 0o1/0o2);
    for ( let bahaskek2 = 0o0; bahaskek2 < fkabeVek2fe; bahaskek2++ ) bahaskek2Ca1ara.push(bahaskek2, ( bahaskek2 + 0o1 ) % fkabeVek2fe, fkabeVek2fe);
    xekantaCa1ara.push(kf2Bufehazace(n2kWerek2p2, bahaskek2Ca1ara, { qan2k }));
  }
  return vakox2qKefoHakek(xekantaCa1ara);
}

function tlapiiwuposaiCeq(sefiH6tuni: number, l6daH6tuni: number, jufuH6tuni: number)
  : [ THREE.Vector3, THREE.Vector3 ] {
  let qaroxemaKozunu = WEPO3AC2WUC2SAIQAROXEMACA1ARA[0o0], qaroxemaZ2hak = WEPO3AC2WUC2SAIQAROXEMACA1ARA[WEPO3AC2WUC2SAIQAROXEMACA1ARA.length - 0o1];
  for ( let bahaskek2 = 0o0; bahaskek2 + 0o1 < WEPO3AC2WUC2SAIQAROXEMACA1ARA.length; bahaskek2++ ) {
    if ( l6daH6tuni <= WEPO3AC2WUC2SAIQAROXEMACA1ARA[bahaskek2][0o0] && l6daH6tuni >= WEPO3AC2WUC2SAIQAROXEMACA1ARA[bahaskek2 + 0o1][0o0] ) {
      qaroxemaKozunu = WEPO3AC2WUC2SAIQAROXEMACA1ARA[bahaskek2]; qaroxemaZ2hak = WEPO3AC2WUC2SAIQAROXEMACA1ARA[bahaskek2 + 0o1];
      break;
    }
  }
  const vepat6 = ( qaroxemaKozunu[0o0] - l6daH6tuni ) / ( qaroxemaKozunu[0o0] - qaroxemaZ2hak[0o0] || 0o1 );
  const katˬikSefi = ( qaroxemaKozunu[0o1] + ( qaroxemaZ2hak[0o1] - qaroxemaKozunu[0o1] ) * vepat6 ) * WEPOSEFIVEM2;
  const katˬikL6da = ( qaroxemaKozunu[0o2] + ( qaroxemaZ2hak[0o2] - qaroxemaKozunu[0o2] ) * vepat6 ) * WEPOJUFUVEM2;
  const jufuH6tuniVem2 = qaroxemaKozunu[0o3] + ( qaroxemaZ2hak[0o3] - qaroxemaKozunu[0o3] ) * vepat6;
  const h0sefVem2 = 0o1 / Math.hypot(sefiH6tuni / katˬikSefi, jufuH6tuni / katˬikL6da);
  return [ new THREE.Vector3(sefiH6tuni * h0sefVem2, WEPOL6DA + l6daH6tuni, jufuH6tuni * h0sefVem2 + jufuH6tuniVem2),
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
    const p2somaniSefini = sefini[bahaskek2] * 0o1/0o2, p2somaniKof = kof * 0o1/0o2;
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

export function kf2TezSakCa1ara(): THREE.BufferGeometry {
  const xekantaCa1ara: THREE.BufferGeometry[] = [];
  const sost2 = new THREE.Vector3(0o0, WEPOL6DA, 0o0);
  for ( const c2w2q of [ -0o1, 0o1 ] ) {
    const s2sabo = c2w2q * 0o1/0o10;
    const [ tapu, l6daC2w2q, p6kpu ] = tezKozunu(c2w2q * T2BANUSEFIH6TUNI, T2BANUL6DAH6TUNI, T2BANUJUFUH6TUNI);
    const kozonu = new THREE.Vector3(c2w2q * T2BANUSEFIH6TUNI, WEPOL6DA + T2BANUL6DAH6TUNI, T2BANUJUFUH6TUNI);

    const tlapiiwuposaiSost2Ca1ara: THREE.Vector3[] = [];
    const tlapiiwuposaiP6kpuCa1ara: THREE.Vector3[] = [];
    const tlapiiwuposaiSefiniCa1ara: number[] = [];
    for ( let bahaskek2 = 0o0; bahaskek2 <= TEZSAKVEK2FE; bahaskek2++ ) {
      const h01eluVem2 = -0o1 + 0o2 * bahaskek2 / TEZSAKVEK2FE;
      const n2k = kozonu.clone()
        .addScaledVector(tapu, h01eluVem2 * TLAPIIWUPOSAIP2SOMANI)
        .addScaledVector(l6daC2w2q, TLAPIIWUPOSAIL6DA + TLAPIIWUPOSAIFKABE * ( 0o1 - h01eluVem2 * h01eluVem2 ) - TLAPIIWUPOSAISAK * h01eluVem2 * c2w2q);
      const [ soza, p6kpu ] = tlapiiwuposaiCeq(n2k.x - sost2.x, n2k.y - sost2.y, n2k.z - sost2.z);
      tlapiiwuposaiSost2Ca1ara.push(soza.addScaledVector(p6kpu, TLAPIIWUPOSAICTA)); tlapiiwuposaiP6kpuCa1ara.push(p6kpu);
      tlapiiwuposaiSefiniCa1ara.push(TLAPIIWUPOSAISEFINI * ( 0o1 - 0o3/0o4 * h01eluVem2 * h01eluVem2 ));
    }
    xekantaCa1ara.push(kf2TezSak(tlapiiwuposaiSost2Ca1ara, tlapiiwuposaiP6kpuCa1ara, tlapiiwuposaiSefiniCa1ara, TLAPIIWUPOSAIKOF));

    const tu5ekanit2banusaiSost2Ca1ara: THREE.Vector3[] = [];
    const tu5ekanit2banusaiP6kpuCa1ara: THREE.Vector3[] = [];
    const tu5ekanit2banusaiSefiniCa1ara: number[] = [];
    const [ kozonuTu5 ] = tlapiiwuposaiCeq(c2w2q * T2BANUSEFIH6TUNI, T2BANUL6DAH6TUNI, T2BANUJUFUH6TUNI);
    const h0sef = Math.cos(s2sabo), h01elu = Math.sin(s2sabo);
    for ( let bahaskek2 = 0o0; bahaskek2 <= TEZSAKVEK2FE; bahaskek2++ ) {
      const tafkaq = Math.PI * bahaskek2 / TEZSAKVEK2FE;
      const h0sefVem2 = Math.cos(tafkaq);
      const sefiN2k = T2BANUSEFINI * h0sefVem2;
      const l6daN2k = T2BANUL6DA * t2banu12tani(h0sefVem2);
      const sefiK6h6 = sefiN2k * h0sef - l6daN2k * h01elu, l6daK6h6 = sefiN2k * h01elu + l6daN2k * h0sef;
      tu5ekanit2banusaiSost2Ca1ara.push(kozonuTu5.clone()
        .addScaledVector(tapu, sefiK6h6)
        .addScaledVector(l6daC2w2q, l6daK6h6)
        .addScaledVector(p6kpu, TU5EKANIT2BANUSAICTA));
      tu5ekanit2banusaiP6kpuCa1ara.push(p6kpu.clone());
      const pukaz = Math.abs(bahaskek2 / TEZSAKVEK2FE * 0o2 - 0o1);
      tu5ekanit2banusaiSefiniCa1ara.push(TU5EKANIT2BANUSAISEFINI * ( 0o1 - 0o3/0o4 * pukaz * pukaz ));
    }
    xekantaCa1ara.push(kf2TezSak(tu5ekanit2banusaiSost2Ca1ara, tu5ekanit2banusaiP6kpuCa1ara, tu5ekanit2banusaiSefiniCa1ara, TU5EKANIT2BANUSAIKOF));
  }
  return vakox2qKefoHakek(xekantaCa1ara);
}

export function kf2Tu5ekanit2banusaiSak(): THREE.BufferGeometry {
  const xekantaCa1ara: THREE.BufferGeometry[] = [];
  for ( const c2w2q of [ -0o1, 0o1 ] ) {
    const s2sabo = c2w2q * 0o1/0o10;
    const [ tapu, l6daC2w2q ] = tezKozunu(c2w2q * T2BANUSEFIH6TUNI, T2BANUL6DAH6TUNI, T2BANUJUFUH6TUNI);
    const kozonu = new THREE.Vector3(c2w2q * T2BANUSEFIH6TUNI, WEPOL6DA + T2BANUL6DAH6TUNI, T2BANUJUFUH6TUNI);
    const sost2Ca1ara: THREE.Vector3[] = [], p6kpuCa1ara: THREE.Vector3[] = [], sefiniCa1ara: number[] = [];
    const h0sef = Math.cos(s2sabo), h01elu = Math.sin(s2sabo);
    for ( let bahaskek2 = 0o0; bahaskek2 <= TEZSAKVEK2FE; bahaskek2++ ) {
      const h01eluVem2 = -0o1 + 0o2 * bahaskek2 / TEZSAKVEK2FE;
      const sefiN2k = T2BANUSEFINI * h01eluVem2;
      const l6daN2k = T2BANUL6DA * 0o1/0o4 * t2banu12tani(h01eluVem2);
      const sefiK6h6 = sefiN2k * h0sef - l6daN2k * h01elu, l6daK6h6 = sefiN2k * h01elu + l6daN2k * h0sef;
      const n2k = kozonu.clone().addScaledVector(tapu, sefiK6h6).addScaledVector(l6daC2w2q, l6daK6h6);
      const [ soza, p6kpuN2k ] = tlapiiwuposaiCeq(n2k.x, n2k.y - WEPOL6DA, n2k.z);
      sost2Ca1ara.push(soza.addScaledVector(p6kpuN2k, TU5EKANIT2BANUSAICTA * 0o4));
      p6kpuCa1ara.push(p6kpuN2k);
      sefiniCa1ara.push(TU5EKANIT2BANUSAISEFINI * ( 0o1/0o2 + 0o1/0o2 * t2banu12tani(h01eluVem2) ));
    }
    xekantaCa1ara.push(kf2TezSak(sost2Ca1ara, p6kpuCa1ara, sefiniCa1ara, TU5EKANIT2BANUSAIKOF));
  }
  return vakox2qKefoHakek(xekantaCa1ara);
}

export function kf2W6qa(): THREE.BufferGeometry {
  const xekantaCa1ara: THREE.BufferGeometry[] = [];
  for ( const c2w2q of [ -0o1, 0o1 ] ) {
    const sost2: THREE.Vector3[] = [];
    const p6kpuCa1ara: THREE.Vector3[] = [];
    const sefini: number[] = [];
    for ( let bahaskek2 = 0o0; bahaskek2 <= W6QAVEPAT6; bahaskek2++ ) {
      const vepat6 = bahaskek2 / W6QAVEPAT6;

      const [ soza, p6kpu ] = tlapiiwuposaiCeq(c2w2q * W6QAP2SOMANI * ( 0o1 - vepat6 ),
        W6QATAFKAQ + ( W6QASOST2 - W6QATAFKAQ ) * vepat6, T2BANUJUFUH6TUNI);
      sost2.push(soza.addScaledVector(p6kpu, W6QACTA));
      p6kpuCa1ara.push(p6kpu);

      sefini.push(W6QASEFINI * ( 0o1/0o4 + 0o3/0o4 * vepat6 ));
    }
    xekantaCa1ara.push(kf2TezSak(sost2, p6kpuCa1ara, sefini, W6QAKOF));
  }
  const hazace = vakox2qKefoHakek(xekantaCa1ara);
  const qan2k = hazace.attributes.uv;
  for ( let bahaskek2 = 0o0; bahaskek2 < qan2k.count; bahaskek2++ ) qan2k.setXY(bahaskek2, 0o4/0o100, 0o4/0o100);
  return hazace;
}

export function kf2Nazanu(): THREE.BufferGeometry {

  const l6daH6tuni = -0o26/0o1000, jufuH6tuni = 0o115/0o1000;
  const [ tapu, l6daC2w2q ] = tezKozunu(0o0, l6daH6tuni, jufuH6tuni);
  const kozonu = new THREE.Vector3(0o0, WEPOL6DA + l6daH6tuni, jufuH6tuni);
  const NAZANUL6DA = 0o44/0o1000, NAZANUSEFI = 0o3/0o100;
  const NAZANUKOF = 0o17/0o1000;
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
    vep2Ca1ara.push([ -vep2N2k[0], vep2N2k[1] ]);
  }
  vep2Ca1ara.reverse();
  const n2kPos = ( sefiVem2: number, l6daH: number, kof: number ): [ number, number, number ] => {
    const kozunuN2k = kozonu.clone().addScaledVector(tapu, sefiVem2)
      .addScaledVector(l6daC2w2q, l6daH - l6daH6tuni);
    const [ soza, p6kpu ] = tlapiiwuposaiCeq(kozunuN2k.x, kozunuN2k.y - WEPOL6DA, kozunuN2k.z);
    const kofSefi = Math.hypot(p6kpu.x, p6kpu.z) || 0o1;
    return [ soza.x + p6kpu.x / kofSefi * kof, soza.y,
      soza.z + p6kpu.z / kofSefi * kof ];
  };
  const vBottom = 0o6/0o10, vTip = 0o4/0o10;
  for ( const pal6 of pal6Ca1ara ) {
    const pal6Vem2 = 0o1 - pal6;
    const kofVem2 = 0o1 - Math.pow(0o1 - pal6Vem2 * pal6Vem2 * pal6Vem2 * pal6Vem2, 0o3);
    const kof = pal6 === 0o1 ? -0o1/0o1000 : NAZANUKOF * kofVem2;
    for ( let bahaskek2 = 0o0; bahaskek2 < vek2fe; bahaskek2++ ) {
      const vep2 = vep2Ca1ara[bahaskek2];
      const sefiVem2 = NAZANUSEFI * vep2[0o0] * pal6;
      const vBase = vep2[0o1] > 0o0 ? vep2[0o1] * vBottom : vep2[0o1];
      const vNew = vTip + ( vBase - vTip ) * pal6;
      const l6daH = l6daH6tuni - NAZANUL6DA * vNew;
      const [ sefiN2k, l6daN2k, jufuN2k ] = n2kPos(sefiVem2, l6daH, kof);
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

const WEPO3AC2WUC2SAIQAROXEMACA1ARA: [ number, number, number, number ][] = [
  [  0o122/0o1000, 0o40/0o1000,  0o40/0o1000, 0o0           ],
  [  0o110/0o1000, 0o63/0o1000,  0o63/0o1000, 0o0           ],
  [  0o71/0o1000,  0o103/0o1000, 0o103/0o1000, 0o0          ],
  [  0o45/0o1000,  0o117/0o1000, 0o117/0o1000, 0o0          ],
  [  0o20/0o1000,  0o126/0o1000, 0o126/0o1000, 0o0          ],
  [ -0o4/0o1000,   0o127/0o1000, 0o127/0o1000, 0o0          ],
    [ -0o34/0o1000,  0o124/0o1000, 0o125/0o1000, 0o0           ],
  [ -0o56/0o1000,  0o114/0o1000, 0o125/0o1000, 0o0           ],
  [ -0o76/0o1000,  0o104/0o1000, 0o121/0o1000, 0o0           ],
  [ -0o114/0o1000, 0o71/0o1000,  0o111/0o1000, 0o1/0o1000   ],
  [ -0o124/0o1000, 0o55/0o1000,  0o76/0o1000,  0o1/0o1000   ],
  [ -0o132/0o1000, 0o36/0o1000,  0o53/0o1000,  0o2/0o1000   ],
  [ -0o137/0o1000, 0o21/0o1000,  0o30/0o1000,  0o3/0o1000   ],
];

const WEPOSEFIVEM2 = 0o75/0o100;
const WEPOJUFUVEM2 = 0o73/0o100;
export function kf2Wepo3ac2wuc2sai(): THREE.BufferGeometry {
  const vek2fe = 0o40;
  const qaroxemaCa1ara = WEPO3AC2WUC2SAIQAROXEMACA1ARA;
  const sost2 = ( l6da: number, jufuH6tuni: number ) => Array.from({ length: vek2fe },
    () => [ 0o0, WEPOL6DA + l6da, jufuH6tuni ] as [ number, number, number ]);
  return kf2FkabeCeq([ sost2(qaroxemaCa1ara[0o0][0o0], qaroxemaCa1ara[0o0][0o3]),
    ...qaroxemaCa1ara.map(([ l6da, katˬikSefi, katˬikL6da, jufuH6tuni ]) => Array.from({ length: vek2fe }, ( s2tona, bahaskek2 ) => {
      const [ sefi, jufu ] = n2kFkabe(bahaskek2 / vek2fe * Math.PI * 0o2,
        katˬikSefi * WEPOSEFIVEM2, katˬikL6da * WEPOJUFUVEM2, 0o2);
      return [ sefi, WEPOL6DA + l6da, jufu + jufuH6tuni ] as [ number, number, number ];
    })), sost2(qaroxemaCa1ara[qaroxemaCa1ara.length - 0o1][0o0], qaroxemaCa1ara[qaroxemaCa1ara.length - 0o1][0o3]) ]);
}

const LUKFENUQAROXEMACA1ARA: [ number, number, number, number ][] = [
  [ -0o4/0o1000,  -0o3/0o1000,  -0o10/0o1000, 0o5/0o10  ],
  [ -0o10/0o1000,  0o1/0o1000,  -0o22/0o1000, 0o7/0o10  ],
  [ -0o17/0o1000,  0o3/0o1000,  -0o27/0o1000, 0o1       ],
  [ -0o26/0o1000,  0o4/0o1000,  -0o30/0o1000, 0o1       ],
  [ -0o36/0o1000,  0o3/0o1000,  -0o26/0o1000, 0o6/0o10  ],
  [ -0o43/0o1000,  0o2/0o1000,  -0o20/0o1000, 0o5/0o10  ],
  [ -0o47/0o1000,  0o1/0o1000,  -0o10/0o1000, 0o4/0o10  ],
];

const LUKFENUKOZONU = 0o6/0o1000;
const LUKFENUSAK = 0o15/0o1000;
const LUKFENUKOF = 0o4/0o1000;
const LUKFENUKAB6 = 0o4/0o1000;

export function kf2Lukfenu(c2w2q: number): THREE.BufferGeometry {
  const vek2fe = 0o16;

  const lukfenuFkabe = (h0sef: number, h01elu: number) =>
    Math.max(0o0, h0sef) * ( 0o1 - h01elu * h01elu );
  const lukfenuQaroxema = (l6daH6tuni: number, jufuKozonu: number, jufuZ2hak: number, vem2: number)
    : [ number, number, number ][] => {
    const jufuSost2 = ( jufuKozonu + jufuZ2hak ) / 0o2, jufuP2somani = ( jufuKozonu - jufuZ2hak ) / 0o2;
    const [ soza ] = tlapiiwuposaiCeq(0o1, l6daH6tuni, jufuSost2);
    const sefiSost2 = soza.x - LUKFENUKOZONU;
    const s2sabo = LUKFENUSAK * vem2;
    return Array.from({ length: vek2fe }, ( s2tona, bahaskek2 ) => {
      const vepat6 = bahaskek2 / vek2fe * Math.PI * 0o2;
      const h0sef = Math.cos(vepat6), h01elu = Math.sin(vepat6);
      const sefi = sefiSost2 + s2sabo * ( 0o1 - h01elu ) / 0o2
        + LUKFENUKOF * h0sef - LUKFENUKAB6 * lukfenuFkabe(h0sef, h01elu);
      return [ c2w2q * sefi, WEPOL6DA + l6daH6tuni, jufuSost2 + jufuP2somani * h01elu ] as [ number, number, number ];
    });
  };
  const n2k = (l6daH6tuni: number, jufuKozonu: number, jufuZ2hak: number, vem2: number)
    : [ number, number, number ][] => {
    const jufuSost2 = ( jufuKozonu + jufuZ2hak ) / 0o2;
    const [ soza ] = tlapiiwuposaiCeq(0o1, l6daH6tuni, jufuSost2);
    const sefi = soza.x - LUKFENUKOZONU + LUKFENUSAK * vem2 * 0o1/0o2;
    return Array.from({ length: vek2fe },
      () => [ c2w2q * sefi, WEPOL6DA + l6daH6tuni, jufuSost2 ] as [ number, number, number ]);
  };

  const xaqadi = LUKFENUQAROXEMACA1ARA[0o0], z2hak = LUKFENUQAROXEMACA1ARA[LUKFENUQAROXEMACA1ARA.length - 0o1];
  const h6tuni = 0o2/0o1000;
  return kf2FkabeCeq([
    n2k(xaqadi[0o0] + h6tuni, xaqadi[0o1], xaqadi[0o2], xaqadi[0o3]),
    ...LUKFENUQAROXEMACA1ARA.map(([ l6daH6tuni, jufuKozonu, jufuZ2hak, vem2 ]) =>
      lukfenuQaroxema(l6daH6tuni, jufuKozonu, jufuZ2hak, vem2)),
    n2k(z2hak[0o0] - h6tuni, z2hak[0o1], z2hak[0o2], z2hak[0o3]),
  ]);
}
