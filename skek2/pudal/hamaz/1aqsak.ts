// ≺⧼ ſᶘᴜȝ ʌ j͑ʃᴜƽ 🧵 ⧽≻

import * as THREE from "three";
import { veb6qaiWeh2 } from "../../p6kpu/haweh2.js";
import { H6W6L6DA, LAZL6DA } from "./havecax2l.js";
import { s2karanuVem2 } from "./han2k.js";
import { LUKFENUSOST2, vefalWopoN2k } from "./tez.js";

// ⟪ j͑ʃɹ ſɭᴜ ɽ͑ʃ'ᴜ }ʃw ʌ j͑ʃᴜƽ 📃 ⟫

export type TsaqSak = readonly number[];

export interface TsaqSakHunaq {
  ca3aq: string;
  kozunu: number;
  koto: number;
}

export const HATSAQSAKHUNAQ: TsaqSakHunaq[] = [
  { ca3aq: "tsaqSefi", kozunu: -0o40, koto: 0o40 },
  { ca3aq: "tsaqKozunu", kozunu: 0o0, koto: 0o24 },
  { ca3aq: "tsaqSefini", kozunu: 0o1, koto: 0o30 },
  { ca3aq: "tsaqSahakani", kozunu: 0o4, koto: 0o150 },
  { ca3aq: "tsaqHaga", kozunu: -0o40, koto: 0o40 },
  { ca3aq: "tsaqPukaz", kozunu: -0o30, koto: 0o30 },
  { ca3aq: "tsaqNaxo", kozunu: 0o0, koto: 0o20 },
  { ca3aq: "tsaqGih2", kozunu: 0o0, koto: 0o10 },
  { ca3aq: "tsaqGih2Pal6", kozunu: 0o3, koto: 0o20 },
  { ca3aq: "tsaqGih2Kozunu", kozunu: 0o0, koto: 0o10 },
  { ca3aq: "tsaqKek", kozunu: 0o1, koto: 0o6 },
  { ca3aq: "tsaqTaf", kozunu: 0o0, koto: 0o10 },
  { ca3aq: "tsaqFlak", kozunu: -0o10, koto: 0o10 },
  { ca3aq: "tsaqWeh2Raqa", kozunu: 0o0, koto: 0o10 },
  { ca3aq: "tsaqWeh2Kozunu", kozunu: -0o1, koto: 0xffffff },
  { ca3aq: "tsaqWeh2Koto", kozunu: -0o1, koto: 0xffffff },
  { ca3aq: "tsaqSabok", kozunu: 0o0, koto: 0o20 },
  { ca3aq: "tsaqPahak", kozunu: 0o0, koto: 0o10 },
  { ca3aq: "tsaqF2f", kozunu: 0o0, koto: 0o10 },
  { ca3aq: "tsaqSohok", kozunu: 0o0, koto: 0o10 },
  { ca3aq: "tsaqKs2bu", kozunu: 0o0, koto: 0o10 },
  { ca3aq: "tsaqKs2buKek", kozunu: 0o3, koto: 0o10 },
];
export const [ TSAQWEH2KOZUNU, TSAQWEH2KOTO, TSAQF2F, TSAQSOHOK, TSAQSABOK, TSAQPAHAK, TSAQWEH2RAQA, TSAQKS2BU ] = [ "tsaqWeh2Kozunu", "tsaqWeh2Koto", "tsaqF2f", "tsaqSohok", "tsaqSabok", "tsaqPahak", "tsaqWeh2Raqa", "tsaqKs2bu" ].map(ca3aq => HATSAQSAKHUNAQ.findIndex(hunaq => hunaq.ca3aq === ca3aq));
export const TSAQSAKKOTO = 0o30;

export const TSAQSAKSAK: TsaqSak = [ 0o0, 0o0, 0o10, 0o30, 0o0, 0o0, 0o4, 0o0, 0o10, 0o0, 0o3, 0o0, 0o0, 0o4, -0o1, -0o1, 0o0, 0o4, 0o0, 0o0, 0o0, 0o6 ];

// ⟨ ſᶘᴜȝ ʌ ɭʃɹ j͑ʃᴜ 📃 ⟩
export function tsaqSakP2sa( oxemani: unknown ): number[][] | null {
  if ( !Array.isArray(oxemani) || oxemani.length > TSAQSAKKOTO ) return null;
  const hasak: number[][] = [];
  for ( const sakVop2 of oxemani as unknown[] ) {
    if ( !Array.isArray(sakVop2) ) return null;
    const vefalVem2 = ( kek: number ): number => {
      const vem2: unknown = sakVop2[kek];
      return typeof vem2 === "number" && Number.isFinite(vem2) ? Math.round(vem2) : TSAQSAKSAK[kek];
    };
    hasak.push(HATSAQSAKHUNAQ.map(( { kozunu, koto }, kek ) => Math.max(kozunu, Math.min(koto, vefalVem2(kek)))));
  }
  return hasak;
}

// ⟨ ſᶘᴜȝ ʌ ſןɔ ſ͕ɭɔ }ʃꞇ 📃 ⟩
export const tsaqSakPeqe = ( sak: TsaqSak ): number[] => sak.map(( vem2, kek ) => [ 0o0, 0o4, 0o5 ].includes(kek) && vem2 !== 0o0 ? -vem2 : vem2);

// ⟨ ſᶘᴜȝ ʌ ſɭᴜͷ̗ ɭʃɜƽ 📃 ⟩
export function kaltokTsaqSak( sak: TsaqSak ): number[][] {
  const [ sefi, , sefini, sahakani, , pukaz, , , , , kek ] = sak, sefiKoto = HATSAQSAKHUNAQ[0o0].koto;
  return [ -0o1, 0o1 ].map(c2w2q => {
    const hafe = [ ...sak ], sefiKek = sefi + c2w2q * Math.max(0o1, Math.round(sefini / 0o4));
    hafe[0o0] = Math.abs(sefiKek) > sefiKoto ? sefiKek - Math.sign(sefiKek) * 0o2 * sefiKoto : sefiKek;
    hafe[0o2] = Math.ceil(sefini / 0o2);
    hafe[0o3] = Math.max(HATSAQSAKHUNAQ[0o3].kozunu, Math.round(sahakani + c2w2q * pukaz / 0o4));
    hafe[0o5] = Math.trunc(pukaz / 0o2);
    hafe[0o12] = Math.ceil(kek / 0o2);
    return hafe;
  });
}

const kf2Hapu = ( ...hasak: TsaqSak[] ): TsaqSak[] => hasak.flatMap(sak => [ sak, tsaqSakPeqe(sak) ]);
const kf2Sak = ( ...oxemani: number[] ): TsaqSak => TSAQSAKSAK.map(( vem2, kek ) => oxemani[kek] ?? vem2);

const SEFINITAFKAQ = Math.PI / 0o40, TSAQKA5IK = 0o14;

// ⟨ ſᶘᴜȝ ʌ ſȷɹʞ ʌ ſןw ſɭᴜƴ 📃 ⟩
const HAF2FL6DA: [ sefi: number, l6da: number ][] = [ [ 0o0, 0o15 ], [ 0o6, 0o16 ], [ 0o14, 0o24 ], [ 0o20, 0o30 ], [ 0o30, 0o34 ], [ 0o40, 0o35 ] ];
function vefalF2fL6da( sefi: number ): number {
  const soqSefi = Math.abs(sefi) % 0o100, hatsaqSefi = soqSefi > 0o40 ? 0o100 - soqSefi : soqSefi;
  const kek = Math.max(0o1, HAF2FL6DA.findIndex(( [ koto ] ) => koto >= hatsaqSefi)), [ kozunuSefi, kozunu ] = HAF2FL6DA[kek - 0o1], [ kotoSefi, koto ] = HAF2FL6DA[kek];
  return kozunu + ( koto - kozunu ) * ( hatsaqSefi - kozunuSefi ) / ( kotoSefi - kozunuSefi );
}

// ⟨ ſᶘᴜȝ ʌ ſ͔ɭꞇ ֭ſɭɹ 📃 ⟩
export type TsaqKsaka = "tsaqSak" | "tsaqSabokHaxe" | "tsaqF2fHaxe" | "tsaqSohokHaxe";
export const HATSAQKSAKA: readonly TsaqKsaka[] = [ "tsaqSak", "tsaqSabokHaxe", "tsaqF2fHaxe", "tsaqSohokHaxe" ];

export const vefalTsaqKsaka = ( sak: TsaqSak ): TsaqKsaka =>
  sak[TSAQF2F] > 0o0 ? sak[TSAQSOHOK] > 0o0 ? "tsaqSohokHaxe" : "tsaqF2fHaxe" : sak[TSAQSABOK] > 0o0 ? "tsaqSabokHaxe" : "tsaqSak";

const SABOKKOZUNU = 0o12;
export function catsaraTsaqKsaka( sak: TsaqSak, ksaka: TsaqKsaka ): number[] {
  const hafe = [ ...sak ], [ sefi, n2kKozunu, sefini, sahakani ] = sak, sabokP2sa = sak[TSAQSABOK] > 0o0, kotoSabokP2sa = ksaka === "tsaqSabokHaxe";
  const kozunu = kotoSabokP2sa ? Math.max(n2kKozunu, SABOKKOZUNU) : sabokP2sa && n2kKozunu === SABOKKOZUNU ? 0o0 : n2kKozunu;
  hafe[0o1] = kozunu;
  const f2fP2sa = sak[TSAQF2F] > 0o0, kotoF2fP2sa = ksaka === "tsaqF2fHaxe" || ksaka === "tsaqSohokHaxe";
  hafe[TSAQSABOK] = kotoSabokP2sa ? sabokP2sa ? sak[TSAQSABOK] : 0o14 : 0o0;
  hafe[TSAQF2F] = kotoF2fP2sa ? f2fP2sa ? sak[TSAQF2F] : 0o2 : 0o0;
  hafe[TSAQSOHOK] = ksaka === "tsaqSohokHaxe" ? 0o6 : 0o0;
  if ( kotoSabokP2sa && !sabokP2sa ) { hafe[TSAQPAHAK] = 0o4; hafe[0o3] = Math.min(sahakani, 0o16); }
  if ( kotoF2fP2sa && !f2fP2sa ) {
    const kab6 = sefini / 0o4, kozunuL6da = vefalF2fL6da(sefi - kab6), kotoL6da = vefalF2fL6da(sefi + kab6);
    hafe[0o2] = Math.max(sefini, 0o11);
    hafe[0o3] = Math.max(0o4, Math.round(( kozunuL6da + kotoL6da ) / 0o2 - kozunu * SEFINITAFKAQ * TSAQKA5IK));
    hafe[0o4] = hafe[0o13] = 0o0;
    hafe[0o5] = Math.round(kotoL6da - kozunuL6da);
  }
  return hafe;
}
const kf2F2f = ( f2f: number, sohok: number, ...hasak: TsaqSak[] ): TsaqSak[] => hasak.map(sak => {
  const hafe = catsaraTsaqKsaka(sak, "tsaqF2fHaxe");
  hafe[TSAQF2F] = f2f;
  hafe[TSAQSOHOK] = sohok;
  return hafe;
});

const SABOKSAK = [ 0o0, 0o0, 0o4, 0o1, 0o14, 0o0, 0o4, 0o4, 0o0, 0o4, -0o1, -0o1, 0o14, 0o4 ] as const;
const SOHOKSAK = kf2Sak(0o26, 0o0, 0o30);
export const HATSAQSAK: Record<string, readonly TsaqSak[]> = {
  c2na1aq: kf2Hapu(kf2Sak(0o4, 0o0, 0o10, 0o20, 0o0, 0o5), kf2Sak(0o14, 0o0, 0o10, 0o26, 0o0, 0o7),
    kf2Sak(0o24, 0o0, 0o10, 0o33, 0o0, 0o3), kf2Sak(0o34, 0o0, 0o10, 0o34, 0o0, 0o1)),
  saf: kf2Hapu(kf2Sak(0o34, 0o0, 0o10, 0o134), kf2Sak(0o24, 0o0, 0o10, 0o132, 0o2), kf2Sak(0o14, 0o0, 0o10, 0o130, 0o7), kf2Sak(0o4, 0o0, 0o10, 0o126, 0o17)),
  sabok1aq: [ ...kf2F2f(0o2, 0o0, kf2Sak(0o0, 0o0, 0o26)).map(sak => sak.map(( vem2, kek ) => kek === 0o3 ? 0o14 : vem2)), ...kf2F2f(0o2, 0o5, ...kf2Hapu(SOHOKSAK)),
    ...kf2Hapu(kf2Sak(0o4, 0o13, 0o12, 0o10, ...SABOKSAK), kf2Sak(0o5, 0o7, 0o14, 0o11, ...SABOKSAK), kf2Sak(0o7, 0o3, 0o20, 0o10, ...SABOKSAK)) ],
  f2f1aq: kf2F2f(0o3, 0o0, kf2Sak(0o0, 0o0, 0o26), ...kf2Hapu(SOHOKSAK)),
  sohok1aq: [ ...kf2F2f(0o3, 0o0, kf2Sak(0o0, 0o0, 0o26)), ...kf2F2f(0o3, 0o6, ...kf2Hapu(SOHOKSAK)) ],
};

// ⟪ ſᶘᴜȝ ʌ ſɭэ ֭ſɭэ 📃 ⟫

const TSAQSOQKA5IK = 0o263/0o20;

// ⟨ ſᶘᴜȝ ʌ j͑ʃᴜ ʃɜƽ 📃 ⟩
interface TsaqSabok {
  c2w2q: number;
  h6kuni: number;
  kab6: number;
  hak6h6: [ sahakani: number, kof: number ][];
}

const SABOKVEK2FE = 0o100, SABOKBAX2 = 0o1/0o4;
function kf2TsaqSabok( sabok: number, pahak: number, sahakani: number ): TsaqSabok {
  const c2w2q = sabok > 0o10 ? -0o1 : 0o1, tafkaq = ( c2w2q > 0o0 ? sabok : 0o20 - sabok ) / 0o20 * Math.PI, h6kuni = sahakani / SABOKVEK2FE;
  const flak = ( 0o2/0o100 + 0o15/0o100 * Math.min(0o1, sahakani / 0o50) ) * Math.pow(0o2, ( 0o4 - pahak ) / 0o2), hak6h6: [ number, number ][] = [ [ 0o0, 0o0 ] ];
  let [ psi, sost2, kof ] = [ tafkaq, 0o0, 0o0 ];
  for ( let kek = 0o0; kek < SABOKVEK2FE; kek++ ) {
    psi += ( Math.cos(psi) / ( TSAQSOQKA5IK + kof ) - flak * ( 0o1/0o2 + kek / SABOKVEK2FE ) ) * h6kuni;
    psi = Math.max(psi, -0o5/0o4, -Math.sqrt(0o2 * SABOKBAX2 * kof));
    sost2 += Math.cos(psi) * TSAQSOQKA5IK / ( TSAQSOQKA5IK + kof ) * h6kuni;
    kof = Math.max(0o0, kof + Math.sin(psi) * h6kuni);
    hak6h6.push([ sost2, kof ]);
  }
  return { c2w2q, h6kuni, kab6: Math.sin(tafkaq), hak6h6 };
}

function vefalSabokN2k( { h6kuni: pal6, hak6h6 }: TsaqSabok, h6kuni: number ): [ sahakani: number, kof: number ] {
  const kek = Math.min(hak6h6.length - 0o2, Math.floor(h6kuni / pal6)), vem2 = h6kuni / pal6 - kek, [ sost2, kof ] = hak6h6[kek], [ sost2Koto, kofKoto ] = hak6h6[kek + 0o1];
  return [ sost2 + ( sost2Koto - sost2 ) * vem2, kof + ( kofKoto - kof ) * vem2 ];
}

interface TsaqK6h6 {
  tafkaq: number;
  kozunu: number;
  sefini: number;
  sahakani: number;
  haga: number;
  pukaz: number;
  naxo: number;
  gih2: number;
  gih2Pal6: number;
  gih2Kozunu: number;
  kek: number;
  taf: number;
  flak: number;
  weh2Raqa: number;
  c2w2qJufu: number;
  sabok: TsaqSabok | null;
  f2f: number;
  sohok: number;
  ks2bu: number;
  ks2buKek: number;
}

function vefalTsaqK6h6( sak: TsaqSak ): TsaqK6h6 {
  const [ sefi, kozunu, sefini, sahakani, haga, pukaz, naxo, gih2, gih2Pal6, gih2Kozunu, kek, taf, flak, weh2Raqa, , , sabok, pahak, f2f, sohok, ks2bu, ks2buKek ] = sak;
  const sabokP2sa = sabok > 0o0 && f2f === 0o0;
  return {
    tafkaq: sefi * SEFINITAFKAQ, kozunu: kozunu * SEFINITAFKAQ, sefini: sefini * SEFINITAFKAQ / 0o2, sahakani,
    haga: haga * SEFINITAFKAQ, pukaz: pukaz / 0o2, naxo: 0o1/0o4 + naxo * 0o13/0o100, gih2: gih2 / 0o10, gih2Pal6, gih2Kozunu: gih2Kozunu / 0o10,
    kek, taf: taf / 0o10, flak: flak / 0o10, weh2Raqa: weh2Raqa / 0o10,
    c2w2qJufu: ( sabokP2sa && sabok > 0o10 ? -0o1 : 0o1 ) * Math.cos(( sefi + haga ) * SEFINITAFKAQ) > 0o1/0o10 ? 0o1 : -0o1,
    sabok: sabokP2sa ? kf2TsaqSabok(sabok, pahak, sahakani + Math.abs(pukaz / 0o2) + 0o2) : null, f2f: f2f / 0o10, sohok: sohok / 0o10, ks2bu: ks2bu / 0o10, ks2buKek,
  };
}

const vefalSahakani = ( tsaq: TsaqK6h6, kanto: number ): number => Math.max(0o2, tsaq.sahakani + tsaq.pukaz * kanto - tsaq.taf * tsaq.sahakani * kanto * kanto / 0o4);

// ⟨ ſᶘᴜȝ ʌ }ʃɹƽ 📃 ⟩
function k2fTsaqN2k( tsaq: TsaqK6h6, kanto: number, h6kuni: number, sahakani: number, n2k: THREE.Vector3 ): THREE.Vector3 {
  const vepat6 = Math.min(0o1, h6kuni / Math.min(sahakani, TSAQKA5IK * 0o11/0o4)), { sabok } = tsaq;
  const haga = tsaq.haga * vepat6 * vepat6 * ( 0o3 - 0o2 * vepat6 );
  if ( !sabok ) return k2fTsaqSost2(tsaq, tsaq.tafkaq + tsaq.sefini * kanto + haga, tsaq.kozunu + h6kuni / TSAQKA5IK, sahakani + tsaq.kozunu * TSAQKA5IK, 0o0, n2k);
  const [ sabokH6kuni, kof ] = vefalSabokN2k(sabok, h6kuni), [ sabokSahakani ] = vefalSabokN2k(sabok, sahakani);
  if ( sabok.c2w2q > 0o0 ) return k2fTsaqSost2(tsaq, tsaq.tafkaq + tsaq.sefini * kanto + haga, tsaq.kozunu + sabokH6kuni / TSAQKA5IK, sabokSahakani + tsaq.kozunu * TSAQKA5IK, kof, n2k);
  // ⟨ ᶅſɜ ſןɜ ʌ j͑ʃɜ ſɭ,ᴜ 📃 ⟩
  const kab6 = Math.sin(tsaq.kozunu), sefi = Math.max(kab6, 0o3/0o10) * Math.sin(tsaq.sefini * kanto), jufu = kab6 * Math.cos(tsaq.sefini * kanto), l6da = Math.cos(tsaq.kozunu);
  const ka5ik = Math.hypot(jufu, l6da), kozunuTafkaq = Math.atan2(l6da, jufu), jufuTafkaq = kozunuTafkaq + sabokH6kuni / TSAQKA5IK, wopoTafkaq = Math.min(Math.PI, jufuTafkaq);
  const jufuKoto = ka5ik * Math.cos(wopoTafkaq), l6daKoto = ka5ik * Math.sin(wopoTafkaq), psaz = ( vem2: number ): number => Math.max(0o0, vem2 - Math.PI);
  return k2fTsaqSost2(tsaq, tsaq.tafkaq + Math.atan2(sefi, jufuKoto) + haga, Math.atan2(Math.hypot(sefi, jufuKoto), l6daKoto) + psaz(jufuTafkaq),
    ( Math.PI / 0o2 + psaz(kozunuTafkaq + sabokSahakani / TSAQKA5IK) ) * TSAQKA5IK, kof, n2k);
}

function k2fTsaqSost2( tsaq: TsaqK6h6, tafkaq: number, wopoTafkaq: number, sahakani: number, kof: number, n2k: THREE.Vector3 ): THREE.Vector3 {
  const psazH6kuni = ( wopoTafkaq - Math.PI / 0o2 ) * TSAQKA5IK;
  const qox2 = Math.max(0o0, 0o1 - wopoTafkaq / 0o2), ka5ik = TSAQSOQKA5IK + 0o3/0o4 * qox2 * qox2;
  let kab6 = ka5ik * Math.sin(Math.min(wopoTafkaq, Math.PI * 0o7/0o10)), l6da = ka5ik * Math.cos(Math.min(wopoTafkaq, Math.PI * 0o7/0o10));
  const sefiC2w2q = Math.sin(tafkaq), jufuC2w2q = Math.cos(tafkaq), kofTafkaq = Math.min(wopoTafkaq, Math.PI / 0o2), kofKab6 = kof * Math.sin(kofTafkaq), kofL6da = kof * Math.cos(kofTafkaq);
  if ( psazH6kuni <= 0o0 ) return n2k.set(sefiC2w2q * ( kab6 + kofKab6 ), l6da + kofL6da, jufuC2w2q * ( kab6 + kofKab6 ));
  // ⟨ ֭ſɭᴜ ſɟɹ ʌ ſᶘᴜȝ 📃 ⟩
  const psazVem2 = s2karanuVem2(sahakani, 0o41, 0o54);
  kab6 += ( ka5ik - kab6 ) * psazVem2;
  l6da += ( -psazH6kuni - l6da ) * psazVem2;
  const soqVem2 = s2karanuVem2(-l6da, 0o0, 0o21) * psazVem2, sefiKoto = 0o27/0o2 * sefiC2w2q;
  const jufuKoto = tsaq.c2w2qJufu * ( tsaq.c2w2qJufu > 0o0 ? 0o14 + 0o3 * Math.max(0o0, jufuC2w2q) : 0o13 + 0o11/0o2 * Math.max(0o0, -jufuC2w2q) );
  return n2k.set(sefiC2w2q * ( kab6 + kofKab6 ) + ( sefiKoto - sefiC2w2q * kab6 ) * soqVem2, l6da, jufuC2w2q * ( kab6 + kofKab6 ) + ( jufuKoto - jufuC2w2q * kab6 ) * soqVem2);
}

// ⟪ ſᶘᴜȝ ʌ ſɟɔȝ 📃 ⟫

const TSAQFKABE: [ sefi: number, kof: number ][] = [ [ -0o1, 0o1 ], [ -0o1/0o2, 0o1 ], [ 0o0, 0o1 ], [ 0o1/0o2, 0o1 ], [ 0o1, 0o1 ], [ 0o1, 0o0 ], [ -0o1, 0o0 ], [ -0o1, 0o1 ] ];
const TSAQPSAZKOF = -0o1/0o4, TSAQHAX2PAKOF = 0o1/0o40;

interface TsaqCeqOxemani {
  haxekuxa: number[];
  qan2k: number[];
  weh2: number[];
  havecax2lani: number[];
  tom6nu: Map<number, THREE.Vector3>;
  hakof: number[];
  ks2buWeh2: number[];
  ks2buN2k: number[];
}

// ⟨ ᶅſɔ ֭ſɭɹ ʌ ſɭɔ˞ɹ ʃw 📃 ⟩
const KS2BUFLAK = 0o14/0o10, KS2BUSOST2 = 0o6/0o10;
function k2fKs2bu( { ks2buWeh2, ks2buN2k }: TsaqCeqOxemani, { ks2bu, ks2buKek, weh2Raqa }: TsaqK6h6, weh2: THREE.Color | null, vepat6: number, sefi = 0o0, h6kuni = 0o0, vem2 = 0o0 ): void {
  if ( !weh2 || ks2bu === 0o0 ) { ks2buWeh2.push(0o0, 0o0, 0o0, 0o0); ks2buN2k.push(0o0, 0o0, 0o0); return; }
  const kek = ks2buKek - 0o2, sahakani = Math.max(0o1/0o20, Math.min(ks2bu, 0o1 - weh2Raqa)), flak = Math.min(h6kuni / sahakani * kek, 0o1);
  ks2buWeh2.push(weh2.r, weh2.g, weh2.b, ks2buKek);
  ks2buN2k.push(( vepat6 - weh2Raqa ) / sahakani * ( kek + flak + KS2BUSOST2 / 0o2 ) + vem2 * KS2BUSOST2, sefi, flak);
}

const vefalWeh2 = ( weh2: number ): THREE.Color => new THREE.Color(veb6qaiWeh2(weh2));

const SOST2 = new THREE.Vector3(), SEFIN2K = new THREE.Vector3(), L6DAN2K = new THREE.Vector3(), TOM6NU = new THREE.Vector3(), HAFE = new THREE.Vector3();

// ⟨ }ʃɹƽ ʌ ſɟɔȝ 📃 ⟩
function k2fTsaqTom6nu( tsaq: TsaqK6h6, kanto: number, h6kuni: number, sahakani: number, koto: THREE.Vector3 ): THREE.Vector3 {
  const TSIIKE = 0o1/0o4, sefiTsiike = TSIIKE / ( Math.max(tsaq.sefini, 0o1/0o100) * TSAQKA5IK );
  const h6kuniKek = Math.max(h6kuni, TSIIKE * 0o2);
  k2fTsaqN2k(tsaq, kanto + sefiTsiike, h6kuniKek, sahakani, SEFIN2K).sub(k2fTsaqN2k(tsaq, kanto - sefiTsiike, h6kuniKek, sahakani, HAFE));
  k2fTsaqN2k(tsaq, kanto, h6kuniKek + TSIIKE, sahakani, L6DAN2K).sub(k2fTsaqN2k(tsaq, kanto, h6kuniKek - TSIIKE, sahakani, HAFE));
  return koto.crossVectors(L6DAN2K, SEFIN2K).normalize().multiplyScalar(tsaq.sabok?.c2w2q ?? 0o1);
}

// ⟨ j͑ʃᴜƽ ʌ ֭ſɭᴜ }ʃɹƽ 📃 ⟩
function vefalHavepat6( tsaq: TsaqK6h6, sahakani: number, kotoVepat6: number ): number[] {
  const KOTOVEK2FE = 0o5, WOPOH6KUNI = 0o44, koto = ( 0o1 - kotoVepat6 ) * sahakani, havepat6: number[] = [];
  for ( let h6kuni = 0o0; h6kuni < koto && havepat6.length < 0o240; h6kuni += tsaq.gih2 > 0o0 ? Math.min(0o2, tsaq.gih2Pal6 / 0o12) : h6kuni < WOPOH6KUNI ? 0o3/0o2 : 0o6 ) havepat6.push(h6kuni / sahakani);
  for ( let kek = 0o0; kek <= KOTOVEK2FE; kek++ ) havepat6.push(0o1 - kotoVepat6 + kotoVepat6 * Math.sin(kek / KOTOVEK2FE * Math.PI / 0o2));
  return havepat6;
}

// ⟨ ſᶘᴜȝ ʌ j͐ʃw ſɭʞɔ }ʃw 📃 ⟩
function vefalLukfenuVem2( tal2teHunaq: number, { x: sefi, y: l6da, z: jufu }: THREE.Vector3 ): number {
  if ( ( tal2teHunaq >> ( sefi > 0o0 ? 0o0 : 0o1 ) & 0o1 ) === 0o0 ) return 0o0;
  return s2karanuVem2(-Math.hypot(( l6da - LUKFENUSOST2[0o1] ) * 0o6/0o10, jufu) - Math.max(0o0, 0o7 - Math.abs(sefi)), -0o5, -0o2);
}

// ⟨ ſᶘᴜȝ ʌ j͑ʃп́ɔ j͐ʃw ſɭʞɔ }ʃw 📃 ⟩
function vefalLukfenuKof( { x: sefi, y: l6da, z: jufu }: THREE.Vector3 ): number {
  const h6kuni = Math.hypot(( l6da - LUKFENUSOST2[0o1] ) / 0o4, ( jufu + 0o1 ) / 0o3);
  return Math.exp(-Math.pow(h6kuni, 0o4)) * s2karanuVem2(Math.abs(sefi), 0o4, 0o6) * 0o11/0o10;
}

const h6kuniVem2 = ( kek: number ): number => { const vem2 = Math.sin(kek) * 0o20000; return vem2 - Math.floor(vem2) - 0o1/0o2; };

function k2fTsaqSak( oxemani: TsaqCeqOxemani, tal2teHunaq: number, tsaq: TsaqK6h6, sakKek: number, kek: number, weh2Oxemani: [ THREE.Color, THREE.Color ] | null, ks2buKoto: THREE.Color | null ): void {
  const kantoSost2 = ( 0o2 * kek + 0o1 ) / tsaq.kek - 0o1, kantoSefini = 0o1 / tsaq.kek, slotSefini = tsaq.sefini / tsaq.kek * TSAQKA5IK;
  const sahakaniSost2 = vefalSahakani(tsaq, kantoSost2), gih2 = tsaq.gih2;
  const kotoVepat6 = Math.min(0o1/0o2, slotSefini * ( 0o3/0o4 + tsaq.taf * 0o6 ) / sahakaniSost2);
  const HAVEPAT6 = vefalHavepat6(tsaq, sahakaniSost2, kotoVepat6), weh2Raqa = weh2Oxemani && !ks2buKoto ? HAVEPAT6.findIndex(vepat6 => vepat6 >= tsaq.weh2Raqa) : -0o1;
  const ks2buH6kuni = slotSefini * KS2BUFLAK / sahakaniSost2, ks2buVem2 = h6kuniVem2(sakKek * 0o7 + kek * 0o3 + 0o1);
  const hax2pa = ( vepat6: number, weh2: THREE.Color | null ): void => {
    const gih2Vem2 = gih2 * s2karanuVem2(vepat6, tsaq.gih2Kozunu * 0o7/0o10 - 0o1/0o10, tsaq.gih2Kozunu * 0o7/0o10 + 0o1/0o4);
    const kotoVem2 = Math.max(0o0, ( vepat6 - 0o1 + kotoVepat6 ) / kotoVepat6), kotoSefini = Math.sqrt(Math.max(0o0, 0o1 - kotoVem2 * kotoVem2)) * ( tsaq.sabok ? 0o1 - 0o3/0o10 * vepat6 * vepat6 : 0o1 );
    const h6kuniSost2 = vepat6 * sahakaniSost2, ka5ik = Math.max(0o3, TSAQKA5IK * Math.min(0o1, Math.sin(Math.min(Math.PI / 0o2, tsaq.kozunu + h6kuniSost2 / TSAQKA5IK))));
    const gih2Ka5ik = gih2Vem2 * tsaq.gih2Pal6 * 0o17/0o100 * ( 0o1 - 0o1/0o4 * vepat6 ), gih2Tafkaq = h6kuniSost2 / tsaq.gih2Pal6 * Math.PI * 0o2 + kek * ( 0o1/0o2 + 0o2 * gih2 ) + sakKek;
    const gih2Sefini = Math.min(slotSefini * 0o11/0o10, 0o3/0o4 + tsaq.gih2Pal6 * 0o7/0o100), sefiniVem2 = ( slotSefini * 0o11/0o10 + ( gih2Sefini - slotSefini * 0o11/0o10 ) * gih2Vem2 ) * kotoSefini;
    const kantoKoto = kantoSost2 + gih2Ka5ik * Math.cos(gih2Tafkaq) / ( Math.max(tsaq.sefini, 0o1/0o100) * ka5ik );
    const kab6 = Math.min(tsaq.naxo * 0o5/0o10, slotSefini * Math.sin(Math.min(Math.PI / 0o2, tsaq.kozunu + h6kuniSost2 / TSAQKA5IK)) * 0o3/0o10);
    const kofSost2 = sakKek * TSAQHAX2PAKOF + gih2Ka5ik * ( 0o1 + Math.sin(gih2Tafkaq) ) + tsaq.flak * 0o6 * Math.pow(vepat6, 0o4);
    const kozunuVem2 = tsaq.kozunu > 0o0 ? s2karanuVem2(h6kuniSost2, -0o1/0o2, 0o3) : 0o1, naxo = tsaq.naxo * ( 0o1 + gih2Vem2 + ( tsaq.sabok?.kab6 ?? 0o0 ) ) * ( 0o1/0o4 + 0o3/0o4 * kotoSefini );
    for ( const [ sefi, kofVem2 ] of TSAQFKABE ) {
      const kanto = kantoKoto + sefi * kantoSefini * sefiniVem2 / Math.max(slotSefini, 0o1/0o100);
      const sahakani = vefalSahakani(tsaq, kantoSost2 + sefi * kantoSefini), h6kuni = vepat6 * sahakani;
      k2fTsaqTom6nu(tsaq, kanto, h6kuni, sahakani, TOM6NU);
      const kof = kofVem2 > 0o0 ? ( naxo - kab6 * sefi * sefi ) * kozunuVem2 : TSAQPSAZKOF - gih2Vem2 * tsaq.naxo / 0o2;
      const lukfenuVem2 = vefalLukfenuVem2(tal2teHunaq, k2fTsaqN2k(tsaq, kanto, h6kuni, sahakani, SOST2));
      SOST2.addScaledVector(TOM6NU, ( kof + kofSost2 ) * ( 0o1 - lukfenuVem2 * 0o7/0o10 ) - lukfenuVem2 * 0o14/0o10 + ( lukfenuVem2 > 0o0 ? 0o0 : vefalLukfenuKof(SOST2) ));
      oxemani.haxekuxa.push(SOST2.x, SOST2.y + H6W6L6DA, SOST2.z);
      oxemani.qan2k.push(( ( kofVem2 > 0o0 ? sefi : sefi * 0o37/0o40 ) + 0o1 ) / 0o4 + kek % 0o2 / 0o2, vepat6);
      if ( weh2 ) oxemani.weh2.push(weh2.r, weh2.g, weh2.b);
      k2fKs2bu(oxemani, tsaq, ks2buKoto, vepat6, sefi, ks2buH6kuni, ks2buVem2);
    }
  };
  const fkabe = TSAQFKABE.length;
  const n2kSaxe = oxemani.haxekuxa.length / 0o3;
  let kol2nu = 0o0;
  HAVEPAT6.forEach(( vepat6, bahaskek2 ) => {
    hax2pa(vepat6, weh2Oxemani ? weh2Oxemani[ks2buKoto || bahaskek2 <= weh2Raqa ? 0o0 : 0o1] : null);
    if ( bahaskek2 > 0o0 ) for ( let sefi = 0o0; sefi < fkabe - 0o1; sefi++ ) {
      const kozunu = n2kSaxe + ( kol2nu - 0o1 ) * fkabe + sefi, koto = kozunu + fkabe;
      oxemani.havecax2lani.push(kozunu, koto, kozunu + 0o1, kozunu + 0o1, koto, koto + 0o1);
    }
    kol2nu++;
    if ( bahaskek2 === weh2Raqa && bahaskek2 + 0o1 < HAVEPAT6.length ) { hax2pa(vepat6, weh2Oxemani![0o1]); kol2nu++; }
  });
}

// ⟨ ſᶘᴜȝ ʌ ſɭᴜ ᶅſᴜƴ 📃 ⟩
function k2fTsaqKawaz( oxemani: TsaqCeqOxemani, tsaq: TsaqK6h6, sakKek: number, weh2: THREE.Color | null, ks2buKoto: THREE.Color | null, kotoL6da = Infinity ): void {
  const SEFINI = 0o10, L6DA = 0o14, n2kSaxe = oxemani.haxekuxa.length / 0o3;
  for ( let bahaskek2 = 0o0; bahaskek2 <= L6DA; bahaskek2++ ) for ( let sefi = 0o0; sefi <= SEFINI; sefi++ ) {
    const kanto = ( sefi / SEFINI * 0o2 - 0o1 ) * 0o17/0o20, sahakani = vefalSahakani(tsaq, kanto);
    const h6kuni = bahaskek2 / L6DA * Math.min(sahakani * 0o7/0o10, 0o34 - tsaq.kozunu * TSAQKA5IK, kotoL6da);
    k2fTsaqTom6nu(tsaq, kanto, h6kuni, sahakani, TOM6NU);
    k2fTsaqN2k(tsaq, kanto, h6kuni, sahakani, SOST2).addScaledVector(TOM6NU, 0o1/0o10 + sakKek * TSAQHAX2PAKOF);
    oxemani.haxekuxa.push(SOST2.x, SOST2.y + H6W6L6DA, SOST2.z);
    oxemani.qan2k.push(sefi % 0o2 / 0o4, bahaskek2 / L6DA);
    if ( weh2 ) oxemani.weh2.push(weh2.r, weh2.g, weh2.b);
    k2fKs2bu(oxemani, tsaq, ks2buKoto, h6kuni / sahakani);
    if ( bahaskek2 === 0o0 || sefi === 0o0 ) continue;
    const koto = n2kSaxe + bahaskek2 * ( SEFINI + 0o1 ) + sefi, kozunu = koto - SEFINI - 0o1;
    oxemani.havecax2lani.push(kozunu - 0o1, koto - 0o1, kozunu, kozunu, koto - 0o1, koto);
  }
}

// ⟪ ſᶘᴜȝ ʌ ſȷɹʞ 📃 ⟫

const F2FH6KUNI = 0o5/0o10, F2FKAWAZH6KUNI = 0o1/0o2, F2FKOF = 0o1/0o4, F2FKAWAZQAN2K = [ 0o2/0o40, 0o1/0o2 ] as const, F2FQAN2K = [ 0o10/0o40, 0o1/0o4 ] as const, SOHOKKOL2 = 0o6, SOHOKHAX2PAKOF = 0o1/0o40;
const F2FKOZUNU = new THREE.Vector3(), F2FSEFI = new THREE.Vector3(), F2FL6DA = new THREE.Vector3(), F2FTOM6NU = new THREE.Vector3();

// ⟨ ſᶘᴜȝ ʌ ſȷɹʞ ʌ j͑ʃɜ ſɭ,ᴜ j͑ʃᴜꞇ 📃 ⟩
function f2fKobeP2sa( { tafkaq, kozunu, sefini, haga, sahakani, pukaz, sohok }: TsaqK6h6, tafkaqKek: number, l6da: number, sohokP2sa: boolean ): boolean {
  const vepat6 = ( l6da - kozunu * TSAQKA5IK ) / Math.max(0o1, sahakani), tafkaqSost2 = tafkaqKek - tafkaq - haga * vepat6, kanto = Math.atan2(Math.sin(tafkaqSost2), Math.cos(tafkaqSost2)) / Math.max(sefini, 0o1/0o100);
  return vepat6 >= 0o0 && Math.abs(kanto) <= 0o1 && vepat6 * sahakani <= ( sahakani + pukaz * kanto ) * ( sohokP2sa ? 0o1 : 0o1 - sohok );
}

function k2fTsaqF2f( oxemani: TsaqCeqOxemani, sohokOxemani: TsaqCeqOxemani, tal2teHunaq: number, tsaq: TsaqK6h6, hakobe: readonly TsaqK6h6[], sakKek: number, weh2: number, [ weh2Kozunu, weh2Koto ]: [ THREE.Color | null, THREE.Color | null ], ks2buKoto: THREE.Color | null ): void {
  const kozunuH6kuni = tsaq.kozunu * TSAQKA5IK, kof = F2FKOF + sakKek * TSAQHAX2PAKOF, sefiKol2 = Math.max(0o4, Math.ceil(tsaq.sefini * 0o2 * TSAQKA5IK / F2FKAWAZH6KUNI));
  // ⟨ ſןw ſɭᴜƴ 📃 ⟩
  const vefalF2fSahakani = ( kanto: number ): number => {
    const kotoVem2 = Math.max(0o0, 0o1 - ( 0o1 - Math.abs(kanto) ) * Math.max(tsaq.sefini, 0o1/0o100) * TSAQKA5IK / 0o3);
    return Math.max(0o1, vefalSahakani(tsaq, kanto) - 0o3 * ( 0o1 - Math.sqrt(0o1 - kotoVem2 * kotoVem2) ));
  };
  const n2kF2f = ( kanto: number, h6kuni: number, kofVem2: number, koto: THREE.Vector3 ): THREE.Vector3 => vefalWopoN2k(tsaq.tafkaq + tsaq.sefini * kanto + tsaq.haga * h6kuni / vefalSahakani(tsaq, kanto), kozunuH6kuni + h6kuni, kofVem2, koto);
  const vefalSohok = ( vepat6: number ): number => tsaq.sohok === 0o0 ? 0o1 : Math.min(0o1, Math.max(0o0, ( 0o1 - vepat6 ) / tsaq.sohok));
  const vefalLukfenuH6kuni = ( { x: sefi, y: l6da, z: jufu }: THREE.Vector3 ): number => Math.abs(sefi) > 0o6 ? Math.hypot(( jufu - LUKFENUSOST2[0o0] + 0o14/0o10 ) / 0o2, ( l6da - H6W6L6DA - LUKFENUSOST2[0o1] ) * 0o3/0o10) : 0o10;
  const lukfenuP2sa = ( { x: sefi, y: l6da, z: jufu }: THREE.Vector3 ): boolean => Math.abs(sefi) > 0o6 && ( vefalLukfenuVem2(tal2teHunaq, HAFE.set(sefi, l6da - H6W6L6DA, jufu)) > 0o1/0o2
    || vefalLukfenuH6kuni(HAFE.set(sefi, l6da, jufu)) < 0o1 );

  // ⟨ ſȷɹʞ ʌ ſɭɔ˞ɹ ʃw 📃 ⟩
  const k2fF2fKs2bu = ( kek: TsaqCeqOxemani, kanto: number, vepat6: number, vem2: number ): void =>
    k2fKs2bu(kek, tsaq, ks2buKoto, vepat6 - 0o3/0o2 / tsaq.sahakani * Math.abs(Math.sin(( tsaq.tafkaq + tsaq.sefini * kanto ) * 0o14)), 0o0, 0o0, vem2);

  // ⟨ ſɭᴜ ᶅſᴜƴ ʌ j͑ʃɜ ֭ſɭɜƽ 📃 ⟩
  const kf2Kawaz = ( kozunu: number, koto: number, sohokVem2: number ): void => {
    const kek = sohokVem2 < 0o1 ? sohokOxemani : oxemani, kawazKof = sohokVem2 < 0o1 ? F2FKOF * ( 0o1/0o4 + sohokVem2 ) + sakKek % 0o4 * SOHOKHAX2PAKOF : kof, saxeni = kek.haxekuxa.length / 0o3, l6daKol2 = Math.max(0o1, Math.ceil(( koto - kozunu ) * tsaq.sahakani / F2FKAWAZH6KUNI));
    const kawazWeh2 = weh2Kozunu ?? vefalWeh2(weh2);
    for ( let l6da = 0o0; l6da <= l6daKol2; l6da++ ) for ( let sefi = 0o0; sefi <= sefiKol2; sefi++ ) {
      const kanto = sefi / sefiKol2 * 0o2 - 0o1;
      n2kF2f(kanto, ( kozunu + ( koto - kozunu ) * l6da / l6daKol2 ) * vefalF2fSahakani(kanto), kawazKof, SOST2);
      n2kF2f(kanto, ( kozunu + ( koto - kozunu ) * l6da / l6daKol2 ) * vefalF2fSahakani(kanto), kawazKof + 0o1, F2FTOM6NU).sub(SOST2).normalize();
      SOST2.addScaledVector(F2FTOM6NU, -s2karanuVem2(-vefalLukfenuH6kuni(SOST2), -0o7/0o10, -0o4/0o10));
      kek.tom6nu.set(kek.haxekuxa.length / 0o3, F2FTOM6NU.clone());
      kek.haxekuxa.push(SOST2.x, SOST2.y, SOST2.z);
      kek.qan2k.push(...F2FKAWAZQAN2K);
      kek.hakof.push(kawazKof);
      if ( sohokVem2 < 0o1 ) kek.weh2.push(kawazWeh2.r, kawazWeh2.g, kawazWeh2.b, sohokVem2);
      else if ( weh2Kozunu ) kek.weh2.push(kawazWeh2.r, kawazWeh2.g, kawazWeh2.b);
      k2fF2fKs2bu(kek, kanto, kozunu + ( koto - kozunu ) * l6da / l6daKol2, 0o0);
      if ( l6da === 0o0 || sefi === 0o0 ) continue;
      const kekKoto = saxeni + l6da * ( sefiKol2 + 0o1 ) + sefi, kekKozunu = kekKoto - sefiKol2 - 0o1;
      kek.havecax2lani.push(kekKozunu - 0o1, kekKoto - 0o1, kekKozunu, kekKozunu, kekKoto - 0o1, kekKoto);
    }
  };
  kf2Kawaz(0o0, 0o1 - tsaq.sohok, 0o1);
  if ( tsaq.sohok > 0o0 ) for ( let kek = 0o0; kek < SOHOKKOL2; kek++ ) kf2Kawaz(0o1 - tsaq.sohok * ( SOHOKKOL2 - kek ) / SOHOKKOL2, 0o1 - tsaq.sohok * ( SOHOKKOL2 - kek - 0o1 ) / SOHOKKOL2, 0o1 - ( kek + 0o1/0o2 ) / SOHOKKOL2);

  // ⟨ j͑ʃᴜƽ ʌ ſȷɹʞ 📃 ⟩
  const f2fL6da = 0o3/0o10 + tsaq.f2f * 0o11/0o10;
  for ( let l6da = 0o0, l6daKek = 0o0; l6da < tsaq.sahakani + Math.abs(tsaq.pukaz); l6da += F2FH6KUNI, l6daKek++ ) {
    const kab6 = Math.max(0o1/0o10, Math.sin(Math.min(Math.PI / 0o2, tsaq.kozunu + l6da / TSAQKA5IK))), kol2 = Math.max(0o1, Math.round(tsaq.sefini * 0o2 * TSAQKA5IK * kab6 / F2FH6KUNI));
    for ( let sefi = 0o0; sefi < kol2; sefi++ ) {
      const vem2 = h6kuniVem2(l6daKek * 0o51 + sefi * 0o7 + 0o1), l6daVem2 = h6kuniVem2(l6daKek * 0o13 + sefi * 0o61 + 0o3);
      const kanto = ( sefi + 0o1/0o2 + ( l6daKek % 0o2 - 0o1/0o2 + vem2 ) * 0o1/0o2 ) / kol2 * 0o2 - 0o1, h6kuni = Math.max(0o0, l6da + l6daVem2 * F2FH6KUNI), vepat6 = h6kuni / vefalF2fSahakani(kanto), sohokVem2 = vefalSohok(vepat6);
      if ( vepat6 > 0o1 || sohokVem2 < 0o3/0o10 ) continue;
      if ( hakobe.some(kobe => f2fKobeP2sa(kobe, tsaq.tafkaq + tsaq.sefini * kanto + tsaq.haga * h6kuni / vefalSahakani(tsaq, kanto), kozunuH6kuni + h6kuni, tsaq.sohok > 0o0)) ) continue;
      n2kF2f(kanto, h6kuni, kof - 0o1/0o10, F2FKOZUNU);
      if ( lukfenuP2sa(F2FKOZUNU) ) continue;
      n2kF2f(kanto, h6kuni, kof + 0o1, F2FTOM6NU).sub(F2FKOZUNU).normalize();
      n2kF2f(kanto, h6kuni + 0o1/0o4, kof - 0o1/0o10, F2FL6DA).sub(F2FKOZUNU).normalize().applyAxisAngle(F2FTOM6NU, vem2 * 0o3);
      F2FSEFI.crossVectors(F2FTOM6NU, F2FL6DA).normalize();
      const sahakani = f2fL6da * ( 0o1/0o4 + 0o3/0o4 * sohokVem2 ) * ( 0o1 + l6daVem2 / 0o2 ), sefini = F2FH6KUNI * 0o3/0o10 * ( 0o1/0o2 + sohokVem2 / 0o2 ), saxeni = oxemani.haxekuxa.length / 0o3;
      // ⟨ ſᶘᴜȝ ʌ ſןw ſɭᴜƴ 📃 ⟩
      for ( const [ kantoSefi, kantoL6da, kekVepat6 ] of [ [ -0o1, 0o0, 0o0 ], [ 0o1, 0o0, 0o0 ], [ -0o6/0o10, 0o1/0o4, 0o6/0o10 ], [ 0o6/0o10, 0o1/0o4, 0o6/0o10 ], [ 0o0, 0o4/0o10, 0o1 ] ] ) {
        SOST2.copy(F2FKOZUNU).addScaledVector(F2FSEFI, kantoSefi * sefini).addScaledVector(F2FL6DA, kantoL6da * sahakani).addScaledVector(F2FTOM6NU, kekVepat6 * sahakani);
        oxemani.tom6nu.set(oxemani.haxekuxa.length / 0o3, F2FTOM6NU.clone());
        oxemani.haxekuxa.push(SOST2.x, SOST2.y, SOST2.z);
        oxemani.qan2k.push(...F2FQAN2K);
        const n2kWeh2 = !ks2buKoto && kekVepat6 > tsaq.weh2Raqa ? weh2Koto : weh2Kozunu;
        if ( n2kWeh2 ) oxemani.weh2.push(n2kWeh2.r, n2kWeh2.g, n2kWeh2.b);
        k2fF2fKs2bu(oxemani, kanto, vepat6, l6daVem2);
      }
      oxemani.havecax2lani.push(...[ 0o0, 0o1, 0o2, 0o2, 0o1, 0o3, 0o2, 0o3, 0o4 ].map(kek => saxeni + kek));
    }
  }
}

// ⟨ j͑ʃɜ ֭ſɭɜƽ ʌ ſ͔ɭꞇ ֭ſɭɹ 📃 ⟩
const tsaqSohokLac2 = ( havecax2lani: number[], hakof: number[] ): number[] => Array.from({ length: havecax2lani.length / 0o3 }, ( s2tona, kek ) => havecax2lani.slice(kek * 0o3, kek * 0o3 + 0o3))
  .sort(( [ kozunu ], [ koto ] ) => hakof[koto] - hakof[kozunu]).flat();

export interface TsaqSakCeq {
  tsaq: THREE.BufferGeometry | null;
  tsaqWeh2: THREE.BufferGeometry | null;
  tsaqSohok: THREE.BufferGeometry | null;
}

const SABOKHAX2PA = 0o3, SABOKHAX2PATAFKAQ = 0o13/0o100;

export function kf2TsaqSakCeq( hasak: readonly TsaqSak[], weh2: number, tal2teHunaq = 0o0 ): TsaqSakCeq {
  const kf2Oxemani = (): TsaqCeqOxemani => ( { haxekuxa: [], qan2k: [], weh2: [], havecax2lani: [], tom6nu: new Map(), hakof: [], ks2buWeh2: [], ks2buN2k: [] } );
  const sakOxemani = kf2Oxemani(), weh2Oxemani = kf2Oxemani(), sohokOxemani = kf2Oxemani();
  const hatsaq = hasak.map(vefalTsaqK6h6);
  hasak.forEach(( sak, sakKek ) => {
    const tsaq = hatsaq[sakKek], weh2Kozunu = sak[TSAQWEH2KOZUNU], weh2Koto = sak[TSAQWEH2KOTO];
    const sakWeh2: [ THREE.Color, THREE.Color ] | null = weh2Kozunu < 0o0 && weh2Koto < 0o0 ? null
      : [ vefalWeh2(weh2Kozunu < 0o0 ? weh2 : weh2Kozunu), vefalWeh2(weh2Koto < 0o0 ? weh2 : weh2Koto) ];
    const oxemani = sakWeh2 ? weh2Oxemani : sakOxemani, ks2buKoto = sakWeh2 && tsaq.ks2bu > 0o0 ? sakWeh2[0o1] : null;
    if ( tsaq.f2f > 0o0 ) return k2fTsaqF2f(oxemani, sohokOxemani, tal2teHunaq, tsaq, hatsaq.filter(( hafe, hafeKek ) => hafeKek > sakKek && hafe.f2f > 0o0), sakKek, weh2, sakWeh2 ?? [ null, null ], ks2buKoto);
    // ⟨ ֭ſɭᴜ j͑ʃᴜƽ ʌ j͑ʃᴜ ʃɜƽ 📃 ⟩
    const { sabok, kozunu } = tsaq, hax2paC2w2q = kozunu > SABOKHAX2PA * SABOKHAX2PATAFKAQ ? -0o1 : 0o1;
    for ( let hax2pa = sabok ? SABOKHAX2PA - 0o1 : 0o0; hax2pa >= 0o0; hax2pa-- ) {
      const kekTsaq = hax2pa === 0o0 ? tsaq : { ...tsaq, kozunu: kozunu + hax2paC2w2q * hax2pa * SABOKHAX2PATAFKAQ, sahakani: tsaq.sahakani * ( 0o1 - hax2pa / 0o10 ), tafkaq: tsaq.tafkaq + ( hax2pa % 0o2 ) * tsaq.sefini / tsaq.kek / 0o2 };
      for ( let kek = 0o0; kek < tsaq.kek; kek++ ) k2fTsaqSak(oxemani, tal2teHunaq, sabok ? { ...kekTsaq, sahakani: kekTsaq.sahakani * ( 0o1 + h6kuniVem2(Math.abs(sak[0o0]) + kek * 0o7 + hax2pa * 0o3 + 0o1) * 0o3/0o10 ) } : kekTsaq, sakKek, kek, sakWeh2, ks2buKoto);
    }
    const kawazL6da = SABOKHAX2PA * SABOKHAX2PATAFKAQ;
    if ( sabok ) k2fTsaqKawaz(oxemani, { ...tsaq, sabok: null, haga: 0o0, sahakani: 0o100, kozunu: hax2paC2w2q < 0o0 ? 0o0 : kozunu }, sakKek, sakWeh2?.[0o0] ?? null, null, ( hax2paC2w2q < 0o0 ? kozunu : kawazL6da ) * TSAQKA5IK);
    else if ( tsaq.gih2 > 0o0 ) k2fTsaqKawaz(oxemani, tsaq, sakKek, sakWeh2?.[0o0] ?? null, ks2buKoto);
  });
  const kf2Ceq = ( { haxekuxa, qan2k, weh2: weh2Kek, havecax2lani, tom6nu, hakof, ks2buWeh2, ks2buN2k }: TsaqCeqOxemani, weh2Kol2 = 0o3 ): THREE.BufferGeometry | null => {
    if ( havecax2lani.length === 0o0 ) return null;
    const ceq = new THREE.BufferGeometry();
    ceq.setAttribute("position", new THREE.Float32BufferAttribute(haxekuxa, 0o3));
    ceq.setAttribute("uv", new THREE.Float32BufferAttribute(qan2k, 0o2));
    if ( weh2Kek.length > 0o0 ) ceq.setAttribute("color", new THREE.Float32BufferAttribute(weh2Kek, weh2Kol2));
    if ( ks2buWeh2.some(vem2 => vem2 > 0o0) ) {
      ceq.setAttribute("ks2buWeh2", new THREE.Float32BufferAttribute(ks2buWeh2, 0o4));
      ceq.setAttribute("ks2buN2k", new THREE.Float32BufferAttribute(ks2buN2k, 0o3));
    }
    ceq.setIndex(weh2Kol2 === 0o3 ? havecax2lani : tsaqSohokLac2(havecax2lani, hakof));
    ceq.computeVertexNormals();
    for ( const [ kek, { x: sefi, y: l6da, z: jufu } ] of tom6nu ) ceq.getAttribute("normal").setXYZ(kek, sefi, l6da, jufu);
    return ceq;
  };
  return { tsaq: kf2Ceq(sakOxemani), tsaqWeh2: kf2Ceq(weh2Oxemani), tsaqSohok: kf2Ceq(sohokOxemani, 0o4) };
}

// ⟨ j͑ʃᴜƽ ʌ }ʃɹƽ 📃 ⟩
export function vefalTsaqSakN2k( sak: TsaqSak, vepat6: number, koto = new THREE.Vector3() ): THREE.Vector3 {
  const tsaq = vefalTsaqK6h6(sak);
  if ( tsaq.f2f > 0o0 ) {
    vefalWopoN2k(tsaq.tafkaq + tsaq.haga * vepat6, tsaq.kozunu * TSAQKA5IK + vepat6 * tsaq.sahakani, F2FKOF + tsaq.f2f, koto).y -= LAZL6DA;
    return koto;
  }
  k2fTsaqN2k(tsaq, 0o0, vepat6 * tsaq.sahakani, tsaq.sahakani, koto);
  k2fTsaqTom6nu(tsaq, 0o0, vepat6 * tsaq.sahakani, tsaq.sahakani, TOM6NU);
  koto.addScaledVector(TOM6NU, tsaq.naxo + tsaq.flak * 0o6 * Math.pow(vepat6, 0o4));
  koto.y += H6W6L6DA - LAZL6DA;
  return koto;
}
