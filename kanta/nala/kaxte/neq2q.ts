// ≺⧼ ʃᴜ j͐ʃɹ ʌ }ʃɔ ſ͕ɭɹȝ 🗺️ ⧽≻

import * as THREE from "three";
import { vakox2qNalaKox2qCakamaha } from "../../../skek2/p6kpu/hakox2q.js";
import { vepaqPaq } from "../../../skek2/hapaq/satalaj-hapaq.js";
import { HAVEM2K2FE } from "../../../skek2/hapaq/satalaj/hahunaq.js";
import { PagaKanta, TemekKanta,
  vepaqNeq2qnPaga, vepaqNeq2qnTemek } from "../../../skek2/pudal/hapaga.js";
import { vepaqNeq2qHat6keq } from "../../../skek2/pudal/xa3e/hat6keq.js";
import { vepaqNeq2qXabe } from "../../../skek2/pudal/xa3e/haxabe.js";
import { vepaqTlexlefhxakai } from "../../../skek2/pudal/xa3e/3exlefhxakai.js";
import { vepaqTlexlefP2sa } from "../../../skek2/pudal/xa3e/3exlefp2sai.js";
import { vepaqQacel2 } from "../../../skek2/pudal/xa3e/halam2v/qacel2.js";
import { vepaqLarika } from "../../../skek2/pudal/xa3e/hataksal.js";
import { vepaqKekufxeso } from "../../../skek2/w2ta/kubes.js";
import { kf2S2tani, S2tani } from "../../../skek2/qa12ke/b6tem2-kas2kanta.js";
import { vepaqS2qena } from "../../../skek2/pudal/hamaz.js";
import type { S2qena } from "../../../skek2/pudal/hamaz.js";
import { vepaqKrasesxagxon, SXIPANIVELOJ, SXIPATIERO } from "../../../skek2/hapaq/krasesxagxa-kosmosxipo.js";
import type { Krasesxagxo } from "../../../skek2/hapaq/krasesxagxa-kosmosxipo.js";
import { vefalSoqte } from "../../../skek2/hasoqte/hasoqte.js";
import type { Neq2qObjekto } from "./hahunaq.js";

export function vepaqNeq2qnHatoxemani(
  qena: THREE.Scene,
  hazace: Neq2qObjekto[],
  l6daFn: ( raqa: number, kaq: number ) => number,
  tsasaSukf2q: ( raqa: number, kaq: number ) => boolean,
  tsasaVem2Fn: ( raqa: number, kaq: number ) => number,
  hapaga: PagaKanta,
  hatemek: TemekKanta,
  hanpco: S2qena[],
  hat6keqSak: S2tani[],
  oraPukek: THREE.MeshStandardMaterial,
  eniraPukek: THREE.MeshStandardMaterial,
  knasukf2qdalai: THREE.Mesh[],
): Krasesxagxo | null {
  const hatsaaf6k6k: Krasesxagxo[] = [];
  const ne3ak2Gefhacaht2 = new Set<THREE.Object3D>(qena.children);
  for ( const zace of hazace ) {
    const p6zukani = zace.p6zukani ?? 0o1;
    if ( zace.pudal === "lam2v" ) vepaqQacel2(qena, [ { raq: zace.x, kaq: zace.z, l6da: l6daFn(zace.x, zace.z), p6zukani } ]);
    else if ( zace.pudal === "taksal" ) vepaqLarika(qena, [ { raq: zace.x, kaq: zace.z, l6da: l6daFn(zace.x, zace.z), p6zukani } ]);
    else if ( zace.pudal === "tlexlefhxakai" ) vepaqTlexlefhxakai(qena, [ { raq: zace.x, kaq: zace.z, l6da: l6daFn(zace.x, zace.z), p6zukani } ]);
    else if ( zace.pudal === "tlexlefp2sai" ) vepaqTlexlefP2sa(qena, [ { raq: zace.x, kaq: zace.z, l6da: l6daFn(zace.x, zace.z), p6zukani } ]);
    else if ( zace.pudal === "t6keq" ) vepaqNeq2qHat6keq(qena, zace.x, zace.z, l6daFn, p6zukani, zace.s2sabo ?? -0o1);
    else if ( zace.pudal === "xabe" ) vepaqNeq2qXabe(qena, zace.x, zace.z, l6daFn, p6zukani, zace.xabePudal ?? 0o0);
    else if ( zace.pudal === "akvapaga" ) {
      if ( !tsasaSukf2q(zace.x, zace.z) ) continue;
      const b = vepaqNeq2qnPaga(qena, zace.pagapudal ?? 0o0, zace.x, zace.z, tsasaVem2Fn(zace.x, zace.z), p6zukani);
      if ( b ) hapaga.hapaga.push(b);
    } else if ( zace.pudal === "temek" ) {
      const p = vepaqNeq2qnTemek(qena, zace.x, zace.z, l6daFn, zace.cabole ?? 0o4, p6zukani);
      if ( p ) hatemek.hatemek.push(p);
    } else if ( zace.pudal === "npco" ) {
      const v = vefalSoqte(zace.soqte ?? 0o0);
      const s2qena = vepaqS2qena(v, ( zace.tsaqHaxe ?? 0o0 ) === 0o1 ? "saf" : "c2na1aq");
      const havem2 = l6daFn(zace.x, zace.z);
      s2qena.hate.position.set(zace.x, havem2, zace.z);
      s2qena.kap2.set(zace.x, havem2, zace.z);
      s2qena.natakatomasai.set(zace.x, havem2, zace.z);
      s2qena.hate.rotation.y = zace.s2sabo ?? 0o0;
      s2qena.kol2 = Math.random() * 0o104/0o10;
      s2qena.seheni = 0o25/0o100 + Math.random() * 0o17/0o100;
      qena.add(s2qena.hate);
      hanpco.push(s2qena);
    } else if ( zace.pudal === "s2kaj2" ) {
      if ( !tsasaSukf2q(zace.x, zace.z) ) continue;
      hat6keqSak.push(kf2S2tani(qena, zace.x, zace.z, zace.s2sabo ?? 0o0, oraPukek,
        tsasaVem2Fn(zace.x, zace.z), zace.haxe === "satala" ? "satala" : "kozunu"));
    } else if ( zace.pudal === "hxeuxfo" || zace.pudal === "hxeuxfoPa12" ) {
    } else if ( zace.pudal === "kekufxeso" ) {
      vepaqKekufxeso(qena, [ { x: zace.x, z: zace.z, s2sabo: zace.s2sabo ?? 0o0 } ], l6daFn, oraPukek);
    } else if ( zace.pudal === "spacosxipo" ) {
      const spacoSupraStacio = HAVEM2K2FE.ka5asexazxipo * ( 0o155/0o40 )
        + SXIPANIVELOJ * SXIPATIERO + 0o4;
      const spacoL6da = l6daFn(zace.x, zace.z) + spacoSupraStacio;
      hatsaaf6k6k.push(vepaqKrasesxagxon(qena, zace.x, spacoL6da, zace.z, oraPukek, eniraPukek));
    } else if ( zace.pudal === "qaman2" || zace.pudal === "kawuk2" || zace.pudal === "kap2"
        || zace.pudal === "geqqa" || zace.pudal === "kasafeo" || zace.pudal === "ka5asexaz" ) {
      const hunaq = zace.pudal === "ka5asexaz" ? "ka5asexazxipo" : zace.pudal;
      const havem2 = hunaq === "ka5asexazxipo" ? HAVEM2K2FE.ka5asexazxipo : hunaq === "qaman2" ? 0o7 : hunaq === "kawuk2" ? 0o10 : 0o4;
      const kakHaxekuxa = 0o10 * ( zace.p6zukani ?? 0o1 ), kakP2somani = kakHaxekuxa;
      vepaqPaq({
        x: zace.x, z: zace.z, type: hunaq, name: "zace",
        havem2, w: kakHaxekuxa, d: kakP2somani,
        b6k61oL6da: hunaq === "ka5asexazxipo" ? 0o155/0o40
          : hunaq === "kawuk2" ? 0o30/0o10 : hunaq === "kasafeo" ? 0o155/0o40 : 0o315/0o100,
        rot: zace.s2sabo ?? 0o0, diamond: true, h0: l6daFn(zace.x, zace.z),
        psaz: hunaq === "ka5asexazxipo" ? 0o0 : havem2, b6k61oL6daSub: 0o123/0o40,
      }, qena, knasukf2qdalai, l6daFn);
    }
  }

  const vetlaqotaj = new Set<THREE.Object3D>(knasukf2qdalai);
  const hamov = new Set<THREE.Object3D>();
  for ( const hatoxemani of hanpco ) hamov.add(hatoxemani.hate);
  for ( const b of hapaga.hapaga ) hamov.add(b.hate2);
  for ( const p of hatemek.hatemek ) hamov.add(p.hate2);
  for ( const xipo of hat6keqSak ) hamov.add(xipo.group);
  for ( const raqa of hatsaaf6k6k ) hamov.add(raqa.group);
  // Walls are drawn together too. The originals leave the scene but stay in knasukf2qdalai, where
  // clicks are tested against them.
  vakox2qNalaKox2qCakamaha(qena, qena.children.filter(zace => !ne3ak2Gefhacaht2.has(zace) && !hamov.has(zace)), {
    natakatomasai: 0o100, sakKek: true, kobeNe: true,
    ve3aq: ( mesh ) => !vetlaqotaj.has(mesh),
  });
  vakox2qNalaKox2qCakamaha(qena,
    qena.children.filter(zace => !ne3ak2Gefhacaht2.has(zace) && !hamov.has(zace)
      && zace.userData.kobeNe !== true), {
      natakatomasai: 0o100,
      sakKek: true,
      ve3aq: ( mesh ) => vetlaqotaj.has(mesh),
    });
  return hatsaaf6k6k.length ? hatsaaf6k6k[0o0] : null;
}
