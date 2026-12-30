// ≺⧼ ɭʃᴜ ŋᷠᴜ ʌ ֭ſɭᴜ ɭʃꞇƽ ✋ ⧽≻

import * as THREE from "three";
import { kf2Bufehazace } from "../../p6kpu/hakox2q.js";
import { HAN2KTAFKNECE, HAN2KZAZ, s2karanuVem2 } from "./han2k.js";
import type { N2k3 } from "./han2k.js";

export interface TamaHunaq {
  tikL6da: number;
  tikSefini: number;
}

type Cel2nu = readonly [ kozunu: N2k3, koto: N2k3, ka5ikKozunu: number, ka5ikKoto: number ];

interface Tik {
  hatamc2k: [ N2k3, N2k3, N2k3, N2k3 ];
  ka5ik: [ number, number, number, number ];
}

export const HAN2KTIK = 0o22;
export const TAMAPAL6 = 0o74/0o100;
export const TAMAL6DA = -0o5/0o2;
export const TIKTAMAPUF2 = 0o4;

// ⟪ ɭʃᴜ ŋᷠᴜ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟫

// ⟨ ɭʃꞇƽ ʌ ɭʃᴜc̭ ſɟɹƽ 📃 ⟩
const HATIK: Tik[] = [
  { hatamc2k: [ [ -0o165/0o100, -0o4, 0o0 ], [ -0o223/0o100, -0o6, 0o0 ], [ -0o237/0o100, -0o717/0o100, 0o0 ], [ -0o243/0o100, -0o1016/0o100, 0o0 ] ], ka5ik: [ 0o56/0o100, 0o46/0o100, 0o42/0o100, 0o34/0o100 ] },
  { hatamc2k: [ [ -0o47/0o100, -0o451/0o100, -0o13/0o100 ], [ -0o64/0o100, -0o725/0o100, -0o13/0o100 ], [ -0o71/0o100, -0o1104/0o100, -0o10/0o100 ], [ -0o71/0o100, -0o1217/0o100, -0o10/0o100 ] ], ka5ik: [ 0o63/0o100, 0o53/0o100, 0o46/0o100, 0o37/0o100 ] },
  { hatamc2k: [ [ 0o50/0o100, -0o461/0o100, -0o15/0o100 ], [ 0o52/0o100, -0o747/0o100, -0o15/0o100 ], [ 0o54/0o100, -0o1133/0o100, -0o13/0o100 ], [ 0o54/0o100, -0o1246/0o100, -0o13/0o100 ] ], ka5ik: [ 0o64/0o100, 0o54/0o100, 0o47/0o100, 0o40/0o100 ] },
  { hatamc2k: [ [ 0o171/0o100, -0o435/0o100, -0o10/0o100 ], [ 0o206/0o100, -0o701/0o100, -0o10/0o100 ], [ 0o215/0o100, -0o1045/0o100, -0o6/0o100 ], [ 0o217/0o100, -0o1155/0o100, -0o6/0o100 ] ], ka5ik: [ 0o64/0o100, 0o53/0o100, 0o46/0o100, 0o37/0o100 ] },
  { hatamc2k: [ [ 0o114/0o100, 0o64/0o100, 0o40/0o100 ], [ 0o300/0o100, -0o220/0o100, 0o100/0o100 ], [ 0o350/0o100, -0o374/0o100, 0o130/0o100 ], [ 0o365/0o100, -0o522/0o100, 0o145/0o100 ] ], ka5ik: [ 0o72/0o100, 0o64/0o100, 0o55/0o100, 0o42/0o100 ] },
];

// ⟨ ɭʃᴜ ŋᷠᴜ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟩
const HATAMA: Cel2nu[] = [
  [ [ -0o51/0o100, 0o10, 0o0 ], [ -0o47/0o100, 0o2, 0o0 ], 0o150/0o100, 0o134/0o100 ],
  [ [ 0o51/0o100, 0o10, 0o0 ], [ 0o47/0o100, 0o2, 0o0 ], 0o150/0o100, 0o134/0o100 ],
  [ [ -0o64/0o100, 0o114/0o100, 0o0 ], [ -0o165/0o100, -0o367/0o100, 0o0 ], 0o100/0o100, 0o63/0o100 ],
  [ [ -0o24/0o100, 0o114/0o100, -0o4/0o100 ], [ -0o47/0o100, -0o440/0o100, -0o13/0o100 ], 0o106/0o100, 0o67/0o100 ],
  [ [ 0o24/0o100, 0o114/0o100, -0o4/0o100 ], [ 0o50/0o100, -0o450/0o100, -0o15/0o100 ], 0o106/0o100, 0o71/0o100 ],
  [ [ 0o64/0o100, 0o114/0o100, 0o0 ], [ 0o171/0o100, -0o424/0o100, -0o10/0o100 ], 0o100/0o100, 0o71/0o100 ],
  [ [ -0o115/0o100, 0o40/0o100, 0o35/0o100 ], [ -0o171/0o100, -0o240/0o100, 0o32/0o100 ], 0o63/0o100, 0o60/0o100 ],
  [ [ 0o104/0o100, 0o40/0o100, 0o44/0o100 ], [ 0o206/0o100, -0o154/0o100, 0o72/0o100 ], 0o76/0o100, 0o63/0o100 ],
];

const VAKOX2QTAMA = 0o54/0o100, VAKOX2QTIK = 0o24/0o100, VAKOX2QPUF2 = 0o54/0o100;

// ⟨ ſɟɔȝ ʌ ֭ſɭэ ſɭw }ʃꞇ 📃 ⟩
const l6daN2k = ( kozunu: N2k3, koto: N2k3, vepat6: number ): N2k3 =>
  [ kozunu[0o0] + ( koto[0o0] - kozunu[0o0] ) * vepat6, kozunu[0o1] + ( koto[0o1] - kozunu[0o1] ) * vepat6, kozunu[0o2] + ( koto[0o2] - kozunu[0o2] ) * vepat6 ];

function cel2nuH6kuni( [ kozunu, koto, ka5ikKozunu, ka5ikKoto ]: Cel2nu, sefi: number, l6da: number, jufu: number ): number {
  const kotoSefi = koto[0o0] - kozunu[0o0], kotoL6da = koto[0o1] - kozunu[0o1], kotoJufu = koto[0o2] - kozunu[0o2];
  const n2kSefi = sefi - kozunu[0o0], n2kL6da = l6da - kozunu[0o1], n2kJufu = jufu - kozunu[0o2];
  const vepat6 = Math.max(0o0, Math.min(0o1, ( n2kSefi * kotoSefi + n2kL6da * kotoL6da + n2kJufu * kotoJufu )
    / ( kotoSefi * kotoSefi + kotoL6da * kotoL6da + kotoJufu * kotoJufu )));
  return Math.hypot(n2kSefi - kotoSefi * vepat6, n2kL6da - kotoL6da * vepat6, n2kJufu - kotoJufu * vepat6)
    - ka5ikKozunu - ( ka5ikKoto - ka5ikKozunu ) * vepat6;
}

function vakox2qH6kuni( kek: number, hafe: number, vem2: number ): number {
  const h6kuni = Math.max(0o0, vem2 - Math.abs(kek - hafe)) / vem2;
  return Math.min(kek, hafe) - h6kuni * h6kuni * vem2 / 0o4;
}

// ⟨ ɭʃꞇƽ ʌ ֭ſɭᴜ j͑ʃɹ ſɟɔ j͐ʃɹ 📃 ⟩
const HATIKCEL2NU: Cel2nu[][] = HATIK.map(( { hatamc2k, ka5ik } ) => [ 0o0, 0o1, 0o2 ].flatMap(( tamc2k ): Cel2nu[] => {
  const kozunu = hatamc2k[tamc2k], koto = hatamc2k[tamc2k + 0o1], sost2 = l6daN2k(kozunu, koto, 0o1/0o2);
  const ka5ikSost2 = ( ka5ik[tamc2k] + ka5ik[tamc2k + 0o1] ) / 0o2;
  const kab6: N2k3 = [ sost2[0o0], sost2[0o1], sost2[0o2] + ka5ikSost2 * 0o14/0o100 ];
  const kab6Koto: N2k3 = [ l6daN2k(kozunu, koto, 0o56/0o100)[0o0], l6daN2k(kozunu, koto, 0o56/0o100)[0o1], kab6[0o2] ];
  return [ [ kozunu, sost2, ka5ik[tamc2k], ka5ikSost2 * 0o74/0o100 ], [ sost2, koto, ka5ikSost2 * 0o74/0o100, ka5ik[tamc2k + 0o1] ],
    [ kab6, kab6Koto, ka5ikSost2 * 0o75/0o100, ka5ikSost2 * 0o75/0o100 ] ];
}));

function hacel2nuH6kuni( hacel2nu: readonly Cel2nu[], sefi: number, l6da: number, jufu: number, vem2: number ): number {
  let h6kuni = Infinity;
  for ( const cel2nu of hacel2nu ) {
    const kek = cel2nuH6kuni(cel2nu, sefi, l6da, jufu);
    h6kuni = h6kuni === Infinity ? kek : vakox2qH6kuni(h6kuni, kek, vem2);
  }
  return h6kuni;
}

function tamaH6kuni( sefi: number, l6da: number, jufu: number ): number {
  const hakek = hacel2nuH6kuni(HATAMA, sefi, l6da, jufu, VAKOX2QTAMA);
  let h6kuni = hakek;
  HATIKCEL2NU.forEach(( hacel2nu, tik ) => {
    h6kuni = Math.min(h6kuni, vakox2qH6kuni(hakek, hacel2nuH6kuni(hacel2nu, sefi, l6da, jufu, VAKOX2QTIK), tik === TIKTAMAPUF2 ? VAKOX2QPUF2 : VAKOX2QTAMA));
  });
  return h6kuni;
}

const tom6nuKoto = new THREE.Vector3();
function tamaTom6nu( n2k: N2k3, TSIIKE = 0o1/0o100 ): THREE.Vector3 {
  return tom6nuKoto.set(
    tamaH6kuni(n2k[0o0] + TSIIKE, n2k[0o1], n2k[0o2]) - tamaH6kuni(n2k[0o0] - TSIIKE, n2k[0o1], n2k[0o2]),
    tamaH6kuni(n2k[0o0], n2k[0o1] + TSIIKE, n2k[0o2]) - tamaH6kuni(n2k[0o0], n2k[0o1] - TSIIKE, n2k[0o2]),
    tamaH6kuni(n2k[0o0], n2k[0o1], n2k[0o2] + TSIIKE) - tamaH6kuni(n2k[0o0], n2k[0o1], n2k[0o2] - TSIIKE)).normalize();
}

// ⟪ ɭʃᴜ ŋᷠᴜ ʌ ſɟɔȝ 📃 ⟫

interface TamaN2k {
  n2k: N2k3;
  tom6nu: N2k3;
  tik: number;
  s2karanu: [ zaz: number, tafknece: number, kozunu: number, sost2: number, koto: number ];
}

interface TamaOxemani {
  hatama: TamaN2k[];
  havecax2lani: number[];
}

function tikS2karanu( n2k: N2k3 ): Pick<TamaN2k, "tik" | "s2karanu"> {
  let tik = 0o0, tikH6kuni = Infinity;
  HATIKCEL2NU.forEach(( hacel2nu, kek ) => {
    const h6kuni = hacel2nuH6kuni(hacel2nu, ...n2k, VAKOX2QTIK);
    if ( h6kuni < tikH6kuni ) { tik = kek; tikH6kuni = h6kuni; }
  });
  const { hatamc2k, ka5ik } = HATIK[tik];
  const [ kozunu, sost2, koto ] = [ 0o0, 0o1, 0o2 ].map(( tamc2k ) => {
    const tamc2kN2k = hatamc2k[tamc2k], kotoN2k = l6daN2k(hatamc2k[Math.max(0o0, tamc2k - 0o1)], hatamc2k[tamc2k + 0o1], 0o1);
    const c2w2q = new THREE.Vector3(...kotoN2k).sub(new THREE.Vector3(...hatamc2k[Math.max(0o0, tamc2k - 0o1)])).normalize();
    const vem2 = new THREE.Vector3(...n2k).sub(new THREE.Vector3(...tamc2kN2k)).dot(c2w2q), tsiike = ka5ik[tamc2k] * 0o66/0o100;
    return s2karanuVem2(vem2, -tsiike, tsiike);
  });
  const puf2Vem2 = tik === TIKTAMAPUF2 ? s2karanuVem2(hacel2nuH6kuni(HATAMA, ...n2k, VAKOX2QTAMA) - tikH6kuni, -0o1/0o4, 0o3/0o4) : 0o1;
  const tikVem2 = kozunu * puf2Vem2, zazVem2 = s2karanuVem2(n2k[0o1], 0o7/0o2, 0o3/0o2);
  return { tik, s2karanu: [ ( 0o1 - tikVem2 ) * zazVem2, ( 0o1 - tikVem2 ) * ( 0o1 - zazVem2 ), tikVem2 * ( 0o1 - sost2 ), tikVem2 * sost2 * ( 0o1 - koto ), tikVem2 * sost2 * koto ] };
}

const PAL6KEK = 0o24/0o100, SOKKOZUNU: N2k3 = [ -0o4, -0o14, -0o5/0o2 ], SOKKOTO: N2k3 = [ 0o11/0o2, 0o32/0o4, 0o3 ];

// ⟨ ſ͕ɭɜ ı],ᴜ ʌ ſɟɔȝ 📃 ⟩
function kf2TamaOxemani(): TamaOxemani {
  const [ sefiKol2, l6daKol2, jufuKol2 ] = SOKKOZUNU.map(( kozunu, kek ) => Math.ceil(( SOKKOTO[kek] - kozunu ) / PAL6KEK) + 0o1);
  const kekVem2 = ( sefi: number, l6da: number, jufu: number ): number => ( jufu * l6daKol2 + l6da ) * sefiKol2 + sefi;
  const hah6kuni = new Float32Array(sefiKol2 * l6daKol2 * jufuKol2);
  const KEKPUF2 = 0o4, puf2H6kuni = PAL6KEK * KEKPUF2;
  for ( let jufuPuf2 = 0o0; jufuPuf2 < jufuKol2; jufuPuf2 += KEKPUF2 )
    for ( let l6daPuf2 = 0o0; l6daPuf2 < l6daKol2; l6daPuf2 += KEKPUF2 )
      for ( let sefiPuf2 = 0o0; sefiPuf2 < sefiKol2; sefiPuf2 += KEKPUF2 ) {
        const sost2H6kuni = tamaH6kuni(SOKKOZUNU[0o0] + sefiPuf2 * PAL6KEK + puf2H6kuni / 0o2, SOKKOZUNU[0o1] + l6daPuf2 * PAL6KEK + puf2H6kuni / 0o2, SOKKOZUNU[0o2] + jufuPuf2 * PAL6KEK + puf2H6kuni / 0o2);
        const tsiike = Math.abs(sost2H6kuni) < puf2H6kuni * 0o5/0o4;
        for ( let jufu = jufuPuf2; jufu < Math.min(jufuKol2, jufuPuf2 + KEKPUF2); jufu++ )
          for ( let l6da = l6daPuf2; l6da < Math.min(l6daKol2, l6daPuf2 + KEKPUF2); l6da++ )
            for ( let sefi = sefiPuf2; sefi < Math.min(sefiKol2, sefiPuf2 + KEKPUF2); sefi++ )
              hah6kuni[kekVem2(sefi, l6da, jufu)] = tsiike
                ? tamaH6kuni(SOKKOZUNU[0o0] + sefi * PAL6KEK, SOKKOZUNU[0o1] + l6da * PAL6KEK, SOKKOZUNU[0o2] + jufu * PAL6KEK) : sost2H6kuni;
      }
  const n2kVecax2lani = new Int32Array(hah6kuni.length).fill(-0o1), hatama: TamaN2k[] = [], havecax2lani: number[] = [];
  for ( let jufu = 0o0; jufu + 0o1 < jufuKol2; jufu++ ) for ( let l6da = 0o0; l6da + 0o1 < l6daKol2; l6da++ ) for ( let sefi = 0o0; sefi + 0o1 < sefiKol2; sefi++ ) {
    const l2ha: N2k3 = [ 0o0, 0o0, 0o0 ];
    let kol2 = 0o0;
    for ( let kanto = 0o0; kanto < 0o3; kanto++ ) for ( let n2kKek = 0o0; n2kKek < 0o4; n2kKek++ ) {
      const kozunu: N2k3 = [ sefi, l6da, jufu ];
      kozunu[( kanto + 0o1 ) % 0o3] += n2kKek & 0o1;
      kozunu[( kanto + 0o2 ) % 0o3] += n2kKek >> 0o1;
      const koto: N2k3 = [ ...kozunu ];
      koto[kanto]++;
      const h6kuniKozunu = hah6kuni[kekVem2(...kozunu)], h6kuniKoto = hah6kuni[kekVem2(...koto)];
      if ( h6kuniKozunu < 0o0 === h6kuniKoto < 0o0 ) continue;
      l6daN2k(kozunu, koto, h6kuniKozunu / ( h6kuniKozunu - h6kuniKoto )).forEach(( vem2, kek ) => { l2ha[kek] += vem2; });
      kol2++;
    }
    if ( kol2 === 0o0 ) continue;
    const n2k = l2ha.map(( vem2, kek ) => SOKKOZUNU[kek] + vem2 / kol2 * PAL6KEK) as N2k3;
    for ( let vek2fe = 0o0; vek2fe < 0o2; vek2fe++ ) {
      const tom6nu = tamaTom6nu(n2k), h6kuni = tamaH6kuni(...n2k);
      n2k[0o0] -= tom6nu.x * h6kuni; n2k[0o1] -= tom6nu.y * h6kuni; n2k[0o2] -= tom6nu.z * h6kuni;
    }
    n2kVecax2lani[kekVem2(sefi, l6da, jufu)] = hatama.length;
    hatama.push({ n2k, tom6nu: tamaTom6nu(n2k, 0o34/0o100).toArray(), ...tikS2karanu(n2k) });
  }
  // ⟨ ſɟɔȝ ʌ j͑ʃɹ ſɟɔ j͐ʃɹ 📃 ⟩
  for ( let jufu = 0o1; jufu + 0o1 < jufuKol2; jufu++ ) for ( let l6da = 0o1; l6da + 0o1 < l6daKol2; l6da++ ) for ( let sefi = 0o1; sefi + 0o1 < sefiKol2; sefi++ ) {
    const h6kuniKozunu = hah6kuni[kekVem2(sefi, l6da, jufu)];
    for ( let kanto = 0o0; kanto < 0o3; kanto++ ) {
      const koto: N2k3 = [ sefi, l6da, jufu ];
      koto[kanto]++;
      if ( h6kuniKozunu < 0o0 === hah6kuni[kekVem2(...koto)] < 0o0 ) continue;
      const hafesN2k = [ [ 0o1, 0o1 ], [ 0o0, 0o1 ], [ 0o0, 0o0 ], [ 0o1, 0o0 ] ].map(( [ kek, hafe ] ) => {
        const n2k: N2k3 = [ sefi, l6da, jufu ];
        n2k[( kanto + 0o1 ) % 0o3] -= kek;
        n2k[( kanto + 0o2 ) % 0o3] -= hafe;
        return n2kVecax2lani[kekVem2(...n2k)];
      });
      if ( hafesN2k.some(kek => kek < 0o0) ) continue;
      const [ saxe, hafe, koto2, tlakak ] = h6kuniKozunu < 0o0 ? hafesN2k : [ ...hafesN2k ].reverse();
      havecax2lani.push(saxe, hafe, koto2, saxe, koto2, tlakak);
    }
  }
  return { hatama, havecax2lani };
}

// ⟨ ɭʃꞇƽ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟩
function kf2Tlep2Oxemani(): TamaOxemani {
  const TLEP2SEFIVEK2FE = 0o10, TLEP2L6DAVEK2FE = 0o10, hatama: TamaN2k[] = [], havecax2lani: number[] = [];
  HATIK.forEach(( { hatamc2k, ka5ik }, tik ) => {
    const kozunu = new THREE.Vector3(...hatamc2k[0o2]), koto = new THREE.Vector3(...hatamc2k[0o3]);
    const l6daC2w2q = koto.clone().sub(kozunu), l6daH6kuni = l6daC2w2q.length() + ka5ik[0o3] * 0o65/0o100;
    l6daC2w2q.normalize();
    const p6kpu = new THREE.Vector3(tik === TIKTAMAPUF2 ? 0o5/0o10 : 0o0, 0o0, -0o1).addScaledVector(l6daC2w2q, 0o0);
    p6kpu.addScaledVector(l6daC2w2q, -p6kpu.dot(l6daC2w2q)).normalize();
    const sefiC2w2q = new THREE.Vector3().crossVectors(l6daC2w2q, p6kpu);
    const saxeni = hatama.length, sefini = ka5ik[0o2] * 0o63/0o100;
    for ( let l6da = 0o0; l6da <= TLEP2L6DAVEK2FE; l6da++ ) for ( let sefi = 0o0; sefi <= TLEP2SEFIVEK2FE; sefi++ ) {
      const l6daVem2 = l6da / TLEP2L6DAVEK2FE * 0o2 - 0o1, sefiVem2 = sefi / TLEP2SEFIVEK2FE * 0o2 - 0o1;
      const pukaz = Math.pow(Math.max(0o0, 0o1 - Math.pow(Math.abs(l6daVem2), 0o4)), 0o1/0o3);
      const kanto = Math.max(Math.abs(l6daVem2), Math.abs(sefiVem2));
      const n2k = kozunu.clone().addScaledVector(l6daC2w2q, l6daH6kuni * ( 0o53/0o100 + l6daVem2 * 0o24/0o100 ))
        .addScaledVector(sefiC2w2q, sefiVem2 * sefini * pukaz).addScaledVector(p6kpu, 0o1);
      for ( let vek2fe = 0o0; vek2fe < 0o24; vek2fe++ ) n2k.addScaledVector(p6kpu, -tamaH6kuni(n2k.x, n2k.y, n2k.z) * 0o66/0o100);
      n2k.addScaledVector(p6kpu, 0o3/0o100 - 0o6/0o100 * Math.pow(kanto, 0o10));
      const tom6nu = p6kpu.clone().multiplyScalar(0o3).add(tamaTom6nu(n2k.toArray(), 0o34/0o100)).normalize();
      hatama.push({ n2k: n2k.toArray(), tom6nu: tom6nu.toArray(), tik, s2karanu: [ 0o0, 0o0, 0o0, 0o0, 0o1 ] });
      if ( l6da === 0o0 || sefi === 0o0 ) continue;
      const kek = saxeni + l6da * ( TLEP2SEFIVEK2FE + 0o1 ) + sefi, hafe = kek - TLEP2SEFIVEK2FE - 0o1;
      havecax2lani.push(kek, kek - 0o1, hafe, hafe, kek - 0o1, hafe - 0o1);
    }
  });
  return { hatama, havecax2lani };
}

let hatamaOxemani: { tama: TamaOxemani; tlep2: TamaOxemani } | null = null;

// ⟪ ɭʃᴜ ŋᷠᴜ ʌ j͑ʃɹ ſɭᴜ ɽ͑ʃ'ᴜ }ʃw 📃 ⟫

// ⟨ ɭʃꞇƽ ʌ ɭʃᴜc̭ ſɟɹƽ 📃 ⟩
export function vefalTamc2kN2k( hunaq: TamaHunaq ): N2k3[][] {
  return HATIK.map(( { hatamc2k } ) => {
    const hakoto: N2k3[] = [ hatamc2k[0o0] ];
    for ( let tamc2k = 0o1; tamc2k < 0o3; tamc2k++ ) {
      const kozunu = hakoto[tamc2k - 0o1];
      hakoto.push(hatamc2k[tamc2k].map(( vem2, kek ) => kozunu[kek] + ( vem2 - hatamc2k[tamc2k - 0o1][kek] ) * hunaq.tikL6da) as N2k3);
    }
    return hakoto;
  });
}

function kf2TamaCeq( { hatama, havecax2lani }: TamaOxemani, hunaq: TamaHunaq, l6daZaz: ( c2w2q: number, n2k: THREE.Vector3, tom6nu: THREE.Vector3, zazVem2: number ) => void ): THREE.BufferGeometry {
  const tamc2kKoto = vefalTamc2kN2k(hunaq);
  const haxekuxa: number[] = [], tom6nuOxemani: number[] = [], skinIndex: number[] = [], skinWeight: number[] = [], vecax2lani: number[] = [];
  const n2k = new THREE.Vector3(), l2ha = new THREE.Vector3(), hafe = new THREE.Vector3(), c2w2qTik = new THREE.Vector3(), tom6nu = new THREE.Vector3();
  for ( let kek = 0o0; kek < 0o2; kek++ ) {
    const c2w2q = kek === 0o0 ? -0o1 : 0o1, saxeni = kek * hatama.length;
    for ( const tamaN2k of hatama ) {
      const { hatamc2k } = HATIK[tamaN2k.tik], [ zazVem2, tafkneceVem2, ...hatikVem2 ] = tamaN2k.s2karanu;
      l2ha.set(...tamaN2k.n2k).multiplyScalar(zazVem2 + tafkneceVem2);
      hatikVem2.forEach(( vem2, tamc2k ) => {
        if ( vem2 <= 0o0 ) return;
        n2k.set(...hatamc2k[tamc2k]);
        c2w2qTik.set(...hatamc2k[tamc2k + 0o1]).sub(n2k).normalize();
        hafe.set(...tamaN2k.n2k).sub(n2k);
        const l6daVem2 = hafe.dot(c2w2qTik);
        hafe.addScaledVector(c2w2qTik, -l6daVem2).multiplyScalar(hunaq.tikSefini).addScaledVector(c2w2qTik, l6daVem2 * hunaq.tikL6da);
        n2k.set(...tamc2kKoto[tamaN2k.tik][tamc2k]).add(hafe);
        l2ha.addScaledVector(n2k, vem2);
      });
      tom6nu.set(...tamaN2k.tom6nu);
      l6daZaz(c2w2q, l2ha, tom6nu, 0o1 - tafkneceVem2);
      haxekuxa.push(...l2ha.toArray());
      tom6nuOxemani.push(...tom6nu.toArray());
      const hatamc2kVem2: [ number, number ][] = [ [ HAN2KZAZ + kek, zazVem2 ], [ HAN2KTAFKNECE + kek, tafkneceVem2 ],
        ...hatikVem2.map(( vem2, tamc2k ): [ number, number ] => [ HAN2KTIK + ( kek * 0o5 + tamaN2k.tik ) * 0o3 + tamc2k, vem2 ]) ];
      const hakek = hatamc2kVem2.sort(( hafeSaxe, hafeKoto ) => hafeKoto[0o1] - hafeSaxe[0o1]).slice(0o0, 0o4);
      const l2haVem2 = hakek.reduce(( l2haKek, [ , vem2 ] ) => l2haKek + vem2, 0o0);
      for ( const [ tamc2k, vem2 ] of hakek ) { skinIndex.push(tamc2k); skinWeight.push(vem2 / l2haVem2); }
    }
    for ( let bahaskek2 = 0o0; bahaskek2 < havecax2lani.length; bahaskek2 += 0o3 ) {
      const [ saxe, sost2, koto ] = havecax2lani.slice(bahaskek2, bahaskek2 + 0o3).map(vem2 => vem2 + saxeni);
      vecax2lani.push(saxe, ...( c2w2q > 0o0 ? [ sost2, koto ] : [ koto, sost2 ] ));
    }
  }
  const ceq = kf2Bufehazace(haxekuxa, vecax2lani, { tom6nu: tom6nuOxemani });
  ceq.setAttribute("skinIndex", new THREE.Uint16BufferAttribute(skinIndex, 0o4));
  ceq.setAttribute("skinWeight", new THREE.Float32BufferAttribute(skinWeight, 0o4));
  return ceq;
}

export function kf2HatamaCeq( hunaq: TamaHunaq,
  l6daZaz: ( c2w2q: number, n2k: THREE.Vector3, tom6nu: THREE.Vector3, zazVem2: number ) => void ): { tama: THREE.BufferGeometry; tlep2: THREE.BufferGeometry } {
  hatamaOxemani ??= { tama: kf2TamaOxemani(), tlep2: kf2Tlep2Oxemani() };
  return { tama: kf2TamaCeq(hatamaOxemani.tama, hunaq, l6daZaz), tlep2: kf2TamaCeq(hatamaOxemani.tlep2, hunaq, l6daZaz) };
}
