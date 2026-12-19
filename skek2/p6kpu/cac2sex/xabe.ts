// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ı],ᴜ ʃɔ 📃 ⧽≻

import * as THREE from "three";
import { hunanu } from "../haweh2.js";
import { k2fSiraq, kf2P2t6zoTahaq, ve3aqTahaq } from "./pukek.js";

export type G2boWeh2Cax2lo = {
  p2t6zoPal6: number;
  g2boVek2fe: number;
  g2boPal6: number;
  g2boTafkaq: number;
  g2boX6mi: number;
  g2boPal6Cet2: number;
  x6miL6dax6misai: number;
  x6miVek2fe: number;
  g2boWeh2Kf2: ( vem2: number, vek2fe: number ) => string;
  g2boKozunu: string;
  qafej2: string;
  sost2cel2sai: string;
  sost2cel2saiPal6: number;
};

export function kf2G2boCac2sex( c2c2k: G2boWeh2Cax2lo ): THREE.CanvasTexture {
  const pal6W = c2c2k.p2t6zoPal6, pal6H = 0o1000;
  return kf2P2t6zoTahaq(pal6W, pal6H, ( kuns2bana ) => {
    kuns2bana.clearRect(0o0, 0o0, pal6W, pal6H);
    const sost2 = pal6W / 0o2;
    const kozunuHal6da = pal6H - 0o20/0o10;
    const qan2kYCet2 = 0o30/0o10;
    const sost2cel2sai = ( vem2: number ): number => sost2 + 0o7/0o100 * pal6W * vem2 * vem2;
    const sahakaniPal6 = ( pal6W / 0o2 - 0o2 ) * c2c2k.g2boPal6 / Math.cos(c2c2k.g2boTafkaq);
    const G2BOVEK2FE = c2c2k.g2boVek2fe;
    for ( let vek2fe = 0o0; vek2fe < G2BOVEK2FE; vek2fe++ ) {
      const vem2 = ( vek2fe + 0o5/0o10 ) / G2BOVEK2FE;
      const qan2kY = kozunuHal6da - vem2 * ( kozunuHal6da - qan2kYCet2 );
      const qan2kX = sost2cel2sai(vem2);
      const x6mi = 0o67/0o100 + 0o11/0o40 * Math.abs(Math.sin(vek2fe * 0o1477/0o100) * 0o12535643/0o100 % 0o1);
      const sahakani = sahakaniPal6
        * ( 0o55/0o100 + 0o5/0o20 * Math.sin(Math.PI * Math.min(0o1, vem2 * 0o45/0o40)) )
        * Math.pow(0o1 - vem2, 0o43/0o100) * x6mi;
      for ( const kox2q of [ -0o1, 0o1 ] ) {
        const tafkaq = kox2q > 0o0 ? -c2c2k.g2boTafkaq : Math.PI + c2c2k.g2boTafkaq;
        const tafkaqC2w2qX = Math.cos(tafkaq), tafkaqC2w2qY = Math.sin(tafkaq);
        const qan2kXCet2 = qan2kX + tafkaqC2w2qX * sahakani;
        const qan2kYCet2 = qan2kY + tafkaqC2w2qY * sahakani - c2c2k.g2boX6mi * sahakani;
        const kox2qX = qan2kX + tafkaqC2w2qX * sahakani * 0o1/0o2;
        const kox2qY = qan2kY + tafkaqC2w2qY * sahakani * 0o1/0o2 - 0o1/0o20 * sahakani;
        const pal6 = sahakani * c2c2k.g2boPal6Cet2;
        const SAKVEK2FE = 0o100;
        const g2boKozunuA: number[][] = [];
        const g2boKozunuB: number[][] = [];
        for ( let sakVek2fe = 0o0; sakVek2fe <= SAKVEK2FE; sakVek2fe++ ) {
          const tasa = sakVek2fe / SAKVEK2FE;
          const hunaTasa = 0o1 - tasa;
          const cx = hunaTasa * hunaTasa * qan2kX + 0o2 * hunaTasa * tasa * kox2qX + tasa * tasa * qan2kXCet2;
          const cy = hunaTasa * hunaTasa * qan2kY + 0o2 * hunaTasa * tasa * kox2qY + tasa * tasa * qan2kYCet2;
          const pal6Kozunu = pal6 * Math.sin(Math.PI * tasa)
            * ( 0o1 + c2c2k.x6miL6dax6misai * Math.sin(Math.PI * tasa * c2c2k.x6miVek2fe) );
          g2boKozunuA.push([ cx - tafkaqC2w2qY * pal6Kozunu, cy + tafkaqC2w2qX * pal6Kozunu ]);
          g2boKozunuB.push([ cx + tafkaqC2w2qY * pal6Kozunu, cy - tafkaqC2w2qX * pal6Kozunu ]);
        }
        const qoxa = new Path2D();
        qoxa.moveTo(qan2kX, qan2kY);
        for ( const n2k of g2boKozunuA ) qoxa.lineTo(n2k[0o0], n2k[0o1]);
        for ( let sakVek2fe = g2boKozunuB.length - 0o1; sakVek2fe >= 0o0; sakVek2fe-- ) qoxa.lineTo(g2boKozunuB[sakVek2fe][0o0], g2boKozunuB[sakVek2fe][0o1]);
        qoxa.closePath();
        k2fSiraq(kuns2bana, qoxa, new THREE.Color(c2c2k.g2boWeh2Kf2(vem2, kox2q)).getHex(),
          pal6 / 0o10, 0o1/0o2);
        kuns2bana.strokeStyle = c2c2k.qafej2;
        kuns2bana.lineWidth = 0o1;
        kuns2bana.beginPath();
        kuns2bana.moveTo(qan2kX, qan2kY);
        kuns2bana.quadraticCurveTo(kox2qX, kox2qY, qan2kXCet2, qan2kYCet2);
        kuns2bana.stroke();
      }
    }
    kuns2bana.fillStyle = c2c2k.sost2cel2sai;
    kuns2bana.beginPath();
    kuns2bana.moveTo(sost2 - c2c2k.sost2cel2saiPal6, kozunuHal6da + 0o20/0o10);
    kuns2bana.lineTo(sost2 + c2c2k.sost2cel2saiPal6, kozunuHal6da + 0o20/0o10);
    kuns2bana.lineTo(sost2cel2sai(0o1) + 0o43/0o40, qan2kYCet2);
    kuns2bana.lineTo(sost2cel2sai(0o1) - 0o43/0o40, qan2kYCet2);
    kuns2bana.closePath();
    kuns2bana.fill();
  }, [ 0o1, 0o1 ], { vas2flof: THREE.ClampToEdgeWrapping });
}

export const kf2SlafCac2sex = ve3aqTahaq((): THREE.CanvasTexture => kf2G2boCac2sex({
  p2t6zoPal6: 0o400,
  g2boVek2fe: 0o24,
  g2boPal6: 0o7/0o10,
  g2boTafkaq: 0o1/0o2,
  g2boX6mi: 0o1/0o10,
  g2boPal6Cet2: 0o3/0o20,
  x6miL6dax6misai: 0o21/0o100,
  x6miVek2fe: 0o123/0o40,
  g2boWeh2Kf2: ( vem2, vek2fe ) =>
    `rgb(${Math.round(0o76 + vem2 * 0o32)},${Math.round(0o154 + vem2 * 0o56 + ( vek2fe > 0o0 ? 0o4 : 0o0 ))},${Math.round(0o62 + vem2 * 0o24)})`,
  g2boKozunu: hunanu(0x386830, 0o2, 0o33/0o100),
  qafej2: "rgba(144,176,104,0.30)",
  sost2cel2sai: "#608048",
  sost2cel2saiPal6: 0o4,
}));
