// ≺⧼ }ʃɔ ſ͕ɭɹȝ ꞁȷ̀ᴜ }ʃꞇ ʌ ɽ͑ʃ'ᴜ ſ͕ɭᴜ 🍽️ ⧽≻
import * as THREE from "three";
import { KOFATERU } from "../kofa.js";
import { kf2Ts6f6 } from "./16f6.js";
import { kf2Fasw2d2 } from "./fasw2d2.js";
import { FOKS, TLAS } from "./vop2.js";
import type { MangxajxVop2 } from "./vop2.js";
import type { M7xEro } from "./hahunaq.js";

export function kf2Cageq(
  hate: THREE.Group,
  kantoKozonu: number,
  ksokoKozonu: number,
  kofa: { x: number; z: number }[] = []
): M7xEro[] {
  const hakek: M7xEro[] = [];
  const vop2De = ( ca3aq: string ): MangxajxVop2 => FOKS.find(havop2 => havop2.key === ca3aq) || TLAS.find(havop2 => havop2.key === ca3aq)!;
  const tlunakani = ( ca3aq: string, kanto: number, l6da: number, ksoko: number ) => {
    const havop2 = vop2De(ca3aq);
    const cakamaha = ca3aq.startsWith("fok") ? kf2Ts6f6(havop2) : kf2Fasw2d2(havop2);
    cakamaha.position.set(kanto, l6da, ksoko);
    hate.add(cakamaha);
    hakek.push({ kox2q: cakamaha, key: ca3aq, vop2: havop2, haxekuxa: new THREE.Vector3(kanto, l6da, ksoko), kob6cam2: false });
  };
  if ( kofa.length > 0o0 ) {
    const teruY = KOFATERU;
    const cageqCa3aq = [ "fok0", "tla0", "fok1", "tla1", "fok2", "tla2" ];
    kofa.forEach(( kofaSost2, kofaTsiq ) => {
      tlunakani(cageqCa3aq[( kofaTsiq * 0o2 ) % cageqCa3aq.length], kofaSost2.x - 0o1/0o10, teruY, kofaSost2.z);
      tlunakani(cageqCa3aq[( kofaTsiq * 0o2 + 0o1 ) % cageqCa3aq.length], kofaSost2.x + 0o1/0o10, teruY, kofaSost2.z);
    });
  } else {
    const cageqSost2: { haxekuxa: [ number, number, number ]; ca3aq: string }[] = [
      { haxekuxa: [ kantoKozonu + 0o15/0o40, 0o104/0o100, ksokoKozonu - 0o25/0o10 ], ca3aq: "fok0" },
      { haxekuxa: [ kantoKozonu + 0o11/0o10, 0o104/0o100, ksokoKozonu - 0o25/0o10 ], ca3aq: "fok2" },
      { haxekuxa: [ kantoKozonu + 0o17/0o10, 0o104/0o100, ksokoKozonu - 0o25/0o10 ], ca3aq: "tla2" },
      { haxekuxa: [ kantoKozonu + 0o35/0o10, 0o63/0o100, ksokoKozonu + 0o23/0o10 ], ca3aq: "fok1" },
      { haxekuxa: [ kantoKozonu + 0o41/0o10, 0o63/0o100, ksokoKozonu + 0o23/0o10 ], ca3aq: "tla0" },
    ];
    for ( const cageqHaxekuxa of cageqSost2 ) {
      const havop2 = vop2De(cageqHaxekuxa.ca3aq);
      const cakamaha = cageqHaxekuxa.ca3aq.startsWith("fok") ? kf2Ts6f6(havop2) : kf2Fasw2d2(havop2);
      cakamaha.position.set(cageqHaxekuxa.haxekuxa[0o0], cageqHaxekuxa.haxekuxa[0o1], cageqHaxekuxa.haxekuxa[0o2]);
      hate.add(cakamaha);
      hakek.push({ kox2q: cakamaha, key: cageqHaxekuxa.ca3aq, vop2: havop2,
        haxekuxa: new THREE.Vector3(...cageqHaxekuxa.haxekuxa), kob6cam2: false });
    }
  }
  return hakek;
}
