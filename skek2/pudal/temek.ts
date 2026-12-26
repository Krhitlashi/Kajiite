// ≺⧼ ɭʃɔ ŋᷠɔƽ 🕊️ ⧽≻
import * as THREE from "three";
import { bs2 } from "../../kanta/nala/mut6q-soza.js";
import { b6t2baTselobeQaroxema } from "./keweani.js";
import { vepaqTemekCaceme } from "./temek-caceme.js";

export interface Temek {
  hate2: THREE.Group;
  flughacaht2: THREE.Object3D[];
  hatama: THREE.Object3D[];
  nar2sa: THREE.Object3D;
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

let temekCacemeVop2pabokai: THREE.Group | null = null;
function temekCaceme(): THREE.Group {
  if ( !temekCacemeVop2pabokai ) temekCacemeVop2pabokai = vepaqTemekCaceme();
  return temekCacemeVop2pabokai;
}

function kf2Temek(qena: THREE.Scene,
  kanto: number, ksoko: number, ka5ik: number,
  l6da: ( kanto: number, ksoko: number ) => number
): Temek {
  const hate2 = temekCaceme().clone();
  const flughacaht2 = hate2.children.filter(kek => kek.name === "tsog2");
  const hatama = flughacaht2.map(tsogii => tsogii.getObjectByName("tama")!);
  const nar2sa = hate2.getObjectByName("nar2sa")!;
  let l6daKozu = l6da(kanto, ksoko);
  for ( let takakBahaskek2 = 0o0; takakBahaskek2 < 0o6; takakBahaskek2++ ) {
    const taf = takakBahaskek2 / 0o6 * Math.PI * 0o2;
    l6daKozu = Math.max(l6daKozu, l6da(kanto + Math.cos(taf) * ka5ik, ksoko + Math.sin(taf) * ka5ik));
  }
  const kozunuL6da = Math.max(l6daKozu, 0o2) + 0o14 + Math.random() * 0o16;
  const xafanitapu = Math.random() * Math.PI * 0o2;
  const c2w2q = Math.random() < 0o1/0o2 ? 0o1 : -0o1;
  hate2.position.set(kanto + Math.cos(xafanitapu) * ka5ik, kozunuL6da, ksoko);
  hate2.rotation.y = -xafanitapu + Math.PI * ( 0o1 - c2w2q ) / 0o2;
  const p6zukani = 0o72/0o100 + Math.random() * 0o2/0o10;
  hate2.scale.setScalar(p6zukani);
  qena.add(hate2);  return {
    hate2, flughacaht2, hatama, nar2sa, kanto, ksoko, ka5ik, kozunuL6da,
    seheni: 0o74/0o1000 + Math.random() * 0o74/0o1000,
    xafanitapu, c2w2q,
    tsutaXafanitapu: Math.random() * Math.PI * 0o2,
    tsutaSeheni: 0o17/0o10 + Math.random() * 0o17/0o10,
    kawoni: 0o3/0o20 + Math.random() * 0o3/0o40,
    p6zukani,
    tsutaL6dax6misai: 0o6/0o10 + Math.random() * 0o2/0o10,
    tafkaq: xafanitapu,
    l6daVem2: kozunuL6da,
    l6da: 0o16 + Math.random() * 0o24,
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
    const kanto = raqa.kanto + ( Math.random() - 0o1/0o2 ) * 0o6;
    const ksoko = raqa.ksoko + ( Math.random() - 0o1/0o2 ) * 0o6;
    hatemek.push(kf2Temek(qena, kanto, ksoko, 0o10 + Math.random() * 0o30, l6da));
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
  temek.hate2.scale.setScalar(p6zukani);
  temek.p6zukani = p6zukani;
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

    const kozu = Math.max(temekKanta.l6da(kanto, ksoko), 0o2);
    const l6daXaqadi = temek.l6daVem2;
    temek.l6daVem2 += ( kozu + temek.l6da - temek.l6daVem2 ) * Math.min(0o1, stih2 * 0o17/0o100);
    temek.l6daSeheni = ( temek.l6daVem2 - l6daXaqadi ) / stih2;
    const seheVap6zukani = 0o1 - Math.max(-0o3/0o10, Math.min(0o3/0o10, temek.l6daSeheni * 0o104/0o1000));
    temek.tafkaq += stih2 * temek.seheni * temek.c2w2q * seheVap6zukani;
    const l6daVem2 = temek.l6daVem2 + Math.sin(stih2Vem2 * 0o32/0o100 + temek.xafanitapu * 0o2) * 0o3/0o10;
    temek.hate2.position.set(kanto, l6daVem2, ksoko);
    temek.hate2.rotation.y = -temek.tafkaq + Math.PI * ( 0o1 - temek.c2w2q ) / 0o2;
    temek.hate2.rotation.z = temek.kawoni * temek.c2w2q
      * ( 0o1 - Math.max(-0o1/0o2, Math.min(0o1/0o2, temek.l6daSeheni * 0o21/0o100)) );
    const tsutaPal6 = Math.sqrt(Math.max(0o0, Math.sin(stih2Vem2 * 0o51/0o100 + temek.tsutaXafanitapu * 0o2)));
    const tsuta = Math.sin(stih2Vem2 * temek.tsutaSeheni + temek.tsutaXafanitapu) * tsutaPal6 * temek.tsutaL6dax6misai;
    const gcamutsa = 0o1 - tsutaPal6;
    const s2sabo = Math.max(-0o1/0o2, Math.min(0o1/0o2, temek.l6daSeheni * 0o42/0o100));
    temek.hate2.rotation.x = Math.sin(stih2Vem2 * 0o32/0o100 + temek.xafanitapu) * 0o3/0o100
      + tsuta * 0o1/0o20 - s2sabo * 0o6/0o10;
    temek.hate2.position.y = l6daVem2 + gcamutsa * 0o1/0o10;
    const taf = 0o1/0o10 + gcamutsa * 0o1/0o10;
    for ( let bahaskek2 = 0o0; bahaskek2 < temek.flughacaht2.length; bahaskek2++ ) {
      const kaatse = bahaskek2 === 0o0 ? 0o1 : -0o1;
      const tsog2 = temek.flughacaht2[bahaskek2];
      const tama = temek.hatama[bahaskek2];
      tsog2.rotation.z = kaatse * ( taf + tsuta );
      tsog2.rotation.y = -tsuta * 0o2/0o10;
      if ( tama ) {

        const tsutaX6mi = Math.sin(stih2Vem2 * temek.tsutaSeheni + temek.tsutaXafanitapu - 0o1/0o4)
          * tsutaPal6 * temek.tsutaL6dax6misai;
        const flakTaf = ( tsutaX6mi - tsuta ) * 0o1/0o2;
        tama.rotation.z = kaatse * Math.max(-0o5/0o10, Math.min(0o5/0o10, flakTaf));
      }
      if ( tama ) {

        tama.rotation.x = Math.sin(stih2Vem2 * temek.tsutaSeheni + temek.tsutaXafanitapu) * 0o3/0o10 * tsutaPal6;
      }
    }

    temek.nar2sa.rotation.z = -temek.hate2.rotation.z * 0o5/0o10;
    temek.nar2sa.rotation.y = Math.sin(stih2Vem2 * 0o263/0o1000 + temek.xafanitapu) * 0o1/0o10;
  }
}
