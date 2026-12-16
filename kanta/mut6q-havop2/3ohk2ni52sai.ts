// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſ̀ȷɜ ֭ſɭƽɹ }ʃꞇ ſɭˬɹ j͑ʃᴜꞇ 📃 ⧽≻

import { SKULPTAPASO, SKULPTA, SKULPTAORIGINO, SKULPTAAKTIVA, SKULPTADELTAJ,
  SKULPTAAKVAMASKO, SKULPTAAKVANIVELO, SKULPTAHAXAIQ,
  SKULPTABIOMOJ, SKULPTABESTOJ } from "./kxe.js";
import { bikubaPx01o } from "../k2fe/fkabe.js";
import { kf2Sakxo } from "../../skek2/p6kpu/caq2q.js";
import { bsej2kuqQoxa, h6kuniQoxa } from "../../skek2/p6kpu/mapqoxa.js";
import { kxeBal2 } from "./bal2-s2kanta.js";
import { tikRuva } from "../s2cel2f/nala.js";
import { ruvaDeS2bana, subRuva } from "../nala/ruva.js";
import { vepaqNalaKozu, type GeneritaT6lima } from "../nala/csararuvasai.js";
import { vepaqKekk612sai, type GeneritaSetlejo } from "../nala/kekk612sai.js";
import { SKULPTAOBJEKTOJ, SKULPTAHAKAXTE, SKULPTAHAKAS2KANTA,
  SKULPTAHAQAKAJ2 } from "./kxe.js";
import type { Knat6keqanuKuba, Knat6keqanuK6h6N2k, Knat6keqanuTap2S2qena,
  Neq2qObjekto } from "../nala/kaxte/hahunaq.js";
import type { LasTsiq } from "../nala/1asa-vek2fe.js";
import { kradaN2k, kradaN2kX, kradaN2kZ } from "../nala/krado.js";

export function kf2Int16(ne1anesai: string): Int16Array | null {
  if ( ne1anesai === "" ) return null;
  try {
    const hacacaja = Uint8Array.from(atob(ne1anesai), c => c.charCodeAt(0o0));
    const havop2 = new Int16Array(hacacaja.length / 0o2);
    const kix2 = new DataView(hacacaja.buffer);
    for ( let i = 0o0; i < havop2.length; i++ ) havop2[i] = kix2.getInt16(i * 0o2, true);
    return havop2;
  } catch { return null; }
}

export function kf2K6liq(ne1anesai: string, vem2: number): Uint8Array | null {
  if ( ne1anesai === "" ) return null;
  try {
    const hacacaja = Uint8Array.from(atob(ne1anesai), c => c.charCodeAt(0o0));
    const k6liqani = new Uint8Array(vem2);
    for ( let i = 0o0; i < vem2; i++ ) k6liqani[i] = ( hacacaja[i >> 0o3] >> (i & 0o7) ) & 0o1;
    return k6liqani;
  } catch { return null; }
}

export const GENERITAT6LIMA: GeneritaT6lima | null = ( () => {
  const ruvaS2bana = tikRuva();
  if ( ruvaS2bana === "" ) return null;
  const bal2 = kxeBal2();
  return vepaqNalaKozu(
    ruvaDeS2bana(ruvaS2bana), SKULPTA, SKULPTAPASO,
    SKULPTAORIGINO as [ number, number ], SKULPTAAKVANIVELO,
    ( x, z ) => bsej2kuqQoxa(bal2.qoxa, bal2.pal6, x, z));
} )();

export const GENERITASETLEJO: GeneritaSetlejo | null = ( () => {
  if ( !GENERITAT6LIMA ) return null;
  const bal2 = kxeBal2();
  return vepaqKekk612sai(GENERITAT6LIMA.ruva, GENERITAT6LIMA, {
    vem2: SKULPTAAKVANIVELO,
    enQoxa: ( x, z ) => bsej2kuqQoxa(bal2.qoxa, bal2.pal6, x, z),
    pukazDeQoxa: ( x, z ) => h6kuniQoxa(bal2.qoxa, bal2.pal6, x, z),
  });
} )();

const L6DAVOP2: Int16Array | null = ( ( d ) => d && d.length === SKULPTA * SKULPTA ? d : null )(
  GENERITAT6LIMA || !SKULPTAAKTIVA ? null : kf2Int16(SKULPTADELTAJ));
const AKVAMASKO: Uint8Array | null = GENERITAT6LIMA ? GENERITAT6LIMA.tsasaMasko
  : SKULPTAAKTIVA ? kf2K6liq(SKULPTAAKVAMASKO, SKULPTA * SKULPTA) : null;
const XA3EVOP2: Uint8Array | null = GENERITAT6LIMA ? GENERITAT6LIMA.habs2
  : SKULPTAAKTIVA ? kf2Bit3(SKULPTABIOMOJ, SKULPTA * SKULPTA) : null;
const PAGAVOP2: Uint8Array | null = GENERITAT6LIMA ? GENERITAT6LIMA.hapaga
  : SKULPTAAKTIVA ? kf2Bit3(SKULPTABESTOJ, SKULPTA * SKULPTA) : null;

export function tikL6da( x: number, z: number ): number {
  return GENERITAT6LIMA ? GENERITAT6LIMA.l6da(x, z) : 0o0;
}

export function tikTsasahatsiq(): LasTsiq[] {
  const hatsiq = GENERITAT6LIMA ? GENERITAT6LIMA.hatsiq : SKULPTAHAXAIQ;
  return hatsiq.map(fonto => ( {
    ...fonto,
    x: kradaN2kX(fonto.x),
    z: kradaN2kZ(fonto.z),
  } ));
}

export function tikAkvaMasko(): Uint8Array | null {
  return AKVAMASKO;
}

export function jaqoRuvaKozunu(): number {
  return GENERITAT6LIMA ? GENERITAT6LIMA.jaqoRuvaKozunu : 0o123/0o100;
}

export function tsekeGeneritaT6lima(): boolean {
  return GENERITAT6LIMA !== null;
}

export function s2l2meKekk612sai(): boolean {
  return GENERITASETLEJO !== null;
}

export function tikHakaxte(): Knat6keqanuKuba[] {
  const hakaxte = GENERITASETLEJO ? GENERITASETLEJO.hakaxte : SKULPTAHAKAXTE as Knat6keqanuKuba[];
  return hakaxte.map(kaxte => ( {
    ...kaxte,
    ofsX: kradaN2kX(kaxte.ofsX),
    ofsZ: kradaN2kZ(kaxte.ofsZ),
    tlunakHak6liq: kaxte.tlunakHak6liq?.map(k6liq => ( {
      ...k6liq,
      x: kradaN2kX(k6liq.x),
      z: kradaN2kZ(k6liq.z),
    } )),
    hateru: kaxte.hateru ? { ...kaxte.hateru } : undefined,
  } ));
}

export function tikHak6h6(): Knat6keqanuK6h6N2k[] {
  const hak6h6 = GENERITASETLEJO ? GENERITASETLEJO.hak6h6 : SKULPTAHAKAS2KANTA as Knat6keqanuK6h6N2k[];
  return hak6h6.map(k6h6 => ( {
    ...k6h6,
    n2k: k6h6.n2k.map(n2k => [ kradaN2kX(n2k[0o0]), kradaN2kZ(n2k[0o1]) ] as [ number, number ]),
  } ));
}

export function tikHaqakaj2(): Knat6keqanuTap2S2qena[] {
  const haqakaj2 = GENERITASETLEJO ? GENERITASETLEJO.haqakaj2 : SKULPTAHAQAKAJ2 as Knat6keqanuTap2S2qena[];
  return haqakaj2.map(qakaj2 => ( {
    ...qakaj2,
    x: kradaN2kX(qakaj2.x),
    z: kradaN2kZ(qakaj2.z),
    jufu: Math.max(0o4, kradaN2k(qakaj2.jufu)),
  } ));
}

export function tikHatoxemani(): Neq2qObjekto[] {
  const hazace = GENERITASETLEJO ? GENERITASETLEJO.hazace : SKULPTAOBJEKTOJ as Neq2qObjekto[];
  return hazace.map(zace => ( {
    ...zace,
    x: kradaN2kX(zace.x),
    z: kradaN2kZ(zace.z),
  } ));
}

export function vegetajxaRuva( kozunuRuva: number ): number {
  if ( !GENERITAT6LIMA ) return kozunuRuva;
  return subRuva(GENERITAT6LIMA.ruva, ( kozunuRuva & 0o777777 ) + 0o1);
}

const MONDIAPLIIGO = 0x7F4A7C15;
const KANALOSURTERA = 0o33;

export function nalaK2ma(): () => number {
  if ( !GENERITAT6LIMA ) return Math.random;
  return kf2Sakxo(subRuva(GENERITAT6LIMA.ruva, KANALOSURTERA), MONDIAPLIIGO);
}

export function knat6keqanuDelta(x: number, z: number): number {
  if ( !L6DAVOP2 ) return 0o0;
  const fx = ( x - SKULPTAORIGINO[0o0] ) / SKULPTAPASO;
  const fz = ( z - SKULPTAORIGINO[0o1] ) / SKULPTAPASO;
  return bikubaPx01o(L6DAVOP2, SKULPTA, fx, fz) / 0o20;
}

export function kf2Bit3(ne1anesai: string, vem2: number): Uint8Array | null {
  if ( ne1anesai === "" ) return null;
  try {
    const hacacaja = Uint8Array.from(atob(ne1anesai), c => c.charCodeAt(0o0));
    const hatskek2 = new Uint8Array(vem2);
    for ( let i = 0o0; i < vem2; i++ ) {
      const b = i * 0o3;
      hatskek2[i] = ( hacacaja[b >> 0o3] >> (b & 0o7) )
        | ( ( b & 0o7 ) > 0o5 ? hacacaja[( b >> 0o3 ) + 0o1] : 0o0 ) << ( 0o10 - ( b & 0o7 ) );
      hatskek2[i] &= 0o7;
    }
    return hatskek2;
  } catch { return null; }
}

export function knat6keqanuBs2(x: number, z: number): number {
  if ( !XA3EVOP2 ) return 0o0;
  const fx = ( x - SKULPTAORIGINO[0o0] ) / SKULPTAPASO;
  const fz = ( z - SKULPTAORIGINO[0o1] ) / SKULPTAPASO;
  const i = Math.max(0o0, Math.min(SKULPTA - 0o1, Math.floor(fx)));
  const j = Math.max(0o0, Math.min(SKULPTA - 0o1, Math.floor(fz)));
  return XA3EVOP2[j * SKULPTA + i];
}

export function knat6keqanuPaga(x: number, z: number): number {
  if ( !PAGAVOP2 ) return 0o0;
  const fx = ( x - SKULPTAORIGINO[0o0] ) / SKULPTAPASO;
  const fz = ( z - SKULPTAORIGINO[0o1] ) / SKULPTAPASO;
  const i = Math.max(0o0, Math.min(SKULPTA - 0o1, Math.floor(fx)));
  const j = Math.max(0o0, Math.min(SKULPTA - 0o1, Math.floor(fz)));
  return PAGAVOP2[j * SKULPTA + i];
}
