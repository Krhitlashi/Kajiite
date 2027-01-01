// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſ̀ȷɔ ı],ͷ̗ɔ ſȷᴜ̩ᶗ‹ᴜ ſɭᴜꞇ 📃 ⧽≻

import * as THREE from "three";
import { T6FSLAFCEPUVEK2FE } from "../../p6kpu/cac2sex/asfa-s2cel2.js";
import { kf2S2sabo, kf2HafeRaqa, kf2Xa3eSakxo, kf2SakxoWeh2 } from "./sakxo-xa3e.js";
import { type Cel2Raqa } from "./raqa.js";
import { asfaSlafKa5ik, ASFASLAFWEH2, kf2AsfaSlafPukek, kf2Sost2cel2saiTanekPukek, sost2cel2saiKa5ikS2qena,
  vepaqFkabeSlaf, vepaqSost2cel2saiTanek, type Sost2cel2saiKu1o } from "./has2cel2.js";

const HATANEKXAQADI = 0o3, SLAFTANEKXAQADI = 0o7, SLAFTANEKH6KUNI = 0o14;

// ⟨ j͑ʃͷ̗ᴜʞ ꞁȷ̀ᴜꞇ ʌ ɭʃᴜ }ʃɔƽ 📃 ⟩
const HASOST2CEL2SAIKU1O = [ 0o3, 0o4, 0o5 ].map(( hatanek ): Sost2cel2saiKu1o => ({
  tanekVem2: T6FSLAFCEPUVEK2FE, kozuTanek: 0o0,
  slafTanek: Array.from({ length: hatanek }, ( _skek2, tanekK2fe ) => SLAFTANEKXAQADI + tanekK2fe * SLAFTANEKH6KUNI / ( hatanek - 0o1 )),
  kozuKa5ik: 0o3/0o10, sozaKa5ik: 0o1/0o4, zezVem2: 0o3/0o10,
}));

export function vepaqTlexlefhxakai(qena: THREE.Scene,
  hatCel2: Cel2Raqa[]
): THREE.InstancedMesh {
  const sakxoCasacakai = kf2Xa3eSakxo(0o62445);
  const tanekVem2Puf2 = 0o5;

  const sost2cel2saiPukek = kf2Sost2cel2saiTanekPukek();
  const hatSost2cel2sai = HASOST2CEL2SAIKU1O.map(( ku1o ) => {
    const sost2cel2sai = new THREE.InstancedMesh(vepaqSost2cel2saiTanek(ku1o), sost2cel2saiPukek, hatCel2.length);
    sost2cel2sai.count = 0o0;
    sost2cel2sai.castShadow = true;
    sost2cel2sai.userData.ka5ikS2qena = ( l6daP6zukani: number ): number => sost2cel2saiKa5ikS2qena(ku1o, l6daP6zukani);
    return sost2cel2sai;
  });
  hatSost2cel2sai[0o0].userData.hatSost2cel2sai = hatSost2cel2sai;
  if ( hatCel2.length === 0o0 ) return hatSost2cel2sai[0o0];

  const hatSlaf = new THREE.InstancedMesh(vepaqFkabeSlaf(0o15/0o10, undefined, undefined, 0o1, 0o0), kf2AsfaSlafPukek(), hatCel2.length * ( tanekVem2Puf2 * 0o4 + 0o24 ));
  const raqaQoxa = new THREE.Matrix4();
  const tafkaqS2sabo = new THREE.Quaternion();
  const tafkaqRaqa = new THREE.Euler();
  const weh2 = new THREE.Color();
  const cepuC2w2q = new THREE.Vector3(0o0, 0o1, 0o0);
  let slafK2fe = 0o0;

  hatCel2.forEach(( cel2 ) => {
    const l6da = ( 0o110/0o10 + cel2.p6zukani * 0o40/0o10 ) * ( 0o60 + sakxoCasacakai() * 0o40 );
    cel2.xa3eL6da = l6da;
    const sost2cel2saiTafkaqS2sabo = kf2S2sabo(sakxoCasacakai, 0o1/0o10, sakxoCasacakai() * Math.PI * 0o2);
    cel2.cepuC2w2q = new THREE.Vector3(0o0, 0o1, 0o0).applyQuaternion(sost2cel2saiTafkaqS2sabo);
    const kozui = new THREE.Vector3(cel2.raq, cel2.l6da, cel2.kaq);
    const hafeRaqa = kf2HafeRaqa(kozui, sost2cel2saiTafkaqS2sabo);

    raqaQoxa.compose(hafeRaqa(new THREE.Vector3(0o0, l6da / 0o2, 0o0)), sost2cel2saiTafkaqS2sabo,
      new THREE.Vector3(0o100, l6da, 0o100));

    const hatanek = 0o3 + ( ( sakxoCasacakai() * 0o3 ) | 0o0 );
    const ku1o = HASOST2CEL2SAIKU1O[hatanek - HATANEKXAQADI], sost2cel2sai = hatSost2cel2sai[hatanek - HATANEKXAQADI];
    cel2.ka5ikS2qena = ( l6daP6zukani ) => sost2cel2saiKa5ikS2qena(ku1o, l6daP6zukani) * 0o100;
    sost2cel2sai.setMatrixAt(sost2cel2sai.count++, raqaQoxa);
    for ( let tanekK2fe = 0o0; tanekK2fe < hatanek; tanekK2fe++ ) {
      const tanekP6zukaniPabok = tanekK2fe / ( hatanek - 0o1 );
      const slafTanek = ku1o.slafTanek[tanekK2fe] - 0o1/0o2;
      const tanekL6da = l6da * slafTanek / ku1o.tanekVem2;
      const tanekP6zukani = ( 0o1 - tanekK2fe * 0o1/0o20 ) * ( 0o1 + cel2.p6zukani * 0o1/0o4 );
      const sost2cel2saiKa5ik = sost2cel2saiKa5ikS2qena(ku1o, slafTanek / ku1o.tanekVem2);

      const h6w6 = 0o1/0o2 + 0o1/0o2 * tanekP6zukaniPabok;
      for ( let vek2fe = 0o0; vek2fe < 0o4; vek2fe++ ) {
        const tafkaq = vek2fe / 0o4 * Math.PI * 0o2;
        const slafKa5ik = sost2cel2saiKa5ik * asfaSlafKa5ik(vek2fe);
        tafkaqRaqa.set(0o1/0o20 + 0o3/0o20 * h6w6, 0o0, 0o0);
        tafkaqS2sabo.setFromEuler(tafkaqRaqa);
        tafkaqS2sabo.premultiply(new THREE.Quaternion().setFromAxisAngle(cepuC2w2q, tafkaq));
        tafkaqS2sabo.premultiply(sost2cel2saiTafkaqS2sabo);
        const p6zukani = tanekP6zukani
          * ( 0o13/0o20 + 0o3/0o20 * h6w6 + sakxoCasacakai() * 0o1/0o20 );
        raqaQoxa.compose(hafeRaqa(new THREE.Vector3(
            Math.sin(tafkaq) * slafKa5ik, tanekL6da, Math.cos(tafkaq) * slafKa5ik)),
          tafkaqS2sabo, new THREE.Vector3(p6zukani, p6zukani, p6zukani));
        hatSlaf.setMatrixAt(slafK2fe, raqaQoxa);
        hatSlaf.setColorAt(slafK2fe, kf2SakxoWeh2(sakxoCasacakai, weh2, ASFASLAFWEH2));
        slafK2fe++;
      }
    }

    const sozaTanekVem2 = 0o4;
    const sozaKozunu = l6da * ( ku1o.slafTanek[hatanek - 0o1] + 0o1/0o2 ) / ku1o.tanekVem2;
    const sozaXafanitapu = sakxoCasacakai() * Math.PI * 0o2;
    for ( let tanekK2fe = 0o0; tanekK2fe < sozaTanekVem2; tanekK2fe++ ) {
      const tanekP6zukaniPabok = tanekK2fe / ( sozaTanekVem2 - 0o1 );
      const sozaL6da = sozaKozunu + ( l6da - sozaKozunu ) * tanekP6zukaniPabok;
      const skeqTafkaq = 0o13/0o40 - tanekP6zukaniPabok * 0o23/0o100;
      const sozaKa5ik = sost2cel2saiKa5ikS2qena(ku1o, sozaL6da / l6da);
      for ( let vek2fe = 0o0; vek2fe < 0o4; vek2fe++ ) {
        const tafkaq = sozaXafanitapu + tanekK2fe * 0o1/0o2 + vek2fe / 0o4 * Math.PI * 0o2;
        const slafKa5ik = sozaKa5ik * asfaSlafKa5ik(vek2fe);
        tafkaqRaqa.set(skeqTafkaq + ( sakxoCasacakai() - 0o5/0o10 ) * 0o2/0o20, 0o0, 0o0);
        tafkaqS2sabo.setFromEuler(tafkaqRaqa);
        tafkaqS2sabo.premultiply(new THREE.Quaternion().setFromAxisAngle(cepuC2w2q, tafkaq));
        tafkaqS2sabo.premultiply(sost2cel2saiTafkaqS2sabo);
        const p6zukani = ( 0o1 + cel2.p6zukani * 0o1/0o4 )
          * ( 0o73/0o100 - tanekP6zukaniPabok * 0o23/0o40 + sakxoCasacakai() * 0o1/0o10 );
        raqaQoxa.compose(hafeRaqa(new THREE.Vector3(
            Math.sin(tafkaq) * slafKa5ik, sozaL6da, Math.cos(tafkaq) * slafKa5ik)),
          tafkaqS2sabo, new THREE.Vector3(p6zukani, p6zukani, p6zukani));
        hatSlaf.setMatrixAt(slafK2fe, raqaQoxa);
        hatSlaf.setColorAt(slafK2fe, kf2SakxoWeh2(sakxoCasacakai, weh2, ASFASLAFWEH2));
        slafK2fe++;
      }
    }
  });

  for ( const sost2cel2sai of hatSost2cel2sai ) sost2cel2sai.instanceMatrix.needsUpdate = true;
  hatSlaf.count = slafK2fe;
  hatSlaf.instanceMatrix.needsUpdate = true;
  if ( hatSlaf.instanceColor ) hatSlaf.instanceColor.needsUpdate = true;
  hatSlaf.castShadow = true;
  hatSlaf.userData.k2n2 = "cel2Tlexlef";
  qena.add(...hatSost2cel2sai.filter(( sost2cel2sai ) => sost2cel2sai.count > 0o0), hatSlaf);
  return hatSost2cel2sai[0o0];
}
