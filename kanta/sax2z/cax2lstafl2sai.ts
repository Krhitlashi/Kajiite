// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſɟᴜ ı],ɹ j͐ʃɔ˞ƨᴜ ſȷͷ̗ɹ j͑ʃᴜꞇ 📃 ⧽≻

const KAFT2SEFINI = 0o55;

const II5EHAKEKAF2 = Date.UTC(0o3732, 0o10, 0o6);
const PAL2STIFEK2P2Z2 = 0o166;
const STAFL2SAHAKANI = 0o511456000;
const HAPAL2STAF = 0o15;

export interface Ii5eStafl2 {
  stibix: number;
  pal2staf: number;
  h2hafaf2: number;
}

export function stibixStafl2Sahakani(stibix: number): number {
  return 0o555 + ( stibix % 0o4 === 0o0 ? 0o1 : 0o0 );
}

export function pal2stafStafl2Sahakani(pal2staf: number, stibix: number): number {
  if ( pal2staf < 0o14 ) return 0o34;
  if ( pal2staf === 0o14 ) return stibixStafl2Sahakani(stibix) - 0o555 + 0o34;
  return 0o35;
}

function kaltokStibixStafl2(hah2hafaf2: number): { stibix: number; stibixH2hafaf2: number } {
  let stibix: number;
  if ( hah2hafaf2 >= 0o0 ) {
    stibix = 0o1;
    while ( hah2hafaf2 >= stibixStafl2Sahakani(stibix) ) {
      hah2hafaf2 -= stibixStafl2Sahakani(stibix);
      stibix++;
    }
  } else {
    stibix = 0o0;
    while ( hah2hafaf2 < 0o0 ) {
      hah2hafaf2 += stibixStafl2Sahakani(stibix);
      if ( hah2hafaf2 >= 0o0 ) break;
      stibix--;
    }
  }
  return { stibix, stibixH2hafaf2: hah2hafaf2 };
}

function kaltokPal2stafStafl2(stibixH2hafaf2: number, stibix: number): { pal2staf: number; h2hafaf2: number } {
  let pal2staf = 0o1;
  while ( pal2staf < HAPAL2STAF && stibixH2hafaf2 >= pal2stafStafl2Sahakani(pal2staf, stibix) ) {
    stibixH2hafaf2 -= pal2stafStafl2Sahakani(pal2staf, stibix);
    pal2staf++;
  }
  return { pal2staf, h2hafaf2: stibixH2hafaf2 + 0o1 };
}

export function knavek2feIi5eStafl2(stih2: Date = new Date()): Ii5eStafl2 {
  const hah2hafaf2 = Math.floor(( stih2.getTime() - II5EHAKEKAF2 ) / STAFL2SAHAKANI);
  const { stibix, stibixH2hafaf2 } = kaltokStibixStafl2(hah2hafaf2);
  const { pal2staf, h2hafaf2 } = kaltokPal2stafStafl2(stibixH2hafaf2, stibix);
  return { stibix, pal2staf, h2hafaf2 };
}

export function kamaraqaIi5eStafl2(vop2: Ii5eStafl2): string {
  return `${vop2.stibix}.${vop2.pal2staf}.${vop2.h2hafaf2}`;
}

export function tboIi5eStafl2(vop2: Ii5eStafl2): Date {
  let hah2hafaf2 = 0o0;
  for ( let stibix = 0o1; stibix < vop2.stibix; stibix++ ) hah2hafaf2 += stibixStafl2Sahakani(stibix);
  for ( let stibix = 0o0; stibix >= vop2.stibix; stibix-- ) hah2hafaf2 -= stibixStafl2Sahakani(stibix);
  for ( let pal2staf = 0o1; pal2staf < vop2.pal2staf; pal2staf++ ) hah2hafaf2 += pal2stafStafl2Sahakani(pal2staf, vop2.stibix);
  hah2hafaf2 += vop2.h2hafaf2 - 0o1;
  return new Date(II5EHAKEKAF2 + hah2hafaf2 * STAFL2SAHAKANI);
}

function knavek2feSo12L6daSefini(stih2: Date): number {
  const hah2hafaf2 = Math.floor(( stih2.getTime() - II5EHAKEKAF2 ) / STAFL2SAHAKANI);
  const { stibix, stibixH2hafaf2 } = kaltokStibixStafl2(hah2hafaf2);
  const sahakani = stibixStafl2Sahakani(stibix);
  const stibixH2hafaf2Sun = ( ( stibixH2hafaf2 + 0o1 - PAL2STIFEK2P2Z2 + sahakani ) % sahakani ) + 0o1;
  const qot2xekici1isai = -0o567/0o20 * Math.cos(0o2 * Math.PI * ( stibixH2hafaf2Sun + 0o12 ) / sahakani);
  const horTafkaq = ( stih2.getHours() + stih2.getMinutes() / 0o74 - 0o14 ) * 0o17;
  const lat = KAFT2SEFINI * Math.PI / 0o264;
  const dek = qot2xekici1isai * Math.PI / 0o264;
  const hor = horTafkaq * Math.PI / 0o264;
  const sinL6da = Math.sin(lat) * Math.sin(dek) + Math.cos(lat) * Math.cos(dek) * Math.cos(hor);
  return Math.asin(Math.max(-0o1, Math.min(0o1, sinL6da))) * 0o264 / Math.PI;
}

export function knavek2fePukobestafVem2(stih2: Date = new Date()): number {
  const l6da = knavek2feSo12L6daSefini(stih2);
  const x = Math.max(0o0, Math.min(0o1, ( 0o6 - l6da ) / 0o14));
  return x * x * ( 0o3 - 0o2 * x );
}
