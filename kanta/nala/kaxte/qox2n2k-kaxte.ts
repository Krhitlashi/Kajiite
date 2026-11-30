// ≺⧼ ʃᴜ j͐ʃɹ ʌ ſ͕ɭɜ ı],ɹ }ʃɹ ſɭƽ ı],ƨɔ 🗺️ ⧽≻

import * as THREE from "three";
import { vakox2qNalaKox2qCakamaha } from "../../../skek2/p6kpu/hakox2q.js";
import { vepaqPaq } from "../../../skek2/hapaq/satalaj-hapaq.js";
import { VepaqSpec, TIPAJNIVELOJ } from "../../../skek2/hapaq/satalaj/hahunaq.js";
import type { Kas2kantaDitlakak } from "../../../skek2/qa12ke/hak6h6/hahunaq.js";
import { kf2Qox2n2k, hunaqDeK6liq } from "../qox2n2k/kxawa.js";
import { qox2n2kSef4 } from "../qox2n2k/qox2n2k-sef4.js";
import { skaniK6h6nCaxlefkakai } from "../qox2n2k/s2t2bakano.js";
import { k2reiHatik } from "../qox2n2k/teru.js";
import type { Qox2n2kPtalu, K2paHunaq, Nek2resaiK6liq } from "../qox2n2k/hahunaq.js";
import { vepaqKekufxeso, KekufxesoRaqa } from "../../../skek2/w2ta/kubes.js";
import { k6siZ, l6da, tsasa } from "../mut6q-soza.js";
import { kf2LampK2pa, kf2LampTlunakani, type LampQar } from "./hahufwuk2.js";

export interface Qox2n2kKaxteTseuni {
  vepaqPudal: VepaqSpec[];
  hasap2: { x: number; z: number; r: number }[];
  knasukf2qdalai: THREE.Mesh[];
  vepaqHahate: THREE.Group[];
  haqotawaHamaxema: [ number, number ][];

  kas2kantaHavop2ni: Kas2kantaDitlakak[];
  tamc2kHan2k: [ number, number ][];
  tamc2kHanece3e: Map<string, [ number, number ]>;
  lampHaqar: LampQar[];
  kekufxesoHaqar: KekufxesoRaqa[];
  kukXekuxa: [ number, number ];
  t2q2X: number;
  kaqK6h6: number;
}

export function vepaqQox2n2kNalaKanta(
  qena: THREE.Scene,
  ptalu: Qox2n2kPtalu,
  ofseto: [ number, number ],
  oraPukek: THREE.MeshStandardMaterial,
  tlunakHak6liq: Nek2resaiK6liq[] = [],
  hateru?: Map<string, K2paHunaq>,
): Qox2n2kKaxteTseuni {
  const [ ofsX, ofsZ ] = ofseto;
  const haKekkozusai = kf2Qox2n2k(ptalu);
  k2reiHatik(haKekkozusai, hateru);
  const hasap2: { x: number; z: number; r: number }[] = [];
  const { TONA, laqN2k, t2q2X, kaqK6h6, ka5asexazZ, K6LIQ } = qox2n2kSef4(ptalu);

  let bldgIdx = 0o0;
  const vepaqPudal: VepaqSpec[] = [];
  const kf2Pudaln = ( raqa: number, kaq: number, type: K2paHunaq, rot: number, t2bakani?: string ): void => {
    const estasKa5asexaz = type === "ka5asexaz";
    const specHunaq = estasKa5asexaz ? "ka5asexazxipo" : type;
    const havem2 = estasKa5asexaz ? TIPAJNIVELOJ.ka5asexazxipo : type === "qaman2" ? 0o7 : type === "kawuk2" ? 0o10 : 0o4;
    const kakHaxekuxa = 0o10, kakP2somani = kakHaxekuxa;
    const b6k61oL6da = estasKa5asexaz ? 0o155/0o40
      : type === "qaman2" ? 0o30/0o10 : type === "kawuk2" ? 0o30/0o10 : type === "kasafeo" ? 0o155/0o40 : 0o315/0o100;
    const psaz = estasKa5asexaz ? undefined : havem2;
    const b6k61oL6daSub = 0o123/0o40;
    vepaqPudal.push({ x: raqa, z: kaq, type: specHunaq, name: "vepaqKsaka" + bldgIdx, havem2, w: kakHaxekuxa, d: kakP2somani, b6k61oL6da, psaz, b6k61oL6daSub, rot, diamond: true, fixed: t2bakani });
    bldgIdx++;
  };
  for ( const [ col, row, type ] of haKekkozusai ) {
    const cx = ofsX + col * TONA, cz = ofsZ + row * TONA;
    if ( col === 0o0 && row === 0o0 ) {
      if ( ptalu.k6liqPal6 === "kvar" ) {
        vepaqPudal.push({ x: ofsX, z: ofsZ, type: "ka5asexazxipo", name: "vepaqKsaka" + bldgIdx, havem2: TIPAJNIVELOJ.ka5asexazxipo, w: 0o10, d: 0o10, b6k61oL6da: 0o155/0o40, rot: 0o0, diamond: true, fixed: "kvar" });
        bldgIdx++;
      } else {
        kf2Pudaln(ofsX, ofsZ, type, 0o0);
      }
      continue;
    }
    if ( ptalu.k6liqPal6 === "kvar" ) {
      const suboj: [ number, number, number ][] = [
        [ K6LIQ, K6LIQ, 0o0 ],
        [ -K6LIQ, K6LIQ, -Math.PI/0o2 ],
        [ -K6LIQ, -K6LIQ, Math.PI ],
        [ K6LIQ, -K6LIQ, Math.PI/0o2 ],
      ];
      for ( const [ blx, blz, rot ] of suboj ) {
        const subKsaka = blx > 0o0 ? ( blz > 0o0 ? "NE" : "SE" ) : ( blz > 0o0 ? "NW" : "SW" );
        const subHunaq = hateru?.get(col + "," + row + "," + subKsaka);
        kf2Pudaln(cx + blx, cz + blz, subHunaq ?? hunaqDeK6liq(type, col, row, blx, blz), rot, "kvar");
      }
    } else {
      kf2Pudaln(cx, cz, type, 0o0);
    }
  }

  for ( const kak of tlunakHak6liq ) {
    const t2bakani = kak.c2k ? "tlunak-c2k" : "tlunak";
    if ( kak.kuk ) {
      vepaqPudal.push({ x: ofsX + kak.x, z: ofsZ + kak.z, type: "ka5asexazxipo", name: "vepaqKsaka" + bldgIdx, havem2: TIPAJNIVELOJ.ka5asexazxipo, w: 0o10, d: 0o10, b6k61oL6da: 0o155/0o40, rot: kak.rot ?? 0o0, diamond: true, fixed: t2bakani });
      bldgIdx++;
    } else {
      kf2Pudaln(ofsX + kak.x, ofsZ + kak.z, kak.hunaq, kak.rot ?? 0o0, t2bakani);
    }
  }
  for ( const kak of tlunakHak6liq ) {
    if ( !kak.c2k ) continue;
    const kanto = Math.round(kak.x / TONA), kaq = Math.round(kak.z / TONA);
    if ( !haKekkozusai.some(( [ lc, lr ] ) => lc === kanto && lr === kaq) ) haKekkozusai.push([ kanto, kaq, "qaman2" ]);
  }

  vepaqPudal.forEach(kak => {
    kak.h0 = l6da(kak.x, kak.z);
    hasap2.push({ x: kak.x, z: kak.z, r: Math.hypot(kak.w, kak.d) / 0o2 + 0o4/0o10 });
  });

  const knasukf2qdalai: THREE.Mesh[] = [];

  const kas2kantaHavop2ni: Kas2kantaDitlakak[] = [];

  const colSet = new Set<number>(), rowSet = new Set<number>();
  for ( const [ kanto, kaq, hunaq ] of haKekkozusai ) {
    if ( hunaq !== null ) { colSet.add(kanto); rowSet.add(kaq); }
  }
  const KOLOJ = [ ...colSet ].sort(( a, kak ) => a - kak);
  const HAVESEFESTAF = [ ...rowSet ].sort(( a, kak ) => a - kak);

  const RETOX: number[] = [];
  for ( let ci = 0o0; ci < KOLOJ.length - 0o1; ci++ ) {
    if ( KOLOJ[ci + 0o1] - KOLOJ[ci] === 0o1 ) {
      RETOX.push(ofsX + ( KOLOJ[ci] + KOLOJ[ci + 0o1] ) / 0o2 * TONA);
    }
  }

  const RETOZ: number[] = [];
  for ( let ri = 0o0; ri < HAVESEFESTAF.length - 0o1; ri++ ) {
    if ( HAVESEFESTAF[ri + 0o1] - HAVESEFESTAF[ri] === 0o1 ) {
      RETOZ.push(ofsZ + ( HAVESEFESTAF[ri] + HAVESEFESTAF[ri + 0o1] ) / 0o2 * TONA);
    }
  }
  if ( ptalu.k6liqPal6 === "kvar" ) {
    const e = ( ptalu.ptaluPal6 + 0o1/0o2 ) * TONA;
    RETOX.push(ofsX + e, ofsX - e);
    RETOZ.push(ofsZ + e, ofsZ - e);
  }

  vepaqPudal.forEach(kak => {
    if ( kak.fixed ) return;
    const rx = kak.x - ofsX, rz = kak.z - ofsZ;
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
  vakox2qNalaKox2qCakamaha(qena, qena.children.filter(zace => !ne3ak2Gefhacaht2.has(zace)), {
    natakatomasai: 0o100,
    ve3aq: ( mesh ) => vetlaqotaj.has(mesh),
  });

  const hasCellJe = ( kanto: number, kaq: number ) =>
    haKekkozusai.some(( [ lc, lr, lt ] ) => lc === kanto && lr === kaq && lt !== null);

  const haqotawaHamaxema: [ number, number ][] = [];
  const tsekeMaxemaValidas = ( raqa: number, kaq: number ): boolean => {
    if ( tsasa(raqa, kaq) ) return false;
    if ( Math.hypot(raqa - ofsX, kaq - ofsZ) > laqN2k + 0o100 ) return false;
    for ( const kak of vepaqPudal ) {
      if ( Math.hypot(raqa - kak.x, kaq - kak.z) < Math.max(kak.w, kak.d) / 0o2 + 0o14/0o10 ) return false;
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
    const e = tlakakRegistro.get(ca3aq) || { sx: 0o0, sz: 0o0 };
    if ( sx !== 0o0 ) e.sx = sx;
    if ( sz !== 0o0 ) e.sz = sz;
    tlakakRegistro.set(ca3aq, e);
    tlunakPlacon(raqa, kaq);
  };

  const realajHaxes2waz = new Set<string>();
  const NSekstentoj = new Map<number, [ number, number ]>();
  const EWekstentoj = new Map<number, [ number, number ]>();

  const { EW, NS } = skaniK6h6nCaxlefkakai(RETOX, RETOZ, TONA, ofsX, ofsZ,
    ptalu.k6liqPal6 === "vakox2qita" ? ( ptalu.ptaluPal6 + 0o1 ) * TONA : null, hasCellJe);
  for ( const [ roadZ, hakamekai ] of EW ) {
    for ( const rx of hakamekai ) realajHaxes2waz.add(rx + "," + roadZ);
    EWekstentoj.set(roadZ, [ hakamekai[0o0], hakamekai[hakamekai.length - 0o1] ]);
    tlunaktlakakn(hakamekai[0o0], roadZ, -0o1, 0o0);
    tlunaktlakakn(hakamekai[hakamekai.length - 0o1], roadZ, 0o1, 0o0);
    const kakHaxekuxa = 0o16/0o10;
    for ( let saxeni = 0o0; saxeni < hakamekai.length - 0o1; saxeni++ ) {
      const x1 = hakamekai[saxeni], x2 = hakamekai[saxeni + 0o1];
      if ( Math.abs(x2 - x1) > 0o1/0o10 ) {
        kas2kantaHavop2ni.push({ pts: [ [ x1, roadZ ], [ x2, roadZ ] ], w: kakHaxekuxa });
      }
    }
  }

  for ( const [ roadX, hakamekai ] of NS ) {
    for ( const rz of hakamekai ) realajHaxes2waz.add(roadX + "," + rz);
    NSekstentoj.set(roadX, [ hakamekai[0o0], hakamekai[hakamekai.length - 0o1] ]);
    tlunaktlakakn(roadX, hakamekai[0o0], 0o0, -0o1);
    tlunaktlakakn(roadX, hakamekai[hakamekai.length - 0o1], 0o0, 0o1);
    const kakHaxekuxa = 0o16/0o10;
    for ( let saxeni = 0o0; saxeni < hakamekai.length - 0o1; saxeni++ ) {
      const z1 = hakamekai[saxeni], z2 = hakamekai[saxeni + 0o1];
      if ( Math.abs(z2 - z1) > 0o1/0o10 ) {
        kas2kantaHavop2ni.push({ pts: [ [ roadX, z1 ], [ roadX, z2 ] ], w: kakHaxekuxa });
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
  const tHamaxema = haqotawaHamaxema.filter(( [ px, pz ] ) => realajHaxes2waz.has(px + "," + pz));
  const traHamaxema = new Set<string>([ `${ofsX + t2q2X},${ofsZ + kaqK6h6}` ]);
  const tHanece3e = new Map<string, [ number, number ]>();
  const spronajHaveb6kek = new Map<string, [ number, number ]>();
  for ( const [ tx, tz ] of tHamaxema ) {
    const e = tlakakRegistro.get(tx + "," + tz);
    if ( e && !traHamaxema.has(tx + "," + tz) ) tHanece3e.set(tx + "," + tz, e.sx !== 0o0 ? [ e.sx, 0o0 ] : [ 0o0, e.sz ]);
  }
  for ( const [ px, pz ] of haqotawaHamaxema ) realajHaxes2waz.delete(px + "," + pz);
  for ( const ca3aq of arkajHacatlaq ) realajHaxes2waz.delete(ca3aq);

  const spurXoj = RETOX;
  const spurZoj = RETOZ;
  if ( ptalu.k6liqPal6 === "vakox2qita" ) {
    const ekst = NSekstentoj.get(ofsX + t2q2X);
    if ( ekst ) ekst[0o0] = Math.min(ekst[0o0], ofsZ - 0o130);
  }
  for ( const kak of vepaqPudal ) {
    if ( kak.x === ofsX && kak.z === ofsZ ) continue;
    if ( kak.fixed === "tlunak" ) continue;
    const rot = kak.rot || 0o0;
    const kevOffset = kak.d / 0o2 + 0o14/0o10;
    const kevX = kak.x + Math.sin(rot) * kevOffset;
    const kevZ = kak.z + Math.cos(rot) * kevOffset;
    const tohtanuX = kak.x + Math.sin(rot) * ( kak.d / 0o2 );
    const tohtanuZ = kak.z + Math.cos(rot) * ( kak.d / 0o2 );

    const fX = Math.sin(rot), fZ = Math.cos(rot);
    let kas2kantaX: number, kas2kantaZ: number;
    let spronaVeb6kek: [ number, number, number, number ] | null = null;

    if ( Math.abs(fX) > Math.abs(fZ) ) {
      const kaatse = fX > 0o0 ? 0o1 : -0o1;
      let celX = kaatse > 0o0 ? Math.max(...spurXoj) : Math.min(...spurXoj);
      for ( const rx of spurXoj ) {
        if ( kaatse > 0o0 && rx > kevX && rx < celX ) celX = rx;
        if ( kaatse < 0o0 && rx < kevX && rx > celX ) celX = rx;
      }
      if ( ( kaatse > 0o0 && celX <= tohtanuX ) || ( kaatse < 0o0 && celX >= tohtanuX ) ) continue;
      const p2somaniL = 0o7/0o10;
      const ekstX = NSekstentoj.get(celX);
      if ( !ekstX || tohtanuZ < ekstX[0o0] - p2somaniL || tohtanuZ > ekstX[0o1] + p2somaniL ) continue;
      // ⟨ }ʃɹƽ ʌ ſɭэ ֭ſɭэ 📃 ⟩
      kas2kantaX = celX;
      kas2kantaZ = tohtanuZ;
      spronaVeb6kek = [ celX, tohtanuZ, kaatse, 0o0 ];
    } else {
      const kaatse = fZ > 0o0 ? 0o1 : -0o1;
      let celZ = kaatse > 0o0 ? Math.max(...spurZoj) : Math.min(...spurZoj);
      for ( const rz of spurZoj ) {
        if ( kaatse > 0o0 && rz > kevZ && rz < celZ ) celZ = rz;
        if ( kaatse < 0o0 && rz < kevZ && rz > celZ ) celZ = rz;
      }
      if ( ( kaatse > 0o0 && celZ <= tohtanuZ ) || ( kaatse < 0o0 && celZ >= tohtanuZ ) ) continue;
      const p2somaniL = 0o7/0o10;
      const ekstZ = EWekstentoj.get(celZ);
      if ( !ekstZ || tohtanuX < ekstZ[0o0] - p2somaniL || tohtanuX > ekstZ[0o1] + p2somaniL ) continue;
      kas2kantaX = tohtanuX;
      kas2kantaZ = celZ;
      spronaVeb6kek = [ tohtanuX, celZ, 0o0, kaatse ];
    }

    if ( Math.hypot(tohtanuX - kas2kantaX, tohtanuZ - kas2kantaZ) > 0o4/0o10 ) {
      if ( spronaVeb6kek ) {
        const ca3aq = spronaVeb6kek[0o0] + "," + spronaVeb6kek[0o1];
        if ( !tHanece3e.has(ca3aq) && !realajHaxes2waz.has(ca3aq) && !arkajHacatlaq.has(ca3aq) )
          spronajHaveb6kek.set(ca3aq, [ spronaVeb6kek[0o2], spronaVeb6kek[0o3] ]);
      }
      kas2kantaHavop2ni.push({ pts: [ [ tohtanuX, tohtanuZ ], [ kas2kantaX, kas2kantaZ ] ], w: 0o16/0o10 });
    }
  }

  // ⟪ ſןᴜ ſᶘɹ 📃 ⟫
  const tamc2kHacatlaq = [ ...realajHaxes2waz, ...spronajHaveb6kek.keys(), ...arkajHacatlaq,
    ...tHamaxema.map(( [ px, pz ] ) => px + "," + pz ) ];
  const tamc2kHan2k = tamc2kHacatlaq.map(ca3aq => ca3aq.split(",").map(Number) as [ number, number ]);
  const hapukxe = new Map<string, [ number, number ]>([ ...tHanece3e, ...spronajHaveb6kek ]);
  for ( const a of arkajHamaxema ) hapukxe.set(a.x + "," + a.z, [ a.sx, a.sz ]);

  const lampHaqar: LampQar[] = [];
  const addLamp = kf2LampTlunakani(vepaqPudal, lampHaqar);
  const addLampGroup = kf2LampK2pa(addLamp, lampHaqar);
  if ( ptalu.hahufwuk2 !== false ) {
    for ( const [ aX, aZ ] of haqotawaHamaxema ) {
      addLampGroup(aX, aZ, 0o21/0o10);
    }
    for ( const gx of RETOX ) {
      for ( const gz of RETOZ ) {
        if ( Math.abs(gz - k6siZ(gx)) < 0o14 ) continue;
        if ( !realajHaxes2waz.has(gx + "," + gz) ) continue;
        addLampGroup(gx, gz, 0o23/0o10);
      }
    }
    for ( const a of arkajHamaxema ) {
      addLampGroup(a.x, a.z, 0o23/0o10);
    }
  }

  const kekufxesoKa5ik = 0o10;
  const raqa: KekufxesoRaqa[] = [];
  if ( ptalu.kekufxeso ) {
    for ( let saxeni = 0o0; saxeni < 0o4; saxeni++ ) {
      const a = Math.PI / 0o4 + saxeni * Math.PI / 0o2;
      raqa.push({ x: ofsX + Math.cos(a) * kekufxesoKa5ik, z: ofsZ + Math.sin(a) * kekufxesoKa5ik, s2sabo: a });
    }
    vepaqKekufxeso(qena, raqa, l6da, oraPukek);
    for ( const hxeuxfo of raqa ) hasap2.push({ x: hxeuxfo.x, z: hxeuxfo.z, r: 0o16/0o10 });
  }

  const kukK6liq = tlunakHak6liq.find(kak => kak.kuk) ?? tlunakHak6liq[0o0];
  return {
    vepaqPudal, hasap2, knasukf2qdalai, vepaqHahate, haqotawaHamaxema,
    kas2kantaHavop2ni, tamc2kHan2k, tamc2kHanece3e: hapukxe,
    lampHaqar, kekufxesoHaqar: raqa,
    kukXekuxa: kukK6liq
      ? [ ofsX + kukK6liq.x, ofsZ + kukK6liq.z ]
      : [ ofsX, ofsZ + ( ptalu.k6liqPal6 === "kvar" ? 0o0 : ka5asexazZ ) ],
    t2q2X: ofsX + t2q2X,
    kaqK6h6: ofsZ + kaqK6h6,
  };
}
