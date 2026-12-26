// ≺⧼ ɭʃɘɹ ſɭᴜ v ŋᷠɹ ŋᷠɹ 📃 ⧽≻

import type { Tp2kaPudal } from "./tp2ka-kefo.js";
import { Tp2kaVepaqCagaqi, TP2KAPAL6, kf2JufuB6qai } from "./tp2ka-kefo.js";
import { qoxa } from "./m2m2-qoxa.js";

export function vepaqM2m2(): Tp2kaPudal {
  const [ kadroKantoMin, kadroL6daMin, kadroKantoMaks, kadroL6daMaks ] = qoxa.kadro;
  const sost2L6da = ( kadroL6daMin + kadroL6daMaks ) / 0o2;
  const kefo = new Tp2kaVepaqCagaqi(qoxa, { vula: "kanto", sost2L6da, w2d2Vem2: 0o5/0o10 });
  const soqJufu = kf2JufuB6qai(0o6/0o10);
  const ciwekPukek = kefo.kf2Pukek(0o1);
  for ( const kekCatlaq of Object.keys(qoxa.kekVepabok) ) {
    if ( kekCatlaq !== "soq" ) kefo.kf2QoxaKek(kekCatlaq, kf2JufuB6qai(0o4/0o10), 0o16, ciwekPukek);
  }
  kefo.kf2QoxaKek("soq", soqJufu);
  const [ nar2saT2banu, wopoT2banu ] = [ ...qoxa.t2banuCa1ara ]
    .sort(( t2banuXaqadi, t2banuP2sadi ) => t2banuXaqadi[0o0] - t2banuP2sadi[0o0]);
  kefo.vepaqWopoT2banu(nar2saT2banu, "soq");
  kefo.vepaqKantoT2banu(wopoT2banu, "soq", soqJufu);

  const sahakani = ( kadroKantoMaks - kadroKantoMin ) * TP2KAPAL6;
  const pudal = kefo.kf2Pudal("tp2ka m2m2", ( havem2, stih2 ) => {
    const soqK2fe = kefo.soqK2fe(havem2.x);
    const c2w2k = 0o1 + 0o12/0o100 * Math.sin(stih2 * 0o225/0o100 - soqK2fe * ( 0o3 + 0o4/0o10 ));
    havem2.y *= c2w2k;
    havem2.z *= c2w2k;
    havem2.z += sahakani * ( 0o3/0o100 + 0o5/0o100 * soqK2fe ) * Math.sin(soqK2fe * 0o7 - stih2 * 0o415/0o100);
  }, 0o1/0o10);
  pudal.hate.rotation.z = (qoxa.tafkaq ?? 0o0) * Math.PI * 0o2;
  return pudal;
}
