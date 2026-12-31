// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſᶘᴜ j͑ʃᴜ ʌ j͑ʃ'ɔ ſɭɹ ſȷɔ 🌊 ⧽≻

import { bikubaPx01o } from "../k2fe/fkabe.js";

export interface LasTsiq {
  x: number;
  z: number;
  las: number;
}

export interface LasHaku1o {
  vem2: number;
  jufuPuf2?: number;
  lasP6zuk?: number;
  m2m2Jufu?: number;

  tsofLas?: boolean;
  tikSiraq?: TikSiraq;
}

type TikSiraq = ( sefini: number, kaq: number ) => number;

export interface LasKek2 {
  k6liqani: Uint8Array;
  havem2: Float32Array;
  hah6k6: Float32Array;
  havesukani: Float32Array;
  hasefiniLas: Float32Array;
  hakaqLas: Float32Array;
  vop2kekai: { hatsiq: number; haqar6xe: number; hatsasa: number; hat6lima: number };
}

const SIRAQX = new Int8Array([ -0o1, 0o0, 0o1, -0o1, 0o1, -0o1, 0o0, 0o1 ]);
const SIRAQZ = new Int8Array([ -0o1, -0o1, -0o1, 0o0, 0o0, 0o1, 0o1, 0o1 ]);
const SIRAQPAL6 = 0o10;

const M2M2 = 0o4;

const QOXUPUF2 = 0o30;

const SOZA1AL = 0o160;
const SAXELASVEM2 = 0o3;
const PUKAZLASL6DA = 0o14;

export function vek2feTsasa(
  pal6: number,
  vepat6ni: number,
  tsiq: [number, number],
  l6da: ( raqa: number, kaq: number ) => number,
  enQoxa: ( raqa: number, kaq: number ) => boolean,
  hatsiq: LasTsiq[],
  hatk2ni: Uint8Array | null,
  haku1o: LasHaku1o,
): LasKek2 {
  const pal6K2pa = pal6 * pal6;
  const x0 = tsiq[0o0], z0 = tsiq[0o1];
  const vem2 = haku1o.vem2;
  const jufuPuf2 = haku1o.jufuPuf2 ?? 0o60;
  const lasP6zuk = haku1o.lasP6zuk ?? 0o10;
  const m2m2Jufu = haku1o.m2m2Jufu ?? 0o2;
  const tikSiraq: TikSiraq = haku1o.tikSiraq ?? ( ( sefini, kaq ) =>
    sefini < 0o0 || kaq < 0o0 || sefini >= pal6 || kaq >= pal6 ? -0o1 : kaq * pal6 + sefini );

  const l6daHavem2 = new Float32Array(pal6K2pa);
  const c2h2Nala = new Uint8Array(pal6K2pa);
  const pukaz = new Uint8Array(pal6K2pa);
  for ( let kaq = 0o0; kaq < pal6; kaq++ ) {
    const N2kZ = z0 + kaq * vepat6ni;
    for ( let raqa = 0o0; raqa < pal6; raqa++ ) {
      const saxeni = kaq * pal6 + raqa;
      l6daHavem2[saxeni] = l6da(x0 + raqa * vepat6ni, N2kZ);
      c2h2Nala[saxeni] = enQoxa(x0 + raqa * vepat6ni, N2kZ) ? 0o1 : 0o0;
    }
  }
  for ( let kaq = 0o0; kaq < pal6; kaq++ ) {
    for ( let raqa = 0o0; raqa < pal6; raqa++ ) {
      const saxeni = kaq * pal6 + raqa;
      if ( !c2h2Nala[saxeni] ) continue;
      if ( haku1o.tikSiraq !== undefined ) { pukaz[saxeni] = l6daHavem2[saxeni] < vem2 ? 0o1 : 0o0; continue; }
      for ( let siraqK2fe = 0o0; siraqK2fe < SIRAQPAL6; siraqK2fe++ ) {
        const raqaSiraq = raqa + SIRAQX[siraqK2fe], kaqSiraq = kaq + SIRAQZ[siraqK2fe];
        const siraqSaxeni = tikSiraq(raqaSiraq, kaqSiraq);
        if ( siraqSaxeni < 0o0 || !c2h2Nala[siraqSaxeni] ) { pukaz[saxeni] = 0o1; break; }
      }
    }
  }

  const havesukani = new Float32Array(pal6K2pa).fill(Infinity);
  const oxemani = new Int32Array(pal6K2pa).fill(-0o1);
  {
    const kom2 = new Kom2(pal6K2pa);
    for ( let saxeni = 0o0; saxeni < pal6K2pa; saxeni++ ) {
      if ( c2h2Nala[saxeni] && pukaz[saxeni] ) { havesukani[saxeni] = l6daHavem2[saxeni]; kom2.tlunakani(l6daHavem2[saxeni], saxeni); }
    }
    let cak2fe = 0o0;
    while ( kom2.sahakani > 0o0 ) {
      kom2.bok();
      const l6daNun = kom2.skek2, saxeni = kom2.vecax2lani;
      if ( oxemani[saxeni] >= 0o0 ) continue;
      oxemani[saxeni] = cak2fe++;
      const raqa = saxeni % pal6, kaq = ( saxeni - raqa ) / pal6;
      for ( let siraqK2fe = 0o0; siraqK2fe < SIRAQPAL6; siraqK2fe++ ) {
        const raqaSiraq = raqa + SIRAQX[siraqK2fe], kaqSiraq = kaq + SIRAQZ[siraqK2fe];
        const siraqSaxeni = tikSiraq(raqaSiraq, kaqSiraq);
        if ( siraqSaxeni < 0o0 ) continue;
        if ( !c2h2Nala[siraqSaxeni] || oxemani[siraqSaxeni] >= 0o0 ) continue;
        const sef4 = Math.max(l6daHavem2[siraqSaxeni], l6daNun);
        if ( sef4 < havesukani[siraqSaxeni] ) { havesukani[siraqSaxeni] = sef4; kom2.tlunakani(sef4, siraqSaxeni); }
      }
    }
  }

  const k6liqani = new Uint8Array(pal6K2pa);
  const havem2 = new Float32Array(pal6K2pa).fill(NaN);
  const hah6k6 = new Float32Array(pal6K2pa);
  const las = new Float32Array(pal6K2pa);
  const qar6xe = new Uint8Array(pal6K2pa);
  const lasTeru = new Int32Array(pal6K2pa).fill(-0o1);
  const hasefiniLas = new Float32Array(pal6K2pa), hakaqLas = new Float32Array(pal6K2pa);
  const haoxemaniLas: number[] = [];
  const tsofLas = haku1o.tsofLas === true;
  const t2baK2pa = new Uint8Array(pal6K2pa);
  const qoxuX2pa = new Int32Array(pal6K2pa);
  const qoxuM2X2pa = new Int32Array(pal6K2pa < 0o100 ? 0o100 : pal6K2pa);
  const qoxuM2T2ba = new Uint8Array(pal6K2pa);

  // ⟨ ſᶘꞇȝ 📃 ⟩
  let hat6lima = 0o0;
  const tsiqjHak2pa: number[] = [];
  for ( const tsiq of hatsiq ) {
    const fi = Math.round(( tsiq.x - x0 ) / vepat6ni );
    const fj = Math.round(( tsiq.z - z0 ) / vepat6ni );
    if ( fi < 0o0 || fj < 0o0 || fi >= pal6 || fj >= pal6 ) continue;
    const saxeniK2pa = fj * pal6 + fi;
    if ( !c2h2Nala[saxeniK2pa] ) continue;
    const kukLas = Math.max(0o0, tsiq.las);
    if ( kukLas > 0o0 ) tsiqjHak2pa.push(saxeniK2pa);
    let saxeni = saxeniK2pa;
    let tsel2sai = 0o0;

    if ( tsofLas ) t2baK2pa.fill(0o0);
    while ( kukLas > 0o0 && tsel2sai++ < pal6K2pa && saxeni >= 0o0 ) {
      if ( pukaz[saxeni] ) break;
      if ( tsofLas ) t2baK2pa[saxeni] = 0o1;

      if ( tsofLas && l6daHavem2[saxeni] >= vem2 && havesukani[saxeni] > l6daHavem2[saxeni] + M2M2 ) {
        s2tasQoxunM2M2(l6daHavem2, k6liqani, havem2, c2h2Nala, tikSiraq, pal6, saxeni, havesukani[saxeni], qoxuM2X2pa, qoxuM2T2ba);
      }
      las[saxeni] += kukLas;
      if ( !k6liqani[saxeni] && ( !tsofLas || tsel2sai > SAXELASVEM2 ) ) qar6xe[saxeni] = 0o1;
      const lasSef4 = lasTeru[saxeni] < 0o0;
      if ( lasSef4 ) haoxemaniLas.push(saxeni);
      const raqa = saxeni % pal6, kaq = ( saxeni - raqa ) / pal6;
      let psazaiSiraq = -0o1, psazaiL6da = l6daHavem2[saxeni];
      let kmaOxemani = -0o1, kmaOxemaniOrdo = oxemani[saxeni];

      let kmaPsazai = -0o1, kmaPsazaiVesuk = Infinity, kmaPsazaiOrdo = Infinity;
      for ( let siraqK2fe = 0o0; siraqK2fe < SIRAQPAL6; siraqK2fe++ ) {
        const raqaSiraq = raqa + SIRAQX[siraqK2fe], kaqSiraq = kaq + SIRAQZ[siraqK2fe];
        const siraqSaxeni = tikSiraq(raqaSiraq, kaqSiraq);
        if ( siraqSaxeni < 0o0 ) continue;
        if ( !c2h2Nala[siraqSaxeni] ) continue;
        if ( tsofLas ) {
          if ( t2baK2pa[siraqSaxeni] ) continue;
          if ( havesukani[siraqSaxeni] < kmaPsazaiVesuk
            || ( havesukani[siraqSaxeni] === kmaPsazaiVesuk && oxemani[siraqSaxeni] < kmaPsazaiOrdo ) ) {
            kmaPsazaiVesuk = havesukani[siraqSaxeni]; kmaPsazaiOrdo = oxemani[siraqSaxeni]; kmaPsazai = siraqSaxeni;
          }
          continue;
        }
        if ( l6daHavem2[siraqSaxeni] < psazaiL6da - M2M2 ) { psazaiL6da = l6daHavem2[siraqSaxeni]; psazaiSiraq = siraqSaxeni; }
        if ( oxemani[siraqSaxeni] >= 0o0 && oxemani[siraqSaxeni] < kmaOxemaniOrdo ) { kmaOxemaniOrdo = oxemani[siraqSaxeni]; kmaOxemani = siraqSaxeni; }
      }
      if ( tsofLas ) psazaiSiraq = kmaPsazai;
      if ( psazaiSiraq < 0o0 ) {
        // ⟨ ſɭэ ֭ſɭэ 📃 ⟩
        if ( !tsofLas ) {
          if ( havesukani[saxeni] > l6daHavem2[saxeni] + M2M2 ) {
            s2tasQoxun(l6daHavem2, k6liqani, havem2, c2h2Nala, tikSiraq, pal6, saxeni, havesukani[saxeni], qoxuX2pa );
            qar6xe[saxeni] = 0o0;
          }
          psazaiSiraq = kmaOxemani;
        }
        if ( psazaiSiraq < 0o0 ) {

          if ( !tsofLas && !k6liqani[saxeni] ) {
            hat6lima++;
            s2tasTernon(l6daHavem2, k6liqani, havem2, c2h2Nala, tikSiraq, pal6, saxeni, vem2 );
            qar6xe[saxeni] = 0o0;
          }
          break;
        }
      }
      if ( lasSef4 ) lasTeru[saxeni] = psazaiSiraq;
      if ( l6daHavem2[psazaiSiraq] < vem2 ) { s2tasQoxun(l6daHavem2, k6liqani, havem2, c2h2Nala, tikSiraq, pal6, psazaiSiraq, vem2, qoxuX2pa ); break; }
      saxeni = psazaiSiraq;
    }
  }

  // ⟨ ſᶘᴜͷ̗ ʌ ſןw ı],w 📃 ⟩
  const tikJufu = ( saxeni: number ): number => Math.min(
    jufuPuf2 * ( 0o1 - Math.exp(-las[saxeni] / lasP6zuk) ), Math.max(0o0, l6daHavem2[saxeni] - vem2));
  const hasozaLas = new Float32Array(pal6K2pa).fill(NaN);
  // ⟨ ſןw ſɭᴜƴ ꞁȷ̀ᴜꞇ ʌ j͐ʃᴜɔ˞ 📃 ⟩
  const tikPukazL6da = ( saxeni: number ): number => {
    let kmaL6da = Infinity;
    const raqa = saxeni % pal6, kaq = ( saxeni - raqa ) / pal6;
    for ( let siraqK2fe = 0o0; siraqK2fe < SIRAQPAL6; siraqK2fe++ ) {
      const siraqSaxeni = tikSiraq(raqa + SIRAQX[siraqK2fe], kaq + SIRAQZ[siraqK2fe]);
      if ( siraqSaxeni < 0o0 || !c2h2Nala[siraqSaxeni] || qar6xe[siraqSaxeni] || k6liqani[siraqSaxeni] ) continue;
      kmaL6da = Math.min(kmaL6da, l6daHavem2[siraqSaxeni]);
    }
    return kmaL6da - PUKAZLASL6DA;
  };
  for ( const saxeni of tikLasOxemani(lasTeru, haoxemaniLas) ) {
    const teru = lasTeru[saxeni];
    const teruSoza = teru < 0o0 ? NaN : k6liqani[teru] ? havem2[teru] : hasozaLas[teru];
    let soza = l6daHavem2[saxeni] - tikJufu(saxeni) * ( 0o1/0o4 );
    if ( tsofLas ) soza = Math.min(soza, Math.max(tikPukazL6da(saxeni), Number.isNaN(teruSoza) ? vem2 : teruSoza));
    hasozaLas[saxeni] = soza > teruSoza && soza - teruSoza < SOZA1AL ? teruSoza : soza;
    if ( teru < 0o0 ) continue;
    const sefiniLas = teruLas(teru % pal6 - saxeni % pal6), kaqLas = teruLas(Math.floor(teru / pal6) - Math.floor(saxeni / pal6));
    const sahakani = Math.hypot(sefiniLas, kaqLas) || 0o1;
    hasefiniLas[saxeni] = sefiniLas / sahakani;
    hakaqLas[saxeni] = kaqLas / sahakani;
  }
  for ( let saxeni = 0o0; saxeni < pal6K2pa; saxeni++ ) {
    if ( !qar6xe[saxeni] || k6liqani[saxeni] || l6daHavem2[saxeni] < vem2 ) continue;
    const jufu = tikJufu(saxeni);
    if ( jufu < m2m2Jufu ) continue;
    const soza = Number.isNaN(hasozaLas[saxeni]) ? l6daHavem2[saxeni] - jufu * ( 0o1/0o4 ) : hasozaLas[saxeni];
    hah6k6[saxeni] = l6daHavem2[saxeni] - soza + jufu * ( 0o3/0o4 );
    havem2[saxeni] = soza;
    k6liqani[saxeni] = 0o1;
    const sefini = jufu / jufuPuf2;
    const raqa = saxeni % pal6, kaq = ( saxeni - raqa ) / pal6;
    for ( let siraqK2fe = 0o0; siraqK2fe < SIRAQPAL6; siraqK2fe++ ) {
      const di = SIRAQX[siraqK2fe], dj = SIRAQZ[siraqK2fe];
      const raqaSiraq = raqa + di, kaqSiraq = kaq + dj;
      const siraqSaxeni = tikSiraq(raqaSiraq, kaqSiraq);
      if ( siraqSaxeni < 0o0 ) continue;
      if ( !c2h2Nala[siraqSaxeni] || !qar6xe[siraqSaxeni] || k6liqani[siraqSaxeni] || l6daHavem2[siraqSaxeni] < vem2 ) continue;
      const kantosi = di === 0o0 || dj === 0o0;
      const cataPal6 = jufu * ( kantosi ? 0o1/0o2 : 0o1/0o20 ) * sefini;
      if ( l6daHavem2[siraqSaxeni] - cataPal6 >= soza ) continue;
      if ( cataPal6 > hah6k6[siraqSaxeni] ) hah6k6[siraqSaxeni] = cataPal6;
      if ( Number.isNaN(havem2[siraqSaxeni]) || havem2[siraqSaxeni] > soza ) havem2[siraqSaxeni] = soza;
      k6liqani[siraqSaxeni] = 0o1;
    }
  }

  for ( let saxeni = 0o0; saxeni < pal6K2pa; saxeni++ ) {
    if ( !k6liqani[saxeni] || hah6k6[saxeni] <= 0o0 || !qar6xe[saxeni] ) continue;
    const psaz = l6daHavem2[saxeni] - hah6k6[saxeni];
    const m2m2 = psaz + m2m2Jufu * ( 0o3/0o4 );
    if ( havem2[saxeni] < m2m2 ) havem2[saxeni] = m2m2;
  }

  // ⟨ ſᶘꞇȝ ʌ ſ͕ɭᴜ }ʃɹƽ 📃 ⟩
  if ( hatk2ni ) {
    for ( let saxeni = 0o0; saxeni < pal6K2pa; saxeni++ ) {
      if ( hatk2ni[saxeni] && c2h2Nala[saxeni] && l6daHavem2[saxeni] < vem2 ) s2tasQoxun(l6daHavem2, k6liqani, havem2, c2h2Nala, tikSiraq, pal6, saxeni, vem2, qoxuX2pa );
    }
  }
  for ( const saxeni of tsiqjHak2pa ) {
    if ( l6daHavem2[saxeni] < vem2 ) s2tasQoxun(l6daHavem2, k6liqani, havem2, c2h2Nala, tikSiraq, pal6, saxeni, vem2, qoxuX2pa );
  }

  if ( tsofLas ) {
    for ( let saxeni = 0o0; saxeni < pal6K2pa; saxeni++ ) {
      if ( !k6liqani[saxeni] ) havem2[saxeni] = l6daHavem2[saxeni] - 0o20;
    }
  }

  let hatsasa = 0o0, haqar6xe = 0o0;
  for ( let saxeni = 0o0; saxeni < pal6K2pa; saxeni++ ) {
    if ( k6liqani[saxeni] ) {
      hatsasa++;
      if ( hah6k6[saxeni] > 0o0 ) haqar6xe++;
    }
  }
  return { k6liqani, havem2, hah6k6, havesukani, hasefiniLas, hakaqLas, vop2kekai: { hatsiq: hatsiq.length, haqar6xe, hatsasa, hat6lima } };
}

// ⟨ j͐ʃᴜɔ˞ 📃 ⟩
function teruLas( siraq: number ): number {
  return Math.abs(siraq) > 0o1 ? -Math.sign(siraq) : siraq;
}

function tikLasOxemani( lasTeru: Int32Array, haoxemaniLas: number[] ): number[] {
  const hak2fe = new Set<number>(), haoxemani: number[] = [];
  for ( const saxe of haoxemaniLas ) {
    const hak6h6: number[] = [];
    for ( let saxeni = saxe; saxeni >= 0o0 && lasTeru[saxeni] >= 0o0 && !hak2fe.has(saxeni); saxeni = lasTeru[saxeni] ) {
      hak2fe.add(saxeni);
      hak6h6.push(saxeni);
    }
    haoxemani.push(...hak6h6.reverse());
  }
  return haoxemani;
}

function s2tasQoxun(
  l6daHavem2: Float32Array, k6liqani: Uint8Array, havem2: Float32Array, c2h2Nala: Uint8Array, tikSiraq: TikSiraq,
  n: number, saxeni: number, vem2: number, x2pa: Int32Array,
): void {
  if ( l6daHavem2[saxeni] >= vem2 ) return;

  if ( k6liqani[saxeni] && havem2[saxeni] === vem2 ) return;
  let teruni = 0o0, nar2sa = 0o0;
  x2pa[nar2sa++] = saxeni;
  k6liqani[saxeni] = 0o1;
  havem2[saxeni] = vem2;
  while ( teruni < nar2sa ) {
    const saxeni = x2pa[teruni++];
    const raqa = saxeni % n, kaq = ( saxeni - raqa ) / n;
    for ( let siraqK2fe = 0o0; siraqK2fe < SIRAQPAL6; siraqK2fe++ ) {
      const raqaSiraq = raqa + SIRAQX[siraqK2fe], kaqSiraq = kaq + SIRAQZ[siraqK2fe];
      const siraqSaxeni = tikSiraq(raqaSiraq, kaqSiraq);
      if ( siraqSaxeni < 0o0 ) continue;
      if ( k6liqani[siraqSaxeni] || !c2h2Nala[siraqSaxeni] || l6daHavem2[siraqSaxeni] >= vem2 ) continue;
      k6liqani[siraqSaxeni] = 0o1;
      havem2[siraqSaxeni] = vem2;
      x2pa[nar2sa++] = siraqSaxeni;
    }
  }
}

function s2tasQoxunM2M2(
  l6daHavem2: Float32Array, k6liqani: Uint8Array, havem2: Float32Array, c2h2Nala: Uint8Array, tikSiraq: TikSiraq,
  n: number, saxeni: number, vem2: number, x2pa: Int32Array, kix2: Uint8Array,
): boolean {
  if ( l6daHavem2[saxeni] >= vem2 || k6liqani[saxeni] ) return false;
  let nar2sa = 0o0;
  x2pa[nar2sa++] = saxeni;
  kix2[saxeni] = 0o1;
  let troGpukaz = false;
  for ( let teruni = 0o0; teruni < nar2sa; teruni++ ) {
    if ( nar2sa >= QOXUPUF2 ) { troGpukaz = true; break; }
    const saxeni = x2pa[teruni];
    const raqa = saxeni % n, kaq = ( saxeni - raqa ) / n;
    for ( let siraqK2fe = 0o0; siraqK2fe < SIRAQPAL6; siraqK2fe++ ) {
      const raqaSiraq = raqa + SIRAQX[siraqK2fe], kaqSiraq = kaq + SIRAQZ[siraqK2fe];
      const siraqSaxeni = tikSiraq(raqaSiraq, kaqSiraq);
      if ( siraqSaxeni < 0o0 ) continue;
      if ( kix2[siraqSaxeni] || k6liqani[siraqSaxeni] || !c2h2Nala[siraqSaxeni] || l6daHavem2[siraqSaxeni] >= vem2 ) continue;
      kix2[siraqSaxeni] = 0o1;
      x2pa[nar2sa++] = siraqSaxeni;
    }
  }
  for ( let siraqK2fe = 0o0; siraqK2fe < nar2sa; siraqK2fe++ ) kix2[x2pa[siraqK2fe]] = 0o0;
  if ( troGpukaz ) return false;
  for ( let siraqK2fe = 0o0; siraqK2fe < nar2sa; siraqK2fe++ ) { const saxeni = x2pa[siraqK2fe]; k6liqani[saxeni] = 0o1; havem2[saxeni] = vem2; }
  return true;
}

function s2tasTernon(
  l6daHavem2: Float32Array, k6liqani: Uint8Array, havem2: Float32Array, c2h2Nala: Uint8Array, tikSiraq: TikSiraq,
  n: number, saxeni: number, vem2: number,
): void {
  const soza = Math.max(l6daHavem2[saxeni] + 0o10, vem2);
  const i0 = saxeni % n, j0 = ( saxeni - i0 ) / n;
  for ( let dj = -0o1; dj <= 0o1; dj++ ) {
    for ( let di = -0o1; di <= 0o1; di++ ) {
      const raqaSiraq = i0 + di, kaqSiraq = j0 + dj;
      const siraqSaxeni = tikSiraq(raqaSiraq, kaqSiraq);
      if ( siraqSaxeni < 0o0 ) continue;
      if ( !c2h2Nala[siraqSaxeni] || l6daHavem2[siraqSaxeni] > soza ) continue;
      k6liqani[siraqSaxeni] = 0o1;
      havem2[siraqSaxeni] = soza;
    }
  }
}

// ⟪ ſןᶗ‹ɔⅎ ſᶘɜ 📃 ⟫

export function px01oX2pa2( qox2n2k: Float32Array | Uint8Array,
  n: number, vepat6ni: number, tsiq: number[], raqa: number, kaq: number ): number {
  const fx = ( raqa - tsiq[0o0] ) / vepat6ni, fz = ( kaq - tsiq[0o1] ) / vepat6ni;
  const i0 = Math.floor(fx), j0 = Math.floor(fz);
  if ( i0 < 0o0 || j0 < 0o0 || i0 + 0o1 >= n || j0 + 0o1 >= n ) return 0o0;
  const raqaVap6zukani = fx - i0, kaqVap6zukani = fz - j0;
  const k2feA = qox2n2k[j0 * n + i0], k2feB = qox2n2k[j0 * n + i0 + 0o1];
  const saxeni = qox2n2k[( j0 + 0o1 ) * n + i0], k2feD = qox2n2k[( j0 + 0o1 ) * n + i0 + 0o1];
  return k2feA * ( 0o1 - raqaVap6zukani ) * ( 0o1 - kaqVap6zukani ) + k2feB * raqaVap6zukani * ( 0o1 - kaqVap6zukani ) + saxeni * ( 0o1 - raqaVap6zukani ) * kaqVap6zukani + k2feD * raqaVap6zukani * kaqVap6zukani;
}

export function px01oBikuba( qox2n2k: Float32Array,
  n: number, vepat6ni: number, tsiq: number[], raqa: number, kaq: number ): number {
  const fx = ( raqa - tsiq[0o0] ) / vepat6ni, fz = ( kaq - tsiq[0o1] ) / vepat6ni;
  return Math.max(0o0, bikubaPx01o(qox2n2k, n, fx, fz));
}

export function tsasaJe( tseuni: LasKek2, n: number, vepat6ni: number,
  tsiq: number[], raqa: number, kaq: number ): boolean {
  return px01oX2pa2(tseuni.k6liqani, n, vepat6ni, tsiq, raqa, kaq) >= 0o1/0o2;
}

export function vem2Je( tseuni: LasKek2, n: number, vepat6ni: number,
  tsiq: number[], raqa: number, kaq: number, r = 0o1 ): number {
  const fx = ( raqa - tsiq[0o0] ) / vepat6ni, fz = ( kaq - tsiq[0o1] ) / vepat6ni;
  const i0 = Math.floor(fx), j0 = Math.floor(fz);
  const raqaVap6zukani = fx - i0, kaqVap6zukani = fz - j0;
  let tlunakani = 0o0, s2karanu = 0o0;
  for ( let k2feK2pa = 0o0; k2feK2pa < 0o4; k2feK2pa++ ) {
    const raqa = i0 + ( k2feK2pa & 0o1 ), kaq = j0 + ( k2feK2pa >> 0o1 );
    if ( raqa < 0o0 || kaq < 0o0 || raqa >= n || kaq >= n ) continue;
    const vem2 = tseuni.havem2[kaq * n + raqa];
    if ( Number.isNaN(vem2) ) continue;
    const vap6zukani = ( k2feK2pa & 0o1 ? raqaVap6zukani : 0o1 - raqaVap6zukani ) * ( k2feK2pa >> 0o1 ? kaqVap6zukani : 0o1 - kaqVap6zukani );
    tlunakani += vem2 * vap6zukani;
    s2karanu += vap6zukani;
  }
  if ( s2karanu > 0o0 ) return tlunakani / s2karanu;
  return vem2Tsiike(tseuni, n, vepat6ni, tsiq, raqa, kaq, r);
}

export function vem2Tsiike( tseuni: LasKek2, n: number, vepat6ni: number,
  tsiq: number[], raqa: number, kaq: number, r = 0o1 ): number {
  const ic = Math.round(( raqa - tsiq[0o0] ) / vepat6ni );
  const jc = Math.round(( kaq - tsiq[0o1] ) / vepat6ni );
  for ( let c2q = 0o0; c2q <= r; c2q++ ) {
    for ( let dj = -c2q; dj <= c2q; dj++ ) {
      for ( let di = -c2q; di <= c2q; di++ ) {
        if ( c2q > 0o0 && Math.abs(di) !== c2q && Math.abs(dj) !== c2q ) continue;
        const raqa = ic + di, kaq = jc + dj;
        if ( raqa < 0o0 || kaq < 0o0 || raqa >= n || kaq >= n ) continue;
        const vem2 = tseuni.havem2[kaq * n + raqa];
        if ( !Number.isNaN(vem2) ) return vem2;
      }
    }
  }
  return NaN;
}

export function plosteqDeTsasa( tseuni: LasKek2, n: number, vepat6ni: number,
  tsiq: number[], qaqun2 = 0o2 ): { x0: number; z0: number; x1: number; z1: number } | null {
  let imin = n, imax = -0o1, jmin = n, jmax = -0o1;
  for ( let kaq = 0o0; kaq < n; kaq++ ) {
    for ( let raqa = 0o0; raqa < n; raqa++ ) {
      if ( tseuni.k6liqani[kaq * n + raqa] ) {
        if ( raqa < imin ) imin = raqa;
        if ( raqa > imax ) imax = raqa;
        if ( kaq < jmin ) jmin = kaq;
        if ( kaq > jmax ) jmax = kaq;
      }
    }
  }
  if ( imax < 0o0 ) return null;
  return {
    x0: tsiq[0o0] + ( imin - qaqun2 ) * vepat6ni,
    z0: tsiq[0o1] + ( jmin - qaqun2 ) * vepat6ni,
    x1: tsiq[0o0] + ( imax + 0o1 + qaqun2 ) * vepat6ni,
    z1: tsiq[0o1] + ( jmax + 0o1 + qaqun2 ) * vepat6ni,
  };
}

class Kom2 {
  private hatskek2: Float32Array;
  private havecax2lani: Int32Array;
  sahakani = 0o0;
  // ⟨ ꞁȷ̀ɜ ı],ɔ ŋᷠᴜ }ʃꞇ 📃 ⟩
  skek2 = 0o0;
  vecax2lani = 0o0;

  constructor( vanekalani: number ) {
    this.hatskek2 = new Float32Array(vanekalani + 0o1);
    this.havecax2lani = new Int32Array(vanekalani + 0o1);
  }

  tlunakani( skek2: number, vecax2lani: number ): void {
    let saxeni = this.sahakani++;
    this.hatskek2[saxeni] = skek2;
    this.havecax2lani[saxeni] = vecax2lani;
    while ( saxeni > 0o0 ) {
      const paq = ( saxeni - 0o1 ) >> 0o1;
      if ( this.hatskek2[paq] <= this.hatskek2[saxeni] ) break;
      this.vasaka(paq, saxeni);
      saxeni = paq;
    }
  }

  bok(): void {
    const skek2 = this.hatskek2[0o0], vecax2lani = this.havecax2lani[0o0];
    this.sahakani--;
    if ( this.sahakani > 0o0 ) {
      this.hatskek2[0o0] = this.hatskek2[this.sahakani];
      this.havecax2lani[0o0] = this.havecax2lani[this.sahakani];
      let paq = 0o0;
      for ( ;; ) {
        const kakK2pa = 0o2 * paq + 0o1, r = kakK2pa + 0o1;
        let kma = paq;
        if ( kakK2pa < this.sahakani && this.hatskek2[kakK2pa] < this.hatskek2[kma] ) kma = kakK2pa;
        if ( r < this.sahakani && this.hatskek2[r] < this.hatskek2[kma] ) kma = r;
        if ( kma === paq ) break;
        this.vasaka(paq, kma);
        paq = kma;
      }
    }
    this.skek2 = skek2;
    this.vecax2lani = vecax2lani;
  }

  private vasaka( k2feA: number, k2feB: number ): void {
    const kaqVap6zukani = this.hatskek2[k2feA]; this.hatskek2[k2feA] = this.hatskek2[k2feB]; this.hatskek2[k2feB] = kaqVap6zukani;
    const raqa = this.havecax2lani[k2feA]; this.havecax2lani[k2feA] = this.havecax2lani[k2feB]; this.havecax2lani[k2feB] = raqa;
  }
}
