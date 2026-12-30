// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ı],ᴜ ſ̀ȷɔ 📃 ⧽≻

import * as THREE from "three";
import { kf2HkoG2b2Pukek } from "../hko-weh2.js";
import {
  QOXAPAL6, HKOVESEFESTAF, kf2HkoTanek, kf2HkoTanekQan2k, kf2QoxaN2k,
  kf2QoxaLofto, kf2QoxaSost2, type QoxaSak,
} from "../qoxa-caceme.js";
import { SLAF, ZACE, type K2fVop2 } from "./fkopse-vop2.js";
import { vakox2qKefoHakek } from "../../p6kpu/hakox2q.js";
import { vepaqHkoXa3e } from "./hko-xa3e.js";

const KANTOK2PA = 0o3550, L6DAK2PA = 0o2607;
const FKOPSEH6KUNI = 0o2200 + 0o36;
const SAKCIBE = 0o3, TANEKCIBE = 0o6, TANEKKUFU = 0o20;

const fkopseHko = kf2HkoG2b2Pukek(true);

function kf2Vop2Cibe( sak: QoxaSak[], sakCibe: number ): QoxaSak[] {
  return sak.map(( sakKek, sakK2fe ) => sakKek.map(( _, kekK2fe ) => {
    if ( kekK2fe === 0o0 || sakK2fe === 0o0 || sakK2fe === sak.length - 0o1 ) return sakKek[kekK2fe];
    let puf2 = 0o0, teru = 0o0;
    for ( let k6taK2fe = -sakCibe; k6taK2fe <= sakCibe; k6taK2fe++ ) {
      const taj2 = sak[sakK2fe + k6taK2fe];
      if ( !taj2 ) continue;
      const teruKek = sakCibe + 0o1 - Math.abs(k6taK2fe);
      puf2 += taj2[kekK2fe] * teruKek;
      teru += teruKek;
    }
    return puf2 / teru;
  })).filter(( _, sakK2fe ) => sakK2fe % 0o2 === 0o0 || sakK2fe === sak.length - 0o1);
}

function kf2X2paH6kuni( kanto: number, l6da: number, xaqadi: number[], p2sadi: number[] ): number {
  const kantoK6h6 = p2sadi[0o0] - xaqadi[0o0], l6daK6h6 = p2sadi[0o1] - xaqadi[0o1];
  const p6zukani = THREE.MathUtils.clamp(( ( kanto - xaqadi[0o0] ) * kantoK6h6 + ( l6da - xaqadi[0o1] ) * l6daK6h6 )
    / Math.max(kantoK6h6 * kantoK6h6 + l6daK6h6 * l6daK6h6, 0o1/0o100), 0o0, 0o1);
  return Math.hypot(kanto - xaqadi[0o0] - kantoK6h6 * p6zukani, l6da - xaqadi[0o1] - l6daK6h6 * p6zukani);
}

// ⟨ ɭʃᴜ }ʃɔƽ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟩
function kf2TanekH6kuni( tanekOxemani: QoxaSak[][] ): ( kanto: number, l6da: number ) => number {
  const hatanek = tanekOxemani.map(tanekSak => {
    const sak = kf2Vop2Cibe(tanekSak, TANEKCIBE);
    const hax2pa = [ ...sak.map(( [ l6da, tafaqKanto ] ) => [ tafaqKanto, l6da ]),
      ...sak.map(( [ l6da, , p2sadiKanto ] ) => [ p2sadiKanto, l6da ]).reverse() ];
    return { sak, hax2pa };
  });
  return ( kanto, l6da ) => {
    let kof = -TANEKKUFU;
    for ( const { sak, hax2pa } of hatanek ) {
      const xaqadiL6da = sak[0o0][0o0], p2sadiL6da = sak[sak.length - 0o1][0o0];
      if ( l6da < xaqadiL6da - TANEKKUFU || l6da > p2sadiL6da + TANEKKUFU ) continue;
      const h6kuni = Math.min(...hax2pa.map(( x2pa, x2paK2fe ) =>
        kf2X2paH6kuni(kanto, l6da, x2pa, hax2pa[( x2paK2fe + 0o1 ) % hax2pa.length])));
      const { sost2, fkabe } = kf2QoxaSost2({ kantoK2pa: 0o0, l6daK2pa: 0o0, sak, jufu: 0o1 }, l6da);
      const l6ha = l6da >= xaqadiL6da && l6da <= p2sadiL6da && Math.abs(kanto - sost2) <= fkabe;
      kof = Math.max(kof, l6ha ? h6kuni : -h6kuni);
    }
    return kof / TANEKKUFU;
  };
}

function kf2FkopseQoxaKek( vop2: K2fVop2, vesefestaf: number ): THREE.BufferGeometry {
  const kekQoxa = kf2QoxaLofto({ kantoK2pa: KANTOK2PA, l6daK2pa: L6DAK2PA, sak: kf2Vop2Cibe(vop2.sak, SAKCIBE), jufu: 0o1 }, 0o40);
  const haxekuxa = kekQoxa.getAttribute("position");
  const sost2H6kuni = kf2TanekH6kuni(vop2.sost2), coxH6kuni = kf2TanekH6kuni(vop2.cox);
  return kf2HkoTanekQan2k(kekQoxa, vesefestaf, kekK2fe => {
    const kanto = haxekuxa.getX(kekK2fe) / QOXAPAL6 + KANTOK2PA, l6da = L6DAK2PA - haxekuxa.getY(kekK2fe) / QOXAPAL6;
    return kf2HkoTanek(sost2H6kuni(kanto, l6da), coxH6kuni(kanto, l6da) * 0o2);
  });
}

let fkopseQoxaPabokai: THREE.BufferGeometry | null = null;

export function kf2FkopseQoxa(): THREE.BufferGeometry {
  if ( fkopseQoxaPabokai ) return fkopseQoxaPabokai;
  const kf2N2k = kf2QoxaN2k(KANTOK2PA, L6DAK2PA);
  const slafL6da = kf2N2k(0o0, 0o2356).y, wuk2L6da = kf2N2k(0o0, 0o360).y;
  const qoxa = vakox2qKefoHakek([
    kf2FkopseQoxaKek(SLAF, HKOVESEFESTAF.homa),
    kf2FkopseQoxaKek(ZACE, HKOVESEFESTAF.huk),
  ]);
  const haxekuxa = qoxa.getAttribute("position") as THREE.BufferAttribute;
  const aFlak = new Float32Array(haxekuxa.count);
  for ( let i = 0o0; i < haxekuxa.count; i++ ) {
    const l6da = haxekuxa.getY(i);
    const t = THREE.MathUtils.clamp(( l6da - slafL6da ) / ( wuk2L6da - slafL6da ), 0o0, 0o1);
    aFlak[i] = t * t;
  }
  qoxa.setAttribute("aFlak", new THREE.BufferAttribute(aFlak, 0o1));
  fkopseQoxaPabokai = qoxa;
  return qoxa;
}

export function tlak2Fkopse( stih2Vem2: number ): void {
  fkopseHko.g2b2Tlak2.value = stih2Vem2;
}

export function kf2FkopseCakamaha(): THREE.Mesh {
  const cakamaha = new THREE.Mesh(kf2FkopseQoxa(), fkopseHko.pukek);
  cakamaha.name = "fkopse";
  cakamaha.userData.tlak2 = ( stih2Vem2: number ) => { fkopseHko.g2b2Tlak2.value = stih2Vem2; };
  return cakamaha;
}

export function vepaqFkopse(
  qena: THREE.Scene,
  vem2: number,
  l6daRaqa: ( raq: number, kaq: number ) => number,
  tsasaRaqa: ( raq: number, kaq: number ) => boolean,
  tsasaVem2Raqa: ( raq: number, kaq: number ) => number,
  s2tonaK6h6: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  s2tonaPaq: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  tk2ni: number = 0o53130,
): void {
  vepaqHkoXa3e(qena, vem2, {
    qoxa: kf2FkopseQoxa(), pukek: fkopseHko.pukek,
    l6daRaqa, tsasaRaqa, tsasaVem2Raqa, s2tonaK6h6, s2tonaPaq,
    h6kuni: FKOPSEH6KUNI, pal6K2pa: 0o1/0o24, pal6K3f: 0o463/0o1000, jufuM2m2: 0o100/0o5,
    l6daK2rei: 0o40,
    kp6tafPal6: 0o400, kp6tafKa5ik: 0o300, s2tonaK6h6Ka5ik: 0o100, s2tonaPaqKa5ik: 0o100,
    tafkaqFlak: 0o37/0o1000, tk2ni,
  });
}
