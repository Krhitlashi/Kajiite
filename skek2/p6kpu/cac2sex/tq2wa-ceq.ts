// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ɭʃȝɹ ᶅſᴜ ʌ ſɟɔȝ 📃 ⧽≻

import { kf2Qa5esc2Tahaq } from "./pukek.js";
import * as THREE from "three";

interface Tq2waCeqN2k {
  sahakani: number; qan2kZKef: number; t2banuKox2q: number; t2banuQan2kZ: number;
}

export function kf2Tq2waCeqCac2sex( tafkaqCeq: Tq2waCeqN2k ): THREE.CanvasTexture {
  const { sahakani, qan2kZKef, t2banuKox2q, t2banuQan2kZ } = tafkaqCeq;
  const pal6W = 0o400, pal6H = 0o1000;
  return kf2Qa5esc2Tahaq(pal6W, pal6H, ( kuns2bana ) => {
    const ar2ha = kuns2bana.createLinearGradient(0o0, 0o0, pal6W, 0o0);
    ar2ha.addColorStop(0o0, "#90a8b0");
    ar2ha.addColorStop(0o14/0o100, "#688890");
    ar2ha.addColorStop(0o25/0o100, "#385060");
    ar2ha.addColorStop(0o36/0o100, "#688890");
    ar2ha.addColorStop(0o5/0o10, "#90a8b0");
    ar2ha.addColorStop(0o7/0o10, "#e0e8f0");
    ar2ha.addColorStop(0o4/0o5, "#c0d8d8");
    ar2ha.addColorStop(0o1, "#90a8b0");
    kuns2bana.fillStyle = ar2ha;
    kuns2bana.fillRect(0o0, 0o0, pal6W, pal6H);
    const tsokosainiVap6zuk = ( qan2kX: number ): number =>
      ( 0o1 + Math.cos(( qan2kX / pal6W - 0o25/0o100 ) * Math.PI * 0o2)) * 0o1/0o2;
    const k2fXeta = ( qan2kX: number, qan2kY: number, ka5ik: number, x6mi: number,
      t6fani: number, weh2: string ): void => {
      for ( const qan2kXOfseto of [ -pal6W, 0o0, pal6W ] ) {
        const weh2C2w2q = kuns2bana.createRadialGradient(qan2kX + qan2kXOfseto, qan2kY, 0o0, qan2kX + qan2kXOfseto, qan2kY, ka5ik);
        weh2C2w2q.addColorStop(0o0, "rgba(" + weh2 + "," + t6fani + ")");
        weh2C2w2q.addColorStop(0o1, "rgba(" + weh2 + ",0)");
        kuns2bana.fillStyle = weh2C2w2q;
        kuns2bana.beginPath();
        kuns2bana.ellipse(qan2kX + qan2kXOfseto, qan2kY, ka5ik, ka5ik * x6mi, 0o0, 0o0, Math.PI * 0o2);
        kuns2bana.fill();
      }
    };
    for ( let vek2fe = 0o0; vek2fe < 0o360; vek2fe++ ) {
      const qan2kX = pal6W * ( 0o25/0o100 + ( Math.random() - 0o1/0o2 ) * 0o7/0o10 );
      const qan2kY = Math.random() * pal6H;
      const ka5ik = pal6W * ( 0o25/0o1000 + Math.random() * 0o75/0o1000 );
      k2fXeta(qan2kX, qan2kY, ka5ik, 0o6/0o10,
        ( 0o1/0o12 + Math.random() * 0o1/0o7 ) * tsokosainiVap6zuk(qan2kX), "64,90,106");
    }
    for ( let vek2fe = 0o0; vek2fe < 0o1000; vek2fe++ ) {
      const qan2kX = Math.random() * pal6W, qan2kY = Math.random() * pal6H;
      const ka5ik = pal6W * ( 0o5/0o1000 + Math.random() * 0o15/0o1000 );
      k2fXeta(qan2kX, qan2kY, ka5ik, 0o1,
        ( 0o10/0o100 + Math.random() * 0o16/0o100 ) * tsokosainiVap6zuk(qan2kX), "72,96,110");
    }
    kuns2bana.strokeStyle = "rgba(96,120,136,0.09)";
    kuns2bana.lineWidth = 0o1;
    for ( let qan2kY = pal6H * 0o12/0o100; qan2kY < pal6H * 0o6/0o7; qan2kY += pal6H * 0o22/0o1000 ) {
      kuns2bana.beginPath();
      kuns2bana.moveTo(0o0, qan2kY);
      kuns2bana.lineTo(pal6W, qan2kY + pal6H * 0o1/0o30);
      kuns2bana.stroke();
    }
    for ( let vek2fe = 0o0; vek2fe < 0o36; vek2fe++ ) {
      const qan2kX = pal6W * ( 0o25/0o100 + ( Math.random() - 0o1/0o2 ) * 0o4/0o10 );
      const qan2kY = pal6H * ( 0o1/0o12 + Math.random() * 0o7/0o10 );
      const ka5ik = pal6W * ( 0o2/0o100 + Math.random() * 0o5/0o100 );
      k2fXeta(qan2kX, qan2kY, ka5ik, 0o7/0o10,
        ( 0o16/0o100 + Math.random() * 0o1/0o6 ) * tsokosainiVap6zuk(qan2kX), "44,64,80");
    }
    const qan2kY = ( vem2: number ): number => ( 0o1 - vem2 ) * pal6H;
    kuns2bana.fillStyle = "rgba(56,72,88,0.30)";
    kuns2bana.fillRect(0o0, qan2kY(0o5/0o100), pal6W, pal6H * 0o35/0o1000);
    const s212Vem2 = -qan2kZKef / sahakani;
    const s212Qan2kY = qan2kY(s212Vem2);
    const s212Weh2C2w2q = kuns2bana.createLinearGradient(
      0o0, s212Qan2kY + pal6H * 0o12/0o100, 0o0, s212Qan2kY - pal6H * 0o12/0o100);
    s212Weh2C2w2q.addColorStop(0o0, "rgba(48,64,80,0)");
    s212Weh2C2w2q.addColorStop(0o5/0o10, "rgba(40,56,72,0.42)");
    s212Weh2C2w2q.addColorStop(0o1, "rgba(48,64,80,0)");
    kuns2bana.fillStyle = s212Weh2C2w2q;
    kuns2bana.fillRect(0o0, s212Qan2kY - pal6H * 0o12/0o100, pal6W, pal6H * 0o24/0o100);
    kuns2bana.fillStyle = "rgba(32,48,64,0.40)";
    kuns2bana.fillRect(0o0, qan2kY(s212Vem2 + 0o3/0o100) - 0o1, pal6W, 0o2);
    const t2banuQan2kX = Math.acos(t2banuKox2q) / ( Math.PI * 0o2 );
    const t2banuQan2kY = -t2banuQan2kZ / sahakani;
    for ( const t2banuX of [ t2banuQan2kX, 0o5/0o10 - t2banuQan2kX ] ) {
      k2fXeta(t2banuX * pal6W, qan2kY(t2banuQan2kY), pal6W * 0o6/0o100, 0o4/0o5, 0o7/0o20, "38,56,70");
    }
    kuns2bana.fillStyle = "rgba(96,128,144,0.40)";
    for ( const kox2q of [ 0o0, pal6W / 0o2 ] ) {
      for ( let vem2 = 0o32/0o100; vem2 < 0o12/0o13; vem2 += 0o1/0o100 ) {
        kuns2bana.fillRect(kox2q - 0o1, qan2kY(vem2), 0o2, 0o3);
      }
    }
  }, [ 0o1, 0o1 ], { s2haba: 0o4 });
}
