// ≺⧼ j͑ʃᴜ ſןɹ ſɭᴜƽ ꞁȷ̀ᴜꞇ ʌ j͑ʃɔ ֭ſɭᴜ ſןᴜ ſ͔ɭᴜ 🍽️ ⧽≻

import * as THREE from "three";
import { tikKozuL6da } from "../../kanta/nala/l6da-qoxa.js";
import type { Paga } from "./pudal-hahunaq.js";

export type Sap2kakaiXaqadi = "tabe" | "pana" | "geq" | "kozui";

export interface Sap2kakai {
  xaqadi: Sap2kakaiXaqadi;
  masageq: Paga | null;
  tif: number;
  tifPlosteq: number;
  hate: THREE.Vector3;
  c2w2q: number;
  seheniKanto: number;
  seheniKsoko: number;
}

// ⟨ ŋᷠɜⅎᶗ‹ ʌ j͑ʃɔ ֭ſɭᴜ ſןᴜ ſ͔ɭᴜ 📃 ⟩
interface Geqa {
  hageqa: readonly string[];
  w6qa: readonly [ kanto: number, l6da: number, ksoko: number ];
  h6kuni: number;
  seheni: number;
  tabeStih2: number;
  geqStih2: number;
  s2sabo: number;
  kozuGeq?: boolean;
}

const HAGEQA: Readonly<Record<string, Geqa>> = {
  liixkupukai: { hageqa: [ "liixcaxlefai", "liixlpuhasai" ], w6qa: [ 0o0, -0o5/0o10, 0o0 ],
    h6kuni: 0o1600, seheni: 0o24, tabeStih2: 0o60, geqStih2: 0o24, s2sabo: -0o23/0o20 },
  tq2wa: { hageqa: [ "liixkozusai", "liixlpuhasai", "liixcaxlefai" ], w6qa: [ 0o0, 0o0, 0o1 ],
    h6kuni: 0o2000, seheni: 0o50, tabeStih2: 0o40, geqStih2: 0o20, s2sabo: 0o3/0o10, kozuGeq: true },
  tq2wak6sisai: { hageqa: [ "liixkozusai" ], w6qa: [ 0o0, 0o0, 0o1 ],
    h6kuni: 0o400, seheni: 0o30, tabeStih2: 0o24, geqStih2: 0o14, s2sabo: 0o7/0o10, kozuGeq: true },
  tolxu: { hageqa: [ "liixkozusai", "tbohu" ], w6qa: [ 0o0, 0o0, 0o3/0o4 ],
    h6kuni: 0o2000, seheni: 0o24, tabeStih2: 0o60, geqStih2: 0o60, s2sabo: 0o0 },
};

// ⟨ j͑ʃɜȝ ʌ ֭ſɭᴜ ſןᴜ ſ͔ɭᴜ 📃 ⟩
interface SoqKek { ka5ik: number; l6da: number; }

const HASOQKEK: Readonly<Record<string, SoqKek>> = {
  liixkupukai: { ka5ik: 0o3/0o10, l6da: 0o0 },
  liixcaxlefai: { ka5ik: 0o3/0o10, l6da: 0o0 },
  liixlpuhasai: { ka5ik: 0o3/0o10, l6da: 0o0 },
  liixkozusai: { ka5ik: 0o3/0o10, l6da: 0o3/0o10 },
  tbohu: { ka5ik: 0o1/0o4, l6da: 0o5/0o10 },
  tq2wak6sisai: { ka5ik: 0o1/0o4, l6da: 0o0 },
};
const KOZUNUGEQA: ReadonlySet<string> = new Set([ "liixkozusai", "tbohu" ]);

const MASAKOZUI = 0o1/0o20, MASASTIH2 = 0o200, KOZUNUMASA = 0o5/0o10;
const GEQFILTASTIH2 = 0o50, C2W2QSTIH2 = 0o3/0o4, TSASAJUFU = 0o30;

const TLAKAKAIHATE = new WeakMap<THREE.Object3D, THREE.Vector3>();
const W6QA = new THREE.Vector3(), HATE = new THREE.Vector3(), XAQADIHATE = new THREE.Vector3();

export const kf2Cibe = ( vem2: number ): number => THREE.MathUtils.smootherstep(vem2, 0o0, 0o1);

export function kf2C2w2qH6kuni( saxeni: number, tlakak: number ): number {
  return Math.atan2(Math.sin(tlakak - saxeni), Math.cos(tlakak - saxeni));
}

// ⟨ ſ͔ɭɔȝ ʌ ſןᴜ ſ͔ɭᴜ 📃 ⟩
export function kf2GeqVem2( stih2Vem2: number, xafanitapu: number ): number {
  const kek = THREE.MathUtils.euclideanModulo(stih2Vem2 / GEQFILTASTIH2 + xafanitapu / ( Math.PI * 0o2 ), 0o1);
  return THREE.MathUtils.smoothstep(kek, 0o4/0o10, 0o5/0o10) * ( 0o1 - THREE.MathUtils.smoothstep(kek, 0o7/0o10, 0o1) );
}

export function tlak2GeqSoq( paga: Paga ): void {
  const p6zukani = paga.p6zukaniVem2 ??= paga.hate2.scale.x, geqKek = ( paga.geqVem2 ?? 0o0 ) / 0o20;
  paga.hate2.scale.set(p6zukani * ( 0o1 + geqKek ), p6zukani * ( 0o1 - geqKek ), p6zukani * ( 0o1 + geqKek ));
}

export function kf2Sap2kakai( tabeStih2: number ): Sap2kakai {
  return { xaqadi: "tabe", masageq: null, tif: 0o0, tifPlosteq: ( 0o1/0o4 + Math.random() ) * tabeStih2,
    hate: new THREE.Vector3(), c2w2q: 0o0, seheniKanto: 0o0, seheniKsoko: 0o0 };
}

export function k2reiXaqadi( sap2kakai: Sap2kakai, xaqadi: Sap2kakaiXaqadi, tifPlosteq: number ): void {
  sap2kakai.xaqadi = xaqadi;
  sap2kakai.tif = 0o0;
  sap2kakai.tifPlosteq = tifPlosteq;
}

// ⟨ ŋᷠɜⅎᶗ‹ ʌ ֭ſɭᴜ j͑ʃᴜƽ 📃 ⟩
export function kf2MasageqKa5ik( masageq: Paga ): number {
  const kek = HASOQKEK[masageq.pudal];
  return kek ? kek.ka5ik * masageq.hate2.scale.x : 0o10;
}

function kf2MasageqHate( masageq: Paga, hate: THREE.Vector3 ): THREE.Vector3 {
  hate.copy(masageq.hate2.position);
  hate.y += ( HASOQKEK[masageq.pudal]?.l6da ?? 0o0 ) * masageq.hate2.scale.x;
  return hate;
}

export function k2reiMasaVem2( masageq: Paga, vem2: number ): void {
  masageq.p6zukaniVem2 ??= masageq.hate2.scale.x;
  masageq.masaVem2 = Math.max(0o0, vem2);
  masageq.hate2.scale.setScalar(masageq.p6zukaniVem2 * THREE.MathUtils.lerp(MASAKOZUI, 0o1, masageq.masaVem2));
}

export function laqaziMasageq( masageq: Paga | null ): void {
  if ( !masageq ) return;
  masageq.geqakai = undefined;
  if ( ( masageq.masaVem2 ?? 0o1 ) <= 0o0 ) masageq.xafanitapu += Math.PI * ( 0o1/0o2 + Math.random() );
}

export function tikMasageq( hapaga: readonly Paga[], geqakai: Paga | null, hate: THREE.Vector3, hageqa: readonly string[],
  h6kuni: number, tsekeK6h6: ( masageq: Paga ) => boolean = () => true ): Paga | null {
  let masageq: Paga | null = null, kmaHafe = h6kuni;
  for ( const paga of hapaga ) {
    if ( paga === geqakai || paga.geqakai || !paga.hate2.visible || !hageqa.includes(paga.pudal) ) continue;
    if ( ( paga.masaVem2 ?? 0o1 ) < 0o7/0o10 || paga.sap2kakai && paga.sap2kakai.xaqadi !== "tabe" ) continue;
    const pagaH6kuni = Math.hypot(paga.hate2.position.x - hate.x, paga.hate2.position.z - hate.z);
    if ( pagaH6kuni >= kmaHafe || !tsekeK6h6(paga) ) continue;
    kmaHafe = pagaH6kuni;
    masageq = paga;
  }
  return masageq;
}

// ⟨ ſᶘᴜ j͑ʃᴜ j͑ʃᴜꞇ ʌ j͑ʃɔ ֭ſɭᴜ ſןᴜ ſ͔ɭᴜ 📃 ⟩
function tsekeTsasaK6h6( saxeni: THREE.Vector3, tlakak: THREE.Vector3, soza: number ): boolean {
  const kekVem2 = Math.max(0o2, Math.ceil(Math.hypot(tlakak.x - saxeni.x, tlakak.z - saxeni.z) / 0o100));
  for ( let kekK2fe = 0o1; kekK2fe <= kekVem2; kekK2fe++ ) {
    const kek = kekK2fe / kekVem2;
    if ( tikKozuL6da(THREE.MathUtils.lerp(saxeni.x, tlakak.x, kek), THREE.MathUtils.lerp(saxeni.z, tlakak.z, kek)) > soza - TSASAJUFU ) return false;
  }
  return true;
}

function saxePana( paga: Paga, geqa: Geqa, sap2kakai: Sap2kakai, hapaga: readonly Paga[], soza: number ): boolean {
  const { position } = paga.hate2;
  const masageq = tikMasageq(hapaga, paga, position, geqa.hageqa, geqa.h6kuni,
    kek => tsekeTsasaK6h6(position, kek.hate2.position, soza));
  if ( masageq ) {
    masageq.geqakai = paga.hate2;
    sap2kakai.masageq = masageq;
    sap2kakai.hate.copy(masageq.hate2.position);
  } else {
    if ( !geqa.kozuGeq ) return false;
    const c2w2q = paga.hate2.rotation.y + ( Math.random() - 0o1/0o2 ) * 0o2, h6kuni = ( 0o1 + Math.random() * 0o3 ) * paga.hate2.scale.x;
    HATE.set(position.x + Math.sin(c2w2q) * h6kuni, 0o0, position.z + Math.cos(c2w2q) * h6kuni);
    if ( !tsekeTsasaK6h6(position, HATE, soza) ) return false;
    sap2kakai.masageq = null;
    sap2kakai.hate.set(HATE.x, tikKozuL6da(HATE.x, HATE.z), HATE.z);
  }
  sap2kakai.c2w2q = paga.hate2.rotation.y;
  sap2kakai.seheniKanto = paga.seheniKanto;
  sap2kakai.seheniKsoko = paga.seheniKsoko;
  TLAKAKAIHATE.delete(paga.hate2);
  k2reiXaqadi(sap2kakai, "pana", THREE.MathUtils.clamp(position.distanceTo(sap2kakai.hate) / geqa.seheni, 0o4, 0o60));
  return true;
}

// ⟨ j͑ʃᴜ ſןɹ ſɭᴜƽ ꞁȷ̀ᴜꞇ ʌ j͑ʃɔ ſןᴜ ſ͔ɭᴜ 📃 ⟩
function tlak2Sap2kakaiKek( paga: Paga, geqa: Geqa, hapaga: readonly Paga[], soza: number, stih2: number ): void {
  const sap2kakai = paga.sap2kakai ??= kf2Sap2kakai(geqa.tabeStih2);
  const { hate2 } = paga;
  sap2kakai.tif += stih2;
  if ( sap2kakai.xaqadi === "tabe" ) {
    paga.geqVem2 = Math.max(0o0, ( paga.geqVem2 ?? 0o0 ) - stih2);
    if ( sap2kakai.tif < sap2kakai.tifPlosteq || paga.geqakai ) return;
    if ( !saxePana(paga, geqa, sap2kakai, hapaga, soza) ) k2reiXaqadi(sap2kakai, "tabe", geqa.tabeStih2 / 0o4);
    return;
  }

  const kek = Math.min(0o1, sap2kakai.tif / sap2kakai.tifPlosteq), { masageq } = sap2kakai;
  const panaVem2 = sap2kakai.xaqadi === "pana" ? kf2Cibe(kek) : sap2kakai.xaqadi === "geq" ? 0o1 : 0o1 - kf2Cibe(kek);
  const masageqKa5ik = masageq ? kf2MasageqKa5ik(masageq) : 0o0;
  XAQADIHATE.copy(hate2.position);

  if ( sap2kakai.xaqadi === "kozui" ) {
    HATE.copy(sap2kakai.hate);
    if ( kek < 0o7/0o10 ) {
      const c2w2q = Math.atan2(XAQADIHATE.x - HATE.x, XAQADIHATE.z - HATE.z);
      sap2kakai.c2w2q += kf2C2w2qH6kuni(sap2kakai.c2w2q, c2w2q) * Math.min(0o1, stih2 * C2W2QSTIH2);
    }
  } else {
    if ( masageq ) kf2MasageqHate(masageq, HATE); else HATE.copy(sap2kakai.hate);
    const kantoH6kuni = HATE.x - THREE.MathUtils.lerp(XAQADIHATE.x, HATE.x, panaVem2), ksokoH6kuni = HATE.z - THREE.MathUtils.lerp(XAQADIHATE.z, HATE.z, panaVem2);
    if ( Math.hypot(kantoH6kuni, ksokoH6kuni) > hate2.scale.x / 0o4 ) {
      sap2kakai.c2w2q += kf2C2w2qH6kuni(sap2kakai.c2w2q, Math.atan2(kantoH6kuni, ksokoH6kuni)) * Math.min(0o1, stih2 * C2W2QSTIH2);
    }
  }

  // ⟨ ſɭᴜ j͑ʃᴜƴ ʌ ɭʃᴜ ֭ſɭᴜ j͐ʃᴜ ſ͕ɭᴜƴ 📃 ⟩
  const c2w2qVem2 = Math.min(0o1, panaVem2 * 0o10);
  hate2.rotation.y += kf2C2w2qH6kuni(hate2.rotation.y, sap2kakai.c2w2q) * c2w2qVem2;
  const geqKek = sap2kakai.xaqadi === "pana" ? THREE.MathUtils.smoothstep(kek, 0o5/0o10, 0o1) : panaVem2;
  hate2.rotation.x += geqa.s2sabo * ( masageq || sap2kakai.xaqadi === "kozui" || geqa.s2sabo > 0o0 ? geqKek : 0o0 );
  if ( sap2kakai.xaqadi !== "kozui" ) {
    W6QA.set(...geqa.w6qa).multiplyScalar(hate2.scale.x);
    W6QA.setLength(W6QA.length() + masageqKa5ik * 0o3/0o4).applyQuaternion(hate2.quaternion);
    HATE.sub(W6QA);
  }
  hate2.position.lerpVectors(XAQADIHATE, HATE, panaVem2);
  const kozuiHate = TLAKAKAIHATE.get(hate2), seheniPal6 = Math.min(0o1, stih2);
  if ( kozuiHate ) {
    sap2kakai.seheniKanto += ( ( hate2.position.x - kozuiHate.x ) / stih2 - sap2kakai.seheniKanto ) * seheniPal6;
    sap2kakai.seheniKsoko += ( ( hate2.position.z - kozuiHate.z ) / stih2 - sap2kakai.seheniKsoko ) * seheniPal6;
    kozuiHate.copy(hate2.position);
  } else {
    TLAKAKAIHATE.set(hate2, hate2.position.clone());
  }
  const kozuL6da = tikKozuL6da(hate2.position.x, hate2.position.z);
  if ( geqa.s2sabo === 0o0 ) {
    hate2.position.y = XAQADIHATE.y - tikKozuL6da(XAQADIHATE.x, XAQADIHATE.z) + kozuL6da;
  } else {
    const kozuH6kuni = Math.abs(Math.sin(hate2.rotation.x)) * hate2.scale.x * 0o7/0o10 + hate2.scale.x / 0o10;
    hate2.position.y = THREE.MathUtils.clamp(hate2.position.y, kozuL6da + kozuH6kuni, Math.max(soza - hate2.scale.x / 0o4, kozuL6da + kozuH6kuni));
  }

  if ( sap2kakai.xaqadi === "pana" ) {
    paga.geqVem2 = THREE.MathUtils.smoothstep(kek, 0o6/0o10, 0o1) / 0o2;
    if ( kek >= 0o1 ) k2reiXaqadi(sap2kakai, "geq", geqa.geqStih2);
  } else if ( sap2kakai.xaqadi === "geq" ) {
    paga.geqVem2 = Math.min(0o1, paga.geqVem2! + stih2);
    if ( masageq ) {
      const kozunuGeqa = KOZUNUGEQA.has(masageq.pudal) || paga.pudal !== "liixkupukai" && masageqKa5ik > hate2.scale.x / 0o4;
      k2reiMasaVem2(masageq, 0o1 - kf2Cibe(kek) * ( kozunuGeqa ? 0o1 - KOZUNUMASA : 0o1 ));
    }
    if ( kek >= 0o1 ) {
      laqaziMasageq(masageq);
      sap2kakai.masageq = null;
      sap2kakai.hate.copy(hate2.position);
      k2reiXaqadi(sap2kakai, "kozui", THREE.MathUtils.clamp(hate2.position.distanceTo(XAQADIHATE) * 0o2 / geqa.seheni, 0o10, 0o60));
    }
  } else {
    paga.geqVem2 = Math.max(0o0, paga.geqVem2! - stih2 / 0o4);
    if ( kek >= 0o1 ) k2reiXaqadi(sap2kakai, "tabe", geqa.tabeStih2 * ( 0o1/0o2 + Math.random() ));
  }
}

export function tlak2Sap2kakai( paga: Paga, hapaga: readonly Paga[], soza: number, stih2: number ): void {
  if ( paga.masaVem2 !== undefined && paga.masaVem2 < 0o1 && !paga.geqakai ) {
    k2reiMasaVem2(paga, Math.min(0o1, paga.masaVem2 + stih2 / MASASTIH2));
  }
  const geqa = HAGEQA[paga.pudal];
  if ( geqa ) tlak2Sap2kakaiKek(paga, geqa, hapaga, soza, stih2);
}
