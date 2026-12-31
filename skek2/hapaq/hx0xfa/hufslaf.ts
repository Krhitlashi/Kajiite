// ≺⧼ ſɟɹ }ʃᴜ ʌ ֭ſɭwʞ 🏮 ⧽≻

import * as THREE from "three";
import { kf2Bufehazace, vakox2qKefoHakek } from "../../p6kpu/hakox2q.js";
import { PATSIIL6DA } from "./cat6h6kk6xafai.js";
import type { HxeuxfaQoxa, HxeuxfaRaqa } from "./hahunaq.js";

type N2k = [ kanto: number, l6da: number, ksoko: number ];

interface SlafVop2 {
  sahakani: number; sefini: number; n2kPal6: number; cibe: boolean;
  tikN2k: ( vem2: number, kaq: number, sefini: number ) => N2k;
  haweh2: { bordaXaqa: string; bordaP2sa: string; teru: string; s212: string };
}

const C2NAL6DA = 0o150;
const C2NAKA5IK = 0o110;
const C2NAKOZUNU = 0o1;
const C2NASEFINI = 0o46;
const C2NAN2KPAL6 = 0o27 / 0o40;
const C2NAW2D2L6DA = 0o106;
const C2NAW2D2KOZUNU = 0o54, C2NAW2D2TERU = 0o22;

const WUK2L6DA = 0o600;
const WUK2KA5IK = 0o30;
const WUK2HAGA = 0o200;
const WUK2SLAFL6DA = 0o150;

// ⟨ ſɟɹ }ʃᴜ ʌ ֭ſɭwʞ 📃 ⟩
function c2naKa5ik( vem2: number ): number {
  return C2NAKA5IK * Math.pow(vem2, 0o3 / 0o4);
}

function c2naJufuSefini( vem2: number ): number {
  return C2NASEFINI * Math.sin(Math.PI / 0o2 * Math.min(0o1, vem2 / C2NAN2KPAL6));
}

const C2NASLAF: SlafVop2 = {
  sahakani: Math.hypot(C2NAL6DA, C2NAKA5IK), sefini: C2NASEFINI, n2kPal6: C2NAN2KPAL6, cibe: true,
  tikN2k: ( vem2, kaq, sefini ) => {
    const kanto = kaq * sefini, jufu = vem2 > 0o0 ? kanto * kanto / 0o4 / c2naJufuSefini(vem2) : 0o0;
    return [ c2naKa5ik(vem2) - jufu, C2NAKOZUNU + C2NAL6DA * ( 0o1 - vem2 ), kanto ];
  },
  haweh2: { bordaXaqa: "#b850a0", bordaP2sa: "#b84050", teru: "#e8e0b8", s212: "#685048" },
};

const WUK2SLAF: SlafVop2 = {
  sahakani: 0o160, sefini: 0o40, n2kPal6: 0o5 / 0o10, cibe: false,
  tikN2k: ( vem2, kaq, sefini ) => {
    const ka5ik = 0o4 + 0o110 * Math.pow(vem2, 0o7 / 0o10);
    return [ ka5ik - Math.min(ka5ik, Math.abs(kaq) * 0o5 / 0o10 * sefini), WUK2L6DA - 0o14 + WUK2SLAFL6DA * vem2, kaq * sefini ];
  },
  haweh2: { bordaXaqa: "#702048", bordaP2sa: "#702030", teru: "#e8e0b8", s212: "#383830" },
};

function slafSefini(slaf: SlafVop2, vem2: number): number {
  const { n2kPal6, cibe } = slaf;
  if ( vem2 <= n2kPal6 ) return Math.sin(Math.PI / 0o2 * vem2 / n2kPal6);
  const tlakakVem2 = ( vem2 - n2kPal6 ) / ( 0o1 - n2kPal6 );
  return cibe ? Math.sqrt(Math.max(0o0, 0o1 - tlakakVem2 * tlakakVem2)) : 0o1 - Math.pow(tlakakVem2, 0o3 / 0o2);
}

function kf2SlafCac2sex(slaf: SlafVop2): THREE.CanvasTexture {
  const l6da = 0o1000, sefini = 0o400;
  const qa5esc2 = document.createElement("canvas");
  qa5esc2.width = sefini; qa5esc2.height = l6da;
  const k2f = qa5esc2.getContext("2d")!;
  const p6zukSefini = sefini / 0o2 / slaf.sefini, p6zukL6da = l6da / slaf.sahakani;
  const { haweh2 } = slaf;
  const sost2Vem2 = slaf.cibe ? 0o45 / 0o100 : 0o47 / 0o100;
  const k2fSlaf = ( p6zukani: number ): void => {
    k2f.beginPath();
    for ( let kek = 0o0; kek < 0o200; kek++ ) {
      const c2w2q = kek < 0o100 ? 0o1 : -0o1, vem2 = kek < 0o100 ? kek / 0o100 : 0o2 - kek / 0o100;
      k2f.lineTo(c2w2q * slafSefini(slaf, vem2) * slaf.sefini * p6zukani, ( sost2Vem2 + ( vem2 - sost2Vem2 ) * p6zukani ) * slaf.sahakani);
    }
    k2f.closePath();
  };
  k2f.setTransform(p6zukSefini, 0o0, 0o0, p6zukL6da, sefini / 0o2, 0o0);
  const borda = k2f.createLinearGradient(-slaf.sefini, 0o0, slaf.sefini, 0o0);
  borda.addColorStop(0o0, haweh2.bordaXaqa); borda.addColorStop(0o1, haweh2.bordaP2sa);
  k2f.fillStyle = borda;
  k2f.fillRect(-slaf.sefini, 0o0, slaf.sefini * 0o2, slaf.sahakani);
  k2fSlaf(0o6 / 0o10);
  k2f.fillStyle = haweh2.teru;
  k2f.fill();
  k2f.lineJoin = "round"; k2f.strokeStyle = haweh2.s212; k2f.lineWidth = 0o4;
  for ( const p6zukani of [ 0o35 / 0o100, 0o14 / 0o100 ] ) { k2fSlaf(p6zukani); k2f.stroke(); }
  const cac2sex = new THREE.CanvasTexture(qa5esc2);
  cac2sex.colorSpace = THREE.SRGBColorSpace;
  cac2sex.anisotropy = 0o10;
  cac2sex.flipY = false;
  return cac2sex;
}

function kf2SlafQoxa(slaf: SlafVop2): THREE.BufferGeometry {
  const vek2fe = 0o30, kaqVek2fe = 0o10;
  const haqoxa: THREE.BufferGeometry[] = [];
  for ( let csaraKek = 0o0; csaraKek < 0o4; csaraKek++ ) {
    const haxekuxa: number[] = [], qan2k: number[] = [], havecax2lani: number[] = [];
    for ( let kek = 0o0; kek <= vek2fe; kek++ ) {
      const vem2 = ( 0o1 - Math.cos(Math.PI * kek / vek2fe) ) / 0o2;
      const sefini = slafSefini(slaf, vem2) * slaf.sefini;
      for ( let kaqKek = 0o0; kaqKek <= kaqVek2fe; kaqKek++ ) {
        const kaq = kaqKek / kaqVek2fe * 0o2 - 0o1;
        haxekuxa.push(...slaf.tikN2k(vem2, kaq, sefini));
        qan2k.push(0o1 / 0o2 + kaq * sefini / slaf.sefini / 0o2, vem2);
        if ( kek === 0o0 || kaqKek === 0o0 ) continue;
        const n2k = kek * ( kaqVek2fe + 0o1 ) + kaqKek, n2kSaxe = n2k - kaqVek2fe - 0o1;
        havecax2lani.push(n2kSaxe - 0o1, n2kSaxe, n2k, n2kSaxe - 0o1, n2k, n2k - 0o1);
      }
    }
    haqoxa.push(kf2Bufehazace(haxekuxa, havecax2lani, { qan2k }).rotateY(csaraKek * Math.PI / 0o2));
  }
  return vakox2qKefoHakek(haqoxa);
}

// ⟨ ſɟᴜ ſ͕ɭɹȝ ʌ j͑ʃᴜ ſɭэ ı],ᴜʞ 📃 ⟩
function kf2C2naW2d2Cac2sex(): THREE.CanvasTexture {
  const sefini = 0o400, borda = 0o14;
  const qa5esc2 = document.createElement("canvas");
  qa5esc2.width = qa5esc2.height = sefini;
  const k2f = qa5esc2.getContext("2d")!;
  k2f.fillStyle = "#b88048";
  k2f.fillRect(0o0, 0o0, sefini, sefini);
  k2f.fillStyle = "#f8e8c8";
  k2f.fillRect(borda, borda, sefini - borda * 0o2, sefini - borda * 0o2);
  const cac2sex = new THREE.CanvasTexture(qa5esc2);
  cac2sex.colorSpace = THREE.SRGBColorSpace;
  cac2sex.anisotropy = 0o10;
  return cac2sex;
}

function kf2C2naW2d2Qoxa(): THREE.BufferGeometry {
  const vek2fe = 0o20, kaqVek2fe = 0o20, cibe = 0o6;
  const haqoxa: THREE.BufferGeometry[] = [];
  for ( let csaraKek = 0o0; csaraKek < 0o4; csaraKek++ ) {
    const haxekuxa: number[] = [], qan2k: number[] = [], havecax2lani: number[] = [];
    for ( let kek = 0o0; kek <= vek2fe + 0o1; kek++ ) {
      const vem2 = Math.min(0o1, kek / vek2fe), kf2ne = 0o1 - vem2;
      const pal6 = kek > vek2fe ? 0o0 : C2NAW2D2TERU + ( C2NAW2D2KOZUNU - C2NAW2D2TERU ) * ( kf2ne * 0o5 / 0o10 + kf2ne * kf2ne * 0o3 / 0o10 );
      for ( let kaqKek = 0o0; kaqKek <= kaqVek2fe; kaqKek++ ) {
        const tafkaq = ( kaqKek / kaqVek2fe * 0o2 - 0o1 ) * Math.PI / 0o4;
        const kos = Math.cos(tafkaq), sin = Math.sin(tafkaq);
        const ka5ik = pal6 / Math.pow(Math.pow(kos, cibe) + Math.pow(Math.abs(sin), cibe), 0o1 / cibe);
        haxekuxa.push(ka5ik * kos, C2NAW2D2L6DA * vem2, ka5ik * sin);
        qan2k.push(kaqKek / kaqVek2fe, kek > vek2fe ? 0o1 / 0o2 : vem2);
        if ( kek === 0o0 || kaqKek === 0o0 ) continue;
        const n2k = kek * ( kaqVek2fe + 0o1 ) + kaqKek, n2kSaxe = n2k - kaqVek2fe - 0o1;
        havecax2lani.push(n2kSaxe - 0o1, n2k, n2kSaxe, n2kSaxe - 0o1, n2k - 0o1, n2k);
      }
    }
    haqoxa.push(kf2Bufehazace(haxekuxa, havecax2lani, { qan2k }).rotateY(csaraKek * Math.PI / 0o2));
  }
  return vakox2qKefoHakek(haqoxa);
}

// ⟨ ֭ſɭwʞ ᶅſw ſɭɹ 📃 ⟩
function kf2Wuk2Cac2sex(): THREE.CanvasTexture {
  const sefini = 0o400, l6da = 0o2000;
  const qa5esc2 = document.createElement("canvas");
  qa5esc2.width = sefini; qa5esc2.height = l6da;
  const k2f = qa5esc2.getContext("2d")!;
  const p2somani = WUK2KA5IK * Math.PI * 0o2;
  k2f.setTransform(sefini / p2somani, 0o0, 0o0, -l6da / WUK2L6DA, 0o0, l6da);
  k2f.fillStyle = "#e8e0b8";
  k2f.fillRect(0o0, 0o0, p2somani, WUK2L6DA);
  k2f.strokeStyle = "#888890"; k2f.lineWidth = 0o7;
  // ⟨ ʃэȝ ꞁȷ̀ᴜꞇ ʌ }ʃɹƽ 📃 ⟩
  const kozunu = 0o60, teru = WUK2L6DA - 0o34;
  for ( const hal6da of [ kozunu, teru ] ) {
    k2f.beginPath(); k2f.moveTo(-0o10, hal6da); k2f.lineTo(p2somani + 0o10, hal6da); k2f.stroke();
  }
  k2f.beginPath(); k2f.rect(0o0, kozunu, p2somani, teru - kozunu); k2f.clip();
  for ( let kek = -0o1; kek * WUK2HAGA < teru; kek++ ) {
    const hal6da = kozunu + kek * WUK2HAGA;
    k2f.beginPath(); k2f.moveTo(-p2somani, hal6da - WUK2HAGA); k2f.lineTo(p2somani * 0o2, hal6da + WUK2HAGA * 0o2); k2f.stroke();
  }
  const cac2sex = new THREE.CanvasTexture(qa5esc2);
  cac2sex.colorSpace = THREE.SRGBColorSpace;
  cac2sex.anisotropy = 0o10;
  return cac2sex;
}

function kf2Wuk2Cel2nu(): THREE.BufferGeometry {
  const has2nasce = 0o40;
  const hax2pa: readonly [ ka5ik: number, vem2: number ][] = [ [ 0o44, 0o0 ], [ 0o32, 0o2 / 0o100 ], [ 0o25, 0o6 / 0o100 ],
    [ 0o26, 0o30 / 0o100 ], [ WUK2KA5IK, 0o72 / 0o100 ], [ 0o36, 0o77 / 0o100 ], [ 0o36, 0o1 ], [ 0o31, 0o1 ],
    [ 0o26, 0o76 / 0o100 ], [ 0o0, 0o75 / 0o100 ] ];
  const haxekuxa: number[] = [], qan2k: number[] = [], havecax2lani: number[] = [];
  hax2pa.forEach(( [ ka5ik, vem2 ], x2paKek ) => {
    for ( let kek = 0o0; kek <= has2nasce; kek++ ) {
      const tafkaq = kek / has2nasce * Math.PI * 0o2;
      const l6da = WUK2L6DA * vem2;
      haxekuxa.push(Math.cos(tafkaq) * ka5ik, l6da, -Math.sin(tafkaq) * ka5ik);
      qan2k.push(kek / has2nasce, l6da / WUK2L6DA);
      if ( x2paKek === 0o0 || kek === 0o0 ) continue;
      const n2k = x2paKek * ( has2nasce + 0o1 ) + kek, n2kSaxe = n2k - has2nasce - 0o1;
      havecax2lani.push(n2kSaxe - 0o1, n2kSaxe, n2k, n2kSaxe - 0o1, n2k, n2k - 0o1);
    }
  });
  return kf2Bufehazace(haxekuxa, havecax2lani, { qan2k });
}

function kf2TsijePukek(cac2sex: THREE.Texture, tlohe: number): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ map: cac2sex, emissiveMap: cac2sex, emissive: 0xf8c888, emissiveIntensity: tlohe,
    roughness: 0o6 / 0o10, side: THREE.DoubleSide });
}

export function hufslafK6xafL6da(qoxa: HxeuxfaQoxa): number {
  return ( qoxa === "c2na" ? 0o4 : WUK2L6DA + 0o4 ) + PATSIIL6DA;
}

export function vepaqHufslaf(qena: THREE.Object3D, haraqa: readonly HxeuxfaRaqa[]): void {
  const sakTlunak = ( zace: THREE.BufferGeometry, pukek: THREE.Material, haraqaKek: readonly HxeuxfaRaqa[], tohe = true ): void => {
    const mesh = new THREE.InstancedMesh(zace, pukek, haraqaKek.length);
    const qox2n2k = new THREE.Matrix4();
    haraqaKek.forEach(( raqa, kek ) =>
      mesh.setMatrixAt(kek, qox2n2k.makeRotationY(raqa.s2sabo ?? 0o0).setPosition(raqa.x, raqa.y, raqa.z)));
    mesh.castShadow = mesh.receiveShadow = tohe;
    qena.add(mesh);
  };
  const hac2na = haraqa.filter(raqa => raqa.qoxa === "c2na"), hawuk2 = haraqa.filter(raqa => raqa.qoxa === "wuk2");
  if ( hac2na.length ) {
    const w2d2Cac2sex = kf2C2naW2d2Cac2sex();
    const w2d2Pukek = new THREE.MeshStandardMaterial({ map: w2d2Cac2sex, emissiveMap: w2d2Cac2sex, emissive: 0xf8b878, emissiveIntensity: 0o4 / 0o10,
      roughness: 0o6 / 0o10, transparent: true, opacity: 0o5 / 0o10, side: THREE.DoubleSide, depthWrite: false });
    sakTlunak(kf2C2naW2d2Qoxa(), w2d2Pukek, hac2na, false);
    sakTlunak(kf2SlafQoxa(C2NASLAF), kf2TsijePukek(kf2SlafCac2sex(C2NASLAF), 0o3 / 0o10), hac2na);
  }
  if ( hawuk2.length ) {
    const cel2nuPukek = new THREE.MeshStandardMaterial({ map: kf2Wuk2Cac2sex(), roughness: 0o6 / 0o10, side: THREE.DoubleSide });
    sakTlunak(kf2Wuk2Cel2nu(), cel2nuPukek, hawuk2);
    sakTlunak(kf2SlafQoxa(WUK2SLAF), kf2TsijePukek(kf2SlafCac2sex(WUK2SLAF), 0o2 / 0o10), hawuk2);
  }
}
