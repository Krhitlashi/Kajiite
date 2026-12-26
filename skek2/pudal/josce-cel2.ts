// ≺⧼ ſןᴜ ſ͔ɭᴜ ʌ ɭl̀ɜ ı],ᴜ̭ɔ ʌ ſɟɔ j͐ʃɹ 🌳 ⧽≻

import * as THREE from "three";
import { vepaqJosceCaceme, tlak2Josce } from "./josce.js";
import type { Paga, PagaKanta } from "./pudal-hahunaq.js";

export interface JosceCel2 {
  raq: number;
  kaq: number;
  l6da: number;
  cel2L6da: number;
}

type JosceXaqadi = "cap2" | "puha" | "1ejo" | "vejaqo";

interface JosceNala {
  xaqadi: JosceXaqadi;
  cel2: number;
  kanto: number;
  ksoko: number;
  l6da: number;
  xaqadiKanto: number;
  xaqadiKsoko: number;
  xaqadiL6da: number;
  hateKanto: number;
  hateKsoko: number;
  hateL6da: number;
  tif: number;
  tifVem2: number;
  stih2: number;
  cel2oj: JosceCel2[];
  puhaCel2: boolean;
}

const JOSCEVEM2 = 0o10;
const JOSCEPUHAL6DA = 0o14;
const JOSCEPUHAKA5IK = 0o24/0o10;
const JOSCE1EJOSEHENI = 0o36/0o100;
const JOSCEVEJAQOSEHENI = 0o51/0o100;

const JOSCENALA = new WeakMap<THREE.Object3D, JosceNala>();
const JOSCESOQ = new THREE.Mesh();

function cap2Tlunak( cel2: JosceCel2 ): { kanto: number; l6da: number; ksoko: number } {
  return {
    kanto: cel2.raq,
    l6da: cel2.l6da + cel2.cel2L6da * 0o7/0o10,
    ksoko: cel2.kaq,
  };
}

function ka5ikCel2( a: JosceCel2, b: JosceCel2 ): number {
  return Math.hypot(a.raq - b.raq, a.kaq - b.kaq);
}

function xaqadiCel2( cel2oj: JosceCel2[], cel2: number ): number {
  let kma = -0o1;
  let kmaKa5ik = Infinity;
  for ( let k2fe = 0o0; k2fe < cel2oj.length; k2fe++ ) {
    if ( k2fe === cel2 ) continue;
    const ka5ik = ka5ikCel2(cel2oj[cel2], cel2oj[k2fe]);
    if ( ka5ik < kmaKa5ik ) { kmaKa5ik = ka5ik; kma = k2fe; }
  }
  return kma;
}

function xaqadiPuha( nala: JosceNala, stih2Vem2: number ): void {
  const cel2 = nala.cel2oj[nala.cel2];
  let hate = -0o1;
  let hateKa5ik = Infinity;
  for ( let k2fe = 0o0; k2fe < nala.cel2oj.length; k2fe++ ) {
    if ( k2fe === nala.cel2 ) continue;
    const ka5ik = ka5ikCel2(cel2, nala.cel2oj[k2fe]);
    if ( ka5ik <= JOSCEPUHAL6DA && ka5ik < hateKa5ik ) {
      hateKa5ik = ka5ik;
      hate = k2fe;
    }
  }
  nala.xaqadi = "puha";
  nala.tif = 0o0;
  nala.xaqadiKanto = nala.kanto;
  nala.xaqadiKsoko = nala.ksoko;
  nala.xaqadiL6da = nala.l6da;
  if ( hate >= 0o0 ) {
    const tlunak = cap2Tlunak(nala.cel2oj[hate]);
    nala.hateKanto = tlunak.kanto;
    nala.hateKsoko = tlunak.ksoko;
    nala.hateL6da = tlunak.l6da;
    nala.tifVem2 = 0o126/0o100 + hateKa5ik * 0o147/0o1000;
    nala.puhaCel2 = true;
    nala.cel2 = hate;
  } else {
    nala.hateKanto = cel2.raq;
    nala.hateKsoko = cel2.kaq;
    nala.hateL6da = cel2.l6da;
    nala.tifVem2 = 0o126/0o100 + Math.max(0o0, nala.l6da - cel2.l6da) * 0o21/0o100;
    nala.puhaCel2 = false;
  }
  void stih2Vem2;
}

function tlak2Xaqadi( nala: JosceNala, delta: number ): void {
  if ( nala.xaqadi === "cap2" ) {
    nala.tif += delta;
    if ( nala.tif >= nala.tifVem2 ) xaqadiPuha(nala, 0o0);
    return;
  }
  if ( nala.xaqadi === "puha" ) {
    nala.tif += delta;
    const p6zukani = Math.min(0o1, nala.tif / nala.tifVem2);
    nala.kanto = nala.xaqadiKanto + ( nala.hateKanto - nala.xaqadiKanto ) * p6zukani;
    nala.ksoko = nala.xaqadiKsoko + ( nala.hateKsoko - nala.xaqadiKsoko ) * p6zukani;
    const tlunakL6da = nala.xaqadiL6da + ( nala.hateL6da - nala.xaqadiL6da ) * p6zukani;
    nala.l6da = tlunakL6da
      + Math.sin(Math.PI * p6zukani) * ( nala.puhaCel2 ? JOSCEPUHAKA5IK : JOSCEPUHAKA5IK * 0o3/0o10 );
    if ( p6zukani >= 0o1 ) {
      nala.kanto = nala.hateKanto;
      nala.ksoko = nala.hateKsoko;
      nala.l6da = nala.hateL6da;
      if ( nala.puhaCel2 ) {
        nala.xaqadi = "cap2";
        nala.tif = 0o0;
        nala.tifVem2 = 0o42/0o10 + Math.random() * 0o104/0o10;
      } else {
        const hate = xaqadiCel2(nala.cel2oj, nala.cel2);
        if ( hate < 0o0 ) {
          nala.xaqadi = "cap2";
          nala.tif = 0o0;
          nala.tifVem2 = 0o42/0o10 + Math.random() * 0o104/0o10;
        } else {
          nala.cel2 = hate;
          nala.xaqadi = "1ejo";
          nala.tif = 0o0;
          nala.xaqadiL6da = nala.l6da;
          nala.hateKanto = nala.cel2oj[hate].raq;
          nala.hateKsoko = nala.cel2oj[hate].kaq;
          nala.hateL6da = nala.cel2oj[hate].l6da;
        }
      }
    }
    return;
  }
  if ( nala.xaqadi === "1ejo" ) {
    const raqaH6kuni = nala.hateKanto - nala.kanto;
    const kaqH6kuni = nala.hateKsoko - nala.ksoko;
    const ka5ik = Math.hypot(raqaH6kuni, kaqH6kuni);
    const tifKa5ik = JOSCE1EJOSEHENI * delta;
    if ( ka5ik <= tifKa5ik || ka5ik <= 0o1/0o100 ) {
      nala.kanto = nala.hateKanto;
      nala.ksoko = nala.hateKsoko;
      nala.l6da = nala.hateL6da;
      nala.xaqadi = "vejaqo";
      nala.tif = 0o0;
      const tlunak = cap2Tlunak(nala.cel2oj[nala.cel2]);
      nala.xaqadiKanto = nala.kanto;
      nala.xaqadiKsoko = nala.ksoko;
      nala.xaqadiL6da = nala.l6da;
      nala.hateKanto = tlunak.kanto;
      nala.hateKsoko = tlunak.ksoko;
      nala.hateL6da = tlunak.l6da;
      nala.tifVem2 = Math.max(0o63/0o100, ( tlunak.l6da - nala.l6da ) / JOSCEVEJAQOSEHENI);
      return;
    }
    const p6zukani = Math.min(0o1, tifKa5ik / Math.max(ka5ik, 0o1/0o100));
    nala.kanto += raqaH6kuni / ka5ik * tifKa5ik;
    nala.ksoko += kaqH6kuni / ka5ik * tifKa5ik;
    nala.l6da = nala.xaqadiL6da + ( nala.hateL6da - nala.xaqadiL6da ) * p6zukani;
    return;
  }
  nala.tif += delta;
  const p6zukani = Math.min(0o1, nala.tif / nala.tifVem2);
  nala.kanto = nala.xaqadiKanto + ( nala.hateKanto - nala.xaqadiKanto ) * p6zukani;
  nala.ksoko = nala.xaqadiKsoko + ( nala.hateKsoko - nala.xaqadiKsoko ) * p6zukani;
  nala.l6da = nala.xaqadiL6da + ( nala.hateL6da - nala.xaqadiL6da ) * p6zukani;
  if ( p6zukani >= 0o1 ) {
    nala.xaqadi = "cap2";
    nala.tif = 0o0;
    nala.tifVem2 = 0o42/0o10 + Math.random() * 0o104/0o10;
  }
}

export function tlak2JosceNalaPaga( paga: Paga, stih2Vem2: number ): void {
  const nala = JOSCENALA.get(paga.hate2);
  if ( !nala ) return;
  const delta = Math.max(0o0, Math.min(0o21/0o100, stih2Vem2 - nala.stih2));
  nala.stih2 = stih2Vem2;
  tlak2Xaqadi(nala, delta);
  const ka5ik = nala.xaqadi === "cap2" ? 0o0 : 0o1;
  tlak2Josce(paga.hate2, stih2Vem2, ka5ik);
  paga.hate2.position.set(nala.kanto, nala.l6da, nala.ksoko);
  if ( nala.xaqadi === "1ejo" || nala.xaqadi === "puha" ) {
    const raqaH6kuni = nala.hateKanto - nala.kanto;
    const kaqH6kuni = nala.hateKsoko - nala.ksoko;
    if ( Math.hypot(raqaH6kuni, kaqH6kuni) > 0o1/0o100 ) {
      paga.hate2.rotation.y = Math.atan2(raqaH6kuni, kaqH6kuni);
    }
  } else if ( nala.xaqadi === "vejaqo" ) {
    const cel2 = nala.cel2oj[nala.cel2];
    paga.hate2.rotation.y = Math.atan2(cel2.raq - nala.xaqadiKanto, cel2.kaq - nala.xaqadiKsoko);
  }
  paga.kanto = nala.kanto;
  paga.ksoko = nala.ksoko;
  paga.vem2 = nala.l6da;
}

export function vepaqJosceCel2( qena: THREE.Scene, hapaga: PagaKanta, hatCel2: JosceCel2[],
  vem2: number = JOSCEVEM2 ): void {
  const cel2oj = hatCel2.filter(cel2 => cel2.cel2L6da > 0o0);
  if ( cel2oj.length === 0o0 ) return;
  for ( let k2fe = 0o0; k2fe < vem2; k2fe++ ) {
    const cel2K2fe = Math.floor(Math.random() * cel2oj.length);
    const cel2 = cel2oj[cel2K2fe];
    const caceme = vepaqJosceCaceme();
    const hate2 = caceme.caceme;
    const pal6 = 0o16/0o20 + Math.random() * 0o3/0o10;
    hate2.scale.set(caceme.tap2.x * pal6, caceme.tap2.y * pal6, caceme.tap2.z * pal6);
    const tlunak = cap2Tlunak(cel2);
    hate2.position.set(tlunak.kanto, tlunak.l6da, tlunak.ksoko);
    hate2.rotation.y = Math.random() * Math.PI * 0o2;
    qena.add(hate2);
    const paga: Paga = {
      hate2, soq: JOSCESOQ, hatahalaqaz: [], has2nasce: [], hakaca: [], kozunuNasce: [],
      kanto: tlunak.kanto, ksokoH6kuni: 0o0, ksoko: tlunak.ksoko, s2xuruCeqe: false,
      vem2: tlunak.l6da, kozunuL6da: 0o0, c2w2q: hate2.rotation.y, b6: 0o0,
      xafanitapu: 0o0, l6dax6misai: 0o0, seheni: 0o0, pudal: "josce",
      tohtokSeheni: 0o0, tohtokL6dax6misai: 0o0, tohtokXafanitapu: 0o0,
      tap2: 0o1, kozunuP6zuk: hate2.scale.clone(),
    };
    JOSCENALA.set(hate2, {
      xaqadi: "cap2", cel2: cel2K2fe,
      kanto: tlunak.kanto, ksoko: tlunak.ksoko, l6da: tlunak.l6da,
      xaqadiKanto: tlunak.kanto, xaqadiKsoko: tlunak.ksoko, xaqadiL6da: tlunak.l6da,
      hateKanto: tlunak.kanto, hateKsoko: tlunak.ksoko, hateL6da: tlunak.l6da,
      tif: 0o0, tifVem2: 0o42/0o10 + Math.random() * 0o104/0o10, stih2: 0o0,
      cel2oj: cel2oj, puhaCel2: true,
    });
    hapaga.hapaga.push(paga);
  }
}
