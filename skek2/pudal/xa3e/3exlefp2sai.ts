// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſ̀ȷɔ ı],ͷ̗ɔ ſȷɘɹ j͑ʃᴜꞇ 📃 ⧽≻

import * as THREE from "three";
import { kf2S2sabo, kf2HafeRaqa, kf2Xa3eSakxo, kf2SakxoWeh2 } from "./sakxo-xa3e.js";
import { type Cel2Raqa } from "./raqa.js";
import { asfaSlafKa5ik, ASFASLAFWEH2, kf2AsfaSlafPukek, kf2Sost2cel2saiTanekPukek, sost2cel2saiKa5ikS2qena,
  vepaqFkabeSlaf, vepaqSost2cel2saiTanek, type Sost2cel2saiKu1o } from "./has2cel2.js";

// ⟨ j͑ʃͷ̗ᴜʞ ꞁȷ̀ᴜꞇ ʌ ɭʃᴜ }ʃɔƽ 📃 ⟩
const HASOST2CEL2SAIKU1O = [ [ 0o3 ], [ 0o3, 0o6 ] ].map(( slafTanek ): Sost2cel2saiKu1o => ({
  tanekVem2: 0o10, kozuTanek: 0o10, slafTanek, kozuKa5ik: 0o3/0o40, sozaKa5ik: 0o1/0o20, zezVem2: 0o6/0o10,
}));

export function vepaqTlexlefP2sa(qena: THREE.Scene,
  hatXa3e: Cel2Raqa[]
): THREE.InstancedMesh {
  const sakxoCasacakai = kf2Xa3eSakxo(0o62450);
  const tanekVem2Puf2 = 0o2;
  const sost2cel2saiPukek = kf2Sost2cel2saiTanekPukek();
  const hatSost2cel2sai = HASOST2CEL2SAIKU1O.map(( ku1o ) => {
    const sost2cel2sai = new THREE.InstancedMesh(vepaqSost2cel2saiTanek(ku1o), sost2cel2saiPukek, hatXa3e.length);
    sost2cel2sai.count = 0o0;
    sost2cel2sai.castShadow = true;
    return sost2cel2sai;
  });
  hatSost2cel2sai[0o0].userData.hatSost2cel2sai = hatSost2cel2sai;
  if ( hatXa3e.length === 0o0 ) return hatSost2cel2sai[0o0];

  const hatSlaf = new THREE.InstancedMesh(vepaqFkabeSlaf(), kf2AsfaSlafPukek(), hatXa3e.length * ( tanekVem2Puf2 * 0o4 + 0o24 ));

  const raqaQoxa = new THREE.Matrix4();
  const tafkaqS2sabo = new THREE.Quaternion();
  const tafkaqRaqa = new THREE.Euler();
  const weh2 = new THREE.Color();
  const cepuC2w2q = new THREE.Vector3(0o0, 0o1, 0o0);
  let slafK2fe = 0o0;

  hatXa3e.forEach(( xa3e ) => {
    const l6da = ( 0o5/0o10 + xa3e.p6zukani * 0o3/0o10 ) * ( 0o60 + sakxoCasacakai() * 0o30 );
    xa3e.xa3eL6da = l6da;
    const sost2cel2saiTafkaqS2sabo = kf2S2sabo(sakxoCasacakai, 0o1/0o10, sakxoCasacakai() * Math.PI * 0o2);
    xa3e.cepuC2w2q = new THREE.Vector3(0o0, 0o1, 0o0).applyQuaternion(sost2cel2saiTafkaqS2sabo);
    const kozui = new THREE.Vector3(xa3e.raq, xa3e.l6da, xa3e.kaq);
    const hafeRaqa = kf2HafeRaqa(kozui, sost2cel2saiTafkaqS2sabo);

    raqaQoxa.compose(hafeRaqa(new THREE.Vector3(0o0, l6da / 0o2, 0o0)), sost2cel2saiTafkaqS2sabo,
      new THREE.Vector3(0o100, l6da, 0o100));

    const hatanek = 0o1 + ( ( sakxoCasacakai() * 0o2 ) | 0o0 );
    const ku1o = HASOST2CEL2SAIKU1O[hatanek - 0o1], sost2cel2sai = hatSost2cel2sai[hatanek - 0o1];
    xa3e.ka5ikS2qena = ( l6daP6zukani ) => sost2cel2saiKa5ikS2qena(ku1o, l6daP6zukani) * 0o100;
    sost2cel2sai.setMatrixAt(sost2cel2sai.count++, raqaQoxa);
    for ( let tanekK2fe = 0o0; tanekK2fe < hatanek; tanekK2fe++ ) {
      const slafTanek = ku1o.slafTanek[tanekK2fe] - 0o1/0o2;
      const tanekL6da = l6da * slafTanek / ku1o.tanekVem2;
      const tanekP6zukani = ( 0o1 - tanekK2fe * 0o1/0o10 );
      const sost2cel2saiKa5ik = sost2cel2saiKa5ikS2qena(ku1o, slafTanek / ku1o.tanekVem2);
      // ⟨ ſןɔ ſ͕ɭɔ }ʃꞇ 📃 ⟩
      const p6zukani = tanekP6zukani * ( 0o12/0o100 + sakxoCasacakai() * 0o13/0o100 );
      for ( let vek2fe = 0o0; vek2fe < 0o4; vek2fe++ ) {
        const tafkaq = vek2fe / 0o4 * Math.PI * 0o2;
        const slafKa5ik = sost2cel2saiKa5ik * asfaSlafKa5ik(vek2fe);
        tafkaqRaqa.set(0o2/0o10, 0o0, 0o0);
        tafkaqS2sabo.setFromEuler(tafkaqRaqa);
        tafkaqS2sabo.premultiply(new THREE.Quaternion().setFromAxisAngle(cepuC2w2q, tafkaq));
        tafkaqS2sabo.premultiply(sost2cel2saiTafkaqS2sabo);
        raqaQoxa.compose(hafeRaqa(new THREE.Vector3(
            Math.sin(tafkaq) * slafKa5ik, tanekL6da, Math.cos(tafkaq) * slafKa5ik)),
          tafkaqS2sabo, new THREE.Vector3(p6zukani, p6zukani, p6zukani));
        hatSlaf.setMatrixAt(slafK2fe, raqaQoxa);
        hatSlaf.setColorAt(slafK2fe, kf2SakxoWeh2(sakxoCasacakai, weh2, ASFASLAFWEH2));
        slafK2fe++;
      }
    }

    const sozaTanekVem2 = 0o3;
    const sozaKozunu = l6da * 0o7/0o10;
    const sozaL6daTlakakani = l6da;
    for ( let tanekK2fe = 0o0; tanekK2fe < sozaTanekVem2; tanekK2fe++ ) {
      const tanekP6zukaniPabok = tanekK2fe / ( sozaTanekVem2 - 0o1 );
      const sozaL6da = sozaKozunu + ( sozaL6daTlakakani - sozaKozunu ) * tanekP6zukaniPabok;
      const skeqTafkaq = 0o13/0o40 - tanekP6zukaniPabok * 0o23/0o100;
      const sost2cel2saiKa5ik = sost2cel2saiKa5ikS2qena(ku1o, sozaL6da / l6da);

      const p6zukani = ( 0o12/0o100 + sakxoCasacakai() * 0o13/0o100 )
        * ( 0o3/0o4 - tanekP6zukaniPabok * 0o35/0o100 );
      for ( let vek2fe = 0o0; vek2fe < 0o4; vek2fe++ ) {
        const tafkaq = vek2fe / 0o4 * Math.PI * 0o2;
        const slafKa5ik = sost2cel2saiKa5ik * asfaSlafKa5ik(vek2fe);
        tafkaqRaqa.set(skeqTafkaq, 0o0, 0o0);
        tafkaqS2sabo.setFromEuler(tafkaqRaqa);
        tafkaqS2sabo.premultiply(new THREE.Quaternion().setFromAxisAngle(cepuC2w2q, tafkaq));
        tafkaqS2sabo.premultiply(sost2cel2saiTafkaqS2sabo);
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
