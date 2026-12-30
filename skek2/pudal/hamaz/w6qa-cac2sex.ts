// ≺⧼ ſןᴜ ɭʃᴜ ʌ ſɭэ ɭʃᴜ ʌ j͑ʃͷ̗ᴜͷ̗ 👄 ⧽≻

import * as THREE from "three";
import { weh2Ruva } from "../../p6kpu/haweh2.js";

export type W6qaN2k = readonly [ sefi: number, l6da: number ];

const k2fWeh2 = ( weh2: number, hasost2: readonly [ number, number, number ] ): number =>
  [ 0o20, 0o10, 0o0 ].reduce(( koto, kek, bahaskek2 ) => koto | Math.max(0o0, Math.min(0o370, ( weh2 >> kek & 0o377 ) + hasost2[bahaskek2])) << kek, 0o0);

const HACAC2SEX = new Map<string, THREE.CanvasTexture>();

export function kf2Cac2sex( ca3aq: string, sefini: number, l6da: number, k2f: ( qa5esc2: CanvasRenderingContext2D ) => void, weh2Raqa: THREE.ColorSpace = THREE.SRGBColorSpace ): THREE.CanvasTexture {
  const cac2sexTlaq = HACAC2SEX.get(ca3aq);
  if ( cac2sexTlaq ) return cac2sexTlaq;
  const qa5esc2Hakek = document.createElement("canvas");
  qa5esc2Hakek.width = sefini; qa5esc2Hakek.height = l6da;
  const qa5esc2 = qa5esc2Hakek.getContext("2d")!;
  qa5esc2.lineCap = "round";
  qa5esc2.lineJoin = "round";
  k2f(qa5esc2);
  const cac2sex = new THREE.CanvasTexture(qa5esc2Hakek);
  cac2sex.colorSpace = weh2Raqa;
  cac2sex.anisotropy = 0o10;
  HACAC2SEX.set(ca3aq, cac2sex);
  return cac2sex;
}

// ⟨ j͑ʃᴜƽ 📃 ⟩
export function k2fSak( qa5esc2: CanvasRenderingContext2D, weh2: number, sefini: number, han2k: readonly W6qaN2k[] ): void {
  qa5esc2.strokeStyle = weh2Ruva(weh2);
  qa5esc2.lineWidth = sefini;
  qa5esc2.beginPath();
  qa5esc2.moveTo(...han2k[0o0]);
  for ( let kek = 0o1; kek < han2k.length - 0o1; kek++ ) {
    const [ sefi, l6da ] = han2k[kek], [ sefiKoto, l6daKoto ] = han2k[kek + 0o1], kotoP2sa = kek === han2k.length - 0o2;
    qa5esc2.quadraticCurveTo(sefi, l6da, kotoP2sa ? sefiKoto : ( sefi + sefiKoto ) / 0o2, kotoP2sa ? l6daKoto : ( l6da + l6daKoto ) / 0o2);
  }
  if ( han2k.length === 0o2 ) qa5esc2.lineTo(...han2k[0o1]);
  qa5esc2.stroke();
}

function k2fRaqa( qa5esc2: CanvasRenderingContext2D, weh2: number, han2k: readonly W6qaN2k[] ): void {
  qa5esc2.fillStyle = weh2Ruva(weh2);
  qa5esc2.beginPath();
  for ( const n2k of han2k ) qa5esc2.lineTo(...n2k);
  qa5esc2.closePath();
  qa5esc2.fill();
}

export function k2fRaqaFkabe( qa5esc2: CanvasRenderingContext2D, weh2: number | string, han2k: readonly W6qaN2k[] ): void {
  const sost2 = ( kek: number ): W6qaN2k => {
    const [ sefi, l6da ] = han2k[kek % han2k.length], [ sefiKoto, l6daKoto ] = han2k[( kek + 0o1 ) % han2k.length];
    return [ ( sefi + sefiKoto ) / 0o2, ( l6da + l6daKoto ) / 0o2 ];
  };
  qa5esc2.fillStyle = typeof weh2 === "number" ? weh2Ruva(weh2) : weh2;
  qa5esc2.beginPath();
  qa5esc2.moveTo(...sost2(0o0));
  for ( let kek = 0o1; kek <= han2k.length; kek++ ) qa5esc2.quadraticCurveTo(...han2k[kek % han2k.length], ...sost2(kek));
  qa5esc2.closePath();
  qa5esc2.fill();
}

// ⟪ ſןᴜ ɭʃᴜ 📃 ⟫

const PATASEFINI = 0o2000, PATAL6DA = 0o400, PATAFUS = 0o54/0o100, FUSWEH2 = 0x280810;
const PATAWEH2 = [ 0o10, -0o30, -0o20 ] as const, HUNANUSOST2 = [ -0o20, -0o20, -0o20 ] as const, TSIJESOST2 = [ 0o20, 0o20, 0o20 ] as const;

type HaN2k = readonly ( readonly [ sefi: number, vem2: number ] )[];
const TLAKAKSOST2: HaN2k = [ [ 0o0, 0o24/0o100 ], [ 0o7/0o100, 0o20/0o100 ], [ 0o15/0o100, 0o14/0o100 ], [ 0o30/0o100, 0o20/0o100 ], [ 0o44/0o100, 0o27/0o100 ], [ 0o50/0o100, 0o42/0o100 ], [ 0o32/0o100, 0o44/0o100 ], [ 0o15/0o100, 0o42/0o100 ], [ 0o0, 0o46/0o100 ] ];
const TLAKAKTSIJE: HaN2k = [ [ 0o5/0o100, 0o27/0o100 ], [ 0o13/0o100, 0o22/0o100 ], [ 0o22/0o100, 0o23/0o100 ], [ 0o32/0o100, 0o30/0o100 ] ];
const XAQADISOST2: HaN2k = [ [ 0o0, 0o46/0o100 ], [ 0o15/0o100, 0o43/0o100 ], [ 0o33/0o100, 0o44/0o100 ], [ 0o32/0o100, 0o30/0o100 ], [ 0o20/0o100, 0o13/0o100 ], [ 0o0, 0o10/0o100 ] ];
const XAQADITSIJE: HaN2k = [ [ -0o22/0o100, 0o36/0o100 ], [ -0o10/0o100, 0o32/0o100 ], [ 0o10/0o100, 0o32/0o100 ], [ 0o22/0o100, 0o36/0o100 ] ];

export const pataCac2sex = ( ceqWeh2: number ): THREE.CanvasTexture => kf2Cac2sex("pata:" + ceqWeh2, PATASEFINI, PATAL6DA * 0o2, qa5esc2 => {
  const weh2 = k2fWeh2(ceqWeh2, PATAWEH2), sost2Weh2 = k2fWeh2(weh2, TSIJESOST2), hunanuWeh2 = k2fWeh2(weh2, HUNANUSOST2);
  for ( const tlakakP2sa of [ true, false ] ) {
    const n2k = ( [ sefi, vem2 ]: readonly [ number, number ] ): W6qaN2k => [ ( sefi + 0o1 ) / 0o2 * PATASEFINI, PATAL6DA * ( ( tlakakP2sa ? 0o1 : 0o2 ) - vem2 ) ];
    const k2fSost2 = ( han2k: HaN2k ): void => k2fRaqaFkabe(qa5esc2, sost2Weh2, [ ...han2k, ...han2k.slice(0o1, -0o1).reverse().map(( [ sefi, vem2 ] ) => [ -sefi, vem2 ] as const) ].map(n2k));
    k2fRaqa(qa5esc2, weh2, ( [ [ -0o1, 0o0 ], [ 0o1, 0o0 ], [ 0o1, 0o1 ], [ -0o1, 0o1 ] ] as const ).map(n2k));
    // ⟨ ſןᴜ ɭʃᴜ ʌ j͑ʃᴜƽ 📃 ⟩
    k2fSost2(tlakakP2sa ? TLAKAKSOST2 : XAQADISOST2);
    for ( const sak of tlakakP2sa ? [ -0o1, 0o1 ].map(c2w2q => TLAKAKTSIJE.map(( [ sefi, vem2 ] ) => [ c2w2q * sefi, vem2 ] as const)) : [ XAQADITSIJE ] ) k2fSak(qa5esc2, k2fWeh2(sost2Weh2, TSIJESOST2), 0o30, sak.map(n2k));
    // ⟨ ſɟɹ ֭ſɭɹ ʌ j͑ʃɔ ſןᴜ ɭʃᴜ 📃 ⟩
    for ( const [ fusWeh2, vem2, sefi ] of [ [ hunanuWeh2, PATAFUS + 0o1/0o100, 0o1 ], [ FUSWEH2, PATAFUS + 0o5/0o100, 0o1 ], [ FUSWEH2, PATAFUS, 0o54/0o100 ] ] ) k2fRaqa(qa5esc2, fusWeh2, ( [ [ -sefi, vem2 ], [ sefi, vem2 ], [ sefi, 0o1 ], [ -sefi, 0o1 ] ] as const ).map(n2k));
    k2fSak(qa5esc2, FUSWEH2, 0o20, ( [ [ -0o54/0o100, PATAFUS ], [ 0o54/0o100, PATAFUS ] ] as const ).map(n2k));
  }
});

// ⟪ ſɭэ ɭʃᴜ 📃 ⟫

export const k6taCac2sex = (): THREE.CanvasTexture => kf2Cac2sex("k6ta", 0o100, 0o200, qa5esc2 => {
  k2fRaqa(qa5esc2, 0xe8e0d0, [ [ 0o0, 0o0 ], [ 0o100, 0o0 ], [ 0o100, 0o200 ], [ 0o0, 0o200 ] ]);
  const hunanuN2k = ( l6da: number ): W6qaN2k[] => Array.from({ length: 0o21 }, ( s2tona, kek ) => [ kek * 0o4, l6da - 0o14 * Math.sin(kek / 0o20 * Math.PI) ]);
  k2fRaqa(qa5esc2, 0xd0c8b0, [ ...hunanuN2k(0o74), [ 0o100, 0o0 ], [ 0o0, 0o0 ] ]);
  k2fSak(qa5esc2, 0xf8f8f0, 0o10, [ [ 0o26, 0o114 ], [ 0o24, 0o130 ], [ 0o26, 0o145 ] ]);
});

// ⟪ j͑ʃͷ̗ᴜͷ̗ 📃 ⟫

export const slalCac2sex = (): THREE.CanvasTexture => kf2Cac2sex("slal", 0o400, 0o400, qa5esc2 => {
  k2fRaqa(qa5esc2, 0xa84850, [ [ 0o0, 0o0 ], [ 0o400, 0o0 ], [ 0o400, 0o400 ], [ 0o0, 0o400 ] ]);
  for ( const c2w2q of [ -0o1, 0o1 ] ) {
    k2fSak(qa5esc2, 0x903840, 0o50, [ [ 0o200 + c2w2q * 0o174, 0o0 ], [ 0o200 + c2w2q * 0o164, 0o200 ], [ 0o200 + c2w2q * 0o134, 0o400 ] ]);
    k2fSak(qa5esc2, 0xc06870, 0o20, [ [ 0o200 + c2w2q * 0o54, 0o220 ], [ 0o200 + c2w2q * 0o64, 0o260 ], [ 0o200 + c2w2q * 0o54, 0o320 ] ]);
  }
  k2fRaqa(qa5esc2, 0x702830, [ [ 0o0, 0o0 ], [ 0o400, 0o0 ], [ 0o400, 0o60 ], [ 0o300, 0o104 ], [ 0o200, 0o114 ], [ 0o100, 0o104 ], [ 0o0, 0o60 ] ]);
  k2fSak(qa5esc2, 0x883038, 0o16, [ [ 0o200, 0o0 ], [ 0o204, 0o160 ], [ 0o200, 0o330 ] ]);
});
