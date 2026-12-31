// ≺⧼ ʃᴜ j͐ʃɹ ʌ ſ͕ɭɜ ı],ɹ }ʃɹƽŋԏ͕ 🗺️ ⧽≻

import * as THREE from "three";
import { vepaqPaq } from "../../../skek2/hapaq/satalaj-hapaq.js";
import { HAVEM2K2FE } from "../../../skek2/hapaq/satalaj/hahunaq.js";
import { vepaqHxeuxfoHatoxemani } from "../../../skek2/hapaq/hx0xfa/hahufwuk2.js";
import { vepaqKekufxeso } from "../../../skek2/w2ta/kubes.js";
import { vepaqCaqa1asa } from "../../../skek2/w2ta/caqa1asa.js";
import { vepaqSlafKawoniQoxa } from "../../../skek2/qa12ke/hak6h6/neteru-pukaz.js";
import { SEXIKUBESKA5IK } from "../../../kanta/nala/qox2n2k/sexi-qox2n2k.js";
import { kf2T6g6Pukek, kf2T6hnaPukek } from "../../../skek2/p6kpu/pukek.js";
import { vepaqHak6h6 } from "../../../skek2/qa12ke/hak6h6.js";
import { K6H6AAKVAKLARANCO, K6H6AEKSTERAP2SOMANI, K6H6AKMARL6DA,
  K6H6ATRUAP2SOMANI, surGrid } from "../../../skek2/qa12ke/hak6h6/havecax2l.js";
import { k6h6Teru as k6h6TeruBaza } from "../../../skek2/qa12ke/hak6h6/haqoxa.js";
import { vepaqIntersekcajHapa12 } from "../../../skek2/qa12ke/hak6h6/hapa12.js";
import { t2bakanoK6h6Veb6kek } from "../../../skek2/qa12ke/k6h6-caxlefkakai.js";
import { vepaqQakaj2 } from "../../../skek2/qa12ke/qakaj2.js";
import { scac6K6h6Tlakak } from "../../../skek2/qa12ke/hak6h6/scac6.js";
import { kf2Qakaj2Ca1at6 } from "../../../skek2/qa12ke/qakaj2/hatona.js";

import { tsasaTseuni, tsasaVem2ECsaRa, tsekeTsasa, mut6qL6da } from "./1asa.js";
import { kagani3d, qox2n2kGrupo3D, k6h6Grupo3D, YTROIGO } from "./p6kpu.js";
import { tsekeMo } from "./kix2-ka5ik.js";
import type { Qox2n2kB6vakanta } from "../../../kanta/nala/qox2n2k/hahunaq.js";
import type { Knat6keqanuKuba, Knat6keqanuK6h6N2k, Knat6keqanuTap2S2qena } from "../../../kanta/nala/kaxte/hahunaq.js";
import type { K6h6N2k } from "../../../skek2/qa12ke/k6h6-caxlefkakai.js";
import type { Kas2kantaDitlakak } from "../../../skek2/qa12ke/hak6h6/hahunaq.js";
import type { HxeuxfaRaqa } from "../../../skek2/hapaq/hx0xfa/hahunaq.js";
import type { KekufxesoRaqa } from "../../../skek2/w2ta/kubes.js";

// ⟪ ſɭᴜ ſןᴜ 📃 ⟫

export let qox2n2k3DPaq: THREE.Object3D[] = [];

function KaganiSkeK2(SkeK2G: THREE.Object3D): THREE.Scene {
  return SkeK2G as THREE.Scene;
}

function NeVefalTonaHate(hate2: THREE.Object3D): void {
  while ( hate2.children.length ) {
    const K2feM = hate2.children.pop() as THREE.Object3D;
    K2feM.traverse(( Oxemani ) => {
      const mesa = Oxemani as THREE.Mesh;
      if ( mesa.geometry ) mesa.geometry.dispose();
      if ( mesa.material ) {
        const MatoCsaRa = Array.isArray(mesa.material) ? mesa.material : [ mesa.material ];
        for ( const mat of MatoCsaRa ) mat.dispose();
      }
    });
    if ( K2feM.parent ) K2feM.parent.remove(K2feM);
  }
}

// ≺⧼ ſɭэ ᶗ‹ 📃 ⧽≻

interface Krad3DLigo {

  vidotajHaqox2n2k: () => { vecax2lani: number; b6vakanta: Qox2n2kB6vakanta; ofsX: number; ofsZ: number }[];
  dioritaPukek: () => THREE.MeshStandardMaterial;
  ORAPUKEK: THREE.MeshStandardMaterial;
  hakaxte: () => Knat6keqanuKuba[];
  hak6h6: () => Knat6keqanuK6h6N2k[];
  haqakaj2: () => Knat6keqanuTap2S2qena[];
  sukf2qitaK6h6: () => number;
  sukf2qitaN2k: () => number;
  sukf2qitaQakaj2: () => number;
}
let vidotajHaqox2n2k: () => { vecax2lani: number; b6vakanta: Qox2n2kB6vakanta; ofsX: number; ofsZ: number }[]
  = () => [];
let dioritaPukek: () => THREE.MeshStandardMaterial;
let ORAPUKEK: THREE.MeshStandardMaterial;
let hakaxte: () => Knat6keqanuKuba[];
let hak6h6: () => Knat6keqanuK6h6N2k[];
let haqakaj2: () => Knat6keqanuTap2S2qena[];
let sukf2qitaK6h6: () => number = () => 0o0;
let sukf2qitaN2k: () => number = () => -0o1;
let sukf2qitaQakaj2: () => number = () => 0o0;

export function c2kQox2n2k3D(C2kLigo: Krad3DLigo): void {
  dioritaPukek = C2kLigo.dioritaPukek;
  vidotajHaqox2n2k = C2kLigo.vidotajHaqox2n2k;
  ORAPUKEK = C2kLigo.ORAPUKEK;
  hakaxte = C2kLigo.hakaxte;
  hak6h6 = C2kLigo.hak6h6; haqakaj2 = C2kLigo.haqakaj2;
  sukf2qitaK6h6 = C2kLigo.sukf2qitaK6h6;
  sukf2qitaN2k = C2kLigo.sukf2qitaN2k;
  sukf2qitaQakaj2 = C2kLigo.sukf2qitaQakaj2;
}

// ⟪ ſɭᴜ ſןᴜ 📏 ⟫

function mut6q3D(N2kX: number, N2kZ: number): number {
  return mut6qL6da(N2kX, N2kZ) * YTROIGO;
}

function tsasaVem23D(N2kX: number, N2kZ: number): number {
  const vem2 = tsasaVem2ECsaRa(N2kX, N2kZ);
  return vem2 === null ? -Infinity : vem2 * YTROIGO;
}

function tsasaTlakak3D(N2kX: number, N2kZ: number): number {
  const vem2 = tsasaVem23D(N2kX, N2kZ);
  return vem2 === -Infinity ? -Infinity : vem2 + K6H6AAKVAKLARANCO * YTROIGO;
}

// ⟪ ſɭᴜ ſןᴜ 📏 ⟫

const VEB6KEKAKLINO = 0o1/0o4;
const VEB6KEKARADIUSO = Math.hypot(K6H6ATRUAP2SOMANI, K6H6AEKSTERAP2SOMANI);
const VEB6KEKACELO = 0o2000;

function c2kanuK6h6(SkeK2V: Knat6keqanuK6h6N2k): { OxemaniA: K6h6N2k; SkeK2B: K6h6N2k } | null {
  if ( !tsasaTseuni || SkeK2V.n2k.length < 0o2 ) return null;
  const OxemaniA = SkeK2V.n2k[0o0], SkeK2B = SkeK2V.n2k[SkeK2V.n2k.length - 0o1];
  const tsasa = tsekeTsasa;
  if ( tsasa(OxemaniA[0o0], OxemaniA[0o1]) || tsasa(SkeK2B[0o0], SkeK2B[0o1]) ) return null;
  const sahakani = Math.hypot(SkeK2B[0o0] - OxemaniA[0o0], SkeK2B[0o1] - OxemaniA[0o1]);
  if ( sahakani < 0o1000 ) return null;
  const hapxeutso = Math.max(0o10, Math.round(sahakani / 0o100));
  let hatsasa = 0o0;
  for ( let BaHaSkeK2 = 0o0; BaHaSkeK2 <= hapxeutso; BaHaSkeK2++ ) {
    const KsoT = BaHaSkeK2 / hapxeutso;
    if ( tsasa(OxemaniA[0o0] + ( SkeK2B[0o0] - OxemaniA[0o0] ) * KsoT, OxemaniA[0o1] + ( SkeK2B[0o1] - OxemaniA[0o1] ) * KsoT) ) hatsasa++;
  }
  if ( hatsasa / ( hapxeutso + 0o1 ) < 0o2/0o5 ) return null;
  return { OxemaniA, SkeK2B };
}

export function vepaqTom6K6h6CsaRa3D(): void {
  if ( !k6h6Grupo3D ) return;
  const grupo3D = k6h6Grupo3D;
  NeVefalTonaHate(k6h6Grupo3D);
  const mut6qL6da = ( N2kX: number, N2kZ: number ): number => mut6q3D(N2kX, N2kZ);
  const k6h6Teru = ( N2kX: number, N2kZ: number, Sukf2qita: number ): number =>
    k6h6TeruBaza(N2kX, N2kZ, Sukf2qita, mut6qL6da);
// ⟪ ſɭэ ֭ſɭэ 📃 ⟫

  const VoP2CsaRa: Kas2kantaDitlakak[] = [];
  for ( const SkeK2V of hak6h6() ) {
    if ( !SkeK2V.n2k || SkeK2V.n2k.length < 0o2 ) continue;
    const Sukf2qita = SkeK2V.sefini || 0o340;
    const vop2ni: Kas2kantaDitlakak = { pts: SkeK2V.n2k.map(SkeK2P => [ SkeK2P[0o0], SkeK2P[0o1] ] as K6h6N2k),
      w: Sukf2qita / 0o2, hateruni: true };
    const c2kanu = c2kanuK6h6(SkeK2V);
    if ( c2kanu ) {
      const ay = k6h6Teru(c2kanu.OxemaniA[0o0], c2kanu.OxemaniA[0o1], Sukf2qita);
      const by = k6h6Teru(c2kanu.SkeK2B[0o0], c2kanu.SkeK2B[0o1], Sukf2qita);
      const N2kXD = c2kanu.SkeK2B[0o0] - c2kanu.OxemaniA[0o0], N2kZD = c2kanu.SkeK2B[0o1] - c2kanu.OxemaniA[0o1];
      const ken2qk2h2 = N2kXD * N2kXD + N2kZD * N2kZD || 0o1;
      vop2ni.l6daSukf2q = ( N2kX: number, N2kZ: number ) => {
        const KsoT = Math.max(0o0, Math.min(0o1, ( ( N2kX - c2kanu.OxemaniA[0o0] ) * N2kXD + ( N2kZ - c2kanu.OxemaniA[0o1] ) * N2kZD ) / ken2qk2h2));
        return ay + ( by - ay ) * KsoT - K6H6AKMARL6DA;
      };
    }
    VoP2CsaRa.push(vop2ni);
  }
  const JeK2fe = VoP2CsaRa.length;
// ⟪ ſɭэ ֭ſɭэ 🏙️ ⟫

  const KRADAK6H6ASEFINI = 0o160;
  for ( const qox2n2k of vidotajHaqox2n2k() ) {
    const ofsX = qox2n2k.ofsX, ofsZ = qox2n2k.ofsZ;
    for ( const SkeK2R of qox2n2k.b6vakanta.hak6h6 ) {
      if ( SkeK2R.kuk ) continue;
      const pts: K6h6N2k[] = SkeK2R.kanto === "EW"
        ? [ [ ofsX + SkeK2R.l6, ofsZ + SkeK2R.haxekuxa ], [ ofsX + SkeK2R.sai, ofsZ + SkeK2R.haxekuxa ] ]
        : [ [ ofsX + SkeK2R.haxekuxa, ofsZ + SkeK2R.l6 ], [ ofsX + SkeK2R.haxekuxa, ofsZ + SkeK2R.sai ] ];
      VoP2CsaRa.push({ pts, w: KRADAK6H6ASEFINI, hateruni: false });
    }
    for ( const han2k of qox2n2k.b6vakanta.hak6h6Fkabe ) {
      VoP2CsaRa.push({ pts: han2k.map(( [ raqa, kaq ] ): K6h6N2k => [ ofsX + raqa, ofsZ + kaq ]), w: KRADAK6H6ASEFINI, hateruni: true });
    }
    for ( const KuMuS2k61o of qox2n2k.b6vakanta.hatohtanu ) {
      VoP2CsaRa.push({ pts: [ [ ofsX + KuMuS2k61o.l6[0o0], ofsZ + KuMuS2k61o.l6[0o1] ],
        [ ofsX + KuMuS2k61o.sai[0o0], ofsZ + KuMuS2k61o.sai[0o1] ] ], w: KRADAK6H6ASEFINI, hateruni: false });
    }
  }
// ⟪ ſɭэ ֭ſɭэ 🧲 ⟫

  const Qakaj2LandaCsaRa: { N2kX: number; N2kZ: number }[] = haqakaj2().map(SkeK2D => {
    const s2sabo = SkeK2D.s2sabo ?? 0o0;
    return { N2kX: SkeK2D.x + Math.sin(s2sabo) * ( SkeK2D.jufu / 0o2 ),
      N2kZ: SkeK2D.z + Math.cos(s2sabo) * ( SkeK2D.jufu / 0o2 ) };
  });
  if ( JeK2fe > 0o0 ) {
    const ne3ak2 = t2bakanoK6h6Veb6kek(
      VoP2CsaRa.map(SkeK2D => ( { n2k: SkeK2D.pts, sefini: 0o2 * SkeK2D.w } )), haqakaj2());
    const XahaHakxawa: K6h6N2k[] = ne3ak2.map(C2kLigo => [ C2kLigo.x, C2kLigo.z ] as K6h6N2k);
    for ( let BaHaSkeK2 = 0o0; BaHaSkeK2 < JeK2fe; BaHaSkeK2++ ) {
      const has2tonome = VoP2CsaRa.filter(( QoNe, BaHaSkeK2Du ) => BaHaSkeK2Du !== BaHaSkeK2).map(SkeK2D => SkeK2D.pts);
      VoP2CsaRa[BaHaSkeK2] = { ...VoP2CsaRa[BaHaSkeK2],
        pts: scac6K6h6Tlakak(VoP2CsaRa[BaHaSkeK2].pts, XahaHakxawa,
          Qakaj2LandaCsaRa.map(SkeK2P => ( { x: SkeK2P.N2kX, z: SkeK2P.N2kZ } )), has2tonome) };
    }
  }
// ⟪ ſɭᴜ ſןᴜ 📏 ⟫

  const k6h6Catsara = VoP2CsaRa.map(SkeK2D => ( { n2k: SkeK2D.pts, sefini: 0o2 * SkeK2D.w } ));
  const haveb6kek = t2bakanoK6h6Veb6kek(k6h6Catsara, haqakaj2());
  const hatsiq = new Map<string, { N2kX: number; N2kZ: number; l6da: number }[]>();
  for ( const C2kLigo of haveb6kek ) {
    const l6da = surGrid(k6h6Teru(C2kLigo.x, C2kLigo.z, 0o2 * K6H6AEKSTERAP2SOMANI)) - K6H6AKMARL6DA;
    const ca3aq = Math.floor(C2kLigo.x / VEB6KEKACELO) + "," + Math.floor(C2kLigo.z / VEB6KEKACELO);
    const oxemani = hatsiq.get(ca3aq) ?? [];
    oxemani.push({ N2kX: C2kLigo.x, N2kZ: C2kLigo.z, l6da });
    hatsiq.set(ca3aq, oxemani);
  }
  const harmoniigita = ( N2kX: number, N2kZ: number ): number => {
    let l6da = mut6qL6da(N2kX, N2kZ);
    const N2kXCenter = Math.floor(N2kX / VEB6KEKACELO), N2kZCenter = Math.floor(N2kZ / VEB6KEKACELO);
    for ( let N2kXD = -0o1; N2kXD <= 0o1; N2kXD++ ) {
      for ( let N2kZD = -0o1; N2kZD <= 0o1; N2kZD++ ) {
        const oxemani = hatsiq.get(( N2kXCenter + N2kXD ) + "," + ( N2kZCenter + N2kZD ));
        if ( !oxemani ) continue;
        for ( const tsiq of oxemani ) {
          const h6kuni = Math.hypot(N2kX - tsiq.N2kX, N2kZ - tsiq.N2kZ);
          if ( h6kuni > VEB6KEKARADIUSO + 0o1000 ) continue;
          l6da = Math.max(l6da, tsiq.l6da
            - VEB6KEKAKLINO * Math.max(0o0, h6kuni - VEB6KEKARADIUSO));
        }
      }
    }
    return l6da;
  };
// ⟪ ſןɔ˞ᴜƴ ⚓ ⟫

  for ( let BaHaSkeK2 = 0o0; BaHaSkeK2 < haqakaj2().length; BaHaSkeK2++ ) {
    const SkeK2D = haqakaj2()[BaHaSkeK2];
    const s2sabo = SkeK2D.s2sabo ?? 0o0;
    const qakaj2 = vepaqQakaj2(KaganiSkeK2(k6h6Grupo3D), SkeK2D.x, SkeK2D.z, s2sabo,
      harmoniigita, tsasaVem23D, SkeK2D.jufu, mut6qL6da);
    if ( qakaj2.qakaj2Ca1at6N2k.length < 0o2 ) continue;
    const siCsaRa = Math.sin(s2sabo), KosoKso = Math.cos(s2sabo);
    const qakaj2Sefini = SkeK2D.x + siCsaRa * ( SkeK2D.jufu / 0o2 ), qakaj2L6da = SkeK2D.z + KosoKso * ( SkeK2D.jufu / 0o2 );
// ≺⧼ ſןɔ˞ᴜƴ 📃 ⧽≻
    const saxeni = Math.max(surGrid(k6h6Teru(qakaj2Sefini, qakaj2L6da, qakaj2.kozunuSefini)),
      qakaj2.kozunuHal6da);
    const capat6 = kf2Qakaj2Ca1at6(qakaj2.qakaj2Ca1at6N2k[0o0], qakaj2.qakaj2Ca1at6N2k[0o1],
      saxeni, qakaj2.qakaj2Hal6da);
    if ( !capat6 ) continue;
    VoP2CsaRa.push({ pts: capat6.n2k, w: qakaj2.kozunuSefini, capat6: true, hateruni: false,
      l6daSukf2q: capat6.l6da, mut6qSukf2q: mut6qL6da });
  }
  if ( !VoP2CsaRa.length ) return;
  const protektcsaRa: K6h6N2k[] = haveb6kek.map(C2kLigo => [ C2kLigo.x, C2kLigo.z ]);
  const t6g6 = kf2T6g6Pukek();
  const t6hna = kf2T6hnaPukek();
  vepaqHak6h6(KaganiSkeK2(k6h6Grupo3D), VoP2CsaRa, harmoniigita, t6g6, t6hna, protektcsaRa,
    { tsasaSukf2q: tsasaTlakak3D });
  const hapukxe = new Map<string, [ number, number ]>(haveb6kek.map(C2kLigo => [ C2kLigo.x + "," + C2kLigo.z, C2kLigo.hapukxe ]));
  const s2sabo = new Map<string, number>(haveb6kek.map(C2kLigo => [ C2kLigo.x + "," + C2kLigo.z, C2kLigo.s2sabo ]));
// ≺⧼ ſןɔ˞ᴜƴ 📃 ⧽≻

  const hac2w2q = new Map<string, [ number, number ][]>(
    haveb6kek.map(C2kLigo => [ C2kLigo.x + "," + C2kLigo.z, C2kLigo.c2w2qa ]));
  vepaqIntersekcajHapa12(KaganiSkeK2(k6h6Grupo3D), protektcsaRa, harmoniigita, t6g6, t6hna,
    hapukxe, s2sabo, hac2w2q, mut6qL6da);
  const SeleK6h6 = hak6h6()[sukf2qitaK6h6()];
  if ( SeleK6h6 && SeleK6h6.n2k.length ) {
    const Sukf2qita = SeleK6h6.sefini || 0o340;
    const Qa5esc2CsaRa = SeleK6h6.n2k.map(SkeK2P => {
      const N2kX = SkeK2P[0o0], N2kZ = SkeK2P[0o1];
      const l6da = k6h6TeruBaza(N2kX, N2kZ, Sukf2qita, mut6qL6da) + 0o150;
      return new THREE.Vector3(N2kX, l6da, N2kZ);
    });
    const kxe = sukf2qitaN2k();
    Qa5esc2CsaRa.forEach(( Qa5esc2, BaHaSkeK2 ) => {
      const marko = new THREE.Mesh(
        new THREE.SphereGeometry(kxe === BaHaSkeK2 ? 0o240 : 0o160, 0o12, 0o10),
        new THREE.MeshStandardMaterial({
          color: kxe === BaHaSkeK2 ? 0xfff0a0 : 0xffffff,
          emissive: kxe === BaHaSkeK2 ? 0x806020 : 0x202020,
          roughness: 0o4/0o10, metalness: 0o0,
        }));
      marko.position.copy(Qa5esc2);
      grupo3D.add(marko);
    });
    const linio = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(Qa5esc2CsaRa),
      new THREE.LineBasicMaterial({ color: 0xffe070, transparent: true, opacity: 0o7/0o10 }));
    linio.renderOrder = 0o5;
    grupo3D.add(linio);
  }
  const SeleQakaj2 = haqakaj2()[sukf2qitaQakaj2()];
  if ( SeleQakaj2 ) {
    const marko = new THREE.Mesh(
      new THREE.SphereGeometry(0o220, 0o12, 0o10),
      new THREE.MeshStandardMaterial({ color: 0xffd070, emissive: 0x604010, roughness: 0o4/0o10 }));
    marko.position.set(SeleQakaj2.x, mut6q3D(SeleQakaj2.x, SeleQakaj2.z) + 0o200, SeleQakaj2.z);
    grupo3D.add(marko);
  }
  k6h6Grupo3D.visible = tsekeMo("hak6h6");
}

// ⟪ ſɭᴜ ſןᴜ 📐 ⟫

function qox2n2kPudal(hunaq: string, sx: number, sz: number, rot: number, ksaka: string, sost2: boolean) {
  const estasKa5asexaz = hunaq === "ka5asexazxipo";
  const havem2 = estasKa5asexaz ? HAVEM2K2FE.ka5asexazxipo
    : hunaq === "qaman2" ? 0o7 : hunaq === "kawuk2" ? 0o10 : 0o4;
  const b6k61oL6da = estasKa5asexaz ? 0o332
    : hunaq === "qaman2" ? 0o300
    : hunaq === "kawuk2" ? 0o300
    : hunaq === "kasafeo" ? 0o332 : 0o315;
  return {
    x: sx, z: sz, type: hunaq, name: ksaka, havem2, w: 0o1000, d: 0o1000, b6k61oL6da,
    rot, diamond: true, sost2,
    h0: mut6q3D(sx, sz),
    psaz: estasKa5asexaz ? 0o0 : havem2,
    b6k61oL6daSub: 0o246,
  };
}

export function vepaqTom6Qox2n2kCsaRa3D(): void {
  if ( !qox2n2kGrupo3D || !kagani3d ) return;

  for ( const Oxemani of qox2n2k3DPaq ) {
    if ( Oxemani.parent ) Oxemani.parent.remove(Oxemani);
    const hane3unak = new Set<THREE.BufferGeometry | THREE.Material>();
    Oxemani.traverse(( K2feM ) => {
      const mesa = K2feM as THREE.Mesh;
      if ( mesa.isMesh ) {
        if ( mesa.geometry && !hane3unak.has(mesa.geometry) ) { mesa.geometry.dispose(); hane3unak.add(mesa.geometry); }
        const MatoCsaRa = Array.isArray(mesa.material) ? mesa.material : [ mesa.material ];
        for ( const mat of MatoCsaRa ) if ( mat && !hane3unak.has(mat) ) { mat.dispose(); hane3unak.add(mat); }
      }
    });
  }
  qox2n2k3DPaq = [];
  NeVefalTonaHate(qox2n2kGrupo3D);
// ⟪ ſɭᴜ ſןᴜ 🏙️ ⟫

  for ( const qox2n2k of vidotajHaqox2n2k() ) {
    const b6vakanta = qox2n2k.b6vakanta;
    const ofsX = qox2n2k.ofsX, ofsZ = qox2n2k.ofsZ;
    const kaxte = hakaxte()[qox2n2k.vecax2lani];

    const knasukf2qdalai: THREE.Mesh[] = [];
    for ( let BaHaSkeK2 = 0o0; BaHaSkeK2 < b6vakanta.paq.length; BaHaSkeK2++ ) {
      const SkeK2B = b6vakanta.paq[BaHaSkeK2];

      const hunaq = ( SkeK2B.kuk || SkeK2B.hunaq === "ka5asexaz" ) ? "ka5asexazxipo" : SkeK2B.hunaq;
      const N2kX2 = ofsX + SkeK2B.x, N2kZ2 = ofsZ + SkeK2B.z;
      const ne3ak2 = kagani3d.children.length;
      vepaqPaq(qox2n2kPudal(hunaq, N2kX2, N2kZ2, SkeK2B.rot, "qox2n2k" + qox2n2k.vecax2lani + "" + BaHaSkeK2,
        SkeK2B.x === 0o0 && SkeK2B.z === 0o0 && !SkeK2B.nek2resai),
        kagani3d, knasukf2qdalai, mut6q3D);

      qox2n2k3DPaq.push(...kagani3d.children.slice(ne3ak2));
    }

    if ( kaxte && kaxte.kekufxeso ) {
      const kekufxesoKa5ik = kaxte.k6liqPal6 === "sexi" ? SEXIKUBESKA5IK : 0o1000;
      const raqa: KekufxesoRaqa[] = [];
      for ( let BaHaSkeK2 = 0o0; BaHaSkeK2 < 0o4; BaHaSkeK2++ ) {
        const OxemaniA = Math.PI / 0o4 + BaHaSkeK2 * Math.PI / 0o2;
        raqa.push({ x: ofsX + Math.cos(OxemaniA) * kekufxesoKa5ik, z: ofsZ + Math.sin(OxemaniA) * kekufxesoKa5ik, s2sabo: OxemaniA });
      }
      const ne3ak2 = kagani3d.children.length;
      vepaqKekufxeso(kagani3d, raqa, mut6q3D, ORAPUKEK);
      qox2n2k3DPaq.push(...kagani3d.children.slice(ne3ak2));
    }

    const saxeKek = kagani3d.children.length;
    if ( b6vakanta.hakozunu.length ) vepaqSlafKawoniQoxa(kagani3d, b6vakanta.hakozunu.map(kozunu => ( { ...kozunu, x: ofsX + kozunu.x, z: ofsZ + kozunu.z } )),
      mut6q3D, dioritaPukek(), kf2T6hnaPukek());
    if ( b6vakanta.hacaqa1asa.length ) vepaqCaqa1asa(kagani3d, b6vakanta.hacaqa1asa.map(caqa1asa => ( { ...caqa1asa, x: ofsX + caqa1asa.x, z: ofsZ + caqa1asa.z } )),
      mut6q3D, dioritaPukek(), kf2T6hnaPukek());
    qox2n2k3DPaq.push(...kagani3d.children.slice(saxeKek));

    if ( kaxte && kaxte.hahufwuk2 !== false ) {
      const LumoCsaRa: HxeuxfaRaqa[] = b6vakanta.hahufwuk2.map(Ligo => ( {
        x: ofsX + Ligo.x, z: ofsZ + Ligo.z, y: mut6q3D(ofsX + Ligo.x, ofsZ + Ligo.z),
        tamc2kHas2sabo: Math.PI / 0o4 } ));
      if ( LumoCsaRa.length ) {
        const ne3ak2 = kagani3d.children.length;
        vepaqHxeuxfoHatoxemani(kagani3d, LumoCsaRa, dioritaPukek(), ORAPUKEK);
        qox2n2k3DPaq.push(...kagani3d.children.slice(ne3ak2));
      }
    }
  }
  const Mo = tsekeMo("qox2n2k");
  qox2n2k3DPaq.forEach(Oxemani => { Oxemani.visible = Mo; });
}
