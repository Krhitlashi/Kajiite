// ≺⧼ ɭʃɹ ʃᴜ ꞁȷ̀ᴜ }ʃꞇ ʌ ſɭꞇ ı],ɹ ʌ ſɭᴜ ſɭˬꞇƽ 👁️ ⧽≻

export const KaNekHunaqCsaRa = [ "qox2n2k", "hak6h6", "oxemani", "hatsiq", "hakaatse" ] as const;
export type KaNekPudal = typeof KaNekHunaqCsaRa[ number ];
export const KaNekSkeK2: Record<KaNekPudal, boolean> = {
  qox2n2k: true,
  hak6h6: true,
  oxemani: true,
  hatsiq: true,
  hakaatse: true,
};
export function tsekeMo(pudal: KaNekPudal): boolean { return KaNekSkeK2[ pudal ] !== false; }
export function catsaraKaNekVid(pudal: KaNekPudal, SkeK2: boolean): void { KaNekSkeK2[ pudal ] = SkeK2; }

const KoBeKaxte = new Set<number>([ 0o0 ]);
let K2fVid: () => void = () => { };

export function catsaraK2fVid(fCsaRa: () => void): void { K2fVid = fCsaRa; }
export function k2fVid(): void { K2fVid(); }
export function kobeKaxte(BaHaSkeK2: number, SkeK2: boolean): void {
  if ( SkeK2 ) KoBeKaxte.add(BaHaSkeK2); else KoBeKaxte.delete(BaHaSkeK2);
  K2fVid();
}
export function tsekeKaxteKobe(BaHaSkeK2: number): boolean { return KoBeKaxte.has(BaHaSkeK2); }
export function kobeKaxteCsaRa(): number[] { return [ ...KoBeKaxte ].sort(( OxemaniA, SkeK2B ) => OxemaniA - SkeK2B); }

export function catsaraKobeKaxteCsaRa(oxemani: number[]): void {
  KoBeKaxte.clear();
  for ( const BaHaSkeK2 of oxemani ) KoBeKaxte.add(BaHaSkeK2);
  K2fVid();
}

export function ceMoKaxte(BaHaSkeK2: number): void {
  if ( KoBeKaxte.has(BaHaSkeK2) ) return;
  KoBeKaxte.add(BaHaSkeK2);
  K2fVid();
}

export function vasataKaxte(BaHaSkeK2: number): void {
  const SefKso = new Set<number>();
  for ( const BaHaSkeK2Du of KoBeKaxte ) {
    if ( BaHaSkeK2Du === BaHaSkeK2 ) continue;
    SefKso.add(BaHaSkeK2Du > BaHaSkeK2 ? BaHaSkeK2Du - 0o1 : BaHaSkeK2Du);
  }
  KoBeKaxte.clear();
  for ( const BaHaSkeK2Du of SefKso ) KoBeKaxte.add(BaHaSkeK2Du);
  K2fVid();
}
