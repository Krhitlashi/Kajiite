// ≺⧼ ֭ſɭᴜ ſȷɔ ſᶘᴜʞ ʌ ſȷɔ ſᶘᴜʞ ʌ ſɭɔƽ 🌾 ⧽≻
import * as THREE from "three";
import { vakox2qB6Vecax2l } from "../../../p6kpu/hakox2q.js";
import { kf2Xa3eSakxo } from "../sakxo-xa3e.js";
import { N2kKp6taf, n2kKfekoc2kai } from "../raqa.js";
import { fe1afKekWeh2, nex2caFe1afKekWeh2 } from "../../../p6kpu/mut6q-haweh2.js";
import { bs2, type Bs2 } from "../../../../kanta/nala/mut6q-soza.js";
import { kf2Xa3eKxa } from "./hakxa.js";
import { kf2Xa3ePukek } from "./g2b2.js";

export const KXAVEM2 = 0o34;

export const XA3EH6KUNI = 0o12/0o10;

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
  const hakxa: THREE.BufferGeometry[] = [];
  const xaqadiWeh2 = new THREE.Color();
  const nex2ca = new THREE.Color();
  for ( let tom6K2fe = 0o0; tom6K2fe < KXAVEM2; tom6K2fe++ ) {
    const tafkaq = sakxo() * Math.PI * 0o2;
    const ka5ik = 0o13/0o100 * Math.sqrt(sakxo());
    const kozunuRaq = Math.cos(tafkaq) * ka5ik, kozunuKaq = Math.sin(tafkaq) * ka5ik;
    const fkabeSahakani = 0o5/0o10 + ka5ik * 0o55/0o100;
    const sahakani = 0o33/0o100 + sakxo() * 0o23/0o40;
    const sefini = ( 0o1/0o40 + sakxo() * 0o1/0o100 ) * ( 0o27/0o40 + sahakani * 0o15/0o40 );
    const pabokS2karanu = 0o43/0o100 + ka5ik * 0o215/0o100;
    const s2sabo = Math.cos(tafkaq) * fkabeSahakani * ( 0o13/0o40 + sakxo() * 0o25/0o40 )
      + ( sakxo() - 0o1/0o2 ) * 0o5/0o40;
    const kekaf2 = Math.sin(tafkaq) * fkabeSahakani * ( 0o13/0o40 + sakxo() * 0o25/0o40 ) * pabokS2karanu
      + ( sakxo() - 0o1/0o2 ) * 0o5/0o40;
    const pabokTafkaq = ( sakxo() - 0o1/0o2 ) * 0o115/0o100;

    const nex2caKxa = tom6K2fe % 0o10 === 0o1;
    const klingaWeh2 = nex2caKxa ? nex2ca : xaqadiWeh2;
    kxaWeh2(klingaWeh2, nex2caKxa, sakxo);
    const kxa = kf2Xa3eKxa(sahakani, sefini, s2sabo, kekaf2, pabokTafkaq,
      klingaWeh2);
    kxa.translate(kozunuRaq, 0o0, kozunuKaq);
    hakxa.push(kxa);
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
  const haneq2qKp6taf = new N2kKp6taf<[ number, number ]>(0o4);
  let fe1afK2fe = 0o0;
  let vatsel2ni = 0o0;

  while ( fe1afK2fe < vem2 && vatsel2ni++ < 0o5660 ) {
    const tafkaq = sakxoCasacakai() * Math.PI * 0o2;
    const ka5ik = 0o20 + 0o1000 * Math.sqrt(sakxoCasacakai());
    const raq = Math.sin(tafkaq) * ka5ik;
    const kaq = Math.cos(tafkaq) * ka5ik;
    if ( Math.abs(raq) > 0o600 || Math.abs(kaq) > 0o600 ) continue;
    if ( hatBs2 && !hatBs2.includes(bs2(raq, kaq)) ) continue;
    if ( s2tonaK6si(raq, kaq) ) continue;
    if ( s2tonaK6h6(raq, kaq, 0o2) ) continue;
    if ( s2tonaPaq(raq, kaq, 0o2) ) continue;
    if ( Math.hypot(raq, kaq) < 0o16 ) continue;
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
    hafe1af.setMatrixAt(fe1afK2fe++, raqaQoxa);
    haneq2qKp6taf.neq2q(raq, kaq, [ raq, kaq ]);
  }

  hafe1af.count = fe1afK2fe;
  hafe1af.instanceMatrix.needsUpdate = true;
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
  const haneq2qKp6taf = new N2kKp6taf<[ number, number ]>(0o4);
  let fe1afK2fe = 0o0;
  let vatsel2ni = 0o0;

  while ( fe1afK2fe < vem2 && vatsel2ni++ < 0o5660 ) {
    const tafkaq = sakxoCasacakai() * Math.PI * 0o2;
    const ka5ik = tu5ekaniKa5ik(tafkaq) + sakxoCasacakai() * 0o40;
    const raq = raqKozunu + Math.cos(tafkaq) * ka5ik;
    const kaq = kaqKxa + Math.sin(tafkaq) * ka5ik;
    if ( Math.abs(raq) > 0o450 || Math.abs(kaq) > 0o450 ) continue;
    if ( s2tonaK6si(raq, kaq) || s2tonaK6h6(raq, kaq, 0o2) || s2tonaPaq(raq, kaq, 0o2) ) continue;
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
    hafe1af.setMatrixAt(fe1afK2fe++, raqaQoxa);
    haneq2qKp6taf.neq2q(raq, kaq, [ raq, kaq ]);
  }

  hafe1af.count = fe1afK2fe;
  hafe1af.instanceMatrix.needsUpdate = true;
  qena.add(hafe1af);
}
