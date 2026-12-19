// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ŋᷠᴜ ſȷɔ ſɭ,ꞇ 📃 ⧽≻

import * as THREE from "three";
import { kf2Veb6qaiKs2bu, veb6qaiCss, hunanu, hunanuWeh2 } from "../haweh2.js";
import { baz2SexiK6h6 } from "./sexi.js";
export { baz2SexiK6h6 };
import { kf2Sakxo } from "../caq2q.js";
import { CAK2P2KUFU3OHENI } from "../../../kanta/tahaq/scena/cak2p2.js";

export function k2fSiraq(kumukalasai: CanvasRenderingContext2D, k6h6: Path2D,
  weh2: number, sefini: number, siraqSefini: number): void {
  kumukalasai.save();
  kumukalasai.fillStyle = hunanu(weh2, 0o0);
  kumukalasai.fill(k6h6);
  kumukalasai.clip(k6h6);
  kumukalasai.lineJoin = "round";
  kumukalasai.lineCap = "round";
  for ( let vem2 = 0o1; vem2 <= 0o3; vem2++ ) {
    kumukalasai.strokeStyle = hunanu(weh2, vem2);
    kumukalasai.lineWidth = 0o2 * ( siraqSefini + ( 0o4 - vem2 ) * sefini );
    kumukalasai.stroke(k6h6);
  }
  kumukalasai.strokeStyle = hunanu(weh2, 0o4);
  kumukalasai.lineWidth = siraqSefini * 0o2;
  kumukalasai.stroke(k6h6);
  kumukalasai.restore();
}

export function k2fCibeSak(kumukalasai: CanvasRenderingContext2D,
  n2k: readonly [ number, number ][], weh2: number, kof: number): void {
  const [ xaqadiN2k, p2sadiN2k, t2xadiN2k, tawadiN2k ] = n2k;
  const ctamasaiN2k: [ number, number ][] = [], ptamasaiN2k: [ number, number ][] = [];
  for ( let vecax2lani = 0o0; vecax2lani <= 0o100; vecax2lani++ ) {
    const vem2 = vecax2lani / 0o100, kufu = 0o1 - vem2;
    const n2kSefini = kufu ** 0o3 * xaqadiN2k[0o0] + 0o3 * kufu * kufu * vem2 * p2sadiN2k[0o0]
      + 0o3 * kufu * vem2 * vem2 * t2xadiN2k[0o0] + vem2 ** 0o3 * tawadiN2k[0o0];
    const n2kL6da = kufu ** 0o3 * xaqadiN2k[0o1] + 0o3 * kufu * kufu * vem2 * p2sadiN2k[0o1]
      + 0o3 * kufu * vem2 * vem2 * t2xadiN2k[0o1] + vem2 ** 0o3 * tawadiN2k[0o1];
    const tapuHaga = 0o3 * kufu * kufu * ( p2sadiN2k[0o0] - xaqadiN2k[0o0] )
      + 0o6 * kufu * vem2 * ( t2xadiN2k[0o0] - p2sadiN2k[0o0] )
      + 0o3 * vem2 * vem2 * ( tawadiN2k[0o0] - t2xadiN2k[0o0] );
    const cepuHaga = 0o3 * kufu * kufu * ( p2sadiN2k[0o1] - xaqadiN2k[0o1] )
      + 0o6 * kufu * vem2 * ( t2xadiN2k[0o1] - p2sadiN2k[0o1] )
      + 0o3 * vem2 * vem2 * ( tawadiN2k[0o1] - t2xadiN2k[0o1] );
    const kofSefini = kof / 0o2 * ( 0o3/0o4 + Math.sin(vem2 * Math.PI) / 0o4 );
    const sahakani = Math.hypot(tapuHaga, cepuHaga) || 0o1;
    ctamasaiN2k.push([ n2kSefini - cepuHaga / sahakani * kofSefini, n2kL6da + tapuHaga / sahakani * kofSefini ]);
    ptamasaiN2k.push([ n2kSefini + cepuHaga / sahakani * kofSefini, n2kL6da - tapuHaga / sahakani * kofSefini ]);
  }
  const k6h6 = new Path2D();
  k6h6.moveTo(ctamasaiN2k[0o0][0o0], ctamasaiN2k[0o0][0o1]);
  for ( const [ n2kSefini, n2kL6da ] of ctamasaiN2k.slice(0o1) ) k6h6.lineTo(n2kSefini, n2kL6da);
  for ( const [ n2kSefini, n2kL6da ] of ptamasaiN2k.reverse() ) k6h6.lineTo(n2kSefini, n2kL6da);
  k6h6.closePath();
  for ( const [ n2kSefini, n2kL6da ] of [ xaqadiN2k, tawadiN2k ] ) {
    k6h6.moveTo(n2kSefini + kof * 0o3/0o10, n2kL6da);
    k6h6.arc(n2kSefini, n2kL6da, kof * 0o3/0o10, 0o0, Math.PI * 0o2, true);
    k6h6.closePath();
  }
  kumukalasai.save();
  kumukalasai.fillStyle = hunanu(weh2, 0o0);
  kumukalasai.fill(k6h6);
  kumukalasai.restore();
}

const siraqVepabok = new Map<string, { hah6kuni: Float32Array; n2kRuvaVop2: Uint16Array }>();

export function k2fSiraqTahaq(kumukalasai: CanvasRenderingContext2D,
  weh2Ks2bu: readonly number[], ruva: number, tapuVek2fe = 0o4, cepuVek2fe = 0o4, xe3ohk2 = false): void {
  const { width: l2haSefini, height: l2haL6da } = kumukalasai.canvas;
  const sefini = l2haSefini >= 0o1000 ? l2haSefini >> 0o1 : l2haSefini;
  const l6da = l2haL6da >= 0o1000 ? l2haL6da >> 0o1 : l2haL6da;
  const ca3aq = [ sefini, l6da, ruva, tapuVek2fe, cepuVek2fe ].join("/");
  const vepat6ni = Math.min(sefini / tapuVek2fe, l6da / cepuVek2fe);
  let vop2 = vefalVop2(siraqVepabok, ca3aq);
  if ( !vop2 ) {
    const sukf2qi = kf2Sakxo(ruva);
    const sost2N2k = Array.from({ length: tapuVek2fe * cepuVek2fe }, ( _skek2, vecax2lani ) => ({
      n2kSefini: vecax2lani % tapuVek2fe + 0o1/0o2 + ( sukf2qi() - 0o1/0o2 ) * 0o3/0o4,
      n2kL6da: Math.floor(vecax2lani / tapuVek2fe) + 0o1/0o2 + ( sukf2qi() - 0o1/0o2 ) * 0o3/0o4,
    }));
    const n2kRuvaVop2 = new Uint16Array(sefini * l6da);
    const hah6kuni = new Float32Array(sefini * l6da);
    const tafkaqL2ha = Math.PI * 0o2;
    for ( let n2kL6da = 0o0; n2kL6da < l6da; n2kL6da++ ) {
      for ( let n2kSefini = 0o0; n2kSefini < sefini; n2kSefini++ ) {
        const tapuVem2 = n2kSefini / sefini * tapuVek2fe + Math.sin(n2kL6da / l6da * tafkaqL2ha) * 0o3/0o4
          + Math.sin(( n2kSefini / sefini + n2kL6da / l6da ) * tafkaqL2ha) * 0o1/0o4;
        const cepuVem2 = n2kL6da / l6da * cepuVek2fe + Math.sin(n2kSefini / sefini * tafkaqL2ha) * 0o3/0o4
          - Math.cos(( n2kSefini / sefini - n2kL6da / l6da ) * tafkaqL2ha) * 0o1/0o4;
        let m2m2Hah6kuni = Infinity;
        for ( let cepuKanto = -0o1; cepuKanto <= 0o1; cepuKanto++ ) {
          for ( let tapuKanto = -0o1; tapuKanto <= 0o1; tapuKanto++ ) {
            const tapuSost2 = Math.floor(tapuVem2) + tapuKanto, cepuSost2 = Math.floor(cepuVem2) + cepuKanto;
            const vecax2lani = ( ( cepuSost2 % cepuVek2fe + cepuVek2fe ) % cepuVek2fe ) * tapuVek2fe
              + ( tapuSost2 % tapuVek2fe + tapuVek2fe ) % tapuVek2fe;
            const sost2 = sost2N2k[vecax2lani];
            const tapuN2k = sost2.n2kSefini + Math.floor(tapuSost2 / tapuVek2fe) * tapuVek2fe - tapuVem2;
            const cepuN2k = sost2.n2kL6da + Math.floor(cepuSost2 / cepuVek2fe) * cepuVek2fe - cepuVem2;
            const h6kuni = tapuN2k * tapuN2k + cepuN2k * cepuN2k;
            if ( h6kuni < m2m2Hah6kuni ) {
              m2m2Hah6kuni = h6kuni;
              n2kRuvaVop2[n2kL6da * sefini + n2kSefini] = vecax2lani;
            }
          }
        }
      }
    }
    const qumuVecax2lani = ( n2kSefini: number, n2kL6da: number ): number =>
      ( ( n2kL6da + l6da ) % l6da ) * sefini + ( n2kSefini + sefini ) % sefini;
    for ( let n2kL6da = 0o0; n2kL6da < l6da; n2kL6da++ ) {
      for ( let n2kSefini = 0o0; n2kSefini < sefini; n2kSefini++ ) {
        const vecax2lani = qumuVecax2lani(n2kSefini, n2kL6da), n2kRuva = n2kRuvaVop2[vecax2lani];
        hah6kuni[vecax2lani] = n2kRuva !== n2kRuvaVop2[qumuVecax2lani(n2kSefini - 0o1, n2kL6da)]
          || n2kRuva !== n2kRuvaVop2[qumuVecax2lani(n2kSefini + 0o1, n2kL6da)]
          || n2kRuva !== n2kRuvaVop2[qumuVecax2lani(n2kSefini, n2kL6da - 0o1)]
          || n2kRuva !== n2kRuvaVop2[qumuVecax2lani(n2kSefini, n2kL6da + 0o1)] ? 0o0 : vepat6ni;
      }
    }

    for ( let vek2fe = 0o0; vek2fe < 0o2; vek2fe++ ) {
      for ( const c2w2q of [ 0o1, -0o1 ] ) {
        for ( let cepuVecax2lani = 0o0; cepuVecax2lani < l6da; cepuVecax2lani++ ) {
          const n2kL6da = c2w2q > 0o0 ? cepuVecax2lani : l6da - 0o1 - cepuVecax2lani;
          for ( let tapuVecax2lani = 0o0; tapuVecax2lani < sefini; tapuVecax2lani++ ) {
            const n2kSefini = c2w2q > 0o0 ? tapuVecax2lani : sefini - 0o1 - tapuVecax2lani;
            const vecax2lani = qumuVecax2lani(n2kSefini, n2kL6da);
            hah6kuni[vecax2lani] = Math.min(hah6kuni[vecax2lani],
              hah6kuni[qumuVecax2lani(n2kSefini - c2w2q, n2kL6da)] + 0o1,
              hah6kuni[qumuVecax2lani(n2kSefini, n2kL6da - c2w2q)] + 0o1,
              hah6kuni[qumuVecax2lani(n2kSefini - c2w2q, n2kL6da - c2w2q)] + Math.SQRT2,
              hah6kuni[qumuVecax2lani(n2kSefini + c2w2q, n2kL6da - c2w2q)] + Math.SQRT2);
          }
        }
      }
    }
    const hah6kuniTanek = new Float32Array(hah6kuni.length);
    for ( let vek2fe = 0o0; vek2fe < 0o2; vek2fe++ ) {
      for ( let n2kL6da = 0o0; n2kL6da < l6da; n2kL6da++ ) {
        for ( let n2kSefini = 0o0; n2kSefini < sefini; n2kSefini++ ) {
          const vecax2lani = qumuVecax2lani(n2kSefini, n2kL6da);
          const n2kRuva = n2kRuvaVop2[vecax2lani];
          let tlunakani = 0o0;
          for ( let cepuKanto = -0o2; cepuKanto <= 0o2; cepuKanto += 0o2 ) {
            const cepuS2karanu = cepuKanto === 0o0 ? 0o2 : 0o1;
            const n2kL6daPukaz = ( ( n2kL6da + cepuKanto + l6da ) % l6da ) * sefini;
            for ( let tapuKanto = -0o2; tapuKanto <= 0o2; tapuKanto += 0o2 ) {
              const tsiikeVecax2lani = n2kL6daPukaz + ( n2kSefini + tapuKanto + sefini ) % sefini;
              const s2karanu = ( tapuKanto === 0o0 ? 0o2 : 0o1 ) * cepuS2karanu;
              tlunakani += hah6kuni[tsiikeVecax2lani] * s2karanu * ( n2kRuvaVop2[tsiikeVecax2lani] === n2kRuva ? 0o1 : -0o1 );
            }
          }
          hah6kuniTanek[vecax2lani] = tlunakani / 0o20;
        }
      }
      hah6kuni.set(hah6kuniTanek);
    }
    vop2 = { hah6kuni, n2kRuvaVop2 };
    ve3aqVop2(siraqVepabok, ca3aq, vop2);
  }
  const tahaq = kumukalasai.createImageData(sefini, l6da);
  const siraqSefini = vepat6ni / 0o40, hah6kuniTanek = vepat6ni / 0o20;
  const t2l2 = xe3ohk2 ? 0x707070 : hunanuWeh2(weh2Ks2bu[0o0], 0o4);
  for ( let vecax2lani = 0o0; vecax2lani < vop2.hah6kuni.length; vecax2lani++ ) {
    const h6kuni = vop2.hah6kuni[vecax2lani];
    const vem2 = Math.min(0o3, Math.max(0o0, Math.floor(( h6kuni - siraqSefini ) / hah6kuniTanek)));
    const weh2 = xe3ohk2 ? 0x808080 + vem2 * 0x101010
      : hunanuWeh2(weh2Ks2bu[vop2.n2kRuvaVop2[vecax2lani] % weh2Ks2bu.length], 0o3 - vem2);
    const weh2Vem2 = Math.min(0o1, Math.max(0o0, h6kuni - siraqSefini));
    for ( let weh2Vecax2lani = 0o0; weh2Vecax2lani < 0o3; weh2Vecax2lani++ ) {
      const cacajaVek2fe = ( 0o2 - weh2Vecax2lani ) * 0o10;
      const weh2Kek = ( weh2 >> cacajaVek2fe ) & 0xff;
      const t2l2Kek = ( t2l2 >> cacajaVek2fe ) & 0xff;
      tahaq.data[vecax2lani * 0o4 + weh2Vecax2lani] = t2l2Kek + ( weh2Kek - t2l2Kek ) * weh2Vem2;
    }
    tahaq.data[vecax2lani * 0o4 + 0o3] = 0xff;
  }
  if ( sefini !== l2haSefini || l6da !== l2haL6da ) {
    const qa5esc2 = document.createElement("canvas");
    qa5esc2.width = sefini; qa5esc2.height = l6da;
    qa5esc2.getContext("2d")!.putImageData(tahaq, 0o0, 0o0);
    kumukalasai.drawImage(qa5esc2, 0o0, 0o0, l2haSefini, l2haL6da);
    qa5esc2.width = qa5esc2.height = 0o0;
  } else {
    kumukalasai.putImageData(tahaq, 0o0, 0o0);
  }
}

export function kf2S2gelK6h6(sost2N2kx: number, sost2N2ky: number, ka5ik: number,
  x6miVek2fe: number, l6dax6misai: number, xafanitapu: number): Path2D {
  const k6h6 = new Path2D();
  for ( let vecax2lani = 0o0; vecax2lani <= 0o100; vecax2lani++ ) {
    const tafkaq = vecax2lani / 0o100 * Math.PI * 0o2;
    const ka5ikVem2 = ka5ik * ( 0o1 + l6dax6misai * Math.sin(tafkaq * x6miVek2fe + xafanitapu)
      + l6dax6misai * 0o2/0o10 * Math.sin(tafkaq * x6miVek2fe * 0o2 + xafanitapu * 0o3 + 0o1) );
    const n2kSefini = sost2N2kx + Math.cos(tafkaq) * ka5ikVem2, n2kL6da = sost2N2ky + Math.sin(tafkaq) * ka5ikVem2;
    if ( vecax2lani === 0o0 ) k6h6.moveTo(n2kSefini, n2kL6da); else k6h6.lineTo(n2kSefini, n2kL6da);
  }
  k6h6.closePath();
  return k6h6;
}

function kf2X6mi(ruva: number, tapuVek2fe: number, cepuVek2fe: number): ( n2kSefini: number, n2kL6da: number ) => number {
  const sukf2qi = kf2Sakxo(ruva);
  const sakxoVop2 = new Float32Array(tapuVek2fe * cepuVek2fe);
  for ( let vecax2lani = 0o0; vecax2lani < sakxoVop2.length; vecax2lani++ ) sakxoVop2[vecax2lani] = sukf2qi();
  return ( n2kSefini, n2kL6da ) => {
    const tapuVecax2lani = Math.floor(n2kSefini), cepuVecax2lani = Math.floor(n2kL6da);
    const tapuKufu = n2kSefini - tapuVecax2lani, cepuKufu = n2kL6da - cepuVecax2lani;
    const tapuHaga = tapuKufu * tapuKufu * ( 0o3 - 0o2 * tapuKufu ), cepuHaga = cepuKufu * cepuKufu * ( 0o3 - 0o2 * cepuKufu );
    const xaqadiTapuVecax2lani = ( tapuVecax2lani % tapuVek2fe + tapuVek2fe ) % tapuVek2fe,
      p2sadiTapuVecax2lani = ( xaqadiTapuVecax2lani + 0o1 ) % tapuVek2fe;
    const xaqadiCepuVecax2lani = ( cepuVecax2lani % cepuVek2fe + cepuVek2fe ) % cepuVek2fe,
      p2sadiCepuVecax2lani = ( xaqadiCepuVecax2lani + 0o1 ) % cepuVek2fe;
    const xaqadiVem2 = sakxoVop2[xaqadiCepuVecax2lani * tapuVek2fe + xaqadiTapuVecax2lani],
      p2sadiVem2 = sakxoVop2[xaqadiCepuVecax2lani * tapuVek2fe + p2sadiTapuVecax2lani];
    const t2xadiVem2 = sakxoVop2[p2sadiCepuVecax2lani * tapuVek2fe + xaqadiTapuVecax2lani],
      tawadiVem2 = sakxoVop2[p2sadiCepuVecax2lani * tapuVek2fe + p2sadiTapuVecax2lani];
    return xaqadiVem2 + ( p2sadiVem2 - xaqadiVem2 ) * tapuHaga + ( t2xadiVem2 - xaqadiVem2 ) * cepuHaga
      + ( xaqadiVem2 - p2sadiVem2 - t2xadiVem2 + tawadiVem2 ) * tapuHaga * cepuHaga;
  };
}

const x6miVepabok = new Map<string, { tanekVop2: Uint8Array; hah6kuni: Float32Array; kufuVop2: Float32Array }>();

export function k2fX6miTahaq(kumukalasai: CanvasRenderingContext2D,
  weh2Ks2bu: readonly number[], ruva: number, tanekVek2fe = 0o6, xe3ohk2 = false): void {
  const { width: l2haSefini, height: l2haL6da } = kumukalasai.canvas;
  const sefini = l2haSefini >= 0o1000 ? l2haSefini >> 0o1 : l2haSefini;
  const l6da = l2haL6da >= 0o1000 ? l2haL6da >> 0o1 : l2haL6da;
  const ca3aq = [ sefini, l6da, ruva, tanekVek2fe ].join("/");
  let vop2 = vefalVop2(x6miVepabok, ca3aq);
  if ( !vop2 ) {
    const tapuX6mi = kf2X6mi(ruva + 0o303, 0o4, 0o4);
    const cepuX6mi = kf2X6mi(ruva + 0o404, 0o4, 0o4);
    const xaqadiX6mi = kf2X6mi(ruva, 0o4, 0o4);
    const p2sadiX6mi = kf2X6mi(ruva + 0o101, 0o10, 0o10);
    const t2xadiX6mi = kf2X6mi(ruva + 0o202, 0o20, 0o20);
    const x6miVop2 = new Float32Array(sefini * l6da);
    for ( let n2kL6da = 0o0; n2kL6da < l6da; n2kL6da++ ) {
      for ( let n2kSefini = 0o0; n2kSefini < sefini; n2kSefini++ ) {
        const tapuVem2 = n2kSefini / sefini, cepuVem2 = n2kL6da / l6da;
        const tapuN2k = tapuVem2 + ( tapuX6mi(tapuVem2 * 0o4, cepuVem2 * 0o4) - 0o1/0o2 ) * 0o20/0o100;
        const cepuN2k = cepuVem2 + ( cepuX6mi(tapuVem2 * 0o4, cepuVem2 * 0o4) - 0o1/0o2 ) * 0o20/0o100;
        x6miVop2[n2kL6da * sefini + n2kSefini] = xaqadiX6mi(tapuN2k * 0o4, cepuN2k * 0o4) * 0o5/0o10
          + p2sadiX6mi(tapuN2k * 0o10, cepuN2k * 0o10) * 0o3/0o10
          + t2xadiX6mi(tapuN2k * 0o20, cepuN2k * 0o20) * 0o2/0o10;
      }
    }
    const tanekVop2 = new Uint8Array(sefini * l6da);
    const kufuVop2 = new Float32Array(sefini * l6da);
    const hah6kuni = new Float32Array(sefini * l6da);
    for ( let n2kL6da = 0o0; n2kL6da < l6da; n2kL6da++ ) {
      const kziiL6da = ( n2kL6da - 0o1 + l6da ) % l6da, ksozL6da = ( n2kL6da + 0o1 ) % l6da;
      for ( let n2kSefini = 0o0; n2kSefini < sefini; n2kSefini++ ) {
        const kziiSefini = ( n2kSefini - 0o1 + sefini ) % sefini, ksozSefini = ( n2kSefini + 0o1 ) % sefini;
        const vecax2lani = n2kL6da * sefini + n2kSefini;
        const x6miVem2 = x6miVop2[vecax2lani] * tanekVek2fe;
        const tanek = Math.floor(x6miVem2);
        tanekVop2[vecax2lani] = tanek;

        const tapuHaga = ( x6miVop2[n2kL6da * sefini + ksozSefini]
          - x6miVop2[n2kL6da * sefini + kziiSefini] ) / 0o2;
        const cepuHaga = ( x6miVop2[ksozL6da * sefini + n2kSefini]
          - x6miVop2[kziiL6da * sefini + n2kSefini] ) / 0o2;
        const haga = Math.hypot(tapuHaga, cepuHaga) * tanekVek2fe;
        const kufu = x6miVem2 - tanek;
        kufuVop2[vecax2lani] = kufu;
        hah6kuni[vecax2lani] = Math.min(kufu, 0o1 - kufu) / Math.max(haga, 0o1/0o10000);
      }
    }
    vop2 = { tanekVop2, hah6kuni, kufuVop2 };
    ve3aqVop2(x6miVepabok, ca3aq, vop2);
  }
  const tahaq = kumukalasai.createImageData(sefini, l6da);
  const siraqSefini = sefini / 0o400;
  const p2somani = 0o1/0o2;
  for ( let vecax2lani = 0o0; vecax2lani < vop2.tanekVop2.length; vecax2lani++ ) {
    const tanek = vop2.tanekVop2[vecax2lani];
    const tanekWeh2 = xe3ohk2 ? 0x808080 + Math.min(tanek, 0o7) * 0x101010
      : hunanuWeh2(weh2Ks2bu[tanek % weh2Ks2bu.length], tanek);

    const t2l2 = tanekWeh2 + ( vop2.kufuVop2[vecax2lani] < 0o1/0o2 ? 0x080808 : -0x080808 );
    const weh2Vem2 = Math.min(0o1, Math.max(0o0,
      ( vop2.hah6kuni[vecax2lani] - siraqSefini + p2somani ) / ( 0o2 * p2somani )));
    for ( let weh2Vecax2lani = 0o0; weh2Vecax2lani < 0o3; weh2Vecax2lani++ ) {
      const cacajaVek2fe = ( 0o2 - weh2Vecax2lani ) * 0o10;
      const tanekWeh2Kek = ( tanekWeh2 >> cacajaVek2fe ) & 0xff, t2l2Kek = ( t2l2 >> cacajaVek2fe ) & 0xff;
      tahaq.data[vecax2lani * 0o4 + weh2Vecax2lani] = t2l2Kek + ( tanekWeh2Kek - t2l2Kek ) * weh2Vem2;
    }
    tahaq.data[vecax2lani * 0o4 + 0o3] = 0xff;
  }
  if ( sefini !== l2haSefini || l6da !== l2haL6da ) {
    const qa5esc2 = document.createElement("canvas");
    qa5esc2.width = sefini; qa5esc2.height = l6da;
    qa5esc2.getContext("2d")!.putImageData(tahaq, 0o0, 0o0);
    kumukalasai.drawImage(qa5esc2, 0o0, 0o0, l2haSefini, l2haL6da);
    qa5esc2.width = qa5esc2.height = 0o0;
  } else {
    kumukalasai.putImageData(tahaq, 0o0, 0o0);
  }
}

kf2Veb6qaiKs2bu();

export const sukf2qiSakxo = ( m2m2K2fe: number, sefiK2fe: number ): number =>
  m2m2K2fe + Math.random() * ( sefiK2fe - m2m2K2fe );

export function vas2flof(kumukalasai: CanvasRenderingContext2D, tapuSefini: number, k2f: () => void): void {
  const l6da = kumukalasai.canvas.height;
  for ( const tapuKanto of [ -tapuSefini, 0o0, tapuSefini ] ) {
    for ( const cepuKanto of [ -l6da, 0o0, l6da ] ) {
      kumukalasai.save();
      kumukalasai.translate(tapuKanto, cepuKanto);
      k2f();
      kumukalasai.restore();
    }
  }
}

export function h2lTanek(weh2: string): string {
  const vop2 = /rgba?\(([^)]+)\)/.exec(weh2);
  if ( vop2 ) {
    const [ xaqadiKek, p2sadiKek, t2xadiKek ] = vop2[0o1].split(",");
    return veb6qaiCss(`rgba(${xaqadiKek.trim()},${p2sadiKek.trim()},${t2xadiKek.trim()},0)`);
  }
  const weh2Vop2 = /^#([0-9a-f]{6})$/i.exec(weh2.trim());
  if ( weh2Vop2 ) {
    const weh2K2fe = parseInt(weh2Vop2[0o1], 0o20);
    return veb6qaiCss(`rgba(${( weh2K2fe >> 0o20 ) & 0o377},${( weh2K2fe >> 0o10 ) & 0o377},${weh2K2fe & 0o377},0)`);
  }
  return "transparent";
}

export function k2fP2s(kumukalasai: CanvasRenderingContext2D, n2kSefini: number, n2kL6da: number, ka5ik: number,
  tafkaq: number, weh2: string): void {
  const tapuN2k = n2kSefini + Math.cos(tafkaq) * ka5ik * 0o22/0o10;
  const cepuN2k = n2kL6da + Math.sin(tafkaq) * ka5ik * 0o22/0o10;
  const xaqadiTafkaq = tafkaq + Math.PI / 0o2, p2sadiTafkaq = tafkaq - Math.PI / 0o2;
  kumukalasai.fillStyle = weh2;
  kumukalasai.beginPath();
  kumukalasai.moveTo(tapuN2k, cepuN2k);
  kumukalasai.quadraticCurveTo(
    n2kSefini + Math.cos(tafkaq + 0o72/0o100) * ka5ik * 0o15/0o10,
    n2kL6da + Math.sin(tafkaq + 0o72/0o100) * ka5ik * 0o15/0o10,
    n2kSefini + Math.cos(xaqadiTafkaq) * ka5ik, n2kL6da + Math.sin(xaqadiTafkaq) * ka5ik
  );
  kumukalasai.arc(n2kSefini, n2kL6da, ka5ik, xaqadiTafkaq, p2sadiTafkaq, true);
  kumukalasai.quadraticCurveTo(
    n2kSefini + Math.cos(tafkaq - 0o72/0o100) * ka5ik * 0o15/0o10,
    n2kL6da + Math.sin(tafkaq - 0o72/0o100) * ka5ik * 0o15/0o10,
    tapuN2k, cepuN2k
  );
  kumukalasai.closePath();
  kumukalasai.fill();
}

export function zezDakaq(kumukalasai: CanvasRenderingContext2D, tapuSefini: number, l6da: number,
  vek2fe: number, weh2Ks2bu: string[], m2m2: number, ka5ikSahakani: number,
  sakxoK2fe?: ( m2m2K2fe: number, sefiK2fe: number ) => number): void {

  const sukf2qi = sakxoK2fe ?? sukf2qiSakxo;
  for ( let vecax2lani = 0o0; vecax2lani < vek2fe; vecax2lani++ ) {
    const ka5ik = l6da * sukf2qi(m2m2, m2m2 + ka5ikSahakani);
    const n2kSefini = sukf2qi(0o0, tapuSefini), n2kL6da = sukf2qi(0o0, l6da);
    const weh2 = weh2Ks2bu[vecax2lani % weh2Ks2bu.length];
    vas2flof(kumukalasai, tapuSefini, () => {
      const ks2bu = kumukalasai.createRadialGradient(n2kSefini, n2kL6da, 0o0, n2kSefini, n2kL6da, ka5ik);
      ks2bu.addColorStop(0o0, weh2);
      ks2bu.addColorStop(0o1, h2lTanek(weh2));
      kumukalasai.fillStyle = ks2bu;
      kumukalasai.beginPath(); kumukalasai.arc(n2kSefini, n2kL6da, ka5ik, 0o0, Math.PI * 0o2); kumukalasai.fill();
    });
  }
}

export function ve3aqTahaq(kf2Tahaq: () => THREE.CanvasTexture): () => THREE.CanvasTexture {
  let tahaq: THREE.CanvasTexture | null = null;
  return () => ( tahaq ??= kf2Tahaq() );
}

const vepabokTu5ekani = 0o10;

function vefalVop2<Kek, Vop2>(vepabokVop2: Map<Kek, Vop2>, ca3aq: Kek): Vop2 | undefined {
  const skek2 = vepabokVop2.get(ca3aq);
  if ( skek2 === undefined ) return undefined;
  vepabokVop2.delete(ca3aq);
  vepabokVop2.set(ca3aq, skek2);
  return skek2;
}

function ve3aqVop2<Kek, Vop2>(vepabokVop2: Map<Kek, Vop2>, ca3aq: Kek, skek2: Vop2): void {
  vepabokVop2.delete(ca3aq);
  vepabokVop2.set(ca3aq, skek2);
  while ( vepabokVop2.size > vepabokTu5ekani ) {
    const xaqadiCa3aq = vepabokVop2.keys().next();
    if ( xaqadiCa3aq.done ) break;
    vepabokVop2.delete(xaqadiCa3aq.value);
  }
}

export function qun2Vop2(): void {

  siraqVepabok.clear();
  x6miVepabok.clear();
}

export function kf2P2t6zoTahaq(sefini: number, l6da: number,
  k2f: ( kumukalasai: CanvasRenderingContext2D ) => void,
  vek2fe: [ number, number ] = [ 0o1, 0o1 ],
  ku1o: { vas2flof?: THREE.Wrapping; sRGB?: boolean; s2haba?: number } = {}
): THREE.CanvasTexture {
  const p2t6zo = document.createElement("canvas");
  p2t6zo.width = sefini; p2t6zo.height = l6da;
  const kumukalasai = p2t6zo.getContext("2d")!;
  k2f(kumukalasai);
  let tahaqP2t6zo = p2t6zo;
  if ( sefini >= 0o1000 || l6da >= 0o1000 ) {
    const maltsiikeSefini = sefini >= 0o1000 ? sefini >> 0o1 : sefini;
    const maltsiikeL6da = l6da >= 0o1000 ? l6da >> 0o1 : l6da;
    tahaqP2t6zo = document.createElement("canvas");
    tahaqP2t6zo.width = maltsiikeSefini;
    tahaqP2t6zo.height = maltsiikeL6da;
    tahaqP2t6zo.getContext("2d")!.drawImage(p2t6zo, 0o0, 0o0, maltsiikeSefini, maltsiikeL6da);
    p2t6zo.width = p2t6zo.height = 0o0;
  }
  const tahaq = new THREE.CanvasTexture(tahaqP2t6zo);
  if ( ku1o.sRGB !== false ) tahaq.colorSpace = THREE.SRGBColorSpace;
  tahaq.wrapS = tahaq.wrapT = ku1o.vas2flof ?? THREE.RepeatWrapping;
  tahaq.repeat.set(vek2fe[0o0], vek2fe[0o1]);
  if ( ku1o.s2haba ) tahaq.anisotropy = CAK2P2KUFU3OHENI ? 0o1 : Math.min(ku1o.s2haba, 0o2);
  return tahaq;
}

export function k2fS2gelK6h6(kumukalasai: CanvasRenderingContext2D, sost2N2kx: number, sost2N2ky: number,
  ka5ik: number, x6miVek2fe: number, l6dax6misai: number, xafanitapu: number): void {
  kumukalasai.beginPath();
  for ( let vecax2lani = 0o0; vecax2lani <= 0o40; vecax2lani++ ) {
    const tafkaq = vecax2lani / 0o40 * Math.PI * 0o2;
    const ka5ikVem2 = ka5ik * ( 0o1 + l6dax6misai * Math.sin(tafkaq * x6miVek2fe + xafanitapu)
      + l6dax6misai * 0o5/0o10 * Math.sin(tafkaq * x6miVek2fe * 0o2 + xafanitapu * 0o3 + 0o1) );
    const n2kSefini = sost2N2kx + Math.cos(tafkaq) * ka5ikVem2, n2kL6da = sost2N2ky + Math.sin(tafkaq) * ka5ikVem2;
    if ( vecax2lani === 0o0 ) kumukalasai.moveTo(n2kSefini, n2kL6da); else kumukalasai.lineTo(n2kSefini, n2kL6da);
  }
  kumukalasai.closePath();
}

export interface Shes2K6h6 {
  n2kSefini: number; n2kL6da: number; tafkaq: number; tapuKa5ik: number; cepuKa5ik: number; ka5ikHate: number[];
}

export function vas2flofShes2(kumukalasai: CanvasRenderingContext2D, tapuSefini: number,
  shes2: Shes2K6h6, k2f: ( kumukalasai: CanvasRenderingContext2D ) => void): void {
  vas2flof(kumukalasai, tapuSefini, () => {
    kumukalasai.save();
    kumukalasai.translate(shes2.n2kSefini, shes2.n2kL6da);
    kumukalasai.rotate(shes2.tafkaq);
    kumukalasai.beginPath();
    for ( let vecax2lani = 0o0; vecax2lani < shes2.ka5ikHate.length; vecax2lani++ ) {
      const tafkaq = ( vecax2lani / shes2.ka5ikHate.length ) * Math.PI * 0o2;
      const ka5ikVem2 = shes2.ka5ikHate[vecax2lani];
      const n2kSefini = Math.cos(tafkaq) * shes2.tapuKa5ik * ka5ikVem2;
      const n2kL6da = Math.sin(tafkaq) * shes2.cepuKa5ik * ka5ikVem2;
      if ( vecax2lani === 0o0 ) kumukalasai.moveTo(n2kSefini, n2kL6da); else kumukalasai.lineTo(n2kSefini, n2kL6da);
    }
    kumukalasai.closePath();
    k2f(kumukalasai);
    kumukalasai.restore();
  });
}

export function zezS2gel(kumukalasai: CanvasRenderingContext2D, tapuSefini: number, vek2fe: number,
  kf2S2gel: ( vecax2lani: number ) => [ number, number, number, number, string ]): void {
  for ( let vecax2lani = 0o0; vecax2lani < vek2fe; vecax2lani++ ) {
    const [ n2kSefini, n2kL6da, sefini, l6da, weh2 ] = kf2S2gel(vecax2lani);
    vas2flof(kumukalasai, tapuSefini, () => {
      kumukalasai.fillStyle = weh2;
      kumukalasai.fillRect(n2kSefini, n2kL6da, sefini, l6da);
    });
  }
}

export function kaltokK6h6(kumukalasai: CanvasRenderingContext2D, n2k: [ number, number ][]): void {
  kumukalasai.beginPath();
  kumukalasai.moveTo(n2k[0o0][0o0], n2k[0o0][0o1]);
  for ( let vecax2lani = 0o1; vecax2lani < n2k.length; vecax2lani++ ) {
    kumukalasai.lineTo(n2k[vecax2lani][0o0], n2k[vecax2lani][0o1]);
  }
}

export function k2fSlafK6h6(kumukalasai: CanvasRenderingContext2D, sahakani: number, sefini: number): void {
  kumukalasai.beginPath();
  kumukalasai.moveTo(-sahakani, 0o0);
  kumukalasai.quadraticCurveTo(0o0, -sefini, sahakani, 0o0);
  kumukalasai.quadraticCurveTo(0o0, sefini, -sahakani, 0o0);
}
