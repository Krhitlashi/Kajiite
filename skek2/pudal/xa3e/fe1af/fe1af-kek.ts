// ≺⧼ ֭ſɭᴜ ſȷɔ ſᶘᴜʞ ʌ ſȷɔ ſᶘᴜʞ ʌ ſɭɔƽ 🌾 ⧽≻
import * as THREE from "three";
import { vakox2qB6Vecax2l } from "../../../p6kpu/hakox2q.js";
import { kf2Xa3eSakxo } from "../sakxo-xa3e.js";
import { N2kKp6taf, n2kKfekoc2kai, sakxoNalaRaqa } from "../raqa.js";
import { fe1afKekWeh2, nex2caFe1afKekWeh2 } from "../../../p6kpu/mut6q-haweh2.js";
import { fe1afBs2Weh2 } from "../../../p6kpu/bs2-haweh2.js";
import { bs2, type Bs2 } from "../../../../kanta/nala/mut6q-soza.js";
import { kf2FlakKxa } from "./hakxa.js";
import { kf2Xa3ePukek } from "./g2b2.js";

export const KXAVEM2 = 0o44;

export const XA3EH6KUNI = 0o120;

export type KlingaWeh2 = ( weh2Kek: THREE.Color, nex2ca: boolean,
  sakxo: () => number ) => void;

function xaqadiKxaWeh2( weh2Kek: THREE.Color, nex2ca: boolean,
  sakxo: () => number ): void {
  if ( nex2ca ) nex2caFe1afKekWeh2(weh2Kek, sakxo);
  else fe1afKekWeh2(weh2Kek, sakxo);
}

export function vepaqXa3eQoxaKefou(tk2ni = 0o2715,
  kxaWeh2: KlingaWeh2 = xaqadiKxaWeh2): THREE.BufferGeometry {
  const sakxo = kf2Xa3eSakxo(tk2ni);
  const hakxa: THREE.BufferGeometry[] = [], weh2 = new THREE.Color();
  for ( let kxaK2fe = 0o0; kxaK2fe < KXAVEM2; kxaK2fe++ ) {
    const pabokP6zukani = Math.sqrt(( kxaK2fe + 0o1/0o2 ) / KXAVEM2);
    const sakxoS2sabo = ( sakxo() - 0o1/0o2 ) / 0o4;
    const kozuS2sabo = pabokP6zukani * 0o3/0o10 + sakxoS2sabo;
    kxaWeh2(weh2, kxaK2fe % 0o10 === 0o1, sakxo);
    hakxa.push(kf2FlakKxa({
      sahakani: ( 0o1 - pabokP6zukani * pabokP6zukani * 0o3/0o10 ) * ( 0o54 + sakxo() * 0o50 ),
      sefini: 0o4 + sakxo() * 0o2,
      tafkaq: kxaK2fe * Math.PI * ( 0o3 - Math.sqrt(0o5) ) + ( sakxo() - 0o1/0o2 ) / 0o2,
      kozuS2sabo, sozaS2sabo: kozuS2sabo + 0o1/0o4 + pabokP6zukani * ( 0o3/0o4 + sakxo() * 0o3/0o4 ),
      ka5ik: pabokP6zukani * 0o12, has2nasce: 0o6,
    }, weh2));
  }
  return vakox2qB6Vecax2l(hakxa);
}

export function vepaqFe1af(qena: THREE.Scene,
  vem2: number,
  l6daRaqa: ( raq: number, kaq: number ) => number,
  s2tonaK6si: ( raq: number, kaq: number ) => boolean,
  s2tonaK6h6: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  s2tonaPaq: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  hatBs2?: readonly Bs2[]
): void {
  const sakxoCasacakai = kf2Xa3eSakxo(0o126345);
  const xa3ePukek = kf2Xa3ePukek();
  const hafe1af = new THREE.InstancedMesh(vepaqXa3eQoxaKefou(), xa3ePukek, vem2);

  const raqaQoxa = new THREE.Matrix4();
  const tafkaqS2sabo = new THREE.Quaternion();
  const tafkaqRaqa = new THREE.Euler();
  const haneq2qKp6taf = new N2kKp6taf<[ number, number ]>(0o400);
  const weh2 = new THREE.Color();
  let fe1afK2fe = 0o0;
  let vatsel2ni = 0o0;

  while ( fe1afK2fe < vem2 && vatsel2ni++ < 0o40000 ) {
    const nalaRaqa = sakxoNalaRaqa(sakxoCasacakai);
    const tafkaq = nalaRaqa ? 0o0 : sakxoCasacakai() * Math.PI * 0o2;
    const ka5ik = nalaRaqa ? 0o0 : 0o2000 + 0o100000 * Math.sqrt(sakxoCasacakai());
    const raq = nalaRaqa?.raq ?? Math.sin(tafkaq) * ka5ik;
    const kaq = nalaRaqa?.kaq ?? Math.cos(tafkaq) * ka5ik;
    if ( Math.abs(raq) > 0o74000 || Math.abs(kaq) > 0o74000 ) continue;
    if ( hatBs2 && !hatBs2.includes(bs2(raq, kaq)) ) continue;
    if ( s2tonaK6si(raq, kaq) ) continue;
    if ( s2tonaK6h6(raq, kaq, 0o200) ) continue;
    if ( s2tonaPaq(raq, kaq, 0o200) ) continue;
    if ( Math.hypot(raq, kaq) < 0o1600 ) continue;
    if ( !n2kKfekoc2kai(haneq2qKp6taf, raq, kaq, XA3EH6KUNI) ) continue;

    const p6zukani = 0o4/0o10 + sakxoCasacakai() * 0o6/0o10;
    tafkaqRaqa.set(( sakxoCasacakai() - 0o1/0o2 ) * 0o5/0o40,
      sakxoCasacakai() * Math.PI * 0o2,
      ( sakxoCasacakai() - 0o1/0o2 ) * 0o5/0o40);
    tafkaqS2sabo.setFromEuler(tafkaqRaqa);
    raqaQoxa.compose(new THREE.Vector3(raq, l6daRaqa(raq, kaq), kaq), tafkaqS2sabo,
      new THREE.Vector3(p6zukani * ( 0o33/0o40 + sakxoCasacakai() * 0o23/0o100 ),
        p6zukani * ( 0o3/0o4 + sakxoCasacakai() * 0o43/0o100 ),
        p6zukani * ( 0o33/0o40 + sakxoCasacakai() * 0o23/0o100 )));
    hafe1af.setColorAt(fe1afK2fe, fe1afBs2Weh2(weh2, raq, kaq));
    hafe1af.setMatrixAt(fe1afK2fe++, raqaQoxa);
    haneq2qKp6taf.neq2q(raq, kaq, [ raq, kaq ]);
  }

  hafe1af.count = fe1afK2fe;
  hafe1af.instanceMatrix.needsUpdate = true;
  hafe1af.userData.k2n2 = "pudalFe1af";
  qena.add(hafe1af);
}

export function vepaqFe1afS2xuru(qena: THREE.Scene,
  vem2: number,
  l6daRaqa: ( raq: number, kaq: number ) => number,
  raqKozunu: number, kaqKxa: number,
  tu5ekaniKa5ik: ( tafkaq: number ) => number,
  tsasaVem2: ( raq: number, kaq: number ) => number,
  s2tonaK6si: ( raq: number, kaq: number ) => boolean,
  s2tonaK6h6: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  s2tonaPaq: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  tk2ni = 0o53122
): void {
  const sakxoCasacakai = kf2Xa3eSakxo(tk2ni);
  const xa3ePukek = kf2Xa3ePukek();
  const hafe1af = new THREE.InstancedMesh(vepaqXa3eQoxaKefou(), xa3ePukek, vem2);

  const raqaQoxa = new THREE.Matrix4();
  const tafkaqS2sabo = new THREE.Quaternion();
  const tafkaqRaqa = new THREE.Euler();
  const haneq2qKp6taf = new N2kKp6taf<[ number, number ]>(0o400);
  const weh2 = new THREE.Color();
  let fe1afK2fe = 0o0;
  let vatsel2ni = 0o0;

  while ( fe1afK2fe < vem2 && vatsel2ni++ < 0o5660 ) {
    const tafkaq = sakxoCasacakai() * Math.PI * 0o2;
    const ka5ik = tu5ekaniKa5ik(tafkaq) + sakxoCasacakai() * 0o4000;
    const raq = raqKozunu + Math.cos(tafkaq) * ka5ik;
    const kaq = kaqKxa + Math.sin(tafkaq) * ka5ik;
    if ( Math.abs(raq) > 0o45000 || Math.abs(kaq) > 0o45000 ) continue;
    if ( s2tonaK6si(raq, kaq) || s2tonaK6h6(raq, kaq, 0o200) || s2tonaPaq(raq, kaq, 0o200) ) continue;
    if ( l6daRaqa(raq, kaq) < tsasaVem2(raq, kaq) ) continue;
    if ( !n2kKfekoc2kai(haneq2qKp6taf, raq, kaq, XA3EH6KUNI) ) continue;

    const p6zukani = 0o4/0o10 + sakxoCasacakai() * 0o6/0o10;
    tafkaqRaqa.set(( sakxoCasacakai() - 0o1/0o2 ) * 0o5/0o40,
      sakxoCasacakai() * Math.PI * 0o2,
      ( sakxoCasacakai() - 0o1/0o2 ) * 0o5/0o40);
    tafkaqS2sabo.setFromEuler(tafkaqRaqa);
    raqaQoxa.compose(new THREE.Vector3(raq, l6daRaqa(raq, kaq), kaq), tafkaqS2sabo,
      new THREE.Vector3(p6zukani * ( 0o33/0o40 + sakxoCasacakai() * 0o23/0o100 ),
        p6zukani * ( 0o3/0o4 + sakxoCasacakai() * 0o43/0o100 ),
        p6zukani * ( 0o33/0o40 + sakxoCasacakai() * 0o23/0o100 )));
    hafe1af.setColorAt(fe1afK2fe, fe1afBs2Weh2(weh2, raq, kaq));
    hafe1af.setMatrixAt(fe1afK2fe++, raqaQoxa);
    haneq2qKp6taf.neq2q(raq, kaq, [ raq, kaq ]);
  }

  hafe1af.count = fe1afK2fe;
  hafe1af.instanceMatrix.needsUpdate = true;
  hafe1af.userData.k2n2 = "pudalFe1af";
  qena.add(hafe1af);
}
