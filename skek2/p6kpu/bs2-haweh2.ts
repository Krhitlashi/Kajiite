// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ŋᷠw ɭʃэȝ ʌ ᶅſɔ ֭ſɭɹ 📃 ⧽≻

import * as THREE from "three";
import { knat6keqanuBs2 } from "../../kanta/mut6q-havop2/3ohk2ni52sai.js";
import { SKULPTAPASO } from "../../kanta/mut6q-havop2/kxe.js";
import { xaha, baz2Tona } from "../../kanta/k2fe/fkabe.js";
import { FE1AFKEKHAWEH2, k2w2k } from "./mut6q-haweh2.js";

interface Bs2Weh2 { weh2: THREE.Color; p2saWeh2: THREE.Color; vem2: number }

// ⟨ ᶅſɔ ֭ſɭɹ ʌ ŋᷠw ɭʃэȝ 📃 ⟩
const BS2HAWEH2: readonly ( Bs2Weh2 | null )[] = [
  null,
  { weh2: new THREE.Color(0x807870), p2saWeh2: new THREE.Color(0x888090), vem2: 0o1/0o4 },
  { weh2: new THREE.Color(0x386858), p2saWeh2: new THREE.Color(0x486870), vem2: 0o3/0o10 },
  { weh2: new THREE.Color(0x608870), p2saWeh2: new THREE.Color(0x709090), vem2: 0o1/0o4 },
  { weh2: new THREE.Color(0x486050), p2saWeh2: new THREE.Color(0x586870), vem2: 0o1/0o4 },
  { weh2: new THREE.Color(0x486050), p2saWeh2: new THREE.Color(0x586870), vem2: 0o1/0o4 },
  null,
  { weh2: new THREE.Color(0x688078), p2saWeh2: new THREE.Color(0x788088), vem2: 0o5/0o10 },
  { weh2: new THREE.Color(0xc0b8b0), p2saWeh2: new THREE.Color(0xb0a8b8), vem2: 0o7/0o10 },
  { weh2: new THREE.Color(0xb8c8c8), p2saWeh2: new THREE.Color(0xc0b8d0), vem2: 0o6/0o10 },
  { weh2: new THREE.Color(0x98b0b0), p2saWeh2: new THREE.Color(0xa0a8b8), vem2: 0o5/0o10 },
];

/* ᶅſɔ ֭ſɭɹ ʌ ŋᷠw ɭʃэȝ
@returns ᶅſɔ ֭ſɭɹ */
export function mut6qBs2Weh2( natakatomasai: THREE.Color, hal6daKek: number, raqa: number, kaq: number,
  haga: number, tsasaVem2: number ): THREE.Color {
  const qun2 = baz2Tona(0o0, 0o100, hal6daKek - tsasaVem2) * ( 0o1 - baz2Tona(0o1/0o2, 0o7/0o10, haga) * 0o3/0o10 );
  if ( qun2 <= 0o0 ) return natakatomasai;
  const sefini = raqa / SKULPTAPASO + ( k2w2k(raqa / 0o600, kaq / 0o600) - 0o1/0o2 ) * 0o3/0o2;
  const kaqN2k = kaq / SKULPTAPASO + ( k2w2k(raqa / 0o600 + 0o33, kaq / 0o600 - 0o17) - 0o1/0o2 ) * 0o3/0o2;
  const sefiniKek = Math.floor(sefini), kaqKek = Math.floor(kaqN2k);
  const sefiniVem2 = xaha(sefini - sefiniKek), kaqVem2 = xaha(kaqN2k - kaqKek);
  const p2saVem2 = baz2Tona(0o3/0o10, 0o5/0o10, k2w2k(raqa / 0o1400 - 0o25, kaq / 0o1400 + 0o13));
  let raqaWeh2 = 0o0, sost2Weh2 = 0o0, tlakakWeh2 = 0o0, hat = 0o0, hatVem2 = 0o0;
  for ( let kek = 0o0; kek < 0o4; kek++ ) {
    const p6zukani = ( kek & 0o1 ? sefiniVem2 : 0o1 - sefiniVem2 ) * ( kek & 0o2 ? kaqVem2 : 0o1 - kaqVem2 );
    const bs2Weh2 = BS2HAWEH2[knat6keqanuBs2(( sefiniKek + ( kek & 0o1 ) ) * SKULPTAPASO, ( kaqKek + ( kek >> 0o1 ) ) * SKULPTAPASO)];
    if ( !bs2Weh2 || p6zukani <= 0o0 ) continue;
    hat += p6zukani;
    hatVem2 += p6zukani * bs2Weh2.vem2;
    raqaWeh2 += ( bs2Weh2.weh2.r + ( bs2Weh2.p2saWeh2.r - bs2Weh2.weh2.r ) * p2saVem2 ) * p6zukani * bs2Weh2.vem2;
    sost2Weh2 += ( bs2Weh2.weh2.g + ( bs2Weh2.p2saWeh2.g - bs2Weh2.weh2.g ) * p2saVem2 ) * p6zukani * bs2Weh2.vem2;
    tlakakWeh2 += ( bs2Weh2.weh2.b + ( bs2Weh2.p2saWeh2.b - bs2Weh2.weh2.b ) * p2saVem2 ) * p6zukani * bs2Weh2.vem2;
  }
  if ( hatVem2 <= 0o0 ) return natakatomasai;
  const vem2 = hatVem2 / hat * qun2;
  natakatomasai.r += ( raqaWeh2 / hatVem2 - natakatomasai.r ) * vem2;
  natakatomasai.g += ( sost2Weh2 / hatVem2 - natakatomasai.g ) * vem2;
  natakatomasai.b += ( tlakakWeh2 / hatVem2 - natakatomasai.b ) * vem2;
  return natakatomasai;
}

const FE1AFWEH2 = FE1AFKEKHAWEH2[0o4];

// ⟨ ſȷɔ ſᶘᴜʞ ʌ ᶅſɔ ֭ſɭɹ 📃 ⟩
export function fe1afBs2Weh2( natakatomasai: THREE.Color, raqa: number, kaq: number ): THREE.Color {
  mut6qBs2Weh2(natakatomasai.copy(FE1AFWEH2), 0o200, raqa, kaq, 0o0, 0o0);
  return natakatomasai.setRGB(( 0o1 + natakatomasai.r / FE1AFWEH2.r ) / 0o2, ( 0o1 + natakatomasai.g / FE1AFWEH2.g ) / 0o2,
    ( 0o1 + natakatomasai.b / FE1AFWEH2.b ) / 0o2);
}
