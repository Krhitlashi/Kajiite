// ≺⧼ ɭʃɘɹ ſɭᴜ ʌ j͑ʃ'ɔᴜ̩ ſןɜ j͑ʃᴜꞇ 📃 ⧽≻

import type { Tp2kaPudal } from "./tp2ka-kefo.js";
import { Tp2kaVepaqCagaqi, TP2KAB6QAI, TP2KAPAL6, kf2JufuB6qai } from "./tp2ka-kefo.js";
import { qoxa } from "./vehposu-qoxa.js";

export function vepaqVehposu(): Tp2kaPudal {
  const sost2L6da = 0o3444;
  const kefo = new Tp2kaVepaqCagaqi(qoxa, { vula: "kanto", sost2L6da });
  kefo.kf2QoxaKek("soq", kf2JufuB6qai(0o75/0o100), 0o34);

  const soqSost2 = ( kanto: number ): number => {
    const tahaqKanto = kanto / TP2KAPAL6 + ( qoxa.kadro[0o0] + qoxa.kadro[0o2] ) / 0o2;
    const { kozunu, koto } = kefo.kekLimigoj("soq", tahaqKanto);
    return ( sost2L6da - ( kozunu + koto ) / 0o2 ) * TP2KAPAL6;
  };

  return kefo.kf2Pudal("tp2ka vehposu", ( havem2, stih2 ) => {
    const soqK2fe = kefo.soqK2fe(havem2.x);
    const sost2 = soqSost2(havem2.x);
    const tix = 0o1 + 0o11/0o100 * Math.sin(soqK2fe * TP2KAB6QAI * 0o3 - stih2 * 0o3);
    havem2.z *= tix;
    havem2.y = sost2 + ( havem2.y - sost2 ) * tix
      + 0o13/0o100 * ( Math.sin(havem2.x + stih2 * ( 0o2 + 0o4/0o10 )) - Math.sin(havem2.x));
    havem2.z += 0o22/0o100 * Math.sin(soqK2fe * TP2KAB6QAI * ( 0o1 + 0o4/0o10 ) - stih2 * ( 0o1 + 0o55/0o100 ));
  });
}
