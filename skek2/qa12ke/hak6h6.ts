// ≺⧼ ſɭэ ֭ſɭэ ʌ ֭ſɭᴜ ſɭэ ֭ſɭэ 🛣️ ⧽≻
import * as THREE from "three";
import { kf2QoxaK6h6, kf2K6h6Tanek, kf2K6h6Hapukek, type Kas2kantaQoxaK6h6 } from "./hak6h6/habakawe-katoma.js";
import { tlunakC2qHakek, flakK6h6Qoxa, kf2FlakHavem2, P2SOMANIC2Q, type C2qKek } from "./hak6h6/hac2q.js";
import { kf2NivelanS2qena, kf2KanaqL6daSakp6scasai, kf2SakL6da, F2KSAHAK,
  type K6h6Truo } from "./hak6h6/havem2.js";
import { K6H6ABORDASEFINI, K6H6ASEFINI,
  K6H6ATRUAP2SOMANI, K6H6AKMARL6DA, STUPARISERO, surGrid } from "./hak6h6/havecax2l.js";
import { kf2Haknece, tamc2kTap2L6da, tamc2kTap2Vem2 } from "./hak6h6/hapa12.js";
import { tamc2kBrakHal6da } from "./hak6h6/haqoxa.js";
import { qakaj2L6daEl, sukf2qiTap2nL6da, bokQakaj2L6da, tamc2kCatlaq,
  tamc2kHavem2, purigiVeb6kekajHavem2, type BrakaL6da } from "./hak6h6/veb6kek-havem2.js";
import { vepaqXalKozu, vepaqXalQoxaK6h6,
  vepaqKanaqCa1at6Xal, kf2EksteranP2somani,
  kf2SegmentajnHakek } from "./hak6h6/has2nasce.js";
import { kas2kantaHasoza, type Kas2kantaDitlakak, type Kas2kantaHasukf2qani } from "./hak6h6/hahunaq.js";

const FLAKQOX2N2K = new THREE.Matrix4();

interface K6h6Projekcio {
  saxeSefini: number;
  tlakakSefini: number;
  saxeL6da: number;
  tlakakL6da: number;
  hakek: { ax: number; az: number; dx: number; dz: number;
    sahakani: number; ken2qk2h2: number; akum: number }[];
}

const PROJEKTAMEMORO =
  new WeakMap<readonly ( readonly [ number, number ] )[], K6h6Projekcio>();

function projekcioDe( n2k: readonly ( readonly [ number, number ] )[] ): K6h6Projekcio {
  const vetlaqita = PROJEKTAMEMORO.get(n2k);
  if ( vetlaqita ) return vetlaqita;
  const hakek: K6h6Projekcio["hakek"] = [];
  let akum = 0o0;
  let saxeSefini = Infinity, tlakakSefini = -Infinity, saxeL6da = Infinity, tlakakL6da = -Infinity;
  for ( let n2kKek = 0o0; n2kKek < n2k.length - 0o1; n2kKek++ ) {
    const [ ax, az ] = n2k[ n2kKek ];
    const [ bx, bz ] = n2k[ n2kKek + 0o1 ];
    const dx = bx - ax, dz = bz - az;
    const sahakani = Math.hypot(dx, dz);
    if ( ax < saxeSefini ) saxeSefini = ax;
    if ( ax > tlakakSefini ) tlakakSefini = ax;
    if ( bx < saxeSefini ) saxeSefini = bx;
    if ( bx > tlakakSefini ) tlakakSefini = bx;
    if ( az < saxeL6da ) saxeL6da = az;
    if ( az > tlakakL6da ) tlakakL6da = az;
    if ( bz < saxeL6da ) saxeL6da = bz;
    if ( bz > tlakakL6da ) tlakakL6da = bz;
    if ( sahakani < 0o10 ** -0o6 ) continue;
    hakek.push({ ax, az, dx, dz, sahakani, ken2qk2h2: sahakani * sahakani, akum });
    akum += sahakani;
  }
  const phaka: K6h6Projekcio = { saxeSefini, tlakakSefini, saxeL6da, tlakakL6da, hakek };
  PROJEKTAMEMORO.set(n2k, phaka);
  return phaka;
}

function projekcioSurK6h6( n2k: readonly ( readonly [ number, number ] )[],
  pukazSefini: number, pukazL6da: number ): { akum: number; h6kuni: number } {
  let plosteq = Infinity, akumKek = 0o0;
  for ( const kek of projekcioDe(n2k).hakek ) {
    const qapahak = Math.max(0o0, Math.min(0o1,
      ( ( pukazSefini - kek.ax ) * kek.dx + ( pukazL6da - kek.az ) * kek.dz ) / kek.ken2qk2h2 ));
    const h6kuni = Math.hypot(pukazSefini - ( kek.ax + kek.dx * qapahak ),
      pukazL6da - ( kek.az + kek.dz * qapahak ));
    if ( h6kuni < plosteq ) { plosteq = h6kuni; akumKek = kek.akum + kek.sahakani * qapahak; }
  }
  return { akum: akumKek, h6kuni: plosteq };
}

function h6kuniAlK6h6( n2k: readonly ( readonly [ number, number ] )[],
  pukazSefini: number, pukazL6da: number, plosteqM: number ): number {
  const phaka = projekcioDe(n2k);
  if ( pukazSefini < phaka.saxeSefini - plosteqM || pukazSefini > phaka.tlakakSefini + plosteqM
    || pukazL6da < phaka.saxeL6da - plosteqM || pukazL6da > phaka.tlakakL6da + plosteqM ) return Infinity;
  let plosteq = Infinity;
  for ( const kek of phaka.hakek ) {
    const qapahak = Math.max(0o0, Math.min(0o1,
      ( ( pukazSefini - kek.ax ) * kek.dx + ( pukazL6da - kek.az ) * kek.dz ) / kek.ken2qk2h2 ));
    const h6kuni = Math.hypot(pukazSefini - ( kek.ax + kek.dx * qapahak ),
      pukazL6da - ( kek.az + kek.dz * qapahak ));
    if ( h6kuni < plosteq ) plosteq = h6kuni;
  }
  return plosteq;
}

const KEKUPSAZ = [ [ 0o0, 0o0 ], [ 0o1, 0o0 ], [ -0o1, 0o0 ], [ 0o0, 0o1 ], [ 0o0, -0o1 ] ];

// ⟨ ſȷɹƽ ʌ }ʃɹƽ 📃 ⟩
function kf2F2kL6da( sahak: number ): number {
  return Math.min(sahak, 0o600) / F2KSAHAK + Math.max(0o0, sahak - 0o600);
}

function kf2KozuL6da(
  ne1anesai: ( pukazSefini: number, pukazL6da: number ) => number,
  n2k: readonly ( readonly [ number, number ] )[],
  haveb6kek: readonly ( readonly [ number, number ] )[],
  tap2L6da: ( pukazSefini: number, pukazL6da: number ) => number,
  p2somani: number,
  psazSukf2q: ( pukazSefini: number, pukazL6da: number ) => number
): ( pukazSefini: number, pukazL6da: number ) => number {

  const haqar = haveb6kek.map(([ kx, kz ]) => {
    const projekcioVop2 = projekcioSurK6h6(n2k, kx, kz);
    return { x: kx, z: kz, akum: projekcioVop2.akum, h6kuni: projekcioVop2.h6kuni };
  }).filter(haqarKek => haqarKek.h6kuni <= p2somani + 0o1);

  return ( pukazSefini, pukazL6da ) => {
    const soza = ne1anesai( pukazSefini, pukazL6da ) + K6H6AKMARL6DA;
    const { akum } = projekcioSurK6h6(n2k, pukazSefini, pukazL6da);
    let psaz = -Infinity, teru = Infinity;
    for ( const haqarKek of haqar ) {
      const h6kuniKek = Math.abs(akum - haqarKek.akum);
      if ( h6kuniKek > K6H6ATRUAP2SOMANI + 0o2000 ) continue;
      const tap2L6daKek = tap2L6da( haqarKek.x, haqarKek.z );
      const margxo = Math.max(0o0, h6kuniKek - K6H6ATRUAP2SOMANI);
      psaz = Math.max(psaz, tap2L6daKek - kf2F2kL6da(margxo));
      teru = Math.min(teru, Math.max(tap2L6daKek + kf2F2kL6da(margxo),
        Math.min(tap2L6daKek + margxo, Math.max(...KEKUPSAZ.map(( [ raqa, kaq ] ) =>
          psazSukf2q(pukazSefini + raqa * p2somani, pukazL6da + kaq * p2somani))) + K6H6AKMARL6DA)));
    }

    const tseuni = psaz <= teru
      ? Math.max(psaz, Math.min(teru, soza))
      : ( psaz + teru ) / 0o2;
    return tseuni - K6H6AKMARL6DA;
  };
}

export function vepaqHak6h6(qena: THREE.Scene,
  defs: Kas2kantaDitlakak[],
  l6daSukf2q: ( pukazSefini: number, pukazL6da: number ) => number,
  dioritaPukek: THREE.MeshStandardMaterial,
  andezitaPukek: THREE.MeshStandardMaterial,
  haveb6kek: [ number, number ][] = [],
  hasukf2qani: Kas2kantaHasukf2qani = {}
): THREE.Vector3[] {
  const { tsasaSukf2q, mut6qSukf2q = l6daSukf2q, tamc2kHac2w2q,
    tamc2kHanece3e, tamc2kHas2sabo, tamc2kHap2somani } = hasukf2qani;

  const psazSukf2q: ( pukazSefini: number, pukazL6da: number ) => number = tsasaSukf2q
    ? ( pukazSefini, pukazL6da ) => {
        const mut6q = mut6qSukf2q(pukazSefini, pukazL6da);
        const tsasa = tsasaSukf2q(pukazSefini, pukazL6da);
        if ( tsasa <= -Infinity ) return mut6q;

        if ( mut6q < tsasa ) return Infinity;
        return mut6q;
      }
    : mut6qSukf2q;
  const samples: THREE.Vector3[] = [];
  const { teruPukek, bordaPukek } = kf2K6h6Hapukek(dioritaPukek, andezitaPukek, -0o2, -0o2, -0o1, -0o1);

  const habakaweKatoma = kf2QoxaK6h6();

  purigiVeb6kekajHavem2();

  const qakaj2L6daK2pa = bokQakaj2L6da();
  const k6h6S2qena = defs.map(def => {
    const hasiitsii = kf2K6h6Tanek(def.w, teruPukek, bordaPukek);
    const p2somani = kf2EksteranP2somani(hasiitsii);
    const ne1anesai = def.l6daSukf2q || l6daSukf2q;
    const pudalla = def.xaha === true || def.capat6 === true;

    const s2qena = pudalla ? null : kf2NivelanS2qena(def.pts, p2somani, ne1anesai, tsasaSukf2q);
    return { p2somani, l6daJe: ( px: number, pz: number ): number => {
      if ( s2qena ) return s2qena.l6daJe(projekcioSurK6h6(def.pts, px, pz).akum);
      return ne1anesai(px, pz) + K6H6AKMARL6DA;
    } };
  });
  for ( const [ kx, kz ] of haveb6kek ) {
    const ca3aq = tamc2kCatlaq(kx, kz);
    const knece = kf2Haknece(tamc2kHac2w2q?.get(ca3aq) ?? [],
      tamc2kHanece3e?.get(ca3aq), tamc2kHas2sabo?.get(ca3aq) ?? 0o0,
      tamc2kHap2somani?.get(ca3aq));
    const brakajHal6da: BrakaL6da[] = knece.map(kneceKek => {

      const px = kx + kneceKek.ux * ( K6H6ATRUAP2SOMANI + 0o20 );
      const pz = kz + kneceKek.uz * ( K6H6ATRUAP2SOMANI + 0o20 );
      let plosteq = Infinity, l6da = NaN;
      for ( let defsKek = 0o0; defsKek < defs.length; defsKek++ ) {
        const plosteqTsof = k6h6S2qena[ defsKek ].p2somani + 0o1;
        const h6kuni = h6kuniAlK6h6(defs[ defsKek ].pts, px, pz, plosteqTsof);
        if ( h6kuni > plosteqTsof ) continue;
        if ( h6kuni < plosteq ) { plosteq = h6kuni; l6da = k6h6S2qena[ defsKek ].l6daJe(px, pz); }
      }

      if ( !Number.isFinite(l6da) )
        l6da = tamc2kBrakHal6da(kx, kz, [ [ kneceKek.ux, kneceKek.uz ] ], [ kneceKek.p2somani ], l6daSukf2q)[ 0o0 ]
          + K6H6AKMARL6DA;
      return { ux: kneceKek.ux, uz: kneceKek.uz, l6da: surGrid(l6da), p2somani: kneceKek.p2somani };
    });

    const s2t2bakano = tamc2kTap2L6da(kx, kz, knece, l6daSukf2q);

    const qakaj2L6da = qakaj2L6daEl(qakaj2L6daK2pa, kx, kz);
    tamc2kHavem2.set(ca3aq, { x: kx, z: kz,
      l6da: qakaj2L6da ?? sukf2qiTap2nL6da(brakajHal6da, s2t2bakano),
      knece: brakajHal6da });
  }
  const tap2L6daJeVeb6kek = ( pukazSefini: number, pukazL6da: number ): number => {
    const ca3aq = tamc2kCatlaq(pukazSefini, pukazL6da);
    const reg = tamc2kHavem2.get(ca3aq);
    if ( reg ) return reg.l6da;
    const knece = kf2Haknece(tamc2kHac2w2q?.get(ca3aq) ?? [],
      tamc2kHanece3e?.get(ca3aq), tamc2kHas2sabo?.get(ca3aq) ?? 0o0,
      tamc2kHap2somani?.get(ca3aq));
    return surGrid(tamc2kTap2Vem2(pukazSefini, pukazL6da, knece, l6daSukf2q).l6da);
  };

  const pa12Je = tap2L6daJeVeb6kek;

  const kapoHal6da = new Map<Kas2kantaDitlakak, { saxeni: number | null; tlakak: number | null }>();

  const c2qjHakek: C2qKek[] = [];

  for ( const def of defs ) {
    const krudaAlt = def.l6daSukf2q || l6daSukf2q;

    const hasiitsii = kf2K6h6Tanek(def.w, teruPukek, bordaPukek);
    const p6scaP2somani = kf2EksteranP2somani(hasiitsii);
    const defAlt = def.xaha === true
      ? kf2KozuL6da(krudaAlt, def.pts, haveb6kek, tap2L6daJeVeb6kek, p6scaP2somani,
        ( pukazSefini, pukazL6da ) => Math.max(mut6qSukf2q(pukazSefini, pukazL6da), tsasaSukf2q?.(pukazSefini, pukazL6da) ?? -Infinity))
      : krudaAlt;
    if ( def.xaha === true ) def.kozuL6da = defAlt;
    const defT6lima = def.mut6qSukf2q ?? psazSukf2q;
    kapoHal6da.set( def, { saxeni: null, tlakak: null } );
    const kf2K6h6Tlakak = ( saxeni: number | null, tlakakani: number | null ): void => {
      const teruni = kapoHal6da.get(def)!;
      teruni.saxeni = saxeni;
      teruni.tlakak = tlakakani;
    };
    if ( def.capat6 === true ) {
      let xaqadi: number | null = null, z2hak: number | null = null;

      const t2bakanoPa12Tlakak = ( pto: [ number, number ] ): number | null => {
        for ( const [ veb6kekSefini, veb6kekL6da ] of haveb6kek ) {
          if ( Math.hypot(pto[0o0] - veb6kekSefini, pto[0o1] - veb6kekL6da) > K6H6ATRUAP2SOMANI ) continue;
          return pa12Je(veb6kekSefini, veb6kekL6da);
        }
        return null;
      };
      const unuaPa12 = t2bakanoPa12Tlakak(def.pts[0o0]);
      const tlakakaiPa12 = t2bakanoPa12Tlakak(def.pts[def.pts.length - 0o1]);

      const stupaL6da = ( pukazSefini: number, pukazL6da: number ): number => {
        const b6qaiQafej2 = t2bakanoPa12Tlakak([ pukazSefini, pukazL6da ]);
        if ( b6qaiQafej2 !== null ) return b6qaiQafej2 - STUPARISERO - K6H6AKMARL6DA;
        return defAlt(pukazSefini, pukazL6da);
      };

      const mut6qKozu = ( ax: number, az: number, bx: number, bz: number ): number => {
        const sahakani = Math.hypot(bx - ax, bz - az);
        if ( sahakani < 0o1/0o10 ) return -Infinity;
        const latSefini = -( bz - az ) / sahakani * p6scaP2somani;
        const latL6da = ( bx - ax ) / sahakani * p6scaP2somani;
        let kozu = -Infinity;
        for ( const qapahak of [ 0o0, 0o1/0o2, 0o1 ] ) {
          const px = ax + ( bx - ax ) * qapahak, pz = az + ( bz - az ) * qapahak;
          for ( const vek2fe of [ -0o1, 0o0, 0o1 ] ) {
            const mut6q = defT6lima(px + latSefini * vek2fe, pz + latL6da * vek2fe);
            if ( !Number.isFinite(mut6q) ) continue;
            const tsasa = tsasaSukf2q?.(px + latSefini * vek2fe, pz + latL6da * vek2fe) ?? -Infinity;

            const levigita = Math.min(mut6q + K6H6AKMARL6DA + STUPARISERO,
              tsasa - K6H6AKMARL6DA);
            kozu = Math.max(kozu, mut6q + K6H6AKMARL6DA, levigita);
          }
        }
        return kozu;
      };
      const stupajHal6da: number[] = [];
      const tlakakaiVecax2l = def.pts.length - 0o2;
      for ( let ptsKek = 0o0; ptsKek < def.pts.length - 0o1; ptsKek++ ) {
        const [ ax, az ] = def.pts[ptsKek], [ bx, bz ] = def.pts[ptsKek + 0o1];
        const sost2 = stupaL6da(( ax + bx ) / 0o2, ( az + bz ) / 0o2);
        stupajHal6da.push(Math.max(sost2, mut6qKozu(ax, az, bx, bz)));
      }

      if ( tlakakaiVecax2l >= 0o0 ) {
        if ( unuaPa12 !== null ) stupajHal6da[0o0] = Math.max(stupajHal6da[0o0],
          defAlt(def.pts[0o0][0o0], def.pts[0o0][0o1]));
        if ( tlakakaiPa12 !== null ) stupajHal6da[tlakakaiVecax2l] = Math.max(stupajHal6da[tlakakaiVecax2l],
          defAlt(def.pts[tlakakaiVecax2l + 0o1][0o0], def.pts[tlakakaiVecax2l + 0o1][0o1]));
      }
      for ( let ptsKek = 0o0; ptsKek < def.pts.length - 0o1; ptsKek++ ) {
        const [ n2kSaxeSefini, n2kSaxeL6da ] = def.pts[ptsKek];
        const [ n2kTlakakSefini, n2kTlakakL6da ] = def.pts[ptsKek + 0o1];
        const fala = ptsKek + 0o1 < stupajHal6da.length ? stupajHal6da[ptsKek] - stupajHal6da[ptsKek + 0o1] : 0o0;
        const tseuni = vepaqKanaqCa1at6Xal(n2kSaxeSefini, n2kSaxeL6da, n2kTlakakSefini, n2kTlakakL6da, hasiitsii, K6H6ASEFINI,
          () => stupajHal6da[ptsKek], defT6lima, habakaweKatoma, fala);
        if ( tseuni ) {
          if ( xaqadi === null ) xaqadi = tseuni.xaqadi;
          z2hak = tseuni.z2hak;
        }
        tlunakHapx01o(samples, n2kSaxeSefini, n2kSaxeL6da, n2kTlakakSefini, n2kTlakakL6da, defAlt);
      }
      kf2K6h6Tlakak(xaqadi, z2hak);
      continue;
    }

    const s2qena = def.xaha === true
      ? null
      : kf2NivelanS2qena(def.pts, p6scaP2somani, defAlt, tsasaSukf2q,
        haveb6kek.map(([ pukazSefini, pukazL6da ]) => ( { x: pukazSefini, z: pukazL6da, l6da: pa12Je(pukazSefini, pukazL6da) } )));

    const hah6k6: K6h6Truo[] = [];
    if ( s2qena ) {
      let akumSahakani = 0o0;
      for ( let ptsKek = 0o0; ptsKek < def.pts.length - 0o1; ptsKek++ ) {
        const [ n2kSaxeSefini, n2kSaxeL6da ] = def.pts[ ptsKek ], [ n2kTlakakSefini, n2kTlakakL6da ] = def.pts[ ptsKek + 0o1 ];
        const sahakani2 = Math.hypot(n2kTlakakSefini - n2kSaxeSefini, n2kTlakakL6da - n2kSaxeL6da);
        if ( sahakani2 < 0o1 ) continue;
        for ( const [ h6kuniSaxe, h6kuniTlakak, vepaquPec ] of
          kf2SegmentajnHakek(n2kSaxeSefini, n2kSaxeL6da, n2kTlakakSefini, n2kTlakakL6da, sahakani2, haveb6kek) )
          if ( !vepaquPec ) hah6k6.push({ sahakaniSaxe: akumSahakani + h6kuniSaxe, sahakaniTlakak: akumSahakani + h6kuniTlakak });
        akumSahakani += sahakani2;
      }
    }
    const hacaqasahax = s2qena ? kf2KanaqL6daSakp6scasai(s2qena, hah6k6, p6scaP2somani, mut6qSukf2q) : [];

    const flakHavem2 = kf2FlakHavem2(def.pts, haveb6kek, p6scaP2somani);
    let akum = 0o0;
    for ( let ptsKek = 0o1; ptsKek < def.pts.length - 0o1; ptsKek++ ) {
      const ne3ak2 = def.pts[ ptsKek - 0o1 ], cutlu = def.pts[ ptsKek ], ksoz = def.pts[ ptsKek + 0o1 ];
      const sahakaniSaxe = Math.hypot(cutlu[ 0o0 ] - ne3ak2[ 0o0 ], cutlu[ 0o1 ] - ne3ak2[ 0o1 ]);
      const sahakaniTlakak = Math.hypot(ksoz[ 0o0 ] - cutlu[ 0o0 ], ksoz[ 0o1 ] - cutlu[ 0o1 ]);
      akum += sahakaniSaxe;
      if ( flakHavem2[ ptsKek ] !== null || sahakaniSaxe < 0o1/0o10 || sahakaniTlakak < 0o1/0o1000 ) continue;
      const u1x = ( cutlu[ 0o0 ] - ne3ak2[ 0o0 ] ) / sahakaniSaxe, u1z = ( cutlu[ 0o1 ] - ne3ak2[ 0o1 ] ) / sahakaniSaxe;
      const uiix = ( ksoz[ 0o0 ] - cutlu[ 0o0 ] ) / sahakaniTlakak, u2z = ( ksoz[ 0o1 ] - cutlu[ 0o1 ] ) / sahakaniTlakak;
      const tafkaq = Math.abs(Math.atan2(u1x * u2z - u1z * uiix, u1x * uiix + u1z * u2z));
      if ( tafkaq < 0o1/0o20 ) continue;
      let enTruo = false;
      for ( const [ kx, kz ] of haveb6kek ) {
        if ( Math.hypot(cutlu[ 0o0 ] - kx, cutlu[ 0o1 ] - kz ) < K6H6ATRUAP2SOMANI + 0o10 ) {
          enTruo = true; break;
        }
      }
      if ( enTruo ) continue;

      c2qjHakek.push({ x: cutlu[ 0o0 ], z: cutlu[ 0o1 ],
        sost2: Math.atan2(u1z - u2z, u1x - uiix), gamo: tafkaq,
        teru: s2qena ? kf2SakL6da(hacaqasahax, akum) ?? s2qena.l6daJe(akum)
          : defAlt(cutlu[ 0o0 ], cutlu[ 0o1 ]) + K6H6AKMARL6DA,
        p2somani: def.w / 0o2, p6sca: p6scaP2somani });
    }
    let xaqadi: number | null = null, z2hak: number | null = null;
    let saxeni = 0o0;
    for ( let ptsKek = 0o0; ptsKek < def.pts.length - 0o1; ptsKek++ ) {
      const [ n2kSaxeSefini, n2kSaxeL6da ] = def.pts[ptsKek];
      const [ n2kTlakakSefini, n2kTlakakL6da ] = def.pts[ptsKek + 0o1];
      const sahakani = Math.hypot(n2kTlakakSefini - n2kSaxeSefini, n2kTlakakL6da - n2kSaxeL6da);
      if ( sahakani < 0o1 ) continue;
      const ndx = ( n2kTlakakSefini - n2kSaxeSefini ) / sahakani, ndz = ( n2kTlakakL6da - n2kSaxeL6da ) / sahakani;
      const flakKatoma: Kas2kantaQoxaK6h6 = { ...habakaweKatoma, tlunakani(zace, pukek, qox2n2k) {
        zace.applyMatrix4(qox2n2k);
        flakK6h6Qoxa(zace, def.pts[ptsKek], def.pts[ptsKek + 0o1], flakHavem2[ptsKek] ?? 0o0, flakHavem2[ptsKek + 0o1] ?? 0o0, saxeni);
        habakaweKatoma.tlunakani(zace, pukek, FLAKQOX2N2K);
      } };
      for ( const [ h6kuniSaxe, h6kuniTlakak, vepaquPec ] of kf2SegmentajnHakek(n2kSaxeSefini, n2kSaxeL6da, n2kTlakakSefini, n2kTlakakL6da, sahakani, haveb6kek) ) {
        const px1 = n2kSaxeSefini + ndx * h6kuniSaxe, pz1 = n2kSaxeL6da + ndz * h6kuniSaxe;
        const px2 = n2kSaxeSefini + ndx * h6kuniTlakak, pz2 = n2kSaxeL6da + ndz * h6kuniTlakak;
        if ( vepaquPec ) {
          const tseuni = s2qena
            ? vepaqXalQoxaK6h6(px1, pz1, px2, pz2, saxeni + h6kuniSaxe, saxeni + h6kuniTlakak, hasiitsii,
              hacaqasahax, flakKatoma, K6H6ASEFINI, defT6lima)
            : vepaqXalKozu(px1, pz1, px2, pz2, hasiitsii, K6H6ASEFINI, defAlt, defT6lima, flakKatoma);
          if ( tseuni ) {
            if ( xaqadi === null ) xaqadi = tseuni.xaqadi;
            z2hak = tseuni.z2hak;
          }
          continue;
        }

        const sost2Sefini = ( px1 + px2 ) / 0o2, sost2L6da = ( pz1 + pz2 ) / 0o2;
        const tamc2kTeru = s2qena
          ? s2qena.l6daJe(saxeni + ( h6kuniSaxe + h6kuniTlakak ) / 0o2)
          : Math.max(defAlt(sost2Sefini, sost2L6da)) + 0o1 + K6H6ASEFINI;
        kas2kantaHasoza.push({ x1: px1, z1: pz1, x2: px2, z2: pz2, p2somani: p6scaP2somani,
          y0: tamc2kTeru, y1: tamc2kTeru });
      }
      tlunakHapx01o(samples, n2kSaxeSefini, n2kSaxeL6da, n2kTlakakSefini, n2kTlakakL6da, defAlt);
      saxeni += sahakani;
    }
    kf2K6h6Tlakak(xaqadi, z2hak);
  }

  const tlakakvek2fe = new Map<string, number>();
  for ( const def of defs ) {
    if ( def.pts.length < 0o2 || def.hateruni !== true ) continue;
    for ( const pto of [ def.pts[0o0], def.pts[def.pts.length - 0o1] ] ) {
      const ca3aq = pto[0o0] + "," + pto[0o1];
      tlakakvek2fe.set(ca3aq, ( tlakakvek2fe.get(ca3aq) ?? 0o0 ) + 0o1);
    }
  }
  const kapoVidita: [ number, number ][] = [];
  for ( const def of defs ) {
    if ( def.pts.length < 0o2 || def.hateruni !== true || def.capat6 === true ) continue;
    const teruni = kapoHal6da.get( def );
    const hatlakakani: [ [ number, number ], [ number, number ], number | null ][] = [
      [ def.pts[0o0], def.pts[0o1], teruni?.saxeni ?? null ],
      [ def.pts[def.pts.length - 0o1], def.pts[def.pts.length - 0o2], teruni?.tlakak ?? null ],
    ];
    for ( const [ tlakakani, tsiike, teruY ] of hatlakakani ) {
      const dx = tlakakani[0o0] - tsiike[0o0], dz = tlakakani[0o1] - tsiike[0o1];
      const direktaSahakani = Math.hypot( dx, dz );
      if ( direktaSahakani < 0o1 ) continue;
      if ( ( tlakakvek2fe.get(tlakakani[0o0] + "," + tlakakani[0o1]) ?? 0o0 ) > 0o1 ) continue;
      if ( kapoVidita.some(([ vx, vz ]) => Math.hypot(tlakakani[0o0] - vx, tlakakani[0o1] - vz) < 0o1) ) continue;
      let enTruo = false;
      for ( const [ veb6kekSefini, veb6kekL6da ] of haveb6kek ) {
        if ( Math.hypot(tlakakani[0o0] - veb6kekSefini, tlakakani[0o1] - veb6kekL6da) < K6H6ATRUAP2SOMANI + 0o1 ) { enTruo = true; break; }
      }
      if ( enTruo ) continue;
      kapoVidita.push([ tlakakani[0o0], tlakakani[0o1] ]);
      const defAlt = def.l6daSukf2q || l6daSukf2q;
      c2qjHakek.push({ x: tlakakani[ 0o0 ], z: tlakakani[ 0o1 ],
        sost2: Math.atan2(dz, dx), gamo: P2SOMANIC2Q,
        p2somani: def.w / 0o2, p6sca: def.w / 0o2 + K6H6ABORDASEFINI,
        teru: teruY ?? defAlt(tlakakani[ 0o0 ], tlakakani[ 0o1 ]) + K6H6AKMARL6DA });
    }
  }

  tlunakC2qHakek(habakaweKatoma, c2qjHakek, teruPukek, bordaPukek, psazSukf2q);

  habakaweKatoma.veb6kek(qena, false);
  return samples;
}

function tlunakHapx01o( samples: THREE.Vector3[], n2kSaxeSefini: number, n2kSaxeL6da: number,
  n2kTlakakSefini: number, n2kTlakakL6da: number, teruSukf2q: ( pukazSefini: number, pukazL6da: number ) => number ): void {
  const sahakani = Math.hypot(n2kTlakakSefini - n2kSaxeSefini, n2kTlakakL6da - n2kSaxeL6da);
  const k2fe = Math.max(0o1, Math.round(sahakani / 0o200));
  for ( let k2feKek = 0o0; k2feKek <= k2fe; k2feKek++ ) {
    const qapahak = k2feKek / k2fe;
    const sx = n2kSaxeSefini + ( n2kTlakakSefini - n2kSaxeSefini ) * qapahak;
    const sz = n2kSaxeL6da + ( n2kTlakakL6da - n2kSaxeL6da ) * qapahak;
    samples.push(new THREE.Vector3(sx, teruSukf2q(sx, sz), sz));
  }
}
