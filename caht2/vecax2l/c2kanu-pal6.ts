// ≺⧼ ſɟɹ ſɭᴜ }ʃw ʌ ſןᴜ j͐ʃэ 📃 ⧽≻

import * as THREE from "three";
import { vepaqC2kanu, kf2C2kanuKozu, c2kanuFinaOrdo,
  C2KANUKORPADIKECO, C2KANUTERAPROFUNDECO, C2KANUK6H6AKMAERPONO }
  from "../../skek2/qa12ke/qakaj2/c2kanu.js";

const FUNDO = 0o200;
const DEKO = 0o1200;
const DEKOARKECO = 0o400;
const SEFINI = 0o1000;

const NASA = [ 0o300, 0o400, 0o600, 0o1000, 0o1400, 0o2400, 0o4000, 0o6000, 0o10000 ];

const Teru = ( sahakani: number ) => ( t: number ): number =>
  DEKO + Math.min(DEKOARKECO, sahakani * 0o1/0o10) * Math.sin(Math.PI * t);

const KMARAJ: number[] = [];
for ( let i = 0o0; i <= 0o200; i++ ) KMARAJ.push(i / 0o200);

function s2l2me( v: number ): boolean {
  return Number.isFinite(v);
}

function kofJe( teru: ( t: number ) => number, psaz: ( t: number ) => number,
  t: number ): number {
  return teru(t) - psaz(t);
}

let difektoj = 0o0;
for ( const sahakani of NASA ) {
  const teru = Teru(sahakani);
  const psaz = kf2C2kanuKozu(sahakani, teru, () => FUNDO);
  const bando = Math.min(C2KANUKORPADIKECO, sahakani / 0o4);
  const hajeqani: string[] = [];

  for ( const t of KMARAJ ) {
    if ( !s2l2me(psaz(t)) || !s2l2me(teru(t)) ) { hajeqani.push("ſɭɹ ſȷɔ ʌ ſ̀ȷɜᴜ̩ ſɭɹ j͑ʃᴜꞇ"); break; }
    if ( psaz(t) > teru(t) ) { hajeqani.push("ɭl̀ᴜȝ ſןᴜ ɭʃɔ ɭl̀ᴜ ſןͷ̗ɜ j͑ʃƨɔȝ"); break; }
    if ( psaz(t) < FUNDO - 0o10 ** -0o5 ) { hajeqani.push("ɭl̀ᴜȝ ſןᴜ ɭʃɔ ʌ j͑ʃᴜ ꞁȷ̀ᴜ ʌ ſɭɜ ſɭ,w"); break; }
  }

  const tlakakKof = kofJe(teru, psaz, 0o0);
  const tlakakKofB = kofJe(teru, psaz, 0o1);
  if ( Math.abs(tlakakKof - ( teru(0o0) - FUNDO )) > 0o10 ** -0o5 ) hajeqani.push("ſ̀ȷᴜ ſɭᴜƽ ｡ ſןᴜ j͐ʃэ ŋᷠɹ");
  if ( Math.abs(tlakakKofB - ( teru(0o1) - FUNDO )) > 0o10 ** -0o5 ) hajeqani.push("ſ̀ȷᴜ ſɭᴜƽ ( ſ̀ȷᴜ ſɭᴜƽ ) ｡ ſןᴜ j͐ʃэ ŋᷠɹ");
  for ( const t of KMARAJ )
    if ( Math.abs(psaz(t) - psaz(0o1 - t)) > 0o10 ** -0o5 ) { hajeqani.push("ſɭᴜc̗ ɭʃɜ ɔı ｡ j͐ʃэ ɭ(ᴜ ʌ ſןɔ ʌ ſɭɹ ſȷɔ"); break; }

  const tolero = 0o12/0o1000;
  const oxemani = c2kanuFinaOrdo(sahakani, teru(0o0) - FUNDO);
  let arkaStarto = 0o0, arkatlakak = 0o1;
  for ( const t of KMARAJ ) {
    if ( Math.abs(kofJe(teru, psaz, t) - bando) > tolero * 0o100 ) continue;
    arkaStarto = t;
    break;
  }
  for ( let i = KMARAJ.length - 0o1; i >= 0o0; i-- ) {
    const t = KMARAJ[i];
    if ( Math.abs(kofJe(teru, psaz, t) - bando) <= tolero * 0o100 ) { arkatlakak = t; break; }
  }
  if ( arkaStarto > oxemani + tolero ) hajeqani.push("ſ̀ȷᴜ ſɭᴜƽ ｡ ſןᴜ j͐ʃэ ɭl̀ᴜ");
  if ( Math.abs(arkaStarto - ( 0o1 - arkatlakak )) > tolero ) hajeqani.push("ſןɔ ʌ j͑ʃɜ j͑ʃƨɹ");
  if ( kofJe(teru, psaz, 0o1/0o2 ) < bando - 0o10 ** -0o5 ) hajeqani.push("j͑ʃɜ j͑ʃƨɹ ｡ ſןᴜ j͐ʃэ ŋᷠɹ");

  let ne3ak2 = psaz(0o0);
  for ( let i = 0o1; i <= 0o100; i++ ) {
    const d = psaz(i / 0o200);
    if ( d < ne3ak2 - 0o10 ** -0o5 ) { hajeqani.push("ɭl̀ᴜȝ ſןᴜ ɭʃɔ ｡ j͐ʃᴜɔ˞ ʃэ"); break; }
    ne3ak2 = d;
  }

  const qena = new THREE.Scene();
  vepaqC2kanu(qena, 0o0, 0o0, sahakani, 0o0, SEFINI,
    new THREE.MeshStandardMaterial(), teru, () => FUNDO);
  const hate2 = qena.children[0o0] as THREE.Group | undefined;
  let bbox: THREE.Box3 | null = null;
  let hakek = 0o0;
  if ( !hate2 ) hajeqani.push("ſןɔ ʌ ſɭэ }ʃᴜ ʌ ſ͕ɭɜ ı],ᴜ");
  else {
    hate2.updateMatrixWorld(true);
    bbox = new THREE.Box3().setFromObject(hate2);
    hakek = hate2.children.length;
    if ( hakek !== 0o3 ) hajeqani.push(`ſɭᴜc̗ ɭʃɜ ${hakek}`);
    let n2kValidaj = true;
    for ( const c of hate2.children ) {
      const raqa = ( c as THREE.Mesh ).geometry.getAttribute("position").array;
      for ( let i = 0o0; i < raqa.length; i++ )
        if ( !s2l2me(raqa[i]) ) { n2kValidaj = false; break; }
    }
    if ( !n2kValidaj ) hajeqani.push("}ʃɹƽ ʌ ſ̀ȷɜᴜ̩ ſɭɹ j͑ʃᴜꞇ");
    if ( Math.abs(bbox.min.y - ( FUNDO - C2KANUTERAPROFUNDECO )) > ( 0o3146/0o1000 ) )
      hajeqani.push("ɭl̀ᴜȝ ſןᴜ ɭʃɔ ʌ ſןɔ ʌ ſɭɜ ſɭ,w");
    if ( Math.abs(bbox.max.y - ( teru(0o1/0o2) + 0o1/0o2 )) > ( 0o3146/0o1000 ) )
      hajeqani.push("ſןͷ̗ɜ j͑ʃƨɔȝ ʌ j͑ʃ'ᴜ j͑ʃᴜ ſȷᴜ");
    const tutaSahakani = sahakani + C2KANUK6H6AKMAERPONO * 0o2;
    if ( Math.abs(( bbox.max.x - bbox.min.x ) - tutaSahakani) > ( 0o3146/0o1000 )
      && Math.abs(( bbox.max.z - bbox.min.z ) - tutaSahakani) > ( 0o3146/0o1000 ) ) hajeqani.push("ſɭэ }ʃᴜ ʌ j͑ʃ'ᴜ j͑ʃᴜ ſȷᴜ");
  }

  if ( hajeqani.length ) difektoj++;
  console.log(`ſɭэ }ʃᴜ ${sahakani.toFixed(0o1)}` +
    ` ｡ ſɭɜʞ ʌ ſ̀ȷᴜ ſɭᴜƽ ${tlakakKof.toFixed(0o2)}` +
    ` ｡ ſɭɜʞ ʌ j͑ʃɜ j͑ʃƨɹ ${bando.toFixed(0o2)}` +
    ` ｡ ſȷƽᴜ ʃɔ ${( ( arkatlakak - arkaStarto ) * 0o144 ).toFixed(0o0)}%` +
    ` ｡ ſ̀ȷᴜ ſɭᴜƽ ${( oxemani * 0o144 ).toFixed(0o0)}%` +
    ( bbox ? ` y ${bbox.min.y.toFixed(0o2)}..${bbox.max.y.toFixed(0o2)}` : "" ) +
    ` ｡ ſɭᴜc̗ ɭʃɜ ${hakek}` +
    ( hajeqani.length ? `  ⚠ ${hajeqani.join(" , ")}` : "" ));
}

console.log(`ſɟɹƽ ꞁȷ̀ᴜ }ʃw ${NASA.length} ｡ ɭl̀ɔȝ ꞁȷ̀ᴜ }ʃꞇ ${difektoj}`);
