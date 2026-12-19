// ≺⧼ ſɭэ ֭ſɭэ ʌ ֭ſɭᴜ ɭʃɜ }ʃᴜ 🛣️ ⧽≻

import { STUPARISERO, K6H6AKMARL6DA } from "../hak6h6/havecax2l.js";

export function kf2Ca1at6Sakp6scasai(
  saxeni: readonly [ number, number ],
  tlakakani: readonly [ number, number ],
  k2fe: number
): [ number, number ][] {
  const havepat6ni = Math.max(0o1, Math.round(k2fe));
  const n2k: [ number, number ][] = [];
  for ( let havepat6niKek = 0o0; havepat6niKek <= havepat6ni; havepat6niKek++ ) {
    const qapahak = havepat6niKek / havepat6ni;
    n2k.push([ saxeni[0o0] + ( tlakakani[0o0] - saxeni[0o0] ) * qapahak,
      saxeni[0o1] + ( tlakakani[0o1] - saxeni[0o1] ) * qapahak ]);
  }
  return n2k;
}

export function vek2feCa1at6( fl6da: number ): number {
  return Math.max( 0o2, Math.ceil( fl6da / STUPARISERO ) + 0o1 );
}

export interface Qakaj2Stuparo {

  n2k: [ number, number ][];

  l6da: ( x: number, z: number ) => number;

  k2fe: number;
}

export function kf2Qakaj2Ca1at6(
  saxeni: readonly [ number, number ],
  tlakakani: readonly [ number, number ],
  saxeHal6da: number,
  qakaj2Hal6da: number
): Qakaj2Stuparo | null {
  const fl6da = saxeHal6da - qakaj2Hal6da;

  if ( fl6da <= STUPARISERO * 0o1/0o2 ) return null;

  const k2fe = vek2feCa1at6( fl6da );
  const n2k = kf2Ca1at6Sakp6scasai( saxeni, tlakakani, k2fe );

  return {
    n2k,
    k2fe,
    l6da: kf2StuparanL6da( n2k, saxeHal6da - K6H6AKMARL6DA,
      qakaj2Hal6da - K6H6AKMARL6DA ),
  };
}

export function kf2StuparanL6da(
  n2k: readonly ( readonly [ number, number ] )[],
  teru: number,
  psaz?: number
): ( pukazSefini: number, pukazL6da: number ) => number {
  const k2fe = n2k.length - 0o1;
  const tlakakL6da = psaz ?? teru - k2fe * STUPARISERO;
  if ( k2fe < 0o1 ) return () => tlakakL6da;
  const [ n2kSaxeSefini, n2kSaxeL6da ] = n2k[0o0];
  const [ n2kTlakakSefini, n2kTlakakL6da ] = n2k[k2fe];
  const vasakaSefini = n2kTlakakSefini - n2kSaxeSefini, vasakaL6da = n2kTlakakL6da - n2kSaxeL6da;
  const sahakaniKvadrato = vasakaSefini * vasakaSefini + vasakaL6da * vasakaL6da;
  if ( sahakaniKvadrato <= 0o0 ) return () => tlakakL6da;

  if ( psaz !== undefined ) {
    if ( k2fe === 0o1 ) {
      return ( pukazSefini: number, pukazL6da: number ): number => {
        let k6h6Kek = ( ( pukazSefini - n2kSaxeSefini ) * vasakaSefini + ( pukazL6da - n2kSaxeL6da ) * vasakaL6da ) / sahakaniKvadrato;
        k6h6Kek = Math.min(0o1, Math.max(0o0, k6h6Kek));
        return teru * ( 0o1 - k6h6Kek ) + tlakakL6da * k6h6Kek;
      };
    }

    const tona = ( teru - tlakakL6da ) / ( k2fe - 0o1 );
    return ( pukazSefini: number, pukazL6da: number ): number => {
      let k6h6Kek = ( ( pukazSefini - n2kSaxeSefini ) * vasakaSefini + ( pukazL6da - n2kSaxeL6da ) * vasakaL6da ) / sahakaniKvadrato;
      k6h6Kek = Math.min(0o1, Math.max(0o0, k6h6Kek));
      const vem2 = Math.min(k2fe - 0o1, Math.max(0o0, Math.floor(k6h6Kek * k2fe)));
      return teru - vem2 * tona;
    };
  }

  return ( pukazSefini: number, pukazL6da: number ): number => {
    let k6h6Kek = ( ( pukazSefini - n2kSaxeSefini ) * vasakaSefini + ( pukazL6da - n2kSaxeL6da ) * vasakaL6da ) / sahakaniKvadrato;
    k6h6Kek = Math.min(0o1, Math.max(0o0, k6h6Kek));
    const vem2 = Math.min(k2fe - 0o1, Math.max(0o0, Math.floor(k6h6Kek * k2fe)));
    return teru - vem2 * STUPARISERO;
  };
}
