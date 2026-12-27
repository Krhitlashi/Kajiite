// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ı],ᴜ ſ̀ȷɔ 📃 ⧽≻

import * as THREE from "three";
import { HKOWEH2, kf2HkoG2b2Pukek } from "../hko-weh2.js";
import {
  kf2QoxaN2k, kf2QoxaLofto, kf2QoxaK2rei, kf2QoxaWeh2Kek, type QoxaSak,
} from "../qoxa-caceme.js";
import { SLAF, ZACE, type K2fVop2 } from "./fkopse-vop2.js";
import { vakox2qB6Vecax2l } from "../../p6kpu/hakox2q.js";
import { vepaqHkoXa3e } from "./hko-xa3e.js";

const KANTOK2PA = 0o3550, L6DAK2PA = 0o2607;
const FKOPSEH6TUNI = 0o2200 + 0o36;

const fkopseHko = kf2HkoG2b2Pukek();

function kf2Vop2Cibe( sak: QoxaSak[] ): QoxaSak[] {
  return sak.filter(( _, i, a ) => i % 0o2 === 0o0 || i === a.length - 0o1);
}

function kf2FkopseVop2Cibe( vop2: K2fVop2 ): K2fVop2 {
  return {
    sak: kf2Vop2Cibe(vop2.sak),
    sost2: vop2.sost2.map(kf2Vop2Cibe),
    cox: vop2.cox.map(kf2Vop2Cibe),
  };
}

// ⟨ j͑ʃɜ ſɭ,ᴜ j͑ʃᴜꞇ ʌ ɭʃᴜ }ʃɔƽ 📃 ⟩
function kf2SakCet2( sak: QoxaSak[] ): QoxaSak[] {
  const l6daSost2 = ( sak[0o0][0o0] + sak[sak.length - 0o1][0o0] ) / 0o2;
  return sak.map(( [ l6da, tafaqKanto, p2sadiKanto ] ) => {
    const sost2 = ( tafaqKanto + p2sadiKanto ) / 0o2, sefini = ( p2sadiKanto - tafaqKanto ) * 0o14/0o100;
    return [ l6daSost2 + ( l6da - l6daSost2 ) * 0o5/0o10, sost2 - sefini, sost2 + sefini ];
  });
}

function kf2FkopseQoxaKek( vop2: K2fVop2, weh2Ca1ara: readonly string[] ):
  THREE.BufferGeometry[] {
  const qoxa = { kantoK2pa: KANTOK2PA, l6daK2pa: L6DAK2PA, sak: vop2.sak, jufu: 0o1 };
  const tafaqQoxa = kf2QoxaLofto(qoxa, 0o30);
  kf2QoxaWeh2Kek(tafaqQoxa, [ weh2Ca1ara[0o0] ]);
  const qoxaCa1ara: THREE.BufferGeometry[] = [ tafaqQoxa ];
  for ( const kaye of [ 0o1, -0o1 ] as const ) {
    for ( const sakCa1ara of vop2.sost2 ) {
      const tanekKek = kf2QoxaK2rei(qoxa, sakCa1ara, weh2Ca1ara[0o1], 0o1, kaye, 0o14);
      qoxaCa1ara.push(tanekKek.geometry);
    }
    for ( const sakCa1ara of vop2.cox ) {
      const tanekKek = kf2QoxaK2rei(qoxa, sakCa1ara, weh2Ca1ara[0o2], 0o2, kaye, 0o14);
      qoxaCa1ara.push(tanekKek.geometry);
      const cet2Kek = kf2QoxaK2rei(qoxa, kf2SakCet2(sakCa1ara), weh2Ca1ara[0o3], 0o3, kaye, 0o10);
      qoxaCa1ara.push(cet2Kek.geometry);
    }
  }
  return qoxaCa1ara;
}

let fkopseQoxaPabokai: THREE.BufferGeometry | null = null;

export function kf2FkopseQoxa(): THREE.BufferGeometry {
  if ( fkopseQoxaPabokai ) return fkopseQoxaPabokai;
  const kf2N2k = kf2QoxaN2k(KANTOK2PA, L6DAK2PA);
  const slafL6da = kf2N2k(0o0, 0o2356).y, wuk2L6da = kf2N2k(0o0, 0o360).y;
  const qoxa = vakox2qB6Vecax2l([
    ...kf2FkopseQoxaKek(kf2FkopseVop2Cibe(SLAF), HKOWEH2.homa),
    ...kf2FkopseQoxaKek(kf2FkopseVop2Cibe(ZACE), HKOWEH2.huk),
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
    h6tuni: FKOPSEH6TUNI, pal6K2pa: 0o1/0o24, pal6K3f: 0o463/0o1000, jufuM2m2: 0o100/0o5,
    l6daK2rei: 0o40,
    kp6tafPal6: 0o400, kp6tafKa5ik: 0o300, s2tonaK6h6Ka5ik: 0o100, s2tonaPaqKa5ik: 0o100,
    tafkaqFlak: 0o37/0o1000, tk2ni,
  });
}
