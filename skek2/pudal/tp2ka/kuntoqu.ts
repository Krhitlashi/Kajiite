// ≺⧼ ɭʃɘɹ ſɭᴜ v ſɭwc̗ ɭʃɜȝ ꞁȷ̀ᴜꞇ 📃 ⧽≻

import type { Tp2kaJufuKek, Tp2kaPudal } from "./tp2ka-kefo.js";
import { Tp2kaVepaqCagaqi, TP2KAB6QAI, kf2JufuB6qai } from "./tp2ka-kefo.js";
import { baz2Tona } from "../../../kanta/k2fe/fkabe.js";
import { qoxa } from "./kuntoqu-qoxa.js";

export function vepaqKuntoqu(): Tp2kaPudal {
  const kefo = new Tp2kaVepaqCagaqi(qoxa, { vula: "kanto", sost2L6da: 0o245 });
  const kefoJufu = kf2JufuB6qai(0o63/0o100);
  const soqJufu: Tp2kaJufuKek = ( kanto, l6da, ka5ik ) => kefoJufu(kanto, l6da, ka5ik)
    * ( 0o1/0o10 + 0o7/0o10 * baz2Tona(0o600, 0o770, kanto) );
  kefo.kf2QoxaKek("soq", soqJufu);
  kefo.kf2FkabeKek("nar2sa", kf2JufuB6qai(0o3/0o10, 0o6));
  kefo.kf2QoxaKek("tusKoto", kf2JufuB6qai(0o72/0o100), 0o16);
  kefo.kf2QoxaKek("tusKozunu", kf2JufuB6qai(0o72/0o100), 0o16);
  const [ wopoT2banu, kantoT2banu ] = qoxa.t2banuOxemani;
  kefo.vepaqWopoT2banu(wopoT2banu, "soq");
  kefo.vepaqKantoT2banu(kantoT2banu, "soq", soqJufu);

  const tusSost2 = kefo.kantoDeTahaq(0o1575);
  return kefo.kf2Pudal("tp2ka kuntoqu", ( havem2, stih2, kek ) => {
    if ( kek === "tusKoto" || kek === "tusKozunu" ) {
      const tusS2sabo = Math.pow(Math.max(0o0, Math.sin(( stih2 * TP2KAB6QAI ) / ( 0o74/0o10 ))), 0o10);
      const tusTafkaq = ( kek === "tusKoto" ? 0o1 : -0o1 )
        * ( 0o1/0o100 + 0o1/0o10 * tusS2sabo )
        * baz2Tona(tusSost2, tusSost2 + 0o24/0o100, havem2.x);
      const kantoDiferenco = havem2.x - tusSost2;
      const l6daDiferenco = havem2.y;
      havem2.x = tusSost2 + kantoDiferenco * Math.cos(tusTafkaq) - l6daDiferenco * Math.sin(tusTafkaq);
      havem2.y = kantoDiferenco * Math.sin(tusTafkaq) + l6daDiferenco * Math.cos(tusTafkaq);
    }
    const soqK2fe = kefo.soqK2fe(havem2.x);
    havem2.z += ( 0o4/0o100 + 0o42/0o100 * soqK2fe * soqK2fe ) * Math.sin(soqK2fe * 0o6 - stih2 * 0o263/0o100);
  });
}
