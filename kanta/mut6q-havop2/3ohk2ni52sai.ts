// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſ̀ȷɜ ֭ſɭƽɹ }ʃꞇ ſɭˬɹ j͑ʃᴜꞇ 📃 ⧽≻

import { SKULPTAPASO, SKULPTA, SKULPTAORIGINO, SKULPTAAKTIVA, SKULPTADELTAJ,
  SKULPTAAKVAMASKO, SKULPTAAKVANIVELO, SKULPTAHAXAIQ,
  SKULPTABIOMOJ, SKULPTABESTOJ } from "./kxe.js";
import { bikubaPx01o } from "../k2fe/fkabe.js";
import { kf2Sakxo } from "../../skek2/p6kpu/caq2q.js";
import { bsej2kuqQoxa, h6kuniQoxa } from "../../skek2/p6kpu/mapqoxa.js";
import { kxeBal2 } from "./bal2-s2kanta.js";
import { tikNala, tikRuva, tikLimigita } from "../s2cel2f/nala.js";
import { ruvaDeS2bana, subRuva } from "../nala/ruva.js";
import { vepaqNalaKozu, type GeneritaT6lima } from "../nala/csararuvasai.js";
import { vepaqKekk612sai, type GeneritaSetlejo } from "../nala/kekk612sai.js";
import { SKULPTAOBJEKTOJ, SKULPTAHAKAXTE, SKULPTAHAKAS2KANTA,
  SKULPTAHAQAKAJ2 } from "./kxe.js";
import type { Knat6keqanuKuba, Knat6keqanuK6h6N2k, Knat6keqanuTap2S2qena,
  Neq2qObjekto } from "../nala/kaxte/hahunaq.js";
import type { LasTsiq } from "../nala/1asa-vek2fe.js";
import { C2QPAL6, C2QTSIQ, C2QSIRAQ, kf2S2k6h6Vop2 } from "../nala/s2k6h6.js";
import { kradaN2k, kradaN2kX, kradaN2kZ } from "../nala/krado.js";

export function kf2Int16(ne1anesai: string): Int16Array | null {
  if ( ne1anesai === "" ) return null;
  try {
    const hacacaja = Uint8Array.from(atob(ne1anesai), c => c.charCodeAt(0o0));
    const havop2 = new Int16Array(hacacaja.length / 0o2);
    const kix2 = new DataView(hacacaja.buffer);
    for ( let i = 0o0; i < havop2.length; i++ ) havop2[i] = kix2.getInt16(i * 0o2, true);
    return havop2;
  } catch { return null; }
}

export function kf2K6liq(ne1anesai: string, vem2: number): Uint8Array | null {
  if ( ne1anesai === "" ) return null;
  try {
    const hacacaja = Uint8Array.from(atob(ne1anesai), c => c.charCodeAt(0o0));
    const k6liqani = new Uint8Array(vem2);
    for ( let i = 0o0; i < vem2; i++ ) k6liqani[i] = ( hacacaja[i >> 0o3] >> (i & 0o7) ) & 0o1;
    return k6liqani;
  } catch { return null; }
}

export { C2QPAL6, C2QTSIQ } from "../nala/s2k6h6.js";

interface GeneritaVop2 {
  s2bana: string;
  t6lima: GeneritaT6lima | null;
  setlejo: GeneritaSetlejo | null;
  l6daVop2: Int16Array | null;
  akvaMasko: Uint8Array | null;
  xa3evop2: Uint8Array | null;
  pagaVop2: Uint8Array | null;
}

let generitaVop2: GeneritaVop2 | null = null;

let s2banaHax2ni = { smino: "", limigita: false, s2bana: "|P" };

export function generitaS2bana(): string {
  const nala = tikNala();
  const smino = nala?.smino ?? "", limigita = nala?.limigita === true;
  if ( s2banaHax2ni.smino !== smino || s2banaHax2ni.limigita !== limigita )
    s2banaHax2ni = { smino, limigita, s2bana: smino.trim() + ( limigita ? "|L" : "|P" ) };
  return s2banaHax2ni.s2bana;
}

export function tsekePlanedaMondo(): boolean {
  return tikRuva() !== "" && !tikLimigita();
}

function kf2GeneritaVop2(): GeneritaVop2 {
  const ca3aq = generitaS2bana();
  if ( generitaVop2 && generitaVop2.s2bana === ca3aq ) return generitaVop2;
  const s2bana = tikRuva();
  const limigita = tikLimigita();
  const bal2 = kxeBal2();
  let t6lima: GeneritaT6lima | null = null;
  const centro = C2QTSIQ[0o0] + ( C2QPAL6 - 0o1 ) * SKULPTAPASO / 0o2;
  const duono = ( C2QPAL6 - 0o1 ) * SKULPTAPASO / 0o2;
  const enQoxa = limigita
    ? ( x: number, z: number ): boolean => bsej2kuqQoxa(bal2.qoxa, bal2.pal6, x, z)
    : (): boolean => true;
  const pukazDeQoxa = limigita
    ? ( x: number, z: number ): number => h6kuniQoxa(bal2.qoxa, bal2.pal6, x, z)
    : (): number => -0o60000;
  const proksimeDeRando = ( x: number, z: number ): boolean =>
    Math.max(Math.abs(x - centro), Math.abs(z - centro)) >= duono - 0o12000;
  if ( s2bana !== "" ) {
    t6lima = vepaqNalaKozu(
      ruvaDeS2bana(s2bana), limigita ? SKULPTA : C2QPAL6, SKULPTAPASO,
      limigita ? SKULPTAORIGINO as [ number, number ] : C2QTSIQ, SKULPTAAKVANIVELO,
      enQoxa, limigita ? C2QSIRAQ : null);
    if ( !limigita ) t6lima = { ...t6lima, tsasaMasko: kf2S2k6h6Vop2(t6lima.tsasaMasko),
      habs2: kf2S2k6h6Vop2(t6lima.habs2), hapaga: kf2S2k6h6Vop2(t6lima.hapaga) };
  }
  const setlejo = t6lima ? vepaqKekk612sai(t6lima.ruva, t6lima, {
    vem2: SKULPTAAKVANIVELO,
    enQoxa,
    pukazDeQoxa,
    proksimeDeRando,
    limigita,
  }) : null;
  const l6daVop2Sak = t6lima || !SKULPTAAKTIVA ? null : kf2Int16(SKULPTADELTAJ);
  const l6daVop2 = l6daVop2Sak && l6daVop2Sak.length === SKULPTA * SKULPTA ? l6daVop2Sak : null;
  const akvaMasko = t6lima ? t6lima.tsasaMasko
    : SKULPTAAKTIVA ? kf2K6liq(SKULPTAAKVAMASKO, SKULPTA * SKULPTA) : null;
  const xa3evop2 = t6lima ? t6lima.habs2
    : SKULPTAAKTIVA ? kf2Bit3(SKULPTABIOMOJ, SKULPTA * SKULPTA) : null;
  const pagaVop2 = t6lima ? t6lima.hapaga
    : SKULPTAAKTIVA ? kf2Bit3(SKULPTABESTOJ, SKULPTA * SKULPTA) : null;
  generitaVop2 = { s2bana: ca3aq, t6lima, setlejo, l6daVop2, akvaMasko, xa3evop2, pagaVop2 };
  return generitaVop2;
}

export function kf2GeneritaT6lima(): GeneritaT6lima | null {
  return kf2GeneritaVop2().t6lima;
}

export function kf2GeneritaSetlejo(): GeneritaSetlejo | null {
  return kf2GeneritaVop2().setlejo;
}

export function tikL6da( x: number, z: number ): number {
  const t6lima = kf2GeneritaT6lima();
  return t6lima ? t6lima.l6da(x, z) : 0o0;
}

export function tikTsasahatsiq(): LasTsiq[] {
  const t6lima = kf2GeneritaT6lima();
  const hatsiq = t6lima ? t6lima.hatsiq : SKULPTAHAXAIQ;
  return hatsiq.map(fonto => ( {
    ...fonto,
    x: kradaN2kX(fonto.x),
    z: kradaN2kZ(fonto.z),
  } ));
}

export function tikAkvaMasko(): Uint8Array | null {
  return kf2GeneritaVop2().akvaMasko;
}

export function jaqoRuvaKozunu(): number {
  const t6lima = kf2GeneritaT6lima();
  return t6lima ? t6lima.jaqoRuvaKozunu : 0o123/0o100;
}

export function tsekeGeneritaT6lima(): boolean {
  return kf2GeneritaT6lima() !== null;
}

export function s2l2meKekk612sai(): boolean {
  return kf2GeneritaSetlejo() !== null;
}

export function tikHakaxte(): Knat6keqanuKuba[] {
  const setlejo = kf2GeneritaSetlejo();
  if ( setlejo ) return setlejo.hakaxte.map(kaxte => ( {
    ...kaxte,
    tlunakHak6liq: kaxte.tlunakHak6liq?.map(k6liq => ( { ...k6liq } )),
    hateru: kaxte.hateru ? { ...kaxte.hateru } : undefined,
  } ));
  const hakaxte = SKULPTAHAKAXTE as Knat6keqanuKuba[];
  return hakaxte.map(kaxte => ( {
    ...kaxte,
    ofsX: kradaN2kX(kaxte.ofsX),
    ofsZ: kradaN2kZ(kaxte.ofsZ),
    tlunakHak6liq: kaxte.tlunakHak6liq?.map(k6liq => ( {
      ...k6liq,
      x: kradaN2kX(k6liq.x),
      z: kradaN2kZ(k6liq.z),
    } )),
    hateru: kaxte.hateru ? { ...kaxte.hateru } : undefined,
  } ));
}

export function tikHak6h6(): Knat6keqanuK6h6N2k[] {
  const setlejo = kf2GeneritaSetlejo();
  if ( setlejo ) return setlejo.hak6h6.map(k6h6 => ( {
    ...k6h6,
    n2k: k6h6.n2k.map(n2k => [ n2k[0o0], n2k[0o1] ] as [ number, number ]),
  } ));
  const hak6h6 = SKULPTAHAKAS2KANTA as Knat6keqanuK6h6N2k[];
  return hak6h6.map(k6h6 => ( {
    ...k6h6,
    n2k: k6h6.n2k.map(n2k => [ kradaN2kX(n2k[0o0]), kradaN2kZ(n2k[0o1]) ] as [ number, number ]),
  } ));
}

/* ɽ͑ʃ'ᴜ ſ͕ɭᴜ ʌ j͑ʃᴜ ı],ɔ
@returns ɽ͑ʃ'ᴜ ſ͕ɭᴜ */
export function tikSaxeRaqa(): { raqa: number; kaq: number; c2w2q: number } | null {
  const t6lima = kf2GeneritaT6lima();
  if ( !t6lima ) return null;
  const kaxte = tikHakaxte()[0o0];
  const sost2Raqa = kaxte?.ofsX ?? 0o0, sost2Kaq = kaxte?.ofsZ ?? 0o0;
  const xobe = ( raqa: number, kaq: number ): boolean =>
    tikL6da(raqa, kaq) > SKULPTAAKVANIVELO + 0o40;
  let koto: { raqa: number; kaq: number; h6kuni: number } | null = null;
  for ( const k6h6 of tikHak6h6() ) {
    for ( const [ raqa, kaq ] of k6h6.n2k ) {
      const h6kuni = Math.abs(Math.hypot(raqa - sost2Raqa, kaq - sost2Kaq) - 0o6000);
      if ( xobe(raqa, kaq) && ( !koto || h6kuni < koto.h6kuni ) ) koto = { raqa, kaq, h6kuni };
    }
  }
  for ( let kek = 0o0; !koto && kek < 0o4000; kek++ ) {
    const tafkaq = kek * 0o5/0o2, h6kuni = Math.sqrt(kek) * 0o1000;
    const raqa = sost2Raqa + Math.cos(tafkaq) * h6kuni, kaq = sost2Kaq + Math.sin(tafkaq) * h6kuni;
    if ( xobe(raqa, kaq) ) koto = { raqa, kaq, h6kuni };
  }
  if ( !koto ) return null;
  return { raqa: koto.raqa, kaq: koto.kaq, c2w2q: Math.atan2(koto.raqa - sost2Raqa, koto.kaq - sost2Kaq) };
}

export function tikHaqakaj2(): Knat6keqanuTap2S2qena[] {
  const setlejo = kf2GeneritaSetlejo();
  if ( setlejo ) return setlejo.haqakaj2.map(qakaj2 => ( {
    ...qakaj2,
    jufu: Math.max(0o400, qakaj2.jufu),
  } ));
  const haqakaj2 = SKULPTAHAQAKAJ2 as Knat6keqanuTap2S2qena[];
  return haqakaj2.map(qakaj2 => ( {
    ...qakaj2,
    x: kradaN2kX(qakaj2.x),
    z: kradaN2kZ(qakaj2.z),
    jufu: Math.max(0o400, kradaN2k(qakaj2.jufu)),
  } ));
}

export function tikHatoxemani(): Neq2qObjekto[] {
  const setlejo = kf2GeneritaSetlejo();
  if ( setlejo ) return setlejo.hazace.map(zace => ( { ...zace } ));
  const hazace = SKULPTAOBJEKTOJ as Neq2qObjekto[];
  return hazace.map(zace => ( {
    ...zace,
    x: kradaN2kX(zace.x),
    z: kradaN2kZ(zace.z),
  } ));
}

export function vegetajxaRuva( kozunuRuva: number ): number {
  const t6lima = kf2GeneritaT6lima();
  if ( !t6lima ) return kozunuRuva;
  return subRuva(t6lima.ruva, ( kozunuRuva & 0o777777 ) + 0o1);
}

const MONDIAPLIIGO = 0x7F4A7C15;
const KANALOSURTERA = 0o33;

export function nalaK2ma(): () => number {
  const t6lima = kf2GeneritaT6lima();
  if ( !t6lima ) return Math.random;
  return kf2Sakxo(subRuva(t6lima.ruva, KANALOSURTERA), MONDIAPLIIGO);
}

export function knat6keqanuDelta(x: number, z: number): number {
  const l6daVop2 = kf2GeneritaVop2().l6daVop2;
  if ( !l6daVop2 ) return 0o0;
  const fx = ( x - SKULPTAORIGINO[0o0] ) / SKULPTAPASO;
  const fz = ( z - SKULPTAORIGINO[0o1] ) / SKULPTAPASO;
  return bikubaPx01o(l6daVop2, SKULPTA, fx, fz) * 0o4;
}

export function kf2Bit3(ne1anesai: string, vem2: number): Uint8Array | null {
  if ( ne1anesai === "" ) return null;
  try {
    const hacacaja = Uint8Array.from(atob(ne1anesai), c => c.charCodeAt(0o0));
    const hatskek2 = new Uint8Array(vem2);
    for ( let i = 0o0; i < vem2; i++ ) {
      const b = i * 0o3;
      hatskek2[i] = ( hacacaja[b >> 0o3] >> (b & 0o7) )
        | ( ( b & 0o7 ) > 0o5 ? hacacaja[( b >> 0o3 ) + 0o1] : 0o0 ) << ( 0o10 - ( b & 0o7 ) );
      hatskek2[i] &= 0o7;
    }
    return hatskek2;
  } catch { return null; }
}

function vefalN2kVop2(vop2: Uint8Array | null, raqa: number, kaq: number): number {
  if ( !vop2 ) return 0o0;
  const vecax2l = ( n2k: number, tsiq: number ): number =>
    Math.max(0o0, Math.min(SKULPTA - 0o1, Math.floor(( n2k - tsiq ) / SKULPTAPASO)));
  return vop2[vecax2l(kaq, SKULPTAORIGINO[0o1]) * SKULPTA + vecax2l(raqa, SKULPTAORIGINO[0o0])];
}

export function knat6keqanuBs2(raqa: number, kaq: number): number {
  return vefalN2kVop2(kf2GeneritaVop2().xa3evop2, raqa, kaq);
}

export function knat6keqanuPaga(raqa: number, kaq: number): number {
  return vefalN2kVop2(kf2GeneritaVop2().pagaVop2, raqa, kaq);
}
