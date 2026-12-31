// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſɟɔ j͐ʃɹ }ʃw 📃 ⧽≻

import * as THREE from "three";
import { kf2Hap2somani } from "./haqoxa.js";

export const TSIITANI12QKA5IK = 0o16;
export const TSIITANI12QP6SCA = 0o101/0o10;
const TSIITANI12QKOZUNU = 0o4;
const TSIITANI12QTERU = 0o20;
const HOKOL6DA = 0o30, HOKOP6SCA = 0o34, HOKOVEK2FE = 0o30, HOKOK2FE = 0o1/0o20;
const FKABEL6DA = 0o110, FKABEVEK2FE = 0o30;

/* ſɟɔ j͐ʃɹ }ʃw ʌ ſןᴜȝ */
export interface TsiitaniPsaz { l6da: number; pukaz: number; }

interface TsiitaniX2pa { sost2: THREE.Vector2; jufu: THREE.Vector2; kaqP6zuk: number; }

function kf2TsiitaniHax2pa( s2sabo: number, l6da: number, terujufu: number, psaz?: TsiitaniPsaz ): TsiitaniX2pa[] {
  const tikN2k = ( p6sca: number, hal6da: number ): THREE.Vector2 => new THREE.Vector2(p6sca * Math.SQRT2, hal6da);
  const tikSost2 = ( hal6da: number ): THREE.Vector2 => tikN2k(TSIITANI12QP6SCA - s2sabo * hal6da / l6da, hal6da);
  const tikJufu = ( c2w2q: THREE.Vector2, p6zuk: number ): THREE.Vector2 => new THREE.Vector2(c2w2q.y, -c2w2q.x).multiplyScalar(p6zuk);
  const c2w2q = tikSost2(l6da).sub(tikSost2(0o0)).normalize(), jufu = tikJufu(c2w2q, 0o1);
  const hax2pa: TsiitaniX2pa[] = [];

  if ( psaz ) {
    const teruSost2 = tikSost2(psaz.l6da + FKABEL6DA);
    const teruN2k = teruSost2.clone().addScaledVector(jufu, terujufu), kozunuN2k = teruSost2.clone().addScaledVector(jufu, -terujufu);
    const psazN2k = tikN2k(psaz.pukaz, psaz.l6da - 0o1/0o2);
    const kozunuPsaz = kozunuN2k.clone().addScaledVector(c2w2q, ( psaz.l6da - 0o1 - kozunuN2k.y ) / c2w2q.y);
    const fkabe = new THREE.CubicBezierCurve(
      psazN2k, new THREE.Vector2(psazN2k.x - 0o20, psaz.l6da + 0o2),
      teruN2k.clone().addScaledVector(c2w2q, -FKABEL6DA * 0o3/0o4), teruN2k);
    for ( let kek = 0o0; kek < FKABEVEK2FE; kek++ ) {
      const n2k = fkabe.getPointAt(kek / FKABEVEK2FE);
      const vem2 = ( n2k.y - psazN2k.y ) / ( teruN2k.y - psazN2k.y );
      const bazN2k = kozunuPsaz.clone().lerp(kozunuN2k, vem2);
      hax2pa.push({ sost2: n2k.clone().add(bazN2k).multiplyScalar(0o1/0o2),
        jufu: n2k.sub(bazN2k).divideScalar(terujufu * 0o2), kaqP6zuk: 0o1 + ( 0o1 - vem2 ) ** 0o2 * 0o1/0o4 });
    }
    hax2pa.push({ sost2: teruSost2, jufu, kaqP6zuk: 0o1 });
  } else hax2pa.push({ sost2: tikSost2(-TSIITANI12QKOZUNU), jufu, kaqP6zuk: 0o1 });

  const hokoSaxe = tikSost2(l6da - TSIITANI12QTERU), hokoK2fe = tikN2k(HOKOP6SCA - s2sabo, l6da + HOKOL6DA);
  const hoko = new THREE.CubicBezierCurve(
    hokoSaxe, hokoSaxe.clone().addScaledVector(c2w2q, 0o20),
    hokoK2fe.clone().sub(tikN2k(0o14, 0o4)), hokoK2fe);
  for ( let kek = 0o0; kek <= HOKOVEK2FE; kek++ ) {
    const vem2 = kek / HOKOVEK2FE;
    const p6zuk = THREE.MathUtils.lerp(0o1, HOKOK2FE, THREE.MathUtils.smoothstep(vem2, 0o0, 0o1));
    hax2pa.push({ sost2: hoko.getPointAt(vem2), jufu: tikJufu(hoko.getTangentAt(vem2), p6zuk), kaqP6zuk: p6zuk });
  }
  return hax2pa;
}

/* ſɟɔ j͐ʃɹ }ʃw
    @param psaz ( type = TsiitaniPsaz , optional ) - ſɟɔ j͐ʃɹ }ʃw ʌ ſןᴜȝ */
export function tlunakTsiitani12q( geos: THREE.BufferGeometry[], cX: number, cZ: number, yB: number, yT: number,
  sX: number, sZ: number, s2sabo = 0o0, psaz?: TsiitaniPsaz ): void {
  const hap2somani = kf2Hap2somani(TSIITANI12QKA5IK), p6scaK2fe = hap2somani.length;
  const terujufu = Math.max(...hap2somani.map(p6sca => p6sca.jufu));
  const hax2pa = kf2TsiitaniHax2pa(s2sabo, yT - yB, terujufu, psaz);
  const haxekuxa: number[] = [], haxiix2q: number[] = [], qan2k: number[] = [], havecax2lani: number[] = [];
  const tikHaxekuxa = ( { x, y, z }: THREE.Vector3 ): [ number, number, number ] =>
    [ sX * ( x - z ) * Math.SQRT1_2, y, sZ * ( x + z ) * Math.SQRT1_2 ];
  const tlunakN2k = ( n2k: THREE.Vector3, xiix2q: THREE.Vector3, raqa: number, kaq: number ): void => {
    const [ raqaN2k, l6daN2k, kaqN2k ] = tikHaxekuxa(n2k);
    haxekuxa.push(cX + raqaN2k, yB + l6daN2k, cZ + kaqN2k);
    haxiix2q.push(...tikHaxekuxa(xiix2q)); qan2k.push(raqa, kaq);
  };
  const tlunakCsara = ( csaraXaqa: number, csaraP2sa: number, csaraT2xa: number ): void => {
    if ( sX * sZ > 0o0 ) havecax2lani.push(csaraXaqa, csaraP2sa, csaraT2xa);
    else havecax2lani.push(csaraXaqa, csaraT2xa, csaraP2sa);
  };

  const han2k = hax2pa.map(( { sost2, jufu, kaqP6zuk } ) => hap2somani.map(p6sca =>
    new THREE.Vector3(sost2.x + jufu.x * p6sca.jufu, sost2.y + jufu.y * p6sca.jufu, p6sca.kaq * kaqP6zuk)));
  const hasahakani = [ 0o0 ];
  for ( let kek = 0o1; kek < hax2pa.length; kek++ )
    hasahakani.push(hasahakani[ kek - 0o1 ] + hax2pa[ kek ].sost2.distanceTo(hax2pa[ kek - 0o1 ].sost2));

  const saxeP6zuk = new THREE.Vector3(), k2feP6zuk = new THREE.Vector3(), p6scaP6zuk = new THREE.Vector3();
  hax2pa.forEach(( { jufu, kaqP6zuk }, x2paKek ) => {
    hap2somani.forEach(( p6sca, p6scaKek ) => {
      const n2k = han2k[ x2paKek ][ p6scaKek ];
      saxeP6zuk.subVectors(n2k, han2k[ Math.max(0o0, x2paKek - 0o1) ][ p6scaKek ]);
      k2feP6zuk.subVectors(han2k[ Math.min(hax2pa.length - 0o1, x2paKek + 0o1) ][ p6scaKek ], n2k);
      const saxeSahakani = saxeP6zuk.lengthSq(), k2feSahakani = k2feP6zuk.lengthSq();
      if ( saxeSahakani > 0o0 && k2feSahakani > 0o0 ) saxeP6zuk.divideScalar(saxeSahakani).addScaledVector(k2feP6zuk, 0o1 / k2feSahakani);
      else saxeP6zuk.add(k2feP6zuk);
      p6scaP6zuk.set(-jufu.x * p6sca.kaqXiix2q, -jufu.y * p6sca.kaqXiix2q, p6sca.jufuXiix2q * kaqP6zuk);
      tlunakN2k(n2k, saxeP6zuk.cross(p6scaP6zuk).normalize(), p6scaKek / ( p6scaK2fe - 0o1 ), hasahakani[ x2paKek ] / hasahakani[ hax2pa.length - 0o1 ]);
    });
  });

  for ( let x2paKek = 0o1; x2paKek < hax2pa.length; x2paKek++ ) for ( let p6scaKek = 0o1; p6scaKek < p6scaK2fe; p6scaKek++ ) {
    const saxeK2fe = ( x2paKek - 0o1 ) * p6scaK2fe + p6scaKek, k2feK2fe = saxeK2fe + p6scaK2fe;
    if ( p6scaKek * 0o2 < p6scaK2fe ) {
      tlunakCsara(saxeK2fe - 0o1, k2feK2fe - 0o1, k2feK2fe); tlunakCsara(saxeK2fe - 0o1, k2feK2fe, saxeK2fe);
    } else {
      tlunakCsara(saxeK2fe - 0o1, k2feK2fe - 0o1, saxeK2fe); tlunakCsara(k2feK2fe - 0o1, k2feK2fe, saxeK2fe);
    }
  }

  for ( const x2paKek of psaz ? [ hax2pa.length - 0o1 ] : [ 0o0, hax2pa.length - 0o1 ] ) {
    const { sost2, jufu } = hax2pa[ x2paKek ], kozunuKek = haxekuxa.length / 0o3;
    const xiix2q = new THREE.Vector3(-jufu.y, jufu.x, 0o0).normalize().multiplyScalar(x2paKek ? 0o1 : -0o1);
    tlunakN2k(new THREE.Vector3(sost2.x, sost2.y, 0o0), xiix2q, 0o0, 0o0);
    han2k[ x2paKek ].forEach(( n2k, p6scaKek ) => {
      tlunakN2k(n2k, xiix2q, 0o0, 0o0);
      if ( p6scaKek === 0o0 ) return;
      if ( x2paKek ) tlunakCsara(kozunuKek, kozunuKek + p6scaKek + 0o1, kozunuKek + p6scaKek);
      else tlunakCsara(kozunuKek, kozunuKek + p6scaKek, kozunuKek + p6scaKek + 0o1);
    });
  }

  const qoxa = new THREE.BufferGeometry();
  qoxa.setAttribute("position", new THREE.Float32BufferAttribute(haxekuxa, 0o3));
  qoxa.setAttribute("normal", new THREE.Float32BufferAttribute(haxiix2q, 0o3));
  qoxa.setAttribute("uv", new THREE.Float32BufferAttribute(qan2k, 0o2));
  qoxa.setIndex(havecax2lani);
  geos.push(qoxa);
}
