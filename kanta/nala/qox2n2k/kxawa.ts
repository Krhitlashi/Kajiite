// ≺⧼ ſɭɔ }ʃɹȝ ʌ ſɭᶗ‹ᴜ ᶅſᴜ 🔷 ⧽≻
import type { K2paHunaq, Qox2n2kPtalu, Qox2n2kK2pa, TereK2pa } from "./hahunaq.js";
import { qox2n2kSef4 } from "./qox2n2k-sef4.js";

const K2PATEREDISTANCO = 0o1/0o10;
const K2PATEREDIFERENCO = 0o400;
const K2PATERERANDO = 0o200;
const K6H6HAGAPLOSTEQ = 0o300;
export function kf2Qox2n2k(ptalu: Qox2n2kPtalu): Qox2n2kK2pa[] {
  const pal6 = ptalu.ptaluPal6;
  const haKekkozusai: Qox2n2kK2pa[] = [];
  if ( pal6 === 0o1 ) {
    for ( const [ laq, raq ] of [ [ 0o0, 0o1 ], [ 0o0, -0o1 ], [ -0o1, 0o0 ], [ 0o1, 0o0 ] ] ) haKekkozusai.push([ laq, raq, "kasafeo" ]);
    haKekkozusai.push([ 0o0, 0o0, "qaman2" ]);
    return haKekkozusai;
  }
  for ( let raq = pal6; raq >= -pal6; raq-- ) {
    for ( let laq = -pal6; laq <= pal6; laq++ ) {
      if ( laq === 0o0 && raq === 0o0 ) { haKekkozusai.push([ 0o0, 0o0, "qaman2" ]); continue; }
      if ( enQox2n2k(pal6, laq, raq) ) {
        haKekkozusai.push([ laq, raq, hunaqDeT2q2(Math.max(Math.abs(laq), Math.abs(raq)), laq, raq) ]);
      }
    }
  }
  return haKekkozusai;
}

function enQox2n2k(pal6: number, laq: number, raq: number): boolean {
  return Math.abs(laq) + Math.abs(raq) <= pal6 + 0o1;
}

export function hunaqDeT2q2(h6kuni: number, laq: number, raq: number): K2paHunaq {
  if ( h6kuni === 0o0 ) return "qaman2";
  if ( h6kuni === 0o1 ) return Math.abs(laq) === Math.abs(raq) ? "geqqa" : "kasafeo";
  if ( h6kuni === 0o2 ) return Math.min(Math.abs(laq), Math.abs(raq)) === 0o0 ? "kawuk2" : "kap2";
  if ( h6kuni === 0o3 ) {
    if ( Math.abs(laq) + Math.abs(raq) === 0o5 ) {
      return ( laq * raq > 0o0 ) === ( Math.abs(laq) > Math.abs(raq) ) ? "kasafeo" : "geqqa";
    }
    return "kap2";
  }
  return Math.min(Math.abs(laq), Math.abs(raq)) === 0o0 ? "kawuk2" : "kap2";
}

export function s2l2meTerePunkto( tere: TereK2pa, raqa: number, kaq: number ): boolean {
  if ( tere.enQoxa && !tere.enQoxa(raqa, kaq) ) return false;
  if ( tere.tsasa && tere.tsasa(raqa, kaq) ) return false;
  return tere.l6da(raqa, kaq) >= tere.vem2(raqa, kaq) - 0o40;
}

function s2l2meDomaro( tere: TereK2pa, cx: number, cz: number, duono: number ): boolean {
  const r = duono - 0o100;
  let kma = Infinity, kmaMaks = -Infinity;
  for ( const [ ox, oz ] of [ [ 0o0, 0o0 ], [ r, r ], [ r, -r ], [ -r, r ], [ -r, -r ],
    [ r, 0o0 ], [ -r, 0o0 ], [ 0o0, r ], [ 0o0, -r ] ] as [ number, number ][] ) {
    const raqa = cx + ox, kaq = cz + oz;
    if ( !s2l2meTerePunkto(tere, raqa, kaq) ) return false;
    const h = tere.l6da(raqa, kaq);
    if ( h < kma ) kma = h;
    if ( h > kmaMaks ) kmaMaks = h;
  }
  return kmaMaks - kma <= ( tere.hagaPlosteq ?? K2PATEREDIFERENCO );
}

export function s2l2meK2paTere( ptalu: Qox2n2kPtalu, kanto: number, kaq: number, tere: TereK2pa ): boolean {
  const { TONA, K6LIQ } = qox2n2kSef4(ptalu);
  const cx = kanto * TONA, cz = kaq * TONA;
  if ( ptalu.k6liqPal6 === "kvar" ) {
    if ( kanto === 0o0 && kaq === 0o0 ) {
      if ( !s2l2meDomaro(tere, cx, cz, 0o500) ) return false;
    } else {
      for ( const [ sx, sz ] of [ [ 0o1, 0o1 ], [ -0o1, 0o1 ], [ -0o1, -0o1 ], [ 0o1, -0o1 ] ] ) {
        if ( !s2l2meDomaro(tere, cx + sx * K6LIQ, cz + sz * K6LIQ, 0o400) ) return false;
      }
    }
  } else if ( !s2l2meDomaro(tere, cx, cz, 0o400) ) return false;
  const duono = TONA / 0o2;
  const rando = duono - K2PATERERANDO;
  const lar3o = 0o160;
  const paŝoj = Math.ceil(TONA / 0o200);
  for ( let i = 0o0; i <= paŝoj; i++ ) {
    const t = -duono + TONA * i / paŝoj;
    for ( const s of [ -0o1, 0o1 ] ) {
      for ( const w of [ 0o0, -lar3o, lar3o ] ) {
        if ( !s2l2meTerePunkto(tere, cx + t, cz + s * ( duono + w )) ) return false;
        if ( !s2l2meTerePunkto(tere, cx + s * ( duono + w ), cz + t) ) return false;
        if ( !s2l2meTerePunkto(tere, cx + t, cz + s * ( rando + w )) ) return false;
        if ( !s2l2meTerePunkto(tere, cx + s * ( rando + w ), cz + t) ) return false;
      }
    }
  }
  return true;
}

export function s2l2meSekcioTere( tere: TereK2pa, ax: number, az: number, bx: number, bz: number, duono: number ): boolean {
  const len = Math.hypot(bx - ax, bz - az);
  const paŝoj = Math.max(0o1, Math.ceil(len / 0o1 / 0o200));
  const nx = len > 0o1 / 0o1000 ? -( bz - az ) / len : 0o0;
  const nz = len > 0o1 / 0o1000 ? ( bx - ax ) / len : 0o0;
  for ( let i = 0o0; i <= paŝoj; i++ ) {
    const t = i / paŝoj;
    const raqa = ax + ( bx - ax ) * t, kaq = az + ( bz - az ) * t;
    if ( !s2l2meTerePunkto(tere, raqa, kaq) ) return false;
    if ( duono > 0o0 ) {
      if ( !s2l2meTerePunkto(tere, raqa + nx * duono, kaq + nz * duono) ) return false;
      if ( !s2l2meTerePunkto(tere, raqa - nx * duono, kaq - nz * duono) ) return false;
      const hal6da = [ -duono, 0o0, duono ].map(k6ne => tere.l6da(raqa + nx * k6ne, kaq + nz * k6ne));
      if ( Math.max(...hal6da) - Math.min(...hal6da) > K6H6HAGAPLOSTEQ ) return false;
    }
  }
  return true;
}

export function sukf2qiQox2n2kK2pojn( ptalu: Qox2n2kPtalu, tere: TereK2pa ): Qox2n2kK2pa[] {
  const cxar = kf2Qox2n2k(ptalu).filter(( [ kanto, kaq ] ) => s2l2meK2paTere(ptalu, kanto, kaq, tere));
  if ( !cxar.some(( [ kanto, kaq ] ) => kanto === 0o0 && kaq === 0o0) ) return [];
  const mapo = new Map<string, Qox2n2kK2pa>();
  for ( const k2pa of cxar ) mapo.set(k2pa[0o0] + "," + k2pa[0o1], k2pa);
  const vizititaj = new Set<string>([ "0,0" ]);
  const vico: [ number, number ][] = [ [ 0o0, 0o0 ] ];
  const rezulto: Qox2n2kK2pa[] = [];
  for ( let i = 0o0; i < vico.length; i++ ) {
    const [ kanto, kaq ] = vico[i];
    rezulto.push(mapo.get(kanto + "," + kaq)!);
    for ( const [ dk, dq ] of [ [ 0o1, 0o0 ], [ -0o1, 0o0 ], [ 0o0, 0o1 ], [ 0o0, -0o1 ] ] ) {
      const nk = kanto + dk, nq = kaq + dq, sx = nk + "," + nq;
      if ( vizititaj.has(sx) || !mapo.has(sx) ) continue;
      vizititaj.add(sx);
      vico.push([ nk, nq ]);
    }
  }
  return rezulto;
}

export function xafanitapuDeCelo(cx: number, cz: number): number {
  const ax = Math.abs(cx), az = Math.abs(cz);
  if ( ax === az ) {
    if ( cx > 0o0 && cz > 0o0 ) return 0o0;
    if ( cx < 0o0 && cz > 0o0 ) return 0o1;
    if ( cx < 0o0 && cz < 0o0 ) return 0o2;
    return 0o3;
  }
  if ( az > ax ) return cz > 0o0 ? 0o0 : 0o2;
  return cx > 0o0 ? 0o3 : 0o1;
}

export function hunaqDeK6liq(kozui: K2paHunaq, cx: number, cz: number, ox: number, oz: number): K2paHunaq {
  if ( kozui === "qaman2" ) return kozui;
  if ( kozui === "ka5asexaz" ) return "ka5asexaz";
  if ( kozui === "kap2" ) return "kap2";
  const kozunuHahunaq: K2paHunaq[] = kozui === "kawuk2"
    ? [ "kap2", "kawuk2", "kasafeo", "kawuk2" ]
    : [ "kasafeo", "geqqa", "kasafeo", "geqqa" ];
  const xafanitapu = xafanitapuDeCelo(cx, cz);
  const k2feK2pa = ox > 0o0 ? ( oz > 0o0 ? 0o0 : 0o3 ) : ( oz > 0o0 ? 0o1 : 0o2 );
  return kozunuHahunaq[( k2feK2pa - xafanitapu + 0o4 ) % 0o4];
}
