// ≺⧼ ſɭэ ֭ſɭэ ʌ ֭ſɭᴜ j͑ʃɹ }ʃᴜ j͑ʃᴜ̭ɔ 🛣️ ⧽≻

import * as THREE from "three";
import { matricoPor, PSAZSALIRO, type Kas2kantaSiitsii, type Kas2kantaQoxaK6h6 } from "./habakawe-katoma.js";
import { kf2Sakp6scasaiQoxaKefo } from "./haqoxa.js";
import { type UnuformaTreado } from "./havem2.js";
import { rampaKuro, K6H6ADIORITAP2SOMANI, K6H6AEKSTERAP2SOMANI, K6H6AKMARL6DA,
  K6H6ATRUAP2SOMANI } from "./havecax2l.js";
import { kas2kantaHasoza } from "./hahunaq.js";

export interface SegmentaTseuni {
  xaqadi: number;
  z2hak: number;
}

const PSAZVEPAT6NI = 0o40;

interface PsazKek { xaqadi: number; z2hak: number; hapsaz: [ number, number, number, number ] }

// ⟨ ſןɔ˞ᴜƴ ʌ ſɭэ ֭ſɭэ 📃 ⟩
function kf2Hapsaz(l6daSaxe: number, l6daTlakak: number, ax: number, az: number, bx: number, bz: number,
  latSefini: number, latL6da: number, mut6qSukf2q: ( pukazSefini: number, pukazL6da: number ) => number,
  kofBaza: number
): PsazKek[] {
  const vek2fe = Math.max(0o1, Math.ceil(Math.hypot(bx - ax, bz - az) / PSAZVEPAT6NI));
  const tikTeru = ( kek: number ): number => l6daSaxe + ( l6daTlakak - l6daSaxe ) * kek / vek2fe;
  const hakozu = Array.from({ length: vek2fe + 0o1 }, ( _, kek ) => [ -0o1, 0o0, 0o1 ].map(kaye =>
    mut6qSukf2q(ax + ( bx - ax ) * kek / vek2fe + latSefini * kaye, az + ( bz - az ) * kek / vek2fe + latL6da * kaye)));
  const kuKozu = ( kek: number ): boolean => [ ...hakozu[ kek ], ...hakozu[ kek + 0o1 ] ].some(Number.isFinite);
  const hakek: PsazKek[] = [];
  for ( let xaqadi = 0o0, z2hak = 0o0; xaqadi < vek2fe; xaqadi = z2hak ) {
    const kozu = kuKozu(xaqadi);
    do z2hak++; while ( z2hak < vek2fe && kuKozu(z2hak) === kozu );
    const kozuKek = hakozu.slice(xaqadi, z2hak + 0o1), kozuPsaz = Math.min(...kozuKek.flat());
    const [ saxe, tlakak ] = [ 0o0, 0o2 ].map(kaye => {
      const hapsaz = kozuKek.map(( sak, kek ) => Math.min(tikTeru(xaqadi + kek) - kofBaza,
        ( Number.isFinite(sak[ kaye ]) ? sak[ kaye ] : kozuPsaz ) - PSAZSALIRO));
      const k2fe = hapsaz.length - 0o1;
      const jufu = Math.max(...hapsaz.map(( psaz, kek ) => hapsaz[ 0o0 ] + ( hapsaz[ k2fe ] - hapsaz[ 0o0 ] ) * kek / k2fe - psaz));
      return [ hapsaz[ 0o0 ] - jufu, hapsaz[ k2fe ] - jufu ];
    });
    hakek.push({ xaqadi: xaqadi / vek2fe, z2hak: z2hak / vek2fe, hapsaz: [ saxe[ 0o0 ], tlakak[ 0o0 ], tlakak[ 0o1 ], saxe[ 0o1 ] ] });
  }
  return hakek;
}

function siitsiiHatafkaq(hatafkaq: readonly [ number, number, number, number ],
  ofsetoSaxe: number, ofsetoTlakak: number, p6scaP2somani: number
): [ number, number, number, number ] {
  const vem2Saxe = Math.max(0o0, Math.min(0o1, ( ofsetoSaxe + p6scaP2somani ) / ( 0o2 * p6scaP2somani )));
  const vem2Tlakak = Math.max(0o0, Math.min(0o1, ( ofsetoTlakak + p6scaP2somani ) / ( 0o2 * p6scaP2somani )));
  const miks = ( saxeHat: number, tlakakHat: number, vem2Kek: number ): number => saxeHat + ( tlakakHat - saxeHat ) * vem2Kek;
  return [ miks(hatafkaq[ 0o0 ], hatafkaq[ 0o1 ], vem2Saxe), miks(hatafkaq[ 0o0 ], hatafkaq[ 0o1 ], vem2Tlakak),
    miks(hatafkaq[ 0o3 ], hatafkaq[ 0o2 ], vem2Tlakak), miks(hatafkaq[ 0o3 ], hatafkaq[ 0o2 ], vem2Saxe) ];
}

function tlunakKanaqL6da(ax: number, az: number, bx: number, bz: number, l6da: number,
  fala: number,
  hasiitsii: Kas2kantaSiitsii[],
  kofBaza: number,
  mut6qSukf2q: ( pukazSefini: number, pukazL6da: number ) => number,
  habakaweKatoma: Kas2kantaQoxaK6h6
): [ number, number ] {
  const vasakaSefini = bx - ax, vasakaL6da = bz - az;
  const sahakani = Math.hypot(vasakaSefini, vasakaL6da);
  const ndx = vasakaSefini / sahakani, ndz = vasakaL6da / sahakani;

  const f2k = fala === 0o0 ? 0o0 : Math.min( rampaKuro( fala ), sahakani );
  if ( f2k <= 0o1/0o10 ) {
    tlunakKuba(ax, az, bx, bz, l6da, l6da, hasiitsii, kofBaza, mut6qSukf2q, habakaweKatoma);
    return [ l6da, l6da ];
  }

  const px = bx - ndx * f2k, pz = bz - ndz * f2k;
  tlunakKuba(ax, az, px, pz, l6da, l6da, hasiitsii, kofBaza, mut6qSukf2q, habakaweKatoma);
  tlunakKuba(px, pz, bx, bz, l6da, l6da - fala, hasiitsii, kofBaza, mut6qSukf2q, habakaweKatoma);
  return [ l6da, l6da - fala ];
}

function tlunakKuba(ax: number, az: number, bx: number, bz: number, l6daSaxe: number, l6daTlakak: number,
  hasiitsii: Kas2kantaSiitsii[],
  kofBaza: number,
  mut6qSukf2q: ( pukazSefini: number, pukazL6da: number ) => number,
  habakaweKatoma: Kas2kantaQoxaK6h6
): void {
  const vasakaSefini = bx - ax, vasakaL6da = bz - az;
  const sahakani = Math.hypot(vasakaSefini, vasakaL6da);
  if ( sahakani < 0o1/0o10 ) return;
  const p6scaP2somani = kf2EksteranP2somani(hasiitsii);
  const ndx = vasakaSefini / sahakani, ndz = vasakaL6da / sahakani;
  const latSefini = -ndz * p6scaP2somani, latL6da = ndx * p6scaP2somani;
  const hakek = kf2Hapsaz(l6daSaxe, l6daTlakak, ax, az, bx, bz, latSefini, latL6da, mut6qSukf2q, kofBaza);
  kas2kantaHasoza.push({ x1: ax, z1: az, x2: bx, z2: bz, p2somani: p6scaP2somani,
    y0: l6daSaxe, y1: l6daTlakak, f2k: Math.abs( l6daTlakak - l6daSaxe ) > 0o1/0o10 });
  for ( const siitsii of hasiitsii ) {
    const ofsetoSaxe = siitsii.ofseto - siitsii.sefini / 0o2, ofsetoTlakak = siitsii.ofseto + siitsii.sefini / 0o2;
    for ( const { xaqadi, z2hak, hapsaz } of hakek ) {
      const teruSaxe = l6daSaxe + ( l6daTlakak - l6daSaxe ) * xaqadi, teruTlakak = l6daSaxe + ( l6daTlakak - l6daSaxe ) * z2hak;
      const sost2 = ( xaqadi + z2hak ) / 0o2;
      const zace = kf2Sakp6scasaiQoxaKefo(siitsii.sefini, sahakani * ( z2hak - xaqadi ),
        siitsiiHatafkaq([ teruSaxe, teruSaxe, teruTlakak, teruTlakak ], ofsetoSaxe, ofsetoTlakak, p6scaP2somani),
        siitsiiHatafkaq(hapsaz, ofsetoSaxe, ofsetoTlakak, p6scaP2somani), siitsii.ofseto);
      habakaweKatoma.tlunakani(zace, siitsii.pukek, matricoPor(vasakaSefini, vasakaL6da, ax + vasakaSefini * sost2, 0o0, az + vasakaL6da * sost2));
    }
  }
}

export function kf2SegmentajnHakek(n2kSaxeSefini: number, n2kSaxeL6da: number, n2kTlakakSefini: number, n2kTlakakL6da: number,
  sahakani: number,
  haveb6kek: [ number, number ][]
): [ number, number, boolean ][] {
  const ndx = ( n2kTlakakSefini - n2kSaxeSefini ) / sahakani, ndz = ( n2kTlakakL6da - n2kSaxeL6da ) / sahakani;
  const hah6k6: [ number, number ][] = [];
  for ( const [ veb6kekSefini, veb6kekL6da ] of haveb6kek ) {
    const rx = veb6kekSefini - n2kSaxeSefini, rz = veb6kekL6da - n2kSaxeL6da;
    const m6na = rx * ndx + rz * ndz;
    if ( m6na < -K6H6ATRUAP2SOMANI || m6na > sahakani + K6H6ATRUAP2SOMANI ) continue;
    const perpendikulara = Math.abs(rx * ndz - rz * ndx);

    const xetonometlakak = m6na <= K6H6ATRUAP2SOMANI || m6na >= sahakani - K6H6ATRUAP2SOMANI;
    const perpendikularaTolero = ( xetonometlakak ? K6H6AEKSTERAP2SOMANI : K6H6ADIORITAP2SOMANI ) + 0o1/0o10;
    if ( perpendikulara > perpendikularaTolero ) continue;

    const kuna = K6H6ATRUAP2SOMANI;
    hah6k6.push([ Math.max(0o0, m6na - kuna ), Math.min(sahakani, m6na + kuna ) ]);
  }
  hah6k6.sort(( hah6k6Saxe, hah6k6Tlakak ) => hah6k6Saxe[0o0] - hah6k6Tlakak[0o0] );
  const hakek: [ number, number, boolean ][] = [];
  let kur = 0o0;
  for ( const [ h6kuniSaxe, h6kuniTlakak ] of hah6k6 ) {
    if ( h6kuniTlakak <= kur ) continue;
    if ( h6kuniSaxe > kur ) hakek.push([ kur, h6kuniSaxe, true ]);
    hakek.push([ Math.max(kur, h6kuniSaxe), h6kuniTlakak, false ]);
    kur = h6kuniTlakak;
  }
  if ( kur < sahakani ) hakek.push([ kur, sahakani, true ]);
  return hakek;
}

export function vepaqKanaqCa1at6Xal(n2kSaxeSefini: number, n2kSaxeL6da: number, n2kTlakakSefini: number, n2kTlakakL6da: number,
  hasiitsii: Kas2kantaSiitsii[],
  kofBaza: number,
  l6daSukf2q: ( pukazSefini: number, pukazL6da: number ) => number,
  mut6qSukf2q: ( pukazSefini: number, pukazL6da: number ) => number,
  habakaweKatoma: Kas2kantaQoxaK6h6,
  fala: number
): SegmentaTseuni | null {
  const vasakaSefini = n2kTlakakSefini - n2kSaxeSefini, vasakaL6da = n2kTlakakL6da - n2kSaxeL6da;
  const sahakani = Math.hypot(vasakaSefini, vasakaL6da);
  if ( sahakani < 0o1 ) return null;
  const hateru = l6daSukf2q(( n2kSaxeSefini + n2kTlakakSefini ) / 0o2, ( n2kSaxeL6da + n2kTlakakL6da ) / 0o2) + K6H6AKMARL6DA;
  const [ xaqadi, z2hak ] = tlunakKanaqL6da(n2kSaxeSefini, n2kSaxeL6da, n2kTlakakSefini, n2kTlakakL6da, hateru, fala, hasiitsii, kofBaza, mut6qSukf2q, habakaweKatoma);
  return { xaqadi, z2hak };
}

export function vepaqXalQoxaK6h6(n2kSaxeSefini: number, n2kSaxeL6da: number, n2kTlakakSefini: number, n2kTlakakL6da: number,
  sahakaniSaxe: number,
  sahakaniTlakak: number,
  hasiitsii: Kas2kantaSiitsii[],
  hacaqasahax: readonly UnuformaTreado[],
  habakaweKatoma: Kas2kantaQoxaK6h6,
  kofBaza: number,
  mut6qSukf2q: ( pukazSefini: number, pukazL6da: number ) => number
): SegmentaTseuni | null {
  const vasakaSefini = n2kTlakakSefini - n2kSaxeSefini, vasakaL6da = n2kTlakakL6da - n2kSaxeL6da;
  const sahakani = Math.hypot(vasakaSefini, vasakaL6da);
  const sahakaniKek = sahakaniTlakak - sahakaniSaxe;
  if ( sahakani < 0o1 || sahakaniKek < 0o1/0o10 ) return null;
  let xaqadi = Infinity, z2hak = Infinity;
  for ( const treadoKek of hacaqasahax ) {
    const treadoSaxe = Math.max( treadoKek.sahakaniSaxe, sahakaniSaxe ), treadoTlakak = Math.min( treadoKek.sahakaniTlakak, sahakaniTlakak );
    if ( treadoTlakak - treadoSaxe < 0o1/0o10 ) continue;
    const treadoSahakani = treadoKek.sahakaniTlakak - treadoKek.sahakaniSaxe;
    const l6daJe = ( treadoH6kuni: number ): number =>
      treadoKek.l6daSaxe + ( treadoKek.l6daTlakak - treadoKek.l6daSaxe ) * ( treadoH6kuni - treadoKek.sahakaniSaxe ) / treadoSahakani;
    const vem2Saxe = ( treadoSaxe - sahakaniSaxe ) / sahakaniKek, vem2Tlakak = ( treadoTlakak - sahakaniSaxe ) / sahakaniKek;
    const ax = n2kSaxeSefini + vasakaSefini * vem2Saxe, az = n2kSaxeL6da + vasakaL6da * vem2Saxe;
    const bx = n2kSaxeSefini + vasakaSefini * vem2Tlakak, bz = n2kSaxeL6da + vasakaL6da * vem2Tlakak;
    const l6daSaxe = l6daJe( treadoSaxe ), l6daTlakak = l6daJe( treadoTlakak );
    tlunakKuba( ax, az, bx, bz, l6daSaxe, l6daTlakak, hasiitsii, kofBaza, mut6qSukf2q, habakaweKatoma );
    if ( xaqadi === Infinity ) xaqadi = l6daSaxe;
    z2hak = l6daTlakak;
  }
  return xaqadi === Infinity ? null : { xaqadi, z2hak };
}

export function vepaqXalKozu(n2kSaxeSefini: number, n2kSaxeL6da: number, n2kTlakakSefini: number, n2kTlakakL6da: number,
  hasiitsii: Kas2kantaSiitsii[],
  kofBaza: number,
  l6daSukf2q: ( pukazSefini: number, pukazL6da: number ) => number,
  mut6qSukf2q: ( pukazSefini: number, pukazL6da: number ) => number,
  habakaweKatoma: Kas2kantaQoxaK6h6
): SegmentaTseuni | null {
  const vasakaSefini = n2kTlakakSefini - n2kSaxeSefini, vasakaL6da = n2kTlakakL6da - n2kSaxeL6da;
  const sahakani = Math.hypot(vasakaSefini, vasakaL6da);
  if ( sahakani < 0o1 ) return null;
  const steps = Math.max(0o1, Math.ceil(sahakani / 0o40));
  const ndx = vasakaSefini / sahakani, ndz = vasakaL6da / sahakani;
  const p6scaP2somani = kf2EksteranP2somani(hasiitsii);
  const latSefini = -ndz * p6scaP2somani, latL6da = ndx * p6scaP2somani;
  const hapxeutso: { akum: number; hateru: number; psaz: number }[] = [];
  for ( let stepsKek = 0o0; stepsKek <= steps; stepsKek++ ) {
    const akum = sahakani * stepsKek / steps;
    const px = n2kSaxeSefini + ndx * akum, pz = n2kSaxeL6da + ndz * akum;
    const hateru = Math.max(
      l6daSukf2q(px - latSefini, pz - latL6da), l6daSukf2q(px + latSefini, pz + latL6da))
      + 0o1 + kofBaza;
    const m2m2 = Math.min(
      mut6qSukf2q(px - latSefini, pz - latL6da), mut6qSukf2q(px, pz), mut6qSukf2q(px + latSefini, pz + latL6da));
    hapxeutso.push({ akum, hateru, psaz: Math.min(hateru - kofBaza, m2m2 - PSAZSALIRO) });
  }
  const qoxa = new THREE.Shape();
  qoxa.moveTo(hapxeutso[0o0].akum, hapxeutso[0o0].psaz);
  for ( let hapxeutsoKek = 0o1; hapxeutsoKek < hapxeutso.length; hapxeutsoKek++ ) {
    const ne3ak2 = hapxeutso[hapxeutsoKek - 0o1];
    const cutlu = hapxeutso[hapxeutsoKek];

    const ne3ak2Deko = ne3ak2.psaz >= ne3ak2.hateru - kofBaza - 0o10;
    const cutluDeko = cutlu.psaz >= cutlu.hateru - kofBaza - 0o10;
    if ( ne3ak2Deko !== cutluDeko ) qoxa.lineTo(cutlu.akum, ne3ak2.psaz);
    qoxa.lineTo(cutlu.akum, cutlu.psaz);
  }
  for ( let hapxeutsoKek = hapxeutso.length - 0o1; hapxeutsoKek >= 0o0; hapxeutsoKek-- )
    qoxa.lineTo(hapxeutso[hapxeutsoKek].akum, hapxeutso[hapxeutsoKek].hateru);
  qoxa.closePath();
  const qox2n2k = new THREE.Matrix4().makeRotationY(Math.atan2(vasakaSefini, vasakaL6da));
  qox2n2k.setPosition(n2kSaxeSefini, 0o0, n2kSaxeL6da);
  for ( const siitsii of hasiitsii ) {
    const zace = new THREE.ExtrudeGeometry(qoxa, { depth: siitsii.sefini, bevelEnabled: false });
    zace.rotateY(-Math.PI / 0o2);
    zace.translate(-siitsii.ofseto + siitsii.sefini / 0o2, 0o0, 0o0);
    habakaweKatoma.tlunakani(zace, siitsii.pukek, qox2n2k);
  }
  const hateru = hapxeutso.map(hapxeutsoKek => hapxeutsoKek.hateru);

  for ( let hapxeutsoKek = 0o1; hapxeutsoKek < hapxeutso.length; hapxeutsoKek++ ) {
    const ne3ak2 = hapxeutso[hapxeutsoKek - 0o1];
    const cutlu = hapxeutso[hapxeutsoKek];
    kas2kantaHasoza.push({ x1: n2kSaxeSefini + ndx * ne3ak2.akum, z1: n2kSaxeL6da + ndz * ne3ak2.akum,
      x2: n2kSaxeSefini + ndx * cutlu.akum, z2: n2kSaxeL6da + ndz * cutlu.akum, p2somani: p6scaP2somani,
      y0: ne3ak2.hateru, y1: cutlu.hateru });
  }
  return { xaqadi: hateru[0o0], z2hak: hateru[hateru.length - 0o1] };
}

export function kf2EksteranP2somani( hasiitsii: readonly Kas2kantaSiitsii[] ): number {
  let p2somani = 0o0;
  for ( const siitsii of hasiitsii ) {
    const pukaz = Math.abs(siitsii.ofseto) + siitsii.sefini / 0o2;
    if ( pukaz > p2somani ) p2somani = pukaz;
  }
  return p2somani;
}
