// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͑ʃᴜ ı],ɔ 📃 ⧽≻

import { k2reiVacepu, skakef } from "../gawe/baskakefani.js";
import { hazardaRuva, ruvaEnBazo8 } from "../nala/ruva.js";
import type { Nala } from "./nala.js";
import {
  catsaraAktivanNala, certigiCxefanNala, duobligiNala,
  h2liNala, kf2Nala, vefalHanala, laqaziKsaka,
} from "./nala.js";

import type { Pudalsukf2qHakama } from "./pudalsukf2q.js";
import { kf2S2k61o, pukxeiOxemaniVula } from "./vula.js";
import { sax0baGrafika } from "./grafika.js";
import { sax0baKix2, tlak2Kix2, type Kix2Ca3aq } from "./kix2-12na.js";
import { KEV2FE } from "./kev2fe.js";
import { vefalFane } from "./fane.js";
import type { Bole } from "./bole.js";
import { laqaziSargxaTlohk2nik2p2 } from "../tahaq/scena/3ohk2nik2p2.js";

sax0baKix2();

let boleK2fe: Promise<Bole> | null = null;
function vefalBole(): Promise<Bole> {
  return boleK2fe ??= import("./bole.js").then(boleVop2 => boleVop2.bole());
}

function cemeTlohk2nik2p2( tlohk2nik2p2: unknown ): void {
  laqaziSargxaTlohk2nik2p2(document.getElementById("b6tem2")!, tlohk2nik2p2);
}

// ⟪ ſ͕ɭɹȝ ʌ j͑ʃ'w j͐ʃᴜ ⟅ 📃 ⟫
let lafeKom2ni: Promise<typeof import("./lafe.js")> | null = null;
function q2qLafe(): Promise<typeof import("./lafe.js")> {
  return lafeKom2ni ??= import("./lafe.js");
}

let pudalsukf2q: Pudalsukf2qHakama | null = null;
async function q2qPudalsukf2q(): Promise<Pudalsukf2qHakama> {
  const { kf2Pudalsukf2qHakama } = await import("./pudalsukf2q.js");
  return pudalsukf2q ??= kf2Pudalsukf2qHakama();
}

function c2kZegeni( ksaka: string, zegeni: () => Promise<void> ): void {
  document.getElementById(ksaka)?.addEventListener("click", () => { zegeni().catch(cemeTlohk2nik2p2); });
}
c2kZegeni("vop2vula12nanu", async () => ( await q2qLafe() ).vop2.h6w6i());
c2kZegeni("butKu1oHasoqte", async () => ( await q2qLafe() ).soqte.h6w6i());
c2kZegeni("butPudalsukf2q", async () => ( await q2qPudalsukf2q() ).h6w6i());

// ⟪ ſɭʞɔ }ʃꞇ 📃 ⟫
const vulaSaxe = document.getElementById("saxe")!;
const ca12naAranis = document.getElementById("butAranis")!;
const ca12naNala = document.getElementById("butNala")!;
const ksakaEnigo = document.getElementById("cafasEnigo") as HTMLInputElement;
const limigitaEnigo = document.getElementById("cafasLimigita") as HTMLInputElement | null;
const ca12naKf2Nala = document.getElementById("butKf2Nala")!;
const vulaNala = document.getElementById("nalaVula")!;
const kfeOxemani = document.getElementById("nalaOxemani")!;
const ca12naHaku1o = document.getElementById("butHaku1o")!;
const ca12naGawe = document.getElementById("butKu1oGawe");

// ⟪ ſɟᴜ ſᶘɹ }ʃᴜ 📃 ⟫
const KOM2SAHAKANI = 0o400;
let k2feKanta = false;

function kf2Ca12na( kix2: Kix2Ca3aq, ksakaAria: string, ksakaJaqaz: string, id: string ): HTMLButtonElement {
  const ca12na = document.createElement("button");
  tlak2Kix2(ca12na, kix2);
  ca12na.setAttribute("aria-label", skakef(ksakaAria));
  ca12na.dataset.ksakaJaqaz = ksakaJaqaz;
  ca12na.dataset.id = id;
  return ca12na;
}

function kf2Jaqaz( nala: Nala ): HTMLElement {
  const ceme = document.createElement("ciihii");
  const ksaka = document.createElement("p");
  ksaka.textContent = laqaziKsaka(nala);
  const jaqazHate2 = document.createElement("div");
  jaqazHate2.dataset.ca12na = "";
  jaqazHate2.appendChild(kf2Ca12na("eni", "ariaNalaRestauri", "eni", nala.id));
  jaqazHate2.appendChild(kf2Ca12na("xema", "ariaNalaDuobligi", "duobligi", nala.id));
  jaqazHate2.appendChild(kf2Ca12na("h2li", "ariaNalaH2li", "h2li", nala.id));
  ceme.append(ksaka, jaqazHate2);
  return ceme;
}

function k2fOxemani(): void {
  const oxemaniHanala = vefalHanala();
  if ( oxemaniHanala.length === 0o0 ) {
    const jaqazQun2 = document.createElement("p");
    jaqazQun2.textContent = skakef("nalaQun2");
    kfeOxemani.replaceChildren(jaqazQun2);
    k2reiVacepu();
    return;
  }
  kfeOxemani.replaceChildren(...oxemaniHanala.map(kf2Jaqaz));
  k2reiVacepu();
}

function bokNala( nala: Nala ): void {
  if ( k2feKanta ) return;
  k2feKanta = true;
  catsaraAktivanNala(nala.id);
  vulaSaxe.classList.remove("laqazi");
  pukxeiOxemaniVula();
  import("../sax2z/kewe.js").catch(cemeTlohk2nik2p2);
}

ca12naAranis.addEventListener("click", () => bokNala(certigiCxefanNala()));

const mondVula = kf2S2k61o("nalaVula", () => {
  k2fOxemani();
  ksakaEnigo.focus();
});
ca12naNala.addEventListener("click", () => {
  pudalsukf2q?.k2reiOxemani();
  mondVula.h6w6i();
});

function kf2NalaEl(): void {
  const ksaka = ksakaEnigo.value.trim();
  kf2Nala({
    smino: ksaka || ruvaEnBazo8(hazardaRuva()),
    limigita: limigitaEnigo?.checked === true,
    pudalsukf2q: pudalsukf2q?.vefal(),
  });
  pudalsukf2q?.k2reiOxemani();
  ksakaEnigo.value = "";
  k2fOxemani();
}
ca12naKf2Nala.addEventListener("click", kf2NalaEl);
ksakaEnigo.addEventListener("keydown", ( e ) => {
  if ( e.key === "Enter" ) kf2NalaEl();
});

// ⟪ ꞁȷ̀ɜ ı],ɔ ŋᷠᴜ }ʃꞇ 📃 ⟫
vulaNala.addEventListener("click", ( e ) => {
  const ca12naTseke = ( e.target as HTMLElement ).closest("button");
  if ( !ca12naTseke ) return;
  const ca12na = ca12naTseke as HTMLButtonElement;
  const id = ca12na.dataset.id || "";
  const ksakaJaqaz = ca12na.dataset.ksakaJaqaz || "";
  if ( ksakaJaqaz === "eni" ) {
    const nala = vefalHanala().find(nalaKek => nalaKek.id === id);
    if ( nala ) bokNala(nala);
  } else if ( ksakaJaqaz === "h2li" ) {
    h2liNala(id);
    k2fOxemani();
  } else if ( ksakaJaqaz === "duobligi" ) {
    duobligiNala(id);
    k2fOxemani();
  }
});

// ⟪ ſ͔ɭᴜ ᶅſɔ 📃 ⟫
window.addEventListener("gaweVasaka", k2fOxemani);

const ku1oVulaKanta = kf2S2k61o("ku1oVula", () => {
  ( ca12naGawe as HTMLButtonElement | null )?.focus();
  void vefalBole().then(bole => {
    bole.bokKfeni(document.getElementById("ku1oVula")!);
    bole.k2fCa12na();
  });
});

ca12naHaku1o.addEventListener("click", () => ku1oVulaKanta.h6w6i());
sax0baGrafika(document.getElementById("ku1oVula")!);
document.getElementById("butKev2fe")?.addEventListener("click", () => {
  const ruva = new URL(window.location.href);
  ruva.searchParams.set("bench", "1");
  window.location.href = ruva.toString();
});
const faneNala = KEV2FE ? certigiCxefanNala() : vefalFane();
if ( faneNala ) bokNala(faneNala);
else {
  const mal2Lafe = (): void => {
    const q2q = (): void => { q2qLafe().catch(() => { lafeKom2ni = null; }); };
    if ( typeof requestIdleCallback === "function" ) requestIdleCallback(q2q);
    else setTimeout(q2q, KOM2SAHAKANI);
  };
  if ( document.readyState === "complete" ) mal2Lafe();
  else window.addEventListener("load", mal2Lafe, { once: true });
}
