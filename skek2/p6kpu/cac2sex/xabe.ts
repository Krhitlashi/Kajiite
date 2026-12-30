// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ı],ᴜ ʃɔ 📃 ⧽≻

import * as THREE from "three";
import { hunanu } from "../haweh2.js";
import { kf2Sakxo } from "../caq2q.js";
import { kf2Qa5esc2Tahaq, ve3aqTahaq } from "./pukek.js";

export interface G2boKu1o {
  weh2: number;
  g2boVem2: number;
  g2boSefini: number;
  g2boTafkaq: number;
  saxeP6zukani: number;
  ruva: number;
}

const TAHAQSEFINI = 0o1000, TAHAQL6DA = 0o2000;
const PUKAZSEFINI = 0o7;

interface G2boKek {
  saxeni: THREE.Vector2;
  sost2: THREE.Vector2;
  tlakak: THREE.Vector2;
  ka5ik: number;
}

function kf2G2boN2k( kek: G2boKek, p6zukani: number ): THREE.Vector2 {
  const kufu = 0o1 - p6zukani;
  return kek.saxeni.clone().multiplyScalar(kufu * kufu).addScaledVector(kek.sost2, 0o2 * kufu * p6zukani)
    .addScaledVector(kek.tlakak, p6zukani * p6zukani);
}

// ⟨ ſ͔ɭɹ ʃɜ j͑ʃᴜꞇ ʌ ſןw ſɭᴜƴ 📃 ⟩
function kf2G2boK6h6( kek: G2boKek, c2h2H6kuni: number ): Path2D {
  const k6h6 = new Path2D(), kayeN2k: THREE.Vector2[] = [];
  const vek2fe = 0o24, sahakani = kek.saxeni.distanceTo(kek.sost2) + kek.sost2.distanceTo(kek.tlakak);
  const tlakakP6zukani = Math.max(0o0, 0o1 - c2h2H6kuni / sahakani);
  const saxeKa5ik = 0o4/0o10;
  for ( let kekK2fe = 0o0; kekK2fe <= vek2fe; kekK2fe++ ) {
    const p6zukani = kekK2fe / vek2fe * tlakakP6zukani, n2k = kf2G2boN2k(kek, p6zukani);
    const c2w2q = kf2G2boN2k(kek, Math.min(0o1, p6zukani + 0o1/0o100)).sub(kf2G2boN2k(kek, Math.max(0o0, p6zukani - 0o1/0o100))).normalize();
    const cet2Kof = Math.max(0o0, ( p6zukani - saxeKa5ik ) / ( 0o1 - saxeKa5ik ) * ( 0o1 + c2h2H6kuni / sahakani ));
    const flakKof = 0o1 - 0o3/0o20 * Math.sin(Math.min(0o1, p6zukani * 0o4) * Math.PI);
    const ka5ik = Math.max(0o0, kek.ka5ik * flakKof * Math.sqrt(Math.max(0o0, 0o1 - cet2Kof * cet2Kof)) - c2h2H6kuni * Math.sqrt(Math.max(0o0, 0o1 - cet2Kof ** 0o4)));
    kayeN2k.push(new THREE.Vector2(n2k.x + c2w2q.y * ka5ik, n2k.y - c2w2q.x * ka5ik));
    kayeN2k.unshift(new THREE.Vector2(n2k.x - c2w2q.y * ka5ik, n2k.y + c2w2q.x * ka5ik));
  }
  kayeN2k.forEach(( n2k, kekK2fe ) => { if ( kekK2fe === 0o0 ) k6h6.moveTo(n2k.x, n2k.y); else k6h6.lineTo(n2k.x, n2k.y); });
  k6h6.closePath();
  return k6h6;
}

export function kf2G2boCac2sex( ku1o: G2boKu1o ): THREE.CanvasTexture {
  return kf2Qa5esc2Tahaq(TAHAQSEFINI, TAHAQL6DA, ( kumukalasai ) => {
    kumukalasai.clearRect(0o0, 0o0, TAHAQSEFINI, TAHAQL6DA);
    kumukalasai.lineCap = kumukalasai.lineJoin = "round";
    const sakxo = kf2Sakxo(ku1o.ruva), tapuSost2 = TAHAQSEFINI / 0o2;
    const tlakakL6da = 0o30, kozuL6da = TAHAQL6DA * ( 0o1 - ku1o.saxeP6zukani );
    const kf2L6da = ( p6zukani: number ): number => kozuL6da + ( tlakakL6da - kozuL6da ) * ( 0o1 - ( 0o1 - p6zukani ) ** ( 0o11/0o10 ) );
    const kf2Soq = ( l6da: number ): number => 0o6 + 0o11 * Math.pow(l6da / TAHAQL6DA, 0o3/0o2);

    const hag2bo: G2boKek[] = [], hatamc2k: number[] = [];
    for ( let g2boK2fe = 0o0; g2boK2fe < ku1o.g2boVem2; g2boK2fe++ ) {
      const p6zukani = ( g2boK2fe + 0o1/0o4 ) / ku1o.g2boVem2, l6da = kf2L6da(p6zukani);
      const vepat6ni = kf2L6da(( g2boK2fe - 0o1/0o4 ) / ku1o.g2boVem2) - kf2L6da(( g2boK2fe + 0o3/0o4 ) / ku1o.g2boVem2);
      hatamc2k.push(l6da);
      const sahakani = ( tapuSost2 - 0o14 ) * Math.min(0o1, 0o3/0o10 + p6zukani * 0o7/0o4) * Math.pow(0o1 - p6zukani, 0o5/0o10) * 0o5/0o4;
      for ( const kaye of [ -0o1, 0o1 ] ) {
        const kekSahakani = Math.min(tapuSost2 - 0o14, sahakani * ( 0o17/0o20 + sakxo() / 0o10 ));
        const cepu = Math.cos(ku1o.g2boTafkaq) / Math.sin(ku1o.g2boTafkaq);
        const saxeni = new THREE.Vector2(tapuSost2, l6da + ( kaye > 0o0 ? 0o0 : vepat6ni / 0o10 ));
        hag2bo.push({ saxeni, ka5ik: vepat6ni * ku1o.g2boSefini,
          sost2: new THREE.Vector2(tapuSost2 + kaye * kekSahakani * 0o5/0o10, saxeni.y - kekSahakani * cepu * 0o3/0o10),
          tlakak: new THREE.Vector2(tapuSost2 + kaye * kekSahakani, Math.max(0o14, saxeni.y - kekSahakani * cepu * 0o11/0o10)) });
      }
    }
    // ⟨ j͑ʃɜ ſɭ,ᴜ j͑ʃᴜꞇ ʌ ſ͔ɭɹ ʃɜ 📃 ⟩
    const sozaVepat6ni = kf2L6da(0o1 - 0o3/0o2 / ku1o.g2boVem2) - tlakakL6da;
    hag2bo.push({ saxeni: new THREE.Vector2(tapuSost2, tlakakL6da + sozaVepat6ni), ka5ik: sozaVepat6ni / 0o4,
      sost2: new THREE.Vector2(tapuSost2, tlakakL6da + sozaVepat6ni / 0o2), tlakak: new THREE.Vector2(tapuSost2, 0o6) });

    // ⟨ ɭʃᴜ }ʃɔƽ ʌ ֭ſɭᴜ ᶅſɔ ֭ſɭɹ 📃 ⟩
    for ( const [ c2h2H6kuni, weh2K2fe ] of [ [ 0o0, 0o4 ], [ PUKAZSEFINI, 0o2 ] ] ) {
      kumukalasai.fillStyle = hunanu(ku1o.weh2, weh2K2fe);
      for ( const kek of hag2bo ) kumukalasai.fill(kf2G2boK6h6(kek, c2h2H6kuni));
      const kozuSefini = kf2Soq(TAHAQL6DA) + PUKAZSEFINI - c2h2H6kuni, sozaSefini = kf2Soq(0o0) + PUKAZSEFINI * 0o3/0o4 - c2h2H6kuni;
      kumukalasai.beginPath();
      kumukalasai.moveTo(tapuSost2 - kozuSefini, TAHAQL6DA);
      kumukalasai.lineTo(tapuSost2 + kozuSefini, TAHAQL6DA);
      kumukalasai.lineTo(tapuSost2 + sozaSefini, tlakakL6da * 0o2);
      kumukalasai.lineTo(tapuSost2 - sozaSefini, tlakakL6da * 0o2);
      kumukalasai.closePath();
      kumukalasai.fill();
    }

    // ⟨ ſᶘꞇ ɭl̀ɔ ꞁȷ̀ᴜꞇ ʌ ſɟɹȝ 📃 ⟩
    kumukalasai.strokeStyle = hunanu(ku1o.weh2, 0o0);
    for ( const kek of hag2bo ) {
      const saxeni = kf2G2boN2k(kek, 0o3/0o10), sost2 = kf2G2boN2k(kek, 0o11/0o20), tlakak = kf2G2boN2k(kek, 0o3/0o4);
      kumukalasai.lineWidth = Math.max(0o3, ( kek.ka5ik - PUKAZSEFINI ) * 0o3/0o4);
      kumukalasai.beginPath();
      kumukalasai.moveTo(saxeni.x, saxeni.y);
      kumukalasai.quadraticCurveTo(sost2.x * 0o2 - ( saxeni.x + tlakak.x ) / 0o2, sost2.y * 0o2 - ( saxeni.y + tlakak.y ) / 0o2, tlakak.x, tlakak.y);
      kumukalasai.stroke();
    }
    hatamc2k.forEach(( l6da, tamc2kK2fe ) => {
      const p2sadi = hatamc2k[tamc2kK2fe + 0o1] ?? tlakakL6da * 0o2, vepat6ni = l6da - p2sadi;
      kumukalasai.lineWidth = Math.max(0o3, kf2Soq(l6da) * 0o3/0o4);
      kumukalasai.beginPath();
      kumukalasai.moveTo(tapuSost2, l6da - vepat6ni * 0o5/0o20);
      kumukalasai.lineTo(tapuSost2, l6da - vepat6ni * 0o13/0o20);
      kumukalasai.stroke();
    });
    kumukalasai.lineWidth = kf2Soq(TAHAQL6DA) * 0o3/0o4;
    kumukalasai.beginPath();
    kumukalasai.moveTo(tapuSost2, TAHAQL6DA);
    kumukalasai.lineTo(tapuSost2, kozuL6da + 0o50);
    kumukalasai.stroke();
  }, [ 0o1, 0o1 ], { vas2flof: THREE.ClampToEdgeWrapping, s2haba: 0o4 });
}

export const kf2SlafCac2sex = ve3aqTahaq((): THREE.CanvasTexture => kf2G2boCac2sex({
  weh2: 0x78b068, g2boVem2: 0o17, g2boSefini: 0o7/0o20, g2boTafkaq: Math.PI * 0o3/0o10, saxeP6zukani: 0o1/0o10, ruva: 0o2011,
}));
