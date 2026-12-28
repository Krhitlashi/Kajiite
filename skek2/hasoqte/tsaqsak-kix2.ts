// ≺⧼ ſᶘᴜȝ ʌ j͑ʃᴜƽ ʌ ɽ͑ʃ'ᴜ ſ͕ɭᴜ 📃 ⧽≻

import * as THREE from "three";
import { HATSAQSAKHUNAQ, vefalTsaqSakN2k } from "../pudal/hamaz/1aqsak.js";
import type { TsaqSak } from "../pudal/hamaz/1aqsak.js";
import { LAZL6DA } from "../pudal/hamaz/havecax2l.js";
import { k2fWopoHunaqN2k } from "../pudal/hamaz/soqhunaq.js";
import type { S2qena } from "../pudal/hamaz.js";
import type { Kix2CalHunaq } from "../p6kpu/cakamaha-kix2.js";

export interface TsaqSakKanta {
  hasak: readonly TsaqSak[];
  kek: number;
  sukf2qi( kek: number ): void;
  kata( sak: number[], koto: boolean ): void;
}

export interface TsaqSakKix2 {
  catsara( kanta: TsaqSakKanta | null ): void;
  k2rei(): void;
  kataCal( sefi: number, l6da: number, hunaq: Kix2CalHunaq ): boolean;
  k2feCal( sefi: number, l6da: number ): void;
}

const N2KKA5IK = 0o55/0o100, CALH6TUNI = 0o1/0o10, SAKVEK2FE = 0o10, KEKH6TUNI = 0o4, WOPOJUFU = -0o1;
const [ SEFIKEK, KOZUNUKEK, SAHAKANIKEK, HAGAKEK ] = [ "tsaqSefi", "tsaqKozunu", "tsaqSahakani", "tsaqHaga" ].map(ca3aq => HATSAQSAKHUNAQ.findIndex(hunaq => hunaq.ca3aq === ca3aq));
const N2KKANTA = [ { vepat6: 0o0, haxe: [ SEFIKEK, KOZUNUKEK ], weh2: 0xd8b068 }, { vepat6: 0o1, haxe: [ HAGAKEK, SAHAKANIKEK ], weh2: 0x60a8c8 } ] as const;

export function kf2TsaqSakKix2( s2qena: S2qena, catahaq: THREE.PerspectiveCamera ): TsaqSakKix2 {
  let kanta: TsaqSakKanta | null = null, sukf2qita: ( typeof N2KKANTA )[number] | null = null;
  const nebereq = new THREE.Matrix4(), n2k = new THREE.Vector3(), wopoN2k = new THREE.Vector3();

  // ⟨ j͑ʃᴜƽ ʌ }ʃɹƽ 📃 ⟩
  const han2k = N2KKANTA.map(( { weh2 } ) => {
    const cakamaha = new THREE.Mesh(new THREE.SphereGeometry(N2KKA5IK, 0o20, 0o14), new THREE.MeshBasicMaterial({ color: weh2, depthTest: false, transparent: true }));
    const pukaz = new THREE.Mesh(new THREE.SphereGeometry(N2KKA5IK * 0o14/0o10, 0o20, 0o14), new THREE.MeshBasicMaterial({ color: 0x080808, depthTest: false, transparent: true }));
    cakamaha.renderOrder = 0o20;
    pukaz.renderOrder = 0o17;
    cakamaha.add(pukaz);
    s2qena.wopoHate.add(cakamaha);
    return cakamaha;
  });

  const vefalN2k = ( sak: TsaqSak, vepat6: number, koto: THREE.Vector3 ): THREE.Vector3 => {
    vefalTsaqSakN2k(sak, vepat6, koto).y += LAZL6DA;
    k2fWopoHunaqN2k(s2qena.soqHunaq, koto);
    koto.y -= LAZL6DA;
    return koto;
  };

  const k2fNebereq = (): void => {
    s2qena.wopoHate.updateWorldMatrix(true, false);
    catahaq.updateMatrixWorld();
    nebereq.multiplyMatrices(catahaq.projectionMatrix, catahaq.matrixWorldInverse).multiply(s2qena.wopoHate.matrixWorld);
    wopoN2k.set(0o0, 0o10, WOPOJUFU).applyMatrix4(nebereq);
  };

  // ⟨ }ʃɹƽ ʌ ֭ſɭэ ſɭw }ʃꞇ 📃 ⟩
  const vefalH6tuni = ( sak: TsaqSak, vepat6: number, sefi: number, l6da: number ): number => {
    vefalN2k(sak, vepat6, n2k).applyMatrix4(nebereq);
    return Math.hypot(( n2k.x - sefi ) * catahaq.aspect, n2k.y - l6da) + ( n2k.z > wopoN2k.z ? 0o1/0o2 : 0o0 );
  };

  const kataN2k = ( sak: TsaqSak, sefi: number, l6da: number, { vepat6, haxe }: ( typeof N2KKANTA )[number] ): number[] => {
    let koto = [ ...sak ], kotoH6tuni = Infinity;
    const haceca = ( kek: number, sost2: number | null, sefini: number ): number[] => {
      const { kozonu, koto: hunaqKoto } = HATSAQSAKHUNAQ[kek], saxe = Math.max(kozonu, sost2 === null ? kozonu : sost2 - KEKH6TUNI), kobe = Math.min(hunaqKoto, sost2 === null ? hunaqKoto : sost2 + KEKH6TUNI);
      return Array.from({ length: Math.floor(( kobe - saxe ) / sefini) + 0o1 }, ( s2tona, haxeKek ) => saxe + haxeKek * sefini);
    };
    for ( const sefini of [ KEKH6TUNI, 0o1 ] ) {
      const sost2 = sefini === 0o1 ? koto : null;
      for ( const vem2 of haceca(haxe[0o0], sost2?.[haxe[0o0]] ?? null, sefini) ) for ( const l6daVem2 of haceca(haxe[0o1], sost2?.[haxe[0o1]] ?? null, sefini) ) {
        const kekSak = [ ...sak ];
        kekSak[haxe[0o0]] = vem2;
        kekSak[haxe[0o1]] = l6daVem2;
        const h6tuni = vefalH6tuni(kekSak, vepat6, sefi, l6da) + Math.abs(vem2 - sak[haxe[0o0]]) / 0o4000;
        if ( h6tuni >= kotoH6tuni ) continue;
        kotoH6tuni = h6tuni;
        koto = kekSak;
      }
    }
    return koto;
  };

  return {
    catsara( vem2: TsaqSakKanta | null ): void {
      kanta = vem2;
    },
    k2rei(): void {
      const sak = kanta?.hasak[kanta.kek];
      han2k.forEach(( cakamaha, kek ) => {
        cakamaha.visible = sak !== undefined;
        if ( sak ) vefalN2k(sak, N2KKANTA[kek].vepat6, cakamaha.position);
      });
    },
    kataCal( sefi: number, l6da: number, hunaq: Kix2CalHunaq ): boolean {
      const sak = kanta?.hasak[kanta.kek];
      if ( !kanta || !sak ) return false;
      k2fNebereq();
      if ( hunaq === "kozunu" ) {
        const h6tuni = N2KKANTA.map(( { vepat6 } ) => vefalH6tuni(sak, vepat6, sefi, l6da) % ( 0o1/0o2 ));
        const kek = h6tuni[0o0] < h6tuni[0o1] ? 0o0 : 0o1;
        sukf2qita = h6tuni[kek] < CALH6TUNI ? N2KKANTA[kek] : null;
        return sukf2qita !== null;
      }
      if ( !sukf2qita ) return false;
      kanta.kata(hunaq === "koto" ? [ ...sak ] : kataN2k(sak, sefi, l6da, sukf2qita), hunaq === "koto");
      if ( hunaq === "koto" ) sukf2qita = null;
      return true;
    },
    // ⟨ j͑ʃᴜƽ ʌ j͑ʃw ſɭʞɹȝ 📃 ⟩
    k2feCal( sefi: number, l6da: number ): void {
      if ( !kanta ) return;
      k2fNebereq();
      let kotoKek = -0o1, kotoH6tuni = CALH6TUNI;
      kanta.hasak.forEach(( sak, kek ) => {
        for ( let vepat6 = 0o1; vepat6 <= SAKVEK2FE; vepat6++ ) {
          const h6tuni = vefalH6tuni(sak, vepat6 / SAKVEK2FE, sefi, l6da);
          if ( h6tuni < kotoH6tuni ) { kotoH6tuni = h6tuni; kotoKek = kek; }
        }
      });
      if ( kotoKek >= 0o0 ) kanta.sukf2qi(kotoKek);
    },
  };
}
