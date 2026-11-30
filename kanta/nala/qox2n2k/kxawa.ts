// ≺⧼ ſɭɔ }ʃɹȝ ʌ ſɭᶗ‹ᴜ ᶅſᴜ 🔷 ⧽≻
import type { K2paHunaq, Qox2n2kPtalu, Qox2n2kK2pa } from "./hahunaq.js";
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

export function hunaqDeK6liq(kozuni: K2paHunaq, cx: number, cz: number, ox: number, oz: number): K2paHunaq {
  if ( kozuni === "qaman2" ) return kozuni;
  if ( kozuni === "ka5asexaz" ) return "ka5asexaz";
  if ( kozuni === "kap2" ) return "kap2";
  const kozunuHahunaq: K2paHunaq[] = kozuni === "kawuk2"
    ? [ "kap2", "kawuk2", "kasafeo", "kawuk2" ]
    : [ "kasafeo", "geqqa", "kasafeo", "geqqa" ];
  const xafanitapu = xafanitapuDeCelo(cx, cz);
  const k2feK2pa = ox > 0o0 ? ( oz > 0o0 ? 0o0 : 0o3 ) : ( oz > 0o0 ? 0o1 : 0o2 );
  return kozunuHahunaq[( k2feK2pa - xafanitapu + 0o4 ) % 0o4];
}
