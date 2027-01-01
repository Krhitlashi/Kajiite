// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ֭ſɭᴜ ɭʃᴜ ſɭɔ˞ᴜͷ̗ 📃 ⧽≻

import * as THREE from "three";
import { kf2LarikanS2cel2nCac2sex } from "../../p6kpu/cac2sex/taksal-s2cel2.js";
import { kf2LarikanS2cel2nBumpanCac2sex } from "../../p6kpu/cac2sex/baksal-s2cel2-tok.js";
import { kf2LarikanSlafanCac2sex } from "../../p6kpu/cac2sex/taksal-slaf.js";
import { kf2Bufehazace, vakox2qB6Vecax2l } from "../../p6kpu/hakox2q.js";
import { hasozaKa5ikLarika } from "./hasoza.js";
import { kf2S2sabo, kf2HafeRaqa, kf2SakxoWeh2, kf2Xa3eSakxo } from "./sakxo-xa3e.js";
import type { Cel2Raqa } from "./raqa.js";
import { kf2FlakTok2qN2k, kf2Sost2cel2saiKa5ik, kf2Sost2cel2saiQoxaKefou, vepaqFlakTok2q } from "./hasost2cel2sai.js";
import { hunanuWeh2 } from "../../p6kpu/haweh2.js";
import { CAK2P2KUFU3OHENI } from "../../../kanta/tahaq/scena/cak2p2.js";

const LARIKAKA5IK: [ number, number, number ] = [ 0o21/0o100, 0o1/0o40, 0o15/0o40 ];
const LARIKATOK2QVEM2 = 0o150, LARIKAHASOZAKOZUNU = 0o3/0o20;

// ⟨ ɭʃɜᴜ̩ ɭʃᴜ ʌ ɭʃɜ ſɭɹȝ 📃 ⟩
function vepaqTohtaTok2q( kozunuL6da: number, l6daP6zukani: number, flakP6zukani: number, sahakani: number, sefini: number,
  has2nasce: number, cepusai: boolean ): THREE.BufferGeometry {
  const haxekuxa: number[] = [], qan2k: number[] = [], havecax2lani: number[] = [];
  const hakaye: [ number, number ][][] = [ [ [ -0o1, -0o1/0o4 ], [ 0o0, 0o0 ], [ 0o1, -0o1/0o4 ] ] ];
  if ( cepusai ) hakaye.push([ [ 0o0, -0o5/0o10 ], [ 0o0, 0o0 ], [ 0o0, 0o5/0o10 ] ]);
  for ( const kaye of hakaye ) {
    for ( let tanekK2fe = 0o0; tanekK2fe <= has2nasce; tanekK2fe++ ) {
      const p6zukani = tanekK2fe / has2nasce, n2k = kf2FlakTok2qN2k({ l6daP6zukani, flakP6zukani }, p6zukani);
      const kozui = haxekuxa.length / 0o3;
      kaye.forEach(( [ tapu, cepu ], kayeK2fe ) => {
        haxekuxa.push(n2k.x * sahakani, kozunuL6da + n2k.y + cepu * sefini / 0o4, tapu * sefini);
        qan2k.push(kayeK2fe / 0o2, p6zukani);
        if ( tanekK2fe < has2nasce && kayeK2fe < 0o2 ) {
          const n2kK2fe = kozui + kayeK2fe;
          havecax2lani.push(n2kK2fe, n2kK2fe + 0o3, n2kK2fe + 0o1, n2kK2fe + 0o1, n2kK2fe + 0o3, n2kK2fe + 0o4);
        }
      });
    }
  }
  return kf2Bufehazace(haxekuxa, havecax2lani, { qan2k });
}

// ⟨ ֭ſɭᴜ j͑ʃɜ ſɭ,ᴜ ʌ ꞁȷ̀ɔ ʌ ɭʃᴜ ſɭɔ˞ᴜͷ̗ 📃 ⟩
function vepaqLarikaSlafQoxa( tok2qVem2: number, has2nasce: number, cepusai: boolean ): { slafCecax2l: THREE.BufferGeometry; hatok2q: THREE.BufferGeometry } {
  const sakxo = kf2Xa3eSakxo(0o101667), hakek: THREE.BufferGeometry[] = [], hatTok2qHakek: THREE.BufferGeometry[] = [];
  for ( let tok2qK2fe = 0o0; tok2qK2fe < tok2qVem2; tok2qK2fe++ ) {
    const p6zukani = Math.pow(tok2qK2fe / ( tok2qVem2 - 0o1 ), 0o11/0o10), tafkaq = tok2qK2fe * Math.PI * ( 0o3 - Math.sqrt(0o5) ) + ( sakxo() - 0o1/0o2 ) / 0o2;
    const kozunuL6da = LARIKAHASOZAKOZUNU + ( 0o37/0o40 - LARIKAHASOZAKOZUNU ) * p6zukani + ( sakxo() - 0o1/0o2 ) / 0o100;
    const sahakani = ( Math.pow(0o1 - p6zukani, 0o3/0o4) * Math.min(0o1, 0o3/0o4 + p6zukani * 0o4) * 0o7/0o10 + 0o1/0o10 ) * ( 0o7/0o10 + sakxo() * 0o3/0o10 );
    // ⟨ ɭʃɜ ſɭɹȝ ʌ ſȷͷ̗ᴜƽ 📃 ⟩
    const l6daP6zukani = ( p6zukani * p6zukani * 0o7/0o4 + ( sakxo() - 0o1/0o2 ) / 0o4 ) * sahakani / 0o10 + p6zukani ** 0o10 / 0o20;
    const flakP6zukani = -( 0o1 - p6zukani ) * sahakani / 0o40;
    const tok2q = vepaqTohtaTok2q(kozunuL6da, l6daP6zukani, flakP6zukani, sahakani, 0o1/0o12 + sahakani * 0o3/0o20, has2nasce, cepusai);
    tok2q.rotateY(-tafkaq);
    hakek.push(tok2q);
    const tok2qSoq = vepaqFlakTok2q({ l6daP6zukani, flakP6zukani, kozuKa5ik: 0o1/0o400, sozaKa5ik: 0o1/0o2000, has2nasce: 0o3, hakaye: 0o4 });
    tok2qSoq.scale(sahakani, 0o1, 0o4).rotateY(-tafkaq).translate(0o0, kozunuL6da, 0o0);
    hatTok2qHakek.push(tok2qSoq);
  }
  return { slafCecax2l: vakox2qB6Vecax2l(hakek), hatok2q: vakox2qB6Vecax2l(hatTok2qHakek) };
}

interface LarikaPukek {
  sost2cel2saiVecax2l: THREE.BufferGeometry;
  sost2cel2saiPukek: THREE.MeshStandardMaterial;
  hasozaHavecax2lani: { slafCecax2l: THREE.BufferGeometry; hatok2q: THREE.BufferGeometry };
  maltsiikeHasozaCecax2l: THREE.BufferGeometry;
  hasozaPukek: THREE.MeshStandardMaterial;
  tok2qCecax2l: THREE.BufferGeometry;
}
let larikaPukek: LarikaPukek | null = null;
export function kf2LarikaPukek(): LarikaPukek {
  if ( larikaPukek ) return larikaPukek;
  const larikaCac2sex = kf2LarikanS2cel2nCac2sex();
  const larikaK2w2kBacac2sex = kf2LarikanS2cel2nBumpanCac2sex();
  const sost2cel2saiVecax2l = kf2Sost2cel2saiQoxaKefou(...LARIKAKA5IK, 0o12);
  const sost2cel2saiPukek = new THREE.MeshStandardMaterial({ map: larikaCac2sex, bumpMap: larikaK2w2kBacac2sex, bumpScale: 0o1/0o20, roughness: 0o55/0o100 });
  const hasozaHavecax2lani = CAK2P2KUFU3OHENI
    ? vepaqLarikaSlafQoxa(0o110, 0o4, false)
    : vepaqLarikaSlafQoxa(LARIKATOK2QVEM2, 0o6, true);
  const maltsiikeHasozaCecax2l = ( CAK2P2KUFU3OHENI
    ? vepaqLarikaSlafQoxa(0o60, 0o3, false)
    : vepaqLarikaSlafQoxa(0o110, 0o3, false) ).slafCecax2l;
  const hasozaPukek = new THREE.MeshStandardMaterial({
    map: kf2LarikanSlafanCac2sex(), color: 0xffffff, alphaTest: 0o3/0o10, roughness: 0o1,
    side: THREE.DoubleSide,
  });
  const tok2qCecax2l = new THREE.CylinderGeometry(0o1/0o100, 0o3/0o100, 0o1, 0o5)
    .translate(0o0, 0o1/0o2, 0o0);
  larikaPukek = { sost2cel2saiVecax2l, sost2cel2saiPukek, hasozaHavecax2lani,
    maltsiikeHasozaCecax2l, hasozaPukek, tok2qCecax2l };
  return larikaPukek;
}

export function vepaqLarika(qena: THREE.Scene,
  hatCel2: Cel2Raqa[]
): THREE.InstancedMesh {
  const sakxoCasacakai = kf2Xa3eSakxo(0o101666);
  const { sost2cel2saiVecax2l, sost2cel2saiPukek, hasozaHavecax2lani,
    maltsiikeHasozaCecax2l, hasozaPukek, tok2qCecax2l } = kf2LarikaPukek();
  const hasost2cel2sai = new THREE.InstancedMesh(sost2cel2saiVecax2l, sost2cel2saiPukek, hatCel2.length);
  if ( hatCel2.length === 0o0 ) return hasost2cel2sai;

  const hasozaCecax2l = hasozaHavecax2lani.slafCecax2l;

  const tok2qVem2 = 0o3;

  interface LarikaSukf2qaniraqasai {
    hasost2cel2sai: THREE.Matrix4[]; hasost2cel2saiHaweh2: THREE.Color[];
    hasoza: THREE.Matrix4[]; hasozaHaweh2: THREE.Color[];
    hatok2q: THREE.Matrix4[]; tok2qHaweh2: THREE.Color[];
  }
  const hasukf2qaniraqasai = new Map<string, LarikaSukf2qaniraqasai>();
  const sukf2qaniraqasaiRaqa = ( raq: number, kaq: number ): LarikaSukf2qaniraqasai => {
    const ca3aq = Math.floor(raq / 0o10000) + "," + Math.floor(kaq / 0o10000);
    let sukf2qaniraqasai = hasukf2qaniraqasai.get(ca3aq);
    if ( !sukf2qaniraqasai ) {
      sukf2qaniraqasai = { hasost2cel2sai: [], hasost2cel2saiHaweh2: [], hasoza: [], hasozaHaweh2: [],
        hatok2q: [], tok2qHaweh2: [] };
      hasukf2qaniraqasai.set(ca3aq, sukf2qaniraqasai);
    }
    return sukf2qaniraqasai;
  };

  const raqaQoxa = new THREE.Matrix4();
  const weh2 = new THREE.Color();
  const cepuC2w2q = new THREE.Vector3(0o0, 0o1, 0o0);
  const raqKanto = new THREE.Vector3(0o1, 0o0, 0o0);
  const s2cel2Weh2 = new THREE.Color();
  const ka5ikS2qena = kf2Sost2cel2saiKa5ik(...LARIKAKA5IK);
  const weh2Csara = [ 0xf8f0d8, 0xe8e0c8, 0xf0e8d0, 0xe0d8c0 ];

  hatCel2.forEach(( cel2, cel2K2fe ) => {

    const l6da = (0o155/0o40 + cel2.p6zukani * 0o30/0o10) * (0o33 + sakxoCasacakai() * 0o100);

    const sost2cel2saiSefini = 0o23 + l6da * 0o5/0o100;
    const tafkaqS2sabo = kf2S2sabo(sakxoCasacakai, 0o3/0o20, sakxoCasacakai() * Math.PI * 0o2);
    cel2.xa3eL6da = l6da;
    cel2.cepuC2w2q = new THREE.Vector3(0o0, 0o1, 0o0).applyQuaternion(tafkaqS2sabo);
    cel2.ka5ikS2qena = ( l6daP6zukani ) => ka5ikS2qena(l6daP6zukani) * sost2cel2saiSefini;
    const kozui = new THREE.Vector3(cel2.raq, cel2.l6da, cel2.kaq);
    const hafeRaqa = kf2HafeRaqa(kozui, tafkaqS2sabo);
    const sukf2qaniraqasai = sukf2qaniraqasaiRaqa(cel2.raq, cel2.kaq);

    raqaQoxa.compose(hafeRaqa(new THREE.Vector3(0o0, l6da / 0o2, 0o0)), tafkaqS2sabo,
      new THREE.Vector3(sost2cel2saiSefini, l6da, sost2cel2saiSefini));
    sukf2qaniraqasai.hasost2cel2sai.push(raqaQoxa.clone());

    const tsije = 0o73/0o100 + sakxoCasacakai() * 0o5/0o100;
    weh2.setRGB(
      tsije * ( 0o77/0o100 + sakxoCasacakai() * 0o3/0o100 ),
      tsije * ( 0o75/0o100 + sakxoCasacakai() * 0o1/0o20 ),
      tsije * ( 0o35/0o40 + sakxoCasacakai() * 0o1/0o20 ));
    sukf2qaniraqasai.hasost2cel2saiHaweh2.push(weh2.clone());
    s2cel2Weh2.copy(weh2);

    const hasozaKa5ik = Math.min(0o3/0o4 * hasozaKa5ikLarika(cel2.p6zukani), 0o21/0o100 * l6da) * ( 0o7/0o10 + sakxoCasacakai() / 0o4 );
    const hasozaTafkaqS2sabo = tafkaqS2sabo.clone().multiply(
      new THREE.Quaternion().setFromAxisAngle(cepuC2w2q, sakxoCasacakai() * Math.PI * 0o2));
    raqaQoxa.compose(kozui, hasozaTafkaqS2sabo, new THREE.Vector3(hasozaKa5ik, l6da, hasozaKa5ik));
    sukf2qaniraqasai.hasoza.push(raqaQoxa.clone());
    sukf2qaniraqasai.hasozaHaweh2.push(kf2SakxoWeh2(sakxoCasacakai, weh2, weh2Csara).clone());

    for ( let tok2qK2fe = 0o0; tok2qK2fe < tok2qVem2; tok2qK2fe++ ) {
      const tafkaq = sakxoCasacakai() * Math.PI * 0o2;

      const tok2qL6da = l6da * ( 0o1/0o10 + tok2qK2fe * 0o1/0o10
        + ( sakxoCasacakai() - 0o5/0o10 ) * 0o1/0o20 );
      const sahakani = ( 0o3/0o10 + sakxoCasacakai() * 0o1/0o2 ) * sost2cel2saiSefini;
      const s2sabo = 0o17/0o10 + sakxoCasacakai() * 0o4/0o10;
      const tok2qTafkaqS2sabo = new THREE.Quaternion().setFromAxisAngle(cepuC2w2q, tafkaq)
        .multiply(new THREE.Quaternion().setFromAxisAngle(raqKanto, s2sabo));
      const sost2cel2saiKa5ik = ka5ikS2qena(tok2qL6da / l6da) * sost2cel2saiSefini * 0o7/0o10;
      raqaQoxa.compose(hafeRaqa(new THREE.Vector3(
        Math.sin(tafkaq) * sost2cel2saiKa5ik, tok2qL6da, Math.cos(tafkaq) * sost2cel2saiKa5ik)),
        tok2qTafkaqS2sabo.premultiply(tafkaqS2sabo), new THREE.Vector3(sost2cel2saiSefini, sahakani, sost2cel2saiSefini));
      sukf2qaniraqasai.hatok2q.push(raqaQoxa.clone());

      sukf2qaniraqasai.tok2qHaweh2.push(
        weh2.setHex(hunanuWeh2(s2cel2Weh2.getHex(), 0o3)).clone());
    }
  });

  let xaqadiSost2cel2sai: THREE.InstancedMesh | null = null;
  const hatSost2cel2sai: THREE.InstancedMesh[] = [];
  for ( const sukf2qaniraqasai of hasukf2qaniraqasai.values() ) {
    const hak2paHasost2cel2sai = new THREE.InstancedMesh(sost2cel2saiVecax2l, sost2cel2saiPukek, sukf2qaniraqasai.hasost2cel2sai.length);
    const hasoza = new THREE.InstancedMesh(hasozaCecax2l, hasozaPukek, sukf2qaniraqasai.hasoza.length);
    const slafTok2q = new THREE.InstancedMesh(hasozaHavecax2lani.hatok2q, sost2cel2saiPukek, sukf2qaniraqasai.hasoza.length);
    const hatok2q = new THREE.InstancedMesh(tok2qCecax2l, sost2cel2saiPukek, sukf2qaniraqasai.hatok2q.length);
    for ( let tom6K2fe = 0o0; tom6K2fe < sukf2qaniraqasai.hasost2cel2sai.length; tom6K2fe++ ) {
      hak2paHasost2cel2sai.setMatrixAt(tom6K2fe, sukf2qaniraqasai.hasost2cel2sai[tom6K2fe]);
      hak2paHasost2cel2sai.setColorAt(tom6K2fe, sukf2qaniraqasai.hasost2cel2saiHaweh2[tom6K2fe]);
    }
    for ( let tom6K2fe = 0o0; tom6K2fe < sukf2qaniraqasai.hasoza.length; tom6K2fe++ ) {
      hasoza.setMatrixAt(tom6K2fe, sukf2qaniraqasai.hasoza[tom6K2fe]);
      hasoza.setColorAt(tom6K2fe, sukf2qaniraqasai.hasozaHaweh2[tom6K2fe]);
      slafTok2q.setMatrixAt(tom6K2fe, sukf2qaniraqasai.hasoza[tom6K2fe]);
    }
    for ( let tom6K2fe = 0o0; tom6K2fe < sukf2qaniraqasai.hatok2q.length; tom6K2fe++ ) {
      hatok2q.setMatrixAt(tom6K2fe, sukf2qaniraqasai.hatok2q[tom6K2fe]);
      hatok2q.setColorAt(tom6K2fe, sukf2qaniraqasai.tok2qHaweh2[tom6K2fe]);
    }
    hak2paHasost2cel2sai.userData.ka5ikS2qena = ka5ikS2qena;
    hak2paHasost2cel2sai.name = "larikaSost2cel2sai";
    hasoza.name = "larikaHasoza";
    hasoza.userData.kobesaiVecax2l = maltsiikeHasozaCecax2l;
    hasoza.userData.kobeCelo = 0o4000;
    slafTok2q.name = "larikaSlafTok2q";
    slafTok2q.instanceMatrix.needsUpdate = true;
    slafTok2q.castShadow = true;
    hatok2q.name = "larikaTok2q";
    hatok2q.userData.k2n2 = "cel2Larika";
    hak2paHasost2cel2sai.instanceMatrix.needsUpdate = true;
    hasoza.instanceMatrix.needsUpdate = true;
    hatok2q.instanceMatrix.needsUpdate = true;
    if ( hak2paHasost2cel2sai.instanceColor ) hak2paHasost2cel2sai.instanceColor.needsUpdate = true;
    if ( hasoza.instanceColor ) hasoza.instanceColor.needsUpdate = true;
    if ( hatok2q.instanceColor ) hatok2q.instanceColor.needsUpdate = true;
    hak2paHasost2cel2sai.castShadow = hasoza.castShadow = hatok2q.castShadow = true;
    qena.add(hak2paHasost2cel2sai, hasoza, slafTok2q, hatok2q);
    hatSost2cel2sai.push(hak2paHasost2cel2sai);
    if ( !xaqadiSost2cel2sai ) xaqadiSost2cel2sai = hak2paHasost2cel2sai;
  }
  const hasukf2qaniSost2cel2sai = xaqadiSost2cel2sai ?? hasost2cel2sai;
  hasukf2qaniSost2cel2sai.userData.hatSost2cel2sai = hatSost2cel2sai;
  return hasukf2qaniSost2cel2sai;
}
