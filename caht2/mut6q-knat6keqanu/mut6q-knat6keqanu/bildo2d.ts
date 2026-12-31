// ≺⧼ ɭʃᴜ ֭ſɭᴜȝ ʌ ʃꞇ j͐ʃԏ͕ɜ ꞁȷ̀ɹԏ͕ 🗺️ ⧽≻

import * as THREE from "three";
import { kf2Haweh2 } from "../../../kanta/tahaq/scena/haweh2.js";
import { T6LIMAHAWEH2 } from "../../../skek2/p6kpu/mut6q-haweh2.js";
import { JeL6, JeP2s, CalK2 } from "./havecax2l.js";
import { kozunuCanvas, kx2weh2, kx2K2feDeklik6h6CsaRa } from "./1ane.js";
import { hakaxte, sukf2qitaKaxte, hak6h6, haqakaj2, sukf2qitaK6h6, sukf2qitaN2k, sukf2qitaQakaj2,
  sukf2qitaNek2resaiK6liq, qox2n2kOfsX, qox2n2kOfsZ, k6h6P2somaniSekak, vidotajHaqox2n2k,
  b6vakantaElKaxte, k2fKradanTavoloCsaRa, k6h6TonaHint } from "./haqox2n2k.js";
import { tsekeKaxteKobe, tsekeMo } from "./kix2-ka5ik.js";
import { hatsiq, sukf2qitaTsiq } from "./1asa.js";
import { oxemani, oxemaniModo, sukf2qitaOxemani, oxemaniBakaQa5esc2 } from "./hazace.js";
import { HunaqPukazCsaRa } from "./caqavop2.js";
import { kfe, kuns2bana2d } from "../../cas2tas/dom.js";
import { SEXIKUBESKA5IK } from "../../../kanta/nala/qox2n2k/sexi-qox2n2k.js";
import { kradaPaso, kradaOrigeno } from "./krado.js";

function weh2Css(weh2: THREE.Color, alfo = 0o1): string {
  const kek = new THREE.Color().copy(weh2).convertLinearToSRGB();
  return "rgba(" + Math.round(kek.r * 0o377) + "," + Math.round(kek.g * 0o377) + "," + Math.round(kek.b * 0o377) + "," + alfo + ")";
}

export const bal2 = kfe<HTMLCanvasElement>("bal2");
export const bal2Kuns2bana = kuns2bana2d(bal2);

bal2.style.cursor = "crosshair";
bal2.style.touchAction = "none";

export function tlak2L2han2DCsaRa(): void {
  kx2K2feDeklik6h6CsaRa(0o0, 0o0, CalK2 - 0o1, CalK2 - 0o1);
  kx2weh2(0o0, 0o0, CalK2 - 0o1, CalK2 - 0o1);
  s2tasDesegnoCsaRa();
}

export function k2fVidoCsaRa(): void {

  ( { N2kXCenter: vidN2kX, N2kZCenter: vidN2kZ, p6zukani: kix2P6zuk, caN2k: caN2k, siicatsiicanaAktiva, tikCax2l } = CaN2kS2k61o() );
  const C2kLigo = bal2Kuns2bana;
  const P2sW = bal2.width / 0o2, P2sH = bal2.height / 0o2;

  const sxNala = ( N2kX: number ): number => P2sW - ( N2kX - vidN2kX ) * kix2P6zuk;
  const syNala = ( N2kZ: number ): number => P2sH - ( N2kZ - vidN2kZ ) * kix2P6zuk;
  C2kLigo.imageSmoothingEnabled = true;
  C2kLigo.imageSmoothingQuality = "high";

  const qoxaK6h6 = new Path2D();
  const qoxaSiraqL6 = new Path2D();
  qoxaSiraqL6.rect(0o0, 0o0, bal2.width, bal2.height);
  qoxaK6h6.moveTo(sxNala(HunaqPukazCsaRa[0o0][0o0]), syNala(HunaqPukazCsaRa[0o0][0o1]));
  for ( let BaHaSkeK2 = 0o1; BaHaSkeK2 < HunaqPukazCsaRa.length; BaHaSkeK2++ ) {
    qoxaK6h6.lineTo(sxNala(HunaqPukazCsaRa[BaHaSkeK2][0o0]), syNala(HunaqPukazCsaRa[BaHaSkeK2][0o1]));
  }
  qoxaK6h6.closePath();
  qoxaSiraqL6.addPath(qoxaK6h6);

  // ⟨ ꞙɭц ɭʃɜ ʌ ſɟᴜ ſᶘᴜ ʌ ſɟᴜ ſןᴜ ｡ ʃᴜ j͐ʃꞇ}ʃᴜ ɭl̀ɹ ⟅ 📃 ⟩
  const cakamahaWeh2 = kf2Haweh2().f2m2.h2hafaf2;
  const fono = C2kLigo.createLinearGradient(0o0, 0o0, 0o0, bal2.height);
  fono.addColorStop(0o0, weh2Css(cakamahaWeh2.soza));
  fono.addColorStop(0o1, weh2Css(cakamahaWeh2.sost2));
  C2kLigo.fillStyle = fono;
  C2kLigo.fillRect(0o0, 0o0, bal2.width, bal2.height);

  C2kLigo.save();
  C2kLigo.shadowColor = "rgba(8,20,28,0.55)";
  C2kLigo.shadowBlur = 0o24;
  C2kLigo.shadowOffsetY = 0o6;
  C2kLigo.fillStyle = "rgba(20,34,44,0.9)";
  C2kLigo.fill(qoxaK6h6);
  C2kLigo.restore();

  C2kLigo.save();
  C2kLigo.clip(qoxaK6h6);
  C2kLigo.drawImage(kozunuCanvas, sxNala(JeP2s), syNala(JeP2s), JeL6 * kix2P6zuk, JeL6 * kix2P6zuk);

  const kradoPaso = kradaPaso();
  const [ kradoXBase, kradoZBase ] = kradaOrigeno();
  const kradoX0 = kradoXBase + Math.floor(( vidN2kX - P2sW / kix2P6zuk - kradoXBase ) / kradoPaso) * kradoPaso;
  const kradoX1 = kradoXBase + Math.ceil(( vidN2kX + P2sW / kix2P6zuk - kradoXBase ) / kradoPaso) * kradoPaso;
  const kradoZ0 = kradoZBase + Math.floor(( vidN2kZ - P2sH / kix2P6zuk - kradoZBase ) / kradoPaso) * kradoPaso;
  const kradoZ1 = kradoZBase + Math.ceil(( vidN2kZ + P2sH / kix2P6zuk - kradoZBase ) / kradoPaso) * kradoPaso;
  C2kLigo.lineWidth = 0o1;
  for ( let kx = kradoX0; kx <= kradoX1; kx += kradoPaso ) {
    const sx = sxNala(kx);
    const kc = Math.round(( kx - kradoXBase ) / kradoPaso);
    C2kLigo.strokeStyle = kc % 0o4 === 0o0 ? "rgba(255,255,255,0.34)" : "rgba(255,255,255,0.16)";
    C2kLigo.beginPath();
    C2kLigo.moveTo(sx, 0o0);
    C2kLigo.lineTo(sx, bal2.height);
    C2kLigo.stroke();
  }
  for ( let kz = kradoZ0; kz <= kradoZ1; kz += kradoPaso ) {
    const sy = syNala(kz);
    const kc = Math.round(( kz - kradoZBase ) / kradoPaso);
    C2kLigo.strokeStyle = kc % 0o4 === 0o0 ? "rgba(255,255,255,0.34)" : "rgba(255,255,255,0.16)";
    C2kLigo.beginPath();
    C2kLigo.moveTo(0o0, sy);
    C2kLigo.lineTo(bal2.width, sy);
    C2kLigo.stroke();
  }
  C2kLigo.restore();

  C2kLigo.fillStyle = "rgba(16,28,38,0.52)";
  C2kLigo.fill(qoxaSiraqL6, "evenodd");
  C2kLigo.save();
  C2kLigo.shadowColor = "rgba(255,255,255,0.55)";
  C2kLigo.shadowBlur = 0o10;
  C2kLigo.strokeStyle = weh2Css(T6LIMAHAWEH2.xana, 0o75/0o100);
  C2kLigo.lineWidth = 0o2;
  C2kLigo.lineJoin = "round";
  C2kLigo.stroke(qoxaK6h6);
  C2kLigo.restore();

  if ( oxemaniBakaQa5esc2 && oxemani.length > 0o0 && tsekeMo("oxemani") ) {

    C2kLigo.drawImage(oxemaniBakaQa5esc2,
      sxNala(JeP2s), syNala(JeP2s), JeL6 * kix2P6zuk, JeL6 * kix2P6zuk);
  }

  {

    if ( tsekeMo("qox2n2k") ) {
      for ( const qox2n2k of vidotajHaqox2n2k() ) {
        k2fKradanTavoloCsaRa(C2kLigo, qox2n2k.b6vakanta, ( N2kX: number ) => sxNala(N2kX + qox2n2k.ofsX),
          ( N2kZ: number ) => syNala(N2kZ + qox2n2k.ofsZ), kix2P6zuk);
      }
    }

    if ( tsekeMo("hakaatse") ) hakaxte.forEach(( Oxemani, BaHaSkeK2 ) => {
      const sx = sxNala(Oxemani.ofsX), sy = syNala(Oxemani.ofsZ);
      const sukf2qita = BaHaSkeK2 === sukf2qitaKaxte;

      const KoBe = tsekeKaxteKobe(BaHaSkeK2);
      C2kLigo.fillStyle = sukf2qita ? "rgba(255,208,64,0.95)"
        : KoBe ? "rgba(184,240,184,0.95)" : "rgba(255,255,255,0.85)";
      C2kLigo.beginPath();
      C2kLigo.moveTo(sx, sy - 0o7);
      C2kLigo.lineTo(sx + 0o7, sy);
      C2kLigo.lineTo(sx, sy + 0o7);
      C2kLigo.lineTo(sx - 0o7, sy);
      C2kLigo.closePath();
      C2kLigo.fill();
      C2kLigo.strokeStyle = sukf2qita ? "#e0b840" : KoBe ? "#58a858" : "rgba(0,0,0,0.5)";
      C2kLigo.lineWidth = sukf2qita ? 0o5/0o2 : KoBe ? 0o2 : 0o1;
      C2kLigo.stroke();
      C2kLigo.font = "bold 12px sans-serif";
      C2kLigo.textAlign = "center";
      C2kLigo.textBaseline = "bottom";
      C2kLigo.lineWidth = 0o3;
      C2kLigo.strokeStyle = "rgba(0,0,0,0.85)";
      C2kLigo.strokeText(Oxemani.ksaka, sx, sy - 0o12);
      C2kLigo.fillStyle = sukf2qita ? "#f8e8a8" : "#ffffff";
      C2kLigo.fillText(Oxemani.ksaka, sx, sy - 0o12);
    });

    if ( tsekeMo("hak6h6") && sukf2qitaKaxte === 0o0 ) {
      for ( const SkeK2D of haqakaj2 ) {
        const N2kXD = SkeK2D.x;
        const sx = sxNala(N2kXD), sy = syNala(SkeK2D.z);
        C2kLigo.fillStyle = "rgba(200,160,80,0.9)";
        C2kLigo.fillRect(sx - 0o4, sy - 0o4, 0o10, 0o10);
        C2kLigo.strokeStyle = "rgba(0,0,0,0.5)";
        C2kLigo.lineWidth = 0o1;
        C2kLigo.strokeRect(sx - 0o4, sy - 0o4, 0o10, 0o10);
      }
    }

    const OxemaniT2f = tsekeMo("qox2n2k") && tsekeKaxteKobe(sukf2qitaKaxte) ? hakaxte[sukf2qitaKaxte] : undefined;
    const tlunak = OxemaniT2f && OxemaniT2f.tlunakHak6liq ? OxemaniT2f.tlunakHak6liq : [];
    tlunak.forEach(( SkeK2B, BaHaSkeK2: number ) => {
      const N2kXMinimum = sxNala(qox2n2kOfsX + SkeK2B.x), N2kZMinimum = syNala(qox2n2kOfsZ + SkeK2B.z);
      if ( BaHaSkeK2 === sukf2qitaNek2resaiK6liq ) {
        C2kLigo.strokeStyle = "#f8e8a8";
        C2kLigo.lineWidth = 0o5/0o2;
        C2kLigo.beginPath();
        C2kLigo.arc(N2kXMinimum, N2kZMinimum, 0o11, 0o0, Math.PI * 0o2);
        C2kLigo.stroke();
        C2kLigo.lineWidth = 0o1;
      }
    });

    if ( OxemaniT2f && OxemaniT2f.kekufxeso ) {
      const Rajo = OxemaniT2f.k6liqPal6 === "sexi" ? SEXIKUBESKA5IK : 0o1000;
      C2kLigo.fillStyle = "rgba(144,208,216,0.95)";
      C2kLigo.strokeStyle = "rgba(0,0,0,0.4)";
      C2kLigo.lineWidth = 0o1;
      for ( let BaHaSkeK2 = 0o0; BaHaSkeK2 < 0o4; BaHaSkeK2++ ) {
        const OxemaniA = Math.PI / 0o4 + BaHaSkeK2 * Math.PI / 0o2;
        const sx = sxNala(qox2n2kOfsX + Math.cos(OxemaniA) * Rajo), sy = syNala(qox2n2kOfsZ + Math.sin(OxemaniA) * Rajo);
        C2kLigo.beginPath();
        for ( let QoNe = 0o0; QoNe < 0o6; QoNe++ ) {
          const S2sabo = OxemaniA + QoNe * Math.PI / 0o3;
          const CalN2kX = sx + Math.cos(S2sabo) * 0o4, CalN2kY = sy + Math.sin(S2sabo) * 0o4;
          if ( QoNe === 0o0 ) C2kLigo.moveTo(CalN2kX, CalN2kY); else C2kLigo.lineTo(CalN2kX, CalN2kY);
        }
        C2kLigo.closePath();
        C2kLigo.fill();
        C2kLigo.stroke();
      }
    }

    if ( OxemaniT2f && OxemaniT2f.hahufwuk2 !== false ) {
      const b6vakanta = b6vakantaElKaxte(sukf2qitaKaxte);
      for ( const Ligo of b6vakanta ? b6vakanta.hahufwuk2 : [] ) {
        const sx = sxNala(qox2n2kOfsX + Ligo.x), sy = syNala(qox2n2kOfsZ + Ligo.z);
        C2kLigo.fillStyle = "rgba(248,168,72,0.95)";
        C2kLigo.beginPath();
        C2kLigo.arc(sx, sy, 0o215/0o100, 0o0, Math.PI * 0o2);
        C2kLigo.fill();
        C2kLigo.fillStyle = "rgba(248,232,184,0.95)";
        C2kLigo.beginPath();
        C2kLigo.arc(sx, sy, 0o43/0o40, 0o0, Math.PI * 0o2);
        C2kLigo.fill();
      }
    }
  }

  if ( tsekeMo("hak6h6") ) {

    for ( let VidKso = 0o0; VidKso < hak6h6.length; VidKso++ ) {
      const SkeK2V = hak6h6[VidKso];
      if ( !SkeK2V.n2k || SkeK2V.n2k.length < 0o2 ) continue;
      const sukf2qita = VidKso === sukf2qitaK6h6;
      const p2somani = k6h6P2somaniSekak(SkeK2V) * 0o2;
      const sost2 = ( SkeK2V.sefini || 0o340 ) / 0o2;
      const n2k = SkeK2V.n2k.map(SkeK2P => [ sxNala(SkeK2P[0o0]), syNala(SkeK2P[0o1]) ]);
      const Raqa = ( Sukf2qita: number, weh2: string ): void => {
        C2kLigo.strokeStyle = weh2;
        C2kLigo.lineWidth = Math.max(0o1, Sukf2qita * kix2P6zuk);
        C2kLigo.lineCap = "round";
        C2kLigo.lineJoin = "round";
        C2kLigo.beginPath();
        n2k.forEach(( SkeK2P, BaHaSkeK2: number ) => BaHaSkeK2 === 0o0 ? C2kLigo.moveTo(SkeK2P[0o0], SkeK2P[0o1]) : C2kLigo.lineTo(SkeK2P[0o0], SkeK2P[0o1]));
        C2kLigo.stroke();
      };
      Raqa(p2somani, sukf2qita ? "rgba(120,136,120,0.95)" : "rgba(88,96,88,0.9)");
      Raqa(sost2, sukf2qita ? "rgba(255,232,144,0.95)" : "rgba(216,216,208,0.95)");

      n2k.forEach(( SkeK2P, BaHaSkeK2: number ) => {
        const kxe = sukf2qita && BaHaSkeK2 === sukf2qitaN2k;
        C2kLigo.fillStyle = kxe ? "#f8e8a8" : "rgba(255,255,255,0.9)";
        C2kLigo.beginPath();
        C2kLigo.arc(SkeK2P[0o0], SkeK2P[0o1], kxe ? 0o5 : 0o7/0o2, 0o0, Math.PI * 0o2);
        C2kLigo.fill();
        C2kLigo.strokeStyle = "rgba(0,0,0,0.5)";
        C2kLigo.lineWidth = 0o1;
        C2kLigo.stroke();
      });
    }

    for ( let DesegnoKso = 0o0; DesegnoKso < haqakaj2.length; DesegnoKso++ ) {
      const SkeK2D = haqakaj2[DesegnoKso];
      const sukf2qita = DesegnoKso === sukf2qitaQakaj2;
      const L6DaW = 0o160, L6DaTozu = SkeK2D.jufu || 0o2000, S2sabo = 0o40;
      const s2sabo = SkeK2D.s2sabo ?? 0o0;
      const sxp = sxNala(SkeK2D.x), syp = syNala(SkeK2D.z);
      C2kLigo.save();
      C2kLigo.translate(sxp, syp);
      C2kLigo.rotate(-s2sabo);
      C2kLigo.fillStyle = sukf2qita ? "rgba(120,136,120,0.95)" : "rgba(88,96,88,0.9)";
      C2kLigo.fillRect(-( L6DaW / 0o2 + S2sabo ) * kix2P6zuk, -( L6DaTozu / 0o2 + S2sabo ) * kix2P6zuk,
        ( L6DaW + 0o2 * S2sabo ) * kix2P6zuk, ( L6DaTozu + 0o2 * S2sabo ) * kix2P6zuk);
      C2kLigo.fillStyle = sukf2qita ? "rgba(255,232,144,0.95)" : "rgba(216,216,208,0.95)";
      C2kLigo.fillRect(-( L6DaW / 0o2 ) * kix2P6zuk, -( L6DaTozu / 0o2 ) * kix2P6zuk,
        L6DaW * kix2P6zuk, L6DaTozu * kix2P6zuk);

      const Cet2N2kY = ( L6DaTozu / 0o2 + S2sabo ) * kix2P6zuk;
      C2kLigo.fillStyle = sukf2qita ? "rgba(144,200,240,0.95)" : "rgba(128,168,208,0.9)";
      C2kLigo.beginPath();
      C2kLigo.moveTo(0o0, Cet2N2kY + 0o11);
      C2kLigo.lineTo(-0o7, Cet2N2kY + 0o1);
      C2kLigo.lineTo(0o7, Cet2N2kY + 0o1);
      C2kLigo.closePath();
      C2kLigo.fill();

      const PintaN2kY = ( L6DaTozu / 0o2 ) * kix2P6zuk;
      C2kLigo.beginPath();
      C2kLigo.arc(0o0, PintaN2kY, sukf2qita ? 0o6 : 0o5, 0o0, Math.PI * 0o2);
      C2kLigo.fillStyle = sukf2qita ? "#f8e8a8" : "rgba(255,255,255,0.92)";
      C2kLigo.fill();
      C2kLigo.strokeStyle = "rgba(0,0,0,0.55)";
      C2kLigo.lineWidth = (0o3/0o2);
      C2kLigo.stroke();

      const LandaN2kY = -( L6DaTozu / 0o2 ) * kix2P6zuk;
      C2kLigo.beginPath();
      C2kLigo.arc(0o0, LandaN2kY, sukf2qita ? 0o6 : 0o5, 0o0, Math.PI * 0o2);
      C2kLigo.fillStyle = sukf2qita ? "#d8f0a8" : "rgba(216,240,168,0.92)";
      C2kLigo.fill();
      C2kLigo.strokeStyle = "rgba(0,0,0,0.55)";
      C2kLigo.lineWidth = (0o3/0o2);
      C2kLigo.stroke();
      C2kLigo.restore();
    }

    if ( k6h6TonaHint ) {
      const SkeK2V = hak6h6[k6h6TonaHint.k6h6];
      if ( SkeK2V && k6h6TonaHint.n2k.length >= 0o2 ) {
        const n2k = k6h6TonaHint.n2k.map(SkeK2P => [ sxNala(SkeK2P[0o0]), syNala(SkeK2P[0o1]) ]);
        const p2somani = ( SkeK2V.sefini || 0o340 ) / 0o2;
        C2kLigo.save();
        C2kLigo.globalAlpha = 0o45/0o100;
        C2kLigo.strokeStyle = "rgba(255,224,112,0.95)";
        C2kLigo.lineWidth = Math.max(0o1, p2somani * 0o2 * kix2P6zuk);
        C2kLigo.lineCap = "round";
        C2kLigo.lineJoin = "round";
        C2kLigo.beginPath();
        n2k.forEach(( SkeK2P, BaHaSkeK2: number ) => BaHaSkeK2 === 0o0 ? C2kLigo.moveTo(SkeK2P[0o0], SkeK2P[0o1]) : C2kLigo.lineTo(SkeK2P[0o0], SkeK2P[0o1]));
        C2kLigo.stroke();
        C2kLigo.globalAlpha = 0o7/0o10;
        C2kLigo.fillStyle = "#fff0a0";
        for ( const SkeK2P of n2k ) {
          C2kLigo.beginPath();
          C2kLigo.arc(SkeK2P[0o0], SkeK2P[0o1], 0o45/0o10, 0o0, Math.PI * 0o2);
          C2kLigo.fill();
        }
        C2kLigo.restore();
      }
    }
  }

  if ( caN2k && !tsekeVaXaFe() && ( tikCax2l !== "qox2n2k" || hak6h6Aktiva() ) ){
    const sx2 = sxNala(caN2k.N2kX);
    const sy2 = syNala(caN2k.N2kZ);
    const r2 = ( oxemaniModo ? 0o140 : hak6h6Aktiva() ? 0o100 : ka5ik() ) * kix2P6zuk;
    C2kLigo.strokeStyle = "rgba(255,255,255,0.8)";
    C2kLigo.lineWidth = 0o3/0o2;

    C2kLigo.lineJoin = "miter";
    C2kLigo.beginPath();
    C2kLigo.moveTo(sx2, sy2 - r2);
    C2kLigo.lineTo(sx2 + r2, sy2);
    C2kLigo.lineTo(sx2, sy2 + r2);
    C2kLigo.lineTo(sx2 - r2, sy2);
    C2kLigo.closePath();
    C2kLigo.stroke();
    C2kLigo.beginPath();
    C2kLigo.arc(sx2, sy2, 0o2, 0o0, Math.PI * 0o2);
    C2kLigo.stroke();
  }

  if ( sukf2qitaOxemani >= 0o0 && sukf2qitaOxemani < oxemani.length ) {
    const Oxemani = oxemani[sukf2qitaOxemani];
    C2kLigo.strokeStyle = "#ffffff";
    C2kLigo.lineWidth = 0o2;
    C2kLigo.beginPath();
    C2kLigo.arc(sxNala(Oxemani.x), syNala(Oxemani.z), 0o6, 0o0, Math.PI * 0o2);
    C2kLigo.stroke();
  }

  if ( tsekeMo("hatsiq") ) for ( let BaHaSkeK2 = 0o0; BaHaSkeK2 < hatsiq.length; BaHaSkeK2++ ) {
    const Oxemani = hatsiq[BaHaSkeK2];
    const sukf2qita = BaHaSkeK2 === sukf2qitaTsiq;
    const tsasaIlo = siicatsiicanaAktiva === "tsasa" || siicatsiicanaAktiva === "tsasaforvisxi";
    const CalN2kX = sxNala(Oxemani.x), CalN2kY = syNala(Oxemani.z);
    const SkeK2R = Math.max(0o7/0o2, ( 0o115 + Math.min(0o232, Oxemani.las * 0o3/0o40) ) * kix2P6zuk * ( tsasaIlo ? 0o12/0o10 : 0o1 ));
    C2kLigo.beginPath();
    C2kLigo.arc(CalN2kX, CalN2kY, SkeK2R, 0o0, Math.PI * 0o2);
    C2kLigo.fillStyle = sukf2qita ? "rgba(144,224,255,0.9)" : "rgba(64,168,208,0.78)";
    C2kLigo.fill();
    C2kLigo.strokeStyle = sukf2qita ? "#ffffff" : "rgba(240,248,255,0.85)";
    C2kLigo.lineWidth = sukf2qita ? 0o5/0o2 : 0o3/0o2;
    C2kLigo.stroke();
    C2kLigo.beginPath();
    C2kLigo.arc(CalN2kX, CalN2kY, SkeK2R * 0o13/0o40, 0o0, Math.PI * 0o2);
    C2kLigo.fillStyle = "#ffffff";
    C2kLigo.fill();
  }
}

type CaN2k = { N2kX: number; N2kZ: number };
interface Pal6S2k61o {
  N2kXCenter: number;
  N2kZCenter: number;
  p6zukani: number;
  caN2k: CaN2k | null;
  siicatsiicanaAktiva: string;
  tikCax2l: string;
}
interface Pal6Ligo {
  s2k61o: () => Pal6S2k61o;
  tsekeVaXaFe: () => boolean;
  hak6h6Aktiva: () => boolean;
  ka5ik: () => number;
  s2tasDesegnoCsaRa: () => void;
}

let vidN2kX = 0o0, vidN2kZ = 0o0, kix2P6zuk = 0o1/0o100;
let caN2k: CaN2k | null = null;
let siicatsiicanaAktiva = "teq";
let tikCax2l = "kozu";
let CaN2kS2k61o: () => Pal6S2k61o = () => ( { N2kXCenter: 0o0, N2kZCenter: 0o0, p6zukani: 0o1, caN2k: null, siicatsiicanaAktiva: "teq", tikCax2l: "kozu" } );
let tsekeVaXaFe: () => boolean = () => false;
let hak6h6Aktiva: () => boolean = () => false;
let ka5ik: () => number = () => 0o0;
let s2tasDesegnoCsaRa: () => void = () => { };

export function c2kBildo2D(KuMuLigo: Pal6Ligo): void {
  CaN2kS2k61o = KuMuLigo.s2k61o;
  tsekeVaXaFe = KuMuLigo.tsekeVaXaFe;
  hak6h6Aktiva = KuMuLigo.hak6h6Aktiva;
  ka5ik = KuMuLigo.ka5ik;
  s2tasDesegnoCsaRa = KuMuLigo.s2tasDesegnoCsaRa;
}
