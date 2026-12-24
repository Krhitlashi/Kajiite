// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſ͕ɭᴜ ſɟɔ j͐ʃɹ 📃 ⧽≻

import * as THREE from "three";
import { kf2Lam2vnSlafCac2sex } from "../../../p6kpu/cac2sex/lam2v-slaf.js";
import { kf2SlafCac2sex } from "../../../p6kpu/cac2sex/s2cel2.js";
import { kf2S2cel2nBumpanCac2sex } from "../../../p6kpu/cac2sex/s2cel2-tok.js";
import { kf2S2sabo, kf2HafeRaqa, kf2SakxoWeh2, kf2Xa3eSakxo } from "../sakxo-xa3e.js";
import { type Cel2Raqa } from "../raqa.js";
import { kf2Sost2cel2saiQoxaKefou } from "../hasost2cel2sai.js";
import { vepaqLam2vSlafQoxa } from "./slaf.js";
import { CAK2P2KUFU3OHENI } from "../../../../kanta/tahaq/scena/cak2p2.js";

const cel2K2fe = 0o300;

interface Lam2vPukek {
  sost2cel2saiVecax2l: THREE.BufferGeometry;
  sost2cel2saiPukek: THREE.MeshStandardMaterial;
  hasozaHavecax2lani: { soq: THREE.BufferGeometry; slafCecax2l: THREE.BufferGeometry };
  maltsiikeHavecax2lani: { soq: THREE.BufferGeometry; slafCecax2l: THREE.BufferGeometry };
  hasozaPukek: THREE.MeshStandardMaterial;
  slafPukek: THREE.MeshStandardMaterial;
  tok2qCecax2l: THREE.BufferGeometry;
}
let lam2vPukek: Lam2vPukek | null = null;
function kf2Lam2vPukek(): Lam2vPukek {
  if ( lam2vPukek ) return lam2vPukek;
  const s2cel2Cac2sex = kf2SlafCac2sex();
  const s2cel2K2w2kBacac2sex = kf2S2cel2nBumpanCac2sex();
  const sost2cel2saiVecax2l = kf2Sost2cel2saiQoxaKefou(0o1/0o4, 0o1/0o40, 0o3/0o10, 0o14);
  const sost2cel2saiPukek = new THREE.MeshStandardMaterial({ map: s2cel2Cac2sex, bumpMap: s2cel2K2w2kBacac2sex, bumpScale: 0o1/0o20, roughness: 0o55/0o100 });
  const hasozaHavecax2lani = CAK2P2KUFU3OHENI
    ? vepaqLam2vSlafQoxa(0o1, 0o1, 0o3, 0o5)
    : vepaqLam2vSlafQoxa();
  const maltsiikeHavecax2lani = CAK2P2KUFU3OHENI
    ? vepaqLam2vSlafQoxa(0o1, 0o0, 0o3, 0o3)
    : vepaqLam2vSlafQoxa(0o1, 0o1, 0o3, 0o5);
  const hasozaPukek = new THREE.MeshStandardMaterial({
    color: 0x887858, roughness: 0o1, vertexColors: true,
  });
  const slafPukek = new THREE.MeshStandardMaterial({
    map: kf2Lam2vnSlafCac2sex(), color: 0xffffff, roughness: 0o35/0o40,
    alphaTest: 0o45/0o100, vertexColors: true, side: THREE.DoubleSide,
  });
  const tok2qCecax2l = new THREE.CylinderGeometry(0o3/0o4, 0o1, 0o1, 0o6, 0o1, true);
  lam2vPukek = { sost2cel2saiVecax2l, sost2cel2saiPukek, hasozaHavecax2lani,
    maltsiikeHavecax2lani, hasozaPukek, slafPukek, tok2qCecax2l };
  return lam2vPukek;
}

interface Cel2Sukf2qaniraqasai {
  hasost2cel2sai: THREE.Matrix4[]; hasost2cel2saiHaweh2: THREE.Color[];
  hasoza: THREE.Matrix4[]; hasozaHaweh2: THREE.Color[];
  hatSlaf: THREE.Matrix4[]; hatSlafHaweh2: THREE.Color[];
  hatok2q: THREE.Matrix4[];
}

export function vepaqQacel2(qena: THREE.Scene,
  hatCel2: Cel2Raqa[]
): THREE.InstancedMesh {
  const sakxoCasacakai = kf2Xa3eSakxo(0o227333);
  const { sost2cel2saiVecax2l, sost2cel2saiPukek, hasozaHavecax2lani,
    maltsiikeHavecax2lani, hasozaPukek, slafPukek, tok2qCecax2l } = kf2Lam2vPukek();
  const hasost2cel2sai = new THREE.InstancedMesh(sost2cel2saiVecax2l, sost2cel2saiPukek, hatCel2.length);
  if ( hatCel2.length === 0o0 ) return hasost2cel2sai;

  const raqaQoxa = new THREE.Matrix4();
  const weh2 = new THREE.Color();

  const weh2Cax2loSlaf = [ 0xf0f8e8, 0xe8f0d8, 0xe0e8d0, 0xe8f0e0 ];

  const weh2Cax2loSoq = [ 0xf0f8e8, 0xe8f0e0, 0xe0e8d8, 0xf8f8f0 ];

  const hasukf2qaniraqasai = new Map<string, Cel2Sukf2qaniraqasai>();
  const sukf2qaniraqasaiRaqa = ( raq: number, kaq: number ): Cel2Sukf2qaniraqasai => {
    const ca3aq = Math.floor(raq / cel2K2fe) + "," + Math.floor(kaq / cel2K2fe);
    let sukf2qaniraqasai = hasukf2qaniraqasai.get(ca3aq);
    if ( !sukf2qaniraqasai ) {
      sukf2qaniraqasai = { hasost2cel2sai: [], hasost2cel2saiHaweh2: [], hasoza: [], hasozaHaweh2: [],
        hatSlaf: [], hatSlafHaweh2: [], hatok2q: [] };
      hasukf2qaniraqasai.set(ca3aq, sukf2qaniraqasai);
    }
    return sukf2qaniraqasai;
  };

  hatCel2.forEach(( cel2 ) => {
    const l6da = 0o64/0o10 + cel2.p6zukani * 0o44/0o10;
    const tafkaqS2sabo = kf2S2sabo(sakxoCasacakai, 0o2/0o20, sakxoCasacakai() * Math.PI * 0o2);
    const kozui = new THREE.Vector3(cel2.raq, cel2.l6da, cel2.kaq);
    const hafeRaqa = kf2HafeRaqa(kozui, tafkaqS2sabo);
    const sukf2qaniraqasai = sukf2qaniraqasaiRaqa(cel2.raq, cel2.kaq);

    const sost2cel2saiL6da = l6da * 0o3/0o4;
    raqaQoxa.compose(hafeRaqa(new THREE.Vector3(0o0, sost2cel2saiL6da / 0o2, 0o0)), tafkaqS2sabo, new THREE.Vector3(0o1, sost2cel2saiL6da, 0o1));
    sukf2qaniraqasai.hasost2cel2sai.push(raqaQoxa.clone());

    const tsije = 0o17/0o20 + sakxoCasacakai() * 0o1/0o20;
    weh2.setRGB(
      tsije * ( 0o77/0o100 + sakxoCasacakai() * 0o1/0o40 ),
      tsije,
      tsije * ( 0o17/0o20 + sakxoCasacakai() * 0o1/0o20 ));
    sukf2qaniraqasai.hasost2cel2saiHaweh2.push(weh2.clone());

    const sozaKa5ik = 0o7/0o4 * cel2.p6zukani + 0o3/0o4;
    const slafP6zukani = sozaKa5ik * ( CAK2P2KUFU3OHENI ? 0o5/0o10 : 0o1/0o2 );
    const neq2qTok2q = ( tok2q: THREE.QuadraticBezierCurve3, ka5ik: number ): void => {
      for ( let tom6K2fe = 0o0; tom6K2fe < 0o4; tom6K2fe++ ) {
        const tok2qXaqadi = tok2q.getPoint(tom6K2fe / 0o4);
        const tok2qTlakakani = tok2q.getPoint(( tom6K2fe + 0o1 ) / 0o4);
        const c2w2q = tok2qTlakakani.clone().sub(tok2qXaqadi);
        const tok2qTafkaqS2sabo = new THREE.Quaternion().setFromUnitVectors(
          new THREE.Vector3(0o0, 0o1, 0o0), c2w2q.clone().normalize());
        const tok2qKa5ik = ka5ik * Math.pow(0o3/0o4, tom6K2fe);
        raqaQoxa.compose(hafeRaqa(tok2qXaqadi.add(tok2qTlakakani).multiplyScalar(0o1/0o2)), tafkaqS2sabo.clone().multiply(tok2qTafkaqS2sabo),
          new THREE.Vector3(tok2qKa5ik, c2w2q.length(), tok2qKa5ik));
        sukf2qaniraqasai.hatok2q.push(raqaQoxa.clone());
      }
    };
    const neq2qSlaf = ( weh2Kek: THREE.Vector3, tafkaq: number, p6zukani: number,
      s2sabo: number, slafWeh2: THREE.Color, tok2qWeh2: THREE.Color ): void => {
      const slafTafkaqS2sabo = tafkaqS2sabo.clone().multiply(new THREE.Quaternion().setFromEuler(
        new THREE.Euler(0o0, -tafkaq, s2sabo, "YXZ")));
      raqaQoxa.compose(hafeRaqa(weh2Kek), slafTafkaqS2sabo, new THREE.Vector3(p6zukani, p6zukani, p6zukani));
      sukf2qaniraqasai.hasoza.push(raqaQoxa.clone());
      sukf2qaniraqasai.hasozaHaweh2.push(tok2qWeh2.clone());
      sukf2qaniraqasai.hatSlaf.push(raqaQoxa.clone());
      sukf2qaniraqasai.hatSlafHaweh2.push(slafWeh2.clone());
    };
    const pabokTafkaq = Math.PI * ( 0o3 - Math.sqrt(0o5) );
    const cel2Vem2 = CAK2P2KUFU3OHENI ? 0o14 : 0o30;
    for ( let tom6K2fe = 0o0; tom6K2fe < cel2Vem2; tom6K2fe++ ) {
      const vem2 = tom6K2fe / ( cel2Vem2 - 0o1 );
      const tafkaq = tom6K2fe * pabokTafkaq + ( sakxoCasacakai() - 0o1/0o2 ) / 0o4;
      const l6daTanek = l6da * ( 0o7/0o20 + vem2 * 0o3/0o10
        + ( sakxoCasacakai() - 0o1/0o2 ) / 0o100 );
      const sefini = ( 0o7/0o20 + Math.sin(vem2 * Math.PI) * 0o5/0o10 )
        * ( 0o1 - Math.pow(vem2, 0o4) * 0o5/0o10 );
      const ka5ikTanek = sozaKa5ik * sefini * ( 0o1/0o2 + sakxoCasacakai() / 0o10 );
      const p6zukaniTanek = slafP6zukani * ( 0o11/0o10 + sakxoCasacakai() / 0o4 )
        * ( 0o3/0o4 + Math.sin(vem2 * Math.PI) / 0o4 )
        * ( 0o1 - vem2 / 0o10 );
      const tok2qXaqadi = new THREE.Vector3(0o0, l6daTanek - l6da * 0o3/0o40, 0o0);
      const tok2qTlakakani = new THREE.Vector3(Math.cos(tafkaq) * ka5ikTanek, l6daTanek, Math.sin(tafkaq) * ka5ikTanek);
      const tok2q = new THREE.QuadraticBezierCurve3(tok2qXaqadi,
        tok2qXaqadi.clone().lerp(tok2qTlakakani, 0o1/0o2).add(new THREE.Vector3(0o0, l6da / 0o20, 0o0)), tok2qTlakakani);
      neq2qTok2q(tok2q, ( 0o1/0o20 + cel2.p6zukani / 0o100 ) * ( 0o1 - vem2 * 0o3/0o4 ));
      const slafWeh2 = kf2SakxoWeh2(sakxoCasacakai, weh2, weh2Cax2loSlaf).clone();
      const tok2qWeh2 = kf2SakxoWeh2(sakxoCasacakai, weh2, weh2Cax2loSoq).clone();
      for ( let tom6K2feP2sadi = 0o0; tom6K2feP2sadi < 0o3; tom6K2feP2sadi++ ) {
        const p6zukani = 0o3/0o20 + tom6K2feP2sadi / 0o4;
        const kcakca = tom6K2feP2sadi % 0o2 === 0o0 ? 0o1 : -0o1;
        neq2qSlaf(tok2q.getPoint(p6zukani), tafkaq + kcakca * 0o3/0o10,
          p6zukaniTanek * ( 0o3/0o4 + tom6K2feP2sadi / 0o20 ), -0o1/0o4 - tom6K2feP2sadi / 0o10,
          slafWeh2, tok2qWeh2);
      }
      for ( const kcakca of [ -0o1, 0o1 ] ) {
        const skeqTafkaq = tafkaq + kcakca * 0o3/0o10;
        const saxeni = tok2q.getPoint(0o3/0o4);
        const tlakakani = tok2qTlakakani.clone().add(new THREE.Vector3(
          Math.cos(skeqTafkaq) * ka5ikTanek / 0o10, -l6da / 0o100,
          Math.sin(skeqTafkaq) * ka5ikTanek / 0o10));
        neq2qTok2q(new THREE.QuadraticBezierCurve3(saxeni,
          saxeni.clone().lerp(tlakakani, 0o1/0o2).add(new THREE.Vector3(0o0, l6da / 0o200, 0o0)), tlakakani),
          ( 0o1/0o20 + cel2.p6zukani / 0o100 ) * ( 0o1 - vem2 * 0o3/0o4 ) * 0o3/0o10);
        neq2qSlaf(tlakakani, skeqTafkaq, p6zukaniTanek, -0o3/0o4,
          slafWeh2, tok2qWeh2);
      }
    }
    const sozaWeh2 = kf2SakxoWeh2(sakxoCasacakai, weh2, weh2Cax2loSlaf).clone();
    const sozaTok2qWeh2 = kf2SakxoWeh2(sakxoCasacakai, weh2, weh2Cax2loSoq).clone();
    for ( let tom6K2fe = 0o0; tom6K2fe < 0o6; tom6K2fe++ ) {
      const cepu = tom6K2fe % 0o2 === 0o0;
      neq2qSlaf(new THREE.Vector3(0o0,
        sost2cel2saiL6da - l6da * ( cepu ? 0o1/0o40 : 0o1/0o20 ), 0o0),
        tom6K2fe * pabokTafkaq, slafP6zukani * 0o1/0o2,
        cepu ? Math.PI / 0o3 : 0o1/0o4,
        sozaWeh2, sozaTok2qWeh2);
    }
  });

  let xaqadiSost2cel2sai: THREE.InstancedMesh | null = null;
  const hatSost2cel2sai: THREE.InstancedMesh[] = [];
  for ( const sukf2qaniraqasai of hasukf2qaniraqasai.values() ) {
    const hasoza = new THREE.InstancedMesh(hasozaHavecax2lani.soq, hasozaPukek, sukf2qaniraqasai.hasoza.length);
    const hatSlaf = new THREE.InstancedMesh(hasozaHavecax2lani.slafCecax2l, slafPukek, sukf2qaniraqasai.hatSlaf.length);
    for ( let tom6K2fe = 0o0; tom6K2fe < sukf2qaniraqasai.hasoza.length; tom6K2fe++ ) {
      hasoza.setMatrixAt(tom6K2fe, sukf2qaniraqasai.hasoza[tom6K2fe]);
      hasoza.setColorAt(tom6K2fe, sukf2qaniraqasai.hasozaHaweh2[tom6K2fe]);
      hatSlaf.setMatrixAt(tom6K2fe, sukf2qaniraqasai.hatSlaf[tom6K2fe]);
      hatSlaf.setColorAt(tom6K2fe, sukf2qaniraqasai.hatSlafHaweh2[tom6K2fe]);
    }
    const hak2paHasost2cel2sai = new THREE.InstancedMesh(sost2cel2saiVecax2l, sost2cel2saiPukek, sukf2qaniraqasai.hasost2cel2sai.length);
    for ( let tom6K2fe = 0o0; tom6K2fe < sukf2qaniraqasai.hasost2cel2sai.length; tom6K2fe++ ) {
      hak2paHasost2cel2sai.setMatrixAt(tom6K2fe, sukf2qaniraqasai.hasost2cel2sai[tom6K2fe]);
      hak2paHasost2cel2sai.setColorAt(tom6K2fe, sukf2qaniraqasai.hasost2cel2saiHaweh2[tom6K2fe]);
    }
    const hatok2q = new THREE.InstancedMesh(tok2qCecax2l, sost2cel2saiPukek, sukf2qaniraqasai.hatok2q.length);
    for ( let tom6K2fe = 0o0; tom6K2fe < sukf2qaniraqasai.hatok2q.length; tom6K2fe++ ) hatok2q.setMatrixAt(tom6K2fe, sukf2qaniraqasai.hatok2q[tom6K2fe]);

    hak2paHasost2cel2sai.instanceMatrix.needsUpdate = true;
    hasoza.instanceMatrix.needsUpdate = true;
    hatSlaf.instanceMatrix.needsUpdate = true;
    hatok2q.instanceMatrix.needsUpdate = true;
    if ( hak2paHasost2cel2sai.instanceColor ) hak2paHasost2cel2sai.instanceColor.needsUpdate = true;
    if ( hasoza.instanceColor ) hasoza.instanceColor.needsUpdate = true;
    if ( hatSlaf.instanceColor ) hatSlaf.instanceColor.needsUpdate = true;

    hak2paHasost2cel2sai.name = "lam2vSost2cel2sai";
    hasoza.name = "lam2vHasoza";
    hasoza.userData.kobesaiVecax2l = maltsiikeHavecax2lani.soq;
    hasoza.userData.kobeCelo = 0o40;
    hatSlaf.name = "lam2vSlaf";
    hatSlaf.userData.kobesaiVecax2l = maltsiikeHavecax2lani.slafCecax2l;
    hatSlaf.userData.kobeCelo = 0o40;
    hatok2q.name = "lam2vTok2q";
    hak2paHasost2cel2sai.castShadow = hasoza.castShadow = hatok2q.castShadow = true;
    hatSlaf.castShadow = true;
    qena.add(hak2paHasost2cel2sai, hasoza, hatSlaf, hatok2q);
    hatSost2cel2sai.push(hak2paHasost2cel2sai);
    if ( !xaqadiSost2cel2sai ) xaqadiSost2cel2sai = hak2paHasost2cel2sai;
  }

  const hasukf2qaniSost2cel2sai = xaqadiSost2cel2sai ?? hasost2cel2sai;
  hasukf2qaniSost2cel2sai.userData.hatSost2cel2sai = hatSost2cel2sai;
  return hasukf2qaniSost2cel2sai;
}
