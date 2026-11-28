// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ֭ſɭэ ᶅſэ 📃 ⧽≻

const H6W6AP2SOMANI = 0o1/0o14;
export const H6W6AC2Q = 0o4/0o1000;
export function h6w6aP2somani(vepat6: number): number {
  return H6W6AP2SOMANI * ( 0o1 - vepat6 ) * ( 0o1 - vepat6 );
}

const MUSOTECTASOST2 = 0o1/0o4;
export function musoteCtaSost2(tafkaq: number, vepat6: number): number {
  const musoteCtaVem2 = Math.pow(( Math.cos(tafkaq) + 0o1 ) / 0o2, 0o2);
  return MUSOTECTASOST2 * musoteCtaVem2 * ( 0o1 - vepat6 );
}
