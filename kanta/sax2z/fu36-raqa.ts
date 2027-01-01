// ≺⧼ ɽ͑ʃ'ᴜ ſ͕ɭᴜ ʌ ſȷw ſ̀ȷэ 📃 ⧽≻

import * as THREE from "three";
import type { C2h2Kanta } from "../../skek2/hapaq/hac2h2/hahunaq.js";
import type { VepaqSpec } from "../../skek2/hapaq/satalaj/hahunaq.js";
import { kuqaHaxes2waz } from "../../skek2/p6kpu/kuqa-kozu.js";
import { tsekeKozuKsaka } from "../../skek2/w2ta/k2n2ni.js";
import { tsekeQa12ke, type MangxajxVop2 } from "../../skek2/w2ta/m7x/vop2.js";
import { tbo } from "../k2fe/s2cax2l.js";
import type { K2n2niKanta } from "../nala/k2n2ni.js";
import { tikKozuL6da } from "../nala/l6da-qoxa.js";
import type { Caq2q } from "./caq2q.js";
import { kf2KozuTeru, type PiedaNala } from "./kata.js";
import type { Fu36Raqani, M7xKama } from "./m7x-kama.js";
import type { Masax2z, Supknu } from "./masax2z.js";

export const TS2NAH6KUNI = 0o14;
export const S2HAC2H6KUNI = 0o400;
export const S2HAC2L6DA = 0o600;
export const HAX2PAPLOSTEQ = 0o4000;
const HAX2PAVEPAT6 = 0o10;
const TS2NATIF = 0o1;
const VAXAFATIF = 0o1/0o4;
const VAXAFAH6KUNI = 0o1/0o10;
const PAQKANTO = 0o20;
const C2H2KANTO = 0o30;
const C2H2L6DA = 0o40;
const C2H2SUROK = 0o4;
const KOTOC2W2Q = new THREE.Vector3(0o0, -0o1, 0o0);
const SAP2SUROK = 0o30;
const SAKXOKA5IK = 0o1000;
const LAQAZIVEK2FE = 0o60;
const LAQAZIKA5IK = 0o44;
const LAQAZIKOZUNU = 0o14;
const LAQAZISEFINI = 0o3;

// ⟪ ſɭɜ ſɭ,w ʌ ı],ᴜȝ 📃 ⟫

export function kf2KozuHax2pa( masax2z: Masax2z, tikL6da: ( raqa: number, kaq: number ) => number ): THREE.Object3D {
  const kozuHax2pa = new THREE.Object3D(), kozunuN2k = new THREE.Vector3(), kotoN2k = new THREE.Vector3();
  kozuHax2pa.raycast = ( { ray, near, far }, haxes2waz ) => {
    if ( Math.hypot(ray.origin.x - masax2z.raqa.x, ray.origin.z - masax2z.raqa.z) > HAX2PAPLOSTEQ ) return;
    const plosteq = Math.min(far, near + HAX2PAPLOSTEQ), tikPsaz = ( h6kuni: number, n2k: THREE.Vector3 ): number => { ray.at(h6kuni, n2k); return n2k.y - tikL6da(n2k.x, n2k.z); };
    if ( tikPsaz(near, kozunuN2k) < 0o0 ) return;
    for ( let h6kuni = near; h6kuni < plosteq; h6kuni += HAX2PAVEPAT6 ) {
      if ( tikPsaz(Math.min(plosteq, h6kuni + HAX2PAVEPAT6), kotoN2k) > 0o0 ) continue;
      let saxe = h6kuni, koto = h6kuni + HAX2PAVEPAT6;
      for ( let kek = 0o0; kek < 0o6; kek++ ) if ( tikPsaz(( saxe + koto ) / 0o2, kotoN2k) > 0o0 ) saxe = ( saxe + koto ) / 0o2; else koto = ( saxe + koto ) / 0o2;
      haxes2waz.push({ distance: koto, point: ray.at(koto, new THREE.Vector3()), object: kozuHax2pa });
      return;
    }
  };
  return kozuHax2pa;
}

// ⟪ ɭ(ᴜ̭ꞇ 📃 ⟫

export type LaqaziKozu = ( raqa: THREE.Vector3 | null, ka5ik?: number, tikL6da?: ( raqa: number, kaq: number ) => number ) => void;

export function kf2LaqaziKozu( qena: THREE.Scene ): LaqaziKozu {
  const cecax2l = new THREE.BufferGeometry(), haxekuxa = new THREE.BufferAttribute(new Float32Array(LAQAZIVEK2FE * 0o6), 0o3);
  cecax2l.setAttribute("position", haxekuxa);
  cecax2l.setIndex(Array.from({ length: LAQAZIVEK2FE }, ( _, kek ) => {
    const saxe = kek * 0o2, koto = ( kek + 0o1 ) % LAQAZIVEK2FE * 0o2;
    return [ saxe, saxe + 0o1, koto, koto, saxe + 0o1, koto + 0o1 ];
  }).flat());
  const laqaziCax2l = new THREE.Mesh(cecax2l, new THREE.MeshBasicMaterial({ color: 0xa8e8e0, transparent: true, opacity: 0o6/0o10, depthTest: false, depthWrite: false, side: THREE.DoubleSide }));
  Object.assign(laqaziCax2l, { frustumCulled: false, visible: false, matrixAutoUpdate: false, renderOrder: 0o4 });
  qena.add(laqaziCax2l);

  return ( raqa, ka5ik = LAQAZIKA5IK, tikL6da = tikKozuL6da ) => {
    laqaziCax2l.visible = raqa !== null;
    if ( !raqa ) return;
    for ( let kek = 0o0; kek < LAQAZIVEK2FE * 0o2; kek++ ) {
      const tafkaq = ( kek >> 0o1 ) / LAQAZIVEK2FE * Math.PI * 0o2, h6kuni = ka5ik + ( kek & 0o1 ) * LAQAZISEFINI;
      const sefini = raqa.x + Math.cos(tafkaq) * h6kuni, kaq = raqa.z + Math.sin(tafkaq) * h6kuni;
      haxekuxa.setXYZ(kek, sefini, tikL6da(sefini, kaq) + 0o1, kaq);
    }
    haxekuxa.needsUpdate = true;
  };
}

export interface Fu36RaqaHasukf2qani {
  qa5esc2: HTMLCanvasElement;
  catahaq: THREE.PerspectiveCamera;
  qena: THREE.Scene;
  masax2z: Masax2z;
  c2h2Kanta: C2h2Kanta;
  hapat6: PiedaNala;
  knasukf2qdalai: THREE.Mesh[];
  k2n2niKanta: K2n2niKanta;
  caq2q: Caq2q;
  kozuQaqun2: boolean;
  m7xKama: M7xKama;
  tsekeKozuni: () => boolean;
}

export interface Fu36Raqa {
  tlak2(): void;
  tikRaqa(): Fu36Raqani | null;
}

interface Ts2na { ca3aq: number; sefini: number; l6da: number; tif: number; }

export function kf2Fu36Raqa( hasukf2qani: Fu36RaqaHasukf2qani ): Fu36Raqa {
  const { qa5esc2, catahaq, qena, masax2z, c2h2Kanta, hapat6: { hasap2 }, knasukf2qdalai, k2n2niKanta, caq2q, kozuQaqun2, m7xKama, tsekeKozuni } = hasukf2qani;

  const hax2pa = new THREE.Raycaster(), kotoHax2pa = new THREE.Raycaster(), caf2kN2k = new THREE.Vector2(), laqaziKozu = kf2LaqaziKozu(qena);
  const tikRaqaL6da = (): number => masax2z.surS2tani ? masax2z.surS2tani.kozunuHal6da : masax2z.raqa.y;
  const tikL6da = ( raqa: number, kaq: number ): number => kf2KozuTeru(hasap2, raqa, kaq, tikRaqaL6da()).hal6da;
  const kozuHax2pa = kf2KozuHax2pa(masax2z, tikL6da);

  let caf2k: { sefini: number; l6da: number } | null = null, ts2na: Ts2na | null = null;
  let ts2naRaqa: { raqa: THREE.Vector3; supknu: Supknu } | null = null;
  let raqani: THREE.Vector3 | null = null, sakxo = 0o0;
  const tlak2Sakxo = (): void => { sakxo = Math.floor(Math.random() * SAKXOKA5IK); };
  caq2q.registriVasaka(tlak2Sakxo);
  tlak2Sakxo();

  const tikMasax2zRaqa = (): THREE.Vector3 => masax2z.supknu === "c2h2" ? c2h2Kanta.currentGroup!.worldToLocal(masax2z.raqa.clone()) : masax2z.raqa;

  // ⟪ ı],ᴜȝ ʌ ſɟᴜ }ʃɹƽ 📃 ⟫

  // ⟨ ſ͕ɭᴜ ŋᷠɹ ʌ ŋᷠᴜ j͑ʃᴜ ı],ɹƴ 📃 ⟩
  function k2reiH6kuni( raqa: THREE.Vector3 | null, masax2zRaqa: THREE.Vector3, c2w2q: THREE.Vector3 ): THREE.Vector3 {
    const sefini = raqa ? raqa.x - masax2zRaqa.x : c2w2q.x, kaq = raqa ? raqa.z - masax2zRaqa.z : c2w2q.z, h6kuni = Math.hypot(sefini, kaq);
    if ( raqa && h6kuni <= S2HAC2H6KUNI ) return raqa;
    const p6zukani = S2HAC2H6KUNI / Math.max(h6kuni, 0o1/0o1000);
    return new THREE.Vector3(masax2zRaqa.x + sefini * p6zukani, raqa?.y ?? masax2zRaqa.y, masax2zRaqa.z + kaq * p6zukani);
  }

  // ⟨ ɭʃᴜ ɭl̀ɹ ʌ ɭʃɔ 📃 ⟩
  function tikC2h2Haxes2waz( c2h2Hax2pa: THREE.Raycaster ): THREE.Intersection | null {
    const ham7x = new Set<THREE.Object3D>(c2h2Kanta.m7x.map(ero => ero.kox2q));
    return c2h2Hax2pa.intersectObject(c2h2Kanta.currentGroup!).find(( { object: oxemani } ) => {
      if ( !( oxemani as THREE.Mesh ).isMesh ) return false;
      for ( let hate: THREE.Object3D | null = oxemani; hate; hate = hate.parent ) if ( !hate.visible || ham7x.has(hate) ) return false;
      return true;
    }) ?? null;
  }

  function tikC2h2Qan2(): THREE.Vector3 {
    const hate = c2h2Kanta.currentGroup!, { ray: { direction: c2w2q } } = hax2pa, haxes2waz = tikC2h2Haxes2waz(hax2pa);
    const qan2 = haxes2waz && haxes2waz.point.clone().addScaledVector(c2w2q, -C2H2SUROK);
    return hate.worldToLocal(k2reiH6kuni(qan2, masax2z.raqa, c2w2q).clone());
  }

  function tikQan2( sefini: number, l6da: number ): THREE.Vector3 {
    const { left, top, width, height } = qa5esc2.getBoundingClientRect(), { direction: c2w2q } = hax2pa.ray;
    hax2pa.setFromCamera(caf2kN2k.set(( sefini - left ) / width * 0o2 - 0o1, 0o1 - ( l6da - top ) / height * 0o2), catahaq);
    if ( masax2z.supknu === "c2h2" ) return tikC2h2Qan2();
    const hapaqTsiike = knasukf2qdalai.filter(( { userData } ) => {
      const { x, z, w, d } = userData.spec as VepaqSpec;
      return Math.hypot(x - masax2z.raqa.x, z - masax2z.raqa.z) < HAX2PAPLOSTEQ + w + d;
    });
    const haxes2waz = kuqaHaxes2waz(hax2pa, [ ...hapaqTsiike, kozuHax2pa ], catahaq.position)[0o0], raqa = haxes2waz?.point.clone() ?? null;
    if ( raqa && haxes2waz.object !== kozuHax2pa ) raqa.addScaledVector(new THREE.Vector3(c2w2q.x, 0o0, c2w2q.z).normalize(), -PAQKANTO);
    return k2reiH6kuni(raqa, masax2z.raqa, c2w2q);
  }

  // ⟪ ſɭɜ ſɭ,w ʌ ſȷw ſ̀ȷэ 📃 ⟫

  function tikC2h2Kozu( qan2: THREE.Vector3 ): THREE.Vector3 | null {
    const { hakozu, boho } = c2h2Kanta, kozu = hakozu.filter(kek => kek.y <= qan2.y + C2H2L6DA).sort(( xaqadi, p2sadi ) => p2sadi.y - xaqadi.y)[0o0];
    if ( !kozu || boho && Math.hypot(qan2.x, qan2.z) < boho.rEkster ) return null;
    const tikKanto = ( vem2: number, kanto: number ): number => Math.max(C2H2KANTO - kanto, Math.min(kanto - C2H2KANTO, vem2));
    const raqa = new THREE.Vector3(tikKanto(qan2.x, kozu.hw), qan2.y, tikKanto(qan2.z, kozu.hd)), hate = c2h2Kanta.currentGroup!;
    kotoHax2pa.set(hate.localToWorld(raqa.clone()), KOTOC2W2Q);
    const haxes2waz = tikC2h2Haxes2waz(kotoHax2pa);
    raqa.y = haxes2waz ? Math.max(kozu.y, hate.worldToLocal(haxes2waz.point).y) : kozu.y;
    return raqa;
  }

  function tikKataKozu( qan2: THREE.Vector3 ): THREE.Vector3 | null {
    const surok = hasap2.kf2Kolizionsai(qan2.x, qan2.z), surokH6kuni = Math.hypot(surok.x - qan2.x, surok.z - qan2.z);
    const p6zukani = surokH6kuni > SAP2SUROK ? 0o1 - SAP2SUROK / surokH6kuni : 0o0;
    const sefini = qan2.x + ( surok.x - qan2.x ) * p6zukani, kaq = qan2.z + ( surok.z - qan2.z ) * p6zukani;
    const raqaL6da = tikRaqaL6da(), l6da = tikL6da(sefini, kaq);
    return Math.abs(l6da - raqaL6da) < S2HAC2L6DA ? new THREE.Vector3(sefini, l6da, kaq) : null;
  }

  function tikRaqani( vop2: MangxajxVop2 ): THREE.Vector3 {
    if ( ts2naRaqa && ( ts2naRaqa.supknu !== masax2z.supknu || ts2naRaqa.raqa.distanceTo(tikMasax2zRaqa()) > S2HAC2H6KUNI * 0o2 ) ) ts2naRaqa = null;
    const qan2 = ts2naRaqa?.raqa ?? ( caf2k ? tikQan2(caf2k.sefini, caf2k.l6da) : null );
    return qan2 && ( masax2z.supknu === "c2h2" ? tikC2h2Kozu(qan2) : tikKataKozu(qan2) ) || m7xKama.tikTeruRaqa(vop2);
  }

  // ⟪ ſᶘɹ }ʃᴜ j͐ʃ 📃 ⟫

  qa5esc2.addEventListener("pointermove", ( cal ) => {
    if ( cal.pointerType === "touch" ) return;
    caf2k = { sefini: cal.clientX, l6da: cal.clientY };
    ts2naRaqa = null;
  });
  qa5esc2.addEventListener("pointerdown", ( cal ) => {
    if ( cal.pointerType !== "touch" ) return;
    ts2na = ts2na ? null : { ca3aq: cal.pointerId, sefini: cal.clientX, l6da: cal.clientY, tif: cal.timeStamp };
  });
  window.addEventListener("pointermove", ( cal ) => {
    if ( ts2na?.ca3aq === cal.pointerId && Math.hypot(cal.clientX - ts2na.sefini, cal.clientY - ts2na.l6da) > TS2NAH6KUNI ) ts2na = null;
  });
  window.addEventListener("pointercancel", () => { ts2na = null; });
  window.addEventListener("pointerup", ( cal ) => {
    if ( ts2na?.ca3aq !== cal.pointerId ) return;
    if ( tbo(cal.timeStamp - ts2na.tif) < TS2NATIF && m7xKama.tsekeFu36() ) {
      ts2naRaqa = { raqa: tikQan2(ts2na.sefini, ts2na.l6da), supknu: masax2z.supknu };
      caf2k = null;
    }
    ts2na = null;
  });

  // ⟨ ſɭᴜ ɭʃᴜ ʌ ŋᷠᴜ j͑ʃᴜ ı],ɹƴ 📃 ⟩
  const sost2Raqa = new THREE.Vector3(Infinity, 0o0, Infinity);
  let vaxafaTif = -Infinity;
  function tsekeVaxafa(): boolean {
    const tif = tbo(performance.now());
    if ( Math.hypot(masax2z.raqa.x - sost2Raqa.x, masax2z.raqa.z - sost2Raqa.z) > VAXAFAH6KUNI ) vaxafaTif = tif;
    sost2Raqa.copy(masax2z.raqa);
    return tif - vaxafaTif < VAXAFATIF;
  }

  function tlak2(): void {
    const vop2 = caq2q.tikCaq2qte(caq2q.tikSukf2qita())?.vop2, c2h2 = masax2z.supknu === "c2h2";
    raqani = vop2 && tsekeQa12ke(vop2) && m7xKama.tsekeFu36() ? tikRaqani(vop2) : null;
    const vaxafa = tsekeVaxafa(), laqazini = vaxafa || tsekeKozuni() ? null : raqani, kozu = !c2h2 && vop2 !== undefined && tsekeKozuKsaka(vop2.key);
    if ( !laqazini || kozu ) {
      k2n2niKanta.laqaziFu36(null);
      laqaziKozu(kozuQaqun2 ? null : laqazini);
      return;
    }
    const fu36ni = k2n2niKanta.laqaziFu36(vop2!.key, laqazini, sakxo, c2h2 ? c2h2Kanta.currentGroup!.matrixWorld : undefined);
    if ( !fu36ni ) { laqaziKozu(null); return; }
    const laqaziKa5ik = Math.max(LAQAZIKOZUNU, Math.min(LAQAZIKA5IK, fu36ni.ka5ik));
    laqaziKozu(fu36ni.raqa, laqaziKa5ik, ( raqa, kaq ) => {
      const l6da = c2h2 ? fu36ni.raqa.y : tikL6da(raqa, kaq);
      return Math.abs(l6da - fu36ni.raqa.y) < laqaziKa5ik / 0o2 ? l6da : fu36ni.raqa.y;
    });
  }

  return { tlak2, tikRaqa: () => raqani && { raqa: raqani.clone(), sakxo } };
}
