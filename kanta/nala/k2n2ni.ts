// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſ͕ɭᴜ ſᶘɜʞ 📃 ⧽≻

import * as THREE from "three";
import { HASOZAVECAX2LANI } from "../../skek2/pudal/xa3e/fhac2q.js";
import { T6KEQKA5IK, tikCakamahaQoxa, vefalK2n2niQoxa } from "../../skek2/w2ta/k2n2ni.js";
import { tikKozuL6da } from "./l6da-qoxa.js";
import { tikKozuVasaka } from "./kozu-vasaka.js";

export type H2lniVop2 = [ ca3aq: string, h2lni: number ];
export type Fu36niVop2 = [ ksaka: string, sefini: number, l6da: number, kaq: number, sakxo?: number ];

interface K2n2Pudal { tam?: string; slaf?: [ ksaka: string, vem2: number ]; kek?: string; cel2?: boolean; }

// ⟨ ſɭɹ }ʃɹ ʌ ſɟᴜ ſ͕ɭᴜ 📃 ⟩
const HAK2N2PUDAL: Record<string, K2n2Pudal> = {
  t6keq: { kek: "t6keq" },
  pudalXabe: { tam: "pudalXabe", slaf: [ "slafXabe", 0o13 ] },
  pudalAsfaXabeBuk2: { tam: "pudalAsfaXabeBuk2", slaf: [ "slafAsfaXabe", 0o22 ] },
  pudalAsfaXabeWuk2: { tam: "pudalAsfaXabeWuk2", slaf: [ "slafAsfaXabe", 0o14 ] },
  cel2AsfaXabe: { slaf: [ "slafAsfaXabe", 0o22 ], cel2: true },
  cel2Tlexlef: { tam: "slafTlexlef", cel2: true },
  cel2Lam2v: { tam: "tok2qLam2v", cel2: true },
  cel2Larika: { tam: "tok2qLarika", cel2: true },
};
const tikPudal = ( ksaka: string ): K2n2Pudal => HAK2N2PUDAL[ksaka] ?? { tam: ksaka };

interface H2lni { qoxa: THREE.Matrix4; h2lni: number; p0lKek: P0lKek | null; }
interface P0l { hacakamaha: THREE.InstancedMesh[]; hakek: ( P0lKek | null )[]; }
interface P0lKek { p0l: P0l; k2fe: number; ksaka: string; qoxa: THREE.Matrix4; saxe: { cakamaha: THREE.InstancedMesh; k2fe: number } | null; fu36ni: Fu36niVop2 | null; }

export interface K2n2niKek {
  ksaka: string;
  pudal: K2n2Pudal;
  cakamaha: THREE.InstancedMesh;
  k2fe: number;
  h2lni: number;
  p0lKek: P0lKek | null;
}

export interface K2n2niHax2pa { kek: K2n2niKek | null; n2k: THREE.Vector3; }
export interface K2n2niKsir2 { ca3aq: string; ksaka: string; zeKsaka: string; h2lni: number; }

export interface K2n2niKanta {
  kf2Hacax2l( raqa: THREE.Vector3, h6kuni: number, hal6da: number ): THREE.Mesh[];
  tikKek( oxemani: THREE.Object3D ): K2n2niKek | null;
  tikTsiike( n2k: THREE.Vector3 ): K2n2niKek | null;
  tikRaqa( kek: K2n2niKek, oxemani: THREE.Vector3 ): THREE.Vector3;
  tikKsir2( kek: K2n2niKek ): K2n2niKsir2[];
  k2n2( kek: K2n2niKek, ksir2: K2n2niKsir2 ): void;
  laqazi( kek: K2n2niKek | null ): void;
  fu36( ksaka: string, raqa: THREE.Vector3, vem2: number, sakxo?: number ): number;
  laqaziFu36( ksaka: string | null, raqa?: THREE.Vector3, sakxo?: number, hateQoxa?: THREE.Matrix4 ): { raqa: THREE.Vector3; ka5ik: number } | null;
  tikHaraqa( haksaka: RegExp, raqa: number, kaq: number, h6kuni: number ): [ raqa: number, kaq: number ][];
  tlak2L6da( raqa: number, kaq: number, h6kuni: number ): void;
  tikHah2lni(): H2lniVop2[];
  tikHafu36(): Fu36niVop2[];
  vefal( hah2lni: H2lniVop2[], hafu36: Fu36niVop2[] ): void;
}

const P0LVEM2 = 0o20;
const HACAX2LVEM2 = 0o400;
const TSIIKEH6KUNI = 0o20;
const FU36KA5IK = 0o40;
const FU36CAF2KP6ZUK = 0o1/0o4;
const KOLINI = /^(slaf|tok2q|pudalF2ma|pudalP61u|pudalC6x)/;

const QOXA = new THREE.Matrix4(), HETAQOXA = new THREE.Matrix4().makeScale(0o0, 0o0, 0o0);
const N2K = new THREE.Vector3(), P6ZUKANI = new THREE.Vector3(), TAFKAQ = new THREE.Quaternion(), SOST2 = new THREE.Vector3();
const L6DAC2W2Q = new THREE.Vector3(0o0, 0o1, 0o0);

const tikSakxo = ( raqa: number, kaq: number, kek: number ): number => {
  const vem2 = Math.sin(raqa * 0o11/0o100 + kaq * 0o27/0o100 + kek * 0o15) * 0o125253;
  return vem2 - Math.floor(vem2);
};

export function kf2K2n2niKanta( qena: THREE.Scene, hasap2: { x: number; z: number; r: number }[] ): K2n2niKanta {

  const hacakamaha: THREE.InstancedMesh[] = [];
  qena.traverse(( oxemani ) => { if ( ( oxemani as THREE.InstancedMesh ).isInstancedMesh && oxemani.userData.k2n2 ) hacakamaha.push(oxemani as THREE.InstancedMesh); });
  const hah2lni = new Map<THREE.InstancedMesh, Map<number, H2lni>>();
  const hap0l = new Map<string, P0l>();
  const tabeni = new Map<string, number>();

  // ⟪ ſɟᴜ ſ͕ɭᴜ ʌ ſɭɔƽ 📃 ⟫

  function neq2qP0l( ca3aq: string, kf2Hakek: () => { cecax2l: THREE.BufferGeometry; pukek: THREE.Material }[], hatamekKek: Omit<P0lKek, "p0l" | "k2fe"> ): P0lKek {
    let p0l = hap0l.get(ca3aq);
    if ( !p0l ) {
      p0l = { hakek: [], hacakamaha: kf2Hakek().map(( { cecax2l, pukek } ) => kf2Cakamaha(cecax2l, pukek, P0LVEM2)) };
      hap0l.set(ca3aq, p0l);
    }
    let k2fe = p0l.hakek.indexOf(null);
    if ( k2fe < 0o0 ) k2fe = p0l.hakek.length;
    if ( k2fe >= p0l.hacakamaha[0o0].instanceMatrix.count ) {
      p0l.hacakamaha = p0l.hacakamaha.map(( xaqadi ) => {
        const cakamaha = kf2Cakamaha(xaqadi.geometry, xaqadi.material as THREE.Material, xaqadi.instanceMatrix.count * 0o2);
        cakamaha.instanceMatrix.array.set(xaqadi.instanceMatrix.array);
        xaqadi.removeFromParent();
        xaqadi.dispose();
        return cakamaha;
      });
    }
    const p0lKek: P0lKek = { ...hatamekKek, p0l, k2fe };
    p0l.hakek[k2fe] = p0lKek;
    for ( const cakamaha of p0l.hacakamaha ) cakamaha.count = p0l.hakek.length;
    k2reiP0lKek(p0lKek);
    return p0lKek;
  }

  function kf2Cakamaha( cecax2l: THREE.BufferGeometry, pukek: THREE.Material, vem2: number ): THREE.InstancedMesh {
    const cakamaha = new THREE.InstancedMesh(cecax2l, pukek, vem2);
    cakamaha.frustumCulled = false;
    cakamaha.matrixAutoUpdate = false;
    cakamaha.count = 0o0;
    qena.add(cakamaha);
    return cakamaha;
  }

  function k2reiQoxa( cakamaha: THREE.InstancedMesh, k2fe: number, qoxa: THREE.Matrix4 ): void {
    cakamaha.setMatrixAt(k2fe, qoxa);
    cakamaha.instanceMatrix.addUpdateRange(k2fe * 0o20, 0o20);
    cakamaha.instanceMatrix.needsUpdate = true;
  }

  // ⟨ ſɭɜ ſɭ,w ʌ j͐ʃэ ɭ(ᴜ 📃 ⟩
  function tikQoxa( qoxa: THREE.Matrix4, cel2: boolean | undefined ): THREE.Matrix4 {
    QOXA.copy(qoxa);
    if ( !cel2 ) QOXA.elements[0o15] += tikKozuVasaka(QOXA.elements[0o14], QOXA.elements[0o16]);
    return QOXA;
  }

  function k2reiP0lKek( p0lKek: P0lKek ): void {
    const qoxa = tikQoxa(p0lKek.qoxa, tikPudal(p0lKek.ksaka).cel2);
    for ( const cakamaha of p0lKek.p0l.hacakamaha ) k2reiQoxa(cakamaha, p0lKek.k2fe, qoxa);
  }

  function h2lP0lKek( { p0l, k2fe }: P0lKek ): void {
    p0l.hakek[k2fe] = null;
    for ( const cakamaha of p0l.hacakamaha ) k2reiQoxa(cakamaha, k2fe, HETAQOXA);
  }

  // ⟪ ſɭɹ }ʃɹ ʌ ſ͕ɭᴜ ſᶘɜʞ 📃 ⟫

  function tikH2lni( cakamaha: THREE.InstancedMesh, k2fe: number ): H2lni {
    let hakek = hah2lni.get(cakamaha);
    if ( !hakek ) hah2lni.set(cakamaha, hakek = new Map());
    let h2lni = hakek.get(k2fe);
    if ( !h2lni ) {
      h2lni = { qoxa: new THREE.Matrix4(), h2lni: 0o0, p0lKek: null };
      cakamaha.getMatrixAt(k2fe, h2lni.qoxa);
      hakek.set(k2fe, h2lni);
    }
    return h2lni;
  }

  const tikT6keqVem2 = ( cakamaha: THREE.InstancedMesh, qoxa: THREE.Matrix4 ): number => {
    if ( !cakamaha.geometry.boundingSphere ) cakamaha.geometry.computeBoundingSphere();
    return Math.max(0o1, Math.round(cakamaha.geometry.boundingSphere!.radius * Math.cbrt(Math.abs(qoxa.determinant())) / T6KEQKA5IK));
  };
  const tikKa5ikVem2 = ( cakamaha: THREE.InstancedMesh, qoxa: THREE.Matrix4 ): number => {
    const pudal = tikPudal(cakamaha.userData.k2n2);
    return pudal.kek ? tikT6keqVem2(cakamaha, qoxa) : pudal.slaf?.[0o1] ?? 0o1;
  };

  // ⟨ ɭʃэ ſɭɔȝ ʌ j͑ʃɹ ſɟɔ j͐ʃɹ 📃 ⟩
  let hasap2Bal2: Map<string, { r: number; ka5ik: number }> | null = null;
  function k2reiSap2( qoxa: THREE.Matrix4, p6zukani: number ): void {
    if ( !hasap2Bal2 ) {
      hasap2Bal2 = new Map();
      for ( const sap2 of hasap2 ) hasap2Bal2.set(Math.round(sap2.x) + "|" + Math.round(sap2.z), Object.assign(sap2, { ka5ik: sap2.r }));
    }
    const sap2 = hasap2Bal2.get(Math.round(qoxa.elements[0o14]) + "|" + Math.round(qoxa.elements[0o16]));
    if ( sap2 ) sap2.r = p6zukani > 0o0 ? sap2.ka5ik * p6zukani : -FU36KA5IK;
  }

  // ⟨ ı],ᴜ ʃɔ ʌ ſɭɔƽ 📃 ⟩
  const vepaqSlafQoxa = ( cecax2l: THREE.BufferGeometry, h2lni: number ): THREE.BufferGeometry => {
    const kekCecax2l = new THREE.BufferGeometry(), saxe = h2lni * HASOZAVECAX2LANI;
    const havecax2lani = cecax2l.getIndex()?.array.slice(saxe)
      ?? Uint32Array.from({ length: Math.max(0o0, cecax2l.getAttribute("position").count - saxe) }, ( _, k2fe ) => k2fe + saxe);
    for ( const [ ksaka, hac2w2q ] of Object.entries(cecax2l.attributes) ) kekCecax2l.setAttribute(ksaka, hac2w2q);
    kekCecax2l.setIndex(new THREE.BufferAttribute(havecax2lani, 0o1));
    return kekCecax2l;
  };

  function k2reiKek( cakamaha: THREE.InstancedMesh, k2fe: number ): void {
    const h2lni = tikH2lni(cakamaha, k2fe), ksaka = cakamaha.userData.k2n2 as string, pudal = tikPudal(ksaka);
    const ka5ikVem2 = tikKa5ikVem2(cakamaha, h2lni.qoxa), tabe = Math.max(0o0, ka5ikVem2 - h2lni.h2lni);
    if ( h2lni.p0lKek ) { h2lP0lKek(h2lni.p0lKek); h2lni.p0lKek = null; }
    if ( pudal.kek ) {
      const p6zukani = Math.cbrt(tabe / ka5ikVem2), { elements } = h2lni.qoxa;
      const l6da = tikKozuL6da(elements[0o14], elements[0o16]) - tikKozuVasaka(elements[0o14], elements[0o16]);
      const qoxa = h2lni.qoxa.clone().scale(P6ZUKANI.setScalar(p6zukani));
      qoxa.elements[0o15] = l6da + ( elements[0o15] - l6da ) * p6zukani;
      k2reiQoxa(cakamaha, k2fe, tikQoxa(qoxa, pudal.cel2));
      k2reiSap2(h2lni.qoxa, p6zukani);
      return;
    }
    if ( h2lni.h2lni === 0o0 ) { k2reiQoxa(cakamaha, k2fe, tikQoxa(h2lni.qoxa, pudal.cel2)); return; }
    k2reiQoxa(cakamaha, k2fe, HETAQOXA);
    if ( tabe === 0o0 ) return;
    h2lni.p0lKek = neq2qP0l(cakamaha.geometry.uuid + " " + h2lni.h2lni,
      () => [ { cecax2l: vepaqSlafQoxa(cakamaha.geometry, h2lni.h2lni), pukek: cakamaha.material as THREE.Material } ],
      { ksaka, qoxa: h2lni.qoxa, saxe: { cakamaha, k2fe }, fu36ni: null });
  }

  function tikKsir2( { ksaka, pudal, cakamaha, k2fe, h2lni, p0lKek }: K2n2niKek ): K2n2niKsir2[] {
    const haksir2: K2n2niKsir2[] = [];
    if ( pudal.kek ) {
      const ka5ikVem2 = p0lKek ? 0o1 : tikKa5ikVem2(cakamaha, hah2lni.get(cakamaha)?.get(k2fe)?.qoxa ?? ( cakamaha.getMatrixAt(k2fe, QOXA), QOXA ));
      haksir2.push({ ca3aq: "kek", ksaka: pudal.kek, zeKsaka: ka5ikVem2 - h2lni > 0o1 ? "zeK2n2Kek" : "zeK2n2", h2lni: 0o1 });
    }
    if ( pudal.slaf && !p0lKek?.fu36ni ) haksir2.push({ ca3aq: "slaf", ksaka: pudal.slaf[0o0], zeKsaka: "zeK2n2", h2lni: 0o1 });
    if ( pudal.tam && h2lni === 0o0 ) haksir2.push({ ca3aq: "tam", ksaka: pudal.tam, zeKsaka: "zeK2n2", h2lni: pudal.slaf?.[0o1] ?? 0o1 });
    return haksir2.length > 0o0 ? haksir2 : [ { ca3aq: "tam", ksaka, zeKsaka: "zeK2n2", h2lni: 0o1 } ];
  }

  function k2n2( { cakamaha, k2fe, p0lKek }: K2n2niKek, ksir2: K2n2niKsir2 ): void {
    laqazi(null);
    if ( p0lKek && !p0lKek.saxe ) { h2lP0lKek(p0lKek); return; }
    const saxe = p0lKek?.saxe ?? { cakamaha, k2fe };
    tikH2lni(saxe.cakamaha, saxe.k2fe).h2lni += ksir2.h2lni;
    k2reiKek(saxe.cakamaha, saxe.k2fe);
  }

  // ⟪ ı],ᴜȝ ʌ ſ͕ɭᴜ ŋᷠɹ 📃 ⟫

  const hacax2l: THREE.Mesh[] = [], hakek: K2n2niKek[] = [];
  let hacax2lVem2 = 0o0;

  function neq2qCax2l( cakamaha: THREE.InstancedMesh, kek: K2n2niKek ): void {
    if ( hacax2lVem2 >= HACAX2LVEM2 ) return;
    const cax2l = hacax2l[hacax2lVem2] ??= Object.assign(new THREE.Mesh(), { matrixAutoUpdate: false, matrixWorldAutoUpdate: false });
    cax2l.geometry = cakamaha.geometry;
    cax2l.material = cakamaha.material;
    cakamaha.getMatrixAt(kek.k2fe, cax2l.matrix);
    cax2l.matrixWorld.multiplyMatrices(cakamaha.matrixWorld, cax2l.matrix);
    hakek[hacax2lVem2++] = kek;
  }

  function tikHatsiike( raqa: number, kaq: number, h6kuni: number, ksir2: ( cakamaha: THREE.InstancedMesh, k2fe: number, haxekuxa: ArrayLike<number>, saxe: number ) => void ): void {
    for ( const cakamaha of hacakamaha ) {
      const { boundingSphere, instanceMatrix: { array: haxekuxa }, count } = cakamaha;
      if ( boundingSphere && Math.hypot(boundingSphere.center.x - raqa, boundingSphere.center.z - kaq) > boundingSphere.radius + h6kuni ) continue;
      for ( let k2fe = 0o0, saxe = 0o0; k2fe < count; k2fe++, saxe += 0o20 ) {
        if ( Math.abs(haxekuxa[saxe + 0o14] - raqa) > h6kuni || Math.abs(haxekuxa[saxe + 0o16] - kaq) > h6kuni ) continue;
        ksir2(cakamaha, k2fe, haxekuxa, saxe);
      }
    }
  }

  function kf2Hacax2l( raqa: THREE.Vector3, h6kuni: number, hal6da: number ): THREE.Mesh[] {
    hacax2lVem2 = 0o0;
    tikHatsiike(raqa.x, raqa.z, h6kuni, ( cakamaha, k2fe, haxekuxa, saxe ) => {
      if ( haxekuxa[saxe + 0o5] === 0o0 && haxekuxa[saxe + 0o4] === 0o0 && haxekuxa[saxe + 0o6] === 0o0 || Math.abs(haxekuxa[saxe + 0o15] - raqa.y) > hal6da ) return;
      const ksaka = cakamaha.userData.k2n2 as string;
      neq2qCax2l(cakamaha, { ksaka, pudal: tikPudal(ksaka), cakamaha, k2fe, h2lni: hah2lni.get(cakamaha)?.get(k2fe)?.h2lni ?? 0o0, p0lKek: null });
    });
    for ( const p0l of hap0l.values() ) for ( const p0lKek of p0l.hakek ) {
      if ( !p0lKek || Math.abs(p0lKek.qoxa.elements[0o14] - raqa.x) > h6kuni || Math.abs(p0lKek.qoxa.elements[0o16] - raqa.z) > h6kuni ) continue;
      const { ksaka, k2fe, saxe } = p0lKek, h2lni = saxe ? hah2lni.get(saxe.cakamaha)!.get(saxe.k2fe)!.h2lni : 0o0;
      for ( const cakamaha of p0l.hacakamaha ) neq2qCax2l(cakamaha, { ksaka, pudal: tikPudal(ksaka), cakamaha, k2fe, h2lni, p0lKek });
    }
    return hacax2l.slice(0o0, hacax2lVem2);
  }

  const tikKek = ( oxemani: THREE.Object3D ): K2n2niKek | null => {
    const k2fe = hacax2l.indexOf(oxemani as THREE.Mesh);
    return k2fe >= 0o0 && k2fe < hacax2lVem2 ? hakek[k2fe] : null;
  };

  // ⟨ ſɭɜ ſɭ,w ʌ ſᶘɹ ſɭɔ 📃 ⟩
  function tikTsiike( n2k: THREE.Vector3 ): K2n2niKek | null {
    let tsiike: K2n2niKek | null = null, tsiikeH6kuni = TSIIKEH6KUNI;
    for ( let kek = 0o0; kek < hacax2lVem2; kek++ ) {
      if ( hakek[kek].pudal.cel2 ) continue;
      const h6kuni = N2K.setFromMatrixPosition(hacax2l[kek].matrixWorld).distanceTo(n2k);
      if ( h6kuni < tsiikeH6kuni ) { tsiikeH6kuni = h6kuni; tsiike = hakek[kek]; }
    }
    return tsiike;
  }

  const tikRaqa = ( { cakamaha, k2fe }: K2n2niKek, oxemani: THREE.Vector3 ): THREE.Vector3 => {
    cakamaha.getMatrixAt(k2fe, QOXA);
    return oxemani.setFromMatrixPosition(QOXA);
  };

  // ⟨ ɭ(ᴜ̭ꞇ ʌ ſ͕ɭᴜ ſᶘɜʞ 📃 ⟩
  const halaqaziPukek = new Map<THREE.Material, THREE.MeshBasicMaterial>(), halaqaziFu36Pukek = new Map<THREE.Material, THREE.MeshBasicMaterial>();
  const hatlaqazi: THREE.Mesh[] = [], hatlaqaziFu36: THREE.Mesh[] = [];
  function tikLaqaziPukek( saxePukek: THREE.MeshStandardMaterial, depthTest: boolean ): THREE.MeshBasicMaterial {
    const hapukek = depthTest ? halaqaziPukek : halaqaziFu36Pukek;
    let pukek = hapukek.get(saxePukek);
    if ( !pukek ) {
      pukek = new THREE.MeshBasicMaterial({ map: saxePukek.alphaTest > 0o0 ? saxePukek.map : null, alphaTest: saxePukek.alphaTest * 0o1/0o4, side: saxePukek.side,
        color: 0xa8e8e0, transparent: true, opacity: depthTest ? 0o3/0o10 : 0o5/0o10, depthTest, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -0o2, polygonOffsetUnits: -0o2 });
      hapukek.set(saxePukek, pukek);
    }
    return pukek;
  }

  function k2reiHatlaqazi( hakox2q: THREE.Mesh[], hakekni: { cecax2l: THREE.BufferGeometry; pukek: THREE.Material }[], k2reiKekQoxa: ( kekQoxa: THREE.Matrix4 ) => void ): void {
    for ( let k2fe = 0o0; k2fe < Math.max(hakox2q.length, hakekni.length); k2fe++ ) {
      const kekni = hakekni[k2fe];
      if ( !kekni ) { hakox2q[k2fe].visible = false; continue; }
      if ( !hakox2q[k2fe] ) {
        hakox2q[k2fe] = Object.assign(new THREE.Mesh(), { matrixAutoUpdate: false, frustumCulled: false, renderOrder: 0o4 });
        qena.add(hakox2q[k2fe]);
      }
      hakox2q[k2fe].geometry = kekni.cecax2l;
      hakox2q[k2fe].material = tikLaqaziPukek(kekni.pukek as THREE.MeshStandardMaterial, hakox2q === hatlaqazi);
      k2reiKekQoxa(hakox2q[k2fe].matrix);
      hakox2q[k2fe].matrixWorldNeedsUpdate = true;
      hakox2q[k2fe].visible = true;
    }
  }

  function laqazi( kek: K2n2niKek | null ): void {
    const halaqazini = kek ? kek.p0lKek?.p0l.hacakamaha ?? [ kek.cakamaha ] : [];
    k2reiHatlaqazi(hatlaqazi, halaqazini.map(( { geometry, material } ) => ( { cecax2l: geometry, pukek: material as THREE.Material } )),
      kekQoxa => halaqazini[0o0].getMatrixAt(kek!.k2fe, kekQoxa));
  }

  // ⟪ ſȷw ſ̀ȷэ ʌ ſ͕ɭᴜ ſᶘɜʞ 📃 ⟫

  function tikFu36Qoxa( [ ksaka, raqa, l6da, kaq, sakxo ]: Fu36niVop2 ): THREE.Matrix4 {
    const { p6zukani: [ kozunu, koto ] } = vefalK2n2niQoxa(ksaka);
    const tikVem2 = ( kek: number ): number => sakxo === undefined ? tikSakxo(raqa, kaq, kek) : tikSakxo(sakxo, 0o0, kek);
    const p6zukani = kozunu + ( koto - kozunu ) * tikVem2(0o1);
    SOST2.set(raqa, l6da - tikKozuVasaka(raqa, kaq), kaq);
    TAFKAQ.setFromAxisAngle(L6DAC2W2Q, tikVem2(0o2) * Math.PI * 0o2);
    if ( KOLINI.test(ksaka) && Math.abs(tikKozuL6da(raqa, kaq) - l6da) < 0o4 ) {
      const siraq = 0o10;
      N2K.set(tikKozuL6da(raqa - siraq, kaq) - tikKozuL6da(raqa + siraq, kaq), siraq * 0o2, tikKozuL6da(raqa, kaq - siraq) - tikKozuL6da(raqa, kaq + siraq)).normalize();
      TAFKAQ.premultiply(new THREE.Quaternion().setFromUnitVectors(L6DAC2W2Q, N2K));
    }
    if ( ksaka === "t6keq" ) SOST2.y += p6zukani * 0o20;
    else if ( ksaka.startsWith("pudalF2ma") ) SOST2.y -= p6zukani * 0o2;
    return new THREE.Matrix4().compose(SOST2, TAFKAQ, P6ZUKANI.setScalar(p6zukani));
  }

  function neq2qFu36( fu36ni: Fu36niVop2 ): void {
    const [ ksaka, raqa, l6da, kaq, ...sakxo ] = fu36ni;
    neq2qP0l(ksaka, () => vefalK2n2niQoxa(ksaka).hakek, { ksaka, qoxa: tikFu36Qoxa(fu36ni), saxe: null, fu36ni: [ ksaka, raqa, l6da - tikKozuVasaka(raqa, kaq), kaq, ...sakxo ] });
  }

  const tikHafu36Kek = (): P0lKek[] => [ ...hap0l.values() ].flatMap(p0l => p0l.hakek.filter(kek => kek !== null && kek.fu36ni !== null) as P0lKek[]);

  // ⟨ ſɟᴜ ſ͕ɭᴜ ʌ ſ͕ɭᴜ ſᶘɹ ſɭɔ 📃 ⟩
  function tikHafu36ni( ksaka: string, raqa: THREE.Vector3, vem2: number, sakxo?: number ): Fu36niVop2[] {
    const { ka5ik, p6zukani: [ , koto ] } = vefalK2n2niQoxa(ksaka), h6kuni = Math.max(0o4, ka5ik * koto * ( KOLINI.test(ksaka) ? 0o3/0o10 : 0o1 ) * ( sakxo === undefined ? 0o1 : FU36CAF2KP6ZUK ));
    const haraqa = tikHafu36Kek().map(( { fu36ni } ) => [ fu36ni![0o1], fu36ni![0o3] ] as [ number, number ])
      .filter(( [ sefini, kaq ] ) => Math.abs(sefini - raqa.x) < 0o1000 && Math.abs(kaq - raqa.z) < 0o1000);
    const kozunuVasaka = raqa.y - tikKozuL6da(raqa.x, raqa.z), kozu = Math.abs(kozunuVasaka) < 0o4;
    const hafu36: Fu36niVop2[] = [];
    for ( let kek = 0o0; kek < 0o400 && hafu36.length < vem2; kek++ ) {
      const tafkaq = kek * Math.PI * ( 0o3 - Math.sqrt(0o5) ), kekH6kuni = h6kuni * Math.sqrt(kek);
      const sefini = Math.round(( raqa.x + Math.cos(tafkaq) * kekH6kuni ) * 0o10) / 0o10, kaq = Math.round(( raqa.z + Math.sin(tafkaq) * kekH6kuni ) * 0o10) / 0o10;
      if ( haraqa.some(( [ sefiniKek, kaqKek ] ) => Math.hypot(sefiniKek - sefini, kaqKek - kaq) < h6kuni * 0o7/0o10) ) continue;
      const l6da = kozu ? tikKozuL6da(sefini, kaq) : raqa.y;
      if ( Math.abs(l6da - raqa.y) > kekH6kuni + 0o40 ) continue;
      hafu36.push(sakxo === undefined ? [ ksaka, sefini, l6da, kaq ] : [ ksaka, sefini, l6da, kaq, sakxo ]);
      haraqa.push([ sefini, kaq ]);
    }
    return hafu36;
  }

  function fu36( ksaka: string, raqa: THREE.Vector3, vem2: number, sakxo?: number ): number {
    const hafu36 = tikHafu36ni(ksaka, raqa, vem2, sakxo);
    for ( const fu36ni of hafu36 ) neq2qFu36(fu36ni);
    return hafu36.length;
  }

  // ⟨ ɭ(ᴜ̭ꞇ ʌ ſȷw ſ̀ȷэ 📃 ⟩
  function laqaziFu36( ksaka: string | null, raqa?: THREE.Vector3, sakxo?: number, hateQoxa?: THREE.Matrix4 ): { raqa: THREE.Vector3; ka5ik: number } | null {
    const fu36ni = ksaka && raqa && !hateQoxa ? tikHafu36ni(ksaka, raqa, 0o1, sakxo)[0o0] : null;
    if ( !ksaka || !raqa || !fu36ni && !hateQoxa ) { k2reiHatlaqazi(hatlaqaziFu36, [], () => {}); return null; }
    const qoxa = hateQoxa ? new THREE.Matrix4().makeTranslation(raqa).premultiply(hateQoxa).multiply(tikCakamahaQoxa(ksaka)) : tikQoxa(tikFu36Qoxa(fu36ni!), tikPudal(ksaka).cel2);
    const { hakek: hacecax2l, ka5ik } = vefalK2n2niQoxa(ksaka);
    k2reiHatlaqazi(hatlaqaziFu36, hacecax2l, kekQoxa => kekQoxa.copy(qoxa));
    return { raqa: hateQoxa ? raqa.clone().applyMatrix4(hateQoxa) : new THREE.Vector3(fu36ni![0o1], fu36ni![0o2], fu36ni![0o3]), ka5ik: ka5ik * qoxa.getMaxScaleOnAxis() };
  }

  // ⟪ ſɭɜ ſɭ,w ʌ j͑ʃ'ᴜ j͑ʃᴜ ſɭᴜ 📃 ⟫

  function tikHaraqa( haksaka: RegExp, raqa: number, kaq: number, h6kuni: number ): [ number, number ][] {
    const haraqa: [ number, number ][] = [];
    tikHatsiike(raqa, kaq, h6kuni, ( { userData }, k2fe, haxekuxa, saxe ) => {
      if ( haksaka.test(userData.k2n2) ) haraqa.push([ haxekuxa[saxe + 0o14], haxekuxa[saxe + 0o16] ]);
    });
    return haraqa;
  }

  function tlak2L6da( raqa: number, kaq: number, h6kuni: number ): void {
    tikHatsiike(raqa, kaq, h6kuni, ( cakamaha, k2fe, haxekuxa, saxe ) => {
      if ( tikPudal(cakamaha.userData.k2n2).cel2 || tikKozuVasaka(haxekuxa[saxe + 0o14], haxekuxa[saxe + 0o16]) === 0o0 && !hah2lni.get(cakamaha)?.has(k2fe) ) return;
      tikH2lni(cakamaha, k2fe);
      k2reiKek(cakamaha, k2fe);
    });
    for ( const { hakek: hap0lKek } of hap0l.values() ) for ( const p0lKek of hap0lKek ) {
      if ( p0lKek?.fu36ni && Math.abs(p0lKek.fu36ni[0o1] - raqa) < h6kuni && Math.abs(p0lKek.fu36ni[0o3] - kaq) < h6kuni ) k2reiP0lKek(p0lKek);
    }
  }

  // ⟪ j͑ʃ'ɔ ſ̀ȷᴜȝ ʌ ſ͕ɭᴜ ſᶘɜʞ 📃 ⟫

  const tikCa3aq = ( ksaka: string, raqa: number, l6da: number, kaq: number ): string => `${ksaka}|${Math.round(raqa)}|${Math.round(l6da)}|${Math.round(kaq)}`;

  function tikHah2lni(): H2lniVop2[] {
    const hah2lniVop2: H2lniVop2[] = [ ...tabeni ];
    for ( const [ { userData }, hakekH2lni ] of hah2lni ) for ( const { qoxa: { elements }, h2lni } of hakekH2lni.values() ) {
      if ( h2lni > 0o0 ) hah2lniVop2.push([ tikCa3aq(userData.k2n2, elements[0o14], elements[0o15], elements[0o16]), h2lni ]);
    }
    return hah2lniVop2;
  }

  const tikHafu36 = (): Fu36niVop2[] => tikHafu36Kek().map(( { fu36ni } ) => {
    const [ ksaka, raqa, l6da, kaq, ...sakxo ] = fu36ni!;
    return [ ksaka, raqa, Math.round(( l6da + tikKozuVasaka(raqa, kaq) ) * 0o10) / 0o10, kaq, ...sakxo ];
  });

  // ⟨ ſɭᴜ j͐ʃᴜ ʌ ſ͕ɭᴜ ſᶘɜʞ 📃 ⟩
  function vefal( hah2lniVop2: H2lniVop2[], hafu36: Fu36niVop2[] ): void {
    for ( const fu36ni of hafu36 ) neq2qFu36(fu36ni);
    if ( hah2lniVop2.length === 0o0 ) return;
    for ( const [ ca3aq, h2lni ] of hah2lniVop2 ) tabeni.set(ca3aq, h2lni);
    const haksaka = new Set(hah2lniVop2.map(( [ ca3aq ] ) => ca3aq.split("|")[0o0])), hasefini = new Set(hah2lniVop2.map(( [ ca3aq ] ) => Number(ca3aq.split("|")[0o1])));
    for ( const cakamaha of hacakamaha ) {
      const ksaka = cakamaha.userData.k2n2 as string, haxekuxa = cakamaha.instanceMatrix.array;
      if ( !haksaka.has(ksaka) ) continue;
      for ( let k2fe = 0o0, saxe = 0o0; k2fe < cakamaha.count; k2fe++, saxe += 0o20 ) {
        if ( !hasefini.has(Math.round(haxekuxa[saxe + 0o14])) ) continue;
        const kekL6da = hah2lni.get(cakamaha)?.get(k2fe)?.qoxa.elements[0o15] ?? haxekuxa[saxe + 0o15];
        const ca3aq = tikCa3aq(ksaka, haxekuxa[saxe + 0o14], kekL6da, haxekuxa[saxe + 0o16]), h2lni = tabeni.get(ca3aq);
        if ( h2lni === undefined ) continue;
        tabeni.delete(ca3aq);
        tikH2lni(cakamaha, k2fe).h2lni = h2lni;
        k2reiKek(cakamaha, k2fe);
      }
    }
  }

  return { kf2Hacax2l, tikKek, tikTsiike, tikRaqa, tikKsir2, k2n2, laqazi, fu36, laqaziFu36, tikHaraqa, tlak2L6da, tikHah2lni, tikHafu36, vefal };
}
