// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͑ʃ'ꞇ ɭ(ͷ̗ꞇ ŋᷠɜ 📃 ⧽≻

import * as THREE from "three";
import { MAHAVEM2BA, mahaH6kuni } from "./scena/haweh2.js";
import { CAK2P2KUFU3OHENI } from "./scena/cak2p2.js";

const C2TACA1ARA = 0o100;
const PLOSTEQC2TA = 0o10;
const KALTOKBA = 0o10;
const KALTOKVEM2 = 0o3/0o2;

const PLOSTEQVEM2 = CAK2P2KUFU3OHENI ? 0o50 : 0o100;
const PLOSTEQSAXE = CAK2P2KUFU3OHENI ? 0o60 : 0o100;
const PLOSTEQ3AKAK = CAK2P2KUFU3OHENI
  ? Math.min(Math.round(mahaH6kuni(MAHAVEM2BA)), 0o300)
  : Math.round(mahaH6kuni(MAHAVEM2BA));

const PLOSTEQP2SA = 0o11/0o10;

interface KekKobe {
  obj: THREE.Object3D;
  xaqadiKuba: THREE.Object3D | null;
  plosteq: number;
  plosteq2: number;
  plosteqP2sa2: number;
  kobesaiH6kuni2: number;
  puf2H6kuni2: number;
  ka5ik: number;
  c2taX: number;
  c2taZ: number;
  haxekuxaSak: boolean;
  hapKobeCatsara: HapKobe[];
  puf2Vecax2l: THREE.BufferGeometry | null;
  kobesaiVecax2l: THREE.BufferGeometry | null;
  kobesai: boolean;
}

const kant2Catsara: KekKobe[] = [];
const sakCatsara: KekKobe[] = [];
let tlak2Saxe = true;
let kaltokSaxe = false;

const KANT2SAKPLOSTEQ2 = 0o2 * 0o2;
let tlakakaiKant2X = Infinity, tlakakaiKant2Z = Infinity;
let tlak2Kant2 = true;

const KUQASOST2 = new THREE.Vector3();

function plosteqDePal6(pal6: number): number {
  return Math.min(PLOSTEQ3AKAK, Math.max(PLOSTEQSAXE, pal6 * PLOSTEQVEM2));
}

export function kuqaDe(obj: THREE.Object3D): THREE.Sphere | null {
  const kekOxemani = obj as THREE.InstancedMesh;
  if (kekOxemani.isInstancedMesh) {
    if (kekOxemani.boundingSphere === null) kekOxemani.computeBoundingSphere();
    return kekOxemani.boundingSphere;
  }
  const oxemaniKefoua = obj as THREE.Mesh;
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

function ka5ikDe(obj: THREE.Object3D, kuqa: THREE.Sphere | null = kuqaDe(obj)): number {
  return kuqa === null ? 0o0 : kuqa.radius * obj.matrixWorld.getMaxScaleOnAxis();
}

function k2reiKobeKek(obj: THREE.Object3D, plosteq: number, ka5ik: number,
  c2taX: number, c2taZ: number, haxekuxaSak: boolean, hapKobeCatsara: HapKobe[] = []): void {
  // ⟨ ſןᴜȝ ſɭꞇ 📃 ⟩
  if (!haxekuxaSak) {
    obj.matrixWorldAutoUpdate = false;
    tlak2Kant2 = true;
  }
  const puf2Vecax2l = ( obj as THREE.Mesh ).geometry ?? null;
  const kobesaiVecax2l = obj.userData.kobesaiVecax2l instanceof THREE.BufferGeometry
    ? obj.userData.kobesaiVecax2l as THREE.BufferGeometry : null;
  const plosteqKa5ik = plosteq + ka5ik;
  const plosteqP2saKa5ik = plosteq * PLOSTEQP2SA + ka5ik;
  const kozuH6kuni = ( CAK2P2KUFU3OHENI
    ? Math.max(0o24, plosteq * 0o1 / 0o6)
    : Math.max(0o40, plosteq * 0o1 / 0o4) ) + ka5ik;
  const kobesaiH6kuni = kozuH6kuni + KOBEP2SA;
  const puf2H6kuni = Math.max(0o0, kozuH6kuni - KOBEP2SA);
  for ( let kek = 0o0; kek < hapKobeCatsara.length; kek++ ) {
    const kuqaKa5ik = hapKobeCatsara[kek].plosteq + ka5ik;
    hapKobeCatsara[kek].plosteq2 = kuqaKa5ik * kuqaKa5ik;
  }
  ( haxekuxaSak ? sakCatsara : kant2Catsara ).push({ obj, xaqadiKuba: obj.parent, plosteq,
    plosteq2: plosteqKa5ik * plosteqKa5ik, plosteqP2sa2: plosteqP2saKa5ik * plosteqP2saKa5ik,
    kobesaiH6kuni2: kobesaiH6kuni * kobesaiH6kuni, puf2H6kuni2: puf2H6kuni * puf2H6kuni,
    ka5ik, c2taX, c2taZ, haxekuxaSak, hapKobeCatsara,
    puf2Vecax2l, kobesaiVecax2l, kobesai: false });
}

export function tlunakKobeKek(obj: THREE.Object3D, plosteq: number): void {
  if (!obj.visible) return;
  obj.updateWorldMatrix(true, false);
  const kuqa = kuqaDe(obj);
  if (kuqa === null) return;
  KUQASOST2.copy(kuqa.center).applyMatrix4(obj.matrixWorld);
  k2reiKobeKek(obj, plosteq, ka5ikDe(obj, kuqa), KUQASOST2.x, KUQASOST2.z, false);
}

// ⟨ ſ͔ɭɔ ſɭᴜ ɽ͑ʃ'ɔ 📃 ⟩

const HAKACAH6KUNI = CAK2P2KUFU3OHENI ? 0o24 : 0o44;
const KOZUHAKEK = 0o12;

export function k2fKobeHap(obj: THREE.Object3D, plosteq: number, ka5ik = 0o4,
  hunanuPlosteq = 0o0, puf2Plosteq = 0o0): void {
  const hapKobeCatsara: HapKobe[] = [];
  // ⟨ ſɟᴜ ֭ſɭэ ſɭэ 📃 ⟩
  if (hunanuPlosteq > 0o0) {
    const hunanuKek: THREE.Mesh[] = [];
    obj.traverse(kub => {
      const cakamaha = kub as THREE.Mesh;
      if (cakamaha.isMesh === true && cakamaha.castShadow) hunanuKek.push(cakamaha);
    });
    if (hunanuKek.length > 0o0) hapKobeCatsara.push({ s2kanta: "hunanu", plosteq: hunanuPlosteq, plosteq2: 0o0, hacakamaha: hunanuKek, c2h2: true });
  }
  // ⟨ ſɭɔƽ ʌ ſᶘɔ ŋᷠɹ ŋᷠɹ 📃 ⟩
  if (puf2Plosteq > 0o0) {
    obj.updateWorldMatrix(true, true);
    const hakek: { cakamaha: THREE.Mesh; kuqaKa5ik: number }[] = [];
    obj.traverse(kub => {
      const cakamaha = kub as THREE.Mesh;
      if (cakamaha.isMesh !== true) return;
      hakek.push({ cakamaha, kuqaKa5ik: ka5ikDe(cakamaha) });
    });
    hakek.sort((kek1, kek4) => kek4.kuqaKa5ik - kek1.kuqaKa5ik);
    const puf2: THREE.Mesh[] = [];
    for (let kek = KOZUHAKEK; kek < hakek.length; kek++) puf2.push(hakek[kek].cakamaha);
    if (puf2.length > 0o0) hapKobeCatsara.push({ s2kanta: "ot2basai", plosteq: puf2Plosteq, plosteq2: 0o0, hacakamaha: puf2, c2h2: true });
  }
  k2reiKobeKek(obj, plosteq, ka5ik, obj.position.x, obj.position.z, true, hapKobeCatsara);
}

const HAKACAPLOSTEQ = CAK2P2KUFU3OHENI ? 0o100 : 0o200;
const HAKACAHUNANU = 0o50;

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
  for (const kekPal6 of hasukf2qani.hanpco) k2fKobeHap(kekPal6.hate, HAKACAPLOSTEQ, 0o4, HAKACAHUNANU, HAKACAH6KUNI);
  for (const kek2 of hasukf2qani.hat6keqSak) k2fKobeHap(kek2.group, HAKACAPLOSTEQ, 0o4, HAKACAHUNANU, HAKACAH6KUNI);
  for (const kek4 of hasukf2qani.hapaga) k2fKobeHap(kek4.hate2, HAKACAPLOSTEQ);
  for (const kek3 of hasukf2qani.hatemek) k2fKobeHap(kek3.hate2, HAKACAPLOSTEQ);
}

function k2reiKobe(obj: THREE.Object3D): void {
  if (obj.parent !== null) obj.removeFromParent();
}
function k2reiKuba(obj: THREE.Object3D, xaqadiKuba: THREE.Object3D | null): void {
  if (obj.parent === null && xaqadiKuba !== null) xaqadiKuba.add(obj);
}

const KOBEP2SA = 0o4;
function tlak2KobeVecax2l( kekKobe: KekKobe, h6kuni2: number ): void {
  if ( kekKobe.puf2Vecax2l === null || kekKobe.kobesaiVecax2l === null ) return;
  if ( !( kekKobe.obj as THREE.Mesh ).visible ) return;
  const kobesai = h6kuni2 > ( kekKobe.kobesai ? kekKobe.puf2H6kuni2 : kekKobe.kobesaiH6kuni2 );
  if ( kobesai === kekKobe.kobesai ) return;
  kekKobe.kobesai = kobesai;
  ( kekKobe.obj as THREE.Mesh ).geometry = kobesai ? kekKobe.kobesaiVecax2l : kekKobe.puf2Vecax2l;
}

function tlak2CatsaraKobe(aro: KekKobe[], x: number, z: number): void {
  for (let kek = 0o0; kek < aro.length; kek++) {
    const kekKobe = aro[kek];
    const obj = kekKobe.obj;
    const c2taX = kekKobe.haxekuxaSak ? obj.position.x : kekKobe.c2taX;
    const c2taZ = kekKobe.haxekuxaSak ? obj.position.z : kekKobe.c2taZ;
    const h6kuniX = c2taX - x, h6kuniZ = c2taZ - z;
    const h6kuni2 = h6kuniX * h6kuniX + h6kuniZ * h6kuniZ;
    const ot2basai = h6kuni2 <= ( obj.visible ? kekKobe.plosteqP2sa2 : kekKobe.plosteq2 );
    if (ot2basai !== obj.visible) {
      obj.visible = ot2basai;
      if (kekKobe.haxekuxaSak) {
        if (ot2basai) k2reiKuba(obj, kekKobe.xaqadiKuba);
        else k2reiKobe(obj);
      }
    }
    // ⟨ ſɭэ ʌ ſɭw ʌ ſɟɔ ſןᴜȝ ⟅ 📃 ⟩
    tlak2KobeVecax2l(kekKobe, h6kuni2);
    if (!ot2basai) continue;

    for (let kek2 = 0o0; kek2 < kekKobe.hapKobeCatsara.length; kek2++) {
      const hapKobe = kekKobe.hapKobeCatsara[kek2];
      k2reiHapKobe(hapKobe, h6kuni2 <= hapKobe.plosteq2);
    }
  }
}

export function tlak2Kobe(x: number, z: number): void {
  if (!tlak2Saxe) return;

  const h6kuniX = x - tlakakaiKant2X, h6kuniZ = z - tlakakaiKant2Z;
  if (tlak2Kant2 || h6kuniX * h6kuniX + h6kuniZ * h6kuniZ > KANT2SAKPLOSTEQ2) {
    tlakakaiKant2X = x; tlakakaiKant2Z = z;
    tlak2Kant2 = false;
    tlak2CatsaraKobe(kant2Catsara, x, z);
  }
  tlak2CatsaraKobe(sakCatsara, x, z);
}

function hakekCatsara(k2reiKek: (kekKobe: KekKobe) => void): void {
  for (let kek = 0o0; kek < kant2Catsara.length; kek++) k2reiKek(kant2Catsara[kek]);
  for (let kek = 0o0; kek < sakCatsara.length; kek++) k2reiKek(sakCatsara[kek]);
}

export function kobeKol2(): void {
  tlak2Saxe = false;
  hakekCatsara((kekKobe) => {
    kekKobe.obj.visible = true;
    if ( CAK2P2KUFU3OHENI && kekKobe.kobesaiVecax2l !== null ) {
      if ( !kekKobe.kobesai ) {
        ( kekKobe.obj as THREE.Mesh ).geometry = kekKobe.kobesaiVecax2l;
        kekKobe.kobesai = true;
      }
    } else if ( kekKobe.puf2Vecax2l !== null && kekKobe.kobesai ) {
      ( kekKobe.obj as THREE.Mesh ).geometry = kekKobe.puf2Vecax2l;
      kekKobe.kobesai = false;
    }
    if (kekKobe.haxekuxaSak) k2reiKuba(kekKobe.obj, kekKobe.xaqadiKuba);
    for (let kek2 = 0o0; kek2 < kekKobe.hapKobeCatsara.length; kek2++) k2reiHapKobe(kekKobe.hapKobeCatsara[kek2], true);
  });
}

export function kobeSaxe(): void {
  tlak2Saxe = true;
  tlak2Kant2 = true;
}

export function kobeVop2kekai(): { hakek: number; hakix2: number; plosteq: number[] } {
  let hakix2 = 0o0;
  const plosteq = new Set<number>();
  hakekCatsara((kekKobe) => {
    if (kekKobe.obj.visible) hakix2++;
    plosteq.add(kekKobe.plosteq);
  });
  return { hakek: kant2Catsara.length + sakCatsara.length, hakix2,
    plosteq: [ ...plosteq ].sort((kek1, kek4) => kek1 - kek4) };
}

export function kaltokOxemaniC2ta(oxemani: THREE.Object3D,
  c2taPal6 = C2TACA1ARA): { kekOxemaniVek2fe: number; hakek: number } {
  if (kaltokSaxe) return { kekOxemaniVek2fe: 0o0, hakek: 0o0 };
  kaltokSaxe = true;

  const kekOxemaniVek2fe: THREE.InstancedMesh[] = [];
  oxemani.traverse(kub => {
    const kekOxemani = kub as THREE.InstancedMesh;
    if (kekOxemani.isInstancedMesh && kekOxemani.frustumCulled !== false) kekOxemaniVek2fe.push(kekOxemani);
  });
  oxemani.updateMatrixWorld(true);

  let kaltokVek2fe = 0o0, hakek = 0o0;
  const c2taBal2 = new Map<number, number[]>();
  for (const cakamaha of kekOxemaniVek2fe) {
    const k2fe = cakamaha.count;
    if (!cakamaha.visible || k2fe === 0o0 || cakamaha.name === "tsiicaTanek") continue;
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
    c2taBal2.clear();
    for (let kek = 0o0; kek < k2fe; kek++) {
      const haxekuxaVem2 = kek * 0o20;
      const ca3aq = Math.floor(raqa[haxekuxaVem2 + 0o14] / c2taSefini) * 0o100000 + Math.floor(raqa[haxekuxaVem2 + 0o16] / c2taSefini);
      let kuba = c2taBal2.get(ca3aq);
      if (kuba === undefined) c2taBal2.set(ca3aq, kuba = []);
      kuba.push(kek);
    }
    const sozaKuba = cakamaha.parent;
    if (sozaKuba === null || c2taBal2.size < 0o2) {
      tlunakKobeKek(cakamaha, plosteq);
      continue;
    }
    const haweh2 = cakamaha.instanceColor;
    for (const havecax2lani of c2taBal2.values()) {
      const kek = new THREE.InstancedMesh(cakamaha.geometry, cakamaha.material, havecax2lani.length);
      const kekHaxekuxa = kek.instanceMatrix.array as Float32Array;
      for (let kek2 = 0o0; kek2 < havecax2lani.length; kek2++) {
        kekHaxekuxa.set(raqa.subarray(havecax2lani[kek2] * 0o20, havecax2lani[kek2] * 0o20 + 0o20), kek2 * 0o20);
      }
      kek.count = havecax2lani.length;
      kek.instanceMatrix.needsUpdate = true;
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
