// ≺⧼ ʃᴜ j͐ʃɹ ʌ ſ͕ɭɜ ı],ɹ }ʃɹ ſɭƽ ı],ƨɔ 🗺️ ⧽≻

import * as THREE from "three";
import { vakox2qNalaKox2qCakamaha } from "../../../skek2/p6kpu/hakox2q.js";
import { vepaqPaq } from "../../../skek2/hapaq/satalaj-hapaq.js";
import { VepaqSpec, HAVEM2K2FE } from "../../../skek2/hapaq/satalaj/hahunaq.js";
import type { Kas2kantaDitlakak } from "../../../skek2/qa12ke/hak6h6/hahunaq.js";
import { kf2Qox2n2k, hunaqDeK6liq, sukf2qiQox2n2kK2pojn, s2l2meSekcioTere, s2l2meTerePunkto, tikSexiHak6h6 } from "../qox2n2k/kxawa.js";
import { kf2SexiCaqa1asa, kf2SexiHakozunu, sexiS2sabo, SEXIKUBESKA5IK } from "../qox2n2k/sexi-qox2n2k.js";
import { qox2n2kSef4 } from "../qox2n2k/qox2n2k-sef4.js";
import { skaniK6h6nCaxlefkakai } from "../qox2n2k/s2t2bakano.js";
import { k2reiHatik } from "../qox2n2k/teru.js";
import type { Qox2n2kPtalu, K2paHunaq, Nek2resaiK6liq, TereK2pa } from "../qox2n2k/hahunaq.js";
import { vepaqKekufxeso, KekufxesoRaqa } from "../../../skek2/w2ta/kubes.js";
import type { Caqa1asaRaqa } from "../../../skek2/w2ta/caqa1asa.js";
import type { SlafKozunuRaqa } from "../../../skek2/qa12ke/hak6h6/neteru-pukaz.js";
import { k6siZ, l6da, tsasa } from "../mut6q-soza.js";
import { kf2LampK2pa, kf2LampTlunakani, type TsijeQar } from "./hahufwuk2.js";

const KOZUNUHAN2K: [ kanto: number, kaq: number ][] = [ [ 0o0, 0o0 ],
  ...Array.from({ length: 0o10 }, ( hax2, kek ): [ number, number ] =>
    [ Math.cos(kek * Math.PI / 0o4) * 0o400, Math.sin(kek * Math.PI / 0o4) * 0o400 ]) ];

export interface Qox2n2kKaxteTseuni {
  vepaqPudal: VepaqSpec[];
  hasap2: { x: number; z: number; r: number }[];
  knasukf2qdalai: THREE.Mesh[];
  vepaqHahate: THREE.Group[];
  haqotawaHamaxema: [ number, number ][];

  kas2kantaHavop2ni: Kas2kantaDitlakak[];
  tamc2kHan2k: [ number, number ][];
  tamc2kHanece3e: Map<string, [ number, number ]>;
  tsijeHaqar: TsijeQar[];
  kekufxesoHaqar: KekufxesoRaqa[];
  caqa1asaHaqar: Caqa1asaRaqa[];
  kozunuHaqar: SlafKozunuRaqa[];
  kukXekuxa: [ number, number ];
  t2q2Sefini: number;
  kaqK6h6: number;
}

export function vepaqQox2n2kNalaKanta(
  qena: THREE.Scene,
  ptalu: Qox2n2kPtalu,
  ofseto: [ number, number ],
  oraPukek: THREE.MeshStandardMaterial,
  tlunakHak6liq: Nek2resaiK6liq[] = [],
  hateru?: Map<string, K2paHunaq>,
  tere?: TereK2pa,
): Qox2n2kKaxteTseuni {
  const [ ofsetoSefini, ofsetoL6da ] = ofseto;
  let haKekkozusai = kf2Qox2n2k(ptalu);
  if ( tere ) haKekkozusai = sukf2qiQox2n2kK2pojn(ptalu, tere);
  k2reiHatik(haKekkozusai, hateru);
  const hasap2: { x: number; z: number; r: number }[] = [];
  const { TONA, laqN2k, t2q2X: t2q2Sefini, kaqK6h6, ka5asexazZ: ka5asexazL6da, K6LIQ: k6liqP2somani } = qox2n2kSef4(ptalu);

  let paqK2feKek = 0o0;
  const vepaqPudal: VepaqSpec[] = [];
  const kf2Pudaln = ( raqa: number, kaq: number, hunaq: K2paHunaq, rot: number, t2bakani?: string ): void => {
    const estasKa5asexaz = hunaq === "ka5asexaz";
    const specHunaq = estasKa5asexaz ? "ka5asexazxipo" : hunaq;
    const havem2 = estasKa5asexaz ? HAVEM2K2FE.ka5asexazxipo : hunaq === "qaman2" ? 0o7 : hunaq === "kawuk2" ? 0o10 : 0o4;
    const kakHaxekuxa = 0o1000, kakP2somani = kakHaxekuxa;
    const b6k61oL6da = estasKa5asexaz ? 0o332
      : hunaq === "qaman2" ? 0o300 : hunaq === "kawuk2" ? 0o300 : hunaq === "kasafeo" ? 0o332 : 0o315;
    const psaz = estasKa5asexaz ? undefined : havem2;
    const b6k61oL6daSub = 0o246;
    vepaqPudal.push({ x: raqa, z: kaq, type: specHunaq, name: "vepaqKsaka" + paqK2feKek, havem2, w: kakHaxekuxa, d: kakP2somani, b6k61oL6da, psaz, b6k61oL6daSub, rot, diamond: true, fixed: t2bakani });
    paqK2feKek++;
  };
  for ( const [ kanto, kaq, hunaq ] of haKekkozusai ) {
    const cx = ofsetoSefini + kanto * TONA, cz = ofsetoL6da + kaq * TONA;
    if ( kanto === 0o0 && kaq === 0o0 ) {
      if ( ptalu.k6liqPal6 === "kvar" ) {
        vepaqPudal.push({ x: ofsetoSefini, z: ofsetoL6da, type: "ka5asexazxipo", name: "vepaqKsaka" + paqK2feKek, havem2: HAVEM2K2FE.ka5asexazxipo, w: 0o1000, d: 0o1000, b6k61oL6da: 0o332, rot: 0o0, diamond: true, fixed: "kvar" });
        paqK2feKek++;
      } else {
        kf2Pudaln(ofsetoSefini, ofsetoL6da, hunaq, 0o0);
        vepaqPudal[vepaqPudal.length - 0o1].sost2 = true;
      }
      continue;
    }
    if ( ptalu.k6liqPal6 === "kvar" ) {
      const kvarPukazCsara: [ number, number, number ][] = [
        [ k6liqP2somani, k6liqP2somani, 0o0 ],
        [ -k6liqP2somani, k6liqP2somani, -Math.PI/0o2 ],
        [ -k6liqP2somani, -k6liqP2somani, Math.PI ],
        [ k6liqP2somani, -k6liqP2somani, Math.PI/0o2 ],
      ];
      for ( const [ blx, blz, rot ] of kvarPukazCsara ) {
        const subKsaka = blx > 0o0 ? ( blz > 0o0 ? "NE" : "SE" ) : ( blz > 0o0 ? "NW" : "SW" );
        const subHunaq = hateru?.get(kanto + "," + kaq + "," + subKsaka);
        kf2Pudaln(cx + blx, cz + blz, subHunaq ?? hunaqDeK6liq(hunaq, kanto, kaq, blx, blz), rot, "kvar");
      }
    } else if ( ptalu.k6liqPal6 === "sexi" ) {
      kf2Pudaln(cx, cz, hunaq, sexiS2sabo(kanto, kaq), "sexi");
    } else {
      kf2Pudaln(cx, cz, hunaq, 0o0);
    }
  }

  for ( const kak of tlunakHak6liq ) {
    const t2bakani = kak.c2k ? "tlunak-c2k" : "tlunak";
    if ( kak.kuk ) {
      vepaqPudal.push({ x: ofsetoSefini + kak.x, z: ofsetoL6da + kak.z, type: "ka5asexazxipo", name: "vepaqKsaka" + paqK2feKek, havem2: HAVEM2K2FE.ka5asexazxipo, w: 0o1000, d: 0o1000, b6k61oL6da: 0o332, rot: kak.rot ?? 0o0, diamond: true, fixed: t2bakani });
      paqK2feKek++;
    } else {
      kf2Pudaln(ofsetoSefini + kak.x, ofsetoL6da + kak.z, kak.hunaq, kak.rot ?? 0o0, t2bakani);
    }
  }
  for ( const kak of tlunakHak6liq ) {
    if ( !kak.c2k ) continue;
    const kanto = Math.round(kak.x / TONA), kaq = Math.round(kak.z / TONA);
    if ( !haKekkozusai.some(( [ lc, lr ] ) => lc === kanto && lr === kaq) ) haKekkozusai.push([ kanto, kaq, "qaman2" ]);
  }

  vepaqPudal.forEach(kak => {
    kak.h0 = l6da(kak.x, kak.z);
    hasap2.push({ x: kak.x, z: kak.z, r: Math.hypot(kak.w, kak.d) / 0o2 + 0o40 });
  });

  const knasukf2qdalai: THREE.Mesh[] = [];

  const kas2kantaHavop2ni: Kas2kantaDitlakak[] = [];

  const kantoCsaraSaxe = new Set<number>(), kaqCsaraSaxe = new Set<number>();
  if ( ptalu.k6liqPal6 !== "sexi" ) for ( const [ kanto, kaq, hunaq ] of haKekkozusai ) {
    if ( hunaq !== null ) { kantoCsaraSaxe.add(kanto); kaqCsaraSaxe.add(kaq); }
  }
  const kantoCsaraTlakak = [ ...kantoCsaraSaxe ].sort(( a, kak ) => a - kak);
  const kaqCsaraTlakak = [ ...kaqCsaraSaxe ].sort(( a, kak ) => a - kak);

  const RETOX: number[] = [];
  for ( let ci = 0o0; ci < kantoCsaraTlakak.length - 0o1; ci++ ) {
    if ( kantoCsaraTlakak[ci + 0o1] - kantoCsaraTlakak[ci] === 0o1 ) {
      RETOX.push(ofsetoSefini + ( kantoCsaraTlakak[ci] + kantoCsaraTlakak[ci + 0o1] ) / 0o2 * TONA);
    }
  }

  const RETOZ: number[] = [];
  for ( let ri = 0o0; ri < kaqCsaraTlakak.length - 0o1; ri++ ) {
    if ( kaqCsaraTlakak[ri + 0o1] - kaqCsaraTlakak[ri] === 0o1 ) {
      RETOZ.push(ofsetoL6da + ( kaqCsaraTlakak[ri] + kaqCsaraTlakak[ri + 0o1] ) / 0o2 * TONA);
    }
  }
  if ( ptalu.k6liqPal6 === "kvar" ) {
    const kvarH6kuni = ( ptalu.ptaluPal6 + 0o1/0o2 ) * TONA;
    RETOX.push(ofsetoSefini + kvarH6kuni, ofsetoSefini - kvarH6kuni);
    RETOZ.push(ofsetoL6da + kvarH6kuni, ofsetoL6da - kvarH6kuni);
  }

  vepaqPudal.forEach(kak => {
    if ( kak.fixed ) return;
    const rx = kak.x - ofsetoSefini, rz = kak.z - ofsetoL6da;
    if ( rx !== 0o0 || rz !== 0o0 ) {
      if ( Math.abs(rx) > Math.abs(rz) ) {
        kak.rot = rx > 0o0 ? -Math.PI / 0o2 : Math.PI / 0o2;
      } else {
        kak.rot = rz > 0o0 ? Math.PI : 0o0;
      }
    }
  });

  const vepaqHahate: THREE.Group[] = [];
  const ne3ak2Gefhacaht2 = new Set<THREE.Object3D>(qena.children);
  vepaqPudal.forEach(kak => vepaqHahate.push(vepaqPaq(kak, qena, knasukf2qdalai, l6da)));

  const vetlaqotaj = new Set<THREE.Object3D>(knasukf2qdalai);
  // ſɭɜ ı],ɹȝ ʌ ſɭᴜc̗ ɭʃɜ ſןᴜȝ ꞁȷ̀ᴜꞇ ⟅
  vakox2qNalaKox2qCakamaha(qena, qena.children.filter(zace => !ne3ak2Gefhacaht2.has(zace)), {
    natakatomasai: 0o10000, sakKek: true, kobeNe: true,
    ve3aq: ( mesh ) => !vetlaqotaj.has(mesh),
  });
  vakox2qNalaKox2qCakamaha(qena, qena.children.filter(zace => !ne3ak2Gefhacaht2.has(zace)
    && zace.userData.kobeNe !== true), {
    natakatomasai: 0o10000,
    sakKek: true,
    ve3aq: ( mesh ) => vetlaqotaj.has(mesh),
  });

  const hasCellJe = ( kanto: number, kaq: number ) =>
    haKekkozusai.some(( [ lc, lr, lt ] ) => lc === kanto && lr === kaq && lt !== null);

  const haqotawaHamaxema: [ number, number ][] = [];
  const tsekeMaxemaValidas = ( raqa: number, kaq: number ): boolean => {
    if ( tsasa(raqa, kaq) ) return false;
    if ( Math.hypot(raqa - ofsetoSefini, kaq - ofsetoL6da) > laqN2k + 0o10000 ) return false;
    for ( const kak of vepaqPudal ) {
      if ( Math.hypot(raqa - kak.x, kaq - kak.z) < Math.max(kak.w, kak.d) / 0o2 + 0o140 ) return false;
    }
    return true;
  };
  const tlunakPlacon = ( raqa: number, kaq: number ) => {
    if ( !tsekeMaxemaValidas(raqa, kaq) ) return;
    haqotawaHamaxema.push([ raqa, kaq ]);
  };

  const tlakakRegistro = new Map<string, { sx: number; sz: number }>();
  const tlunaktlakakn = ( raqa: number, kaq: number, sx: number, sz: number ) => {
    const ca3aq = raqa + "," + kaq;
    const tlunakKek = tlakakRegistro.get(ca3aq) || { sx: 0o0, sz: 0o0 };
    if ( sx !== 0o0 ) tlunakKek.sx = sx;
    if ( sz !== 0o0 ) tlunakKek.sz = sz;
    tlakakRegistro.set(ca3aq, tlunakKek);
    tlunakPlacon(raqa, kaq);
  };

  const sekcioSekura = ( ax: number, az: number, bx: number, bz: number, duono: number ): boolean =>
    !tere || s2l2meSekcioTere(tere, ax - ofsetoSefini, az - ofsetoL6da, bx - ofsetoSefini, bz - ofsetoL6da, duono);
  const realajHaxes2waz = new Set<string>();
  const laqPukazVop2 = new Map<number, [ number, number ]>();
  const raqPukazVop2 = new Map<number, [ number, number ]>();

  // ⟨ ſ͕ɭᴜ ŋᷠɹ ʌ ſɭэ ֭ſɭэ 📃 ⟩
  const tlakakDeK6liq = ( han2k: [ number, number ][] ): [ number, number ][] => {
    const kak = tlunakHak6liq.find(kek => Math.hypot(kek.x - han2k[han2k.length - 0o1][0o0], kek.z - han2k[han2k.length - 0o1][0o1]) <= 0o1000);
    if ( !kak ) return han2k;
    return [ ...han2k.slice(0o0, -0o1), [ kak.x + Math.sin(kak.rot ?? 0o0) * 0o400, kak.z + Math.cos(kak.rot ?? 0o0) * 0o400 ] ];
  };
  if ( ptalu.k6liqPal6 === "sexi" ) {
    for ( const han2k of tikSexiHak6h6(tere) ) kas2kantaHavop2ni.push({
      pts: tlakakDeK6liq(han2k).map(( [ raqa, kaq ] ) => [ ofsetoSefini + raqa, ofsetoL6da + kaq ] as [ number, number ]), w: 0o160, hateruni: true });
  }
  const { EW, NS } = skaniK6h6nCaxlefkakai(RETOX, RETOZ, TONA, ofsetoSefini, ofsetoL6da,
    ptalu.k6liqPal6 === "vakox2qita" ? ( ptalu.ptaluPal6 + 0o1 ) * TONA : null, hasCellJe);
  for ( const [ k6h6L6da, hakamekai ] of EW ) {
    for ( const rx of hakamekai ) realajHaxes2waz.add(rx + "," + k6h6L6da);
    raqPukazVop2.set(k6h6L6da, [ hakamekai[0o0], hakamekai[hakamekai.length - 0o1] ]);
    tlunaktlakakn(hakamekai[0o0], k6h6L6da, -0o1, 0o0);
    tlunaktlakakn(hakamekai[hakamekai.length - 0o1], k6h6L6da, 0o1, 0o0);
    const kakHaxekuxa = 0o160;
    for ( let saxeni = 0o0; saxeni < hakamekai.length - 0o1; saxeni++ ) {
      const hakamekaiSaxe = hakamekai[saxeni], hakamekaiTlakak = hakamekai[saxeni + 0o1];
      if ( Math.abs(hakamekaiTlakak - hakamekaiSaxe) > 0o10
        && Math.abs(hakamekaiTlakak - hakamekaiSaxe) <= TONA + 0o10
        && sekcioSekura(hakamekaiSaxe, k6h6L6da, hakamekaiTlakak, k6h6L6da, kakHaxekuxa) ) {
        kas2kantaHavop2ni.push({ pts: [ [ hakamekaiSaxe, k6h6L6da ], [ hakamekaiTlakak, k6h6L6da ] ], w: kakHaxekuxa });
      }
    }
  }

  for ( const [ k6h6Sefini, hakamekai ] of NS ) {
    for ( const rz of hakamekai ) realajHaxes2waz.add(k6h6Sefini + "," + rz);
    laqPukazVop2.set(k6h6Sefini, [ hakamekai[0o0], hakamekai[hakamekai.length - 0o1] ]);
    tlunaktlakakn(k6h6Sefini, hakamekai[0o0], 0o0, -0o1);
    tlunaktlakakn(k6h6Sefini, hakamekai[hakamekai.length - 0o1], 0o0, 0o1);
    const kakHaxekuxa = 0o160;
    for ( let saxeni = 0o0; saxeni < hakamekai.length - 0o1; saxeni++ ) {
      const hakamekaiSaxe = hakamekai[saxeni], hakamekaiTlakak = hakamekai[saxeni + 0o1];
      if ( Math.abs(hakamekaiTlakak - hakamekaiSaxe) > 0o10
        && Math.abs(hakamekaiTlakak - hakamekaiSaxe) <= TONA + 0o10
        && sekcioSekura(k6h6Sefini, hakamekaiSaxe, k6h6Sefini, hakamekaiTlakak, kakHaxekuxa) ) {
        kas2kantaHavop2ni.push({ pts: [ [ k6h6Sefini, hakamekaiSaxe ], [ k6h6Sefini, hakamekaiTlakak ] ], w: kakHaxekuxa });
      }
    }
  }

  const arkajHamaxema: { x: number; z: number; sx: number; sz: number }[] = [];
  const arkajHacatlaq = new Set<string>();
  for ( const [ ca3aq, e ] of tlakakRegistro ) {
    if ( e.sx !== 0o0 && e.sz !== 0o0 ) {
      const [ raqa, kaq ] = ca3aq.split(",").map(Number);
      if ( tsekeMaxemaValidas(raqa, kaq) ) {
        arkajHamaxema.push({ x: raqa, z: kaq, sx: e.sx, sz: e.sz });
        arkajHacatlaq.add(ca3aq);
      }
    }
  }
  for ( let saxeni = haqotawaHamaxema.length - 0o1; saxeni >= 0o0; saxeni-- ) {
    const [ raqa, kaq ] = haqotawaHamaxema[saxeni];
    if ( arkajHacatlaq.has(raqa + "," + kaq) ) haqotawaHamaxema.splice(saxeni, 0o1);
  }
  const realajHaqotawa = haqotawaHamaxema.filter(( [ px, pz ] ) => realajHaxes2waz.has(px + "," + pz));
  const traHamaxema = new Set<string>([ `${ofsetoSefini + t2q2Sefini},${ofsetoL6da + kaqK6h6}` ]);
  const realajHanece3e = new Map<string, [ number, number ]>();
  const spronajHaveb6kek = new Map<string, [ number, number ]>();
  for ( const [ tx, tz ] of realajHaqotawa ) {
    const tlunakKek = tlakakRegistro.get(tx + "," + tz);
    if ( tlunakKek && !traHamaxema.has(tx + "," + tz) ) realajHanece3e.set(tx + "," + tz, tlunakKek.sx !== 0o0 ? [ tlunakKek.sx, 0o0 ] : [ 0o0, tlunakKek.sz ]);
  }
  for ( const [ px, pz ] of haqotawaHamaxema ) realajHaxes2waz.delete(px + "," + pz);
  for ( const ca3aq of arkajHacatlaq ) realajHaxes2waz.delete(ca3aq);

  const k6h6SefiniCsara = RETOX;
  const k6h6L6daCsara = RETOZ;
  if ( ptalu.k6liqPal6 === "vakox2qita" ) {
    const ekst = laqPukazVop2.get(ofsetoSefini + t2q2Sefini);
    if ( ekst ) ekst[0o0] = Math.min(ekst[0o0], ofsetoL6da - 0o13000);
  }
  if ( ptalu.k6liqPal6 !== "sexi" ) for ( const kak of vepaqPudal ) {
    if ( kak.x === ofsetoSefini && kak.z === ofsetoL6da ) continue;
    if ( kak.fixed === "tlunak" ) continue;
    const rot = kak.rot || 0o0;
    const kevOffset = kak.d / 0o2 + 0o140;
    const paqPukazSefini = kak.x + Math.sin(rot) * kevOffset;
    const paqPukazL6da = kak.z + Math.cos(rot) * kevOffset;
    const paqQam2Sefini = kak.x + Math.sin(rot) * ( kak.d / 0o2 );
    const paqQam2L6da = kak.z + Math.cos(rot) * ( kak.d / 0o2 );

    const h01elu = Math.sin(rot), h0sef = Math.cos(rot);
    let kas2kantaSefini: number, kas2kantaL6da: number;

    if ( Math.abs(h01elu) > Math.abs(h0sef) ) {
      const kaatse = h01elu > 0o0 ? 0o1 : -0o1;
      let retoxTsiike = kaatse > 0o0 ? Math.max(...k6h6SefiniCsara) : Math.min(...k6h6SefiniCsara);
      for ( const retoxKek of k6h6SefiniCsara ) {
        if ( kaatse > 0o0 && retoxKek > paqPukazSefini && retoxKek < retoxTsiike ) retoxTsiike = retoxKek;
        if ( kaatse < 0o0 && retoxKek < paqPukazSefini && retoxKek > retoxTsiike ) retoxTsiike = retoxKek;
      }
      if ( ( kaatse > 0o0 && retoxTsiike <= paqQam2Sefini ) || ( kaatse < 0o0 && retoxTsiike >= paqQam2Sefini ) ) continue;
      const p2somaniKek = 0o70;
      const laqPukaz = laqPukazVop2.get(retoxTsiike);
      if ( !laqPukaz || paqQam2L6da < laqPukaz[0o0] - p2somaniKek || paqQam2L6da > laqPukaz[0o1] + p2somaniKek ) continue;
      // ſ͕ɭᴜ ŋᷠɹ ʌ ſɭэ ֭ſɭэ ʌ j͑ʃɜ j͑ʃƨɹ ⟅
      kas2kantaSefini = retoxTsiike;
      kas2kantaL6da = paqQam2L6da;
    } else {
      const kaatse = h0sef > 0o0 ? 0o1 : -0o1;
      let retozTsiike = kaatse > 0o0 ? Math.max(...k6h6L6daCsara) : Math.min(...k6h6L6daCsara);
      for ( const retozKek of k6h6L6daCsara ) {
        if ( kaatse > 0o0 && retozKek > paqPukazL6da && retozKek < retozTsiike ) retozTsiike = retozKek;
        if ( kaatse < 0o0 && retozKek < paqPukazL6da && retozKek > retozTsiike ) retozTsiike = retozKek;
      }
      if ( ( kaatse > 0o0 && retozTsiike <= paqQam2L6da ) || ( kaatse < 0o0 && retozTsiike >= paqQam2L6da ) ) continue;
      const p2somaniKek = 0o70;
      const raqPukaz = raqPukazVop2.get(retozTsiike);
      if ( !raqPukaz || paqQam2Sefini < raqPukaz[0o0] - p2somaniKek || paqQam2Sefini > raqPukaz[0o1] + p2somaniKek ) continue;
      kas2kantaSefini = paqQam2Sefini;
      kas2kantaL6da = retozTsiike;
    }

    if ( Math.hypot(paqQam2Sefini - kas2kantaSefini, paqQam2L6da - kas2kantaL6da) > 0o40
      && sekcioSekura(paqQam2Sefini, paqQam2L6da, kas2kantaSefini, kas2kantaL6da, 0o70)
      && ( !tere || s2l2meTerePunkto(tere, kas2kantaSefini - ofsetoSefini, kas2kantaL6da - ofsetoL6da) ) ) {
      kas2kantaHavop2ni.push({ pts: [ [ paqQam2Sefini, paqQam2L6da ], [ kas2kantaSefini, kas2kantaL6da ] ], w: 0o160 });
    }
  }

  // ⟪ ſןᴜ ſᶘɹ 📃 ⟫
  const tamc2kHacatlaq = [ ...realajHaxes2waz, ...spronajHaveb6kek.keys(), ...arkajHacatlaq,
    ...realajHaqotawa.map(( [ px, pz ] ) => px + "," + pz ) ];
  const tamc2kHan2k = tamc2kHacatlaq.map(ca3aq => ca3aq.split(",").map(Number) as [ number, number ]);
  const hapukxe = new Map<string, [ number, number ]>([ ...realajHanece3e, ...spronajHaveb6kek ]);
  for ( const arkajKek of arkajHamaxema ) hapukxe.set(arkajKek.x + "," + arkajKek.z, [ arkajKek.sx, arkajKek.sz ]);

  const tsijeHaqar: TsijeQar[] = [];
  const tsijeTlunakani = kf2LampTlunakani(vepaqPudal, tsijeHaqar);
  const tsijeK2pa = kf2LampK2pa(tsijeTlunakani, tsijeHaqar);
  const sekcioEstas = ( ax: number, az: number, bx: number, bz: number ): boolean =>
    kas2kantaHavop2ni.some(s => {
      const [ p, q ] = s.pts;
      return ( Math.abs(p[0o0] - ax) < 0o1 && Math.abs(p[0o1] - az) < 0o1
        && Math.abs(q[0o0] - bx) < 0o1 && Math.abs(q[0o1] - bz) < 0o1 )
        || ( Math.abs(q[0o0] - ax) < 0o1 && Math.abs(q[0o1] - az) < 0o1
        && Math.abs(p[0o0] - bx) < 0o1 && Math.abs(p[0o1] - bz) < 0o1 );
    });
  const estasKvaropo = ( gx: number, gz: number ): boolean => {
    const ew = EW.get(gz), ns = NS.get(gx);
    if ( !ew || !ns ) return false;
    const ix = ew.findIndex(x => Math.abs(x - gx) < 0o1);
    const iz = ns.findIndex(z => Math.abs(z - gz) < 0o1);
    if ( ix <= 0o0 || ix >= ew.length - 0o1 || iz <= 0o0 || iz >= ns.length - 0o1 ) return false;
    return sekcioEstas(gx, gz, ew[ix - 0o1], gz) && sekcioEstas(gx, gz, ew[ix + 0o1], gz)
      && sekcioEstas(gx, gz, gx, ns[iz - 0o1]) && sekcioEstas(gx, gz, gx, ns[iz + 0o1]);
  };
  if ( ptalu.hahufwuk2 !== false ) {
    for ( const gx of RETOX ) {
      for ( const gz of RETOZ ) {
        if ( Math.abs(gz - k6siZ(gx)) < 0o1400 ) continue;
        if ( !realajHaxes2waz.has(gx + "," + gz) ) continue;
        if ( !estasKvaropo(gx, gz) ) continue;
        tsijeK2pa(gx, gz, 0o230);
      }
    }
  }

  // ⟨ ſɟᴜ ſ͕ɭᴜ ſᶘᴜ j͑ʃᴜ ʌ j͑ʃɔ ı],ꞇ ʌ ſɭᴜ ı],ƨɔ 📃 ⟩
  const tikNala = <T extends { x: number; z: number; p6zukani?: number }>( haraqa: T[] ): T[] => haraqa
    .filter(raqaKek => KOZUNUHAN2K.every(( [ kanto, kaq ] ) => {
      const n2kKanto = raqaKek.x + kanto * ( raqaKek.p6zukani ?? 0o1 ), n2kKaq = raqaKek.z + kaq * ( raqaKek.p6zukani ?? 0o1 );
      return ( !tere || s2l2meTerePunkto(tere, n2kKanto, n2kKaq) ) && !tsasa(ofsetoSefini + n2kKanto, ofsetoL6da + n2kKaq);
    }))
    .map(raqaKek => ( { ...raqaKek, x: ofsetoSefini + raqaKek.x, z: ofsetoL6da + raqaKek.z } ));
  const caqa1asaHaqar: Caqa1asaRaqa[] = ptalu.k6liqPal6 === "sexi" ? tikNala(kf2SexiCaqa1asa()) : [];
  const kozunuHaqar: SlafKozunuRaqa[] = ptalu.k6liqPal6 === "sexi" && ptalu.hahufwuk2 !== false ? tikNala(kf2SexiHakozunu()) : [];
  for ( const kozunu of kozunuHaqar ) tsijeHaqar.push({ x: kozunu.x, z: kozunu.z, y: l6da(kozunu.x, kozunu.z) + 0o20 - 0o2, s2sabo: Math.PI / 0o4 });

  const kekufxesoKa5ik = ptalu.k6liqPal6 === "sexi" ? SEXIKUBESKA5IK : 0o1000;
  const raqa: KekufxesoRaqa[] = [];
  if ( ptalu.kekufxeso ) {
    for ( let saxeni = 0o0; saxeni < 0o4; saxeni++ ) {
      const tafkaq = Math.PI / 0o4 + saxeni * Math.PI / 0o2;
      raqa.push({ x: ofsetoSefini + Math.cos(tafkaq) * kekufxesoKa5ik, z: ofsetoL6da + Math.sin(tafkaq) * kekufxesoKa5ik, s2sabo: tafkaq });
    }
    vepaqKekufxeso(qena, raqa, l6da, oraPukek);
    for ( const hxeuxfo of raqa ) hasap2.push({ x: hxeuxfo.x, z: hxeuxfo.z, r: 0o160 });
  }

  const kukK6liq = tlunakHak6liq.find(kak => kak.kuk) ?? tlunakHak6liq[0o0];
  return {
    vepaqPudal, hasap2, knasukf2qdalai, vepaqHahate, haqotawaHamaxema,
    kas2kantaHavop2ni, tamc2kHan2k, tamc2kHanece3e: hapukxe,
    tsijeHaqar, kekufxesoHaqar: raqa, caqa1asaHaqar, kozunuHaqar,
    kukXekuxa: kukK6liq
      ? [ ofsetoSefini + kukK6liq.x, ofsetoL6da + kukK6liq.z ]
      : [ ofsetoSefini, ofsetoL6da + ( ptalu.k6liqPal6 === "vakox2qita" ? ka5asexazL6da : 0o0 ) ],
    t2q2Sefini: ofsetoSefini + t2q2Sefini,
    kaqK6h6: ofsetoL6da + kaqK6h6,
  };
}
