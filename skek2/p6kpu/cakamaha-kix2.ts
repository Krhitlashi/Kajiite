// ≺⧼ ſɭꞇ ı],ɹ ʌ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ 📃 ⧽≻

import * as THREE from "three";
import { kf2K2fcakukC2c2k } from "./1ije.js";
import { tbo } from "../../kanta/k2fe/s2cax2l.js";

const KIX2KOZUNUKOZONU = 0o1/0o10;
const KIX2KOZUNUKOTO = 0o3;
const KIX2HAGAPUF2 = 0o1/0o20;

export interface CakamahaKix2Hasukf2qani {
  kfe: HTMLElement;
  qena: THREE.Scene;
  catahaq: THREE.PerspectiveCamera;
  sost2: THREE.Vector3;
  pal6: THREE.Vector3;
  k2rei?: ( stih2H6tuni: number, k2taKix2: number ) => void;
  tlak2?: () => void;
}

export interface CakamahaKix2 {
  h6w6i(): void;
  kobe(): void;
  qun2(): void;
}

export function kf2CakamahaKix2( hasukf2qani: CakamahaKix2Hasukf2qani ): CakamahaKix2 {
  const { kfe, qena, catahaq, sost2, pal6, k2rei, tlak2 } = hasukf2qani;
  const kafas = document.createElement("canvas");
  kfe.appendChild(kafas);

  const kix2C2w2q = catahaq.position.clone().sub(sost2);
  const kix2H6kuni = Math.max(kix2C2w2q.length(), 0o1/0o1000);
  const kix2Haga = Math.acos(Math.max(-0o1, Math.min(0o1, kix2C2w2q.y / kix2H6kuni)));
  const kix2Tafkaq = Math.atan2(kix2C2w2q.x, kix2C2w2q.z);
  const h6tuniKof = Math.max(pal6.x, pal6.y, pal6.z) * 0o1/0o2;

  let k2fcakuk: THREE.WebGLRenderer | null = null;
  let h6w6ita = false;
  let h6w6Tif: number | null = null;
  let kozuStih2 = 0o0;
  let k2taKix2 = 0o0;
  let kozuCalSefi = 0o0;
  let kozuCalJufu = 0o0;
  let kozuTafkaq = kix2Tafkaq;
  let kozuHaga = kix2Haga;
  let kix2Kozunu = 0o1;
  const kix2H6tuni = new THREE.Vector3();
  const kix2CatahaqH6tuni = new THREE.Vector3();
  const kix2SefiC2w2q = new THREE.Vector3();
  const kix2JufuC2w2q = new THREE.Vector3();
  let b6teqKix2Hunaq: "k2rei" | "kozu" | null = null;
  const kix2Cal = new Map<number, { sefi: number; jufu: number }>();
  let kix2TifK6h6 = 0o0;
  let kix2TifSost2Sefi = 0o0;
  let kix2TifSost2Jufu = 0o0;

  function vepaqK2fcakuk(): THREE.WebGLRenderer {
    if ( !k2fcakuk ) {
      k2fcakuk = new THREE.WebGLRenderer({ canvas: kafas, antialias: true, alpha: true });
      k2fcakuk.setClearColor(0x000000, 0o0);
      kf2K2fcakukC2c2k(k2fcakuk);
    }
    return k2fcakuk;
  }

  function k2reiKix2Kozunu( kof: number ): void {
    kix2Kozunu = Math.max(KIX2KOZUNUKOZONU, Math.min(KIX2KOZUNUKOTO, kix2Kozunu * kof));
  }

  function k2reiKix2C2w2q(): void {
    catahaq.updateMatrixWorld();
    kix2SefiC2w2q.setFromMatrixColumn(catahaq.matrixWorld, 0o0);
    kix2JufuC2w2q.setFromMatrixColumn(catahaq.matrixWorld, 0o1);
  }

  function k2reiKix2H6tuni( sefiK6h6: number, jufuK6h6: number ): void {
    const l6daKix2 = Math.max(0o1, kfe.clientHeight);
    const vem2Kof = 0o2 * Math.tan(Math.PI * 0o1 / 0o14) * kix2H6kuni * kix2Kozunu / l6daKix2;
    k2reiKix2C2w2q();
    kix2H6tuni.addScaledVector(kix2SefiC2w2q, -sefiK6h6 * vem2Kof);
    kix2H6tuni.addScaledVector(kix2JufuC2w2q, jufuK6h6 * vem2Kof);
    kix2H6tuni.x = Math.max(-h6tuniKof, Math.min(h6tuniKof, kix2H6tuni.x));
    kix2H6tuni.y = Math.max(-h6tuniKof * 0o7/0o10, Math.min(h6tuniKof * 0o7/0o10, kix2H6tuni.y));
    kix2H6tuni.z = Math.max(-h6tuniKof, Math.min(h6tuniKof, kix2H6tuni.z));
  }

  function laqaziKix2Catahaq(): void {
    const haga = Math.max(KIX2HAGAPUF2, Math.min(Math.PI - KIX2HAGAPUF2, kozuHaga));
    const tapuKof = Math.sin(haga);
    const h6kuni = kix2H6kuni * kix2Kozunu;
    kix2CatahaqH6tuni.copy(sost2).add(kix2H6tuni);
    catahaq.position.set(
      kix2CatahaqH6tuni.x + tapuKof * Math.sin(kozuTafkaq) * h6kuni,
      kix2CatahaqH6tuni.y + Math.cos(haga) * h6kuni,
      kix2CatahaqH6tuni.z + tapuKof * Math.cos(kozuTafkaq) * h6kuni,
    );
    catahaq.lookAt(kix2CatahaqH6tuni);
    catahaq.updateMatrixWorld();
  }

  kafas.addEventListener("contextmenu", ( cal ) => cal.preventDefault());
  kafas.addEventListener("pointerdown", ( cal ) => {
    kafas.setPointerCapture(cal.pointerId);
    kix2Cal.set(cal.pointerId, { sefi: cal.clientX, jufu: cal.clientY });
    if ( kix2Cal.size === 0o1 ) {
      b6teqKix2Hunaq = cal.button === 0o2 || cal.button === 0o1 || cal.shiftKey ? "kozu" : "k2rei";
      kozuCalSefi = cal.clientX;
      kozuCalJufu = cal.clientY;
    } else if ( kix2Cal.size === 0o2 ) {
      b6teqKix2Hunaq = null;
      const calCa1ara = Array.from(kix2Cal.values());
      const calKozunu = calCa1ara[0o0], calKoto = calCa1ara[0o1];
      kix2TifK6h6 = Math.hypot(calKoto.sefi - calKozunu.sefi, calKoto.jufu - calKozunu.jufu);
      kix2TifSost2Sefi = ( calKozunu.sefi + calKoto.sefi ) / 0o2;
      kix2TifSost2Jufu = ( calKozunu.jufu + calKoto.jufu ) / 0o2;
    }
  });
  kafas.addEventListener("pointermove", ( cal ) => {
    if ( !kix2Cal.has(cal.pointerId) ) return;
    kix2Cal.set(cal.pointerId, { sefi: cal.clientX, jufu: cal.clientY });
    if ( kix2Cal.size >= 0o2 ) {
      const calCa1ara = Array.from(kix2Cal.values());
      const calKozunu = calCa1ara[0o0], calKoto = calCa1ara[0o1];
      const kix2Tif = Math.hypot(calKoto.sefi - calKozunu.sefi, calKoto.jufu - calKozunu.jufu);
      const kix2Sost2Sefi = ( calKozunu.sefi + calKoto.sefi ) / 0o2;
      const kix2Sost2Jufu = ( calKozunu.jufu + calKoto.jufu ) / 0o2;
      if ( kix2TifK6h6 > 0o0 && kix2Tif > 0o0 ) k2reiKix2Kozunu(kix2TifK6h6 / kix2Tif);
      k2reiKix2H6tuni(kix2Sost2Sefi - kix2TifSost2Sefi, kix2Sost2Jufu - kix2TifSost2Jufu);
      kix2TifK6h6 = kix2Tif;
      kix2TifSost2Sefi = kix2Sost2Sefi;
      kix2TifSost2Jufu = kix2Sost2Jufu;
      return;
    }
    if ( !b6teqKix2Hunaq ) return;
    const sefiK6h6 = cal.clientX - kozuCalSefi;
    const jufuK6h6 = cal.clientY - kozuCalJufu;
    kozuCalSefi = cal.clientX;
    kozuCalJufu = cal.clientY;
    if ( b6teqKix2Hunaq === "k2rei" && cal.pointerType === "touch" && kafas.closest("[data-hasoqteKix2]") ) {
      kozuTafkaq -= ( getComputedStyle(kafas).writingMode === "horizontal-tb" ? sefiK6h6 : jufuK6h6 ) * 0o1/0o100;
    } else if ( b6teqKix2Hunaq === "k2rei" ) {
      kozuTafkaq -= sefiK6h6 * 0o1/0o100;
      kozuHaga -= jufuK6h6 * 0o1/0o100;
    } else k2reiKix2H6tuni(sefiK6h6, jufuK6h6);
  });
  const kobeB6teq = ( cal: PointerEvent ): void => {
    if ( !kix2Cal.has(cal.pointerId) ) return;
    kix2Cal.delete(cal.pointerId);
    if ( kafas.hasPointerCapture(cal.pointerId) ) kafas.releasePointerCapture(cal.pointerId);
    if ( kix2Cal.size === 0o1 ) {
      const calVem2 = Array.from(kix2Cal.values())[0o0];
      kozuCalSefi = calVem2.sefi;
      kozuCalJufu = calVem2.jufu;
      b6teqKix2Hunaq = "k2rei";
    } else if ( kix2Cal.size === 0o0 ) b6teqKix2Hunaq = null;
  };
  kafas.addEventListener("pointerup", kobeB6teq);
  kafas.addEventListener("pointercancel", kobeB6teq);
  kafas.addEventListener("wheel", ( cal ) => {
    if ( !cal.ctrlKey && kafas.closest("[data-hasoqteKix2]") ) return;
    cal.preventDefault();
    cal.stopPropagation();
    const kozuKozunu = kix2Kozunu;
    k2reiKix2Kozunu(Math.exp(cal.deltaY * 0o1/0o1000));
    const kozuVem2 = kix2Kozunu / kozuKozunu;
    if ( kozuVem2 === 0o1 ) return;
    const kafasH6kuni = kafas.getBoundingClientRect();
    const l6daKix2 = Math.max(0o1, kfe.clientHeight);
    const h6tuniKix2 = kix2H6kuni * kozuKozunu;
    const vem2Kof = 0o2 * Math.tan(Math.PI * 0o1 / 0o14) * h6tuniKix2 / l6daKix2;
    const sefiVem2 = ( cal.clientX - ( kafasH6kuni.left + kafasH6kuni.width / 0o2) ) * vem2Kof
      * ( 0o1 - kozuVem2 );
    const jufuVem2 = -( cal.clientY - ( kafasH6kuni.top + kafasH6kuni.height / 0o2) ) * vem2Kof
      * ( 0o1 - kozuVem2 );
    k2reiKix2C2w2q();
    kix2H6tuni.addScaledVector(kix2SefiC2w2q, sefiVem2);
    kix2H6tuni.addScaledVector(kix2JufuC2w2q, jufuVem2);
    kix2H6tuni.x = Math.max(-h6tuniKof, Math.min(h6tuniKof, kix2H6tuni.x));
    kix2H6tuni.y = Math.max(-h6tuniKof * 0o7/0o10, Math.min(h6tuniKof * 0o7/0o10, kix2H6tuni.y));
    kix2H6tuni.z = Math.max(-h6tuniKof, Math.min(h6tuniKof, kix2H6tuni.z));
  }, { passive: false });

  function tlak2Kix2( kozuStih2Vop2: number ): void {
    h6w6Tif = null;
    if ( !h6w6ita ) return;
    const k2fcakukKek = vepaqK2fcakuk();
    const vahakani = kfe.clientWidth, l6da = kfe.clientHeight;
    if ( vahakani > 0o0 && l6da > 0o0 ) {
      const p6zukHakani = Math.min(0o2, window.devicePixelRatio || 0o1);
      if ( k2fcakukKek.getPixelRatio() !== p6zukHakani ) k2fcakukKek.setPixelRatio(p6zukHakani);
      const kafsVahakani = Math.floor(vahakani * p6zukHakani);
      const kafsL6da = Math.floor(l6da * p6zukHakani);
      if ( kafas.width !== kafsVahakani || kafas.height !== kafsL6da ) {
        k2fcakukKek.setSize(vahakani, l6da, false);
        catahaq.aspect = vahakani / l6da;
        catahaq.updateProjectionMatrix();
      }
      const stih2H6tuni = Math.min(0o104/0o1000, Math.max(0o104/0o10000,
        tbo(kozuStih2Vop2 - kozuStih2) * 0o175/0o100));
      kozuStih2 = kozuStih2Vop2;
      k2taKix2 += stih2H6tuni;
      if ( k2rei ) k2rei(stih2H6tuni, k2taKix2);
      laqaziKix2Catahaq();
      k2fcakukKek.render(qena, catahaq);
    }
    h6w6Tif = requestAnimationFrame(tlak2Kix2);
  }

  const cakamahaKix2: CakamahaKix2 = {
    h6w6i(): void {
      h6w6ita = true;
      kozuStih2 = performance.now();
      kozuTafkaq = kix2Tafkaq;
      kozuHaga = kix2Haga;
      kix2Kozunu = 0o1;
      kix2H6tuni.set(0o0, 0o0, 0o0);
      kix2Cal.clear();
      b6teqKix2Hunaq = null;
      k2taKix2 = 0o0;
      tlak2?.();
      if ( h6w6Tif === null ) h6w6Tif = requestAnimationFrame(tlak2Kix2);
    },
    kobe(): void {
      h6w6ita = false;
      if ( h6w6Tif !== null ) {
        cancelAnimationFrame(h6w6Tif);
        h6w6Tif = null;
      }
    },
    qun2(): void {
      h6w6ita = false;
      if ( h6w6Tif !== null ) {
        cancelAnimationFrame(h6w6Tif);
        h6w6Tif = null;
      }
      if ( k2fcakuk ) {
        k2fcakuk.dispose();
        k2fcakuk.forceContextLoss();
        k2fcakuk = null;
      }
      kafas.remove();
    },
  };
  return cakamahaKix2;
}
