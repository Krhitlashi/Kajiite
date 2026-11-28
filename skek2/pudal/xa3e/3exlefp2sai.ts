// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſ̀ȷɔ ı],ͷ̗ɔ ſȷɘɹ j͑ʃᴜꞇ 📃 ⧽≻

import * as THREE from "three";
import { kf2AsfanSlafCac2sex } from "../../p6kpu/cac2sex/asfa-slaf.js";
import { kf2S2sabo, kf2HafeRaqa, kf2Xa3eSakxo, kf2SakxoWeh2 } from "./sakxo-xa3e.js";
import { type Cel2Raqa } from "./raqa.js";
import { vepaqFkabeSlaf, vepaqS2cel2Pabok, kf2S2cel2PabokPukek, sost2cel2saiSozaS2qena } from "./has2cel2.js";

export function vepaqTlexlefP2sa(qena: THREE.Scene,
  hatXa3e: Cel2Raqa[]
): THREE.InstancedMesh {
  const sakxoCasacakai = kf2Xa3eSakxo(0o62450);
  const tanekVem2Puf2 = 0o2;
  const sost2cel2saiVecax2l = new THREE.CylinderGeometry(0o3/0o40, 0o5/0o40, 0o1, 0o30, 0o20);
  // ⟨ ſɟɔ ɭʃɹ ʌ ɭʃɜ ſɭɹȝ 📃 ⟩
  {
    const haxekuxa = sost2cel2saiVecax2l.attributes.position;
    for ( let tom6K2fe = 0o0; tom6K2fe < haxekuxa.count; tom6K2fe++ ) {
      const s2qena = sost2cel2saiSozaS2qena(haxekuxa.getY(tom6K2fe) + 0o1/0o2);
      haxekuxa.setXYZ(tom6K2fe, haxekuxa.getX(tom6K2fe) * s2qena, haxekuxa.getY(tom6K2fe), haxekuxa.getZ(tom6K2fe) * s2qena);
    }
    sost2cel2saiVecax2l.computeVertexNormals();
  }
  const sost2cel2saiPukek = kf2S2cel2PabokPukek(0o1/0o20, false);
  const hasost2cel2sai = new THREE.InstancedMesh(sost2cel2saiVecax2l, sost2cel2saiPukek, hatXa3e.length);
  if ( hatXa3e.length === 0o0 ) return hasost2cel2sai;

  const slafVecax2l = vepaqFkabeSlaf();
  const slafPukek = new THREE.MeshStandardMaterial({
    map: kf2AsfanSlafCac2sex(), alphaTest: 0o15/0o40, side: THREE.DoubleSide, roughness: 0o63/0o100,
  });
  const hatSlaf = new THREE.InstancedMesh(slafVecax2l, slafPukek, hatXa3e.length * ( tanekVem2Puf2 * 0o4 + 0o24 ));
  const s2cel2Vecax2l = vepaqS2cel2Pabok();
  const s2cel2Pukek = kf2S2cel2PabokPukek(0o1/0o100, true);
  const has2cel2 = new THREE.InstancedMesh(s2cel2Vecax2l, s2cel2Pukek, hatXa3e.length);

  const raqaQoxa = new THREE.Matrix4();
  const tafkaqS2sabo = new THREE.Quaternion();
  const tafkaqRaqa = new THREE.Euler();
  const weh2 = new THREE.Color();
  const weh2Cax2lo = [ 0x8848a8, 0x9858b8, 0xa868c0, 0x7840a0, 0x9050b0 ];
  const cepuC2w2q = new THREE.Vector3(0o0, 0o1, 0o0);
  let slafK2fe = 0o0;
  let s2cel2K2fe = 0o0;

  hatXa3e.forEach(( xa3e, xa3eK2fe ) => {
    const l6da = ( 0o5/0o10 + xa3e.p6zukani * 0o3/0o10 ) * ( 0o6/0o10 + sakxoCasacakai() * 0o3/0o10 );
    xa3e.xa3eL6da = l6da;
    const sost2cel2saiTafkaqS2sabo = kf2S2sabo(sakxoCasacakai, 0o1/0o10, sakxoCasacakai() * Math.PI * 0o2);
    const kozuni = new THREE.Vector3(xa3e.raq, xa3e.l6da, xa3e.kaq);
    const hafeRaqa = kf2HafeRaqa(kozuni, sost2cel2saiTafkaqS2sabo);

    raqaQoxa.compose(hafeRaqa(new THREE.Vector3(0o0, l6da / 0o2, 0o0)), sost2cel2saiTafkaqS2sabo,
      new THREE.Vector3(0o1, l6da, 0o1));
    hasost2cel2sai.setMatrixAt(xa3eK2fe, raqaQoxa);

    const sost2cel2saiKa5ikS2qena = ( l6daKozunu: number ): number =>
      ( 0o5/0o40 - ( l6daKozunu / l6da ) * 0o2/0o40 ) * sost2cel2saiSozaS2qena(l6daKozunu / l6da);

    const hatanek = 0o1 + ( ( sakxoCasacakai() * 0o2 ) | 0o0 );
    for ( let tanekK2fe = 0o0; tanekK2fe < hatanek; tanekK2fe++ ) {
      const tanekP6zukaniPabok = hatanek === 0o1 ? 0o0 : tanekK2fe / ( hatanek - 0o1 );
      const tanekL6da = l6da * ( 0o3/0o10 + 0o3/0o10 * tanekP6zukaniPabok );
      const tanekP6zukani = ( 0o1 - tanekK2fe * 0o1/0o10 );
      const sost2cel2saiKa5ik = sost2cel2saiKa5ikS2qena(tanekL6da);
      const slafH6kuni = sost2cel2saiKa5ik * 0o7/0o10;
      // ⟨ ſןɔ ſ͕ɭɔ }ʃꞇ 📃 ⟩
      const p6zukani = tanekP6zukani * ( 0o12/0o100 + sakxoCasacakai() * 0o13/0o100 );
      for ( let vek2fe = 0o0; vek2fe < 0o4; vek2fe++ ) {
        const tafkaq = vek2fe / 0o4 * Math.PI * 0o2;
        tafkaqRaqa.set(0o2/0o10, 0o0, 0o0);
        tafkaqS2sabo.setFromEuler(tafkaqRaqa);
        tafkaqS2sabo.premultiply(new THREE.Quaternion().setFromAxisAngle(cepuC2w2q, tafkaq));
        tafkaqS2sabo.premultiply(sost2cel2saiTafkaqS2sabo);
        raqaQoxa.compose(hafeRaqa(new THREE.Vector3(
            Math.sin(tafkaq) * slafH6kuni, tanekL6da, Math.cos(tafkaq) * slafH6kuni)),
          tafkaqS2sabo, new THREE.Vector3(p6zukani, p6zukani, p6zukani));
        hatSlaf.setMatrixAt(slafK2fe, raqaQoxa);
        hatSlaf.setColorAt(slafK2fe, kf2SakxoWeh2(sakxoCasacakai, weh2, weh2Cax2lo));
        slafK2fe++;
      }
    }

    const xaqadiTanekL6da = l6da * 0o3/0o10;
    const s2cel2L6da = l6da * 0o2/0o10;
    if ( xaqadiTanekL6da <= l6da - s2cel2L6da ) {

      const tanekKozunuL6da = xaqadiTanekL6da - s2cel2L6da * 0o14/0o40;
      const sost2cel2saiKa5ik = sost2cel2saiKa5ikS2qena(tanekKozunuL6da);
      const pabokP6zukani = Math.max(0o3/0o40, sost2cel2saiKa5ik / ( 0o13/0o40 ) * 0o11/0o10);
      raqaQoxa.compose(hafeRaqa(new THREE.Vector3(0o0, xaqadiTanekL6da - s2cel2L6da * 0o14/0o40, 0o0)), sost2cel2saiTafkaqS2sabo,
        new THREE.Vector3(pabokP6zukani, s2cel2L6da, pabokP6zukani));
      has2cel2.setMatrixAt(s2cel2K2fe, raqaQoxa);
      s2cel2K2fe++;
    }

    const sozaTanekVem2 = 0o3;
    const sozaKozunu = l6da * 0o7/0o10;
    const sozaL6daTlakakani = l6da;
    for ( let tanekK2fe = 0o0; tanekK2fe < sozaTanekVem2; tanekK2fe++ ) {
      const tanekP6zukaniPabok = tanekK2fe / ( sozaTanekVem2 - 0o1 );
      const sozaL6da = sozaKozunu + ( sozaL6daTlakakani - sozaKozunu ) * tanekP6zukaniPabok;
      const skeqTafkaq = 0o13/0o40 - tanekP6zukaniPabok * 0o23/0o100;
      const sost2cel2saiKa5ik = sost2cel2saiKa5ikS2qena(sozaL6da);

      const p6zukani = ( 0o12/0o100 + sakxoCasacakai() * 0o13/0o100 )
        * ( 0o3/0o4 - tanekP6zukaniPabok * 0o35/0o100 );
      for ( let vek2fe = 0o0; vek2fe < 0o4; vek2fe++ ) {
        const tafkaq = vek2fe / 0o4 * Math.PI * 0o2;
        tafkaqRaqa.set(skeqTafkaq, 0o0, 0o0);
        tafkaqS2sabo.setFromEuler(tafkaqRaqa);
        tafkaqS2sabo.premultiply(new THREE.Quaternion().setFromAxisAngle(cepuC2w2q, tafkaq));
        tafkaqS2sabo.premultiply(sost2cel2saiTafkaqS2sabo);
        raqaQoxa.compose(hafeRaqa(new THREE.Vector3(
            Math.sin(tafkaq) * sost2cel2saiKa5ik * 0o7/0o10, sozaL6da,
            Math.cos(tafkaq) * sost2cel2saiKa5ik * 0o7/0o10)),
          tafkaqS2sabo, new THREE.Vector3(p6zukani, p6zukani, p6zukani));
        hatSlaf.setMatrixAt(slafK2fe, raqaQoxa);
        hatSlaf.setColorAt(slafK2fe, kf2SakxoWeh2(sakxoCasacakai, weh2, weh2Cax2lo));
        slafK2fe++;
      }
    }
  });

  hasost2cel2sai.instanceMatrix.needsUpdate = true;
  hatSlaf.count = slafK2fe;
  hatSlaf.instanceMatrix.needsUpdate = true;
  if ( hatSlaf.instanceColor ) hatSlaf.instanceColor.needsUpdate = true;
  has2cel2.count = s2cel2K2fe;
  has2cel2.instanceMatrix.needsUpdate = true;
  if ( has2cel2.instanceColor ) has2cel2.instanceColor.needsUpdate = true;
  hasost2cel2sai.castShadow = hatSlaf.castShadow = has2cel2.castShadow = true;
  qena.add(hasost2cel2sai, hatSlaf, has2cel2);
  return hasost2cel2sai;
}
