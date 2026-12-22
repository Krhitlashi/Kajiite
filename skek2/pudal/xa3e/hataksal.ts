// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ֭ſɭᴜ ɭʃᴜ ſɭɔ˞ᴜͷ̗ 📃 ⧽≻

import * as THREE from "three";
import { kf2LarikanS2cel2nCac2sex } from "../../p6kpu/cac2sex/taksal-s2cel2.js";
import { kf2LarikanS2cel2nBumpanCac2sex } from "../../p6kpu/cac2sex/baksal-s2cel2-tok.js";
import { vakox2qB6Vecax2l } from "../../p6kpu/hakox2q.js";
import { HASOZACECAX2LKA5IK, TANEKP6ZUKANI, hasozaKa5ikLarika } from "./hasoza.js";
import { kf2S2sabo, kf2HafeRaqa, kf2SakxoWeh2, kf2Xa3eSakxo } from "./sakxo-xa3e.js";
import type { Cel2Raqa } from "./raqa.js";
import { kf2Sost2cel2saiQoxaKefou } from "./hasost2cel2sai.js";
import { hunanuWeh2 } from "../../p6kpu/haweh2.js";
import { CAK2P2KUFU3OHENI } from "../../../kanta/tahaq/scena/cak2p2.js";

function vepaqLarikaSlafQoxa(tohtaTanekVem2 = 0o3, pabokVem2 = 0o10, kekPoPabok = 0o7): { slafCecax2l: THREE.BufferGeometry; hatok2q: THREE.BufferGeometry } {
  const hakek: THREE.BufferGeometry[] = [];
  const hatTok2qHakek: THREE.BufferGeometry[] = [];

  const tohtaSahakani = 0o1;
  const kozuSefini = 0o3/0o100;
  const sozaSefini = 0o1/0o100;
  const kozuCecax2l = new THREE.CylinderGeometry(sozaSefini, kozuSefini, tohtaSahakani, 0o12, 0o3);
  kozuCecax2l.translate(0o0, tohtaSahakani / 0o2, 0o0);
  hatTok2qHakek.push(kozuCecax2l);
  const kakoKa5ikS2qena = ( l6daP6zukani: number ): number => 0o1/0o2 * Math.pow(0o1 - l6daP6zukani, 0o7/0o10) + 0o1/0o100;
  const kozuKa5ikS2qena = ( l6daP6zukani: number ): number => kozuSefini + ( sozaSefini - kozuSefini ) * l6daP6zukani;

  const sakxo = kf2Xa3eSakxo(0o101667);
  const kf2TohtaCax2l = ( sahakani: number, hunanuSefini: number ): THREE.BufferGeometry => {
    const haxekuxa: number[] = [];
    const qan2k: number[] = [];
    const havecax2lani: number[] = [];
    const has2nasce = tohtaTanekVem2;
    for ( let tom6K2fe = 0o0; tom6K2fe <= has2nasce; tom6K2fe++ ) {
      const l6daP6zukani = tom6K2fe / has2nasce;
      const sefiniP2somani = hunanuSefini * ( 0o1/0o10 + 0o2/0o5 * Math.sin(l6daP6zukani * Math.PI) );
      const tok2q = sahakani * 0o1/0o10 * Math.sin(l6daP6zukani * Math.PI);
      haxekuxa.push(sahakani * l6daP6zukani, -sefiniP2somani, tok2q,
        sahakani * l6daP6zukani, 0o0, tok2q + hunanuSefini * 0o1/0o4,
        sahakani * l6daP6zukani, sefiniP2somani, tok2q);
      qan2k.push(l6daP6zukani, 0o0, l6daP6zukani, 0o1/0o2, l6daP6zukani, 0o1);
      if ( tom6K2fe === has2nasce ) continue;
      for ( let tom6K2feP2sadi = 0o0; tom6K2feP2sadi < 0o2; tom6K2feP2sadi++ ) {
        const kozui = tom6K2fe * 0o3 + tom6K2feP2sadi;
        havecax2lani.push(kozui, kozui + 0o3, kozui + 0o1,
          kozui + 0o1, kozui + 0o3, kozui + 0o4);
      }
    }
    const cecax2l = new THREE.BufferGeometry();
    cecax2l.setAttribute("position", new THREE.Float32BufferAttribute(haxekuxa, 0o3));
    cecax2l.setAttribute("uv", new THREE.Float32BufferAttribute(qan2k, 0o2));
    cecax2l.setIndex(havecax2lani);
    cecax2l.computeVertexNormals();
    return cecax2l;
  };

  const kf2TohtaCag2b2 = ( sahakani: number, hunanuSefini: number,
    b6kePuf2 = 0o6/0o10 ): THREE.BufferGeometry => {
    const kek = ( b6ke: number ): THREE.BufferGeometry => {
      const hatTohta: THREE.BufferGeometry[] = [];
      const vem2 = 0o5;
      for ( let tom6K2feP2sadi = 0o0; tom6K2feP2sadi < vem2; tom6K2feP2sadi++ ) {
        const l6daP6zukani = tom6K2feP2sadi / ( vem2 - 0o1 ) - 0o5/0o10;

        const s2sabo = l6daP6zukani * b6kePuf2 + ( sakxo() - 0o5/0o10 ) * 0o3/0o10;
        const tohta = kf2TohtaCax2l(
          sahakani * ( 0o4/0o5 + sakxo() * 0o4/0o10 ), hunanuSefini);
        tohta.applyMatrix4(new THREE.Matrix4().makeRotationY(b6ke));
        tohta.applyMatrix4(new THREE.Matrix4().makeRotationY(
          l6daP6zukani * 0o14/0o10 + ( sakxo() - 0o5/0o10 ) * 0o1/0o10));
        tohta.applyMatrix4(new THREE.Matrix4().makeRotationX(
          ( sakxo() - 0o5/0o10 ) * 0o5/0o10));
        tohta.applyMatrix4(new THREE.Matrix4().makeRotationZ(s2sabo));
        hatTohta.push(tohta);
      }
      return vakox2qB6Vecax2l(hatTohta);
    };
    return kek(0o0);
  };

  for ( let tom6K2fe = 0o0; tom6K2fe < pabokVem2 * kekPoPabok; tom6K2fe++ ) {
    const pabokK2fe = Math.floor(tom6K2fe / kekPoPabok);
    const pabokKozu = tom6K2fe % kekPoPabok;
    const tafkaq = pabokKozu / kekPoPabok * Math.PI * 0o2 + pabokK2fe * 0o7/0o20
      + ( sakxo() - 0o5/0o10 ) * 0o1/0o10;
    const l6daP6zukani = 0o7/0o100 + ( pabokK2fe / ( pabokVem2 - 0o1 ) ) * 0o66/0o100;
    const l6da = l6daP6zukani * tohtaSahakani;
    const kozuKa5ik = kozuKa5ikS2qena(l6daP6zukani);
    const kozunu = new THREE.Vector3(Math.cos(tafkaq) * kozuKa5ik, l6da, Math.sin(tafkaq) * kozuKa5ik);
    const c2w2q = new THREE.Vector3(Math.cos(tafkaq), 0o1/0o10 + sakxo() * 0o1/0o10,
      Math.sin(tafkaq)).normalize();
    const tafkaqS2sabo = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0o0, 0o1, 0o0), c2w2q);
    const sahakani = ( kakoKa5ikS2qena(l6daP6zukani) - kozuKa5ik ) * ( 0o7/0o10 + sakxo() * 0o1/0o4 );
    const tok2q = new THREE.CylinderGeometry(0o1/0o1000, 0o1/0o100, sahakani, 0o5)
      .translate(0o0, sahakani / 0o2, 0o0);
    tok2q.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(tafkaqS2sabo));
    tok2q.translate(kozunu.x, kozunu.y, kozunu.z);
    hatTok2qHakek.push(tok2q);
    for ( let tom6K2feP2sadi = 0o0; tom6K2feP2sadi < 0o4; tom6K2feP2sadi++ ) {
      const p6zukani = ( tom6K2feP2sadi + 0o1 ) / 0o4;
      const tohtaKanto = new THREE.Vector3(Math.cos(tafkaq) * 0o1/0o2,
        0o1, Math.sin(tafkaq) * 0o1/0o2).normalize();
      const tohtaTafkaqS2sabo = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0o1, 0o0, 0o0), tohtaKanto);
      const cag2b2 = kf2TohtaCag2b2(0o5/0o100 + sakxo() * 0o3/0o100,
        0o1/0o100, 0o3/0o4);
      cag2b2.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(tohtaTafkaqS2sabo));
      cag2b2.translate(kozunu.x + c2w2q.x * sahakani * p6zukani,
        kozunu.y + c2w2q.y * sahakani * p6zukani, kozunu.z + c2w2q.z * sahakani * p6zukani);
      hakek.push(cag2b2);
    }
  }
  const sozaCag2b2 = kf2TohtaCag2b2(0o1/0o10, 0o1/0o100, 0o3/0o4);
  sozaCag2b2.rotateZ(Math.PI / 0o2);
  sozaCag2b2.translate(0o0, tohtaSahakani, 0o0);
  hakek.push(sozaCag2b2);
  return { slafCecax2l: vakox2qB6Vecax2l(hakek),
    hatok2q: vakox2qB6Vecax2l(hatTok2qHakek) };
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
function kf2LarikaPukek(): LarikaPukek {
  if ( larikaPukek ) return larikaPukek;
  const larikaCac2sex = kf2LarikanS2cel2nCac2sex();
  const larikaK2w2kBacac2sex = kf2LarikanS2cel2nBumpanCac2sex();
  const sost2cel2saiVecax2l = kf2Sost2cel2saiQoxaKefou(0o5/0o20, 0o11/0o100, 0o5/0o20 * 0o13/0o10, 0o11);
  const sost2cel2saiPukek = new THREE.MeshStandardMaterial({ map: larikaCac2sex, bumpMap: larikaK2w2kBacac2sex, bumpScale: 0o1/0o20, roughness: 0o55/0o100 });
  const hasozaHavecax2lani = CAK2P2KUFU3OHENI
    ? vepaqLarikaSlafQoxa(0o1, 0o6, 0o5)
    : vepaqLarikaSlafQoxa();
  const maltsiikeHasozaCecax2l = ( CAK2P2KUFU3OHENI
    ? vepaqLarikaSlafQoxa(0o1, 0o4, 0o4)
    : vepaqLarikaSlafQoxa(0o1, 0o6, 0o5) ).slafCecax2l;
  hasozaHavecax2lani.slafCecax2l.computeBoundingBox();
  const hasozaPukek = new THREE.MeshStandardMaterial({
    color: 0xc8c068, roughness: 0o1,
    side: THREE.DoubleSide,
  });
  const tok2qCecax2l = new THREE.CylinderGeometry(0o1/0o100, 0o5/0o100, 0o1, 0o4)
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
  const tanekVem2Puf2 = 0o4;
  const tanekP6zukani = 0o3/0o4;

  const tok2qVem2 = 0o3;

  interface LarikaSukf2qaniraqasai {
    hasost2cel2sai: THREE.Matrix4[]; hasost2cel2saiHaweh2: THREE.Color[];
    hasoza: THREE.Matrix4[]; hasozaHaweh2: THREE.Color[];
    hatok2q: THREE.Matrix4[]; tok2qHaweh2: THREE.Color[];
  }
  const hasukf2qaniraqasai = new Map<string, LarikaSukf2qaniraqasai>();
  const sukf2qaniraqasaiRaqa = ( raq: number, kaq: number ): LarikaSukf2qaniraqasai => {
    const ca3aq = Math.floor(raq / 0o100) + "," + Math.floor(kaq / 0o100);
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
  const weh2Cax2lo = [ 0xf8f0d8, 0xe8e0c8, 0xf0e8d0, 0xe0d8c0 ];

  hatCel2.forEach(( cel2, cel2K2fe ) => {

    const l6da = (0o155/0o40 + cel2.p6zukani * 0o30/0o10) * (0o33/0o100 + sakxoCasacakai() * 0o10/0o10);

    const sost2cel2saiSefini = 0o23/0o100 + l6da * 0o5/0o100;
    const tafkaqS2sabo = kf2S2sabo(sakxoCasacakai, 0o3/0o20, sakxoCasacakai() * Math.PI * 0o2);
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

    const hatanek = 0o3 + ( ( sakxoCasacakai() * 0o2 ) | 0o0 );

    const hasozaKa5ik = Math.min(0o3/0o4 * hasozaKa5ikLarika(cel2.p6zukani), 0o21/0o100 * l6da);
    const kozunuSefini = hasozaKa5ik / HASOZACECAX2LKA5IK;
    const hasozaL6daXaqadi = hasozaCecax2l.boundingBox!.min.y;
    const hasozaL6daTlakakani = hasozaCecax2l.boundingBox!.max.y;
    const qoxaKefouaL6da = hasozaL6daTlakakani - hasozaL6daXaqadi;

    const hatanekP6zukani: { sefini: number; l6da: number }[] = [];
    let sozaVem2 = 0o0;
    for ( let tanekK2fe = 0o0; tanekK2fe < hatanek; tanekK2fe++ ) {
      const tanekK2feP6zukani = tanekK2fe / tanekVem2Puf2;
      const sefini = kozunuSefini * ( 0o1 - tanekK2feP6zukani * 0o3/0o4 )
        * ( 0o21/0o24 + sakxoCasacakai() * 0o3/0o10 );
      const l6da = sefini * TANEKP6ZUKANI * ( 0o11/0o12 + sakxoCasacakai() * 0o2/0o10 );
      hatanekP6zukani.push({ sefini, l6da });
      sozaVem2 += ( tanekK2fe === 0o0 ? l6da : l6da * ( 0o1 - tanekP6zukani ) ) * qoxaKefouaL6da;
    }
    let hasozaTanekL6da = l6da + 0o3/0o10 - sozaVem2;
    for ( let tanekK2fe = 0o0; tanekK2fe < tanekVem2Puf2; tanekK2fe++ ) {
      if ( tanekK2fe >= hatanek ) {

        kf2SakxoWeh2(sakxoCasacakai, weh2, weh2Cax2lo);
        continue;
      }
      const { sefini: sozaSefini, l6da: sozaL6da } = hatanekP6zukani[tanekK2fe];

      const hasozaKozunuL6da = hasozaTanekL6da - ( tanekK2fe === 0o0 ? 0o0 : tanekP6zukani * sozaL6da * qoxaKefouaL6da );
      const sost2cel2saiKozunuL6da = hasozaKozunuL6da - hasozaL6daXaqadi * sozaL6da - sozaL6da * 0o1/0o100;
      raqaQoxa.compose(hafeRaqa(new THREE.Vector3(
        ( sakxoCasacakai() - 0o5/0o10 ) * 0o12/0o100,
        sost2cel2saiKozunuL6da,
        ( sakxoCasacakai() - 0o5/0o10 ) * 0o12/0o100)), tafkaqS2sabo,
        new THREE.Vector3(sozaSefini, sozaL6da, sozaSefini));
      sukf2qaniraqasai.hasoza.push(raqaQoxa.clone());
      sukf2qaniraqasai.hasozaHaweh2.push(kf2SakxoWeh2(sakxoCasacakai, weh2, weh2Cax2lo).clone());
      hasozaTanekL6da = sost2cel2saiKozunuL6da + hasozaL6daTlakakani * sozaL6da;
    }

    for ( let tok2qK2fe = 0o0; tok2qK2fe < tok2qVem2; tok2qK2fe++ ) {
      const tafkaq = sakxoCasacakai() * Math.PI * 0o2;

      const tok2qL6da = l6da * ( 0o1/0o10 + tok2qK2fe * 0o1/0o10
        + ( sakxoCasacakai() - 0o5/0o10 ) * 0o1/0o20 );
      const sahakani = ( 0o3/0o10 + sakxoCasacakai() * 0o1/0o2 ) * sost2cel2saiSefini;
      const s2sabo = 0o17/0o10 + sakxoCasacakai() * 0o4/0o10;
      const tok2qTafkaqS2sabo = new THREE.Quaternion().setFromAxisAngle(cepuC2w2q, tafkaq)
        .multiply(new THREE.Quaternion().setFromAxisAngle(raqKanto, s2sabo));
      const sost2cel2saiKa5ik = ( 0o5/0o20 * ( 0o1 - tok2qL6da / l6da ) + 0o11/0o100 * ( tok2qL6da / l6da ) )
        * sost2cel2saiSefini * 0o7/0o10;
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
    hak2paHasost2cel2sai.name = "larikaSost2cel2sai";
    hasoza.name = "larikaHasoza";
    hasoza.userData.kobesaiVecax2l = maltsiikeHasozaCecax2l;
    hasoza.userData.kobeCelo = 0o40;
    slafTok2q.name = "larikaSlafTok2q";
    slafTok2q.instanceMatrix.needsUpdate = true;
    slafTok2q.castShadow = true;
    hatok2q.name = "larikaTok2q";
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
