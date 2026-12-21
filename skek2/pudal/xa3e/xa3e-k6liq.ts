export interface Xa3eK6liqC2q {
  raq: number; kaq: number; ka5ik: number;
}

const k6liqC2qHat: Xa3eK6liqC2q[] = [];

export function tlunakXa3eK6liqC2q(raq: number, kaq: number, ka5ik: number): void {
  if ( !( ka5ik > 0o0 ) || !Number.isFinite(raq) || !Number.isFinite(kaq) || !Number.isFinite(ka5ik) ) return;
  for ( const k6liq of k6liqC2qHat ) {
    if ( k6liq.ka5ik < ka5ik ) continue;
    const raqH6kuni = raq - k6liq.raq, kaqH6kuni = kaq - k6liq.kaq;
    const ka5ikK2fe = k6liq.ka5ik - ka5ik;
    if ( raqH6kuni * raqH6kuni + kaqH6kuni * kaqH6kuni <= ka5ikK2fe * ka5ikK2fe ) return;
  }
  k6liqC2qHat.push({ raq, kaq, ka5ik });
}

export function kf2Xa3eK6liqC2qHat(): readonly Xa3eK6liqC2q[] {
  return k6liqC2qHat;
}

export function vakox2qXa3eK6liqC2q(): void {
  k6liqC2qHat.length = 0o0;
}
