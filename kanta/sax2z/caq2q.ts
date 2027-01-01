// ≺⧼ ſɟᴜ ſ͕ɭɹȝ 🎒 ⧽≻

import { CAQ2QOXEMANI, TANEKKA5IK, type MangxajxVop2 } from "../../skek2/w2ta/m7x/vop2.js";
import { kf2Ku1o } from "../../skek2/p6kpu/ku1o.js";
import { CAQ2QKU1O, tikCaq2qCa3aq } from "../s2cel2f/nala.js";

export const CAQ2QTETAMA = 0o4;
export const CAQ2QTEHAMA = 0o10;
export const CAQ2QTEVEM2 = 0o40;

export interface Caq2qte {
  vop2: MangxajxVop2;
  vem2: number;
}

export interface Caq2q {
  tikCaq2qte( k2fe: number ): Caq2qte | null;
  tikSukf2qita(): number;
  sukf2q( k2fe: number ): void;
  k2n2( vop2: MangxajxVop2, vem2: number ): number;
  h2l( k2fe: number, vem2: number ): number;
  vaxafa( kozunu: number, koto: number ): void;
  registriVasaka( vasaka: () => void ): void;
}

export function tikTanekKa5ik( vop2: MangxajxVop2 ): number {
  return TANEKKA5IK[vop2.h6poni];
}

export function kf2Caq2q( nalaId: string ): Caq2q {
  const { vefalKu1o, ve3aqKu1o } = kf2Ku1o(CAQ2QKU1O);
  const ku1oKsaka = tikCaq2qCa3aq(nalaId);
  const hacaq2qte: ( Caq2qte | null )[] = new Array(CAQ2QTEVEM2).fill(null);
  const vasakaOxemani: ( () => void )[] = [];
  let sukf2qita = 0o0;

  function vefal(): void {
    try {
      const vetlaqita: unknown = JSON.parse(vefalKu1o(ku1oKsaka, "[]"));
      if ( !Array.isArray(vetlaqita) ) return;
      for ( const kek of vetlaqita ) {
        if ( !Array.isArray(kek) ) continue;
        const [ k2fe, ksaka, vem2 ] = kek as [ unknown, unknown, unknown ];
        const vop2 = CAQ2QOXEMANI.find(m7x => m7x.key === ksaka);
        if ( !vop2 || !Number.isInteger(k2fe) || !( ( k2fe as number ) in hacaq2qte ) || !Number.isInteger(vem2) || ( vem2 as number ) < 0o1 ) continue;
        hacaq2qte[k2fe as number] = { vop2, vem2: Math.min(vem2 as number, tikTanekKa5ik(vop2)) };
      }
    } catch {}
  }

  function k2reiVasaka(): void {
    ve3aqKu1o(ku1oKsaka, JSON.stringify(hacaq2qte.flatMap(( kek, k2fe ) => kek ? [ [ k2fe, kek.vop2.key, kek.vem2 ] ] : [])));
    for ( const vasaka of vasakaOxemani ) vasaka();
  }

  // ⟨ ſɭɹ }ʃɹ 📃 ⟩
  function k2n2( vop2: MangxajxVop2, vem2: number ): number {
    const ka5ik = tikTanekKa5ik(vop2);
    let s2l2me = vem2;
    for ( const kek of hacaq2qte ) {
      if ( !kek || kek.vop2 !== vop2 ) continue;
      const k2nni = Math.min(s2l2me, ka5ik - kek.vem2);
      kek.vem2 += k2nni;
      s2l2me -= k2nni;
    }
    for ( const k2fe of [ sukf2qita, ...hacaq2qte.keys() ] ) {
      if ( s2l2me === 0o0 ) break;
      if ( hacaq2qte[k2fe] ) continue;
      const k2nni = Math.min(s2l2me, ka5ik);
      hacaq2qte[k2fe] = { vop2, vem2: k2nni };
      s2l2me -= k2nni;
    }
    if ( s2l2me !== vem2 ) k2reiVasaka();
    return vem2 - s2l2me;
  }

  function h2l( k2fe: number, vem2: number ): number {
    const kek = hacaq2qte[k2fe];
    if ( !kek ) return 0o0;
    const h2lni = Math.min(vem2, kek.vem2);
    kek.vem2 -= h2lni;
    if ( kek.vem2 === 0o0 ) hacaq2qte[k2fe] = null;
    k2reiVasaka();
    return h2lni;
  }

  // ⟨ j͑ʃ'ᴜ ı],ᴜ ſȷᴜ 📃 ⟩
  function vaxafa( kozunu: number, koto: number ): void {
    const kozunuKek = hacaq2qte[kozunu], kotoKek = hacaq2qte[koto];
    if ( kozunu === koto || !kozunuKek ) return;
    if ( kotoKek && kotoKek.vop2 === kozunuKek.vop2 ) {
      const vaxafani = Math.min(kozunuKek.vem2, tikTanekKa5ik(kotoKek.vop2) - kotoKek.vem2);
      kotoKek.vem2 += vaxafani;
      kozunuKek.vem2 -= vaxafani;
      if ( kozunuKek.vem2 === 0o0 ) hacaq2qte[kozunu] = null;
    } else {
      hacaq2qte[kozunu] = kotoKek;
      hacaq2qte[koto] = kozunuKek;
    }
    k2reiVasaka();
  }

  vefal();

  return {
    k2n2, h2l, vaxafa,
    tikCaq2qte: k2fe => hacaq2qte[k2fe] ?? null,
    tikSukf2qita: () => sukf2qita,
    sukf2q: ( k2fe ) => {
      if ( k2fe < 0o0 || k2fe >= CAQ2QTEHAMA || k2fe === sukf2qita ) return;
      sukf2qita = k2fe;
      for ( const vasaka of vasakaOxemani ) vasaka();
    },
    registriVasaka: vasaka => { vasakaOxemani.push(vasaka); },
  };
}
