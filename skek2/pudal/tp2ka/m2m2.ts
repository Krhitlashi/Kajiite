// ≺⧼ ɭʃɘɹ ſɭᴜ v ŋᷠɹ ŋᷠɹ 📃 ⧽≻

import * as THREE from "three";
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
  const [ nar2saT2banu, wopoT2banu ] = [ ...qoxa.t2banuOxemani ]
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

// ⟨ ɭʃɜ ŋᷠэ }ʃꞇ ʌ ŋᷠɹ ŋᷠɹ 📃 ⟩
export function vepaqM2m2Tom6ni( sakxo: () => number ): Tp2kaPudal {
  const vesefestafVem2 = sakxo() < 0o3/0o10 ? 0o1 : 0o2;
  const vem2 = 0o5 + Math.floor(sakxo() * 0o6);
  const h6kuni = 0o11/0o10, tapuH6kuni = 0o14/0o100, tlak2Seheni = 0o63/0o100;
  const hapudal = [ 0o0, 0o1, 0o2 ].map(() => vepaqM2m2());
  const hate = new THREE.Group();
  hate.name = "tp2ka m2m2 tom6ni";
  const hakek = Array.from({ length: vem2 * vesefestafVem2 }, ( _, kekK2fe ) => {
    const tapu = vesefestafVem2 === 0o1 ? 0o0 : ( kekK2fe % 0o2 ) * 0o2 - 0o1;
    const kanto = ( kekK2fe / vesefestafVem2 - ( vem2 - 0o1 ) / 0o2 ) * h6kuni;
    const kek = new THREE.Group();
    const soq = hapudal[kekK2fe % hapudal.length].hate.clone();
    soq.rotation.set(tapu * 0o30/0o100, 0o0, 0o33/0o100, "YXZ");
    kek.add(soq);
    hate.add(kek);
    return { kek, kanto, tapu };
  });
  const tlak2 = ( stih2: number ): void => {
    hapudal.forEach(( pudal, pudalK2fe ) => pudal.tlak2(stih2 - pudalK2fe * 0o2));
    for ( const { kek, kanto, tapu } of hakek ) {
      const tafkaq = kanto * 0o32/0o100 + stih2 * tlak2Seheni;
      kek.position.set(kanto, 0o14/0o100 * Math.sin(tafkaq * 0o14/0o10),
        0o44/0o100 * Math.sin(tafkaq) + tapu * tapuH6kuni);
      kek.rotation.y = -Math.atan(0o44/0o100 * 0o32/0o100 * Math.cos(tafkaq)) - tapu * 0o10/0o100;
    }
  };
  tlak2(0o0);
  return { hate, tlak2, sahakani: vem2 * h6kuni + 0o1 };
}
