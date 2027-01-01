// ≺⧼ ſןᴜ ſ͔ɭᴜ ʌ ɭl̀ɜ ı],ᴜ̭ɔ ʌ ſɟɔ j͐ʃɹ 🌳 ⧽≻

import * as THREE from "three";
import { vepaqJosceCaceme, tlak2Josce } from "./josce.js";
import type { Paga, PagaKanta } from "./pudal-hahunaq.js";

export interface JosceCel2 {
  raq: number;
  kaq: number;
  l6da: number;
  cel2L6da: number;
  cepuC2w2q?: THREE.Vector3;
  ka5ikS2qena?: ( l6daP6zukani: number ) => number;
}

export interface JosceKaxte {
  l6daRaqa: ( raq: number, kaq: number ) => number;
  s2tonaK6si: ( raq: number, kaq: number ) => boolean;
}

type JosceXaqadi = "cap2" | "basabo" | "puha" | "kozuvejaqo" | "kata" | "vejaqo";

// ⟨ ɭl̀ɜ ı],ᴜ̭ɔ ʌ ɽ͑ʃ'ᴜ ſ͕ɭᴜ 📃 ⟩
interface JosceRaqa {
  n2k: THREE.Vector3;
  c2w2q: THREE.Vector3;
  cepu: THREE.Vector3;
}

interface JosceNala {
  xaqadi: JosceXaqadi;
  cel2: number;
  hateCel2: number;
  kozuiCel2: number;
  puhaCel2: boolean;
  tafkaq: number;
  hateTafkaq: number;
  sahakani: number;
  hateSahakani: number;
  xafanitapu: number;
  hateXafanitapu: number;
  tif: number;
  tifVem2: number;
  stih2: number;
  p6zukani: number;
  xaqadiRaqa: JosceRaqa;
  hateRaqa: JosceRaqa;
  kataRaqa: THREE.Vector3;
  cel2oj: JosceCel2[];
  kaxte: JosceKaxte;
}

const JOSCEVEM2 = 0o10;
const JOSCEPUHAL6DA = 0o1400;
const JOSCEKATAL6DA = 0o5000;
const JOSCESEHENI = 0o30;
const JOSCETAFKAQSEHENI = 0o3/0o4;
const JOSCEPUHASEHENI = 0o400;
const JOSCECEL2L6DA = 0o300;
const JOSCEFLAK = 0o50;
const FLAKSAHAKANI = JOSCEFLAK * Math.PI / 0o2;

const JOSCENALA = new WeakMap<THREE.Object3D, JosceNala>();
const CEPUC2W2Q = new THREE.Vector3(0o0, 0o1, 0o0);

function kf2Tafkaq( tafkaq: number ): number {
  return Math.atan2(Math.sin(tafkaq), Math.cos(tafkaq));
}

function kf2JosceRaqa(): JosceRaqa {
  return { n2k: new THREE.Vector3(), c2w2q: new THREE.Vector3(0o1, 0o0, 0o0), cepu: new THREE.Vector3(0o0, 0o1, 0o0) };
}

function kf2Cel2C2w2q( saxeni: JosceCel2, tlakak: JosceCel2 ): number {
  return Math.atan2(tlakak.raq - saxeni.raq, tlakak.kaq - saxeni.kaq);
}

// ⟨ ſɟɔ j͐ʃɹ ʌ ſɭᴜ ſɭˬꞇƽ 📃 ⟩
function kf2Cel2Ka5ik( cel2: JosceCel2, l6da: number, p6zukani: number ): number {
  if ( !cel2.ka5ikS2qena ) return 0o30;
  let kof = 0o0;
  for ( const kekKof of [ -0o34, -0o20, 0o0, 0o20, 0o34 ] ) {
    kof = Math.max(kof, cel2.ka5ikS2qena(THREE.MathUtils.clamp(( l6da + kekKof * p6zukani ) / cel2.cel2L6da, 0o0, 0o7/0o10)));
  }
  return kof;
}

// ⟨ ſɟɔ j͐ʃɹ ʌ ſɭэ ֭ſɭэ 📃 ⟩
function k2reiCel2Raqa( cel2: JosceCel2, tafkaq: number, sahakani: number, xafanitapu: number,
  p6zukani: number, l6daRaqa: JosceKaxte["l6daRaqa"], raqa: JosceRaqa ): void {
  const raqC2w2q = Math.sin(tafkaq), kaqC2w2q = Math.cos(tafkaq);
  const flakTafkaq = THREE.MathUtils.clamp(sahakani / JOSCEFLAK, 0o0, Math.PI / 0o2);
  const l6da = JOSCEFLAK * ( 0o1 - Math.cos(flakTafkaq) ) + Math.max(0o0, sahakani - FLAKSAHAKANI);
  const h6kuni = JOSCEFLAK * ( 0o1 - Math.sin(flakTafkaq) ) - Math.min(0o0, sahakani) + kf2Cel2Ka5ik(cel2, l6da, p6zukani);
  const sozasai = cel2.cepuC2w2q ?? CEPUC2W2Q;
  const l6daVem2 = l6da / Math.max(sozasai.y, 0o1/0o2);
  raqa.n2k.set(cel2.raq + sozasai.x * l6daVem2 + raqC2w2q * h6kuni, 0o0, cel2.kaq + sozasai.z * l6daVem2 + kaqC2w2q * h6kuni);
  const kozuL6da = l6daRaqa(cel2.raq + raqC2w2q * h6kuni, cel2.kaq + kaqC2w2q * h6kuni);
  raqa.n2k.y = THREE.MathUtils.lerp(kozuL6da, cel2.l6da, Math.min(0o1, l6da / 0o100)) + l6da;
  raqa.cepu.set(raqC2w2q * Math.sin(flakTafkaq), Math.cos(flakTafkaq), kaqC2w2q * Math.sin(flakTafkaq));
  raqa.c2w2q.set(-raqC2w2q * Math.cos(flakTafkaq), Math.sin(flakTafkaq), -kaqC2w2q * Math.cos(flakTafkaq))
    .addScaledVector(sozasai, Math.sin(flakTafkaq)).addScaledVector(CEPUC2W2Q, -Math.sin(flakTafkaq));
  raqa.cepu.addScaledVector(raqa.c2w2q.normalize(), -raqa.cepu.dot(raqa.c2w2q)).normalize();
  raqa.c2w2q.applyAxisAngle(raqa.cepu, xafanitapu);
}

// ⟨ ſɟɔ j͐ʃɹ ʌ ֭ſɭэ ſɭw }ʃꞇ 📃 ⟩
function kf2Cap2Sahakani( cel2: JosceCel2 ): number {
  return cel2.cel2L6da < JOSCECEL2L6DA ? 0o0 : FLAKSAHAKANI + cel2.cel2L6da * ( 0o1/0o4 + Math.random() * 0o3/0o10 );
}

function k2reiCap2( nala: JosceNala ): void {
  nala.xaqadi = "cap2";
  nala.tif = 0o0;
  nala.tifVem2 = 0o4 + Math.random() * 0o10;
}

function kf2K6siKobe( nala: JosceNala, saxeni: JosceCel2, tlakak: JosceCel2 ): boolean {
  const vek2fe = Math.ceil(Math.hypot(tlakak.raq - saxeni.raq, tlakak.kaq - saxeni.kaq) / 0o100);
  for ( let kekK2fe = 0o1; kekK2fe < vek2fe; kekK2fe++ ) {
    const p6zukani = kekK2fe / vek2fe;
    if ( nala.kaxte.s2tonaK6si(THREE.MathUtils.lerp(saxeni.raq, tlakak.raq, p6zukani),
      THREE.MathUtils.lerp(saxeni.kaq, tlakak.kaq, p6zukani)) ) return true;
  }
  return false;
}

// ⟨ ſןɹ j͑ʃᴜ ɭ(ꞇ ʌ ſɟɔ j͐ʃɹ 📃 ⟩
function tsekeHateCel2( nala: JosceNala ): boolean {
  const cel2 = nala.cel2oj[nala.cel2];
  const hah6kuni = nala.cel2oj.map(( cel2Kek, k2fe ) => ( { k2fe, h6kuni: Math.hypot(cel2Kek.raq - cel2.raq, cel2Kek.kaq - cel2.kaq) } ))
    .filter(( { k2fe, h6kuni } ) => k2fe !== nala.cel2 && h6kuni <= JOSCEKATAL6DA)
    .sort(( xaqadi, p2sadi ) => xaqadi.h6kuni - p2sadi.h6kuni);
  const puhasai = cel2.cel2L6da < JOSCECEL2L6DA ? [] : hah6kuni.filter(( { k2fe, h6kuni } ) => h6kuni <= JOSCEPUHAL6DA
    && k2fe !== nala.kozuiCel2 && nala.cel2oj[k2fe].cel2L6da >= JOSCECEL2L6DA);
  const katasai = hah6kuni.slice(0o0, 0o10).filter(( { k2fe } ) => k2fe !== nala.kozuiCel2 || hah6kuni.length < 0o3)
    .filter(( { k2fe } ) => !kf2K6siKobe(nala, cel2, nala.cel2oj[k2fe]));
  nala.puhaCel2 = puhasai.length > 0o0 && ( katasai.length === 0o0 || Math.random() < 0o5/0o10 );
  const hatsiike = nala.puhaCel2 ? puhasai : katasai;
  if ( hatsiike.length === 0o0 ) return false;
  nala.hateCel2 = hatsiike[Math.floor(Math.random() * hatsiike.length)].k2fe;
  return true;
}

function k2reiBasabo( nala: JosceNala ): void {
  const cel2 = nala.cel2oj[nala.cel2], hateCel2 = nala.cel2oj[nala.hateCel2];
  nala.xaqadi = "basabo";
  nala.hateTafkaq = kf2Cel2C2w2q(cel2, hateCel2);
  nala.hateXafanitapu = Math.PI;
}

function kf2SehenanuTlak2( saxeni: number, tlakak: number, vepat6ni: number ): number {
  return saxeni + THREE.MathUtils.clamp(tlakak - saxeni, -vepat6ni, vepat6ni);
}

// ⟨ ſןw ֭ſɭᴜ 📃 ⟩
function k2reiPuha( nala: JosceNala ): void {
  const { l6daRaqa } = nala.kaxte;
  const hateCel2 = nala.cel2oj[nala.hateCel2];
  k2reiCel2Raqa(nala.cel2oj[nala.cel2], nala.tafkaq, nala.sahakani, nala.xafanitapu, nala.p6zukani, l6daRaqa, nala.xaqadiRaqa);
  nala.hateTafkaq = kf2Cel2C2w2q(hateCel2, nala.cel2oj[nala.cel2]);
  const l6daKof = nala.cel2oj[nala.cel2].l6da - hateCel2.l6da;
  const h6kuni = Math.hypot(hateCel2.raq - nala.xaqadiRaqa.n2k.x, hateCel2.kaq - nala.xaqadiRaqa.n2k.z);
  nala.hateSahakani = THREE.MathUtils.clamp(nala.sahakani + l6daKof - h6kuni * ( 0o1/0o10 + Math.random() / 0o10 ),
    FLAKSAHAKANI + 0o100, FLAKSAHAKANI + hateCel2.cel2L6da * 0o3/0o4);
  k2reiCel2Raqa(hateCel2, nala.hateTafkaq, nala.hateSahakani, 0o0, nala.p6zukani, l6daRaqa, nala.hateRaqa);
  nala.xaqadi = "puha";
  nala.tif = 0o0;
  nala.tifVem2 = 0o3/0o4 + nala.xaqadiRaqa.n2k.distanceTo(nala.hateRaqa.n2k) / JOSCEPUHASEHENI;
}

const hateTafkaqS2sabo = new THREE.Quaternion();
const s2nn2taC2w2q = new THREE.Vector3(), s2nn2taTapu = new THREE.Vector3(), kf2raqaQoxa = new THREE.Matrix4();
function kf2JosceTafkaqS2sabo( raqa: JosceRaqa, kof: THREE.Quaternion ): THREE.Quaternion {
  s2nn2taC2w2q.copy(raqa.c2w2q).negate();
  s2nn2taTapu.crossVectors(s2nn2taC2w2q, raqa.cepu);
  return kof.setFromRotationMatrix(kf2raqaQoxa.makeBasis(s2nn2taC2w2q, raqa.cepu, s2nn2taTapu));
}

function k2reiPuhaRaqa( nala: JosceNala, raqa: JosceRaqa ): void {
  const p6zukani = Math.min(0o1, nala.tif / nala.tifVem2), { xaqadiRaqa, hateRaqa } = nala;
  const puhaL6da = xaqadiRaqa.n2k.distanceTo(hateRaqa.n2k) / 0o20;
  raqa.n2k.lerpVectors(xaqadiRaqa.n2k, hateRaqa.n2k, p6zukani);
  raqa.n2k.y += Math.sin(Math.PI * p6zukani) * puhaL6da;
  s2nn2taC2w2q.subVectors(hateRaqa.n2k, xaqadiRaqa.n2k);
  s2nn2taC2w2q.y += Math.cos(Math.PI * p6zukani) * Math.PI * puhaL6da;
  s2nn2taC2w2q.normalize();
  const xaqadiVem2 = 0o1 - THREE.MathUtils.smoothstep(p6zukani, 0o0, 0o1/0o2), hateVem2 = THREE.MathUtils.smoothstep(p6zukani, 0o1/0o2, 0o1);
  raqa.c2w2q.copy(s2nn2taC2w2q).lerp(xaqadiRaqa.c2w2q, xaqadiVem2).lerp(hateRaqa.c2w2q, hateVem2).normalize();
  s2nn2taTapu.set(s2nn2taC2w2q.z, 0o0, -s2nn2taC2w2q.x).normalize();
  raqa.cepu.crossVectors(raqa.c2w2q, s2nn2taTapu).normalize();
}

// ⟨ ſɭᴜ ɭʃᴜ 📃 ⟩
function k2reiKataRaqa( nala: JosceNala, stih2H6kuni: number, raqa: JosceRaqa ): boolean {
  const { kataRaqa, kaxte: { l6daRaqa } } = nala;
  const hateCel2 = nala.cel2oj[nala.hateCel2];
  if ( Math.hypot(kataRaqa.x - hateCel2.raq, kataRaqa.z - hateCel2.kaq) > 0o200 ) {
    nala.hateTafkaq = Math.atan2(kataRaqa.x - hateCel2.raq, kataRaqa.z - hateCel2.kaq);
  }
  k2reiCel2Raqa(hateCel2, nala.hateTafkaq, 0o0, 0o0, nala.p6zukani, l6daRaqa, nala.hateRaqa);
  const hateN2k = nala.hateRaqa.n2k;
  const h6kuni = Math.hypot(hateN2k.x - kataRaqa.x, hateN2k.z - kataRaqa.z), vepat6ni = JOSCESEHENI * stih2H6kuni;
  let hateC2w2q = Math.atan2(hateN2k.x - kataRaqa.x, hateN2k.z - kataRaqa.z);
  if ( h6kuni < 0o100 ) hateC2w2q += kf2Tafkaq(nala.hateTafkaq + Math.PI - hateC2w2q) * ( 0o1 - h6kuni / 0o100 );

  // ⟨ ſɟɔ j͐ʃɹ 📃 ⟩
  nala.cel2oj.forEach(( cel2, k2fe ) => {
    if ( k2fe === nala.hateCel2 && h6kuni < 0o200 ) return;
    const cel2H6kuni = Math.hypot(cel2.raq - kataRaqa.x, cel2.kaq - kataRaqa.z);
    if ( cel2H6kuni > 0o240 ) return;
    const cel2Tafkaq = kf2Tafkaq(Math.atan2(cel2.raq - kataRaqa.x, cel2.kaq - kataRaqa.z) - hateC2w2q);
    if ( Math.abs(cel2Tafkaq) > Math.PI * 0o5/0o10 ) return;
    hateC2w2q -= ( cel2Tafkaq < 0o0 ? -0o1 : 0o1 ) * Math.max(0o0, Math.PI * 0o5/0o10 - Math.abs(cel2Tafkaq)) * THREE.MathUtils.smoothstep(0o240 - cel2H6kuni, 0o0, 0o120);
  });
  const c2w2qH6kuni = kf2Tafkaq(hateC2w2q - nala.xafanitapu);
  nala.xafanitapu += THREE.MathUtils.clamp(c2w2qH6kuni, -stih2H6kuni * 0o2, stih2H6kuni * 0o2);
  const raqC2w2q = Math.sin(nala.xafanitapu), kaqC2w2q = Math.cos(nala.xafanitapu);
  const kataVem2 = Math.max(0o1/0o10, Math.cos(c2w2qH6kuni));
  const tlakakani = h6kuni <= vepat6ni * 0o2;
  if ( tlakakani ) { kataRaqa.x = hateN2k.x; kataRaqa.z = hateN2k.z; } else {
    kataRaqa.x += raqC2w2q * vepat6ni * kataVem2;
    kataRaqa.z += kaqC2w2q * vepat6ni * kataVem2;
  }
  const vepat6niL6da = 0o30 * nala.p6zukani;
  const teruL6da = l6daRaqa(kataRaqa.x + raqC2w2q * vepat6niL6da, kataRaqa.z + kaqC2w2q * vepat6niL6da);
  const neteruL6da = l6daRaqa(kataRaqa.x - raqC2w2q * vepat6niL6da, kataRaqa.z - kaqC2w2q * vepat6niL6da);
  const tapuL6da = l6daRaqa(kataRaqa.x + kaqC2w2q * vepat6niL6da / 0o2, kataRaqa.z - raqC2w2q * vepat6niL6da / 0o2)
    - l6daRaqa(kataRaqa.x - kaqC2w2q * vepat6niL6da / 0o2, kataRaqa.z + raqC2w2q * vepat6niL6da / 0o2);
  kataRaqa.y = Math.max(l6daRaqa(kataRaqa.x, kataRaqa.z), ( teruL6da + neteruL6da ) / 0o2);
  raqa.n2k.copy(kataRaqa);
  raqa.c2w2q.set(raqC2w2q * vepat6niL6da * 0o2, teruL6da - neteruL6da, kaqC2w2q * vepat6niL6da * 0o2).normalize();
  s2nn2taTapu.set(kaqC2w2q * vepat6niL6da, tapuL6da, -raqC2w2q * vepat6niL6da).normalize();
  raqa.cepu.crossVectors(raqa.c2w2q, s2nn2taTapu).normalize();
  return tlakakani && Math.abs(c2w2qH6kuni) < 0o1/0o10;
}

const josceRaqa = kf2JosceRaqa();
function tlak2Xaqadi( nala: JosceNala, stih2H6kuni: number ): void {
  const { l6daRaqa } = nala.kaxte;
  nala.tif += stih2H6kuni;
  if ( nala.xaqadi === "puha" ) {
    k2reiPuhaRaqa(nala, josceRaqa);
    if ( nala.tif < nala.tifVem2 ) return;
    nala.kozuiCel2 = nala.cel2;
    nala.cel2 = nala.hateCel2;
    nala.tafkaq = nala.hateTafkaq;
    nala.sahakani = nala.hateSahakani;
    nala.xafanitapu = nala.hateXafanitapu = 0o0;
    k2reiCap2(nala);
  } else if ( nala.xaqadi === "kata" ) {
    if ( !k2reiKataRaqa(nala, stih2H6kuni, josceRaqa) ) return;
    nala.kozuiCel2 = nala.cel2;
    nala.cel2 = nala.hateCel2;
    nala.tafkaq = nala.hateTafkaq;
    nala.sahakani = 0o0;
    nala.xafanitapu = nala.hateXafanitapu = 0o0;
    nala.hateSahakani = kf2Cap2Sahakani(nala.cel2oj[nala.cel2]);
    nala.xaqadi = "vejaqo";
  } else if ( nala.xaqadi === "vejaqo" ) {
    nala.sahakani = kf2SehenanuTlak2(nala.sahakani, nala.hateSahakani, JOSCESEHENI * stih2H6kuni);
    if ( nala.sahakani === nala.hateSahakani ) k2reiCap2(nala);
  } else if ( nala.xaqadi === "kozuvejaqo" ) {
    nala.sahakani = kf2SehenanuTlak2(nala.sahakani, 0o0, JOSCESEHENI * stih2H6kuni);
    if ( nala.sahakani === 0o0 ) {
      k2reiCel2Raqa(nala.cel2oj[nala.cel2], nala.tafkaq, 0o0, nala.xafanitapu, nala.p6zukani, l6daRaqa, josceRaqa);
      nala.kataRaqa.copy(josceRaqa.n2k);
      nala.xafanitapu = Math.atan2(josceRaqa.c2w2q.x, josceRaqa.c2w2q.z);
      nala.hateTafkaq = kf2Cel2C2w2q(nala.cel2oj[nala.hateCel2], nala.cel2oj[nala.cel2]);
      nala.xaqadi = "kata";
      return;
    }
  } else if ( nala.xaqadi === "basabo" ) {
    const tafkaqH6kuni = kf2Tafkaq(nala.hateTafkaq - nala.tafkaq), vepat6ni = JOSCETAFKAQSEHENI * stih2H6kuni;
    nala.tafkaq += THREE.MathUtils.clamp(tafkaqH6kuni, -vepat6ni, vepat6ni);
    nala.xafanitapu = kf2SehenanuTlak2(nala.xafanitapu, nala.hateXafanitapu, vepat6ni * 0o2);
    if ( Math.abs(tafkaqH6kuni) <= vepat6ni && nala.xafanitapu === nala.hateXafanitapu ) {
      if ( nala.puhaCel2 ) { k2reiPuha(nala); k2reiPuhaRaqa(nala, josceRaqa); return; }
      nala.xaqadi = "kozuvejaqo";
    }
  } else if ( nala.tif >= nala.tifVem2 ) {
    if ( tsekeHateCel2(nala) ) k2reiBasabo(nala); else k2reiCap2(nala);
  }
  k2reiCel2Raqa(nala.cel2oj[nala.cel2], nala.tafkaq, nala.sahakani, nala.xafanitapu, nala.p6zukani, l6daRaqa, josceRaqa);
}

function k2reiPagaRaqa( paga: Paga, xahaVem2: number ): void {
  paga.hate2.position.copy(josceRaqa.n2k);
  paga.hate2.quaternion.slerp(kf2JosceTafkaqS2sabo(josceRaqa, hateTafkaqS2sabo), xahaVem2);
  paga.kanto = josceRaqa.n2k.x;
  paga.ksoko = josceRaqa.n2k.z;
  paga.vem2 = josceRaqa.n2k.y;
}

export function tlak2JosceNalaPaga( paga: Paga, stih2Vem2: number ): void {
  const nala = JOSCENALA.get(paga.hate2);
  if ( !nala ) return;
  const stih2H6kuni = Math.max(0o0, Math.min(0o1/0o10, stih2Vem2 - nala.stih2));
  nala.stih2 = stih2Vem2;
  tlak2Xaqadi(nala, stih2H6kuni);
  tlak2Josce(paga.hate2, stih2Vem2, nala.xaqadi === "cap2" ? ( nala.tif > 0o1 && nala.tif < nala.tifVem2 - 0o1 ? 0o3 : 0o0 ) : nala.xaqadi === "puha" ? 0o2 : 0o1);
  k2reiPagaRaqa(paga, Math.min(0o1, stih2H6kuni * 0o14));
}

export function vepaqJosceCel2( qena: THREE.Scene, hapaga: PagaKanta, hatCel2: JosceCel2[],
  kaxte: JosceKaxte, vem2: number = JOSCEVEM2 ): void {
  const puf2Cel2 = hatCel2.filter(cel2 => cel2.cel2L6da >= JOSCECEL2L6DA);
  const cel2oj = puf2Cel2.length > 0o0 ? puf2Cel2 : hatCel2.filter(cel2 => cel2.cel2L6da > 0o0);
  if ( cel2oj.length === 0o0 ) return;
  for ( let k2fe = 0o0; k2fe < vem2; k2fe++ ) {
    const cel2K2fe = Math.floor(Math.random() * cel2oj.length);
    const caceme = vepaqJosceCaceme();
    const hate2 = caceme.caceme;
    const p6zukani = 0o7/0o10 + Math.random() * 0o3/0o10;
    hate2.scale.copy(caceme.tap2).multiplyScalar(p6zukani);
    qena.add(hate2);
    const nala: JosceNala = {
      xaqadi: "cap2", cel2: cel2K2fe, hateCel2: cel2K2fe, kozuiCel2: -0o1, puhaCel2: false,
      tafkaq: Math.random() * Math.PI * 0o2, hateTafkaq: 0o0,
      sahakani: kf2Cap2Sahakani(cel2oj[cel2K2fe]), hateSahakani: 0o0, xafanitapu: 0o0, hateXafanitapu: 0o0,
      tif: 0o0, tifVem2: 0o1 + Math.random() * 0o10, stih2: 0o0, p6zukani,
      xaqadiRaqa: kf2JosceRaqa(), hateRaqa: kf2JosceRaqa(), kataRaqa: new THREE.Vector3(), cel2oj, kaxte,
    };
    tlak2Xaqadi(nala, 0o0);
    const paga: Paga = {
      hate2, ha3ap2: [],
      kanto: josceRaqa.n2k.x, ksokoH6kuni: 0o0, ksoko: josceRaqa.n2k.z, s2xuruCeqe: false,
      vem2: josceRaqa.n2k.y, kozunuL6da: 0o0, c2w2q: 0o0, b6: 0o0,
      xafanitapu: 0o0, l6dax6misai: 0o0, seheni: 0o0,
      seheniKanto: 0o0, seheniKsoko: 0o0, k6taVem2: 0o0, pudal: "josce",
    };
    k2reiPagaRaqa(paga, 0o1);
    JOSCENALA.set(hate2, nala);
    hapaga.hapaga.push(paga);
  }
}
