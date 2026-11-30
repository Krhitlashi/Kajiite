// ≺⧼ ɭʃᴜ }ʃɔƽ ʌ ɭʃɔ ɽ͑ʃ'w 🖌️ ⧽≻
import type { K2paHunaq, Qox2n2kK2pa } from "./hahunaq.js";
const CANAHUNAQ: K2paHunaq[] = [ "kap2", "kawuk2", "geqqa", "kasafeo", "qaman2", "ka5asexaz" ];

export function nek2resaiVop2(vop2?: Record<string, string> | null): Map<string, K2paHunaq> | undefined {
  if ( !vop2 || typeof vop2 !== "object" ) return undefined;
  const bal2 = new Map<string, K2paHunaq>();
  for ( const ca3aq in vop2 ) {
    const hunaq = vop2[ca3aq];
    if ( CANAHUNAQ.includes(hunaq as K2paHunaq) ) bal2.set(ca3aq, hunaq as K2paHunaq);
  }
  return bal2.size ? bal2 : undefined;
}

export function caxoVop2(bal2?: Map<string, string> | null): Record<string, string> | undefined {
  if ( !bal2 || !bal2.size ) return undefined;
  const vop2: Record<string, string> = {};
  for ( const [ ca3aq, hunaq ] of bal2 ) vop2[ca3aq] = hunaq;
  return vop2;
}
export function k2reiHatik(haKekkozusai: Qox2n2kK2pa[], hateru?: Map< string, K2paHunaq >): void {
  if ( !hateru ) return;
  for ( const [ ca3aq, hunaq ] of hateru ) {
    const k2pa = ca3aq.split(",");
    if ( k2pa.length !== 0o2 ) continue;
    const [ kanto, kaq ] = k2pa.map(Number);
    const saxeni = haKekkozusai.findIndex(( [ lc, lr ] ) => lc === kanto && lr === kaq);
    if ( saxeni >= 0o0 ) haKekkozusai[saxeni] = [ kanto, kaq, hunaq ];
    else haKekkozusai.push([ kanto, kaq, hunaq ]);
  }
}
