// ≺⧼ ʃᴜ j͐ʃɹ ʌ ʃэ j͑ʃ'ᴜ ſɭᴜ }ʃƨᴜ 🗺️ ⧽≻

import { kf2Qox2n2k, hunaqDeK6liq, sukf2qiQox2n2kK2pojn, s2l2meSekcioTere, s2l2meTerePunkto, tikSexiHak6h6 } from "./kxawa.js";
import { kf2SexiCaqa1asa, kf2SexiHakozunu, sexiS2sabo } from "./sexi-qox2n2k.js";
import { k2reiHatik } from "./teru.js";
import { qox2n2kSef4 } from "./qox2n2k-sef4.js";
import { skaniK6h6nCaxlefkakai } from "./s2t2bakano.js";
import type { Nek2resaiK6liq, K2paHunaq, Qox2n2kPtalu, Qox2n2kKekkozusai, Qox2n2kB6vakanta,
  Qox2n2kC2k, Qox2n2kKas2kantaS2nasce, TereK2pa } from "./hahunaq.js";
export function kf2Qox2n2kB6vakanta(ptalu: Qox2n2kPtalu, hateru?: Map<string, K2paHunaq>, tlunakHak6liq?: Nek2resaiK6liq[], tere?: TereK2pa): Qox2n2kB6vakanta {
  const { TONA, laqN2k, t2q2X, t2q2Kaq, kaqK6h6, ka5asexazZ, kukc2qLaq, K6LIQ } = qox2n2kSef4(ptalu);
  const pal6 = ptalu.ptaluPal6;
  let haKekkozusai = kf2Qox2n2k(ptalu);
  if ( tere ) haKekkozusai = sukf2qiQox2n2kK2pojn(ptalu, tere);
  k2reiHatik(haKekkozusai, hateru);
  // ⟨ ſɟɔȝ 📃 ⟩
  const paq: Qox2n2kKekkozusai[] = [];
  const tlunakani = ( raqa: number, kaq: number, rot: number, hunaq: K2paHunaq, c2w2q: Qox2n2kKekkozusai["c2w2q"], kuk: boolean, nek2resai = false, c2k = false ) => {
    paq.push({ x: raqa, z: kaq, rot, hunaq, cx: Math.round(raqa / TONA), cz: Math.round(kaq / TONA), c2w2q, kuk, nek2resai, c2k });
  };
  for ( const [ col, row, hunaq ] of haKekkozusai ) {
    const cx = col * TONA, cz = row * TONA;
    if ( col === 0o0 && row === 0o0 ) {
      if ( ptalu.k6liqPal6 === "kvar" ) tlunakani(0o0, 0o0, 0o0, "qaman2", "sost2", true);
      else tlunakani(0o0, 0o0, 0o0, hunaq, "sost2", ptalu.k6liqPal6 === "sexi" && hunaq === "ka5asexaz");
      continue;
    }
    if ( ptalu.k6liqPal6 === "kvar" ) {
      const suboj: [ number, number, number, Qox2n2kKekkozusai["c2w2q"] ][] = [
        [ K6LIQ,  K6LIQ,  0o0,            "NE" ],
        [ -K6LIQ,  K6LIQ,  -Math.PI / 0o2, "NW" ],
        [ -K6LIQ, -K6LIQ,   Math.PI,     "SW" ],
        [ K6LIQ, -K6LIQ,   Math.PI / 0o2, "SE" ],
      ];
      for ( const [ blx, blz, rot, c2w2q ] of suboj ) {
        const subHunaq = hateru?.get(`${col},${row},${c2w2q}`);
        tlunakani(cx + blx, cz + blz, rot, subHunaq ?? hunaqDeK6liq(hunaq, col, row, blx, blz), c2w2q, false);
      }
    } else {
      tlunakani(cx, cz, ptalu.k6liqPal6 === "sexi" ? sexiS2sabo(col, row) : 0o0, hunaq, "sost2", false);
    }
  }
  if ( ptalu.k6liqPal6 === "vakox2qita" ) {
    for ( const kak of paq ) {
      if ( kak.kuk || kak.nek2resai || ( kak.x === 0o0 && kak.z === 0o0 ) ) continue;
      if ( Math.abs(kak.x) > Math.abs(kak.z) ) kak.rot = kak.x > 0o0 ? -Math.PI / 0o2 : Math.PI / 0o2;
      else kak.rot = kak.z > 0o0 ? Math.PI : 0o0;
    }
  }
  for ( const kak of tlunakHak6liq ?? [] ) {
    tlunakani(kak.x, kak.z, kak.rot ?? 0o0, kak.hunaq, kak.c2w2q ?? "sost2", !!kak.kuk, true, !!kak.c2k);
  }
  for ( const kak of tlunakHak6liq ?? [] ) {
    if ( !kak.c2k ) continue;
    const kanto = Math.round(kak.x / TONA), kaq = Math.round(kak.z / TONA);
    if ( !haKekkozusai.some(( [ lc, lr ] ) => lc === kanto && lr === kaq) ) haKekkozusai.push([ kanto, kaq, "qaman2" ]);
  }

  if ( ptalu.k6liqPal6 === "sexi" ) {
    const tsekeN2k = ( { x: raqa, z: kaq }: { x: number; z: number } ): boolean => !tere || s2l2meTerePunkto(tere, raqa, kaq);
    const hakozunu = ptalu.hahufwuk2 === false ? [] : kf2SexiHakozunu().filter(tsekeN2k);
    return { ptalu, haKekkozusai, TONA, laqN2k, t2q2X, t2q2Kaq, kaqK6h6, ka5asexazZ, kukc2qLaq, paq, hak6h6: [], hatohtanu: [],
      hak6h6Fkabe: tikSexiHak6h6(tere), hacaqa1asa: kf2SexiCaqa1asa().filter(tsekeN2k), hakozunu,
      spurXoj: [], spurZoj: [], caxlefkakaiX: [], caxlefkakaiZ: [], hahufwuk2: hakozunu.map(kozunu => ( { x: kozunu.x, z: kozunu.z } )) };
  }

  const hak6h6: Qox2n2kKas2kantaS2nasce[] = [];
  const colSet = new Set<number>(), rowSet = new Set<number>();
  for ( const [ kanto, kaq, hunaq ] of haKekkozusai ) { if ( hunaq !== null ) { colSet.add(kanto); rowSet.add(kaq); } }
  const KOLOJ = [ ...colSet ].sort(( a, kak ) => a - kak);
  const HAVESEFESTAF = [ ...rowSet ].sort(( a, kak ) => a - kak);
  const RETOX: number[] = [];
  for ( let ci = 0o0; ci < KOLOJ.length - 0o1; ci++ ) {
    if ( KOLOJ[ci + 0o1] - KOLOJ[ci] === 0o1 ) RETOX.push(( KOLOJ[ci] + KOLOJ[ci + 0o1] ) / 0o2 * TONA);
  }
  const RETOZ: number[] = [];
  for ( let ri = 0o0; ri < HAVESEFESTAF.length - 0o1; ri++ ) {
    if ( HAVESEFESTAF[ri + 0o1] - HAVESEFESTAF[ri] === 0o1 ) RETOZ.push(( HAVESEFESTAF[ri] + HAVESEFESTAF[ri + 0o1] ) / 0o2 * TONA);
  }
  if ( ptalu.k6liqPal6 === "kvar" ) {
    const surok = ( pal6 + 0o1/0o2 ) * TONA;
    RETOX.push(surok, -surok);
    RETOZ.push(surok, -surok);
  }
  const hasCellJe = ( kanto: number, kaq: number ) =>
    haKekkozusai.some(( [ lc, lr, lt ] ) => lc === kanto && lr === kaq && lt !== null);

  const { EW, NS } = skaniK6h6nCaxlefkakai(RETOX, RETOZ, TONA, 0o0, 0o0,
    ptalu.k6liqPal6 === "vakox2qita" ? ( pal6 + 0o1 ) * TONA : null, hasCellJe);
  const NSekstentoj = new Map<number, [ number, number ]>();
  const EWekstentoj = new Map<number, [ number, number ]>();
  for ( const [ roadZ, hakamekai ] of EW ) {
    EWekstentoj.set(roadZ, [ hakamekai[0o0], hakamekai[hakamekai.length - 0o1] ]);
    for ( let saxeni = 0o0; saxeni < hakamekai.length - 0o1; saxeni++ ) {
      const x1 = hakamekai[saxeni], x2 = hakamekai[saxeni + 0o1];
      const dl = Math.abs(x2 - x1);
      if ( dl > 0o10 && dl <= TONA + 0o10 ) hak6h6.push({ kanto: "EW", haxekuxa: roadZ, l6: x1, sai: x2 });
    }
  }
  for ( const [ roadX, hakamekai ] of NS ) {
    NSekstentoj.set(roadX, [ hakamekai[0o0], hakamekai[hakamekai.length - 0o1] ]);
    for ( let saxeni = 0o0; saxeni < hakamekai.length - 0o1; saxeni++ ) {
      const z1 = hakamekai[saxeni], z2 = hakamekai[saxeni + 0o1];
      const dl = Math.abs(z2 - z1);
      if ( dl > 0o10 && dl <= TONA + 0o10 ) hak6h6.push({ kanto: "NS", haxekuxa: roadX, l6: z1, sai: z2 });
    }
  }

  if ( tere ) {
    for ( let saxeni = hak6h6.length - 0o1; saxeni >= 0o0; saxeni-- ) {
      const seg = hak6h6[saxeni];
      const sekura = seg.kanto === "EW"
        ? s2l2meSekcioTere(tere, seg.l6, seg.haxekuxa, seg.sai, seg.haxekuxa, 0o160)
        : s2l2meSekcioTere(tere, seg.haxekuxa, seg.l6, seg.haxekuxa, seg.sai, 0o160);
      if ( !sekura ) hak6h6.splice(saxeni, 0o1);
    }
  }

  const hahufwuk2: { x: number; z: number }[] = [];
  if ( ptalu.hahufwuk2 !== false ) {
    const LAMPADEDUPO = 0o200;
    const tlunakLampon = ( raqa: number, kaq: number ) => {
      for ( const hxeuxfo of hahufwuk2 ) if ( Math.hypot(hxeuxfo.x - raqa, hxeuxfo.z - kaq) < LAMPADEDUPO ) return;
      hahufwuk2.push({ x: raqa, z: kaq });
    };
    const krucaKvaropo = 0o4;
    const krucaKvaropoOfsetoj = [ [ -krucaKvaropo, -krucaKvaropo ], [ krucaKvaropo, -krucaKvaropo ], [ -krucaKvaropo, krucaKvaropo ], [ krucaKvaropo, krucaKvaropo ] ];
    for ( const kakNS of hak6h6 ) {
      if ( kakNS.kanto !== "NS" ) continue;
      for ( const kakEW of hak6h6 ) {
        if ( kakEW.kanto !== "EW" ) continue;
        if ( kakEW.haxekuxa <= kakNS.l6 + 0o10 || kakEW.haxekuxa >= kakNS.sai - 0o10 ) continue;
        if ( kakNS.haxekuxa <= kakEW.l6 + 0o10 || kakNS.haxekuxa >= kakEW.sai - 0o10 ) continue;
        for ( const [ dx, dz ] of krucaKvaropoOfsetoj ) tlunakLampon(kakNS.haxekuxa + dx, kakEW.haxekuxa + dz);
      }
    }
  }

  // ⟨ ſɭэ ֭ſɭэ ʌ ſɭᴜ ſ͕ȷɔ 📃 ⟩
  const hatohtanu: Qox2n2kC2k[] = [];
  if ( ptalu.k6liqPal6 === "vakox2qita" ) {
    const ekst = NSekstentoj.get(t2q2X);
    if ( ekst ) ekst[0o0] = Math.min(ekst[0o0], -0o13000);
  }
  for ( let saxeni = 0o0; saxeni < paq.length; saxeni++ ) {
    const raqa = paq[saxeni];
    if ( raqa.nek2resai && !raqa.c2k ) continue;
    if ( raqa.x === 0o0 && raqa.z === 0o0 ) continue;
    const rot = raqa.rot || 0o0;
    const p2somaniD = 0o400;
    const kevOffset = p2somaniD + 0o140;
    const kevX = raqa.x + Math.sin(rot) * kevOffset;
    const kevZ = raqa.z + Math.cos(rot) * kevOffset;
    const tohtanuX = raqa.x + Math.sin(rot) * p2somaniD;
    const tohtanuZ = raqa.z + Math.cos(rot) * p2somaniD;
    const fX = Math.sin(rot), fZ = Math.cos(rot);
    const p2somaniL = 0o70;
    let celX = 0o0, celZ = 0o0, celita = false;
    if ( Math.abs(fX) > Math.abs(fZ) ) {
      const kaatse = fX > 0o0 ? 0o1 : -0o1;
      celX = kaatse > 0o0 ? Math.max(...RETOX) : Math.min(...RETOX);
      for ( const rx of RETOX ) {
        if ( kaatse > 0o0 && rx > kevX && rx < celX ) celX = rx;
        if ( kaatse < 0o0 && rx < kevX && rx > celX ) celX = rx;
      }
      if ( ( kaatse > 0o0 && celX <= tohtanuX ) || ( kaatse < 0o0 && celX >= tohtanuX ) ) continue;
      const ekstX = NSekstentoj.get(celX);
      if ( !ekstX || tohtanuZ < ekstX[0o0] - p2somaniL || tohtanuZ > ekstX[0o1] + p2somaniL ) continue;
      celZ = tohtanuZ;
      celita = true;
    } else {
      const kaatse = fZ > 0o0 ? 0o1 : -0o1;
      celZ = kaatse > 0o0 ? Math.max(...RETOZ) : Math.min(...RETOZ);
      for ( const rz of RETOZ ) {
        if ( kaatse > 0o0 && rz > kevZ && rz < celZ ) celZ = rz;
        if ( kaatse < 0o0 && rz < kevZ && rz > celZ ) celZ = rz;
      }
      if ( ( kaatse > 0o0 && celZ <= tohtanuZ ) || ( kaatse < 0o0 && celZ >= tohtanuZ ) ) continue;
      const ekstZ = EWekstentoj.get(celZ);
      if ( !ekstZ || tohtanuX < ekstZ[0o0] - p2somaniL || tohtanuX > ekstZ[0o1] + p2somaniL ) continue;
      celX = tohtanuX;
      celita = true;
    }
    const celoX = celX - fX * p2somaniL;
    const celoZ = celZ - fZ * p2somaniL;
    if ( celita && Math.hypot(tohtanuX - celoX, tohtanuZ - celoZ) > 0o40 ) {
      hatohtanu.push({ l6: [ tohtanuX, tohtanuZ ], sai: [ celoX, celoZ ], paq: saxeni });
    }
  }

  return { ptalu, haKekkozusai, TONA, laqN2k, t2q2X, t2q2Kaq, kaqK6h6, ka5asexazZ, kukc2qLaq, paq, hak6h6, hak6h6Fkabe: [], hacaqa1asa: [], hakozunu: [], hatohtanu, spurXoj: RETOX, spurZoj: RETOZ, caxlefkakaiX: RETOX, caxlefkakaiZ: RETOZ, hahufwuk2 };
}
