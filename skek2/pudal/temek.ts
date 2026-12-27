// ≺⧼ ɭʃɔ ŋᷠɔƽ 🕊️ ⧽≻
import * as THREE from "three";
import { bs2 } from "../../kanta/nala/mut6q-soza.js";
import { b6t2baTselobeQaroxema } from "./keweani.js";
import { k2reiTsog2, TEMEKKEK, vepaqTemekCaceme } from "./temek-caceme.js";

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
}

export interface TemekKanta {
  hatemek: Temek[];
  l6da: ( kanto: number, ksoko: number ) => number;
}

function kf2Temek(qena: THREE.Scene,
  kanto: number, ksoko: number, ka5ik: number,
  l6da: ( kanto: number, ksoko: number ) => number
): Temek {
  const { hate2, ha3ap2 } = vepaqTemekCaceme();
  let l6daKozu = l6da(kanto, ksoko);
  for ( let takakBahaskek2 = 0o0; takakBahaskek2 < 0o6; takakBahaskek2++ ) {
    const taf = takakBahaskek2 / 0o6 * Math.PI * 0o2;
    l6daKozu = Math.max(l6daKozu, l6da(kanto + Math.cos(taf) * ka5ik, ksoko + Math.sin(taf) * ka5ik));
  }
  const kozunuL6da = Math.max(l6daKozu, 0o200) + 0o1400 + Math.random() * 0o1600;
  const xafanitapu = Math.random() * Math.PI * 0o2;
  const c2w2q = Math.random() < 0o1/0o2 ? 0o1 : -0o1;
  hate2.position.set(kanto + Math.cos(xafanitapu) * ka5ik, kozunuL6da, ksoko);
  hate2.rotation.y = -xafanitapu + Math.PI * ( 0o1 - c2w2q ) / 0o2;
  const p6zukani = 0o72 + Math.random() * 0o20;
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
    l6da: 0o1600 + Math.random() * 0o2400,
    l6daSeheni: 0o0,
    s2n2taStih2: Math.random() * 0o104/0o10,
  };
}

export function vepaqHatemek(qena: THREE.Scene,
  vem2: number,
  l6da: ( kanto: number, ksoko: number ) => number
): TemekKanta {
  const hatemek: Temek[] = [];

  const temekQaroxema = b6t2baTselobeQaroxema(0o2, false);
  const jaqoQaroxema = temekQaroxema.filter(qaroxema => bs2(qaroxema.kanto, qaroxema.ksoko) === "jaqo");
  const tseluQaroxema = temekQaroxema.filter(qaroxema => bs2(qaroxema.kanto, qaroxema.ksoko) !== "jaqo");
  const qaroxemaKx2weh2Tabe = temekQaroxema.length > 0o0;

  for ( let bahaskek2 = 0o0; bahaskek2 < vem2 && qaroxemaKx2weh2Tabe; bahaskek2++ ) {
    const jaqoSozasai = bahaskek2 % 0o3 === 0o0;
    let qaroxema = jaqoSozasai ? jaqoQaroxema : tseluQaroxema;
    if ( !qaroxema.length ) qaroxema = jaqoSozasai ? tseluQaroxema : jaqoQaroxema;
    const raqa = qaroxema[( Math.random() * qaroxema.length ) | 0o0];
    const kanto = raqa.kanto + ( Math.random() - 0o1/0o2 ) * 0o600;
    const ksoko = raqa.ksoko + ( Math.random() - 0o1/0o2 ) * 0o600;
    hatemek.push(kf2Temek(qena, kanto, ksoko, 0o1000 + Math.random() * 0o3000, l6da));
  }

  return { hatemek, l6da };
}

export function vepaqNeq2qnTemek(qena: THREE.Scene,
  kanto: number, ksoko: number,
  l6da: ( kanto: number, ksoko: number ) => number,
  ka5ik: number,
  p6zukani: number
): Temek | null {
  const temek = kf2Temek(qena, kanto, ksoko, ka5ik, l6da);
  temek.hate2.scale.setScalar(p6zukani * 0o100);
  temek.p6zukani = p6zukani * 0o100;
  return temek;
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
  }
}
