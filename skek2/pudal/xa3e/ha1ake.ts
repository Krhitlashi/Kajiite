// ≺⧼ ֭ſɭᴜ ſᶘᴜ ſɭɔ 🌾 ⧽≻
import * as THREE from "three";
import { S2CEL2KAKOVEM2, kf2KavalErbanCac2sex } from "../../p6kpu/cac2sex/sepo-fe1af.js";
import { kf2Bufehazace, vakox2qB6Vecax2l } from "../../p6kpu/hakox2q.js";
import { bs2, tsasaVem2 as nalaTsasaVem2, tsekeC2h2Nala, type Bs2 } from "../../../kanta/nala/mut6q-soza.js";
import { sakxoNalaRaqa } from "./raqa.js";
import { kf2Xa3eSakxo } from "./sakxo-xa3e.js";
import { veb6qaiWeh2Skek } from "../../p6kpu/haweh2.js";

type Qan2kKek = readonly [ number, number, number, number ];

const S2CEL2QAN2K: Qan2kKek = [ 0o0, 0o1, 0o4/0o10, 0o1 ];
const SLAFQAN2K: Qan2kKek = [ 0o0, 0o1, 0o2/0o10, 0o4/0o10 ];
const TOKQAN2K: Qan2kKek = [ 0o1/0o100, 0o37/0o100, 0o1/0o100, 0o17/0o100 ];
const S2CUKQAN2K: Qan2kKek = [ 0o4/0o10, 0o1, 0o0, 0o2/0o10 ];
const KAKOTAKAK = S2CEL2KAKOVEM2 * 0o3;

function kf2Qan2k(qan2kKek: Qan2kKek, tapu: number, cepu: number): [ number, number ] {
  return [ qan2kKek[0o0] + ( qan2kKek[0o1] - qan2kKek[0o0] ) * tapu, qan2kKek[0o2] + ( qan2kKek[0o3] - qan2kKek[0o2] ) * cepu ];
}

function vepaqHavecax2lani(tanekVem2: number, takakVem2: number): number[] {
  const havecax2lani: number[] = [], vesefestaf = takakVem2 + 0o1;
  for ( let tanekK2fe = 0o0; tanekK2fe < tanekVem2; tanekK2fe++ ) {
    for ( let takakK2fe = 0o0; takakK2fe < takakVem2; takakK2fe++ ) {
      const xaqadi = tanekK2fe * vesefestaf + takakK2fe;
      havecax2lani.push(xaqadi, xaqadi + vesefestaf, xaqadi + 0o1, xaqadi + 0o1, xaqadi + vesefestaf, xaqadi + vesefestaf + 0o1);
    }
  }
  return havecax2lani;
}

// ⟨ ſɭэ ֭ſɭэ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟩
function kf2Ka5ikCeq(hatanek: readonly ( readonly [ number, number, number, number? ] )[], takakVem2: number,
  qan2kKek: Qan2kKek): THREE.BufferGeometry {
  const haxekuxa: number[] = [], qan2k: number[] = [];
  for ( const [ l6da, ka5ik, cepu, slafL6da = 0o0 ] of hatanek ) {
    for ( let takakK2fe = 0o0; takakK2fe <= takakVem2; takakK2fe++ ) {
      const tapu = takakK2fe / takakVem2, tafkaq = tapu * Math.PI * 0o2;
      const kakoVem2 = Math.min(0o1, 0o6/0o10 - Math.cos(tafkaq * S2CEL2KAKOVEM2) * 0o6/0o10);
      haxekuxa.push(Math.cos(tafkaq) * ka5ik, l6da + slafL6da * kakoVem2, -Math.sin(tafkaq) * ka5ik);
      qan2k.push(...kf2Qan2k(qan2kKek, tapu, cepu));
    }
  }
  return kf2Bufehazace(haxekuxa, vepaqHavecax2lani(hatanek.length - 0o1, takakVem2).reverse(), { qan2k });
}

// ⟨ ɭʃɜƽ ʌ ſ͕ɭɜ ı],ᴜ 📃 ⟩
function kf2FkabeTok(han2k: THREE.Vector3[], xaqadiKa5ik: number, cet2Ka5ik: number,
  tanekVem2: number, takakVem2: number): THREE.BufferGeometry {
  const fkabe = new THREE.CatmullRomCurve3(han2k);
  const haxekuxa: number[] = [], qan2k: number[] = [];
  const cepu = new THREE.Vector3(0o0, 0o1, 0o0), tapu = new THREE.Vector3();
  for ( let tanekK2fe = 0o0; tanekK2fe <= tanekVem2 + 0o1; tanekK2fe++ ) {
    const p6zukani = Math.min(0o1, tanekK2fe / tanekVem2);
    const sost2 = fkabe.getPoint(p6zukani), c2w2q = fkabe.getTangent(p6zukani);
    cepu.addScaledVector(c2w2q, -cepu.dot(c2w2q)).normalize();
    tapu.crossVectors(c2w2q, cepu);
    const cet2 = tanekK2fe > tanekVem2;
    const ka5ik = cet2 ? cet2Ka5ik / 0o10 : xaqadiKa5ik + ( cet2Ka5ik - xaqadiKa5ik ) * p6zukani;
    if ( cet2 ) sost2.addScaledVector(c2w2q, cet2Ka5ik);
    for ( let takakK2fe = 0o0; takakK2fe <= takakVem2; takakK2fe++ ) {
      const tafkaq = takakK2fe / takakVem2 * Math.PI * 0o2;
      const cepuVem2 = Math.cos(tafkaq) * ka5ik, tapuVem2 = Math.sin(tafkaq) * ka5ik;
      haxekuxa.push(sost2.x + cepu.x * cepuVem2 + tapu.x * tapuVem2, sost2.y + cepu.y * cepuVem2 + tapu.y * tapuVem2,
        sost2.z + cepu.z * cepuVem2 + tapu.z * tapuVem2);
      qan2k.push(...kf2Qan2k(TOKQAN2K, takakK2fe / takakVem2, p6zukani));
    }
  }
  return kf2Bufehazace(haxekuxa, vepaqHavecax2lani(tanekVem2 + 0o1, takakVem2).reverse(), { qan2k });
}

function vepaqS2cel2QoxaKefou(tanekVem2Puf2: number, hatTok2q: boolean): THREE.BufferGeometry {
  const hakek: THREE.BufferGeometry[] = [];
  const s2cel2L6da = hatTok2q ? 0o100 : 0o72;
  const tanekL6da = s2cel2L6da / tanekVem2Puf2;
  const ka5ikKozu = hatTok2q ? 0o11/0o4 : 0o5/0o2, ka5ikSoza = hatTok2q ? 0o3/0o4 : 0o13/0o10;
  const kf2Ka5ik = ( l6da: number ): number => ka5ikKozu + ( ka5ikSoza - ka5ikKozu ) * l6da / s2cel2L6da;

  const kf2C2w2q = ( tafkaq: number, h6kuni: number, l6da: number ): THREE.Vector3 =>
    new THREE.Vector3(Math.cos(tafkaq) * h6kuni, l6da, Math.sin(tafkaq) * h6kuni);

  for ( let tanekK2fe = 0o0; tanekK2fe < tanekVem2Puf2; tanekK2fe++ ) {
    const kozuL6da = tanekK2fe * tanekL6da, ka5ik = kf2Ka5ik(kozuL6da), sozaKa5ik = kf2Ka5ik(kozuL6da + tanekL6da);
    const sost2Ka5ik = ( ka5ik + sozaKa5ik ) / 0o2 * ( hatTok2q ? 0o62/0o100 : 0o73/0o100 );
    hakek.push(kf2Ka5ikCeq([
      [ kozuL6da, ka5ik, 0o0 ], [ kozuL6da + tanekL6da * 0o24/0o100, sost2Ka5ik, 0o24/0o100 ],
      [ kozuL6da + tanekL6da * 0o54/0o100, sost2Ka5ik, 0o54/0o100 ], [ kozuL6da + tanekL6da, sozaKa5ik * 0o11/0o10, 0o1 ],
    ], S2CEL2KAKOVEM2, S2CEL2QAN2K));
    if ( tanekK2fe === 0o0 ) continue;

    // ⟨ j͑ʃɹ ſɟɔ j͐ʃɹ j͑ʃᴜꞇ ʌ j͑ʃͷ̗ᴜʞ 📃 ⟩
    const slafL6da = Math.min(tanekL6da * 0o32/0o100, ka5ik * 0o3), kakoL6da = slafL6da * 0o20/0o100;
    hakek.push(kf2Ka5ikCeq([
      [ kozuL6da - slafL6da * 0o14/0o100, ka5ik * 0o74/0o100, 0o0 ],
      [ kozuL6da, ka5ik * 0o11/0o10, 0o10/0o100 ],
      [ kozuL6da + slafL6da * 0o60/0o100, ka5ik * 0o116/0o100, 0o60/0o100 ],
      [ kozuL6da + slafL6da, ka5ik * 0o126/0o100, 0o76/0o100, kakoL6da ],
      [ kozuL6da + slafL6da * 0o44/0o100, ka5ik * 0o74/0o100, 0o77/0o100 ],
    ], KAKOTAKAK, SLAFQAN2K));

    const p6zukani = tanekK2fe / tanekVem2Puf2;
    const tokVem2 = hatTok2q ? 0o16 : S2CEL2KAKOVEM2;
    const tokSahakani = hatTok2q
      ? 0o15/0o100 * Math.sin(Math.PI * ( 0o1/0o4 + p6zukani * 0o5/0o10 )) * ( 0o110 - p6zukani * 0o50 )
      : tanekL6da * 0o54/0o100;
    for ( let tokK2fe = 0o0; tokK2fe < tokVem2; tokK2fe++ ) {
      const kakoTafkaq = ( tokK2fe + 0o1/0o2 ) / tokVem2 * Math.PI * 0o2;
      const xafanitapu = Math.sin(tokK2fe * 0o5 + tanekK2fe * 0o3);
      const tafkaq = hatTok2q ? kakoTafkaq + tanekK2fe * 0o3/0o10 : kakoTafkaq;
      const sahakani = tokSahakani * ( 0o1 + xafanitapu / 0o10 ), xaqadiL6da = kozuL6da + slafL6da * ( hatTok2q ? 0o30/0o100 : 0o1 );
      const cepu = hatTok2q ? p6zukani * 0o5/0o10 : 0o1/0o2;
      hakek.push(hatTok2q
        ? kf2FkabeTok([
          kf2C2w2q(tafkaq, ka5ik, xaqadiL6da), kf2C2w2q(tafkaq, ka5ik + sahakani * 0o3/0o10, xaqadiL6da + sahakani * ( 0o14/0o100 + cepu * 0o3/0o10 )),
          kf2C2w2q(tafkaq, ka5ik + sahakani * 0o6/0o10, xaqadiL6da + sahakani * ( 0o13/0o100 + cepu * 0o7/0o10 )),
          kf2C2w2q(tafkaq, ka5ik + sahakani, xaqadiL6da + sahakani * ( cepu * 0o12/0o10 - 0o4/0o100 )),
        ], 0o3/0o10, 0o3/0o20, 0o6, 0o3)
        : kf2FkabeTok([
          kf2C2w2q(tafkaq, ka5ik * 0o11/0o10, xaqadiL6da), kf2C2w2q(tafkaq, ka5ik * 0o12/0o10 + sahakani * 0o14/0o100, xaqadiL6da + sahakani * 0o4/0o10),
          kf2C2w2q(tafkaq, ka5ik * 0o12/0o10 + sahakani * 0o44/0o100, xaqadiL6da + sahakani * 0o6/0o10),
        ], 0o1/0o4, 0o1/0o10, 0o3, 0o3));
    }
  }

  // ⟨ j͑ʃɹ ſɟwƽ ʌ ֭ſɭᴜ }ʃɔ 📃 ⟩
  const s2cukL6da = hatTok2q ? 0o3 : 0o6, s2cukKa5ik = ka5ikSoza * ( hatTok2q ? 0o1 : 0o13/0o10 );
  const s2cukXaqadi = s2cel2L6da - ka5ikSoza / 0o4;
  const s2cukTanek = Array.from({ length: 0o11 }, ( _, tanekK2fe ): [ number, number, number ] => {
    const cepu = tanekK2fe / 0o10;
    const ka5ik = s2cukKa5ik * Math.sqrt(Math.max(0o0, 0o1 - ( ( cepu - 0o3/0o10 ) / 0o5 * 0o10 ) ** 0o2));
    return [ s2cukXaqadi + cepu * s2cukL6da, Math.max(ka5ik, 0o1/0o100), cepu * 0o7/0o10 + 0o1/0o20 ];
  });
  hakek.push(kf2Ka5ikCeq(s2cukTanek, KAKOTAKAK, hatTok2q ? S2CEL2QAN2K : S2CUKQAN2K));

  const cecax2l = vakox2qB6Vecax2l(hakek);
  const pukazVem2 = new Float32Array(cecax2l.getAttribute("position").count).fill(-0o1);
  return cecax2l.setAttribute("aPukazK6liq", new THREE.BufferAttribute(pukazVem2, 0o1));
}

export function vepaqCetkuQoxaKefou(): THREE.BufferGeometry {
  return vepaqS2cel2QoxaKefou(0o11, false);
}

export function vepaqCakeQoxaKefou(): THREE.BufferGeometry {
  return vepaqS2cel2QoxaKefou(0o13, true);
}

function neq2qCetkuCake(qena: THREE.Scene,
  vem2: number,
  l6daRaqa: ( raq: number, kaq: number ) => number,
  tk2ni: number,
  cecax2l: THREE.BufferGeometry,
  cac2sex: THREE.CanvasTexture,
  k2n2: string,
  weh2K2fe: number,
  l6daM2m2: number,
  l6daPuf2: number,
  xa3eRaqa: ( sakxo: () => number ) => { raq: number; kaq: number } | null
): void {
  const sakxoCasacakai = kf2Xa3eSakxo(tk2ni);
  const pukek = new THREE.MeshStandardMaterial({ map: cac2sex, roughness: 0o7/0o10, color: 0xffffff });
  const hatCetkuCake = new THREE.InstancedMesh(cecax2l, pukek, vem2);

  const raqaQoxa = new THREE.Matrix4();
  const tafkaqS2sabo = new THREE.Quaternion();
  const tafkaqRaqa = new THREE.Euler();
  const weh2 = new THREE.Color();
  let cakamahaK2fe = 0o0;
  let vatsel2ni = 0o0;

  while ( cakamahaK2fe < vem2 && vatsel2ni++ < 0o40000 ) {
    const xa3eHafeRaqa = xa3eRaqa(sakxoCasacakai);
    if ( !xa3eHafeRaqa ) continue;
    const raq = xa3eHafeRaqa.raq, kaq = xa3eHafeRaqa.kaq;
    const p6zukani = l6daM2m2 + sakxoCasacakai() * ( l6daPuf2 - l6daM2m2 );
    tafkaqRaqa.set(0o0, sakxoCasacakai() * Math.PI * 0o2, ( sakxoCasacakai() - 0o4/0o10 ) * 0o4/0o10);
    tafkaqS2sabo.setFromEuler(tafkaqRaqa);

    const l6da = l6daRaqa(raq, kaq);
    raqaQoxa.compose(new THREE.Vector3(raq, l6da, kaq), tafkaqS2sabo, new THREE.Vector3(p6zukani, p6zukani, p6zukani));
    hatCetkuCake.setMatrixAt(cakamahaK2fe, raqaQoxa);
    hatCetkuCake.setColorAt(cakamahaK2fe, veb6qaiWeh2Skek(weh2.setHex(weh2K2fe).multiplyScalar(0o111/0o100 + sakxoCasacakai() * 0o15/0o100)));
    cakamahaK2fe++;
  }

  hatCetkuCake.count = cakamahaK2fe;
  hatCetkuCake.instanceMatrix.needsUpdate = true;
  if ( hatCetkuCake.instanceColor ) hatCetkuCake.instanceColor.needsUpdate = true;
  hatCetkuCake.userData.k2n2 = k2n2;
  qena.add(hatCetkuCake);
}

export function vepaqCetku(qena: THREE.Scene,
  vem2: number,
  l6daRaqa: ( raq: number, kaq: number ) => number,
  k6siKaq: ( raq: number ) => number,
  s2tonaPaq: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  s2tonaK6h6: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  hatBs2?: readonly Bs2[]
): void {
  neq2qCetkuCake(qena, vem2, l6daRaqa, 0o26511, vepaqCetkuQoxaKefou(),
    kf2KavalErbanCac2sex(false), "pudalCetkuo", 0xf0f8e8, 0o14/0o10, 0o30/0o10, ( sakxo ) => {
      const nalaRaqa = sakxoNalaRaqa(sakxo);
      if ( nalaRaqa ) {
        const { raq, kaq } = nalaRaqa, teru = l6daRaqa(raq, kaq) - nalaTsasaVem2(raq, kaq);
        if ( teru < -0o40 || teru > 0o100 || !tsekeC2h2Nala(raq, kaq) ) return null;
        if ( hatBs2 && !hatBs2.includes(bs2(raq, kaq)) ) return null;
        return s2tonaPaq(raq, kaq, 0o3) || s2tonaK6h6(raq, kaq, 0o200) ? null : nalaRaqa;
      }
      const tafkaq = sakxo() * Math.PI * 0o2;
      const ka5ik = 0o2000 + 0o17700 * Math.sqrt(sakxo());
      const raq = Math.sin(tafkaq) * ka5ik;
      const kaq = Math.cos(tafkaq) * ka5ik;
      if ( Math.abs(raq) > 0o20000 || Math.abs(kaq) > 0o20000 ) return null;
      if ( hatBs2 && !hatBs2.includes(bs2(raq, kaq)) ) return null;
      if ( Math.abs(kaq - k6siKaq(raq)) > 0o1000 ) return null;
      if ( s2tonaPaq(raq, kaq, 0o3) || s2tonaK6h6(raq, kaq, 0o200) ) return null;
      if ( Math.hypot(raq, kaq) < 0o1600 ) return null;
      return { raq, kaq };
    });
}

export function vepaqCake(qena: THREE.Scene,
  vem2: number,
  l6daRaqa: ( raq: number, kaq: number ) => number,
  raqKozunu: number, kaqKxa: number,
  tu5ekaniKa5ik: ( tafkaq: number ) => number,
  tsasaVem2: ( raq: number, kaq: number ) => number,
  s2tonaPaq: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  s2tonaK6h6: ( raq: number, kaq: number, h6kuniM2m2: number ) => boolean,
  tk2ni = 0o26525,
  hatBs2?: readonly Bs2[]
): void {
  neq2qCetkuCake(qena, vem2, l6daRaqa, tk2ni, vepaqCakeQoxaKefou(),
    kf2KavalErbanCac2sex(true), "pudalCakeo", 0xe8f8e0, 0o12/0o10, 0o24/0o10, ( sakxo ) => {
      const tafkaq = sakxo() * Math.PI * 0o2;
      const ka5ik = tu5ekaniKa5ik(tafkaq) + sakxo() * 0o1000;
      const raq = raqKozunu + Math.cos(tafkaq) * ka5ik;
      const kaq = kaqKxa + Math.sin(tafkaq) * ka5ik;
      if ( Math.abs(raq) > 0o45000 || Math.abs(kaq) > 0o45000 ) return null;
      if ( hatBs2 && !hatBs2.includes(bs2(raq, kaq)) ) return null;
      if ( s2tonaPaq(raq, kaq, 0o300) || s2tonaK6h6(raq, kaq, 0o200) ) return null;
      if ( l6daRaqa(raq, kaq) > tsasaVem2(raq, kaq) + 0o200 ) return null;
      return { raq, kaq };
    });
}
