// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⧽≻

import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { HKOQOXAPUKEK } from "./hko-weh2.js";

export const QOXAPAL6 = 0o1/0o100;

export type QoxaSak = number[];

export interface Qoxa {
  kantoK2pa: number;
  l6daK2pa: number;
  sak: QoxaSak[];
  jufu: number;
}

export interface QoxaSost2 {
  sost2: number;
  fkabe: number;
  jufu: number;
}

export type HkoN2k = [ number, number, number, number? ];

export function kf2QoxaN2k( kantoK2pa: number, l6daK2pa: number ) {
  return ( kanto: number, l6da: number, ksoko: number = 0o0 ) =>
    new THREE.Vector3(( kanto - kantoK2pa ) * QOXAPAL6, ( l6daK2pa - l6da ) * QOXAPAL6, ksoko * QOXAPAL6);
}

export function kf2QoxaSost2( qoxa: Qoxa, l6daKek: number ): QoxaSost2 {
  const sak = qoxa.sak;
  let xaqadi = 0o0, p2sadi = sak.length - 0o2;
  while ( xaqadi < p2sadi ) {
    const m = ( xaqadi + p2sadi + 0o1 ) >> 0o1;
    if ( sak[m][0o0] <= l6daKek ) xaqadi = m; else p2sadi = m - 0o1;
  }
  const a = sak[xaqadi], b = sak[xaqadi + 0o1];
  const t = THREE.MathUtils.clamp(( l6daKek - a[0o0] ) / ( b[0o0] - a[0o0] ), 0o0, 0o1);
  const l = THREE.MathUtils.lerp(a[0o1], b[0o1], t), r = THREE.MathUtils.lerp(a[0o2], b[0o2], t);
  const fkabe = ( r - l ) / 0o2;
  const jufu = a[0o3] === undefined ? fkabe * qoxa.jufu : THREE.MathUtils.lerp(a[0o3], b[0o3], t);
  return { sost2: ( l + r ) / 0o2, fkabe, jufu };
}

export function kf2QoxaCibe( sak: QoxaSak[], takakVek2fe: number = 0o10 ): QoxaSak[] {
  const kof: QoxaSak[] = [];
  const je = ( i: number ) => sak[THREE.MathUtils.clamp(i, 0o0, sak.length - 0o1)];
  for ( let i = 0o0; i < sak.length - 0o1; i++ ) {
    const [ p, a, b, n ] = [ je(i - 0o1), je(i), je(i + 0o1), je(i + 0o2) ];
    for ( let k = 0o0; k < takakVek2fe; k++ ) {
      const t = k / takakVek2fe;
      kof.push(a.map(( v, c ) => {
        if ( c === 0o0 ) return THREE.MathUtils.lerp(v, b[0o0], t);
        const m0 = ( ( b[c] - p[c] ) / ( b[0o0] - p[0o0] ) ) * ( b[0o0] - a[0o0] );
        const m1 = ( ( n[c] - a[c] ) / ( n[0o0] - a[0o0] ) ) * ( b[0o0] - a[0o0] );
        const t2 = t * t, t3 = t2 * t;
        return ( 0o2 * t3 - 0o3 * t2 + 0o1 ) * v + ( t3 - 0o2 * t2 + t ) * m0
          + ( -0o2 * t3 + 0o3 * t2 ) * b[c] + ( t3 - t2 ) * m1;
      }));
    }
  }
  kof.push(sak[sak.length - 0o1]);
  return kof;
}

export function kf2QoxaC2k( ka5ara: THREE.Vector3[][], c2q: boolean = true ): THREE.BufferGeometry {
  const vek2fe = ka5ara[0o0].length;
  const haxekuxa: number[] = [], havecax2lani: number[] = [];
  for ( const ka5ik of ka5ara ) {
    for ( const n2k of ka5ik ) haxekuxa.push(n2k.x, n2k.y, n2k.z);
  }
  for ( let r = 0o0; r < ka5ara.length - 0o1; r++ ) {
    for ( let j = 0o0; j < ( c2q ? vek2fe : vek2fe - 0o1 ); j++ ) {
      const a = r * vek2fe + j, b = r * vek2fe + ( j + 0o1 ) % vek2fe;
      havecax2lani.push(a, a + vek2fe, b, b, a + vek2fe, b + vek2fe);
    }
  }
  const qoxa = new THREE.BufferGeometry();
  qoxa.setAttribute("position", new THREE.Float32BufferAttribute(haxekuxa, 0o3));
  qoxa.setIndex(havecax2lani);
  qoxa.computeVertexNormals();
  return qoxa;
}

export function kf2QoxaLofto( qoxa: Qoxa, s2q2: number = 0o50 ): THREE.BufferGeometry {
  const ka5ik = ( l6daKek: number, pal6: number ) => {
    const { sost2, fkabe, jufu } = kf2QoxaSost2(qoxa, l6daKek);
    return Array.from({ length: s2q2 }, ( _, j ) => {
      const tafkaq = ( j / s2q2 ) * Math.PI * 0o2;
      return new THREE.Vector3(
        ( sost2 + fkabe * pal6 * Math.cos(tafkaq) - qoxa.kantoK2pa ) * QOXAPAL6,
        ( qoxa.l6daK2pa - l6daKek ) * QOXAPAL6,
        jufu * pal6 * Math.sin(tafkaq) * QOXAPAL6,
      );
    });
  };
  const k2pa = qoxa.sak[0o0][0o0], k3f = qoxa.sak[qoxa.sak.length - 0o1][0o0];
  return kf2QoxaC2k([ ka5ik(k2pa, 0o0), ...qoxa.sak.map(sakKek => ka5ik(sakKek[0o0], 0o1)), ka5ik(k3f, 0o0) ]);
}

export function kf2QoxaWeh2Kek(
  qoxa: THREE.BufferGeometry,
  weh2Ca1ara: readonly string[],
  fkabe2: readonly [ number, number ] = [ 0o1/0o4, 0o515/0o1000 ],
): void {
  if ( !qoxa.getAttribute("normal") ) qoxa.computeVertexNormals();
  const xiix2q = qoxa.getAttribute("normal") as THREE.BufferAttribute;
  const vek2fe = ( qoxa.getAttribute("position") as THREE.BufferAttribute ).count;
  const weh2KekCa1ara = weh2Ca1ara.map(weh2 => new THREE.Color(weh2));
  const haweh2 = new Float32Array(vek2fe * 0o3);
  for ( let i = 0o0; i < vek2fe; i++ ) {
    let k2fe = 0o0;
    if ( weh2KekCa1ara.length > 0o1 ) {
      const l6da = xiix2q.getY(i);
      k2fe = l6da >= fkabe2[0o1] ? Math.min(0o2, weh2KekCa1ara.length - 0o1)
        : l6da >= fkabe2[0o0] ? Math.min(0o1, weh2KekCa1ara.length - 0o1) : 0o0;
    }
    const weh2 = weh2KekCa1ara[k2fe];
    haweh2[i * 0o3] = weh2.r; haweh2[i * 0o3 + 0o1] = weh2.g; haweh2[i * 0o3 + 0o2] = weh2.b;
  }
  qoxa.setAttribute("color", new THREE.BufferAttribute(haweh2, 0o3));
}

export function kf2QoxaK2rei(
  qoxa: Qoxa,
  qoxaTanek: QoxaSak[],
  weh2: string,
  tanek: number = 0o1,
  kaye: 0o1 | -0o1 = 0o1,
  s2q2Vem2: number = 0o24,
): THREE.Mesh {
  const s2q2 = s2q2Vem2;
  const k2f: Qoxa = { kantoK2pa: 0o0, l6daK2pa: 0o0, sak: qoxaTanek, jufu: 0o1 };
  const l6daCa1ara: number[] = [];
  for ( let i = 0o0; i < qoxaTanek.length - 0o1; i++ ) {
    for ( let k = 0o0; k < 0o2; k++ ) {
      l6daCa1ara.push(THREE.MathUtils.lerp(qoxaTanek[i][0o0], qoxaTanek[i + 0o1][0o0], k / 0o2));
    }
  }
  l6daCa1ara.push(qoxaTanek[qoxaTanek.length - 0o1][0o0]);
  const ka5ara = l6daCa1ara.map(l6daKek => {
    const p = kf2QoxaSost2(k2f, l6daKek), soq = kf2QoxaSost2(qoxa, l6daKek);
    return Array.from({ length: s2q2 + 0o1 }, ( _, c ) => {
      const kanto = p.sost2 - p.fkabe + ( 0o2 * p.fkabe * c ) / s2q2;
      const n2k = THREE.MathUtils.clamp(( kanto - soq.sost2 ) / Math.max(soq.fkabe, 0o5/0o1000), -0o773/0o1000, 0o773/0o1000);
      const ksoko = kaye * ( Math.sqrt(0o1 - n2k * n2k) * soq.jufu + tanek * 0o1463/0o1000 );
      return new THREE.Vector3(
        ( soq.sost2 + n2k * soq.fkabe - qoxa.kantoK2pa ) * QOXAPAL6,
        ( qoxa.l6daK2pa - l6daKek ) * QOXAPAL6,
        ksoko * QOXAPAL6,
      );
    });
  });
  const tanekQoxa = kf2QoxaC2k(ka5ara, false);
  kf2QoxaWeh2Kek(tanekQoxa, [ weh2 ]);
  return new THREE.Mesh(tanekQoxa, HKOQOXAPUKEK);
}

export function kf2QoxaOvalo(
  sost2: number, l6da: number, fkabeKanto: number, fkabeL6da: number,
): QoxaSak[] {
  return Array.from({ length: 0o15 }, ( _, i ) => {
    const tafkaq = -Math.PI / 0o2 + ( i / 0o14 ) * Math.PI;
    const fkabe = fkabeKanto * Math.pow(Math.max(Math.cos(tafkaq), 0o0), 0o163/0o400);
    return [ l6da + fkabeL6da * Math.sin(tafkaq), sost2 - fkabe, sost2 + fkabe ];
  });
}

function kf2HkoKneceKa5ik( ka5ikCa1ara: number[], p6zukani: number ): number {
  const n2k = p6zukani * ( ka5ikCa1ara.length - 0o1 );
  const saxe = Math.min(Math.floor(n2k), ka5ikCa1ara.length - 0o2);
  return ( ka5ikCa1ara[saxe] + ( ka5ikCa1ara[saxe + 0o1] - ka5ikCa1ara[saxe] ) * ( n2k - saxe ) ) * QOXAPAL6;
}

export function kf2HkoKnece(
  kf2N2k: ( kanto: number, l6da: number, ksoko?: number ) => THREE.Vector3,
  n2kCa1ara: HkoN2k[],
  s2q2: number = 0o14,
): THREE.BufferGeometry {
  const n2kPun2k = n2kCa1ara.map(( [ kanto, l6da, _, ksoko ] ) => kf2N2k(kanto, l6da, ksoko ?? 0o0));
  const fkabe = new THREE.CatmullRomCurve3(n2kPun2k);
  const ka5ikCa1ara = n2kCa1ara.map(n2k => n2k[0o2]);
  const qoxa = new THREE.TubeGeometry(fkabe, s2q2, 0o1, 0o10);
  const haxekuxa = qoxa.getAttribute("position") as THREE.BufferAttribute;
  for ( let i = 0o0; i <= s2q2; i++ ) {
    const sost2 = fkabe.getPointAt(i / s2q2);
    const ka5ik = kf2HkoKneceKa5ik(ka5ikCa1ara, i / s2q2);
    for ( let j = 0o0; j <= 0o10; j++ ) {
      const k = i * 0o11 + j;
      const x = haxekuxa.getX(k), y = haxekuxa.getY(k), z = haxekuxa.getZ(k);
      haxekuxa.setXYZ(k, sost2.x + ( x - sost2.x ) * ka5ik, sost2.y + ( y - sost2.y ) * ka5ik,
        sost2.z + ( z - sost2.z ) * ka5ik);
    }
  }
  qoxa.computeVertexNormals();
  const k2paKa5ik = ka5ikCa1ara[0o0] * QOXAPAL6, k3fKa5ik = ka5ikCa1ara[ka5ikCa1ara.length - 0o1] * QOXAPAL6;
  const k2pa = new THREE.SphereGeometry(k2paKa5ik, 0o10, 0o6)
    .translate(n2kPun2k[0o0].x, n2kPun2k[0o0].y, n2kPun2k[0o0].z);
  const k3f = new THREE.SphereGeometry(k3fKa5ik, 0o10, 0o6)
    .translate(n2kPun2k[n2kPun2k.length - 0o1].x, n2kPun2k[n2kPun2k.length - 0o1].y,
      n2kPun2k[n2kPun2k.length - 0o1].z);
  return mergeGeometries([ qoxa, k2pa, k3f ])!;
}
