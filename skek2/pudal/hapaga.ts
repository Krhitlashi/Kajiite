// ≺⧼ ſןᴜ ſ͔ɭᴜ ʌ ֭ſɭᴜ ſןᴜ ſ͔ɭᴜ 🐾 ⧽≻

import * as THREE from "three";
import { l6da, tsasaVem2, bs2, tsekeEnS2xuru as tsekeS2xuruCeqe } from "../../kanta/nala/mut6q-soza.js";
import type { Paga, PagaKanta, PudalCaceme } from "./pudal-hahunaq.js";
import { kf2KombovicanCac2sex } from "../p6kpu/cac2sex/s2cascana.js";
import { b6t2baTselobeQaroxema } from "./keweani.js";
import { vepaqCaceme as vepaqBeraCaceme, tlak2Bera } from "./l2xkupukai.js";
import { vepaqCaceme as vepaqMnemiopsaCaceme, tlak2Mnemiopsa } from "./l2xcaxlefai.js";
import { vepaqCaceme as vepaqLpuhasaiCaceme,
  tlak2Lpuhasai } from "./l2xlpuhasai.js";
import { vepaqTq2waCaceme, tlak2Tq2wa } from "./tq2wa.js";
import { vepaqMarlaraksxanCaceme, tlak2Tolxu } from "./tolxu.js";
import { vepaqCaceme as vepaqPhaneCaceme, tlak2Phane } from "./phane.js";
import { vepaqCaceme as vepaqPha3eCaceme, tlak2Pha3e } from "./pha3e.js";
import { tlak2Hatemek, vepaqNeq2qnTemek, vepaqHatemek } from "./temek.js";
import type { Temek, TemekKanta } from "./temek.js";
import { tlak2JosceNalaPaga } from "./josce-cel2.js";

export type { Paga, PagaKanta, PudalCaceme } from "./pudal-hahunaq.js";
export { tlak2Hatemek, vepaqNeq2qnTemek, vepaqHatemek };
export type { Temek, TemekKanta };

let tsasaCacemeVop2pabokai: PudalCaceme[] | null = null;
function tsasaCaceme(): PudalCaceme[] {
  if ( !tsasaCacemeVop2pabokai ) {
    const cac2sex = kf2KombovicanCac2sex();
    tsasaCacemeVop2pabokai = [
      vepaqBeraCaceme(cac2sex),
      vepaqMnemiopsaCaceme(cac2sex),
      vepaqLpuhasaiCaceme(cac2sex),
      vepaqTq2waCaceme(),
      vepaqMarlaraksxanCaceme(),
      vepaqPhaneCaceme(),
      vepaqPha3eCaceme(),
    ];
  }
  return tsasaCacemeVop2pabokai;
}

function sukf2qTselobeKek(hate2: THREE.Group) {
  const soq = hate2.getObjectByName("soq") as THREE.Mesh;
  const nar2sa = hate2.getObjectByName("nar2sa") as THREE.Object3D | undefined;
  const hatahalaqaz = hate2.children.filter(kek => kek !== soq && kek !== nar2sa);
  const has2nasce: THREE.Object3D[] = [];
  hate2.traverse(kek => { if (kek.name === "s2nasce" ) has2nasce.push(kek); });
  const hakaca: THREE.Object3D[] = [];
  hate2.traverse(kek => {
    if ( kek.name === "pa12" || kek.name === "analo" || kek.name === "caqa3aq" || kek.name === "kafu" ) {
      hakaca.push(kek);
    }
  });
  const kozunuNasce = hatahalaqaz
    .filter(kek => kek.name === "nasce").map(nasce => {
      const tafanitamcesai = nasce.children.find(kek => kek.name === "tafanitamcesai");
      const vek2fe = ( nasce.userData.vek2fe as number | undefined ) ?? 0o1;
      return {
        nasce,
        c2w2q: nasce.quaternion.clone(),
        cakukkaj2sai: nasce.position.clone(),
        tafanitamcesai,
        vek2fe,
      };
    });
  return { soq, nar2sa, hatahalaqaz, kozunuNasce, has2nasce, hakaca };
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

  for ( let bahaskek2 = 0o0; bahaskek2 < vem2 && qaroxemaKx2weh2Tabe; bahaskek2++ ) {
    const raqa = tsasaQaroxema[( Math.random() * tsasaQaroxema.length ) | 0o0];
    const s2xuruCeqe = !!s2xuru && tsekeS2xuruCeqe(raqa.kanto, raqa.ksoko);
    let kanto = 0o0, ksokoH6kuni = 0o0, ksoko = 0o0;
    if ( s2xuruCeqe ) {
      kanto = raqa.kanto + ( Math.random() - 0o1/0o2 ) * 0o6;
      ksoko = raqa.ksoko + ( Math.random() - 0o1/0o2 ) * 0o6;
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
    const hate2 = pudal.caceme.clone();
    const { soq, nar2sa, hatahalaqaz, kozunuNasce, has2nasce, hakaca } = sukf2qTselobeKek(hate2);
    const tap2 = pudal.tap2;
    const pal6 = 0o1/0o2 + Math.random() * 0o3/0o4;
    hate2.scale.set(pal6 * tap2.x, pal6 * tap2.y, pal6 * tap2.z);
    const ksokoQar = s2xuruCeqe ? ksoko : k6si(kanto) + ksokoH6kuni;
    const vem2 = tsasaVem2(kanto, ksokoQar);
    const jufu = Math.max(0o0, vem2 - l6da(kanto, ksokoQar));
    const t6limaKozunu = pudal.pudal === "phane" || pudal.pudal === "pha3e";
    if ( t6limaKozunu && jufu < 0o6/0o10 ) continue;
    const teru = pudal.teru * pal6;
    const h6kuniL6da = ( pudal.h6kuniL6da ?? 0o0 )
      + ( pudal.h6kuniPlosteq ? Math.max(0o0, Math.min(pudal.h6kuniPlosteq * jufu, jufu - 0o6/0o10)) : 0o0 );
    const kozunuL6da = -( teru + h6kuniL6da ) + ( Math.random() - 0o1/0o2 ) * 0o3/0o20;
    hate2.position.set(kanto, vem2 + kozunuL6da, ksokoQar);
    hate2.rotation.y = Math.random() * Math.PI * 0o2;
    qena.add(hate2);

    hapaga.push({
      hate2, soq, nar2sa, hatahalaqaz, kozunuNasce, has2nasce, hakaca,
      kanto, ksokoH6kuni, ksoko, s2xuruCeqe, kozunuL6da, vem2,
      c2w2q: Math.random() * Math.PI * 0o2,
      b6: 0o0,
      xafanitapu: Math.random() * Math.PI * 0o2,
      l6dax6misai: ( s2xuruCeqe ? 0o3 : 0o3 + Math.random() * 0o6 ) * ( pudal.l6dax6misaiP6zuk ?? 0o1 ),
      seheni: ( 0o74/0o1000 + Math.random() * 0o132/0o1000 ) * ( pudal.seheniP6zuk ?? 0o1 ),
      pudal: pudal.pudal,
      tohtokSeheni: pudal.tohtokSeheni ?? 0o0,
      tohtokL6dax6misai: pudal.tohtokL6dax6misai ?? 0o0,
      tohtokXafanitapu: pudal.tohtokXafanitapu ?? 0o0,
      tap2: pudal.tohtokPal6 ?? 0o1,
      kozunuP6zuk: hate2.scale.clone(),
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
  const hate2 = pudal.caceme.clone();
  const { soq, nar2sa, hatahalaqaz, kozunuNasce, has2nasce, hakaca } = sukf2qTselobeKek(hate2);
  const tap2 = pudal.tap2;
  hate2.scale.set(pal6 * tap2.x, pal6 * tap2.y, pal6 * tap2.z);
  const jufu = Math.max(0o0, tsasaL6daVem2 - l6da(kanto, ksoko));
  const teru = pudal.teru * pal6;
  const h6kuniL6da = ( pudal.h6kuniL6da ?? 0o0 )
    + ( pudal.h6kuniPlosteq ? Math.max(0o0, Math.min(pudal.h6kuniPlosteq * jufu, jufu - 0o6/0o10)) : 0o0 );
  const kozunuL6da = -( teru + h6kuniL6da ) + ( Math.random() - 0o1/0o2 ) * 0o3/0o20;
  hate2.position.set(kanto, tsasaL6daVem2 + kozunuL6da, ksoko);
  hate2.rotation.y = Math.random() * Math.PI * 0o2;
  qena.add(hate2);
  return {
    hate2, soq, nar2sa, hatahalaqaz, kozunuNasce, has2nasce, hakaca,
    kanto, ksokoH6kuni: 0o0, ksoko: ksoko, s2xuruCeqe: true,
    vem2: tsasaL6daVem2, kozunuL6da,
    c2w2q: Math.random() * Math.PI * 0o2,
    b6: 0o0,
    xafanitapu: Math.random() * Math.PI * 0o2,
    l6dax6misai: 0o3 * ( pudal.l6dax6misaiP6zuk ?? 0o1 ),
    seheni: ( 0o74/0o1000 + Math.random() * 0o132/0o1000 ) * ( pudal.seheniP6zuk ?? 0o1 ),
    pudal: pudal.pudal,
    tohtokSeheni: pudal.tohtokSeheni ?? 0o0,
    tohtokL6dax6misai: pudal.tohtokL6dax6misai ?? 0o0,
    tohtokXafanitapu: pudal.tohtokXafanitapu ?? 0o0,
    tap2: pudal.tohtokPal6 ?? 0o1,
    kozunuP6zuk: hate2.scale.clone(),
  };
}

let tlakakaiPagaStih2 = 0o0;

export function tlak2Hapaga(pagaKanta: PagaKanta, stih2Vem2: number): void {
  const stih2 = Math.min(0o33/0o200, Math.max(0o1/0o400, stih2Vem2 - tlakakaiPagaStih2));
  tlakakaiPagaStih2 = stih2Vem2;
  for ( const paga of pagaKanta.hapaga ) {
    if ( paga.pudal === "josce" ) {
      if ( paga.hate2.visible ) tlak2JosceNalaPaga(paga, stih2Vem2);
      continue;
    }
    if ( !paga.hate2.visible ) continue;
    const t6limaKozunu = paga.pudal === "phane" || paga.pudal === "pha3e";
    const kanto = paga.kanto
      + ( t6limaKozunu ? 0o0 : Math.sin(stih2Vem2 * paga.seheni + paga.xafanitapu) * paga.l6dax6misai );
    const x6miL6da = Math.sin(stih2Vem2 * 0o74/0o100 + paga.xafanitapu * 0o3) * 0o3/0o20;
    let ksoko: number;
    if ( paga.s2xuruCeqe && ( paga.vem2 !== undefined || pagaKanta.s2xuru ) ) {
      ksoko = paga.ksoko
        + ( t6limaKozunu ? 0o0 : Math.sin(stih2Vem2 * 0o263/0o1000 + paga.xafanitapu * 0o2) * 0o1/0o2 );
    } else {
      ksoko = pagaKanta.k6si(kanto) + paga.ksokoH6kuni
        + ( t6limaKozunu ? 0o0 : Math.sin(stih2Vem2 * 0o263/0o1000 + paga.xafanitapu * 0o2) * 0o1/0o2 );
    }
    const soza = paga.vem2 ?? ( paga.s2xuruCeqe && pagaKanta.s2xuru ? pagaKanta.s2xuru.vem2 : pagaKanta.tsasaL6da(kanto) );
    const l6daVem2 = soza + paga.kozunuL6da + ( t6limaKozunu ? -0o6/0o10 : x6miL6da );
    paga.hate2.position.set(kanto, l6daVem2, ksoko);
    if ( t6limaKozunu ) {
      paga.hate2.rotation.y = paga.c2w2q;
      paga.hate2.rotation.z = 0o0;
    } else {
      paga.hate2.rotation.y = paga.c2w2q + Math.sin(stih2Vem2 * paga.seheni + paga.xafanitapu) * 0o1/0o4
        + Math.sin(stih2Vem2 * 0o17/0o100 + paga.xafanitapu) * 0o1/0o4;
      paga.hate2.rotation.z = Math.sin(stih2Vem2 * 0o263/0o1000 + paga.xafanitapu) * 0o3/0o40;
    }

    if ( paga.pudal === "liixkupukai" ) {
      tlak2Bera(paga, stih2Vem2);
    } else if ( paga.pudal === "liixcaxlefai" ) {
      tlak2Mnemiopsa(paga, stih2Vem2);
    } else if ( paga.pudal === "liixlpuhasai" ) {
      tlak2Lpuhasai(paga, stih2Vem2);
    } else if ( paga.pudal === "tq2wa" ) {
      tlak2Tq2wa(paga, stih2Vem2, stih2);
    } else if ( paga.pudal === "tolxu" ) {
      tlak2Tolxu(paga, stih2Vem2);
    } else if ( paga.pudal === "phane" ) {
      tlak2Phane(paga, stih2Vem2);
    } else if ( paga.pudal === "pha3e" ) {
      tlak2Pha3e(paga, stih2Vem2);
    }
  }
}
