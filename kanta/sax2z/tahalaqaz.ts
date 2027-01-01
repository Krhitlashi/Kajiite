// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ɭʃᴜ ֭ſɭᴜ j͐ʃᴜ ſ͕ɭᴜƴ 📃 ⧽≻

import * as THREE from "three";
import type { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { tlak2Stih21asa } from "../../skek2/qa12ke/1asa.js";
import { tahalaqazHxeuxfa } from "../../skek2/hapaq/hx0xfa/tahalaqaz.js";
import { tlak2C2h2 } from "../../skek2/hapaq/hac2h2.js";
import { tahalaqazKrasesxagxa } from "../../skek2/hapaq/krasesxagxa-kosmosxipo.js";
import { tlak2Hapaga, tlak2Hatemek } from "../../skek2/pudal/hapaga.js";
import { tlak2Tp2kaNala } from "../../skek2/pudal/tp2ka/tp2ka-nala.js";
import { kataKaj2, kataMah2ksaba, kataTahalaqaz, saxeGeq, vefalNascePal6, vefalT2banuL6da } from "../../skek2/pudal/hamaz.js";
import { kf2M7xCakamaha } from "../../skek2/w2ta/m7x/cakamaha.js";
import { M7XOXEMANI } from "../../skek2/w2ta/m7x/vop2.js";
import { tlak2Fe1af, k2reiFe1afCatahaq } from "../../skek2/pudal/xa3e/fe1af/g2b2.js";
import { tlak2Fkohne } from "../../skek2/pudal/xa3e/fkohne.js";
import { tlak2Fkopse } from "../../skek2/pudal/xa3e/fkopse.js";
import type { S2qena } from "../../skek2/pudal/hamaz.js";
import type { Bal2Qoxa } from "../../skek2/p6kpu/mapqoxa.js";
import { l6da, tikTsiikeNala } from "../nala/mut6q-soza.js";
import { tikKozuVasaka } from "../nala/kozu-vasaka.js";
import type { UrbaKanta } from "../nala/kaxte/hahunaq.js";
import { KEV2FE, kf2Kev2fe } from "../s2cel2f/kev2fe.js";
import { tlak2Kobe, kobeKant2, PLOSTEQ3AKAK } from "../tahaq/kobe.js";
import { kf2PaqkobeKanta } from "../tahaq/paqkobe.js";
import { kf2S2k6h6B2d2, type S2k6h6B2d2Hasukf2qani } from "../tahaq/s2k6h6-b2d2.js";
import { tboS2k6h6, type S2k6h6Raqa } from "../nala/s2k6h6.js";
import type { VepaqSpec } from "../../skek2/hapaq/satalaj/hahunaq.js";
import type { Bal2 } from "../tahaq/k6liq-bal2.js";
import type { Vop2kekai } from "../s2cel2f/vop2kekai.js";
import type { S2qenaHaba } from "../s2cel2f/qa3aq.js";
import { kf2HerbaHamasurok } from "./fe1af-hamasurok.js";
import type { Caxlefkakai, S2k61o } from "./caxlefkakai.js";
import type { Masax2z } from "./masax2z.js";
import { kf2PiedanS2k61o } from "./kata.js";
import type { PiedaNala } from "./kata.js";
import { kf2Katama } from "./loq.js";
import { kf2Ku3ama } from "./c2h2.js";
import type { Kanuanto } from "./s2kaj2.js";
import type { CsaraKsirani } from "./csara-ksirani.js";
import type { M7xKama } from "./m7x-kama.js";
import type { S2hac2 } from "./s2hac2.js";
import type { Fu36Raqa } from "./fu36-raqa.js";
import type { Supknu } from "./supknu.js";
import type { Zegeni } from "./zegeni.js";
import { veb6qaiSef4Qena } from "../../skek2/p6kpu/haweh2.js";
import { catsaraSwikezRaqa } from "../../skek2/bole/swikez/cagaqi.js";
import { tikHakaxte, tsekePlanedaMondo } from "../mut6q-havop2/3ohk2ni52sai.js";
import { HEKE, tbo } from "../k2fe/s2cax2l.js";
import { KUQAKA5IK, k2reiKuqa, kuqaKanta, kuqaLaqazisai } from "../../skek2/p6kpu/kuqa-kozu.js";
import { SEXILAQN2K } from "../nala/qox2n2k/sexi-qox2n2k.js";
import { kf2Catu5ek3oheni } from "../tahaq/3ohk2ni52sai.js";
import { SAPSE1IKUFU, L2HASAPSE1I, P6ZUKPUF2 } from "../tahaq/scena/cak2p2.js";

let kaxteKeshv: { ofsX: number; ofsZ: number; plosteq: number }[] | null = null;
function tsekeKaxte( pukazSefini: number, pukazL6da: number ): boolean {
  if ( kaxteKeshv === null ) {
    kaxteKeshv = tikHakaxte().map(hakaxte => {
      const vepat6ni = hakaxte.k6liqPal6 === "kvar" ? 0o4000 : 0o3000;
      return { ofsX: hakaxte.ofsX, ofsZ: hakaxte.ofsZ,
        plosteq: hakaxte.k6liqPal6 === "sexi" ? SEXILAQN2K * 0o3/0o2 : ( hakaxte.ptaluPal6 + 0o1 ) * vepat6ni + 0o2000 };
    });
  }
  for ( const hakaxte of kaxteKeshv ) {
    if ( Math.abs(pukazSefini - hakaxte.ofsX) + Math.abs(pukazL6da - hakaxte.ofsZ) <= hakaxte.plosteq ) return true;
  }
  return false;
}

export interface TahalaqazHasukf2qani {
  qa5esc2: HTMLCanvasElement;
  b6tem2Kfe: HTMLElement;
  k2fcakuk: THREE.WebGLRenderer;
  catahaq: THREE.PerspectiveCamera;
  qena: THREE.Scene;
  hakama: OrbitControls;
  p6zukPlosteq: number;
  masax2z: Masax2z;
  ca3aq: Record<string, boolean>;
  tsekeSahax: () => boolean;
  s2qena: S2qena;
  bal2: Bal2;
  caxlefkakai: Caxlefkakai;
  vop2kekai: Vop2kekai;
  nala: UrbaKanta;
  kanuanto: Kanuanto;
  tlak2Q21o: ( stih2: number ) => void;
  tlak2Sexaz: () => void;
  tlak2Hunanu: ( pukazSefini: number, pukazL6da: number ) => boolean;
  k2reiK2fcakuk: () => void;
  bal2Qoxa: Bal2Qoxa;
  bal2Pal6: number;
  hapat6: PiedaNala;
  vefalSoqte: () => S2qenaHaba;
  csara: CsaraKsirani;
  zegeni: Zegeni;
  m7xKama: M7xKama;
  s2hac2: S2hac2;
  fu36Raqa: Fu36Raqa;
  supknu: Pick<Supknu, "ku3aPaq" | "eliriC2h2">;
  hacana: Pick<S2k6h6B2d2Hasukf2qani, "suna" | "hacana" | "sunaSprajto" | "hahamaz">;
}

export interface Tahalaqaz {
  tahalaqaz(): void;
}

export function kf2Tahalaqaz( hasukf2qani: TahalaqazHasukf2qani ): Tahalaqaz {
  const {
    qa5esc2, b6tem2Kfe,
    k2fcakuk, catahaq, qena, hakama, p6zukPlosteq,
    masax2z, ca3aq, tsekeSahax,
    s2qena, bal2, caxlefkakai, vop2kekai,
    nala, kanuanto, tlak2Q21o, tlak2Sexaz, tlak2Hunanu, k2reiK2fcakuk,
    bal2Qoxa, bal2Pal6, hapat6,
    vefalSoqte, csara, zegeni, m7xKama, s2hac2, fu36Raqa, supknu, hacana,
  } = hasukf2qani;
  const {
    k6siVop2, k6siNordOrienta, s2xuru, knat6keqanuTsasa, hapaga, tp2kaPaga, hatemek,
    tsijeKanta, f2m2Kanta, hanpco, c2h2Kanta, xipo,
  } = nala;

// ⟪ ſɭᴜ ſןᴜ 📃 ⟫

  if ( ( import.meta as unknown as { env?: { DEV?: boolean } } ).env?.DEV === true ) {
    Object.assign(vop2kekai, {
      hakama, masax2z,
      tlak2( pukazSefini: number, pukazHal6da: number, pukazL6da: number, h6kuni = 0o3000, h2li = 0o2000 ): void {
        masax2z.supknu = "h2se";
        masax2z.raqa.set(pukazSefini, pukazHal6da, pukazL6da);
        hakama.target.set(pukazSefini, pukazHal6da, pukazL6da);
        catahaq.position.set(pukazSefini + h6kuni, pukazHal6da + h2li, pukazL6da + h6kuni);
        hakama.update();
      },
    });
  }

  const pieda = kf2PiedanS2k61o();
  const promenanto = kf2Katama({
    masax2z, pieda, nala, hapat6, ca3aq, tsekeSahax,
    csara, zegeni, m7xKama, s2hac2, ku3aPaq: supknu.ku3aPaq, bal2Qoxa, bal2Pal6, tboRaqa,
  });
  const internanto = kf2Ku3ama({
    masax2z, pieda, c2h2: c2h2Kanta, hapat6, ca3aq, csara, zegeni, m7xKama, eliriC2h2: supknu.eliriC2h2,
  });

  const castih2Kanta = new THREE.Timer();
  castih2Kanta.connect(document);
  let kol2S2tani = false;
  let tahalaqazN2k = 0o0;
  let radaraN2k = 0o0;
  let hunanuN2k = 0o0;
  let lampaN2k = 0o0;
  const _3oheni = kf2Catu5ek3oheni({ cak2p2Kufu: SAPSE1IKUFU, l2haSapse1i: L2HASAPSE1I, p6zukPuf2: P6ZUKPUF2 });
  const kev2fe = KEV2FE ? kf2Kev2fe(k2fcakuk, qena, masax2z) : null;
  const paqkobe = kf2PaqkobeKanta(k2fcakuk, nala.knasukf2qdalai.map(mura => mura.userData.spec as VepaqSpec),
    kobeKant2(), [
      ...hanpco.map(({ hate }) => ( { hate, l6da: 0o100, ka5ik: 0o140 } )),
      ...hapaga.hapaga.map(({ hate2 }) => ( { hate: hate2, l6da: 0o0, ka5ik: 0o200 } )),
    ]);
  vop2kekai.paqkobe = paqkobe;
  const s2k6h6B2d2 = tsekePlanedaMondo() ? kf2S2k6h6B2d2({ k2fcakuk, qena, catahaq, ...hacana }) : null;
  const LAQAZIKUBA = new THREE.Frustum();
  const LAQAZIQOX2N2K = new THREE.Matrix4();
  const LAQAZITSIIKE2 = 0o7000 * 0o7000;
  const S2XURUTSIIKE2 = 0o3000 * 0o3000;
  const HAKAMAC2W2Q = new THREE.Vector3();
  const HAKAMAKANTA = new THREE.Vector3();
  const HAKAMAKOZU = new THREE.Vector3(0o0, 0o1, 0o0);
  const HAKAMATAHALAQAZ = new THREE.Vector3();
  const HAKAMATAFKAQ = hakama.maxPolarAngle, HAKAMATAFKAQSEXAZ = Math.PI * 0o7/0o10;
  const HAKAMAPSAZ = 0o200, HAKAMASEHENIH6KUNI = 0o10000;

  let cafasVahakani = innerWidth, cafasL6da = innerHeight, cak2p2P6zuk = devicePixelRatio;
  const tlak2Cafas = (): void => {
    cafasVahakani = innerWidth; cafasL6da = innerHeight; cak2p2P6zuk = devicePixelRatio;
  };
  window.addEventListener("resize", tlak2Cafas);

  let b6tem2L2ha = !b6tem2Kfe.classList.contains("laqazi");
  new MutationObserver(() => {
    b6tem2L2ha = !b6tem2Kfe.classList.contains("laqazi");
  }).observe(b6tem2Kfe, { attributes: true, attributeFilter: [ "class" ] });

// ⟪ ſɭᴜ ſןᴜ 📃 ⟫
  function vepaqS2k61o(): S2k61o {
    const { haba } = vefalSoqte();
    const s2tani = masax2z.surS2tani;
    let raqaHal6da = masax2z.raqa.y;
    if ( s2tani ) {
      raqaHal6da = s2tani.kozunuHal6da + 0o14;
    }
    return {
      x: masax2z.raqa.x, y: raqaHal6da, z: masax2z.raqa.z,
      c2w2q: masax2z.c2w2q,
      vaxafa: s2tani ? Math.abs(s2tani.seheni) : masax2z.supknu === "h2se" ? 0o0 : pieda.vaxafa,
      kula: pieda.kula,
      kulaTabe: pieda.kulaTabe,
      qun2: pieda.qun2,
      vejaqo: masax2z.vejaqo,
      surKanuo: s2tani !== null,
      c2h2: masax2z.supknu === "c2h2" && masax2z.sukf2qitaSpec ? `${Math.round(masax2z.sukf2qitaSpec.x)}|${Math.round(masax2z.sukf2qitaSpec.z)}` : "",
      kmaknu: masax2z.supknu,
      haba,
    };
  }

  const { lap2l: lap2lHerbaHamasurok } = kf2HerbaHamasurok({
    hat6keqSak: hanpco, hapaga,
    masax2z: () => masax2z.raqa,
    tsekeVaxafaKata: () => masax2z.supknu === "kata" && !masax2z.surS2tani,
  });

  function k2fKol2(): void {
    kol2S2tani = true;
    tahalaqazN2k++;
  }

  function s2tosax(): void {
    if ( document.hidden ) return;
    kol2S2tani = false;
    castih2Kanta.reset();
    _3oheni.s2tosax();
    if ( !bal2.tsekeSax0ba() ) void bal2.sax0ba();
    tahalaqaz();
  }

  function tahalaqaz(): void {
    if ( document.hidden ) { k2fKol2(); return; }
    _3oheni.catsaraKsaba(document.hasFocus());
    const tahalaqazRuva = ++tahalaqazN2k;
    const catutˬek = ( tif: number ): void => {
      if ( kol2S2tani || tahalaqazRuva !== tahalaqazN2k ) return;
      requestAnimationFrame(catutˬek);
      if ( !_3oheni.tsekeK2fCafas(tbo(tif)) ) return;
      pieda.nascePal6 = vefalNascePal6(s2qena);
      masax2z.t2banuL6da = vefalT2banuL6da(s2qena);
      k2fCafas();
    };
    requestAnimationFrame(catutˬek);
  }

  document.addEventListener("visibilitychange", () => {
    if ( document.hidden ) { k2fKol2(); return; }
    tlak2Cafas();
    s2tosax();
  });
  window.addEventListener("blur", () => _3oheni.catsaraKsaba(false));
  window.addEventListener("focus", () => _3oheni.catsaraKsaba(true));
  window.addEventListener("pagehide", k2fKol2);
  window.addEventListener("pageshow", s2tosax);
  qa5esc2.addEventListener("webglcontextlost", ( e ) => {
    e.preventDefault();
    k2fKol2();
  });
  qa5esc2.addEventListener("webglcontextrestored", () => {
    castih2Kanta.reset();
    tlak2Cafas();
    k2reiK2fcakuk();
    s2tosax();
  });

  // ⟨ ɽ͑ʃ'ᴜ ſ͕ɭᴜ ʌ j͑ʃɹ ſɭэ ֭ſɭэ 📃 ⟩
  function tboMasax2z(): void {
    if ( !s2k6h6B2d2 || masax2z.supknu === "c2h2" || masax2z.vejaqo ) return;
    const saxe = masax2z.supknu === "h2se" ? hakama.target : masax2z.surS2tani ?? masax2z.raqa;
    const s2k6h6 = tboS2k6h6(saxe.x, saxe.z);
    if ( s2k6h6.raqa !== saxe.x || s2k6h6.kaq !== saxe.z ) tboRaqa(saxe, s2k6h6);
  }

  function tboRaqa( saxe: { x: number; z: number }, s2k6h6: S2k6h6Raqa ): void {
    const s2tani = masax2z.surS2tani, saxeRaqa = saxe.x, saxeKaq = saxe.z;
    const k6ne = s2k6h6.basabo ? -0o1 : 0o1;
    const hac2w2q = new Set<{ x: number; z: number }>([ masax2z.raqa, hakama.target, catahaq.position ]);
    if ( s2tani ) hac2w2q.add(s2tani);
    for ( const oxemani of hac2w2q ) {
      oxemani.x = s2k6h6.raqa + ( oxemani.x - saxeRaqa ) * k6ne;
      oxemani.z = s2k6h6.kaq + ( oxemani.z - saxeKaq ) * k6ne;
    }
    hunanuN2k = -0o1;
    if ( !s2k6h6.basabo ) return;
    masax2z.c2w2q += Math.PI;
    masax2z.catahaqC2w2q += Math.PI;
    promenanto.basabo();
    if ( s2tani ) { s2tani.c2w2q += Math.PI; s2tani.vx = -s2tani.vx; s2tani.vz = -s2tani.vz; }
  }

  let swikezTif = 0o0;
  function k2fCafas(): void {
    castih2Kanta.update();
    const deltaTifQoxa = castih2Kanta.getDelta() * HEKE;
    const deltaTif = Math.min(deltaTifQoxa, 0o63/0o1000);
    const stih2 = castih2Kanta.getElapsed() * HEKE;
    kev2fe?.saxe(stih2);

    const qa5esc2P6zuk = Math.min(cak2p2P6zuk, p6zukPlosteq) * _3oheni.p6zukani * ( kev2fe?.p6zukani() ?? 0o1 );
    if ( qa5esc2.width !== Math.floor(cafasVahakani * qa5esc2P6zuk) || qa5esc2.height !== Math.floor(cafasL6da * qa5esc2P6zuk) ) {
      catahaq.aspect = cafasVahakani / cafasL6da; catahaq.updateProjectionMatrix();
      k2fcakuk.setPixelRatio(qa5esc2P6zuk);
      k2fcakuk.setSize(cafasVahakani, cafasL6da);
    }

    tlak2Q21o(stih2);
    lampaN2k = ( lampaN2k + 0o1 ) & 0o1;
    if ( lampaN2k === 0o0 ) tahalaqazHxeuxfa(tsijeKanta, stih2, catahaq.position.x, catahaq.position.z, PLOSTEQ3AKAK);
    if ( k6siVop2 ) tlak2Stih21asa(k6siVop2, stih2);
    if ( k6siNordOrienta ) tlak2Stih21asa(k6siNordOrienta, stih2);
    if ( s2xuru ) tlak2Stih21asa(s2xuru, stih2);
    if ( knat6keqanuTsasa ) tlak2Stih21asa(knat6keqanuTsasa, stih2);
    tlak2Hapaga(hapaga, stih2);
    tlak2Tp2kaNala(tp2kaPaga, stih2);
    tlak2Hatemek(hatemek, stih2);
    tlak2Fkohne(stih2);
    tlak2Fkopse(stih2);
    if ( xipo ) tahalaqazKrasesxagxa(xipo, stih2, false);

// ⟪ ſɭᴜ ſןᴜ 📃 ⟫
    tboMasax2z();
    s2hac2.tlak2();
    promenanto.tona(deltaTif, stih2);
    internanto.tona(deltaTif, stih2);
    kanuanto.tona(deltaTif, stih2);

    if ( stih2 - swikezTif > 0o104/0o100 ) {
      swikezTif = stih2;
      catsaraSwikezRaqa(tsekeKaxte(masax2z.raqa.x, masax2z.raqa.z));
    }

    catahaq.updateMatrixWorld();
    fu36Raqa.tlak2();
    LAQAZIKUBA.setFromProjectionMatrix(LAQAZIQOX2N2K.multiplyMatrices(catahaq.projectionMatrix, catahaq.matrixWorldInverse));
    for ( const hat6keq of hanpco ) {
      if ( !hat6keq.hate.visible ) continue;
      const raqa = hat6keq.hate.position;
      // ſɭɹʞ ʌ ֭ſɭw }ʃᴜ }ʃw ⟅
      const laqazi = ( raqa.distanceToSquared(catahaq.position) < LAQAZITSIIKE2
        || kuqaLaqazisai(LAQAZIKUBA, raqa.x, raqa.z, 0o1000, masax2z.supknu === "h2se" ? hakama.target : catahaq.position) )
        && ( hat6keq.hate.userData.paqkobe !== true || raqa.distanceToSquared(catahaq.position) < LAQAZITSIIKE2 );
      // ⟨ ſ͔ɭɔȝ ʌ j͑ʃɔ ֭ſɭᴜ ŋᷠᴜƴ 📃 ⟩
      if ( laqazi && hat6keq.kol2 <= deltaTif && Math.random() < 0o1/0o4 ) {
        const vop2 = M7XOXEMANI[Math.floor(Math.random() * M7XOXEMANI.length)];
        saxeGeq(hat6keq, kf2M7xCakamaha(vop2), vop2.key.startsWith("tla"), 0o0);
        hat6keq.natakatomasai.copy(raqa);
        hat6keq.kol2 = 0o12;
      }
      kataMah2ksaba(hat6keq, deltaTif, stih2, ( sefini, kaq ) => l6da(sefini, kaq) + tikKozuVasaka(sefini, kaq), hapat6.hasap2.k6h6TeruHal6da, laqazi,
        raqa.distanceToSquared(catahaq.position) < S2XURUTSIIKE2);
    }

    if ( masax2z.supknu === "kata" && !masax2z.surS2tani && masax2z.seheni > 0o1/0o100 ) {

      const HAT6KEQVAH2PLOSTEQ = 0o70 * 0o70;
      const HAPAGAVAH2PLOSTEQ = 0o50 * 0o50;
      const VAHAKANI2PUF2 = ( 0o1/0o200 ) * ( 0o1/0o200 );
      for ( const hat6keq of hanpco ) {
        if ( !hat6keq.hate.visible ) continue;
        const { x: hateRaqa, z: hateKaq } = hat6keq.hate.position;
        const tsiike = tikTsiikeNala(hateRaqa, hateKaq, masax2z.raqa.x, masax2z.raqa.z), k6ne = tsiike.basabo ? -0o1 : 0o1;
        const h6kuniSefini = masax2z.raqa.x - tsiike.raqa;
        const h6kuniL6da = masax2z.raqa.z - tsiike.kaq;
        const vahakani2 = h6kuniSefini * h6kuniSefini + h6kuniL6da * h6kuniL6da;
        if ( vahakani2 >= HAT6KEQVAH2PLOSTEQ || vahakani2 <= VAHAKANI2PUF2 ) continue;
        const vahakani = Math.sqrt(vahakani2);
        const puf2 = ( 0o70 - vahakani ) * 0o1/0o2 / vahakani;
        masax2z.raqa.x += h6kuniSefini * puf2;
        masax2z.raqa.z += h6kuniL6da * puf2;
        hat6keq.hate.position.x -= h6kuniSefini * puf2 * k6ne;
        hat6keq.hate.position.z -= h6kuniL6da * puf2 * k6ne;
      }
      for ( const hapaq of hapaga.hapaga ) {
        if ( !hapaq.hate2.visible ) continue;
        const tsiike = tikTsiikeNala(hapaq.hate2.position.x, hapaq.hate2.position.z, masax2z.raqa.x, masax2z.raqa.z);
        const h6kuniSefini = masax2z.raqa.x - tsiike.raqa;
        const h6kuniL6da = masax2z.raqa.z - tsiike.kaq;
        const vahakani2 = h6kuniSefini * h6kuniSefini + h6kuniL6da * h6kuniL6da;
        if ( vahakani2 >= HAPAGAVAH2PLOSTEQ || vahakani2 <= VAHAKANI2PUF2 ) continue;
        const vahakani = Math.sqrt(vahakani2);
        const puf2 = ( 0o50 - vahakani ) / vahakani;
        masax2z.raqa.x += h6kuniSefini * puf2;
        masax2z.raqa.z += h6kuniL6da * puf2;
      }
    }

// ⟪ ſɭᴜ ſןᴜ 📃 ⟫
    if ( caxlefkakai.kxe ) {
      caxlefkakai.sendi(vepaqS2k61o);
      caxlefkakai.tahalaqaz(deltaTif, stih2);
    }

    masax2z.kameraH6kuni += ( masax2z.celH6kuni - masax2z.kameraH6kuni ) * Math.min(0o1, deltaTif * 0o36/0o10);
    if ( masax2z.celH6kuni < 0o4 ) masax2z.kameraH6kuni = 0o0;
    const vidasHat6keq = masax2z.kameraH6kuni > 0o4 && ( masax2z.supknu === "kata" || masax2z.supknu === "c2h2" );
    s2qena.hate.visible = vidasHat6keq;
    if ( masax2z.surS2tani ) masax2z.surS2tani.kfez.visible = !vidasHat6keq;
    if ( vidasHat6keq ) {
      const s2tani = masax2z.surS2tani;
      if ( !s2tani ) s2qena.hate.position.set(masax2z.raqa.x, masax2z.raqa.y, masax2z.raqa.z);
      s2qena.hate.rotation.y = Math.atan2(-Math.sin(masax2z.c2w2q), -Math.cos(masax2z.c2w2q));
      const { vejaqo } = masax2z;
      if ( s2tani ) kataKaj2(s2qena, s2tani, stih2, deltaTif);
      else kataTahalaqaz(s2qena, {
        stih2H6kuni: deltaTif, stih2, vaxafa: pieda.vaxafa, xafanitapu: pieda.xafanitapu,
        qun2: pieda.qun2, l6daK6h6: masax2z.seheniY, kula: pieda.kula, kulaTabe: pieda.kulaTabe,
        vejaqo: vejaqo !== null, vejaqoL6da: vejaqo?.l6da, vejaqoPukaz: vejaqo?.pukaz, vejaqoKa5ik: vejaqo?.raqa.ka5ik, vejaqoS2sabo: vejaqo?.raqa.s2sabo,
      });
    } else {
      s2qena.tahalaqazS2k61o.saxe = true;
    }
    if ( masax2z.supknu === "c2h2" ) tlak2C2h2(c2h2Kanta, stih2);

    f2m2Kanta.ce3eVop2.value = stih2;

    const bal2C2w2qSefini = masax2z.supknu === "kata" ? -Math.sin(masax2z.c2w2q) : hakama.target.x - catahaq.position.x;
    const bal2C2w2qL6da = masax2z.supknu === "kata" ? -Math.cos(masax2z.c2w2q) : hakama.target.z - catahaq.position.z;
    const hakaxteSefini = masax2z.supknu === "h2se" ? hakama.target.x : masax2z.raqa.x;
    const hakaxteL6da = masax2z.supknu === "h2se" ? hakama.target.z : masax2z.raqa.z;
    bal2.tlak2(bal2C2w2qSefini, bal2C2w2qL6da, hakaxteSefini, hakaxteL6da);

    if ( k2fcakuk.shadowMap.enabled ) {
      const vaxafa = masax2z.seheni > 0o1/0o100;
      const hunanuQapahak = vaxafa ? ( deltaTif > 0o42/0o1000 ? 0o10 : 0o4 ) : 0o40;
      hunanuN2k = ( hunanuN2k + 0o1 ) % hunanuQapahak;
      if ( hunanuN2k === 0o0 ) {
        const hunanuVaxafa = tlak2Hunanu(hakaxteSefini, hakaxteL6da);
        if ( hunanuVaxafa || !vaxafa ) k2fcakuk.shadowMap.needsUpdate = true;
      }
    }
    tsijeKanta.panaiTsije(hakaxteSefini, hakaxteL6da);

    const kuqaSost2 = masax2z.supknu === "h2se" ? hakama.target : catahaq.position;
    k2reiKuqa(catahaq, kuqaSost2);
    const hasost2 = masax2z.supknu === "c2h2" ? [] : s2k6h6B2d2?.tlak2(Math.max(PLOSTEQ3AKAK, kuqaKanta.tafkaq * KUQAKA5IK), kuqaKanta) ?? [];
    if ( masax2z.supknu !== "c2h2" ) {
      const kameraSefini = kuqaKanta.raqa, kameraL6da = kuqaKanta.kaq;
      tlak2Fe1af(stih2, kameraSefini, kameraL6da, lap2lHerbaHamasurok(kameraSefini, kameraL6da), hasost2);
    }
    if ( bal2.tsekeSax0ba() ) {
      if ( bal2.tsekeCe3e() ) {
        bal2.k2fPuf2Bal2();
      } else if ( b6tem2L2ha ) {
        radaraN2k = ( radaraN2k + 0o1 ) & 0o7;
        if ( radaraN2k === 0o0 ) bal2.k2fRadar();
      }
    }

    if ( masax2z.supknu === "h2se" ) {
      const tahalaqazSefini = ( ca3aq.KeyD ? 0o1 : 0o0 ) - ( ca3aq.KeyA ? 0o1 : 0o0 );
      const tahalaqazL6da = ( ca3aq.KeyS ? 0o1 : 0o0 ) - ( ca3aq.KeyW ? 0o1 : 0o0 );
      const tahalaqazHal6da = ( ca3aq.Space ? 0o1 : 0o0 ) - ( ca3aq.KeyC ? 0o1 : 0o0 );
      if ( tahalaqazSefini || tahalaqazL6da || tahalaqazHal6da ) {
        const kameraC2w2q = HAKAMAC2W2Q;
        catahaq.getWorldDirection(kameraC2w2q);
        kameraC2w2q.y = 0o0; kameraC2w2q.normalize();
        const hakamaKanta = HAKAMAKANTA.crossVectors(kameraC2w2q, HAKAMAKOZU).normalize();
        const seheni = 0o1700 * deltaTif * Math.max(0o1, catahaq.position.distanceTo(hakama.target) / HAKAMASEHENIH6KUNI);
        const tahalaqazKanta = HAKAMATAHALAQAZ.set(0o0, 0o0, 0o0)
          .addScaledVector(hakamaKanta, tahalaqazSefini * seheni)
          .addScaledVector(kameraC2w2q, -tahalaqazL6da * seheni);
        tahalaqazKanta.y = tahalaqazHal6da * seheni;
        hakama.target.add(tahalaqazKanta);
        catahaq.position.add(tahalaqazKanta);
      }
      const hakamaH6kuni = catahaq.position.distanceTo(hakama.target);
      const catahaqPsaz = Math.max(l6da(catahaq.position.x, catahaq.position.z), 0o0) + HAKAMAPSAZ;
      hakama.maxPolarAngle = Math.max(HAKAMATAFKAQ, Math.min(HAKAMATAFKAQSEXAZ,
        Math.acos(Math.max(-0o1, Math.min(0o1, ( catahaqPsaz - hakama.target.y ) / hakamaH6kuni)))));
      hakama.update();
    }

// ⟪ ſɭᴜ ſןᴜ 📃 ⟫
    k2reiKuqa(catahaq, kuqaSost2);
    tlak2Sexaz();
    if ( masax2z.supknu !== "c2h2" ) tlak2Kobe(kuqaKanta.raqa, kuqaKanta.kaq, deltaTif, hasost2);

    veb6qaiSef4Qena(qena);

    paqkobe.tona(catahaq.position, masax2z.supknu !== "c2h2");
    if ( kev2fe?.tsekeQena() ?? true ) {
      const k2fQena = (): void => paqkobe.k2f(() => k2fcakuk.render(qena, catahaq));
      if ( s2k6h6B2d2 && hasost2.length > 0o0 ) s2k6h6B2d2.k2f(k2fQena, k2reiFe1afCatahaq);
      else k2fQena();
    }
    kev2fe?.koto();
    vop2kekai.k3ak2(_3oheni);
  }

  return { tahalaqaz };
}
