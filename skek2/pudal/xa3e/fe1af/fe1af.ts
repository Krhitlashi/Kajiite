// ≺⧼ ſȷɔ ſᶘᴜʞ 🌿 ⧽≻
import * as THREE from "three";
import { kf2HerbanTavolanKlinganCac2sex } from "../../../p6kpu/cac2sex/kofa-kxa-fe1af.js";
import { mut6qWeh2 } from "../../../p6kpu/mut6q-haweh2.js";
import { vakox2qB6Vecax2l } from "../../../p6kpu/hakox2q.js";
import { kf2Xa3eSakxo } from "../sakxo-xa3e.js";
import { bs2, tsasaVem2, tsasaVem2Tsiike, SKULPTA as SKULPTAVEM2, SKULPTAPASO, SKULPTAORIGINO,
  type Bs2 } from "../../../../kanta/nala/mut6q-soza.js";
import { kf2Xa3ePukek, hatTsiicaTanek, kf23ak2Xa3e, type TsiicaTanek } from "./g2b2.js";
import { CAK2P2KUFU3OHENI, SOST2PAL6 } from "../../../../kanta/tahaq/scena/cak2p2.js";
import { K6H6ABORDASEFINI } from "../../../qa12ke/hak6h6/havecax2l.js";
import { kf2KekufxesoN2k, KEUXFHXESOKA5IK, type KekufxesoRaqa } from "../../../w2ta/kubes.js";

export interface TsiicaXa3e {
  raq: number; kaq: number; l6da: number;
  p6zukRaq: number; p6zukL6da: number; p6zukKaq: number;
  hagaRaq: number; hagaKaq: number;

  tafkaq: number;
  s2weh2: number;
  haga: number;
  bs2: Bs2;
  hunaq: number;
}

export const XA3EPAL6 = 0o2;
export const XA3ETANEKSAK = "tsiicaTanek";
const XA3ECECAX2L = 0o20;

const XA3EPLOSTEQ = CAK2P2KUFU3OHENI ? 0o40 : SOST2PAL6 ? 0o60 : 0o100;

export const XA3EKXASAHAKANI = 0o4;
export const XA3ETANEKKA5IK = 0o17/0o10;

export const XA3EKAKOVEM2 = CAK2P2KUFU3OHENI ? 0o23 : 0o34;
// ⟨ ſȷƽᴜ ʃɔ 📃 ⟩
const XA3ETANEKVEM2 = 0o2;
export const XA3EWEH2VEM2 = 0o3;

export const XA3ECUK = 0o2715;
export const XA3ECUKH6KUNI = 0o1436;
const XA3ECECAX2LKOL2 = 0o20;

const XA3EMALTSIIKEH6KUNI = CAK2P2KUFU3OHENI || SOST2PAL6 ? 0o4 : 0o12;
const XA3EMALTSIIKETANEKVEM2 = 0o1;

// Distances where grass keeps one blade in 2, then one in 4. Kept blades stand where they
// stood up close and widen to hold the ground covered.
const XA3EKOBESAIH6KUNI = CAK2P2KUFU3OHENI || SOST2PAL6 ? 0o14 : 0o26;
const XA3EKOBESAIH6KUNI2 = CAK2P2KUFU3OHENI || SOST2PAL6 ? 0o24 : 0o46;
const XA3EKOBESAI = [ { vepat6: 0o2, sefini: 0o13/0o10 }, { vepat6: 0o4, sefini: 0o2 } ] as const;

// ⟨ ſȷɔ ſᶘᴜʞ ⟅ 📃 ⟩
const XA3EWUK2VEK2FE = CAK2P2KUFU3OHENI ? 0o23 : 0o32;
const XA3EWUK2TANEKVEM2 = 0o1;

const XA3EL6DAPLOSTEQ = 0o60/0o100;
const XA3EKXAL6DA = 0o44/0o100 * XA3EL6DAPLOSTEQ;
const XA3EHAGAPLOSTEQ = 0o7/0o10;
const XA3ESLAFCAX2LPLOSTEQ = 0o13/0o20;
const XA3EL6DAH6KUNI = 0o1/0o100;

const XA3EKA5IK = 0o26/0o10;
const XA3EK6H6K6LIQ = 0o14/0o100;
const XA3EM2M2PLOSTEQ = 0o20/0o100;

export const XA3EBS2WEH2:
  Partial<Record<Bs2, readonly [ number, number, number ]>> = {
    "lota": [ 0o1, 0o1, 0o1 ],
    "qun2nu": [ 0o1, 0o1, 0o4/0o5 ],
    "jaqo": [ 0o17/0o20, 0o1, 0o1 ],
    "tsasa-haxa3e": [ 0o17/0o20, 0o1, 0o4/0o5 ],
    "tsake": [ 0o17/0o20, 0o1, 0o17/0o20 ],
  };

function tsiicaKp6taf(raqK2fe: number, kaqK2fe: number): number {
  let ca3aqK2fe = Math.imul(raqK2fe, 0x27d4eb2d) ^ Math.imul(kaqK2fe, 0x165667b1);
  ca3aqK2fe = Math.imul(ca3aqK2fe ^ ( ca3aqK2fe >>> 0o15 ), 0x2545f491);
  return ( ( ca3aqK2fe ^ ( ca3aqK2fe >>> 0o13 ) ) >>> 0o0 ) / 0o40000000000;
}

export function kf2Xa3eTanekPucuta(xaqadiCecax2l: THREE.BufferGeometry, vem2: number,
  slafCax2l?: THREE.InstancedBufferAttribute): THREE.BufferGeometry {
  const cecax2l = new THREE.BufferGeometry();
  for ( const ksaka of [ "position", "uv", "color" ] ) {
    const haxekuxaCax2l = xaqadiCecax2l.getAttribute(ksaka);
    if ( haxekuxaCax2l ) cecax2l.setAttribute(ksaka, haxekuxaCax2l);
  }
  const vecax2lani = xaqadiCecax2l.getIndex();
  if ( vecax2lani ) cecax2l.setIndex(vecax2lani);

  cecax2l.setAttribute("tsiicaSlafCax2l", slafCax2l
    ?? new THREE.InstancedBufferAttribute(new Float32Array(vem2 * 0o2), 0o2));
  return cecax2l;
}

export interface TsiicaXa3eHasukf2qani {
  l6daRaqa: ( raq: number, kaq: number ) => number;
  s2tonaK6si: ( raq: number, kaq: number ) => boolean;
  s2tonaK6h6: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean;
  s2tonaPaq: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean;
  hatBs2?: readonly Bs2[];
  k6h6Qaqun2?: ( raq: number, kaq: number, puf2: number ) => number;
  k6siQaqun2?: ( raq: number, kaq: number, puf2: number ) => number;
  paqQaqun2?: ( raq: number, kaq: number, puf2: number ) => number;
  // ⟨ ſȷɔ ſᶘᴜʞ ⟅ 📃 ⟩
  veb6kekSaknekala?: ( raq: number, kaq: number ) => boolean;

  bs2Raqa?: ( raq: number, kaq: number ) => Bs2;
  tsasaVem2?: ( raq: number, kaq: number ) => number;
}

const XA3ETAFKAQRAQA = new THREE.Euler();
const XA3ETAFKAQS2SABO = new THREE.Quaternion();

export function kf2Xa3eRaqa(raqK2fe: number, kaqK2fe: number,
  hasukf2qani: TsiicaXa3eHasukf2qani): TsiicaXa3e | null {
  const l6daRaqa = hasukf2qani.l6daRaqa;
  // ⟨ j͑ʃɜ j͑ʃƨɹ ⟅ 📃 ⟩
  const raq = ( raqK2fe + 0o1/0o2 ) * XA3EPAL6;
  const kaq = ( kaqK2fe + 0o1/0o2 ) * XA3EPAL6;
  const bs2Vem2 = ( hasukf2qani.bs2Raqa ?? bs2 )(raq, kaq);
  if ( hasukf2qani.hatBs2 && !hasukf2qani.hatBs2.includes(bs2Vem2) ) return null;
  if ( hasukf2qani.s2tonaK6si(raq, kaq) ) return null;
  if ( hasukf2qani.s2tonaPaq(raq, kaq, 0o1/0o40) ) return null;
  if ( hasukf2qani.s2tonaK6h6(raq, kaq, XA3EK6H6K6LIQ) ) return null;
  const l6da = l6daRaqa(raq, kaq);
  if ( l6da < ( hasukf2qani.tsasaVem2 ?? tsasaVem2 )(raq, kaq) + 0o1/0o10 ) return null;

  const vepat6ni = SKULPTAPASO;
  const hagaRaq = ( l6daRaqa(raq + vepat6ni, kaq) - l6daRaqa(raq - vepat6ni, kaq) ) / ( 0o2 * vepat6ni );
  const hagaKaq = ( l6daRaqa(raq, kaq + vepat6ni) - l6daRaqa(raq, kaq - vepat6ni) ) / ( 0o2 * vepat6ni );
  const haga = Math.hypot(hagaRaq, hagaKaq);
  if ( haga > XA3EHAGAPLOSTEQ ) return null;
  const hagaPlosteq = haga > XA3ESLAFCAX2LPLOSTEQ ? XA3ESLAFCAX2LPLOSTEQ / haga : 0o1;
  const hagaRaqKozu = hagaRaq * hagaPlosteq, hagaKaqKozu = hagaKaq * hagaPlosteq;

  const p6zukani = 0o1 + tsiicaKp6taf(raqK2fe + 0o21, kaqK2fe + 0o17) * 0o1/0o10;
  let p6zukRaq = p6zukani * ( 0o1 - 0o1/0o40 + tsiicaKp6taf(raqK2fe + 0o3, kaqK2fe + 0o32) * 0o1/0o20 );
  let p6zukKaq = p6zukani * ( 0o1 - 0o1/0o40 + tsiicaKp6taf(raqK2fe + 0o35, kaqK2fe + 0o5) * 0o1/0o20 );
  const p6zukL6da = p6zukani * ( 0o1 - 0o1/0o10 + tsiicaKp6taf(raqK2fe + 0o13, kaqK2fe + 0o7) * 0o2/0o10 );

  const puf2Sefini = Math.max( p6zukRaq, p6zukKaq );
  const haxekuxaKa5ik = XA3EKA5IK * puf2Sefini;
  const qaqun2M2m2 = haxekuxaKa5ik * XA3EM2M2PLOSTEQ;
  // ⟨ ſȷɔ ſᶘᴜʞ ⟅ 📃 ⟩
  let plosteq = 0o1;
  if ( hasukf2qani.k6h6Qaqun2 ) {
    const qaqun2 = hasukf2qani.k6h6Qaqun2( raq, kaq, haxekuxaKa5ik + XA3EK6H6K6LIQ );
    if ( qaqun2 <= XA3EK6H6K6LIQ + qaqun2M2m2 ) return null;
    plosteq = Math.min( plosteq, ( qaqun2 - XA3EK6H6K6LIQ ) / haxekuxaKa5ik );
  }
  for ( const qaqun2Ka5ik of [ hasukf2qani.k6siQaqun2, hasukf2qani.paqQaqun2 ] ) {
    if ( !qaqun2Ka5ik ) continue;
    const qaqun2 = qaqun2Ka5ik( raq, kaq, haxekuxaKa5ik );
    if ( qaqun2 <= qaqun2M2m2 ) return null;
    plosteq = Math.min( plosteq, qaqun2 / haxekuxaKa5ik );
  }
  if ( plosteq < 0o1 ) {
    p6zukRaq *= plosteq;
    p6zukKaq *= plosteq;
  }
  // ⟨ ſȷɔ ſᶘᴜʞ ⟅ 📃 ⟩
  if ( hasukf2qani.veb6kekSaknekala && hasukf2qani.veb6kekSaknekala(raq, kaq) ) return null;
  // ⟨ ſɟɹ ᶅſɹȝ ⟅ 📃 ⟩
  const tafkaq = tsiicaKp6taf(raqK2fe + 0o15, kaqK2fe + 0o23) * Math.PI * 0o2;
  const vap6zukani = p6zukRaq / p6zukL6da;
  const hagaRaqKxa = ( Math.cos(tafkaq) * hagaRaqKozu - Math.sin(tafkaq) * hagaKaqKozu ) * vap6zukani;
  const hagaKaqKxa = ( Math.sin(tafkaq) * hagaRaqKozu + Math.cos(tafkaq) * hagaKaqKozu ) * vap6zukani;

  const hunaq = Math.min(XA3EWEH2VEM2 - 0o1,
    Math.floor(tsiicaKp6taf(raqK2fe + 0o33, kaqK2fe + 0o41) * XA3EWEH2VEM2));
  return { raq, kaq, l6da: l6da - XA3EL6DAH6KUNI, p6zukRaq, p6zukL6da, p6zukKaq,
    hagaRaq: hagaRaqKxa, hagaKaq: hagaKaqKxa,
    tafkaq, haga, bs2: bs2Vem2, hunaq,
    s2weh2: 0o1 - 0o1/0o40 + tsiicaKp6taf(raqK2fe + 0o17, kaqK2fe + 0o13) * 0o1/0o20 };
}

export function kf2Bs2Weh2(): Map<Bs2, THREE.Color> {
  const bs2Weh2 = new Map<Bs2, THREE.Color>();
  for ( const ksaka of Object.keys(XA3EBS2WEH2) as Bs2[] ) {
    const weh2Cax2lo = XA3EBS2WEH2[ksaka];
    if ( weh2Cax2lo ) bs2Weh2.set(ksaka, new THREE.Color(weh2Cax2lo[0o0], weh2Cax2lo[0o1], weh2Cax2lo[0o2]));
  }
  return bs2Weh2;
}

// ⟨ ſȷɔ ſᶘᴜ ſןw 📃 ⟩
export function tsiicaXa3eWeh2(weh2Kek: THREE.Color, mut6qQa3akak: THREE.Color,
  xa3e: TsiicaXa3e, _bs2Weh2: ReadonlyMap<Bs2, THREE.Color>,
  vem2Raqa?: ( raq: number, kaq: number ) => number): THREE.Color {
  // ⟨ ſɭɜ ſɭ,w 📃 ⟩
  mut6qWeh2(mut6qQa3akak, xa3e.l6da, xa3e.raq, xa3e.kaq,
    xa3e.haga, vem2Raqa ?? tsasaVem2Tsiike);
  weh2Kek.copy(mut6qQa3akak);
  // ⟨ ſȷɔ ſᶘᴜʞ ⟅ 📃 ⟩
  return weh2Kek;
}

export function kf2Xa3eTanekPukek(plosteq = XA3EPLOSTEQ): THREE.MeshStandardMaterial {
  // ⟨ ſȷɔ ſᶘᴜʞ 📃 ⟩
  return kf2Xa3ePukek(plosteq, kf2HerbanTavolanKlinganCac2sex(),
    { slafCax2l: true, kozuBando: true, l6da: XA3EKXAL6DA, b6ke: 0o2/0o100, surok: 0o1/0o10 });
}

// Chunks live in one group so the scene root stays short. tlak2Fe1af detaches the far ones.
function kf2TanekHate(qena: THREE.Scene): THREE.Group {
  const hate = new THREE.Group();
  hate.name = XA3ETANEKSAK;
  hate.matrixAutoUpdate = false;
  qena.add(hate);
  return hate;
}

function tlunakTanek(hate: THREE.Group, tanek: Omit<TsiicaTanek, "hate" | "tanekKxe" | "plosteq" | "ka5ik">): void {
  hate.add(tanek.cakamaha);
  hatTsiicaTanek.push({ ...tanek, hate, tanekKxe: 0o0,
    plosteq: XA3EPLOSTEQ, ka5ik: XA3ECECAX2L * Math.SQRT1_2 });
}

// ⟪ ſɭɹ ſןᴜ 🏗 ⟫
export async function vepaqXa3eTanek(
  qena: THREE.Scene,
  kol2: () => Promise<void>,
  l6daRaqa: ( raq: number, kaq: number ) => number,
  s2tonaK6si: ( raq: number, kaq: number ) => boolean,
  s2tonaK6h6: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  s2tonaPaq: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  hatBs2?: readonly Bs2[],
  vek2fe = XA3EKAKOVEM2,
  k6h6Qaqun2?: ( raq: number, kaq: number, puf2: number ) => number,
  k6siQaqun2?: ( raq: number, kaq: number, puf2: number ) => number,
  veb6kekSaknekala?: ( raq: number, kaq: number ) => boolean,
  paqQaqun2?: ( raq: number, kaq: number, puf2: number ) => number
): Promise<void> {
  const pukek = kf2Xa3eTanekPukek();
  const tanekHate = kf2TanekHate(qena);
  const hunaqQoxa: THREE.BufferGeometry[] = [];
  for ( let hunaqK2fe = 0o0; hunaqK2fe < XA3EWEH2VEM2; hunaqK2fe++ ) {
    hunaqQoxa.push(vepaqXa3eQoxaKefou(XA3EKXASAHAKANI, vek2fe,
      XA3ECUK + hunaqK2fe * XA3ECUKH6KUNI));
  }

  // ⟨ ſȷɔ ſᶘᴜʞ ⟅ 📃 ⟩
  const wuk2Qoxa: THREE.BufferGeometry[] = [];
  for ( let hunaqK2fe = 0o0; hunaqK2fe < XA3EWEH2VEM2; hunaqK2fe++ ) {
    wuk2Qoxa.push(vepaqXa3eQoxaKefou(XA3EKXASAHAKANI, XA3EWUK2VEK2FE,
      XA3ECUK + hunaqK2fe * XA3ECUKH6KUNI, XA3EWUK2TANEKVEM2, true));
  }

  const maltsiikeQoxa: THREE.BufferGeometry[] = [];
  for ( let hunaqK2fe = 0o0; hunaqK2fe < XA3EWEH2VEM2; hunaqK2fe++ ) {
    maltsiikeQoxa.push(vepaqXa3eQoxaKefou(XA3EKXASAHAKANI, vek2fe,
      XA3ECUK + hunaqK2fe * XA3ECUKH6KUNI, XA3EMALTSIIKETANEKVEM2));
  }
  const kobesaiQoxa = hunaqQoxa.map(( _, hunaqK2fe ) => XA3EKOBESAI.map(kobesai =>
    vepaqXa3eQoxaKefou(XA3EKXASAHAKANI, vek2fe, XA3ECUK + hunaqK2fe * XA3ECUKH6KUNI,
      XA3EMALTSIIKETANEKVEM2, false, kobesai.vepat6, kobesai.sefini)));
  const wuk2KobesaiQoxa = hunaqQoxa.map(( _, hunaqK2fe ) => XA3EKOBESAI.map(kobesai =>
    vepaqXa3eQoxaKefou(XA3EKXASAHAKANI, XA3EWUK2VEK2FE, XA3ECUK + hunaqK2fe * XA3ECUKH6KUNI,
      XA3EWUK2TANEKVEM2, true, kobesai.vepat6, kobesai.sefini)));
  const tanekSefini = SKULPTAVEM2 * SKULPTAPASO;
  const k2fePoCecax2l = Math.round(XA3ECECAX2L / XA3EPAL6);
  const cecax2lVem2 = Math.ceil(tanekSefini / XA3ECECAX2L);
  const xaqadiK2fe = Math.round(SKULPTAORIGINO[0o0] / XA3EPAL6);
  const xaqadiKaqK2fe = Math.round(SKULPTAORIGINO[0o1] / XA3EPAL6);

  const raqaQoxa = new THREE.Matrix4();
  const raqa = new THREE.Vector3();
  const p6zukani = new THREE.Vector3();
  const weh2 = new THREE.Color();
  const mut6qWeh2 = new THREE.Color();
  const hatRaqa: TsiicaXa3e[][] = hunaqQoxa.map(() => []);
  const bs2Weh2 = kf2Bs2Weh2();
  const xa3eHasukf2qani: TsiicaXa3eHasukf2qani = {
    l6daRaqa, s2tonaK6si, s2tonaK6h6, s2tonaPaq,
    hatBs2, k6h6Qaqun2, k6siQaqun2, veb6kekSaknekala, paqQaqun2,
  };

  let neq2qVem2 = 0o0;
  for ( let kaqCecax2l = 0o0; kaqCecax2l < cecax2lVem2; kaqCecax2l++ ) {
    for ( let raqCecax2l = 0o0; raqCecax2l < cecax2lVem2; raqCecax2l++ ) {
      for ( let hunaqK2fe = 0o0; hunaqK2fe < hatRaqa.length; hunaqK2fe++ ) hatRaqa[hunaqK2fe].length = 0o0;
      const xaqadiRaq = xaqadiK2fe + raqCecax2l * k2fePoCecax2l;
      const xaqadiKaq = xaqadiKaqK2fe + kaqCecax2l * k2fePoCecax2l;
      for ( let kaqK2fe = 0o0; kaqK2fe < k2fePoCecax2l; kaqK2fe++ ) {
        for ( let raqK2fe = 0o0; raqK2fe < k2fePoCecax2l; raqK2fe++ ) {
          const xa3e = kf2Xa3eRaqa(xaqadiRaq + raqK2fe, xaqadiKaq + kaqK2fe, xa3eHasukf2qani);
          if ( xa3e !== null ) hatRaqa[xa3e.hunaq].push(xa3e);
        }
      }
      for ( let hunaqK2fe = 0o0; hunaqK2fe < hatRaqa.length; hunaqK2fe++ ) {
        const hatXa3e = hatRaqa[hunaqK2fe];
        if ( hatXa3e.length === 0o0 ) continue;
        const cecax2l = kf2Xa3eTanekPucuta(hunaqQoxa[hunaqK2fe], hatXa3e.length);
        const slafCax2l = cecax2l.getAttribute("tsiicaSlafCax2l") as THREE.InstancedBufferAttribute;
        const maltsiike = kf2Xa3eTanekPucuta(maltsiikeQoxa[hunaqK2fe], hatXa3e.length, slafCax2l);
        const cakamaha = new THREE.InstancedMesh(cecax2l, pukek, hatXa3e.length);
        for ( let tom6K2fe = 0o0; tom6K2fe < hatXa3e.length; tom6K2fe++ ) {
          const xa3e = hatXa3e[tom6K2fe];
          XA3ETAFKAQS2SABO.setFromEuler(XA3ETAFKAQRAQA.set(0o0, xa3e.tafkaq, 0o0));
          raqaQoxa.compose(raqa.set(xa3e.raq, xa3e.l6da, xa3e.kaq), XA3ETAFKAQS2SABO, p6zukani.set(xa3e.p6zukRaq, xa3e.p6zukL6da, xa3e.p6zukKaq));
          cakamaha.setMatrixAt(tom6K2fe, raqaQoxa);
          slafCax2l.setXY(tom6K2fe, xa3e.hagaRaq, xa3e.hagaKaq);
          cakamaha.setColorAt(tom6K2fe, tsiicaXa3eWeh2(weh2, mut6qWeh2, xa3e, bs2Weh2));
        }
        slafCax2l.needsUpdate = true;
        cakamaha.instanceMatrix.needsUpdate = true;
        if ( cakamaha.instanceColor ) cakamaha.instanceColor.needsUpdate = true;
        cakamaha.name = XA3ETANEKSAK;
        cakamaha.matrixWorldAutoUpdate = false;

        cakamaha.computeBoundingSphere();
        const kobesai = kobesaiQoxa[hunaqK2fe].map(kobesaiKek =>
          kf2Xa3eTanekPucuta(kobesaiKek, hatXa3e.length, slafCax2l));

        // ⟨ ſȷɔ ſᶘᴜʞ ⟅ 📃 ⟩
        const wuk2Cecax2l = kf2Xa3eTanekPucuta(wuk2Qoxa[hunaqK2fe], hatXa3e.length, slafCax2l);
        const wuk2Cakamaha = new THREE.InstancedMesh(wuk2Cecax2l, pukek, hatXa3e.length);
        wuk2Cakamaha.instanceMatrix = cakamaha.instanceMatrix;
        if ( cakamaha.instanceColor ) {
          wuk2Cakamaha.instanceColor = cakamaha.instanceColor;
          wuk2Cakamaha.instanceColor.needsUpdate = true;
        }
        wuk2Cakamaha.name = XA3ETANEKSAK;
        wuk2Cakamaha.matrixWorldAutoUpdate = false;
        wuk2Cakamaha.computeBoundingSphere();
        const raqKozunu = ( xaqadiRaq + k2fePoCecax2l * 0o1/0o2 ) * XA3EPAL6;
        const kaqKxa = ( xaqadiKaq + k2fePoCecax2l * 0o1/0o2 ) * XA3EPAL6;
        tlunakTanek(tanekHate, {
          cakamaha, raqKozunu, kaqKxa,
          hatanek: [ cecax2l, maltsiike, ...kobesai ],
          hatanekH6kuni: [ XA3EMALTSIIKEH6KUNI, XA3EKOBESAIH6KUNI, XA3EKOBESAIH6KUNI2 ],
        });
        tlunakTanek(tanekHate, {
          cakamaha: wuk2Cakamaha, raqKozunu, kaqKxa,
          hatanek: [ wuk2Cecax2l, ...wuk2KobesaiQoxa[hunaqK2fe].map(kobesaiKek =>
            kf2Xa3eTanekPucuta(kobesaiKek, hatXa3e.length, slafCax2l)) ],
          hatanekH6kuni: [ XA3EKOBESAIH6KUNI, XA3EKOBESAIH6KUNI2 ],
        });

        kf23ak2Xa3e();
      }
      if ( ++neq2qVem2 % XA3ECECAX2LKOL2 === 0o0 ) await kol2();
    }
  }
  await kol2();
}

// ⟨ j͑ʃͷ̗ᴜʞ 📃 ⟩
const FE1AFKXAP2SAVEM2 = 0o5;

function kf2Fe1afKxa(sahakani: number, sefini: number, s2sabo: number, kaqS2sabo: number,
  pabokTafkaq: number, has2nasce = XA3ETANEKVEM2): THREE.BufferGeometry {
  const tanekVem2 = Math.max(0o1, has2nasce);
  const haxekuxa: number[] = [];
  const qan2k: number[] = [];
  const haweh2: number[] = [];
  const havecax2lani: number[] = [];
  for ( let tom6K2fe = 0o0; tom6K2fe <= tanekVem2; tom6K2fe++ ) {
    const tanekP6zukani = tom6K2fe / tanekVem2;
    // ⟨ ſȷƽᴜ ʃɔ 📃 ⟩
    const raqKozunu = s2sabo * tanekP6zukani * tanekP6zukani;
    const kaqKxa = kaqS2sabo * tanekP6zukani * tanekP6zukani;

    // ⟨ ʃᴜ ſɭ,ɹ ʌ j͑ʃͷ̗ᴜʞ ⟅ 📃 ⟩
    const s2qena = Math.pow(0o1 - tanekP6zukani, 0o64/0o100)
      * ( 0o1 - 0o13/0o100 * ( 0o1 - tanekP6zukani ) );
    const sefiniP2somani = sefini * 0o1/0o2 * s2qena;
    const tafkaq = pabokTafkaq * tanekP6zukani;
    for ( let qoxaP2saK2fe = 0o0; qoxaP2saK2fe < 0o2; qoxaP2saK2fe++ ) {
      const qoxaH6kuni = qoxaP2saK2fe * 0o2 - 0o1;
      const raqH6kuni = qoxaH6kuni * sefiniP2somani;
      haxekuxa.push(raqKozunu + raqH6kuni * Math.cos(tafkaq),
        sahakani * tanekP6zukani,
        kaqKxa + raqH6kuni * Math.sin(tafkaq));
      qan2k.push(qoxaP2saK2fe, tanekP6zukani);
      haweh2.push(0o1, 0o1, 0o1);
    }
  }
  for ( let tom6K2fe = 0o0; tom6K2fe < tanekVem2; tom6K2fe++ ) {
    const haxekuxaK2fe = tom6K2fe * 0o2;
    havecax2lani.push(haxekuxaK2fe, haxekuxaK2fe + 0o2, haxekuxaK2fe + 0o1,
      haxekuxaK2fe + 0o1, haxekuxaK2fe + 0o2, haxekuxaK2fe + 0o3);
  }
  const cecax2l = new THREE.BufferGeometry();
  cecax2l.setAttribute("position", new THREE.Float32BufferAttribute(haxekuxa, 0o3));
  cecax2l.setAttribute("uv", new THREE.Float32BufferAttribute(qan2k, 0o2));
  cecax2l.setAttribute("color", new THREE.Float32BufferAttribute(haweh2, 0o3));
  // ⟨ ſᶘꞇ ɭl̀ɔ 📃 ⟩
  cecax2l.setAttribute("normal", new THREE.Float32BufferAttribute(
    new Array(haxekuxa.length / 0o3).fill(0o0).flatMap(() => [ 0o0, 0o1, 0o0 ]), 0o3));
  cecax2l.setIndex(havecax2lani);
  return cecax2l;
}

export function vepaqXa3eQoxaKefou(sefini = XA3EKXASAHAKANI, vek2fe = XA3EKAKOVEM2,
  tk2ni = XA3ECUK, has2nasce = XA3ETANEKVEM2, wuk2 = false,
  vepat6 = 0o1, sefiniP6zuk = 0o1
): THREE.BufferGeometry {
  const sakxo = kf2Xa3eSakxo(tk2ni);
  const hakxa: THREE.BufferGeometry[] = [];
  const p2somani = sefini * 0o1/0o2;
  const vepat6ni = sefini / vek2fe;
  const tanekKa5ik2 = XA3ETANEKKA5IK * XA3ETANEKKA5IK;
  let kxaN2k = 0o0;
  for ( let kaqK2fe = 0o0; kaqK2fe < vek2fe; kaqK2fe++ ) {
    for ( let raqK2fe = 0o0; raqK2fe < vek2fe; raqK2fe++ ) {
      const raqKxa = -p2somani + ( raqK2fe + 0o1/0o2 ) * vepat6ni;
      const kaqKxa = -p2somani + ( kaqK2fe + 0o1/0o2 ) * vepat6ni;
      if ( raqKxa * raqKxa + kaqKxa * kaqKxa > tanekKa5ik2 ) continue;
      const tafkaq = Math.atan2(kaqKxa, raqKxa);

      // ⟨ ſȷɔ ſᶘᴜʞ 📃 ⟩
      const sahakaniKozunu = ( wuk2 ? 0o26/0o100 + sakxo() * 0o20/0o100
        : 0o36/0o100 + sakxo() * 0o24/0o100 ) * XA3EL6DAPLOSTEQ;
      const kxaSefiniKozunu = wuk2 ? 0o7/0o100 + sakxo() * 0o11/0o100
        : 0o10/0o100 + sakxo() * 0o14/0o100;

      for ( let kxaK2fe = 0o0; kxaK2fe < FE1AFKXAP2SAVEM2; kxaK2fe++ ) {
        const kxaP6zukani = kxaK2fe === 0o0 ? 0o1 : 0o62/0o100 + sakxo() * 0o44/0o100;
        const sahakani = sahakaniKozunu * kxaP6zukani;
        const kxaSefini = kxaSefiniKozunu
          * ( kxaK2fe === 0o0 ? 0o1 : 0o7/0o10 + sakxo() * 0o4/0o10 );
        const kxaTafkaq = wuk2 ? tafkaq + ( sakxo() - 0o1/0o2 ) * 0o12/0o10
          : sakxo() * Math.PI * 0o2;
        const fkabeSahakani = sahakani * ( wuk2 ? 0o12/0o100 + sakxo() * 0o24/0o100
          : sakxo() * 0o36/0o100 );
        const s2sabo = Math.cos(kxaTafkaq) * fkabeSahakani
          + ( sakxo() - 0o1/0o2 ) * 0o4/0o100 * sahakani;
        const kaqS2sabo = Math.sin(kxaTafkaq) * fkabeSahakani
          + ( sakxo() - 0o1/0o2 ) * 0o4/0o100 * sahakani;
        const pabokTafkaq = ( sakxo() - 0o1/0o2 ) * 0o16/0o10;
        if ( kxaN2k++ % vepat6 !== 0o0 ) continue;
        const kxa = kf2Fe1afKxa(sahakani, kxaSefini * sefiniP6zuk, s2sabo, kaqS2sabo, pabokTafkaq, has2nasce);
        const kxaP2saTafkaq = kxaK2fe / FE1AFKXAP2SAVEM2 * Math.PI * 0o2;
        const kxaP2saH6kuni = vepat6ni * 0o1/0o2;
        kxa.translate(raqKxa + Math.cos(kxaP2saTafkaq) * kxaP2saH6kuni,
          0o0, kaqKxa + Math.sin(kxaP2saTafkaq) * kxaP2saH6kuni);
        hakxa.push(kxa);
      }
    }
  }
  return vakox2qB6Vecax2l(hakxa);
}

interface Xa3ePaqBordo {
  x: number; z: number; w: number; d: number; rot: number;
  krom?: number;
}

interface TsiicaK6h6Xa3e {
  raq: number; kaq: number; l6da: number; haga: number;
  hagaRaq: number; hagaKaq: number;
  p6zukRaq: number; p6zukL6da: number; p6zukKaq: number;
  tafkaq: number;
}

function kf2Xa3eK6h6Qoxa(tk2ni: number, vepat6 = 0o1, sefiniP6zuk = 0o1): THREE.BufferGeometry {
  const sakxo = kf2Xa3eSakxo(tk2ni);
  const hakxa: THREE.BufferGeometry[] = [];
  let kxaN2k = 0o0;
  for ( let tanekK2fe = 0o0; tanekK2fe <= 0o4; tanekK2fe++ ) {
    const tanekTafkaq = tanekK2fe === 0o0 ? 0o0 : ( tanekK2fe - 0o1 ) * Math.PI * 0o1/0o2;
    const tanekKa5ik = tanekK2fe === 0o0 ? 0o0 : 0o1/0o10;
    const tanekRaq = Math.cos(tanekTafkaq) * tanekKa5ik;
    const tanekKaq = Math.sin(tanekTafkaq) * tanekKa5ik;
    for ( let kxaK2fe = 0o0; kxaK2fe < FE1AFKXAP2SAVEM2; kxaK2fe++ ) {
      const kxaP6zukani = kxaK2fe === 0o0 ? 0o1 : 0o62/0o100 + sakxo() * 0o44/0o100;
      const sahakani = ( 0o36/0o100 + sakxo() * 0o24/0o100 ) * kxaP6zukani * XA3EL6DAPLOSTEQ;
      const kxaSefini = ( 0o10/0o100 + sakxo() * 0o14/0o100 )
        * ( kxaK2fe === 0o0 ? 0o1 : 0o7/0o10 + sakxo() * 0o4/0o10 );
      const kxaTafkaq = sakxo() * Math.PI * 0o2;
      const fkabeSahakani = sahakani * sakxo() * 0o36/0o100;
      const s2sabo = Math.cos(kxaTafkaq) * fkabeSahakani
        + ( sakxo() - 0o1/0o2 ) * 0o4/0o100 * sahakani;
      const kaqS2sabo = Math.sin(kxaTafkaq) * fkabeSahakani
        + ( sakxo() - 0o1/0o2 ) * 0o4/0o100 * sahakani;
      const pabokTafkaq = ( sakxo() - 0o1/0o2 ) * 0o16/0o10;
      if ( kxaN2k++ % vepat6 !== 0o0 ) continue;
      const kxa = kf2Fe1afKxa(sahakani, kxaSefini * sefiniP6zuk, s2sabo, kaqS2sabo, pabokTafkaq, 0o1);
      const kxaP2saTafkaq = kxaK2fe / FE1AFKXAP2SAVEM2 * Math.PI * 0o2;
      const kxaP2saH6kuni = 0o1/0o40;
      kxa.translate(tanekRaq + Math.cos(kxaP2saTafkaq) * kxaP2saH6kuni, 0o0,
        tanekKaq + Math.sin(kxaP2saTafkaq) * kxaP2saH6kuni);
      hakxa.push(kxa);
    }
  }
  return vakox2qB6Vecax2l(hakxa);
}

// ⟨ j͑ʃɹ ᶅſɹȝ ⟅ 📃 ⟩
export async function vepaqK6h6Xa3e(
  qena: THREE.Scene,
  kol2: () => Promise<void>,
  l6daRaqa: ( raq: number, kaq: number ) => number,
  s2tonaK6si: ( raq: number, kaq: number ) => boolean,
  s2tonaPaq: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  havop2ni: readonly { pts: readonly ( readonly [ number, number ] )[]; w: number }[],
  veb6kekSaknekala: ( raq: number, kaq: number ) => boolean,
  hatBs2?: readonly Bs2[],
  paqni: readonly Xa3ePaqBordo[] = [],
  kekufxesoj: readonly KekufxesoRaqa[] = [],
  k6liqC2qHat?: readonly { raq: number; kaq: number; ka5ik: number }[],
  k6liqQaqun2?: ( raq: number, kaq: number, puf2: number ) => number
): Promise<void> {
  const qoxaHat: THREE.BufferGeometry[] = [];
  for ( let k2fe = 0o0; k2fe < 0o3; k2fe++ ) {
    qoxaHat.push(kf2Xa3eK6h6Qoxa(XA3ECUK + k2fe * XA3ECUKH6KUNI + 0o4000));
  }
  const kobesaiQoxaHat = qoxaHat.map(( _, k2fe ) => XA3EKOBESAI.map(kobesai =>
    kf2Xa3eK6h6Qoxa(XA3ECUK + k2fe * XA3ECUKH6KUNI + 0o4000, kobesai.vepat6, kobesai.sefini)));
  const pukek = kf2Xa3eTanekPukek();
  const tanekHate = kf2TanekHate(qena);
  const sakxo = kf2Xa3eSakxo(XA3ECUK + 0o6000);
  const hatChunk = new Map<number, TsiicaK6h6Xa3e[]>();
  const tanekSefini = SKULPTAVEM2 * SKULPTAPASO;
  const xaqadiK2fe = SKULPTAORIGINO[0o0];
  const xaqadiKaqK2fe = SKULPTAORIGINO[0o1];
  const veh6kuni = 0o2/0o10;
  const paqVesefestafHat: number[] = [];
  for ( let k2fe = 0o0; k2fe < 0o11; k2fe++ ) paqVesefestafHat.push(0o1/0o5 + k2fe * 0o1/0o4);
  const vepat6ni = SKULPTAPASO;
  const paqBordoHat = paqni.map(paq => {
    const kos = Math.cos(paq.rot), sin = Math.sin(paq.rot);
    const krom = paq.krom ?? 0o0;
    return { x: paq.x, z: paq.z, kos, sin,
      hw: paq.w / 0o2 + krom, hd: paq.d / 0o2 + krom };
  });
  const kekufxesoN2kHat = kekufxesoj.map(ku =>
    kf2KekufxesoN2k(ku.x, ku.z, ku.s2sabo ?? 0o0));

  // ⟨ ſɭɹ ſןᴜ ʌ ſɭэ ֭ſɭэ ⟅ 📃 ⟩
  const kf2PaqAkva = ( raq: number, kaq: number, ka5ik: number ): boolean => {
    const ka5ik2 = ka5ik * ka5ik;
    for ( const paq of paqBordoHat ) {
      const dx = raq - paq.x, dz = kaq - paq.z;
      const h6kuni = paq.hw + paq.hd + ka5ik;
      if ( dx * dx + dz * dz > h6kuni * h6kuni ) continue;
      const lx = paq.kos * dx - paq.sin * dz;
      const lz = paq.sin * dx + paq.kos * dz;
      const ox = Math.max(0o0, Math.abs(lx) - paq.hw);
      const oz = Math.max(0o0, Math.abs(lz) - paq.hd);
      if ( ox * ox + oz * oz < ka5ik2 ) return true;
    }
    return false;
  };
  const kf2KekufxesoAkva = ( raq: number, kaq: number, ka5ik: number ): boolean => {
    const ka5ik2 = ka5ik * ka5ik;
    for ( let k2fe = 0o0; k2fe < kekufxesoN2kHat.length; k2fe++ ) {
      const ku = kekufxesoj[k2fe];
      const dx = raq - ku.x, dz = kaq - ku.z;
      const plosteq = KEUXFHXESOKA5IK + ka5ik;
      if ( dx * dx + dz * dz > plosteq * plosteq ) continue;
      const n2k = kekufxesoN2kHat[k2fe];
      let ene = false;
      for ( let kek = 0o0, antaKek = n2k.length - 0o1; kek < n2k.length; antaKek = kek++ ) {
        const ax = n2k[antaKek][0o0], az = n2k[antaKek][0o1];
        const bx = n2k[kek][0o0], bz = n2k[kek][0o1];
        if ( ( az > kaq ) !== ( bz > kaq )
          && raq < ( bx - ax ) * ( kaq - az ) / ( bz - az ) + ax ) ene = !ene;
        const ex = bx - ax, ez = bz - az;
        const len2 = ex * ex + ez * ez;
        let saxeKozunu = len2 > 0o0 ? ( ( raq - ax ) * ex + ( kaq - az ) * ez ) / len2 : 0o0;
        saxeKozunu = Math.max(0o0, Math.min(0o1, saxeKozunu));
        const qx = raq - ( ax + ex * saxeKozunu ), qz = kaq - ( az + ez * saxeKozunu );
        if ( qx * qx + qz * qz < ka5ik2 ) return true;
      }
      if ( ene ) return true;
    }
    return false;
  };
  const bordaAkva = ( raq: number, kaq: number ): boolean =>
    kf2PaqAkva(raq, kaq, 0o1/0o50) || kf2KekufxesoAkva(raq, kaq, 0o1/0o50);

  const kf2BordaXa3e = ( raq: number, kaq: number ): void => {
    if ( raq < xaqadiK2fe || kaq < xaqadiKaqK2fe
      || raq >= xaqadiK2fe + tanekSefini || kaq >= xaqadiKaqK2fe + tanekSefini ) return;
    if ( hatBs2 && !hatBs2.includes(bs2(raq, kaq)) ) return;
    if ( s2tonaK6si(raq, kaq) ) return;
    if ( bordaAkva(raq, kaq) ) return;
    if ( k6liqQaqun2 && k6liqQaqun2(raq, kaq, 0o1/0o2) <= 0o1/0o10 ) return;
    if ( veb6kekSaknekala(raq, kaq) ) return;
    const l6da = l6daRaqa(raq, kaq);
    if ( l6da < tsasaVem2(raq, kaq) + 0o1/0o10 ) return;
    const hagaRaq = ( l6daRaqa(raq + vepat6ni, kaq) - l6daRaqa(raq - vepat6ni, kaq) )
      / ( 0o2 * vepat6ni );
    const hagaKaq = ( l6daRaqa(raq, kaq + vepat6ni) - l6daRaqa(raq, kaq - vepat6ni) )
      / ( 0o2 * vepat6ni );
    const haga = Math.hypot(hagaRaq, hagaKaq);
    if ( haga > XA3EHAGAPLOSTEQ ) return;
    const hagaPlosteq = haga > XA3ESLAFCAX2LPLOSTEQ ? XA3ESLAFCAX2LPLOSTEQ / haga : 0o1;
    const hagaRaqKozu = hagaRaq * hagaPlosteq, hagaKaqKozu = hagaKaq * hagaPlosteq;
    const p6zukani = 0o7/0o10 + sakxo() * 0o4/0o10;
    const p6zukRaq = p6zukani, p6zukKaq = p6zukani;
    const p6zukL6da = p6zukani * ( 0o7/0o10 + sakxo() * 0o5/0o10 );
    const tafkaq = sakxo() * Math.PI * 0o2;
    const vap6zukani = p6zukRaq / p6zukL6da;
    const hagaRaqKxa = ( Math.cos(tafkaq) * hagaRaqKozu
      - Math.sin(tafkaq) * hagaKaqKozu ) * vap6zukani;
    const hagaKaqKxa = ( Math.sin(tafkaq) * hagaRaqKozu
      + Math.cos(tafkaq) * hagaKaqKozu ) * vap6zukani;
    const raqCecax2l = Math.floor(( raq - xaqadiK2fe ) / XA3ECECAX2L);
    const kaqCecax2l = Math.floor(( kaq - xaqadiKaqK2fe ) / XA3ECECAX2L);
    const ca3aq = raqCecax2l * 0o100 + kaqCecax2l;
    const xa3e: TsiicaK6h6Xa3e = { raq, kaq, l6da: l6da - XA3EL6DAH6KUNI, haga,
      hagaRaq: hagaRaqKxa, hagaKaq: hagaKaqKxa,
      p6zukRaq, p6zukL6da, p6zukKaq, tafkaq };
    const hatXa3e = hatChunk.get(ca3aq);
    if ( hatXa3e ) hatXa3e.push(xa3e);
    else hatChunk.set(ca3aq, [ xa3e ]);
  };

  const kf2BordaN2kXa3e = ( n2k: readonly ( readonly [ number, number ] )[],
    vesefestafHat: readonly number[] = paqVesefestafHat, bordaVeh6kuni = veh6kuni ): void => {
    let saxe = 0o0;
    for ( let kek = 0o0; kek < n2k.length; kek++ ) {
      const saxeN2k = n2k[kek], tsiikeN2k = n2k[( kek + 0o1 ) % n2k.length];
      saxe += saxeN2k[0o0] * tsiikeN2k[0o1] - tsiikeN2k[0o0] * saxeN2k[0o1];
    }
    const k6l2 = saxe >= 0o0 ? 0o1 : -0o1;
    let segSaxe = 0o0;
    let nextS = sakxo() * bordaVeh6kuni;
    for ( let k2fe = 0o0; k2fe < n2k.length; k2fe++ ) {
      const saxeN2k = n2k[k2fe], tsiikeN2k = n2k[( k2fe + 0o1 ) % n2k.length];
      const dx = tsiikeN2k[0o0] - saxeN2k[0o0], dz = tsiikeN2k[0o1] - saxeN2k[0o1];
      const len = Math.hypot(dx, dz);
      if ( len < 0o1/0o1000 ) continue;
      const ux = dx / len, uz = dz / len;
      const nx = uz * k6l2, nz = -ux * k6l2;
      while ( nextS < segSaxe + len ) {
        const saxeKozunu = nextS - segSaxe;
        const ax = saxeN2k[0o0] + ux * saxeKozunu, az = saxeN2k[0o1] + uz * saxeKozunu;
        for ( const row of vesefestafHat ) {
          const h6kuni = row + ( sakxo() - 0o1/0o2 ) * 0o1/0o20;
          kf2BordaXa3e(ax + nx * h6kuni, az + nz * h6kuni);
        }
        nextS += bordaVeh6kuni;
      }
      segSaxe += len;
    }
  };

  for ( const havop2 of havop2ni ) {
    const n2k = havop2.pts;
    if ( n2k.length < 0o2 ) continue;
    const p2somani = havop2.w * 0o1/0o2 + K6H6ABORDASEFINI;
    let segSaxe = 0o0;
    let nextS = sakxo() * veh6kuni;
    for ( let segK2fe = 0o0; segK2fe < n2k.length - 0o1; segK2fe++ ) {
      const saxeRaq = n2k[segK2fe][0o0], saxeKaq = n2k[segK2fe][0o1];
      const dx = n2k[segK2fe + 0o1][0o0] - saxeRaq;
      const dz = n2k[segK2fe + 0o1][0o1] - saxeKaq;
      const sahakani = Math.hypot(dx, dz);
      if ( sahakani < 0o1/0o1000 ) continue;
      const ux = dx / sahakani, uz = dz / sahakani;
      const nx = -uz, nz = ux;
      while ( nextS < segSaxe + sahakani ) {
        const saxeKozunu = nextS - segSaxe;
        const ax = saxeRaq + ux * saxeKozunu, az = saxeKaq + uz * saxeKozunu;
        for ( const s2sabo of [ -0o1, 0o1 ] ) {
          for ( const row of paqVesefestafHat ) {
            const h6kuni = p2somani + row + ( sakxo() - 0o1/0o2 ) * 0o1/0o20;
            const raq = ax + nx * s2sabo * h6kuni;
            const kaq = az + nz * s2sabo * h6kuni;
            kf2BordaXa3e(raq, kaq);
          }
        }
        nextS += veh6kuni;
      }
      segSaxe += sahakani;
    }
  }

  // ⟨ ſɭɹ ſןᴜ ʌ ſɟɜ j͑ʃᴜ ⟅ 📃 ⟩
  for ( const paq of paqBordoHat ) {
    const n2k = [
      [ -paq.hw, -paq.hd ], [ paq.hw, -paq.hd ], [ paq.hw, paq.hd ], [ -paq.hw, paq.hd ],
    ].map(([ lx, lz ]): [ number, number ] => [
      paq.x + paq.kos * lx + paq.sin * lz,
      paq.z - paq.sin * lx + paq.kos * lz,
    ]);
    kf2BordaN2kXa3e(n2k);
  }
  // ⟨ ſȷɔ ſᶘᴜʞ ʌ ſןᴜ ɭʃɔ ｡ ſɭɹ ſןᴜ ⟅ 📃 ⟩
  const kekufxesoVesefestafHat: number[] = [];
  for ( let k2fe = 0o0; k2fe < 0o17; k2fe++ ) {
    kekufxesoVesefestafHat.push(0o1/0o5 + k2fe * 0o1/0o4);
  }
  for ( const n2k of kekufxesoN2kHat ) kf2BordaN2kXa3e(n2k, kekufxesoVesefestafHat, 0o1/0o4);
  if ( k6liqC2qHat ) {
    const k6liqC2qVesefestafHat: number[] = [];
    for ( let k2fe = 0o0; k2fe < 0o13; k2fe++ ) k6liqC2qVesefestafHat.push(0o2/0o10 + k2fe * 0o2/0o10);
    const k6liqC2qVesefestafHatM2m2 = [ 0o2/0o10, 0o6/0o10, 0o13/0o10 ];
    for ( const k6liq of k6liqC2qHat ) {
      for ( const row of k6liq.ka5ik > 0o1 ? k6liqC2qVesefestafHat : k6liqC2qVesefestafHatM2m2 ) {
        const k6liqKa5ik = k6liq.ka5ik + row + ( sakxo() - 0o1/0o2 ) * 0o1/0o20;
        const k6liqVem2 = Math.max(0o6, Math.ceil(Math.PI * 0o2 * k6liqKa5ik / ( k6liq.ka5ik > 0o1 ? 0o2/0o10 : 0o1/0o2 )));
        const k6liqTafkaq = sakxo() * Math.PI * 0o2;
        for ( let k2fe = 0o0; k2fe < k6liqVem2; k2fe++ ) {
          const tafkaq = k6liqTafkaq + k2fe / k6liqVem2 * Math.PI * 0o2;
          kf2BordaXa3e(k6liq.raq + Math.cos(tafkaq) * k6liqKa5ik,
            k6liq.kaq + Math.sin(tafkaq) * k6liqKa5ik);
        }
      }
    }
  }

  const raqaQoxa = new THREE.Matrix4();
  const raqa = new THREE.Vector3();
  const p6zukani = new THREE.Vector3();
  const weh2 = new THREE.Color();
  const weh2Kek = new THREE.Color();
  let neq2qVem2 = 0o0;
  for ( const [ ca3aq, hatXa3e ] of hatChunk ) {
    if ( hatXa3e.length === 0o0 ) continue;
    const hunaqKek = Math.abs(ca3aq) % 0o3;
    const cecax2l = kf2Xa3eTanekPucuta(qoxaHat[hunaqKek], hatXa3e.length);
    const slafCax2l = cecax2l.getAttribute("tsiicaSlafCax2l") as THREE.InstancedBufferAttribute;
    const cakamaha = new THREE.InstancedMesh(cecax2l, pukek, hatXa3e.length);
    for ( let tom6K2fe = 0o0; tom6K2fe < hatXa3e.length; tom6K2fe++ ) {
      const xa3e = hatXa3e[tom6K2fe];
      XA3ETAFKAQS2SABO.setFromEuler(XA3ETAFKAQRAQA.set(0o0, xa3e.tafkaq, 0o0));
      raqaQoxa.compose(raqa.set(xa3e.raq, xa3e.l6da, xa3e.kaq), XA3ETAFKAQS2SABO,
        p6zukani.set(xa3e.p6zukRaq, xa3e.p6zukL6da, xa3e.p6zukKaq));
      cakamaha.setMatrixAt(tom6K2fe, raqaQoxa);
      slafCax2l.setXY(tom6K2fe, xa3e.hagaRaq, xa3e.hagaKaq);
      mut6qWeh2(weh2Kek, xa3e.l6da, xa3e.raq, xa3e.kaq, xa3e.haga, tsasaVem2Tsiike);
      cakamaha.setColorAt(tom6K2fe, weh2.copy(weh2Kek));
    }
    slafCax2l.needsUpdate = true;
    cakamaha.instanceMatrix.needsUpdate = true;
    if ( cakamaha.instanceColor ) cakamaha.instanceColor.needsUpdate = true;
    cakamaha.name = XA3ETANEKSAK;
    cakamaha.matrixWorldAutoUpdate = false;
    cakamaha.computeBoundingSphere();
    tlunakTanek(tanekHate, {
      cakamaha,
      raqKozunu: xaqadiK2fe + ( Math.floor(ca3aq / 0o100) + 0o1/0o2 ) * XA3ECECAX2L,
      kaqKxa: xaqadiKaqK2fe + ( ca3aq % 0o100 + 0o1/0o2 ) * XA3ECECAX2L,
      hatanek: [ cecax2l, ...kobesaiQoxaHat[hunaqKek].map(kobesaiKek =>
        kf2Xa3eTanekPucuta(kobesaiKek, hatXa3e.length, slafCax2l)) ],
      hatanekH6kuni: [ XA3EKOBESAIH6KUNI, XA3EKOBESAIH6KUNI2 ],
    });
    kf23ak2Xa3e();
    if ( ++neq2qVem2 % XA3ECECAX2LKOL2 === 0o0 ) await kol2();
  }
  await kol2();
}