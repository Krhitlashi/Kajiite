// ≺⧼ ɭʃɘɹ ſɭᴜ ʌ ſ͔ɭᴜ ſᶘᴜ 📃 ⧽≻

import * as THREE from "three";
import { bs2, l6da, tsasaVem2, tsekeC2h2Nala } from "../../../kanta/nala/mut6q-soza.js";
import { SKULPTA, SKULPTAORIGINO, SKULPTAPASO } from "../../../kanta/mut6q-havop2/kxe.js";
import { nalaK2ma } from "../../../kanta/mut6q-havop2/3ohk2ni52sai.js";
import type { Tp2kaPudal } from "./tp2ka-kefo.js";
import { vepaqKuntoqu } from "./kuntoqu.js";
import { vepaqF2m2su } from "./f2m2su.js";
import { vepaqSozasu } from "./sozasu.js";
import { vepaqTintaj2su } from "./tintaj2su.js";
import { vepaqM2m2Tom6ni } from "./m2m2.js";
import { vepaqVehposu } from "./vehposu.js";

export interface Tp2kaPaga {
  hate: THREE.Group;
  pudal: Tp2kaPudal;
  kefoKanto: number;
  kefoKsoko: number;
  kefoL6da: number;
  tafaq: number;
  xafanitapu: number;
  seheni: number;
}

export interface Tp2kaKanta {
  paga: Tp2kaPaga[];
}

const TP2KAPAGAUNUOJ = 0o10;

export function vepaqTp2kaNala( qena: THREE.Scene,
  tseke: ( ksaka: string ) => boolean ): Tp2kaKanta {
  const paga: Tp2kaPaga[] = [];
  const sakxo = nalaK2ma();
  const vepaqOxemani: { ksaka: string; vepaq: () => Tp2kaPudal }[] = [
    { ksaka: "pudalTp2kaKuntoqu", vepaq: vepaqKuntoqu },
    { ksaka: "pudalTp2kaF2m2su", vepaq: vepaqF2m2su },
    { ksaka: "pudalTp2kaSozasu", vepaq: vepaqSozasu },
    { ksaka: "pudalTp2kaTintaj2su", vepaq: vepaqTintaj2su },
    { ksaka: "pudalTp2kaM2m2", vepaq: () => vepaqM2m2Tom6ni(sakxo) },
    { ksaka: "pudalTp2kaVehposu", vepaq: vepaqVehposu },
  ].filter(kek => tseke(kek.ksaka));
  if ( vepaqOxemani.length === 0o0 ) return { paga };

  const kandidatoj: { kanto: number; ksoko: number; l6da: number }[] = [];
  for ( let kradoKek = 0o0; kradoKek < SKULPTA; kradoKek++ ) {
    for ( let kradoL6da = 0o0; kradoL6da < SKULPTA; kradoL6da++ ) {
      const kanto = SKULPTAORIGINO[0o0] + kradoKek * SKULPTAPASO;
      const ksoko = SKULPTAORIGINO[0o1] + kradoL6da * SKULPTAPASO;
      if ( bs2(kanto, ksoko) !== "iikzehziisla" || !tsekeC2h2Nala(kanto, ksoko) ) continue;
      const akvaL6da = tsasaVem2(kanto, ksoko);
      const grundoL6da = l6da(kanto, ksoko);
      if ( akvaL6da - grundoL6da < 0o100 ) continue;
      kandidatoj.push({ kanto, ksoko, l6da: akvaL6da });
    }
  }
  if ( kandidatoj.length === 0o0 ) return { paga };

  const elektitaj: { kanto: number; ksoko: number; l6da: number }[] = [];
  let provo = 0o0;
  while ( elektitaj.length < 0o10 && provo < 0o600 ) {
    provo++;
    const kandidato = kandidatoj[( sakxo() * kandidatoj.length ) | 0o0];
    const proksime = elektitaj.some(kek =>
      Math.abs(kek.kanto - kandidato.kanto) + Math.abs(kek.ksoko - kandidato.ksoko) < 0o4000);
    if ( proksime ) continue;
    elektitaj.push(kandidato);
  }

  for ( let k2fe = 0o0; k2fe < elektitaj.length; k2fe++ ) {
    const kandidato = elektitaj[k2fe];
    const vepaq = vepaqOxemani[k2fe % vepaqOxemani.length].vepaq;
    const pudal = vepaq();
    const hate = new THREE.Group();
    hate.add(pudal.hate);
    hate.scale.setScalar(TP2KAPAGAUNUOJ);
    const l6daAkva = kandidato.l6da - 0o40;
    hate.position.set(kandidato.kanto, l6daAkva, kandidato.ksoko);
    // ⟨ ı],ɔ ſɭᴜȝ ʌ ſɭɜ ɭʃɜ ɽ͑ʃ'ᴜȝ ꞁȷ̀ᴜꞇ 📃 ⟩
    const cet2H6kuni = ( pudal.sahakani ?? 0o0 ) / 0o2 * TP2KAPAGAUNUOJ + 0o40;
    let tafaq = sakxo() * Math.PI * 0o2;
    for ( let tafaqK2fe = 0o0; pudal.sahakani && tafaqK2fe < 0o10; tafaqK2fe++ ) {
      const kantoC2w2q = Math.cos(tafaq) * cet2H6kuni, ksokoC2w2q = -Math.sin(tafaq) * cet2H6kuni;
      if ( [ 0o1, -0o1 ].every(c2w2q => {
        const kanto = kandidato.kanto + kantoC2w2q * c2w2q, ksoko = kandidato.ksoko + ksokoC2w2q * c2w2q;
        return l6daAkva - l6da(kanto, ksoko) > 0o20;
      }) ) break;
      tafaq += Math.PI / 0o10;
    }
    hate.rotation.y = tafaq;
    qena.add(hate);
    paga.push({
      hate, pudal,
      kefoKanto: kandidato.kanto,
      kefoKsoko: kandidato.ksoko,
      kefoL6da: l6daAkva,
      tafaq,
      xafanitapu: sakxo() * Math.PI * 0o2,
      seheni: 0o154/0o1000 + sakxo() * 0o116/0o1000,
    });
  }
  return { paga };
}

let tp2kaTlak2Stih2 = -Infinity;

export function tlak2Tp2kaNala( kanta: Tp2kaKanta, stih2: number ): void {
  const deformi = stih2 < tp2kaTlak2Stih2 || stih2 - tp2kaTlak2Stih2 >= 0o55/0o1000;
  if ( deformi ) tp2kaTlak2Stih2 = stih2;
  for ( const kek of kanta.paga ) {
    if ( !kek.hate.visible ) continue;
    const xafanitapu = stih2 * kek.seheni + kek.xafanitapu;
    kek.hate.position.x = kek.kefoKanto + Math.sin(xafanitapu) * 0o120;
    kek.hate.position.z = kek.kefoKsoko + Math.cos(xafanitapu * 0o1/0o2) * 0o100;
    kek.hate.position.y = kek.kefoL6da + Math.sin(xafanitapu * ( 0o1 + 0o4/0o10 )) * 0o3;
    kek.hate.rotation.y = kek.tafaq + Math.sin(xafanitapu * 0o1/0o2) * 0o2/0o10;
    if ( deformi ) kek.pudal.tlak2(stih2 + kek.xafanitapu * 0o211/0o100);
  }
}
