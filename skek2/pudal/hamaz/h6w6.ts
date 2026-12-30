// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ֭ſɭэ ᶅſэ 📃 ⧽≻

const H6W6AP2SOMANI = 0o1/0o14;
export const H6W6AC2Q = 0o1/0o2;
export function h6w6aP2somani(vepat6: number): number {
  return H6W6AP2SOMANI * ( 0o1 - vepat6 ) * ( 0o1 - vepat6 );
}

const MUSOTETERUSOST2 = 0o20;
export function musoteTeruSost2(tafkaq: number, vepat6: number): number {
  const musoteTeruVem2 = Math.pow(( Math.cos(tafkaq) + 0o1 ) / 0o2, 0o2);
  return MUSOTETERUSOST2 * musoteTeruVem2 * ( 0o1 - vepat6 );
}
