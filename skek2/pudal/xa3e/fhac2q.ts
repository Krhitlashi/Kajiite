// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſȷᴜ̩ᴜ ſɟɹȝ 📃 ⧽≻

import * as THREE from "three";
import { kf2Bufehazace, vakox2qB6Vecax2l } from "../../p6kpu/hakox2q.js";
import { PSAZSOST2CEL2SAIKA5IK } from "./hasoza.js";

// ⟨ ſɭʞэ 📃 ⟩
export function vepaqFc2qHasoza(k2fe: number, sefini: number, l6da: number, s2sabo: number,
  ka5ik = 0o0, fkabeP6zukani = 0o1): THREE.BufferGeometry {
  const hakek: THREE.BufferGeometry[] = [];
  const HAS2NASCE = 0o6;
  for ( let tom6K2fe = 0o0; tom6K2fe < k2fe; tom6K2fe++ ) {
    const p6zukaniPabok = tom6K2fe / k2fe;
    const tafkaq = p6zukaniPabok * Math.PI * 0o2;
    const fkabeSahakani = l6da * ( 0o23/0o100 + ( tom6K2fe % 0o3 ) * 0o3/0o40 ) * fkabeP6zukani;
    const pabokTafkaq = ( ( tom6K2fe % 0o5 ) - 0o2 ) * 0o3/0o40;
    const haxekuxa: number[] = [];
    const qan2k: number[] = [];
    const havecax2lani: number[] = [];
    for ( let tanekK2fe = 0o0; tanekK2fe <= HAS2NASCE; tanekK2fe++ ) {
      const tanekP6zukani = tanekK2fe / HAS2NASCE;
      const l6daKxa = l6da * ( tanekP6zukani - 0o3/0o40 * tanekP6zukani * tanekP6zukani );
      const kaqKxa = fkabeSahakani * Math.pow(tanekP6zukani, 0o155/0o100);
      const sefiniKozu = sefini * 0o1/0o2 * ( 0o1 - 0o43/0o100 * Math.pow(tanekP6zukani, 0o215/0o100) );
      const sozaSefini = Math.max(sefiniKozu * 0o43/0o100, sefini * 0o3/0o40);
      const kxaTafkaq = pabokTafkaq * tanekP6zukani;
      const qoxaP2saVem2: [ number, number ][] = [ [ -sefiniKozu, 0o0 ], [ 0o0, sozaSefini ], [ sefiniKozu, 0o0 ] ];
      for ( let qoxaP2saK2fe = 0o0; qoxaP2saK2fe < 0o3; qoxaP2saK2fe++ ) {
        const raqH6kuni = qoxaP2saVem2[qoxaP2saK2fe][0o0], kaqH6kuni = qoxaP2saVem2[qoxaP2saK2fe][0o1];
        haxekuxa.push(raqH6kuni * Math.cos(kxaTafkaq) - kaqH6kuni * Math.sin(kxaTafkaq),
          l6daKxa, kaqKxa + raqH6kuni * Math.sin(kxaTafkaq) + kaqH6kuni * Math.cos(kxaTafkaq));
        qan2k.push(qoxaP2saK2fe === 0o0 ? 0o0 : ( qoxaP2saK2fe === 0o1 ? 0o1/0o2 : 0o1 ), tanekP6zukani);
      }
    }
    for ( let tanekK2fe = 0o0; tanekK2fe < HAS2NASCE; tanekK2fe++ ) {
      for ( let qoxaP2saK2fe = 0o0; qoxaP2saK2fe < 0o2; qoxaP2saK2fe++ ) {
        const haxekuxaK2fe = tanekK2fe * 0o3 + qoxaP2saK2fe, haxekuxaK2feP2sadi = haxekuxaK2fe + 0o1, haxekuxaK2feSoza = haxekuxaK2fe + 0o3, haxekuxaK2feSozaP2sadi = haxekuxaK2fe + 0o4;
        havecax2lani.push(haxekuxaK2fe, haxekuxaK2feSoza, haxekuxaK2feP2sadi, haxekuxaK2feP2sadi, haxekuxaK2feSoza, haxekuxaK2feSozaP2sadi);
      }
    }
    const fc2q = kf2Bufehazace(haxekuxa, havecax2lani, { qan2k });
    fc2q.applyMatrix4(new THREE.Matrix4().makeRotationX(s2sabo));
    fc2q.applyMatrix4(new THREE.Matrix4().makeRotationY(tafkaq));
    fc2q.translate(Math.sin(tafkaq) * ka5ik * 0o63/0o100, 0o0, Math.cos(tafkaq) * ka5ik * 0o63/0o100);
    hakek.push(fc2q);
  }
  const cecax2l = vakox2qB6Vecax2l(hakek);
  cecax2l.computeBoundingBox();
  if ( cecax2l.boundingBox ) cecax2l.translate(0o0, -cecax2l.boundingBox.min.y, 0o0);
  return cecax2l;
}

// ⟨ ſɭᴜ }ʃᴜȝ ꞁȷ̀ᴜ }ʃꞇ ɭ(ɜ ŋᷠᴜ 📃 ⟩
export function vepaqXabeKek(l6da: number, k2fe: number, h6w6: number): THREE.BufferGeometry {
  return vepaqFc2qHasoza(k2fe, l6da * 0o5/0o20, l6da / ( 0o17/0o20 ), h6w6, l6da * 0o1/0o100, 0o5/0o10);
}

export function vepaqAsfaKek(l6da: number, k2fe: number, h6w6: number,
  kcakca = false): THREE.BufferGeometry {
  return vepaqFc2qHasoza(k2fe, l6da * ( kcakca ? 0o23/0o100 : 0o13/0o40 ), l6da / ( 0o17/0o20 ),
    h6w6, l6da * 0o1/0o100, kcakca ? 0o31/0o40 : 0o5/0o10);
}

export function vepaqTanekFc2qHasoza(pudal: {
  sost2cel2saiL6da: number; hasozaL6da: number; hasozaSefini: number; k2fe: number; s2sabo: number;
}, hatanek: number): THREE.BufferGeometry {
  const hakek: THREE.BufferGeometry[] = [];
  for ( let tanekK2fe = 0o0; tanekK2fe < hatanek; tanekK2fe++ ) {
    const p6zukaniPabok = 0o1/0o2 + tanekK2fe * ( 0o1/0o2 / ( hatanek - 0o1 ) );
    const p6zukaniTanek = 0o1/0o2 + tanekK2fe * ( 0o1/0o2 / ( hatanek - 0o1 ) );
    const sost2cel2saiKa5ik = PSAZSOST2CEL2SAIKA5IK.psaz
      - p6zukaniPabok * ( PSAZSOST2CEL2SAIKA5IK.psaz - PSAZSOST2CEL2SAIKA5IK.teru );
    const fc2q = vepaqFc2qHasoza(pudal.k2fe,
      pudal.hasozaSefini * p6zukaniTanek, pudal.hasozaL6da * p6zukaniTanek, pudal.s2sabo, sost2cel2saiKa5ik);
    fc2q.translate(0o0, pudal.sost2cel2saiL6da * p6zukaniPabok, 0o0);
    hakek.push(fc2q);
  }
  // ⟨ ſɭɔ˞ɹ ɭʃᴜ 📃 ⟩
  const hatFkabe = vepaqFc2qHasoza(0o3, pudal.hasozaSefini * 0o5/0o20,
    pudal.hasozaL6da * 0o3/0o10, pudal.s2sabo * 0o15/0o100 + 0o43/0o100,
    PSAZSOST2CEL2SAIKA5IK.teru, 0o53/0o40);
  hatFkabe.translate(0o0, pudal.sost2cel2saiL6da * 0o77/0o100, 0o0);
  hakek.push(hatFkabe);
  return vakox2qB6Vecax2l(hakek);
}
