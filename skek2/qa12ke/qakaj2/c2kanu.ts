// ≺⧼ ſɭэ ֭ſɭэ ʌ ſɟɹ ſɭᴜ }ʃw 🛣️ ⧽≻

import * as THREE from "three";
import { sax0baPukazQan2k } from "../../p6kpu/haqoxa.js";
import { K6H6ABORDASEFINI, K6H6ASEFINI, k6h6SefiniP2somani } from "../hak6h6/havecax2l.js";

export const C2KANUSEFINI = K6H6ASEFINI;

export const C2KANUFINAL6DA = C2KANUSEFINI;

export const C2KANUKORPADIKECO = 0o60;

export const C2KANUTERAPROFUNDECO = 0o10;

export const C2KANUK6H6AKMAERPONO = 0o40;

export const C2KANUFINAORDO = 0o1/0o5;

export const C2KANUFINAORDOMAKSO = 0o1/0o2;

const C2KANUHAPX01OPORMETRO = 0o1/0o20;
const C2KANUHAPX01OMINIMUME = 0o20;
const C2KANUHAPX01OMAKSIMUME = 0o200;

export function c2kanuFinaOrdo( sahakani: number, jufu: number ): number {
  if ( sahakani <= 0o0 ) return C2KANUFINAORDOMAKSO;
  return Math.min(C2KANUFINAORDOMAKSO,
    Math.max(C2KANUFINAORDO, jufu / sahakani * 0o1/0o2));
}

export function kf2C2kanuKozu(
  sahakani: number,
  teru: ( raqa: number ) => number,
  psaz?: ( raqa: number ) => number
): ( raqa: number ) => number {
  const arkaKof = Math.min(C2KANUKORPADIKECO, sahakani / 0o4);
  const jufuSaxeo = psaz ? Math.max(0o0, teru(0o0) - psaz(0o0)) : 0o0;
  const jufuSefini = psaz ? Math.max(0o0, teru(0o1) - psaz(0o1)) : 0o0;
  const ordoSaxeo = c2kanuFinaOrdo(sahakani, jufuSaxeo);
  const ordoSefini = c2kanuFinaOrdo(sahakani, jufuSefini);
  return ( raqa: number ): number => {
    const teruL6da = teru(raqa);
    if ( !psaz ) return teruL6da - arkaKof;
    const l2ha = teruL6da - psaz(raqa);
    const bando = Math.max(0o0, Math.min(arkaKof, l2ha));
    const kof = Math.max(0o0, Math.min(0o1, raqa / ordoSaxeo, ( 0o1 - raqa ) / ordoSefini));

    const xaha = kof * kof * ( 0o3 - 0o2 * kof );
    return teruL6da - ( l2ha + ( bando - l2ha ) * xaha );
  };
}

export const C2KANUAKVAKLARANCO = 0o200;

export function vepaqC2kanu(
  qena: THREE.Scene,
  ax: number, az: number,
  bx: number, bz: number,
  sefini: number,
  andezitaPukek: THREE.MeshStandardMaterial,
  deko: ( raqa: number ) => number,
  mut6qL6da?: ( x: number, z: number ) => number
): void {
  const dx = bx - ax, dz = bz - az;
  const sahakani = Math.hypot(dx, dz);
  if ( sahakani < 0o1 ) return;

  const pontaPukek = andezitaPukek.clone();
  if ( pontaPukek.map ) {
    pontaPukek.map = pontaPukek.map.clone();
    pontaPukek.map.channel = 0o1;
    pontaPukek.map.repeat.divideScalar(0o100);
    pontaPukek.map.needsUpdate = true;
  }
  if ( pontaPukek.bumpMap ) {
    pontaPukek.bumpMap = pontaPukek.bumpMap.clone();
    pontaPukek.bumpMap.channel = 0o1;
    pontaPukek.bumpMap.repeat.divideScalar(0o100);
    pontaPukek.bumpMap.needsUpdate = true;
  }
  const ndx = dx / sahakani, ndz = dz / sahakani;

  const p2somani = k6h6SefiniP2somani( sefini );
  const fasadaSefini = Math.min(K6H6ABORDASEFINI, p2somani);
  const kernoP2somani = p2somani - fasadaSefini;
  const havepat6ni = Math.max(C2KANUHAPX01OMINIMUME,
    Math.min(C2KANUHAPX01OMAKSIMUME,
      Math.round(sahakani * C2KANUHAPX01OPORMETRO)));
  const teruL6da = ( raqa: number ): number => deko(raqa) - C2KANUSEFINI + 0o1/0o2;

  const psazL6da = kf2C2kanuKozu(sahakani, teruL6da,
    mut6qL6da
      ? ( raqa: number ) => Math.min(teruL6da(raqa),
        mut6qL6da(ax + ndx * sahakani * raqa, az + ndz * sahakani * raqa) - C2KANUTERAPROFUNDECO)
      : undefined);
  const kozuL6daJe = ( sahakaniJe: number ): number => {
    const raqa = Math.max(0o0, Math.min(0o1, sahakaniJe / sahakani));
    let psaz = psazL6da(raqa);
    if ( mut6qL6da && ( sahakaniJe < 0o0 || sahakaniJe > sahakani ) ) {
      const mut6q = mut6qL6da(ax + ndx * sahakaniJe, az + ndz * sahakaniJe) - C2KANUTERAPROFUNDECO;
      psaz = Math.min(psaz, mut6q);
    }
    return psaz;
  };
  const kf2KozuS2qena = ( teru: ( raqa: number ) => number ): THREE.Shape => {
    const s2qena = new THREE.Shape();
    s2qena.moveTo(-C2KANUK6H6AKMAERPONO, kozuL6daJe(-C2KANUK6H6AKMAERPONO));
    s2qena.lineTo(0o0, psazL6da(0o0));
    for ( let s2cax2l = 0o1; s2cax2l <= havepat6ni; s2cax2l++ ) {
      const raqa = s2cax2l / havepat6ni;
      s2qena.lineTo(sahakani * raqa, psazL6da(raqa));
    }
    s2qena.lineTo(sahakani + C2KANUK6H6AKMAERPONO, kozuL6daJe(sahakani + C2KANUK6H6AKMAERPONO));
    s2qena.lineTo(sahakani + C2KANUK6H6AKMAERPONO, teru(0o1) - C2KANUK6H6AKMAERPONO / 0o4);
    s2qena.lineTo(sahakani, teru(0o1));
    for ( let s2cax2l = havepat6ni - 0o1; s2cax2l >= 0o0; s2cax2l-- ) {
      const raqa = s2cax2l / havepat6ni;
      s2qena.lineTo(sahakani * raqa, teru(raqa));
    }
    s2qena.lineTo(-C2KANUK6H6AKMAERPONO, teru(0o0) - C2KANUK6H6AKMAERPONO / 0o4);
    s2qena.closePath();
    return s2qena;
  };
  const qoxa = kf2KozuS2qena(teruL6da);

  const kf2SahakaniQoxaKefo = ( s2qena: THREE.Shape, sefini: number, ofseto: number ): THREE.ExtrudeGeometry => {
    const zace = new THREE.ExtrudeGeometry(s2qena, { depth: sefini, bevelEnabled: false });
    zace.rotateY(-Math.PI / 0o2);
    zace.translate(ofseto, 0o0, 0o0);
    return sax0baPukazQan2k(zace);
  };

  const hate2 = new THREE.Group();
  hate2.position.set(ax, 0o0, az);
  hate2.rotation.y = Math.atan2(dx, dz);
  if ( kernoP2somani > 0o1/0o10 ) {
    const zace = kf2SahakaniQoxaKefo(qoxa, kernoP2somani * 0o2, kernoP2somani);
    const cakamaha = new THREE.Mesh(zace, pontaPukek);
    cakamaha.castShadow = true;
    cakamaha.receiveShadow = true;
    hate2.add(cakamaha);
  }

  const fasado = kf2KozuS2qena(( raqa: number ) => deko(raqa) + 0o1/0o2);
  for ( const ofseto of [ p2somani, -kernoP2somani ] ) {
    const fasadaVecax2l = kf2SahakaniQoxaKefo(fasado, fasadaSefini, ofseto);
    const fasadaCaxlefkakai = new THREE.Mesh(fasadaVecax2l, pontaPukek);
    fasadaCaxlefkakai.castShadow = true;
    fasadaCaxlefkakai.receiveShadow = true;
    hate2.add(fasadaCaxlefkakai);
  }
  qena.add(hate2);
}
