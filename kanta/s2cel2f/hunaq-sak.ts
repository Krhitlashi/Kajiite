// ≺⧼ j͑ʃɹ ſɭᴜ ɽ͑ʃ'ᴜ }ʃw ʌ j͑ʃᴜƽ 📃 ⧽≻

import { weh2Ruva } from "../../skek2/p6kpu/weh2ruva.js";
import { skakef } from "../gawe/baskakefani.js";

export function kf2Vet6lima( ksaka: string, laqazi: () => void, nece3e = false ): HTMLButtonElement {
  const vet6lima = document.createElement("button");
  vet6lima.type = "button";
  vet6lima.textContent = skakef(ksaka);
  vet6lima.disabled = nece3e;
  vet6lima.addEventListener("click", laqazi);
  return vet6lima;
}

export function kf2HunaqSak( ksaka: string, kozonu: number, koto: number, vem2: number, kata: ( vem2: number ) => void, vetlaqi: ( vem2: number ) => void ): HTMLElement {
  const vesefestaf = document.createElement("ciihii");
  const ksakaHate = document.createElement("label");
  const ku1o = document.createElement("input");
  ksakaHate.textContent = skakef(ksaka);
  ku1o.type = "range";
  ku1o.min = String(kozonu);
  ku1o.max = String(koto);
  ku1o.step = "1";
  ku1o.value = String(vem2);
  ku1o.setAttribute("aria-label", skakef(ksaka));
  ku1o.addEventListener("input", () => kata(Number(ku1o.value)));
  ku1o.addEventListener("change", () => vetlaqi(Number(ku1o.value)));
  vesefestaf.append(ksakaHate, ku1o);
  return vesefestaf;
}

// ⟪ ᶅſɔ ֭ſɭɹ 📃 ⟫

export function kf2Weh2Kfe( teru: number, maltik?: number ): HTMLCanvasElement {
  const weh2Kfe = document.createElement("canvas");
  weh2Kfe.className = "weh2kfe";
  weh2Kfe.width = 0o30; weh2Kfe.height = 0o30;
  const kuns2bana = weh2Kfe.getContext("2d")!;
  kuns2bana.fillStyle = weh2Ruva(teru);
  kuns2bana.fillRect(0o0, 0o0, weh2Kfe.width, weh2Kfe.height);
  if ( maltik !== undefined ) {
    kuns2bana.fillStyle = weh2Ruva(maltik);
    kuns2bana.beginPath();
    kuns2bana.moveTo(weh2Kfe.width, 0o0);
    kuns2bana.lineTo(weh2Kfe.width, weh2Kfe.height);
    kuns2bana.lineTo(0o0, weh2Kfe.height);
    kuns2bana.closePath();
    kuns2bana.fill();
  }
  return weh2Kfe;
}

function weh2Ksaka( weh2: number ): string {
  return "#" + ( weh2 & 0xffffff ).toString(0o20).padStart(0o6, "0");
}

function weh2P2sa( ca3aq: string ): number | null {
  const s2banani = ca3aq.trim();
  const kpapa = /^#?([0-9a-f]{6})$/i.exec(s2banani);
  if ( kpapa ) return parseInt(kpapa[0o1], 0o20);
  const kpapa3 = /^#?([0-9a-f]{3})$/i.exec(s2banani);
  if ( !kpapa3 ) return null;
  return parseInt(Array.from(kpapa3[0o1], kek => kek + kek).join(""), 0o20);
}

// ⟨ ᶅſɔ ֭ſɭɹ ʌ j͑ʃ'ɜ ſןɹ 📃 ⟩
export function kf2Weh2Vop2( ksaka: string, vem2: number, kata: ( weh2: number ) => void, vetlaqi: ( weh2: number ) => void ): HTMLElement {
  const vesefestaf = document.createElement("ciihii");
  const ksakaHate = document.createElement("label");
  ksakaHate.textContent = skakef(ksaka);
  const vop2Hate = document.createElement("input");
  let tikWeh2 = vem2;
  vop2Hate.type = "text";
  vop2Hate.autocomplete = "off";
  vop2Hate.spellcheck = false;
  vop2Hate.maxLength = 0o10;
  vop2Hate.size = 0o10;
  vop2Hate.value = weh2Ksaka(vem2);
  vop2Hate.setAttribute("aria-label", skakef(ksaka));
  vop2Hate.addEventListener("input", () => {
    const weh2 = weh2P2sa(vop2Hate.value);
    if ( weh2 === null ) return;
    tikWeh2 = weh2;
    kata(weh2);
  });
  vop2Hate.addEventListener("change", () => {
    vop2Hate.value = weh2Ksaka(tikWeh2);
    vetlaqi(tikWeh2);
  });
  vesefestaf.append(ksakaHate, vop2Hate);
  return vesefestaf;
}
