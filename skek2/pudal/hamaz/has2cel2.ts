// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ֭ſɭᴜ j͑ʃɹ ſɟɔ j͐ʃɹ 📃 ⧽≻

import * as THREE from "three";
import { kf2Bufehazace } from "../../p6kpu/hakox2q.js";
import { H6W6AC2Q, h6w6aP2somani, musoteCtaSost2 } from "./h6w6.js";
import { C2H2L6DA, C2H2YMALKMARO, C2H2YKMARO, MUSOTEL6DA, MUSOTEJUFU, MUSOTEKOZONUL6DA } from "./havecax2l.js";

export function kf2SoqteLazaHakek(teruKa5ik: number, jufuKa5ik: number, teruL6da: number,
  koznuL6da: number, has2nasce: number, hal6ksabosai: number, jufu: number, l6daH6tuni: number,
  kab6sai = false): THREE.BufferGeometry {
  const vap6zukani = 0o3/0o4;
  const haxekuxa: number[] = [];
  const qan2k: number[] = [];
  const havecax2lani: number[] = [];
  for ( let bahaskek2 = 0o0; bahaskek2 <= has2nasce; bahaskek2++ ) {
    const tafkaq = bahaskek2 / has2nasce * Math.PI * 0o2;
    const h0sefKa5ik = Math.cos(tafkaq), h01eluKa5ik = Math.sin(tafkaq);
    haxekuxa.push(h0sefKa5ik * teruKa5ik, teruL6da, h01eluKa5ik * teruKa5ik);
    qan2k.push(bahaskek2 / has2nasce, 0o0);
    const tafkaqVem2 = ( tafkaq * hal6ksabosai / ( Math.PI * 0o2 ) ) % 0o1;
    const vem2 = Math.min(tafkaqVem2, 0o1 - tafkaqVem2) * 0o2;
    const lazaVem2 = 0o1 - Math.pow(vem2, vap6zukani);
    const l6da = koznuL6da + l6daH6tuni - ( l6daH6tuni + jufu ) * lazaVem2;
    haxekuxa.push(h0sefKa5ik * jufuKa5ik, l6da, h01eluKa5ik * jufuKa5ik);
    qan2k.push(bahaskek2 / has2nasce, 0o1);
  }
  for ( let bahaskek2 = 0o0; bahaskek2 < has2nasce; bahaskek2++ ) {
    const n2kXaqadi = 0o2 * bahaskek2, n2kP2sadi = 0o2 * bahaskek2 + 0o2, n2kT2xadi = 0o2 * bahaskek2 + 0o1, n2kKoto = 0o2 * bahaskek2 + 0o3;
    havecax2lani.push(n2kXaqadi, n2kP2sadi, n2kT2xadi, n2kP2sadi, n2kKoto, n2kT2xadi);
  }

  if ( !kab6sai ) return kf2Bufehazace(haxekuxa, havecax2lani, { qan2k });
  const kab6L6da = teruKa5ik * 0o23/0o100;
  const vepat6Ca1ara: [ number, number ][] = [ [ 0o5/0o10, 0o43/0o100 ], [ 0o23/0o100, 0o67/0o100 ] ];
  const kozunuHax2paCa1ara: number[] = [];
  for ( const [ ka5ikVem2, l6daVem2 ] of vepat6Ca1ara ) {
    kozunuHax2paCa1ara.push(haxekuxa.length / 0o3);
    for ( let bahaskek2 = 0o0; bahaskek2 <= has2nasce; bahaskek2++ ) {
      const tafkaq = bahaskek2 / has2nasce * Math.PI * 0o2;
      haxekuxa.push(Math.cos(tafkaq) * teruKa5ik * ka5ikVem2, teruL6da + kab6L6da * l6daVem2,
        Math.sin(tafkaq) * teruKa5ik * ka5ikVem2);
      qan2k.push(bahaskek2 / has2nasce, 0o0);
    }
  }
  const n2k = haxekuxa.length / 0o3;
  haxekuxa.push(0o0, teruL6da + kab6L6da, 0o0);
  qan2k.push(0o1/0o2, 0o0);

  for ( let bahaskek2 = 0o0; bahaskek2 < has2nasce; bahaskek2++ ) {
    havecax2lani.push(kozunuHax2paCa1ara[0o0] + bahaskek2, kozunuHax2paCa1ara[0o0] + bahaskek2 + 0o1, 0o2 * bahaskek2,
      kozunuHax2paCa1ara[0o0] + bahaskek2 + 0o1, 0o2 * bahaskek2 + 0o2, 0o2 * bahaskek2);
    havecax2lani.push(kozunuHax2paCa1ara[0o1] + bahaskek2, kozunuHax2paCa1ara[0o1] + bahaskek2 + 0o1, kozunuHax2paCa1ara[0o0] + bahaskek2,
      kozunuHax2paCa1ara[0o1] + bahaskek2 + 0o1, kozunuHax2paCa1ara[0o0] + bahaskek2 + 0o1, kozunuHax2paCa1ara[0o0] + bahaskek2);
    havecax2lani.push(kozunuHax2paCa1ara[0o1] + bahaskek2 + 0o1, kozunuHax2paCa1ara[0o1] + bahaskek2, n2k);
  }
  return kf2Bufehazace(haxekuxa, havecax2lani, { qan2k });
}

function kf2H6w6TafkaqFkabe(haxekuxa: number[], hacel2nu: number, vek2fe: number): void {
  const bahaskek2Kozonu = vek2fe > 0o0 ? hacel2nu : 0o0;
  const bahaskek2Koto = vek2fe > 0o0 ? hacel2nu - 0o1 : 0o1;
  const haxekuxaBahaskek2 = ( vem2: number, hacel2nuBahaskek2: number ) => ( vem2 * ( hacel2nu + 0o1 ) + hacel2nuBahaskek2 ) * 0o3;
  const haxekuxaN2k = ( vem2: number, hacel2nuBahaskek2: number ) => new THREE.Vector3(haxekuxa[haxekuxaBahaskek2(vem2, hacel2nuBahaskek2)],
    haxekuxa[haxekuxaBahaskek2(vem2, hacel2nuBahaskek2) + 0o1], haxekuxa[haxekuxaBahaskek2(vem2, hacel2nuBahaskek2) + 0o2]);
  const k2f = ( vem2: number, hacel2nuBahaskek2: number, n2k: THREE.Vector3 ) => {
    haxekuxa[haxekuxaBahaskek2(vem2, hacel2nuBahaskek2)] = n2k.x;
    haxekuxa[haxekuxaBahaskek2(vem2, hacel2nuBahaskek2) + 0o1] = n2k.y;
    haxekuxa[haxekuxaBahaskek2(vem2, hacel2nuBahaskek2) + 0o2] = n2k.z;
  };
  const kozonuN2k = haxekuxaN2k(0o0, bahaskek2Kozonu), hacel2nuN2k = haxekuxaN2k(0o0, bahaskek2Koto), hax2paN2k = haxekuxaN2k(0o1, bahaskek2Kozonu);
  const soqteC2w2q = hacel2nuN2k.clone().sub(kozonuN2k).normalize();
  const hax2paC2w2q = hax2paN2k.clone().sub(kozonuN2k).normalize();
  const c2w2qTafkaq = Math.acos(Math.max(-0o1, Math.min(0o1, soqteC2w2q.dot(hax2paC2w2q))));
  const p2somani = ( Math.PI - c2w2qTafkaq ) * 0o1/0o2;
  const h6tuni = H6W6AC2Q / Math.tan(p2somani);
  const h6tuniP6sca = H6W6AC2Q / Math.sin(p2somani) - H6W6AC2Q;
  const sost2 = soqteC2w2q.clone().add(hax2paC2w2q).normalize();
  k2f(0o0, bahaskek2Kozonu, kozonuN2k.clone().addScaledVector(sost2, h6tuniP6sca));
  k2f(0o0, bahaskek2Koto, kozonuN2k.clone().addScaledVector(soqteC2w2q, h6tuni));
  k2f(0o1, bahaskek2Kozonu, kozonuN2k.clone().addScaledVector(hax2paC2w2q, h6tuni));
}

// ⟨ ſ͕ɭᴜ }ʃɹƽ 📃 ⟩

export function kf2H6w6MusoteCeq(): THREE.BufferGeometry {

  const haka5ik = [ 0o104/0o400, 0o101/0o400, 0o75/0o400, 0o73/0o400, 0o71/0o400,
    0o70/0o400, 0o70/0o400, 0o71/0o400, 0o73/0o400, 0o74/0o400, 0o74/0o400,
    0o73/0o400, 0o71/0o400, 0o65/0o400, 0o40/0o400 ];
  const hax2pa = haka5ik.length;
  const hacel2nu = 0o40;
  const haxekuxa: number[] = [];
  const qan2k: number[] = [];
  const havecax2lani: number[] = [];
  for ( let vem2 = 0o0; vem2 < hax2pa; vem2++ ) {
    const vepat6 = vem2 / ( hax2pa - 0o1 );
    const ka5ik = haka5ik[vem2];
    const p2somani = h6w6aP2somani(vepat6);
    for ( let bahaskek2Kozonu = 0o0; bahaskek2Kozonu <= hacel2nu; bahaskek2Kozonu++ ) {
      const tafkaqVem2 = p2somani + ( 0o1 - 0o2 * p2somani ) * ( bahaskek2Kozonu / hacel2nu );
      const tafkaq = tafkaqVem2 * Math.PI * 0o2;
      const l6da = MUSOTEKOZONUL6DA + MUSOTEL6DA * vepat6 + musoteCtaSost2(tafkaq, vepat6);
      haxekuxa.push(Math.sin(tafkaq) * ka5ik, l6da, Math.cos(tafkaq) * ka5ik * MUSOTEJUFU);
      qan2k.push(tafkaqVem2, vepat6);
    }
  }

  const hac2qCa1ara: [ number, number ][] = [
    [ 0o135/0o100, 0o42/0o400 ],
    [ 0o273/0o200, 0o36/0o400 ],
    [ 0o136/0o100, 0o34/0o400 ],
    [ 0o137/0o100, 0o33/0o400 ],
    [ 0o275/0o200, 0o36/0o400 ],
  ];
  for ( const [ l6da, ka5ik ] of hac2qCa1ara ) {
    for ( let bahaskek2Kozonu = 0o0; bahaskek2Kozonu <= hacel2nu; bahaskek2Kozonu++ ) {
      const tafkaq = bahaskek2Kozonu / hacel2nu * Math.PI * 0o2;
      haxekuxa.push(Math.sin(tafkaq) * ka5ik, l6da, Math.cos(tafkaq) * ka5ik);
      qan2k.push(bahaskek2Kozonu / hacel2nu, 0o1);
    }
  }
  const hax2paKof = hax2pa + hac2qCa1ara.length;
  for ( let vem2 = 0o0; vem2 < hax2paKof - 0o1; vem2++ ) {
    for ( let bahaskek2Kozonu = 0o0; bahaskek2Kozonu < hacel2nu; bahaskek2Kozonu++ ) {
      const n2kXaqadi = vem2 * ( hacel2nu + 0o1 ) + bahaskek2Kozonu, n2kP2sadi = n2kXaqadi + 0o1;
      const n2kT2xadi = n2kXaqadi + hacel2nu + 0o1, n2kKoto = n2kT2xadi + 0o1;
      havecax2lani.push(n2kXaqadi, n2kT2xadi, n2kP2sadi, n2kP2sadi, n2kT2xadi, n2kKoto);
    }
  }

  for ( const vek2fe of [ -0o1, 0o1 ] ) kf2H6w6TafkaqFkabe(haxekuxa, hacel2nu, vek2fe);
  return kf2Bufehazace(haxekuxa, havecax2lani, { qan2k });
}

export function kf2C2h2Ceq(): THREE.BufferGeometry {

  const hac2q: [ number, number, number, number ][] = [
    [ C2H2YMALKMARO, 0o70/0o400, MUSOTEJUFU, 0o1 ],
    [ 0o3/0o4,            0o66/0o400, MUSOTEJUFU, 0o1/0o2 ],
    [ 0o167/0o200,        0o64/0o400, MUSOTEJUFU, 0o0 ],
    [ 0o212/0o200,        0o60/0o400, MUSOTEJUFU, 0o0 ],
    [ 0o241/0o200,        0o60/0o400, MUSOTEJUFU, 0o0 ],
    [ 0o131/0o100,        0o55/0o400, MUSOTEJUFU, 0o0 ],
    [ 0o132/0o100,        0o52/0o400, 0o31/0o40, 0o0 ],
    [ 0o133/0o100,        0o44/0o400, 0o33/0o40, 0o0 ],
    [ 0o134/0o100,        0o35/0o400, 0o1, 0o0 ],
    [ 0o271/0o200,        0o31/0o400, 0o1, 0o0 ],
    [ 0o135/0o100,        0o26/0o400, 0o44/0o40, 0o0 ],
    [ 0o273/0o200,        0o25/0o400, 0o44/0o40, 0o0 ],
    [ 0o274/0o200,        0o24/0o400, 0o44/0o40, 0o0 ],
    [ 0o140/0o100,        0o24/0o400, 0o44/0o40, 0o0 ],
  ];

  const SOQTECTASOST2 = 0o1/0o10;
  const soqteCtaSost2 = (tafkaq: number, n2k: number) => SOQTECTASOST2 * n2k * ( Math.cos(tafkaq) + 0o1 ) / 0o2;
  const hacel2nu = 0o24;
  const hax2pa = hac2q.length;
  const haxekuxa: number[] = [];
  const qan2k: number[] = [];
  const havecax2lani: number[] = [];
  for ( let vem2 = 0o0; vem2 < hax2pa; vem2++ ) {
    const [ l6da, ka5ik, jufu, n2k ] = hac2q[vem2];
    for ( let bahaskek2Kozonu = 0o0; bahaskek2Kozonu <= hacel2nu; bahaskek2Kozonu++ ) {
      const tafkaqVem2 = bahaskek2Kozonu / hacel2nu;
      const tafkaq = tafkaqVem2 * Math.PI * 0o2;
      haxekuxa.push(Math.sin(tafkaq) * ka5ik, l6da + soqteCtaSost2(tafkaq, n2k), Math.cos(tafkaq) * ka5ik * jufu);
      qan2k.push(tafkaqVem2, ( l6da - C2H2YMALKMARO ) / C2H2L6DA);
    }
  }
  for ( let vem2 = 0o0; vem2 + 0o1 < hax2pa; vem2++ ) {
    for ( let bahaskek2Kozonu = 0o0; bahaskek2Kozonu < hacel2nu; bahaskek2Kozonu++ ) {
      const n2kXaqadi = vem2 * ( hacel2nu + 0o1 ) + bahaskek2Kozonu, n2kP2sadi = n2kXaqadi + 0o1;
      const n2kT2xadi = n2kXaqadi + hacel2nu + 0o1, n2kKoto = n2kT2xadi + 0o1;
      havecax2lani.push(n2kXaqadi, n2kT2xadi, n2kP2sadi, n2kP2sadi, n2kT2xadi, n2kKoto);
    }
  }
  return kf2Bufehazace(haxekuxa, havecax2lani, { qan2k });
}

