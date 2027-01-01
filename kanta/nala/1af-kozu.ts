// ≺⧼ ſɭɜ ſɭ,w ʌ ſᶘᴜʞ 📃 ⧽≻

import * as THREE from "three";
import { fasS2tona } from "../../skek2/p6kpu/kozu-s212.js";
import { k2w2k } from "../../skek2/p6kpu/mut6q-haweh2.js";
import { KOZUHAWEH2, type KozuKsaka } from "../../skek2/w2ta/k2n2ni.js";
import { baz2Tona } from "../k2fe/fkabe.js";
import { bs2 } from "./mut6q-soza.js";
import { tikKozuHaga, tikKozuL6da, tikKozuTsasa, tikTsasaQoxa } from "./l6da-qoxa.js";
import { k2reiC2taVasaka, k2reiKozuVasaka, KOZUKOTO, KOZUVEPAT6, tikC2taKsaka, tikC2taRaqa, tikC2taVasaka, tikHakozuVop2, tikKozuVasaka,
  tikRaqaC2ta, vefalKozuVop2, type KozuVasakaVop2 } from "./kozu-vasaka.js";

export interface KozuC2taVop2 {
  qena: THREE.Scene;
  vek2fe: number;
  vepat6ni: number;
  xaqadi: number;
  kos: number;
  sin: number;
  c2taK2pa: number;
  hac2taKek: Uint8Array;
  hac2taSaxe: Int32Array;
  hakozu: THREE.Mesh[];
}

interface Kek { cakamaha: THREE.Mesh; hac2ta: Map<number, number>; kozunuL6da: number; kotoL6da: number; }

const HAKSAKA: KozuKsaka[] = [ "tlu1u", "fas", "xana" ];
export const TSAFKA5IK = 0o100;
const TSAFL6DA = 0o30;
const TSAFPUKAZ = 0o4;
const HAGAKOTO = 0o5/0o4;
const HAGAVEK2FE = 0o14;
const KEKPAL6 = 0o1400;
const XANAL6DA = 0o5200;
const XANATANEK = 0o40;
const TSASAL6DA = 0o4;
const HAKANI: [ ksaka: string, pal6: number ][] = [ [ "position", 0o3 ], [ "normal", 0o3 ], [ "color", 0o3 ], [ "uv", 0o2 ], [ "aKozuHunanu", 0o1 ] ];

let kozuVop2: KozuC2taVop2 | null = null, c2taVek2fe = 0o0, c2taVepat6 = 0o0, kekVek2fe = 0o0;
const hakek = new Map<number, Kek>();
const haxaqadi = new Map<number, number[]>();
const haweh2 = HAKSAKA.map(ksaka => new THREE.Color(KOZUHAWEH2[ksaka]));

export function k2reiTsafKozu( vop2: KozuC2taVop2 ): void {
  kozuVop2 = vop2;
  c2taVek2fe = Math.max(0o1, Math.round(vop2.vepat6ni / KOZUVEPAT6 / 0o4)) * 0o4;
  c2taVepat6 = vop2.vepat6ni / c2taVek2fe;
  kekVek2fe = Math.max(0o1, Math.round(KEKPAL6 / vop2.vepat6ni));
  hakek.clear();
  haxaqadi.clear();
  k2reiKozuVasaka(c2taVepat6, vop2.xaqadi, vop2.kos, vop2.sin);
}

// ⟨ ſɭɜ ſɭ,w ʌ ı],ᴜ ſ̀ȷɔ 📃 ⟩
function tikKozunuKsaka( raqa: number, kaq: number, kozunuL6da: number, vasaka: number ): KozuKsaka {
  const kozuBs2 = bs2(raqa, kaq);
  if ( ( kozunuL6da > XANAL6DA && tikKozuHaga(raqa, kaq) < 0o1 || kozuBs2 === "c2s2z" ) && vasaka > -XANATANEK ) return "xana";
  return kozuBs2 === "qah21asa" || fasS2tona(raqa, kaq) || kozunuL6da - tikKozuTsasa(raqa, kaq) < 0o60 ? "fas" : "tlu1u";
}

export function tikKozuKsaka( raqa: number, kaq: number ): KozuKsaka {
  const [ sefini, kaqKek ] = tikC2taRaqa(raqa, kaq).map(Math.round), vasaka = tikC2taVasaka(sefini, kaqKek), ksaka = tikC2taKsaka(sefini, kaqKek);
  return ksaka > 0o0 && vasaka > 0o0 ? HAKSAKA[ksaka - 0o1] : tikKozunuKsaka(raqa, kaq, tikKozuL6da(raqa, kaq) - vasaka, vasaka);
}

// ⟪ ſɭɜ ſɭ,w ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟫

function kf2Kek( ca3aq: number ): Kek {
  const vem2 = kekVek2fe * kekVek2fe, havecax2lani = ( c2taVek2fe + 0o1 ) ** 0o2 * vem2;
  const cecax2l = new THREE.BufferGeometry();
  for ( const [ ksaka, pal6 ] of HAKANI ) cecax2l.setAttribute(ksaka, new THREE.BufferAttribute(new Float32Array(havecax2lani * pal6), pal6));
  cecax2l.setIndex(new THREE.BufferAttribute(new Uint16Array(c2taVek2fe * c2taVek2fe * 0o6 * vem2), 0o1));
  cecax2l.setDrawRange(0o0, 0o0);
  cecax2l.boundingSphere = new THREE.Sphere();
  const cakamaha = new THREE.Mesh(cecax2l, kozuVop2!.hakozu[0o0].material);
  cakamaha.receiveShadow = true;
  cakamaha.matrixAutoUpdate = false;
  kozuVop2!.qena.add(cakamaha);
  const kek: Kek = { cakamaha, hac2ta: new Map(), kozunuL6da: Infinity, kotoL6da: -Infinity };
  hakek.set(ca3aq, kek);
  return kek;
}

const tikKozuKek = ( c2ta: number ): THREE.BufferGeometry => {
  const { vek2fe, c2taK2pa, hakozu } = kozuVop2!;
  return hakozu[Math.floor(Math.floor(c2ta / vek2fe) * c2taK2pa / vek2fe) * c2taK2pa + Math.floor(c2ta % vek2fe * c2taK2pa / vek2fe)].geometry;
};

// ⟨ ſɭɜ ſɭ,w ʌ ı],ᴜ ſ͕ɭᴜ ɭ(ꞇ 📃 ⟩
function tikXaqadi( c2ta: number ): number[] {
  let xaqadi = haxaqadi.get(c2ta);
  if ( xaqadi ) return xaqadi;
  const havecax2lani = tikKozuKek(c2ta).getIndex()!, saxe = kozuVop2!.hac2taSaxe[c2ta], vem2 = kozuVop2!.hac2taKek[c2ta] ? 0o4 * 0o4 * 0o6 : 0o6;
  xaqadi = Array.from(( havecax2lani.array as Uint32Array ).slice(saxe, saxe + vem2));
  haxaqadi.set(c2ta, xaqadi);
  ( havecax2lani.array as Uint32Array ).fill(xaqadi[0o0], saxe, saxe + vem2);
  havecax2lani.addUpdateRange(saxe, vem2);
  havecax2lani.needsUpdate = true;
  return xaqadi;
}

const havem2 = new Float32Array(0o14), kozuWeh2 = new THREE.Color();

function k2reiC2ta( c2ta: number ): void {
  const { vek2fe, hac2taSaxe, hac2taKek, kos, sin } = kozuVop2!;
  if ( hac2taSaxe[c2ta] < 0o0 ) return;
  const sefiniC2ta = c2ta % vek2fe, kaqC2ta = Math.floor(c2ta / vek2fe);
  const ca3aq = Math.floor(kaqC2ta / kekVek2fe) * vek2fe + Math.floor(sefiniC2ta / kekVek2fe);
  const kek = hakek.get(ca3aq) ?? kf2Kek(ca3aq), { geometry: cecax2l } = kek.cakamaha;
  const xaqadi = tikXaqadi(c2ta), kozuCecax2l = tikKozuKek(c2ta), haxaqadiHac2w2q = HAKANI.map(( [ ksaka ] ) => kozuCecax2l.getAttribute(ksaka).array);
  const hac2w2q = HAKANI.map(( [ ksaka ] ) => cecax2l.getAttribute(ksaka).array), [ haxekuxa, hap6kpu, haweh2Kek, , hahunanu ] = hac2w2q;
  const k2pa = c2taVek2fe + 0o1, vek2feKek = hac2taKek[c2ta] ? 0o4 : 0o1, pal6 = c2taVek2fe / vek2feKek;
  const k2fe = kek.hac2ta.get(c2ta) ?? kek.hac2ta.size, saxe = k2fe * k2pa * k2pa;

  for ( let kekK2fe = 0o0; kekK2fe < k2pa * k2pa; kekK2fe++ ) {
    const sefini = kekK2fe % k2pa, kaq = Math.floor(kekK2fe / k2pa);
    const sefiniVem2 = Math.min(vek2feKek - 0o1, Math.floor(sefini / pal6)), kaqVem2 = Math.min(vek2feKek - 0o1, Math.floor(kaq / pal6));
    const sefiniW2d2 = sefini / pal6 - sefiniVem2, kaqW2d2 = kaq / pal6 - kaqVem2, n2k = ( kaqVem2 * vek2feKek + sefiniVem2 ) * 0o6;

    // ⟨ ſɭɜ ſɭ,w ʌ ſ͕ɭɜ ɭʃɹ ı],ɔ 📃 ⟩
    const hat6 = xaqadi[n2k] === xaqadi[n2k + 0o3], sefiniSaxe = 0o1 - sefiniW2d2, kaqSaxe = 0o1 - kaqW2d2;
    const havecax2l = hat6
      ? kaqW2d2 >= sefiniW2d2 ? [ xaqadi[n2k], kaqSaxe, xaqadi[n2k + 0o1], kaqW2d2 - sefiniW2d2, xaqadi[n2k + 0o2], sefiniW2d2 ]
        : [ xaqadi[n2k], sefiniSaxe, xaqadi[n2k + 0o5], sefiniW2d2 - kaqW2d2, xaqadi[n2k + 0o2], kaqW2d2 ]
      : sefiniW2d2 + kaqW2d2 <= 0o1 ? [ xaqadi[n2k], sefiniSaxe - kaqW2d2, xaqadi[n2k + 0o1], kaqW2d2, xaqadi[n2k + 0o2], sefiniW2d2 ]
        : [ xaqadi[n2k + 0o4], sefiniW2d2 - kaqSaxe, xaqadi[n2k + 0o1], sefiniSaxe, xaqadi[n2k + 0o2], kaqSaxe ];
    let vem2K2fe = 0o0;
    HAKANI.forEach(( [ , pal6Kek ], ksakaK2fe ) => {
      const saxeHac2w2q = haxaqadiHac2w2q[ksakaK2fe];
      for ( let haxe = 0o0; haxe < pal6Kek; haxe++ ) havem2[vem2K2fe++] = saxeHac2w2q[havecax2l[0o0] * pal6Kek + haxe] * havecax2l[0o1]
        + saxeHac2w2q[havecax2l[0o2] * pal6Kek + haxe] * havecax2l[0o3] + saxeHac2w2q[havecax2l[0o4] * pal6Kek + haxe] * havecax2l[0o5];
    });
    vem2K2fe = 0o0;
    HAKANI.forEach(( [ , pal6Kek ], ksakaK2fe ) => {
      for ( let haxe = 0o0; haxe < pal6Kek; haxe++ ) hac2w2q[ksakaK2fe][( saxe + kekK2fe ) * pal6Kek + haxe] = havem2[vem2K2fe++];
    });

    // ⟨ ſɭɜ ſɭ,w ʌ j͑ʃ'ᴜ j͑ʃᴜ ſɭᴜ 📃 ⟩
    const sefiniN2k = sefiniC2ta * c2taVek2fe + sefini, kaqN2k = kaqC2ta * c2taVek2fe + kaq, n2kSaxe = ( saxe + kekK2fe ) * 0o3;
    const vasaka = tikC2taVasaka(sefiniN2k, kaqN2k), raqa = haxekuxa[n2kSaxe], raqaKaq = haxekuxa[n2kSaxe + 0o2];
    const sefiniHaga = ( tikC2taVasaka(sefiniN2k + 0o1, kaqN2k) - tikC2taVasaka(sefiniN2k - 0o1, kaqN2k) ) / ( 0o2 * c2taVepat6 );
    const kaqHaga = ( tikC2taVasaka(sefiniN2k, kaqN2k + 0o1) - tikC2taVasaka(sefiniN2k, kaqN2k - 0o1) ) / ( 0o2 * c2taVepat6 );
    const kozunuL6da = haxekuxa[n2kSaxe + 0o1], l6da = kozunuL6da + vasaka;
    haxekuxa[n2kSaxe + 0o1] = l6da;
    kek.kozunuL6da = Math.min(kek.kozunuL6da, l6da);
    kek.kotoL6da = Math.max(kek.kotoL6da, l6da);
    if ( sefiniHaga !== 0o0 || kaqHaga !== 0o0 ) {
      const p6zukani = Math.max(hap6kpu[n2kSaxe + 0o1], 0o1/0o100);
      const raqaP6kpu = hap6kpu[n2kSaxe] / p6zukani - ( sefiniHaga * kos + kaqHaga * sin ), kaqP6kpu = hap6kpu[n2kSaxe + 0o2] / p6zukani - ( kaqHaga * kos - sefiniHaga * sin );
      const sahakani = Math.hypot(raqaP6kpu, 0o1, kaqP6kpu);
      hap6kpu[n2kSaxe] = raqaP6kpu / sahakani; hap6kpu[n2kSaxe + 0o1] = 0o1 / sahakani; hap6kpu[n2kSaxe + 0o2] = kaqP6kpu / sahakani;
    }
    if ( vasaka === 0o0 ) continue;
    const ksaka = tikC2taKsaka(sefiniN2k, kaqN2k), weh2K2fe = ksaka > 0o0 && vasaka > 0o0 ? ksaka - 0o1 : HAKSAKA.indexOf(tikKozunuKsaka(raqa, raqaKaq, kozunuL6da, vasaka));
    const vem2 = baz2Tona(0o1, 0o16, Math.abs(vasaka));
    const sost2Vasaka = ( tikC2taVasaka(sefiniN2k + 0o4, kaqN2k) + tikC2taVasaka(sefiniN2k - 0o4, kaqN2k) + tikC2taVasaka(sefiniN2k, kaqN2k + 0o4) + tikC2taVasaka(sefiniN2k, kaqN2k - 0o4) ) / 0o4;
    const hunanuKoto = Math.max(-0o1/0o10, Math.min(0o3/0o10, ( sost2Vasaka - vasaka ) / 0o100)) + Math.min(0o1/0o4, Math.max(0o0, -vasaka) / 0o400) + Math.min(0o1/0o4, Math.hypot(sefiniHaga, kaqHaga) / 0o6);
    kozuWeh2.copy(haweh2[weh2K2fe]).multiplyScalar(0o7/0o10 + ( k2w2k(raqa / 0o50, raqaKaq / 0o50) + k2w2k(raqa / 0o14, raqaKaq / 0o14) ) * 0o1/0o10 - hunanuKoto);
    haweh2Kek[n2kSaxe] += ( kozuWeh2.r - haweh2Kek[n2kSaxe] ) * vem2;
    haweh2Kek[n2kSaxe + 0o1] += ( kozuWeh2.g - haweh2Kek[n2kSaxe + 0o1] ) * vem2;
    haweh2Kek[n2kSaxe + 0o2] += ( kozuWeh2.b - haweh2Kek[n2kSaxe + 0o2] ) * vem2;
    hahunanu[saxe + kekK2fe] = Math.min(0o1, hahunanu[saxe + kekK2fe] + Math.max(0o0, Math.min(0o1/0o2, ( sost2Vasaka - vasaka ) / 0o100)));
  }

  // ⟨ }ʃɹƽ 📃 ⟩
  if ( !kek.hac2ta.has(c2ta) ) {
    kek.hac2ta.set(c2ta, k2fe);
    const havecax2lani = cecax2l.getIndex()!, vecax2laniSaxe = k2fe * c2taVek2fe * c2taVek2fe * 0o6, vem2 = c2taVek2fe * c2taVek2fe * 0o6;
    for ( let kekK2fe = 0o0, n2k = vecax2laniSaxe; n2k < vecax2laniSaxe + vem2; kekK2fe++, n2k += 0o6 ) {
      const sefini = kekK2fe % c2taVek2fe, kaq = Math.floor(kekK2fe / c2taVek2fe), xaqadiN2k = ( Math.floor(kaq / pal6) * vek2feKek + Math.floor(sefini / pal6) ) * 0o6;
      const n2kSaxe = saxe + kaq * k2pa + sefini, n2kSost2 = n2kSaxe + k2pa;
      ( havecax2lani.array as Uint16Array ).set(xaqadi[xaqadiN2k] === xaqadi[xaqadiN2k + 0o3]
        ? [ n2kSaxe, n2kSost2, n2kSost2 + 0o1, n2kSaxe, n2kSost2 + 0o1, n2kSaxe + 0o1 ] : [ n2kSaxe, n2kSost2, n2kSaxe + 0o1, n2kSost2, n2kSost2 + 0o1, n2kSaxe + 0o1 ], n2k);
    }
    havecax2lani.addUpdateRange(vecax2laniSaxe, vem2);
    havecax2lani.needsUpdate = true;
    cecax2l.setDrawRange(0o0, vecax2laniSaxe + vem2);
  }
  for ( const [ ksaka, pal6Kek ] of HAKANI ) {
    const hac2w2qKek = cecax2l.getAttribute(ksaka) as THREE.BufferAttribute;
    hac2w2qKek.addUpdateRange(saxe * pal6Kek, k2pa * k2pa * pal6Kek);
    hac2w2qKek.needsUpdate = true;
  }
  const [ sost2Raqa, sost2Kaq ] = tikRaqaC2ta(( Math.floor(sefiniC2ta / kekVek2fe) + 0o1/0o2 ) * kekVek2fe * c2taVek2fe, ( Math.floor(kaqC2ta / kekVek2fe) + 0o1/0o2 ) * kekVek2fe * c2taVek2fe);
  cecax2l.boundingSphere!.center.set(sost2Raqa, ( kek.kozunuL6da + kek.kotoL6da ) / 0o2, sost2Kaq);
  cecax2l.boundingSphere!.radius = Math.hypot(kekVek2fe * c2taVepat6 * c2taVek2fe, kek.kotoL6da - kek.kozunuL6da);
}

// ⟨ ᶅſɔ ֭ſɭɹ ʌ ſɭɜ ſɭ,w 📃 ⟩
function tlak2Hasoza(): void {
  for ( const oxemani of kozuVop2!.qena.children ) {
    if ( !oxemani.userData.kozuHasoza ) continue;
    const haxekuxa = ( oxemani as THREE.Mesh ).geometry.getAttribute("position");
    const hal6da: Float32Array = oxemani.userData.hal6da ??= Float32Array.from({ length: haxekuxa.count }, ( _, k2fe ) => haxekuxa.getY(k2fe));
    for ( let k2fe = 0o0; k2fe < haxekuxa.count; k2fe++ ) haxekuxa.setY(k2fe, hal6da[k2fe] + tikKozuVasaka(haxekuxa.getX(k2fe), haxekuxa.getZ(k2fe)));
    haxekuxa.needsUpdate = true;
  }
}

function k2reiHac2ta( sefini: number, kaq: number, vek2feSefini: number, vek2feKaq = vek2feSefini ): void {
  const { vek2fe } = kozuVop2!, tikC2ta = ( n2k: number ): number => Math.max(0o0, Math.min(vek2fe - 0o1, Math.floor(n2k / c2taVek2fe)));
  for ( let kaqKek = tikC2ta(kaq - 0o1); kaqKek <= tikC2ta(kaq + vek2feKaq + 0o1); kaqKek++ )
    for ( let sefiniKek = tikC2ta(sefini - 0o1); sefiniKek <= tikC2ta(sefini + vek2feSefini + 0o1); sefiniKek++ ) k2reiC2ta(kaqKek * vek2fe + sefiniKek);
}

// ⟪ ſɭɜ ſɭ,w ʌ ſɭᴜ ſ̀ȷɔ j͐ʃ ʌ ֭ſɭэ ſɭэ 📃 ⟫

const tsekeKozuC2ta = ( sefini: number, kaq: number ): boolean => {
  const { vek2fe, hac2taSaxe } = kozuVop2!;
  return [ 0o0, 0o1, 0o2, 0o3 ].every(kek => {
    const sefiniC2ta = Math.floor(( sefini - ( kek & 0o1 ) ) / c2taVek2fe), kaqC2ta = Math.floor(( kaq - ( kek >> 0o1 ) ) / c2taVek2fe);
    return sefiniC2ta >= 0o0 && kaqC2ta >= 0o0 && sefiniC2ta < vek2fe && kaqC2ta < vek2fe && hac2taSaxe[kaqC2ta * vek2fe + sefiniC2ta] >= 0o0;
  });
};

/* ſᶘᴜʞ j͐ʃ ʌ ſɭᴜ ſ̀ȷɔ ʌ ſɭɜ ſɭ,w
@returns ſɭɜ ſɭ,w ʌ j͑ʃ'ᴜ j͑ʃᴜ ſɭᴜ */
export function tsafKozu( raqa: number, kaq: number, ksaka: KozuKsaka | null, tikKozuVem2: ( raqa: number, kaq: number ) => number ): boolean {
  if ( !kozuVop2 ) return false;
  const [ sost2Sefini, sost2Kaq ] = tikC2taRaqa(raqa, kaq), k2ne = ksaka ? 0o1 : -0o1, ksakaK2fe = ksaka ? HAKSAKA.indexOf(ksaka) + 0o1 : 0o0;
  const siraq = Math.ceil(TSAFKA5IK / c2taVepat6) + TSAFPUKAZ, vek2fe = siraq * 0o2 + 0o1, vem2 = vek2fe * vek2fe;
  const saxeSefini = Math.round(sost2Sefini) - siraq, saxeKaq = Math.round(sost2Kaq) - siraq;
  const hakozunuL6da = new Float32Array(vem2), havasaka = new Float32Array(vem2), haxaqadiVasaka = new Float32Array(vem2), hakozuVem2 = new Float32Array(vem2);
  const hakozunuKoto = new Float32Array(vem2), hahagaKoto = new Float32Array(vem2);

  let tsafVem2 = 0o0, saxeVem2 = 0o0;
  for ( let kek = 0o0; kek < vem2; kek++ ) {
    const sefini = saxeSefini + kek % vek2fe, kaqKek = saxeKaq + Math.floor(kek / vek2fe), [ kekRaqa, kekKaq ] = tikRaqaC2ta(sefini, kaqKek);
    const xaqadi = haxaqadiVasaka[kek] = havasaka[kek] = tikC2taVasaka(sefini, kaqKek);
    hakozunuL6da[kek] = tikKozuL6da(kekRaqa, kekKaq) - xaqadi;
    const kozuVem2 = hakozuVem2[kek] = tsekeKozuC2ta(sefini, kaqKek) ? tikKozuVem2(kekRaqa, kekKaq) : 0o0;
    hakozunuKoto[kek] = tikTsasaQoxa(kekRaqa, kekKaq).k6liq > 0o0 ? Math.max(-KOZUKOTO, Math.min(xaqadi, tikKozuTsasa(kekRaqa, kekKaq) + TSASAL6DA - hakozunuL6da[kek])) : -KOZUKOTO;
    hahagaKoto[kek] = HAGAKOTO * c2taVepat6 * ( 0o5/0o10 + k2w2k(kekRaqa / 0o44, kekKaq / 0o44) * 0o6/0o10 );
    const h6kuni = Math.hypot(sefini - sost2Sefini, kaqKek - sost2Kaq) * c2taVepat6;
    if ( h6kuni >= TSAFKA5IK ) continue;
    const tsafL6da = ( 0o1 + Math.cos(Math.PI * h6kuni / TSAFKA5IK) ) / 0o2 * TSAFL6DA * ( 0o7/0o10 + k2w2k(kekRaqa / 0o30, kekKaq / 0o30) * 0o1/0o4 );
    havasaka[kek] = Math.max(hakozunuKoto[kek], Math.min(KOZUKOTO, xaqadi + tsafL6da * k2ne * kozuVem2));
    tsafVem2 += Math.abs(havasaka[kek] - xaqadi);
    saxeVem2 += tsafL6da;
  }
  if ( tsafVem2 < saxeVem2 / 0o4 ) return false;

  // ⟨ ֭ſɭᴜ ſ͔ɭᴜ ʌ ſɭɜ ſɭ,w 📃 ⟩
  for ( let hagaK2fe = 0o0; hagaK2fe < HAGAVEK2FE; hagaK2fe++ ) for ( let kek = 0o0; kek < vem2; kek++ ) for ( const k6ne of [ 0o1, vek2fe, vek2fe + 0o1, vek2fe - 0o1 ] ) {
    const tsiike = kek + k6ne, sefini = kek % vek2fe, sefiniTsiike = tsiike % vek2fe;
    if ( tsiike >= vem2 || Math.abs(sefini - sefiniTsiike) > 0o1 || Math.min(sefini, sefiniTsiike) < 0o1 || Math.max(sefini, sefiniTsiike) >= vek2fe - 0o1 || kek < vek2fe || tsiike >= vem2 - vek2fe ) continue;
    if ( hakozuVem2[kek] < 0o1/0o2 || hakozuVem2[tsiike] < 0o1/0o2 || havasaka[kek] === havasaka[tsiike] ) continue;
    const kozunuPsaz = hakozunuL6da[kek] - hakozunuL6da[tsiike], psaz = kozunuPsaz + havasaka[kek] - havasaka[tsiike];
    const hagaL6da = Math.max(hahagaKoto[kek] * ( k6ne === 0o1 || k6ne === vek2fe ? 0o1 : Math.SQRT2 ), Math.abs(kozunuPsaz));
    if ( Math.abs(psaz) <= hagaL6da ) continue;
    const teru = ( Math.abs(psaz) - hagaL6da ) / 0o4 * Math.sign(psaz);
    if ( havasaka[kek] - teru < hakozunuKoto[kek] || havasaka[tsiike] + teru < hakozunuKoto[tsiike] ) continue;
    havasaka[kek] -= teru;
    havasaka[tsiike] += teru;
  }

  for ( let kek = 0o0; kek < vem2; kek++ ) {
    if ( Math.abs(havasaka[kek] - haxaqadiVasaka[kek]) < 0o1/0o20 ) continue;
    const sefini = saxeSefini + kek % vek2fe, kaqKek = saxeKaq + Math.floor(kek / vek2fe), vasaka = Math.abs(havasaka[kek]) < 0o1/0o4 ? 0o0 : havasaka[kek];
    const kekKsaka = vasaka <= 0o0 ? 0o0 : havasaka[kek] > haxaqadiVasaka[kek] && ksakaK2fe > 0o0 ? ksakaK2fe : tikC2taKsaka(sefini, kaqKek);
    k2reiC2taVasaka(sefini, kaqKek, vasaka, kekKsaka);
  }
  k2reiHac2ta(saxeSefini, saxeKaq, vek2fe - 0o1);
  tlak2Hasoza();
  return true;
}

// ⟪ j͑ʃ'ɔ ſ̀ȷᴜȝ ʌ ſɭɜ ſɭ,w 📃 ⟫

export { tikHakozuVop2 };

export function vefalKozu( hakozuVop2: KozuVasakaVop2[] ): void {
  if ( !kozuVop2 || hakozuVop2.length === 0o0 ) return;
  const hac2ta = new Set<number>(), { vek2fe } = kozuVop2;
  for ( const [ sefini, kaq ] of vefalKozuVop2(hakozuVop2) ) {
    for ( let kek = 0o0; kek < 0o11 * 0o11; kek++ ) {
      const sefiniC2ta = Math.floor(( sefini + ( kek % 0o11 ) * 0o2 + ( kek % 0o11 === 0o0 ? -0o1 : 0o0 ) ) / c2taVek2fe), kaqC2ta = Math.floor(( kaq + Math.floor(kek / 0o11) * 0o2 + ( kek < 0o11 ? -0o1 : 0o0 ) ) / c2taVek2fe);
      if ( sefiniC2ta >= 0o0 && kaqC2ta >= 0o0 && sefiniC2ta < vek2fe && kaqC2ta < vek2fe ) hac2ta.add(kaqC2ta * vek2fe + sefiniC2ta);
    }
  }
  for ( const c2ta of hac2ta ) if ( tsekeC2taVasaka(c2ta) ) k2reiC2ta(c2ta);
  tlak2Hasoza();
}

const tsekeC2taVasaka = ( c2ta: number ): boolean => {
  const sefini = c2ta % kozuVop2!.vek2fe * c2taVek2fe, kaq = Math.floor(c2ta / kozuVop2!.vek2fe) * c2taVek2fe, k2pa = c2taVek2fe + 0o3;
  for ( let kek = 0o0; kek < k2pa * k2pa; kek++ ) if ( tikC2taVasaka(sefini - 0o1 + kek % k2pa, kaq - 0o1 + Math.floor(kek / k2pa)) !== 0o0 ) return true;
  return false;
};
