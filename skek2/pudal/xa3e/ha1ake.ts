// ≺⧼ ֭ſɭᴜ ſᶘᴜ ſɭɔ 🌾 ⧽≻
import * as THREE from "three";
import { kf2KavalErbanCac2sex } from "../../p6kpu/cac2sex/sepo-fe1af.js";
import { kf2Bufehazace, vakox2qB6Vecax2l } from "../../p6kpu/hakox2q.js";
import { bs2, type Bs2 } from "../../../kanta/nala/mut6q-soza.js";
import { kf2Xa3eSakxo } from "./sakxo-xa3e.js";
import { veb6qaiWeh2Skek } from "../../p6kpu/haweh2.js";

function kf2S2cel2Tanek(ka5ikKozu: number, ka5ikSoza: number, l6da: number,
  kakoVem2: number, sozaSefini: number): THREE.BufferGeometry {
  const c2q = kakoVem2 * 0o2;
  const haxekuxa: number[] = [];
  const qan2k: number[] = [];
  const havecax2lani: number[] = [];
  for ( let kakoK2fe = 0o0; kakoK2fe < c2q; kakoK2fe++ ) {
    const tafkaq = kakoK2fe / c2q * Math.PI * 0o2;
    const vap6zukani = ( kakoK2fe % 0o2 === 0o0 ) ? 0o1 : ( 0o1 - sozaSefini );
    haxekuxa.push(Math.cos(tafkaq) * ka5ikKozu * vap6zukani, 0o0, Math.sin(tafkaq) * ka5ikKozu * vap6zukani);
    qan2k.push(kakoK2fe / c2q, 0o0);
    haxekuxa.push(Math.cos(tafkaq) * ka5ikSoza * vap6zukani, l6da, Math.sin(tafkaq) * ka5ikSoza * vap6zukani);
    qan2k.push(kakoK2fe / c2q, 0o1);
  }
  for ( let kakoK2fe = 0o0; kakoK2fe < c2q; kakoK2fe++ ) {
    const haxekuxaK2fe = kakoK2fe * 0o2, haxekuxaK2feP2sadi = kakoK2fe * 0o2 + 0o1;
    const haxekuxaK2feSoza = ( ( kakoK2fe + 0o1 ) % c2q ) * 0o2, haxekuxaK2feSozaP2sadi = haxekuxaK2feSoza + 0o1;
    havecax2lani.push(haxekuxaK2fe, haxekuxaK2feP2sadi, haxekuxaK2feSoza, haxekuxaK2feP2sadi, haxekuxaK2feSozaP2sadi, haxekuxaK2feSoza);
  }
  const kozuHaxekuxaK2fe = c2q * 0o2, sozaHaxekuxaK2fe = kozuHaxekuxaK2fe + 0o1;
  haxekuxa.push(0o0, 0o0, 0o0); qan2k.push(0o1/0o2, 0o0);
  haxekuxa.push(0o0, l6da, 0o0); qan2k.push(0o1/0o2, 0o1);
  for ( let kakoK2fe = 0o0; kakoK2fe < c2q; kakoK2fe++ ) {
    const haxekuxaK2fe = kakoK2fe * 0o2, haxekuxaK2feP2sadi = ( ( kakoK2fe + 0o1 ) % c2q ) * 0o2;
    havecax2lani.push(haxekuxaK2fe, haxekuxaK2feP2sadi, kozuHaxekuxaK2fe);
    havecax2lani.push(haxekuxaK2fe + 0o1, sozaHaxekuxaK2fe, haxekuxaK2feP2sadi + 0o1);
  }
  return kf2Bufehazace(haxekuxa, havecax2lani, { qan2k });
}

function vepaqS2cel2QoxaKefou(tanekVem2Puf2: number, hatTok2q: boolean, hatKantonaqct2kai: boolean): THREE.BufferGeometry {
  const hakek: THREE.BufferGeometry[] = [];
  const s2cel2TanekL6da = 0o1 / tanekVem2Puf2;
  const ka5ikKozu = 0o3/0o40;
  const ka5ikSoza = 0o1/0o40;

  const kakoVem2 = 0o10;
  const sozaSefini = hatTok2q ? 0o16/0o100 : 0o22/0o100;
  for ( let tom6K2fe = 0o0; tom6K2fe < tanekVem2Puf2; tom6K2fe++ ) {
    const l6daXaqadi = tom6K2fe * s2cel2TanekL6da;
    const ka5ikXaqadi = ka5ikKozu - ( ka5ikKozu - ka5ikSoza ) * ( tom6K2fe / tanekVem2Puf2 );
    const ka5ikP2sadi = ka5ikKozu - ( ka5ikKozu - ka5ikSoza ) * ( ( tom6K2fe + 0o1 ) / tanekVem2Puf2 );
    hakek.push(kf2S2cel2Tanek(ka5ikXaqadi, ka5ikP2sadi, s2cel2TanekL6da, kakoVem2, sozaSefini).translate(0o0, l6daXaqadi, 0o0));

    if ( tom6K2fe > 0o0 ) {
      const kozuL6da = s2cel2TanekL6da * 0o35/0o100;
      const s2cel2Kek = new THREE.CylinderGeometry(ka5ikXaqadi * 0o14/0o10, ka5ikXaqadi * 0o11/0o10,
        kozuL6da, kakoVem2, 0o1).translate(0o0, l6daXaqadi, 0o0);
      hakek.push(s2cel2Kek);
      if ( hatTok2q ) {
        const tok2qVem2 = 0o12;
        const s2qena = Math.sin(Math.PI * Math.min(0o1, ( tom6K2fe + 0o1 ) / tanekVem2Puf2));
        const sahakani = s2cel2TanekL6da * ( 0o43/0o40 + 0o103/0o40 * s2qena );
        const kakoH6kuni = 0o3/0o40 + 0o35/0o100 * ( tom6K2fe / tanekVem2Puf2 );
        for ( let tok2qK2fe = 0o0; tok2qK2fe < tok2qVem2; tok2qK2fe++ ) {
          const tafkaq = tok2qK2fe / tok2qVem2 * Math.PI * 0o2 + tom6K2fe * 0o3/0o10;

          const xaqadi = sahakani * 0o43/0o100, p2sadi = sahakani * 0o43/0o100;
          const hatTafkaq = [ kakoH6kuni, kakoH6kuni + 0o43/0o100 ];
          const hatSahakani = [ xaqadi, p2sadi ];
          let kozui = new THREE.Vector3(Math.sin(tafkaq) * ka5ikXaqadi, l6daXaqadi, Math.cos(tafkaq) * ka5ikXaqadi);
          for ( let tanekK2fe = 0o0; tanekK2fe < 0o2; tanekK2fe++ ) {
            const pabokTafkaq = hatTafkaq[tanekK2fe], sahakani = hatSahakani[tanekK2fe];
            const kek = new THREE.ConeGeometry(
              ka5ikXaqadi * ( tanekK2fe === 0o0 ? 0o13/0o40 : 0o17/0o100 ), sahakani, 0o4).translate(0o0, sahakani / 0o2, 0o0);
            const tok2qRaqaQoxa = new THREE.Matrix4().makeRotationY(tafkaq);
            tok2qRaqaQoxa.multiply(new THREE.Matrix4().makeRotationX(Math.PI / 0o2 - pabokTafkaq));
            kek.applyMatrix4(tok2qRaqaQoxa);
            kek.translate(kozui.x, kozui.y, kozui.z);
            hakek.push(kek);
            const c2w2q = new THREE.Vector3(
              Math.sin(tafkaq) * Math.cos(pabokTafkaq), Math.sin(pabokTafkaq), Math.cos(tafkaq) * Math.cos(pabokTafkaq));
            kozui = kozui.clone().add(c2w2q.multiplyScalar(sahakani));
            if ( tanekK2fe === 0o0 ) {
              const skeq = new THREE.CylinderGeometry(ka5ikXaqadi * 0o23/0o100, ka5ikXaqadi * 0o23/0o100,
                ka5ikXaqadi * 0o1/0o2, 0o4).translate(0o0, ka5ikXaqadi * 0o1/0o4, 0o0);
              const tok2qKekRaqaQoxa = new THREE.Matrix4().makeRotationY(tafkaq);
              tok2qKekRaqaQoxa.multiply(new THREE.Matrix4().makeRotationX(Math.PI / 0o2 - pabokTafkaq));
              skeq.applyMatrix4(tok2qKekRaqaQoxa);
              skeq.translate(kozui.x, kozui.y, kozui.z);
              hakek.push(skeq);
            }
          }
        }
      } else {

        const kakoL6da = s2cel2TanekL6da * 0o55/0o100;
        for ( let kakoK2fe = 0o0; kakoK2fe < kakoVem2; kakoK2fe++ ) {
          const tafkaq = kakoK2fe / kakoVem2 * Math.PI * 0o2;
          const kako = new THREE.ConeGeometry(ka5ikXaqadi * 0o1/0o2, kakoL6da, 0o3);
          const raqaQoxa = new THREE.Matrix4().makeRotationY(tafkaq);
          raqaQoxa.multiply(new THREE.Matrix4().makeRotationX(0o7/0o40));
          kako.applyMatrix4(raqaQoxa);
          kako.translate(Math.sin(tafkaq) * ka5ikXaqadi * 0o12/0o10,
            l6daXaqadi + kakoL6da * 0o35/0o100, Math.cos(tafkaq) * ka5ikXaqadi * 0o12/0o10);
          hakek.push(kako);
        }
      }
    }
  }
  if ( hatKantonaqct2kai ) {
    const kantonaqct2kaiSefini = ka5ikSoza * 0o3/0o2;
    const s2cel2Kek = new THREE.CylinderGeometry(ka5ikSoza * 0o6/0o10, ka5ikSoza * 0o6/0o10,
      0o4/0o100, 0o6).translate(0o0, 0o1 + 0o2/0o100, 0o0);
    hakek.push(s2cel2Kek);
    const p6zukaniVem2 = 0o5;
    for ( let tanekK2fe = 0o0; tanekK2fe < p6zukaniVem2; tanekK2fe++ ) {
      const p6zukani = tanekK2fe / p6zukaniVem2;
      const p6zukaniKa5ik = kantonaqct2kaiSefini * ( 0o1 - p6zukani * 0o6/0o10 );
      const c2q = new THREE.CylinderGeometry(p6zukaniKa5ik * 0o7/0o10, p6zukaniKa5ik, 0o3/0o100, 0o10)
        .translate(0o0, 0o1 + 0o4/0o100 + tanekK2fe * 0o3/0o100, 0o0);
      hakek.push(c2q);
    }
    const n2k = new THREE.ConeGeometry(kantonaqct2kaiSefini * 0o3/0o10, 0o3/0o100, 0o6)
      .translate(0o0, 0o1 + 0o4/0o100 + p6zukaniVem2 * 0o3/0o100 + 0o15/0o1000, 0o0);
    hakek.push(n2k);
  } else {
    const n2k = new THREE.ConeGeometry(0o1/0o100, 0o3/0o100, 0o6)
      .translate(0o0, 0o1 + 0o1/0o100, 0o0);
    hakek.push(n2k);
  }

  const cecax2l = vakox2qB6Vecax2l(hakek);
  cecax2l.scale(0o33/0o100, 0o1, 0o33/0o100);
  return cecax2l;
}

export function vepaqCetkuQoxaKefou(): THREE.BufferGeometry {
  return vepaqS2cel2QoxaKefou(0o13, false, true);
}

export function vepaqCakeQoxaKefou(): THREE.BufferGeometry {
  return vepaqS2cel2QoxaKefou(0o6, true, false);
}

function neq2qCetkuCake(qena: THREE.Scene,
  vem2: number,
  l6daRaqa: ( raq: number, kaq: number ) => number,
  tk2ni: number,
  cecax2l: THREE.BufferGeometry,
  cac2sex: THREE.CanvasTexture,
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

  while ( cakamahaK2fe < vem2 && vatsel2ni++ < 0o10000 ) {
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
    kf2KavalErbanCac2sex(false), 0xf0f8e8, 0o14/0o10, 0o30/0o10, ( sakxo ) => {
      const tafkaq = sakxo() * Math.PI * 0o2;
      const ka5ik = 0o20 + 0o177 * Math.sqrt(sakxo());
      const raq = Math.sin(tafkaq) * ka5ik;
      const kaq = Math.cos(tafkaq) * ka5ik;
      if ( Math.abs(raq) > 0o200 || Math.abs(kaq) > 0o200 ) return null;
      if ( hatBs2 && !hatBs2.includes(bs2(raq, kaq)) ) return null;
      if ( Math.abs(kaq - k6siKaq(raq)) > 0o10 ) return null;
      if ( s2tonaPaq(raq, kaq, 0o3) || s2tonaK6h6(raq, kaq, 0o2) ) return null;
      if ( Math.hypot(raq, kaq) < 0o16 ) return null;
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
    kf2KavalErbanCac2sex(true), 0xe8f8e0, 0o12/0o10, 0o24/0o10, ( sakxo ) => {
      const tafkaq = sakxo() * Math.PI * 0o2;
      const ka5ik = tu5ekaniKa5ik(tafkaq) + sakxo() * 0o10;
      const raq = raqKozunu + Math.cos(tafkaq) * ka5ik;
      const kaq = kaqKxa + Math.sin(tafkaq) * ka5ik;
      if ( Math.abs(raq) > 0o450 || Math.abs(kaq) > 0o450 ) return null;
      if ( hatBs2 && !hatBs2.includes(bs2(raq, kaq)) ) return null;
      if ( s2tonaPaq(raq, kaq, 0o3) || s2tonaK6h6(raq, kaq, 0o2) ) return null;
      if ( l6daRaqa(raq, kaq) > tsasaVem2(raq, kaq) + 0o2 ) return null;
      return { raq, kaq };
    });
}
