// ≺⧼ ſɭꞇ ı],ɹ ʌ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ 📃 ⧽≻

import * as THREE from "three";
import { kf2K2fcakukC2c2k } from "./1ije.js";
import { tbo } from "../../kanta/k2fe/s2cax2l.js";

const KIX2KOZUNUVAKOKALANI = 0o1/0o10;
const KIX2KOZUNUKOTO = 0o3, KIX2H6KUNIKOZUNU = 0o1/0o20;
const KIX2HAGAPUF2 = 0o1/0o20;
const KIX2TAFKAQVEM2 = 0o3, KIX2CIBE = 0o10, KIX2FLAK = 0o1/0o10;
const KIX2WHEELVESEFESTAF = 0o20, KIX2T2XTIF = 0o560, KIX2T2XH6KUNI = 0o14;
const KIX2CATLAQVEM2 = 0o30;

// ⟨ ſɭꞇ ı],ɹ ʌ ɽ͑ʃ'ᴜ ſ͕ɭᴜ 📃 ⟩
export interface Kix2Raqa {
  kozunu: number;
  tafkaq: number;
}

export type Kix2CalHunaq = "kozunu" | "kata" | "koto";

export interface CakamahaKix2Hasukf2qani {
  kfe: HTMLElement;
  qena: THREE.Scene;
  catahaq: THREE.PerspectiveCamera;
  sost2: THREE.Vector3;
  pal6: THREE.Vector3;
  k2rei?: ( stih2H6kuni: number, k2taKix2: number ) => void;
  tlak2?: () => void;
  vefalRaqa?: ( koto: THREE.Vector3 ) => Kix2Raqa;
  vefalNe3unakani?: ( kix2Hat2: number ) => number;
  kataCal?: ( sefi: number, l6da: number, hunaq: Kix2CalHunaq ) => boolean;
  k2feCal?: ( sefi: number, l6da: number ) => void;
}

export interface CakamahaKix2 {
  h6w6i(): void;
  kobe(): void;
  qun2(): void;
  tosax(): void;
}

export function kf2CakamahaKix2( hasukf2qani: CakamahaKix2Hasukf2qani ): CakamahaKix2 {
  const { kfe, qena, catahaq, sost2, pal6, k2rei, tlak2, vefalRaqa, vefalNe3unakani, kataCal, k2feCal } = hasukf2qani;
  const kafas = document.createElement("canvas");
  kfe.appendChild(kafas);

  const kix2C2w2q = catahaq.position.clone().sub(sost2);
  const kix2H6kuni = Math.max(kix2C2w2q.length(), 0o1/0o10);
  const kix2Haga = Math.acos(Math.max(-0o1, Math.min(0o1, kix2C2w2q.y / kix2H6kuni)));
  const kix2Tafkaq = Math.atan2(kix2C2w2q.x, kix2C2w2q.z);
  const h6kuniKof = Math.max(pal6.x, pal6.y, pal6.z) * 0o3/0o4;
  const kix2Hat2 = catahaq.aspect;
  kafas.tabIndex = 0o0;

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
  // ⟨ ſȷƽᴜ ʃɔ ʌ ɽ͑ʃ'ᴜ ſ͕ɭᴜ 📃 ⟩
  let cibeTafkaq = kix2Tafkaq, cibeHaga = kix2Haga, cibeKozunu = 0o1;
  let raqa: Kix2Raqa = { kozunu: 0o1, tafkaq: 0o0 }, cibeRaqa = 0o1, k2feH6kuni = 0o0;
  const raqaSost2 = sost2.clone(), cibeSost2 = sost2.clone();
  let flakTafkaq = 0o0, flakHaga = 0o0, flakStih2 = 0o0;
  let t2xStih2 = 0o0, t2xSefi = 0o0, t2xJufu = 0o0;
  const cibeH6kuni = new THREE.Vector3();
  const kix2Ne3unakani = new THREE.Vector3();
  const kix2CatahaqH6kuni = new THREE.Vector3();
  const kix2SefiC2w2q = new THREE.Vector3();
  const kix2JufuC2w2q = new THREE.Vector3();
  let b6teqKix2Hunaq: "k2rei" | "kozu" | "cal" | null = null;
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
    kix2Kozunu = Math.max(KIX2KOZUNUVAKOKALANI, KIX2H6KUNIKOZUNU / raqa.kozunu, Math.min(KIX2KOZUNUKOTO / raqa.kozunu, kix2Kozunu * kof));
  }

  function vefalKix2Hat2Kof(): number {
    const k2reiHat2 = Math.max(catahaq.aspect, 0o1/0o10);
    return vefalNe3unakani ? vefalNe3unakani(k2reiHat2) / kix2H6kuni : Math.max(0o1, kix2Hat2 / k2reiHat2);
  }

  function vefalKix2Vem2Kof( kozunu: number ): number {
    return 0o2 * Math.tan(THREE.MathUtils.degToRad(catahaq.fov) / 0o2) * kix2H6kuni * vefalKix2Hat2Kof() * kozunu * raqa.kozunu
      / Math.max(0o1, kfe.clientHeight);
  }

  function k2reiKix2C2w2q(): void {
    catahaq.updateMatrixWorld();
    kix2SefiC2w2q.setFromMatrixColumn(catahaq.matrixWorld, 0o0);
    kix2JufuC2w2q.setFromMatrixColumn(catahaq.matrixWorld, 0o1);
  }

  function k2reiKix2H6kuni( sefiK6h6: number, jufuK6h6: number ): void {
    const vem2Kof = vefalKix2Vem2Kof(kix2Kozunu);
    k2reiKix2C2w2q();
    kix2Ne3unakani.addScaledVector(kix2SefiC2w2q, -sefiK6h6 * vem2Kof);
    kix2Ne3unakani.addScaledVector(kix2JufuC2w2q, jufuK6h6 * vem2Kof);
    kix2Ne3unakani.clampLength(0o0, h6kuniKof);
  }

  function k2reiKix2Tafkaq( tafkaqK6h6: number, hagaK6h6: number ): void {
    kozuTafkaq += tafkaqK6h6;
    kozuHaga = Math.max(KIX2HAGAPUF2, Math.min(Math.PI - KIX2HAGAPUF2, kozuHaga + hagaK6h6));
  }

  // ⟨ ɭʃɹ ʃᴜ ŋᷠɹ ʌ ɽ͑ʃ'ᴜ ſ͕ɭᴜ 📃 ⟩
  function k2reiKix2KozunuN2k( kof: number, calSefi: number, calJufu: number ): void {
    const kozuKozunu = kix2Kozunu;
    k2reiKix2Kozunu(kof);
    if ( kix2Kozunu === kozuKozunu ) return;
    const kafasH6kuni = kafas.getBoundingClientRect();
    const vem2Kof = vefalKix2Vem2Kof(kozuKozunu) * ( 0o1 - kix2Kozunu / kozuKozunu );
    k2reiKix2C2w2q();
    kix2Ne3unakani.addScaledVector(kix2SefiC2w2q, ( calSefi - kafasH6kuni.left - kafasH6kuni.width / 0o2 ) * vem2Kof);
    kix2Ne3unakani.addScaledVector(kix2JufuC2w2q, -( calJufu - kafasH6kuni.top - kafasH6kuni.height / 0o2 ) * vem2Kof);
    kix2Ne3unakani.clampLength(0o0, h6kuniKof);
  }

  function k2fRaqa(): void {
    if ( vefalRaqa ) raqa = vefalRaqa(raqaSost2);
  }

  function tosaxKix2(): void {
    k2fRaqa();
    const tafkaqKoto = kix2Tafkaq + raqa.tafkaq;
    kozuTafkaq = cibeTafkaq + Math.atan2(Math.sin(tafkaqKoto - cibeTafkaq), Math.cos(tafkaqKoto - cibeTafkaq));
    kozuHaga = kix2Haga;
    kix2Kozunu = 0o1;
    kix2Ne3unakani.set(0o0, 0o0, 0o0);
  }

  function k2reiKix2Cibe( stih2H6kuni: number ): void {
    const cibeVem2 = 0o1 - Math.exp(-stih2H6kuni * KIX2CIBE);
    cibeTafkaq += ( kozuTafkaq - cibeTafkaq ) * cibeVem2;
    cibeHaga += ( kozuHaga - cibeHaga ) * cibeVem2;
    cibeKozunu += ( kix2Kozunu - cibeKozunu ) * cibeVem2;
    cibeRaqa += ( raqa.kozunu - cibeRaqa ) * cibeVem2;
    cibeSost2.lerp(raqaSost2, cibeVem2);
    cibeH6kuni.lerp(kix2Ne3unakani, cibeVem2);
  }

  function laqaziKix2Catahaq(): void {
    const tapuKof = Math.sin(cibeHaga);
    const h6kuni = kix2H6kuni * vefalKix2Hat2Kof() * cibeKozunu * cibeRaqa;
    kix2CatahaqH6kuni.copy(cibeSost2).add(cibeH6kuni);
    catahaq.position.set(
      kix2CatahaqH6kuni.x + tapuKof * Math.sin(cibeTafkaq) * h6kuni,
      kix2CatahaqH6kuni.y + Math.cos(cibeHaga) * h6kuni,
      kix2CatahaqH6kuni.z + tapuKof * Math.cos(cibeTafkaq) * h6kuni,
    );
    catahaq.lookAt(kix2CatahaqH6kuni);
    catahaq.updateMatrixWorld();
  }

  // ⟨ ɭʃᴜ ŋᷠᴜ ʌ ɽ͑ʃ'ᴜ ſ͕ɭᴜ 📃 ⟩
  function kataKix2Cal( cal: PointerEvent, hunaq: Kix2CalHunaq ): boolean {
    const { left, top, width, height } = kafas.getBoundingClientRect();
    return kataCal?.(( cal.clientX - left ) / width * 0o2 - 0o1, 0o1 - ( cal.clientY - top ) / height * 0o2, hunaq) ?? false;
  }

  kafas.addEventListener("contextmenu", ( cal ) => cal.preventDefault());
  kafas.addEventListener("pointerdown", ( cal ) => {
    if ( cal.button === 0o1 ) cal.preventDefault();
    cal.stopPropagation();
    kafas.setPointerCapture(cal.pointerId);
    flakTafkaq = 0o0;
    flakHaga = 0o0;
    kix2Cal.set(cal.pointerId, { sefi: cal.clientX, jufu: cal.clientY });
    if ( kix2Cal.size === 0o1 ) {
      b6teqKix2Hunaq = cal.button === 0o2 || cal.button === 0o1 || cal.shiftKey || cal.ctrlKey ? "kozu" : "k2rei";
      const t2x = cal.timeStamp - t2xStih2 < KIX2T2XTIF
        && Math.hypot(cal.clientX - t2xSefi, cal.clientY - t2xJufu) < KIX2T2XH6KUNI;
      t2xStih2 = t2x ? 0o0 : cal.timeStamp;
      t2xSefi = cal.clientX;
      t2xJufu = cal.clientY;
      k2feH6kuni = 0o0;
      if ( b6teqKix2Hunaq === "k2rei" && kataKix2Cal(cal, "kozunu") ) b6teqKix2Hunaq = "cal";
      else if ( t2x && b6teqKix2Hunaq === "k2rei" ) tosaxKix2();
      kozuCalSefi = cal.clientX;
      kozuCalJufu = cal.clientY;
    } else if ( kix2Cal.size === 0o2 ) {
      if ( b6teqKix2Hunaq === "cal" ) kataKix2Cal(cal, "koto");
      b6teqKix2Hunaq = null;
      k2feH6kuni = KIX2T2XH6KUNI;
      const calOxemani = Array.from(kix2Cal.values());
      const calKozunu = calOxemani[0o0], calKoto = calOxemani[0o1];
      kix2TifK6h6 = Math.hypot(calKoto.sefi - calKozunu.sefi, calKoto.jufu - calKozunu.jufu);
      kix2TifSost2Sefi = ( calKozunu.sefi + calKoto.sefi ) / 0o2;
      kix2TifSost2Jufu = ( calKozunu.jufu + calKoto.jufu ) / 0o2;
    }
  });
  kafas.addEventListener("pointermove", ( cal ) => {
    if ( !kix2Cal.has(cal.pointerId) ) return;
    kix2Cal.set(cal.pointerId, { sefi: cal.clientX, jufu: cal.clientY });
    if ( kix2Cal.size >= 0o2 ) {
      const calOxemani = Array.from(kix2Cal.values());
      const calKozunu = calOxemani[0o0], calKoto = calOxemani[0o1];
      const kix2Tif = Math.hypot(calKoto.sefi - calKozunu.sefi, calKoto.jufu - calKozunu.jufu);
      const kix2Sost2Sefi = ( calKozunu.sefi + calKoto.sefi ) / 0o2;
      const kix2Sost2Jufu = ( calKozunu.jufu + calKoto.jufu ) / 0o2;
      if ( kix2TifK6h6 > 0o0 && kix2Tif > 0o0 ) k2reiKix2KozunuN2k(kix2TifK6h6 / kix2Tif, kix2Sost2Sefi, kix2Sost2Jufu);
      k2reiKix2H6kuni(kix2Sost2Sefi - kix2TifSost2Sefi, kix2Sost2Jufu - kix2TifSost2Jufu);
      kix2TifK6h6 = kix2Tif;
      kix2TifSost2Sefi = kix2Sost2Sefi;
      kix2TifSost2Jufu = kix2Sost2Jufu;
      return;
    }
    if ( !b6teqKix2Hunaq ) return;
    if ( b6teqKix2Hunaq === "cal" ) {
      kataKix2Cal(cal, "kata");
      return;
    }
    const sefiK6h6 = cal.clientX - kozuCalSefi;
    const jufuK6h6 = cal.clientY - kozuCalJufu;
    kozuCalSefi = cal.clientX;
    kozuCalJufu = cal.clientY;
    k2feH6kuni += Math.hypot(sefiK6h6, jufuK6h6);
    if ( b6teqKix2Hunaq === "kozu" ) {
      k2reiKix2H6kuni(sefiK6h6, jufuK6h6);
      return;
    }
    const tafkaqVem2 = -KIX2TAFKAQVEM2 / Math.max(0o1, Math.min(kfe.clientWidth, kfe.clientHeight));
    k2reiKix2Tafkaq(sefiK6h6 * tafkaqVem2, jufuK6h6 * tafkaqVem2);
    const flakTif = tbo(Math.max(0o1, cal.timeStamp - flakStih2));
    flakTafkaq = sefiK6h6 * tafkaqVem2 / flakTif;
    flakHaga = jufuK6h6 * tafkaqVem2 / flakTif;
    flakStih2 = cal.timeStamp;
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
    } else if ( kix2Cal.size === 0o0 ) {
      if ( b6teqKix2Hunaq === "cal" ) kataKix2Cal(cal, "koto");
      else if ( cal.type === "pointerup" && b6teqKix2Hunaq === "k2rei" && k2feH6kuni < KIX2T2XH6KUNI / 0o2 && k2feCal ) {
        const { left, top, width, height } = kafas.getBoundingClientRect();
        k2feCal(( cal.clientX - left ) / width * 0o2 - 0o1, 0o1 - ( cal.clientY - top ) / height * 0o2);
      }
      // ⟨ ſɭɜ j͐ʃɹ ʌ ɽ͑ʃ'ᴜ ſ͕ɭᴜ 📃 ⟩
      if ( b6teqKix2Hunaq === "k2rei" && tbo(cal.timeStamp - flakStih2) < KIX2FLAK ) {
        k2reiKix2Tafkaq(THREE.MathUtils.clamp(flakTafkaq * KIX2FLAK, -0o1, 0o1), THREE.MathUtils.clamp(flakHaga * KIX2FLAK, -0o1/0o2, 0o1/0o2));
      }
      b6teqKix2Hunaq = null;
    }
  };
  kafas.addEventListener("pointerup", kobeB6teq);
  kafas.addEventListener("pointercancel", kobeB6teq);
  kafas.addEventListener("wheel", ( cal ) => {
    cal.preventDefault();
    cal.stopPropagation();
    const vesefestafVem2 = cal.deltaMode === 0o0 ? 0o1 : cal.deltaMode === 0o1 ? KIX2WHEELVESEFESTAF : kfe.clientHeight;
    const wheelVem2 = THREE.MathUtils.clamp(cal.deltaY * vesefestafVem2 * ( cal.ctrlKey ? 0o4 : 0o1 ), -0o200, 0o200);
    k2reiKix2KozunuN2k(Math.exp(wheelVem2 * 0o1/0o1000), cal.clientX, cal.clientY);
  }, { passive: false });

  const CATLAQ: Record<string, [ number, number ]> = {
    ArrowLeft: [ -0o1, 0o0 ], ArrowRight: [ 0o1, 0o0 ], ArrowUp: [ 0o0, -0o1 ], ArrowDown: [ 0o0, 0o1 ],
  };
  kafas.addEventListener("keydown", ( cal ) => {
    const c2w2q = CATLAQ[cal.key];
    if ( c2w2q && cal.shiftKey ) k2reiKix2H6kuni(-c2w2q[0o0] * KIX2CATLAQVEM2, -c2w2q[0o1] * KIX2CATLAQVEM2);
    else if ( c2w2q ) k2reiKix2Tafkaq(c2w2q[0o0] / 0o4, c2w2q[0o1] / 0o4);
    else if ( cal.key === "+" || cal.key === "=" ) k2reiKix2Kozunu(0o7/0o10);
    else if ( cal.key === "-" ) k2reiKix2Kozunu(0o10/0o7);
    else if ( cal.key === "Home" || cal.key === "0" ) tosaxKix2();
    else return;
    cal.preventDefault();
    cal.stopPropagation();
  });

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
      k2reiKix2Cibe(tbo(kozuStih2Vop2 - kozuStih2));
      const stih2H6kuni = Math.min(0o104/0o1000, Math.max(0o104/0o10000,
        tbo(kozuStih2Vop2 - kozuStih2) * 0o175/0o100));
      kozuStih2 = kozuStih2Vop2;
      k2taKix2 += stih2H6kuni;
      if ( k2rei ) k2rei(stih2H6kuni, k2taKix2);
      k2fRaqa();
      laqaziKix2Catahaq();
      k2fcakukKek.render(qena, catahaq);
    }
    h6w6Tif = requestAnimationFrame(tlak2Kix2);
  }

  const cakamahaKix2: CakamahaKix2 = {
    h6w6i(): void {
      h6w6ita = true;
      kozuStih2 = performance.now();
      cibeTafkaq = kix2Tafkaq;
      tosaxKix2();
      cibeTafkaq = kozuTafkaq;
      cibeRaqa = raqa.kozunu;
      cibeSost2.copy(raqaSost2);
      cibeHaga = kix2Haga;
      cibeKozunu = 0o1;
      cibeH6kuni.set(0o0, 0o0, 0o0);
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
    tosax: tosaxKix2,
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
