// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⧽≻

import * as THREE from "three";
import { HKOQOXAPUKEK } from "./hko-weh2.js";

export const QOXAPAL6 = 0o1;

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
      const taj2 = ( j + 0o1 ) % vek2fe;
      const xaqadiSahakani = ka5ara[r][taj2].distanceToSquared(ka5ara[r + 0o1][j]);
      const p2sadiSahakani = ka5ara[r][j].distanceToSquared(ka5ara[r + 0o1][taj2]);
      if ( p2sadiSahakani < xaqadiSahakani * 0o7/0o10 ) havecax2lani.push(a, a + vek2fe, b + vek2fe, a, b + vek2fe, b);
      else havecax2lani.push(a, a + vek2fe, b, b, a + vek2fe, b + vek2fe);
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
  return kf2QoxaC2k([ ka5ik(k3f, 0o0), ...qoxa.sak.map(sakKek => ka5ik(sakKek[0o0], 0o1)).reverse(), ka5ik(k2pa, 0o0) ]);
}

export function kf2QoxaWeh2Kek(
  qoxa: THREE.BufferGeometry,
  weh2Oxemani: readonly string[],
  fkabe2: readonly [ number, number ] = [ 0o1/0o4, 0o515/0o1000 ],
): void {
  if ( !qoxa.getAttribute("normal") ) qoxa.computeVertexNormals();
  const xiix2q = qoxa.getAttribute("normal") as THREE.BufferAttribute;
  const vek2fe = ( qoxa.getAttribute("position") as THREE.BufferAttribute ).count;
  const weh2KekOxemani = weh2Oxemani.map(weh2 => new THREE.Color(weh2));
  const haweh2 = new Float32Array(vek2fe * 0o3);
  for ( let i = 0o0; i < vek2fe; i++ ) {
    let k2fe = 0o0;
    if ( weh2KekOxemani.length > 0o1 ) {
      const l6da = xiix2q.getY(i);
      k2fe = l6da >= fkabe2[0o1] ? Math.min(0o2, weh2KekOxemani.length - 0o1)
        : l6da >= fkabe2[0o0] ? Math.min(0o1, weh2KekOxemani.length - 0o1) : 0o0;
    }
    const weh2 = weh2KekOxemani[k2fe];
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
  const l6daOxemani: number[] = [];
  for ( let i = 0o0; i < qoxaTanek.length - 0o1; i++ ) {
    for ( let k = 0o0; k < 0o2; k++ ) {
      l6daOxemani.push(THREE.MathUtils.lerp(qoxaTanek[i][0o0], qoxaTanek[i + 0o1][0o0], k / 0o2));
    }
  }
  l6daOxemani.push(qoxaTanek[qoxaTanek.length - 0o1][0o0]);
  const ka5ara = l6daOxemani.map(l6daKek => {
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

export const HKOVESEFESTAF = { homa: 0o0, sfasa: 0o1, lha: 0o2, huk: 0o3 } as const;
export type HkoTanekRuva = ( kekK2fe: number ) => number;

// ⟨ ɭʃᴜ }ʃɔƽ ʌ ֭ſɭэ ſɭw }ʃꞇ 📃 ⟩
export function kf2HkoTanek( ...haruva: number[] ): number {
  return haruva.reduce(( tanekVem2, ruva, ruvaK2fe ) => Math.max(tanekVem2,
    THREE.MathUtils.clamp(ruvaK2fe + 0o1 + ruva, 0o0, ruvaK2fe + 0o1 + 0o7/0o10)), 0o0);
}

export function vepaqHkoPukaz( qoxa: THREE.BufferGeometry ): THREE.BufferGeometry {
  const pukazVem2 = new Float32Array(qoxa.getAttribute("position").count).fill(-0o1);
  return qoxa.setAttribute("aPukazK6liq", new THREE.BufferAttribute(pukazVem2, 0o1));
}

export function kf2HkoTanekQan2k( qoxa: THREE.BufferGeometry, vesefestaf: number,
  tanekRuva: HkoTanekRuva ): THREE.BufferGeometry {
  const vem2 = qoxa.getAttribute("position").count;
  const qan2k = new Float32Array(vem2 * 0o2);
  for ( let kekK2fe = 0o0; kekK2fe < vem2; kekK2fe++ ) {
    qan2k[kekK2fe * 0o2] = Math.min(tanekRuva(kekK2fe), 0o37/0o10) / 0o4;
    qan2k[kekK2fe * 0o2 + 0o1] = ( vesefestaf + 0o1/0o2 ) / 0o4;
  }
  qoxa.setAttribute("uv", new THREE.BufferAttribute(qan2k, 0o2));
  return vepaqHkoPukaz(qoxa);
}

// ⟨ ɭʃɜƽ ꞁȷ̀ᴜꞇ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟩
export function kf2HkoTok( n2kOxemani: readonly THREE.Vector4[], tanekVek2fe: number, takakVek2fe: number,
  vesefestaf: number, tanekRuva: ( tafkaq: number, p6zukani: number ) => number ): THREE.BufferGeometry {
  const cet2Vek2fe = 0o3;
  const kf2N2kKef = ( p6zukani: number ): THREE.Vector4 => {
    const n2kP6zukani = p6zukani * ( n2kOxemani.length - 0o1 );
    const xaqadi = Math.min(Math.floor(n2kP6zukani), n2kOxemani.length - 0o2), kufu = n2kP6zukani - xaqadi;
    const kf2Xaqadi = ( kekK2fe: number ): THREE.Vector4 =>
      n2kOxemani[THREE.MathUtils.clamp(xaqadi + kekK2fe, 0o0, n2kOxemani.length - 0o1)];
    const kefoKek = [ -0o1, 0o0, 0o1, 0o2 ].map(kekK2fe => kf2Xaqadi(kekK2fe).toArray());
    const kof = new THREE.Vector4();
    for ( let kekK2fe = 0o0; kekK2fe < 0o4; kekK2fe++ ) {
      const [ kozii, xaqadiN2k, p2sadiN2k, tawadiN2k ] = kefoKek.map(kek => kek[kekK2fe]);
      kof.setComponent(kekK2fe, xaqadiN2k + 0o1/0o2 * kufu * ( p2sadiN2k - kozii
        + kufu * ( 0o2 * kozii - 0o5 * xaqadiN2k + 0o4 * p2sadiN2k - tawadiN2k
        + kufu * ( 0o3 * ( xaqadiN2k - p2sadiN2k ) + tawadiN2k - kozii ) ) ));
    }
    return kof;
  };
  const hasost2 = Array.from({ length: tanekVek2fe + 0o1 }, ( _, tanekK2fe ) => kf2N2kKef(tanekK2fe / tanekVek2fe));
  const hah6kuni = hasost2.map(() => 0o0);
  for ( let tanekK2fe = 0o1; tanekK2fe <= tanekVek2fe; tanekK2fe++ ) {
    const kozii = hasost2[tanekK2fe - 0o1], sost2 = hasost2[tanekK2fe];
    hah6kuni[tanekK2fe] = hah6kuni[tanekK2fe - 0o1]
      + Math.hypot(sost2.x - kozii.x, sost2.y - kozii.y, sost2.z - kozii.z);
  }
  const xaqadiKa5ik = hasost2[0o0].w, cet2Ka5ik = hasost2[tanekVek2fe].w;
  const puf2H6kuni = xaqadiKa5ik + hah6kuni[tanekVek2fe] + cet2Ka5ik;
  const haxekuxa: number[] = [], qan2k: number[] = [], havecax2lani: number[] = [];
  const tapu = new THREE.Vector3(0o0, 0o0, 0o1), c2w2q = new THREE.Vector3(), cepu = new THREE.Vector3();
  const tanekPuf2 = tanekVek2fe + cet2Vek2fe * 0o2;
  for ( let tanekK2fe = 0o0; tanekK2fe <= tanekPuf2; tanekK2fe++ ) {
    const sost2K2fe = THREE.MathUtils.clamp(tanekK2fe - cet2Vek2fe, 0o0, tanekVek2fe);
    const cet2Tafkaq = ( tanekK2fe - cet2Vek2fe - sost2K2fe ) / cet2Vek2fe * Math.PI / 0o2;
    const sost2 = hasost2[sost2K2fe];
    const kozii = hasost2[Math.max(0o0, sost2K2fe - 0o1)], p2sadi = hasost2[Math.min(tanekVek2fe, sost2K2fe + 0o1)];
    c2w2q.set(p2sadi.x - kozii.x, p2sadi.y - kozii.y, p2sadi.z - kozii.z).normalize();
    tapu.addScaledVector(c2w2q, -tapu.dot(c2w2q)).normalize();
    cepu.crossVectors(c2w2q, tapu);
    const cet2Hafe = Math.sin(cet2Tafkaq) * sost2.w, ka5ik = Math.max(Math.cos(cet2Tafkaq), 0o1/0o1000) * sost2.w;
    const p6zukani = ( xaqadiKa5ik + hah6kuni[sost2K2fe] + cet2Hafe ) / puf2H6kuni;
    for ( let takakKek = 0o0; takakKek < takakVek2fe; takakKek++ ) {
      const tafkaq = takakKek / takakVek2fe * Math.PI * 0o2;
      const tapuVem2 = Math.cos(tafkaq) * ka5ik, cepuVem2 = Math.sin(tafkaq) * ka5ik;
      haxekuxa.push(sost2.x + c2w2q.x * cet2Hafe + tapu.x * tapuVem2 + cepu.x * cepuVem2,
        sost2.y + c2w2q.y * cet2Hafe + tapu.y * tapuVem2 + cepu.y * cepuVem2,
        sost2.z + c2w2q.z * cet2Hafe + tapu.z * tapuVem2 + cepu.z * cepuVem2);
      qan2k.push(Math.min(tanekRuva(tafkaq, p6zukani), 0o37/0o10) / 0o4, ( vesefestaf + 0o1/0o2 ) / 0o4);
    }
    if ( tanekK2fe === tanekPuf2 ) break;
    for ( let takakKek = 0o0; takakKek < takakVek2fe; takakKek++ ) {
      const takakXaqadi = tanekK2fe * takakVek2fe + takakKek;
      const takakP2sadi = tanekK2fe * takakVek2fe + ( takakKek + 0o1 ) % takakVek2fe;
      havecax2lani.push(takakXaqadi, takakP2sadi, takakXaqadi + takakVek2fe,
        takakP2sadi, takakP2sadi + takakVek2fe, takakXaqadi + takakVek2fe);
    }
  }
  const qoxa = new THREE.BufferGeometry();
  qoxa.setAttribute("position", new THREE.Float32BufferAttribute(haxekuxa, 0o3));
  qoxa.setAttribute("uv", new THREE.Float32BufferAttribute(qan2k, 0o2));
  qoxa.setIndex(havecax2lani);
  qoxa.computeVertexNormals();
  return qoxa;
}

function kf2TafkaqH6kuni( tafkaq: number, tafkaqVem2: number ): number {
  const tafkaqKef = Math.PI * 0o2 / tafkaqVem2;
  return Math.abs(tafkaq - Math.round(tafkaq / tafkaqKef) * tafkaqKef) / tafkaqKef * 0o2;
}

// ⟨ j͑ʃʞᴜ j͑ʃᴜ j͑ʃᴜꞇ ʌ ɭʃᴜ }ʃɔƽ 📃 ⟩
export function sfasaTanek( tafkaq: number, p6zukani: number ): number {
  const tapu = kf2TafkaqH6kuni(tafkaq, 0o3);
  const kf2Ruva = ( sefini: number, sost2: number, sahakani: number ): number =>
    0o1 - ( tapu / sefini ) ** 0o2 - ( ( p6zukani - sost2 ) / sahakani ) ** 0o2;
  return kf2HkoTanek(kf2Ruva(0o64/0o100, 0o43/0o100, 0o32/0o100), kf2Ruva(0o44/0o100, 0o50/0o100, 0o20/0o100),
    kf2Ruva(0o24/0o100, 0o54/0o100, 0o7/0o100));
}

// ⟨ ɭʃɜƽ ꞁȷ̀ᴜꞇ ʌ ɭʃᴜ }ʃɔƽ 📃 ⟩
export function kf2TokTanek( vek2feVem2: number ): ( tafkaq: number, p6zukani: number ) => number {
  return ( tafkaq, p6zukani ) => {
    const tapuRuva = Math.cos(tafkaq * 0o2);
    const cet2Ruva = Math.min(p6zukani, 0o1 - p6zukani) * vek2feVem2 * 0o4 - 0o1;
    const kekRuva = 0o3/0o10 - Math.cos(p6zukani * vek2feVem2 * Math.PI * 0o2);
    return kf2HkoTanek(Math.min(tapuRuva - 0o1/0o10, cet2Ruva), Math.min(tapuRuva * 0o2 - 0o14/0o10, kekRuva));
  };
}
