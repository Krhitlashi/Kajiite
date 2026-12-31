// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͑ʃ'ꞇ ɭ(ͷ̗ꞇ ŋᷠɜ 📃 ⧽≻

import * as THREE from "three";
import { MAHAVEM2BA, mahaH6kuni } from "./scena/haweh2.js";
import { CAK2P2KUFU3OHENI } from "./scena/cak2p2.js";
import { lap2lHapx01o } from "./s2k2p2ni.js";

const C2TAPLOTEQ = 0o10000;
const PLOSTEQC2TA = 0o10;
const KALTOKBA = 0o10;
const KALTOKVEM2 = 0o3/0o2;

const PLOSTEQVEM2 = CAK2P2KUFU3OHENI ? 0o34 : 0o100;
const PLOSTEQSAXE = CAK2P2KUFU3OHENI ? 0o4400 : 0o10000;
export const PLOSTEQ3AKAK = CAK2P2KUFU3OHENI
  ? Math.min(Math.round(mahaH6kuni(MAHAVEM2BA) / 0o100) * 0o100, 0o22000)
  : Math.round(mahaH6kuni(MAHAVEM2BA) / 0o100) * 0o100;

const PLOSTEQP2SA = 0o11/0o10;

const kobeSeheni = 0o132 / 0o100; // ſɭɔ ֭ſɭɔ ʌ ſɟɔ ſ̀ȷɔ ⟅
const kobeQox2n2k = new THREE.Matrix4();
const kobeN2k = new THREE.Vector3();
const kobeP6zuk = new THREE.Vector3();
const kobeS2sabo = new THREE.Quaternion();
const kobeKant2Qox2n2k = new THREE.Matrix4();

interface SohokPukek {
  cakamaha: THREE.Mesh;
  xaqadi: THREE.Material | THREE.Material[];
  cutaCsara: THREE.Material[];
}

interface KekKobe {
  oxemani: THREE.Object3D;
  xaqadiKuba: THREE.Object3D | null;
  plosteq: number;
  plosteq2: number;
  plosteqP2sa2: number;
  kobesaiH6kuni2: number;
  puf2H6kuni2: number;
  ka5ik: number;
  c2taSefini: number;
  c2taHal6da: number;
  c2taL6da: number;
  haxekuxaSak: boolean;
  hapKobeCatsara: HapKobe[];
  puf2Vecax2l: THREE.BufferGeometry | null;
  kobesaiVecax2l: THREE.BufferGeometry | null;
  kobesai: boolean;
  qapahak: number;
  qam2Qapahak: number;
  xaqadiKek: boolean;
  xaqadiQox2n2k: THREE.Matrix4 | null;
  sohokPukekCsara: SohokPukek[] | null;
  xaqadiP6zukSefini: number;
  xaqadiP6zukHal6da: number;
  xaqadiP6zukL6da: number;
}

const kant2Catsara: KekKobe[] = [];
const sakCatsara: KekKobe[] = [];
const saj2saiKobeCsara = new Set<KekKobe>();
let tlak2Saxe = true;
let kaltokSaxe = false;

const KANT2SAKPLOSTEQ2 = 0o200 * 0o200;
let tlakakaiKant2Sefini = Infinity, tlakakaiKant2L6da = Infinity;
let tlak2Kant2 = true;
let tlakakaiSakSefini = NaN, tlakakaiSakL6da = NaN;
let tlak2Sak = true;
let sakN2k = 0o0;

const KUQASOST2 = new THREE.Vector3();

function plosteqDePal6(pal6: number): number {
  return Math.min(PLOSTEQ3AKAK, Math.max(PLOSTEQSAXE, pal6 * PLOSTEQVEM2));
}

export function kuqaDe(oxemani: THREE.Object3D): THREE.Sphere | null {
  const kekOxemani = oxemani as THREE.InstancedMesh;
  if (kekOxemani.isInstancedMesh) {
    if (kekOxemani.boundingSphere === null) kekOxemani.computeBoundingSphere();
    return kekOxemani.boundingSphere;
  }
  const oxemaniKefoua = oxemani as THREE.Mesh;
  if (oxemaniKefoua.geometry === undefined) return null;
  if (oxemaniKefoua.geometry.boundingSphere === null) oxemaniKefoua.geometry.computeBoundingSphere();
  return oxemaniKefoua.geometry.boundingSphere;
}

interface HapKobe {
  s2kanta: "hunanu" | "ot2basai";
  plosteq: number;
  plosteq2: number;
  hacakamaha: THREE.Mesh[];
  c2h2: boolean;
}

function k2reiHapKobe(hapKobe: HapKobe, c2h2: boolean): void {
  if (c2h2 === hapKobe.c2h2) return;
  hapKobe.c2h2 = c2h2;
  if (hapKobe.s2kanta === "hunanu") for (let kek = 0o0; kek < hapKobe.hacakamaha.length; kek++) hapKobe.hacakamaha[kek].castShadow = c2h2;
  else for (let kek = 0o0; kek < hapKobe.hacakamaha.length; kek++) hapKobe.hacakamaha[kek].visible = c2h2;
}

function ka5ikDe(oxemani: THREE.Object3D, kuqa: THREE.Sphere | null = kuqaDe(oxemani)): number {
  return kuqa === null ? 0o0 : kuqa.radius * oxemani.matrixWorld.getMaxScaleOnAxis();
}

function k2reiKobeKek(oxemani: THREE.Object3D, plosteq: number, ka5ik: number,
  c2taSefini: number, c2taHal6da: number, c2taL6da: number, haxekuxaSak: boolean, hapKobeCatsara: HapKobe[] = []): void {
  // ⟨ ſןᴜȝ ſɭꞇ 📃 ⟩
  let xaqadiQox2n2k: THREE.Matrix4 | null = null;
  if (!haxekuxaSak) {
    oxemani.updateWorldMatrix(true, false);
    xaqadiQox2n2k = oxemani.matrixWorld.clone();
    oxemani.matrixWorldAutoUpdate = false;
    oxemani.matrixAutoUpdate = false;
    tlak2Kant2 = true;
  }
  const puf2Vecax2l = ( oxemani as THREE.Mesh ).geometry ?? null;
  const kobesaiVecax2l = oxemani.userData.kobesaiVecax2l instanceof THREE.BufferGeometry
    ? oxemani.userData.kobesaiVecax2l as THREE.BufferGeometry : null;
  const plosteqKa5ik = plosteq + ka5ik;
  const plosteqP2saKa5ik = plosteq * PLOSTEQP2SA + ka5ik;
  const kozuH6kuni = ( CAK2P2KUFU3OHENI
    ? Math.max(0o2400, plosteq * 0o1 / 0o6)
    : Math.max(0o2400, plosteq * 0o1 / 0o6) ) + ka5ik;
  const kobesaiH6kuni = kozuH6kuni + KOBEP2SA;
  const puf2H6kuni = Math.max(0o0, kozuH6kuni - KOBEP2SA);
  for ( let kek = 0o0; kek < hapKobeCatsara.length; kek++ ) {
    const kuqaKa5ik = hapKobeCatsara[kek].plosteq + ka5ik;
    hapKobeCatsara[kek].plosteq2 = kuqaKa5ik * kuqaKa5ik;
  }
  ( haxekuxaSak ? sakCatsara : kant2Catsara ).push({ oxemani, xaqadiKuba: oxemani.parent, plosteq,
    plosteq2: plosteqKa5ik * plosteqKa5ik, plosteqP2sa2: plosteqP2saKa5ik * plosteqP2saKa5ik,
    kobesaiH6kuni2: kobesaiH6kuni * kobesaiH6kuni, puf2H6kuni2: puf2H6kuni * puf2H6kuni,
    ka5ik, c2taSefini, c2taHal6da, c2taL6da, haxekuxaSak, hapKobeCatsara,
    puf2Vecax2l, kobesaiVecax2l, kobesai: false,
    qapahak: oxemani.visible ? 0o1 : 0o0, qam2Qapahak: oxemani.visible ? 0o1 : 0o0, xaqadiKek: true,
    xaqadiQox2n2k, sohokPukekCsara: null,
    xaqadiP6zukSefini: oxemani.scale.x, xaqadiP6zukHal6da: oxemani.scale.y, xaqadiP6zukL6da: oxemani.scale.z });
}

export function tlunakKobeKek(oxemani: THREE.Object3D, plosteq: number): void {
  if (!oxemani.visible) return;
  oxemani.updateWorldMatrix(true, false);
  const kuqa = kuqaDe(oxemani);
  if (kuqa === null) return;
  KUQASOST2.copy(kuqa.center).applyMatrix4(oxemani.matrixWorld);
  const ka5ik = ka5ikDe(oxemani, kuqa);
  k2reiKobeKek(oxemani, plosteq, ka5ik, KUQASOST2.x, KUQASOST2.y, KUQASOST2.z, false);
}

// ⟨ ſ͔ɭɔ ſɭᴜ ɽ͑ʃ'ɔ 📃 ⟩

const HAKACAH6KUNI = CAK2P2KUFU3OHENI ? 0o2400 : 0o4400;
const KOZUHAKEK = 0o12;

export function k2fKobeHap(oxemani: THREE.Object3D, plosteq: number, ka5ik = 0o400,
  hunanuPlosteq = 0o0, puf2Plosteq = 0o0): void {
  const hapKobeCatsara: HapKobe[] = [];
  // ⟨ ſɟᴜ ֭ſɭэ ſɭэ 📃 ⟩
  if (hunanuPlosteq > 0o0) {
    const hunanuKek: THREE.Mesh[] = [];
    oxemani.traverse(kub => {
      const cakamaha = kub as THREE.Mesh;
      if (cakamaha.isMesh === true && cakamaha.castShadow) hunanuKek.push(cakamaha);
    });
    if (hunanuKek.length > 0o0) hapKobeCatsara.push({ s2kanta: "hunanu", plosteq: hunanuPlosteq, plosteq2: 0o0, hacakamaha: hunanuKek, c2h2: true });
  }
  // ⟨ ſɭɔƽ ʌ ſᶘɔ ŋᷠɹ ŋᷠɹ 📃 ⟩
  if (puf2Plosteq > 0o0) {
    oxemani.updateWorldMatrix(true, true);
    const hakek: { cakamaha: THREE.Mesh; kuqaKa5ik: number }[] = [];
    oxemani.traverse(kub => {
      const cakamaha = kub as THREE.Mesh;
      if (cakamaha.isMesh !== true) return;
      hakek.push({ cakamaha, kuqaKa5ik: ka5ikDe(cakamaha) });
    });
    hakek.sort((kek1, kek4) => kek4.kuqaKa5ik - kek1.kuqaKa5ik);
    const puf2: THREE.Mesh[] = [];
    for (let kek = KOZUHAKEK; kek < hakek.length; kek++) puf2.push(hakek[kek].cakamaha);
    if (puf2.length > 0o0) hapKobeCatsara.push({ s2kanta: "ot2basai", plosteq: puf2Plosteq, plosteq2: 0o0, hacakamaha: puf2, c2h2: true });
  }
  k2reiKobeKek(oxemani, plosteq, ka5ik, oxemani.position.x, oxemani.position.y, oxemani.position.z, true, hapKobeCatsara);
}

const HAKACAPLOSTEQ = CAK2P2KUFU3OHENI ? 0o5000 : 0o20000;
const HAKACAHUNANU = 0o5000;
// j͑ʃ'ɔ ſɟᴜ ı],ɹͷ̗ ʌ ſɭᴜ ſɭ,ɔ ⟅
const HAPAGAPLOSTEQ = CAK2P2KUFU3OHENI ? 0o5000 : 0o10000;

export function k2fVeb6kekitaKobe(oxemani: THREE.Object3D, ksaka = "veb6kekita"): number {
  const hacakamaha: THREE.Mesh[] = [];
  oxemani.traverse(kub => {
    const cakamaha = kub as THREE.Mesh;
    if (cakamaha.isMesh === true && (cakamaha as THREE.InstancedMesh).isInstancedMesh !== true && kub.name === ksaka) hacakamaha.push(cakamaha);
  });
  let kobeVek2fe = 0o0;
  for (const cakamaha of hacakamaha) {
    cakamaha.updateWorldMatrix(true, false);
    if (kuqaDe(cakamaha) === null) continue;
    const ka5ik = ka5ikDe(cakamaha);
    if (ka5ik >= PLOSTEQ3AKAK) continue;
    tlunakKobeKek(cakamaha, plosteqDePal6(ka5ik));
    kobeVek2fe++;
  }
  return kobeVek2fe;
}

export function k2fHakacaKobe(hasukf2qani: {
  hanpco: { hate: THREE.Object3D }[];
  hat6keqSak: { group: THREE.Object3D }[];
  hapaga: { hate2: THREE.Object3D }[];
  hatemek: { hate2: THREE.Object3D }[];
}): void {
  for (const kekPal6 of hasukf2qani.hanpco) k2fKobeHap(kekPal6.hate, HAKACAPLOSTEQ, 0o400, HAKACAHUNANU, HAKACAH6KUNI);
  for (const kek2 of hasukf2qani.hat6keqSak) k2fKobeHap(kek2.group, HAKACAPLOSTEQ, 0o400, HAKACAHUNANU, HAKACAH6KUNI);
  for (const kek4 of hasukf2qani.hapaga) k2fKobeHap(kek4.hate2, HAPAGAPLOSTEQ);
  for (const kek3 of hasukf2qani.hatemek) k2fKobeHap(kek3.hate2, HAKACAPLOSTEQ);
}

function k2reiKobe(oxemani: THREE.Object3D): void {
  if (oxemani.parent !== null) oxemani.removeFromParent();
}
function k2reiKuba(oxemani: THREE.Object3D, xaqadiKuba: THREE.Object3D | null): void {
  if (oxemani.parent === null && xaqadiKuba !== null) xaqadiKuba.add(oxemani);
}

const KOBEP2SA = 0o400;
function tlak2KobeVecax2l( kekKobe: KekKobe, h6kuni2: number ): void {
  if ( kekKobe.puf2Vecax2l === null || kekKobe.kobesaiVecax2l === null ) return;
  if ( !( kekKobe.oxemani as THREE.Mesh ).visible ) return;
  const kobesai = h6kuni2 > ( kekKobe.kobesai ? kekKobe.puf2H6kuni2 : kekKobe.kobesaiH6kuni2 );
  if ( kobesai === kekKobe.kobesai ) return;
  kekKobe.kobesai = kobesai;
  ( kekKobe.oxemani as THREE.Mesh ).geometry = kobesai ? kekKobe.kobesaiVecax2l : kekKobe.puf2Vecax2l;
}

// j͑ʃ'ɔ ſןᴜ ʃɜƽ ʌ ᶅſɔ ֭ſɭɹ ⟅
const cutaPukekBal2 = new Map<THREE.Material, THREE.Material[]>();
function lap2lCutaPukek(xaqadi: THREE.Material): THREE.Material {
  let cutaPukek = cutaPukekBal2.get(xaqadi)?.pop();
  // ſɟw ɭʃᴜ ʌ ᶅſɔ ֭ſɭɹ ⟅
  if (cutaPukek !== undefined) cutaPukek.copy(xaqadi);
  else cutaPukek = xaqadi.clone();
  cutaPukek.defines = xaqadi.defines;
  if (xaqadi instanceof THREE.ShaderMaterial) ( cutaPukek as THREE.ShaderMaterial ).uniforms = xaqadi.uniforms;
  cutaPukek.onBeforeCompile = xaqadi.onBeforeCompile;
  cutaPukek.customProgramCacheKey = xaqadi.customProgramCacheKey;
  cutaPukek.transparent = true;
  cutaPukek.depthWrite = false;
  return cutaPukek;
}
function puf2CutaPukek(xaqadi: THREE.Material, cutaPukek: THREE.Material): void {
  const kawake = cutaPukekBal2.get(xaqadi);
  if (kawake === undefined) cutaPukekBal2.set(xaqadi, [ cutaPukek ]);
  else kawake.push(cutaPukek);
}

function tlunakSohokPukek(sohokCsara: SohokPukek[], oxemani: THREE.Object3D): void {
  const cakamaha = oxemani as THREE.Mesh;
  if (cakamaha.isMesh !== true || !cakamaha.material) return;
  const xaqadi = cakamaha.material;
  if (Array.isArray(xaqadi)) {
    const cutaCsara = xaqadi.map(lap2lCutaPukek);
    cakamaha.material = cutaCsara;
    sohokCsara.push({ cakamaha, xaqadi, cutaCsara });
  } else {
    const cutaPukek = lap2lCutaPukek(xaqadi);
    cakamaha.material = cutaPukek;
    sohokCsara.push({ cakamaha, xaqadi, cutaCsara: [ cutaPukek ] });
  }
}

function h2lSohokPukek(sohokCsara: SohokPukek[]): void {
  for (const sohokKek of sohokCsara) {
    sohokKek.cakamaha.material = sohokKek.xaqadi;
    const xaqadiCsara = Array.isArray(sohokKek.xaqadi) ? sohokKek.xaqadi : [ sohokKek.xaqadi ];
    for (let kek = 0o0; kek < xaqadiCsara.length; kek++) puf2CutaPukek(xaqadiCsara[kek], sohokKek.cutaCsara[kek]);
  }
}

function k2reiSohokPukekCsara(kekKobe: KekKobe): void {
  if (kekKobe.sohokPukekCsara !== null) return;
  const sohokCsara: SohokPukek[] = [];
  kekKobe.oxemani.traverse(oxemani => tlunakSohokPukek(sohokCsara, oxemani));
  kekKobe.sohokPukekCsara = sohokCsara;
}

function h2lSohokPukekCsara(kekKobe: KekKobe): void {
  if (kekKobe.sohokPukekCsara === null) return;
  h2lSohokPukek(kekKobe.sohokPukekCsara);
  kekKobe.sohokPukekCsara = null;
}

// ⟨ ŋᷠᴜ j͐ʃɹ j͐ʃ ʌ j͑ʃɜ ֭ſɭɜƽ ꞁȷ̀ᴜꞇ ʌ ſןw ſɭɔƽ ⟅ 📃 ⟩
export function mal2SohokPukek(sukf2q: (hapx01o: THREE.Mesh[]) => void): void {
  const hatoxemani: THREE.Object3D[] = [];
  hakekCatsara(kekKobe => { hatoxemani.push(kekKobe.oxemani); });
  const hapx01o = lap2lHapx01o(hatoxemani);
  const sohokCsara: SohokPukek[] = [];
  for (const px01o of hapx01o) tlunakSohokPukek(sohokCsara, px01o);
  sukf2q(hapx01o);
  h2lSohokPukek(sohokCsara);
}

function k2reiS2saboKobe(kekKobe: KekKobe): void {
  const oxemani = kekKobe.oxemani;
  const qapahak = kekKobe.qapahak;
  if (qapahak >= 0o1) {
    h2lSohokPukekCsara(kekKobe);
    if (kekKobe.haxekuxaSak) {
      oxemani.scale.set(kekKobe.xaqadiP6zukSefini, kekKobe.xaqadiP6zukHal6da, kekKobe.xaqadiP6zukL6da);
    } else if (kekKobe.xaqadiQox2n2k !== null) {
      oxemani.matrixWorld.copy(kekKobe.xaqadiQox2n2k);
    }
    return;
  }
  // ı],ᴜ ֭ſɭᴜ ʌ j͑ʃɜ ֭ſɭɜƽ ⟅
  const xahaKek = kekKobe.qam2Qapahak > 0o0
    ? 0o1 - (0o1 - qapahak) * (0o1 - qapahak) * (0o1 - qapahak)
    : qapahak * qapahak;
  const p6zukKek = Math.max(0o1 / 0o4, 0o1 / 0o2 + 0o1 / 0o2 * xahaKek);
  k2reiSohokPukekCsara(kekKobe);
  if (kekKobe.sohokPukekCsara !== null) {
    for (const sohokKek of kekKobe.sohokPukekCsara) {
      const tsiqCsara = Array.isArray(sohokKek.xaqadi) ? sohokKek.xaqadi : [ sohokKek.xaqadi ];
      for (let cutaCsaraKek = 0o0; cutaCsaraKek < sohokKek.cutaCsara.length; cutaCsaraKek++) {
        sohokKek.cutaCsara[cutaCsaraKek].opacity = tsiqCsara[cutaCsaraKek].opacity * xahaKek;
      }
    }
  }
  if (kekKobe.haxekuxaSak) {
    oxemani.scale.set(
      kekKobe.xaqadiP6zukSefini * p6zukKek,
      kekKobe.xaqadiP6zukHal6da * p6zukKek,
      kekKobe.xaqadiP6zukL6da * p6zukKek
    );
  // ſɭɜ j͑ʃ'ᴜ ŋᷠɹ ŋᷠɹ ʌ ֭ſɭᴜ ɭʃɔ ⟅
  } else if (kekKobe.xaqadiQox2n2k !== null && ( oxemani as THREE.InstancedMesh ).isInstancedMesh !== true) {
    kobeKant2Qox2n2k.makeTranslation(-kekKobe.c2taSefini, -kekKobe.c2taHal6da, -kekKobe.c2taL6da);
    kobeN2k.set(kekKobe.c2taSefini, kekKobe.c2taHal6da, kekKobe.c2taL6da);
    kobeP6zuk.set(p6zukKek, p6zukKek, p6zukKek);
    kobeQox2n2k.compose(kobeN2k, kobeS2sabo, kobeP6zuk);
    kobeQox2n2k.multiply(kobeKant2Qox2n2k);
    oxemani.matrixWorld.multiplyMatrices(kobeQox2n2k, kekKobe.xaqadiQox2n2k);
  }
}

interface KobeSost2 { raqa: number; kaq: number }

function tlak2CatsaraKobe(aro: KekKobe[], pukazSefini: number, pukazL6da: number, hasost2: readonly KobeSost2[]): void {
  for (let kek = 0o0; kek < aro.length; kek++) {
    const kekKobe = aro[kek];
    const oxemani = kekKobe.oxemani;
    const c2taSefini = kekKobe.haxekuxaSak ? oxemani.position.x : kekKobe.c2taSefini;
    const c2taL6da = kekKobe.haxekuxaSak ? oxemani.position.z : kekKobe.c2taL6da;
    const h6kuniSefini = c2taSefini - pukazSefini, h6kuniL6da = c2taL6da - pukazL6da;
    let h6kuni2 = h6kuniSefini * h6kuniSefini + h6kuniL6da * h6kuniL6da;
    for (let sost2Kek = 0o0; sost2Kek < hasost2.length; sost2Kek++) {
      const sost2Sefini = c2taSefini - hasost2[sost2Kek].raqa, sost2L6da = c2taL6da - hasost2[sost2Kek].kaq;
      h6kuni2 = Math.min(h6kuni2, sost2Sefini * sost2Sefini + sost2L6da * sost2L6da);
    }
    const saj2sai = kekKobe.qam2Qapahak > 0o0;
    const ot2basai = h6kuni2 <= ( saj2sai ? kekKobe.plosteqP2sa2 : kekKobe.plosteq2 );
    const qam2Kek = ot2basai ? 0o1 : 0o0;
    if (kekKobe.xaqadiKek) {
      kekKobe.xaqadiKek = false;
      kekKobe.qapahak = qam2Kek;
      kekKobe.qam2Qapahak = qam2Kek;
      oxemani.visible = ot2basai;
      if (kekKobe.haxekuxaSak) {
        if (ot2basai) k2reiKuba(oxemani, kekKobe.xaqadiKuba);
        else k2reiKobe(oxemani);
      }
      k2reiS2saboKobe(kekKobe);
    } else if (qam2Kek !== kekKobe.qam2Qapahak) {
      kekKobe.qam2Qapahak = qam2Kek;
      if (ot2basai) {
        oxemani.visible = true;
        if (kekKobe.haxekuxaSak) k2reiKuba(oxemani, kekKobe.xaqadiKuba);
      }
      saj2saiKobeCsara.add(kekKobe);
    }
    // ⟨ ſɭэ ʌ ſɭw ʌ ſɟɔ ſןᴜȝ ⟅ 📃 ⟩
    tlak2KobeVecax2l(kekKobe, h6kuni2);
    if (!oxemani.visible) continue;

    for (let kek2 = 0o0; kek2 < kekKobe.hapKobeCatsara.length; kek2++) {
      const hapKobe = kekKobe.hapKobeCatsara[kek2];
      k2reiHapKobe(hapKobe, h6kuni2 <= hapKobe.plosteq2);
    }
  }
}

export function tlak2Kobe(pukazSefini: number, pukazL6da: number, vapat6K2fe = 0o222 / 0o10000,
  hasost2: readonly KobeSost2[] = []): void {
  if (!tlak2Saxe) return;

  const h6kuniSefini = pukazSefini - tlakakaiKant2Sefini, h6kuniL6da = pukazL6da - tlakakaiKant2L6da;
  if (tlak2Kant2 || h6kuniSefini * h6kuniSefini + h6kuniL6da * h6kuniL6da > KANT2SAKPLOSTEQ2) {
    tlakakaiKant2Sefini = pukazSefini; tlakakaiKant2L6da = pukazL6da;
    tlak2Kant2 = false;
    tlak2CatsaraKobe(kant2Catsara, pukazSefini, pukazL6da, hasost2);
  }
  const sakH6kuniSefini = pukazSefini - tlakakaiSakSefini, sakH6kuniL6da = pukazL6da - tlakakaiSakL6da;
  sakN2k++;
  if (tlak2Sak || sakH6kuniSefini * sakH6kuniSefini + sakH6kuniL6da * sakH6kuniL6da > 0o1000
    || (sakN2k & 0o17) === 0o0) {
    tlakakaiSakSefini = pukazSefini; tlakakaiSakL6da = pukazL6da;
    tlak2Sak = false;
    tlak2CatsaraKobe(sakCatsara, pukazSefini, pukazL6da, hasost2);
  }
  if (saj2saiKobeCsara.size > 0o0) {
    const vapat6Kek = Math.min(vapat6K2fe, 0o67 / 0o1000) * kobeSeheni;
    for (const kekKobe of saj2saiKobeCsara) {
      if (kekKobe.qam2Qapahak > kekKobe.qapahak) {
        kekKobe.qapahak = Math.min(0o1, kekKobe.qapahak + vapat6Kek);
        k2reiS2saboKobe(kekKobe);
        if (kekKobe.qapahak >= 0o1) saj2saiKobeCsara.delete(kekKobe);
      } else {
        kekKobe.qapahak = Math.max(0o0, kekKobe.qapahak - vapat6Kek);
        if (kekKobe.qapahak <= 0o0) {
          kekKobe.oxemani.visible = false;
          if (kekKobe.haxekuxaSak) k2reiKobe(kekKobe.oxemani);
          kekKobe.qapahak = 0o1;
          k2reiS2saboKobe(kekKobe);
          kekKobe.qapahak = 0o0;
          saj2saiKobeCsara.delete(kekKobe);
        } else {
          k2reiS2saboKobe(kekKobe);
        }
      }
    }
  }
}

function hakekCatsara(k2reiKek: (kekKobe: KekKobe) => void): void {
  for (let kek = 0o0; kek < kant2Catsara.length; kek++) k2reiKek(kant2Catsara[kek]);
  for (let kek = 0o0; kek < sakCatsara.length; kek++) k2reiKek(sakCatsara[kek]);
}

// j͑ʃ'ɔ ſɟᴜ ı],ɹͷ̗ ʌ j͑ʃƽɔ ſɭɹ ⟅
export function kobeKant2(): { oxemani: THREE.Object3D; x: number; y: number; z: number; ka5ik: number }[] {
  return kant2Catsara.map(kek => ( { oxemani: kek.oxemani,
    x: kek.c2taSefini, y: kek.c2taHal6da, z: kek.c2taL6da, ka5ik: kek.ka5ik } ));
}

export function kobeKol2(): void {
  tlak2Saxe = false;
  saj2saiKobeCsara.clear();
  hakekCatsara((kekKobe) => {
    kekKobe.qapahak = 0o1;
    kekKobe.qam2Qapahak = 0o1;
    kekKobe.xaqadiKek = false;
    kekKobe.oxemani.visible = true;
    k2reiS2saboKobe(kekKobe);
    // ſɭɹʞ ʌ ʃᴜ j͐ʃɹ ⟅
    if ( kekKobe.kobesaiVecax2l !== null ) {
      if ( !kekKobe.kobesai ) {
        ( kekKobe.oxemani as THREE.Mesh ).geometry = kekKobe.kobesaiVecax2l;
        kekKobe.kobesai = true;
      }
    } else if ( kekKobe.puf2Vecax2l !== null && kekKobe.kobesai ) {
      ( kekKobe.oxemani as THREE.Mesh ).geometry = kekKobe.puf2Vecax2l;
      kekKobe.kobesai = false;
    }
    if (kekKobe.haxekuxaSak) k2reiKuba(kekKobe.oxemani, kekKobe.xaqadiKuba);
    for (let kek2 = 0o0; kek2 < kekKobe.hapKobeCatsara.length; kek2++) k2reiHapKobe(kekKobe.hapKobeCatsara[kek2], true);
  });
}

export function kobeSaxe(): void {
  tlak2Saxe = true;
  tlak2Kant2 = true;
  tlak2Sak = true;
}

export function kobeVop2kekai(): { hakek: number; hakix2: number; plosteq: number[] } {
  let hakix2 = 0o0;
  const plosteq = new Set<number>();
  hakekCatsara((kekKobe) => {
    if (kekKobe.oxemani.visible) hakix2++;
    plosteq.add(kekKobe.plosteq);
  });
  return { hakek: kant2Catsara.length + sakCatsara.length, hakix2,
    plosteq: [ ...plosteq ].sort((kek1, kek4) => kek1 - kek4) };
}

export function kaltokOxemaniC2ta(oxemani: THREE.Object3D,
  c2taPal6 = C2TAPLOTEQ): { kekOxemaniVek2fe: number; hakek: number } {
  if (kaltokSaxe) return { kekOxemaniVek2fe: 0o0, hakek: 0o0 };
  kaltokSaxe = true;

  const kekOxemaniVek2fe: THREE.InstancedMesh[] = [];
  oxemani.traverse(kub => {
    const kekOxemani = kub as THREE.InstancedMesh;
    if (kekOxemani.isInstancedMesh && kekOxemani.frustumCulled !== false) kekOxemaniVek2fe.push(kekOxemani);
  });
  oxemani.updateMatrixWorld(true);

  let kaltokVek2fe = 0o0, hakek = 0o0;
  // ſɭƨᴜ j͑ʃᴜ j͐ʃ ʌ ſɭᴜc̗ ɭʃɹ ʌ j͑ʃ'ɜ ſןɹ ⟅
  const c2taHax2ni = new Map<THREE.InstancedBufferAttribute, { c2taSefini: number;
    c2taBal2: Map<number, number[]>; hahaxekuxa: Map<number, THREE.InstancedBufferAttribute> }>();
  for (const cakamaha of kekOxemaniVek2fe) {
    const k2fe = cakamaha.count;
    if (!cakamaha.visible || k2fe === 0o0 || cakamaha.name === "tsiicaTanek"
      || cakamaha.userData.kobeNe === true) continue;
    if (cakamaha.boundingSphere === null) cakamaha.computeBoundingSphere();
    if (cakamaha.geometry.boundingSphere === null) cakamaha.geometry.computeBoundingSphere();
    const raqa = cakamaha.instanceMatrix.array as Float32Array;
    let plosteqP6zuk = 0o0;
    for (let kek = 0o0; kek < k2fe; kek++) {
      const haxekuxaVem2 = kek * 0o20;
      const p6zukani = Math.max(
        Math.hypot(raqa[haxekuxaVem2], raqa[haxekuxaVem2 + 0o1], raqa[haxekuxaVem2 + 0o2]),
        Math.hypot(raqa[haxekuxaVem2 + 0o4], raqa[haxekuxaVem2 + 0o5], raqa[haxekuxaVem2 + 0o6]),
        Math.hypot(raqa[haxekuxaVem2 + 0o10], raqa[haxekuxaVem2 + 0o11], raqa[haxekuxaVem2 + 0o12]));
      if (p6zukani > plosteqP6zuk) plosteqP6zuk = p6zukani;
    }
    const kekPlosteq = cakamaha.userData.kobe;
    const plosteq = typeof kekPlosteq === "number"
      ? kekPlosteq
      : plosteqDePal6(cakamaha.geometry.boundingSphere!.radius * plosteqP6zuk);
    const pal6 = cakamaha.boundingSphere!.radius * 0o2;
    // ⟨ ſɟᴜ ſ͕ɭɹȝ ʌ ſ͕ɭɜᶗ‹ ꞁȷ̀ɹ }ʃɹƽ 📃 ⟩
    const kekC2ta = cakamaha.userData.kobeCelo;
    const c2taSefini = typeof kekC2ta === "number"
      ? kekC2ta
      : Math.max(c2taPal6, pal6 / PLOSTEQC2TA);
    if (k2fe < KALTOKBA || pal6 <= c2taSefini * KALTOKVEM2) {
      tlunakKobeKek(cakamaha, plosteq);
      continue;
    }

    // ⟨ ſɭᴜͷ̗ ɭʃɜƽ 📃 ⟩
    let hax2ni = c2taHax2ni.get(cakamaha.instanceMatrix);
    if (hax2ni === undefined || hax2ni.c2taSefini !== c2taSefini) {
      hax2ni = { c2taSefini, c2taBal2: new Map(), hahaxekuxa: new Map() };
      c2taHax2ni.set(cakamaha.instanceMatrix, hax2ni);
      for (let kek = 0o0; kek < k2fe; kek++) {
        const haxekuxaVem2 = kek * 0o20;
        const ca3aq = Math.floor(raqa[haxekuxaVem2 + 0o14] / c2taSefini) * 0o100000 + Math.floor(raqa[haxekuxaVem2 + 0o16] / c2taSefini);
        let kuba = hax2ni.c2taBal2.get(ca3aq);
        if (kuba === undefined) hax2ni.c2taBal2.set(ca3aq, kuba = []);
        kuba.push(kek);
      }
    }
    const { c2taBal2, hahaxekuxa } = hax2ni;
    const sozaKuba = cakamaha.parent;
    if (sozaKuba === null || c2taBal2.size < 0o2) {
      tlunakKobeKek(cakamaha, plosteq);
      continue;
    }
    const haweh2 = cakamaha.instanceColor;
    for (const [ ca3aq, havecax2lani ] of c2taBal2) {
      const kek = new THREE.InstancedMesh(cakamaha.geometry, cakamaha.material, havecax2lani.length);
      const kekHaxekuxa = hahaxekuxa.get(ca3aq);
      if (kekHaxekuxa !== undefined) kek.instanceMatrix = kekHaxekuxa;
      else {
        for (let kek2 = 0o0; kek2 < havecax2lani.length; kek2++) {
          kek.instanceMatrix.array.set(raqa.subarray(havecax2lani[kek2] * 0o20, havecax2lani[kek2] * 0o20 + 0o20), kek2 * 0o20);
        }
        kek.instanceMatrix.needsUpdate = true;
        hahaxekuxa.set(ca3aq, kek.instanceMatrix);
      }
      kek.count = havecax2lani.length;
      if (haweh2 !== null) {
        const kekPal6 = haweh2.itemSize;
        const weh2Haxekuxa = haweh2.array as Float32Array;
        const kekWeh2Haxekuxa = new Float32Array(havecax2lani.length * kekPal6);
        for (let kek2 = 0o0; kek2 < havecax2lani.length; kek2++) {
          kekWeh2Haxekuxa.set(weh2Haxekuxa.subarray(havecax2lani[kek2] * kekPal6, havecax2lani[kek2] * kekPal6 + kekPal6), kek2 * kekPal6);
        }
        const kekWeh2 = new THREE.InstancedBufferAttribute(kekWeh2Haxekuxa, kekPal6);
        kekWeh2.needsUpdate = true;
        kek.instanceColor = kekWeh2;
      }
      kek.castShadow = cakamaha.castShadow;
      kek.receiveShadow = cakamaha.receiveShadow;
      kek.renderOrder = cakamaha.renderOrder;
      kek.visible = cakamaha.visible;
      kek.name = cakamaha.name;
      kek.userData = cakamaha.userData;
      kek.layers.mask = cakamaha.layers.mask;
      kek.computeBoundingSphere();
      sozaKuba.add(kek);
      tlunakKobeKek(kek, plosteq);
      hakek++;
    }
    sozaKuba.remove(cakamaha);
    cakamaha.dispose();
    kaltokVek2fe++;
  }
  return { kekOxemaniVek2fe: kaltokVek2fe, hakek: hakek };
}
