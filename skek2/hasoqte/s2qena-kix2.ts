// ≺⧼ j͑ʃɜȝ ʌ ſɭꞇ ı],ɹ 📃 ⧽≻

import * as THREE from "three";
import { HASOQTE } from "./hasoqte.js";
import type { Soqte, TsaqHaxe } from "./hasoqte.js";
import { vepaqS2qena, kataTahalaqaz } from "../pudal/hamaz.js";
import type { S2qena } from "../pudal/hamaz.js";
import { kf2CakamahaKix2 } from "../p6kpu/cakamaha-kix2.js";
import { kf2KixQena } from "./kix2.js";

export interface S2qenaKix2 {
  kfe: HTMLDivElement;
  h6w6i( kix2Hate: HTMLElement ): void;
  kobe(): void;
  tahalaqaz( k2feP2sa: number ): void;
  catsara( soqteHaxe: Soqte, haxe: TsaqHaxe, harWeh2: number,
    t2banu: number | readonly [ number, number ], sefiK2fe: number ): void;
}

const TAHALAQAZKOL2 = 0o6;

export function kf2S2qenaKix2(): S2qenaKix2 {
  const kfe = document.createElement("div");

  const qena = kf2KixQena();

  const s2qenaKix2 = vepaqS2qena(HASOQTE[0o0], "c2na1aq", 0o1);
  qena.add(s2qenaKix2.hate);

  kataTahalaqaz(s2qenaKix2, 0o0, 0o0, 0o27/0o1000, 0o0, 0o0, 0o0, 0o0);
  s2qenaKix2.hate.updateMatrixWorld(true);
  const h6kuni = new THREE.Box3().setFromObject(s2qenaKix2.hate);
  const sost2 = h6kuni.getCenter(new THREE.Vector3());
  const pal6 = h6kuni.getSize(new THREE.Vector3());
  const catahaq = new THREE.PerspectiveCamera(0o36, 0o1, 0o1/0o200, 0o100);
  catahaq.position.set(sost2.x, sost2.y + pal6.y * 0o4/0o100,
    sost2.z + pal6.y * 0o25/0o10);
  catahaq.lookAt(sost2);

  let tahalaqazK2fe = 0o0;
  let tahalaqazK2ta = 0o0;
  const tahalaqazCentro = new THREE.Vector3();
  const tahalaqazCentroTmp = new THREE.Vector3();
  const tahalaqazCentroBox = new THREE.Box3();

  const tahalaqazK2rei = ( stih2H6tuni: number, k2taKix2: number ): void => {
    s2qenaKix2.hate.position.set(0o0, 0o0, 0o0);
    s2qenaKix2.hate.rotation.x = 0o0;
    s2qenaKix2.hate.rotation.z = 0o0;
    if ( tahalaqazK2fe === 0o1 || tahalaqazK2fe === 0o2 ) {
      tahalaqazK2ta += stih2H6tuni * ( tahalaqazK2fe === 0o1 ? 0o113/0o100 : 0o15/0o10 );
      kataTahalaqaz(s2qenaKix2, tahalaqazK2ta, 0o1, stih2H6tuni,
        tahalaqazK2fe === 0o2 ? 0o1 : 0o0, 0o0, k2taKix2, 0o0);
    } else if ( tahalaqazK2fe === 0o3 ) {
      tahalaqazK2ta += stih2H6tuni * 0o15/0o10;
      kataTahalaqaz(s2qenaKix2, tahalaqazK2ta, 0o1, stih2H6tuni, 0o0, 0o0, k2taKix2, 0o1);
      s2qenaKix2.hate.position.y += Math.max(0o0, Math.sin(tahalaqazK2ta)) * 0o3/0o10;
    } else if ( tahalaqazK2fe === 0o4 ) {
      tahalaqazK2ta += stih2H6tuni * 0o113/0o100;
      kataTahalaqaz(s2qenaKix2, 0o0, 0o3/0o5, stih2H6tuni, 0o0, 0o1, k2taKix2, 0o0, 0o0);
      s2qenaKix2.hate.position.y += Math.sin(tahalaqazK2ta * 0o2) * 0o2/0o100;
    } else if ( tahalaqazK2fe === 0o5 ) {
      tahalaqazK2ta += stih2H6tuni * 0o113/0o100;
      kataTahalaqaz(s2qenaKix2, 0o0, 0o1, stih2H6tuni, 0o0, 0o1, k2taKix2, 0o0, 0o1);
      s2qenaKix2.hate.position.y += Math.sin(tahalaqazK2ta) * 0o5/0o100;
    } else {
      kataTahalaqaz(s2qenaKix2, 0o0, 0o0, stih2H6tuni, 0o0, 0o0, k2taKix2, 0o0, 0o0);
    }
  };

  const k2rei = ( stih2H6tuni: number, k2taKix2: number ): void => {
    tahalaqazK2rei(stih2H6tuni, k2taKix2);
    s2qenaKix2.hate.position.sub(tahalaqazCentro);
  };

  function vetem2iTahalaqazCentro( k2fe: number ): void {
    const ciklo = k2fe === 0o2 || k2fe === 0o3
      ? Math.PI * 0o2 / ( 0o15/0o10 )
      : k2fe === 0o0 ? 0o42/0o10 : Math.PI * 0o2 / ( 0o113/0o100 );
    const paso = 0o30;
    const pasoH6tuni = ciklo / paso;
    tahalaqazCentro.set(0o0, 0o0, 0o0);
    tahalaqazK2ta = 0o0;
    for ( let pasoK2fe = 0o0; pasoK2fe < paso; pasoK2fe++ ) {
      tahalaqazK2rei(pasoH6tuni, ( pasoK2fe + 0o1 ) * pasoH6tuni);
      s2qenaKix2.hate.updateMatrixWorld(true);
      tahalaqazCentroBox.setFromObject(s2qenaKix2.hate);
      tahalaqazCentro.addScaledVector(tahalaqazCentroBox.getCenter(tahalaqazCentroTmp), 0o1 / paso);
    }
    tahalaqazCentro.sub(sost2);
    s2qenaKix2.tu5ekanit2banusaiK6h6 = 0o0;
    s2qenaKix2.vaxafaKozunu.set(Number.NaN, Number.NaN, Number.NaN);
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
