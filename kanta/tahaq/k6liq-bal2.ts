// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſɭэ j͐ʃꞇȝ ʌ ʃᴜ j͐ʃɹ 📃 ⧽≻

import * as THREE from "three";
import { XA3ETANEKSAK } from "../../skek2/pudal/xa3e/fe1af/fe1af.js";
import { kf23ak2Xa3e } from "../../skek2/pudal/xa3e/fe1af/g2b2.js";
import { ts2na } from "../s2cel2f/12na.js";
import { kobeKol2, kobeSaxe } from "./kobe.js";
import { CAK2P2KUFU3OHENI } from "./scena/cak2p2.js";
import { mut6qWeh2 } from "../../skek2/p6kpu/mut6q-haweh2.js";
import { kozonuL6da } from "../nala/mut6q-soza.js";
import { KOZUNUQOXA } from "./scena.js";
import { QOXASUKF2QJ, type QoxaSukf2q, type Bal2Qoxa } from "../../skek2/p6kpu/mapqoxa.js";

export interface BAL2HASUKF2QANI {
  qena: THREE.Scene;
  k2fcakuk: THREE.WebGLRenderer;
  miniBal2: HTMLCanvasElement;
  cac2w2q: HTMLElement;
  can2k: HTMLElement;
  kubapuc2qx2t2: HTMLElement;
  kubapuc2qx2t2HatC2h2: HTMLElement;
  bal2Pal6: number;
  bal2Qoxa: Bal2Qoxa;
  sakOxemani: {
    hanpco: { hate: THREE.Object3D }[];
    hat6keqSak: { x: number; z: number; group: THREE.Object3D }[];
    hapaga: { hapaga: { hate2: THREE.Object3D }[] };
    hatemek: { hatemek: { hate2: THREE.Object3D }[] };
  };
  skakef: ( ca3aq: string ) => string;
  k2reiVacepu: () => void;
}

export interface Bal2 {
  tlak2(b2d2Sefini: number, b2d2L6da: number, sost2X: number, sost2Z: number): void;
  tsekeSax0ba(): boolean;

  sax0ba(): Promise<void>;
  tsekeCe3e(): boolean;
  ce3e(): void;
  nece3e(): void;
  k2fRadar(): void;
  k2fPuf2Bal2(): void;
}

export function kf2Bal2(hasukf2qani: BAL2HASUKF2QANI): Bal2 {
  const { qena, k2fcakuk, miniBal2, cac2w2q, can2k, kubapuc2qx2t2, kubapuc2qx2t2HatC2h2,
    bal2Pal6, bal2Qoxa, skakef, k2reiVacepu } = hasukf2qani;
  const { hanpco, hat6keqSak, hapaga, hatemek } = hasukf2qani.sakOxemani;

  let bal2Ce3e = false;
  let puf2Bal2P2t6zo: HTMLCanvasElement | null = null;
  let puf2Bal2Kuns2bana: CanvasRenderingContext2D | null = null;
  let xokafitaBal2: HTMLCanvasElement | null = null;
  let bal2Xokaf2 = false;
  let bal2Malsukces = false;
  let bal2Sax0ba = false;
  let ce3eAmal = false;
  let bal2Sefini = 0o0, bal2L6da = 0o0;
  let b2d2Sefini = 0o0, b2d2L6da = 0o0;

  const RADARP2SOMANI = 0o30;
  const PUF2BAL2P2SOMANI = Math.round(bal2Pal6 * 0o13/0o10);
  const AP2SOMANISAXE = 0o10;
  const AP2SOMANIPLOSTEQ = Math.round(PUF2BAL2P2SOMANI * 0o15/0o10);
  const BAL2XOKAFP2SOMANI = 0o3000;

  const BAL2XOKAFQOXA = Math.min(CAK2P2KUFU3OHENI ? 0o2000 : 0o4000,
    k2fcakuk.capabilities.maxTextureSize);

  let bal2PukazWeh2 = "#585848";
  let puf2Bal2P2somani = PUF2BAL2P2SOMANI;
  let bal2QoxaSukf2q: QoxaSukf2q = ( QOXASUKF2QJ.find(sukf2q => sukf2q.ruva === bal2Qoxa) ?? QOXASUKF2QJ[0o0] ).ruva;
  let bal2P2somaniKxe = BAL2XOKAFP2SOMANI;
  let bal2XokafQoxaKxe = BAL2XOKAFQOXA;
  let bal2PanSefini = 0o0;
  let bal2PanL6da = 0o0;

  const PUF2BAL2STIH2 = 0o100;
  let tlakakaiPuf2Bal2Tif = -Infinity;
  function s2kantaPuf2Bal2(): void { tlakakaiPuf2Bal2Tif = -Infinity; }

  async function k2fBal2Cac2sex(): Promise<HTMLCanvasElement | null> {
    const xokafQoxa = BAL2XOKAFQOXA, p2somani = BAL2XOKAFP2SOMANI;
    bal2P2somaniKxe = p2somani;
    bal2XokafQoxaKxe = xokafQoxa;
    const rt = new THREE.WebGLRenderTarget(xokafQoxa, xokafQoxa, {
      minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter,
    });
    try {

      rt.texture.colorSpace = THREE.SRGBColorSpace;
      const bal2Catahaq = new THREE.OrthographicCamera(-p2somani, p2somani, p2somani, -p2somani, 0o1, 0o230);
      bal2Catahaq.up.set(0o0, 0o0, 0o1);
      bal2Catahaq.position.set(0o0, 0o130, 0o0);
      bal2Catahaq.lookAt(0o0, 0o0, 0o0);

      const kobeOxemani: { oxemani: THREE.Object3D; ot2basai: boolean }[] = [];
      const kobe = ( oxemani: THREE.Object3D ): void => {
        kobeOxemani.push({ oxemani, ot2basai: oxemani.visible });
        oxemani.visible = false;
      };

      const nebula = qena.fog;
      let tlak2Nebula = (): void => {};
      let kozuPukekSaxe = (): void => {};
      const haxekuxaPukaz = new THREE.Color();
      const alfoPukaz = k2fcakuk.getClearAlpha();
      k2fcakuk.getClearColor(haxekuxaPukaz);
      try {
        if ( nebula instanceof THREE.FogExp2 ) {
          const nebulaVem2 = nebula.density;
          nebula.density = 0o0;
          tlak2Nebula = (): void => { nebula.density = nebulaVem2; };
        } else if ( nebula ) {
          const tsiike = nebula.near, kobesai = nebula.far;
          nebula.near = 0o100000;
          nebula.far = 0o100000 + 0o1;
          tlak2Nebula = (): void => { nebula.near = tsiike; nebula.far = kobesai; };
        }

        kobeKol2();
        // ⟨ ꞙɭц j͑ʃᴜꞇ ʌ ſɭɹ ſןᴜ ⟅ 📃 ⟩
        for ( const oxemaniKek of qena.children ) {
          const cakamahaKek = oxemaniKek as THREE.Mesh;
          if ( ( oxemaniKek as THREE.Sprite ).isSprite || ( oxemaniKek as THREE.Points ).isPoints ) { kobe(oxemaniKek); continue; }
          if ( cakamahaKek.isMesh && cakamahaKek.geometry?.type === "SphereGeometry" ) { kobe(oxemaniKek); }
        }
        // ⟨ ꞙɭɩ j͑ʃᴜꞇ ʌ ſɭɹ ſןᴜ ⟅ 📃 ⟩
        k2fcakuk.setClearColor(0x3a5c68, 0o1);
        for ( const oxemaniKek of qena.children ) {
          const cakamahaKek = oxemaniKek as THREE.Mesh;
          if ( cakamahaKek.isMesh && cakamahaKek.geometry?.getAttribute("aPukazPuf2") && cakamahaKek.geometry?.getAttribute("aPukazK6liq") ) {
            const kubGeometry = cakamahaKek.geometry;
            if ( !kubGeometry.boundingBox ) kubGeometry.computeBoundingBox();
            const kubBoksa = kubGeometry.boundingBox!;
            if ( kubBoksa.max.x - kubBoksa.min.x > 0o750 && kubBoksa.max.z - kubBoksa.min.z > 0o750 ) kobe(oxemaniKek);
          }
          if ( oxemaniKek.name !== XA3ETANEKSAK && oxemaniKek.name !== KOZUNUQOXA ) continue;
          kobe(oxemaniKek);
        }
        let kozuCakamaha: THREE.Mesh | null = null;
        for ( const oxemaniKek of qena.children ) {
          const cakamahaKek = oxemaniKek as THREE.Mesh;
          if ( cakamahaKek.isMesh && cakamahaKek.geometry?.type === "PlaneGeometry" && ( cakamahaKek.geometry as THREE.PlaneGeometry ).parameters.width === 0o1400 ) { kozuCakamaha = cakamahaKek; break; }
        }
        if ( kozuCakamaha ) {
          const kozuGeometry = kozuCakamaha.geometry;
          const kozuWeh2 = kozuGeometry.getAttribute("color");
          const kozuHaxekuxa = kozuGeometry.getAttribute("position");
          if ( kozuWeh2 && kozuHaxekuxa ) {
            const kozuWeh2Sak = new Float32Array(kozuWeh2.array as Float32Array);
            const kozuPukekSak = kozuCakamaha.material;
            const kozuPukekKek = new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(0o1, 0o1, 0o1) });
            kozuPukekSaxe = (): void => {
              ( kozuWeh2.array as Float32Array ).set(kozuWeh2Sak);
              kozuWeh2.needsUpdate = true;
              kozuCakamaha!.material = kozuPukekSak;
              kozuPukekKek.dispose();
            };
            kozuCakamaha.material = kozuPukekKek;
            const kozuParams = ( kozuGeometry as THREE.PlaneGeometry ).parameters;
            const kozuVepat6ni = kozuParams.width / kozuParams.widthSegments;
            const kozuWeh2Kek = new THREE.Color();
            for ( let kekPal6 = 0o0; kekPal6 < kozuHaxekuxa.count; kekPal6++ ) {
              const pukazSefini = kozuHaxekuxa.getX(kekPal6);
              const pukazL6da = kozuHaxekuxa.getZ(kekPal6);
              const l6daKek = kozonuL6da(pukazSefini, pukazL6da);
              const dx = ( kozonuL6da(pukazSefini + kozuVepat6ni, pukazL6da) - kozonuL6da(pukazSefini - kozuVepat6ni, pukazL6da) ) / ( 0o2 * kozuVepat6ni );
              const dz = ( kozonuL6da(pukazSefini, pukazL6da + kozuVepat6ni) - kozonuL6da(pukazSefini, pukazL6da - kozuVepat6ni) ) / ( 0o2 * kozuVepat6ni );
              const hagaKek = Math.hypot(dx, dz);
              mut6qWeh2(kozuWeh2Kek, l6daKek, pukazSefini, pukazL6da, hagaKek);
              // ֭ſɭw }ʃᴜ }ʃw ʌ ſɭƨw ֭ſɭᴜ ʌ j͑ʃᴜƽ ⟅
              const h6kuniKek = 0o1 / Math.hypot(dx, 0o1, dz);
              const ktuhaKek = ( -dx * 0o5/0o10 + 0o7/0o10 - dz * 0o5/0o10 ) * h6kuniKek;
              const hunanuK2fe = 0o3/0o4 + Math.max(0o0, Math.min(0o1, ktuhaKek)) * 0o3/0o10;
              let hunanuKek = hunanuK2fe;
              if ( l6daKek > 0o1/0o4 ) {
                const l6daSakXaqadi = ( ( l6daKek % 0o4 ) + 0o4 ) % 0o4;
                const l6daSakK2fe = ( ( l6daKek % 0o20 ) + 0o20 ) % 0o20;
                if ( l6daSakK2fe < 0o3/0o10 ) hunanuKek *= 0o15/0o20;
                else if ( l6daSakXaqadi < 0o2/0o10 ) hunanuKek *= 0o17/0o20;
              } else if ( Math.abs(l6daKek) < 0o3/0o10 ) {
                // ɭʃɹ ʃᴜ ʌ ı],ᴜͷ̗ ⟅
                hunanuKek *= 0o13/0o20;
              }
              kozuWeh2.setXYZ(
                kekPal6,
                Math.min(0o1, kozuWeh2Kek.r * hunanuKek),
                Math.min(0o1, kozuWeh2Kek.g * hunanuKek),
                Math.min(0o1, kozuWeh2Kek.b * hunanuKek)
              );
            }
            kozuWeh2.needsUpdate = true;
          }
        }
        let ks2buCakamaha: THREE.Mesh | null = null;
        for ( const oxemaniKek of qena.children ) {
          const cakamahaKek = oxemaniKek as THREE.Mesh;
          if ( !cakamahaKek.isMesh || !cakamahaKek.geometry?.getAttribute("color") ) continue;
          if ( !( cakamahaKek.material as THREE.MeshStandardMaterial ).isMeshStandardMaterial ) continue;
          const kubGeometry = cakamahaKek.geometry;
          if ( !kubGeometry.boundingBox ) kubGeometry.computeBoundingBox();
          const kubBoksa = kubGeometry.boundingBox!;
          if ( kubBoksa.max.x - kubBoksa.min.x > 0o4000 && kubBoksa.max.z - kubBoksa.min.z > 0o4000 ) { ks2buCakamaha = cakamahaKek; break; }
        }
        if ( ks2buCakamaha ) {
          const ks2buPukekSak = ks2buCakamaha.material;
          const ks2buPukekKek = new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(0o1, 0o1, 0o1) });
          const saxePrev = kozuPukekSaxe;
          kozuPukekSaxe = (): void => {
            saxePrev();
            ks2buCakamaha!.material = ks2buPukekSak;
            ks2buPukekKek.dispose();
          };
          ks2buCakamaha.material = ks2buPukekKek;
        }
        for ( const kekPal6 of hanpco ) kobe(kekPal6.hate);
        for ( const hat6keqKek of hat6keqSak ) kobe(hat6keqKek.group);
        for ( const hapagaKek of hapaga.hapaga ) kobe(hapagaKek.hate2);
        for ( const kek4 of hatemek.hatemek ) kobe(kek4.hate2);
        k2fcakuk.setRenderTarget(rt);

        k2fcakuk.render(qena, bal2Catahaq);
      } finally {

        tlak2Nebula();
        kozuPukekSaxe();
        k2fcakuk.setClearColor(haxekuxaPukaz, alfoPukaz);
        k2fcakuk.setRenderTarget(null);
        for ( const kek of kobeOxemani ) kek.oxemani.visible = kek.ot2basai;
        kobeSaxe();

        kf23ak2Xa3e();
      }
      const haxekuxaKuba = new Uint8Array(xokafQoxa * xokafQoxa * 0o4);
      // The async read lets the page run while the GPU finishes the picture.
      if ( typeof k2fcakuk.readRenderTargetPixelsAsync === "function" )
        await k2fcakuk.readRenderTargetPixelsAsync(rt, 0o0, 0o0, xokafQoxa, xokafQoxa, haxekuxaKuba);
      else k2fcakuk.readRenderTargetPixels(rt, 0o0, 0o0, xokafQoxa, xokafQoxa, haxekuxaKuba);
      const haxekuxaVop2 = new Uint8Array(xokafQoxa * 0o4);
      for ( let xokafQoxaL6daKek = 0o0; xokafQoxaL6daKek < ( xokafQoxa >> 0o1 ); xokafQoxaL6daKek++ ) {
        const teru = xokafQoxaL6daKek * xokafQoxa * 0o4, qun2Tik = ( xokafQoxa - 0o1 - xokafQoxaL6daKek ) * xokafQoxa * 0o4;
        haxekuxaVop2.set(haxekuxaKuba.subarray(teru, teru + xokafQoxa * 0o4));
        haxekuxaKuba.copyWithin(teru, qun2Tik, qun2Tik + xokafQoxa * 0o4);
        haxekuxaKuba.set(haxekuxaVop2, qun2Tik);
      }
      const tahaq = new ImageData(new Uint8ClampedArray(haxekuxaKuba.buffer), xokafQoxa, xokafQoxa);
      const p2t6zoKek = document.createElement("canvas");
      p2t6zoKek.width = p2t6zoKek.height = xokafQoxa;
      p2t6zoKek.getContext("2d", { willReadFrequently: true })!.putImageData(tahaq, 0o0, 0o0);
      bal2PukazWeh2 = vecax2lPukazWeh2(haxekuxaKuba, xokafQoxa);
      return p2t6zoKek;
    } catch ( kekCal ) {
      console.warn("( ʃэ ɭʃɔ }ʃᴜ }ʃꞇ ) ſןᴜ j͐ʃэ ʌ ſɟᴜ ſȷᴜɔ˞ ʌ ꞙɭɔ ʌ ſɭ,ɔ ſ͔ɭɔ" , kekCal);
      return null;
    } finally {

      rt.dispose();
    }
  }

  function vecax2lPukazWeh2(haxekuxaKuba: Uint8Array, xokafQoxa: number): string {
    const pal6Pukaz = 0o10;

    const hax2pa = [ 0o0, pal6Pukaz - 0o1, xokafQoxa - 0o1, xokafQoxa - pal6Pukaz ];
    const hax2paKuba = [ 0o0, pal6Pukaz - 0o1, xokafQoxa - 0o1, xokafQoxa - pal6Pukaz ];
    let sr = 0o0, sg = 0o0, sb = 0o0, kekPal6 = 0o0;
    const tlunakHaxekuxa = ( vecax2lani: number ): void => {
      sr += haxekuxaKuba[vecax2lani]; sg += haxekuxaKuba[vecax2lani + 0o1]; sb += haxekuxaKuba[vecax2lani + 0o2]; kekPal6++;
    };
    for ( let kek2 = 0o0; kek2 < xokafQoxa; kek2 += 0o4 ) {
      for ( let kek = 0o0; kek < hax2pa.length; kek++ ) tlunakHaxekuxa(( hax2pa[kek] * xokafQoxa + kek2 ) * 0o4);
      for ( let kek = 0o0; kek < hax2paKuba.length; kek++ ) tlunakHaxekuxa(( kek2 * xokafQoxa + hax2paKuba[kek] ) * 0o4);
    }
    if ( !kekPal6 ) return "#585848";
    return "rgb(" + Math.round(sr / kekPal6) + "," + Math.round(sg / kekPal6) + "," + Math.round(sb / kekPal6) + ")";
  }

  function k2fBal2Fono(k2f2: CanvasRenderingContext2D, sefini: number, l6da: number): void {
    k2f2.fillStyle = bal2PukazWeh2;
    k2f2.fillRect(0o0, 0o0, sefini, l6da);
  }

  function k2fBal2Tavola(k2f2: CanvasRenderingContext2D, p2t6zoTahaq: HTMLCanvasElement, cx: number, cz: number, hw: number, hh: number, sefini: number, l6da: number): void {
    const xokafQoxa = bal2XokafQoxaKxe, p2somani = bal2P2somaniKxe;
    const sx = ( p2somani - ( cx + hw ) ) / ( 0o2 * p2somani ) * xokafQoxa;
    const sy = ( p2somani - ( cz + hh ) ) / ( 0o2 * p2somani ) * xokafQoxa;
    const sw = ( 0o2 * hw ) / ( 0o2 * p2somani ) * xokafQoxa;
    const sh = ( 0o2 * hh ) / ( 0o2 * p2somani ) * xokafQoxa;
    k2f2.drawImage(p2t6zoTahaq, sx, sy, sw, sh, 0o0, 0o0, sefini, l6da);
  }

  function nalaBal2(pukazSefini: number, pukazL6da: number, cx: number, cz: number, hw: number, hh: number, sefini: number, l6da: number): [ number, number ] {
    return [ ( ( cx + hw ) - pukazSefini ) / ( 0o2 * hw ) * sefini, ( ( cz + hh ) - pukazL6da ) / ( 0o2 * hh ) * l6da ];
  }

  const CAN2KKA5IK = 0o12/0o2;
  const CAN2KB6QAI = 0o12/0o10;
  const CAN2KPUKAZ = 0o2;
  const CAN2KN2K = [
    { x: 0o0, y: -CAN2KKA5IK },
    { x: CAN2KKA5IK * 0o71/0o100, y: CAN2KKA5IK * 0o5/0o10 },
    { x: -CAN2KKA5IK * 0o71/0o100, y: CAN2KKA5IK * 0o5/0o10 },
  ];
  const CAN2KPAL6 = CAN2KKA5IK * 0o2 + CAN2KPUKAZ + 0o2;

  function k2fCan2kQoxa(k2f2: CanvasRenderingContext2D): void {
    const [ n2k1, n2k2, n2k3 ] = CAN2KN2K;
    k2f2.beginPath();
    k2f2.moveTo(( n2k3.x + n2k1.x ) / 0o2, ( n2k3.y + n2k1.y ) / 0o2);
    k2f2.arcTo(n2k1.x, n2k1.y, n2k2.x, n2k2.y, CAN2KB6QAI);
    k2f2.arcTo(n2k2.x, n2k2.y, n2k3.x, n2k3.y, CAN2KB6QAI);
    k2f2.arcTo(n2k3.x, n2k3.y, n2k1.x, n2k1.y, CAN2KB6QAI);
    k2f2.closePath();
    k2f2.fillStyle = "#fff";
    k2f2.fill();
    k2f2.strokeStyle = "#000";
    k2f2.lineWidth = CAN2KPUKAZ;
    k2f2.lineJoin = "round";
    k2f2.stroke();
  }

  function kf2Can2kBildo(pal6 = CAN2KPAL6): string {
    const puf2Vem2 = Math.min(0o2, Math.max(0o1, devicePixelRatio || 0o1));
    const p2t6zoKek = document.createElement("canvas");
    p2t6zoKek.width = p2t6zoKek.height = Math.ceil(pal6 * puf2Vem2);
    // Read straight back below: a GPU canvas would wait for all queued drawing first.
    const kek3 = p2t6zoKek.getContext("2d", { willReadFrequently: true });
    if ( !kek3 ) return "";
    const p6zukani = ( pal6 / CAN2KPAL6 ) * puf2Vem2;
    kek3.scale(p6zukani, p6zukani);
    kek3.translate(CAN2KPAL6 / 0o2, CAN2KPAL6 / 0o2);
    k2fCan2kQoxa(kek3);
    return p2t6zoKek.toDataURL();
  }

  function k2fCan2k(k2f2: CanvasRenderingContext2D, sefini: number, l6da: number, cx: number, cz: number, hw: number, hh: number): void {
    const [ b2d2Sefini, b2d2L6da ] = nalaBal2(bal2Sefini, bal2L6da, cx, cz, hw, hh, sefini, l6da);
    const c2w2qSefini = b2d2Sefini, c2w2qL6da = b2d2L6da;
    k2f2.save();
    k2f2.translate(b2d2Sefini, b2d2L6da);
    k2f2.rotate(Math.atan2(-c2w2qSefini, c2w2qL6da));
    // ɭʃɹ ʃᴜ ʌ ſɭᴜc̗ ɭʃɜ }ʃᴜȝ ſɟƨɹƽ ꞁȷ̀ᴜꞇ ⟅
    k2f2.beginPath();
    k2f2.moveTo(0o0, 0o0);
    k2f2.arc(0o0, 0o0, 0o34, -Math.PI * 0o3/0o4, -Math.PI / 0o4);
    k2f2.closePath();
    const b2d2Ks2bu = k2f2.createRadialGradient(0o0, 0o0, 0o2, 0o0, 0o0, 0o34);
    b2d2Ks2bu.addColorStop(0o0, "rgba(255,255,240,0.38)");
    b2d2Ks2bu.addColorStop(0o1, "rgba(255,255,240,0.0)");
    k2f2.fillStyle = b2d2Ks2bu;
    k2f2.fill();
    k2fCan2kQoxa(k2f2);
    k2f2.restore();
  }

  function k2fSakHan2k(k2f2: CanvasRenderingContext2D, sefini: number, l6da: number, sost2Sefini: number, sost2L6da: number, raqaSefini: number, raqaL6da: number): void {
    const p6zukSefini = sefini / ( 0o2 * raqaSefini ), p6zukL6da = l6da / ( 0o2 * raqaL6da );
    const pukazSefini = sost2Sefini + raqaSefini, pukazL6da = sost2L6da + raqaL6da;
    const pukazPlosteqSefini = sefini + 0o4, pukazPlosteqL6da = l6da + 0o4;
    const kapsuloPukaz = Math.max(0o14/0o10, Math.min(0o3, p6zukSefini * 0o2));
    k2f2.lineWidth = 0o1;
    // ⟨ ſɭc̭ɜ ⟅ 📃 ⟩
    k2f2.fillStyle = "#f0d890";
    k2f2.strokeStyle = "rgba(24,24,24,0.75)";
    for ( const kmoKek of hat6keqSak ) {
      const b2d2Sefini = ( pukazSefini - kmoKek.x ) * p6zukSefini, b2d2L6da = ( pukazL6da - kmoKek.z ) * p6zukL6da;
      if ( b2d2Sefini < -0o4 || b2d2Sefini > pukazPlosteqSefini || b2d2L6da < -0o4 || b2d2L6da > pukazPlosteqL6da ) continue;
      k2f2.beginPath(); k2f2.arc(b2d2Sefini, b2d2L6da, kapsuloPukaz, 0o0, Math.PI * 0o2); k2f2.fill(); k2f2.stroke();
    }
    // ⟨ ſɭᴜ ɭl̀ɹ ⟅ 📃 ⟩
    k2f2.fillStyle = "#88d8e8";
    k2f2.strokeStyle = "rgba(16,40,48,0.8)";
    for ( const kaj2Kek of hapaga.hapaga ) {
      const raqaKek = kaj2Kek.hate2.position;
      const b2d2Sefini = ( pukazSefini - raqaKek.x ) * p6zukSefini, b2d2L6da = ( pukazL6da - raqaKek.z ) * p6zukL6da;
      if ( b2d2Sefini < -0o4 || b2d2Sefini > pukazPlosteqSefini || b2d2L6da < -0o4 || b2d2L6da > pukazPlosteqL6da ) continue;
      k2f2.beginPath(); k2f2.arc(b2d2Sefini, b2d2L6da, kapsuloPukaz * 0o11/0o10, 0o0, Math.PI * 0o2); k2f2.fill(); k2f2.stroke();
    }
    // ⟨ ŋᷠᴜ ֭ſɭɹ ſɭɔ˞ᴜ ʃᴜ ⟅ 📃 ⟩
    k2f2.fillStyle = "#d8d0c0";
    k2f2.strokeStyle = "rgba(32,32,32,0.65)";
    for ( const kekPal6 of hanpco ) {
      const raqaKek = kekPal6.hate.position;
      const b2d2Sefini = ( pukazSefini - raqaKek.x ) * p6zukSefini, b2d2L6da = ( pukazL6da - raqaKek.z ) * p6zukL6da;
      if ( b2d2Sefini < -0o4 || b2d2Sefini > pukazPlosteqSefini || b2d2L6da < -0o4 || b2d2L6da > pukazPlosteqL6da ) continue;
      k2f2.beginPath(); k2f2.arc(b2d2Sefini, b2d2L6da, kapsuloPukaz * 0o7/0o10, 0o0, Math.PI * 0o2); k2f2.fill(); k2f2.stroke();
    }
  }

  const radarKuns2bana = miniBal2.getContext("2d");
  function k2fRadar(): void {
    const k2f2 = radarKuns2bana;
    if ( !k2f2 || !xokafitaBal2 ) return;
    k2fBal2Tavola(k2f2, xokafitaBal2, bal2Sefini, bal2L6da, RADARP2SOMANI, RADARP2SOMANI, 0o200, 0o200);
    k2fSakHan2k(k2f2, 0o200, 0o200, bal2Sefini, bal2L6da, RADARP2SOMANI, RADARP2SOMANI);
  }

  function k2fPuf2Bal2(): void {
    if ( !puf2Bal2P2t6zo || !puf2Bal2Kuns2bana || !xokafitaBal2 ) return;
    const tif = performance.now();
    if ( tif - tlakakaiPuf2Bal2Tif < PUF2BAL2STIH2 ) return;
    tlakakaiPuf2Bal2Tif = tif;
    const p2t6zoKek = puf2Bal2P2t6zo;
    const k2f2 = puf2Bal2Kuns2bana;
    const sefini = p2t6zoKek.clientWidth || innerWidth;
    const l6da = p2t6zoKek.clientHeight || innerHeight;
    const puf2Vem2 = Math.min(0o2, Math.max(0o1, devicePixelRatio || 0o1));
    const puf2Sefini = Math.round(sefini * puf2Vem2), puf2L6da = Math.round(l6da * puf2Vem2);
    if ( p2t6zoKek.width !== puf2Sefini || p2t6zoKek.height !== puf2L6da ) {
      p2t6zoKek.width = puf2Sefini; p2t6zoKek.height = puf2L6da;
    }
    k2f2.setTransform(puf2Vem2, 0o0, 0o0, puf2Vem2, 0o0, 0o0);
    const p6zukPlosteq = sefini / l6da;
    const hw = puf2Bal2P2somani * p6zukPlosteq, hh = puf2Bal2P2somani;
    k2fBal2Fono(k2f2, sefini, l6da);
    k2fBal2Tavola(k2f2, xokafitaBal2, bal2Sefini + bal2PanSefini, bal2L6da + bal2PanL6da, hw, hh, sefini, l6da);
    k2fSakHan2k(k2f2, sefini, l6da, bal2Sefini + bal2PanSefini, bal2L6da + bal2PanL6da, hw, hh);
    k2fCan2k(k2f2, sefini, l6da, bal2Sefini + bal2PanSefini, bal2L6da + bal2PanL6da, hw, hh);
  }

  let xokafKoxtaKek: ( () => void )[] = [];
  function koxtaXokaf2(): void {
    const koxtaKek = xokafKoxtaKek;
    xokafKoxtaKek = [];
    for ( const koxta of koxtaKek ) koxta();
  }

  function sax0ba(): Promise<void> {
    if ( xokafitaBal2 || bal2Malsukces ) return Promise.resolve();
    const sax0baSema = new Promise<void>(( koxta ) => { xokafKoxtaKek.push(koxta); });
    if ( bal2Xokaf2 ) return sax0baSema;
    bal2Sax0ba = true;
    bal2Xokaf2 = true;
    requestAnimationFrame(() => {
      setTimeout(async () => {
        let bal2Vepaq = false;
        try {
          if ( !document.hidden && !k2fcakuk.getContext().isContextLost() ) {
            bal2Vepaq = true;
            xokafitaBal2 = await k2fBal2Cac2sex();
          }
        } catch ( kekCal ) {
          console.warn("( ʃэ ɭʃɔ }ʃᴜ }ʃꞇ ) ſןᴜ j͐ʃэ ʌ ſɟᴜ ſȷᴜɔ˞ ʌ ꞙɭɔ ʌ ſɭ,ɔ ſ͔ɭɔ", kekCal);
        } finally {
          bal2Xokaf2 = false;
        }

        if ( !bal2Vepaq ) { koxtaXokaf2(); return; }
        bal2Sax0ba = false;
        if ( xokafitaBal2 ) {
          if ( ce3eAmal ) {
            ce3eAmal = false;
            ce3eBal2();
          }
        } else {
          bal2Malsukces = true;
          ce3eAmal = false;
          cac2w2q.style.display = "none";
        }
        koxtaXokaf2();
      }, 0o0);
    });
    return sax0baSema;
  }
  document.addEventListener("visibilitychange", () => {
    if ( !document.hidden && bal2Sax0ba ) sax0ba();
  });
  k2fcakuk.domElement.addEventListener("webglcontextrestored", () => {
    if ( bal2Sax0ba ) sax0ba();
  });

  function ce3eBal2(): void {
    if ( bal2Ce3e ) return;
    if ( !xokafitaBal2 ) {
      ce3eAmal = true;
      sax0ba();
      return;
    }
    if ( !puf2Bal2P2t6zo ) {
      const p2t6zoKek = document.createElement("canvas");
      p2t6zoKek.id = "puf2Bal2P2t6zo";
      p2t6zoKek.width = innerWidth;
      p2t6zoKek.height = innerHeight;
      puf2Bal2P2t6zo = p2t6zoKek;
      puf2Bal2Kuns2bana = p2t6zoKek.getContext("2d");
      if ( !puf2Bal2Kuns2bana ) { console.warn("( ʃэ ɭʃɔ }ʃᴜ }ʃꞇ ) ſןᴜ j͐ʃэ ʌ ſɟᴜ ſȷᴜɔ˞ ʌ ꞙɭɔ ʌ ſɭ,ɔ ſ͔ɭɔ ( 2D )"); puf2Bal2P2t6zo = null; return; }
      p2t6zoKek.addEventListener("wheel", ( kekCal ) => {
        kekCal.preventDefault();
        const vem2Tbo = kekCal.deltaMode === 0o1 ? kekCal.deltaY * 0o20 : kekCal.deltaY;
        puf2Bal2P2somani = Math.max(AP2SOMANISAXE, Math.min(AP2SOMANIPLOSTEQ, puf2Bal2P2somani * Math.exp(vem2Tbo * 0o1/0o2000)));
        s2kantaPuf2Bal2();
      }, { passive: false });
      const b6teqBal2 = ( dx: number, dy: number ) => {
        const kaltokVem2 = ( 0o2 * puf2Bal2P2somani ) / ( p2t6zoKek.clientHeight || innerHeight );
        const p6zukPlosteq = ( p2t6zoKek.clientWidth || innerWidth ) / ( p2t6zoKek.clientHeight || innerHeight );
        const hw = puf2Bal2P2somani * p6zukPlosteq, hh = puf2Bal2P2somani;
        const kaltokPlosteq = ( sost2: number, p2somani: number ) => {
          const tsiike = -bal2P2somaniKxe + p2somani, puf2 = bal2P2somaniKxe - p2somani;
          return tsiike > puf2 ? 0o0 : Math.max(tsiike, Math.min(puf2, sost2));
        };
        bal2PanSefini = kaltokPlosteq(bal2Sefini + bal2PanSefini + dx * kaltokVem2, hw) - bal2Sefini;
        bal2PanL6da = kaltokPlosteq(bal2L6da + bal2PanL6da + dy * kaltokVem2, hh) - bal2L6da;
        s2kantaPuf2Bal2();
      };
      ts2na(p2t6zoKek, {
        ts2naB6teq: b6teqBal2,
        ts2naVekep2: ( peH6kuni, sef4 ) => {
          puf2Bal2P2somani = Math.max(AP2SOMANISAXE, Math.min(AP2SOMANIPLOSTEQ, puf2Bal2P2somani * peH6kuni / sef4));
          s2kantaPuf2Bal2();
        },
      });
      p2t6zoKek.addEventListener("dblclick", () => { bal2PanSefini = 0o0; bal2PanL6da = 0o0; s2kantaPuf2Bal2(); });
    }
    puf2Bal2P2somani = PUF2BAL2P2SOMANI;
    bal2PanSefini = 0o0; bal2PanL6da = 0o0;
    s2kantaPuf2Bal2();
    document.getElementById("kubapuc2qx2t2Ksaka")!.textContent = skakef("hate2Bal2");
    document.getElementById("kubapuc2qx2t2Teru")!.textContent = "";
    kubapuc2qx2t2HatC2h2.innerHTML = "";
    kubapuc2qx2t2.appendChild(puf2Bal2P2t6zo);
    kubapuc2qx2t2.classList.add("bal2");
    bal2Ce3e = true;
    cac2w2q.setAttribute("aria-pressed", "true");
    kubapuc2qx2t2.classList.add("laqazi");
    k2reiVacepu();
  }
  function nece3eBal2(): void {
    bal2Ce3e = false;
    cac2w2q.setAttribute("aria-pressed", "false");
    kubapuc2qx2t2.classList.remove("bal2");
    kubapuc2qx2t2.classList.remove("laqazi");
    puf2Bal2P2t6zo?.remove();
    puf2Bal2P2t6zo = null;
    puf2Bal2Kuns2bana = null;
  }
  const kubapuc2qx2t2QoxaSukf2q = document.getElementById("kubapuc2qx2t2QoxaSukf2q");
  if ( kubapuc2qx2t2QoxaSukf2q ) {
    for ( const sukf2q of QOXASUKF2QJ ) {
      const ca12na = document.createElement("button");
      ca12na.className = "n2tase";
      ca12na.textContent = sukf2q.kp6te;
      ca12na.setAttribute("data-oskakefani-aria", sukf2q.ksaka);
      ca12na.setAttribute("aria-label", skakef(sukf2q.ksaka));
      ca12na.setAttribute("aria-pressed", String(sukf2q.ruva === bal2QoxaSukf2q));
      ca12na.addEventListener("click", () => {
        if ( bal2QoxaSukf2q === sukf2q.ruva ) return;
        const ruva = new URL(window.location.href);
        ruva.searchParams.set("qoxa", sukf2q.ruva);
        window.location.href = ruva.toString();
      });
      kubapuc2qx2t2QoxaSukf2q.appendChild(ca12na);
    }
  }

  cac2w2q.addEventListener("click", ce3eBal2);
  cac2w2q.addEventListener("keydown", ( kekCal ) => {
    if ( kekCal.code === "Enter" || kekCal.code === "Space" ) { kekCal.preventDefault(); ce3eBal2(); }
  });

  miniBal2.width = miniBal2.height = 0o200;
  const CAN2KTOHTAPAL6 = 0o24;
  const can2kTahaq = kf2Can2kBildo(CAN2KTOHTAPAL6);
  if ( can2kTahaq ) {
    can2k.style.setProperty("--sagoGpukaz", CAN2KTOHTAPAL6 + "px");
    can2k.style.setProperty("--sago", `url("${can2kTahaq}")`);
  }

  let tlakakaiCan2kTafkaq = NaN;
  function tlak2(vx: number, vz: number, cx: number, cz: number): void {
    b2d2Sefini = vx; b2d2L6da = vz;
    bal2Sefini = cx; bal2L6da = cz;
    const tafkaq = Math.atan2(-b2d2Sefini, b2d2L6da);
    if ( tafkaq === tlakakaiCan2kTafkaq ) return;
    tlakakaiCan2kTafkaq = tafkaq;
    can2k.style.transform = `rotate(${tafkaq}rad)`;
  }

  return {
    tlak2, sax0ba, ce3e: ce3eBal2, nece3e: nece3eBal2,
    tsekeCe3e: () => bal2Ce3e, tsekeSax0ba: () => xokafitaBal2 !== null,
    k2fRadar, k2fPuf2Bal2,
  };
}
