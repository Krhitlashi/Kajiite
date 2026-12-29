// ≺⧼ ɭʃᴜ̩ᴜ j͐ʃȝᴜ ʌ j͑ʃɹ ſɭᴜ ɽ͑ʃ'ᴜ }ʃw 🏃 ⧽≻

import { HATAHALAQAZ, HUNAQKTOP2KE1E, HUNAQKTOP2B6KA, HUNAQKTOP2L6DA, HUNAQNASCEL6DA, HUNAQPAT6SEFINI, HUNAQSACA, HUNAQWOPOKE1E, TAHALAQAZHUNAQCA3AQ, TAHALAQAZHUNAQKOTO,
  vefalTahalaqazKozonu } from "../../skek2/pudal/hamaz/tahalaqaz-hunaq.js";
import { skakef } from "../gawe/baskakefani.js";
import { kf2HunaqSak, kf2Vet6lima } from "./hunaq-sak.js";
import { kf2Ksakap2sa, kf2Ksakat2xa, kf2Vico } from "./mak2zaf.js";
import { kf2KsakaSak, kf2Thala } from "./thala.js";

export interface TahalaqazHunaqHakama {
  vefal(): readonly number[];
  kata( hunaq: readonly number[] ): void;
  vetlaqi( ksaka: string ): void;
  kix: ( hahunaq: readonly ( readonly number[] )[] ) => HTMLCanvasElement[];
}

const KTOP2HUNAQ = [ HUNAQSACA, HUNAQKTOP2KE1E, HUNAQKTOP2B6KA, HUNAQKTOP2L6DA, HUNAQWOPOKE1E ], NASCEHUNAQ = [ HUNAQNASCEL6DA, HUNAQPAT6SEFINI ];
const HAHUNAQQAROXEMA: { ksaka: string; hunaqP2sa: ( kek: number ) => boolean }[] = [
  { ksaka: "soqHunaqSoq", hunaqP2sa: kek => KTOP2HUNAQ.includes(kek) },
  { ksaka: "soqHunaqKnece", hunaqP2sa: kek => !KTOP2HUNAQ.includes(kek) && !NASCEHUNAQ.includes(kek) },
  { ksaka: "soqHunaqNasce", hunaqP2sa: kek => NASCEHUNAQ.includes(kek) },
];

export function kf2TahalaqazHunaqCa1ara( k2fe: number, hakama: TahalaqazHunaqHakama ): HTMLElement[] {
  const { hunaqCa1ara, hasozu } = HATAHALAQAZ[k2fe], vico = kf2Vico(), hakix = hakama.kix(hasozu.map(sozu => sozu.ca1ara));
  const kaqamaCa1ara = ( ca1ara: readonly number[] ): boolean => ca1ara.join() === hakama.vefal().join();
  // ⟨ ֭ſɭᴜ ı],ɔ 📃 ⟩
  const hathala = hasozu.map(( { ksaka, ca1ara }, kek ) => kf2Thala(kf2KsakaSak(skakef(ksaka)), [ hakix[kek] ], () => {
    hakama.kata(ca1ara);
    hakama.vetlaqi(ksaka);
  }, kaqamaCa1ara(ca1ara)));
  vico.append(...hathala);
  const k2reiHathala = (): void => hathala.forEach(( thala, kek ) => {
    const sukf2qita = kaqamaCa1ara(hasozu[kek].ca1ara);
    thala.classList.toggle("sukf2qu_thala", sukf2qita);
    thala.setAttribute("aria-pressed", String(sukf2qita));
  });
  // ⟨ j͑ʃɹ ſɭᴜ ɽ͑ʃ'ᴜ }ʃw ʌ j͑ʃᴜƽ 📃 ⟩
  const kf2Sak = ( kek: number ): HTMLElement => kf2HunaqSak(TAHALAQAZHUNAQCA3AQ[kek], vefalTahalaqazKozonu(kek), TAHALAQAZHUNAQKOTO, hakama.vefal()[kek], vem2 => {
    const hunaq = [ ...hakama.vefal() ];
    hunaq[kek] = vem2;
    hakama.kata(hunaq);
    k2reiHathala();
  }, () => hakama.vetlaqi(""));
  return [ kf2Ksakap2sa("tahalaqazSozu"), vico,
    ...HAHUNAQQAROXEMA.flatMap(( { ksaka, hunaqP2sa } ) => {
      const hahunaq = [ ...hunaqCa1ara ].filter(hunaqP2sa);
      return hahunaq.length > 0o0 ? [ kf2Ksakat2xa(ksaka), ...hahunaq.map(kf2Sak) ] : [];
    }),
    kf2Vet6lima("tahalaqazHunaqTosax", () => {
      hakama.kata(hasozu[0o0].ca1ara);
      hakama.vetlaqi("tahalaqazHunaqTosax");
    }) ];
}
