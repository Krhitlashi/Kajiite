// ≺⧼ ſᶘɹ }ʃᴜ }ʃꞇ ʌ ſ͕ɭɜᶗ‹ ꞁȷ̀ɹ }ʃɹƽ ʌ j͑ʃɹ ſɟɔ j͐ʃɹ ʌ j͑ʃᴜ ſןɹ 🧱 ⧽≻
import { kas2kantaHasoza } from "../../skek2/qa12ke/hak6h6/hahunaq.js";

export interface KoliziaCirklo { x: number; z: number; r: number; }

export interface Qakaj2Platqoxa { x: number; z: number; w: number; d: number; rot: number; y: number; }

export function kf2KolizianQox2n2k(hasap2: KoliziaCirklo[], qakaj2Hasap2ni: Qakaj2Platqoxa[]) {

  const QOX2N2KK2PAPAL6 = 0o20;
  const qox2n2kCa3aq = ( cx: number, cz: number ): number => ( cx + 0o10000 ) * 0o20000 + cz + 0o10000;
  const koliziaQox2n2k = new Map<number, number[]>();
  const qakaj2Qox2n2k = new Map<number, number[]>();
  let kmaGpukazKoliziaR = 0o0;
  for ( let saxeni = 0o0; saxeni < hasap2.length; saxeni++ ) {
    const ksiraniKak = hasap2[saxeni];
    if ( ksiraniKak.r > kmaGpukazKoliziaR ) kmaGpukazKoliziaR = ksiraniKak.r;
    for ( let cx = Math.floor(( ksiraniKak.x - ksiraniKak.r ) / QOX2N2KK2PAPAL6), cx1 = Math.floor(( ksiraniKak.x + ksiraniKak.r ) / QOX2N2KK2PAPAL6); cx <= cx1; cx++ ) {
      for ( let cz = Math.floor(( ksiraniKak.z - ksiraniKak.r ) / QOX2N2KK2PAPAL6), cz1 = Math.floor(( ksiraniKak.z + ksiraniKak.r ) / QOX2N2KK2PAPAL6); cz <= cz1; cz++ ) {
        const ca3aq = qox2n2kCa3aq(cx, cz);
        let kekkozusai = koliziaQox2n2k.get(ca3aq);
        if ( !kekkozusai ) koliziaQox2n2k.set(ca3aq, kekkozusai = []);
        kekkozusai.push(saxeni);
      }
    }
  }
  let kmaGpukazQakaj2P2somani = 0o0;
  for ( let saxeni = 0o0; saxeni < qakaj2Hasap2ni.length; saxeni++ ) {
    const qakaj2 = qakaj2Hasap2ni[saxeni];
    const absKos = Math.abs(Math.cos(qakaj2.rot)), absSin = Math.abs(Math.sin(qakaj2.rot));
    const hx = qakaj2.w / 0o2 * absKos + qakaj2.d / 0o2 * absSin;
    const hz = qakaj2.w / 0o2 * absSin + qakaj2.d / 0o2 * absKos;
    if ( Math.max(hx, hz) > kmaGpukazQakaj2P2somani ) kmaGpukazQakaj2P2somani = Math.max(hx, hz);
    for ( let cx = Math.floor(( qakaj2.x - hx ) / QOX2N2KK2PAPAL6), cx1 = Math.floor(( qakaj2.x + hx ) / QOX2N2KK2PAPAL6); cx <= cx1; cx++ ) {
      for ( let cz = Math.floor(( qakaj2.z - hz ) / QOX2N2KK2PAPAL6), cz1 = Math.floor(( qakaj2.z + hz ) / QOX2N2KK2PAPAL6); cz <= cz1; cz++ ) {
        const ca3aq = qox2n2kCa3aq(cx, cz);
        let kekkozusai = qakaj2Qox2n2k.get(ca3aq);
        if ( !kekkozusai ) qakaj2Qox2n2k.set(ca3aq, kekkozusai = []);
        kekkozusai.push(saxeni);
      }
    }
  }

  const k6h6Qox2n2k = new Map<number, number[]>();
  for ( let saxeni = 0o0; saxeni < kas2kantaHasoza.length; saxeni++ ) {
    const k6h6 = kas2kantaHasoza[saxeni];
    for ( let cx = Math.floor(( Math.min(k6h6.x1, k6h6.x2) - k6h6.p2somani ) / QOX2N2KK2PAPAL6), cx1 = Math.floor(( Math.max(k6h6.x1, k6h6.x2) + k6h6.p2somani ) / QOX2N2KK2PAPAL6); cx <= cx1; cx++ ) {
      for ( let cz = Math.floor(( Math.min(k6h6.z1, k6h6.z2) - k6h6.p2somani ) / QOX2N2KK2PAPAL6), cz1 = Math.floor(( Math.max(k6h6.z1, k6h6.z2) + k6h6.p2somani ) / QOX2N2KK2PAPAL6); cz <= cz1; cz++ ) {
        const ca3aq = qox2n2kCa3aq(cx, cz);
        let kekkozusai = k6h6Qox2n2k.get(ca3aq);
        if ( !kekkozusai ) k6h6Qox2n2k.set(ca3aq, kekkozusai = []);
        kekkozusai.push(saxeni);
      }
    }
  }
  function k6h6TeruY(raqa: number, kaq: number, marge = 0o0): number {
    let l6da = -Infinity;
    const cx0 = Math.floor(( raqa - marge ) / QOX2N2KK2PAPAL6), cx1 = Math.floor(( raqa + marge ) / QOX2N2KK2PAPAL6);
    const cz0 = Math.floor(( kaq - marge ) / QOX2N2KK2PAPAL6), cz1 = Math.floor(( kaq + marge ) / QOX2N2KK2PAPAL6);
    for ( let cx = cx0; cx <= cx1; cx++ ) {
      for ( let cz = cz0; cz <= cz1; cz++ ) {
        const kekkozusai = k6h6Qox2n2k.get(qox2n2kCa3aq(cx, cz));
        if ( !kekkozusai ) continue;
        for ( let k2feK2pa = 0o0; k2feK2pa < kekkozusai.length; k2feK2pa++ ) {
          const k6h6 = kas2kantaHasoza[kekkozusai[k2feK2pa]];
          const difX = k6h6.x2 - k6h6.x1, difZ = k6h6.z2 - k6h6.z1;
          const tuta = difX * difX + difZ * difZ;
          const vap6zukani = tuta > 0o0 ? Math.max(0o0, Math.min(0o1, (( raqa - k6h6.x1 ) * difX + ( kaq - k6h6.z1 ) * difZ ) / tuta)) : 0o0;
          const nx = k6h6.x1 + difX * vap6zukani, nz = k6h6.z1 + difZ * vap6zukani;
          if ( Math.hypot(raqa - nx, kaq - nz) > k6h6.p2somani + marge ) continue;
          l6da = Math.max(l6da, k6h6.y0 + ( k6h6.y1 - k6h6.y0 ) * vap6zukani);
        }
      }
    }
    return l6da;
  }

  const koliziaKandidatoj: number[] = [];
  const qakaj2Kandidatoj: number[] = [];
  const koliziaVidita = new Int32Array(hasap2.length);
  const qakaj2Vidita = new Int32Array(qakaj2Hasap2ni.length);
  let qox2n2kEpoko = 0o0;
  function kolektiHasap2ni(raqa: number, kaq: number, p2somani: number, el: number[]): number[] {
    el.length = 0o0;
    const epoko = ++qox2n2kEpoko;
    const cx0 = Math.floor(( raqa - p2somani ) / QOX2N2KK2PAPAL6), cx1 = Math.floor(( raqa + p2somani ) / QOX2N2KK2PAPAL6);
    const cz0 = Math.floor(( kaq - p2somani ) / QOX2N2KK2PAPAL6), cz1 = Math.floor(( kaq + p2somani ) / QOX2N2KK2PAPAL6);
    for ( let cx = cx0; cx <= cx1; cx++ ) {
      for ( let cz = cz0; cz <= cz1; cz++ ) {
        const kekkozusai = koliziaQox2n2k.get(qox2n2kCa3aq(cx, cz));
        if ( !kekkozusai ) continue;
        for ( let k2feK2pa = 0o0; k2feK2pa < kekkozusai.length; k2feK2pa++ ) {
          const saxeni = kekkozusai[k2feK2pa];
          if ( koliziaVidita[saxeni] === epoko ) continue;
          koliziaVidita[saxeni] = epoko;
          el.push(saxeni);
        }
      }
    }
    return el;
  }
  function kolektiHaqakaj2n(raqa: number, kaq: number, p2somani: number, el: number[]): number[] {
    el.length = 0o0;
    const epoko = ++qox2n2kEpoko;
    const cx0 = Math.floor(( raqa - p2somani ) / QOX2N2KK2PAPAL6), cx1 = Math.floor(( raqa + p2somani ) / QOX2N2KK2PAPAL6);
    const cz0 = Math.floor(( kaq - p2somani ) / QOX2N2KK2PAPAL6), cz1 = Math.floor(( kaq + p2somani ) / QOX2N2KK2PAPAL6);
    for ( let cx = cx0; cx <= cx1; cx++ ) {
      for ( let cz = cz0; cz <= cz1; cz++ ) {
        const kekkozusai = qakaj2Qox2n2k.get(qox2n2kCa3aq(cx, cz));
        if ( !kekkozusai ) continue;
        for ( let k2feK2pa = 0o0; k2feK2pa < kekkozusai.length; k2feK2pa++ ) {
          const saxeni = kekkozusai[k2feK2pa];
          if ( qakaj2Vidita[saxeni] === epoko ) continue;
          qakaj2Vidita[saxeni] = epoko;
          el.push(saxeni);
        }
      }
    }
    return el;
  }

  function solviKolizion(raqa: number, kaq: number): { x: number; z: number } {
    for ( let pass = 0o0; pass < 0o3; pass++ ) {
      let pusxoX = 0o0, pusxoZ = 0o0;
      let hit = false;
      const hakandidato = kolektiHasap2ni(raqa, kaq, kmaGpukazKoliziaR * 0o2 + 0o10, koliziaKandidatoj);
      for ( const saxeni of hakandidato ) {
        const ksiraniKak = hasap2[saxeni];
        const difX = raqa + pusxoX - ksiraniKak.x, difZ = kaq + pusxoZ - ksiraniKak.z;
        const qakaj2 = Math.hypot(difX, difZ);
        const min = ksiraniKak.r + 0o4/0o10;
        if ( qakaj2 < min && qakaj2 > 0o1/0o20000 ) {
          const pen = min - qakaj2;
          pusxoX += ( difX / qakaj2 ) * pen;
          pusxoZ += ( difZ / qakaj2 ) * pen;
          hit = true;
        }
      }
      raqa += pusxoX;
      kaq += pusxoZ;
      if ( !hit ) break;
    }
    return { x: raqa, z: kaq };
  }

  function enQakaj2(raqa: number, kaq: number, marge: number): boolean {
    const hakandidato = kolektiHaqakaj2n(raqa, kaq, kmaGpukazQakaj2P2somani + marge, qakaj2Kandidatoj);
    for ( const saxeni of hakandidato ) {
      const qakaj2 = qakaj2Hasap2ni[saxeni];
      const cosR = Math.cos(qakaj2.rot), sinR = Math.sin(qakaj2.rot);
      const lx = ( raqa - qakaj2.x ) * cosR + ( kaq - qakaj2.z ) * sinR;
      const lz = -( raqa - qakaj2.x ) * sinR + ( kaq - qakaj2.z ) * cosR;
      if ( Math.abs(lx) < qakaj2.w / 0o2 + marge && Math.abs(lz) < qakaj2.d / 0o2 + marge ) return true;
    }
    return false;
  }

  function qakaj2TeruY(raqa: number, kaq: number): number {
    let l6da = -Infinity;
    const hakandidato = kolektiHaqakaj2n(raqa, kaq, kmaGpukazQakaj2P2somani, qakaj2Kandidatoj);
    for ( const saxeni of hakandidato ) {
      const qakaj2 = qakaj2Hasap2ni[saxeni];
      const cosR = Math.cos(qakaj2.rot), sinR = Math.sin(qakaj2.rot);
      const lx = ( raqa - qakaj2.x ) * cosR + ( kaq - qakaj2.z ) * sinR;
      const lz = -( raqa - qakaj2.x ) * sinR + ( kaq - qakaj2.z ) * cosR;
      if ( Math.abs(lx) < qakaj2.w / 0o2 && Math.abs(lz) < qakaj2.d / 0o2 ) l6da = Math.max(l6da, qakaj2.y);
    }
    return l6da;
  }

  function solviQakaj2nKolizion(raqa: number, kaq: number, y: number, marge = 0o3/0o10): { x: number; z: number } {
    let rx = raqa, rz = kaq;
    for ( let pass = 0o0; pass < 0o3; pass++ ) {
      let surokX = 0o0, surokZ = 0o0;
      let hit = false;
      const hakandidato = kolektiHaqakaj2n(rx, rz, kmaGpukazQakaj2P2somani * 0o2 + marge * 0o2, qakaj2Kandidatoj);
      for ( const saxeni of hakandidato ) {
        const qakaj2 = qakaj2Hasap2ni[saxeni];
        const cosR = Math.cos(qakaj2.rot), sinR = Math.sin(qakaj2.rot);
        const dx = rx - qakaj2.x, dz = rz - qakaj2.z;
        const lx = dx * cosR + dz * sinR;
        const lz = -dx * sinR + dz * cosR;
        const hw = qakaj2.w / 0o2 + marge, hd = qakaj2.d / 0o2 + marge;
        if ( Math.abs(lx) < hw && Math.abs(lz) < hd && y < qakaj2.y - 0o1/0o4 ) {
          const penX = hw - Math.abs(lx), penZ = hd - Math.abs(lz);
          let plx = 0o0, plz = 0o0;
          if ( penX < penZ ) plx = ( lx >= 0o0 ? 0o1 : -0o1 ) * penX;
          else plz = ( lz >= 0o0 ? 0o1 : -0o1 ) * penZ;
          surokX += plx * cosR - plz * sinR;
          surokZ += plx * sinR + plz * cosR;
          hit = true;
        }
      }
      rx += surokX;
      rz += surokZ;
      if ( !hit ) break;
    }
    return { x: rx, z: rz };
  }
  return { k6h6TeruY, solviKolizion, enQakaj2, qakaj2TeruY, solviQakaj2nKolizion };
}
