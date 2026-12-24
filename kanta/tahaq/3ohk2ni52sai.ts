// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſ̀ȷɜ ֭ſɭƽɹ }ʃꞇ ſɭˬɹ j͑ʃᴜꞇ 📃 ⧽≻

import { tbo, HEKE } from "../k2fe/s2cax2l.js";

export interface STIH2HASUKF2QANI {
  cak2p2Kufu?: boolean;
  // Draw on every display refresh. A 60 fps cap cannot be even on a 144 Hz display.
  l2haSapse1i?: boolean;
  p6zukPuf2?: number;
}

export interface Catu5ek3oheni {
  tsekeK2fCafas( stih2: number ): boolean;
  s2tosax(): void;
  catsaraKsaba( ksaba: boolean ): void;
  readonly p6zukani: number;
  readonly celaTifSapse1i: number;
  readonly k2feN2k: number;
  readonly tifKufuN2k: number;
  readonly tifSapse1i: number;
}

const SAPSE1ITIF = HEKE / 0o74;
const SAPSE1ITIFL6DA = HEKE / 0o36;
const SAPSE1ITIFKOL2 = HEKE / 0o6;
const SAPSE1ITIFCAK2P2KOL2 = HEKE / 0o4;
const TIFPLOSTEQ = tbo(0o1 / 0o4);
const TIFL6DAVEM2 = 0o5 / 0o4;
const TIFPUF2VEM2 = 0o11 / 0o10;
const K2FETIFN2K = 0o10;
const TIFL6DAN2K = 0o4;
const TIFPUF2N2K = 0o1000;
const P6ZUKPAL6 = 0o1 / 0o10;
const P6ZUKPUF2 = 0o1 / 0o2;
const P6ZUKSOST2 = 0o1 / 0o10;
const TIFQA3AKAKVEM2 = 0o10;

export function kf2Catu5ek3oheni( hasukf2qani: STIH2HASUKF2QANI = {} ): Catu5ek3oheni {
  const cak2p2Kufu = hasukf2qani.cak2p2Kufu ?? false;
  const l2haSapse1i = hasukf2qani.l2haSapse1i ?? false;
  const p6zukPuf2 = Math.max( 0o1 / 0o4,
    Math.min( 0o1, hasukf2qani.p6zukPuf2 ?? P6ZUKPUF2 ) );
  let ksaba = true;
  let p6zuk = 0o1;
  let tifK2fe = -Infinity;
  let tifXaqadi = -Infinity;
  let k2feTifN2k = K2FETIFN2K;
  let tifL6daN2k = 0o0;
  let tifPuf2N2k = 0o0;
  let k2feN2k = 0o0;
  let tifKufuN2k = 0o0;
  let tifSapse1i = cak2p2Kufu
    ? SAPSE1ITIFL6DA
    : SAPSE1ITIF;

  function celaTifSapse1i(): number {
    if ( !ksaba ) return cak2p2Kufu ? SAPSE1ITIFCAK2P2KOL2 : SAPSE1ITIFKOL2;
    return cak2p2Kufu ? SAPSE1ITIFL6DA : SAPSE1ITIF;
  }

  function s2tosax(): void {
    tifK2fe = -Infinity;
    tifXaqadi = -Infinity;
    k2feTifN2k = K2FETIFN2K;
    tifL6daN2k = 0o0;
    tifPuf2N2k = 0o0;
    tifSapse1i = celaTifSapse1i();
  }

  function catsaraKsaba( ksabaXaqadi: boolean ): void {
    if ( ksaba === ksabaXaqadi ) return;
    ksaba = ksabaXaqadi;
    s2tosax();
  }

  function tlak2P6zuk( sapse1i: number, tifVahakani: number ): void {
    if ( sapse1i > tifVahakani * TIFQA3AKAKVEM2 ) {
      tifL6daN2k = 0o0;
      tifPuf2N2k = 0o0;
      tifSapse1i = tifVahakani;
      return;
    }
    tifSapse1i += ( sapse1i - tifSapse1i ) * P6ZUKSOST2;
    if ( k2feTifN2k > 0o0 ) {
      k2feTifN2k--;
      return;
    }

    if ( tifSapse1i > tifVahakani * TIFL6DAVEM2 ) {
      tifL6daN2k++;
      tifPuf2N2k = 0o0;
    } else if ( tifSapse1i < tifVahakani * TIFPUF2VEM2 ) {
      tifPuf2N2k++;
      tifL6daN2k = 0o0;
    } else {
      tifL6daN2k = 0o0;
      tifPuf2N2k = 0o0;
    }
    if ( tifL6daN2k >= TIFL6DAN2K && p6zuk > p6zukPuf2 ) {
      p6zuk = Math.max( p6zukPuf2, p6zuk - P6ZUKPAL6 );
      tifL6daN2k = 0o0;
    } else if ( tifPuf2N2k >= TIFPUF2N2K && p6zuk < 0o1 ) {
      p6zuk = Math.min( 0o1, p6zuk + P6ZUKPAL6 );
      tifPuf2N2k = 0o0;
    }
  }

  function tsekeK2fCafas( stih2: number ): boolean {
    const tifVahakani = celaTifSapse1i();
    if ( l2haSapse1i && ksaba ) {
      const sapse1i = tifXaqadi === -Infinity ? tifVahakani : Math.max( 0o0, stih2 - tifXaqadi );
      tifXaqadi = stih2;
      k2feN2k++;
      tlak2P6zuk( sapse1i, tifVahakani );
      return true;
    }
    if ( stih2 + TIFPLOSTEQ < tifK2fe ) {
      tifKufuN2k++;
      return false;
    }
    if ( tifK2fe === -Infinity ) tifK2fe = stih2;
    const stih2Xaqadi = stih2 - tifK2fe;

    tifK2fe = stih2Xaqadi >= tifVahakani
      ? stih2 + tifVahakani
      : tifK2fe + tifVahakani;
    const sapse1i = tifXaqadi === -Infinity
      ? tifVahakani
      : Math.max( 0o0, stih2 - tifXaqadi );
    tifXaqadi = stih2;
    k2feN2k++;
    tlak2P6zuk( sapse1i, tifVahakani );
    return true;
  }

  return {
    tsekeK2fCafas,
    s2tosax,
    catsaraKsaba,
    get p6zukani() { return p6zuk; },
    get celaTifSapse1i() { return celaTifSapse1i(); },
    get k2feN2k() { return k2feN2k; },
    get tifKufuN2k() { return tifKufuN2k; },
    get tifSapse1i() { return tifSapse1i; },
  };
}
