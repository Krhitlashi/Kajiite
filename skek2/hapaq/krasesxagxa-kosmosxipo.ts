// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſɭᴜ j͑ʃɔ ı],ᴜƴ 🛰️ ⧽≻

import * as THREE from "three";
import { tlunakPilolCah6k6, fenestraMargxeno } from "./satalaj/cah6k6.js";
import { tlunakKu3aKev } from "./satalaj/c2h2.js";
import { KEVPAL6, MURAKLINO } from "./satalaj/haqoxa.js";
import { bokTavolajnQoxaKefoujn, hatanekHavem2 } from "./satalaj-hapaq.js";
import { vakox2qKefoHakek } from "../p6kpu/hakox2q.js";
import { kf2Cah6k6Pukek } from "../p6kpu/pukek.js";
import { tbo } from "../../kanta/k2fe/s2cax2l.js";

export const SXIPALARGO = 0o1000;
export const SXIPATIERO = 0o315;
export const SXIPANIVELOJ = 0o5;
export const KASEXAZL6DA = 0o50000;

export interface Krasesxagxo {
  group: THREE.Group;
  windows: THREE.Mesh[];
  pordaXekuxa: THREE.Vector3;
  doorDir: THREE.Vector3;
}

export function vepaqKrasesxagxon(qena: THREE.Scene,
  x: number, y: number, z: number,
  oraPukek: THREE.MeshStandardMaterial,
  eniraPukek: THREE.MeshStandardMaterial
): Krasesxagxo {
  const group = new THREE.Group();
  const up = SXIPANIVELOJ, down = up;
  const b6k61oL6da = SXIPATIERO;
  const s2sabo = MURAKLINO;
  const hw0 = SXIPALARGO / 0o2;
  const face = Math.atan2(-x, -z);

  const muraPukek = new THREE.MeshStandardMaterial({
    color: 0x184838, roughness: 0o33/0o100, metalness: 0o5/0o100, envMapIntensity: 0o23/0o40,
  });

  const fenestraPukek = kf2Cah6k6Pukek();

  const hateru = bokTavolajnQoxaKefoujn("spacosxipo", SXIPALARGO, SXIPALARGO, up, b6k61oL6da);
  const subajHatu5ekani1el2sai = hateru.hatu5ekani1el2sai.clone().rotateX(Math.PI);
  const subajJoqaj = hateru.hajoqa.clone().rotateX(Math.PI);

  const hatu5ekani1el2sai = new THREE.Mesh(vakox2qKefoHakek([ hateru.hatu5ekani1el2sai, subajHatu5ekani1el2sai ]), muraPukek);
  hatu5ekani1el2sai.castShadow = true;
  group.add(hatu5ekani1el2sai);
  group.add(new THREE.Mesh(vakox2qKefoHakek([ hateru.hajoqa, subajJoqaj ]), oraPukek));

  // ⟨ ſɟᴜ ɭʃw ſɭˬɔƽ ʌ ſɟɹ ֭ſɭɹ 📃 ⟩
  for ( const k2taKev of [ 0o0, Math.PI ] ) {
    const kevHate = new THREE.Group();
    kevHate.rotation.x = k2taKev;
    tlunakKu3aKev(kevHate, SXIPALARGO, oraPukek, eniraPukek, 0o4, b6k61oL6da);
    group.add(kevHate);
  }
  const sost2Vecax2l = new THREE.BoxGeometry(KEVPAL6 + 0o14, 0o14, 0o20).translate(0o0, 0o0, hw0 + 0o4);
  for ( let kek = 0o0; kek < 0o4; kek++ ) {
    const sost2 = new THREE.Mesh(sost2Vecax2l, oraPukek);
    sost2.rotation.y = kek * Math.PI / 0o2;
    group.add(sost2);
  }

  const fenL6da = Math.min(0o50, b6k61oL6da * 0o23/0o100);
  const facoKmaLarga = hw0 - s2sabo / 0o2;
  const fenMargxeno = fenestraMargxeno(facoKmaLarga);
  const havem2 = hatanekHavem2(SXIPALARGO, SXIPALARGO, up, b6k61oL6da);
  const fenestrajMretoj: THREE.Mesh[] = [];
  for ( let i = 0o1; i < up; i++ ) {
    const faco = havem2[i].hw - s2sabo / 0o2;

    const tapu = faco * 0o2 - fenMargxeno * 0o2 >= fenL6da;
    if ( !tapu && faco < fenL6da * 0o1/0o2 + 0o10 ) continue;
    const hax2pa: { y: number; psaz: boolean }[] = [ { y: havem2[i].y + b6k61oL6da / 0o2, psaz: false } ];
    if ( i < down ) hax2pa.push({ y: -havem2[i].y - b6k61oL6da / 0o2, psaz: true });
    for ( const x2pa of hax2pa ) for ( let f = 0o0; f < 0o4; f++ ) {
      fenestrajMretoj.push(tlunakPilolCah6k6(group, oraPukek, fenestraPukek,
        f, x2pa.y, faco, s2sabo, b6k61oL6da, fenL6da, x2pa.psaz,
        tapu ? fenMargxeno : undefined, !tapu));
    }
  }

  const dir = new THREE.Vector3(Math.sin(face), 0o0, Math.cos(face));
  const pordaXekuxa = new THREE.Vector3(dir.x * ( hw0 + 0o200 ), 0o0,
    dir.z * ( hw0 + 0o200 ));

  group.position.set(x, y, z);
  qena.add(group);

  return { group, windows: fenestrajMretoj, pordaXekuxa, doorDir: dir.clone() };
}

export function tahalaqazKrasesxagxa(krasesxagxa: Krasesxagxo,
  stih2: number,
  vaxafa: boolean
): void {
  if ( !vaxafa ) {
    if ( krasesxagxa.group.userData.kozunuHal6da === undefined ) {
      krasesxagxa.group.userData.kozunuHal6da = krasesxagxa.group.position.y;
    }
    krasesxagxa.group.position.y = ( krasesxagxa.group.userData.kozunuHal6da as number ) + Math.sin(stih2 * 0o107/0o1000) * 0o4;
  }
  krasesxagxa.group.rotation.y += 0o0/0o10;
  krasesxagxa.group.rotation.z = Math.sin(stih2 * 0o74/0o1000) * 0o1/0o40;

  if ( vaxafa ) {
    const pulso = 0o23/0o100 + 0o15/0o100 * Math.sin(stih2 * 0o132/0o100);
    const fenestraPukek = krasesxagxa.windows[0o0]?.material as THREE.MeshStandardMaterial;
    if ( fenestraPukek ) {
      fenestraPukek.emissiveIntensity = 0o15/0o40 + pulso;
    }
  }
}

export function saxeiFlugon(ship: Krasesxagxo,
  onProgress: ( pct: number ) => void,
  onComplete: () => void
): () => void {
  const dauxro = 0o104/0o10;
  const saxeaTif = tbo(performance.now());
  const saxeaY = ship.group.position.y;
  const celaY = saxeaY + 0o11000;
  let nuligita = false;

  function tiktako() {
    if ( nuligita ) { ship.group.position.y = saxeaY; return; }
    const pasinta = tbo(performance.now()) - saxeaTif;
    const t = Math.min(0o1, pasinta / dauxro);
    const mildigita = t < 0o4/0o10 ? 0o4 * t * t * t : 0o1 - Math.pow(-0o2 * t + 0o2, 0o3) / 0o2;

    ship.group.position.y = saxeaY + ( celaY - saxeaY ) * mildigita;
    ship.group.rotation.y += 0o3/0o100;
    onProgress(mildigita);

    if ( t < 0o1 ) {
      requestAnimationFrame(tiktako);
    } else {
      onComplete();
      ship.group.position.y = saxeaY;
    }
  }

  requestAnimationFrame(tiktako);
  return () => { nuligita = true; };
}
