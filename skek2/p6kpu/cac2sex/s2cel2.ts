// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͑ʃɹ ſɟɔ j͐ʃɹ 📃 ⧽≻

import * as THREE from "three";
import { k2fSiraqTahaq, kf2P2t6zoTahaq, ve3aqTahaq } from "./pukek.js";

export const s2cel2W = 0o400, s2cel2H = 0o3000;

export interface SlafSak {
  qan2kX: number; qan2kY: number; sahakani: number; x6mi: number; pal6: number;
}

export function k2fSak(kuns2bana: CanvasRenderingContext2D, sak: SlafSak, weh2: string): void {
  kuns2bana.save();
  kuns2bana.strokeStyle = weh2;
  kuns2bana.lineWidth = sak.pal6;
  kuns2bana.lineCap = "round";
  kuns2bana.beginPath();
  kuns2bana.moveTo(sak.qan2kX, sak.qan2kY);
  kuns2bana.quadraticCurveTo(sak.qan2kX + sak.x6mi, sak.qan2kY + sak.sahakani * 0o4/0o10, sak.qan2kX - sak.x6mi * 0o6/0o10, sak.qan2kY + sak.sahakani);
  kuns2bana.stroke();
  kuns2bana.restore();
}

export const kf2SlafCac2sex = ve3aqTahaq((): THREE.CanvasTexture => {
  return kf2P2t6zoTahaq(s2cel2W, s2cel2H, ( kuns2bana ) => {
    k2fSiraqTahaq(kuns2bana, [ 0xf8f8f0, 0xe8e8e0, 0xd8d8d0 ], 0o5413, 0o2, 0o40);
  }, [ 0o1, 0o1 ], { s2haba: 0o4 });
});
