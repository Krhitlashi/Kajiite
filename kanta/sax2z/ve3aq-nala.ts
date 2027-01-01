// ≺⧼ j͑ʃ'ɔ ſ̀ȷᴜȝ ꞁȷ̀ᴜꞇ ʌ }ʃᴜ j͐ʃᴜ 📃 ⧽≻

import type * as THREE from "three";
import type { OrbitControls } from "three/addons/controls/OrbitControls.js";
import type { VepaqSpec } from "../../skek2/hapaq/satalaj/hahunaq.js";
import type { S2tani } from "../../skek2/qa12ke/b6tem2-kas2kanta.js";
import { skakef } from "../gawe/baskakefani.js";
import { tboBar6q } from "../k2fe/s2cax2l.js";
import { KEV2FE } from "../s2cel2f/kev2fe.js";
import { ve3aqNalaVop2, vefalNalaVop2 } from "../s2cel2f/nala.js";
import type { Caq2q } from "./caq2q.js";
import { tikPudalCa3aq, type M7xKama, type M7xVop2 } from "./m7x-kama.js";
import type { Masax2z } from "./masax2z.js";
import type { K2n2niNalaVop2, S2hac2 } from "./s2hac2.js";
import type { Supknu } from "./supknu.js";

const VE3AQTIF = 0o100;
const RAQAKEK = 0o10;
const TAFKAQKEK = 0o10000;

type Haxekuxa = [ number, number, number ];

interface NalaVop2 extends M7xVop2, K2n2niNalaVop2 {
  supknu: Masax2z["supknu"];
  ne3ak2Supknu: Masax2z["ne3ak2Supknu"];
  raqa: Haxekuxa;
  c2w2q: number;
  catahaqC2w2q: number;
  s2sabo: number;
  celH6kuni: number;
  hakama: Haxekuxa;
  catahaq: Haxekuxa;
  pudalCa3aq: string;
  tikPordaTafkaq: number;
  surS2tani: number;
  hakaj2: Haxekuxa[];
  sukf2qita: number;
}

export interface Ve3aqNalaHasukf2qani {
  nalaId: string;
  nalaQoxa: string;
  masax2z: Masax2z;
  hakama: OrbitControls;
  catahaq: THREE.PerspectiveCamera;
  l6da: ( raqa: number, kaq: number ) => number;
  vepaqPudal: VepaqSpec[];
  hat6keqSak: S2tani[];
  supknu: Pick<Supknu, "ku3aPaq" | "saxeKata" | "tikKevRaqa">;
  m7xKama: M7xKama;
  s2hac2: S2hac2;
  caq2q: Caq2q;
  laqaziK61e: ( k61eCa3aq: string ) => void;
  ve3aqSak: HTMLElement;
}

export interface Ve3aqNala {
  vefal(): boolean;
  ve3aq(): boolean;
  saxe(): void;
}

const tsekeHaknak = ( vop2: unknown, vem2: number ): boolean =>
  Array.isArray(vop2) && vop2.length === vem2 && vop2.every(Number.isFinite);

// ⟨ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ 📃 ⟩
function tsekeNalaVop2( vetlaqita: unknown ): vetlaqita is NalaVop2 {
  if ( !vetlaqita || typeof vetlaqita !== "object" ) return false;
  const vop2 = vetlaqita as Partial<NalaVop2>;
  return [ "h2se", "kata", "c2h2" ].includes(vop2.supknu ?? "")
    && [ vop2.raqa, vop2.hakama, vop2.catahaq ].every(kek => tsekeHaknak(kek, 0o3))
    && [ vop2.c2w2q, vop2.catahaqC2w2q, vop2.s2sabo, vop2.celH6kuni, vop2.tikPordaTafkaq, vop2.surS2tani, vop2.sukf2qita ].every(Number.isFinite)
    && [ vop2.hakaj2, vop2.hafu36, vop2.hafu36C2h2, vop2.hapik, vop2.hakozu ?? [], vop2.hah2lni ?? [], vop2.hak2n2ni ?? [] ].every(kek => Array.isArray(kek) && kek.every(Array.isArray))
    && vop2.hakaj2!.every(kek => tsekeHaknak(kek, 0o3))
    && vop2.hafu36C2h2!.every(( [ , hafu36 ] ) => Array.isArray(hafu36) && hafu36.every(Array.isArray));
}

export function kf2Ve3aqNala( hasukf2qani: Ve3aqNalaHasukf2qani ): Ve3aqNala {
  const {
    nalaId, nalaQoxa, masax2z, hakama, catahaq, l6da, vepaqPudal, hat6keqSak,
    supknu, m7xKama, s2hac2, caq2q, laqaziK61e, ve3aqSak,
  } = hasukf2qani;
  let saxeni = false, kozunuVop2 = "";

  const knakRaqa = ( vem2: number ): number => Math.round(vem2 * RAQAKEK) / RAQAKEK;
  const knakTafkaq = ( vem2: number ): number => Math.round(vem2 * TAFKAQKEK) / TAFKAQKEK;
  const knakHaxekuxa = ( { x, y, z }: THREE.Vector3 ): Haxekuxa => [ knakRaqa(x), knakRaqa(y), knakRaqa(z) ];

  function tikVop2(): NalaVop2 {
    const c2h2 = masax2z.supknu === "c2h2";
    return {
      supknu: masax2z.supknu, ne3ak2Supknu: masax2z.ne3ak2Supknu,
      raqa: knakHaxekuxa(masax2z.raqa), hakama: knakHaxekuxa(hakama.target), catahaq: knakHaxekuxa(catahaq.position),
      c2w2q: knakTafkaq(masax2z.c2w2q), catahaqC2w2q: knakTafkaq(masax2z.catahaqC2w2q),
      s2sabo: knakTafkaq(masax2z.s2sabo), celH6kuni: knakRaqa(masax2z.celH6kuni),
      pudalCa3aq: c2h2 && masax2z.sukf2qitaSpec ? tikPudalCa3aq(masax2z.sukf2qitaSpec) : "",
      tikPordaTafkaq: knakTafkaq(masax2z.tikPordaTafkaq),
      surS2tani: masax2z.surS2tani ? hat6keqSak.indexOf(masax2z.surS2tani) : -0o1,
      hakaj2: hat6keqSak.map(kek => [ knakRaqa(kek.x), knakRaqa(kek.z), knakTafkaq(kek.c2w2q) ]),
      sukf2qita: caq2q.tikSukf2qita(),
      ...m7xKama.tikVop2(),
      ...s2hac2.tikVop2(),
    };
  }

  function ve3aq(): boolean {
    if ( !saxeni ) return false;
    const vop2 = JSON.stringify(tikVop2());
    if ( vop2 === kozunuVop2 ) return true;
    if ( !ve3aqNalaVop2(nalaId, nalaQoxa, vop2) ) return false;
    kozunuVop2 = vop2;
    return true;
  }

  // ⟪ ſɭᴜ j͐ʃᴜ ʌ }ʃᴜ j͐ʃᴜ 📃 ⟫

  function vefalKata( vop2: NalaVop2 ): void {
    const pudal = vop2.supknu === "c2h2" ? vepaqPudal.find(spec => tikPudalCa3aq(spec) === vop2.pudalCa3aq) : undefined;
    const [ sefini, raqaL6da, kaq ] = vop2.raqa;
    const tlak2C2w2q = (): void => {
      masax2z.c2w2q = vop2.c2w2q;
      masax2z.catahaqC2w2q = vop2.catahaqC2w2q;
      masax2z.s2sabo = vop2.s2sabo;
      masax2z.celH6kuni = vop2.celH6kuni;
    };
    if ( pudal ) {
      const kevRaqa = supknu.tikKevRaqa(pudal, vop2.tikPordaTafkaq);
      if ( vop2.ne3ak2Supknu === "kata" ) supknu.saxeKata(kevRaqa.raqa, kevRaqa.kaq, kevRaqa.c2w2q);
      supknu.ku3aPaq(pudal, vop2.tikPordaTafkaq, () => {
        masax2z.raqa.set(sefini, raqaL6da, kaq);
        masax2z.surKOZU = false;
        tlak2C2w2q();
      });
      return;
    }
    supknu.saxeKata(sefini, kaq, vop2.c2w2q);
    tlak2C2w2q();
    if ( raqaL6da > l6da(sefini, kaq) ) {
      masax2z.raqa.y = raqaL6da + 0o1;
      masax2z.surKOZU = false;
    }
    masax2z.surS2tani = hat6keqSak[vop2.surS2tani] ?? null;
  }

  function vefal(): boolean {
    const vop2 = KEV2FE ? null : vefalNalaVop2(nalaId, nalaQoxa);
    if ( !tsekeNalaVop2(vop2) ) return false;
    if ( vop2.hakaj2.length === hat6keqSak.length ) hat6keqSak.forEach(( kek, k2fe ) => {
      [ kek.x, kek.z, kek.c2w2q ] = vop2.hakaj2[k2fe];
      kek.group.position.set(kek.x, kek.group.position.y, kek.z);
    });
    s2hac2.vefalVop2(vop2);
    m7xKama.vefalVop2(vop2);
    caq2q.sukf2q(vop2.sukf2qita);
    hakama.target.set(...vop2.hakama);
    catahaq.position.set(...vop2.catahaq);
    hakama.update();
    if ( vop2.supknu !== "h2se" ) vefalKata(vop2);
    return true;
  }

  // ⟪ j͑ʃ'ɔ ſ̀ȷᴜȝ 📃 ⟫

  function saxe(): void {
    if ( KEV2FE ) { ve3aqSak.hidden = true; return; }
    saxeni = true;
    let h2lTif: ReturnType<typeof setTimeout> | null = null;
    caq2q.registriVasaka(() => { h2lTif ??= setTimeout(() => { h2lTif = null; ve3aq(); }, 0o0); });
    setInterval(ve3aq, tboBar6q(VE3AQTIF));
    window.addEventListener("pagehide", ve3aq);
    document.addEventListener("visibilitychange", () => { if ( document.hidden ) ve3aq(); });
    ve3aqSak.addEventListener("click", () => laqaziK61e(skakef(ve3aq() ? "ve3aqNalani" : "ve3aqNalaQun2")));
  }

  return { vefal, ve3aq, saxe };
}
