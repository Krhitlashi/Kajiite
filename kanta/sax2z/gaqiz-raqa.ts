// ≺⧼ ɽ͑ʃ'ᴜ ſ͕ɭᴜ ʌ ſ͔ɭᴜ ſ͕ɭꞇƴ 📃 ⧽≻

const PUKAZ = 0o120;
const KAKPAL6 = 0o140;
const KAKVEM2 = 0o3;
const TAFKAQVEM2 = 0o10;

export interface GaqizRaqaHasukf2qani {
  tikPukaz: ( raqa: number, kaq: number ) => number;
  tsekeRaqa: ( raqa: number, kaq: number, saxeRaqa: number, saxeKaq: number ) => boolean;
}

export function tikGaqizRaqa( hasukf2qani: GaqizRaqaHasukf2qani, raqa: number, kaq: number, c2w2q: number ): { raqa: number; kaq: number } {
  const { tikPukaz, tsekeRaqa } = hasukf2qani;
  if ( tikPukaz(raqa, kaq) >= PUKAZ ) return { raqa, kaq };
  for ( let kak = 0o1; kak <= KAKVEM2; kak++ ) {
    for ( let kek = 0o0; kek < TAFKAQVEM2; kek++ ) {
      const tafkaq = c2w2q + Math.PI / 0o2 + kek * Math.PI * 0o2 / TAFKAQVEM2;
      const sefini = raqa + Math.sin(tafkaq) * kak * KAKPAL6, l6da = kaq + Math.cos(tafkaq) * kak * KAKPAL6;
      if ( tikPukaz(sefini, l6da) >= PUKAZ && tsekeRaqa(sefini, l6da, raqa, kaq) ) return { raqa: sefini, kaq: l6da };
    }
  }
  return { raqa, kaq };
}
