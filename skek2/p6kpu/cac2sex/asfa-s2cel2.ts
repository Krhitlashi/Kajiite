// ≺⧼ ſɟᴜ ſ͕ɭᴜ vek2fe2͑ʃ'ɜ ſןɹ ʌ ꞁȷ̀ᴜ vek2fe2͑ʃʞᴜ ɔ˞ ſɟɔ vek2fe2͐ʃɹ 📃 ⧽≻

import * as THREE from "three";
import { kf2X2pa } from "../haweh2.js";
import { vas2flof, kf2P2t6zoTahaq, h2lTanek, ve3aqTahaq } from "./pukek.js";
import { k2fSak } from "./s2cel2.js";

export interface T6fSlafSaknekalasai { qan2kX: number; qan2kY: number; sahakani: number; x6mi: number; pal6: number; vem2: number; }

export interface T6fSlafQafej2 { qan2kX: number; pal6: number; t6f: boolean; }

export interface T6fSlafXeta { qan2kX: number; qan2kY: number; ka5ik: number; t6f: boolean; }

export interface T6fSlafS212 {
  slafSak: T6fSlafSaknekalasai[]; slafQafej2: T6fSlafQafej2[]; slafXeta: T6fSlafXeta[];
}

export const t6fSlafPal6W = 0o200, t6fSlafPal6H = 0o2000;

export let t6fSlafS212: T6fSlafS212 | null = null;

export function kf2T6fSlafS212(): T6fSlafS212 {
  if ( t6fSlafS212 ) return t6fSlafS212;
  const pal6W = t6fSlafPal6W, pal6H = t6fSlafPal6H;
  const slafSak: T6fSlafSaknekalasai[] = [];
  for ( let vek2fe1 = 0o0; vek2fe1 < 0o30; vek2fe1++ ) {
    slafSak.push({
      qan2kX: Math.random() * pal6W,
      qan2kY: Math.random() * pal6H,
      sahakani: 0o60 + Math.random() * 0o240,
      x6mi: ( Math.random() - 0o4/0o10 ) * 0o3,
      pal6: 0o1 + Math.random() * 0o3,
      vem2: Math.random(),
    });
  }
  const slafQafej2: T6fSlafQafej2[] = [];
  for ( let vek2fe1 = 0o0; vek2fe1 < 0o24; vek2fe1++ ) {
    slafQafej2.push({
      qan2kX: Math.random() * pal6W,
      pal6: 0o2 + Math.random() * 0o6,
      t6f: Math.random() < 0o1/0o2,
    });
  }
  const slafXeta: T6fSlafXeta[] = [];
  const sost2Vek2fe = 0o4, sakVek2fe = 0o30;
  for ( let vek2fe2 = 0o0; vek2fe2 < sakVek2fe; vek2fe2++ ) for ( let vek2fe1 = 0o0; vek2fe1 < sost2Vek2fe; vek2fe1++ ) {
    slafXeta.push({
      qan2kX: pal6W * ( vek2fe1 + 0o1/0o2 + ( vek2fe2 % 0o2 === 0o0 ? 0o1/0o4 : -0o1/0o4 ) ) / sost2Vek2fe,
      qan2kY: pal6H * ( vek2fe2 + 0o1/0o2 ) / sakVek2fe,
      ka5ik: pal6H * 0o1/0o100,
      t6f: ( vek2fe1 + vek2fe2 ) % 0o2 === 0o0,
    });
  }
  t6fSlafS212 = { slafSak, slafQafej2, slafXeta };
  return t6fSlafS212;
}

export function k2fSlafN2k(kuns2bana: CanvasRenderingContext2D, ka5ik: number,
  hunaWeh2: string, t6f: string): void {
  const pal6W = t6fSlafPal6W, pal6H = t6fSlafPal6H, sakPal6 = 0o50;
  const sost2Vek2fe = Math.floor(pal6W / sakPal6), sakVek2fe = Math.floor(pal6H / sakPal6);
  const qan2kXKozunu = ( pal6W - sost2Vek2fe * sakPal6 ) / 0o2, qan2kYKozunu = ( pal6H - sakVek2fe * sakPal6 ) / 0o2;
  for ( let vek2fe2 = 0o0; vek2fe2 < sakVek2fe; vek2fe2++ ) for ( let vek2fe1 = 0o0; vek2fe1 < sost2Vek2fe; vek2fe1++ ) {
    const qan2kX = ( vek2fe1 + 0o1/0o2 ) * sakPal6 + qan2kXKozunu, qan2kY = ( vek2fe2 + 0o1/0o2 ) * sakPal6 + qan2kYKozunu;
    kuns2bana.fillStyle = ( vek2fe1 + vek2fe2 ) % 0o2 === 0o0 ? hunaWeh2 : t6f;
    vas2flof(kuns2bana, pal6W, () => {
      kuns2bana.beginPath(); kuns2bana.arc(qan2kX, qan2kY, ka5ik, 0o0, Math.PI * 0o2); kuns2bana.fill();
    });
  }
}

export const SLAFSOST2PAL6 = 0o73/0o100;

export const SLAFSOST2VEK2FE = 0o10;

export const SLAFSOST2ZACE = 0o1/0o20;

export const SLAFSOST2SOST2 = 0o75/0o100;

export function k2fSlafSost2(kuns2bana: CanvasRenderingContext2D,
  s212: [ string, string ], vap6zuk: string, qafej2: string): void {
  const pal6W = t6fSlafPal6W, pal6H = t6fSlafPal6H;
  const qan2kYCet2 = 0o0;
  const qan2qYKozunu = pal6H * ( 0o1 - SLAFSOST2PAL6 );
  const sahakani = qan2qYKozunu - qan2kYCet2;
  const kozunuTasa = 0o1 - pal6H * SLAFSOST2ZACE / qan2qYKozunu;
  const weh2C2w2q2 = kuns2bana.createLinearGradient(0o0, qan2qYKozunu, 0o0, qan2kYCet2);
  weh2C2w2q2.addColorStop(0o0, h2lTanek(s212[0o0]));
  weh2C2w2q2.addColorStop(kozunuTasa, s212[0o0]);
  weh2C2w2q2.addColorStop(0o1, s212[0o1]);
  kuns2bana.fillStyle = weh2C2w2q2;
  kuns2bana.fillRect(0o0, qan2kYCet2, pal6W, sahakani);
  const sost2Pal6 = pal6W / SLAFSOST2VEK2FE;
  const sost2Pal6Kozunu = sost2Pal6 * 0o7/0o10;
  for ( let vek2fe1 = 0o0; vek2fe1 < SLAFSOST2VEK2FE; vek2fe1++ ) {
    const cx = vek2fe1 * sost2Pal6;
    vas2flof(kuns2bana, pal6W, () => {
      kuns2bana.beginPath();
      kuns2bana.moveTo(cx, qan2kYCet2);
      kuns2bana.quadraticCurveTo(cx - sost2Pal6Kozunu, qan2kYCet2 + sahakani * 0o4/0o10,
        cx - sost2Pal6Kozunu * 0o6/0o10, qan2qYKozunu - sahakani * 0o1/0o10);
      kuns2bana.quadraticCurveTo(cx - sost2Pal6Kozunu * 0o2/0o10, qan2qYKozunu, cx, qan2qYKozunu);
      kuns2bana.quadraticCurveTo(cx + sost2Pal6Kozunu * 0o2/0o10, qan2qYKozunu,
        cx + sost2Pal6Kozunu * 0o6/0o10, qan2qYKozunu - sahakani * 0o1/0o10);
      kuns2bana.quadraticCurveTo(cx + sost2Pal6Kozunu, qan2kYCet2 + sahakani * 0o4/0o10, cx, qan2kYCet2);
      kuns2bana.closePath();
      kuns2bana.fillStyle = vap6zuk;
      kuns2bana.fill();
      kuns2bana.lineCap = "round";
      kuns2bana.lineWidth = Math.max(0o1, sost2Pal6Kozunu * 0o3/0o10);
      kuns2bana.strokeStyle = qafej2;
      kuns2bana.beginPath();
      kuns2bana.moveTo(cx, qan2qYKozunu - kuns2bana.lineWidth * 0o2);
      kuns2bana.lineTo(cx, qan2kYCet2 + kuns2bana.lineWidth * 0o3);
      kuns2bana.stroke();
    });
  }
}

export const SLAFZACEWEH2: [ number, [ number, number, number ] ][] = [
  [ 0o0, [ 0x38, 0x20, 0x3e ] ],
  [ 0o13/0o40, [ 0x4c, 0x2c, 0x54 ] ],
  [ 0o27/0o40, [ 0x5e, 0x3a, 0x60 ] ],
  [ 0o1, [ 0x6e, 0x46, 0x6a ] ],
];

export function slafZaceWeh2(t: number): [ number, number, number ] {
  const vem2 = Math.min(0o1, Math.max(0o0, t));
  for ( let vek2fe1 = 0o1; vek2fe1 < SLAFZACEWEH2.length; vek2fe1++ ) {
    const [ qan2k1, weh21 ] = SLAFZACEWEH2[vek2fe1];
    if ( vem2 <= qan2k1 ) {
      const [ qan2k0, weh20 ] = SLAFZACEWEH2[vek2fe1 - 0o1];
      const tasa = ( vem2 - qan2k0 ) / ( qan2k1 - qan2k0 );
      return [ weh20[0o0] + ( weh21[0o0] - weh20[0o0] ) * tasa,
        weh20[0o1] + ( weh21[0o1] - weh20[0o1] ) * tasa,
        weh20[0o2] + ( weh21[0o2] - weh20[0o2] ) * tasa ];
    }
  }
  const maltsiikeWeh2 = SLAFZACEWEH2[SLAFZACEWEH2.length - 0o1][0o1];
  return [ maltsiikeWeh2[0o0], maltsiikeWeh2[0o1], maltsiikeWeh2[0o2] ];
}

export function sost2cel2saiWeh2(t: number): [ number, number, number ] {
  const weh2Cakamaha = slafZaceWeh2(t);
  return [ kf2X2pa(weh2Cakamaha[0o0]), kf2X2pa(weh2Cakamaha[0o1]), kf2X2pa(weh2Cakamaha[0o2]) ];
}

export function slafSost2Weh2(): [ number, number, number ] {
  const weh2Cakamaha = slafZaceWeh2(SLAFSOST2SOST2);
  return [ kf2X2pa(weh2Cakamaha[0o0]), kf2X2pa(weh2Cakamaha[0o1]), kf2X2pa(weh2Cakamaha[0o2]) ];
}

export const qumuAsfaSlafCac2sex = ve3aqTahaq((): THREE.CanvasTexture => {
  const pal6W = t6fSlafPal6W, pal6H = t6fSlafPal6H;
  const cac2sex2 = kf2P2t6zoTahaq(pal6W, pal6H, ( kuns2bana ) => {
    const weh2C2w2q2 = kuns2bana.createLinearGradient(0o0, pal6H, 0o0, 0o0);
    for ( const [ qan2k, weh2 ] of SLAFZACEWEH2 )
      weh2C2w2q2.addColorStop(qan2k, `rgb(${weh2[0o0]},${weh2[0o1]},${weh2[0o2]})`);
    kuns2bana.fillStyle = weh2C2w2q2;
    kuns2bana.fillRect(0o0, 0o0, pal6W, pal6H);
    const s212 = kf2T6fSlafS212();
    for ( const xeta of s212.slafXeta ) {
      const weh2 = xeta.t6f ? "rgba(176,128,184,0.13)" : "rgba(24,8,24,0.12)";
      vas2flof(kuns2bana, pal6W, () => {
        const weh2C2w2q = kuns2bana.createRadialGradient(xeta.qan2kX, xeta.qan2kY, 0o0, xeta.qan2kX, xeta.qan2kY, xeta.ka5ik);
        weh2C2w2q.addColorStop(0o0, weh2);
        weh2C2w2q.addColorStop(0o1, h2lTanek(weh2));
        kuns2bana.fillStyle = weh2C2w2q;
        kuns2bana.beginPath(); kuns2bana.arc(xeta.qan2kX, xeta.qan2kY, xeta.ka5ik, 0o0, Math.PI * 0o2); kuns2bana.fill();
      });
    }
    for ( const qafej2 of s212.slafQafej2 ) {
      const weh2 = qafej2.t6f
        ? `rgba(152,104,160,${0o13/0o100 + Math.random() * 0o7/0o100})`
        : `rgba(16,8,24,${0o15/0o100 + Math.random() * 0o7/0o100})`;
      vas2flof(kuns2bana, pal6W, () => {
        const weh2C2w2q = kuns2bana.createLinearGradient(qafej2.qan2kX, 0o0, qafej2.qan2kX + qafej2.pal6, 0o0);
        weh2C2w2q.addColorStop(0o0, h2lTanek(weh2));
        weh2C2w2q.addColorStop(0o1/0o2, weh2);
        weh2C2w2q.addColorStop(0o1, h2lTanek(weh2));
        kuns2bana.fillStyle = weh2C2w2q;
        kuns2bana.fillRect(qafej2.qan2kX, 0o0, qafej2.pal6, pal6H);
      });
    }
    kuns2bana.lineCap = "round";
    for ( const sak of s212.slafSak ) {
      const weh2Tono = sak.vem2 < 0o1/0o2 ? "rgba(88,48,104,0.42)" : "rgba(24,8,32,0.48)";
      const hunaPal6 = Math.max(0o1, sak.pal6 * 0o1/0o2);
      vas2flof(kuns2bana, pal6W, () => {
        k2fSak(kuns2bana, sak, weh2Tono);
        k2fSak(kuns2bana, { ...sak, pal6: hunaPal6 }, "rgba(8,0,16,0.55)");
      });
    }
    k2fSlafN2k(kuns2bana, 0o3/0o2, "rgba(16,8,24,0.11)", "rgba(176,136,176,0.10)");
    k2fSlafSost2(kuns2bana,
      [ "rgba(8,0,16,0.09)", "rgba(255,248,255,0.07)" ],
      "rgba(16,8,24,0.12)", "rgba(24,8,32,0.20)");
  }, [ 0o1, 0o1 ], { vas2flof: THREE.RepeatWrapping });
  cac2sex2.wrapT = THREE.ClampToEdgeWrapping;
  return cac2sex2;
});
