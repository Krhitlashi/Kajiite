// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ŋᷠᴜ ֭ſɭᴜ 📃 ⧽≻

import * as THREE from "three";
import { kf2Qa5esc2Tahaq } from "./pukek.js";

function k2fKapsulo(
  kuns2bana: CanvasRenderingContext2D,
  n2kSefini: number, n2kL6da: number, kapsuloSefini: number, kapsuloL6da: number, weh2: string
): void {
  const kapsuloPukaz = Math.min(kapsuloSefini, kapsuloL6da) / 0o2;
  kuns2bana.fillStyle = weh2;
  kuns2bana.beginPath();
  kuns2bana.roundRect(n2kSefini - kapsuloSefini / 0o2, n2kL6da - kapsuloL6da / 0o2, kapsuloSefini, kapsuloL6da, kapsuloPukaz);
  kuns2bana.fill();
}

export function kf2NebulanCac2sex(): THREE.CanvasTexture {
  const mahaP2somani = 0o200;
  return kf2Qa5esc2Tahaq(mahaP2somani, mahaP2somani, ( kuns2bana ) => {
    kuns2bana.clearRect(0o0, 0o0, mahaP2somani, mahaP2somani);
    const sost2Sefini = mahaP2somani / 0o2, sost2L6da = mahaP2somani / 0o2;
    const kapsuloCsara: [ number, number, number, number, string ][] = [
      [ sost2Sefini, sost2L6da + mahaP2somani * 0o6/0o100, mahaP2somani * 0o70/0o100, mahaP2somani * 0o26/0o100, "rgba(224,232,232,0.22)" ],
      [ sost2Sefini - mahaP2somani * 0o6/0o100, sost2L6da - mahaP2somani * 0o4/0o100, mahaP2somani * 0o56/0o100, mahaP2somani * 0o24/0o100, "rgba(224,232,232,0.26)" ],
      [ sost2Sefini + mahaP2somani * 0o4/0o100, sost2L6da + mahaP2somani * 0o2/0o100, mahaP2somani * 0o54/0o100, mahaP2somani * 0o20/0o100, "rgba(240,240,232,0.34)" ],
      [ sost2Sefini, sost2L6da - mahaP2somani * 0o3/0o100, mahaP2somani * 0o44/0o100, mahaP2somani * 0o16/0o100, "rgba(240,240,232,0.38)" ],
      [ sost2Sefini - mahaP2somani * 0o2/0o100, sost2L6da - mahaP2somani * 0o2/0o100, mahaP2somani * 0o30/0o100, mahaP2somani * 0o10/0o100, "rgba(248,248,240,0.48)" ],
    ];
    for ( const [ n2kSefini, n2kL6da, kapsuloSefini, kapsuloL6da, weh2 ] of kapsuloCsara ) {
      k2fKapsulo(kuns2bana, n2kSefini, n2kL6da, kapsuloSefini, kapsuloL6da, weh2);
    }
  }, [ 0o1, 0o1 ], { vas2flof: THREE.ClampToEdgeWrapping });
}
