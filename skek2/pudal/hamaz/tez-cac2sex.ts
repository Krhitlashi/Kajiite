// ≺⧼ ɭʃɔƴ ʌ ſɭꞇ ı],ɹ 📃 ⧽≻

import * as THREE from "three";
import { weh2Ruva } from "../../p6kpu/haweh2.js";
import { k2fRaqaFkabe, k2fSak, kf2Cac2sex, type W6qaN2k } from "./w6qa-cac2sex.js";

const TEZCAC2SEX = 0o2000, TEZRAQA = 0o30, TEZL6DA = 0o17, LUKFENURAQA = 0o26/0o10;

// ⟨ ɭʃɔƴ ʌ ſɟɔȝ 📃 ⟩
export const vefalTezQan2k = ( sefi: number, l6da: number ): [ number, number ] =>
  [ ( Math.max(-0o1, Math.min(0o1, sefi * 0o2 / TEZRAQA)) + 0o1 ) / 0o4, Math.max(0o0, Math.min(0o1, ( l6da + TEZL6DA ) / TEZRAQA)) ];

// ⟨ j͐ʃw ſɭʞɔ }ʃw ʌ ſɟɔȝ 📃 ⟩
export const vefalLukfenuQan2k = ( sefi: number, l6da: number ): [ number, number ] =>
  [ 0o3/0o4 + sefi / LUKFENURAQA / 0o4, 0o1/0o2 + l6da / LUKFENURAQA ];

const tezN2k = ( [ sefi, l6da ]: W6qaN2k ): W6qaN2k => [ ( sefi / TEZRAQA + 0o1/0o2 ) * TEZCAC2SEX, ( 0o1 - ( l6da + TEZL6DA ) / TEZRAQA ) * TEZCAC2SEX ];
const lukfenuN2k = ( [ sefi, l6da ]: W6qaN2k ): W6qaN2k => [ ( sefi / LUKFENURAQA / 0o2 + 0o3/0o2 ) * TEZCAC2SEX, ( 0o1/0o2 - l6da / LUKFENURAQA ) * TEZCAC2SEX ];

// ⟨ }ʃᴜƴ ꞁȷ̀ᴜ }ʃw 📃 ⟩
const NAZANUSAK: readonly W6qaN2k[] = [ [ 0o0, 0o74/0o100 ], [ 0o16/0o100, 0o60/0o100 ], [ 0o23/0o100, 0o24/0o100 ], [ 0o32/0o100, -0o42/0o100 ], [ 0o41/0o100, -0o124/0o100 ], [ 0o54/0o100, -0o201/0o100 ], [ 0o73/0o100, -0o251/0o100 ], [ 0o117/0o100, -0o320/0o100 ], [ 0o142/0o100, -0o356/0o100 ], [ 0o164/0o100, -0o407/0o100 ], [ 0o176/0o100, -0o440/0o100 ], [ 0o171/0o100, -0o471/0o100 ], [ 0o153/0o100, -0o520/0o100 ], [ 0o124/0o100, -0o524/0o100 ], [ 0o64/0o100, -0o524/0o100 ], [ 0o34/0o100, -0o524/0o100 ], [ 0o0, -0o526/0o100 ] ];
const NAZANUSOST2: readonly W6qaN2k[] = [ [ 0o0, -0o73/0o100 ], [ 0o15/0o100, -0o101/0o100 ], [ 0o24/0o100, -0o150/0o100 ], [ 0o36/0o100, -0o232/0o100 ], [ 0o55/0o100, -0o313/0o100 ], [ 0o70/0o100, -0o351/0o100 ], [ 0o77/0o100, -0o404/0o100 ], [ 0o63/0o100, -0o412/0o100 ], [ 0o61/0o100, -0o423/0o100 ], [ 0o63/0o100, -0o442/0o100 ], [ 0o55/0o100, -0o461/0o100 ], [ 0o26/0o100, -0o475/0o100 ], [ 0o0, -0o505/0o100 ] ];
const NAZANUTSIJE: readonly W6qaN2k[] = [ [ 0o0, -0o213/0o100 ], [ 0o11/0o100, -0o225/0o100 ], [ 0o15/0o100, -0o256/0o100 ], [ 0o26/0o100, -0o313/0o100 ], [ 0o35/0o100, -0o351/0o100 ], [ 0o37/0o100, -0o402/0o100 ], [ 0o30/0o100, -0o423/0o100 ], [ 0o13/0o100, -0o435/0o100 ], [ 0o0, -0o440/0o100 ] ];
// ⟨ }ʃᴜƴ ꞁȷ̀ᴜ }ʃw ʌ ɽ͑ʃ'ᴜ ſ͕ɭᴜ 📃 ⟩
const NAZANUP2SOMANISAK: readonly W6qaN2k[] = [ [ 0o117/0o100, -0o357/0o100 ], [ 0o132/0o100, -0o362/0o100 ], [ 0o152/0o100, -0o407/0o100 ], [ 0o162/0o100, -0o440/0o100 ], [ 0o155/0o100, -0o471/0o100 ], [ 0o135/0o100, -0o510/0o100 ], [ 0o120/0o100, -0o504/0o100 ], [ 0o136/0o100, -0o463/0o100 ], [ 0o117/0o100, -0o445/0o100 ], [ 0o105/0o100, -0o432/0o100 ], [ 0o121/0o100, -0o421/0o100 ] ];
const NAZANUP2SOMANITSIJE: readonly W6qaN2k[] = [ [ 0o135/0o100, -0o410/0o100 ], [ 0o142/0o100, -0o433/0o100 ] ];
// ⟨ j͑ʃɜ ſɭ,ᴜ v ſןᴜ ɭʃᴜ j͑ʃᴜꞇ 📃 ⟩
const PATASAK: readonly W6qaN2k[] = [ [ 0o11/0o100, -0o533/0o100 ], [ 0o16/0o100, -0o550/0o100 ], [ 0o26/0o100, -0o573/0o100 ], [ 0o37/0o100, -0o622/0o100 ], [ 0o32/0o100, -0o624/0o100 ], [ 0o22/0o100, -0o576/0o100 ], [ 0o13/0o100, -0o554/0o100 ] ];
// ⟨ ɭʃɹ ʃᴜ }ʃw ʌ ֭ſɭw }ʃᴜ }ʃw 📃 ⟩
const T2BANUHUNANU: readonly W6qaN2k[] = [ [ 0o40/0o100, -0o223/0o100 ], [ 0o45/0o100, -0o140/0o100 ], [ 0o64/0o100, -0o55/0o100 ], [ 0o115/0o100, 0o20/0o100 ], [ 0o160/0o100, 0o75/0o100 ], [ 0o246/0o100, 0o123/0o100 ], [ 0o355/0o100, 0o135/0o100 ], [ 0o472/0o100, 0o120/0o100 ], [ 0o546/0o100, 0o55/0o100 ], [ 0o463/0o100, 0o75/0o100 ], [ 0o355/0o100, 0o103/0o100 ], [ 0o263/0o100, 0o63/0o100 ], [ 0o215/0o100, 0o23/0o100 ], [ 0o166/0o100, -0o40/0o100 ], [ 0o146/0o100, -0o132/0o100 ], [ 0o140/0o100, -0o223/0o100 ], [ 0o126/0o100, -0o306/0o100 ], [ 0o75/0o100, -0o340/0o100 ] ];

// ⟨ j͐ʃw ſɭʞɔ }ʃw 📃 ⟩
const LUKFENUSOST2N2K: readonly W6qaN2k[] = [ [ 0o26/0o100, 0o71/0o100 ], [ 0o51/0o100, 0o64/0o100 ], [ 0o60/0o100, 0o55/0o100 ], [ 0o63/0o100, 0o40/0o100 ], [ 0o61/0o100, 0o24/0o100 ], [ 0o52/0o100, 0o3/0o100 ], [ 0o41/0o100, -0o13/0o100 ], [ 0o32/0o100, -0o26/0o100 ], [ 0o33/0o100, -0o40/0o100 ], [ 0o32/0o100, -0o53/0o100 ], [ 0o17/0o100, -0o61/0o100 ], [ -0o5/0o100, -0o63/0o100 ], [ -0o25/0o100, -0o56/0o100 ], [ -0o35/0o100, -0o50/0o100 ], [ -0o40/0o100, -0o35/0o100 ], [ -0o40/0o100, -0o26/0o100 ], [ -0o27/0o100, -0o16/0o100 ], [ -0o16/0o100, -0o5/0o100 ], [ -0o20/0o100, 0o0 ], [ -0o34/0o100, 0o6/0o100 ], [ -0o45/0o100, 0o17/0o100 ], [ -0o46/0o100, 0o26/0o100 ], [ -0o43/0o100, 0o37/0o100 ], [ -0o35/0o100, 0o50/0o100 ], [ -0o15/0o100, 0o63/0o100 ], [ 0o6/0o100, 0o70/0o100 ] ];
const LUKFENUTERU: readonly W6qaN2k[] = [ [ -0o53/0o100, 0o3/0o100 ], [ -0o36/0o100, -0o4/0o100 ], [ -0o36/0o100, -0o10/0o100 ], [ -0o43/0o100, -0o16/0o100 ], [ -0o53/0o100, -0o20/0o100 ], [ -0o60/0o100, -0o16/0o100 ], [ -0o63/0o100, -0o6/0o100 ], [ -0o63/0o100, -0o0 ] ];
export const LUKFENUHASAK: readonly ( readonly W6qaN2k[] )[] = [
  [ [ -0o23/0o100, 0o42/0o100 ], [ -0o14/0o100, 0o50/0o100 ], [ 0o4/0o100, 0o56/0o100 ], [ 0o27/0o100, 0o60/0o100 ], [ 0o41/0o100, 0o54/0o100 ], [ 0o46/0o100, 0o43/0o100 ], [ 0o44/0o100, 0o36/0o100 ], [ 0o36/0o100, 0o32/0o100 ] ],
  [ [ -0o23/0o100, 0o15/0o100 ], [ -0o11/0o100, 0o22/0o100 ], [ 0o7/0o100, 0o25/0o100 ], [ 0o27/0o100, 0o22/0o100 ], [ 0o33/0o100, 0o13/0o100 ], [ 0o32/0o100, 0o2/0o100 ], [ 0o14/0o100, -0o6/0o100 ], [ -0o4/0o100, -0o17/0o100 ], [ -0o23/0o100, -0o30/0o100 ] ],
  [ [ -0o20/0o100, -0o37/0o100 ], [ -0o20/0o100, -0o47/0o100 ], [ -0o13/0o100, -0o53/0o100 ], [ 0o1/0o100, -0o54/0o100 ], [ 0o15/0o100, -0o52/0o100 ], [ 0o20/0o100, -0o43/0o100 ], [ 0o17/0o100, -0o33/0o100 ], [ 0o13/0o100, -0o24/0o100 ] ],
];
const LUKFENUTSIJE: readonly ( readonly W6qaN2k[] )[] = [ [ [ -0o6/0o100, 0o34/0o100 ], [ 0o6/0o100, 0o43/0o100 ], [ 0o24/0o100, 0o41/0o100 ], [ 0o22/0o100, 0o33/0o100 ], [ 0o6/0o100, 0o32/0o100 ] ], [ [ 0o3/0o100, 0o15/0o100 ], [ 0o15/0o100, 0o11/0o100 ], [ 0o13/0o100, 0o1/0o100 ], [ 0o1/0o100, -0o2/0o100 ], [ -0o5/0o100, 0o4/0o100 ], [ -0o10/0o100, 0o10/0o100 ] ] ];

const pukazWeh2 = ( vem2: number ): number => 0x808080 + vem2 * 0x202020;

// ⟪ ɭʃɔƴ ʌ ſɭꞇ ı],ɹ 📃 ⟫

export const tezCac2sex = (): THREE.CanvasTexture => kf2Cac2sex("tez", TEZCAC2SEX * 0o2, TEZCAC2SEX, qa5esc2 => {
  const c2w2qN2k = ( han2k: readonly W6qaN2k[], c2w2q: number ): W6qaN2k[] => han2k.map(( [ sefi, l6da ] ) => tezN2k([ sefi * c2w2q, l6da ]));
  const k2fSost2 = ( vem2: number, han2k: readonly W6qaN2k[] ): void => k2fRaqaFkabe(qa5esc2, pukazWeh2(vem2), [ ...c2w2qN2k(han2k, 0o1), ...c2w2qN2k(han2k.slice(0o1, -0o1), -0o1).reverse() ]);
  qa5esc2.fillStyle = weh2Ruva(pukazWeh2(0o0));
  qa5esc2.fillRect(0o0, 0o0, TEZCAC2SEX * 0o2, TEZCAC2SEX);
  for ( const c2w2q of [ -0o1, 0o1 ] ) k2fRaqaFkabe(qa5esc2, pukazWeh2(0o1), c2w2qN2k(T2BANUHUNANU, c2w2q));
  for ( const c2w2q of [ -0o1, 0o1 ] ) k2fRaqaFkabe(qa5esc2, pukazWeh2(0o1), c2w2qN2k(PATASAK, c2w2q));
  k2fSost2(0o1, NAZANUSAK);
  k2fSost2(0o0, NAZANUSOST2);
  k2fSost2(-0o1, NAZANUTSIJE);
  for ( const c2w2q of [ -0o1, 0o1 ] ) {
    k2fRaqaFkabe(qa5esc2, pukazWeh2(0o0), c2w2qN2k(NAZANUP2SOMANISAK, c2w2q));
    k2fSak(qa5esc2, pukazWeh2(-0o1), 0o14, c2w2qN2k(NAZANUP2SOMANITSIJE, c2w2q));
  }
  // ⟨ j͐ʃw ſɭʞɔ }ʃw 📃 ⟩
  const SAKSEFINI = 0o5/0o100 / LUKFENURAQA * TEZCAC2SEX, PUKAZKA5IK = 0o51/0o40 / LUKFENURAQA * TEZCAC2SEX;
  qa5esc2.fillStyle = weh2Ruva(pukazWeh2(0o1));
  qa5esc2.beginPath();
  qa5esc2.ellipse(...lukfenuN2k([ 0o0, 0o0 ]), PUKAZKA5IK / 0o2, PUKAZKA5IK, 0o0, 0o0, Math.PI * 0o2);
  qa5esc2.fill();
  for ( const han2k of [ LUKFENUSOST2N2K, LUKFENUTERU ] ) k2fRaqaFkabe(qa5esc2, pukazWeh2(0o0), han2k.map(lukfenuN2k));
  for ( const sak of LUKFENUHASAK ) k2fSak(qa5esc2, pukazWeh2(0o1), SAKSEFINI, sak.map(lukfenuN2k));
  for ( const han2k of LUKFENUTSIJE ) k2fRaqaFkabe(qa5esc2, pukazWeh2(-0o1), han2k.map(lukfenuN2k));
}, THREE.NoColorSpace);
