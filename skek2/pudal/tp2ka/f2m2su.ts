// ≺⧼ ɭʃɘɹ ſɭᴜ v ſȷɹ ŋᷠɹ j͑ʃᴜꞇ 📃 ⧽≻

import type { Tp2kaPudal } from "./tp2ka-kefo.js";
import { Tp2kaVepaqCagaqi, kf2JufuB6qai } from "./tp2ka-kefo.js";
import { baz2Tona } from "../../../kanta/k2fe/fkabe.js";
import { qoxa } from "./f2m2su-qoxa.js";

export function vepaqF2m2su(): Tp2kaPudal {
  const kefo = new Tp2kaVepaqCagaqi(qoxa, { vula: "soza", sost2L6da: 0o716 });
  const soqJufu = kf2JufuB6qai(0o6/0o10, 0o56);
  kefo.kf2QoxaKek("soq", soqJufu, 0o40);
  for ( const kekCatlaq of Object.keys(qoxa.kekVepabok) ) {
    if ( kekCatlaq !== "soq" ) kefo.kf2QoxaKek(kekCatlaq, kf2JufuB6qai(0o46/0o100, 0o12), 0o24);
  }
  for ( const t2banu of qoxa.t2banuCa1ara ) kefo.vepaqSozaT2banu(t2banu, "soq", soqJufu);

  return kefo.kf2Pudal("tp2ka f2m2su", ( havem2, stih2 ) => {
    const soqK2fe = kefo.soqK2fe(havem2.x);
    const kacaFlanko = Math.max(0o0, Math.abs(havem2.z) - 0o43/0o100);
    const wopoK2fe = baz2Tona(0o0, 0o1 + 0o7/0o10, havem2.x);
    const kacaTlak2 = Math.sin(stih2 * ( 0o2 + 0o32/0o100 )
      - ( 0o1 - wopoK2fe ) * ( 0o2 + 0o15/0o100 ) - kacaFlanko * 0o45/0o100);
    havem2.y += 0o55/0o100 * soqK2fe * soqK2fe * Math.sin(soqK2fe * 0o5 - stih2 * ( 0o3 + 0o46/0o100 ))
      + 0o24/0o100 * kacaFlanko * kacaTlak2;
  });
}
