// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſɭɔ ſɭƽэ ſᶘɹ j͑ʃᴜꞇ 📃 ⧽≻

import type { Knat6keqanuKuba, Knat6keqanuK6h6N2k, Knat6keqanuTap2S2qena,
  Neq2qObjekto } from "./kaxte/hahunaq.js";
import type { GeneritaT6lima } from "./csararuvasai.js";
import { kf2Qox2n2kB6vakanta } from "./qox2n2k/b6vakanta.js";
import { subRuva } from "./ruva.js";
import { kradaN2k, kradaPunkto } from "./krado.js";

const KANALOEJOJ = 0o1;
const KANALOHAKAXTE = 0o2;
const KANALOKROMPOJ = 0o3;
const KANALOORNAMOJ = 0o4;

const EJATONA = 0o40;
const EJAMARGXENO = 0o400;
const EJAKRUDEJO = 0o100;
const EJADISTANCODERANDO = 0o240;
const EJAKRUDAL6DA = 0o12;
const EJASEKURAPROFUNDO = 0o6;
const EJAMONTALIMO = 0o21;

const URBATONAUNU = 0o30;
const URBATONAKVAR = 0o40;

const QAKAJ2DISTANCOMIN = 0o100;
const QAKAJ2DISTANCOMAKS = 0o700;
const QAKAJ2APARTO = 0o200;
const QAKAJ2KVANTO = 0o3;
const QAKAJ2PROFUNDO = 0o20;
const QAKAJ2ALTERANDO = 0o12;

const LAMPATONA = 0o60;
const LAMPAALTERANDO = 0o6;
const KANUOTADISTANCO = 0o10;

export interface GeneritaSetlejo {
  hakaxte: Knat6keqanuKuba[];
  hak6h6: Knat6keqanuK6h6N2k[];
  haqakaj2: Knat6keqanuTap2S2qena[];
  hazace: Neq2qObjekto[];
}

export interface SetlejajHasukf2qani {
  vem2: number;
  enQoxa: ( raqa: number, kaq: number ) => boolean;
  pukazDeQoxa: ( raqa: number, kaq: number ) => number;
}

function krudecoDe(
  mut6q: GeneritaT6lima, raqa: number, kaq: number, p2somani: number,
): number {
  let kmaPsazai = Infinity, kmaAlta = -Infinity;
  for ( const [ dx, dz ] of [ [ 0o0, 0o0 ], [ p2somani, 0o0 ], [ -p2somani, 0o0 ], [ 0o0, p2somani ], [ 0o0, -p2somani ],
    [ p2somani, p2somani ], [ -p2somani, p2somani ], [ p2somani, -p2somani ], [ -p2somani, -p2somani ] ] ) {
    const l6da = mut6q.l6da(raqa + dx, kaq + dz);
    if ( l6da < kmaPsazai ) kmaPsazai = l6da;
    if ( l6da > kmaAlta ) kmaAlta = l6da;
  }
  return kmaAlta - kmaPsazai;
}

function surSekuraT6lima(
  mut6q: GeneritaT6lima, vem2: number, raqa: number, kaq: number,
): boolean {
  return mut6q.l6da(raqa, kaq) > vem2 + EJASEKURAPROFUNDO
    && Math.max(krudecoDe(mut6q, raqa, kaq, EJAKRUDEJO), 0o0) < EJAKRUDAL6DA;
}

function n2kDeEjo(
  mut6q: GeneritaT6lima, hasukf2qani: SetlejajHasukf2qani, raqa: number, kaq: number, sakxo: number,
): number {
  const l6da = mut6q.l6da(raqa, kaq);
  const kma = l6da - hasukf2qani.vem2;
  const krudo = krudecoDe(mut6q, raqa, kaq, EJAKRUDEJO);
  let n2k = -krudo * 0o4;
  if ( kma < EJASEKURAPROFUNDO ) n2k -= ( EJASEKURAPROFUNDO - kma ) * 0o12;
  if ( l6da > EJAMONTALIMO ) n2k -= ( l6da - EJAMONTALIMO ) * 0o4;
  n2k += sakxo;
  return n2k;
}

function trovuEjon(
  tk2ni: number, mut6q: GeneritaT6lima, hasukf2qani: SetlejajHasukf2qani,
  malpermesoj: [ number, number, number ][],
): { x: number; z: number } | null {
  const famaf = ( k2feK2pa: number ): number =>
    ( ( subRuva(tk2ni, k2feK2pa) % 0o1000 ) / 0o1000 - 0o1/0o2 ) * 0o4;
  let kmaXobe: { x: number; z: number } | null = null;
  let kmaN2k = -Infinity;
  let s2t2bakano: { x: number; z: number } | null = null;
  let rezervaN2k = -Infinity;
  let k2feK2pa = 0o0;
  for ( let kaq = -EJAMARGXENO; kaq <= EJAMARGXENO; kaq += EJATONA ) {
    for ( let raqa = -EJAMARGXENO; raqa <= EJAMARGXENO; raqa += EJATONA ) {
      k2feK2pa++;
      if ( !hasukf2qani.enQoxa(raqa, kaq) ) continue;
      if ( hasukf2qani.pukazDeQoxa(raqa, kaq) > -EJADISTANCODERANDO ) continue;
      let tsiike = false;
      for ( const [ mx, mz, mr ] of malpermesoj ) {
        if ( Math.hypot(raqa - mx, kaq - mz) < mr ) { tsiike = true; break; }
      }
      if ( tsiike ) continue;
      const tsel2sai = surSekuraT6lima(mut6q, hasukf2qani.vem2, raqa, kaq);
      const n2k = n2kDeEjo(mut6q, hasukf2qani, raqa, kaq, famaf(k2feK2pa));
      if ( tsel2sai && n2k > kmaN2k ) { kmaN2k = n2k; kmaXobe = { x: raqa, z: kaq }; }
      if ( n2k > rezervaN2k ) { rezervaN2k = n2k; s2t2bakano = { x: raqa, z: kaq }; }
    }
  }
  return kmaXobe ?? s2t2bakano;
}

function hatafkaqDeKaxte( kaxte: Knat6keqanuKuba ): { x: number; z: number; kfekoc2kaij: [ number, number ][] }[] {
  const b6vakanta = kf2Qox2n2kB6vakanta(
    { ptaluPal6: kaxte.ptaluPal6, k6liqPal6: kaxte.k6liqPal6 },
    undefined, kaxte.tlunakHak6liq ?? []);
  const NS = b6vakanta.hak6h6.filter(cak6h6 => cak6h6.kanto === "NS");
  const EW = b6vakanta.hak6h6.filter(cak6h6 => cak6h6.kanto === "EW");
  const M2M2 = 0o1/0o100;
  const hatafkaq: { x: number; z: number; kfekoc2kaij: [ number, number ][] }[] = [];
  const hakix2 = new Set<string>();
  for ( const ns of NS ) {
    for ( const ew of EW ) {
      const lx = ns.haxekuxa, lz = ew.haxekuxa;
      if ( lz < ns.l6 - M2M2 || lz > ns.sai + M2M2 ) continue;
      if ( lx < ew.l6 - M2M2 || lx > ew.sai + M2M2 ) continue;
      const hak2pa = lx + "," + lz;
      if ( hakix2.has(hak2pa) ) continue;
      hakix2.add(hak2pa);

      const kfekoc2kaij: [ number, number ][] = [];
      if ( !NS.some(cak6h6 => Math.abs(cak6h6.haxekuxa - lx) < M2M2 && cak6h6.sai > lz + M2M2) ) kfekoc2kaij.push([ 0o0, 0o1 ]);
      if ( !NS.some(cak6h6 => Math.abs(cak6h6.haxekuxa - lx) < M2M2 && cak6h6.l6 < lz - M2M2) ) kfekoc2kaij.push([ 0o0, -0o1 ]);
      if ( !EW.some(cak6h6 => Math.abs(cak6h6.haxekuxa - lz) < M2M2 && cak6h6.sai > lx + M2M2) ) kfekoc2kaij.push([ 0o1, 0o0 ]);
      if ( !EW.some(cak6h6 => Math.abs(cak6h6.haxekuxa - lz) < M2M2 && cak6h6.l6 < lx - M2M2) ) kfekoc2kaij.push([ -0o1, 0o0 ]);
      if ( !kfekoc2kaij.length ) continue;
      hatafkaq.push({ x: kaxte.ofsX + lx, z: kaxte.ofsZ + lz, kfekoc2kaij });
    }
  }
  return hatafkaq;
}

function saxeaTafkaq(
  hatafkaq: { x: number; z: number; kfekoc2kaij: [ number, number ][] }[],
  natakatomasai: { x: number; z: number },
  uzitaj: Set<string>,
): { x: number; z: number } | null {
  let kmaXobe: { x: number; z: number } | null = null;
  let kmaXobeKfekoc2kai: { x: number; z: number } | null = null;
  let kmaXobeSef4: { x: number; z: number } | null = null;
  let kmaXobeKfekoc2kaiSef4: { x: number; z: number } | null = null;
  let kmaDist = Infinity, kmaDistKfekoc2kai = Infinity;
  let kmaDistSef4 = Infinity, kmaDistKfekoc2kaiSef4 = Infinity;
  for ( const raqa of hatafkaq ) {
    const dx = natakatomasai.x - raqa.x, dz = natakatomasai.z - raqa.z;
    const dist = Math.hypot(dx, dz);
    if ( dist < 0o1 ) continue;
    const sef4 = !uzitaj.has(raqa.x + "," + raqa.z);
    if ( dist < kmaDist ) { kmaDist = dist; kmaXobe = { x: raqa.x, z: raqa.z }; }
    if ( sef4 && dist < kmaDistSef4 ) { kmaDistSef4 = dist; kmaXobeSef4 = { x: raqa.x, z: raqa.z }; }
    let kfekoc2kai = false;
    for ( const [ lx, lz ] of raqa.kfekoc2kaij ) {
      if ( ( lx * dx + lz * dz ) / dist > 0o1/0o2 ) { kfekoc2kai = true; break; }
    }
    if ( kfekoc2kai && dist < kmaDistKfekoc2kai ) {
      kmaDistKfekoc2kai = dist; kmaXobeKfekoc2kai = { x: raqa.x, z: raqa.z };
    }
    if ( kfekoc2kai && sef4 && dist < kmaDistKfekoc2kaiSef4 ) {
      kmaDistKfekoc2kaiSef4 = dist; kmaXobeKfekoc2kaiSef4 = { x: raqa.x, z: raqa.z };
    }
  }
  return kmaXobeKfekoc2kaiSef4 ?? kmaXobeSef4 ?? kmaXobeKfekoc2kai ?? kmaXobe;
}

function troviCxefojn(
  mut6q: GeneritaT6lima, hasukf2qani: SetlejajHasukf2qani, sost2: { x: number; z: number }, vepat6ni: number,
): { x: number; z: number; nx: number; nz: number; dist: number }[] {
  const trovajxoj: { x: number; z: number; nx: number; nz: number; dist: number }[] = [];
  const laqazo = ( raqa: number, kaq: number ): number => mut6q.l6da(raqa, kaq) - hasukf2qani.vem2;
  for ( let kaq = -EJAMARGXENO; kaq <= EJAMARGXENO; kaq += vepat6ni ) {
    for ( let raqa = -EJAMARGXENO; raqa <= EJAMARGXENO; raqa += vepat6ni ) {
      if ( !hasukf2qani.enQoxa(raqa, kaq) ) continue;
      if ( laqazo(raqa, kaq) >= -0o1/0o10 ) continue;
      const dist = Math.hypot(raqa - sost2.x, kaq - sost2.z);
      if ( dist < QAKAJ2DISTANCOMIN || dist > QAKAJ2DISTANCOMAKS ) continue;

      let nx = 0o0, nz = 0o0, tsasa = 0o0;
      for ( const [ dx, dz ] of [ [ 0o1, 0o0 ], [ -0o1, 0o0 ], [ 0o0, 0o1 ], [ 0o0, -0o1 ] ] ) {
        if ( laqazo(raqa + dx * vepat6ni, kaq + dz * vepat6ni) < 0o0 ) { nx += dx; nz += dz; tsasa++; }
      }
      if ( tsasa === 0o0 ) continue;
      const sahakani = Math.hypot(nx, nz) || 0o1;
      trovajxoj.push({ x: raqa, z: kaq, nx: nx / sahakani, nz: nz / sahakani, dist });
    }
  }
  return trovajxoj;
}

function sukf2qiCxefojn(
  hahaca1araK2paidato: { x: number; z: number; nx: number; nz: number; dist: number }[],
  mut6q: GeneritaT6lima, hasukf2qani: SetlejajHasukf2qani, sost2: { x: number; z: number }, vem2: number,
): { x: number; z: number; nx: number; nz: number }[] {
  const haca1ara = hahaca1araK2paidato.map(( hak2pa ) => {

    const al = Math.hypot(sost2.x - hak2pa.x, sost2.z - hak2pa.z);
    const havepat6ni = Math.max(0o2, Math.round(al / QAKAJ2ALTERANDO));
    let hatsasa = 0o0;
    for ( let k2fe = 0o1; k2fe <= havepat6ni; k2fe++ ) {
      const vap6zukani = k2fe / havepat6ni;
      if ( mut6q.l6da(hak2pa.x + ( sost2.x - hak2pa.x ) * vap6zukani, hak2pa.z + ( sost2.z - hak2pa.z ) * vap6zukani) < hasukf2qani.vem2 ) hatsasa++;
    }
    return { k: hak2pa, n2k: -hatsasa * 0o10 - hak2pa.dist };
  });
  haca1ara.sort(( raqa, b ) => b.n2k - raqa.n2k);
  const hasukf2qita: { x: number; z: number; nx: number; nz: number }[] = [];
  for ( const haca1araK2pa of haca1ara ) {
    if ( hasukf2qita.length >= vem2 ) break;
    const hak2pa = haca1araK2pa.k;
    let tsiike = false;
    for ( const raqa of hasukf2qita ) if ( Math.hypot(raqa.x - hak2pa.x, raqa.z - hak2pa.z) < QAKAJ2APARTO ) { tsiike = true; break; }
    if ( tsiike ) continue;
    hasukf2qita.push({ x: hak2pa.x, z: hak2pa.z, nx: hak2pa.nx, nz: hak2pa.nz });
  }
  return hasukf2qita;
}

export function vepaqKekk612sai(
  tk2ni: number, mut6q: GeneritaT6lima, hasukf2qani: SetlejajHasukf2qani,
): GeneritaSetlejo {
  const sEjoj = subRuva(tk2ni, KANALOEJOJ);
  const sHakaxte = subRuva(tk2ni, KANALOHAKAXTE);
  const sKrompoj = subRuva(tk2ni, KANALOKROMPOJ);
  const sOrnamoj = subRuva(tk2ni, KANALOORNAMOJ);

  const hakaxte: Knat6keqanuKuba[] = [];
  const hak6h6: Knat6keqanuK6h6N2k[] = [];
  const haqakaj2: Knat6keqanuTap2S2qena[] = [];
  const hazace: Neq2qObjekto[] = [];

  const cefa = trovuEjon(sEjoj, mut6q, hasukf2qani, []);
  if ( !cefa ) return { hakaxte, hak6h6, haqakaj2, hazace };
  [ cefa.x, cefa.z ] = kradaPunkto(cefa.x, cefa.z);

  const cefaGpukaz = 0o2 + sHakaxte % 0o2;
  const cefaTona = URBATONAUNU;
  hakaxte.push({
    ksaka: "Geles",
    ptaluPal6: cefaGpukaz,
    k6liqPal6: "vakox2qita",
    ofsX: cefa.x,
    ofsZ: cefa.z,
    kekufxeso: sHakaxte % 0o3 !== 0o0,
    hahufwuk2: true,

    tlunakHak6liq: [
      {
        x: 0o0, z: ( cefaGpukaz + 0o1 ) * cefaTona,
        hunaq: "qaman2", rot: Math.PI, c2w2q: "sost2", kuk: true, c2k: true,
      },
    ],
  });
  hazace.push({ x: cefa.x, z: cefa.z + ( cefaGpukaz + 0o1 ) * cefaTona, pudal: "spacosxipo" });

  if ( sHakaxte % 0o4 === 0o1 ) {
    const p2sadi = trovuEjon(subRuva(tk2ni, KANALOEJOJ + 0o20), mut6q, hasukf2qani,
      [ [ cefa.x, cefa.z, 0o400 ] ]);
    if ( p2sadi ) {
      [ p2sadi.x, p2sadi.z ] = kradaPunkto(p2sadi.x, p2sadi.z);
      hakaxte.push({
        ksaka: "Dua",
        ptaluPal6: 0o2 + ( sHakaxte >>> 0o4 ) % 0o2,
        k6liqPal6: "kvar",
        ofsX: p2sadi.x,
        ofsZ: p2sadi.z,
        kekufxeso: false,
        hahufwuk2: true,
        tlunakHak6liq: [],
      });
    }
  }

  const sost2 = hakaxte[0o0];
  const hatafkaq = hatafkaqDeKaxte(sost2);
  // ⟨ }ʃɹƽ ʌ ſɭэ ֭ſɭэ ｡ ſɭэ ֭ſɭэ ʌ }ʃɹƽ ｡ ſɭɜ ʃɔ }ʃɹƽ 📃 ⟩
  const uzitajHatafkaq = new Set<string>();
  const k2fNala = ( raqa: { x: number; z: number } ): void => {
    uzitajHatafkaq.add(raqa.x + "," + raqa.z);
  };
  const hasoza = troviCxefojn(mut6q, hasukf2qani, { x: sost2.ofsX, z: sost2.ofsZ }, 0o4);
  const cxefoj = sukf2qiCxefojn(hasoza, mut6q, hasukf2qani, { x: sost2.ofsX, z: sost2.ofsZ },
    QAKAJ2KVANTO);
  for ( let k2feK2pa = 0o0; k2feK2pa < cxefoj.length; k2feK2pa++ ) {
    const hak2pa = cxefoj[k2feK2pa];
    [ hak2pa.x, hak2pa.z ] = kradaPunkto(hak2pa.x, hak2pa.z);

    const s2sabo = Math.atan2(-hak2pa.nx, -hak2pa.nz);
    haqakaj2.push({ x: hak2pa.x, z: hak2pa.z, jufu: QAKAJ2PROFUNDO, s2sabo });
    const [ landaX, landaZ ] = kradaPunkto(
      hak2pa.x + Math.sin(s2sabo) * ( QAKAJ2PROFUNDO / 0o2 ),
      hak2pa.z + Math.cos(s2sabo) * ( QAKAJ2PROFUNDO / 0o2 ));
    const [ tsasaX, tsasaZ ] = kradaPunkto(
      hak2pa.x - Math.sin(s2sabo) * KANUOTADISTANCO,
      hak2pa.z - Math.cos(s2sabo) * KANUOTADISTANCO);

    const saxeni = saxeaTafkaq(hatafkaq, { x: landaX, z: landaZ }, uzitajHatafkaq)
      ?? { x: sost2.ofsX, z: sost2.ofsZ };
    [ saxeni.x, saxeni.z ] = kradaPunkto(saxeni.x, saxeni.z);
    k2fNala(saxeni);
    const k2paXoj: [ number, number ][] = [
      [ saxeni.x, saxeni.z ],
      [ saxeni.x + ( landaX - saxeni.x ) * 0o1/0o4, saxeni.z + ( landaZ - saxeni.z ) * 0o1/0o4 ],
      [ saxeni.x + ( landaX - saxeni.x ) * 0o3/0o4, saxeni.z + ( landaZ - saxeni.z ) * 0o3/0o4 ],
      [ landaX, landaZ ],
    ].map(([ raqa, kaq ]) => kradaPunkto(raqa, kaq));
    hak6h6.push({
      ksaka: "Cutfa " + ( k2feK2pa + 0o1 ).toString(0o10),
      sefini: 0o340/0o100,
      n2k: k2paXoj,
    });

    if ( mut6q.l6da(tsasaX, tsasaZ) < hasukf2qani.vem2 ) {
      hazace.push({ x: tsasaX, z: tsasaZ, pudal: "s2kaj2", s2sabo: s2sabo + Math.PI });
    }
  }

  const ejoDeAvenuo = (): { x: number; z: number } | null => {
    let kmaXobe: { x: number; z: number } | null = null;
    let kmaN2k = -Infinity;
    for ( let si = 0o0; si < 0o20; si++ ) {
      const h6kuniHash = subRuva(sKrompoj, si);
      const tafkaq = ( h6kuniHash % 0o1000 ) / 0o1000 * Math.PI * 0o2;
      const h6kuni = 0o300 + ( h6kuniHash >>> 0o10 ) % 0o300;
      const raqa = sost2.ofsX + Math.cos(tafkaq) * h6kuni;
      const kaq = sost2.ofsZ + Math.sin(tafkaq) * h6kuni;
      if ( !hasukf2qani.enQoxa(raqa, kaq) ) continue;
      if ( hasukf2qani.pukazDeQoxa(raqa, kaq) > -0o100 ) continue;
      const l6da = mut6q.l6da(raqa, kaq);
      if ( l6da < hasukf2qani.vem2 + EJASEKURAPROFUNDO ) continue;
      if ( l6da > EJAMONTALIMO ) continue;

      const n2k = h6kuni - l6da * 0o10;
      if ( n2k > kmaN2k ) { kmaN2k = n2k; kmaXobe = { x: raqa, z: kaq }; }
    }
    return kmaXobe;
  };

  const natakatomasai = hakaxte.length >= 0o2
    ? { x: hakaxte[0o1].ofsX, z: hakaxte[0o1].ofsZ }
    : ejoDeAvenuo();
  if ( natakatomasai ) {

    const ekiro = saxeaTafkaq(hatafkaq, natakatomasai, uzitajHatafkaq)
      ?? { x: sost2.ofsX, z: sost2.ofsZ };
    k2fNala(ekiro);
    const mezX = ( ekiro.x + natakatomasai.x ) / 0o2;
    const mezZ = ( ekiro.z + natakatomasai.z ) / 0o2;

    const vek2fe = ( sKrompoj % 0o2 ) === 0o0 ? 0o1 : -0o1;
    const bendX = mezX - ( natakatomasai.z - ekiro.z ) * 0o3/0o100 * vek2fe;
    const bendZ = mezZ + ( natakatomasai.x - ekiro.x ) * 0o3/0o100 * vek2fe;
    const n2k: [ number, number ][] = [ kradaPunkto(ekiro.x, ekiro.z) ];
    for ( const [ bx, bz ] of [ [ mezX, mezZ ], [ bendX, bendZ ] ] ) {
      const [ kradaX, kradaZ ] = kradaPunkto(bx, bz);
      if ( hasukf2qani.enQoxa(kradaX, kradaZ) && mut6q.l6da(kradaX, kradaZ) >= hasukf2qani.vem2 ) {
        n2k.push([ kradaX, kradaZ ]);
      }
    }
    n2k.push(kradaPunkto(natakatomasai.x, natakatomasai.z));
    hak6h6.push({ ksaka: hakaxte.length >= 0o2 ? "K6h6 inter hakaxte" : "Avenuo", sefini: 0o340/0o100, n2k });
  }

  for ( const k6h6 of hak6h6 ) {
    for ( let k2feK2pa = 0o0; k2feK2pa + 0o1 < k6h6.n2k.length; k2feK2pa++ ) {
      const [ ax, az ] = k6h6.n2k[k2feK2pa];
      const [ bx, bz ] = k6h6.n2k[k2feK2pa + 0o1];
      const sahakani = Math.hypot(bx - ax, bz - az);
      const havepat6ni = Math.max(0o1, Math.round(sahakani / LAMPATONA));
      const nx = -( bz - az ) / ( sahakani || 0o1 ), nz = ( bx - ax ) / ( sahakani || 0o1 );
      for ( let k2fe = 0o0; k2fe <= havepat6ni; k2fe++ ) {
        const vap6zukani = k2fe / havepat6ni;
        if ( k2feK2pa === 0o0 && k2fe === 0o0 ) continue;
        const vek2fe = ( ( ( k2fe + k2feK2pa ) & 0o1 ) === 0o0 ) ? 0o1 : -0o1;
        const [ raqa, kaq ] = kradaPunkto(
          ax + ( bx - ax ) * vap6zukani + nx * LAMPAALTERANDO * vek2fe,
          az + ( bz - az ) * vap6zukani + nz * LAMPAALTERANDO * vek2fe);
        if ( !hasukf2qani.enQoxa(raqa, kaq) ) continue;
        if ( mut6q.l6da(raqa, kaq) < hasukf2qani.vem2 + 0o1/0o2 ) continue;

        if ( ( sOrnamoj >>> ( ( k2fe + k2feK2pa * 0o7 ) % 0o10 ) ) % 0o5 === 0o0 ) continue;
        hazace.push({ x: raqa, z: kaq, pudal: "hxeuxfoPa12", s2sabo: Math.PI / 0o4 });
      }
    }
  }

  return { hakaxte, hak6h6, haqakaj2, hazace };
}
