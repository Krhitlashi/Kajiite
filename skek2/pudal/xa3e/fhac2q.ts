// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſȷᴜ̩ᴜ ſɟɹȝ 📃 ⧽≻

import * as THREE from "three";
import { kf2Sakxo } from "../../p6kpu/caq2q.js";
import { kf2Bufehazace, vakox2qB6Vecax2l } from "../../p6kpu/hakox2q.js";
import { PSAZSOST2CEL2SAIKA5IK } from "./hasoza.js";

export interface HasozaPudal {
  k2fe: number;
  sefini: number;
  l6da: number;
  ka5ik: number;
  kozuS2sabo: [ number, number ];
  sozaS2sabo: [ number, number ];
  psazaiP6zukani: number;
  lokVem2?: number;
  ruva: number;
  raqaTu5ekani?: boolean;
  peqeni?: number;
}

export interface AsfaCel2Pudal {
  sost2cel2saiL6da: number;
  hatanek: number[];
  hasoza: HasozaPudal;
  s2kaza: number;
}

const HAS2NASCE = 0o10;
export const HASOZAVECAX2LANI = HAS2NASCE * 0o2 * 0o6;
const GAFATAFKAQ = Math.PI * ( 0o3 - Math.sqrt(0o5) );

const kf2Knasa = ( kozui: number, tlakak: number, p6zukani: number ): number => kozui + ( tlakak - kozui ) * p6zukani;

// ⟨ ſȷͷ̗ᴜƽ ʌ ֭ſɭᴜ j͑ʃɜ ſɭ,ᴜ 📃 ⟩
export function vepaqFlakHasoza( pudal: HasozaPudal, tafkaq: number, p6zukaniPabok: number, sakxo: () => number ): THREE.BufferGeometry {
  const haxekuxa: number[] = [], qan2k: number[] = [], havecax2lani: number[] = [];
  const l6da = pudal.l6da * kf2Knasa(0o1, pudal.psazaiP6zukani, p6zukaniPabok) * ( 0o7/0o10 + sakxo() / 0o4 );
  const sefini = pudal.sefini * kf2Knasa(0o1, ( 0o1 + pudal.psazaiP6zukani ) / 0o2, p6zukaniPabok) / 0o2;
  const kozuS2sabo = kf2Knasa(pudal.kozuS2sabo[0o0], pudal.kozuS2sabo[0o1], p6zukaniPabok) + ( sakxo() - 0o1/0o2 ) / 0o10;
  const sozaS2sabo = kf2Knasa(pudal.sozaS2sabo[0o0], pudal.sozaS2sabo[0o1], p6zukaniPabok) + ( sakxo() - 0o1/0o2 ) / 0o4;
  const tapuFlak = ( sakxo() - 0o1/0o2 ) * 0o3/0o4;
  const raqa = new THREE.Vector3(Math.sin(tafkaq) * pudal.ka5ik, 0o0, Math.cos(tafkaq) * pudal.ka5ik);
  const c2w2q = new THREE.Vector3(), kaye = new THREE.Vector3(), neberek = new THREE.Vector3(), n2k = new THREE.Vector3();
  for ( let tanekK2fe = 0o0; tanekK2fe <= HAS2NASCE; tanekK2fe++ ) {
    const p6zukani = tanekK2fe / HAS2NASCE;
    const s2sabo = kf2Knasa(kozuS2sabo, sozaS2sabo, Math.pow(p6zukani, 0o5/0o4));
    const tapuTafkaq = tafkaq + tapuFlak * p6zukani * p6zukani;
    c2w2q.set(Math.sin(tapuTafkaq) * Math.sin(s2sabo), Math.cos(s2sabo), Math.cos(tapuTafkaq) * Math.sin(s2sabo));
    kaye.set(Math.cos(tapuTafkaq), 0o0, -Math.sin(tapuTafkaq));
    neberek.crossVectors(c2w2q, kaye);
    const kayeL6da = sefini * kf2Knasa(0o3/0o10, -0o1/0o4, p6zukani);
    for ( const kayeVem2 of [ -0o1, 0o0, 0o1 ] ) {
      n2k.copy(raqa).addScaledVector(kaye, kayeVem2 * sefini).addScaledVector(neberek, Math.abs(kayeVem2) * kayeL6da);
      haxekuxa.push(n2k.x, pudal.raqaTu5ekani ? Math.max(n2k.y, l6da / 0o100 * ( 0o1 + p6zukaniPabok )) : n2k.y, n2k.z);
      qan2k.push(( kayeVem2 + 0o1 ) / 0o2, p6zukani);
    }
    raqa.addScaledVector(c2w2q, l6da / HAS2NASCE);
    if ( tanekK2fe === HAS2NASCE ) break;
    for ( let kayeK2fe = 0o0; kayeK2fe < 0o2; kayeK2fe++ ) {
      const kozui = tanekK2fe * 0o3 + kayeK2fe;
      havecax2lani.push(kozui, kozui + 0o1, kozui + 0o3, kozui + 0o1, kozui + 0o4, kozui + 0o3);
    }
  }
  return kf2Bufehazace(haxekuxa, havecax2lani, { qan2k });
}

// ⟨ j͐ʃɜƽ ʌ ֭ſɭᴜ j͑ʃɜ ſɭ,ᴜ 📃 ⟩
function vepaqLokHasoza( pudal: HasozaPudal, tafkaq: number, l6da: number ): THREE.BufferGeometry {
  const haxekuxa: number[] = [], qan2k: number[] = [], havecax2lani: number[] = [];
  const lokS2nasce = 0o16, hakaye = 0o5, sozunuS2nasce = 0o4;
  const raqa = new THREE.Vector3(Math.sin(tafkaq) * pudal.ka5ik / 0o2, 0o0, Math.cos(tafkaq) * pudal.ka5ik / 0o2);
  const kaye = new THREE.Vector3(Math.cos(tafkaq), 0o0, -Math.sin(tafkaq));
  const c2w2q = new THREE.Vector3(), neberek = new THREE.Vector3(), n2k = new THREE.Vector3();
  let s2sabo = 0o1/0o10;
  for ( let s2nasceK2fe = 0o0; s2nasceK2fe <= lokS2nasce; s2nasceK2fe++ ) {
    const lokP6zukani = Math.max(0o0, ( s2nasceK2fe - sozunuS2nasce ) / ( lokS2nasce - sozunuS2nasce ));
    c2w2q.set(Math.sin(tafkaq) * Math.sin(s2sabo), Math.cos(s2sabo), Math.cos(tafkaq) * Math.sin(s2sabo));
    neberek.crossVectors(c2w2q, kaye);
    const lokKa5ik = l6da * kf2Knasa(0o1/0o26, 0o1/0o54, s2nasceK2fe / lokS2nasce);
    for ( let kayeK2fe = 0o0; kayeK2fe <= hakaye; kayeK2fe++ ) {
      const kayeTafkaq = kayeK2fe / hakaye * Math.PI * 0o2;
      n2k.copy(raqa).addScaledVector(kaye, Math.cos(kayeTafkaq) * lokKa5ik).addScaledVector(neberek, Math.sin(kayeTafkaq) * lokKa5ik);
      haxekuxa.push(n2k.x, n2k.y, n2k.z);
      qan2k.push(0o1/0o2 + Math.cos(kayeTafkaq) / 0o40, 0o1/0o100 + s2nasceK2fe / lokS2nasce / 0o40);
    }
    raqa.addScaledVector(c2w2q, s2nasceK2fe < sozunuS2nasce ? l6da / 0o6 : l6da * kf2Knasa(0o1/0o10, 0o1/0o34, lokP6zukani));
    if ( s2nasceK2fe >= sozunuS2nasce - 0o1 ) s2sabo -= kf2Knasa(0o5/0o10, 0o1, lokP6zukani);
    if ( s2nasceK2fe === lokS2nasce ) break;
    for ( let kayeK2fe = 0o0; kayeK2fe < hakaye; kayeK2fe++ ) {
      const kozui = s2nasceK2fe * ( hakaye + 0o1 ) + kayeK2fe, sozui = kozui + hakaye + 0o1;
      havecax2lani.push(kozui, kozui + 0o1, sozui, kozui + 0o1, sozui + 0o1, sozui);
    }
  }
  return kf2Bufehazace(haxekuxa, havecax2lani, { qan2k });
}

// ⟨ ֭ſɭᴜ j͑ʃɜ ſɭ,ᴜ 📃 ⟩
export function vepaqFc2qHasoza( pudal: HasozaPudal ): THREE.BufferGeometry {
  const hakek: THREE.BufferGeometry[] = [];
  if ( pudal.peqeni ) return vepaqPeqeniHasoza(pudal, pudal.peqeni);
  const sakxo = kf2Sakxo(pudal.ruva);
  for ( let hasozaK2fe = 0o0; hasozaK2fe < pudal.k2fe; hasozaK2fe++ ) {
    const p6zukaniPabok = pudal.k2fe > 0o1 ? hasozaK2fe / ( pudal.k2fe - 0o1 ) : 0o0;
    hakek.push(vepaqFlakHasoza(pudal, hasozaK2fe * GAFATAFKAQ + ( sakxo() - 0o1/0o2 ) / 0o4, p6zukaniPabok, sakxo));
  }
  for ( let lokK2fe = 0o0; lokK2fe < ( pudal.lokVem2 ?? 0o0 ); lokK2fe++ ) {
    hakek.push(vepaqLokHasoza(pudal, 0o1 + lokK2fe * GAFATAFKAQ, pudal.l6da * ( 0o5/0o10 - lokK2fe / 0o10 )));
  }
  return vakox2qB6Vecax2l(hakek);
}

// ⟨ ſןɔ ſ͕ɭɔ }ʃꞇ ʌ ֭ſɭᴜ j͑ʃɜ ſɭ,ᴜ 📃 ⟩
function vepaqPeqeniHasoza( pudal: HasozaPudal, peqeni: number ): THREE.BufferGeometry {
  const hakek: THREE.BufferGeometry[] = [], hatanek = Math.ceil(pudal.k2fe / peqeni), vepat6 = Math.PI * 0o2 / peqeni;
  for ( let tanekK2fe = 0o0; tanekK2fe < hatanek; tanekK2fe++ ) {
    const p6zukaniPabok = hatanek > 0o1 ? tanekK2fe / ( hatanek - 0o1 ) : 0o0;
    for ( let hasozaK2fe = 0o0; hasozaK2fe < peqeni; hasozaK2fe++ ) {
      hakek.push(vepaqFlakHasoza(pudal, ( hasozaK2fe + tanekK2fe % 0o2 / 0o2 ) * vepat6, p6zukaniPabok, () => 0o1/0o2));
    }
  }
  return vakox2qB6Vecax2l(hakek);
}

export function vepaqXabeKek( l6da: number ): THREE.BufferGeometry {
  return vepaqFc2qHasoza({ k2fe: 0o13, l6da: l6da * 0o5/0o4, sefini: l6da * 0o7/0o20, ka5ik: l6da / 0o40,
    kozuS2sabo: [ 0o1/0o20, 0o5/0o10 ], sozaS2sabo: [ 0o11/0o10, 0o11/0o4 ], psazaiP6zukani: 0o3/0o4, lokVem2: 0o2, ruva: 0o2011, raqaTu5ekani: true });
}

// ⟨ ſ̀ȷɔ ı],ͷ̗ɔʞ ʌ ı],ᴜ ʃɔ 📃 ⟩
export function vepaqAsfaKek( l6da: number, pudal: "buk2" | "wuk2" ): THREE.BufferGeometry {
  return vepaqFc2qHasoza(pudal === "buk2"
    ? { k2fe: 0o22, peqeni: 0o6, l6da: l6da * 0o5/0o4, sefini: l6da * 0o1/0o2, ka5ik: l6da / 0o200,
      kozuS2sabo: [ 0o1/0o4, 0o1 ], sozaS2sabo: [ 0o15/0o10, 0o11/0o4 ], psazaiP6zukani: 0o3/0o4, ruva: 0o2111, raqaTu5ekani: true }
    : { k2fe: 0o14, peqeni: 0o4, l6da: l6da * 0o11/0o10, sefini: l6da * 0o5/0o20, ka5ik: l6da / 0o200,
      kozuS2sabo: [ 0o0, 0o3/0o10 ], sozaS2sabo: [ 0o3/0o4, 0o7/0o4 ], psazaiP6zukani: 0o13/0o20, ruva: 0o2117, raqaTu5ekani: true });
}

export const HASFACEL2PUDAL: AsfaCel2Pudal[] = [
  { sost2cel2saiL6da: 0o740, hatanek: [ 0o1 ], s2kaza: 0o4, hasoza: { k2fe: 0o22, peqeni: 0o6, l6da: 0o640, sefini: 0o160, ka5ik: 0o10,
    kozuS2sabo: [ 0o3/0o10, 0o13/0o10 ], sozaS2sabo: [ 0o15/0o10, 0o5/0o2 ], psazaiP6zukani: 0o7/0o10, ruva: 0o2125 } },
  { sost2cel2saiL6da: 0o560, hatanek: [ 0o1 ], s2kaza: 0o3, hasoza: { k2fe: 0o22, peqeni: 0o6, l6da: 0o540, sefini: 0o140, ka5ik: 0o10,
    kozuS2sabo: [ 0o1/0o10, 0o7/0o10 ], sozaS2sabo: [ 0o5/0o4, 0o21/0o10 ], psazaiP6zukani: 0o3/0o4, ruva: 0o2135 } },
  { sost2cel2saiL6da: 0o1240, hatanek: [ 0o1/0o2, 0o3/0o4, 0o1 ], s2kaza: 0o0, hasoza: { k2fe: 0o6, peqeni: 0o6, l6da: 0o440, sefini: 0o120, ka5ik: 0o10,
    kozuS2sabo: [ 0o5/0o10, 0o5/0o4 ], sozaS2sabo: [ 0o15/0o10, 0o11/0o4 ], psazaiP6zukani: 0o7/0o10, ruva: 0o2143 } },
];

export function vepaqAsfaCel2Hasoza( pudal: AsfaCel2Pudal ): THREE.BufferGeometry {
  const hakek: THREE.BufferGeometry[] = [];
  pudal.hatanek.forEach(( l6daP6zukani, tanekK2fe ) => {
    const p6zukani = kf2Knasa(0o3/0o4, 0o1, ( tanekK2fe + 0o1 ) / pudal.hatanek.length);
    const hasoza = vepaqFc2qHasoza({ ...pudal.hasoza, l6da: pudal.hasoza.l6da * p6zukani, sefini: pudal.hasoza.sefini * p6zukani, ruva: pudal.hasoza.ruva + tanekK2fe });
    hasoza.rotateY(tanekK2fe * Math.PI / ( pudal.hasoza.peqeni ?? 0o1 ));
    hasoza.translate(0o0, pudal.sost2cel2saiL6da * l6daP6zukani - 0o4, 0o0);
    hakek.push(hasoza);
  });
  // ⟨ ſɭɜ ſɭ,w ʌ ֭ſɭᴜ j͑ʃɜ ſɭ,ᴜ 📃 ⟩
  if ( pudal.s2kaza ) {
    const hatFkabe = vepaqFc2qHasoza({ ...pudal.hasoza, k2fe: pudal.s2kaza, peqeni: pudal.s2kaza, l6da: pudal.hasoza.l6da / 0o2, sefini: pudal.hasoza.sefini * 0o5/0o10,
      kozuS2sabo: [ 0o2, 0o11/0o4 ], sozaS2sabo: [ 0o13/0o4, 0o3 ], ruva: pudal.hasoza.ruva + 0o10 });
    hatFkabe.translate(0o0, pudal.sost2cel2saiL6da - 0o30, 0o0);
    hakek.push(hatFkabe);
  }
  return vakox2qB6Vecax2l(hakek);
}

// ⟨ j͑ʃɜ j͑ʃƨɹ ſɟɔ j͐ʃɹ j͑ʃᴜꞇ 📃 ⟩
export function vepaqAsfaCel2Sost2cel2sai( l6da: number ): THREE.BufferGeometry {
  const { teru, psaz } = PSAZSOST2CEL2SAIKA5IK, tahaqL6da = Math.PI * 0o4 * ( teru + psaz ) / 0o2;
  const kayeN2k: [ number, number ][] = [
    [ -0o20, psaz * 0o15/0o10 ], [ 0o0, psaz * 0o5/0o4 ], [ 0o20, psaz ], [ 0o60, psaz * 0o7/0o10 ], [ l6da / 0o2, teru * 0o11/0o10 ],
    [ l6da - 0o100, teru ], [ l6da - 0o30, teru * 0o5/0o4 ], [ l6da - 0o4, teru * 0o13/0o10 ], [ l6da + 0o4, teru * 0o7/0o10 ], [ l6da + 0o10, 0o0 ] ];
  const sost2cel2sai = new THREE.LatheGeometry(kayeN2k.map(( [ kayeL6da, ka5ik ] ) => new THREE.Vector2(ka5ik, kayeL6da)), 0o12);
  const raqa = sost2cel2sai.getAttribute("position"), qan2k = sost2cel2sai.getAttribute("uv");
  for ( let n2kK2fe = 0o0; n2kK2fe < raqa.count; n2kK2fe++ ) qan2k.setY(n2kK2fe, raqa.getY(n2kK2fe) / tahaqL6da);
  return sost2cel2sai;
}
