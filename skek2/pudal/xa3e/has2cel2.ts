// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ֭ſɭᴜ j͑ʃɹ ſɟɔ j͐ʃɹ 📃 ⧽≻

import * as THREE from "three";
import { qumuAsfaSlafCac2sex, T6FSLAFCEPUVEK2FE, T6FSLAFMAHA, T6FSLAFTAPUVEK2FE } from "../../p6kpu/cac2sex/asfa-s2cel2.js";
import { kf2AsfaSlafK2w2kCac2sex } from "../../p6kpu/cac2sex/asfa-s2cel2-tok.js";
import { kf2AsfanSlafCac2sex, slafSefiniP6zukani } from "../../p6kpu/cac2sex/asfa-slaf.js";
import { kf2Bufehazace, vakox2qDuKefoHakek } from "../../p6kpu/hakox2q.js";

export interface Sost2cel2saiKu1o {
  tanekVem2: number;
  slafTanek: number[];
  kozuTanek: number;
  kozuKa5ik: number;
  sozaKa5ik: number;
  zezVem2: number;
}

const SOST2CEL2SAIVEK2FE = 0o40;

const SOST2CEL2SAISOZAL6DA = 0o7/0o10;
export function sost2cel2saiSozaS2qena(l6daP6zukani: number): number {
  if ( l6daP6zukani <= SOST2CEL2SAISOZAL6DA ) return 0o1;
  const sozaP6zukani = Math.min(0o1, ( l6daP6zukani - SOST2CEL2SAISOZAL6DA ) / ( 0o1 - SOST2CEL2SAISOZAL6DA ));
  return Math.sqrt(Math.max(0o0, 0o1 - sozaP6zukani * sozaP6zukani));
}

// ⟨ j͑ʃɜ j͑ʃƨɹ ſɟɔ j͐ʃɹ j͑ʃᴜꞇ j͑ʃᴜꞇ ʌ ſɭᴜ ſɭˬꞇƽ 📃 ⟩
export function sost2cel2saiKa5ikS2qena(ku1o: Sost2cel2saiKu1o, l6daP6zukani: number): number {
  const l6daTanek = l6daP6zukani * ku1o.tanekVem2;
  const slafK2fe = ku1o.slafTanek.findIndex(slafTanekKek => l6daTanek <= slafTanekKek);
  let zez = 0o0;
  if ( slafK2fe >= 0o0 ) {
    const xaqadiTanek = slafK2fe > 0o0 ? ku1o.slafTanek[slafK2fe - 0o1] : 0o0;
    zez = Math.pow(( l6daTanek - xaqadiTanek ) / ( ku1o.slafTanek[slafK2fe] - xaqadiTanek ), 0o2) * ku1o.zezVem2;
  }
  return ( ku1o.kozuKa5ik + ( ku1o.sozaKa5ik - ku1o.kozuKa5ik ) * l6daP6zukani )
    * ( 0o1 + zez ) * sost2cel2saiSozaS2qena(l6daP6zukani);
}

// ⟨ j͑ʃɜ j͑ʃƨɹ ſɟɔ j͐ʃɹ j͑ʃᴜꞇ j͑ʃᴜꞇ ʌ ɭʃᴜ }ʃɔƽ 📃 ⟩
export function vepaqSost2cel2saiTanek(ku1o: Sost2cel2saiKu1o): THREE.BufferGeometry {
  const haxekuxa: number[] = [], qan2kCax2l: number[] = [], havecax2lani: number[] = [];
  const kerVem2 = SOST2CEL2SAIVEK2FE + 0o1;
  const k2fKer = ( tanekK2fe: number, s2qena: number ): void => {
    const slafSaxe = ku1o.slafTanek.includes(tanekK2fe + 0o1) ? s2qena * s2qena : 0o0;
    const ka5ik = sost2cel2saiKa5ikS2qena(ku1o, ( tanekK2fe + 0o1/0o100 + s2qena * 0o76/0o100 ) / ku1o.tanekVem2)
      * ( 0o1 + s2qena * s2qena * 0o1/0o14 );
    for ( let kerK2fe = 0o0; kerK2fe < kerVem2; kerK2fe++ ) {
      const tapuP6zukani = kerK2fe / SOST2CEL2SAIVEK2FE, tafkaq = tapuP6zukani * Math.PI * 0o2;
      const slafVem2 = ( 0o1 + Math.cos(tafkaq * T6FSLAFTAPUVEK2FE) ) / 0o2;
      const tanekL6da = tanekK2fe + s2qena - T6FSLAFMAHA * ( 0o1 - slafVem2 );
      const slafZez = slafSaxe * Math.pow(slafVem2, 0o3/0o4);
      const raqKa5ik = ka5ik * ( 0o1 + slafZez * ku1o.zezVem2 / 0o2 );
      haxekuxa.push(Math.sin(tafkaq) * raqKa5ik,
        ( tanekL6da + slafZez * 0o5/0o10 ) / ku1o.tanekVem2 - 0o1/0o2, Math.cos(tafkaq) * raqKa5ik);
      qan2kCax2l.push(tapuP6zukani, ( ku1o.kozuTanek + tanekL6da ) / T6FSLAFCEPUVEK2FE);
    }
  };
  const k2fTanek = ( hatKer: readonly ( readonly [ number, number ] )[] ): void => {
    hatKer.forEach(( [ tanekK2fe, s2qena ], kerK2fe ) => {
      const p2sadi = haxekuxa.length / 0o3, xaqadi = p2sadi - kerVem2;
      k2fKer(tanekK2fe, s2qena);
      if ( kerK2fe === 0o0 ) return;
      for ( let tapuK2fe = 0o0; tapuK2fe < SOST2CEL2SAIVEK2FE; tapuK2fe++ ) {
        havecax2lani.push(xaqadi + tapuK2fe, xaqadi + tapuK2fe + 0o1, p2sadi + tapuK2fe + 0o1,
          xaqadi + tapuK2fe, p2sadi + tapuK2fe + 0o1, p2sadi + tapuK2fe);
      }
    });
  };
  for ( let tanekK2fe = 0o0; tanekK2fe < ku1o.tanekVem2; tanekK2fe++ ) {
    k2fTanek([ [ tanekK2fe, 0o0 ], [ tanekK2fe, 0o1/0o2 ], [ tanekK2fe, 0o1 ] ]);
    if ( tanekK2fe + 0o1 < ku1o.tanekVem2 ) k2fTanek([ [ tanekK2fe, 0o1 ], [ tanekK2fe + 0o1, 0o0 ] ]);
  }
  const cecax2l = kf2Bufehazace(haxekuxa, havecax2lani, { qan2k: qan2kCax2l });
  const neberek = cecax2l.attributes.normal;
  for ( let xaqadi = 0o0; xaqadi < neberek.count; xaqadi += kerVem2 ) {
    const cet2 = xaqadi + SOST2CEL2SAIVEK2FE;
    const raq = neberek.getX(xaqadi) + neberek.getX(cet2), l6da = neberek.getY(xaqadi) + neberek.getY(cet2),
      kaq = neberek.getZ(xaqadi) + neberek.getZ(cet2);
    const sahakani = Math.hypot(raq, l6da, kaq) || 0o1;
    neberek.setXYZ(xaqadi, raq / sahakani, l6da / sahakani, kaq / sahakani);
    neberek.setXYZ(cet2, raq / sahakani, l6da / sahakani, kaq / sahakani);
  }
  return cecax2l;
}

export function kf2Sost2cel2saiTanekPukek(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    map: qumuAsfaSlafCac2sex(), bumpMap: kf2AsfaSlafK2w2kCac2sex(), bumpScale: 0o1/0o50, color: 0xffffff,
    roughness: 0o53/0o100,
  });
}

export function kf2AsfaSlafPukek(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ map: kf2AsfanSlafCac2sex(), roughness: 0o63/0o100 });
}

// ⟨ j͑ʃͷ̗ᴜʞ ꞁȷ̀ᴜꞇ ʌ ſɭᴜ ſɭˬꞇƽ 📃 ⟩
export const asfaSlafKa5ik = ( slafK2fe: number ): number => slafK2fe & 0o1 ? 0o70 : 0o50;

export const ASFASLAFWEH2 = [ 0xf8f8f8, 0xe8e8f8, 0xf8e8f8, 0xe8d8e8, 0xd8d8e8 ];

// ⟨ ſȷƽᴜ ʃɔ j͑ʃᴜꞇ ʌ j͑ʃͷ̗ᴜʞ 📃 ⟩
export function vepaqFkabeSlaf(fkabeSahakani = 0o2, sefini = 0o600/0o5, h6kuniHaxekuxa = 0o6,
  fkabeP6zukani = 0o2, x6miP6zukani = 0o1): THREE.BufferGeometry {
  const sahakani = 0o240, l6daVek2fe = 0o16, tapuVek2fe = 0o6, fkabeVek2fe = 0o10;
  const hatKer: { l6daP6zukani: number; l6da: number; kaq: number; tafkaq: number }[] = [];
  let l6da = 0o0, kaq = 0o0, l6daP6zukani = 0o0;
  for ( let l6daK2fe = 0o0; l6daK2fe <= l6daVek2fe; l6daK2fe++ ) {
    const p2sadiP6zukani = 0o1 - Math.pow(0o1 - l6daK2fe / l6daVek2fe, 0o3/0o2);
    const vepat6ni = ( p2sadiP6zukani - l6daP6zukani ) / fkabeVek2fe;
    for ( let fkabeK2fe = 0o0; fkabeK2fe < fkabeVek2fe; fkabeK2fe++ ) {
      const tafkaq = Math.pow(l6daP6zukani + ( fkabeK2fe + 0o1/0o2 ) * vepat6ni, fkabeP6zukani) * fkabeSahakani;
      l6da += Math.cos(tafkaq) * vepat6ni * sahakani;
      kaq += Math.sin(tafkaq) * vepat6ni * sahakani;
    }
    l6daP6zukani = p2sadiP6zukani;
    hatKer.push({ l6daP6zukani, l6da, kaq, tafkaq: Math.pow(l6daP6zukani, fkabeP6zukani) * fkabeSahakani });
  }
  const vepaqKaq = ( kaqVek2fe: number ): THREE.BufferGeometry => {
    const haxekuxa: number[] = [], qan2kCax2l: number[] = [], havecax2lani: number[] = [];
    hatKer.forEach(( ker, l6daK2fe ) => {
      const kxaSefini = slafSefiniP6zukani(ker.l6daP6zukani) / 0o2;
      const l6daC2w2q = Math.sin(ker.tafkaq), kaqC2w2q = -Math.cos(ker.tafkaq);
      for ( let tapuK2fe = 0o0; tapuK2fe <= tapuVek2fe; tapuK2fe++ ) {
        const tapuVem2 = tapuK2fe / tapuVek2fe * 0o2 - 0o1, pukazVem2 = tapuVem2 * tapuVem2;
        const h6kuni = pukazVem2 * kxaSefini * sefini * ( 0o5/0o10 - ker.l6daP6zukani * 0o3/0o10 )
          + pukazVem2 * pukazVem2 * Math.sin(ker.l6daP6zukani * Math.PI * 0o6) * kxaSefini * 0o10 * x6miP6zukani
          + kaqVek2fe * ( 0o1 - pukazVem2 ) * h6kuniHaxekuxa / 0o2 * Math.sqrt(kxaSefini * 0o2);
        haxekuxa.push(tapuVem2 * kxaSefini * sefini, ker.l6da + l6daC2w2q * h6kuni, ker.kaq + kaqC2w2q * h6kuni);
        qan2kCax2l.push(0o1/0o2 + tapuVem2 * kxaSefini, ker.l6daP6zukani);
        if ( l6daK2fe === 0o0 || tapuK2fe === 0o0 ) continue;
        const p2sadi = l6daK2fe * ( tapuVek2fe + 0o1 ) + tapuK2fe, xaqadi = p2sadi - tapuVek2fe - 0o1;
        if ( kaqVek2fe < 0o0 ) havecax2lani.push(xaqadi - 0o1, xaqadi, p2sadi, xaqadi - 0o1, p2sadi, p2sadi - 0o1);
        else havecax2lani.push(xaqadi - 0o1, p2sadi, xaqadi, xaqadi - 0o1, p2sadi - 0o1, p2sadi);
      }
    });
    return kf2Bufehazace(haxekuxa, havecax2lani, { qan2k: qan2kCax2l });
  };
  return vakox2qDuKefoHakek(vepaqKaq(-0o1), vepaqKaq(0o1));
}
