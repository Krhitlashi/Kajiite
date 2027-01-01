// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͑ʃw ſןƽc̗w 📃 ⧽≻

import * as THREE from "three";
import { kunOxemani } from "../gawe/baskakefani.js";
import type { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { eniriC2h2, eliriC2h2 as kobeC2h2 } from "../../skek2/hapaq/hac2h2.js";
import { ca3aqDePudal, type C2h2Kanta } from "../../skek2/hapaq/hac2h2/hahunaq.js";
import type { VepaqSpec } from "../../skek2/hapaq/satalaj/hahunaq.js";
import type { S2qena } from "../../skek2/pudal/hamaz.js";
import type { S2qenaHaba } from "../s2cel2f/qa3aq.js";
import type { Masax2z } from "./masax2z.js";
import type { Caxlefkakai } from "./caxlefkakai.js";
import { tikGaqizRaqa, type GaqizRaqaHasukf2qani } from "./gaqiz-raqa.js";

export interface SupknuHasukf2qani {
  qa5esc2: HTMLCanvasElement;
  ca12naSupknu: HTMLElement;
  thalaKfe: HTMLElement;
  qena: THREE.Scene;
  catahaq: THREE.PerspectiveCamera;
  hakama: OrbitControls;
  c2h2Kanta: C2h2Kanta;
  s2qena: S2qena;
  caxlefkakai: Caxlefkakai;
  tsekeRaqa: GaqizRaqaHasukf2qani["tsekeRaqa"];
  masax2z: Masax2z;
  cana: THREE.Object3D;
  hatsije: {
    hemiTsije: THREE.HemisphereLight;
    suna: THREE.DirectionalLight;
    sunaSprajto: THREE.Object3D;
  };
  l6da: ( x: number, z: number ) => number;
  sfx: { door(): void; chime(): void };
  tsekeLaqazbolesai: () => boolean;
  skakef: ( ca3aq: string ) => string;
  paqKsaka: ( ksaka: string, hunaq: string ) => string;
  k2reiVacepu: () => void;
  b6tem2K2fe: ( tif: number, vepaq: () => void ) => void;
  laqaziK61e: ( s2banani: string ) => void;
  pulsiCafas: () => void;
  kf2Kufu: ( vepaq: () => void ) => void;
  tlak2Qox2n2k: () => void;
  vefalSoqte: () => S2qenaHaba;
  vefalC2h2: () => void;
  ve3aqC2h2: () => void;
}

export interface Supknu {
  ku3aPaq( spec: VepaqSpec, kevTafkaq?: number, eniriKoto?: () => void ): void;
  eliriC2h2(): void;
  tlak2Supknu(): void;
  saxeKata( raqa: number, kaq: number, c2w2q: number ): void;
  tikKevRaqa( spec: VepaqSpec, kevTafkaq: number ): { raqa: number; kaq: number; c2w2q: number };
}

export function kf2Supknu( hasukf2qani: SupknuHasukf2qani ): Supknu {
  const {
    qa5esc2, ca12naSupknu, thalaKfe,
    qena, catahaq, hakama, c2h2Kanta, s2qena, caxlefkakai, tsekeRaqa, masax2z,
    cana, hatsije, l6da,
    sfx, tsekeLaqazbolesai, skakef, paqKsaka, k2reiVacepu,
    b6tem2K2fe, laqaziK61e, pulsiCafas, kf2Kufu,
    tlak2Qox2n2k, vefalSoqte, vefalC2h2, ve3aqC2h2,
  } = hasukf2qani;

  function h2liS2tani(): void {
    masax2z.c2w2q = masax2z.catahaqC2w2q;
    masax2z.surS2tani = null;
    masax2z.raqa.set(catahaq.position.x, 0o155, catahaq.position.z);
  }
  function h2liFsata(): void {
    masax2z.fsata = false;
    masax2z.fsataS2k61o = null;
  }

  let kobesaiOxemani: { hate: THREE.Object3D; ne3ak2: boolean }[] = [];
  function tlak2Kobesai(): void {
    if ( kobesaiOxemani.length > 0o0 ) return;
    const kobesaiKufu = new Set<THREE.Object3D>([
      cana, hatsije.hemiTsije, hatsije.suna, hatsije.suna.target, hatsije.sunaSprajto,
      s2qena.hate, caxlefkakai.hate2,
    ]);
    for ( const hate of qena.children ) {
      if ( kobesaiKufu.has(hate) || hate === c2h2Kanta.currentGroup ) continue;
      kobesaiOxemani.push({ hate, ne3ak2: hate.visible });
      hate.visible = false;
    }
  }
  function s2tosaxKobesai(): void {
    for ( const { hate, ne3ak2 } of kobesaiOxemani ) hate.visible = ne3ak2;
    kobesaiOxemani = [];
  }

  function tikKevRaqa( spec: VepaqSpec, kevTafkaq: number ): { raqa: number; kaq: number; c2w2q: number } {
    const c2w2q = ( spec.rot || 0o0 ) + ( spec.type === "ka5asexazxipo" ? 0o0 : kevTafkaq ), h6kuni = spec.d / 0o2 + 0o140;
    return { raqa: spec.x + Math.sin(c2w2q) * h6kuni, kaq: spec.z + Math.cos(c2w2q) * h6kuni, c2w2q };
  }

  function ku3aPaq( spec: VepaqSpec, kevTafkaq = 0o0, eniriKoto?: () => void ): void {
    masax2z.tikPordaTafkaq = kevTafkaq;
    masax2z.sxtupaTurno = null;
    if ( tsekeLaqazbolesai() ) sfx.door();
    pulsiCafas();
    const haVepaq = c2h2Kanta.kuba.has(ca3aqDePudal(spec));
    b6tem2K2fe(haVepaq ? 0o11/0o100 : 0o44/0o100, () => {
      masax2z.ne3ak2Supknu = masax2z.supknu as "h2se" | "kata";
      try {
        masax2z.supknu = "c2h2";
        masax2z.sukf2qitaSpec = spec;
        const aspekto = vefalSoqte();
        const c2h2Raqa = eniriC2h2(c2h2Kanta, spec, qena, kevTafkaq, aspekto.soqte.soqteWeh2, aspekto.soqte.tokhaxesai);
        vefalC2h2();
        tlak2Kobesai();
        const specX = spec.x, specZ = spec.z;
        const specH0 = spec.flugoY ?? ( spec.h0 || 0o0 );
        const tafkaq = spec.rot || 0o0;
        const cosTafkaq = Math.cos(tafkaq), sinTafkaq = -Math.sin(tafkaq);
        const c2h2X = c2h2Raqa.x, c2h2Z = c2h2Raqa.z;
        const catahaqX = specX + cosTafkaq * c2h2X - sinTafkaq * c2h2Z;
        const catahaqZ = specZ + sinTafkaq * c2h2X + cosTafkaq * c2h2Z;
        catahaq.position.set(catahaqX, specH0 + c2h2Raqa.y, catahaqZ);
        catahaq.lookAt(specX, specH0 + 0o100, specZ);
        masax2z.c2w2q = masax2z.catahaqC2w2q = c2h2Raqa.c2w2q + tafkaq;
        masax2z.s2sabo = 0o0;
        masax2z.raqa.set(catahaqX, specH0 + c2h2Raqa.y, catahaqZ);
        masax2z.surKOZU = true;
        masax2z.seheniY = 0o0;
        hakama.enabled = false;
        thalaKfe.classList.remove("laqazi");
        laqaziK61e(kunOxemani("ku3a", paqKsaka(spec.name, spec.type)));
        tlak2Qox2n2k();
        eniriKoto?.();
      } catch ( _3ohk2nik2p2 ) {
        console.error("( ſ̀ȷɜᴜ̩ ſɭɹ }ʃꞇ ) ſȷwɔ˞ ʌ ſɟɔȝ ʌ ꞙɭɔ ʌ ſɭɜ ſɭw j͐ʃᴜ", _3ohk2nik2p2);
        kobeC2h2(c2h2Kanta, qena);
        s2tosaxKobesai();
        masax2z.supknu = masax2z.ne3ak2Supknu || "h2se";
        masax2z.ne3ak2Supknu = null;
        hakama.enabled = masax2z.supknu === "h2se";
        tlak2RezimanCatsiina();
        tlak2Qox2n2k();
      }
    });
  }
  function eliriC2h2(): void {
    masax2z.sxtupaTurno = null;
    h2liFsata();
    ve3aqC2h2();
    kobeC2h2(c2h2Kanta, qena);
    s2tosaxKobesai();
    if ( tsekeLaqazbolesai() ) sfx.door();
    pulsiCafas();
    kf2Kufu(() => {
      const vaxafaKata = masax2z.ne3ak2Supknu === "kata";
      masax2z.supknu = masax2z.ne3ak2Supknu || "h2se";
      masax2z.ne3ak2Supknu = null;
      const pudal = masax2z.sukf2qitaSpec;
      if ( vaxafaKata ) {
        hakama.enabled = false;
        if ( pudal ) {
          const { raqa, kaq, c2w2q } = tikKevRaqa(pudal, masax2z.tikPordaTafkaq);
          masax2z.raqa.set(raqa, l6da(raqa, kaq), kaq);
          masax2z.c2w2q = c2w2q;
        } else {
          masax2z.c2w2q = masax2z.catahaqC2w2q;
          masax2z.raqa.y = l6da(masax2z.raqa.x, masax2z.raqa.z);
        }
        catahaq.position.set(masax2z.raqa.x, masax2z.raqa.y + masax2z.t2banuL6da, masax2z.raqa.z);
        masax2z.catahaqC2w2q = masax2z.c2w2q;
        masax2z.surKOZU = true;
      } else {
        hakama.enabled = true;
        if ( pudal ) {
          if ( pudal.type === "ka5asexazxipo" ) {
            const saxeL6da = pudal.flugoY ?? ( pudal.h0 || 0o0 ) + 0o1400;
            hakama.target.set(pudal.x, saxeL6da, pudal.z);
            catahaq.position.set(pudal.x, saxeL6da + 0o1400, pudal.z + 0o6000);
          } else {
            hakama.target.set(pudal.x, pudal.h0! + 0o1400, pudal.z);
          }
          hakama.update();
        }
      }
      tlak2RezimanCatsiina();
      tlak2Qox2n2k();
    });
  }

  function tlak2RezimanCatsiina(): void {
    ca12naSupknu.textContent = skakef(masax2z.supknu === "kata" ? "catsiinaKata" : "catsiinaH2se");
    ca12naSupknu.setAttribute("aria-pressed", String(masax2z.supknu === "kata"));
    ca12naSupknu.setAttribute("aria-label", skakef(masax2z.supknu === "kata" ? "catsiinaKata" : "catsiinaH2se"));
    k2reiVacepu();
  }
  window.addEventListener("gaweVasaka", tlak2RezimanCatsiina);

  function tlak2Supknu(): void {
    if ( masax2z.supknu === "c2h2" ) { eliriC2h2(); return; }
    if ( masax2z.surS2tani ) h2liS2tani();
    if ( tsekeLaqazbolesai() ) sfx.chime();
    masax2z.supknu = masax2z.supknu === "h2se" ? "kata" : "h2se";
    tlak2RezimanCatsiina();
    tlak2Qox2n2k();
    if ( masax2z.supknu === "kata" ) {
      hakama.enabled = false;
      masax2z.c2w2q = Math.atan2(catahaq.position.x - hakama.target.x, catahaq.position.z - hakama.target.z);
      masax2z.catahaqC2w2q = masax2z.c2w2q;
      if ( masax2z.celH6kuni < 0o100 ) masax2z.celH6kuni = 0o440;
      const { raqa, kaq } = tikGaqizRaqa({ tikPukaz: caxlefkakai.tikPukaz, tsekeRaqa }, catahaq.position.x, catahaq.position.z, masax2z.c2w2q);
      masax2z.raqa.set(raqa, l6da(raqa, kaq), kaq);
      masax2z.surKOZU = true;
    } else {
      hakama.enabled = true;
      hakama.target.copy(masax2z.raqa).add(new THREE.Vector3(0o0, 0o400, 0o0));
      catahaq.position.copy(masax2z.raqa).add(new THREE.Vector3(0o0, 0o400, 0o1400));
    }
  }
  // ⟨ j͑ʃᴜƨɜ ʌ ſɭᴜ ɭʃᴜ 📃 ⟩
  function saxeKata( saxeRaqa: number, saxeKaq: number, c2w2q: number ): void {
    const { raqa, kaq } = tikGaqizRaqa({ tikPukaz: caxlefkakai.tikPukaz, tsekeRaqa }, saxeRaqa, saxeKaq, c2w2q);
    masax2z.supknu = "kata";
    hakama.enabled = false;
    masax2z.c2w2q = masax2z.catahaqC2w2q = c2w2q;
    masax2z.celH6kuni = 0o440;
    masax2z.raqa.set(raqa, l6da(raqa, kaq), kaq);
    masax2z.surKOZU = true;
    catahaq.position.set(raqa, masax2z.raqa.y + masax2z.t2banuL6da, kaq);
    tlak2RezimanCatsiina();
    tlak2Qox2n2k();
  }
  ca12naSupknu.addEventListener("click", () => {
    tlak2Supknu();
    const pudal = masax2z.sukf2qitaSpec;
    if ( masax2z.supknu === "h2se" && pudal ) {
      hakama.target.set(pudal.x, pudal.h0! + 0o1400, pudal.z);
      hakama.update();
    }
  });
  tlak2RezimanCatsiina();

  return { ku3aPaq, eliriC2h2, tlak2Supknu, saxeKata, tikKevRaqa };
}
