// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͐ʃᴜ ŋᷠɹ j͑ʃ'ɔ˞ͷ̗ʞ 📃 ⧽≻
import * as THREE from "three";
import { hunanu } from "../haweh2.js";
import { k2fSiraq, kf2P2t6zoTahaq, ve3aqTahaq } from "./pukek.js";

function kf2Kxa(): Path2D {
  const kxa = new Path2D();
  kxa.moveTo(0o40, 0o200);
  kxa.bezierCurveTo(0o40, 0o110, 0o140, 0o60, 0o300, 0o60);
  kxa.bezierCurveTo(0o440, 0o60, 0o640, 0o100, 0o740, 0o200);
  kxa.bezierCurveTo(0o640, 0o300, 0o440, 0o340, 0o300, 0o340);
  kxa.bezierCurveTo(0o140, 0o340, 0o40, 0o270, 0o40, 0o200);
  kxa.closePath();
  return kxa;
}

function kf2SlafX6mi(saxeni: number, pal6H: number, vek2fe: number): Path2D {
  const slafX6miKox2q = new Path2D();
  const vem2 = ( vem2: number ): number => 0o200 + vek2fe * vem2;
  slafX6miKox2q.moveTo(saxeni, vem2(0o20));
  slafX6miKox2q.bezierCurveTo(saxeni, vem2(pal6H / 0o2),
    saxeni + 0o40, vem2(pal6H), saxeni + 0o120, vem2(pal6H));
  slafX6miKox2q.bezierCurveTo(saxeni + 0o160, vem2(pal6H),
    saxeni + 0o200, vem2(pal6H * 0o3 / 0o4), saxeni + 0o160, vem2(pal6H / 0o2));
  slafX6miKox2q.bezierCurveTo(saxeni + 0o140, vem2(pal6H / 0o4),
    saxeni + 0o100, vem2(0o20), saxeni + 0o40, vem2(0o20));
  slafX6miKox2q.bezierCurveTo(saxeni + 0o20, vem2(0o20),
    saxeni, vem2(0o10), saxeni, vem2(0o20));
  slafX6miKox2q.closePath();
  return slafX6miKox2q;
}

function k2fKsik(kuns2bana: CanvasRenderingContext2D, weh2: number): void {
  for ( const vek2fe of [ -0o1, 0o1 ] ) {
    for ( const [ saxeni, pal6H ] of [ [ 0o130, 0o120 ], [ 0o330, 0o70 ] ] ) {
      k2fSiraq(kuns2bana, kf2SlafX6mi(saxeni, pal6H, vek2fe), weh2, 0o10, 0o4);
    }
  }
  kuns2bana.beginPath();
  kuns2bana.moveTo(0o60, 0o200);
  kuns2bana.bezierCurveTo(0o260, 0o200, 0o500, 0o210, 0o710, 0o200);
  kuns2bana.strokeStyle = hunanu(weh2, 0o4);
  kuns2bana.lineWidth = 0o4;
  kuns2bana.lineCap = "round";
  kuns2bana.stroke();
}

export const kf2Lam2vnSlafCac2sex = ve3aqTahaq((): THREE.CanvasTexture => {
  const g2boWeh2 = 0x98b078;
  const pal6W = 0o1000, pal6H = 0o400;
  return kf2P2t6zoTahaq(pal6W, pal6H, ( kuns2bana ) => {
    kuns2bana.clearRect(0o0, 0o0, pal6W, pal6H);
    const kxa = kf2Kxa();
    k2fSiraq(kuns2bana, kxa, g2boWeh2, 0o20, 0o4);
    kuns2bana.save();
    kuns2bana.clip(kxa);
    k2fKsik(kuns2bana, g2boWeh2);
    kuns2bana.restore();
  }, [ 0o1, 0o1 ], { vas2flof: THREE.ClampToEdgeWrapping, s2haba: 0o4 });
});
