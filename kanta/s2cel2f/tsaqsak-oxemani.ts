// ≺⧼ ſᶘᴜȝ ʌ j͑ʃᴜƽ 🧵 ⧽≻

import { HATSAQKSAKA, HATSAQSAKHUNAQ, TSAQSAKKOTO, TSAQSAKSAK, TSAQKS2BU, TSAQWEH2KOTO, TSAQWEH2KOZUNU, TSAQWEH2RAQA, catsaraTsaqKsaka, kaltokTsaqSak, tsaqSakPeqe, vefalTsaqKsaka } from "../../skek2/pudal/hamaz/1aqsak.js";
import type { TsaqKsaka, TsaqSak } from "../../skek2/pudal/hamaz/1aqsak.js";
import { HATSAQSAKWEH2 } from "../../skek2/hasoqte/hasoqte.js";
import { skakef } from "../gawe/baskakefani.js";
import { kf2Ksakap2sa, kf2Ksakat2xa, kf2Lac2Sak, kf2Vico } from "./mak2zaf.js";
import { kf2Thala, kf2KsakaSak } from "./thala.js";
import { kf2HunaqSak, kf2Vet6lima, kf2Weh2Kfe, kf2Weh2Vop2 } from "./hunaq-sak.js";

export type TsaqSakTlak2 = "kata" | "vetlaqi" | "vetem2i";

export interface TsaqSakS2k61o {
  hasak: readonly TsaqSak[];
  kek: number;
  peqe: boolean;
  tsaqWeh2: number;
}

export interface TsaqSakHakama {
  sukf2qi( kek: number ): void;
  catsara( hasak: number[][], kek: number, tlak2: TsaqSakTlak2 ): void;
  peqe( peqe: boolean ): void;
  kix2( sak: TsaqSak, weh2: number ): HTMLElement;
}

const kf2Hasak = ( hasak: readonly TsaqSak[] ): number[][] => hasak.map(sak => [ ...sak ]);

// ⟨ j͑ʃᴜƽ ʌ ſןɔ ſ͕ɭɔ }ʃꞇ 📃 ⟩
function vefalPeqeKek( { hasak, kek, peqe }: TsaqSakS2k61o ): number {
  const peqeCa3aq = tsaqSakPeqe(hasak[kek]).join();
  return peqe ? hasak.findIndex(( hafe, hafeKek ) => hafeKek !== kek && hafe.join() === peqeCa3aq) : -0o1;
}

export function catsaraTsaqSakKek( s2k61o: TsaqSakS2k61o, sak: readonly number[] ): number[][] {
  const { hasak, kek } = s2k61o, hakoto = kf2Hasak(hasak), peqeKek = vefalPeqeKek(s2k61o);
  hakoto[kek] = [ ...sak ];
  if ( peqeKek >= 0o0 ) hakoto[peqeKek] = tsaqSakPeqe(sak);
  return hakoto;
}

// ⟪ ſᶘᴜȝ ʌ ſ͔ɭꞇ ֭ſɭɹ 📃 ⟫

let tikWeh2Raqa = 0o0;
const KS2BUSAXE = 0o1, KS2BUSAHAKANI = 0o6;

const HAGIH2: { ksaka: string; gih2: Record<string, number> }[] = [
  { ksaka: "tsaqSefak", gih2: { tsaqGih2: 0o0 } },
  { ksaka: "tsaqB6ka", gih2: { tsaqGih2: 0o3, tsaqGih2Pal6: 0o20, tsaqGih2Kozunu: 0o2 } },
  { ksaka: "tsaqGih2", gih2: { tsaqGih2: 0o10, tsaqGih2Pal6: 0o6, tsaqGih2Kozunu: 0o0 } },
  { ksaka: "tsaqKox2q", gih2: { tsaqGih2: 0o6, tsaqGih2Pal6: 0o12, tsaqGih2Kozunu: 0o4 } },
];

const catsaraGih2 = ( sak: TsaqSak, gih2: Record<string, number> ): number[] => sak.map(( vem2, kek ) => gih2[HATSAQSAKHUNAQ[kek]?.ca3aq] ?? vem2);

interface TsaqQaroxema {
  ksaka: string;
  hunaqOxemani: string[];
}
const TSAQSAKQAROXEMA: TsaqQaroxema[] = [
  { ksaka: "tsaqRaqa", hunaqOxemani: [ "tsaqSefi", "tsaqKozunu", "tsaqHaga", "tsaqFlak" ] },
  { ksaka: "tsaqQoxa", hunaqOxemani: [ "tsaqSefini", "tsaqSahakani", "tsaqPukaz", "tsaqNaxo", "tsaqKek", "tsaqTaf" ] },
  { ksaka: "tsaqGih2", hunaqOxemani: [ "tsaqGih2", "tsaqGih2Pal6", "tsaqGih2Kozunu" ] },
];
const kf2F2fQaroxema = ( ...hunaqOxemani: string[] ): TsaqQaroxema[] => [
  { ksaka: "tsaqRaqa", hunaqOxemani: [ "tsaqSefi", "tsaqKozunu", "tsaqHaga" ] },
  { ksaka: "tsaqQoxa", hunaqOxemani: [ "tsaqF2f", ...hunaqOxemani, "tsaqSefini", "tsaqSahakani", "tsaqPukaz", "tsaqTaf" ] },
];
const HAQAROXEMA: Record<TsaqKsaka, TsaqQaroxema[]> = {
  tsaqSak: TSAQSAKQAROXEMA,
  tsaqSabokHaxe: [ { ksaka: "tsaqSabokHaxe", hunaqOxemani: [ "tsaqSabok", "tsaqPahak" ] }, ...TSAQSAKQAROXEMA ],
  tsaqF2fHaxe: kf2F2fQaroxema(),
  tsaqSohokHaxe: kf2F2fQaroxema("tsaqSohok"),
};

export function kf2TsaqSakOxemani( s2k61o: TsaqSakS2k61o, hakama: TsaqSakHakama ): HTMLElement[] {
  const { hasak, kek, peqe, tsaqWeh2 } = s2k61o, sak = hasak[kek], hakfe: HTMLElement[] = [];
  const vefalWeh2 = ( vem2: number ): number => vem2 < 0o0 ? tsaqWeh2 : vem2;

  // ⟨ j͑ʃᴜƽ ʌ ſ͔ɭꞇ ֭ſɭɹ 📃 ⟩
  const gih2Vico = kf2Vico();
  gih2Vico.append(...HAGIH2.map(( { ksaka, gih2 } ) => kf2Vet6lima(ksaka, () => hakama.catsara(hasak.map(hafe => catsaraGih2(hafe, gih2)), kek, "vetem2i"))));
  hakfe.push(kf2Ksakap2sa("tsaqGih2Qaroxema"), gih2Vico);

  const sakVico = kf2Vico();
  hasak.forEach(( hafe, hafeKek ) => sakVico.appendChild(kf2Thala(kf2KsakaSak(""), [
    hakama.kix2(hafe, tsaqWeh2),
  ], () => hakama.sukf2qi(hafeKek), hafeKek === kek)));
  hakfe.push(kf2Ksakap2sa("tsaqSakQaroxema"), kf2Lac2Sak("tsaqSakLac2"), sakVico);

  const vet6limaVico = kf2Vico(), kotoKol2 = hasak.length >= TSAQSAKKOTO;
  const k3unak = kf2Vet6lima("tsaqSak3unak", () => hakama.catsara([ ...kf2Hasak(hasak), [ ...TSAQSAKSAK ] ], hasak.length, "vetem2i"), kotoKol2);
  vet6limaVico.append(k3unak);
  if ( sak ) {
    const peqeKek = vefalPeqeKek(s2k61o), hapeqe = [ kek, peqeKek ].filter(hafeKek => hafeKek >= 0o0);
    vet6limaVico.append(
      kf2Vet6lima("tsaqSakXema", () => hakama.catsara([ ...kf2Hasak(hasak), [ ...sak ] ], hasak.length, "vetem2i"), kotoKol2),
      kf2Vet6lima("tsaqSakXemaPeqe", () => hakama.catsara([ ...kf2Hasak(hasak), tsaqSakPeqe(sak) ], hasak.length, "vetem2i"), kotoKol2),
      kf2Vet6lima("tsaqSakKaltok", () => hakama.catsara(hasak.flatMap(( hafe, hafeKek ) => hapeqe.includes(hafeKek) ? kaltokTsaqSak(hafe) : [ [ ...hafe ] ]), kek + ( peqeKek >= 0o0 && peqeKek < kek ? 0o1 : 0o0 ), "vetem2i"), hasak.length + hapeqe.length > TSAQSAKKOTO),
      kf2Vet6lima("tsaqSakH2l", () => hakama.catsara(kf2Hasak(hasak).filter(( s2tona, hafeKek ) => !hapeqe.includes(hafeKek)), Math.min(kek, hasak.length - hapeqe.length - 0o1), "vetem2i")));
  }
  hakfe.push(vet6limaVico);
  // ⟨ ſןɔ ſ͕ɭɔ }ʃꞇ 📃 ⟩
  if ( sak ) {
    const peqeVico = kf2Vico();
    peqeVico.append(...( [ [ "tsaqSakPeqe", true ], [ "tsaqSakKanto", false ] ] as const ).map(( [ ksaka, vem2 ] ) => {
      const peqeVet6lima = kf2Vet6lima(ksaka, () => hakama.peqe(vem2));
      peqeVet6lima.setAttribute("aria-pressed", String(peqe === vem2));
      return peqeVet6lima;
    }));
    hakfe.push(kf2Ksakat2xa("tsaqPeqeQaroxema"), kf2Lac2Sak("tsaqPeqeLac2"), peqeVico);
  }
  if ( !sak ) return hakfe;

  // ⟨ j͑ʃᴜƽ ʌ j͑ʃɹ ſɭᴜ ɽ͑ʃ'ᴜ }ʃw 📃 ⟩
  let kotoSak = [ ...sak ], tikHasak = hasak;
  const catsaraVem2 = ( vem2Kek: number, vem2: number, tlak2: TsaqSakTlak2 ): void => {
    const hafe = [ ...kotoSak ];
    hafe[vem2Kek] = vem2;
    tikHasak = catsaraTsaqSakKek({ ...s2k61o, hasak: tikHasak }, hafe);
    kotoSak = hafe;
    hakama.catsara(tikHasak.map(tikSak => [ ...tikSak ]), kek, tlak2);
  };
  const kf2Sak = ( ca3aq: string ): HTMLElement => {
    const vem2Kek = HATSAQSAKHUNAQ.findIndex(hunaq => hunaq.ca3aq === ca3aq), { kozunu, koto } = HATSAQSAKHUNAQ[vem2Kek];
    return kf2HunaqSak(ca3aq, kozunu, koto, sak[vem2Kek], vem2 => catsaraVem2(vem2Kek, vem2, "kata"), vem2 => catsaraVem2(vem2Kek, vem2, "vetlaqi"));
  };
  // ⟨ ſᶘᴜȝ ʌ ſ͔ɭꞇ ֭ſɭɹ 📃 ⟩
  const tikKsaka = vefalTsaqKsaka(sak), ksakaVico = kf2Vico();
  ksakaVico.append(...HATSAQKSAKA.map(ksaka => {
    const ksakaVet6lima = kf2Vet6lima(ksaka, () => hakama.catsara(catsaraTsaqSakKek(s2k61o, catsaraTsaqKsaka(sak, ksaka)), kek, "vetem2i"));
    ksakaVet6lima.setAttribute("aria-pressed", String(ksaka === tikKsaka));
    return ksakaVet6lima;
  }));
  hakfe.push(kf2Ksakat2xa("tsaqKsakaQaroxema"), ksakaVico);
  for ( const { ksaka, hunaqOxemani } of HAQAROXEMA[tikKsaka] ) hakfe.push(kf2Ksakat2xa(ksaka), ...hunaqOxemani.map(kf2Sak));

  // ⟨ j͑ʃᴜƽ ʌ ᶅſɔ ֭ſɭɹ 📃 ⟩
  hakfe.push(kf2Ksakat2xa("weh2Qaroxema"));
  const hahaweh2: { ksaka: string; hakek: number[] }[] = [ { ksaka: "tsaqWeh2Sak", hakek: [ TSAQWEH2KOZUNU, TSAQWEH2KOTO ] }, { ksaka: "tsaqWeh2Kozunu", hakek: [ TSAQWEH2KOZUNU ] }, { ksaka: "tsaqWeh2Koto", hakek: [ TSAQWEH2KOTO ] } ];
  const weh2RaqaVico = kf2Vico(), weh2Vico = kf2Vico();
  hahaweh2.forEach(( { ksaka }, raqaKek ) => {
    const raqaVet6lima = kf2Vet6lima(ksaka, () => {
      tikWeh2Raqa = raqaKek;
      hakama.peqe(peqe);
    });
    raqaVet6lima.setAttribute("aria-pressed", String(raqaKek === tikWeh2Raqa));
    weh2RaqaVico.appendChild(raqaVet6lima);
  });
  const { hakek } = hahaweh2[tikWeh2Raqa];
  weh2Vico.append(...HATSAQSAKWEH2.map(weh2 => kf2Thala(kf2KsakaSak(""), [ kf2Weh2Kfe(weh2) ], () => {
    for ( const weh2Kek of hakek ) kotoSak[weh2Kek] = weh2;
    catsaraVem2(hakek[0o0], weh2, "vetem2i");
  }, hakek.every(weh2Kek => sak[weh2Kek] === weh2))));
  hakfe.push(weh2RaqaVico, weh2Vico);
  for ( const [ ksaka, weh2Kek ] of [ [ "tsaqWeh2Kozunu", TSAQWEH2KOZUNU ], [ "tsaqWeh2Koto", TSAQWEH2KOTO ] ] as const )
    hakfe.push(kf2Weh2Vop2(ksaka, vefalWeh2(sak[weh2Kek]), weh2 => catsaraVem2(weh2Kek, weh2, "kata"), weh2 => catsaraVem2(weh2Kek, weh2, "vetlaqi")));
  // ⟨ ᶅſɔ ֭ſɭɹ ʌ ſɭɔ˞ɹ ʃw 📃 ⟩
  const ks2buP2sa = sak[TSAQKS2BU] > 0o0, ks2buVico = kf2Vico();
  ks2buVico.append(...( [ [ "tsaqWeh2Kaltok", false ], [ "tsaqWeh2Ks2bu", true ] ] as const ).map(( [ ksaka, vem2 ] ) => {
    const ks2buVet6lima = kf2Vet6lima(ksaka, () => {
      if ( vem2 === ks2buP2sa ) return;
      if ( vem2 ) {
        kotoSak[TSAQWEH2RAQA] = Math.min(kotoSak[TSAQWEH2RAQA], KS2BUSAXE);
        if ( kotoSak[TSAQWEH2KOZUNU] === kotoSak[TSAQWEH2KOTO] ) tikWeh2Raqa = hahaweh2.length - 0o1;
      }
      catsaraVem2(TSAQKS2BU, vem2 ? KS2BUSAHAKANI : 0o0, "vetem2i");
    });
    ks2buVet6lima.setAttribute("aria-pressed", String(vem2 === ks2buP2sa));
    return ks2buVet6lima;
  }));
  hakfe.push(kf2Ksakat2xa("tsaqKs2buQaroxema"), kf2Lac2Sak("tsaqKs2buLac2"), ks2buVico, kf2Sak("tsaqWeh2Raqa"), ...( ks2buP2sa ? [ "tsaqKs2bu", "tsaqKs2buKek" ].map(kf2Sak) : [] ), kf2Vet6lima("tsaqWeh2Tosax", () => {
    kotoSak[TSAQWEH2KOTO] = -0o1;
    catsaraVem2(TSAQWEH2KOZUNU, -0o1, "vetem2i");
  }));
  return hakfe;
}
