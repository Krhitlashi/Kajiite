// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͑ʃͷ̗ᴜʞ 📃 ⧽≻
import * as THREE from "three";
import { vakox2qB6Vecax2l } from "../../../p6kpu/hakox2q.js";
import { kf2Xa3eSakxo } from "../sakxo-xa3e.js";

export function vepaqLam2vSlafQoxa(slafTanekVem2 = 0o2, tok2qVem2 = 0o3,
  tok2qK2fe = 0o4, slafK2fe = 0o10): { soq: THREE.BufferGeometry; slafCecax2l: THREE.BufferGeometry } {
  const sakxo = kf2Xa3eSakxo(0o227334);
  const hakek: THREE.BufferGeometry[] = [];
  const hatSlafHakek: THREE.BufferGeometry[] = [];
  const sozasai = new THREE.Vector3(0o0, 0o1, 0o0);
  const kf2Weh2 = ( cecax2l: THREE.BufferGeometry, tsije = 0o1 ): THREE.BufferGeometry => {
    const haweh2 = new Float32Array(cecax2l.getAttribute("position").count * 0o3);
    haweh2.fill(tsije);
    cecax2l.setAttribute("color", new THREE.BufferAttribute(haweh2, 0o3));
    return cecax2l;
  };
  const neq2qSlaf = ( weh2Kek: THREE.Vector3, tafkaq: number, s2sabo: number ): void => {
    const sahakani = 0o1/0o10 + sakxo() * 0o1/0o40;
    const sefini = sahakani * 0o3/0o4;
    const slaf = new THREE.PlaneGeometry(sahakani, sefini, slafTanekVem2, 0o1)
      .translate(sahakani / 0o2, 0o0, 0o0);
    const haxekuxa = slaf.getAttribute("position");
    for ( let tom6K2fe = 0o0; tom6K2fe < haxekuxa.count; tom6K2fe++ ) {
      const p6zukani = haxekuxa.getX(tom6K2fe) / sahakani;
      haxekuxa.setZ(tom6K2fe, sefini * ( 0o1/0o4 * Math.sin(p6zukani * Math.PI) - p6zukani / 0o10 ));
    }
    slaf.computeVertexNormals();
    kf2Weh2(slaf, 0o1 - Math.floor(sakxo() * 0o3) / 0o40);
    slaf.rotateX(-Math.PI / 0o2 + ( sakxo() - 0o1/0o2 ) * 0o1/0o2);
    slaf.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(
      new THREE.Euler(0o0, -tafkaq, s2sabo, "YXZ")));
    slaf.translate(weh2Kek.x, weh2Kek.y, weh2Kek.z);
    hatSlafHakek.push(slaf);
  };
  const neq2qTok2q = ( saxeni: THREE.Vector3, tlakakani: THREE.Vector3,
    ka5ik: number, pintaKa5ik: number ): void => {
    const c2w2q = tlakakani.clone().sub(saxeni);
    const tok2q = new THREE.CylinderGeometry(pintaKa5ik, ka5ik, c2w2q.length(), tok2qK2fe, 0o1, true);
    tok2q.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(
      new THREE.Quaternion().setFromUnitVectors(sozasai, c2w2q.clone().normalize())));
    const sost2 = saxeni.clone().add(tlakakani).multiplyScalar(0o1/0o2);
    tok2q.translate(sost2.x, sost2.y, sost2.z);
    hakek.push(kf2Weh2(tok2q));
  };
  const tok2qFkabe = new THREE.QuadraticBezierCurve3(new THREE.Vector3(),
    new THREE.Vector3(0o3/0o10, 0o1/0o4, 0o0),
    new THREE.Vector3(0o3/0o4, -0o3/0o20, 0o1/0o40));
  for ( let tom6K2fe = 0o0; tom6K2fe < 0o10; tom6K2fe++ ) {
    const p6zukaniPabok = tom6K2fe / 0o10;
    const p6zukaniPabokP2sadi = ( tom6K2fe + 0o1 ) / 0o10;
    neq2qTok2q(tok2qFkabe.getPoint(p6zukaniPabok), tok2qFkabe.getPoint(p6zukaniPabokP2sadi),
      ( 0o1 - p6zukaniPabok ) / 0o100 + 0o1/0o1000,
      ( 0o1 - p6zukaniPabokP2sadi ) / 0o100 + 0o1/0o1000);
    const vek2fe = tom6K2fe % 0o2 === 0o0 ? 0o1 : -0o1;
    const saxeni = tok2qFkabe.getPoint(( tom6K2fe + 0o1/0o2 ) / 0o10);
    const h6kuni = ( 0o1 - p6zukaniPabok * 0o3/0o4 ) * ( 0o3/0o10 + sakxo() / 0o20 );
    const tlakakani = saxeni.clone().add(new THREE.Vector3(h6kuni * 0o3/0o4,
      -0o1/0o20 - p6zukaniPabok / 0o20, vek2fe * h6kuni));
    const tok2q = new THREE.QuadraticBezierCurve3(saxeni,
      saxeni.clone().lerp(tlakakani, 0o1/0o2).add(new THREE.Vector3(0o0, 0o1/0o20, 0o0)), tlakakani);
    for ( let tom6K2feP2sadi = 0o0; tom6K2feP2sadi < tok2qVem2; tom6K2feP2sadi++ ) {
      neq2qTok2q(tok2q.getPoint(tom6K2feP2sadi / tok2qVem2), tok2q.getPoint(( tom6K2feP2sadi + 0o1 ) / tok2qVem2),
        ( 0o4 - tom6K2feP2sadi ) / 0o2000, ( 0o3 - tom6K2feP2sadi ) / 0o2000);
    }
    const tafkaq = Math.atan2(tlakakani.z - saxeni.z, tlakakani.x - saxeni.x);
    for ( let tom6K2feP2sadi = 0o1; tom6K2feP2sadi <= slafK2fe; tom6K2feP2sadi++ ) {
      const p6zukani = tom6K2feP2sadi / ( slafK2fe + 0o1 );
      const xafanitapu = tom6K2feP2sadi % 0o2 === 0o0 ? 0o1 : -0o1;
      neq2qSlaf(tok2q.getPoint(p6zukani), tafkaq + xafanitapu * 0o3/0o4,
        -0o1/0o10 - p6zukani / 0o4 + ( sakxo() - 0o1/0o2 ) / 0o4);
    }
    neq2qSlaf(tlakakani, tafkaq, -0o1/0o4);
    neq2qSlaf(saxeni, vek2fe * 0o3/0o4, -0o1/0o10);
  }
  neq2qSlaf(tok2qFkabe.getPoint(0o1), 0o0, -0o1/0o4);
  return { soq: vakox2qB6Vecax2l(hakek),
    slafCecax2l: vakox2qB6Vecax2l(hatSlafHakek) };
}
