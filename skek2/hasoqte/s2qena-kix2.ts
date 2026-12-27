// ≺⧼ j͑ʃɜȝ ʌ ſɭꞇ ı],ɹ 📃 ⧽≻

import * as THREE from "three";
import { HASOQTE } from "./hasoqte.js";
import type { Soqte, TsaqHaxe } from "./hasoqte.js";
import { vepaqS2qena, kataTahalaqaz, xafanitapuH6tuni, VEJAQOH6TUNI, VEJAQOJUFU } from "../pudal/hamaz.js";
import { KEHUWEH2 } from "../w2ta/kofa.js";
import type { S2qena } from "../pudal/hamaz.js";
import { kf2CakamahaKix2 } from "../p6kpu/cakamaha-kix2.js";
import { kf2KixQena } from "./kix2.js";
import { hunanuWeh2 } from "../p6kpu/haweh2.js";

export interface S2qenaKix2 {
  kfe: HTMLDivElement;
  h6w6i( kix2Hate: HTMLElement ): void;
  kobe(): void;
  tahalaqaz( k2feP2sa: number ): void;
  catsara( soqteHaxe: Soqte, haxe: TsaqHaxe, harWeh2: number,
    t2banu: number | readonly [ number, number ], sefiK2fe: number ): void;
}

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
  for ( let l6da = -CEL2L6DA / 0o2; l6da <= CEL2L6DA / 0o2; l6da += VEJAQOH6TUNI ) {
    const kek = new THREE.Mesh(hax2pa, hax2paPukek);
    kek.position.y = l6da;
    hate.add(kek);
  }
  hate.position.z = ( CEL2KA5IK + VEJAQOJUFU ) * Math.cos(CEL2C2W2Q);
  hate.visible = false;
  return hate;
}

export function kf2S2qenaKix2(): S2qenaKix2 {
  const kfe = document.createElement("div");

  const qena = kf2KixQena();

  const s2qenaKix2 = vepaqS2qena(HASOQTE[0o0], "c2na1aq", 0o1);
  qena.add(s2qenaKix2.hate);

  const cel2 = vepaqVejaqoCel2();
  qena.add(cel2);

  kataTahalaqaz(s2qenaKix2, { stih2H6tuni: 0o0, stih2: 0o0 });
  s2qenaKix2.hate.updateMatrixWorld(true);
  const h6kuni = new THREE.Box3().setFromObject(s2qenaKix2.hate);
  const sost2 = h6kuni.getCenter(new THREE.Vector3());
  const pal6 = h6kuni.getSize(new THREE.Vector3());
  const catahaq = new THREE.PerspectiveCamera(0o36, 0o1, 0o1/0o2, 0o10000);
  catahaq.position.set(sost2.x, sost2.y + pal6.y * 0o4/0o100,
    sost2.z + pal6.y * 0o25/0o10);
  catahaq.lookAt(sost2);

  let tahalaqazK2fe = 0o0;
  let tahalaqazK2ta = 0o0, xafanitapu = 0o0;
  const tahalaqazCentro = new THREE.Vector3();
  const tahalaqazCentroTmp = new THREE.Vector3();
  const tahalaqazCentroBox = new THREE.Box3();

  // ⟨ ɭʃᴜc̭ ſɟɹƽ 📃 ⟩
  const vefalTamc2kSost2 = ( sost2Koto: THREE.Vector3 ): THREE.Vector3 => {
    s2qenaKix2.hate.updateMatrixWorld(true);
    tahalaqazCentroBox.makeEmpty();
    for ( const tamc2k of s2qenaKix2.han2k.bones.slice(0o1) ) tahalaqazCentroBox.expandByPoint(sost2Koto.setFromMatrixPosition(tamc2k.matrixWorld));
    return tahalaqazCentroBox.getCenter(sost2Koto);
  };
  const tamc2kSost2 = vefalTamc2kSost2(new THREE.Vector3());

  const tahalaqazK2rei = ( stih2H6tuni: number, k2taKix2: number ): void => {
    s2qenaKix2.hate.position.set(0o0, 0o0, 0o0);
    s2qenaKix2.hate.rotation.set(0o0, tahalaqazK2fe === 0o4 ? CEL2C2W2Q : 0o0, 0o0);
    const haku1o = { stih2H6tuni, stih2: k2taKix2 };
    tahalaqazK2ta += stih2H6tuni;
    cel2.visible = tahalaqazK2fe === 0o4;
    if ( tahalaqazK2fe === 0o1 || tahalaqazK2fe === 0o2 ) {
      const vaxafa = tahalaqazK2fe === 0o1 ? KATASEHENI : SAHAXSEHENI;
      xafanitapu += xafanitapuH6tuni(vaxafa, stih2H6tuni);
      kataTahalaqaz(s2qenaKix2, { ...haku1o, vaxafa, xafanitapu });
    } else if ( tahalaqazK2fe === 0o3 ) {
      const puhaTif = tahalaqazK2ta % ( PUHATIF + PUHAKOZUTIF );
      s2qenaKix2.hate.position.y = puhaTif < PUHATIF ? puhaTif * ( PUHASEHENI - KOZUL6DA * puhaTif / 0o2 ) : 0o0;
      kataTahalaqaz(s2qenaKix2, { ...haku1o, qun2: puhaTif < PUHATIF, l6daK6h6: PUHASEHENI - KOZUL6DA * puhaTif });
    } else if ( tahalaqazK2fe === 0o4 ) {
      const vejaqoL6da = tahalaqazK2ta * VEJAQOSEHENI;
      cel2.position.y = -( vejaqoL6da % VEJAQOH6TUNI );
      kataTahalaqaz(s2qenaKix2, { ...haku1o, vejaqo: true, vejaqoL6da, vejaqoKa5ik: CEL2KA5IK });
    } else if ( tahalaqazK2fe === 0o5 || tahalaqazK2fe === 0o6 ) {
      kataTahalaqaz(s2qenaKix2, { ...haku1o, vaxafa: tahalaqazK2fe === 0o5 ? KATASEHENI / 0o2 : 0o0, kula: true, kulaTabe: tahalaqazK2fe === 0o6 });
    } else {
      kataTahalaqaz(s2qenaKix2, haku1o);
    }
  };

  const k2rei = ( stih2H6tuni: number, k2taKix2: number ): void => {
    tahalaqazK2rei(stih2H6tuni, k2taKix2);
    s2qenaKix2.hate.position.sub(tahalaqazCentro);
    cel2.position.x = ( CEL2KA5IK + VEJAQOJUFU ) * Math.sin(CEL2C2W2Q) - tahalaqazCentro.x;
  };

  function vetem2iTahalaqazCentro( k2fe: number ): void {
    const ciklo = k2fe === 0o3 ? PUHATIF + PUHAKOZUTIF : k2fe === 0o4 ? VEJAQOH6TUNI / VEJAQOSEHENI : 0o42/0o10;
    const paso = 0o30;
    const pasoH6tuni = ciklo / paso;
    tahalaqazCentro.set(0o0, 0o0, 0o0);
    tahalaqazK2ta = 0o0;
    s2qenaKix2.tahalaqazS2k61o.saxe = true;
    for ( let pasoK2fe = 0o0; pasoK2fe < paso; pasoK2fe++ ) {
      tahalaqazK2rei(pasoH6tuni, ( pasoK2fe + 0o1 ) * pasoH6tuni);
      tahalaqazCentro.addScaledVector(vefalTamc2kSost2(tahalaqazCentroTmp), 0o1 / paso);
    }
    tahalaqazCentro.sub(tamc2kSost2);
    // j͑ʃ'ɔ ɭl̀ᴜ ſ͕ɭɜ ⟅
    if ( k2fe === 0o4 ) tahalaqazCentro.z = 0o0;
    s2qenaKix2.tu5ekanit2banusaiK6h6 = 0o0;
    s2qenaKix2.tahalaqazS2k61o.saxe = true;
  }

  const kix2 = kf2CakamahaKix2({
    kfe, qena, catahaq, sost2, pal6,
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
      vetem2iTahalaqazCentro(tahalaqazK2fe);
      tahalaqazK2ta = 0o0;
      tahalaqazK2rei(0o0, 0o0);
      s2qenaKix2.hate.position.sub(tahalaqazCentro);
    },
    catsara( soqteHaxe: Soqte, haxe: TsaqHaxe, harWeh2: number,
      t2banu: number | readonly [ number, number ], sefiK2fe: number ): void {
      s2qenaKix2.catsaraSoqte(soqteHaxe);
      s2qenaKix2.catsaraTsaqHaxe(haxe);
      s2qenaKix2.catsara1aqWeh2(harWeh2);
      s2qenaKix2.catsara2banu(t2banu, sefiK2fe);
    },
  };
  return s2qenaKix2Hakama;
}
