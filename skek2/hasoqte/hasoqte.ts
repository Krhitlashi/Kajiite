// ≺⧼ ֭ſɭᴜ j͑ʃɜȝ ɭʃɔ 👕 ⧽≻


export interface Soqte {
  ksaka: string;
  soqteWeh2: number;
  tokhaxesai: number;
  c2h2: number;
  nascete: number;
  pat6te: number;
  nasceteTokhaxesai?: number;
  pat6Tokhaxesai?: number;
  sozaHunaq?: number;
  nasceteHunaq?: number;
  pat6Hunaq?: number;
  c2h2Tokhaxesai?: number;
  c2h2Hunaq?: number;
  tamasoqtesaiHunaq?: readonly number[] | null;
  tal2teHunaq?: number;
  tal2teWeh2?: readonly [ number, number ];
}

export const SOZAH2 = 0o2;

export const HASOQTE: Soqte[] = [
  { ksaka: "soqteWeh2Lhant", soqteWeh2: 0x184838, tokhaxesai: 0xd8b068, c2h2: 0x103828, nascete: 0x285880, pat6te: 0x583818 },
  { ksaka: "soqteWeh2Qak6xaf", soqteWeh2: 0x584830, tokhaxesai: 0xd8c8a0, c2h2: 0x302818, nascete: 0x3878a0, pat6te: 0x583808 },
  { ksaka: "soqteWeh2H2s",   soqteWeh2: 0xd8e0e0, tokhaxesai: 0x889898, c2h2: 0xa8b8b8, nascete: 0x5898b8, pat6te: 0x503808 },
  { ksaka: "soqteWeh2Wela", soqteWeh2: 0x783828, tokhaxesai: 0xe0a858, c2h2: 0x402018, nascete: 0x2858a0, pat6te: 0x583838 },
  { ksaka: "soqteWeh2C2s2k", soqteWeh2: 0x2858a0, tokhaxesai: 0xe0b060, c2h2: 0x183060, nascete: 0x184878, pat6te: 0x503818 },
  { ksaka: "soqteWeh2Tsiine", soqteWeh2: 0x683878, tokhaxesai: 0xe0b8d8, c2h2: 0x402048, nascete: 0x384880, pat6te: 0x583828 },
  { ksaka: "soqteWeh2Kuhalai", soqteWeh2: 0xc8a838, tokhaxesai: 0xf0e8c0, c2h2: 0x786018, nascete: 0x285880, pat6te: 0x583808 },
  { ksaka: "soqteWeh2Hanewela", soqteWeh2: 0xc86888, tokhaxesai: 0xf0d0d8, c2h2: 0x703048, nascete: 0x2858a0, pat6te: 0x583818 },
  { ksaka: "soqteWeh2Fasjaqosai", soqteWeh2: 0x181818, tokhaxesai: 0xd8d8d8, c2h2: 0x080808, nascete: 0x182838, pat6te: 0x282828 },
  { ksaka: "soqteWeh2Homa", soqteWeh2: 0x38a8a8, tokhaxesai: 0xc8f0f0, c2h2: 0x185858, nascete: 0x2858a0, pat6te: 0x583818 },
];

export interface TsaqHaxe {
  ksaka: string;
  weh2: number;
}

export const HATSAQHAXE: TsaqHaxe[] = [
  { ksaka: "c2na1aq",  weh2: 0x281810 },
  { ksaka: "saf",    weh2: 0x181008 },
  { ksaka: "sabok1aq", weh2: 0x281810 },
  { ksaka: "f2f1aq",   weh2: 0x281810 },
  { ksaka: "sohok1aq", weh2: 0x181008 },
];

// ⟪ ſᶘᴜȝ ʌ ᶅſɔ ֭ſɭɹ 📃 ⟫
export interface TsaqWeh2 {
  ksaka: string;
  weh2: number;
}

// ⟨ ſᶘᴜȝ ʌ j͑ʃᴜƽ ʌ ᶅſɔ ֭ſɭɹ 📃 ⟩
export const HATSAQSAKWEH2: readonly number[] = [ 0x382018, 0x101008, 0x783018, 0xb08850, 0xe8d8b0, 0x889098, 0xb03040, 0xd87830, 0xd8a840, 0x589040, 0x20a0a8, 0x3860b0, 0x8848b8, 0xd870a0 ];

export const HATSAQWEH2: TsaqWeh2[] = [
  { ksaka: "tsaqWeh2Tlus",   weh2: 0x382018 },
  { ksaka: "tsaqWeh2Hunasai",   weh2: 0x101008 },
  { ksaka: "tsaqWeh2Wela",  weh2: 0x783018 },
  { ksaka: "tsaqWeh2Kohk6", weh2: 0x583820 },
  { ksaka: "tsaqWeh2Ceje",  weh2: 0xb08850 },
  { ksaka: "tsaqWeh2Huk",   weh2: 0x889098 },
];

export interface SoqteHunaq {
  ksaka: string;
}

export const HASOZAHUNAQ: SoqteHunaq[] = [
  { ksaka: "sozaHunaqKp6te" },
  { ksaka: "sozaHunaqTaj2" },
  { ksaka: "sozaHunaqH2" },
];

// ⟪ ſɟɹ ֭ſɭɹ 📃 ⟫
export const HAC2H2HUNAQ: SoqteHunaq[] = [
  { ksaka: "sozaHunaqKp6te" },
  { ksaka: "sozaHunaqTaj2" },
];

// ⟪ ɭʃᴜ j͐ʃɹ ɭʃɔ 📃 ⟫
export const HATAL2TEHUNAQ: SoqteHunaq[] = [
  { ksaka: "tal2teHunaqH2" },
  { ksaka: "tal2teHunaqCtama" },
  { ksaka: "tal2teHunaqPtama" },
  { ksaka: "tal2teHunaqKcakca" },
];

export const HATAL2TEWEH2: NasceteWeh2[] = [
  { ksaka: "tal2teWeh2Fca", weh2Csara: [ 0xb0b0b0, 0xa0c8b0 ] },
  { ksaka: "tal2teWeh2Kuhal", weh2Csara: [ 0xd8b068, 0x60a8c8 ] },
  { ksaka: "tal2teWeh2Kfet2p6", weh2Csara: [ 0xb87048, 0x38a8a8 ] },
  { ksaka: "soqteWeh2C2s2k", weh2Csara: [ 0xb0b0b0, 0x5080d0 ] },
  { ksaka: "soqteWeh2Tsiine", weh2Csara: [ 0xd8b068, 0x9878b8 ] },
  { ksaka: "soqteWeh2Fasjaqosai", weh2Csara: [ 0x282830, 0xd8d8d8 ] },
];

// ⟪ ſɟɔȝ ʌ ᶅſɔ ֭ſɭɹ 📃 ⟫
export const HACEQWEH2: TsaqWeh2[] = [
  { ksaka: "ceqWeh2Tuxa", weh2: 0x605050 },
  { ksaka: "ceqWeh2T6f", weh2: 0x706060 },
];

export const HAPAT6HUNAQ: SoqteHunaq[] = [
  { ksaka: "pat6HunaqTaj2" },
  { ksaka: "pat6HunaqKuhalai" },
];

export const HANASCETEHUNAQ: SoqteHunaq[] = [
  { ksaka: "nasceteHunaqKp6te" },
  { ksaka: "nasceteHunaqTaj2" },
];

export interface NasceteWeh2 {
  ksaka: string;
  weh2Csara: [ number, number ];
}

export const HANASCETEWEH2: NasceteWeh2[] = [
  { ksaka: "soqteWeh2Lhant", weh2Csara: [ 0x285880, 0xd8b068 ] },
  { ksaka: "soqteWeh2Qak6xaf", weh2Csara: [ 0x3878a0, 0xd8c8a0 ] },
  { ksaka: "soqteWeh2H2s", weh2Csara: [ 0x5898b8, 0x889898 ] },
  { ksaka: "soqteWeh2Wela", weh2Csara: [ 0x2858a0, 0xe0a858 ] },
  { ksaka: "soqteWeh2C2s2k", weh2Csara: [ 0x184878, 0xe0b060 ] },
  { ksaka: "soqteWeh2Tsiine", weh2Csara: [ 0x384880, 0xe0b8d8 ] },
  { ksaka: "soqteWeh2Kuhalai", weh2Csara: [ 0x285880, 0xf0e8c0 ] },
  { ksaka: "soqteWeh2Hanewela", weh2Csara: [ 0x2858a0, 0xf0d0d8 ] },
  { ksaka: "soqteWeh2Fasjaqosai", weh2Csara: [ 0x182838, 0xd8d8d8 ] },
  { ksaka: "soqteWeh2Homa", weh2Csara: [ 0x2858a0, 0xc8f0f0 ] },
];

export function vefalSoqte( kek: number ): Soqte {
  return HASOQTE[kek % HASOQTE.length] || HASOQTE[0o0];
}

export function vefalTal2teWeh2( kek: number ): NasceteWeh2 {
  return HATAL2TEWEH2[kek] || HATAL2TEWEH2[0o0];
}

export function vefalCeqWeh2( kek: number ): TsaqWeh2 {
  return HACEQWEH2[kek] || HACEQWEH2[0o0];
}

export function vefalTsaqHaxe( kek: number ): TsaqHaxe {
  return HATSAQHAXE[kek % HATSAQHAXE.length] || HATSAQHAXE[0o0];
}

export function vefalTsaqWeh2( kek: number ): TsaqWeh2 {
  return HATSAQWEH2[kek] || HATSAQWEH2[0o0];
}

export function vefalNasceteWeh2( kek: number ): NasceteWeh2 {
  const kol2nu = HANASCETEWEH2.length;
  return HANASCETEWEH2[( ( kek % kol2nu ) + kol2nu ) % kol2nu] || HANASCETEWEH2[0o0];
}

