// ≺⧼ ŋᷠᴜƴ ʌ ɭʃᴜ̩ᴜ j͐ʃȝᴜ 🏃 ⧽≻

import * as THREE from "three";
import { FATAKOTO, FATASAHAK, FATATU5EKA } from "./t2banu.js";
import { KNECEL6DA, NASCESEFI } from "./havecax2l.js";
import { SOQHUNAQSAK } from "./soqhunaq.js";
import type { SoqHavecax2l } from "./soqhunaq.js";
import { vefalVu, s2karanuVem2, xafani } from "./han2k.js";
import { HAKULA, vefalPabokN2k, type KulaQaroxema } from "./kula-qaroxema.js";
import { TAMAL6DA, TAMAPAL6 } from "./tama.js";
import { KFEZTAMA, kf2Kfez } from "./kfez.js";
import { HUNAQKNECEB6KA, HUNAQKNECEJUFU, HUNAQKNECESEFINI, HUNAQKTOP2B6KA, HUNAQKTOP2KE1E, HUNAQKTOP2L6DA, HUNAQKULA, HUNAQNASCEL6DA, HUNAQPAT6SEFINI, HUNAQSACA, HUNAQTAFKNECEFLAK, HUNAQWOPOKE1E,
  TAHALAQAZHUNAQKOTO, TAHALAQAZKULA, TAHALAQAZKULATABE, TAHALAQAZQUN2, TAHALAQAZTABE, TAHALAQAZVEJAQO, vefalKataHunaq } from "./tahalaqaz-hunaq.js";
import { k2fSoqteS2xuru } from "./soqte-s2xuru.js";
import type { S2qena } from "../hamaz.js";
import type { S2tani } from "../../qa12ke/b6tem2-kas2kanta.js";

export interface TahalaqazHaku1o {
  stih2H6kuni: number;
  stih2: number;
  vaxafa?: number;
  xafanitapu?: number;
  qun2?: boolean;
  l6daK6h6?: number;
  kula?: boolean;
  kulaTabe?: boolean;
  kaj2?: boolean;
  vejaqo?: boolean;
  vejaqoL6da?: number;
  vejaqoPukaz?: number;
  vejaqoKa5ik?: number;
  vejaqoS2sabo?: readonly [ number, number ];
  s2xuru?: boolean;
}

export interface GeqS2k61o {
  kox2q: THREE.Object3D;
  kap2: THREE.Vector3;
  pal6: number;
  kek: number;
  tla: boolean;
  stih2: number;
}

export interface TahalaqazS2k61o {
  saxe: boolean;
  puvecet2: Float32Array;
  s2karanu: Float32Array;
  s2karanuK6h6: Float32Array;
  vaxafa: number;
  vaxafaKozunu: number;
  vaxafaK6h6: number;
  l6daK6h6: number;
  flak: number;
  flakK6h6: number;
  b6ka: number;
  sahax: number;
  c2w2qKozunu: number;
  c2w2qK6h6: number;
  xafanitapu: number;
  kulaXafanitapu: number;
  raqaKozunu: THREE.Vector3;
  raqaH6kuni: THREE.Vector3;
  raqaC2w2q: number;
  raqaStih2: number;
  raqaCa3aq: boolean;
  vejaqoL6da: number;
  vejaqoPukaz: number;
  vejaqoKa5ik: number;
  vejaqoS2sabo: [ number, number ];
  kfezXafanitapu: number;
  kfezVem2: number;
  kfezKanto: number;
  kfezKantoVem2: number;
  w6qa: number;
  geq: GeqS2k61o | null;
  geqVem2: number;
  geqWopo: number;
  geqW6qa: number;
}

// ⟨ ŋᷠᴜƴ ʌ }ʃɹƽ 📃 ⟩
let soqHave: SoqHavecax2l = SOQHUNAQSAK.havecax2l, soqPal6 = 0o1;

// ⟨ ſןw j͑ʃ'ɔ ſɟɔ ɭʃɹ 📃 ⟩

const KTOP2 = 0o0, KTOP2TAFKAQ = 0o3, Z23U = 0o6, WOPO = 0o11, CTAMASAXENI = 0o14, PUVECET2KOL2 = 0o52;
const KNECE = 0o0, TAFKNECE = 0o3, ZAZ = 0o4, TIKFLAK = 0o7, NASCE = 0o10, TAFNASCE = 0o13, KUKO1U = 0o14, TIKPAT6 = 0o15, KUKO1UC2W2Q = 0o16;
const c2w2qSaxeni = ( kek: number ): number => CTAMASAXENI + kek * 0o17;

const S2KARANUQUN2 = 0o0, S2KARANUKULA = 0o1, S2KARANUTABE = 0o2, S2KARANUKAJ2 = 0o3, S2KARANUVEJAQO = 0o4, S2KARANUKATA = 0o5;
const VEJAQOKA5IK = 0o1000;
const S2KARANUSEHENI = [ 0o15, 0o6, 0o5, 0o5, 0o11, 0o11 ];

export function kf2TahalaqazS2k61o(): TahalaqazS2k61o {
  return {
    saxe: true, puvecet2: new Float32Array(PUVECET2KOL2), s2karanu: new Float32Array(0o6), s2karanuK6h6: new Float32Array(0o6),
    vaxafa: 0o0, vaxafaKozunu: 0o0, vaxafaK6h6: 0o0, l6daK6h6: 0o0, flak: 0o0, flakK6h6: 0o0, b6ka: 0o0, sahax: 0o0, c2w2qKozunu: 0o0, c2w2qK6h6: 0o0, xafanitapu: 0o0, kulaXafanitapu: 0o0,
    raqaKozunu: new THREE.Vector3(), raqaH6kuni: new THREE.Vector3(), raqaC2w2q: 0o0, raqaStih2: 0o1, raqaCa3aq: false,
    vejaqoL6da: 0o0, vejaqoPukaz: 0o0, vejaqoKa5ik: VEJAQOKA5IK, vejaqoS2sabo: [ 0o0, 0o0 ],
    kfezXafanitapu: 0o0, kfezVem2: 0o0, kfezKanto: 0o1, kfezKantoVem2: 0o1, w6qa: 0o0,
    geq: null, geqVem2: 0o0, geqWopo: 0o0, geqW6qa: 0o0,
  };
}

const vakokala = ( vem2: number, kozunu: number, koto: number ): number => Math.max(kozunu, Math.min(koto, vem2));

// ⟪ ſɭᴜ ɭʃᴜ 📃 ⟫

type KataQaroxema = readonly [ vaxafa: number, h6kuni: number, kozuVem2: number, l6da: number, saxeTafkaq: number, z2hakTafkaq: number,
  ke1e: number, kneceB6ka: number, kneceFlak: number, ktop2L6da: number, ktop2Kozunu: number, sost2: number ];

const KATAQAROXEMA: KataQaroxema[] = [
  [ 0o0, 0o50, 0o56/0o100, 0o2, 0o63/0o1000, 0o23/0o100, 0o122/0o10000, 0o63/0o1000, 0o146/0o1000, -0o1/0o2, -0o3/0o4, 0o0 ],
  [ 0o30, 0o116, 0o50/0o100, 0o5, 0o23/0o100, 0o46/0o100, 0o244/0o10000, 0o263/0o1000, 0o23/0o100, -0o72/0o100, -0o7/0o4, 0o0 ],
  [ 0o120, 0o200, 0o37/0o100, 0o13, 0o1/0o4, 0o3/0o4, 0o51/0o1000, 0o46/0o100, 0o3/0o4, 0o3/0o4, -0o3, -0o1 ],
  [ 0o242, 0o270, 0o244/0o1000, 0o25, 0o63/0o1000, 0o66/0o100, 0o115/0o1000, 0o63/0o100, 0o126/0o100, 0o11/0o4, -0o17/0o4, -0o3 ],
  [ 0o470, 0o410, 0o166/0o1000, 0o37, 0o315/0o10000, 0o75/0o100, 0o205/0o1000, 0o106/0o100, 0o146/0o100, 0o13/0o4, -0o5, -0o5 ],
];
const VAXAFAKOTO = 0o470;

// ⟨ ſɭᴜ ɭʃᴜ ʌ j͑ʃɔ j͐ʃɔᶗ‹ 📃 ⟩
const KATASELEX: KataQaroxema = [ 0o1, 0o1, 0o1, 0o44/0o100, 0o1, 0o62/0o100, 0o40/0o100, 0o31/0o100, 0o15/0o100, 0o36/0o100, 0o50/0o100, 0o1 ];

// ⟨ ſןᴜ ɭʃэ ʌ ֭ſɭэ ſɭw }ʃꞇ 📃 ⟩
export function kataH6kuni( vaxafa: number ): number {
  return vefalVu(KATAQAROXEMA, vakokala(vaxafa, 0o0, VAXAFAKOTO))[0o1];
}

export const vefalNascePal6 = ( { hate, soqHunaq }: Pick<S2qena, "hate" | "soqHunaq"> ): number => hate.scale.x * soqHunaq.havecax2l.nascePal6;

export function xafanitapuH6kuni( vaxafaKozunu: number, stih2H6kuni: number, nascePal6 = 0o1 ): number {
  const vaxafa = vaxafaKozunu / nascePal6;
  return vaxafa * stih2H6kuni / kataH6kuni(vaxafa) * Math.PI * 0o2;
}

const KATAPAT6: [ jufu: number, l6da: number, tafkaq: number, tikTafkaq: number ] = [ 0o0, 0o0, 0o0, 0o0 ];

function k2fKataKozu( vem2: number, jufuSaxe: number, h6kuni: number, saxeTafkaq: number, z2hakTafkaq: number ): void {
  const saxe = saxeTafkaq * ( 0o1 - s2karanuVem2(vem2, 0o0, 0o1/0o4) ), z2hak = z2hakTafkaq * s2karanuVem2(vem2, 0o1/0o2, 0o1);
  const jufu = jufuSaxe - h6kuni * vem2, tikL6da = soqHave.pat6l6da + soqHave.tikpat6l6da, tikSost2 = -soqHave.tikpat6l6da;
  KATAPAT6[0o0] = jufu + soqHave.tikpat6jufu * ( 0o1 - Math.cos(z2hak) ) + tikSost2 * Math.sin(z2hak)
    - 0o13/0o2 * ( 0o1 - Math.cos(saxe) ) - soqHave.pat6l6da * Math.sin(saxe);
  KATAPAT6[0o1] = tikL6da + tikSost2 * Math.cos(z2hak) + soqHave.tikpat6jufu * Math.sin(z2hak)
    + soqHave.pat6l6da * ( Math.cos(saxe) - 0o1 ) + 0o13/0o2 * Math.sin(saxe);
  KATAPAT6[0o2] = z2hak - saxe;
  KATAPAT6[0o3] = -z2hak;
}

function k2fKataPat6( vepat6: number, qaroxema: number[] ): void {
  const [ , , kozuVem2, , saxeTafkaq, z2hakTafkaq ] = qaroxema;
  const [ pabokH6kuni, l6da, sost2 ] = [ qaroxema[0o1], qaroxema[0o3], qaroxema[0o13] ].map(vem2 => vem2 * soqHave.nascePal6);
  const h6kuni = pabokH6kuni * kozuVem2, jufuSaxe = sost2 + h6kuni / 0o2;
  if ( vepat6 < kozuVem2 ) { k2fKataKozu(vepat6 / kozuVem2, jufuSaxe, h6kuni, saxeTafkaq, z2hakTafkaq); return; }
  const vem2 = ( vepat6 - kozuVem2 ) / ( 0o1 - kozuVem2 ), vem22 = vem2 * vem2, vem23 = vem22 * vem2;
  k2fKataKozu(0o1, jufuSaxe, h6kuni, saxeTafkaq, z2hakTafkaq);
  const [ jufuKozunu, l6daKozunu ] = KATAPAT6;
  k2fKataKozu(0o0, jufuSaxe, h6kuni, saxeTafkaq, z2hakTafkaq);
  const [ jufuKoto, l6daKoto ] = KATAPAT6;
  const c2w2q = -pabokH6kuni * ( 0o1 - kozuVem2 ) * 0o315/0o1000;
  const kab6 = Math.sin(Math.PI * Math.pow(vem2, 0o63/0o100));
  KATAPAT6[0o0] = ( 0o2 * vem23 - 0o3 * vem22 + 0o1 ) * jufuKozunu + ( 0o3 * vem22 - 0o2 * vem23 ) * jufuKoto
    + ( vem23 - 0o2 * vem22 + vem2 ) * c2w2q + ( vem23 - vem22 ) * c2w2q;
  KATAPAT6[0o1] = l6daKozunu + ( l6daKoto - l6daKozunu ) * s2karanuVem2(vem2, 0o0, 0o1) + l6da * kab6;
  KATAPAT6[0o2] = z2hakTafkaq * ( 0o1 - s2karanuVem2(vem2, 0o63/0o1000, 0o63/0o100) ) + l6da * 0o122/0o10000 * kab6 - saxeTafkaq * s2karanuVem2(vem2, 0o1/0o2, 0o1);
  KATAPAT6[0o3] = -z2hakTafkaq * ( 0o1 - s2karanuVem2(vem2, 0o0, 0o23/0o100) );
}

// ⟨ ſɭᴜ ɭʃᴜ ʌ }ʃᴜ j͑ʃᴜ̭ɔ ʌ ſɭc̗ɔ ſɟɔ 📃 ⟩

const FLAKTAFKAQ = new THREE.Euler(0o0, 0o0, 0o0, "YXZ");
const FLAKKTOP2 = new THREE.Quaternion(), FLAKZ23U = new THREE.Quaternion(), FLAKN2K = new THREE.Vector3(), FLAKSOST2 = new THREE.Vector3();

// ⟨ ſȷͷ̗ᴜƽ 📃 ⟩
function k2fFlak( puvecet2: Float32Array, saxeni: number, tafsaxeni: number, n2k: THREE.Vector3, basabo: number,
  kozunuL6da: number, kotoL6da: number, c2w2q: number ): number {
  const teru = -kozunuL6da, psaz = -kotoL6da;
  const cosBasabo = Math.cos(basabo), sinBasabo = Math.sin(basabo);
  const sefi = n2k.x * cosBasabo - n2k.z * sinBasabo, jufu = n2k.x * sinBasabo + n2k.z * cosBasabo;
  const h6kuni = vakokala(Math.hypot(sefi, n2k.y, jufu), Math.abs(teru - psaz) + 0o5, ( teru + psaz ) * 0o100/0o100);
  const flak = Math.PI - Math.acos(vakokala(( teru * teru + psaz * psaz - h6kuni * h6kuni ) / ( 0o2 * teru * psaz ), -0o1, 0o1));
  const flakL6da = teru + psaz * Math.cos(flak), flakJufu = -psaz * Math.sin(flak) * c2w2q;
  const pal6 = h6kuni / Math.max(0o1/0o2, Math.hypot(sefi, n2k.y, jufu));
  const s2sabo = Math.asin(vakokala(sefi * pal6 / flakL6da, -0o1, 0o1));
  puvecet2[saxeni] = Math.atan2(jufu, n2k.y) - Math.atan2(flakJufu, -flakL6da * Math.cos(s2sabo));
  if ( puvecet2[saxeni] > Math.PI ) puvecet2[saxeni] -= Math.PI * 0o2;
  if ( puvecet2[saxeni] < -Math.PI - 0o1/0o2 ) puvecet2[saxeni] += Math.PI * 0o2;
  puvecet2[saxeni + 0o1] = basabo;
  puvecet2[saxeni + 0o2] = s2sabo;
  puvecet2[tafsaxeni] = flak * c2w2q;
  return puvecet2[saxeni] + puvecet2[tafsaxeni];
}

function k2fNasceFlak( puvecet2: Float32Array, kek: number, sefi: number, l6da: number, jufu: number,
  pat6Tafkaq: number, tikTafkaq: number, basabo: number ): void {
  const saxeni = c2w2qSaxeni(kek), c2w2q = kek === 0o0 ? -0o1 : 0o1;
  FLAKKTOP2.setFromEuler(FLAKTAFKAQ.set(puvecet2[KTOP2TAFKAQ], puvecet2[KTOP2TAFKAQ + 0o1], puvecet2[KTOP2TAFKAQ + 0o2])).invert();
  FLAKN2K.set(sefi * soqHave.nascesefi / NASCESEFI - puvecet2[KTOP2], l6da - soqHave.sasay - puvecet2[KTOP2 + 0o1], jufu - puvecet2[KTOP2 + 0o2]).applyQuaternion(FLAKKTOP2);
  FLAKN2K.x -= c2w2q * soqHave.nascesefi;
  const l2ha = k2fFlak(puvecet2, saxeni + NASCE, saxeni + TAFNASCE, FLAKN2K, basabo, soqHave.tafnascel6da, soqHave.kuko1ul6da, 0o1);
  puvecet2[saxeni + KUKO1U] = vakokala(pat6Tafkaq - puvecet2[KTOP2TAFKAQ] - l2ha, -0o72/0o100, 0o115/0o100);
  puvecet2[saxeni + TIKPAT6] = tikTafkaq;
}

function k2fKneceFlak( puvecet2: Float32Array, kek: number, sefi: number, l6da: number, jufu: number, basabo: number, tamaH6kuni = 0o0 ): void {
  const saxeni = c2w2qSaxeni(kek), c2w2q = kek === 0o0 ? -0o1 : 0o1;
  FLAKKTOP2.setFromEuler(FLAKTAFKAQ.set(puvecet2[KTOP2TAFKAQ], puvecet2[KTOP2TAFKAQ + 0o1], puvecet2[KTOP2TAFKAQ + 0o2]));
  FLAKZ23U.setFromEuler(FLAKTAFKAQ.set(puvecet2[Z23U], puvecet2[Z23U + 0o1], puvecet2[Z23U + 0o2]));
  FLAKSOST2.set(c2w2q * soqHave.knecesefi, soqHave.knecel6da - soqHave.z23ul6da, 0o0).applyQuaternion(FLAKZ23U);
  FLAKSOST2.y += soqHave.z23ul6da - soqHave.sasay;
  FLAKSOST2.applyQuaternion(FLAKKTOP2);
  FLAKN2K.set(sefi - puvecet2[KTOP2], l6da - soqHave.sasay - puvecet2[KTOP2 + 0o1], jufu - puvecet2[KTOP2 + 0o2]).sub(FLAKSOST2)
    .applyQuaternion(FLAKKTOP2.multiply(FLAKZ23U).invert());
  k2fFlak(puvecet2, saxeni + KNECE, saxeni + TAFKNECE, FLAKN2K, basabo, soqHave.tafknecel6da, soqHave.zazl6da - tamaH6kuni, -0o1);
}

// ⟪ ɭʃᴜ̩ᴜ j͐ʃȝᴜ ʌ j͑ʃɹ ſɭᴜ ɽ͑ʃ'ᴜ }ʃw 📃 ⟫

const hunaqPal6 = ( hunaq: readonly number[], kek: number ): number => 0o1 + hunaq[kek] / TAHALAQAZHUNAQKOTO;

// ⟨ ſɭƨɜ ſןɹ ʌ ᶅſɜ ſןɜ 📃 ⟩
function k2fKtop2Hunaq( puvecet2: Float32Array, hunaq: readonly number[], vem2 = 0o1 ): void {
  const ke1e = hunaq[HUNAQKTOP2KE1E] * 0o4/0o100 * vem2, b6kaPal6 = 0o1 + ( hunaqPal6(hunaq, HUNAQKTOP2B6KA) - 0o1 ) * vem2;
  for ( const kek of [ KTOP2, KTOP2TAFKAQ + 0o1, KTOP2TAFKAQ + 0o2, Z23U + 0o1, Z23U + 0o2, WOPO + 0o1, WOPO + 0o2 ] ) puvecet2[kek] *= b6kaPal6;
  puvecet2[KTOP2 + 0o2] -= ke1e * 0o6;
  puvecet2[KTOP2TAFKAQ] += ke1e * 0o26/0o100;
  puvecet2[Z23U] += ke1e * 0o52/0o100;
  puvecet2[WOPO] += hunaq[HUNAQWOPOKE1E] * 0o4/0o100 - ke1e * 0o55/0o100;
}

// ⟨ ſɭc̗ɔ ſɟɔ 📃 ⟩
function k2fKneceHunaq( puvecet2: Float32Array, kek: number, hunaq: readonly number[] ): void {
  const saxeni = c2w2qSaxeni(kek), c2w2q = kek === 0o0 ? -0o1 : 0o1, sefini = hunaq[HUNAQKNECESEFINI], flak = hunaq[HUNAQTAFKNECEFLAK];
  puvecet2[saxeni + KNECE] -= hunaq[HUNAQKNECEJUFU] * 0o11/0o100;
  if ( sefini > 0o0 ) puvecet2[saxeni + KNECE + 0o2] += c2w2q * sefini * 0o6/0o100;
  else puvecet2[saxeni + KNECE + 0o2] *= 0o1 + sefini * 0o6/0o100;
  if ( flak > 0o0 ) puvecet2[saxeni + TAFKNECE] = Math.max(puvecet2[saxeni + TAFKNECE] - flak * 0o11/0o100, -0o230/0o100);
  else {
    puvecet2[saxeni + TAFKNECE] *= hunaqPal6(hunaq, HUNAQTAFKNECEFLAK);
    puvecet2[saxeni + TIKFLAK] *= 0o1 + flak * 0o4/0o100;
  }
}

const pat6SefiHunaq = ( hunaq: readonly number[] ): number => hunaq[HUNAQPAT6SEFINI] * ( hunaq[HUNAQPAT6SEFINI] < 0o0 ? 0o15/0o100 : 0o1/0o2 );

// ⟪ ſןw j͑ʃ'ɔ ſɟɔ ɭʃɹ ʌ ɭʃᴜ̩ᴜ j͐ʃȝᴜ 📃 ⟫

function k2fKap2( puvecet2: Float32Array, stih2: number, s2k61o: TahalaqazS2k61o, hunaq: readonly number[] ): void {
  puvecet2.fill(0o0);
  const b6ka = Math.sin(stih2 * 0o263/0o1000), sahak = Math.sin(stih2 * 0o3/0o2);
  puvecet2[KTOP2] = 0o5/0o4 * b6ka;
  puvecet2[KTOP2 + 0o1] = -0o1/0o2 - 0o1/0o4 * Math.abs(b6ka) + s2k61o.flak;
  puvecet2[KTOP2 + 0o2] = 0o263/0o1000 * s2k61o.flak;
  puvecet2[KTOP2TAFKAQ] = -s2k61o.flak * 0o122/0o10000 + s2k61o.sahax;
  puvecet2[KTOP2TAFKAQ + 0o1] = 0o244/0o10000 * b6ka;
  puvecet2[KTOP2TAFKAQ + 0o2] = 0o173/0o10000 * b6ka;
  puvecet2[Z23U] = -0o122/0o10000 + 0o122/0o10000 * sahak - s2k61o.flak * 0o122/0o10000;
  puvecet2[Z23U + 0o1] = -0o173/0o10000 * b6ka;
  puvecet2[Z23U + 0o2] = -0o244/0o10000 * b6ka;
  puvecet2[WOPO] = 0o173/0o10000 * Math.sin(stih2 * 0o35/0o100) - 0o122/0o10000 * sahak + s2k61o.flak * 0o146/0o10000;
  puvecet2[WOPO + 0o1] = 0o146/0o1000 * Math.sin(stih2 * 0o166/0o1000) * Math.sin(stih2 * 0o47/0o100 + 0o1);
  puvecet2[WOPO + 0o2] = 0o173/0o10000 * Math.sin(stih2 * 0o24/0o100);
  k2fKtop2Hunaq(puvecet2, hunaq);
  for ( let kek = 0o0; kek < 0o2; kek++ ) {
    const saxeni = c2w2qSaxeni(kek), c2w2q = kek === 0o0 ? -0o1 : 0o1;
    puvecet2[saxeni + KNECE] = 0o315/0o10000 + 0o173/0o10000 * Math.sin(stih2 * 0o55/0o100 + kek * 0o2) + s2k61o.flak * 0o122/0o10000;
    puvecet2[saxeni + KNECE + 0o2] = c2w2q * ( 0o12/0o100 + 0o122/0o10000 * sahak - s2k61o.flak * 0o122/0o10000 );
    puvecet2[saxeni + TAFKNECE] = -0o23/0o100 - 0o173/0o10000 * Math.sin(stih2 * 0o55/0o100 + 0o1 + kek * 0o2) + s2k61o.flak * 0o315/0o10000;
    puvecet2[saxeni + ZAZ + 0o2] = -c2w2q * 0o75/0o1000;
    puvecet2[saxeni + TIKFLAK] = 0o72/0o100 + 0o51/0o1000 * Math.sin(stih2 * 0o1/0o2 + kek);
    k2fKneceHunaq(puvecet2, kek, hunaq);
    k2fNasceFlak(puvecet2, kek, c2w2q * ( 0o6 + pat6SefiHunaq(hunaq) ), soqHave.pat6l6da, c2w2q * -0o5/0o4, 0o0, 0o0, c2w2q * ( kek === 0o0 ? 0o11/0o100 : 0o16/0o100 ));
  }
}

function k2fKata( puvecet2: Float32Array, xafanitapu: number, s2k61o: TahalaqazS2k61o, hunaq: readonly number[] ): void {
  puvecet2.fill(0o0);
  const sacaVem2 = hunaq[HUNAQSACA];
  const qaroxema = vefalVu(KATAQAROXEMA, vakokala(s2k61o.vaxafa / soqHave.nascePal6, 0o0, VAXAFAKOTO)).map(( vem2, kek ) => vem2 * ( KATASELEX[kek] + ( 0o1 - KATASELEX[kek] ) * sacaVem2 ));
  qaroxema[0o3] *= hunaqPal6(hunaq, HUNAQNASCEL6DA);
  const [ , , kozuVem2, , , , ke1e, kneceB6ka, kneceFlak, ktop2L6da, ktop2Kozunu ] = qaroxema;
  const pabok = xafanitapu / ( Math.PI * 0o2 );
  const sahaxVem2 = s2karanuVem2(s2k61o.vaxafa, 0o50, 0o310) * sacaVem2, kneceB6kaPal6 = hunaqPal6(hunaq, HUNAQKNECEB6KA), ktop2L6daPal6 = hunaqPal6(hunaq, HUNAQKTOP2L6DA);
  const ctamaB6ka = Math.cos(xafanitapu + 0o263/0o1000);
  const ctamaKozu = Math.cos(xafanitapu - kozuVem2 * Math.PI);
  puvecet2[KTOP2] = -ctamaKozu * ( 0o5/0o4 - 0o3/0o4 * sahaxVem2 );
  puvecet2[KTOP2 + 0o1] = ktop2Kozunu - ktop2L6da * ktop2L6daPal6 * Math.cos(xafanitapu * 0o2 - kozuVem2 * Math.PI * 0o2) + s2k61o.flak;
  puvecet2[KTOP2TAFKAQ] = ke1e * 0o46/0o100 + s2k61o.sahax - s2k61o.flak * 0o75/0o10000;
  puvecet2[KTOP2TAFKAQ + 0o1] = ( 0o51/0o1000 + 0o63/0o1000 * sahaxVem2 ) * ctamaB6ka;
  puvecet2[KTOP2TAFKAQ + 0o2] = -0o244/0o10000 * ctamaKozu + s2k61o.b6ka;
  puvecet2[Z23U] = ke1e * 0o55/0o100 - s2k61o.flak * 0o75/0o10000 + 0o122/0o10000 * Math.cos(xafanitapu * 0o2);
  puvecet2[Z23U + 0o1] = -( 0o134/0o1000 + 0o16/0o100 * sahaxVem2 ) * ctamaB6ka;
  puvecet2[Z23U + 0o2] = 0o315/0o10000 * ctamaKozu - s2k61o.b6ka * 0o1/0o4;
  puvecet2[WOPO] = -( puvecet2[KTOP2TAFKAQ] + puvecet2[Z23U] ) * 0o66/0o100 + 0o122/0o10000 * Math.sin(xafanitapu * 0o2);
  puvecet2[WOPO + 0o1] = -( puvecet2[KTOP2TAFKAQ + 0o1] + puvecet2[Z23U + 0o1] ) * 0o75/0o100 + vakokala(s2k61o.c2w2qK6h6 * 0o75/0o1000, -0o315/0o1000, 0o315/0o1000);
  puvecet2[WOPO + 0o2] = -s2k61o.b6ka * 0o46/0o100;
  k2fKtop2Hunaq(puvecet2, hunaq);
  for ( let kek = 0o0; kek < 0o2; kek++ ) {
    const saxeni = c2w2qSaxeni(kek), c2w2q = kek === 0o0 ? -0o1 : 0o1;
    const b6ka = ( kek === 0o0 ? ctamaB6ka : -ctamaB6ka ) * kneceB6kaPal6;
    puvecet2[saxeni + KNECE] = kneceB6ka * ( b6ka + 0o115/0o1000 ) - 0o63/0o1000 * sahaxVem2;
    puvecet2[saxeni + KNECE + 0o1] = -c2w2q * 0o263/0o1000 * sahaxVem2 * ( 0o46/0o100 - 0o315/0o1000 * b6ka );
    puvecet2[saxeni + KNECE + 0o2] = c2w2q * ( 0o122/0o1000 + 0o44/0o1000 * sahaxVem2 );
    puvecet2[saxeni + TAFKNECE] = -kneceFlak * ( 0o1 - 0o16/0o100 * b6ka ) - 0o63/0o1000 * ( 0o1 - b6ka ) * ( 0o1 - sahaxVem2 );
    puvecet2[saxeni + ZAZ + 0o2] = -c2w2q * 0o63/0o1000;
    puvecet2[saxeni + TIKFLAK] = 0o72/0o100 + 0o132/0o100 * sahaxVem2;
    k2fKneceHunaq(puvecet2, kek, hunaq);
    k2fKataPat6(xafani(pabok + kek / 0o2), qaroxema);
    k2fNasceFlak(puvecet2, kek, c2w2q * ( 0o21/0o4 - 0o5/0o4 * sahaxVem2 + pat6SefiHunaq(hunaq) ), KATAPAT6[0o1], KATAPAT6[0o0], KATAPAT6[0o2], KATAPAT6[0o3], c2w2q * 0o51/0o1000 * ( 0o1 - sahaxVem2 ));
  }
}

function k2fQun2( puvecet2: Float32Array, stih2: number, l6daK6h6: number, vaxafa: number, hunaq: readonly number[] ): void {
  puvecet2.fill(0o0);
  const sabok = s2karanuVem2(l6daK6h6, -0o226, 0o226), kozu = 0o1 - sabok;
  const sahak = Math.sin(stih2 * 0o5) * 0o37/0o1000 * s2karanuVem2(-l6daK6h6, 0o226, 0o536), vaxafaVem2 = s2karanuVem2(vaxafa, 0o24, 0o310);
  puvecet2[KTOP2 + 0o1] = 0o1;
  puvecet2[KTOP2TAFKAQ] = 0o37/0o1000 + 0o63/0o1000 * vaxafaVem2 + 0o37/0o1000 * kozu;
  puvecet2[Z23U] = -0o51/0o1000 * sabok + 0o11/0o100 * kozu;
  puvecet2[Z23U + 0o1] = 0o75/0o1000 * sabok;
  puvecet2[WOPO] = -0o75/0o1000 * sabok + 0o115/0o1000 * kozu;
  k2fKtop2Hunaq(puvecet2, hunaq);
  const nascePal6 = hunaqPal6(hunaq, HUNAQNASCEL6DA);
  for ( let kek = 0o0; kek < 0o2; kek++ ) {
    const saxeni = c2w2qSaxeni(kek), c2w2q = kek === 0o0 ? -0o1 : 0o1, teru = kek === 0o0 ? 0o1 : 0o0;
    puvecet2[saxeni + KNECE] = sabok * ( teru === 0o1 ? -0o43/0o100 : -0o126/0o100 ) + kozu * ( -0o263/0o1000 - 0o115/0o1000 * teru ) + sahak * c2w2q;
    puvecet2[saxeni + KNECE + 0o2] = c2w2q * ( 0o263/0o1000 * sabok + 0o75/0o100 * kozu ) + sahak;
    puvecet2[saxeni + TAFKNECE] = -0o3/0o4 * sabok - 0o43/0o100 * kozu;
    puvecet2[saxeni + ZAZ + 0o2] = c2w2q * 0o1/0o4 * kozu;
    puvecet2[saxeni + TIKFLAK] = 0o46/0o100;
    k2fKneceHunaq(puvecet2, kek, hunaq);
    puvecet2[saxeni + NASCE] = ( sabok * ( teru === 0o1 ? -0o75/0o100 : 0o1/0o4 ) + kozu * ( -0o1/0o2 + 0o1/0o4 * ( 0o1 - teru ) ) ) * nascePal6 - sahak * c2w2q;
    puvecet2[saxeni + NASCE + 0o1] = c2w2q * 0o75/0o1000;
    puvecet2[saxeni + NASCE + 0o2] = c2w2q * ( 0o56/0o1000 + pat6SefiHunaq(hunaq) * 0o3/0o100 );
    puvecet2[saxeni + TAFNASCE] = Math.min(( sabok * ( teru === 0o1 ? 0o126/0o100 : 0o35/0o100 ) + kozu * ( 0o55/0o100 + 0o115/0o1000 * ( 0o1 - teru ) ) ) * nascePal6, 0o240/0o100);
    puvecet2[saxeni + KUKO1U] = 0o43/0o100 * sabok + 0o115/0o1000 * kozu;
    puvecet2[saxeni + TIKPAT6] = 0o115/0o1000 * sabok;
  }
}

function k2fKulaNasce( puvecet2: Float32Array, kek: number, xafanitapu: number, hunaq: readonly number[] ): void {
  const saxeni = c2w2qSaxeni(kek), c2w2q = kek === 0o0 ? -0o1 : 0o1, nascePal6 = hunaqPal6(hunaq, HUNAQNASCEL6DA);
  const k2xane = xafanitapu * 0o3 + kek * Math.PI;
  puvecet2[saxeni + NASCE] = 0o122/0o10000 + 0o173/0o1000 * nascePal6 * Math.sin(k2xane);
  puvecet2[saxeni + NASCE + 0o2] = c2w2q * ( 0o315/0o10000 + pat6SefiHunaq(hunaq) * 0o3/0o100 );
  puvecet2[saxeni + TAFNASCE] = 0o16/0o100 * nascePal6 + 0o173/0o1000 * nascePal6 * Math.sin(k2xane - 0o1);
  puvecet2[saxeni + KUKO1U] = 0o3/0o4 + 0o146/0o1000 * Math.sin(k2xane - 0o146/0o100);
  puvecet2[saxeni + TIKPAT6] = 0o146/0o1000;
}

function k2fKula( puvecet2: Float32Array, xafanitapu: number, hunaq: readonly number[] ): void {
  puvecet2.fill(0o0);
  const b6ka = Math.sin(xafanitapu);
  puvecet2[KTOP2 + 0o1] = 0o21 + 0o3/0o4 * Math.sin(xafanitapu * 0o2) * hunaqPal6(hunaq, HUNAQKTOP2L6DA);
  puvecet2[KTOP2 + 0o2] = -0o10;
  puvecet2[KTOP2TAFKAQ] = 0o127/0o100;
  puvecet2[KTOP2TAFKAQ + 0o1] = 0o0;
  puvecet2[KTOP2TAFKAQ + 0o2] = -0o22/0o100 * b6ka * 0o315/0o1000;
  puvecet2[Z23U] = -0o75/0o1000;
  puvecet2[Z23U + 0o1] = 0o33/0o100 * b6ka;
  puvecet2[WOPO] = -0o56/0o100;
  puvecet2[WOPO + 0o1] = -0o1/0o4 * b6ka + 0o43/0o100 * Math.max(0o0, Math.sin(xafanitapu - 0o315/0o1000));
  k2fKtop2Hunaq(puvecet2, hunaq);
  for ( let kek = 0o0; kek < 0o2; kek++ ) {
    const saxeni = c2w2qSaxeni(kek), c2w2q = kek === 0o0 ? -0o1 : 0o1;
    // ⟨ ſןᴜ ɭʃэ ʌ ɭʃᴜ ŋᷠᴜ 📃 ⟩
    const vepat6 = xafani(xafanitapu / ( Math.PI * 0o2 ) + kek / 0o2), TERU = 0o50/0o100;
    const b6teq = s2karanuVem2(vepat6, 0o51/0o1000, TERU), sabok = s2karanuVem2(vepat6, TERU, 0o1);
    const pana = vepat6 < TERU ? 0o0 : Math.sin(( vepat6 - TERU ) / ( 0o1 - TERU ) * Math.PI);
    const kozu = vepat6 < TERU ? Math.sin(vepat6 / TERU * Math.PI) : 0o0;
    puvecet2[saxeni + KNECE] = -0o275/0o100 + 0o315/0o100 * ( b6teq - sabok );
    puvecet2[saxeni + KNECE + 0o1] = c2w2q * ( 0o263/0o1000 * kozu - 0o1/0o2 * pana );
    puvecet2[saxeni + KNECE + 0o2] = c2w2q * ( 0o75/0o1000 + 0o75/0o1000 * kozu + 0o112/0o100 * pana );
    puvecet2[saxeni + TAFKNECE] = -0o115/0o1000 - 0o103/0o100 * kozu - 0o126/0o100 * pana;
    puvecet2[saxeni + ZAZ] = -0o63/0o1000 + 0o146/0o1000 * kozu;
    puvecet2[saxeni + TIKFLAK] = 0o263/0o1000;
    k2fKneceHunaq(puvecet2, kek, hunaq);
    k2fKulaNasce(puvecet2, kek, xafanitapu, hunaq);
  }
}

// ⟨ ֭ſɭᴜ ı],ɔ ʌ j͑ʃɔ ſɭw j͐ʃᴜ }ʃꞇ 📃 ⟩
const KULAN2K = new Float32Array(0o7), KULATAFKAQ = new THREE.Quaternion(), KULAC2W2Q = new THREE.Quaternion(), KULASOST2 = new THREE.Vector3(0o0, 0o1, 0o0);
const KULAKE1E = new THREE.Vector3(0o1, 0o0, 0o0);

function k2fKulaQaroxema( puvecet2: Float32Array, { tafkaq, c2w2q: soqC2w2q, wopo, l6da, soq, haknece, hanasce, sost2 }: KulaQaroxema, xafanitapu: number, hunaq: readonly number[] ): void {
  puvecet2.fill(0o0);
  const pabok = xafani(xafanitapu / ( Math.PI * 0o2 )), b6kaPal6 = hunaqPal6(hunaq, HUNAQKTOP2B6KA), nascePal6 = hunaqPal6(hunaq, HUNAQNASCEL6DA);
  for ( let kek = 0o0; kek < 0o2; kek++ ) {
    const saxeni = c2w2qSaxeni(kek), c2w2q = kek === 0o0 ? -0o1 : 0o1, vepat6 = xafani(pabok + kek * sost2);
    const [ , kneceSefi, kneceL6da, kneceJufu, kneceBasabo, zaz ] = vefalPabokN2k(haknece[kek], vepat6, KULAN2K);
    FLAKN2K.set(c2w2q * kneceSefi, kneceL6da, kneceJufu).multiplyScalar(-soqHave.tafknecel6da - soqHave.zazl6da);
    k2fFlak(puvecet2, saxeni + KNECE, saxeni + TAFKNECE, FLAKN2K, c2w2q * kneceBasabo, soqHave.tafknecel6da, soqHave.zazl6da, -0o1);
    puvecet2[saxeni + ZAZ] = zaz;
    puvecet2[saxeni + TIKFLAK] = 0o263/0o1000;
    k2fKneceHunaq(puvecet2, kek, hunaq);
    if ( !hanasce ) { k2fKulaNasce(puvecet2, kek, xafanitapu, hunaq); continue; }
    const [ , nasceSefi, nasceL6da, nasceJufu, nasceBasabo, kuko1u ] = vefalPabokN2k(hanasce[kek], vepat6, KULAN2K);
    FLAKN2K.set(c2w2q * ( nasceSefi * nascePal6 + pat6SefiHunaq(hunaq) * 0o3/0o100 ), -0o77/0o100 + ( nasceL6da + 0o77/0o100 ) * nascePal6, nasceJufu * nascePal6)
      .multiplyScalar(-soqHave.tafnascel6da - soqHave.kuko1ul6da);
    k2fFlak(puvecet2, saxeni + NASCE, saxeni + TAFNASCE, FLAKN2K, c2w2q * nasceBasabo, soqHave.tafnascel6da, soqHave.kuko1ul6da, 0o1);
    puvecet2[saxeni + KUKO1U] = kuko1u;
    puvecet2[saxeni + TIKPAT6] = 0o146/0o1000;
  }
  const [ , soqL6da, soqKe1e, c2w2qB6ka, z23u, wopoB6ka, wopoC2w2q ] = vefalPabokN2k(soq, pabok, KULAN2K);
  puvecet2[KTOP2 + 0o1] = l6da + soqL6da * 0o100 * hunaqPal6(hunaq, HUNAQKTOP2L6DA);
  puvecet2[KTOP2 + 0o2] = -0o10;
  KULATAFKAQ.setFromAxisAngle(KULAKE1E, tafkaq + soqKe1e * b6kaPal6).multiply(KULAC2W2Q.setFromAxisAngle(KULASOST2, soqC2w2q + c2w2qB6ka * b6kaPal6));
  FLAKTAFKAQ.setFromQuaternion(KULATAFKAQ);
  puvecet2[KTOP2TAFKAQ] = FLAKTAFKAQ.x;
  puvecet2[KTOP2TAFKAQ + 0o1] = FLAKTAFKAQ.y < -Math.PI / 0o2 ? FLAKTAFKAQ.y + Math.PI * 0o2 : FLAKTAFKAQ.y;
  puvecet2[KTOP2TAFKAQ + 0o2] = FLAKTAFKAQ.z;
  puvecet2[Z23U] = z23u * b6kaPal6;
  puvecet2[WOPO] = wopo + wopoB6ka + hunaq[HUNAQWOPOKE1E] * 0o4/0o100;
  puvecet2[WOPO + 0o1] = wopoC2w2q;
}

function k2fKulaTabe( puvecet2: Float32Array, stih2: number, hunaq: readonly number[] ): void {
  puvecet2.fill(0o0);
  const tafkaq = stih2 * 0o7/0o4;
  puvecet2[KTOP2 + 0o1] = 0o2 + 0o5/0o4 * Math.sin(tafkaq) * hunaqPal6(hunaq, HUNAQKTOP2L6DA);
  puvecet2[KTOP2TAFKAQ] = 0o63/0o1000 + 0o173/0o10000 * Math.sin(tafkaq * 0o1/0o2);
  puvecet2[KTOP2TAFKAQ + 0o2] = 0o244/0o10000 * Math.sin(tafkaq * 0o1/0o2);
  puvecet2[Z23U] = 0o37/0o1000;
  puvecet2[Z23U + 0o1] = 0o51/0o1000 * Math.sin(tafkaq * 0o1/0o2);
  puvecet2[WOPO] = -0o134/0o1000;
  puvecet2[WOPO + 0o1] = 0o115/0o1000 * Math.sin(stih2 * 0o23/0o100);
  k2fKtop2Hunaq(puvecet2, hunaq);
  const nascePal6 = hunaqPal6(hunaq, HUNAQNASCEL6DA);
  for ( let kek = 0o0; kek < 0o2; kek++ ) {
    const saxeni = c2w2qSaxeni(kek), c2w2q = kek === 0o0 ? -0o1 : 0o1;
    const k2xane = tafkaq * 0o5/0o4 + kek * Math.PI;
    puvecet2[saxeni + KNECE] = -0o46/0o100 + 0o75/0o1000 * Math.sin(tafkaq + 0o1);
    puvecet2[saxeni + KNECE + 0o1] = c2w2q * 0o263/0o1000 * Math.sin(tafkaq);
    puvecet2[saxeni + KNECE + 0o2] = c2w2q * ( 0o66/0o100 + 0o146/0o1000 * Math.sin(tafkaq) );
    puvecet2[saxeni + TAFKNECE] = -0o3/0o4 - 0o115/0o1000 * Math.cos(tafkaq);
    puvecet2[saxeni + ZAZ] = -0o146/0o1000 + 0o146/0o1000 * Math.cos(tafkaq);
    puvecet2[saxeni + TIKFLAK] = 0o263/0o1000;
    k2fKneceHunaq(puvecet2, kek, hunaq);
    puvecet2[saxeni + NASCE] = -0o50/0o100 + 0o23/0o100 * nascePal6 * Math.sin(k2xane);
    puvecet2[saxeni + NASCE + 0o1] = c2w2q * 0o263/0o1000;
    puvecet2[saxeni + NASCE + 0o2] = c2w2q * ( 0o146/0o1000 + 0o63/0o1000 * Math.cos(k2xane) + pat6SefiHunaq(hunaq) * 0o3/0o100 );
    puvecet2[saxeni + TAFNASCE] = 0o1 + 0o315/0o1000 * nascePal6 * Math.sin(k2xane - 0o115/0o100);
    puvecet2[saxeni + KUKO1U] = 0o315/0o1000 + 0o1/0o4 * Math.sin(k2xane - 0o2);
  }
}

// ⟨ ſɭʞɔƴ ʌ }ʃɹƽ 📃 ⟩

type KfezN2k = readonly [ stih2: number, sefi: number, l6da: number, jufu: number, c2w2qSefi: number, c2w2qL6da: number, c2w2qJufu: number, xema: number ];
const KFEZN2KOXEMANI: KfezN2k[] = [
  [ 0o0, 0o30, 0o10, 0o33, 0o15/0o100, -0o70/0o100, 0o26/0o100, 0o0 ],
  [ 0o21/0o100, 0o31, 0o5, 0o20, 0o15/0o100, -0o100/0o100, 0o2/0o100, 0o0 ],
  [ 0o40/0o100, 0o31, 0o6, 0o6, 0o20/0o100, -0o66/0o100, -0o33/0o100, 0o0 ],
  [ 0o51/0o100, 0o32, 0o14, 0o10, 0o56/0o100, -0o34/0o100, -0o33/0o100, 0o1 ],
  [ 0o65/0o100, 0o31, 0o15, 0o25, 0o61/0o100, -0o36/0o100, 0o16/0o100, 0o1 ],
  [ 0o75/0o100, 0o30, 0o14, 0o33, 0o27/0o100, -0o62/0o100, 0o32/0o100, 0o1/0o10 ],
];
const KFEZKAP2: KfezN2k = [ 0o0, 0o16, 0o12, 0o22, 0o77/0o100, -0o6/0o100, 0o5/0o100, 0o1 ];
// ⟨ j͑ʃɹ ſɭᴜ ɭl̀ɹ ʌ ŋᷠᴜƴ 📃 ⟩
const KAJ2SASAYL6DA = 0o63, KAJ2KOZUL6DA = 0o31;
const KFEZN2K = new Float32Array(0o10), KFEZN2KHAFE = new Float32Array(0o10);
const KFEZC2W2Q = new THREE.Vector3(), KFEZRAQA = new THREE.Vector3(), KFEZK2FAQI = new THREE.Vector3(), KFEZKANTO = new THREE.Vector3();
const KFEZNEBEREQ = new THREE.Matrix4(), KFEZZAZC2W2Q = new THREE.Quaternion(), KFEZTAMAC2W2Q = new THREE.Quaternion(), KFEZTAMAN2K = new THREE.Vector3(), KFEZZ23U = new THREE.Quaternion();
const KFEZZAZTAFKAQ = new THREE.Euler(0o0, 0o0, 0o0, "YXZ"), KFEZSAK = new THREE.Vector3(0o1, 0o0, 0o0);

// ⟨ ſɭʞɔƴ ʌ j͑ʃɹ ſɭᴜ ɽ͑ʃ'ᴜ }ʃw 📃 ⟩
function k2fKfezStih2( { tahalaqazS2k61o: s2k61o }: S2qena, tif: number, kozunuC2w2q: number ): void {
  const { vaxafa, vaxafaK6h6, c2w2qK6h6 } = s2k61o, c2w2qVem2 = s2karanuVem2(Math.abs(c2w2qK6h6), 0o3/0o100, 0o14/0o100);
  const kfezKoto = Math.max(c2w2qVem2, s2karanuVem2(vaxafa, 0o1, 0o14) * s2karanuVem2(vaxafaK6h6 + vaxafa * 0o14/0o100, -0o4, 0o4));
  s2k61o.kfezVem2 += ( kfezKoto - s2k61o.kfezVem2 ) * ( 0o1 - Math.exp(-tif * 0o7/0o4) );
  const kozunuPabok = s2k61o.kfezXafanitapu, pana = kozunuC2w2q < 0o0 && vaxafa > 0o4 ? -0o1 : 0o1;
  if ( s2k61o.kfezVem2 > 0o1/0o100 ) s2k61o.kfezXafanitapu += tif * pana * ( 0o26 + 0o14 * vakokala(vaxafa / 0o244, 0o0, 0o1) ) / 0o100;
  // ⟨ ſɭʞɔƴ ʌ ſɭᴜc̗ ɭʃɜ 📃 ⟩
  const KANTOSTIH2 = 0o46/0o100, KFEZKOL2NU = 0o6;
  if ( Math.floor(kozunuPabok - KANTOSTIH2) !== Math.floor(s2k61o.kfezXafanitapu - KANTOSTIH2) ) {
    if ( Math.abs(c2w2qK6h6) > 0o4/0o100 ) s2k61o.kfezKanto = c2w2qK6h6 * pana > 0o0 ? -0o1 : 0o1;
    else if ( Math.floor(s2k61o.kfezXafanitapu) % KFEZKOL2NU === 0o0 ) s2k61o.kfezKanto = -s2k61o.kfezKanto;
  }
  s2k61o.kfezKantoVem2 += vakokala(s2k61o.kfezKanto - s2k61o.kfezKantoVem2, -tif * 0o13/0o4, tif * 0o13/0o4);
}

// ⟨ ɭʃᴜ ŋᷠᴜ ʌ ſɭʞɔƴ 📃 ⟩
function k2fTamaKfez( puvecet2: Float32Array, kek: number, sost2: number, basabo: number, tikC2w2q: number ): void {
  const saxeni = c2w2qSaxeni(kek), c2w2q = kek === 0o0 ? -0o1 : 0o1;
  KFEZTAMAN2K.copy(KFEZRAQA).addScaledVector(KFEZC2W2Q, -sost2);
  for ( let vek2fe = 0o0; vek2fe < 0o3; vek2fe++ ) {
    k2fKneceFlak(puvecet2, kek, KFEZTAMAN2K.x + KFEZKANTO.x, KFEZTAMAN2K.y + KFEZKANTO.y, KFEZTAMAN2K.z + KFEZKANTO.z, basabo);
    KFEZZ23U.copy(FLAKKTOP2).invert();
    KFEZZAZC2W2Q.setFromEuler(FLAKTAFKAQ.set(puvecet2[saxeni + KNECE], puvecet2[saxeni + KNECE + 0o1], puvecet2[saxeni + KNECE + 0o2]));
    KFEZZAZC2W2Q.premultiply(KFEZZ23U).multiply(KFEZTAMAC2W2Q.setFromAxisAngle(KFEZSAK, puvecet2[saxeni + TAFKNECE]));
    // ⟨ ɭʃᴜ ŋᷠᴜ ʌ ſɭᴜ ɭʃᴜ 📃 ⟩
    const jufuSak = FLAKN2K.copy(KFEZC2W2Q).multiplyScalar(tikC2w2q).applyQuaternion(KFEZTAMAC2W2Q.copy(KFEZZAZC2W2Q).invert());
    const l6daSak = FLAKSOST2.set(0o0, 0o1, 0o0).addScaledVector(jufuSak, -jufuSak.y).normalize();
    KFEZNEBEREQ.makeBasis(KFEZKANTO.crossVectors(l6daSak, jufuSak), l6daSak, jufuSak);
    KFEZZAZTAFKAQ.setFromRotationMatrix(KFEZNEBEREQ);
    puvecet2[saxeni + ZAZ] = vakokala(KFEZZAZTAFKAQ.x, -0o1, 0o1);
    puvecet2[saxeni + ZAZ + 0o1] = vakokala(KFEZZAZTAFKAQ.y, -0o2, 0o2);
    puvecet2[saxeni + ZAZ + 0o2] = vakokala(KFEZZAZTAFKAQ.z, -0o3/0o4, 0o3/0o4);
    KFEZZAZTAFKAQ.set(puvecet2[saxeni + ZAZ], puvecet2[saxeni + ZAZ + 0o1], puvecet2[saxeni + ZAZ + 0o2]);
    // ⟨ ɭʃᴜc̭ ſɟɹƽ ʌ ɭʃᴜ ŋᷠᴜ 📃 ⟩
    KFEZKANTO.set(c2w2q * 0o7/0o4, 0o5, 0o0).applyQuaternion(KFEZTAMAC2W2Q.setFromEuler(KFEZZAZTAFKAQ)).applyQuaternion(KFEZZAZC2W2Q);
  }
  puvecet2[saxeni + TIKFLAK] = 0o3;
}

function k2fKaj2( puvecet2: Float32Array, stih2: number, s2k61o: TahalaqazS2k61o ): void {
  puvecet2.fill(0o0);
  const { kfezXafanitapu, kfezVem2, kfezKantoVem2 } = s2k61o;
  const pabok = xafani(kfezXafanitapu), vivo = s2karanuVem2(kfezVem2, 0o0, 0o1), sahak = Math.sin(stih2 * 0o132/0o100);
  const cab6ka = Math.cos(( pabok < 0o1/0o2 ? pabok * 0o2 : 0o2 - pabok * 0o2 ) * Math.PI) * vivo, kanto = kfezKantoVem2;
  puvecet2[KTOP2] = kanto * 0o3/0o4 * vivo;
  puvecet2[KTOP2TAFKAQ] = 0o37/0o1000;
  puvecet2[KTOP2TAFKAQ + 0o1] = -kanto * 0o5/0o100 * cab6ka;
  puvecet2[Z23U] = ( 0o11/0o100 + 0o10/0o100 * cab6ka ) * vivo + 0o173/0o10000 * sahak;
  puvecet2[Z23U + 0o1] = -kanto * ( 0o3/0o100 * vivo + 0o27/0o100 * cab6ka );
  puvecet2[Z23U + 0o2] = -kanto * 0o5/0o100 * vivo;
  puvecet2[WOPO] = -0o63/0o1000 - puvecet2[Z23U] * 0o3/0o4;
  puvecet2[WOPO + 0o1] = -( puvecet2[Z23U + 0o1] + puvecet2[KTOP2TAFKAQ + 0o1] ) * 0o7/0o10 + 0o63/0o1000 * Math.sin(stih2 * 0o23/0o100) * ( 0o1 - vivo );
  puvecet2[WOPO + 0o2] = kanto * 0o4/0o100 * vivo;
  for ( let kek = 0o0; kek < 0o2; kek++ ) {
    const saxeni = c2w2qSaxeni(kek), c2w2q = kek === 0o0 ? -0o1 : 0o1;
    k2fNasceFlak(puvecet2, kek, c2w2q * 0o10, soqHave.sasay + soqHave.pat6l6da - ( KAJ2SASAYL6DA - KAJ2KOZUL6DA ) / soqPal6, 0o54 + c2w2q * kanto * cab6ka,
      -0o10/0o100, 0o0, c2w2q * 0o14/0o100);
  }

  // ⟨ ſɭʞɔƴ ʌ ſɭᴜ ɭʃᴜ 📃 ⟩
  vefalPabokN2k(KFEZN2KOXEMANI, pabok, KFEZN2KHAFE);
  const kantoTeru = 0o1 - Math.abs(kanto);
  for ( let kol = 0o1; kol < 0o10; kol++ ) KFEZN2K[kol] = KFEZKAP2[kol] + ( KFEZN2KHAFE[kol] - KFEZKAP2[kol] ) * vivo;
  KFEZRAQA.set(KFEZN2K[0o1] * kanto, soqHave.sasay + KFEZN2K[0o2] + 0o6 * kantoTeru, KFEZN2K[0o3] + 0o6 * kantoTeru);
  KFEZC2W2Q.set(KFEZN2K[0o4] * kanto, KFEZN2K[0o5], KFEZN2K[0o6] + 0o3/0o4 * kantoTeru).normalize();
  KFEZK2FAQI.set(0o0, KFEZN2K[0o7], 0o1 - KFEZN2K[0o7]);
  for ( let kek = 0o0; kek < 0o2; kek++ ) {
    const c2w2q = kek === 0o0 ? -0o1 : 0o1, tamaVem2 = 0o1/0o2 - c2w2q * kanto / 0o2;
    KFEZKANTO.set(0o0, 0o5, 0o0);
    k2fTamaKfez(puvecet2, kek, KFEZTAMA * tamaVem2, c2w2q * ( 0o30/0o100 - 0o115/0o100 * tamaVem2 ), tamaVem2 > 0o1/0o2 ? 0o1 : -0o1);
  }
}

// ⟨ ſɭʞɔƴ ʌ ɽ͑ʃ'ᴜ ſ͕ɭᴜ 📃 ⟩
function k2fKfezRaqa( s2qena: S2qena, kaj2Vem2: number ): void {
  if ( kaj2Vem2 <= 0o1/0o2 ) {
    if ( s2qena.kfez ) s2qena.kfez.visible = false;
    return;
  }
  if ( !s2qena.kfez ) {
    s2qena.kfez = kf2Kfez();
    s2qena.kfez.castShadow = true;
    s2qena.hate.add(s2qena.kfez);
  }
  const { kfez } = s2qena;
  kfez.visible = true;
  kfez.position.copy(KFEZRAQA);
  const l6daSak = FLAKN2K.copy(KFEZC2W2Q).negate(), jufuSak = KFEZK2FAQI.addScaledVector(l6daSak, -KFEZK2FAQI.dot(l6daSak)).normalize();
  kfez.quaternion.setFromRotationMatrix(KFEZNEBEREQ.makeBasis(KFEZKANTO.crossVectors(l6daSak, jufuSak), l6daSak, jufuSak));
}

// ⟨ j͑ʃ'ɔ ɭl̀ᴜ ſ͕ɭɜ 🧗 📃 ⟩

export const VEJAQOH6KUNI = 0o44;
export const VEJAQOJUFU = 0o26;
export const VEJAQOPUKAZL6DA = 0o144;
const VEJAQOPUKAZJUFU = 0o36, VEJAQOKAKVEM2 = 0o50/0o100;

// ⟨ ſɭc̗ɔ ſɟɔ ʌ }ʃɹƽ 📃 ⟩
function vejaqoN2k( vepat6: number ): [ l6da: number, h6kuni: number ] {
  const h6kuni = VEJAQOH6KUNI * VEJAQOKAKVEM2 / soqPal6;
  if ( vepat6 < VEJAQOKAKVEM2 ) return [ h6kuni * ( 0o1/0o2 - vepat6 / VEJAQOKAKVEM2 ), 0o0 ];
  const vem2 = ( vepat6 - VEJAQOKAKVEM2 ) / ( 0o1 - VEJAQOKAKVEM2 );
  return [ h6kuni * ( s2karanuVem2(vem2, 0o0, 0o1) - 0o1/0o2 ), Math.sin(vem2 * Math.PI) ];
}

export function vejaqoPukazH6kuni( pukaz: number ): [ l6da: number, jufu: number ] {
  return [ VEJAQOPUKAZL6DA * s2karanuVem2(pukaz, 0o0, 0o3/0o4), VEJAQOPUKAZJUFU * s2karanuVem2(pukaz, 0o35/0o100, 0o1) ];
}

// ⟨ ſɟɔ j͐ʃɹ ʌ j͑ʃɜ ſɭ,ᴜ 📃 ⟩
const vejaqoJufu = ( sefi: number, ka5ik: number ): number => ka5ik - Math.sqrt(Math.max(0o0, ka5ik * ka5ik - sefi * sefi));

function k2fVejaqo( puvecet2: Float32Array, stih2: number, l6da: number, pukaz: number, ka5ikKozunu: number, hunaq: readonly number[] ): void {
  puvecet2.fill(0o0);
  const [ ka5ik, vejaqoJufuSost2, vejaqoPukazL6da, vejaqoPukazJufu ] = [ ka5ikKozunu, VEJAQOJUFU, VEJAQOPUKAZL6DA, VEJAQOPUKAZJUFU ].map(vem2 => vem2 / soqPal6);
  const pabok = l6da / VEJAQOH6KUNI, tafkaq = pabok * Math.PI * 0o2;
  const pukazSabok = s2karanuVem2(pukaz, 0o0, 0o1/0o4), pukazKe1e = s2karanuVem2(pukaz, 0o315/0o10000, 0o35/0o100) * ( 0o1 - s2karanuVem2(pukaz, 0o43/0o100, 0o1) );
  const [ pukazL6da, pukazJufu ] = vejaqoPukazH6kuni(pukaz).map(vem2 => vem2 / soqPal6);
  const b6ka = Math.cos(tafkaq - VEJAQOKAKVEM2 * Math.PI) * ( 0o1 - pukazSabok );
  puvecet2[KTOP2] = 0o3/0o2 * b6ka;
  puvecet2[KTOP2 + 0o1] = -0o4 + 0o3/0o4 * Math.sin(tafkaq * 0o2) * ( 0o1 - pukazSabok ) + 0o1/0o4 * Math.sin(stih2 * 0o3/0o2);
  puvecet2[KTOP2 + 0o2] = 0o1;
  puvecet2[KTOP2TAFKAQ] = 0o51/0o1000 + 0o43/0o100 * pukazKe1e;
  puvecet2[KTOP2TAFKAQ + 0o1] = 0o51/0o1000 * b6ka;
  puvecet2[KTOP2TAFKAQ + 0o2] = -0o51/0o1000 * b6ka;
  puvecet2[Z23U] = 0o244/0o10000 + 0o122/0o1000 * pukazKe1e;
  puvecet2[Z23U + 0o1] = -0o11/0o100 * b6ka;
  puvecet2[Z23U + 0o2] = 0o37/0o1000 * b6ka;
  puvecet2[WOPO] = -0o263/0o1000 * ( 0o1 - pukazSabok ) - 0o1/0o2 * pukazKe1e;
  puvecet2[WOPO + 0o1] = 0o75/0o1000 * b6ka;
  k2fKtop2Hunaq(puvecet2, hunaq, 0o1 - pukazSabok);
  const kneceSefi = Math.min(0o15, ka5ik * 0o63/0o100 + 0o5/0o2) + hunaq[HUNAQKNECESEFINI] * 0o1/0o2, nasceSefi = Math.min(0o23/0o2, ka5ik * 0o1/0o2 + 0o7/0o2) + pat6SefiHunaq(hunaq);
  const kneceJufu = vejaqoJufu(Math.min(kneceSefi, ka5ik * 0o63/0o100), ka5ik), nasceJufu = vejaqoJufu(Math.min(nasceSefi, ka5ik * 0o63/0o100), ka5ik);
  for ( let kek = 0o0; kek < 0o2; kek++ ) {
    const saxeni = c2w2qSaxeni(kek), c2w2q = kek === 0o0 ? -0o1 : 0o1;
    const [ kneceN2k, kneceH6kuni ] = vejaqoN2k(xafani(pabok + kek / 0o2));
    const [ nasceN2k, nasceH6kuni ] = vejaqoN2k(xafani(pabok + 0o35/0o100 + kek / 0o2));
    // ⟨ ſןw ſɭᴜƴ ʌ ɭʃᴜ ŋᷠᴜ 📃 ⟩
    const tamaL6da = ( 0o145 + soqHave.knecel6da - KNECEL6DA + kneceN2k ) * ( 0o1 - pukazSabok ) + Math.max(vejaqoPukazL6da + 0o5/0o2 - pukazL6da, 0o62) * pukazSabok;
    const tamaJufu = ( vejaqoJufuSost2 + kneceJufu - 0o15/0o4 - 0o6 * kneceH6kuni ) * ( 0o1 - pukazSabok ) + Math.max(vejaqoJufuSost2 + 0o2 - pukazJufu, 0o4) * pukazSabok;
    const teru = s2karanuVem2(soqHave.knecel6da - tamaL6da, -0o10, 0o20);
    k2fKneceFlak(puvecet2, kek, c2w2q * ( kneceSefi + ( 0o15 - kneceSefi ) * pukazSabok ), tamaL6da, tamaJufu, c2w2q * ( 0o35/0o100 - 0o72/0o100 * teru ));
    const l2ha = puvecet2[KTOP2TAFKAQ] + puvecet2[Z23U] + puvecet2[saxeni + KNECE] + puvecet2[saxeni + TAFKNECE];
    const zazKoto = -Math.PI * ( 0o1 - 0o1/0o2 * pukazSabok ) - 0o23/0o100 * kneceH6kuni * ( 0o1 - pukazSabok ) - l2ha;
    puvecet2[saxeni + ZAZ] = vakokala(zazKoto, -0o132/0o100, 0o55/0o100) * ( 0o1 - s2karanuVem2(pukaz, 0o55/0o100, 0o1) );
    puvecet2[saxeni + ZAZ + 0o1] = -c2w2q * 0o123/0o100 * ( 0o1 - s2karanuVem2(pukaz, 0o55/0o100, 0o1) );
    puvecet2[saxeni + TIKFLAK] = ( 0o115/0o100 - 0o55/0o100 * kneceH6kuni ) * ( 0o1 - pukazSabok ) + 0o315/0o1000 * pukazSabok;
    const saboStih2 = kek === 0o1 ? 0o146/0o1000 : 0o315/0o1000;
    const nasceSabok = s2karanuVem2(pukaz, saboStih2, saboStih2 + 0o315/0o1000), nasceTeru = s2karanuVem2(pukaz, saboStih2 + 0o244/0o1000, saboStih2 + 0o45/0o100);
    const pat6L6da = ( 0o16 + nasceN2k ) * ( 0o1 - nasceSabok ) + ( vejaqoPukazL6da + soqHave.pat6l6da ) * nasceSabok
      + 0o11 * nasceSabok * ( 0o1 - nasceTeru ) - pukazL6da;
    const pat6Jufu = ( vejaqoJufuSost2 + nasceJufu - 0o15 - 0o6 * nasceH6kuni ) * ( 0o1 - nasceTeru ) + vejaqoPukazJufu * nasceTeru - pukazJufu;
    const basabo = 0o63/0o100 - 0o46/0o100 * nasceTeru;
    k2fNasceFlak(puvecet2, kek, c2w2q * ( nasceSefi + ( 0o6 - nasceSefi ) * nasceTeru ), Math.max(pat6L6da, 0o5), pat6Jufu,
      ( -0o146/0o1000 + 0o315/0o1000 * nasceH6kuni ) * ( 0o1 - nasceTeru ), 0o0, c2w2q * basabo);
    puvecet2[saxeni + KUKO1UC2W2Q] = -c2w2q * 0o52/0o100 * ( 0o1 - nasceTeru );
  }
}

// ⟪ ɭʃᴜ̩ᴜ j͐ʃȝᴜ ʌ j͑ʃɔ ſ͔ɭɔȝ 🍽️ ⟫

const GEP2KA5IK = 0o4, GEP2STIH2 = 0o2, TLASTIH2 = 0o6, GEQSAXESTIH2 = 0o1/0o2;
const GEQBASABO = -0o30/0o100, GEQTAMAH6KUNI = 0o14, GEQPAL6 = 0o1/0o2, W6QAL6DA = 0o10, W6QAJUFU = 0o10;
const GEQW6QA = new THREE.Vector3(), GEQTAFKAQ = new THREE.Quaternion(), GEQC2W2Q = new THREE.Quaternion(), GEQTAMA = new THREE.Vector3();
const GEQNEBEREQ = new THREE.Matrix4(), GEQKOZUNUNEBEREQ = new THREE.Matrix4(), GEQPAL6N2K = new THREE.Vector3(), GEQHATAMA: ( THREE.Object3D | null )[] = [];

const tikGeqKoto = ( geq: GeqS2k61o ): number => geq.tla ? TLASTIH2 : GEP2KA5IK * GEP2STIH2;

function koziGeq( s2k61o: TahalaqazS2k61o ): void {
  s2k61o.geq?.kox2q.removeFromParent();
  s2k61o.geq?.kox2q.traverse(( kek ) => { ( kek as THREE.Mesh ).geometry?.dispose(); });
  s2k61o.geq = null;
}

// ⟨ ſןᴜ j͐ʃэ ʌ j͑ʃɔ ſ͔ɭɔȝ 📃 ⟩
export function saxeGeq( { tahalaqazS2k61o: s2k61o, hatamaHate }: Pick<S2qena, "tahalaqazS2k61o" | "hatamaHate">, kox2q: THREE.Object3D, tla: boolean, kek: number ): void {
  koziGeq(s2k61o);
  const kap2 = new THREE.Box3().setFromObject(kox2q).getCenter(new THREE.Vector3());
  s2k61o.geq = { kox2q, kap2, pal6: 0o1, kek, tla, stih2: 0o0 };
  kox2q.matrixAutoUpdate = false;
  hatamaHate[kek].add(kox2q);
}

// ⟨ ſןw ſɭᴜƴ ʌ j͑ʃɔ ᶅſэ ſ͕ɭᴜ 📃 ⟩
function tikW6qaRaqa( puvecet2: Float32Array, wopoPal6: number ): THREE.Vector3 {
  const tikTafkaq = ( saxeni: number ): THREE.Quaternion => GEQTAFKAQ.setFromEuler(FLAKTAFKAQ.set(puvecet2[saxeni], puvecet2[saxeni + 0o1], puvecet2[saxeni + 0o2]));
  GEQW6QA.set(0o0, W6QAL6DA * wopoPal6, W6QAJUFU * wopoPal6).applyQuaternion(tikTafkaq(WOPO));
  GEQW6QA.y += soqHave.lazl6da - soqHave.z23ul6da;
  GEQW6QA.applyQuaternion(tikTafkaq(Z23U));
  GEQW6QA.y += soqHave.z23ul6da - soqHave.sasay;
  GEQW6QA.applyQuaternion(tikTafkaq(KTOP2TAFKAQ));
  GEQW6QA.x += puvecet2[KTOP2];
  GEQW6QA.y += soqHave.sasay + puvecet2[KTOP2 + 0o1];
  GEQW6QA.z += puvecet2[KTOP2 + 0o2];
  return GEQW6QA;
}

// ⟨ ɭʃᴜ ŋᷠᴜ ʌ j͑ʃɔ ſ͔ɭɔȝ 📃 ⟩
function k2fGeq( s2qena: S2qena, puvecet2: Float32Array, tif: number, kapVem2: number ): void {
  const { tahalaqazS2k61o: s2k61o } = s2qena, { geq } = s2k61o;
  s2k61o.geqVem2 = s2k61o.geqWopo = s2k61o.geqW6qa = 0o0;
  if ( !geq ) return;
  geq.stih2 += tif;
  const koto = tikGeqKoto(geq);
  if ( geq.stih2 >= koto || kapVem2 < 0o1/0o4 ) { koziGeq(s2k61o); return; }
  const geqVem2 = s2karanuVem2(geq.stih2, 0o0, GEQSAXESTIH2) * ( 0o1 - s2karanuVem2(geq.stih2, koto - 0o3/0o4, koto) ) * kapVem2;
  const gep2 = Math.floor(geq.stih2 / GEP2STIH2), vepat6 = xafani(geq.stih2 / GEP2STIH2), TERU = 0o34/0o100;
  const w6qaVem2 = geq.tla ? s2karanuVem2(geq.stih2, 0o1/0o4, 0o5/0o4) * ( 0o1 - s2karanuVem2(geq.stih2, koto - 0o3/0o2, koto - 0o1/0o2) )
    : s2karanuVem2(vepat6, 0o4/0o100, 0o26/0o100) * ( 0o1 - s2karanuVem2(vepat6, 0o40/0o100, 0o64/0o100) );
  geq.pal6 = geq.tla ? 0o1 : 0o1 - ( gep2 + ( vepat6 > TERU ? 0o1 : 0o0 ) ) / GEP2KA5IK;
  s2k61o.geqVem2 = geqVem2;
  s2k61o.geqWopo = w6qaVem2 * ( geq.tla ? -0o24/0o100 : 0o10/0o100 );
  const c6m2 = geq.stih2 > GEP2STIH2 * TERU ? Math.abs(Math.sin(geq.stih2 * 0o6)) * 0o14/0o100 * ( 0o1 - w6qaVem2 ) : 0o0;
  s2k61o.geqW6qa = geqVem2 * ( geq.tla ? w6qaVem2 * 0o14/0o100 : Math.max(c6m2, s2karanuVem2(vepat6, 0o12/0o100, 0o26/0o100) * ( 0o1 - s2karanuVem2(vepat6, TERU, 0o44/0o100) ) * 0o50/0o100) );

  puvecet2[WOPO] += s2k61o.geqWopo * geqVem2;
  for ( const kek of [ WOPO + 0o1, WOPO + 0o2 ] ) puvecet2[kek] *= 0o1 - geqVem2 * 0o3/0o4;
  PUVECET2HAFE.set(puvecet2);
  const { kek } = geq, c2w2q = kek === 0o0 ? -0o1 : 0o1, saxeni = c2w2qSaxeni(kek), kap2Vem2 = 0o1 - w6qaVem2;
  const w6qa = tikW6qaRaqa(puvecet2, s2qena.soqHunaq.wopoPal6);
  k2fKneceFlak(PUVECET2HAFE, kek, w6qa.x + c2w2q * ( 0o1 + 0o7 * kap2Vem2 ), w6qa.y - ( geq.tla ? 0o3 : 0o4 ) - 0o24 * kap2Vem2, w6qa.z + ( geq.tla ? 0o3 : 0o5 ) + 0o6 * kap2Vem2,
    c2w2q * GEQBASABO, GEQTAMAH6KUNI);
  for ( const zaz of [ ZAZ, ZAZ + 0o1, ZAZ + 0o2 ] ) PUVECET2HAFE[saxeni + zaz] = 0o0;
  PUVECET2HAFE[saxeni + TIKFLAK] = 0o3/0o2;
  for ( let n2k = saxeni; n2k < saxeni + NASCE; n2k++ ) puvecet2[n2k] += ( PUVECET2HAFE[n2k] - puvecet2[n2k] ) * geqVem2;
}

// ⟨ ſןw ſɭᴜƴ ʌ j͑ʃɔ ŋᷠɜⅎᶗ‹ 📃 ⟩
function k2fGeqRaqa( s2qena: S2qena ): void {
  const { tahalaqazS2k61o: { geq, geqVem2, geqWopo }, hatamaHate } = s2qena;
  for ( const hate of hatamaHate ) for ( const kek of hate.children ) if ( kek.userData.tama === true ) kek.visible = geq === null || hatamaHate[geq.kek] !== hate;
  if ( !geq ) return;
  const pal6 = GEQPAL6 * geq.pal6 * s2karanuVem2(geqVem2, 0o0, 0o1/0o2);
  geq.kox2q.visible = pal6 > 0o1/0o100;
  if ( !geq.kox2q.visible ) return;
  GEQHATAMA.length = 0o0;
  for ( let kek: THREE.Object3D | null = hatamaHate[geq.kek]; kek && kek !== s2qena.hate; kek = kek.parent ) GEQHATAMA.unshift(kek);
  GEQKOZUNUNEBEREQ.identity();
  for ( const kek of GEQHATAMA ) { kek!.updateMatrix(); GEQKOZUNUNEBEREQ.multiply(kek!.matrix); }
  GEQTAMA.set(0o0, -( GEQTAMAH6KUNI + TAMAL6DA ) / TAMAPAL6, 0o0).applyMatrix4(GEQKOZUNUNEBEREQ);
  GEQC2W2Q.setFromAxisAngle(KFEZSAK, geq.tla ? geqWopo * 0o3 : 0o0);
  GEQNEBEREQ.compose(GEQTAMA, GEQC2W2Q, GEQPAL6N2K.setScalar(pal6));
  geq.kox2q.matrix.makeTranslation(-geq.kap2.x, -geq.kap2.y, -geq.kap2.z).premultiply(GEQNEBEREQ).premultiply(GEQKOZUNUNEBEREQ.invert());
  geq.kox2q.matrixWorldNeedsUpdate = true;
}

// ⟪ j͑ʃ'ᴜ ı],ᴜ ſȷᴜ 📃 ⟫

const PUVECET2HAFE = new Float32Array(PUVECET2KOL2), PUVECET2KOTO = new Float32Array(PUVECET2KOL2);

function k2fVakox2q( puvecet2: Float32Array, hafe: Float32Array, vem2: number ): void {
  for ( let kek = 0o0; kek < PUVECET2KOL2; kek++ ) puvecet2[kek] += ( hafe[kek] - puvecet2[kek] ) * vem2;
}

function k2fTikFlak( s2qena: Pick<S2qena, "tikTamc2k">, kek: number, flak: number, stih2: number ): void {
  s2qena.tikTamc2k[kek].forEach(( tik, tikK2fe ) => {
    const cab6ka = 0o173/0o10000 * Math.sin(stih2 * 0o43/0o100 + kek * Math.PI + tikK2fe * 0o72/0o100);
    if ( tikK2fe === 0o4 ) {
      tik.tamc2kKozu.rotation.x = -0o115/0o1000 * flak;
      tik.tamc2kKozu.rotation.z = -0o63/0o1000 * flak;
      tik.tamc2k1.rotation.x = -0o22/0o100 * flak - cab6ka;
      tik.tamc2k2.rotation.x = -0o16/0o100 * flak;
      return;
    }
    const tikVem2 = flak * ( 0o1 + tikK2fe / 0o20 );
    tik.tamc2kKozu.rotation.x = -0o173/0o1000 * tikVem2 - cab6ka;
    tik.tamc2kKozu.rotation.z = 0o0;
    tik.tamc2k1.rotation.x = -0o26/0o100 * tikVem2 - cab6ka;
    tik.tamc2k2.rotation.x = -0o146/0o1000 * tikVem2;
  });
}

// ⟨ ſȷᴜ ɭʃᴜ 📃 ⟩
function k2fFata( s2qena: Pick<S2qena, "tu5ekanit2banusaiK6h6" | "hatu5ekanit2banusai" | "tu5ekanit2banusaiSak">, stih2H6kuni: number ): void {
  s2qena.tu5ekanit2banusaiK6h6 += stih2H6kuni;
  const fata = s2qena.tu5ekanit2banusaiK6h6;
  if ( fata > FATAKOTO ) s2qena.tu5ekanit2banusaiK6h6 = Math.random() < 0o1/0o10 ? -0o1/0o4 : -0o4 - Math.random() * 0o10;
  const fataVem2 = s2karanuVem2(fata, 0o0, FATATU5EKA) * ( 0o1 - s2karanuVem2(fata, FATASAHAK, FATAKOTO) );
  s2qena.hatu5ekanit2banusai.visible = fataVem2 > 0o1/0o100;
  for ( const cakamaha of [ s2qena.hatu5ekanit2banusai, s2qena.tu5ekanit2banusaiSak ] ) {
    if ( !cakamaha.morphTargetInfluences ) continue;
    cakamaha.morphTargetInfluences[0o0] = 0o1 - Math.abs(fataVem2 * 0o2 - 0o1);
    cakamaha.morphTargetInfluences[0o1] = Math.max(0o0, fataVem2 * 0o2 - 0o1);
  }
}

// ⟨ ᶅſэ ſ͕ɭᴜ 📃 ⟩
function k2fW6qa( s2qena: S2qena, stih2H6kuni: number, stih2: number, kulaVem2: number, vejaqoVem2: number ): void {
  const { tahalaqazS2k61o: s2k61o } = s2qena;
  const vaxafaVem2 = s2karanuVem2(s2k61o.vaxafa, 0o300, 0o450) * ( 0o1 - kulaVem2 ), wopoTafkaq = Math.abs(s2k61o.puvecet2[WOPO + 0o1]);
  const kapVem2 = 0o1/0o2 + Math.sin(stih2 * 0o6) / 0o2;
  const koto = Math.max(s2qena.w6qaVesefi, s2k61o.geqW6qa, vaxafaVem2 * ( 0o10/0o100 + kapVem2 * 0o14/0o100 ), vejaqoVem2 * kapVem2 * 0o10/0o100,
    kulaVem2 * s2karanuVem2(wopoTafkaq, 0o20/0o100, 0o50/0o100) * 0o40/0o100);
  s2k61o.w6qa += ( koto - s2k61o.w6qa ) * ( 0o1 - Math.exp(-stih2H6kuni * 0o14) );
  for ( const cakamaha of [ s2qena.wopo, s2qena.w6qa, s2qena.m2f ] ) if ( cakamaha.morphTargetInfluences ) cakamaha.morphTargetInfluences[0o0] = s2k61o.w6qa;
}

// ⟨ ɭʃᴜ̩ᴜ j͐ʃȝᴜ 📃 ⟩
function k2fS2k61o( s2qena: S2qena, haku1o: TahalaqazHaku1o, tif: number ): void {
  const { hate, tahalaqazS2k61o: s2k61o } = s2qena;
  const { s2karanu, s2karanuK6h6 } = s2k61o;
  const kaj2 = haku1o.kaj2 === true, vejaqo = haku1o.vejaqo === true && !kaj2, kula = haku1o.kula === true && !kaj2 && !vejaqo;
  const qun2 = haku1o.qun2 === true && !kaj2 && !vejaqo && !kula;
  const koto = [ qun2, kula, haku1o.kulaTabe === true, kaj2, vejaqo, ( haku1o.vaxafa ?? 0o0 ) > 0o4 && !kaj2 ];
  const qun2Kozunu = s2karanu[S2KARANUQUN2] > 0o1/0o4;
  const vaxafaKoto = ( haku1o.vaxafa ?? 0o0 ) / hate.scale.x;
  if ( s2k61o.saxe ) {
    koto.forEach(( vem2, kek ) => { s2karanu[kek] = vem2 ? 0o1 : 0o0; s2karanuK6h6[kek] = 0o0; });
    s2k61o.vaxafa = s2k61o.vaxafaKozunu = vaxafaKoto;
    s2k61o.vaxafaK6h6 = s2k61o.flak = s2k61o.flakK6h6 = s2k61o.b6ka = s2k61o.sahax = s2k61o.c2w2qK6h6 = 0o0;
    s2k61o.l6daK6h6 = haku1o.l6daK6h6 ?? 0o0;
    s2k61o.c2w2qKozunu = hate.rotation.y;
    s2k61o.raqaH6kuni.set(0o0, 0o0, 0o0);
    s2k61o.raqaStih2 = 0o1;
    s2k61o.raqaCa3aq = kaj2;
    s2k61o.raqaKozunu.copy(hate.position);
    s2k61o.saxe = false;
    return;
  }
  // ⟨ j͑ʃɹ ſɭᴜ ɽ͑ʃ'ᴜ }ʃw 📃 ⟩
  koto.forEach(( vem2, kek ) => {
    const seheni = S2KARANUSEHENI[kek], h6kuni = s2karanu[kek] - ( vem2 ? 0o1 : 0o0 );
    const vaxafaKek = ( s2karanuK6h6[kek] + seheni * h6kuni ) * tif, pukaz = Math.exp(-seheni * tif);
    s2karanu[kek] = vakokala(( vem2 ? 0o1 : 0o0 ) + ( h6kuni + vaxafaKek ) * pukaz, 0o0, 0o1);
    s2karanuK6h6[kek] = ( s2karanuK6h6[kek] - seheni * vaxafaKek ) * pukaz;
  });
  s2k61o.xafanitapu = haku1o.xafanitapu ?? s2k61o.xafanitapu;
  const VAXAFASEHENI = 0o12, vaxafaH6kuni = s2k61o.vaxafa - vaxafaKoto, vaxafaPukaz = Math.exp(-VAXAFASEHENI * tif);
  const vaxafaVem2 = ( s2k61o.vaxafaK6h6 + VAXAFASEHENI * vaxafaH6kuni ) * tif;
  s2k61o.vaxafa = Math.max(0o0, vaxafaKoto + ( vaxafaH6kuni + vaxafaVem2 ) * vaxafaPukaz);
  s2k61o.vaxafaK6h6 = ( s2k61o.vaxafaK6h6 - VAXAFASEHENI * vaxafaVem2 ) * vaxafaPukaz;
  const pal6 = tif > 0o0 ? 0o1 / tif : 0o0;
  const sahaxKoto = vakokala(( s2k61o.vaxafa - s2k61o.vaxafaKozunu ) * pal6 * 0o203/0o1000000, -0o146/0o1000, 0o146/0o1000);
  s2k61o.vaxafaKozunu = s2k61o.vaxafa;
  const slaf = 0o1 - Math.exp(-tif * 0o6);
  s2k61o.sahax += ( sahaxKoto - s2k61o.sahax ) * slaf;
  const c2w2qH6kuni = Math.atan2(Math.sin(hate.rotation.y - s2k61o.c2w2qKozunu), Math.cos(hate.rotation.y - s2k61o.c2w2qKozunu));
  s2k61o.c2w2qKozunu = hate.rotation.y;
  s2k61o.c2w2qK6h6 += ( vakokala(c2w2qH6kuni * pal6, -0o10, 0o10) - s2k61o.c2w2qK6h6 ) * slaf;
  s2k61o.b6ka += ( vakokala(-s2k61o.c2w2qK6h6 * s2k61o.vaxafa * 0o15/0o100000, -0o173/0o1000, 0o173/0o1000) - s2k61o.b6ka ) * slaf;

  // ⟨ ſɭɜ ſɭ,w ʌ ſȷͷ̗ᴜƽ 📃 ⟩
  if ( qun2Kozunu && !qun2 && !kula && !kaj2 && !vejaqo && s2karanuK6h6[S2KARANUQUN2] < 0o0 && s2k61o.l6daK6h6 < -0o12 ) {
    s2k61o.flakK6h6 -= Math.min(-s2k61o.l6daK6h6 * 0o106/0o100, 0o1060) * ( 0o1 - 0o315/0o1000 * s2karanuVem2(s2k61o.vaxafa, 0o50, 0o310) );
    s2k61o.l6daK6h6 = 0o0;
  }
  if ( qun2 ) s2k61o.l6daK6h6 = haku1o.l6daK6h6 ?? 0o0;
  const FLAKSEHENI = 0o11, flakVem2 = ( s2k61o.flakK6h6 + FLAKSEHENI * s2k61o.flak ) * tif, flakPukaz = Math.exp(-FLAKSEHENI * tif);
  s2k61o.flak = ( s2k61o.flak + flakVem2 ) * flakPukaz;
  s2k61o.flakK6h6 = ( s2k61o.flakK6h6 - FLAKSEHENI * flakVem2 ) * flakPukaz;

  // ⟨ ɽ͑ʃ'ᴜ ſ͕ɭᴜ ʌ ſɭᴜ ɭl̀ɹ 📃 ⟩
  if ( kaj2 !== s2k61o.raqaCa3aq ) {
    s2k61o.raqaCa3aq = kaj2;
    s2k61o.raqaH6kuni.copy(s2k61o.raqaKozunu).sub(hate.position);
    if ( s2k61o.raqaH6kuni.lengthSq() > 0o310 * 0o310 ) s2k61o.raqaH6kuni.set(0o0, 0o0, 0o0);
    s2k61o.raqaStih2 = 0o0;
  }
  if ( s2k61o.raqaStih2 < 0o1 ) {
    s2k61o.raqaStih2 = Math.min(0o1, s2k61o.raqaStih2 + tif * 0o63/0o100);
    const vepat6 = s2karanuVem2(s2k61o.raqaStih2, 0o0, 0o1);
    hate.position.addScaledVector(s2k61o.raqaH6kuni, 0o1 - vepat6);
    hate.position.y += Math.sin(vepat6 * Math.PI) * 0o16 * hate.scale.x;
  }
  s2k61o.raqaKozunu.copy(hate.position);
}

export function kataTahalaqaz( s2qena: S2qena, haku1o: TahalaqazHaku1o ): void {
  const { tahalaqazS2k61o: s2k61o, tahalaqazHunaq } = s2qena;
  const { s2karanu, puvecet2 } = s2k61o;
  const { stih2 } = haku1o;
  soqHave = s2qena.soqHunaq.havecax2l;
  soqPal6 = s2qena.hate.scale.x;
  const tif = vakokala(haku1o.stih2H6kuni, 0o0, 0o1/0o4);
  if ( haku1o.kaj2 !== true ) { s2qena.hate.rotation.x = 0o0; s2qena.hate.rotation.z = 0o0; }
  const kozunuC2w2q = -( s2k61o.raqaKozunu.x - s2qena.hate.position.x ) * Math.sin(s2qena.hate.rotation.y)
    - ( s2k61o.raqaKozunu.z - s2qena.hate.position.z ) * Math.cos(s2qena.hate.rotation.y);
  k2fS2k61o(s2qena, haku1o, tif);

  // ⟨ ſɭᴜ ɭʃᴜ ʌ ſןw j͑ʃ'ɔ ſɟɔ ɭʃɹ 📃 ⟩
  const kataVem2 = s2karanuVem2(s2karanu[S2KARANUKATA], 0o0, 0o1);
  k2fKap2(PUVECET2KOTO, stih2, s2k61o, tahalaqazHunaq[TAHALAQAZTABE]);
  if ( kataVem2 > 0o0 ) {
    k2fKata(PUVECET2HAFE, s2k61o.xafanitapu, s2k61o, vefalKataHunaq(tahalaqazHunaq, s2k61o.vaxafa / soqHave.nascePal6));
    k2fVakox2q(PUVECET2KOTO, PUVECET2HAFE, kataVem2);
  }
  const qun2Vem2 = s2karanuVem2(s2karanu[S2KARANUQUN2], 0o0, 0o1);
  if ( qun2Vem2 > 0o0 ) {
    k2fQun2(PUVECET2HAFE, stih2, s2k61o.l6daK6h6, s2k61o.vaxafa, tahalaqazHunaq[TAHALAQAZQUN2]);
    k2fVakox2q(PUVECET2KOTO, PUVECET2HAFE, qun2Vem2);
  }
  const kulaVem2 = s2karanuVem2(s2karanu[S2KARANUKULA], 0o0, 0o1);
  if ( kulaVem2 > 0o0 ) {
    const tabeVem2 = s2karanuVem2(s2karanu[S2KARANUTABE], 0o0, 0o1);
    const kulaHunaq = tahalaqazHunaq[TAHALAQAZKULA], kulaQaroxema = HAKULA[kulaHunaq[HUNAQKULA] - 0o1];
    s2k61o.kulaXafanitapu += tif * ( kulaQaroxema?.h6kuni ?? 0o1 ) * ( 0o3/0o2 + 0o3/0o2 * s2karanuVem2(s2k61o.vaxafa, 0o0, 0o310) );
    if ( kulaQaroxema ) k2fKulaQaroxema(PUVECET2HAFE, kulaQaroxema, s2k61o.kulaXafanitapu, kulaHunaq);
    else k2fKula(PUVECET2HAFE, s2k61o.kulaXafanitapu, kulaHunaq);
    k2fVakox2q(PUVECET2KOTO, PUVECET2HAFE, kulaVem2 * ( 0o1 - tabeVem2 ) / Math.max(0o1/0o100, 0o1 - kulaVem2 * tabeVem2));
    if ( tabeVem2 > 0o0 ) {
      k2fKulaTabe(PUVECET2HAFE, stih2, tahalaqazHunaq[TAHALAQAZKULATABE]);
      k2fVakox2q(PUVECET2KOTO, PUVECET2HAFE, kulaVem2 * tabeVem2);
    }
  }
  const kaj2Vem2 = s2karanuVem2(s2karanu[S2KARANUKAJ2], 0o0, 0o1);
  if ( kaj2Vem2 > 0o0 ) {
    k2fKfezStih2(s2qena, tif, kozunuC2w2q);
    k2fKaj2(PUVECET2HAFE, stih2, s2k61o);
    k2fVakox2q(PUVECET2KOTO, PUVECET2HAFE, kaj2Vem2);
  }
  const vejaqoVem2 = s2karanuVem2(s2karanu[S2KARANUVEJAQO], 0o0, 0o1);
  if ( vejaqoVem2 > 0o0 ) {
    if ( haku1o.vejaqo === true ) {
      s2k61o.vejaqoL6da = haku1o.vejaqoL6da ?? 0o0;
      s2k61o.vejaqoPukaz = haku1o.vejaqoPukaz ?? 0o0;
      s2k61o.vejaqoKa5ik = haku1o.vejaqoKa5ik ?? VEJAQOKA5IK;
      s2k61o.vejaqoS2sabo[0o0] = haku1o.vejaqoS2sabo?.[0o0] ?? 0o0;
      s2k61o.vejaqoS2sabo[0o1] = haku1o.vejaqoS2sabo?.[0o1] ?? 0o0;
    }
    k2fVejaqo(PUVECET2HAFE, stih2, s2k61o.vejaqoL6da, s2k61o.vejaqoPukaz, s2k61o.vejaqoKa5ik, tahalaqazHunaq[TAHALAQAZVEJAQO]);
    if ( haku1o.kaj2 !== true ) {
      s2qena.hate.rotation.x = s2k61o.vejaqoS2sabo[0o0] * vejaqoVem2;
      s2qena.hate.rotation.z = s2k61o.vejaqoS2sabo[0o1] * vejaqoVem2;
    }
    k2fVakox2q(PUVECET2KOTO, PUVECET2HAFE, vejaqoVem2);
  }
  k2fGeq(s2qena, PUVECET2KOTO, tif, ( 0o1 - kulaVem2 ) * ( 0o1 - kaj2Vem2 ) * ( 0o1 - vejaqoVem2 ));
  puvecet2.set(PUVECET2KOTO);
  k2fKfezRaqa(s2qena, kaj2Vem2);

  // ⟨ ſɟɹƽ ʌ ɭʃᴜc̭ ſɟɹƽ 📃 ⟩
  s2qena.soqCeqHate.position.set(puvecet2[KTOP2], soqHave.sasay + puvecet2[KTOP2 + 0o1], puvecet2[KTOP2 + 0o2]);
  s2qena.soqCeqHate.rotation.set(puvecet2[KTOP2TAFKAQ], puvecet2[KTOP2TAFKAQ + 0o1], puvecet2[KTOP2TAFKAQ + 0o2]);
  s2qena.musoteHate.rotation.set(puvecet2[Z23U], puvecet2[Z23U + 0o1], puvecet2[Z23U + 0o2]);
  s2qena.wopoHate.rotation.set(puvecet2[WOPO], puvecet2[WOPO + 0o1], puvecet2[WOPO + 0o2]);
  s2qena.wopoHate.position.y = soqHave.lazl6da - soqHave.z23ul6da;
  for ( let kek = 0o0; kek < 0o2; kek++ ) {
    const saxeni = c2w2qSaxeni(kek);
    s2qena.haknece[kek].rotation.set(puvecet2[saxeni + KNECE], puvecet2[saxeni + KNECE + 0o1], puvecet2[saxeni + KNECE + 0o2]);
    s2qena.tafanitamcesaiHateOxemani[kek].rotation.x = puvecet2[saxeni + TAFKNECE];
    s2qena.hazaz[kek].rotation.set(puvecet2[saxeni + ZAZ], puvecet2[saxeni + ZAZ + 0o1], puvecet2[saxeni + ZAZ + 0o2]);
    s2qena.hanasce[kek].rotation.set(puvecet2[saxeni + NASCE], puvecet2[saxeni + NASCE + 0o1], puvecet2[saxeni + NASCE + 0o2]);
    s2qena.hatafanitamcesai[kek].rotation.x = puvecet2[saxeni + TAFNASCE];
    s2qena.hapat6te[kek].rotation.set(puvecet2[saxeni + KUKO1U], puvecet2[saxeni + KUKO1UC2W2Q], 0o0);
    s2qena.hatikpat6[kek].rotation.x = puvecet2[saxeni + TIKPAT6];
    k2fTikFlak(s2qena, kek, puvecet2[saxeni + TIKFLAK], stih2);
  }
  k2fGeqRaqa(s2qena);
  k2fFata(s2qena, tif);
  k2fW6qa(s2qena, tif, stih2, kulaVem2, vejaqoVem2);

  // j͑ʃɹ j͐ʃɹ ŋᷠɔ ʌ ֭ſɭэ ſɭw }ʃꞇ ⟅
  if ( haku1o.s2xuru === false ) return;
  k2fSoqteS2xuru(s2qena, { tif, stih2, xafanitapu: s2k61o.xafanitapu, kataVem2: kataVem2 * ( 0o1 - kulaVem2 ) * ( 0o1 - kaj2Vem2 ),
    vaxafa: s2k61o.vaxafa, l6daK6h6: s2k61o.l6daK6h6 * qun2Vem2, kulaVem2, kap2Vem2: kaj2Vem2 });
}

// ⟪ ɭl̀э ſɭᴜ ɭl̀ɹ ʌ ŋᷠᴜƴ 📃 ⟫

const KAJ2SASAY = new THREE.Vector3(), KAJ2K2TAC2W2Q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0o0, 0o1, 0o0), Math.PI);
export function kataKaj2( s2qena: S2qena, { group, seheni }: Pick<S2tani, "group" | "seheni">, stih2: number, stih2H6kuni = 0o0 ): void {
  const { hate } = s2qena;
  hate.quaternion.copy(group.quaternion).multiply(KAJ2K2TAC2W2Q);
  KAJ2SASAY.set(0o0, KAJ2SASAYL6DA - s2qena.soqHunaq.havecax2l.sasay * hate.scale.x, -0o13).applyQuaternion(group.quaternion);
  hate.position.copy(group.position).add(KAJ2SASAY);
  kataTahalaqaz(s2qena, { stih2H6kuni, stih2, vaxafa: Math.abs(seheni), kaj2: true });
}
