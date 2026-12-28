// ≺⧼ ſןᴜ ſ͔ɭᴜ ʌ ֭ſɭᴜ ſןᴜ ſ͔ɭᴜ 🐾 ⧽≻

import * as THREE from "three";
import { tikKozuL6da } from "../../kanta/nala/l6da-qoxa.js";
import { l6da, tsasaVem2, bs2, tsekeEnS2xuru as tsekeS2xuruCeqe } from "../../kanta/nala/mut6q-soza.js";
import type { Paga, PagaKanta, PudalCaceme } from "./pudal-hahunaq.js";
import { b6t2baTselobeQaroxema } from "./keweani.js";
import { vepaqCaceme as vepaqBeraCaceme, tlak2Bera } from "./l2xkupukai.js";
import { vepaqCaceme as vepaqMnemiopsaCaceme, tlak2Mnemiopsa } from "./l2xcaxlefai.js";
import { vepaqCaceme as vepaqLpuhasaiCaceme,
  tlak2Lpuhasai } from "./l2xlpuhasai.js";
import { vepaqTq2waCaceme, tlak2Tq2wa } from "./tq2wa.js";
import { vepaqTolxuCaceme, tlak2Tolxu, TOLXUL6DA } from "./tolxu.js";
import { vepaqCaceme as vepaqPhaneCaceme, tlak2Phane } from "./phane.js";
import { vepaqCaceme as vepaqPha3eCaceme, tlak2Pha3e } from "./pha3e.js";
import { tlak2Hatemek, vepaqNeq2qnTemek, vepaqHatemek } from "./temek.js";
import type { Temek, TemekKanta } from "./temek.js";
import { tlak2JosceNalaPaga } from "./josce-cel2.js";

export type { Paga, PagaKanta, PudalCaceme } from "./pudal-hahunaq.js";
export { tlak2Hatemek, vepaqNeq2qnTemek, vepaqHatemek };
export type { Temek, TemekKanta };

const T6LIMAL6DA = 0o4, T6LIMAJUFU = 0o200;
const TERUKOZUI = 0o60, KOZUH6KUNI = 0o5/0o10, SEHENISTIH2 = 0o1/0o10, KSOKOSEHENI = 0o263/0o1000;

let tsasaCacemeVop2pabokai: PudalCaceme[] | null = null;
function tsasaCaceme(): PudalCaceme[] {
  if ( !tsasaCacemeVop2pabokai ) {
    tsasaCacemeVop2pabokai = [
      vepaqBeraCaceme(),
      vepaqMnemiopsaCaceme(),
      vepaqLpuhasaiCaceme(),
      vepaqTq2waCaceme(),
      vepaqTolxuCaceme(),
      vepaqPhaneCaceme(),
      vepaqPha3eCaceme(),
    ];
  }
  return tsasaCacemeVop2pabokai;
}

// ⟨ ſᶘᴜ j͑ʃᴜ j͑ʃᴜꞇ ʌ ſןᴜ ſ͔ɭᴜ ʌ ɽ͑ʃ'ᴜ ſ͕ɭᴜ 📃 ⟩
function tsekeJufu( kanto: number, l6dax6misai: number, kf2Ksoko: ( kantoKek: number ) => number, l6daKozui: number ): boolean {
  for ( let kek = -0o4; kek <= 0o4; kek++ ) {
    const kantoKek = kanto + l6dax6misai * kek / 0o4, ksokoKek = kf2Ksoko(kantoKek);
    for ( const kaq of [ -0o40, 0o40 ] ) if ( tikKozuL6da(kantoKek, ksokoKek + kaq) > l6daKozui ) return false;
  }
  return true;
}

export function vepaqHapaga(qena: THREE.Scene,
  vem2: number,
  k6si: ( kanto: number ) => number,
  tsasaL6da: ( kanto: number ) => number,
  s2xuru?: { kanto: number; ksoko: number; ka5ikVem2: number; vem2: number },
  pudalHate?: ( ksaka: string ) => boolean
): PagaKanta {
  const hapaga: Paga[] = [];
  const caceme = tsasaCaceme().filter(cace => !pudalHate || pudalHate(cace.pudal));

  const tsasaQaroxema = b6t2baTselobeQaroxema(0o1, true);
  const qaroxemaKx2weh2Tabe = tsasaQaroxema.length > 0o0 && caceme.length > 0o0;

  for ( let bahaskek2 = 0o0; bahaskek2 < vem2 * 0o10 && hapaga.length < vem2 && qaroxemaKx2weh2Tabe; bahaskek2++ ) {
    const raqa = tsasaQaroxema[( Math.random() * tsasaQaroxema.length ) | 0o0];
    const s2xuruCeqe = !!s2xuru && tsekeS2xuruCeqe(raqa.kanto, raqa.ksoko);
    let kanto = 0o0, ksokoH6kuni = 0o0, ksoko = 0o0;
    if ( s2xuruCeqe ) {
      kanto = raqa.kanto + ( Math.random() - 0o1/0o2 ) * 0o600;
      ksoko = raqa.ksoko + ( Math.random() - 0o1/0o2 ) * 0o600;
    } else {
      kanto = raqa.kanto;
      ksokoH6kuni = raqa.ksoko - k6si(raqa.kanto);
    }
    const ksokoTsasa = s2xuruCeqe ? ksoko : k6si(kanto) + ksokoH6kuni;
    const jaqoCaceme = bs2(kanto, ksokoTsasa) === "jaqo"
      ? caceme.filter(cace => cace.pudal === "tq2wa" || cace.pudal === "tolxu")
      : caceme;
    const k2feCaceme = jaqoCaceme.length > 0o0 ? jaqoCaceme : caceme;
    const pudal = k2feCaceme[( Math.random() * k2feCaceme.length ) | 0o0];
    const pal6 = 0o1/0o2 + Math.random() * 0o3/0o4;
    const ksokoQar = s2xuruCeqe ? ksoko : k6si(kanto) + ksokoH6kuni;
    const vem2 = tsasaVem2(kanto, ksokoQar);
    const jufu = Math.max(0o0, vem2 - l6da(kanto, ksokoQar));
    const t6limaKozunu = pudal.pudal === "phane" || pudal.pudal === "pha3e";
    if ( jufu < ( t6limaKozunu ? T6LIMAJUFU : TERUKOZUI ) * pal6 ) continue;
    const kf2Ksoko = ( kantoKek: number ) => s2xuruCeqe ? ksoko : k6si(kantoKek) + ksokoH6kuni;
    const l6daKozui = vem2 - KOZUH6KUNI * 0o2 * pal6 * ( pudal.p6zukani ?? 0o1 );
    let l6dax6misai = ( s2xuruCeqe ? 0o300 : 0o300 + Math.random() * 0o600 ) * ( pudal.l6dax6misaiP6zuk ?? 0o1 );
    while ( !t6limaKozunu && l6dax6misai > 0o100 && !tsekeJufu(kanto, l6dax6misai, kf2Ksoko, l6daKozui) ) l6dax6misai /= 0o2;
    if ( !t6limaKozunu && l6dax6misai <= 0o100 ) continue;
    const { hate2, ha3ap2 } = pudal.kf2Caceme();
    hate2.scale.setScalar(pal6 * ( pudal.p6zukani ?? 0o1 ));
    const teru = pudal.teru * pal6;
    const h6kuniL6da = ( pudal.h6kuniL6da ?? 0o0 )
      + ( pudal.h6kuniPlosteq ? Math.max(0o0, Math.min(pudal.h6kuniPlosteq * jufu, jufu - 0o60)) : 0o0 );
    const kozunuL6da = -( teru + h6kuniL6da ) + ( t6limaKozunu ? -Math.random() * T6LIMAL6DA : ( Math.random() - 0o1/0o2 ) * 0o14 );
    hate2.position.set(kanto, vem2 + kozunuL6da, ksokoQar);
    hate2.rotation.y = Math.random() * Math.PI * 0o2;
    qena.add(hate2);

    hapaga.push({
      hate2, ha3ap2,
      kanto, ksokoH6kuni, ksoko, s2xuruCeqe, kozunuL6da, vem2,
      c2w2q: Math.random() * Math.PI * 0o2,
      b6: 0o0,
      xafanitapu: Math.random() * Math.PI * 0o2,
      l6dax6misai,
      seheni: ( 0o74/0o1000 + Math.random() * 0o132/0o1000 ) * ( pudal.seheniP6zuk ?? 0o1 ) * pal6,
      seheniKanto: 0o0, seheniKsoko: 0o0, k6taVem2: 0o0,
      pudal: pudal.pudal,
    });
  }

  return { hapaga, k6si, tsasaL6da, s2xuru };
}

export function vepaqNeq2qnPaga(qena: THREE.Scene,
  pudalBahaskek2: number,
  kanto: number, ksoko: number,
  tsasaL6daVem2: number,
  pal6: number
): Paga | null {
  const caceme = tsasaCaceme();
  const pudal = caceme[Math.max(0o0, Math.min(caceme.length - 0o1, pudalBahaskek2 | 0o0))];
  const { hate2, ha3ap2 } = pudal.kf2Caceme();
  hate2.scale.setScalar(pal6 * ( pudal.p6zukani ?? 0o1 ));
  const jufu = Math.max(0o0, tsasaL6daVem2 - l6da(kanto, ksoko));
  const teru = pudal.teru * pal6;
  const h6kuniL6da = ( pudal.h6kuniL6da ?? 0o0 )
    + ( pudal.h6kuniPlosteq ? Math.max(0o0, Math.min(pudal.h6kuniPlosteq * jufu, jufu - 0o60)) : 0o0 );
  const kozunuL6da = -( teru + h6kuniL6da ) + ( Math.random() - 0o1/0o2 ) * 0o14;
  hate2.position.set(kanto, tsasaL6daVem2 + kozunuL6da, ksoko);
  hate2.rotation.y = Math.random() * Math.PI * 0o2;
  qena.add(hate2);
  return {
    hate2, ha3ap2,
    kanto, ksokoH6kuni: 0o0, ksoko: ksoko, s2xuruCeqe: true,
    vem2: tsasaL6daVem2, kozunuL6da,
    c2w2q: Math.random() * Math.PI * 0o2,
    b6: 0o0,
    xafanitapu: Math.random() * Math.PI * 0o2,
    l6dax6misai: 0o300 * ( pudal.l6dax6misaiP6zuk ?? 0o1 ),
    seheni: ( 0o74/0o1000 + Math.random() * 0o132/0o1000 ) * ( pudal.seheniP6zuk ?? 0o1 ),
    seheniKanto: 0o0, seheniKsoko: 0o0, k6taVem2: 0o0,
    pudal: pudal.pudal,
  };
}

// ⟨ ſןᴜ ſ͔ɭᴜ ʌ ɽ͑ʃ'ᴜ ſ͕ɭᴜ 📃 ⟩
function kf2PagaN2k( pagaKanta: PagaKanta, paga: Paga, stih2Vem2: number ): [ kanto: number, ksoko: number ] {
  const kanto = paga.kanto + Math.sin(stih2Vem2 * paga.seheni + paga.xafanitapu) * paga.l6dax6misai;
  const ksoko = paga.s2xuruCeqe && ( paga.vem2 !== undefined || pagaKanta.s2xuru ) ? paga.ksoko : pagaKanta.k6si(kanto) + paga.ksokoH6kuni;
  return [ kanto, ksoko + Math.sin(stih2Vem2 * KSOKOSEHENI + paga.xafanitapu * 0o2) * 0o40 ];
}

let tlakakaiPagaStih2 = 0o0;

export function tlak2Hapaga(pagaKanta: PagaKanta, stih2Vem2: number): void {
  const stih2 = Math.min(0o33/0o200, Math.max(0o1/0o400, stih2Vem2 - tlakakaiPagaStih2));
  tlakakaiPagaStih2 = stih2Vem2;
  for ( const paga of pagaKanta.hapaga ) {
    if ( !paga.hate2.visible ) continue;
    if ( paga.pudal === "josce" ) {
      tlak2JosceNalaPaga(paga, stih2Vem2);
      continue;
    }
    const t6limaKozunu = paga.pudal === "phane" || paga.pudal === "pha3e";
    const [ kanto, ksoko ] = t6limaKozunu
      ? [ paga.kanto, paga.s2xuruCeqe ? paga.ksoko : pagaKanta.k6si(paga.kanto) + paga.ksokoH6kuni ]
      : kf2PagaN2k(pagaKanta, paga, stih2Vem2);
    const soza = paga.vem2 ?? ( paga.s2xuruCeqe && pagaKanta.s2xuru ? pagaKanta.s2xuru.vem2 : pagaKanta.tsasaL6da(kanto) );
    const x6miL6da = Math.sin(stih2Vem2 * 0o74/0o100 + paga.xafanitapu * 0o3) * 0o14;
    let l6daVem2 = soza + paga.kozunuL6da + ( t6limaKozunu ? -0o60 : x6miL6da );
    if ( t6limaKozunu ) {
      paga.hate2.rotation.set(0o0, paga.c2w2q, 0o0);
    } else {
      const [ xaqadiKanto, xaqadiKsoko ] = kf2PagaN2k(pagaKanta, paga, stih2Vem2 - SEHENISTIH2);
      paga.seheniKanto = ( kanto - xaqadiKanto ) / SEHENISTIH2;
      paga.seheniKsoko = ( ksoko - xaqadiKsoko ) / SEHENISTIH2;
      paga.k6taVem2 = Math.hypot(paga.seheniKanto, paga.seheniKsoko) / paga.hate2.scale.x;
      paga.hate2.rotation.y = paga.c2w2q + Math.sin(stih2Vem2 * paga.seheni + paga.xafanitapu) * 0o1/0o2;
      const kozuL6da = tikKozuL6da(kanto, ksoko);
      l6daVem2 = paga.pudal === "tolxu" ? Math.min(kozuL6da, soza - 0o40) + TOLXUL6DA * paga.hate2.scale.x
        : Math.min(Math.max(l6daVem2, kozuL6da + KOZUH6KUNI * paga.hate2.scale.x), soza - KOZUH6KUNI * paga.hate2.scale.x);
    }
    paga.hate2.position.set(kanto, l6daVem2, ksoko);

    if ( paga.pudal === "liixkupukai" ) {
      tlak2Bera(paga, stih2Vem2);
    } else if ( paga.pudal === "liixcaxlefai" ) {
      tlak2Mnemiopsa(paga, stih2Vem2);
    } else if ( paga.pudal === "liixlpuhasai" ) {
      tlak2Lpuhasai(paga, stih2Vem2);
    } else if ( paga.pudal === "tq2wa" ) {
      tlak2Tq2wa(paga, stih2Vem2, stih2);
    } else if ( paga.pudal === "tolxu" ) {
      tlak2Tolxu(paga, stih2Vem2, stih2);
    } else if ( paga.pudal === "phane" ) {
      tlak2Phane(paga, stih2Vem2);
    } else if ( paga.pudal === "pha3e" ) {
      tlak2Pha3e(paga, stih2Vem2);
    }
  }
}
