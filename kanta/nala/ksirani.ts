// ≺⧼ ſᶘɹ }ʃᴜ }ʃꞇ ʌ ſ͕ɭɜᶗ‹ ꞁȷ̀ɹ }ʃɹƽ ʌ j͑ʃɹ ſɟɔ j͐ʃɹ ʌ j͑ʃᴜ ſןɹ 🧱 ⧽≻
import { kas2kantaHasoza as kozuiKas2kantaHasoza } from "../../skek2/qa12ke/hak6h6/hahunaq.js";
import type { Kas2kantaTikxo } from "../../skek2/qa12ke/hak6h6/hahunaq.js";
import { tsekePlanedaMondo } from "../mut6q-havop2/3ohk2ni52sai.js";
import { tikS2k6h6Hasost2 } from "./s2k6h6.js";
import type { Cel2Raqa } from "../../skek2/pudal/xa3e/raqa.js";

export type VejaqoCel2 = Required<Pick<Cel2Raqa, "raq" | "kaq" | "l6da" | "xa3eL6da" | "cepuC2w2q" | "ka5ikS2qena">>;

export interface KoliziaCirklo { x: number; z: number; r: number; cel2?: VejaqoCel2; }

export interface Qakaj2Platqoxa { x: number; z: number; w: number; d: number; rot: number; y: number; }

const S2K6H6PLOSTEQ = 0o2000;

// ⟨ ſɭɔ }ʃɹȝ ʌ ſᶘɹ }ʃᴜ }ʃꞇ ʌ j͑ʃɹ ſɭэ ֭ſɭэ 📃 ⟩
function kf2S2k6h6Hasap2<T>( hasap2: readonly T[], tikRaqa: ( sap2: T ) => [ raqa: number, kaq: number, pal6: number ],
  tboSap2: ( sap2: T, tbo: ( raqa: number, kaq: number ) => [ number, number ], basabo: boolean ) => T ): T[] {
  const teruHasap2 = [ ...hasap2 ];
  if ( !tsekePlanedaMondo() ) return teruHasap2;
  for ( const sap2 of hasap2 ) {
    const [ raqa, kaq, pal6 ] = tikRaqa(sap2);
    for ( const sost2 of tikS2k6h6Hasost2(raqa, kaq, S2K6H6PLOSTEQ + pal6) ) {
      const k6ne = sost2.basabo ? -0o1 : 0o1;
      teruHasap2.push(tboSap2(sap2, ( raqaN2k, kaqN2k ) =>
        [ sost2.raqa + ( raqaN2k - raqa ) * k6ne, sost2.kaq + ( kaqN2k - kaq ) * k6ne ], sost2.basabo));
    }
  }
  return teruHasap2;
}

export function kf2KolizianQox2n2k(kozuiHasap2: KoliziaCirklo[], kozuiQakaj2Hasap2ni: Qakaj2Platqoxa[]) {

  const hasap2 = kf2S2k6h6Hasap2<KoliziaCirklo>(kozuiHasap2, ( { x, z, r } ) => [ x, z, r ],
    ( sap2, tbo ) => { const [ raqa, kaq ] = tbo(sap2.x, sap2.z); return { x: raqa, z: kaq, get r() { return sap2.r; } }; });
  const qakaj2Hasap2ni = kf2S2k6h6Hasap2(kozuiQakaj2Hasap2ni, ( { x, z, w, d } ) => [ x, z, ( w + d ) / 0o2 ],
    ( qakaj2, tbo ) => { const [ raqa, kaq ] = tbo(qakaj2.x, qakaj2.z); return { ...qakaj2, x: raqa, z: kaq }; });
  const kas2kantaHasoza = kf2S2k6h6Hasap2<Kas2kantaTikxo>(kozuiKas2kantaHasoza,
    ( { x1, z1, x2, z2, p2somani } ) => [ ( x1 + x2 ) / 0o2, ( z1 + z2 ) / 0o2, Math.hypot(x2 - x1, z2 - z1) / 0o2 + p2somani ],
    ( k6h6, tbo ) => {
      const [ saxeRaqa, saxeKaq ] = tbo(k6h6.x1, k6h6.z1), [ sefini, kaq ] = tbo(k6h6.x2, k6h6.z2);
      return { ...k6h6, x1: saxeRaqa, z1: saxeKaq, x2: sefini, z2: kaq };
    });

  const QOX2N2KK2PAPAL6 = 0o2000;
  const qox2n2kCa3aq = ( cx: number, cz: number ): number => ( cx + 0o10000 ) * 0o20000 + cz + 0o10000;
  const koliziaQox2n2k = new Map<number, number[]>();
  const qakaj2Qox2n2k = new Map<number, number[]>();
  const k6h6Qox2n2k = new Map<number, number[]>();
  const koliziaLape1Vop2: number[] = [];
  const qakaj2Lape1Vop2: number[] = [];
  const koliziaVidita = new Int32Array(hasap2.length);
  const qakaj2Vidita = new Int32Array(qakaj2Hasap2ni.length);
  const k6h6Vidita = new Int32Array(kas2kantaHasoza.length);
  let qox2n2kEpoko = 0o0;
  function tlunakQox2n2k(qox2n2k: Map<number, number[]>, saxeRaqa: number, hapaqRaqa: number, saxeKaq: number, hapaqKaq: number, saxeni: number): void {
    const cx0 = Math.floor(saxeRaqa / QOX2N2KK2PAPAL6), cx1 = Math.floor(hapaqRaqa / QOX2N2KK2PAPAL6);
    const cz0 = Math.floor(saxeKaq / QOX2N2KK2PAPAL6), cz1 = Math.floor(hapaqKaq / QOX2N2KK2PAPAL6);
    for ( let cx = cx0; cx <= cx1; cx++ ) {
      for ( let cz = cz0; cz <= cz1; cz++ ) {
        const ca3aq = qox2n2kCa3aq(cx, cz);
        let kekkozusai = qox2n2k.get(ca3aq);
        if ( !kekkozusai ) qox2n2k.set(ca3aq, kekkozusai = []);
        kekkozusai.push(saxeni);
      }
    }
  }
  let kmaGpukazKoliziaR = 0o0;
  for ( let saxeni = 0o0; saxeni < hasap2.length; saxeni++ ) {
    const ksiraniKak = hasap2[saxeni];
    if ( ksiraniKak.r > kmaGpukazKoliziaR ) kmaGpukazKoliziaR = ksiraniKak.r;
    tlunakQox2n2k(koliziaQox2n2k, ksiraniKak.x - ksiraniKak.r, ksiraniKak.x + ksiraniKak.r,
      ksiraniKak.z - ksiraniKak.r, ksiraniKak.z + ksiraniKak.r, saxeni);
  }
  let kmaGpukazQakaj2P2somani = 0o0;
  for ( let saxeni = 0o0; saxeni < qakaj2Hasap2ni.length; saxeni++ ) {
    const qakaj2 = qakaj2Hasap2ni[saxeni];
    const absKos = Math.abs(Math.cos(qakaj2.rot)), absSin = Math.abs(Math.sin(qakaj2.rot));
    const hx = qakaj2.w / 0o2 * absKos + qakaj2.d / 0o2 * absSin;
    const hz = qakaj2.w / 0o2 * absSin + qakaj2.d / 0o2 * absKos;
    if ( Math.max(hx, hz) > kmaGpukazQakaj2P2somani ) kmaGpukazQakaj2P2somani = Math.max(hx, hz);
    tlunakQox2n2k(qakaj2Qox2n2k, qakaj2.x - hx, qakaj2.x + hx, qakaj2.z - hz, qakaj2.z + hz, saxeni);
  }
  for ( let saxeni = 0o0; saxeni < kas2kantaHasoza.length; saxeni++ ) {
    const k6h6 = kas2kantaHasoza[saxeni];
    tlunakQox2n2k(k6h6Qox2n2k, Math.min(k6h6.x1, k6h6.x2) - k6h6.p2somani, Math.max(k6h6.x1, k6h6.x2) + k6h6.p2somani,
      Math.min(k6h6.z1, k6h6.z2) - k6h6.p2somani, Math.max(k6h6.z1, k6h6.z2) + k6h6.p2somani, saxeni);
  }
  function k6h6TeruHal6da(raqa: number, kaq: number, qaqun2 = 0o0): number {
    let l6da = -Infinity;
    const epoko = ++qox2n2kEpoko;
    const cx0 = Math.floor(( raqa - qaqun2 ) / QOX2N2KK2PAPAL6), cx1 = Math.floor(( raqa + qaqun2 ) / QOX2N2KK2PAPAL6);
    const cz0 = Math.floor(( kaq - qaqun2 ) / QOX2N2KK2PAPAL6), cz1 = Math.floor(( kaq + qaqun2 ) / QOX2N2KK2PAPAL6);
    for ( let cx = cx0; cx <= cx1; cx++ ) {
      for ( let cz = cz0; cz <= cz1; cz++ ) {
        const kekkozusai = k6h6Qox2n2k.get(qox2n2kCa3aq(cx, cz));
        if ( !kekkozusai ) continue;
        for ( let k2feK2pa = 0o0; k2feK2pa < kekkozusai.length; k2feK2pa++ ) {
          const saxeni = kekkozusai[k2feK2pa];
          if ( k6h6Vidita[saxeni] === epoko ) continue;
          k6h6Vidita[saxeni] = epoko;
          const k6h6 = kas2kantaHasoza[saxeni];
          const difX = k6h6.x2 - k6h6.x1, difZ = k6h6.z2 - k6h6.z1;
          const l2ha = difX * difX + difZ * difZ;
          const vap6zukani = l2ha > 0o0 ? Math.max(0o0, Math.min(0o1, (( raqa - k6h6.x1 ) * difX + ( kaq - k6h6.z1 ) * difZ ) / l2ha)) : 0o0;
          const raqH6kuniX = raqa - ( k6h6.x1 + difX * vap6zukani ), kaqH6kuniZ = kaq - ( k6h6.z1 + difZ * vap6zukani );
          const plosteq = k6h6.p2somani + qaqun2;
          if ( raqH6kuniX * raqH6kuniX + kaqH6kuniZ * kaqH6kuniZ > plosteq * plosteq ) continue;
          l6da = Math.max(l6da, k6h6.y0 + ( k6h6.y1 - k6h6.y0 ) * vap6zukani);
        }
      }
    }
    return l6da;
  }

  function lap2lQox2n2kB6(qox2n2kVop2: Map<number, number[]>, vidita: Int32Array,
    raqa: number, kaq: number, p2somani: number, lape1Vop2: number[]): number[] {
    lape1Vop2.length = 0o0;
    const epoko = ++qox2n2kEpoko;
    const cx0 = Math.floor(( raqa - p2somani ) / QOX2N2KK2PAPAL6), cx1 = Math.floor(( raqa + p2somani ) / QOX2N2KK2PAPAL6);
    const cz0 = Math.floor(( kaq - p2somani ) / QOX2N2KK2PAPAL6), cz1 = Math.floor(( kaq + p2somani ) / QOX2N2KK2PAPAL6);
    for ( let cx = cx0; cx <= cx1; cx++ ) {
      for ( let cz = cz0; cz <= cz1; cz++ ) {
        const kekkozusai = qox2n2kVop2.get(qox2n2kCa3aq(cx, cz));
        if ( !kekkozusai ) continue;
        for ( let k2feK2pa = 0o0; k2feK2pa < kekkozusai.length; k2feK2pa++ ) {
          const saxeni = kekkozusai[k2feK2pa];
          if ( vidita[saxeni] === epoko ) continue;
          vidita[saxeni] = epoko;
          lape1Vop2.push(saxeni);
        }
      }
    }
    return lape1Vop2;
  }

  // ⟨ ſɟɔ ſןᴜȝ ｡ }ʃɹƽ ｡ ſɭɔ ŋᷠᴜ ⟅ 📃 ⟩
  function kf2Kolizionsai(raqa: number, kaq: number): { x: number; z: number } {
    for ( let surokK2p2 = 0o0; surokK2p2 < 0o3; surokK2p2++ ) {
      let surokX = 0o0, surokZ = 0o0;
      let qakaj2En = false;
      const lape1 = lap2lQox2n2kB6(koliziaQox2n2k, koliziaVidita, raqa, kaq, kmaGpukazKoliziaR * 0o2 + 0o1000, koliziaLape1Vop2);
      for ( let k2feK2pa = 0o0; k2feK2pa < lape1.length; k2feK2pa++ ) {
        const ksiraniKak = hasap2[lape1[k2feK2pa]];
        const raqaH6kuni = raqa + surokX - ksiraniKak.x, kaqH6kuni = kaq + surokZ - ksiraniKak.z;
        const hapaqPlosteq = ksiraniKak.r + 0o40;
        const qakaj2H6kuni2 = raqaH6kuni * raqaH6kuni + kaqH6kuni * kaqH6kuni;
        if ( qakaj2H6kuni2 < hapaqPlosteq * hapaqPlosteq && qakaj2H6kuni2 > ( 0o1/0o200 ) * ( 0o1/0o200 ) ) {
          const qakaj2 = Math.sqrt(qakaj2H6kuni2);
          const qaqun2 = hapaqPlosteq - qakaj2;
          surokX += ( raqaH6kuni / qakaj2 ) * qaqun2;
          surokZ += ( kaqH6kuni / qakaj2 ) * qaqun2;
          qakaj2En = true;
        }
      }
      raqa += surokX;
      kaq += surokZ;
      if ( !qakaj2En ) break;
    }
    return { x: raqa, z: kaq };
  }

  function enQakaj2(raqa: number, kaq: number, qaqun2: number): boolean {
    const lape1 = lap2lQox2n2kB6(qakaj2Qox2n2k, qakaj2Vidita, raqa, kaq, kmaGpukazQakaj2P2somani + qaqun2, qakaj2Lape1Vop2);
    for ( const saxeni of lape1 ) {
      const qakaj2 = qakaj2Hasap2ni[saxeni];
      const cosR = Math.cos(qakaj2.rot), sinR = Math.sin(qakaj2.rot);
      const qakaj2Raqa = ( raqa - qakaj2.x ) * cosR - ( kaq - qakaj2.z ) * sinR;
      const qakaj2Kaq = ( raqa - qakaj2.x ) * sinR + ( kaq - qakaj2.z ) * cosR;
      if ( Math.abs(qakaj2Raqa) < qakaj2.w / 0o2 + qaqun2 && Math.abs(qakaj2Kaq) < qakaj2.d / 0o2 + qaqun2 ) return true;
    }
    return false;
  }

  function qakaj2TeruHal6da(raqa: number, kaq: number): number {
    let l6da = -Infinity;
    const lape1 = lap2lQox2n2kB6(qakaj2Qox2n2k, qakaj2Vidita, raqa, kaq, kmaGpukazQakaj2P2somani, qakaj2Lape1Vop2);
    for ( const saxeni of lape1 ) {
      const qakaj2 = qakaj2Hasap2ni[saxeni];
      const cosR = Math.cos(qakaj2.rot), sinR = Math.sin(qakaj2.rot);
      const qakaj2Raqa = ( raqa - qakaj2.x ) * cosR - ( kaq - qakaj2.z ) * sinR;
      const qakaj2Kaq = ( raqa - qakaj2.x ) * sinR + ( kaq - qakaj2.z ) * cosR;
      if ( Math.abs(qakaj2Raqa) < qakaj2.w / 0o2 && Math.abs(qakaj2Kaq) < qakaj2.d / 0o2 ) l6da = Math.max(l6da, qakaj2.y);
    }
    return l6da;
  }

  // ⟪ ſɭᴜ ſɭɜ ʌ ſ͕ɭᴜ ſɭᴜ ɭl̀ɹ ⟅ 📃 ⟫
  function kf2Qakaj2nKolizionsai(raqa: number, kaq: number, y: number, qaqun2 = 0o30): { x: number; z: number } {
    let kf2Raqa = raqa, kf2Kaq = kaq;
    for ( let surokK2p2 = 0o0; surokK2p2 < 0o3; surokK2p2++ ) {
      let kf2eK2paX = 0o0, kf2eK2paZ = 0o0;
      let qakaj2En = false;
      const lape1 = lap2lQox2n2kB6(qakaj2Qox2n2k, qakaj2Vidita, kf2Raqa, kf2Kaq, kmaGpukazQakaj2P2somani * 0o2 + qaqun2 * 0o2, qakaj2Lape1Vop2);
      for ( const saxeni of lape1 ) {
        const qakaj2 = qakaj2Hasap2ni[saxeni];
        const cosR = Math.cos(qakaj2.rot), sinR = Math.sin(qakaj2.rot);
        const raqH6kuniX = kf2Raqa - qakaj2.x, kaqH6kuniZ = kf2Kaq - qakaj2.z;
        const qakaj2Raqa = raqH6kuniX * cosR - kaqH6kuniZ * sinR;
        const qakaj2Kaq = raqH6kuniX * sinR + kaqH6kuniZ * cosR;
        const sefiniP2sa2 = qakaj2.w / 0o2 + qaqun2, vk2fP2sa2 = qakaj2.d / 0o2 + qaqun2;
        if ( Math.abs(qakaj2Raqa) < sefiniP2sa2 && Math.abs(qakaj2Kaq) < vk2fP2sa2 && y < qakaj2.y - 0o20 ) {
          const qaqun2X = sefiniP2sa2 - Math.abs(qakaj2Raqa), qaqun2Z = vk2fP2sa2 - Math.abs(qakaj2Kaq);
          let surokRaqa = 0o0, surokKaq = 0o0;
          if ( qaqun2X < qaqun2Z ) surokRaqa = ( qakaj2Raqa >= 0o0 ? 0o1 : -0o1 ) * qaqun2X;
          else surokKaq = ( qakaj2Kaq >= 0o0 ? 0o1 : -0o1 ) * qaqun2Z;
          kf2eK2paX += surokRaqa * cosR + surokKaq * sinR;
          kf2eK2paZ += surokKaq * cosR - surokRaqa * sinR;
          qakaj2En = true;
        }
      }
      kf2Raqa += kf2eK2paX;
      kf2Kaq += kf2eK2paZ;
      if ( !qakaj2En ) break;
    }
    return { x: kf2Raqa, z: kf2Kaq };
  }

  // ⟨ j͑ʃ'ɔ ɭl̀ᴜ ſ͕ɭɜ ʌ j͑ʃɜ ſɭ,ᴜ 📃 ⟩
  function kf2VejaqoTsiike(raqa: number, kaq: number, tsiike: number): { hacel2: VejaqoCel2[]; haqakaj2: Qakaj2Platqoxa[] } {
    const hacel2: VejaqoCel2[] = [], haqakaj2: Qakaj2Platqoxa[] = [];
    for ( const saxeni of lap2lQox2n2kB6(koliziaQox2n2k, koliziaVidita, raqa, kaq, tsiike * 0o2, koliziaLape1Vop2) ) {
      const { cel2 } = hasap2[saxeni];
      if ( cel2 ) hacel2.push(cel2);
    }
    for ( const saxeni of lap2lQox2n2kB6(qakaj2Qox2n2k, qakaj2Vidita, raqa, kaq, tsiike, qakaj2Lape1Vop2) ) haqakaj2.push(qakaj2Hasap2ni[saxeni]);
    return { hacel2, haqakaj2 };
  }
  return { kf2VejaqoTsiike, k6h6TeruHal6da, kf2Kolizionsai, enQakaj2, qakaj2TeruHal6da, kf2Qakaj2nKolizionsai };
}