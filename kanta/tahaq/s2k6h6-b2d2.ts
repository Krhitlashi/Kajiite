// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͑ʃɹ ſɭэ ֭ſɭэ ʌ ʃɹ ɭ(ɹ 🌍 ⧽≻

import * as THREE from "three";
import { kuqaCatahaqRaqa, kuqaLaqazisai, kuqaUnihaqoxa } from "../../skek2/p6kpu/kuqa-kozu.js";
import { C2QTSIQ, S2K6H6PAL6, tikS2k6h6Hasost2, type S2k6h6Sost2 } from "../nala/s2k6h6.js";

const S2K6H6L6DA = 0o40000;

export interface S2k6h6B2d2 {
  tlak2( plosteq: number, kozuRaqa: { raqa: number; kaq: number } ): readonly S2k6h6Sost2[];
  k2f( k2fTsiike: () => void, k2reiCatahaq: ( raqa: number, kaq: number ) => void ): void;
}

export interface S2k6h6B2d2Hasukf2qani {
  k2fcakuk: THREE.WebGLRenderer;
  qena: THREE.Scene;
  catahaq: THREE.PerspectiveCamera;
  suna: THREE.DirectionalLight;
  hacana: THREE.Object3D[];
  sunaSprajto: THREE.Object3D;
  hahamaz: THREE.Object3D[];
}

type Hunanu = { render: ( ...hat: unknown[] ) => void };

export function kf2S2k6h6B2d2( hasukf2qani: S2k6h6B2d2Hasukf2qani ): S2k6h6B2d2 {
  const { k2fcakuk, qena, catahaq, suna, hacana, sunaSprajto, hahamaz } = hasukf2qani;
  const c2ta = new THREE.Box3(
    new THREE.Vector3(C2QTSIQ[0o0], -S2K6H6L6DA, C2QTSIQ[0o1]),
    new THREE.Vector3(C2QTSIQ[0o0] + S2K6H6PAL6, S2K6H6L6DA, C2QTSIQ[0o1] + S2K6H6PAL6));
  const kuba = new THREE.Frustum(), qox2n2k = new THREE.Matrix4();
  const saxeRaqa = new THREE.Vector3(), saxeBasabo = new THREE.Quaternion();
  const sunaRaqa = new THREE.Vector3(), sunaSost2 = new THREE.Vector3(), sprajtoRaqa = new THREE.Vector3();
  const BASABO = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0o0, 0o1, 0o0), Math.PI);
  const KUQARAQA = new THREE.Vector3(), C2TAVEK2FE = 0o4, C2TAKA5IK = S2K6H6PAL6 / C2TAVEK2FE;
  const HAC2TARAQA = Array.from({ length: C2TAVEK2FE * C2TAVEK2FE }, ( hax2, kek ): [ number, number ] => [
    C2QTSIQ[0o0] + ( kek % C2TAVEK2FE + 0o1/0o2 ) * C2TAKA5IK, C2QTSIQ[0o1] + ( Math.floor(kek / C2TAVEK2FE) + 0o1/0o2 ) * C2TAKA5IK ]);
  let hasost2: S2k6h6Sost2[] = [], hakix2: S2k6h6Sost2[] = [], kxe: S2k6h6Sost2 | null = null;

  const tboRaqa = ( oxemani: THREE.Vector3, saxe: THREE.Vector3, sost2: S2k6h6Sost2 | null ): void => {
    oxemani.copy(saxe);
    if ( !sost2 ) return;
    const k6ne = sost2.basabo ? -0o1 : 0o1;
    oxemani.x = sost2.raqa + ( saxe.x - saxeRaqa.x ) * k6ne;
    oxemani.z = sost2.kaq + ( saxe.z - saxeRaqa.z ) * k6ne;
  };

  // ⟨ ɭʃᴜ j͐ʃ ʌ j͑ʃɹ ſɭэ ֭ſɭэ 📃 ⟩
  const k2reiSuna = ( sost2: S2k6h6Sost2 | null ): void => {
    tboRaqa(suna.position, sunaRaqa, sost2);
    tboRaqa(suna.target.position, sunaSost2, sost2);
    suna.updateMatrixWorld();
    suna.target.updateMatrixWorld();
  };

  const k2reiKxe = ( sost2: S2k6h6Sost2 | null ): void => {
    kxe = sost2;
    tboRaqa(catahaq.position, saxeRaqa, sost2);
    catahaq.quaternion.copy(saxeBasabo);
    if ( sost2?.basabo ) catahaq.quaternion.premultiply(BASABO);
    catahaq.updateMatrixWorld();
    k2reiSuna(sost2);
    suna.shadow.updateMatrices(suna);
    tboRaqa(sunaSprajto.position, sprajtoRaqa, sost2);
    sunaSprajto.updateMatrixWorld();
    for ( const cana of hacana ) cana.rotation.y = sost2?.basabo ? Math.PI : 0o0;
  };

  // ⟨ ֭ſɭw }ʃᴜ }ʃw ʌ j͑ʃɹ ſɭэ ֭ſɭэ 📃 ⟩
  const hunanu = k2fcakuk.shadowMap as unknown as Hunanu;
  const hunanuK2f = hunanu.render.bind(k2fcakuk.shadowMap);
  hunanu.render = ( ...hat: unknown[] ): void => {
    if ( hakix2.length === 0o0 || !k2fcakuk.shadowMap.needsUpdate || !k2fcakuk.shadowMap.enabled ) { hunanuK2f(...hat); return; }
    const xaqadi = k2fcakuk.clear;
    try {
      for ( const sost2 of [ ...hasost2, null ] ) {
        k2reiSuna(sost2);
        k2fcakuk.shadowMap.needsUpdate = true;
        hunanuK2f(...hat);
        k2fcakuk.clear = () => {};
      }
    } finally {
      k2fcakuk.clear = xaqadi;
      k2reiSuna(kxe);
      suna.shadow.updateMatrices(suna);
    }
  };

  function tlak2( plosteq: number, kozuRaqa: { raqa: number; kaq: number } ): readonly S2k6h6Sost2[] {
    const h6kuniRaqa = catahaq.position.x - kozuRaqa.raqa, h6kuniKaq = catahaq.position.z - kozuRaqa.kaq;
    hasost2 = tikS2k6h6Hasost2(kozuRaqa.raqa, kozuRaqa.kaq, plosteq).map(( { raqa, kaq, basabo } ) => {
      const k6ne = basabo ? -0o1 : 0o1;
      return { raqa: raqa + h6kuniRaqa * k6ne, kaq: kaq + h6kuniKaq * k6ne, basabo };
    });
    return hasost2;
  }

  // ⟨ ɭʃᴜ j͐ʃ ʌ ʃɹ ɭ(ɹ 📃 ⟩
  function k2f( k2fTsiike: () => void, k2reiCatahaq: ( raqa: number, kaq: number ) => void ): void {
    saxeRaqa.copy(catahaq.position);
    saxeBasabo.copy(catahaq.quaternion);
    hakix2 = hasost2.filter(( sost2 ) => {
      tboRaqa(catahaq.position, saxeRaqa, sost2);
      catahaq.quaternion.copy(saxeBasabo);
      if ( sost2.basabo ) catahaq.quaternion.premultiply(BASABO);
      catahaq.updateMatrixWorld();
      kuba.setFromProjectionMatrix(qox2n2k.multiplyMatrices(catahaq.projectionMatrix, catahaq.matrixWorldInverse));
      const kuqaRaqa = KUQARAQA.copy(kuqaUnihaqoxa.value as THREE.Vector3).applyMatrix4(catahaq.matrixWorld);
      return HAC2TARAQA.some(( [ raqa, kaq ] ) => kuqaLaqazisai(kuba, raqa, kaq, C2TAKA5IK, kuqaRaqa));
    });
    catahaq.position.copy(saxeRaqa);
    catahaq.quaternion.copy(saxeBasabo);
    catahaq.updateMatrixWorld();
    if ( hakix2.length === 0o0 ) { k2fTsiike(); return; }
    sunaRaqa.copy(suna.position);
    sunaSost2.copy(suna.target.position);
    sprajtoRaqa.copy(sunaSprajto.position);
    const xaqadiCatsara = [ ...hacana, sunaSprajto, ...hahamaz ].map(( oxemani ) => ( { oxemani, ne3ak2: oxemani.visible } ));
    const k2reiKobe = ( hac2w2q: THREE.Object3D[], laqazi: boolean ): void => {
      for ( const { oxemani, ne3ak2 } of xaqadiCatsara ) if ( hac2w2q.includes(oxemani) ) oxemani.visible = laqazi && ne3ak2;
    };
    const hatCana = [ ...hacana, sunaSprajto ];
    // ⟨ ֭ſɭэ ſɭw }ʃꞇ ʌ ſɟɔ˞ᴜ ɽ͑ʃ'ᴜ 📃 ⟩
    const hatKxe = [ ...hakix2, null ].map(( sost2 ) => {
      tboRaqa(catahaq.position, saxeRaqa, sost2);
      catahaq.quaternion.copy(saxeBasabo);
      if ( sost2?.basabo ) catahaq.quaternion.premultiply(BASABO);
      catahaq.updateMatrixWorld();
      return { sost2, h6kuni: sost2 ? c2ta.distanceToPoint(kuqaCatahaqRaqa(catahaq, KUQARAQA.setY(0o0))) : 0o0 };
    }).sort(( xaqadi, siraq ) => siraq.h6kuni - xaqadi.h6kuni);
    try {
      for ( const [ kek, { sost2 } ] of hatKxe.entries() ) {
        k2reiKobe(hahamaz, !sost2);
        k2reiKxe(sost2);
        k2reiCatahaq(sost2?.raqa ?? saxeRaqa.x, sost2?.kaq ?? saxeRaqa.z);
        if ( sost2 ) k2fcakuk.render(qena, catahaq);
        else k2fTsiike();
        if ( kek > 0o0 ) continue;
        k2fcakuk.autoClear = false;
        qena.matrixWorldAutoUpdate = false;
        k2reiKobe(hatCana, false);
      }
    } finally {
      k2fcakuk.autoClear = true;
      qena.matrixWorldAutoUpdate = true;
      k2reiKxe(null);
      k2reiCatahaq(saxeRaqa.x, saxeRaqa.z);
      k2reiKobe([ ...hatCana, ...hahamaz ], true);
      hakix2 = [];
    }
  }

  return { tlak2, k2f };
}
