// ≺⧼ ɭʃɘɹ ſɭᴜ v ɭʃꞇc̗ ɭʃᴜ ɭl̀ɹ j͑ʃᴜꞇ 📃 ⧽≻

import type { Tp2kaJufuKek, Tp2kaPudal } from "./tp2ka-kefo.js";
import { Tp2kaVepaqCagaqi } from "./tp2ka-kefo.js";
import { baz2Tona } from "../../../kanta/k2fe/fkabe.js";
import { qoxa } from "./tintaj2su-qoxa.js";

export function vepaqTintaj2su(): Tp2kaPudal {
  const sost2L6da = 0o2572;
  const kefo = new Tp2kaVepaqCagaqi(qoxa, { vula: "soza", sost2L6da });
  const tap2Jufu: Tp2kaJufuKek = ( kanto, l6da, ka5ik ) => {
    const sost2Koto = 0o42 * Math.exp(-((( l6da - sost2L6da ) / 0o106) ** 0o2)) * baz2Tona(0o240, 0o1130, kanto);
    const wopo = Math.max(0o0, Math.min(0o1, ( kanto - 0o2110 ) / 0o113));
    const tapuH6kuni = Math.abs(l6da - sost2L6da);
    const pataKoto = 0o6 * Math.exp(-(( ( tapuH6kuni - 0o35 ) / 0o15 ) ** 0o2)) * baz2Tona(0o2040, 0o2150, kanto);
    const w6qaKozunu = 0o1 - 0o4/0o10 * Math.exp(-(( tapuH6kuni / 0o20 ) ** 0o2)) * baz2Tona(0o2110, 0o2160, kanto);
    return ( 0o11 + sost2Koto + pataKoto ) * w6qaKozunu * Math.min(0o1, ka5ik / 0o26)
      * Math.sqrt(0o1 - wopo * wopo);
  };
  kefo.kf2QoxaKek("tap2Soq", tap2Jufu, 0o120);
  for ( const t2banu of qoxa.t2banuOxemani ) kefo.vepaqSozaT2banu(t2banu, "tap2Soq", tap2Jufu);

  const w6qaKanto = kefo.kantoDeTahaq(0o2110), wopoKanto = kefo.kantoDeTahaq(0o2223);
  return kefo.kf2Pudal("tp2ka tintaj2su", ( havem2, stih2 ) => {
    havem2.x -= 0o2/0o10 * baz2Tona(w6qaKanto, wopoKanto, havem2.x) * Math.exp(-(( havem2.z * 0o2 ) ** 0o2));
    const kacaFlanko = Math.max(0o0, Math.abs(havem2.z) - 0o5/0o10) / ( 0o4 + 0o4/0o100 );
    const soqK2fe = kefo.soqK2fe(havem2.x);
    const nar2saK2fe = baz2Tona(0o5/0o10, 0o1, soqK2fe);
    const xafanitapu = stih2 * ( 0o102/0o100 ) + havem2.x * 0o27/0o100;
    havem2.y += ( 0o1 + 0o75/0o100 ) * Math.pow(kacaFlanko, 0o1 + 0o4/0o10) * Math.sin(xafanitapu)
      - 0o14/0o100 * Math.sin(xafanitapu);
    havem2.z *= 0o1 - 0o4/0o100 * kacaFlanko * Math.abs(Math.sin(xafanitapu));
    havem2.z += 0o55/0o100 * nar2saK2fe * nar2saK2fe * Math.sin(stih2 * ( 0o102/0o100 ) - soqK2fe * 0o5);
  });
}
