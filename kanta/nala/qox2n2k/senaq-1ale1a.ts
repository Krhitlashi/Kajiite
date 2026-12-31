// ≺⧼ ʃᴜ j͐ʃɹ ʌ j͑ʃɔ }ʃᴜȝ ʌ ſᶘᴜ j͐ʃɔ ſᶘᴜ 🗺️ ⧽≻

import type { Qox2n2kKekkozusai, Qox2n2kB6vakanta } from "./hahunaq.js";
export interface Qox2n2kQoxa { s2kanta: string; vop2lna: string; }

export function validiQox2n2k(b6vakanta: Qox2n2kB6vakanta): Qox2n2kQoxa[] {
  const hajeqani: Qox2n2kQoxa[] = [];
  const { ptalu, paq, hak6h6, hatohtanu, TONA } = b6vakanta;
  const HatohtanuK2pa = new Set(hatohtanu.map(hatohtanuSefini => hatohtanuSefini.paq));

  if ( ptalu.k6liqPal6 !== "sexi" ) for ( let kekPaq = 0o0; kekPaq < paq.length; kekPaq++ ) {
    const paqSefini = paq[kekPaq];
    if ( paqSefini.kuk || ( paqSefini.x === 0o0 && paqSefini.z === 0o0 ) ) continue;
    if ( !HatohtanuK2pa.has(kekPaq) ) {
      hajeqani.push({ s2kanta: "h2-raqa", vop2lna: `ſןᴜȝ ${kekPaq} ( ${paqSefini.hunaq} @ ${paqSefini.x},${paqSefini.z} ) ꞙɭɔ ɽ͑ʃ'ᴜ ſ͕ɭᴜ` });
    }
  }

  const p2somaniSefini = 0o400;
  for ( const hatohtanuSefini of hatohtanu ) {
    const [ laqL6, raqL6 ] = hatohtanuSefini.l6, [ laqSai, raqSai ] = hatohtanuSefini.sai;
    const limLaqKez = Math.min(laqL6, laqSai), limLaqSai = Math.max(laqL6, laqSai);
    const limRaqKez = Math.min(raqL6, raqSai), limRaqSai = Math.max(raqL6, raqSai);
    for ( let kekPaq = 0o0; kekPaq < paq.length; kekPaq++ ) {
      if ( kekPaq === hatohtanuSefini.paq ) continue;
      const paqSefini = paq[kekPaq];
      if ( limLaqKez <= paqSefini.x + p2somaniSefini && limLaqSai >= paqSefini.x - p2somaniSefini && limRaqKez <= paqSefini.z + p2somaniSefini && limRaqSai >= paqSefini.z - p2somaniSefini ) {
        hajeqani.push({ s2kanta: "raqa-kalasurokai", vop2lna: `ɽ͑ʃ'ᴜ ſ͕ɭᴜ ${hatohtanuSefini.paq} ( ${paq[hatohtanuSefini.paq].hunaq} ) ſɭɜ ʃɔ ſɭᴜ ſןᴜȝ ${kekPaq} ( ${paqSefini.hunaq} @ ${paqSefini.x},${paqSefini.z} )` });
      }
    }
  }

  if ( ptalu.k6liqPal6 === "kvar" ) {
    const P2somaniTona = TONA / 0o2;
    const kantoLaqKaq = ( laqHaxekuxa: number, raqHaxekuxa: number ) => hak6h6.some(k6h6Sefini => k6h6Sefini.kanto === "NS" && Math.abs(k6h6Sefini.haxekuxa - laqHaxekuxa) < 0o1/0o10 && k6h6Sefini.l6 <= raqHaxekuxa && raqHaxekuxa <= k6h6Sefini.sai);
    const kantoRaqSaq = ( raqHaxekuxa: number, laqHaxekuxa: number ) => hak6h6.some(k6h6Sefini => k6h6Sefini.kanto === "EW" && Math.abs(k6h6Sefini.haxekuxa - raqHaxekuxa) < 0o1/0o10 && k6h6Sefini.l6 <= laqHaxekuxa && laqHaxekuxa <= k6h6Sefini.sai);
    for ( const [ kekLaq, kekRaq, kekHunaq ] of b6vakanta.haKekkozusai ) {
      if ( kekLaq === 0o0 && kekRaq === 0o0 ) continue;
      const kekLaqRaqa = kekLaq * TONA, kekRaqRaqa = kekRaq * TONA;
      const kt2na: string[] = [];
      if ( !kantoRaqSaq(kekRaqRaqa + P2somaniTona, kekLaqRaqa) ) kt2na.push("j͐ʃᴜȝ");
      if ( !kantoRaqSaq(kekRaqRaqa - P2somaniTona, kekLaqRaqa) ) kt2na.push("ſɭᴜȝ");
      if ( !kantoLaqKaq(kekLaqRaqa - P2somaniTona, kekRaqRaqa) ) kt2na.push("j͑ʃᴜȝ");
      if ( !kantoLaqKaq(kekLaqRaqa + P2somaniTona, kekRaqRaqa) ) kt2na.push("ɽ͑ʃ'ᴜȝ");
      if ( kt2na.length ) hajeqani.push({ s2kanta: "k6h6-k6liq", vop2lna: `ſɭɹ ſןᴜ (${kekLaq},${kekRaq}) ${kekHunaq} , ꞙɭɔ ſɭэ ֭ſɭэ , ${kt2na.join(", ")}` });
    }
  }

  const kf2Tafkaq = ( tafkaq: number ) => { const normaTafkaq = ( ( tafkaq % ( 0o2 * Math.PI ) ) + 0o2 * Math.PI ) % ( 0o2 * Math.PI ); return normaTafkaq > Math.PI ? normaTafkaq - 0o2 * Math.PI : normaTafkaq; };
  const h2Hatohtanu = paq.filter(paqSefini => !paqSefini.kuk);
  const kf2Ceqenikant2 = ( paqSefini: Qox2n2kKekkozusai, basabo: boolean, kunS2sabo: boolean ): string => {
    const laqRaqa = basabo ? -paqSefini.z : paqSefini.x;
    const raqRaqa = basabo ? paqSefini.x : paqSefini.z;
    const tafkaq = kunS2sabo ? kf2Tafkaq(basabo ? paqSefini.rot - Math.PI / 0o2 : paqSefini.rot) : 0o0;
    return `${laqRaqa.toFixed(0o3)},${raqRaqa.toFixed(0o3)},${paqSefini.hunaq},${tafkaq.toFixed(0o3)}`;
  };
  const s2l2mePeqeni = ( kunS2sabo: boolean, s2kanta: string ) => {
    const Ceqenikant2K2pa = new Set(h2Hatohtanu.map(paqSefini => kf2Ceqenikant2(paqSefini, false, kunS2sabo)));
    const BasaboK2pa = new Set(h2Hatohtanu.map(paqSefini => kf2Ceqenikant2(paqSefini, true, kunS2sabo)));
    if ( Ceqenikant2K2pa.size !== BasaboK2pa.size || [ ...Ceqenikant2K2pa ].some(ceqenikant2 => !BasaboK2pa.has(ceqenikant2)) ) {
      const kt2naCeqenikant2 = [ ...Ceqenikant2K2pa ].filter(ceqenikant2 => !BasaboK2pa.has(ceqenikant2)).slice(0o0, 0o4);
      hajeqani.push({ s2kanta, vop2lna: `ſɭɹ ſןᴜ ꞙɭэ , ꞙɭɔ , ${kt2naCeqenikant2.join(" ; ")}` });
    }
  };
  s2l2mePeqeni(false, "peqeni-c2q");
  if ( ptalu.k6liqPal6 === "kvar" ) s2l2mePeqeni(true, "peqeni-ken2q");
  else {
    const h2Haga = h2Hatohtanu.filter(paqSefini => Math.abs(paqSefini.x) !== Math.abs(paqSefini.z));
    const Ceqenikant2K2pa = new Set(h2Haga.map(paqSefini => kf2Ceqenikant2(paqSefini, false, true)));
    const BasaboK2pa = new Set(h2Haga.map(paqSefini => kf2Ceqenikant2(paqSefini, true, true)));
    if ( Ceqenikant2K2pa.size !== BasaboK2pa.size || [ ...Ceqenikant2K2pa ].some(ceqenikant2 => !BasaboK2pa.has(ceqenikant2)) ) {
      const kt2naCeqenikant2 = [ ...Ceqenikant2K2pa ].filter(ceqenikant2 => !BasaboK2pa.has(ceqenikant2)).slice(0o0, 0o4);
      hajeqani.push({ s2kanta: "peqeni-ken2q", vop2lna: `ſɭɹ ſןᴜ ʌ ꞙɭэ , ꞙɭɔ , ${kt2naCeqenikant2.join(" ; ")}` });
    }
  }

  if ( ptalu.k6liqPal6 === "kvar" ) {
    const p2somaniL = 0o70;
    for ( const hatohtanuSefini of hatohtanu ) {
      const sahakani = Math.hypot(hatohtanuSefini.sai[0o0] - hatohtanuSefini.l6[0o0], hatohtanuSefini.sai[0o1] - hatohtanuSefini.l6[0o1]);
      const HatohtanuH6kuni = sahakani + p2somaniL;
      if ( Math.abs(HatohtanuH6kuni - 0o1000) > 0o1/0o10 ) {
        hajeqani.push({ s2kanta: "qaqun2", vop2lna: `ɽ͑ʃ'ᴜ ſ͕ɭᴜ ${hatohtanuSefini.paq} , ֭ſɭэ ſɭw }ʃꞇ ʌ ſɭэ ֭ſɭэ ${HatohtanuH6kuni.toFixed(0o1)} ≠ ꞙɭıɔ` });
      }
    }
  }

  const k2paRaqa = b6vakanta.haKekkozusai.map(( [ kekLaq, kekRaq ] ) => [ kekLaq * TONA, kekRaq * TONA ] as [ number, number ]);
  const KmaH6kuni = ( laqRaqa: number, raqRaqa: number ) =>
    Math.min(...k2paRaqa.map(( [ kekLaqRaqa, kekRaqRaqa ] ) => Math.hypot(laqRaqa - kekLaqRaqa, raqRaqa - kekRaqRaqa)));
  for ( const k6h6Sefini of hak6h6 ) {
    if ( k6h6Sefini.kuk ) continue;
    const n2k = [ k6h6Sefini.l6, ( k6h6Sefini.l6 + k6h6Sefini.sai ) / 0o2, k6h6Sefini.sai ];
    const h6kuni = k6h6Sefini.kanto === "EW"
      ? n2k.map(laqRaqa => KmaH6kuni(laqRaqa, k6h6Sefini.haxekuxa))
      : n2k.map(raqRaqa => KmaH6kuni(k6h6Sefini.haxekuxa, raqRaqa));
    if ( h6kuni.some(h6kuniSefini => h6kuniSefini > 0o2 * TONA) ) {
      hajeqani.push({ s2kanta: "k6h6-qun2", vop2lna: `ſɭэ ֭ſɭэ ʌ ſɭɔƽ ${k6h6Sefini.kanto} @ ${k6h6Sefini.haxekuxa} ( ${k6h6Sefini.l6}..${k6h6Sefini.sai} ) , ſɭᴜ ſɭᴜ ɿ havepat6ni ʌ ſɭɹ ſןᴜ ʌ ſᶘɹ ſɭɔ` });
    }
  }

  return hajeqani;
}
