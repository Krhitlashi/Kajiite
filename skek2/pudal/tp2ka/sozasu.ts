// ≺⧼ ɭʃɘɹ ſɭᴜ v j͑ʃɜ ſɭ,ᴜ j͑ʃᴜꞇ 📃 ⧽≻

import type { Tp2kaJufuKek, Tp2kaPudal } from "./tp2ka-kefo.js";
import { Tp2kaVepaqCagaqi, kf2JufuB6qai } from "./tp2ka-kefo.js";
import { baz2Tona } from "../../../kanta/k2fe/fkabe.js";
import { qoxa } from "./sozasu-qoxa.js";

export function vepaqSozasu(): Tp2kaPudal {
  const kefo = new Tp2kaVepaqCagaqi(qoxa, { vula: "kanto", sost2L6da: 0o1556, ctamasai: true });
  const kefoJufu = kf2JufuB6qai(0o56/0o100, 0o60);
  const soqJufu: Tp2kaJufuKek = ( kanto, l6da, ka5ik ) => kefoJufu(kanto, l6da, ka5ik)
    * ( 0o1 - 0o5/0o10 * baz2Tona(0o1770, 0o2150, kanto) );
  const kacaJufu = kf2JufuB6qai(0o4/0o10, 0o11);
  kefo.kf2QoxaKek("soq", soqJufu, 0o40);
  kefo.kf2FkabeKek("nar2sa", kf2JufuB6qai(0o3/0o10, 0o11));
  kefo.kf2FkabeKek("nar2saKozunu", kacaJufu, 0o20);
  kefo.kf2QoxaKek("kacaWopoKoto", kacaJufu, 0o24);
  kefo.vepaqParoKaca("kacaWopoKozunu", "soq", soqJufu, kacaJufu, 0o7/0o10);
  const [ wopoT2banu, kantoT2banu ] = qoxa.t2banuOxemani;
  kefo.vepaqWopoT2banu(wopoT2banu, "soq");
  kefo.vepaqKantoT2banu(kantoT2banu, "soq", soqJufu);

  return kefo.kf2Pudal("tp2ka sozasu", ( havem2, stih2, kek ) => {
    const soqK2fe = kefo.soqK2fe(havem2.x);
    const kacaFlanko = Math.max(0o0, Math.abs(havem2.y) - 0o55/0o100);
    if ( kek.startsWith("kacaWopoKozunu:") ) {
      const flanko = kek.endsWith(":ptamasai") ? 0o1 : -0o1;
      const kacaTlak2 = Math.sin(stih2 * ( 0o15/0o10 ) - havem2.x);
      havem2.z += flanko * 0o24/0o100 * kacaFlanko * kacaTlak2;
      havem2.y += 0o1/0o10 * kacaFlanko * kacaTlak2;
    } else {
      havem2.z += 0o12/0o100 * kacaFlanko
        * Math.sin(stih2 * ( 0o244/0o100 ) + havem2.x * ( 0o1 + 0o46/0o100 ));
    }
    havem2.z += ( 0o5/0o100 + 0o74/0o100 * soqK2fe * soqK2fe )
      * Math.sin(soqK2fe * 0o5 - stih2 * ( 0o176/0o100 ));
  });
}
