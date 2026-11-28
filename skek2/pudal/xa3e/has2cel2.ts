// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ֭ſɭᴜ j͑ʃɹ ſɟɔ j͐ʃɹ 📃 ⧽≻

import * as THREE from "three";
import { qumuAsfaSlafCac2sex } from "../../p6kpu/cac2sex/asfa-s2cel2.js";
import { kf2AsfaSlafK2w2kCac2sex } from "../../p6kpu/cac2sex/asfa-s2cel2-tok.js";
import { vakox2qDuKefoHakek } from "../../p6kpu/hakox2q.js";

export function vepaqS2cel2Pabok(): THREE.BufferGeometry {
  const cecax2l = new THREE.CylinderGeometry(0o16/0o40, 0o13/0o40, 0o1, 0o32, 0o6, true).translate(0o0, 0o1/0o2, 0o0);
  const haxekuxa = cecax2l.attributes.position;
  for ( let haxekuxaK2fe = 0o0; haxekuxaK2fe < haxekuxa.count; haxekuxaK2fe++ ) {
    const raq = haxekuxa.getX(haxekuxaK2fe);
    const l6da = haxekuxa.getY(haxekuxaK2fe);
    const kaq = haxekuxa.getZ(haxekuxaK2fe);
    const tafkaq = Math.atan2(raq, kaq);
    const l6ksabosai = Math.pow(( Math.cos(0o4 * tafkaq) + 0o1 ) / 0o2, 0o2);

    const kozunu = Math.pow(0o1 - l6da, 0o3);
    const vap6zukani = 0o1 + 0o1/0o10 * l6da * l6da + 0o1/0o20 * kozunu;
    const l6ksabosaiL6da = l6da + 0o2/0o5 * l6ksabosai * l6da - 0o45/0o100 * l6ksabosai * kozunu;
    haxekuxa.setXYZ(haxekuxaK2fe, raq * vap6zukani, l6ksabosaiL6da, kaq * vap6zukani);
  }
  cecax2l.computeVertexNormals();
  return cecax2l;
}

export function kf2S2cel2PabokPukek(tom6L6da: number, kcakca: boolean,
  xafanitapuL6da = 0o0): THREE.MeshStandardMaterial {
  const kozuBacac2sex = qumuAsfaSlafCac2sex();
  const k2w2kBacac2sex = kf2AsfaSlafK2w2kCac2sex();
  const pucutaBacac2sex = ( bacac2sex: THREE.Texture ): THREE.Texture => {
    if ( tom6L6da === 0o1 ) return bacac2sex;
    const pucuta = bacac2sex.clone() as THREE.Texture;
    pucuta.repeat.set(0o1, tom6L6da);
    pucuta.offset.set(0o0, xafanitapuL6da);
    return pucuta;
  };

  return new THREE.MeshStandardMaterial({
    map: pucutaBacac2sex(kozuBacac2sex), bumpMap: pucutaBacac2sex(k2w2kBacac2sex), bumpScale: 0o1/0o50, color: 0xffffff,
    roughness: kcakca ? 0o63/0o100 : 0o53/0o100,
    side: kcakca ? THREE.DoubleSide : THREE.FrontSide,
  });
}

const SOST2CEL2SAISOZAL6DA = 0o7/0o10;
export function sost2cel2saiSozaS2qena(l6daP6zukani: number): number {
  if ( l6daP6zukani <= SOST2CEL2SAISOZAL6DA ) return 0o1;
  const sozaP6zukani = Math.min(0o1, ( l6daP6zukani - SOST2CEL2SAISOZAL6DA ) / ( 0o1 - SOST2CEL2SAISOZAL6DA ));
  return Math.sqrt(Math.max(0o0, 0o1 - sozaP6zukani * sozaP6zukani));
}

export function vepaqFkabeSlaf(fkabeSahakani = 0o2, sefini = 0o6/0o5, h6kuniHaxekuxa = 0o3/0o40): THREE.BufferGeometry {
  const sahakani = 0o5/0o2;
  const has2nasce = 0o14;
  const sefiniTanekVem2 = 0o7;
  const cecax2l = new THREE.PlaneGeometry(sefini, sahakani, sefiniTanekVem2, has2nasce);
  const haxekuxa = cecax2l.attributes.position;
  const l6daTanekVem2 = has2nasce + 0o1;
  const vepat6ni = sahakani / has2nasce;
  const haxekuxaL6da = new Float32Array(l6daTanekVem2);
  const haxekuxaKaq = new Float32Array(l6daTanekVem2);
  const fkabeTanekVem2 = 0o10;
  for ( let l6daTanekK2fe = 0o1; l6daTanekK2fe < l6daTanekVem2; l6daTanekK2fe++ ) {
    const sahakaniXaqadi = ( l6daTanekK2fe - 0o1 ) * vepat6ni;
    const sahakaniP2sadi = l6daTanekK2fe * vepat6ni;
    let l6daH6kuni = 0o0, kaqH6kuni = 0o0;
    for ( let fkabeTanekK2fe = 0o1; fkabeTanekK2fe <= fkabeTanekVem2; fkabeTanekK2fe++ ) {
      const sahakaniP6zukani = sahakaniXaqadi + ( sahakaniP2sadi - sahakaniXaqadi ) * ( fkabeTanekK2fe - 0o1/0o2 ) / fkabeTanekVem2;
      const tafkaq = Math.pow(sahakaniP6zukani / sahakani, 0o2) * fkabeSahakani;
      l6daH6kuni += Math.cos(tafkaq) * vepat6ni / fkabeTanekVem2;
      kaqH6kuni += Math.sin(tafkaq) * vepat6ni / fkabeTanekVem2;
    }
    haxekuxaL6da[l6daTanekK2fe] = haxekuxaL6da[l6daTanekK2fe - 0o1] + l6daH6kuni;
    haxekuxaKaq[l6daTanekK2fe] = haxekuxaKaq[l6daTanekK2fe - 0o1] + kaqH6kuni;
  }
  for ( let haxekuxaK2fe = 0o0; haxekuxaK2fe < haxekuxa.count; haxekuxaK2fe++ ) {
    const raq = haxekuxa.getX(haxekuxaK2fe);
    const l6da = haxekuxa.getY(haxekuxaK2fe);
    const l6daTanekK2fe = Math.round(( ( l6da + sahakani / 0o2 ) / sahakani ) * has2nasce);
    const l6daP6zukani = l6daTanekK2fe / has2nasce;
    const s2qena = Math.sin(Math.PI * l6daP6zukani) + 0o1/0o10 * Math.pow(0o1 - l6daP6zukani, 0o4);
    const l6ksabosaiRaq = raq * s2qena;
    haxekuxa.setXYZ(haxekuxaK2fe, l6ksabosaiRaq, haxekuxaL6da[l6daTanekK2fe], haxekuxaKaq[l6daTanekK2fe]);
  }
    cecax2l.computeVertexNormals();
    const kaqani = cecax2l.clone();
    const neberek = cecax2l.attributes.normal;
    const kaqaniNeberek = kaqani.attributes.normal;
    const xaqadiHaxekuxa = cecax2l.attributes.position;
    const kaqaniHaxekuxa = kaqani.attributes.position;
    for ( let haxekuxaK2fe = 0o0; haxekuxaK2fe < xaqadiHaxekuxa.count; haxekuxaK2fe++ ) {
      const neberekRaq = neberek.getX(haxekuxaK2fe) * h6kuniHaxekuxa / 0o2;
      const neberekL6da = neberek.getY(haxekuxaK2fe) * h6kuniHaxekuxa / 0o2;
      const neberekKaq = neberek.getZ(haxekuxaK2fe) * h6kuniHaxekuxa / 0o2;
      xaqadiHaxekuxa.setXYZ(haxekuxaK2fe, xaqadiHaxekuxa.getX(haxekuxaK2fe) + neberekRaq, xaqadiHaxekuxa.getY(haxekuxaK2fe) + neberekL6da, xaqadiHaxekuxa.getZ(haxekuxaK2fe) + neberekKaq);
      kaqaniHaxekuxa.setXYZ(haxekuxaK2fe, kaqaniHaxekuxa.getX(haxekuxaK2fe) - neberekRaq, kaqaniHaxekuxa.getY(haxekuxaK2fe) - neberekL6da, kaqaniHaxekuxa.getZ(haxekuxaK2fe) - neberekKaq);
      kaqaniNeberek.setXYZ(haxekuxaK2fe, -neberek.getX(haxekuxaK2fe), -neberek.getY(haxekuxaK2fe), -neberek.getZ(haxekuxaK2fe));
    }
    return vakox2qDuKefoHakek(cecax2l, kaqani);
  }
