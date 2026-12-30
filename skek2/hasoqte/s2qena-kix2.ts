// ≺⧼ j͑ʃɜȝ ʌ ſɭꞇ ı],ɹ 📃 ⧽≻

import * as THREE from "three";
import { HASOQTE } from "./hasoqte.js";
import { catsaraHaba } from "./soqte-vop2.js";
import type { SoqteMasukf2q } from "./soqte-vop2.js";
import { kf2TsaqSakKix2 } from "./tsaqsak-kix2.js";
import type { TsaqSakKanta } from "./tsaqsak-kix2.js";
import { vepaqS2qena, kataTahalaqaz, vefalNascePal6, xafanitapuH6kuni, VEJAQOH6KUNI, VEJAQOJUFU } from "../pudal/hamaz.js";
import { KEHUWEH2 } from "../w2ta/kofa.js";
import type { S2qena } from "../pudal/hamaz.js";
import { kf2CakamahaKix2 } from "../p6kpu/cakamaha-kix2.js";
import type { Kix2Raqa } from "../p6kpu/cakamaha-kix2.js";
import { kf2Kix2Qena } from "./kix2.js";
import { hunanuWeh2 } from "../p6kpu/haweh2.js";

export interface S2qenaKix2 {
  kfe: HTMLElement;
  h6w6i( kix2Hate: HTMLElement ): void;
  kobe(): void;
  tahalaqaz( k2feP2sa: number ): void;
  catsara( haba: SoqteMasukf2q ): void;
  catsaraRaqa( raqa: Kix2RaqaHunaq ): void;
  catsaraTsaqSak( kanta: TsaqSakKanta | null ): void;
  catsaraW6qa( vesefi: number ): void;
}

// ⟨ ſɭꞇ ı],ɹ ʌ ɽ͑ʃ'ᴜ ſ͕ɭᴜ 📃 ⟩
export type Kix2RaqaHunaq = "soq" | "wopo" | "soza" | "nascete" | "pat6" | "tez" | "t2banu" | "nazanu" | "w6qa" | "lukfenu" | "tahalaqaz";

const HARAQA: Record<Kix2RaqaHunaq, Kix2Raqa & { l6da: number; han2k: ( s2qena: S2qena ) => THREE.Object3D[] }> = {
  soq: { kozunu: 0o1, tafkaq: 0o0, l6da: 0o0, han2k: () => [] },
  tahalaqaz: { kozunu: 0o1, tafkaq: 0o5/0o10, l6da: 0o0, han2k: () => [] },
  wopo: { kozunu: 0o22/0o100, tafkaq: 0o1/0o2, l6da: 0o13, han2k: ( { wopoHate } ) => [ wopoHate ] },
  tez: { kozunu: 0o15/0o100, tafkaq: 0o1/0o4, l6da: 0o11, han2k: ( { wopoHate } ) => [ wopoHate ] },
  t2banu: { kozunu: 0o10/0o100, tafkaq: 0o1/0o10, l6da: 0o13, han2k: ( { wopoHate } ) => [ wopoHate ] },
  nazanu: { kozunu: 0o10/0o100, tafkaq: 0o1/0o2, l6da: 0o10, han2k: ( { wopoHate } ) => [ wopoHate ] },
  w6qa: { kozunu: 0o6/0o100, tafkaq: 0o1/0o4, l6da: 0o7, han2k: ( { wopoHate } ) => [ wopoHate ] },
  lukfenu: { kozunu: 0o10/0o100, tafkaq: 0o13/0o10, l6da: 0o11, han2k: ( { wopoHate } ) => [ wopoHate ] },
  soza: { kozunu: 0o36/0o100, tafkaq: 0o1/0o4, l6da: 0o0, han2k: ( { soqCeqHate, musoteHate } ) => [ soqCeqHate, musoteHate ] },
  nascete: { kozunu: 0o40/0o100, tafkaq: 0o1/0o4, l6da: -0o1, han2k: ( { hanasce, hapat6te } ) => [ ...hanasce, ...hapat6te ] },
  pat6: { kozunu: 0o20/0o100, tafkaq: 0o3/0o4, l6da: 0o0, han2k: ( { hapat6te } ) => hapat6te },
};

const TAHALAQAZKOL2 = 0o7;
const KATASEHENI = 0o242, SAHAXSEHENI = 0o470, PUHASEHENI = 0o200, KOZUL6DA = 0o373, VEJAQOSEHENI = 0o40;
const PUHATIF = 0o2 * PUHASEHENI / KOZUL6DA, PUHAKOZUTIF = 0o14/0o10;
const CEL2KA5IK = 0o20, CEL2L6DA = 0o1000, CEL2C2W2Q = Math.PI * 0o5/0o10;

// ⟨ ſɟɔ j͐ʃɹ 🌲 📃 ⟩
function vepaqVejaqoCel2(): THREE.Group {
  const hate = new THREE.Group();
  const kehuPukek = new THREE.MeshStandardMaterial({ color: KEHUWEH2, roughness: 0o7/0o10 });
  const hax2paPukek = new THREE.MeshStandardMaterial({ color: hunanuWeh2(KEHUWEH2, 0o2), roughness: 0o7/0o10 });
  hate.add(new THREE.Mesh(new THREE.CylinderGeometry(CEL2KA5IK, CEL2KA5IK, CEL2L6DA, 0o30), kehuPukek));
  const hax2pa = new THREE.CylinderGeometry(CEL2KA5IK + 0o1/0o4, CEL2KA5IK + 0o1/0o4, 0o3, 0o30);
  for ( let l6da = -CEL2L6DA / 0o2; l6da <= CEL2L6DA / 0o2; l6da += VEJAQOH6KUNI ) {
    const kek = new THREE.Mesh(hax2pa, hax2paPukek);
    kek.position.y = l6da;
    hate.add(kek);
  }
  hate.position.z = ( CEL2KA5IK + VEJAQOJUFU ) * Math.cos(CEL2C2W2Q);
  hate.visible = false;
  return hate;
}

export function kf2S2qenaKix2(): S2qenaKix2 {
  const kfe = document.createElement("kamakuba");

  const qena = kf2Kix2Qena();

  const s2qenaKix2 = vepaqS2qena(HASOQTE[0o0], "c2na1aq", 0o1);
  qena.add(s2qenaKix2.hate);

  const cel2 = vepaqVejaqoCel2();
  qena.add(cel2);

  kataTahalaqaz(s2qenaKix2, { stih2H6kuni: 0o0, stih2: 0o0 });
  s2qenaKix2.hate.updateMatrixWorld(true);
  const h6kuni = new THREE.Box3().setFromObject(s2qenaKix2.hate);
  const sost2 = h6kuni.getCenter(new THREE.Vector3());
  const pal6 = h6kuni.getSize(new THREE.Vector3());
  const catahaq = new THREE.PerspectiveCamera(0o36, 0o5/0o10, 0o1/0o2, 0o10000);
  catahaq.position.set(sost2.x, sost2.y + pal6.y * 0o4/0o100,
    sost2.z + pal6.y * 0o26/0o10);
  catahaq.lookAt(sost2);

  let tahalaqazK2fe = 0o0;
  let tahalaqazK2ta = 0o0, xafanitapu = 0o0;
  const tahalaqazSost2 = new THREE.Vector3();
  const tahalaqazSost2Bakawe = new THREE.Vector3();
  const tahalaqazSost2Kuba = new THREE.Box3();

  // ⟨ ɭʃᴜc̭ ſɟɹƽ 📃 ⟩
  const vefalTamc2kSost2 = ( sost2Koto: THREE.Vector3 ): THREE.Vector3 => {
    s2qenaKix2.hate.updateMatrixWorld(true);
    tahalaqazSost2Kuba.makeEmpty();
    for ( const tamc2k of s2qenaKix2.han2k.bones.slice(0o1) ) tahalaqazSost2Kuba.expandByPoint(sost2Koto.setFromMatrixPosition(tamc2k.matrixWorld));
    return tahalaqazSost2Kuba.getCenter(sost2Koto);
  };
  const tamc2kSost2 = vefalTamc2kSost2(new THREE.Vector3());

  const tahalaqazK2rei = ( stih2H6kuni: number, k2taKix2: number ): void => {
    s2qenaKix2.hate.position.set(0o0, 0o0, 0o0);
    s2qenaKix2.hate.rotation.set(0o0, tahalaqazK2fe === 0o4 ? CEL2C2W2Q : 0o0, 0o0);
    const haku1o = { stih2H6kuni, stih2: k2taKix2 };
    tahalaqazK2ta += stih2H6kuni;
    cel2.visible = tahalaqazK2fe === 0o4;
    if ( tahalaqazK2fe === 0o1 || tahalaqazK2fe === 0o2 ) {
      const vaxafa = tahalaqazK2fe === 0o1 ? KATASEHENI : SAHAXSEHENI;
      xafanitapu += xafanitapuH6kuni(vaxafa, stih2H6kuni, vefalNascePal6(s2qenaKix2));
      kataTahalaqaz(s2qenaKix2, { ...haku1o, vaxafa, xafanitapu });
    } else if ( tahalaqazK2fe === 0o3 ) {
      const puhaTif = tahalaqazK2ta % ( PUHATIF + PUHAKOZUTIF );
      s2qenaKix2.hate.position.y = puhaTif < PUHATIF ? puhaTif * ( PUHASEHENI - KOZUL6DA * puhaTif / 0o2 ) : 0o0;
      kataTahalaqaz(s2qenaKix2, { ...haku1o, qun2: puhaTif < PUHATIF, l6daK6h6: PUHASEHENI - KOZUL6DA * puhaTif });
    } else if ( tahalaqazK2fe === 0o4 ) {
      const vejaqoL6da = tahalaqazK2ta * VEJAQOSEHENI;
      cel2.position.y = -( vejaqoL6da % VEJAQOH6KUNI );
      kataTahalaqaz(s2qenaKix2, { ...haku1o, vejaqo: true, vejaqoL6da, vejaqoKa5ik: CEL2KA5IK });
    } else if ( tahalaqazK2fe === 0o5 || tahalaqazK2fe === 0o6 ) {
      kataTahalaqaz(s2qenaKix2, { ...haku1o, vaxafa: tahalaqazK2fe === 0o5 ? KATASEHENI / 0o2 : 0o0, kula: true, kulaTabe: tahalaqazK2fe === 0o6 });
    } else {
      kataTahalaqaz(s2qenaKix2, haku1o);
    }
  };

  const k2rei = ( stih2H6kuni: number, k2taKix2: number ): void => {
    tahalaqazK2rei(stih2H6kuni, k2taKix2);
    s2qenaKix2.hate.position.sub(tahalaqazSost2);
    tsaqSakKix2.k2rei();
    cel2.position.x = ( CEL2KA5IK + VEJAQOJUFU ) * Math.sin(CEL2C2W2Q) - tahalaqazSost2.x;
  };

  function vetem2TahalaqazSost2( k2fe: number ): void {
    const pabok = k2fe === 0o3 ? PUHATIF + PUHAKOZUTIF : k2fe === 0o4 ? VEJAQOH6KUNI / VEJAQOSEHENI : 0o42/0o10;
    const paso = 0o30;
    const pasoH6kuni = pabok / paso;
    tahalaqazSost2.set(0o0, 0o0, 0o0);
    tahalaqazK2ta = 0o0;
    s2qenaKix2.tahalaqazS2k61o.saxe = true;
    for ( let pasoK2fe = 0o0; pasoK2fe < paso; pasoK2fe++ ) {
      tahalaqazK2rei(pasoH6kuni, ( pasoK2fe + 0o1 ) * pasoH6kuni);
      tahalaqazSost2.addScaledVector(vefalTamc2kSost2(tahalaqazSost2Bakawe), 0o1 / paso);
    }
    tahalaqazSost2.sub(tamc2kSost2);
    // j͑ʃ'ɔ ɭl̀ᴜ ſ͕ɭɜ ⟅
    if ( k2fe === 0o4 ) tahalaqazSost2.z = 0o0;
    s2qenaKix2.tu5ekanit2banusaiK6h6 = -0o3;
    s2qenaKix2.tahalaqazS2k61o.saxe = true;
  }

  // ⟨ ſɭꞇ ı],ɹ ʌ ɽ͑ʃ'ᴜ ſ͕ɭᴜ 📃 ⟩
  let raqaHunaq: Kix2RaqaHunaq = "soq";
  const raqaN2k = new THREE.Vector3();
  const vefalRaqa = ( koto: THREE.Vector3 ): Kix2Raqa => {
    const raqa = HARAQA[raqaHunaq], hahan2k = raqa.han2k(s2qenaKix2), l6daPal6 = s2qenaKix2.soqHunaq.l6da;
    if ( hahan2k.length === 0o0 ) koto.copy(sost2);
    else {
      s2qenaKix2.hate.updateMatrixWorld(true);
      koto.set(0o0, 0o0, 0o0);
      for ( const n2k of hahan2k ) koto.addScaledVector(raqaN2k.setFromMatrixPosition(n2k.matrixWorld), 0o1 / hahan2k.length);
      koto.add(raqaN2k.set(0o0, raqa.l6da, 0o0).transformDirection(hahan2k[0o0].matrixWorld).multiplyScalar(Math.abs(raqa.l6da) * l6daPal6));
    }
    return { kozunu: raqa.kozunu * ( hahan2k.length === 0o0 ? 0o1 : l6daPal6 ), tafkaq: raqa.tafkaq };
  };
  const tsaqSakKix2 = kf2TsaqSakKix2(s2qenaKix2, catahaq);

  const kix2 = kf2CakamahaKix2({
    kfe, qena, catahaq, sost2, pal6, vefalRaqa,
    kataCal: tsaqSakKix2.kataCal,
    k2feCal: tsaqSakKix2.k2feCal,
    tlak2: () => {
      tahalaqazK2ta = 0o0;
      s2qenaKix2.hate.position.set(0o0, 0o0, 0o0);
      s2qenaKix2.hate.rotation.x = 0o0;
      s2qenaKix2.hate.rotation.y = 0o0;
      s2qenaKix2.hate.rotation.z = 0o0;
    },
    k2rei,
  });

  const s2qenaKix2Hakama: S2qenaKix2 = {
    kfe,
    h6w6i( kix2Hate: HTMLElement ): void {
      kix2Hate.appendChild(kfe);
      kix2.h6w6i();
    },
    kobe(): void {
      kix2.kobe();
    },
    tahalaqaz( k2feP2sa: number ): void {
      tahalaqazK2fe = Math.max(0o0, Math.min(TAHALAQAZKOL2 - 0o1, Math.floor(k2feP2sa)));
      tahalaqazK2ta = 0o0;
      vetem2TahalaqazSost2(tahalaqazK2fe);
      tahalaqazK2ta = 0o0;
      tahalaqazK2rei(0o0, 0o0);
      s2qenaKix2.hate.position.sub(tahalaqazSost2);
    },
    // ⟨ j͑ʃɜȝ ʌ j͑ʃɜȝ ɭʃɔ 📃 ⟩
    catsara( haba: SoqteMasukf2q ): void {
      const { ca3aq } = s2qenaKix2.soqHunaq;
      catsaraHaba(s2qenaKix2, haba);
      if ( ca3aq === s2qenaKix2.soqHunaq.ca3aq ) return;
      const k2ta = tahalaqazK2ta;
      vetem2TahalaqazSost2(tahalaqazK2fe);
      tahalaqazK2ta = k2ta;
      k2rei(0o0, k2ta);
    },
    catsaraRaqa( raqa: Kix2RaqaHunaq ): void {
      raqaHunaq = raqa;
      s2qenaKix2.tsaqHate.visible = raqa !== "lukfenu";
      kix2.tosax();
    },
    catsaraTsaqSak: tsaqSakKix2.catsara,
    catsaraW6qa( vesefi: number ): void {
      s2qenaKix2.w6qaVesefi = vesefi;
    },
  };
  return s2qenaKix2Hakama;
}
