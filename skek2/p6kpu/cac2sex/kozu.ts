// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſɭɜ ſɭ,w 📃 ⧽≻

import * as THREE from "three";
import { tsijeWeh2, hunanuWeh2, veb6qaiRgba } from "../haweh2.js";
import { kf2SakxoKlasika } from "../caq2q.js";
import { baz2SexiK6h6 } from "./pukek.js";

function k2fTom6( ka5ik: number, tom6Puf: number, slaf: number, tafkaq0: number ): Path2D {
  const qoxa = new Path2D();
  const tom6K2fe = slaf * 0o10;
  const n2kQoxa: [ number, number ][] = [];
  for ( let tom6K2feKek = 0o0; tom6K2feKek < tom6K2fe; tom6K2feKek++ ) {
    const tafkaq = tafkaq0 + Math.PI * 0o2 * tom6K2feKek / tom6K2fe;
    const ka5ikKek = ka5ik * ( 0o1 + tom6Puf * Math.cos( slaf * ( tafkaq - tafkaq0 ) ) );
    n2kQoxa.push([ ka5ikKek * Math.cos(tafkaq), ka5ikKek * Math.sin(tafkaq) ]);
  }
  const sost2 = ( n2kSaxe: [ number, number ], n2kTlakak: [ number, number ] ): [ number, number ] =>
    [ ( n2kSaxe[0o0] + n2kTlakak[0o0] ) / 0o2, ( n2kSaxe[0o1] + n2kTlakak[0o1] ) / 0o2 ];
  for ( let tom6K2feKek = -0o1; tom6K2feKek < tom6K2fe; tom6K2feKek++ ) {
    const n2kSaxe = n2kQoxa[( tom6K2feKek + tom6K2fe ) % tom6K2fe], n2kTlakak = n2kQoxa[( tom6K2feKek + 0o1 ) % tom6K2fe];
    const n2kSost2 = sost2(n2kSaxe, n2kTlakak);
    if ( tom6K2feKek < 0o0 ) qoxa.moveTo(n2kSost2[0o0], n2kSost2[0o1]);
    else qoxa.quadraticCurveTo(n2kSaxe[0o0], n2kSaxe[0o1], n2kSost2[0o0], n2kSost2[0o1]);
  }
  qoxa.closePath();
  return qoxa;
}

function k2fSlaf( puf2: number, sakPal6: number ): Path2D {
  const qoxa = new Path2D();
  qoxa.moveTo(0o0, -puf2);
  qoxa.bezierCurveTo(sakPal6, -puf2 * 0o2, sakPal6, puf2 * 0o45 / 0o100, 0o0, puf2);
  qoxa.bezierCurveTo(-sakPal6, puf2 * 0o45 / 0o100, -sakPal6, -puf2 * 0o2, 0o0, -puf2);
  qoxa.closePath();
  return qoxa;
}

function k2fSlafFkabe( puf2: number, sakPal6: number ): Path2D {
  const qoxa = new Path2D();
  qoxa.moveTo(0o0, puf2);
  qoxa.bezierCurveTo(sakPal6, puf2 * 0o30 / 0o100, sakPal6, -puf2 * 0o50 / 0o100, sakPal6 * 0o50 / 0o100, -puf2 * 0o70 / 0o100);
  qoxa.bezierCurveTo(sakPal6 * 0o30 / 0o100, -puf2 * 0o100 / 0o100, 0o0, -puf2 * 0o50 / 0o100, 0o0, -puf2 * 0o30 / 0o100);
  qoxa.bezierCurveTo(0o0, -puf2 * 0o50 / 0o100, -sakPal6 * 0o30 / 0o100, -puf2 * 0o100 / 0o100, -sakPal6 * 0o50 / 0o100, -puf2 * 0o70 / 0o100);
  qoxa.bezierCurveTo(-sakPal6, -puf2 * 0o50 / 0o100, -sakPal6, puf2 * 0o30 / 0o100, 0o0, puf2);
  qoxa.closePath();
  return qoxa;
}

// ⟪ ſɭɔƽ ꞁȷ̀ᴜ ſȷɹ 📃 ⟫

function k2fKekaf2( kuns2bana: CanvasRenderingContext2D, ka5ik: number, tafkaq: number, weh2: string, sakPal6: number ): void {
  kuns2bana.save();
  kuns2bana.strokeStyle = weh2;
  kuns2bana.lineWidth = sakPal6;
  kuns2bana.beginPath();
  kuns2bana.arc(0o0, 0o0, ka5ik, Math.PI * 0o6 / 0o4 - tafkaq, Math.PI * 0o6 / 0o4 + tafkaq);
  kuns2bana.stroke();
  kuns2bana.restore();
}

export function k2fKekkozusai( weh2Tu5ekani: number, weh2Catu5ek: number, tk2ni: number ): THREE.CanvasTexture {
  const tile = document.createElement("canvas");
  tile.width = tile.height = 0o1001;
  const kuns2bana = tile.getContext("2d")!;
  kuns2bana.translate(0o1001 / 0o2, 0o1001 / 0o2);
  kuns2bana.lineCap = "round";
  kuns2bana.lineJoin = "round";

  const ka5ik = 0o1001 / 0o2 - 0o10;
  const sakPal6 = ka5ik * 0o20 / 0o1000;
  const sakPal6M2m2 = ka5ik * 0o10 / 0o1000;
  const sakxo = kf2SakxoKlasika(tk2ni);

  // ⟪ ᶅſɔ ֭ſɭɹ 🎨 ⟫

  const t6f = ( ( ( weh2Tu5ekani >> 0o10 ) & 0xff ) * 0o5
    + ( ( weh2Tu5ekani >> 0o20 ) & 0xff ) * 0o3
    + ( weh2Tu5ekani & 0xff ) * 0o2 ) / 0o10;
  const qun2Weh2 = t6f > 0o200 ? hunanuWeh2(weh2Tu5ekani, 0o4) : tsijeWeh2(weh2Tu5ekani, 0o5);
  const tom6Weh2 = hunanuWeh2(qun2Weh2, 0o3);
  const tom6Woha = tsijeWeh2(qun2Weh2, 0o3);
  const sexiWeh2 = hunanuWeh2(qun2Weh2, 0o6);
  const sexiWoha = tsijeWeh2(sexiWeh2, 0o2);
  const slafWeh2 = tsijeWeh2(sexiWeh2, 0o4);
  const tosaWeh2 = hunanuWeh2(weh2Catu5ek, 0o1);
  const kuhal = veb6qaiRgba(weh2Catu5ek);
  const kuhalWoha = veb6qaiRgba(tsijeWeh2(weh2Catu5ek, 0o2));

  kuns2bana.fillStyle = veb6qaiRgba(qun2Weh2);
  kuns2bana.fillRect(-0o1001 / 0o2, -0o1001 / 0o2, 0o1001, 0o1001);

  const tom6Ka5ik = ka5ik * 0o63 / 0o100;
  const tom6Kof = ka5ik * 0o2 / 0o100;
  const tom6Puf = 0o2 / 0o100;
  const tom6WohaPal6 = ka5ik * 0o2 / 0o100;
  const tom6Sakxo = sakxo();
  const tom6Qoxa = tom6Sakxo < 0o1 / 0o3
    ? k2fTom6(tom6Ka5ik, tom6Puf, 0o4, 0o0)
    : tom6Sakxo < 0o2 / 0o3
      ? k2fTom6(tom6Ka5ik, tom6Puf, 0o4, Math.PI / 0o4)
      : k2fTom6(tom6Ka5ik, tom6Puf * 0o70 / 0o100, 0o10, 0o0);
  kuns2bana.fillStyle = veb6qaiRgba(tom6Weh2);
  kuns2bana.fill(tom6Qoxa);
  const tom6C2h2Pal6 = ( tom6Ka5ik - tom6Kof ) / tom6Ka5ik;
  kuns2bana.save();
  kuns2bana.scale(tom6C2h2Pal6, tom6C2h2Pal6);
  kuns2bana.fillStyle = veb6qaiRgba(qun2Weh2);
  kuns2bana.fill(tom6Qoxa);
  kuns2bana.restore();
  const tom6P6scaPal6 = ( tom6Ka5ik + tom6WohaPal6 ) / tom6Ka5ik;
  kuns2bana.save();
  kuns2bana.scale(tom6P6scaPal6, tom6P6scaPal6);
  kuns2bana.strokeStyle = veb6qaiRgba(tom6Woha);
  kuns2bana.lineWidth = sakPal6M2m2;
  kuns2bana.stroke(tom6Qoxa);
  kuns2bana.restore();

  // ⟨ ſᶘɹ ɭʃᴜ }ʃꞇ 📃 ⟩

  const tafkaqKekaf2: [ number, number, number, string ][] = [
    [ ka5ik * 0o100 / 0o100, 0o75 / 0o1000, sakPal6M2m2, kuhalWoha ],
    [ ka5ik * 0o104 / 0o100, 0o54 / 0o1000, sakPal6, kuhal ],
    [ ka5ik * 0o110 / 0o100, 0o35 / 0o1000, sakPal6M2m2, kuhalWoha ],
  ];
  for ( let k2paKek = 0o0; k2paKek < 0o4; k2paKek++ ) {
    const tafkaq1iitani = Math.PI / 0o4 + Math.PI / 0o2 * k2paKek;
    kuns2bana.save();
    kuns2bana.rotate(tafkaq1iitani + Math.PI / 0o2);
    for ( const [ ka5ikKek, tafkaq, sak, weh2 ] of tafkaqKekaf2 ) {
      k2fKekaf2(kuns2bana, ka5ikKek, Math.PI * tafkaq, weh2, sak);
    }
    kuns2bana.restore();
  }

  const slafKa5ik = ka5ik * 0o42 / 0o100;
  const slafPuf2 = ka5ik * 0o11 / 0o100;
  const slafSak = ka5ik * 0o10 / 0o100;
  const slafSakxo = sakxo();
  for ( let k2paKek = 0o0; k2paKek < 0o4; k2paKek++ ) {
    const tafkaq = Math.PI / 0o4 + Math.PI / 0o2 * k2paKek;
    kuns2bana.save();
    kuns2bana.translate(Math.cos(tafkaq) * slafKa5ik, Math.sin(tafkaq) * slafKa5ik);
    kuns2bana.rotate(tafkaq + Math.PI / 0o2);
    const qoxa = slafSakxo < 0o1 / 0o3 ? k2fSlaf(slafPuf2, slafSak)
      : slafSakxo < 0o2 / 0o3 ? k2fSlafFkabe(slafPuf2, slafSak)
      : baz2SexiK6h6(0o0, 0o0, slafSak * 0o3 / 0o4, slafPuf2);
    kuns2bana.strokeStyle = veb6qaiRgba(slafWeh2);
    kuns2bana.lineWidth = sakPal6;
    kuns2bana.stroke(qoxa);
    kuns2bana.save();
    kuns2bana.scale(0o44 / 0o100, 0o44 / 0o100);
    kuns2bana.strokeStyle = veb6qaiRgba(tom6Woha);
    kuns2bana.lineWidth = sakPal6M2m2;
    kuns2bana.stroke(qoxa);
    kuns2bana.restore();
    kuns2bana.restore();
  }

  // ⟨ ſɭɔƽ ꞁȷ̀ᴜ ſȷɹ 📃 ⟩

  const kekaf2Woha: [ number, number, number, number ][] = [
    [ ka5ik * 0o44 / 0o100, 0o5 / 0o100, sakPal6M2m2, tom6Woha ],
    [ ka5ik * 0o37 / 0o100, 0o10 / 0o100, sakPal6, tosaWeh2 ],
    [ ka5ik * 0o30 / 0o100, 0o7 / 0o100, sakPal6M2m2, tom6Woha ],
    [ ka5ik * 0o26 / 0o100, 0o5 / 0o100, sakPal6M2m2, tom6Woha ],
  ];
  for ( let k2paKek = 0o0; k2paKek < 0o4; k2paKek++ ) {
    kuns2bana.save();
    kuns2bana.rotate(Math.PI / 0o2 * k2paKek + Math.PI / 0o2);
    for ( const [ ka5ikKek, tafkaq, sak, weh2 ] of kekaf2Woha ) {
      k2fKekaf2(kuns2bana, ka5ikKek, Math.PI * tafkaq, veb6qaiRgba(weh2), sak);
    }
    kuns2bana.restore();
  }

  // ⟨ }ʃɹƽ 📃 ⟩

  const n2kKa5ik = ka5ik * 0o51 / 0o100;
  const n2kPal6 = ka5ik * 0o2 / 0o100;
  for ( let k2paKek = 0o0; k2paKek < 0o4; k2paKek++ ) {
    const tafkaq = Math.PI / 0o10 + Math.PI / 0o2 * k2paKek;
    kuns2bana.fillStyle = veb6qaiRgba(tosaWeh2);
    kuns2bana.beginPath();
    kuns2bana.arc(Math.cos(tafkaq) * n2kKa5ik, Math.sin(tafkaq) * n2kKa5ik, n2kPal6, 0o0, Math.PI * 0o2);
    kuns2bana.fill();
  }

  const sexiSakxo = sakxo();
  const sexiQoxa = sexiSakxo < 0o1 / 0o3
    ? k2fTom6(ka5ik * 0o14 / 0o100, 0o55 / 0o100, 0o4, 0o0)
    : sexiSakxo < 0o2 / 0o3
      ? k2fTom6(ka5ik * 0o14 / 0o100, 0o55 / 0o100, 0o4, Math.PI / 0o4)
      : k2fTom6(ka5ik * 0o12 / 0o100, 0o1 / 0o4, 0o10, 0o0);
  kuns2bana.fillStyle = veb6qaiRgba(sexiWeh2);
  kuns2bana.fill(sexiQoxa);
  kuns2bana.save();
  kuns2bana.scale(0o56 / 0o100, 0o56 / 0o100);
  kuns2bana.fillStyle = veb6qaiRgba(sexiWoha);
  kuns2bana.fill(sexiQoxa);
  kuns2bana.restore();
  kuns2bana.save();
  kuns2bana.scale(0o34 / 0o100, 0o34 / 0o100);
  kuns2bana.fillStyle = veb6qaiRgba(tom6Woha);
  kuns2bana.fill(sexiQoxa);
  kuns2bana.restore();

  const qoxaKekkozusai = new THREE.CanvasTexture(tile);
  qoxaKekkozusai.colorSpace = THREE.SRGBColorSpace;
  qoxaKekkozusai.anisotropy = 0o4;
  qoxaKekkozusai.wrapS = qoxaKekkozusai.wrapT = THREE.RepeatWrapping;
  return qoxaKekkozusai;
}
