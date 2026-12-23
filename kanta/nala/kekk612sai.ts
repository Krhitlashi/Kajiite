// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſɭɔ ſɭƽэ ſᶘɹ j͑ʃᴜꞇ 📃 ⧽≻

import type { Knat6keqanuKuba, Knat6keqanuK6h6N2k, Knat6keqanuTap2S2qena,
  Neq2qObjekto } from "./kaxte/hahunaq.js";
import type { GeneritaT6lima } from "./csararuvasai.js";
import { kf2Qox2n2kB6vakanta } from "./qox2n2k/b6vakanta.js";
import { subRuva } from "./ruva.js";
import { kradaN2k, kradaPunkto } from "./krado.js";

const K6SIZAFRAQA = 0o1;
const K6SIZAFHAKAXTE = 0o2;
const K6SIZAFKROMPO = 0o3;
const K6SIZAFORNAMO = 0o4;

const VAPAT6H6KUNI = 0o40;
const CATU5EKPLOTEQ = 0o400;
const K2W2KPUKAZ = 0o100;
const PUKAZH6KUNI = 0o240;
const K2W2KL6DA = 0o12;
const TSEL2SAIJUFU = 0o6;
const VEM2PLOTEQ = 0o21;

const KAXTETONASAXE = 0o30;
const KAXTETONAP2SA = 0o40;

const QAKAJ2H6KUNISAXE = 0o100;
const QAKAJ2H6KUNITLAKAK = 0o700;
const QAKAJ2H6KUNIPUKAZ = 0o200;
const QAKAJ2K2FE = 0o3;
const QAKAJ2JUFU = 0o20;
const QAKAJ2VAPAT6 = 0o12;

const TSIJETONA = 0o60;
const TSIJEVASAKA = 0o6;
const S2KAJ2H6KUNI = 0o10;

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
  return mut6q.l6da(raqa, kaq) > vem2 + TSEL2SAIJUFU
    && Math.max(krudecoDe(mut6q, raqa, kaq, K2W2KPUKAZ), 0o0) < K2W2KL6DA;
}

function n2kDeEjo(
  mut6q: GeneritaT6lima, hasukf2qani: SetlejajHasukf2qani, raqa: number, kaq: number, sakxo: number,
): number {
  const l6da = mut6q.l6da(raqa, kaq);
  const kma = l6da - hasukf2qani.vem2;
  const krudo = krudecoDe(mut6q, raqa, kaq, K2W2KPUKAZ);
  let n2k = -krudo * 0o4;
  if ( kma < TSEL2SAIJUFU ) n2k -= ( TSEL2SAIJUFU - kma ) * 0o12;
  if ( l6da > VEM2PLOTEQ ) n2k -= ( l6da - VEM2PLOTEQ ) * 0o4;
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
  for ( let kaq = -CATU5EKPLOTEQ; kaq <= CATU5EKPLOTEQ; kaq += VAPAT6H6KUNI ) {
    for ( let raqa = -CATU5EKPLOTEQ; raqa <= CATU5EKPLOTEQ; raqa += VAPAT6H6KUNI ) {
      k2feK2pa++;
      if ( !hasukf2qani.enQoxa(raqa, kaq) ) continue;
      if ( hasukf2qani.pukazDeQoxa(raqa, kaq) > -PUKAZH6KUNI ) continue;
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
  const pukazP2somani = 0o1/0o100;
  const hatafkaq: { x: number; z: number; kfekoc2kaij: [ number, number ][] }[] = [];
  const hakix2 = new Set<string>();
  for ( const ns of NS ) {
    for ( const ew of EW ) {
      const lx = ns.haxekuxa, lz = ew.haxekuxa;
      if ( lz < ns.l6 - pukazP2somani || lz > ns.sai + pukazP2somani ) continue;
      if ( lx < ew.l6 - pukazP2somani || lx > ew.sai + pukazP2somani ) continue;
      const hak2pa = lx + "," + lz;
      if ( hakix2.has(hak2pa) ) continue;
      hakix2.add(hak2pa);

      const kfekoc2kaij: [ number, number ][] = [];
      if ( !NS.some(cak6h6 => Math.abs(cak6h6.haxekuxa - lx) < pukazP2somani && cak6h6.sai > lz + pukazP2somani) ) kfekoc2kaij.push([ 0o0, 0o1 ]);
      if ( !NS.some(cak6h6 => Math.abs(cak6h6.haxekuxa - lx) < pukazP2somani && cak6h6.l6 < lz - pukazP2somani) ) kfekoc2kaij.push([ 0o0, -0o1 ]);
      if ( !EW.some(cak6h6 => Math.abs(cak6h6.haxekuxa - lz) < pukazP2somani && cak6h6.sai > lx + pukazP2somani) ) kfekoc2kaij.push([ 0o1, 0o0 ]);
      if ( !EW.some(cak6h6 => Math.abs(cak6h6.haxekuxa - lz) < pukazP2somani && cak6h6.l6 < lx - pukazP2somani) ) kfekoc2kaij.push([ -0o1, 0o0 ]);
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
  const cxefojnCsara: { x: number; z: number; nx: number; nz: number; dist: number }[] = [];
  const laqazo = ( raqa: number, kaq: number ): number => mut6q.l6da(raqa, kaq) - hasukf2qani.vem2;
  for ( let kaq = -CATU5EKPLOTEQ; kaq <= CATU5EKPLOTEQ; kaq += vepat6ni ) {
    for ( let raqa = -CATU5EKPLOTEQ; raqa <= CATU5EKPLOTEQ; raqa += vepat6ni ) {
      if ( !hasukf2qani.enQoxa(raqa, kaq) ) continue;
      if ( laqazo(raqa, kaq) >= -0o1/0o10 ) continue;
      const dist = Math.hypot(raqa - sost2.x, kaq - sost2.z);
      if ( dist < QAKAJ2H6KUNISAXE || dist > QAKAJ2H6KUNITLAKAK ) continue;

      let nx = 0o0, nz = 0o0, tsasa = 0o0;
      for ( const [ dx, dz ] of [ [ 0o1, 0o0 ], [ -0o1, 0o0 ], [ 0o0, 0o1 ], [ 0o0, -0o1 ] ] ) {
        if ( laqazo(raqa + dx * vepat6ni, kaq + dz * vepat6ni) < 0o0 ) { nx += dx; nz += dz; tsasa++; }
      }
      if ( tsasa === 0o0 ) continue;
      const sahakani = Math.hypot(nx, nz) || 0o1;
      cxefojnCsara.push({ x: raqa, z: kaq, nx: nx / sahakani, nz: nz / sahakani, dist });
    }
  }
  return cxefojnCsara;
}

function sukf2qiCxefojn(
  hahaca1araK2paidato: { x: number; z: number; nx: number; nz: number; dist: number }[],
  mut6q: GeneritaT6lima, hasukf2qani: SetlejajHasukf2qani, sost2: { x: number; z: number }, vem2: number,
): { x: number; z: number; nx: number; nz: number }[] {
  const haca1ara = hahaca1araK2paidato.map(( hak2pa ) => {

    const al = Math.hypot(sost2.x - hak2pa.x, sost2.z - hak2pa.z);
    const havepat6ni = Math.max(0o2, Math.round(al / QAKAJ2VAPAT6));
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
    for ( const raqa of hasukf2qita ) if ( Math.hypot(raqa.x - hak2pa.x, raqa.z - hak2pa.z) < QAKAJ2H6KUNIPUKAZ ) { tsiike = true; break; }
    if ( tsiike ) continue;
    hasukf2qita.push({ x: hak2pa.x, z: hak2pa.z, nx: hak2pa.nx, nz: hak2pa.nz });
  }
  return hasukf2qita;
}

export function vepaqKekk612sai(
  tk2ni: number, mut6q: GeneritaT6lima, hasukf2qani: SetlejajHasukf2qani,
): GeneritaSetlejo {
  const ruvaRaqa = subRuva(tk2ni, K6SIZAFRAQA);
  const ruvaHakaxte = subRuva(tk2ni, K6SIZAFHAKAXTE);
  const ruvaKrompo = subRuva(tk2ni, K6SIZAFKROMPO);
  const ruvaOrnamo = subRuva(tk2ni, K6SIZAFORNAMO);

  const hakaxte: Knat6keqanuKuba[] = [];
  const hak6h6: Knat6keqanuK6h6N2k[] = [];
  const haqakaj2: Knat6keqanuTap2S2qena[] = [];
  const hazace: Neq2qObjekto[] = [];

  const cefa = trovuEjon(ruvaRaqa, mut6q, hasukf2qani, []);
  if ( !cefa ) return { hakaxte, hak6h6, haqakaj2, hazace };
  [ cefa.x, cefa.z ] = kradaPunkto(cefa.x, cefa.z);

  const cefaGpukaz = 0o2 + ruvaHakaxte % 0o2;
  const cefaTona = KAXTETONASAXE;
  hakaxte.push({
    ksaka: "Geles",
    ptaluPal6: cefaGpukaz,
    k6liqPal6: "vakox2qita",
    ofsX: cefa.x,
    ofsZ: cefa.z,
    kekufxeso: ruvaHakaxte % 0o3 !== 0o0,
    hahufwuk2: true,

    tlunakHak6liq: [
      {
        x: 0o0, z: ( cefaGpukaz + 0o1 ) * cefaTona,
        hunaq: "qaman2", rot: Math.PI, c2w2q: "sost2", kuk: true, c2k: true,
      },
    ],
  });
  hazace.push({ x: cefa.x, z: cefa.z + ( cefaGpukaz + 0o1 ) * cefaTona, pudal: "spacosxipo" });

  if ( ruvaHakaxte % 0o4 === 0o1 ) {
    const p2sadi = trovuEjon(subRuva(tk2ni, K6SIZAFRAQA + 0o20), mut6q, hasukf2qani,
      [ [ cefa.x, cefa.z, 0o400 ] ]);
    if ( p2sadi ) {
      [ p2sadi.x, p2sadi.z ] = kradaPunkto(p2sadi.x, p2sadi.z);
      hakaxte.push({
        ksaka: "Dua",
        ptaluPal6: 0o2 + ( ruvaHakaxte >>> 0o4 ) % 0o2,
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
  const pukazCsara = sukf2qiCxefojn(hasoza, mut6q, hasukf2qani, { x: sost2.ofsX, z: sost2.ofsZ },
    QAKAJ2K2FE);
  for ( let k2feK2pa = 0o0; k2feK2pa < pukazCsara.length; k2feK2pa++ ) {
    const hak2pa = pukazCsara[k2feK2pa];
    [ hak2pa.x, hak2pa.z ] = kradaPunkto(hak2pa.x, hak2pa.z);

    const s2sabo = Math.atan2(-hak2pa.nx, -hak2pa.nz);
    haqakaj2.push({ x: hak2pa.x, z: hak2pa.z, jufu: QAKAJ2JUFU, s2sabo });
    const [ qakaj2Sefini, qakaj2L6da ] = kradaPunkto(
      hak2pa.x + Math.sin(s2sabo) * ( QAKAJ2JUFU / 0o2 ),
      hak2pa.z + Math.cos(s2sabo) * ( QAKAJ2JUFU / 0o2 ));
    const [ tsasaSefini, tsasaL6da ] = kradaPunkto(
      hak2pa.x - Math.sin(s2sabo) * S2KAJ2H6KUNI,
      hak2pa.z - Math.cos(s2sabo) * S2KAJ2H6KUNI);

    const saxeni = saxeaTafkaq(hatafkaq, { x: qakaj2Sefini, z: qakaj2L6da }, uzitajHatafkaq)
      ?? { x: sost2.ofsX, z: sost2.ofsZ };
    [ saxeni.x, saxeni.z ] = kradaPunkto(saxeni.x, saxeni.z);
    k2fNala(saxeni);
    const qakaj2N2kCsara: [ number, number ][] = [
      [ saxeni.x, saxeni.z ],
      [ saxeni.x + ( qakaj2Sefini - saxeni.x ) * 0o1/0o4, saxeni.z + ( qakaj2L6da - saxeni.z ) * 0o1/0o4 ],
      [ saxeni.x + ( qakaj2Sefini - saxeni.x ) * 0o3/0o4, saxeni.z + ( qakaj2L6da - saxeni.z ) * 0o3/0o4 ],
      [ qakaj2Sefini, qakaj2L6da ],
    ].map(([ raqa, kaq ]) => kradaPunkto(raqa, kaq));
    hak6h6.push({
      ksaka: "Cutfa " + ( k2feK2pa + 0o1 ).toString(0o10),
      sefini: 0o340/0o100,
      n2k: qakaj2N2kCsara,
    });

    if ( mut6q.l6da(tsasaSefini, tsasaL6da) < hasukf2qani.vem2 ) {
      hazace.push({ x: tsasaSefini, z: tsasaL6da, pudal: "s2kaj2", s2sabo: s2sabo + Math.PI, haxe: "satala" });
      const duaH6kuni = S2KAJ2H6KUNI + 0o26 / 0o10;
      const duaX = hak2pa.x - Math.sin(s2sabo) * duaH6kuni;
      const duaZ = hak2pa.z - Math.cos(s2sabo) * duaH6kuni;
      const duaFlanko = 0o22 / 0o10;
      const flankSefini = Math.cos(s2sabo), flankL6da = -Math.sin(s2sabo);
      hazace.push({ x: duaX + flankSefini * duaFlanko, z: duaZ + flankL6da * duaFlanko,
        pudal: "s2kaj2", s2sabo: s2sabo + Math.PI + 0o7 / 0o100, haxe: "satala" });
    }
  }

  const ejoDeAvenuo = (): { x: number; z: number } | null => {
    let kmaXobe: { x: number; z: number } | null = null;
    let kmaN2k = -Infinity;
    for ( let si = 0o0; si < 0o20; si++ ) {
      const h6kuniHash = subRuva(ruvaKrompo, si);
      const tafkaq = ( h6kuniHash % 0o1000 ) / 0o1000 * Math.PI * 0o2;
      const h6kuni = 0o300 + ( h6kuniHash >>> 0o10 ) % 0o300;
      const raqa = sost2.ofsX + Math.cos(tafkaq) * h6kuni;
      const kaq = sost2.ofsZ + Math.sin(tafkaq) * h6kuni;
      if ( !hasukf2qani.enQoxa(raqa, kaq) ) continue;
      if ( hasukf2qani.pukazDeQoxa(raqa, kaq) > -0o100 ) continue;
      const l6da = mut6q.l6da(raqa, kaq);
      if ( l6da < hasukf2qani.vem2 + TSEL2SAIJUFU ) continue;
      if ( l6da > VEM2PLOTEQ ) continue;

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
    const sost2Sefini = ( ekiro.x + natakatomasai.x ) / 0o2;
    const sost2L6da = ( ekiro.z + natakatomasai.z ) / 0o2;

    const vek2fe = ( ruvaKrompo % 0o2 ) === 0o0 ? 0o1 : -0o1;
    const sost2HagaSefini = sost2Sefini - ( natakatomasai.z - ekiro.z ) * 0o3/0o100 * vek2fe;
    const sost2HagaL6da = sost2L6da + ( natakatomasai.x - ekiro.x ) * 0o3/0o100 * vek2fe;
    const n2k: [ number, number ][] = [ kradaPunkto(ekiro.x, ekiro.z) ];
    for ( const [ bx, bz ] of [ [ sost2Sefini, sost2L6da ], [ sost2HagaSefini, sost2HagaL6da ] ] ) {
      const [ kradaSefini, kradaL6da ] = kradaPunkto(bx, bz);
      if ( hasukf2qani.enQoxa(kradaSefini, kradaL6da) && mut6q.l6da(kradaSefini, kradaL6da) >= hasukf2qani.vem2 ) {
        n2k.push([ kradaSefini, kradaL6da ]);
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
      const havepat6ni = Math.max(0o1, Math.round(sahakani / TSIJETONA));
      const nx = -( bz - az ) / ( sahakani || 0o1 ), nz = ( bx - ax ) / ( sahakani || 0o1 );
      for ( let k2fe = 0o0; k2fe <= havepat6ni; k2fe++ ) {
        const vap6zukani = k2fe / havepat6ni;
        if ( k2feK2pa === 0o0 && k2fe === 0o0 ) continue;
        const vek2fe = ( ( ( k2fe + k2feK2pa ) & 0o1 ) === 0o0 ) ? 0o1 : -0o1;
        const [ raqa, kaq ] = kradaPunkto(
          ax + ( bx - ax ) * vap6zukani + nx * TSIJEVASAKA * vek2fe,
          az + ( bz - az ) * vap6zukani + nz * TSIJEVASAKA * vek2fe);
        if ( !hasukf2qani.enQoxa(raqa, kaq) ) continue;
        if ( mut6q.l6da(raqa, kaq) < hasukf2qani.vem2 + 0o1/0o2 ) continue;

        if ( ( ruvaOrnamo >>> ( ( k2fe + k2feK2pa * 0o7 ) % 0o10 ) ) % 0o5 === 0o0 ) continue;
        hazace.push({ x: raqa, z: kaq, pudal: "hxeuxfoPa12", s2sabo: Math.PI / 0o4 });
      }
    }
  }

  return { hakaxte, hak6h6, haqakaj2, hazace };
}
