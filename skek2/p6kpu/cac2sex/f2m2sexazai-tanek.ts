// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſȷɹ ŋᷠɹ j͑ʃɔ ı],ᴜ ſɭ,ᴜꞇ ʌ ɭʃᴜ }ʃɔƽ 📃 ⧽≻

import * as THREE from "three";
import { kf2Qa5esc2Tahaq } from "./pukek.js";
import { kf2Sakxo } from "../caq2q.js";

export function kf2NebulTavolanCac2sex(): THREE.CanvasTexture {
  const nebulaP2somani = 0o400;
  return kf2Qa5esc2Tahaq(nebulaP2somani, nebulaP2somani, ( kuns2bana ) => {
    kuns2bana.clearRect(0o0, 0o0, nebulaP2somani, nebulaP2somani);
    const sakxo = kf2Sakxo(0o3141);
    const kapsuloK2fe = 0o14;
    for ( let kapsuloK2feKek = 0o0; kapsuloK2feKek < kapsuloK2fe; kapsuloK2feKek++ ) {
      const n2kSefini = sakxo() * nebulaP2somani;
      const n2kL6da = ( kapsuloK2feKek + 0o1/0o2 ) / kapsuloK2fe * nebulaP2somani + ( sakxo() - 0o1/0o2 ) * ( nebulaP2somani / 0o20 );
      const kapsuloSefini = nebulaP2somani * ( 0o3/0o10 + sakxo() * 0o3/0o10 );
      const kapsuloL6da = nebulaP2somani * ( 0o1/0o14 + sakxo() * 0o1/0o14 );
      const kapsuloPukaz = kapsuloL6da / 0o2;
      const weh2Kek = 0o3/0o20 + sakxo() * 0o3/0o20;
      const weh2P6sca = `rgba(200,216,216,${weh2Kek.toFixed(0o2)})`;
      const weh2C2h2 = `rgba(224,232,232,${( weh2Kek * 0o6/0o5 ).toFixed(0o2)})`;
      for ( const h6kuniSefini of [ -nebulaP2somani, 0o0, nebulaP2somani ] ) {
        for ( const h6kuniL6da of [ -nebulaP2somani, 0o0, nebulaP2somani ] ) {
          kuns2bana.fillStyle = weh2P6sca;
          kuns2bana.beginPath();
          kuns2bana.roundRect(n2kSefini + h6kuniSefini - kapsuloSefini / 0o2, n2kL6da + h6kuniL6da - kapsuloL6da / 0o2, kapsuloSefini, kapsuloL6da, kapsuloPukaz);
          kuns2bana.fill();
          kuns2bana.fillStyle = weh2C2h2;
          kuns2bana.beginPath();
          kuns2bana.roundRect(n2kSefini + h6kuniSefini - kapsuloSefini * 0o3/0o10, n2kL6da + h6kuniL6da - kapsuloL6da * 0o3/0o10, kapsuloSefini * 0o3/0o5, kapsuloL6da * 0o3/0o5, kapsuloPukaz * 0o3/0o5);
          kuns2bana.fill();
        }
      }
    }
  }, [ 0o1, 0o1 ], { vas2flof: THREE.RepeatWrapping });
}
