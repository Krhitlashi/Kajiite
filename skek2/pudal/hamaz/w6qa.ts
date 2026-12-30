// ≺⧼ ᶅſэ ſ͕ɭᴜ 👄 ⧽≻

import * as THREE from "three";
import { kf2Bufehazace, vakox2qKefoHakek } from "../../p6kpu/hakox2q.js";
import { s2karanuVem2 } from "./han2k.js";
import { WOPOL6DA } from "./havecax2l.js";
import { T2BANUJUFUH6KUNI, TEZVEK2FE, W6QAKOZUNUL6DA, W6QAP2SOMANI, W6QASEFINI, W6QASOST2, W6QATAFKAQ } from "./t2banu.js";
import { kf2NazanuFus, tlapiiwuposaiCeq, vefalQaroxema, vefalWopoQan2k, WOPO3AC2WUC2SAIQAROXEMAOXEMANI } from "./tez.js";
import type { TezHunaq } from "./soqhunaq.js";

// ⟪ ɭʃwɔ˞ 📃 ⟫

const TUSN2KL6DA = -0o4, TUSTAFKAQ = 0o17/0o100;

export const vefalTusVem2 = ( { y: l6da, z: jufu }: THREE.Vector3 ): number =>
  s2karanuVem2(WOPOL6DA - l6da, 0o57/0o10, 0o77/0o10) * s2karanuVem2(jufu, -0o3, 0o5);

export function k2fTusN2k( n2k: THREE.Vector3, vem2: number ): THREE.Vector3 {
  const tafkaq = TUSTAFKAQ * vem2, l6da = n2k.y - WOPOL6DA - TUSN2KL6DA, h0sef = Math.cos(tafkaq), h01elu = Math.sin(tafkaq);
  return n2k.set(n2k.x, WOPOL6DA + TUSN2KL6DA + l6da * h0sef - n2k.z * h01elu, n2k.z * h0sef + l6da * h01elu);
}

// ⟨ ᶅſɜ ſןɜ ʌ ɭʃwɔ˞ 📃 ⟩
export function catsaraTusHax2ni( ceq: THREE.BufferGeometry ): THREE.BufferGeometry {
  const haxekuxa = ceq.getAttribute("position").clone(), n2k = new THREE.Vector3();
  for ( let kek = 0o0; kek < haxekuxa.count; kek++ ) {
    k2fTusN2k(n2k.fromBufferAttribute(haxekuxa, kek), vefalTusVem2(n2k));
    haxekuxa.setXYZ(kek, n2k.x, n2k.y, n2k.z);
  }
  ceq.morphAttributes.position = [ haxekuxa ];
  return ceq;
}

// ⟨ ɭʃɔƴ ʌ ɭʃwɔ˞ 📃 ⟩
function vefalTusCeq( sefi: number, l6da: number, vesefi: number ): [ THREE.Vector3, THREE.Vector3 ] {
  const tlakak = tlapiiwuposaiCeq(sefi, l6da, T2BANUJUFUH6KUNI);
  if ( vesefi === 0o0 ) return tlakak;
  const hal6da = WOPO3AC2WUC2SAIQAROXEMAOXEMANI.map(qaroxema => qaroxema[0o0]);
  const hahax2pa = hal6da.map(hax2paL6da => {
    const [ n2k ] = tlapiiwuposaiCeq(sefi, hax2paL6da, T2BANUJUFUH6KUNI);
    return k2fTusN2k(n2k, vefalTusVem2(n2k) * vesefi);
  });
  const kek = hahax2pa.findIndex(( n2k, hax2paKek ) => hax2paKek > 0o0 && n2k.y <= WOPOL6DA + l6da), koto = hahax2pa[kek], kozunu = hahax2pa[kek - 0o1];
  if ( !koto ) return tlakak;
  return [ kozunu.clone().lerp(koto, ( kozunu.y - WOPOL6DA - l6da ) / ( kozunu.y - koto.y )), tlakak[0o1] ];
}

// ⟨ ŋᷠɹʞ ʌ ɭʃwɔ˞ 📃 ⟩
export function vefalTusHax2ni( n2k: THREE.Vector3 ): THREE.Vector3 {
  const hal6da = WOPO3AC2WUC2SAIQAROXEMAOXEMANI.map(qaroxema => qaroxema[0o0]), l6da = n2k.y - WOPOL6DA, kek = hal6da.findIndex(koto => koto <= l6da);
  if ( kek < 0o1 ) {
    const sost2 = n2k.clone().setY(WOPOL6DA + hal6da[hal6da.length - 0o1]);
    const kotoVem2 = s2karanuVem2(sost2.y - n2k.y, -0o3/0o2, 0o3), { y: l6daKozunu, z: jufuKozunu } = sost2;
    k2fTusN2k(sost2, vefalTusVem2(sost2));
    return n2k.set(n2k.x, n2k.y + ( sost2.y - l6daKozunu ) * ( 0o1 - kotoVem2 / 0o2 ), n2k.z + ( sost2.z - jufuKozunu ) * ( 0o1 - kotoVem2 ) + kotoVem2 * 0o14/0o10);
  }
  const jufu = n2k.z - vefalQaroxema(l6da)[0o2], [ kozunu, koto ] = [ hal6da[kek - 0o1], hal6da[kek] ].map(hax2paL6da => {
    const [ sost2 ] = tlapiiwuposaiCeq(n2k.x, hax2paL6da, jufu);
    return k2fTusN2k(sost2.clone(), vefalTusVem2(sost2)).sub(sost2);
  });
  return n2k.add(kozunu.lerp(koto, ( hal6da[kek - 0o1] - l6da ) / ( hal6da[kek - 0o1] - hal6da[kek] )));
}

// ⟪ ᶅſэ ſ͕ɭᴜ ʌ ſɟɔȝ 📃 ⟫

type W6qaN2k = readonly [ sefi: number, l6da: number, kof: number ];
type VefalW6qaN2k = ( sefiVem2: number, l6daVem2: number, vesefi: number ) => THREE.Vector3;
type VefalPataN2k = ( sefi: number, vem2: number, vesefi: number ) => W6qaN2k;

const fkabeVem2 = ( sefi: number, naxo: number, pal6 = 0o1 ): number => Math.pow(Math.max(0o0, 0o1 - Math.pow(Math.abs(sefi), naxo)), pal6);
const vakox2q = ( kozunu: number, koto: number, vem2: number ): number => kozunu + ( koto - kozunu ) * vem2;

function kf2W6qaKek( [ sefiVek2fe, l6daVek2fe ]: readonly [ number, number ], vefalN2k: VefalW6qaN2k, vefalQan2k?: ( sefiVem2: number, l6daVem2: number ) => [ number, number ] ): THREE.BufferGeometry {
  const hahaxekuxa: number[][] = [ [], [] ], qan2k: number[] = [], havecax2lani: number[] = [];
  for ( let l6daKek = 0o0; l6daKek <= l6daVek2fe; l6daKek++ ) for ( let sefiKek = 0o0; sefiKek <= sefiVek2fe; sefiKek++ ) {
    const sefiVem2 = sefiKek / sefiVek2fe, l6daVem2 = l6daKek / l6daVek2fe;
    hahaxekuxa.forEach(( haxekuxa, vesefi ) => haxekuxa.push(...vefalN2k(sefiVem2, l6daVem2, vesefi).toArray()));
    qan2k.push(...( vefalQan2k?.(sefiVem2, l6daVem2) ?? [ sefiVem2, l6daVem2 ] ));
    if ( l6daKek === 0o0 || sefiKek === 0o0 ) continue;
    const kek = l6daKek * ( sefiVek2fe + 0o1 ) + sefiKek, hafe = kek - sefiVek2fe - 0o1;
    havecax2lani.push(hafe - 0o1, kek - 0o1, hafe, hafe, kek - 0o1, kek);
  }
  const ceq = kf2Bufehazace(hahaxekuxa[0o0], havecax2lani, { qan2k });
  ceq.morphAttributes.position = [ new THREE.Float32BufferAttribute(hahaxekuxa[0o1], 0o3) ];
  return ceq;
}

function vakox2qW6qa( hakek: THREE.BufferGeometry[] ): THREE.BufferGeometry {
  const ceq = vakox2qKefoHakek(hakek);
  ceq.morphAttributes.position = [ new THREE.Float32BufferAttribute(hakek.flatMap(kek => Array.from(kek.morphAttributes.position![0o0].array)), 0o3) ];
  return ceq;
}

// ⟨ ſןᴜ ɭʃᴜ ʌ ſɟɔȝ 📃 ⟩
interface PataHunaq {
  kozunuL6da: ( sefi: number, vesefi: number ) => number;
  sefini: ( sefi: number, vesefi: number ) => number;
  tlakakL6da: ( sefi: number, vesefi: number ) => number;
  xaqadiL6da: ( sefi: number, vesefi: number ) => number;
  pataN2k: ( tlakakP2sa: boolean ) => VefalPataN2k;
}

function vefalPataHunaq( hunaq: TezHunaq ): PataHunaq {
  const kab6 = W6QASOST2 - W6QATAFKAQ, sakKof = W6QASEFINI * 0o40 * hunaq.w6qaKof;
  const sefini = ( sefi: number, vesefi: number ): number => sefi * W6QAP2SOMANI * hunaq.w6qaSefini * ( 0o1 - vesefi * 0o13/0o100 );
  const kab6L6da = ( sefi: number, vesefi: number ): number => 0o6/0o100 * Math.exp(-Math.pow(sefi / ( 0o14/0o100 ), 0o2)) * ( 0o1 - vesefi / 0o2 );
  const kozunuL6da = ( sefi: number, vesefi: number ): number => {
    const vem2 = fkabeVem2(sefi, 0o15/0o10);
    return W6QATAFKAQ + W6QAKOZUNUL6DA + kab6 * vem2 + hunaq.w6qaL6da + hunaq.w6qaFkabe * ( 0o1/0o2 - vem2 ) - vesefi * 0o3/0o10 * ( 0o1 - vem2 ) - kab6L6da(sefi, vesefi);
  };
  const sakL6da = ( sefi: number ): number => sakKof * ( 0o1/0o20 + 0o2/0o10 * fkabeVem2(sefi, 0o2) );
  const tlakakL6da = ( sefi: number, vesefi: number ): number => kozunuL6da(sefi, vesefi) + sakL6da(sefi) + vesefi * 0o25/0o100 * fkabeVem2(sefi, 0o2);
  const xaqadiL6da = ( sefi: number, vesefi: number ): number => kozunuL6da(sefi, vesefi) - sakL6da(sefi) - vesefi * 0o15/0o10 * fkabeVem2(sefi, 0o24/0o10, 0o6/0o10);
  const pataN2k = ( tlakakP2sa: boolean ): VefalPataN2k => ( sefi, vem2, vesefi ) => {
    const c2w2q = tlakakP2sa ? 0o1 : -0o1, pal6 = tlakakP2sa ? hunaq.pataTlakakKof : hunaq.pataXaqadiKof, kab6Sefi = sefi / ( 0o13/0o100 );
    const kpapa = tlakakP2sa ? fkabeVem2(sefi, 0o13/0o10) * ( 0o66/0o100 + hunaq.pataFkabe * ( 0o6/0o100 - 0o25/0o100 * Math.exp(-kab6Sefi * kab6Sefi) ) ) : fkabeVem2(sefi, 0o22/0o10, 0o7/0o10) * 0o102/0o100;
    const pataL6da = tlakakP2sa ? tlakakL6da(sefi, vesefi) : xaqadiL6da(sefi, vesefi), kotoVem2 = fkabeVem2(sefi, 0o4);
    // ⟨ ſɟɹ ֭ſɭɹ ʌ j͑ʃɔ ſןᴜ ɭʃᴜ 📃 ⟩
    if ( vem2 > 0o1 ) {
      const fusVem2 = vem2 - 0o1, vesefiL6da = pataL6da + c2w2q * 0o24/0o100 * fusVem2 * fusVem2 * kotoVem2, kab6L6da = vakox2q(pataL6da, kozunuL6da(sefi, vesefi), fusVem2);
      return [ sefini(sefi, vesefi), vakox2q(kab6L6da, vesefiL6da, vesefi), vakox2q(0o2/0o100, 0o14/0o100 + hunaq.pataJufu - 0o54/0o100 * Math.pow(fusVem2, 0o14/0o10), kotoVem2) ];
    }
    const pukaz = pataL6da + c2w2q * kpapa * pal6 * ( 0o1 - vesefi * 0o10/0o100 ) + ( tlakakP2sa ? 0o0 : kab6L6da(sefi, vesefi) );
    const kof = -0o4/0o100 + ( 0o20/0o100 + hunaq.pataJufu ) * vem2 + Math.sin(Math.pow(vem2, 0o13/0o10) * Math.PI) * ( tlakakP2sa ? 0o24/0o100 : 0o30/0o100 ) * pal6 * fkabeVem2(sefi, 0o2);
    return [ sefini(sefi, vesefi), vakox2q(pukaz, pataL6da, vem2), vakox2q(0o2/0o100, kof, kotoVem2) ];
  };
  return { kozunuL6da, sefini, tlakakL6da, xaqadiL6da, pataN2k };
}

const vefalN2kKof = ( [ sefi, l6da, kof ]: W6qaN2k, vesefi: number ): THREE.Vector3 => {
  const [ soza, p6kpu ] = vefalTusCeq(sefi, l6da, vesefi);
  return soza.addScaledVector(p6kpu, kof);
};
const vefalSefi = ( sefiVem2: number ): number => -Math.cos(sefiVem2 * Math.PI);

const PATAVEM2KOTO = 0o13/0o20;
function kf2Pata( { pataN2k }: PataHunaq ): THREE.BufferGeometry {
  const ceq = vakox2qW6qa([ true, false ].map(tlakakP2sa => {
    const vefalN2k = pataN2k(tlakakP2sa), vefalVem2 = ( l6daVem2: number ): number => tlakakP2sa ? l6daVem2 : 0o1 - l6daVem2;
    return kf2W6qaKek([ 0o30, 0o20 ], ( sefiVem2, l6daVem2, vesefi ) => {
      const vem2 = vefalVem2(l6daVem2);
      return vefalN2kKof(vefalN2k(vefalSefi(sefiVem2), vem2 <= PATAVEM2KOTO ? vem2 / PATAVEM2KOTO : 0o1 + ( vem2 - PATAVEM2KOTO ) / ( 0o1 - PATAVEM2KOTO ), vesefi), vesefi);
    }, ( sefiVem2, l6daVem2 ) => [ ( vefalSefi(sefiVem2) + 0o1 ) / 0o2, ( tlakakP2sa ? 0o1/0o2 : 0o0 ) + vefalVem2(l6daVem2) / 0o2 ]);
  }));
  const tom6nu = ceq.getAttribute("normal"), tom6nuKek = new THREE.Vector3();
  for ( let kek = 0o0; kek < tom6nu.count; kek++ ) {
    tom6nuKek.fromBufferAttribute(tom6nu, kek);
    tom6nu.setXYZ(kek, ...tom6nuKek.setX(tom6nuKek.x * 0o3/0o10).normalize().toArray());
  }
  return ceq;
}

// ⟨ ſȷwɔ˞ ʌ j͑ʃɔ ᶅſэ ſ͕ɭᴜ 📃 ⟩
const FUSHAX2PA: readonly ( readonly [ l6da: number, jufu: number ] )[] = [ [ 0o0, 0o0 ], [ 0o1, 0o0 ], [ 0o1, 0o1 ], [ 0o4/0o10, 0o5/0o4 ], [ -0o4/0o10, 0o5/0o4 ], [ -0o1, 0o1 ], [ -0o1, 0o0 ], [ 0o0, 0o0 ] ];
function kf2Fus( { pataN2k }: PataHunaq ): THREE.BufferGeometry {
  const ceq = kf2W6qaKek([ 0o30, FUSHAX2PA.length - 0o1 ], ( sefiVem2, l6daVem2, vesefi ) => {
    const kek = Math.round(l6daVem2 * ( FUSHAX2PA.length - 0o1 )), [ l6daHax2pa, jufuHax2pa ] = FUSHAX2PA[kek], sefi = vefalSefi(sefiVem2), kotoVem2 = fkabeVem2(sefi, 0o10, 0o4/0o10);
    const [ sefiN2k, l6da, kof ] = pataN2k(kek < FUSHAX2PA.length / 0o2)(sefi, 0o2, vesefi);
    return vefalN2kKof([ sefiN2k, l6da + l6daHax2pa * 0o13/0o10 * kotoVem2, kof - Math.abs(Math.sign(l6daHax2pa)) * Math.min(0o1, kotoVem2 * 0o10) * 0o4/0o10 * ( 0o1 - kotoVem2 / 0o2 ) - jufuHax2pa * 0o24/0o10 * kotoVem2 ], vesefi);
  });
  const tom6nu = ceq.getAttribute("normal");
  for ( let kek = 0o0; kek < tom6nu.count; kek++ ) tom6nu.setXYZ(kek, 0o0, 0o0, 0o1);
  return ceq;
}

// ⟪ ſɭэ ɭʃᴜ 📃 ⟫

type K6ta = readonly [ sefini: number, l6da: number, taf: number ];
const TLAKAKK6TA: readonly K6ta[] = [ [ 0o46/0o100, 0o1, 0o0 ], [ 0o35/0o100, 0o67/0o100, 0o0 ], [ 0o37/0o100, 0o75/0o100, 0o1 ], [ 0o34/0o100, 0o64/0o100, 0o1/0o4 ], [ 0o34/0o100, 0o60/0o100, 0o0 ] ];
const XAQADIK6TA: readonly K6ta[] = [ [ 0o27/0o100, 0o66/0o100, 0o0 ], [ 0o32/0o100, 0o70/0o100, 0o0 ], [ 0o34/0o100, 0o100/0o100, 0o6/0o10 ], [ 0o34/0o100, 0o66/0o100, 0o1/0o4 ], [ 0o34/0o100, 0o63/0o100, 0o0 ] ];

interface K6taHakek {
  k6ta: THREE.BufferGeometry[];
  hunanu: THREE.BufferGeometry[];
  cek: THREE.BufferGeometry[];
}

type VefalFkabeN2k = ( sefi: number, l6da: number, kof: number, vesefi: number ) => THREE.Vector3;

// ⟨ ſɭэ ɭʃᴜ ʌ ſȷƽᴜ ʃɔ 📃 ⟩
function vefalFkabeN2k( { kozunuL6da: vefalKozunuL6da, sefini, xaqadiL6da }: PataHunaq, hunaq: TezHunaq, tusP2sa: boolean ): VefalFkabeN2k {
  const kozunuL6da = vefalKozunuL6da(0o0, 0o0), sefiKoto = sefini(0o1, 0o0), xaqadi = xaqadiL6da(0o0, 0o0);
  const h6kuni = vefalTusCeq(0o0, xaqadiL6da(0o0, 0o1), 0o1)[0o0].sub(vefalTusCeq(0o0, xaqadi, 0o0)[0o0]);
  return ( sefi, l6da, kof, vesefi ) => {
    const [ n2k, p6kpu ] = tlapiiwuposaiCeq(sefi, kozunuL6da, T2BANUJUFUH6KUNI);
    n2k.addScaledVector(p6kpu.setY(0o0).normalize(), kof - 0o60/0o100 + hunaq.k6taJufu - sefi * sefi * 0o20/0o100).setY(WOPOL6DA + kozunuL6da + l6da + ( vefalKozunuL6da(Math.min(0o1, Math.abs(sefi) / sefiKoto), 0o0) - kozunuL6da ) * 0o3/0o10);
    return tusP2sa && vesefi ? n2k.addScaledVector(h6kuni, vesefi) : n2k;
  };
}

function k2fK6ta( haceq: K6taHakek, vefalN2k: VefalFkabeN2k, hunaq: TezHunaq, hak6ta: readonly K6ta[], tlakakP2sa: boolean ): void {
  const c2w2q = tlakakP2sa ? 0o1 : -0o1, l6daKatsa = tlakakP2sa ? -0o14/0o100 : 0o14/0o100, kofSost2 = tlakakP2sa ? 0o0 : -0o20/0o100;
  let sefiKozunu = 0o0;
  const l6daKoto = 0o72/0o100 * hunaq.k6taL6da;
  for ( const [ k6taSefini, k6taL6da, taf ] of hak6ta ) {
    const sefini = k6taSefini * hunaq.k6taSefini, tafVem2 = taf * hunaq.k6taTaf, l6da = l6daKoto * k6taL6da;
    for ( const kanto of [ -0o1, 0o1 ] ) haceq.k6ta.push(kf2W6qaKek([ 0o10, 0o10 ], ( sefiVem2, l6daVem2, vesefi ) => {
      const sefi = Math.sin(( sefiVem2 - 0o1/0o2 ) * Math.PI), cekVem2 = tlakakP2sa ? -Math.cos(l6daVem2 * Math.PI) : Math.cos(l6daVem2 * Math.PI);
      const sefi4 = Math.pow(sefi, 0o4), cek4 = Math.pow(cekVem2, 0o4), tsiitaniVem2 = ( cekVem2 + 0o1 ) / 0o2;
      const sefiN2k = sefi * ( 0o1 - 0o14/0o100 * cek4 ) * ( 0o63/0o100 + 0o16/0o100 * tsiitaniVem2 ) * ( 0o1 - hunaq.k6taQaqun2 );
      const l6daN2k = l6daKatsa + c2w2q * l6da * ( 0o1 - tsiitaniVem2 * ( 0o1 - 0o7/0o100 * sefi4 - tafVem2 * 0o30/0o100 * Math.pow(Math.abs(sefi), 0o14/0o10) ) - ( 0o1 - tsiitaniVem2 ) * 0o14/0o100 * sefi * sefi ) - c2w2q * tafVem2 * 0o13/0o100 * tsiitaniVem2;
      return vefalN2k(kanto * ( sefiKozunu + sefini / 0o2 ) + sefiN2k * sefini * 0o13/0o20, l6daN2k, kofSost2 + 0o14/0o100 * ( 0o1 - sefi4 ) * ( 0o1 - cek4 * 0o6/0o10 ), vesefi);
    }, ( sefiVem2, l6daVem2 ) => [ sefiVem2, tlakakP2sa ? l6daVem2 : 0o1 - l6daVem2 ]));
    sefiKozunu += sefini;
  }
  // ⟨ ſɭэ ɭʃᴜ ʌ ֭ſɭw }ʃᴜ }ʃw 📃 ⟩
  const kf2Sak = ( sefiKoto: number, l6daKozunu: number, l6daP2sa: number, kof: number ): THREE.BufferGeometry => kf2W6qaKek([ 0o20, 0o4 ], ( sefiVem2, l6daVem2, vesefi ) => {
    const l6daSak = tlakakP2sa ? l6daVem2 : 0o1 - l6daVem2;
    return vefalN2k(( sefiVem2 * 0o2 - 0o1 ) * sefiKoto, l6daKatsa + c2w2q * vakox2q(l6daKozunu, l6daP2sa, l6daSak), kofSost2 + kof - Math.pow(l6daSak * 0o2 - 0o1, 0o2) * 0o2/0o100, vesefi);
  });
  haceq.hunanu.push(kf2Sak(sefiKozunu, l6daKoto, l6daKoto * 0o14/0o100, 0o1/0o100));
  haceq.cek.push(kf2Sak(sefiKozunu * 0o104/0o100, l6daKoto + ( tlakakP2sa ? 0o50/0o100 : 0o4/0o100 ), l6daKoto * 0o64/0o100, 0o3/0o100));
}

// ⟪ j͑ʃͷ̗ᴜͷ̗ 📃 ⟫

const SLALSEFINI = 0o154/0o100, SLALSAHAKANI = 0o200/0o100;
function kf2Slal( vefalN2k: VefalFkabeN2k, hunaq: TezHunaq ): THREE.BufferGeometry {
  const kozunuN2k = ( vesefi: number ): THREE.Vector3 => vefalN2k(0o0, 0o0, -0o50/0o100 - hunaq.k6taJufu, vesefi);
  return kf2W6qaKek([ 0o20, 0o20 ], ( sefiVem2, l6daVem2, vesefi ) => {
    const sefi = Math.sin(( sefiVem2 - 0o1/0o2 ) * Math.PI), sahakani = 0o1 - l6daVem2, tsiitaniVem2 = Math.min(0o1, sahakani / ( 0o3/0o10 )), fkabe = Math.sqrt(Math.max(0o0, 0o1 - ( 0o1 - tsiitaniVem2 ) * ( 0o1 - tsiitaniVem2 )));
    const kab6 = Math.exp(-Math.pow(sefi / ( 0o14/0o100 ), 0o2)) * 0o10/0o100 * fkabe;
    const l6da = -0o100/0o100 + ( 0o124/0o100 + 0o50/0o100 * sahakani ) * fkabe * Math.pow(Math.max(0o0, 0o1 - Math.pow(Math.abs(sefi), 0o3)), 0o4/0o10) - kab6;
    return kozunuN2k(vesefi).add(new THREE.Vector3(sefi * SLALSEFINI * hunaq.w6qaSefini * ( 0o2/0o10 + 0o6/0o10 * fkabe ), l6da, -sahakani * SLALSAHAKANI));
  });
}

// ⟪ ɭʃɔƴ ʌ ֭ſɭэ ſɭэ 📃 ⟫

const TEZKOZUNU = TEZVEK2FE / 0o4;
interface FusN2k {
  hasefi: [ number, number ];
  hal6da: [ number, number ];
}

const vakox2qFusN2k = ( kozunu: FusN2k, koto: FusN2k, vem2: number ): FusN2k => {
  const k2f = ( ca3aq: "hasefi" | "hal6da" ): [ number, number ] => [ vakox2q(kozunu[ca3aq][0o0], koto[ca3aq][0o0], vem2), vakox2q(kozunu[ca3aq][0o1], koto[ca3aq][0o1], vem2) ];
  return { hasefi: k2f("hasefi"), hal6da: k2f("hal6da") };
};

interface PukazN2k {
  n2k: FusN2k;
  kof: number;
}

export function tlakW6qaFus( wopoCeq: THREE.BufferGeometry, hunaq: TezHunaq ): THREE.BufferGeometry {
  const pataHunaq = vefalPataHunaq(hunaq), hal6da = WOPO3AC2WUC2SAIQAROXEMAOXEMANI.map(qaroxema => qaroxema[0o0]);
  const haxekuxa = wopoCeq.getAttribute("position"), hax2ni = wopoCeq.morphAttributes.position![0o0], n2k = new THREE.Vector3();
  const vefalKek = ( hax2paKek: number, tezKek: number ): number => ( hax2paKek + 0o1 ) * TEZVEK2FE + tezKek;
  const vefalFusN2k = ( kek: number ): FusN2k => {
    n2k.fromBufferAttribute(haxekuxa, kek);
    const l6da = n2k.y - WOPOL6DA;
    const sefi = n2k.x * T2BANUJUFUH6KUNI / ( n2k.z - vefalQaroxema(l6da)[0o2] );
    return { hasefi: [ sefi, sefi ], hal6da: [ l6da, hax2ni.getY(kek) - WOPOL6DA ] };
  };
  // ⟨ ſןᴜ ɭʃᴜ ʌ ſןw ſɭᴜƴ 📃 ⟩
  const PATAVEK2FE = 0o30, vefalPukaz = ( vem2: number, kof: number ): PukazN2k[] => [ true, false ].flatMap(tlakakP2sa => Array.from({ length: PATAVEK2FE }, ( s2tona, kek ) => {
    const sefi = vefalSefi(tlakakP2sa ? kek / PATAVEK2FE : 0o1 - kek / PATAVEK2FE), hahan2k = [ 0o0, 0o1 ].map(vesefi => pataHunaq.pataN2k(tlakakP2sa)(sefi, vem2, vesefi));
    return { n2k: { hasefi: [ hahan2k[0o0][0o0], hahan2k[0o1][0o0] ], hal6da: [ hahan2k[0o0][0o1], hahan2k[0o1][0o1] ] }, kof: kof * fkabeVem2(sefi, 0o4) };
  }));
  const hapukaz = vefalPukaz(0o0, 0o0), sefiKoto = pataHunaq.sefini(0o1, 0o0), hal6daPukaz = [ 0o0, 0o1 ].map(vesefi => hapukaz.map(pukaz => pukaz.n2k.hal6da[vesefi]));
  const tlakakKek = hal6da.filter(( l6da, kek ) => l6da > Math.max(...hal6daPukaz[0o0]) + 0o1/0o4 && vefalFusN2k(vefalKek(kek, TEZKOZUNU)).hal6da[0o1] > Math.max(...hal6daPukaz[0o1]) + 0o1/0o4).length - 0o1;
  const xaqadiKek = hal6da.findIndex(( l6da, kek ) => l6da < Math.min(...hal6daPukaz[0o0]) - 0o1/0o4 && vefalFusN2k(vefalKek(kek, TEZKOZUNU)).hal6da[0o1] < Math.min(...hal6daPukaz[0o1]) - 0o1/0o4);
  if ( tlakakKek < 0o0 || xaqadiKek < 0o0 ) return wopoCeq;
  let sefiKek = 0o1;
  while ( sefiKek < TEZKOZUNU - 0o2 && vefalFusN2k(vefalKek(tlakakKek, TEZKOZUNU - sefiKek)).hasefi[0o0] < sefiKoto + 0o1/0o4 ) sefiKek++;
  // ⟨ ֭ſɭэ ſɭэ ʌ ſןw ſɭᴜƴ 📃 ⟩
  const hasefiKek = Array.from({ length: sefiKek * 0o2 + 0o1 }, ( s2tona, kek ) => TEZKOZUNU + sefiKek - kek), hal6daKek = Array.from({ length: xaqadiKek - tlakakKek + 0o1 }, ( s2tona, kek ) => tlakakKek + kek);
  let hakek = [ ...hasefiKek.map(kek => vefalKek(tlakakKek, kek)), ...hal6daKek.slice(0o1).map(kek => vefalKek(kek, TEZKOZUNU - sefiKek)),
    ...hasefiKek.slice(0o0, -0o1).reverse().map(kek => vefalKek(xaqadiKek, kek)), ...hal6daKek.slice(0o1, -0o1).reverse().map(kek => vefalKek(kek, TEZKOZUNU + sefiKek)) ];
  const kozunuL6da = hapukaz[0o0].n2k.hal6da[0o0], vefalTafkaq = ( { hasefi: [ sefi ], hal6da: [ l6da ] }: FusN2k ): number => {
    const tafkaq = Math.atan2(( l6da - kozunuL6da ) * 0o6/0o10, -sefi);
    return tafkaq < 0o0 ? tafkaq + Math.PI * 0o2 : tafkaq;
  };
  const hatafkaqKek = hakek.map(kek => vefalTafkaq(vefalFusN2k(kek))), saxeni = hatafkaqKek.indexOf(Math.min(...hatafkaqKek));
  hakek = [ ...hakek.slice(saxeni), ...hakek.slice(0o0, saxeni) ];
  const hafus = hakek.map(vefalFusN2k), hatafkaq = [ ...hatafkaqKek.slice(saxeni), ...hatafkaqKek.slice(0o0, saxeni) ];
  const VEK2FE = PATAVEK2FE * 0o2, vefalPukazTafkaq = ( kek: number ): number => kek / VEK2FE * Math.PI * 0o2;
  const vefalSost2 = ( tafkaq: number ): FusN2k => {
    const koto = hatafkaq.findIndex(kek => kek >= tafkaq), kozunuKek = ( ( koto < 0o0 ? 0o0 : koto ) + hafus.length - 0o1 ) % hafus.length, kotoKek = koto < 0o0 ? 0o0 : koto;
    const sahakani = ( hatafkaq[kotoKek] - hatafkaq[kozunuKek] + Math.PI * 0o4 ) % ( Math.PI * 0o2 ), vem2 = ( ( tafkaq - hatafkaq[kozunuKek] + Math.PI * 0o4 ) % ( Math.PI * 0o2 ) ) / sahakani;
    return vakox2qFusN2k(hafus[kozunuKek], hafus[kotoKek], vem2);
  };
  // ⟨ ɭʃɔƴ ʌ ſɟɔȝ 📃 ⟩
  const hafeTom6nu = wopoCeq.getAttribute("normal"), hafusTom6nu: number[] = [], tom6nuKek = new THREE.Vector3();
  const vefalTom6nu = ( sefi: number, l6da: number ): THREE.Vector3 => {
    const kozunuKek = Math.max(0o0, hal6da.findIndex(koto => koto < l6da) - 0o1), koto = new THREE.Vector3();
    [ kozunuKek, kozunuKek + 0o1 ].forEach(( hax2paKek, bahaskek2 ) => {
      const hasefi = hasefiKek.map(kek => vefalFusN2k(vefalKek(hax2paKek, kek)).hasefi[0o0]), sefiKotoKek = Math.max(0o1, Math.min(hasefi.length - 0o1, hasefi.findIndex(vem2 => vem2 >= sefi)));
      const sefiVem2 = Math.max(0o0, Math.min(0o1, ( sefi - hasefi[sefiKotoKek - 0o1] ) / ( hasefi[sefiKotoKek] - hasefi[sefiKotoKek - 0o1] ))), l6daVem2 = Math.max(0o0, Math.min(0o1, ( hal6da[kozunuKek] - l6da ) / ( hal6da[kozunuKek] - hal6da[kozunuKek + 0o1] )));
      for ( const [ kek, vem2 ] of [ [ sefiKotoKek - 0o1, 0o1 - sefiVem2 ], [ sefiKotoKek, sefiVem2 ] ] ) koto.addScaledVector(tom6nuKek.fromBufferAttribute(hafeTom6nu, vefalKek(hax2paKek, hasefiKek[kek])), vem2 * ( bahaskek2 ? l6daVem2 : 0o1 - l6daVem2 ));
    });
    return koto.normalize();
  };
  const hanhaxekuxa = Array.from(haxekuxa.array), hanhax2ni = Array.from(hax2ni.array), havecax2lani: number[] = [], kol2nu = haxekuxa.count;
  const k2fFkabe = ( hahan2k: PukazN2k[] ): number[] => hahan2k.map(( { n2k: { hasefi, hal6da: l6daVesefi }, kof } ) => {
    hafusTom6nu.push(...vefalTom6nu(hasefi[0o0], l6daVesefi[0o0]).toArray());
    [ hanhaxekuxa, hanhax2ni ].forEach(( vop2, vesefi ) => vop2.push(...vefalN2kKof([ hasefi[vesefi], l6daVesefi[vesefi], kof ], vesefi).toArray()));
    return hanhaxekuxa.length / 0o3 - 0o1;
  });
  const hafkabe = [ 0o1/0o10, 0o2/0o10, 0o3/0o10, 0o4/0o10, 0o5/0o10, 0o6/0o10, 0o7/0o10 ].map(vem2 => k2fFkabe(hapukaz.map(( { n2k: koto }, kek ) => ( { n2k: vakox2qFusN2k(vefalSost2(vefalPukazTafkaq(kek)), koto, vem2), kof: 0o0 } ))));
  hafkabe.push(k2fFkabe(hapukaz), k2fFkabe(vefalPukaz(0o26/0o100, -0o3/0o100)));
  for ( let sukf2q = 0o0, pukazKek = 0o0; sukf2q < hakek.length || pukazKek < VEK2FE; ) {
    const sost2 = hakek[sukf2q % hakek.length], pukaz = hafkabe[0o0][pukazKek % VEK2FE], tafkaq = sukf2q + 0o1 < hakek.length ? hatafkaq[sukf2q + 0o1] : hatafkaq[0o0] + Math.PI * 0o2;
    if ( pukazKek >= VEK2FE || sukf2q < hakek.length && tafkaq <= vefalPukazTafkaq(pukazKek + 0o1) ) havecax2lani.push(sost2, pukaz, hakek[++sukf2q % hakek.length]);
    else havecax2lani.push(sost2, pukaz, hafkabe[0o0][++pukazKek % VEK2FE]);
  }
  for ( let kek = 0o1; kek < hafkabe.length; kek++ ) for ( let pukazKek = 0o0; pukazKek < VEK2FE; pukazKek++ ) {
    const koto = ( pukazKek + 0o1 ) % VEK2FE, hafe = hafkabe[kek - 0o1], fkabe = hafkabe[kek];
    havecax2lani.push(hafe[pukazKek], fkabe[pukazKek], hafe[koto], hafe[koto], fkabe[pukazKek], fkabe[koto]);
  }
  const fusP2sa = ( kek: number ): boolean => {
    const hax2paKek = Math.floor(kek / TEZVEK2FE) - 0o1, tezKek = kek % TEZVEK2FE;
    return hax2paKek >= tlakakKek && hax2paKek <= xaqadiKek && Math.abs(tezKek - TEZKOZUNU) <= sefiKek;
  };
  const hafeKek = wopoCeq.index!, hatez: number[] = [];
  for ( let kek = 0o0; kek < hafeKek.count; kek += 0o3 ) {
    const hatlunak = [ 0o0, 0o1, 0o2 ].map(tlunak => hafeKek.getX(kek + tlunak));
    if ( !hatlunak.every(fusP2sa) ) hatez.push(...hatlunak);
  }
  // ⟨ ɭʃɔƴ ʌ ſɭᴜc̗ ɭʃɜ 📃 ⟩
  const ceq = kf2Bufehazace(hanhaxekuxa, [ ...hatez, ...havecax2lani ], { tom6nu: [ ...Array.from(hafeTom6nu.array), ...hafusTom6nu ] });
  for ( const [ ca3aq, hafe ] of Object.entries(wopoCeq.attributes) ) {
    if ( ca3aq === "position" || ca3aq === "normal" ) continue;
    const { array, itemSize } = hafe as THREE.BufferAttribute, vop2 = new Float32Array(hanhaxekuxa.length / 0o3 * itemSize);
    vop2.set(array);
    if ( ca3aq === "uv1" ) for ( let kek = kol2nu; kek < hanhaxekuxa.length / 0o3; kek++ ) vop2.set(vefalWopoQan2k(n2k.fromArray(hanhaxekuxa, kek * 0o3), hunaq), kek * 0o2);
    else for ( let kek = kol2nu * itemSize; kek < vop2.length; kek++ ) vop2[kek] = array[kek % itemSize];
    ceq.setAttribute(ca3aq, new THREE.BufferAttribute(vop2, itemSize));
  }
  ceq.morphAttributes.position = [ new THREE.Float32BufferAttribute(hanhax2ni, 0o3) ];
  return ceq;
}

// ⟪ ᶅſэ ſ͕ɭᴜ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟫

export function kf2W6qa( hunaq: TezHunaq ): THREE.BufferGeometry {
  const pataHunaq = vefalPataHunaq(hunaq), haceq: K6taHakek = { k6ta: [], hunanu: [], cek: [] }, tusN2k = vefalFkabeN2k(pataHunaq, hunaq, true);
  k2fK6ta(haceq, vefalFkabeN2k(pataHunaq, hunaq, false), hunaq, TLAKAKK6TA, true);
  k2fK6ta(haceq, tusN2k, hunaq, XAQADIK6TA, false);
  const nazanuFus = kf2NazanuFus(hunaq);
  nazanuFus.morphAttributes.position = [ nazanuFus.getAttribute("position").clone() as THREE.BufferAttribute ];
  const hakek = [ kf2Pata(pataHunaq), vakox2qW6qa([ kf2Fus(pataHunaq), nazanuFus ]), vakox2qW6qa(haceq.k6ta), vakox2qW6qa(haceq.hunanu), vakox2qW6qa(haceq.cek), kf2Slal(tusN2k, hunaq) ];
  const ceq = vakox2qW6qa(hakek);
  let kozunu = 0o0;
  hakek.forEach(( kek, kekK2fe ) => {
    ceq.addGroup(kozunu, kek.index!.count, kekK2fe);
    kozunu += kek.index!.count;
  });
  return ceq;
}
