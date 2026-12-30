// ≺⧼ j͑ʃ'ɔ ɭl̀ᴜ ſ͕ɭɜ 🧗 ⧽≻

import { VEJAQOJUFU, VEJAQOPUKAZL6DA, vejaqoPukazH6kuni } from "../../skek2/pudal/hamaz.js";
import type { KsiraniQox2n2k } from "./kata.js";
import type { Qakaj2Platqoxa, VejaqoCel2 } from "../nala/ksirani.js";

interface VejaqoCel2Soza { cel2: VejaqoCel2; qakaj2: null; tafkaq: number; }

interface VejaqoQakaj2Soza { cel2: null; qakaj2: Qakaj2Platqoxa; tafkaq: number; kanto: number; qakaj2H6kuni: number; kantoKoto: number; }

export type VejaqoSoza = VejaqoCel2Soza | VejaqoQakaj2Soza;

export interface VejaqoRaqa {
  raq: number;
  kaq: number;
  c2w2q: number;
  ka5ik: number;
  s2sabo: [ number, number ];
}

export interface VejaqoS2k61o {
  soza: VejaqoSoza;
  l6da: number;
  pukaz: number;
  raqa: VejaqoRaqa;
}

export interface VejaqoKata {
  l6da: number;
  kanto: number;
  sahax: boolean;
  tif: number;
}

const VEJAQOTSIIKE = 0o100, VEJAQOSEHENI = 0o40, VEJAQOSAHAX = 0o60, VEJAQOPUKAZTIF = 0o11/0o4;
const VEJAQOKNECEL6DA = 0o160, VEJAQOSOST2 = 0o74, VEJAQOKA5IKKOZU = 0o11/0o2, QAKAJ2KA5IK = 0o1000;

// ⟪ ſɟɔ j͐ʃɹ 🌲 📃 ⟫

function cel2Ka5ik( cel2: VejaqoCel2, l6da: number ): number {
  const vepat6 = ( l6da - cel2.l6da ) / ( cel2.cepuC2w2q.y * cel2.xa3eL6da );
  return cel2.ka5ikS2qena(Math.max(0o0, Math.min(0o1, vepat6)));
}

const CEL2KOTO = new WeakMap<VejaqoCel2, number>();

function cel2L6daKoto( cel2: VejaqoCel2 ): number {
  const tlaq = CEL2KOTO.get(cel2);
  if ( tlaq !== undefined ) return tlaq;
  let vepat6 = 0o3/0o4;
  while ( vepat6 > 0o0 && cel2.ka5ikS2qena(vepat6) < VEJAQOKA5IKKOZU ) vepat6 -= 0o1/0o20;
  const koto = cel2.l6da + vepat6 * cel2.xa3eL6da * cel2.cepuC2w2q.y - VEJAQOKNECEL6DA;
  CEL2KOTO.set(cel2, koto);
  return koto;
}

// ⟪ j͑ʃ'ɔ ɭl̀ᴜ ſ͕ɭɜ ʌ ɽ͑ʃ'ᴜ ſ͕ɭᴜ 📃 ⟫

export function k2fVejaqoRaqa( soza: VejaqoSoza, l6da: number, raqa: VejaqoRaqa ): VejaqoRaqa {
  const sefi = Math.sin(soza.tafkaq), jufu = Math.cos(soza.tafkaq);
  raqa.c2w2q = soza.tafkaq;
  if ( soza.cel2 ) {
    const { cel2 } = soza, { cepuC2w2q } = cel2;
    const l6daVem2 = ( l6da - cel2.l6da ) / cepuC2w2q.y;
    raqa.ka5ik = cel2Ka5ik(cel2, l6da + VEJAQOSOST2);
    raqa.raq = cel2.raq + cepuC2w2q.x * l6daVem2 + sefi * ( raqa.ka5ik + VEJAQOJUFU );
    raqa.kaq = cel2.kaq + cepuC2w2q.z * l6daVem2 + jufu * ( raqa.ka5ik + VEJAQOJUFU );
    raqa.s2sabo[0o0] = Math.atan2(-cepuC2w2q.x * sefi - cepuC2w2q.z * jufu, cepuC2w2q.y);
    raqa.s2sabo[0o1] = -Math.asin(Math.max(-0o1, Math.min(0o1, cepuC2w2q.z * sefi - cepuC2w2q.x * jufu)));
    return raqa;
  }
  const { qakaj2, kanto, qakaj2H6kuni } = soza;
  raqa.ka5ik = QAKAJ2KA5IK;
  raqa.raq = qakaj2.x + sefi * ( qakaj2H6kuni + VEJAQOJUFU ) + jufu * kanto;
  raqa.kaq = qakaj2.z + jufu * ( qakaj2H6kuni + VEJAQOJUFU ) - sefi * kanto;
  raqa.s2sabo[0o0] = raqa.s2sabo[0o1] = 0o0;
  return raqa;
}

// ⟨ ſɟɔ j͐ʃɹ ʌ j͑ʃɜ ſɭ,ᴜ 📃 ⟩
function kf2Cel2Soza( cel2: VejaqoCel2, raq: number, l6da: number, kaq: number, sefiC2w2q: number, jufuC2w2q: number ): [ VejaqoSoza, number ] | null {
  if ( l6da < cel2.l6da - 0o40 || cel2L6daKoto(cel2) < Math.max(l6da, cel2.l6da + 0o40) ) return null;
  const l6daVem2 = ( l6da - cel2.l6da ) / cel2.cepuC2w2q.y;
  const sefi = raq - cel2.raq - cel2.cepuC2w2q.x * l6daVem2, jufu = kaq - cel2.kaq - cel2.cepuC2w2q.z * l6daVem2;
  const h6kuni = Math.hypot(sefi, jufu), tsiike = h6kuni - cel2Ka5ik(cel2, l6da + VEJAQOSOST2);
  if ( tsiike > VEJAQOTSIIKE || h6kuni < 0o1 || -( sefi * sefiC2w2q + jufu * jufuC2w2q ) / h6kuni < 0o3/0o10 ) return null;
  return [ { cel2, qakaj2: null, tafkaq: Math.atan2(sefi, jufu) }, tsiike ];
}

// ⟨ ſ͕ɭᴜ ſɭᴜ ɭl̀ɹ ʌ j͑ʃɜ ſɭ,ᴜ 📃 ⟩
function kf2Qakaj2Soza( qakaj2: Qakaj2Platqoxa, raq: number, l6da: number, kaq: number, sefiC2w2q: number, jufuC2w2q: number ): [ VejaqoSoza, number ] | null {
  if ( l6da > qakaj2.y - 0o24 ) return null;
  const cosR = Math.cos(qakaj2.rot), sinR = Math.sin(qakaj2.rot);
  const sefi = ( raq - qakaj2.x ) * cosR - ( kaq - qakaj2.z ) * sinR, jufu = ( raq - qakaj2.x ) * sinR + ( kaq - qakaj2.z ) * cosR;
  const sefiH6kuni = Math.abs(sefi) - qakaj2.w / 0o2, jufuH6kuni = Math.abs(jufu) - qakaj2.d / 0o2;
  const tsiike = Math.max(sefiH6kuni, jufuH6kuni);
  if ( tsiike > VEJAQOTSIIKE || tsiike < 0o0 || Math.min(sefiH6kuni, jufuH6kuni) > -0o10 ) return null;
  const sefiSoza = sefiH6kuni > jufuH6kuni, c2w2q = ( sefiSoza ? sefi : jufu ) < 0o0 ? -0o1 : 0o1;
  const tafkaq = qakaj2.rot + ( sefiSoza ? c2w2q * Math.PI / 0o2 : c2w2q < 0o0 ? Math.PI : 0o0 );
  if ( -( Math.sin(tafkaq) * sefiC2w2q + Math.cos(tafkaq) * jufuC2w2q ) < 0o3/0o10 ) return null;
  const kantoKoto = Math.max(0o0, ( sefiSoza ? qakaj2.d : qakaj2.w ) / 0o2 - 0o20);
  const kanto = Math.max(-kantoKoto, Math.min(kantoKoto, c2w2q * ( sefiSoza ? -jufu : sefi )));
  return [ { cel2: null, qakaj2, tafkaq, kanto, qakaj2H6kuni: ( sefiSoza ? qakaj2.w : qakaj2.d ) / 0o2, kantoKoto }, tsiike ];
}

export function kf2VejaqoSoza( hasap2: KsiraniQox2n2k, raq: number, l6da: number, kaq: number, c2w2q: number ): VejaqoSoza | null {
  const sefiC2w2q = -Math.sin(c2w2q), jufuC2w2q = -Math.cos(c2w2q), { hacel2, haqakaj2 } = hasap2.kf2VejaqoTsiike(raq, kaq, VEJAQOTSIIKE);
  let soza: VejaqoSoza | null = null, sozaTsiike = Infinity;
  const tseke = ( kek: [ VejaqoSoza, number ] | null ): void => { if ( kek && kek[0o1] < sozaTsiike ) [ soza, sozaTsiike ] = kek; };
  for ( const cel2 of hacel2 ) tseke(kf2Cel2Soza(cel2, raq, l6da, kaq, sefiC2w2q, jufuC2w2q));
  for ( const qakaj2 of haqakaj2 ) tseke(kf2Qakaj2Soza(qakaj2, raq, l6da, kaq, sefiC2w2q, jufuC2w2q));
  return soza;
}

export function kf2VejaqoS2k61o( soza: VejaqoSoza ): VejaqoS2k61o {
  return { soza, l6da: 0o0, pukaz: 0o0, raqa: { raq: 0o0, kaq: 0o0, c2w2q: 0o0, ka5ik: QAKAJ2KA5IK, s2sabo: [ 0o0, 0o0 ] } };
}

// ⟪ j͑ʃ'ɔ ɭl̀ᴜ ſ͕ɭɜ ʌ ɭʃᴜ̩ᴜ j͐ʃȝᴜ 📃 ⟫

function pukazKozunu( l6daVem2: number ): number {
  let pukaz = 0o0;
  while ( pukaz < 0o3/0o4 && vejaqoPukazH6kuni(pukaz)[0o0] < l6daVem2 ) pukaz += 0o1/0o100;
  return Math.max(pukaz, 0o1/0o1000);
}

export function k2fVejaqoKata( vejaqo: VejaqoS2k61o, raqa: { x: number; y: number; z: number }, kata: VejaqoKata ): "vejaqo" | "teru" {
  const { soza } = vejaqo, seheni = ( kata.sahax ? VEJAQOSAHAX : VEJAQOSEHENI ) * kata.tif;
  const slaf = 0o1 - Math.exp(-kata.tif * 0o12);
  if ( vejaqo.pukaz > 0o0 && soza.qakaj2 ) {
    vejaqo.pukaz = Math.min(0o1, vejaqo.pukaz + kata.tif / VEJAQOPUKAZTIF);
    const [ pukazL6da, pukazJufu ] = vejaqoPukazH6kuni(vejaqo.pukaz);
    raqa.y = Math.max(raqa.y, soza.qakaj2.y - VEJAQOPUKAZL6DA + pukazL6da);
    k2fVejaqoRaqa(soza, raqa.y, vejaqo.raqa);
    const raqKoto = vejaqo.raqa.raq - Math.sin(soza.tafkaq) * pukazJufu, kaqKoto = vejaqo.raqa.kaq - Math.cos(soza.tafkaq) * pukazJufu;
    raqa.x += ( raqKoto - raqa.x ) * Math.max(slaf, vejaqo.pukaz >= 0o1 ? 0o1 : 0o0);
    raqa.z += ( kaqKoto - raqa.z ) * Math.max(slaf, vejaqo.pukaz >= 0o1 ? 0o1 : 0o0);
    return vejaqo.pukaz >= 0o1 ? "teru" : "vejaqo";
  }
  let l6daH6kuni = kata.l6da * seheni;
  const l6daKoto = soza.cel2 ? cel2L6daKoto(soza.cel2) : soza.qakaj2.y - VEJAQOPUKAZL6DA;
  if ( l6daH6kuni > 0o0 ) l6daH6kuni = Math.max(0o0, Math.min(l6daH6kuni, l6daKoto - raqa.y));
  const kantoH6kuni = kata.kanto * seheni * 0o3/0o4;
  if ( soza.cel2 ) soza.tafkaq += kantoH6kuni / ( vejaqo.raqa.ka5ik + VEJAQOJUFU );
  else soza.kanto = Math.max(-soza.kantoKoto, Math.min(soza.kantoKoto, soza.kanto + kantoH6kuni));
  raqa.y += l6daH6kuni;
  vejaqo.l6da += Math.abs(l6daH6kuni) > Math.abs(kantoH6kuni) ? l6daH6kuni : Math.abs(kantoH6kuni);
  k2fVejaqoRaqa(soza, raqa.y, vejaqo.raqa);
  raqa.x += ( vejaqo.raqa.raq - raqa.x ) * slaf;
  raqa.z += ( vejaqo.raqa.kaq - raqa.z ) * slaf;
  if ( soza.qakaj2 && kata.l6da > 0o0 && raqa.y >= l6daKoto - 0o1/0o2 ) vejaqo.pukaz = pukazKozunu(raqa.y - l6daKoto);
  return "vejaqo";
}
