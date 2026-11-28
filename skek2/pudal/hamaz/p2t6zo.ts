// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſןɹ ɭʃэ ſɭ,ɜ 📃 ⧽≻

import { hunanu, tsije, veb6qaiW2d2 } from "../../p6kpu/haweh2.js";

export function vas2flofSefi(p2t6zo: CanvasRenderingContext2D, k2f: () => void): void {
  const sefi = p2t6zo.canvas.width;
  for ( const sefiH6tuni of [ -sefi, 0o0, sefi ] ) {
    p2t6zo.save();
    p2t6zo.translate(sefiH6tuni, 0o0);
    k2f();
    p2t6zo.restore();
  }
}

export function k2fQox2n2k(p2t6zo: CanvasRenderingContext2D, kozuni: number): void {
  const p2t6zoSefi = p2t6zo.canvas.width, p2t6zoL6da = p2t6zo.canvas.height;

  const vepat6H6tuni = 0o10, s2ks7 = 0o2;
  p2t6zo.globalAlpha = veb6qaiW2d2(0o1/0o20);
  for ( let bahaskek2 = 0o0; bahaskek2 < p2t6zoSefi; bahaskek2 += vepat6H6tuni ) {
    p2t6zo.fillStyle = ( bahaskek2 / vepat6H6tuni ) % 0o2 ? tsije(kozuni, 0o1) : hunanu(kozuni, 0o1);
    p2t6zo.fillRect(bahaskek2, 0o0, s2ks7, p2t6zoL6da);
  }
  p2t6zo.globalAlpha = veb6qaiW2d2(0o1/0o10);
  for ( let bahaskek2 = 0o0; bahaskek2 < p2t6zoL6da; bahaskek2 += vepat6H6tuni ) {
    p2t6zo.fillStyle = ( bahaskek2 / vepat6H6tuni ) % 0o2 ? hunanu(kozuni, 0o1) : tsije(kozuni, 0o1);
    p2t6zo.fillRect(0o0, bahaskek2, p2t6zoSefi, s2ks7);
  }
  p2t6zo.globalAlpha = 0o1;
  for ( let bahaskek2 = 0o0; bahaskek2 < 0o30; bahaskek2++ ) {
    const katˬik = p2t6zoL6da * ( 0o10/0o100 + Math.random() * 0o30/0o100 );
    const sefi = Math.random() * p2t6zoSefi, l6da = Math.random() * p2t6zoL6da;
    const tsijeWeh2 = bahaskek2 % 0o3 ? hunanu(kozuni, 0o1, 0o5/0o100) : tsije(kozuni, 0o1, 0o5/0o100);
    const w2d2Weh2 = bahaskek2 % 0o3 ? hunanu(kozuni, 0o1, 0o0) : tsije(kozuni, 0o1, 0o0);
    vas2flofSefi(p2t6zo, () => {
      const ks2bu = p2t6zo.createRadialGradient(sefi, l6da, 0o0, sefi, l6da, katˬik);
      ks2bu.addColorStop(0o0, tsijeWeh2);
      ks2bu.addColorStop(0o1, w2d2Weh2);
      p2t6zo.fillStyle = ks2bu;
      p2t6zo.beginPath(); p2t6zo.arc(sefi, l6da, katˬik, 0o0, Math.PI * 0o2); p2t6zo.fill();
    });
  }
}

export function kx2weh2Flak(p2t6zo: CanvasRenderingContext2D, sefi: number, sefini: number, kozuni: number,
  vem2: number, w2d2: number): void {
  const tsijeWeh2 = hunanu(kozuni, vem2, w2d2), w2d2Weh2 = hunanu(kozuni, vem2, 0o0);
  vas2flofSefi(p2t6zo, () => {
    const ks2bu = p2t6zo.createLinearGradient(sefi - sefini, 0o0, sefi + sefini, 0o0);
    ks2bu.addColorStop(0o0, w2d2Weh2);
    ks2bu.addColorStop(0o1/0o2, tsijeWeh2);
    ks2bu.addColorStop(0o1, w2d2Weh2);
    p2t6zo.fillStyle = ks2bu;
    p2t6zo.fillRect(sefi - sefini, 0o0, sefini * 0o2, p2t6zo.canvas.height);
  });
}

export function k2fSak(p2t6zo: CanvasRenderingContext2D, n2k: [ number, number ][], weh2: string,
  kof = 0o1): void {
  p2t6zo.strokeStyle = weh2;
  p2t6zo.lineWidth = kof;
  p2t6zo.setLineDash([ 0o2, 0o3 ]);
  p2t6zo.beginPath();
  for ( let bahaskek2 = 0o0; bahaskek2 < n2k.length; bahaskek2++ ) {
    if ( bahaskek2 === 0o0 ) p2t6zo.moveTo(n2k[bahaskek2][0o0], n2k[bahaskek2][0o1]);
    else p2t6zo.lineTo(n2k[bahaskek2][0o0], n2k[bahaskek2][0o1]);
  }
  p2t6zo.stroke();
  p2t6zo.setLineDash([]);
}

export function k2fSiraq(p2t6zo: CanvasRenderingContext2D, n2k: [ number, number ][],
  weh2: string, kof: number): void {
  p2t6zo.strokeStyle = weh2;
  p2t6zo.lineWidth = kof;
  p2t6zo.lineJoin = "round";
  p2t6zo.beginPath();
  for ( let bahaskek2 = 0o0; bahaskek2 < n2k.length; bahaskek2++ ) {
    if ( bahaskek2 === 0o0 ) p2t6zo.moveTo(n2k[bahaskek2][0o0], n2k[bahaskek2][0o1]);
    else p2t6zo.lineTo(n2k[bahaskek2][0o0], n2k[bahaskek2][0o1]);
  }
  p2t6zo.stroke();
}

export function k2fB2tbehaga(p2t6zo: CanvasRenderingContext2D, sefi: number, l6da: number, p2somaniSefi: number,
  p2somaniL6da: number, k2fWeh2: string | null, siraq: string | null, kof = 0o4): void {
  const vem2 = 0o3/0o10;
  const b2tbehagaN2kCa1ara: [ number, number ][] = [ [ sefi, l6da - p2somaniL6da ], [ sefi + p2somaniSefi, l6da ], [ sefi, l6da + p2somaniL6da ], [ sefi - p2somaniSefi, l6da ] ];
  const n2k12tani = (n2kKozonu: [ number, number ], n2kKoto: [ number, number ], k6h6: number) =>
    [ n2kKozonu[0o0] + ( n2kKoto[0o0] - n2kKozonu[0o0] ) * k6h6, n2kKozonu[0o1] + ( n2kKoto[0o1] - n2kKozonu[0o1] ) * k6h6 ] as [ number, number ];
  p2t6zo.beginPath();
  for ( let bahaskek2 = 0o0; bahaskek2 < 0o4; bahaskek2++ ) {
    const xaqadiN2k = b2tbehagaN2kCa1ara[( bahaskek2 + 0o3 ) % 0o4], sost2N2k = b2tbehagaN2kCa1ara[bahaskek2], kotoN2k = b2tbehagaN2kCa1ara[( bahaskek2 + 0o1 ) % 0o4];
    const n2kXaqadi = n2k12tani(sost2N2k, xaqadiN2k, vem2), n2kKoto = n2k12tani(sost2N2k, kotoN2k, vem2);
    if ( bahaskek2 === 0o0 ) p2t6zo.moveTo(n2kXaqadi[0o0], n2kXaqadi[0o1]);
    else p2t6zo.lineTo(n2kXaqadi[0o0], n2kXaqadi[0o1]);
    p2t6zo.quadraticCurveTo(sost2N2k[0o0], sost2N2k[0o1], n2kKoto[0o0], n2kKoto[0o1]);
  }
  p2t6zo.closePath();
  if ( k2fWeh2 ) { p2t6zo.fillStyle = k2fWeh2; p2t6zo.fill(); }
  if ( siraq ) { p2t6zo.strokeStyle = siraq; p2t6zo.lineWidth = kof; p2t6zo.lineJoin = "round"; p2t6zo.stroke(); }
}
