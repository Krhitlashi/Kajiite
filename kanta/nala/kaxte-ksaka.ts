// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſɭɔ˞ᴜ ſɭᴜ ʌ ſɭᴜ ı],ƨɔ 📃 ⧽≻

import { subRuva } from "./ruva.js";

const TIKVEM2 = 0o20;
const HATIKPLOSTEQ = [ 0o7000, 0o14000, 0o22000 ];
const XALPLOSTEQ = 0o14000;
const K6SIVEM2 = 0o6;
const JAQOL6DA = 0o2200;
const KTUHAL6DA = 0o1000;
const LOTAL6DA = 0o1000;
const BS2JAQO = 0o1;
const BS2QACEL2 = 0o2;
const BS2QACACU = 0o7;
const BS2C2S2Z = 0o11;
const BS2GEWE = 0o12;

const KAXTE = "ſɭᴜ ı],ƨɔ";
const HAKSAKASAXE = [ "ſɭᴜ ı],ƨɔ", "ſ͕ɭᴜ ſɭᴜ ſןɹ" ];
const HAKSAKAXAL = [ "ı],ᴜͷ̗", "ſ͕ɭᴜ ſɭᴜ ɭl̀ɹ", "ı],w ɽ͑ʃ'w" ];
const HAS2WESAXE = [ "j͑ʃɜ ſᶘɹ", "ſןᴜ j͐ʃɹ", "j͑ʃɔ ı],ꞇ", "ſ͔ɭɹ ɭl̀э", "ſɟɹ j͑ʃɹƽ", "ᶅſɔ j͐ʃᴜ", "j͐ʃᴜ̩ᴜ", "j͑ʃɔ ſȷэⅎ", "j͑ʃɜ ɭʃɹȝ", "ɭʃэʞ", "j͑ʃᴜ ֭ſɭᴜƽ", "ſןw ſȷɹ", "ſȷɹ ŋᷠɹ", "ſ͔ɭɹ ʃɹ", "ŋᷠᴜ ֭ſɭᴜ" ];
const HAS2WETSASA = [ "ſɭʞᴜ ſᶘɹ", "ſɭᴜ ſɭ,ɔ", "ſ͕ȷᴜ ſᶘᴜ" ];
const HAS2WEXURU = [ "}ʃᴜ ſɭꞇ ŋᷠɜ", "ſɭʞᴜ ſᶘɹ", "ſ͕ȷᴜ ſᶘᴜ" ];
const HAS2WEQACEL2 = [ "j͐ʃᴜ ŋᷠɹⰱ", "֭ſɭᴜƴ ֭ſɭᴜ ɭl̀ɹɔ˞", "ɭl̀w ʃɔ j͐ʃɜ", "j͑ʃᴜ̭w ʃwƽ", "֭ſɭɜ ɭʃɹ", "֭ſɭᴜ }ʃɔ" ];
const HAS2WEJAQO = [ "ɭʃэ ſɭɔȝ", "ı],ᴜ }ʃᴜ", "ſᶘꞇ ɭʃꞇƽ", "ɭl̀w ʃɔ j͐ʃɜ" ];
const HAS2WEC2S2Z = [ "ı],ᴜ }ʃᴜ", "j͑ʃɹ ɭl̀ᴜ" ];
const HAS2WEQACACU = [ "ᶅſwƽ", "ŋᷠᴜ ֭ſɭᴜ" ];

interface KsakaTere {
  l6da: ( raqa: number, kaq: number ) => number;
  vem2: ( raqa: number, kaq: number ) => number;
  tsasa: ( raqa: number, kaq: number ) => boolean;
  enQoxa: ( raqa: number, kaq: number ) => boolean;
  bs2: ( raqa: number, kaq: number ) => number;
}

interface KsakaCsara {
  haksaka: string[];
  has2we: string[];
}

function tikKsakaCsara( tere: KsakaTere, raqa: number, kaq: number, xuruL6da: number ): KsakaCsara {
  const saxeL6da = tere.l6da(raqa, kaq);
  let xuruVem2 = 0o0, k6siVem2 = 0o0, tezeVem2 = 0o0, jaqoVem2 = 0o0, qacel2Vem2 = 0o0;
  for ( const plosteq of HATIKPLOSTEQ ) {
    for ( let tikKek = 0o0; tikKek < TIKVEM2; tikKek++ ) {
      const c2w2q = tikKek / TIKVEM2 * Math.PI * 0o2;
      const tikRaqa = raqa + Math.cos(c2w2q) * plosteq, tikKaq = kaq + Math.sin(c2w2q) * plosteq;
      if ( !tere.enQoxa(tikRaqa, tikKaq) ) continue;
      if ( tere.tsasa(tikRaqa, tikKaq) ) {
        if ( tere.vem2(tikRaqa, tikKaq) > xuruL6da ) k6siVem2++;
        else if ( plosteq <= XALPLOSTEQ ) xuruVem2++;
        continue;
      }
      if ( tere.l6da(tikRaqa, tikKaq) > saxeL6da + LOTAL6DA ) tezeVem2++;
      const bs2 = tere.bs2(tikRaqa, tikKaq);
      if ( bs2 === BS2JAQO ) jaqoVem2++;
      if ( bs2 === BS2QACEL2 ) qacel2Vem2++;
    }
  }
  const bs2 = tere.bs2(raqa, kaq);
  const haksaka: string[] = [], has2we: string[] = [ ...HAS2WESAXE ];
  if ( xuruVem2 ) { haksaka.push(...HAKSAKAXAL); has2we.push(...HAS2WEXURU, ...HAS2WEXURU); }
  if ( k6siVem2 ) { haksaka.push(k6siVem2 > K6SIVEM2 ? "j͑ʃɹ ı],w ɽ͑ʃ'w" : "ſɭэ j͑ʃꞇ"); has2we.push(...HAS2WETSASA, ...HAS2WETSASA); }
  if ( saxeL6da > JAQOL6DA || jaqoVem2 > TIKVEM2 / 0o4 ) { haksaka.push("ɭl̀ᴜ ſ͕ɭɜ"); has2we.push(...HAS2WEJAQO, ...HAS2WEJAQO); }
  else if ( saxeL6da > KTUHAL6DA && tezeVem2 < TIKVEM2 / 0o4 ) haksaka.push("ſɭƨw ֭ſɭᴜ");
  if ( tezeVem2 > TIKVEM2 / 0o2 ) haksaka.push("j͐ʃɜ ɭʃᴜ");
  if ( bs2 === BS2QACEL2 || qacel2Vem2 > TIKVEM2 ) { haksaka.push("ſ͕ɭᴜ ſɟɔ j͐ʃɹ"); has2we.push(...HAS2WEQACEL2, ...HAS2WEQACEL2); }
  if ( bs2 === BS2QACACU ) { haksaka.push("ſ͕ɭᴜ ſɟᴜ ſɟw"); has2we.push(...HAS2WEQACACU, ...HAS2WEQACACU); }
  if ( bs2 === BS2GEWE ) haksaka.push("ſ͔ɭɔ ᶅſɔ");
  if ( bs2 === BS2C2S2Z ) has2we.push(...HAS2WEC2S2Z, ...HAS2WEC2S2Z);
  if ( haksaka.length < 0o3 ) haksaka.push(...HAKSAKASAXE);
  return { haksaka, has2we };
}

// ⟪ ſɭɔ˞ᴜ ſɭᴜ ʌ ſɭᴜ ı],ƨɔ 📃 ⟫
export function kf2KaxteKsaka( tere: KsakaTere, raqa: number, kaq: number, xuruL6da: number, tk2ni: number, haksakaP2sa: string[] ): string {
  const { haksaka, has2we } = tikKsakaCsara(tere, raqa, kaq, xuruL6da);
  const tsekeHaksaka = new Set(haksakaP2sa.flatMap(ksakaP2sa => ksakaP2sa.split(" ʌ ")));
  const sukf2q = ( hakek: string[], ruva: number ): string | undefined => {
    const hasef4 = hakek.filter(kek => !tsekeHaksaka.has(kek));
    return hasef4.length ? hasef4[ruva % hasef4.length] : undefined;
  };
  const cefa = sukf2q(haksaka, subRuva(tk2ni, 0o1)) ?? KAXTE;
  const s2we = sukf2q(has2we, subRuva(tk2ni, 0o2)) ?? has2we[tk2ni % has2we.length];
  return s2we + " ʌ " + cefa;
}
