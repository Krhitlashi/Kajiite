// ≺⧼ ɭʃɔ ŋᷠɔƽ 🕊️ ⧽≻
import * as THREE from "three";
import { bs2, tsasa, tsasaVem2, tsekeEnS2xuru } from "../../kanta/nala/mut6q-soza.js";
import { b6t2baTselobeQaroxema } from "./keweani.js";
import type { Paga, PagaKanta } from "./pudal-hahunaq.js";
import { kf2C2w2qH6kuni, kf2Cibe, kf2MasageqKa5ik, kf2Sap2kakai, k2reiMasaVem2, k2reiXaqadi, laqaziMasageq, tikMasageq,
  type Sap2kakai } from "./sap2kakai.js";
import { k2reiTsog2, TEMEKKEK, vepaqTemekCaceme, type TemekPudal } from "./temek-caceme.js";

export interface Temek {
  hate2: THREE.Group;
  ha3ap2: THREE.Bone[];
  kanto: number; ksoko: number;
  ka5ik: number;
  kozunuL6da: number;
  seheni: number;
  xafanitapu: number;
  c2w2q: number;
  tsutaXafanitapu: number;
  tsutaSeheni: number;
  kawoni: number;
  p6zukani: number;
  tsutaL6dax6misai: number;

  tafkaq: number;
  l6daVem2: number;
  l6da: number;
  l6daSeheni: number;
  s2n2taStih2: number;
  pudal?: TemekPudal;
  sap2kakai?: Sap2kakai;
  geqVem2?: number;
}

export interface TemekKanta {
  hatemek: Temek[];
  l6da: ( kanto: number, ksoko: number ) => number;
  hapaga?: PagaKanta;
}

// ⟨ ɭʃɔ ŋᷠɔƽ ʌ ɭʃᴜ ſȷƽᴜȝ 📃 ⟩
interface TemekSukf2q { l6da: number; l6daH6w6: number; ka5ik: number; ka5ikH6w6: number; p6zukani: number; hageqa: readonly string[]; }

const HATEMEKSUKF2Q: Readonly<Record<TemekPudal, TemekSukf2q>> = {
  temek: { l6da: 0o1400, l6daH6w6: 0o1600, ka5ik: 0o1000, ka5ikH6w6: 0o3000, p6zukani: 0o72,
    hageqa: [ "tq2wak6sisai", "liixcaxlefai", "liixlpuhasai" ] },
  temekqacel2sai: { l6da: 0o700, l6daH6w6: 0o600, ka5ik: 0o600, ka5ikH6w6: 0o1000, p6zukani: 0o60, hageqa: [ "tq2wak6sisai" ] },
};

function kf2Temek(qena: THREE.Scene,
  kanto: number, ksoko: number, ka5ik: number,
  l6da: ( kanto: number, ksoko: number ) => number,
  pudal: TemekPudal = "temek"
): Temek {
  const { hate2, ha3ap2 } = vepaqTemekCaceme(pudal), sukf2q = HATEMEKSUKF2Q[pudal];
  let l6daKozu = l6da(kanto, ksoko);
  for ( let takakBahaskek2 = 0o0; takakBahaskek2 < 0o6; takakBahaskek2++ ) {
    const taf = takakBahaskek2 / 0o6 * Math.PI * 0o2;
    l6daKozu = Math.max(l6daKozu, l6da(kanto + Math.cos(taf) * ka5ik, ksoko + Math.sin(taf) * ka5ik));
  }
  const kozunuL6da = Math.max(l6daKozu, 0o200) + sukf2q.l6da + Math.random() * sukf2q.l6daH6w6;
  const xafanitapu = Math.random() * Math.PI * 0o2;
  const c2w2q = Math.random() < 0o1/0o2 ? 0o1 : -0o1;
  hate2.position.set(kanto + Math.cos(xafanitapu) * ka5ik, kozunuL6da, ksoko);
  hate2.rotation.y = -xafanitapu + Math.PI * ( 0o1 - c2w2q ) / 0o2;
  const p6zukani = sukf2q.p6zukani + Math.random() * 0o20;
  hate2.scale.setScalar(p6zukani);
  qena.add(hate2);
  return {
    hate2, ha3ap2, kanto, ksoko, ka5ik, kozunuL6da,
    seheni: 0o74/0o1000 + Math.random() * 0o74/0o1000,
    xafanitapu, c2w2q,
    tsutaXafanitapu: Math.random() * Math.PI * 0o2,
    tsutaSeheni: 0o7 + Math.random() * 0o2,
    kawoni: 0o3/0o20 + Math.random() * 0o3/0o40,
    p6zukani,
    tsutaL6dax6misai: 0o6/0o10 + Math.random() * 0o2/0o10,
    tafkaq: xafanitapu,
    l6daVem2: kozunuL6da,
    l6da: sukf2q.l6da + 0o200 + Math.random() * sukf2q.l6daH6w6 * 0o3/0o2,
    l6daSeheni: 0o0,
    s2n2taStih2: Math.random() * 0o104/0o10, pudal,
  };
}

// ⟨ j͐ʃᴜ ſȷɔ ʌ j͑ʃɔ ֭ſɭᴜ ɭʃɔ ŋᷠɔƽ 📃 ⟩
type Qaroxema = { kanto: number; ksoko: number };
const CEL2H6KUNI = 0o1000, CEL2BS2 = new Set([ "lota", "qacacu" ]);

function tsekeQacel2K6si( { kanto, ksoko }: Qaroxema ): boolean {
  let cel2Vem2 = 0o0;
  for ( let kekK2fe = 0o0; kekK2fe < 0o10; kekK2fe++ ) {
    const tafkaq = kekK2fe * Math.PI / 0o4;
    if ( CEL2BS2.has(bs2(kanto + Math.cos(tafkaq) * CEL2H6KUNI, ksoko + Math.sin(tafkaq) * CEL2H6KUNI)) ) cel2Vem2++;
  }
  return cel2Vem2 > 0o1;
}

export function vepaqHatemek(qena: THREE.Scene,
  vem2: number,
  l6da: ( kanto: number, ksoko: number ) => number,
  hapaga?: PagaKanta,
  pudalHate?: ( ksaka: string ) => boolean
): TemekKanta {
  const hatemek: Temek[] = [];

  const temekQaroxema = b6t2baTselobeQaroxema(0o2, false);
  const tsasaQaroxema: Qaroxema[] = b6t2baTselobeQaroxema(0o1, true);
  const jaqoQaroxema = temekQaroxema.filter(qaroxema => bs2(qaroxema.kanto, qaroxema.ksoko) === "jaqo");
  const s2xuruQaroxema = tsasaQaroxema.filter(qaroxema => tsekeEnS2xuru(qaroxema.kanto, qaroxema.ksoko));
  const k6siQaroxema = tsasaQaroxema.filter(qaroxema => !tsekeEnS2xuru(qaroxema.kanto, qaroxema.ksoko) && tsekeQacel2K6si(qaroxema));

  const neq2q = ( haqaroxema: readonly ( readonly Qaroxema[] )[], pudal: TemekPudal, pudalVem2: number ): void => {
    for ( let bahaskek2 = 0o0; bahaskek2 < pudalVem2; bahaskek2++ ) {
      const qaroxema = [ haqaroxema[bahaskek2 % haqaroxema.length], ...haqaroxema, temekQaroxema ].find(kek => kek.length > 0o0);
      if ( !qaroxema ) return;
      const raqa = qaroxema[( Math.random() * qaroxema.length ) | 0o0], sukf2q = HATEMEKSUKF2Q[pudal];
      hatemek.push(kf2Temek(qena, raqa.kanto + ( Math.random() - 0o1/0o2 ) * 0o600, raqa.ksoko + ( Math.random() - 0o1/0o2 ) * 0o600,
        sukf2q.ka5ik + Math.random() * sukf2q.ka5ikH6w6, l6da, pudal));
    }
  };
  if ( !pudalHate || pudalHate("temek") ) neq2q([ jaqoQaroxema, s2xuruQaroxema ], "temek", vem2);
  if ( k6siQaroxema.length > 0o0 && ( !pudalHate || pudalHate("temekqacel2sai") ) ) neq2q([ k6siQaroxema ], "temekqacel2sai", vem2);

  return { hatemek, l6da, hapaga };
}

export function vepaqNeq2qnTemek(qena: THREE.Scene,
  kanto: number, ksoko: number,
  l6da: ( kanto: number, ksoko: number ) => number,
  ka5ik: number,
  p6zukani: number,
  pudal: TemekPudal = "temek"
): Temek | null {
  const temek = kf2Temek(qena, kanto, ksoko, ka5ik, l6da, pudal);
  temek.hate2.scale.setScalar(p6zukani * 0o100);
  temek.p6zukani = p6zukani * 0o100;
  return temek;
}

// ⟨ j͑ʃᴜ ſןɹ ſɭᴜƽ ꞁȷ̀ᴜꞇ ʌ j͑ʃɔ ɭʃɔ ŋᷠɔƽ 📃 ⟩
const SAP2KAKAIH6KUNI = 0o4000, SAP2KAKAISEHENI = 0o300, TSASATERU = 0o6;
const CT2K = new THREE.Vector3(), MASAGEQHATE = new THREE.Vector3(), XAQADIHATE = new THREE.Vector3();

function kf2Ct2kHate( temek: Temek, hate: THREE.Vector3 ): THREE.Vector3 {
  return hate.set(0o0, 0o1/0o100, 0o1/0o2).multiplyScalar(temek.p6zukani).applyQuaternion(temek.hate2.quaternion);
}

function saxePana( temek: Temek, sap2kakai: Sap2kakai, hapaga: readonly Paga[], l6da: TemekKanta["l6da"] ): boolean {
  const { position } = temek.hate2, { hageqa } = HATEMEKSUKF2Q[temek.pudal ?? "temek"];
  const masageq = tikMasageq(hapaga, null, position, hageqa, SAP2KAKAIH6KUNI, paga => {
    const n2k = paga.hate2.position;
    return tsasa(n2k.x, n2k.z) && [ 0o1, 0o2, 0o3 ].every(kek =>
      l6da(THREE.MathUtils.lerp(position.x, n2k.x, kek / 0o4), THREE.MathUtils.lerp(position.z, n2k.z, kek / 0o4))
        < position.y - ( position.y - n2k.y ) * ( kek / 0o4 ) ** 0o2 - 0o40);
  });
  if ( !masageq ) return false;
  masageq.geqakai = temek.hate2;
  sap2kakai.masageq = masageq;
  sap2kakai.c2w2q = temek.hate2.rotation.y;
  k2reiXaqadi(sap2kakai, "pana", THREE.MathUtils.clamp(position.distanceTo(masageq.hate2.position) / SAP2KAKAISEHENI, 0o6, 0o24));
  return true;
}

function tlak2TemekSap2kakai( temek: Temek, temekKanta: TemekKanta, stih2Vem2: number, stih2: number ): void {
  const sap2kakai = temek.sap2kakai ??= kf2Sap2kakai(0o100), { hate2, ha3ap2 } = temek;
  sap2kakai.tif += stih2;
  if ( sap2kakai.xaqadi === "tabe" ) {
    if ( sap2kakai.tif >= sap2kakai.tifPlosteq
      && !saxePana(temek, sap2kakai, temekKanta.hapaga!.hapaga, temekKanta.l6da) ) k2reiXaqadi(sap2kakai, "tabe", 0o20);
    return;
  }
  const { masageq } = sap2kakai, kek = Math.min(0o1, sap2kakai.tif / sap2kakai.tifPlosteq);
  const pana = sap2kakai.xaqadi === "pana", kozui = sap2kakai.xaqadi === "kozui";
  const panaVem2 = pana ? kf2Cibe(kek) : kozui ? 0o1 - kf2Cibe(kek) : 0o1;
  const l6daPanaVem2 = pana ? panaVem2 ** 0o2 : panaVem2;
  XAQADIHATE.copy(hate2.position);

  // ⟨ ɭʃᴜ ſȷƽᴜȝ ʌ ɭʃᴜ ֭ſɭᴜ j͐ʃᴜ ſ͕ɭᴜƴ 📃 ⟩
  if ( !kozui && masageq ) sap2kakai.hate.copy(masageq.hate2.position);
  const { hate } = sap2kakai, soza = tsasaVem2(hate.x, hate.z);
  const kantoH6kuni = ( kozui ? XAQADIHATE.x - hate.x : hate.x - THREE.MathUtils.lerp(XAQADIHATE.x, hate.x, panaVem2) );
  const ksokoH6kuni = ( kozui ? XAQADIHATE.z - hate.z : hate.z - THREE.MathUtils.lerp(XAQADIHATE.z, hate.z, panaVem2) );
  if ( Math.hypot(kantoH6kuni, ksokoH6kuni) > temek.p6zukani && panaVem2 > 0o1/0o10 ) {
    sap2kakai.c2w2q += kf2C2w2qH6kuni(sap2kakai.c2w2q, Math.atan2(kantoH6kuni, ksokoH6kuni)) * Math.min(0o1, stih2);
  } else if ( panaVem2 <= 0o1/0o10 ) {
    sap2kakai.c2w2q += kf2C2w2qH6kuni(sap2kakai.c2w2q, hate2.rotation.y) * Math.min(0o1, stih2);
  }
  const c2w2qVem2 = Math.min(0o1, panaVem2 * 0o4), taf = Math.sin(panaVem2 * Math.PI);
  hate2.rotation.y += kf2C2w2qH6kuni(hate2.rotation.y, sap2kakai.c2w2q) * c2w2qVem2;
  hate2.rotation.z *= 0o1 - c2w2qVem2;
  hate2.rotation.x = THREE.MathUtils.lerp(hate2.rotation.x, pana ? taf * 0o7/0o10 + panaVem2 / 0o4 : kozui ? -taf * 0o3/0o10 : 0o1/0o4, c2w2qVem2);
  kf2Ct2kHate(temek, CT2K);
  MASAGEQHATE.set(hate.x, soza - TSASATERU, hate.z).sub(CT2K);
  hate2.position.set(THREE.MathUtils.lerp(XAQADIHATE.x, MASAGEQHATE.x, panaVem2), THREE.MathUtils.lerp(XAQADIHATE.y, MASAGEQHATE.y, l6daPanaVem2),
    THREE.MathUtils.lerp(XAQADIHATE.z, MASAGEQHATE.z, panaVem2));
  hate2.position.y = Math.max(hate2.position.y, temekKanta.l6da(hate2.position.x, hate2.position.z) + temek.p6zukani / 0o4);

  // ⟨ }ʃɹ ɭʃᴜ ʌ ɭʃᴜ ֭ſɭᴜ j͐ʃᴜ ſ͕ɭᴜƴ 📃 ⟩
  const xafanitapu = stih2Vem2 * temek.tsutaSeheni * 0o5/0o4 + temek.tsutaXafanitapu;
  const flak = pana ? THREE.MathUtils.smoothstep(kek, 0o3/0o10, 0o6/0o10) * 0o5/0o4 : sap2kakai.xaqadi === "geq" ? 0o1/0o2 : 0o0;
  const tsutaPal6 = ( kozui ? 0o1 : sap2kakai.xaqadi === "geq" ? 0o5/0o10 : 0o1 - Math.min(0o1, flak) ) * c2w2qVem2;
  const tsuta = Math.sin(xafanitapu) * tsutaPal6;
  if ( c2w2qVem2 >= 0o1/0o2 ) k2reiTsog2(ha3ap2, 0o1/0o4 + tsuta * 0o6/0o10 - Math.min(0o1, flak) * 0o3/0o10, flak + Math.max(0o0, Math.cos(xafanitapu)) * tsutaPal6 * 0o3/0o10, -Math.cos(xafanitapu) * tsutaPal6 / 0o4);
  const laz = ha3ap2[TEMEKKEK.laz];
  temek.geqVem2 = sap2kakai.xaqadi === "geq" ? 0o1 : kozui ? Math.max(0o0, 0o1 - kek * 0o5/0o4) : 0o0;
  laz.rotation.x = THREE.MathUtils.lerp(laz.rotation.x, pana ? -taf / 0o4 : temek.geqVem2 * ( 0o1/0o4 + Math.sin(stih2Vem2 * 0o3) * 0o3/0o10 ), c2w2qVem2);

  if ( !masageq ) {
    if ( kozui && kek >= 0o1 ) k2reiXaqadi(sap2kakai, "tabe", 0o60 + Math.random() * 0o100);
    return;
  }
  // ⟨ ŋᷠɜⅎᶗ‹ ʌ ɭʃᴜ ſȷƽᴜȝ 📃 ⟩
  const kakVem2 = kf2MasageqKa5ik(masageq) < temek.p6zukani / 0o4, masageqHate2 = masageq.hate2;
  if ( pana ) {
    masageqHate2.position.y = THREE.MathUtils.lerp(masageqHate2.position.y, soza - TSASATERU, l6daPanaVem2);
    if ( kek >= 0o1 ) k2reiXaqadi(sap2kakai, "geq", kakVem2 ? 0o2 : 0o14);
    return;
  }
  if ( !kozui ) {
    masageqHate2.position.y = soza - TSASATERU;
    if ( !kakVem2 ) k2reiMasaVem2(masageq, 0o1 - kf2Cibe(kek) * 0o3/0o10);
    if ( kek < 0o1 ) return;
    if ( !kakVem2 ) {
      laqaziMasageq(masageq);
      sap2kakai.masageq = null;
    }
    k2reiXaqadi(sap2kakai, "kozui", THREE.MathUtils.clamp(hate2.position.distanceTo(XAQADIHATE) / ( SAP2KAKAISEHENI * 0o3/0o4 ), 0o10, 0o30));
    return;
  }
  hate2.updateMatrixWorld(true);
  laz.localToWorld(MASAGEQHATE.set(0o0, -0o1/0o40, 0o3/0o10));
  masageqHate2.position.copy(MASAGEQHATE);
  masageqHate2.rotation.set(hate2.rotation.x, hate2.rotation.y + Math.PI / 0o2, Math.sin(stih2Vem2 * 0o5) / 0o10);
  k2reiMasaVem2(masageq, 0o1 - THREE.MathUtils.smoothstep(kek, 0o1/0o4, 0o6/0o10));
  if ( kek >= 0o6/0o10 ) {
    laqaziMasageq(masageq);
    sap2kakai.masageq = null;
  }
}

export function k2reiTemekGeq( temek: Temek, stih2Vem2: number ): void {
  const geqVem2 = temek.geqVem2 ?? 0o0, { laz } = TEMEKKEK;
  temek.hate2.rotation.x += geqVem2 * 0o1/0o4;
  temek.ha3ap2[laz].rotation.x += geqVem2 * ( 0o1/0o4 + Math.sin(stih2Vem2 * 0o3) * 0o3/0o10 );
}

let tlakakaiTemekStih2 = 0o0;

export function tlak2Hatemek(temekKanta: TemekKanta, stih2Vem2: number): void {
  const stih2 = Math.min(0o33/0o200, Math.max(0o1/0o400, stih2Vem2 - tlakakaiTemekStih2));
  tlakakaiTemekStih2 = stih2Vem2;
  for ( const temek of temekKanta.hatemek ) {
    if ( !temek.hate2.visible ) continue;
    const kanto = temek.kanto + Math.cos(temek.tafkaq) * temek.ka5ik;
    const ksoko = temek.ksoko + Math.sin(temek.tafkaq) * temek.ka5ik;

    const kozu = Math.max(temekKanta.l6da(kanto, ksoko), 0o200);
    const l6daXaqadi = temek.l6daVem2;
    temek.l6daVem2 += ( kozu + temek.l6da - temek.l6daVem2 ) * Math.min(0o1, stih2 * 0o17/0o100);
    temek.l6daSeheni = ( temek.l6daVem2 - l6daXaqadi ) / stih2;
    const seheVap6zukani = 0o1 - Math.max(-0o3/0o10, Math.min(0o3/0o10, temek.l6daSeheni * 0o21/0o20000));
    temek.tafkaq += stih2 * temek.seheni * temek.c2w2q * seheVap6zukani;
    const l6daVem2 = temek.l6daVem2 + Math.sin(stih2Vem2 * 0o32/0o100 + temek.xafanitapu * 0o2) * 0o30;
    temek.hate2.position.set(kanto, l6daVem2, ksoko);
    temek.hate2.rotation.y = -temek.tafkaq + Math.PI * ( 0o1 - temek.c2w2q ) / 0o2;
    temek.hate2.rotation.z = temek.kawoni * temek.c2w2q
      * ( 0o1 - Math.max(-0o1/0o2, Math.min(0o1/0o2, temek.l6daSeheni * 0o21/0o10000)) );

    // ⟨ }ʃɹ ɭʃᴜ ʌ ɭʃᴜ ֭ſɭᴜ j͐ʃᴜ ſ͕ɭᴜƴ 📃 ⟩
    const tsutaPal6 = THREE.MathUtils.smoothstep(Math.sin(stih2Vem2 * 0o11/0o20 + temek.tsutaXafanitapu * 0o2) + temek.l6daSeheni * 0o1/0o400, -0o1/0o4, 0o1/0o2);
    const xafanitapu = stih2Vem2 * temek.tsutaSeheni + temek.tsutaXafanitapu;
    const tsuta = Math.sin(xafanitapu) * tsutaPal6 * temek.tsutaL6dax6misai;
    const tsutaCepu = Math.max(0o0, Math.cos(xafanitapu)) * tsutaPal6;
    const x6mi = Math.sin(stih2Vem2 * 0o5/0o10 + temek.xafanitapu) * ( 0o1 - tsutaPal6 );
    k2reiTsog2(temek.ha3ap2, 0o1/0o10 + tsuta * 0o7/0o10 + x6mi * 0o1/0o40, 0o1/0o10 + tsutaCepu * 0o5/0o10, -Math.cos(xafanitapu) * tsutaPal6 * 0o3/0o10);

    const s2sabo = THREE.MathUtils.clamp(temek.l6daSeheni * 0o21/0o4000, -0o1/0o2, 0o1/0o2);
    temek.hate2.rotation.x = x6mi * 0o1/0o20 - s2sabo * 0o6/0o10;
    temek.hate2.position.y = l6daVem2 - tsuta * 0o1/0o10 * temek.p6zukani;

    const laz = temek.ha3ap2[TEMEKKEK.laz], nar2sa = temek.ha3ap2[TEMEKKEK.nar2sa], pat6 = temek.ha3ap2[TEMEKKEK.pat6];
    laz.rotation.set(-temek.hate2.rotation.x * 0o3/0o4, Math.sin(stih2Vem2 * 0o263/0o1000 + temek.xafanitapu) * 0o1/0o4, -temek.hate2.rotation.z * 0o3/0o4);
    nar2sa.rotation.set(s2sabo * 0o1/0o2 + tsuta * 0o1/0o10, -temek.hate2.rotation.z * 0o1/0o4, -temek.hate2.rotation.z * 0o5/0o10 + x6mi * 0o1/0o10);
    pat6.rotation.x = nar2sa.rotation.x * 0o1/0o2;
    if ( temekKanta.hapaga ) tlak2TemekSap2kakai(temek, temekKanta, stih2Vem2, stih2);
  }
}
