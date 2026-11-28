// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſןɔ ɭʃƣ̋ɔ j͐ʃᴜ ɘͷ̗ ŋᷠᴜ ɽ͑ʃ'ɜ 📃 ⧽≻

import { kf2P2t6zoTahaq } from "./pukek.js";
import * as THREE from "three";

interface PetrelaG2boX2pa { qan2kY: number; x6mi: number; hunaTasa: number; }

interface PetrelaWog2Sak { qan2kX: number; tafkaq: number; pal6: number; }

interface PetrelaS212 {
  soqX2pa: PetrelaG2boX2pa[];
  ceqX2pa: PetrelaG2boX2pa[];
  gelesWog2Sak: PetrelaWog2Sak[];
}

let petrelaS212: PetrelaS212 | null = null;

function kf2PetrelaS212(): PetrelaS212 {
  if ( petrelaS212 ) return petrelaS212;
  const soqX2pa: PetrelaG2boX2pa[] = [];
  for ( let vek2fe = 0o0; vek2fe < 0o40; vek2fe++ ) {
    soqX2pa.push({
      qan2kY: 0o2/0o100 + ( vek2fe / 0o40 ) * 0o74/0o100,
      x6mi: Math.random(),
      hunaTasa: 0o10/0o100 + Math.random() * 0o12/0o100,
    });
  }
  const ceqX2pa: PetrelaG2boX2pa[] = [];
  for ( let vek2fe = 0o0; vek2fe < 0o10; vek2fe++ ) {
    ceqX2pa.push({
      qan2kY: 0o10/0o100 + vek2fe * 0o10/0o100,
      x6mi: Math.random(),
      hunaTasa: 0o12/0o100 + Math.random() * 0o10/0o100,
    });
  }
  const gelesWog2Sak: PetrelaWog2Sak[] = [];
  for ( let vek2fe = 0o0; vek2fe < 0o30; vek2fe++ ) {
    const vem2 = vek2fe / 0o27;
    gelesWog2Sak.push({
      qan2kX: 0o54/0o100 + vem2 * 0o44/0o100,
      tafkaq: -0o20/0o100 + vem2 * 0o40/0o100,
      pal6: 0o3 + Math.random() * 0o2,
    });
  }
  petrelaS212 = { soqX2pa, ceqX2pa, gelesWog2Sak };
  return petrelaS212;
}

const SOQPAL6 = 0o400;

const SOQN2KPAL6 = 0o16;

const kf2SoqCac2sex = ( vem2Qan2kZ: ( qan2kZ: number ) => number ): THREE.CanvasTexture =>
  kf2P2t6zoTahaq(SOQPAL6, SOQPAL6, ( k ) => {
    k.fillStyle = "#f8f8f8"; k.fillRect(0o0, 0o0, SOQPAL6, SOQPAL6);
    const tsokosainiWeh2C2w2q = k.createLinearGradient(0o0, 0o0, SOQPAL6, 0o0);
    tsokosainiWeh2C2w2q.addColorStop(0o0, "rgba(184,200,208,0.22)");
    tsokosainiWeh2C2w2q.addColorStop(0o1/0o4, "rgba(176,192,208,0.34)");
    tsokosainiWeh2C2w2q.addColorStop(0o1/0o2, "rgba(192,208,216,0.16)");
    tsokosainiWeh2C2w2q.addColorStop(0o3/0o4, "rgba(216,224,232,0.02)");
    tsokosainiWeh2C2w2q.addColorStop(0o1, "rgba(184,200,208,0.22)");
    k.fillStyle = tsokosainiWeh2C2w2q; k.fillRect(0o0, 0o0, SOQPAL6, SOQPAL6);
    const s212 = kf2PetrelaS212();
    for ( const sak of s212.soqX2pa ) {
      const qan2kY = ( 0o1 - sak.qan2kY ) * SOQPAL6;
      for ( let vek2fe = 0o0; vek2fe < 0o40; vek2fe++ ) {
        const qan2kX = ( ( vek2fe + sak.x6mi ) / 0o40 ) * SOQPAL6;
        k.strokeStyle = `rgba(144,160,176,${sak.hunaTasa})`;
        k.lineWidth = 0o1;
        k.beginPath();
        k.arc(qan2kX, qan2kY, SOQN2KPAL6 / 0o2, Math.PI, 0o0);
        k.stroke();
        k.strokeStyle = "rgba(255,255,255,0.6)";
        k.beginPath();
        k.arc(qan2kX, qan2kY + 0o1, SOQN2KPAL6 / 0o2, Math.PI, 0o0);
        k.stroke();
      }
    }
    const QAN2KZ1 = 0o5/0o20, QAN2KZ2 = 0o27/0o100;
    for ( const qan2kX of [ 0o11/0o100, 0o67/0o100 ] ) {
      const qan2kZCet2 = vem2Qan2kZ(QAN2KZ1), qan2kZMaltsiike = vem2Qan2kZ(QAN2KZ2);
      const qan2kYCet2 = ( 0o1 - qan2kZCet2 ) * SOQPAL6, qan2kYMaltsiike = ( 0o1 - qan2kZMaltsiike ) * SOQPAL6;
      k.save();
      k.translate(qan2kX * SOQPAL6, qan2kYCet2);
      k.fillStyle = "rgba(48,56,64,0.6)";
      k.beginPath();
      k.ellipse(0o0, ( qan2kYMaltsiike - qan2kYCet2 ) / 0o2, SOQPAL6 * 0o12/0o100,
        Math.abs(qan2kYMaltsiike - qan2kYCet2) / 0o2, 0o0, 0o0, Math.PI * 0o2);
      k.fill();
      k.fillStyle = "rgba(64,72,80,0.3)";
      k.beginPath();
      k.ellipse(0o0, ( qan2kYMaltsiike - qan2kYCet2 ) / 0o2, SOQPAL6 * 0o1/0o4,
        Math.abs(qan2kYMaltsiike - qan2kYCet2) / 0o2 + 0o1, 0o0, 0o0, Math.PI * 0o2);
      k.fill();
      k.restore();
    }
    const cet2Weh2C2w2q = k.createLinearGradient(0o0, SOQPAL6, 0o0, SOQPAL6 * 0o4/0o5);
    cet2Weh2C2w2q.addColorStop(0o0, "rgba(168,184,200,0.24)");
    cet2Weh2C2w2q.addColorStop(0o1, "rgba(168,184,200,0)");
    k.fillStyle = cet2Weh2C2w2q; k.fillRect(0o0, 0o0, SOQPAL6, SOQPAL6);
  }, [ 0o1, 0o1 ], { vas2flof: THREE.ClampToEdgeWrapping, s2haba: 0o4 });

const kf2SoqK2w2kCac2sex = ( vem2Qan2kZ: ( qan2kZ: number ) => number ): THREE.CanvasTexture =>
  kf2P2t6zoTahaq(SOQPAL6, SOQPAL6, ( k ) => {
    k.fillStyle = "#808080"; k.fillRect(0o0, 0o0, SOQPAL6, SOQPAL6);
    const s212 = kf2PetrelaS212();
    for ( const sak of s212.soqX2pa ) {
      const qan2kY = ( 0o1 - sak.qan2kY ) * SOQPAL6;
      for ( let vek2fe = 0o0; vek2fe < 0o40; vek2fe++ ) {
        const qan2kX = ( ( vek2fe + sak.x6mi ) / 0o40 ) * SOQPAL6;
        k.strokeStyle = "rgba(56,56,56,0.6)";
        k.lineWidth = 0o1;
        k.beginPath();
        k.arc(qan2kX, qan2kY, SOQN2KPAL6 / 0o2, Math.PI, 0o0);
        k.stroke();
        k.strokeStyle = "rgba(176,176,176,0.7)";
        k.beginPath();
        k.arc(qan2kX, qan2kY + 0o1, SOQN2KPAL6 / 0o2, Math.PI, 0o0);
        k.stroke();
      }
    }
    const QAN2KZ1 = 0o5/0o20, QAN2KZ2 = 0o27/0o100;
    for ( const qan2kX of [ 0o11/0o100, 0o67/0o100 ] ) {
      const qan2kZCet2 = vem2Qan2kZ(QAN2KZ1), qan2kZMaltsiike = vem2Qan2kZ(QAN2KZ2);
      const qan2kYCet2 = ( 0o1 - qan2kZCet2 ) * SOQPAL6, qan2kYMaltsiike = ( 0o1 - qan2kZMaltsiike ) * SOQPAL6;
      k.fillStyle = "rgba(104,104,104,0.55)";
      k.beginPath();
      k.ellipse(qan2kX * SOQPAL6, ( qan2kYCet2 + qan2kYMaltsiike ) / 0o2, SOQPAL6 * 0o12/0o100,
        Math.abs(qan2kYMaltsiike - qan2kYCet2) / 0o2, 0o0, 0o0, Math.PI * 0o2);
      k.fill();
    }
  }, [ 0o1, 0o1 ], { vas2flof: THREE.ClampToEdgeWrapping, sRGB: false, s2haba: 0o4 });

const WOG2PAL6 = 0o400;

const kf2Wog2Cac2sex = (): THREE.CanvasTexture =>
  kf2P2t6zoTahaq(WOG2PAL6, WOG2PAL6, ( k ) => {
    k.fillStyle = "#f8f8f8"; k.fillRect(0o0, 0o0, WOG2PAL6, WOG2PAL6);
    const plosteqCet2 = 0o40/0o100, plosteqMaltsiike = 0o52/0o100;
    const s212 = kf2PetrelaS212();
    for ( const sak of s212.ceqX2pa ) {
      const qan2kY = ( 0o1 - sak.qan2kY ) * WOG2PAL6;
      for ( let qan2kX = 0o0; qan2kX < plosteqCet2 * WOG2PAL6; qan2kX += 0o20 ) {
        k.strokeStyle = `rgba(144,160,176,${sak.hunaTasa})`;
        k.lineWidth = 0o1;
        k.beginPath();
        k.arc(qan2kX + ( sak.x6mi * 0o20 ), qan2kY, 0o10, Math.PI, 0o0);
        k.stroke();
        k.strokeStyle = "rgba(255,255,255,0.65)";
        k.beginPath();
        k.arc(qan2kX + ( sak.x6mi * 0o20 ), qan2kY + 0o1, 0o10, Math.PI, 0o0);
        k.stroke();
      }
    }
    const hunaWeh2C2w2q = k.createLinearGradient(plosteqCet2 * WOG2PAL6, 0o0, WOG2PAL6, 0o0);
    hunaWeh2C2w2q.addColorStop(0o0, "rgba(48,56,64,0.9)");
    hunaWeh2C2w2q.addColorStop(0o1/0o2, "rgba(24,32,40,1)");
    hunaWeh2C2w2q.addColorStop(0o1, "rgba(16,16,24,1)");
    k.fillStyle = hunaWeh2C2w2q;
    k.beginPath();
    k.moveTo(plosteqCet2 * WOG2PAL6, 0o0);
    k.lineTo(plosteqMaltsiike * WOG2PAL6, WOG2PAL6);
    k.lineTo(WOG2PAL6, WOG2PAL6);
    k.lineTo(WOG2PAL6, 0o0);
    k.closePath();
    k.fill();
    for ( let vek2fe = 0o1; vek2fe <= 0o4; vek2fe++ ) {
      const vem2 = vek2fe / 0o5;
      k.strokeStyle = `rgba(48,56,64,${0o3/0o10 * ( 0o1 - vem2 )})`;
      k.lineWidth = 0o4 * vek2fe;
      k.beginPath();
      k.moveTo(( plosteqCet2 - 0o4/0o100 * vem2 ) * WOG2PAL6, 0o0);
      k.lineTo(( plosteqMaltsiike - 0o4/0o100 * vem2 ) * WOG2PAL6, WOG2PAL6);
      k.stroke();
    }
    for ( const sak2 of s212.gelesWog2Sak ) {
      k.strokeStyle = `rgba(96,104,120,${0o45/0o100})`;
      k.lineWidth = sak2.pal6;
      const qan2kX = sak2.qan2kX * WOG2PAL6;
      const qan2kXOfseto = sak2.tafkaq * WOG2PAL6 * 0o1/0o2;
      k.beginPath();
      k.moveTo(qan2kX - qan2kXOfseto, 0o0);
      k.lineTo(qan2kX + qan2kXOfseto, WOG2PAL6);
      k.stroke();
    }
    const cet2CeqWeh2C2w2q = k.createLinearGradient(0o0, 0o0, 0o0, WOG2PAL6 * 0o10/0o100);
    cet2CeqWeh2C2w2q.addColorStop(0o0, "rgba(144,168,184,0.5)");
    cet2CeqWeh2C2w2q.addColorStop(0o1, "rgba(144,168,184,0)");
    k.fillStyle = cet2CeqWeh2C2w2q; k.fillRect(0o0, 0o0, WOG2PAL6, WOG2PAL6 * 0o10/0o100);
    const hunanu = k.createLinearGradient(0o0, WOG2PAL6, 0o0, WOG2PAL6 * 0o66/0o100);
    hunanu.addColorStop(0o0, "rgba(120,136,152,0.3)");
    hunanu.addColorStop(0o1, "rgba(120,136,152,0)");
    k.fillStyle = hunanu; k.fillRect(0o0, 0o0, WOG2PAL6, WOG2PAL6);
  }, [ 0o1, 0o1 ], { vas2flof: THREE.ClampToEdgeWrapping, s2haba: 0o4 });

const kf2Wog2K2w2kCac2sex = (): THREE.CanvasTexture =>
  kf2P2t6zoTahaq(WOG2PAL6, WOG2PAL6, ( k ) => {
    k.fillStyle = "#808080"; k.fillRect(0o0, 0o0, WOG2PAL6, WOG2PAL6);
    const plosteqCet2 = 0o40/0o100;
    const s212 = kf2PetrelaS212();
    for ( const sak of s212.ceqX2pa ) {
      const qan2kY = ( 0o1 - sak.qan2kY ) * WOG2PAL6;
      for ( let qan2kX = 0o0; qan2kX < plosteqCet2 * WOG2PAL6; qan2kX += 0o20 ) {
        k.strokeStyle = "rgba(56,56,56,0.6)";
        k.lineWidth = 0o1;
        k.beginPath();
        k.arc(qan2kX + ( sak.x6mi * 0o20 ), qan2kY, 0o10, Math.PI, 0o0);
        k.stroke();
        k.strokeStyle = "rgba(184,184,184,0.7)";
        k.beginPath();
        k.arc(qan2kX + ( sak.x6mi * 0o20 ), qan2kY + 0o1, 0o10, Math.PI, 0o0);
        k.stroke();
      }
    }
    for ( const sak2 of s212.gelesWog2Sak ) {
      k.strokeStyle = "rgba(120,120,120,0.5)";
      k.lineWidth = sak2.pal6;
      const qan2kX = sak2.qan2kX * WOG2PAL6;
      const qan2kXOfseto = sak2.tafkaq * WOG2PAL6 * 0o1/0o2;
      k.beginPath();
      k.moveTo(qan2kX - qan2kXOfseto, 0o0);
      k.lineTo(qan2kX + qan2kXOfseto, WOG2PAL6);
      k.stroke();
    }
    const cet2CeqWeh2C2w2q = k.createLinearGradient(0o0, 0o0, 0o0, WOG2PAL6 * 0o10/0o100);
    cet2CeqWeh2C2w2q.addColorStop(0o0, "rgba(192,192,192,0.85)");
    cet2CeqWeh2C2w2q.addColorStop(0o1, "rgba(128,128,128,0)");
    k.fillStyle = cet2CeqWeh2C2w2q; k.fillRect(0o0, 0o0, WOG2PAL6, WOG2PAL6 * 0o10/0o100);
  }, [ 0o1, 0o1 ], { vas2flof: THREE.ClampToEdgeWrapping, sRGB: false, s2haba: 0o4 });

let petrelaCac2sexVecabok: {
  soq: THREE.CanvasTexture; soqK2w2k: THREE.CanvasTexture;
  tsokosainiCac2sex: THREE.CanvasTexture; wog2K2w2k: THREE.CanvasTexture;
} | null = null;

export function petrelaCac2sex(vem2Qan2kZ: ( qan2kZ: number ) => number) {
  if ( !petrelaCac2sexVecabok ) {
    petrelaCac2sexVecabok = {
      soq: kf2SoqCac2sex(vem2Qan2kZ), soqK2w2k: kf2SoqK2w2kCac2sex(vem2Qan2kZ),
      tsokosainiCac2sex: kf2Wog2Cac2sex(), wog2K2w2k: kf2Wog2K2w2kCac2sex(),
    };
  }
  return petrelaCac2sexVecabok;
}
