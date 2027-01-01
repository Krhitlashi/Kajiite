// ≺⧼ ſɭɜ ſɭ,w ʌ j͑ʃ'ᴜ j͑ʃᴜ ſɭᴜ 📃 ⧽≻

import * as THREE from "three";

export type KozuVasakaVop2 = [ ca3aq: number, vop2: string ];

export const KOZUVEPAT6 = 0o14;
export const KOZUKOTO = 0o400;
const KOZUVEM2 = 0o10;
const KSAKAVEM2 = 0o4;
const VEK2FE = 0o20;
const VEK2FEHAT = VEK2FE * VEK2FE;
const PSAZ = 0o20000;
const CA3AQVEM2 = 0o10000;
const HETASAXE = -0o100000;

interface KozuQoxa { vepat6ni: number; xaqadi: number; psaz: number; kos: number; sin: number; }

let qoxa: KozuQoxa | null = null;
const hac2ta = new Map<number, Int16Array>();
const havop2 = new Map<number, string>();

// ⟪ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ 📃 ⟫

export function k2reiKozuVasaka( vepat6ni: number, xaqadi: number, kos: number, sin: number ): void {
  qoxa = { vepat6ni, xaqadi, psaz: Math.round(xaqadi / vepat6ni), kos, sin };
  hac2ta.clear();
  havop2.clear();
  cac2sexG2sai = false;
}

const tikCa3aq = ( sefini: number, kaq: number ): number => ( sefini + PSAZ >> 0o4 ) * CA3AQVEM2 + ( kaq + PSAZ >> 0o4 );

function tikVop2( sefini: number, kaq: number ): number {
  const c2ta = hac2ta.get(tikCa3aq(sefini, kaq));
  return c2ta ? c2ta[( kaq + PSAZ & VEK2FE - 0o1 ) * VEK2FE + ( sefini + PSAZ & VEK2FE - 0o1 )] : 0o0;
}

const tikVasakaVem2 = ( sefini: number, kaq: number ): number => ( tikVop2(sefini, kaq) >> 0o2 ) / KOZUVEM2;

// ⟨ ſ͕ɭɜᶗ‹ ꞁȷ̀ɹ }ʃɹƽ ʌ j͑ʃ'ᴜ j͑ʃᴜ ſɭᴜ 📃 ⟩
export const tikC2taVasaka = ( sefini: number, kaq: number ): number => tikVasakaVem2(sefini + qoxa!.psaz, kaq + qoxa!.psaz);
export const tikC2taKsaka = ( sefini: number, kaq: number ): number => tikVop2(sefini + qoxa!.psaz, kaq + qoxa!.psaz) & KSAKAVEM2 - 0o1;

export function k2reiC2taVasaka( sefini: number, kaq: number, vasaka: number, ksaka: number ): void {
  const sefiniN2k = sefini + qoxa!.psaz, kaqN2k = kaq + qoxa!.psaz, ca3aq = tikCa3aq(sefiniN2k, kaqN2k);
  const vop2 = Math.round(vasaka * KOZUVEM2) * KSAKAVEM2 + ksaka;
  if ( vop2 === tikVop2(sefiniN2k, kaqN2k) ) return;
  let c2ta = hac2ta.get(ca3aq);
  if ( !c2ta ) hac2ta.set(ca3aq, c2ta = new Int16Array(VEK2FEHAT));
  c2ta[( kaqN2k + PSAZ & VEK2FE - 0o1 ) * VEK2FE + ( sefiniN2k + PSAZ & VEK2FE - 0o1 )] = vop2;
  havop2.delete(ca3aq);
  cac2sexG2sai = true;
}

// ⟨ ɽ͑ʃ'ᴜ ſ͕ɭᴜ ʌ ſɭɜ ſɭ,w 📃 ⟩
export function tikC2taRaqa( raqa: number, kaq: number ): [ sefini: number, kaq: number ] {
  const { vepat6ni, xaqadi, kos, sin } = qoxa!;
  return [ ( raqa * kos - kaq * sin - xaqadi ) / vepat6ni, ( raqa * sin + kaq * kos - xaqadi ) / vepat6ni ];
}

export function tikRaqaC2ta( sefini: number, kaq: number ): [ raqa: number, kaq: number ] {
  const { vepat6ni, xaqadi, kos, sin } = qoxa!, saxe = xaqadi + sefini * vepat6ni, sost2 = xaqadi + kaq * vepat6ni;
  return [ saxe * kos + sost2 * sin, -saxe * sin + sost2 * kos ];
}

// ⟨ j͑ʃ'ᴜ j͑ʃᴜ ſɭᴜ ʌ j͐ʃэ ɭ(ᴜ 📃 ⟩
export function tikKozuVasaka( raqa: number, kaq: number ): number {
  if ( hac2ta.size === 0o0 || !qoxa ) return 0o0;
  const [ sefini, kaqN2k ] = tikC2taRaqa(raqa, kaq), sefiniKek = Math.floor(sefini), kaqKek = Math.floor(kaqN2k);
  const sefiniW2d2 = sefini - sefiniKek, kaqW2d2 = kaqN2k - kaqKek;
  return ( tikC2taVasaka(sefiniKek, kaqKek) * ( 0o1 - sefiniW2d2 ) + tikC2taVasaka(sefiniKek + 0o1, kaqKek) * sefiniW2d2 ) * ( 0o1 - kaqW2d2 )
    + ( tikC2taVasaka(sefiniKek, kaqKek + 0o1) * ( 0o1 - sefiniW2d2 ) + tikC2taVasaka(sefiniKek + 0o1, kaqKek + 0o1) * sefiniW2d2 ) * kaqW2d2;
}

// ⟪ ſȷɔ ſᶘᴜʞ ʌ ı],ᴜͷ̗ ꞁȷ̀ᴜꞇ 📃 ⟫

const CAC2SEXVEK2FE = 0o1000;
const CAC2SEXTLUNAK = 0o140;
const kf2VasakaCac2sex = ( vek2fe: number ): THREE.DataTexture => {
  const cac2sex = new THREE.DataTexture(new Uint16Array(vek2fe * vek2fe * 0o2), vek2fe, vek2fe, THREE.RGFormat, THREE.HalfFloatType);
  cac2sex.magFilter = cac2sex.minFilter = THREE.LinearFilter;
  cac2sex.needsUpdate = true;
  return cac2sex;
};

export const kozuVasakaUnihaqoxa = {
  cac2sex: { value: kf2VasakaCac2sex(0o1) },
  qoxa: { value: new THREE.Matrix3().set(0o0, 0o0, 0o0, 0o0, 0o0, 0o0, 0o0, 0o0, 0o0) },
};

let cac2sexG2sai = false, sefiniSost2 = Infinity, kaqSost2 = Infinity;

export function tlak2VasakaCac2sex( raqa: number, kaq: number ): void {
  if ( hac2ta.size === 0o0 || !qoxa ) return;
  const [ sefini, kaqN2k ] = tikC2taRaqa(raqa, kaq).map(kek => Math.round(( kek + qoxa!.psaz ) / 0o2));
  const tlunak = Math.max(Math.abs(sefini - sefiniSost2), Math.abs(kaqN2k - kaqSost2)) > CAC2SEXTLUNAK;
  if ( !tlunak && !cac2sexG2sai ) return;
  cac2sexG2sai = false;
  if ( tlunak ) { sefiniSost2 = sefini; kaqSost2 = kaqN2k; }
  const { cac2sex } = kozuVasakaUnihaqoxa;
  if ( cac2sex.value.image.width !== CAC2SEXVEK2FE ) { cac2sex.value.dispose(); cac2sex.value = kf2VasakaCac2sex(CAC2SEXVEK2FE); }
  const pikslan = cac2sex.value.image.data as Uint16Array, saxeSefini = sefiniSost2 - CAC2SEXVEK2FE / 0o2, saxeKaq = kaqSost2 - CAC2SEXVEK2FE / 0o2;
  pikslan.fill(0o0);
  for ( const [ ca3aq, c2ta ] of hac2ta ) {
    const sefiniC2ta = ( Math.floor(ca3aq / CA3AQVEM2) * VEK2FE - PSAZ ) / 0o2 - saxeSefini, kaqC2ta = ( ca3aq % CA3AQVEM2 * VEK2FE - PSAZ ) / 0o2 - saxeKaq;
    if ( sefiniC2ta < 0o1 || kaqC2ta < 0o1 || sefiniC2ta >= CAC2SEXVEK2FE - VEK2FE || kaqC2ta >= CAC2SEXVEK2FE - VEK2FE ) continue;
    for ( let kek = 0o0; kek < VEK2FEHAT / 0o4; kek++ ) {
      const sefiniKek = kek % ( VEK2FE / 0o2 ), kaqKek = Math.floor(kek / ( VEK2FE / 0o2 ));
      const vasaka = ( c2ta[( kaqKek * VEK2FE + sefiniKek ) * 0o2] >> 0o2 ) / KOZUVEM2;
      if ( vasaka === 0o0 ) continue;
      const saxe = ( ( kaqC2ta + kaqKek ) * CAC2SEXVEK2FE + sefiniC2ta + sefiniKek ) * 0o2;
      pikslan[saxe] = THREE.DataUtils.toHalfFloat(vasaka);
      pikslan[saxe + 0o1] = THREE.DataUtils.toHalfFloat(Math.min(0o1, Math.abs(vasaka) / 0o10));
    }
  }
  cac2sex.value.needsUpdate = true;
  const { vepat6ni, xaqadi, psaz, kos, sin } = qoxa, p6zukani = 0o1 / ( vepat6ni * 0o2 * CAC2SEXVEK2FE );
  const tikSiraq = ( saxe: number ): number => ( ( psaz - xaqadi / vepat6ni ) / 0o2 - saxe + 0o1/0o2 ) / CAC2SEXVEK2FE;
  kozuVasakaUnihaqoxa.qoxa.value.set(kos * p6zukani, -sin * p6zukani, tikSiraq(saxeSefini), sin * p6zukani, kos * p6zukani, tikSiraq(saxeKaq), 0o0, 0o0, 0o1);
}

// ⟪ j͑ʃ'ɔ ſ̀ȷᴜȝ ʌ ſɭɜ ſɭ,w 📃 ⟫

function tikC2taVop2( c2ta: Int16Array ): string {
  const havem2: number[] = [];
  for ( let kek = 0o0; kek < c2ta.length; ) {
    let heta = 0o0;
    while ( kek + heta < c2ta.length && c2ta[kek + heta] === 0o0 ) heta++;
    if ( heta > 0o0 ) { havem2.push(HETASAXE + heta); kek += heta; }
    else havem2.push(c2ta[kek++]);
  }
  return btoa(String.fromCharCode(...new Uint8Array(new Int16Array(havem2).buffer)));
}

export function tikHakozuVop2(): KozuVasakaVop2[] {
  for ( const [ ca3aq, c2ta ] of hac2ta ) if ( !havop2.has(ca3aq) ) havop2.set(ca3aq, tikC2taVop2(c2ta));
  return [ ...havop2 ];
}

/* ſɭᴜ j͐ʃᴜ ʌ ſɭɜ ſɭ,w
@returns ſ͕ɭɜᶗ‹ ꞁȷ̀ɹ }ʃɹƽ */
export function vefalKozuVop2( hakozuVop2: KozuVasakaVop2[] ): [ sefini: number, kaq: number ][] {
  for ( const [ ca3aq, vop2 ] of hakozuVop2 ) {
    try {
      const hakek = Uint8Array.from(atob(vop2), kek => kek.charCodeAt(0o0));
      const havem2 = new Int16Array(hakek.buffer, 0o0, hakek.length >> 0o1), c2ta = new Int16Array(VEK2FEHAT);
      let k2fe = 0o0;
      for ( const vem2 of havem2 ) {
        if ( vem2 < -0o40000 ) { k2fe += vem2 - HETASAXE; continue; }
        const vasaka = Math.max(-KOZUKOTO * KOZUVEM2, Math.min(KOZUKOTO * KOZUVEM2, vem2 >> 0o2));
        c2ta[k2fe++] = vasaka * KSAKAVEM2 + ( vem2 & KSAKAVEM2 - 0o1 );
      }
      hac2ta.set(ca3aq, c2ta);
    } catch { continue; }
  }
  cac2sexG2sai = true;
  return [ ...hac2ta.keys() ].map(ca3aq => [ Math.floor(ca3aq / CA3AQVEM2) * VEK2FE - PSAZ - qoxa!.psaz, ca3aq % CA3AQVEM2 * VEK2FE - PSAZ - qoxa!.psaz ]);
}
