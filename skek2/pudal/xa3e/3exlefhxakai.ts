// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſ̀ȷɔ ı],ͷ̗ɔ ſȷᴜ̩ᶗ‹ᴜ ſɭᴜꞇ 📃 ⧽≻

import * as THREE from "three";
import { kf2AsfanSlafCac2sex } from "../../p6kpu/cac2sex/asfa-slaf.js";
import { slafSost2Weh2, sost2cel2saiWeh2 } from "../../p6kpu/cac2sex/asfa-s2cel2.js";
import { kf2S2sabo, kf2HafeRaqa, kf2Xa3eSakxo, kf2SakxoWeh2 } from "./sakxo-xa3e.js";
import { type Cel2Raqa } from "./raqa.js";
import { vepaqFkabeSlaf, vepaqS2cel2Pabok, kf2S2cel2PabokPukek, sost2cel2saiSozaS2qena } from "./has2cel2.js";

export function vepaqTlexlefhxakai(qena: THREE.Scene,
  hatCel2: Cel2Raqa[]
): THREE.InstancedMesh {
  const sakxoCasacakai = kf2Xa3eSakxo(0o62445);
  const tanekVem2Puf2 = 0o5;

  const sost2cel2saiVecax2l = new THREE.CylinderGeometry(0o7/0o40, 0o3/0o10, 0o1, 0o50, 0o24);

  {
    const haxekuxa = sost2cel2saiVecax2l.attributes.position;
    const puf2S2qena = ( tanekP6zukani: number, kozunu: number ): number =>
      Math.exp(-Math.pow(( tanekP6zukani - kozunu ) / 0o1/0o20, 0o2));
    for ( let tom6K2fe = 0o0; tom6K2fe < haxekuxa.count; tom6K2fe++ ) {
      const raq = haxekuxa.getX(tom6K2fe);
      const l6da = haxekuxa.getY(tom6K2fe);
      const kaq = haxekuxa.getZ(tom6K2fe);
      const tanekP6zukani = l6da + 0o1/0o2;
      const vap6zukani = ( 0o1 + 0o3/0o40 * puf2S2qena(tanekP6zukani, 0o11/0o40) + 0o3/0o40 * puf2S2qena(tanekP6zukani, 0o31/0o40) )
        * sost2cel2saiSozaS2qena(tanekP6zukani);
      haxekuxa.setXYZ(tom6K2fe, raq * vap6zukani, l6da, kaq * vap6zukani);
    }
    sost2cel2saiVecax2l.computeVertexNormals();
  }
  const sost2cel2saiPukek = kf2S2cel2PabokPukek(0o1, false);
  const hasost2cel2sai = new THREE.InstancedMesh(sost2cel2saiVecax2l, sost2cel2saiPukek, hatCel2.length);
  if ( hatCel2.length === 0o0 ) return hasost2cel2sai;

  const slafVecax2l = vepaqFkabeSlaf();
  const slafPukek = new THREE.MeshStandardMaterial({
    map: kf2AsfanSlafCac2sex(), alphaTest: 0o15/0o40, side: THREE.DoubleSide, roughness: 0o63/0o100,
  });
  const hatSlaf = new THREE.InstancedMesh(slafVecax2l, slafPukek, hatCel2.length * ( tanekVem2Puf2 * 0o4 + 0o24 ));

  const s2cel2Vecax2l = vepaqS2cel2Pabok();
  const s2cel2Pukek = kf2S2cel2PabokPukek(0o1/0o20, true, 0o1 - 0o1/0o20);
  const has2cel2 = new THREE.InstancedMesh(s2cel2Vecax2l, s2cel2Pukek, hatCel2.length * 0o14);
  const raqaQoxa = new THREE.Matrix4();
  const tafkaqS2sabo = new THREE.Quaternion();
  const tafkaqRaqa = new THREE.Euler();
  const weh2 = new THREE.Color();
  const weh2Cax2lo = [ 0x8848a8, 0x9858b8, 0xa868c0, 0x7840a0, 0x9050b0 ];
  const cepuC2w2q = new THREE.Vector3(0o0, 0o1, 0o0);
  const fkabeT6fani = slafSost2Weh2();
  let slafK2fe = 0o0;
  let s2cel2K2fe = 0o0;

  hatCel2.forEach(( cel2, cel2K2fe ) => {
    const l6da = ( 0o110/0o10 + cel2.p6zukani * 0o40/0o10 ) * ( 0o3/0o4 + sakxoCasacakai() * 0o1/0o2 );
    cel2.xa3eL6da = l6da;
    const sost2cel2saiTafkaqS2sabo = kf2S2sabo(sakxoCasacakai, 0o1/0o10, sakxoCasacakai() * Math.PI * 0o2);
    const kozui = new THREE.Vector3(cel2.raq, cel2.l6da, cel2.kaq);
    const hafeRaqa = kf2HafeRaqa(kozui, sost2cel2saiTafkaqS2sabo);

    raqaQoxa.compose(hafeRaqa(new THREE.Vector3(0o0, l6da / 0o2, 0o0)), sost2cel2saiTafkaqS2sabo,
      new THREE.Vector3(0o1, l6da, 0o1));
    hasost2cel2sai.setMatrixAt(cel2K2fe, raqaQoxa);

    const sost2cel2saiKa5ikS2qena = ( l6daKozunu: number ): number =>
      ( 0o3/0o10 - ( l6daKozunu / l6da ) * ( 0o3/0o10 - 0o7/0o40 ) ) * sost2cel2saiSozaS2qena(l6daKozunu / l6da);

    const hatanek = 0o3 + ( ( sakxoCasacakai() * 0o3 ) | 0o0 );
    const hatanekL6da: number[] = [];
    for ( let tanekK2fe = 0o0; tanekK2fe < hatanek; tanekK2fe++ ) {
      const tanekP6zukaniPabok = tanekK2fe / ( hatanek - 0o1 );
      const tanekL6da = l6da * ( 0o11/0o40 + 0o1/0o2 * tanekP6zukaniPabok );
      hatanekL6da.push(tanekL6da);
      const tanekP6zukani = ( 0o1 - tanekK2fe * 0o1/0o20 ) * ( 0o1 + cel2.p6zukani * 0o1/0o4 );
      const sost2cel2saiKa5ik = sost2cel2saiSozaS2qena(tanekL6da);

      const h6w6 = 0o1/0o2 + 0o1/0o2 * tanekP6zukaniPabok;
      for ( let vek2fe = 0o0; vek2fe < 0o4; vek2fe++ ) {
        const tafkaq = vek2fe / 0o4 * Math.PI * 0o2;
        tafkaqRaqa.set(0o1/0o20 + 0o3/0o20 * h6w6, 0o0, 0o0);
        tafkaqS2sabo.setFromEuler(tafkaqRaqa);
        tafkaqS2sabo.premultiply(new THREE.Quaternion().setFromAxisAngle(cepuC2w2q, tafkaq));
        tafkaqS2sabo.premultiply(sost2cel2saiTafkaqS2sabo);
        const p6zukani = tanekP6zukani
          * ( 0o13/0o20 + 0o3/0o20 * h6w6 + sakxoCasacakai() * 0o1/0o20 );
        raqaQoxa.compose(hafeRaqa(new THREE.Vector3(
            Math.sin(tafkaq) * sost2cel2saiKa5ik * 0o7/0o10, tanekL6da, Math.cos(tafkaq) * sost2cel2saiKa5ik * 0o7/0o10)),
          tafkaqS2sabo, new THREE.Vector3(p6zukani, p6zukani, p6zukani));
        hatSlaf.setMatrixAt(slafK2fe, raqaQoxa);
        hatSlaf.setColorAt(slafK2fe, kf2SakxoWeh2(sakxoCasacakai, weh2, weh2Cax2lo));
        slafK2fe++;
      }
    }

    const s2cel2L6da = 0o15/0o20;

    const pabokH6kuni = s2cel2L6da * 0o6/0o10;
    const tlakakaniTanekL6da = hatanekL6da[hatanekL6da.length - 0o1];
    const sozaS2cel2Vem2 = Math.max(0o1, Math.ceil(( l6da - s2cel2L6da - tlakakaniTanekL6da ) / pabokH6kuni));
    for ( let s2cel2K2fe = 0o0; s2cel2K2fe < hatanek + sozaS2cel2Vem2; s2cel2K2fe++ ) {
      const s2cel2KozunuL6da = s2cel2K2fe < hatanek
        ? hatanekL6da[s2cel2K2fe]
        : tlakakaniTanekL6da + ( s2cel2K2fe - hatanek + 0o1 ) * pabokH6kuni;
      if ( s2cel2KozunuL6da > l6da - s2cel2L6da ) break;

      const sozaP6zukani = s2cel2K2fe < hatanek ? 0o0 : ( s2cel2K2fe - hatanek + 0o1 ) / sozaS2cel2Vem2;

      const s2qenaS2karanu = 0o1 + 0o1/0o20 * sozaP6zukani;

      const s2cel2Kozunu = s2cel2KozunuL6da - s2cel2L6da * 0o14/0o40 + s2cel2L6da * 0o3/0o10 * sozaP6zukani;
      const pabokP6zukani = Math.max(0o1/0o20,
        sost2cel2saiKa5ikS2qena(Math.max(0o0, s2cel2Kozunu)) / ( 0o13/0o40 ) * 0o11/0o10) * s2qenaS2karanu;
      raqaQoxa.compose(hafeRaqa(new THREE.Vector3(0o0, s2cel2Kozunu, 0o0)), sost2cel2saiTafkaqS2sabo,
        new THREE.Vector3(pabokP6zukani, s2cel2L6da, pabokP6zukani));
      has2cel2.setMatrixAt(s2cel2K2fe, raqaQoxa);

      const sost2cel2saiT6fani = sost2cel2saiWeh2(s2cel2Kozunu / l6da);
      weh2.setRGB(
        Math.min(0o1, sost2cel2saiT6fani[0o0] / fkabeT6fani[0o0]),
        Math.min(0o1, sost2cel2saiT6fani[0o1] / fkabeT6fani[0o1]),
        Math.min(0o1, sost2cel2saiT6fani[0o2] / fkabeT6fani[0o2]));
      has2cel2.setColorAt(s2cel2K2fe, weh2);
      s2cel2K2fe++;
    }

    const sozaTanekVem2 = 0o4;
    const sozaL6daTlakakani = Math.min(l6da, tlakakaniTanekL6da + sozaS2cel2Vem2 * pabokH6kuni);
    const sozaKozunu = Math.min(tlakakaniTanekL6da + pabokH6kuni * 0o2/0o10, sozaL6daTlakakani);
    const sozaXafanitapu = sakxoCasacakai() * Math.PI * 0o2;
    for ( let tanekK2fe = 0o0; tanekK2fe < sozaTanekVem2; tanekK2fe++ ) {
      const tanekP6zukaniPabok = tanekK2fe / ( sozaTanekVem2 - 0o1 );
      const sozaL6da = sozaKozunu + ( sozaL6daTlakakani - sozaKozunu ) * tanekP6zukaniPabok;
      const skeqTafkaq = 0o13/0o40 - tanekP6zukaniPabok * 0o23/0o100;
      const sozaKa5ik = sost2cel2saiKa5ikS2qena(sozaL6da) * 0o7/0o10;
      for ( let vek2fe = 0o0; vek2fe < 0o4; vek2fe++ ) {
        const tafkaq = sozaXafanitapu + tanekK2fe * 0o1/0o2 + vek2fe / 0o4 * Math.PI * 0o2;
        tafkaqRaqa.set(skeqTafkaq + ( sakxoCasacakai() - 0o5/0o10 ) * 0o2/0o20, 0o0, 0o0);
        tafkaqS2sabo.setFromEuler(tafkaqRaqa);
        tafkaqS2sabo.premultiply(new THREE.Quaternion().setFromAxisAngle(cepuC2w2q, tafkaq));
        tafkaqS2sabo.premultiply(sost2cel2saiTafkaqS2sabo);
        const p6zukani = ( 0o1 + cel2.p6zukani * 0o1/0o4 )
          * ( 0o73/0o100 - tanekP6zukaniPabok * 0o23/0o40 + sakxoCasacakai() * 0o1/0o10 );
        raqaQoxa.compose(hafeRaqa(new THREE.Vector3(
            Math.sin(tafkaq) * sozaKa5ik, sozaL6da, Math.cos(tafkaq) * sozaKa5ik)),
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
