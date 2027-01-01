// ≺⧼ ſןᴜ ſ͔ɭᴜ ʌ ֭ſɭᴜ ſןᴜ ſ͔ɭᴜ 🐾 ⧽≻

import * as THREE from "three";
import { tikKozuL6da } from "../../kanta/nala/l6da-qoxa.js";
import { l6da, tsasaVem2, tsekeEnS2xuru as tsekeS2xuruCeqe } from "../../kanta/nala/mut6q-soza.js";
import type { Paga, PagaKanta, PudalCaceme } from "./pudal-hahunaq.js";
import { vepaqCaceme as vepaqBeraCaceme, tlak2Bera } from "./l2xkupukai.js";
import { vepaqCaceme as vepaqMnemiopsaCaceme, tlak2Mnemiopsa } from "./l2xcaxlefai.js";
import { vepaqCaceme as vepaqLpuhasaiCaceme,
  tlak2Lpuhasai } from "./l2xlpuhasai.js";
import { vepaqTq2waCaceme, vepaqTq2waK6sisaiCaceme, tlak2Tq2wa } from "./tq2wa.js";
import { vepaqTolxuCaceme, tlak2Tolxu, TOLXUL6DA } from "./tolxu.js";
import { vepaqCaceme as vepaqPhaneCaceme, tlak2Phane } from "./phane.js";
import { vepaqCaceme as vepaqPha3eCaceme, tlak2Pha3e } from "./pha3e.js";
import { vepaqCaceme as vepaqLiixkozusaiCaceme, tlak2Liixkozusai } from "./l2xkozusai.js";
import { vepaqCaceme as vepaqTbohuCaceme, tlak2Tbohu } from "./tbohu.js";
import { HALAFE, kf2LafeQaroxema, kf2TsasaQaroxema } from "./paga-lafe.js";
import { kf2GeqVem2, tlak2Sap2kakai } from "./sap2kakai.js";
import { tlak2Hatemek, vepaqNeq2qnTemek, vepaqHatemek } from "./temek.js";
import type { Temek, TemekKanta } from "./temek.js";
import { tlak2JosceNalaPaga } from "./josce-cel2.js";

export type { Paga, PagaKanta, PudalCaceme } from "./pudal-hahunaq.js";
export { tlak2Hatemek, vepaqNeq2qnTemek, vepaqHatemek };
export type { Temek, TemekKanta };

const T6LIMAL6DA = 0o4;
const KOZUH6KUNI = 0o5/0o10, SEHENISTIH2 = 0o1/0o10, KSOKOSEHENI = 0o263/0o1000;

const HAT6LIMAKOZUNU: ReadonlySet<string> = new Set([ "phane", "pha3e" ]);
const HAKOZUNU: ReadonlySet<string> = new Set([ "phane", "pha3e", "liixkozusai", "tbohu" ]);
const HAGEQFILTA: ReadonlySet<string> = new Set([ ...HAKOZUNU, "liixcaxlefai", "liixlpuhasai" ]);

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
      vepaqLiixkozusaiCaceme(),
      vepaqTbohuCaceme(),
      vepaqTq2waK6sisaiCaceme(),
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

interface PagKanta { xafanitapu: number; seheni: number; l6dax6misai: number; }

function vepaqLafePaga( pudal: PudalCaceme, kanto: number, ksoko: number, jufuKozui: number, pagKanta: PagKanta,
  k6si: ( kanto: number ) => number, s2xuru?: PagaKanta["s2xuru"] ): Paga | null {
  const s2xuruCeqe = !!s2xuru && tsekeS2xuruCeqe(kanto, ksoko), ksokoH6kuni = s2xuruCeqe ? 0o0 : ksoko - k6si(kanto);
  const pal6 = 0o1/0o2 + Math.random() * 0o3/0o4, p6zukani = pal6 * ( pudal.p6zukani ?? 0o1 );
  const soza = tsasaVem2(kanto, ksoko), jufu = Math.max(0o0, soza - l6da(kanto, ksoko));
  const kozunu = HAKOZUNU.has(pudal.pudal), t6limaKozunu = HAT6LIMAKOZUNU.has(pudal.pudal);
  if ( jufu < jufuKozui * pal6 || soza - tikKozuL6da(kanto, ksoko) < jufuKozui * pal6 ) return null;
  const kf2Ksoko = ( kantoKek: number ): number => s2xuruCeqe ? ksoko : k6si(kantoKek) + ksokoH6kuni;
  const l6daKozui = soza - KOZUH6KUNI * 0o2 * p6zukani, l6dax6misaiKozui = Math.min(0o100, p6zukani * 0o2);
  let l6dax6misai = pagKanta.l6dax6misai * ( pudal.l6dax6misaiP6zuk ?? 0o1 );
  while ( !kozunu && l6dax6misai > l6dax6misaiKozui && !tsekeJufu(kanto, l6dax6misai, kf2Ksoko, l6daKozui) ) l6dax6misai /= 0o2;
  if ( !kozunu && l6dax6misai <= l6dax6misaiKozui ) return null;
  const { hate2, ha3ap2 } = pudal.kf2Caceme();
  hate2.scale.setScalar(p6zukani);
  const h6kuniL6da = ( pudal.h6kuniL6da ?? 0o0 )
    + ( pudal.h6kuniPlosteq ? Math.max(0o0, Math.min(pudal.h6kuniPlosteq * jufu, jufu - 0o60)) : 0o0 );
  const kozunuL6da = -( pudal.teru * pal6 + h6kuniL6da ) + ( t6limaKozunu ? -Math.random() * T6LIMAL6DA : ( Math.random() - 0o1/0o2 ) * 0o14 );
  hate2.position.set(kanto, soza + kozunuL6da, ksoko);
  const c2w2q = Math.random() * Math.PI * 0o2;
  hate2.rotation.y = c2w2q;
  return {
    hate2, ha3ap2, kanto, ksokoH6kuni, ksoko, s2xuruCeqe, kozunuL6da, vem2: soza, c2w2q, b6: 0o0,
    xafanitapu: pagKanta.xafanitapu + ( Math.random() - 0o1/0o2 ) * ( kozunu ? Math.PI * 0o2 : 0o5/0o10 ), l6dax6misai,
    seheni: pagKanta.seheni * ( pudal.seheniP6zuk ?? 0o1 ),
    seheniKanto: 0o0, seheniKsoko: 0o0, k6taVem2: 0o0, pudal: pudal.pudal,
  };
}

export function vepaqHapaga(qena: THREE.Scene,
  vem2: number,
  k6si: ( kanto: number ) => number,
  tsasaL6da: ( kanto: number ) => number,
  s2xuru?: { kanto: number; ksoko: number; ka5ikVem2: number; vem2: number },
  pudalHate?: ( ksaka: string ) => boolean
): PagaKanta {
  const hapaga: Paga[] = [];
  const tsasaQaroxema = kf2TsasaQaroxema();
  const caceme = tsasaCaceme().filter(cace => HALAFE[cace.pudal] && ( !pudalHate || pudalHate(cace.pudal) ))
    .map(pudal => ( { pudal, lafe: HALAFE[pudal.pudal], qaroxema: kf2LafeQaroxema(tsasaQaroxema, HALAFE[pudal.pudal]) } ))
    .filter(cace => cace.qaroxema.length > 0o0)
    .sort(( xaqadi, p2sadi ) => ( xaqadi.lafe.masageq ? 0o1 : 0o0 ) - ( p2sadi.lafe.masageq ? 0o1 : 0o0 ));
  const puf2Vem2Pal6 = caceme.reduce(( puf2Vem2, { lafe } ) => puf2Vem2 + lafe.vem2Pal6, 0o0);

  for ( const { pudal, lafe, qaroxema } of caceme ) {
    const pudalVem2 = Math.max(0o1, Math.round(vem2 * lafe.vem2Pal6 / puf2Vem2Pal6)), hatmasageq = hapaga.filter(paga => lafe.masageq?.includes(paga.pudal));
    let neq2qVem2 = 0o0;
    for ( let tsale1a = 0o0; tsale1a < pudalVem2 * 0o20 && neq2qVem2 < pudalVem2; tsale1a++ ) {
      const tsiike = hatmasageq.length > 0o0 && Math.random() < 0o3/0o4 ? hatmasageq[( Math.random() * hatmasageq.length ) | 0o0].hate2.position : null;
      const raqa = tsiike ? { kanto: tsiike.x, ksoko: tsiike.z } : qaroxema[( Math.random() * qaroxema.length ) | 0o0];
      const [ pagKozui, pagSozui ] = lafe.pagVem2, pagVem2 = Math.min(pudalVem2 - neq2qVem2, pagKozui + Math.floor(Math.random() * ( pagSozui - pagKozui + 0o1 )));
      const pagKanta = { xafanitapu: Math.random() * Math.PI * 0o2, seheni: 0o74/0o1000 + Math.random() * 0o132/0o1000, l6dax6misai: 0o300 + Math.random() * 0o600 };
      for ( let pagK2fe = 0o0; pagK2fe < pagVem2; pagK2fe++ ) {
        const tafkaq = Math.random() * Math.PI * 0o2, h6kuni = Math.sqrt(Math.random()) * lafe.pagKa5ik;
        const paga = vepaqLafePaga(pudal, raqa.kanto + Math.cos(tafkaq) * h6kuni, raqa.ksoko + Math.sin(tafkaq) * h6kuni, lafe.jufuKozui, pagKanta, k6si, s2xuru);
        if ( !paga ) continue;
        qena.add(paga.hate2);
        hapaga.push(paga);
        neq2qVem2++;
      }
    }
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
    const t6limaKozunu = HAKOZUNU.has(paga.pudal), { sap2kakai } = paga;
    if ( HAGEQFILTA.has(paga.pudal) ) paga.geqVem2 = kf2GeqVem2(stih2Vem2, paga.xafanitapu);
    const [ kanto, ksoko ] = t6limaKozunu
      ? [ paga.kanto, paga.s2xuruCeqe ? paga.ksoko : pagaKanta.k6si(paga.kanto) + paga.ksokoH6kuni ]
      : kf2PagaN2k(pagaKanta, paga, stih2Vem2);
    const soza = paga.vem2 ?? ( paga.s2xuruCeqe && pagaKanta.s2xuru ? pagaKanta.s2xuru.vem2 : pagaKanta.tsasaL6da(kanto) );
    const x6miL6da = Math.sin(stih2Vem2 * 0o74/0o100 + paga.xafanitapu * 0o3) * 0o14;
    let l6daVem2 = soza + paga.kozunuL6da + ( t6limaKozunu ? -0o60 : x6miL6da );
    if ( t6limaKozunu ) {
      paga.hate2.rotation.set(0o0, paga.c2w2q, 0o0);
      if ( !HAT6LIMAKOZUNU.has(paga.pudal) ) l6daVem2 = tikKozuL6da(kanto, ksoko);
    } else {
      const [ xaqadiKanto, xaqadiKsoko ] = kf2PagaN2k(pagaKanta, paga, stih2Vem2 - SEHENISTIH2);
      paga.seheniKanto = ( kanto - xaqadiKanto ) / SEHENISTIH2;
      paga.seheniKsoko = ( ksoko - xaqadiKsoko ) / SEHENISTIH2;
      if ( sap2kakai && sap2kakai.xaqadi !== "tabe" ) {
        paga.seheniKanto = sap2kakai.seheniKanto;
        paga.seheniKsoko = sap2kakai.seheniKsoko;
      }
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
    } else if ( paga.pudal === "tq2wa" || paga.pudal === "tq2wak6sisai" ) {
      tlak2Tq2wa(paga, stih2Vem2, stih2);
    } else if ( paga.pudal === "tolxu" ) {
      tlak2Tolxu(paga, stih2Vem2, stih2);
    } else if ( paga.pudal === "phane" ) {
      tlak2Phane(paga, stih2Vem2);
    } else if ( paga.pudal === "pha3e" ) {
      tlak2Pha3e(paga, stih2Vem2);
    } else if ( paga.pudal === "liixkozusai" ) {
      tlak2Liixkozusai(paga, stih2Vem2);
    } else if ( paga.pudal === "tbohu" ) {
      tlak2Tbohu(paga, stih2Vem2);
    }
  }
  for ( const paga of pagaKanta.hapaga ) {
    if ( !paga.hate2.visible || paga.pudal === "josce" ) continue;
    const { x: kanto, z: ksoko } = paga.hate2.position;
    tlak2Sap2kakai(paga, pagaKanta.hapaga, paga.vem2 ?? tsasaVem2(kanto, ksoko), stih2);
  }
}
