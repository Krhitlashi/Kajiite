// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſ͕ɭᴜ ſᶘɜʞ 📃 ⧽≻

import * as THREE from "three";
import { kf2SlafCac2sex } from "../p6kpu/cac2sex/xabe.js";
import { qumuAsfaG2boCac2sex } from "../p6kpu/cac2sex/asfa-fc2q.js";
import { kf2MuskanCac2sex } from "../p6kpu/cac2sex/c6x.js";
import { kf2KavalErbanCac2sex } from "../p6kpu/cac2sex/sepo-fe1af.js";
import { kf2TokF2maCac2sex } from "../p6kpu/cac2sex/fe1af-f2ma.js";
import { kf2Kox2qSlafCac2sex as kf2FolisanLikenanCac2sex } from "../p6kpu/cac2sex/slaf-f2ma.js";
import { kf2Kox2qSlafCac2sex as kf2XcabenLikenanCac2sex } from "../p6kpu/cac2sex/xcabe-f2ma.js";
import { kf2Hat6keqPukek, vepaqHat6keqQoxaKefou } from "../pudal/xa3e/hat6keq.js";
import { vepaqAsfaKek, vepaqFlakHasoza, vepaqXabeKek, type HasozaPudal } from "../pudal/xa3e/fhac2q.js";
import { kf2AsfaSlafPukek, vepaqFkabeSlaf } from "../pudal/xa3e/has2cel2.js";
import { kf2Lam2vPukek } from "../pudal/xa3e/halam2v/qacel2.js";
import { kf2LarikaPukek } from "../pudal/xa3e/hataksal.js";
import { vepaqCakeQoxaKefou, vepaqCetkuQoxaKefou } from "../pudal/xa3e/ha1ake.js";
import { vepaqXa3eQoxaKefou } from "../pudal/xa3e/fe1af/fe1af-kek.js";
import { kf2Xa3ePukek } from "../pudal/xa3e/fe1af/g2b2.js";
import { vepaqHac6xS2ks7Qoxa } from "../pudal/xa3e/hac6x.js";
import { kf2P61uPukek, vepaqP61uQoxa } from "../pudal/xa3e/hap61u.js";
import { kf2F2maPukek, vepaqF2maSoqQoxa, vepaqFe1afSoqQoxa, vepaqXcabeSoqQoxa } from "../pudal/xa3e/haf2ma.js";

export interface K2n2niKek { cecax2l: THREE.BufferGeometry; pukek: THREE.Material; }

export interface K2n2niQoxa {
  hakek: K2n2niKek[];
  p6zukani: [ kozunu: number, koto: number ];
  ka5ik: number;
  kozuL6da: number;
}

export type KozuKsaka = "tlu1u" | "fas" | "xana";

// ⟨ ſɭɜ ſɭ,w ʌ ᶅſɔ ֭ſɭɹ 📃 ⟩
export const KOZUHAWEH2: Record<KozuKsaka, number> = { tlu1u: 0x685848, fas: 0xb8a890, xana: 0xe0e8e8 };

export const tsekeKozuKsaka = ( ksaka: string ): ksaka is KozuKsaka => ksaka in KOZUHAWEH2;

export const T6KEQKA5IK = 0o14;
const CAKAMAHAKA5IK = 0o24;

const XABEHASOZA: HasozaPudal = { k2fe: 0o1, l6da: 0o120, sefini: 0o44, ka5ik: 0o0,
  kozuS2sabo: [ 0o5/0o10, 0o5/0o10 ], sozaS2sabo: [ 0o11/0o10, 0o11/0o10 ], psazaiP6zukani: 0o1, ruva: 0o0 };
const ASFAHASOZA: HasozaPudal = { ...XABEHASOZA, l6da: 0o100, sefini: 0o34 };

const kf2XabePukek = ( cac2sex: THREE.Texture, alphaTest: number ): THREE.MeshStandardMaterial =>
  new THREE.MeshStandardMaterial({ map: cac2sex, alphaTest, side: THREE.DoubleSide, roughness: 0o1 });
const kf2AsfaPukek = ( pudal: "buk2" | "wuk2" ): THREE.MeshStandardMaterial => kf2XabePukek(qumuAsfaG2boCac2sex(pudal), 0o4/0o10);
const kf2KavalPukek = ( cake: boolean ): THREE.MeshStandardMaterial =>
  new THREE.MeshStandardMaterial({ map: kf2KavalErbanCac2sex(cake), roughness: 0o7/0o10 });

// ⟨ j͑ʃͷ̗ᴜʞ ʌ ɭʃɜ ſɭɹȝ 📃 ⟩
function vepaqKoliniKek( hakek: K2n2niKek[] ): K2n2niKek[] {
  const n2k = new THREE.Vector3(), koto = new THREE.Vector3(), tafkaqS2sabo = new THREE.Quaternion();
  for ( const { cecax2l } of hakek ) {
    const haxekuxa = cecax2l.getAttribute("position");
    for ( let kek = 0o0; kek < haxekuxa.count; kek++ ) if ( n2k.fromBufferAttribute(haxekuxa, kek).lengthSq() > koto.lengthSq() ) koto.copy(n2k);
  }
  tafkaqS2sabo.setFromUnitVectors(koto.clone().normalize(), new THREE.Vector3(0o0, 0o0, 0o1));
  const kolini = hakek.map(( { cecax2l, pukek } ) => ( { cecax2l: cecax2l.clone().applyQuaternion(tafkaqS2sabo), pukek } ));
  const kozuL6da = Math.min(...kolini.map(( { cecax2l } ) => { cecax2l.computeBoundingBox(); return cecax2l.boundingBox!.min.y; }));
  for ( const { cecax2l } of kolini ) cecax2l.translate(0o0, -kozuL6da, -koto.length() / 0o2);
  return kolini;
}

function vepaqHasozaKek( pudal: HasozaPudal, pukek: THREE.Material ): K2n2niKek[] {
  return vepaqKoliniKek([ { cecax2l: vepaqFlakHasoza(pudal, 0o0, 0o0, () => 0o1/0o2), pukek } ]);
}

// ⟨ ſɭɜ ſɭ,w ʌ ſɭᴜ ſ̀ȷɔ 📃 ⟩
function vepaqKozuKek( ksaka: KozuKsaka ): K2n2niKek[] {
  const cecax2l = vepaqHat6keqQoxaKefou(0o17), haxekuxa = cecax2l.getAttribute("position");
  for ( let kek = 0o0; kek < haxekuxa.count; kek++ ) haxekuxa.setY(kek, Math.max(0o0, haxekuxa.getY(kek)) * 0o5/0o10);
  cecax2l.computeVertexNormals();
  const pukek = kf2Hat6keqPukek();
  pukek.color.setHex(KOZUHAWEH2[ksaka]);
  if ( ksaka === "xana" ) pukek.map = null;
  pukek.roughness = 0o1;
  return [ { cecax2l, pukek } ];
}

function vepaqTok2qLam2vKek(): K2n2niKek[] {
  const { hasozaHavecax2lani: { soq, slafCecax2l }, hasozaPukek, slafPukek } = kf2Lam2vPukek();
  return vepaqKoliniKek([ [ soq, hasozaPukek ] as const, [ slafCecax2l, slafPukek ] as const ]
    .map(( [ cecax2l, pukek ] ) => ( { cecax2l: cecax2l.clone().scale(0o110, 0o110, 0o110), pukek } )));
}

function vepaqTok2qLarikaKek(): K2n2niKek[] {
  const { tok2qCecax2l, sost2cel2saiPukek } = kf2LarikaPukek();
  return vepaqKoliniKek([ { cecax2l: tok2qCecax2l.clone().scale(0o60, 0o50, 0o60), pukek: sost2cel2saiPukek } ]);
}

const HAK2N2NI: Record<string, [ vepaqKek: () => K2n2niKek[], kozunu: number, koto: number ]> = {
  t6keq: [ () => [ { cecax2l: vepaqHat6keqQoxaKefou(0o33), pukek: kf2Hat6keqPukek() } ], T6KEQKA5IK * 0o7/0o1000, T6KEQKA5IK * 0o11/0o1000 ],
  tlu1u: [ () => vepaqKozuKek("tlu1u"), 0o1/0o4, 0o1/0o4 ],
  fas: [ () => vepaqKozuKek("fas"), 0o1/0o4, 0o1/0o4 ],
  xana: [ () => vepaqKozuKek("xana"), 0o1/0o4, 0o1/0o4 ],
  pudalXabe: [ () => [ { cecax2l: vepaqXabeKek(0o100), pukek: kf2XabePukek(kf2SlafCac2sex(), 0o15/0o50) } ], 0o6/0o10, 0o11/0o10 ],
  pudalAsfaXabeBuk2: [ () => [ { cecax2l: vepaqAsfaKek(0o60, "buk2"), pukek: kf2AsfaPukek("buk2") } ], 0o6/0o10, 0o13/0o10 ],
  pudalAsfaXabeWuk2: [ () => [ { cecax2l: vepaqAsfaKek(0o120, "wuk2"), pukek: kf2AsfaPukek("wuk2") } ], 0o45/0o100, 0o11/0o10 ],
  pudalCetkuo: [ () => [ { cecax2l: vepaqCetkuQoxaKefou(), pukek: kf2KavalPukek(false) } ], 0o14/0o10, 0o24/0o10 ],
  pudalCakeo: [ () => [ { cecax2l: vepaqCakeQoxaKefou(), pukek: kf2KavalPukek(true) } ], 0o12/0o10, 0o20/0o10 ],
  tok2qLam2v: [ vepaqTok2qLam2vKek, 0o7/0o10, 0o11/0o10 ],
  tok2qLarika: [ vepaqTok2qLarikaKek, 0o7/0o10, 0o11/0o10 ],
  slafXabe: [ () => vepaqHasozaKek(XABEHASOZA, kf2XabePukek(kf2SlafCac2sex(), 0o15/0o50)), 0o6/0o10, 0o11/0o10 ],
  slafAsfaXabe: [ () => vepaqHasozaKek(ASFAHASOZA, kf2AsfaPukek("buk2")), 0o6/0o10, 0o11/0o10 ],
  slafTlexlef: [ () => vepaqKoliniKek([ { cecax2l: vepaqFkabeSlaf(0o7/0o10).scale(0o3/0o10, 0o3/0o10, 0o3/0o10), pukek: kf2AsfaSlafPukek() } ]), 0o6/0o10, 0o11/0o10 ],
  pudalFe1af: [ () => [ { cecax2l: vepaqXa3eQoxaKefou(), pukek: kf2Xa3ePukek() } ], 0o4/0o10, 0o1 ],
  pudalC6x: [ () => [ { cecax2l: vepaqHac6xS2ks7Qoxa(), pukek: new THREE.MeshStandardMaterial({ map: kf2MuskanCac2sex(), roughness: 0o1 }) } ], 0o30, 0o60 ],
  pudalF2mafe1afai: [ () => [ { cecax2l: vepaqFe1afSoqQoxa(), pukek: kf2F2maPukek(kf2TokF2maCac2sex()) } ], 0o7/0o10, 0o14/0o10 ],
  "pudalF2manl'asai": [ () => [ { cecax2l: vepaqF2maSoqQoxa(), pukek: kf2F2maPukek(kf2FolisanLikenanCac2sex()) } ], 0o7/0o10, 0o14/0o10 ],
  pudalP61uf2masai: [ () => [ { cecax2l: vepaqP61uQoxa(), pukek: kf2P61uPukek() } ], 0o3/0o10, 0o7/0o10 ],
  pudalF2mac6xai: [ () => [ { cecax2l: vepaqXcabeSoqQoxa(), pukek: kf2F2maPukek(kf2XcabenLikenanCac2sex()) } ], 0o7/0o10, 0o14/0o10 ],
};

const qoxaVecabok = new Map<string, K2n2niQoxa>();

// ⟨ ſɭɹ }ʃɹ }ʃꞇ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟩
export function vefalK2n2niQoxa( ksaka: string ): K2n2niQoxa {
  let qoxa = qoxaVecabok.get(ksaka);
  if ( qoxa ) return qoxa;
  const [ vepaqKek, kozunu, koto ] = HAK2N2NI[ksaka], hakek = vepaqKek();
  const c2ta = new THREE.Box3();
  for ( const { cecax2l } of hakek ) { cecax2l.computeBoundingBox(); c2ta.union(cecax2l.boundingBox!); }
  qoxa = { hakek, p6zukani: [ kozunu, koto ], ka5ik: c2ta.getSize(new THREE.Vector3()).length() / 0o2, kozuL6da: c2ta.min.y };
  qoxaVecabok.set(ksaka, qoxa);
  return qoxa;
}

// ⟨ ſɟᴜ ſ͕ɭɹȝ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟩
export function tikCakamahaQoxa( ksaka: string ): THREE.Matrix4 {
  const { ka5ik, kozuL6da } = vefalK2n2niQoxa(ksaka), p6zukani = CAKAMAHAKA5IK / ka5ik;
  return new THREE.Matrix4().makeScale(p6zukani, p6zukani, p6zukani).setPosition(0o0, -kozuL6da * p6zukani, 0o0);
}

export function kf2K2n2niCakamaha( ksaka: string ): THREE.Group {
  const hate = new THREE.Group(), kekHate = new THREE.Group();
  for ( const { cecax2l, pukek } of vefalK2n2niQoxa(ksaka).hakek ) kekHate.add(new THREE.Mesh(cecax2l, pukek));
  kekHate.applyMatrix4(tikCakamahaQoxa(ksaka));
  hate.add(kekHate);
  return hate;
}
