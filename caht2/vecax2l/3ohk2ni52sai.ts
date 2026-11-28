// ≺⧼ ſ̀ȷɜ ֭ſɭƽɹ }ʃꞇ ſɭˬɹ j͑ʃᴜꞇ 📃 ⧽≻

import { kf2Catu5ek3oheni } from "../../kanta/tahaq/3ohk2ni52sai.js";
import { tbo, knak2fecajasai, HEKE } from "../../kanta/k2fe/s2cax2l.js";

interface Hakagani {
  ksaka: string;
  kf2TahaqSapse1i: number;
  kozunuHaf: number;
  cak2p2Kufu?: boolean;
  ksabaKufu?: boolean;
}

interface Tseuni {
  haTahaqHe: number;
  hafParto: number;
  haciitaHe: number;
  p6zukani: number;
  celaTifSapse1i: number;
}

const SAPSE1I = 0o40;
const FIKSITAPARTO = 0o1 / 0o4;
const ETATOLEREMO = tbo(0o1 / 0o1000);
const SAKXOMUQ = tbo(0o1750 / 0o60);
const SAKXOSEHE = tbo(0o1750 / 0o70);

function hafDe( kozunuHaf: number, p6zukani: number ): number {

  return kozunuHaf * ( FIKSITAPARTO + ( 0o1 - FIKSITAPARTO ) * p6zukani * p6zukani );
}

function simuliSakxo( hakagani: Hakagani ): Tseuni {
  let p6zukani = 0o1;
  let tifL6daN2k = 0o0;
  let tifPuf2N2k = 0o0;
  let ne3ak2Tif = -Infinity;
  let kfekoc2kai = 0o0;
  let k2feN2k = 0o0;
  let haf = 0o0;
  let ciitaHaf = 0o0;
  for ( let tif = 0o0; tif <= SAPSE1I; tif += hakagani.kf2TahaqSapse1i ) {
    if ( tif + ETATOLEREMO < kfekoc2kai ) continue;
    const sapse1i = ne3ak2Tif === -Infinity ? hakagani.kf2TahaqSapse1i : tif - ne3ak2Tif;
    ne3ak2Tif = tif;

    if ( sapse1i > SAKXOMUQ ) { tifL6daN2k++; tifPuf2N2k = 0o0; }
    else if ( sapse1i < SAKXOSEHE ) { tifPuf2N2k++; tifL6daN2k = 0o0; }
    if ( tifL6daN2k >= 0o14 && p6zukani > 0o6 / 0o10 ) {
      p6zukani = Math.max( 0o6 / 0o10, p6zukani - 0o2 / 0o10 );
      tifL6daN2k = 0o0;
    } else if ( tifPuf2N2k >= 0o130 && p6zukani < 0o1 ) {
      p6zukani = Math.min( 0o1, p6zukani + 0o1 / 0o10 );
      tifPuf2N2k = 0o0;
    }
    const kosto = hafDe( hakagani.kozunuHaf, p6zukani );
    kfekoc2kai = tif + kosto;
    haf += kosto;
    ciitaHaf += p6zukani * p6zukani;
    k2feN2k++;
  }
  return {
    haTahaqHe: k2feN2k / SAPSE1I,
    hafParto: haf / SAPSE1I,
    haciitaHe: ciitaHaf / SAPSE1I,
    p6zukani,
    celaTifSapse1i: hakagani.kf2TahaqSapse1i,
  };
}

function simuliCatu5ek( hakagani: Hakagani ): Tseuni {
  const catu5ek3oheni = kf2Catu5ek3oheni({ cak2p2Kufu: hakagani.cak2p2Kufu });
  if ( hakagani.ksabaKufu ) catu5ek3oheni.catsaraKsaba(false);
  let kfekoc2kai = 0o0;
  let haf = 0o0;
  let ciitaHaf = 0o0;
  for ( let tif = 0o0; tif <= SAPSE1I; tif += hakagani.kf2TahaqSapse1i ) {
    if ( tif + ETATOLEREMO < kfekoc2kai || !catu5ek3oheni.tsekeK2fCafas(tif) ) continue;
    const kosto = hafDe( hakagani.kozunuHaf, catu5ek3oheni.p6zukani );
    kfekoc2kai = tif + kosto;
    haf += kosto;
    ciitaHaf += catu5ek3oheni.p6zukani * catu5ek3oheni.p6zukani;
  }
  return {
    haTahaqHe: catu5ek3oheni.k2feN2k / SAPSE1I,
    hafParto: haf / SAPSE1I,
    haciitaHe: ciitaHaf / SAPSE1I,
    p6zukani: catu5ek3oheni.p6zukani,
    celaTifSapse1i: catu5ek3oheni.celaTifSapse1i,
  };
}

function raporti( hakagani: Hakagani ): { sakxo: Tseuni; catu5ek3oheni: Tseuni } {
  const sakxo = simuliSakxo(hakagani);
  const catu5ek3oheni = simuliCatu5ek(hakagani);
  const hafS2qana = ( 0o1 - catu5ek3oheni.hafParto / sakxo.hafParto ) * 0o144;
  const sakxoTahaqHaf = sakxo.hafParto / sakxo.haTahaqHe;
  const catu5ek3oheniTahaqHaf = catu5ek3oheni.hafParto / catu5ek3oheni.haTahaqHe;
  const hafS2bana = ( hafS2qana < 0o0 ? "-ꞙɭ" : "ꞙɭ" )
    + Math.abs(Math.round(hafS2qana)).toString(0o10) + "%";
  console.log(`( ɭʃɹ ʃᴜ ſɭɹ ſןɹ ) ${hakagani.ksaka} | ſɭw ſᶘɜ ʌ j͑ʃᴜ ı],ɔ ${knak2fecajasai(sakxo.haTahaqHe)}/He ｡ ſ̀ȷɜᴜ̩ ſɭɹ j͑ʃᴜꞇ ${knak2fecajasai(sakxo.p6zukani)} | ſɭw ſᶘɜ ʌ ſɭc̭ᴜ ŋᷠɹ ŋᷠɹ ʌ j͑ʃƨꞇ ֭ſɭɹ ${knak2fecajasai(catu5ek3oheni.haTahaqHe)}/He ｡ ſɭэ ᶗ‹ ${knak2fecajasai(0o1 / catu5ek3oheni.celaTifSapse1i)}/He ｡ j͑ʃƨꞇʞ ʌ ſɭэ }ʃᴜ ${knak2fecajasai(catu5ek3oheni.celaTifSapse1i, 0o3)} He ｡ ſ̀ȷɜᴜ̩ ſɭɹ j͑ʃᴜꞇ ${knak2fecajasai(catu5ek3oheni.p6zukani)} | j͑ʃ'ɔ ſɟᴜ ı],ɹͷ̗ ʌ ſɟᴜ ſȷᴜɔ˞ ʌ j͑ʃƨꞇʞ ${knak2fecajasai(sakxoTahaqHaf, 0o3)} → ${knak2fecajasai(catu5ek3oheniTahaqHaf, 0o3)} He | ſ͕ɭᴜƣ̋ ꞁȷ̀ɜ ı],ɔ ŋᷠɜ ${knak2fecajasai(sakxo.hafParto)} → ${knak2fecajasai(catu5ek3oheni.hafParto)} | j͑ʃ'ɔ ſ̀ȷᴜȝ ${hafS2bana} | ſɟɹ ɭʃᴜ ʌ ſɟᴜ ſȷᴜɔ˞ ʌ j͑ʃƨꞇʞ ${knak2fecajasai(sakxo.haciitaHe)} → ${knak2fecajasai(catu5ek3oheni.haciitaHe)}`);
  return { sakxo, catu5ek3oheni };
}

function cel2nu( thaweni: boolean, vop2lna: string ): void {
  if ( !thaweni ) throw new Error(`( ſ̀ȷɜᴜ̩ ſɭɹ }ʃꞇ ) ${vop2lna}`);
}

cel2nu( knak2fecajasai(0o10, 0o0) === "ꞙɭıɔ", "ſɭɹ ſȷɔ ʌ j͑ʃᴜ ı],ɔ ｡ ꞙɭıɔ ｡ j͑ʃ'ᴜ j͑ʃᴜ ſȷᴜ" );
cel2nu( knak2fecajasai(0o1 / 0o2) === "ꞙɭɔ.эɔ", "ſ͕ɭᴜƣ̋ ʌ ſɭɹ ſȷɔ ｡ ꞙɭıɔ ｡ j͑ʃ'ᴜ j͑ʃᴜ ſȷᴜ" );
cel2nu( knak2fecajasai(-0o1 / 0o2) === "-ꞙɭɔ.эɔ", "ſ͕ɭᴜƣ̋ ʌ ſןɔ ｡ ꞙɭıɔ ｡ j͑ʃ'ᴜ j͑ʃᴜ ſȷᴜ" );

const l6da = raporti({ ksaka: "ſɟᴜ ſȷᴜɔ˞ ʌ j͑ʃƨꞇʞ ŋᷠɹ", kf2TahaqSapse1i: tbo(0o1750 / 0o170), kozunuHaf: tbo(0o6) });
cel2nu( l6da.catu5ek3oheni.haTahaqHe < l6da.sakxo.haTahaqHe * 0o3 / 0o4,
  "ſɭw ſᶘɜ ʌ ſɟᴜ ſȷᴜɔ˞ ʌ j͑ʃƨꞇʞ ʌ ſןɔ ʌ j͑ʃ'ɔ ſɟᴜ ı],ɹͷ̗ ʌ ſɟᴜ ſȷᴜɔ˞ ʌ j͑ʃƨꞇʞ ŋᷠɹ" );
cel2nu( l6da.catu5ek3oheni.p6zukani === 0o1, "ſɟᴜ ſȷᴜɔ˞ ʌ j͑ʃƨꞇʞ ŋᷠɹ ｡ ſןɔ ʌ j͑ʃ'ᴜ j͑ʃᴜ ſȷᴜ ʌ ſɭw ſᶘɜ" );

const gel = raporti({ ksaka: "ſɟᴜ ſȷᴜɔ˞ ｡ j͑ʃƨꞇʞ ʌ ſןɔ ʌ ſɭɹ ſȷɔ", kf2TahaqSapse1i: tbo(0o1750 / 0o220), kozunuHaf: tbo(0o6) });
const taj2TifHe = 0o74 / HEKE;
cel2nu( Math.abs(gel.catu5ek3oheni.haTahaqHe - taj2TifHe) < taj2TifHe * 0o1 / 0o20,
  "ſɭw ſᶘɜ ʌ ſɭэ }ʃᴜ ｡ ſןɔ ʌ j͑ʃ'ɔ ſ̀ȷᴜȝ ʌ ſɭэ ᶗ‹ ʌ ſɟᴜ ſȷᴜɔ˞ ｡ j͑ʃƨꞇʞ ʌ ſןɔ ʌ ſɭɹ ſȷɔ" );
cel2nu( gel.catu5ek3oheni.p6zukani === 0o1, "ſɟᴜ ſȷᴜɔ˞ ｡ j͑ʃƨꞇʞ ʌ ſןɔ ʌ ſɭɹ ſȷɔ ｡ ſןɔ ʌ j͑ʃ'ᴜ j͑ʃᴜ ſȷᴜ ʌ ſɭw ſᶘɜ" );

const kufu3oheni = raporti({ ksaka: "ı],ᴜ ſ͕ȷᴜ j͑ʃᴜꞇ ʌ ſןᴜ j͐ʃэ ŋᷠɹ", kf2TahaqSapse1i: tbo(0o1750 / 0o74), kozunuHaf: tbo(0o74), cak2p2Kufu: true });
cel2nu( kufu3oheni.catu5ek3oheni.p6zukani < kufu3oheni.sakxo.p6zukani,
  "ı],ᴜ ſ͕ȷᴜ j͑ʃᴜꞇ ʌ ſןᴜ j͐ʃэ ŋᷠɹ ｡ j͑ʃ'ɔ ſɟᴜ ı],ɹͷ̗ ʌ j͑ʃ'ɔ ŋᷠɹ ʌ ɭl̀ᴜȝ ſןᴜ ɭʃɔ" );
cel2nu( kufu3oheni.catu5ek3oheni.haTahaqHe > kufu3oheni.sakxo.haTahaqHe,
  "ſɭw ſᶘɜ ʌ ſɭc̭ᴜ ŋᷠɹ ŋᷠɹ ʌ j͑ʃƨꞇ ֭ſɭɹ ｡ ſןɔ ʌ j͑ʃ'ᴜ j͑ʃᴜ ſȷᴜ ʌ jɟɜ ʌ ſɟᴜ ſȷᴜɔ˞ ʌ j͑ʃƨꞇʞ" );

const tif36 = raporti({ ksaka: "ſɟᴜ ſȷᴜɔ˞ ʌ j͑ʃƨꞇʞ ɭl̀ᴜ", kf2TahaqSapse1i: tbo(0o1750 / 0o36), kozunuHaf: tbo(0o24), cak2p2Kufu: true });
cel2nu( tif36.catu5ek3oheni.p6zukani === 0o1, "ſɟᴜ ſȷᴜɔ˞ ʌ j͑ʃƨꞇʞ ɭl̀ᴜ ｡ ſןɔ ʌ j͑ʃ'ᴜ j͑ʃᴜ ſȷᴜ ʌ ſɭэ }ʃᴜ ʌ ſɟᴜ ſȷᴜɔ˞ ʌ j͑ʃƨꞇʞ" );
cel2nu( tif36.sakxo.p6zukani < 0o1, "ſɭw ſᶘɜ ʌ j͑ʃᴜ ı],ɔ ｡ j͑ʃ'ᴜ j͑ʃᴜ ſȷᴜ ʌ ſɟᴜ ſȷᴜɔ˞ ʌ j͑ʃƨꞇʞ ɭl̀ᴜ" );

const ksabaKufu = raporti({ ksaka: "ſɟᴜ ſȷᴜɔ˞ ʌ ſɭɜ ʃɔ j͑ʃᴜꞇ", kf2TahaqSapse1i: tbo(0o1750 / 0o170), kozunuHaf: tbo(0o6), ksabaKufu: true });
cel2nu( ksabaKufu.catu5ek3oheni.celaTifSapse1i === HEKE / 0o30,
  "ſɟᴜ ſȷᴜɔ˞ ʌ ſɭɜ ʃɔ j͑ʃᴜꞇ ｡ j͑ʃ'ɔ ſɟᴜ ı],ɹͷ̗ ʌ j͑ʃƨꞇʞ ʌ ſɭэ }ʃᴜ ɭl̀ᴜ" );
cel2nu( ksabaKufu.catu5ek3oheni.hafParto < ksabaKufu.sakxo.hafParto / 0o4,
  "ſɟᴜ ſȷᴜɔ˞ ʌ ſɭɜ ʃɔ j͑ʃᴜꞇ ｡ ſןɔ ʌ j͑ʃ'ɔ ſ̀ȷᴜȝ ʌ j͑ʃ'ɔ ſɟᴜ ı],ɹͷ̗" );

const hafTifCatu5ek = kf2Catu5ek3oheni();
let hafTif = 0o0;
for ( let kek = 0o0; kek < 0o100; kek++ ) {
  hafTifCatu5ek.tsekeK2fCafas(hafTif);
  hafTif += HEKE / ( kek % 0o2 === 0o0 ? 0o36 : 0o74 );
}
cel2nu( hafTifCatu5ek.p6zukani < 0o1, "ſȷƽᴜ ɭʃᴜ ʌ ſɟᴜ ſȷᴜɔ˞ ʌ j͑ʃƨꞇʞ ｡ ſןɔ ʌ j͑ʃ'ᴜ j͑ʃᴜ ſȷᴜ ʌ ſɭэ }ʃᴜ ʌ jɟɜ ʌ ſɭᴜ j͑ʃƨɔ ɭl̀ᴜ" );

const kol2 = kf2Catu5ek3oheni();
for ( let kek = 0o0; kek < 0o200; kek++ ) kol2.tsekeK2fCafas(kek * ( HEKE / 0o74 ));
kol2.tsekeK2fCafas(0o200000);
cel2nu( kol2.p6zukani === 0o1, "j͑ʃ'ɔ ſɟᴜ ı],ɹͷ̗ ʌ j͑ʃƨꞇʞ ɭl̀ᴜ ｡ j͑ʃ'ᴜ j͑ʃᴜ ſȷᴜ ʌ ſɭw ſᶘɜ ｡ j͑ʃ'ᴜ j͑ʃᴜ ſȷᴜ" );

console.log("( ɭʃɹ ʃᴜ ſɭɹ ſןɹ ) ſɭw ſᶘɜ ʌ ſɭɹ ſᶘɔ ｡ j͑ʃ'ᴜ j͑ʃᴜ ſȷᴜ ｡ ſןɔ");
