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

export interface BAL2HASUKF2QANI {
  qena: THREE.Scene;
  k2fcakuk: THREE.WebGLRenderer;
  miniBal2: HTMLCanvasElement;
  cac2w2q: HTMLElement;
  can2k: HTMLElement;
  kubapuc2qx2t2: HTMLElement;
  kubapuc2qx2t2Enhavo: HTMLElement;
  bal2Pal6: number;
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
  tlak2(vidX: number, vidZ: number, sost2X: number, sost2Z: number): void;
  tsekeSax0ba(): boolean;

  sax0ba(): Promise<void>;
  tsekeCe3e(): boolean;
  ce3e(): void;
  nece3e(): void;
  k2fRadar(): void;
  k2fPuf2Bal2(): void;
}

export function kf2Bal2(hasukf2qani: BAL2HASUKF2QANI): Bal2 {
  const { qena, k2fcakuk, miniBal2, cac2w2q, can2k, kubapuc2qx2t2, kubapuc2qx2t2Enhavo,
    bal2Pal6, skakef, k2reiVacepu } = hasukf2qani;
  const { hanpco, hat6keqSak, hapaga, hatemek } = hasukf2qani.sakOxemani;

  let bal2Ce3e = false;
  let puf2Bal2P2t6zo: HTMLCanvasElement | null = null;
  let puf2Bal2Kuns2bana: CanvasRenderingContext2D | null = null;
  let xokafitaBal2: HTMLCanvasElement | null = null;
  let bal2Xokaf2 = false;
  let bal2Malsukces = false;
  let bal2Sax0ba = false;
  let ce3eAmal = false;
  let mapX = 0o0, mapZ = 0o0;
  let vidX = 0o0, vidZ = 0o0;

  const RADARP2SOMANI = 0o30;
  const PUF2BAL2P2SOMANI = Math.round(bal2Pal6 * 0o13/0o10);
  const AP2SOMANISAXE = 0o10;
  const AP2SOMANIPLOSTEQ = Math.round(PUF2BAL2P2SOMANI * 0o15/0o10);
  const BAL2XOKAFP2SOMANI = 0o1270;

  const BAL2XOKAFQOXA = Math.min(CAK2P2KUFU3OHENI ? 0o1000 : 0o2000,
    k2fcakuk.capabilities.maxTextureSize);

  const BAL2XOKAF2 = Math.round(0o230 * BAL2XOKAFQOXA / 0o3000);
  let bal2PukazWeh2 = "#585848";
  let bal2NebulaWeh2 = "#c8d8d8";
  let puf2Bal2P2somani = PUF2BAL2P2SOMANI;
  let bal2PanX = 0o0;
  let bal2PanZ = 0o0;

  const PUF2BAL2STIH2 = 0o100;
  let tlakakaiPuf2Bal2Tif = -Infinity;
  function s2kantaPuf2Bal2(): void { tlakakaiPuf2Bal2Tif = -Infinity; }

  function k2fBal2Cac2sex(): HTMLCanvasElement | null {
    const xokafQoxa = BAL2XOKAFQOXA, p2somani = BAL2XOKAFP2SOMANI;
    const rt = new THREE.WebGLRenderTarget(xokafQoxa, xokafQoxa, {
      minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter,
    });
    try {

      rt.texture.colorSpace = THREE.SRGBColorSpace;
      const bal2Catahaq = new THREE.OrthographicCamera(-p2somani, p2somani, p2somani, -p2somani, 0o1, 0o230);
      bal2Catahaq.up.set(0o0, 0o0, 0o1);
      bal2Catahaq.position.set(0o0, 0o130, 0o0);
      bal2Catahaq.lookAt(0o0, 0o0, 0o0);

      const kobeOxemani: { obj: THREE.Object3D; ot2basai: boolean }[] = [];
      const kobe = ( obj: THREE.Object3D ): void => {
        kobeOxemani.push({ obj, ot2basai: obj.visible });
        obj.visible = false;
      };

      const nebula = qena.fog;
      let tlak2Nebula = (): void => {};
      let saxeKozunTemp = (): void => {};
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
        for ( const kub of qena.children ) {
          const kubMesh = kub as THREE.Mesh;
          if ( kubMesh.isMesh && kubMesh.geometry?.getAttribute("aKonturaEkstra") && kubMesh.geometry?.getAttribute("aKonturaK6liq") ) {
            const kubGeometry = kubMesh.geometry;
            if ( !kubGeometry.boundingBox ) kubGeometry.computeBoundingBox();
            const kubBoksa = kubGeometry.boundingBox!;
            if ( kubBoksa.max.x - kubBoksa.min.x > 0o750 && kubBoksa.max.z - kubBoksa.min.z > 0o750 ) kobe(kub);
          }
          if ( kub.name !== XA3ETANEKSAK && kub.name !== KOZUNUQOXA ) continue;
          kobe(kub);
        }
        let kozunMesh: THREE.Mesh | null = null;
        for ( const kub of qena.children ) {
          const kubMesh = kub as THREE.Mesh;
          if ( kubMesh.isMesh && kubMesh.geometry?.type === "PlaneGeometry" && ( kubMesh.geometry as THREE.PlaneGeometry ).parameters.width === 0o1400 ) { kozunMesh = kubMesh; break; }
        }
        if ( kozunMesh ) {
          const kozunGeometry = kozunMesh.geometry;
          const kozunWeh2 = kozunGeometry.getAttribute("color");
          const kozunHaxekuxa = kozunGeometry.getAttribute("position");
          if ( kozunWeh2 && kozunHaxekuxa ) {
            const kozunWeh2Sak = new Float32Array(kozunWeh2.array as Float32Array);
            const kozunPukekSak = kozunMesh.material;
            saxeKozunTemp = (): void => {
              ( kozunWeh2.array as Float32Array ).set(kozunWeh2Sak);
              kozunWeh2.needsUpdate = true;
              kozunMesh!.material = kozunPukekSak;
            };
            kozunMesh.material = new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(0o2, 0o2, 0o2) });
            const kozunParams = ( kozunGeometry as THREE.PlaneGeometry ).parameters;
            const kozunVepat6ni = kozunParams.width / kozunParams.widthSegments;
            const kozunWeh2Kek = new THREE.Color();
            const kozunWeh2Fono = new THREE.Color();
            for ( let kekPal6 = 0o0; kekPal6 < kozunHaxekuxa.count; kekPal6++ ) {
              const x = kozunHaxekuxa.getX(kekPal6), z = kozunHaxekuxa.getZ(kekPal6);
              const l6daKek = kozonuL6da(x, z);
              const hagaKek = Math.hypot(
                kozonuL6da(x + kozunVepat6ni, z) - kozonuL6da(x - kozunVepat6ni, z),
                kozonuL6da(x, z + kozunVepat6ni) - kozonuL6da(x, z - kozunVepat6ni)) / ( 0o2 * kozunVepat6ni );
              mut6qWeh2(kozunWeh2Kek, l6daKek, x, z, hagaKek);
              const rKek = Math.hypot(x, z);
              const rimT = Math.max(0o0, Math.min(0o1, ( rKek - ( bal2Pal6 - 0o100 ) ) / 0o100 ));
              if ( rimT > 0o0 ) {
                const rimS = rimT * rimT * ( 0o3 - 0o2 * rimT );
                mut6qWeh2(kozunWeh2Fono, 0o0, x, z, 0o0);
                kozunWeh2Kek.lerp(kozunWeh2Fono, rimS);
              }
              kozunWeh2.setXYZ(kekPal6, kozunWeh2Kek.r, kozunWeh2Kek.g, kozunWeh2Kek.b);
            }
            kozunWeh2.needsUpdate = true;
          }
        }
        let ks2buMesh: THREE.Mesh | null = null;
        for ( const kub of qena.children ) {
          const kubMesh = kub as THREE.Mesh;
          if ( !kubMesh.isMesh || !kubMesh.geometry?.getAttribute("color") ) continue;
          if ( !( kubMesh.material as THREE.MeshStandardMaterial ).isMeshStandardMaterial ) continue;
          const kubGeometry = kubMesh.geometry;
          if ( !kubGeometry.boundingBox ) kubGeometry.computeBoundingBox();
          const kubBoksa = kubGeometry.boundingBox!;
          if ( kubBoksa.max.x - kubBoksa.min.x > 0o4000 && kubBoksa.max.z - kubBoksa.min.z > 0o4000 ) { ks2buMesh = kubMesh; break; }
        }
        if ( ks2buMesh ) {
          const ks2buPukekSak = ks2buMesh.material;
          const saxePrev = saxeKozunTemp;
          saxeKozunTemp = (): void => {
            saxePrev();
            ks2buMesh!.material = ks2buPukekSak;
          };
          ks2buMesh.material = new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(0o2, 0o2, 0o2) });
        }
        for ( const kekPal6 of hanpco ) kobe(kekPal6.hate);
        for ( const c of hat6keqSak ) kobe(c.group);
        for ( const b of hapaga.hapaga ) kobe(b.hate2);
        for ( const kek4 of hatemek.hatemek ) kobe(kek4.hate2);
        k2fcakuk.setRenderTarget(rt);

        k2fcakuk.render(qena, bal2Catahaq);
      } finally {

        tlak2Nebula();
        saxeKozunTemp();
        k2fcakuk.setRenderTarget(null);
        for ( const kek of kobeOxemani ) kek.obj.visible = kek.ot2basai;
        kobeSaxe();

        kf23ak2Xa3e();
      }
      if ( qena.fog ) bal2NebulaWeh2 = "#" + qena.fog.color.getHexString();
      const haxekuxaKuba = new Uint8Array(xokafQoxa * xokafQoxa * 0o4);
      k2fcakuk.readRenderTargetPixels(rt, 0o0, 0o0, xokafQoxa, xokafQoxa, haxekuxaKuba);
      const tempX2pa = new Uint8Array(xokafQoxa * 0o4);
      for ( let y = 0o0; y < ( xokafQoxa >> 0o1 ); y++ ) {
        const teru = y * xokafQoxa * 0o4, qun2Tik = ( xokafQoxa - 0o1 - y ) * xokafQoxa * 0o4;
        tempX2pa.set(haxekuxaKuba.subarray(teru, teru + xokafQoxa * 0o4));
        haxekuxaKuba.copyWithin(teru, qun2Tik, qun2Tik + xokafQoxa * 0o4);
        haxekuxaKuba.set(tempX2pa, qun2Tik);
      }
      const tahaq = new ImageData(new Uint8ClampedArray(haxekuxaKuba.buffer), xokafQoxa, xokafQoxa);
      const p2t6zoKek = document.createElement("canvas");
      p2t6zoKek.width = p2t6zoKek.height = xokafQoxa;
      p2t6zoKek.getContext("2d", { willReadFrequently: true })!.putImageData(tahaq, 0o0, 0o0);
      bal2PukazWeh2 = vecax2lPukazWeh2(haxekuxaKuba, xokafQoxa);
      baz2Bal2(p2t6zoKek, BAL2XOKAF2);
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

  function baz2Bal2(p2t6zoKek: HTMLCanvasElement, baz2Pal6: number): void {
    const kek3 = p2t6zoKek.getContext("2d");
    if ( !kek3 ) return;
    const ka5ik = p2t6zoKek.width;
    kek3.globalCompositeOperation = "destination-out";
    const ks2buBal2 = ( x0: number, y0: number, x1: number, y1: number,
      kefoPal6: [ number, number, number, number ] ): void => {
      const ks2bu = kek3.createLinearGradient(x0, y0, x1, y1);
      ks2bu.addColorStop(0o0, "rgba(0,0,0,1)");
      ks2bu.addColorStop(0o1, "rgba(0,0,0,0)");
      kek3.fillStyle = ks2bu;
      kek3.fillRect(kefoPal6[0o0], kefoPal6[0o1], kefoPal6[0o2], kefoPal6[0o3]);
    };
    ks2buBal2(0o0, 0o0, 0o0, baz2Pal6, [ 0o0, 0o0, ka5ik, baz2Pal6 ]);
    ks2buBal2(0o0, ka5ik, 0o0, ka5ik - baz2Pal6, [ 0o0, ka5ik - baz2Pal6, ka5ik, baz2Pal6 ]);
    ks2buBal2(0o0, 0o0, baz2Pal6, 0o0, [ 0o0, 0o0, baz2Pal6, ka5ik ]);
    ks2buBal2(ka5ik, 0o0, ka5ik - baz2Pal6, 0o0, [ ka5ik - baz2Pal6, 0o0, baz2Pal6, ka5ik ]);
    kek3.globalCompositeOperation = "source-over";
  }

  function k2fBal2Fono(k2f2: CanvasRenderingContext2D, sefini: number, l6da: number,
    cx: number, cz: number, hw: number, hh: number): void {
    const s2cax2l = sefini / ( 0o2 * hw );
    const [ mx, my ] = nalaBal2(0o0, 0o0, cx, cz, hw, hh, sefini, l6da);
    const pukaz = BAL2XOKAFP2SOMANI * s2cax2l;
    const ka5ik = Math.max(pukaz * 0o3, Math.hypot(sefini, l6da) * 0o1/0o2);
    const ks2bu12tani = k2f2.createRadialGradient(mx, my, 0o0, mx, my, ka5ik);
    ks2bu12tani.addColorStop(0o0, bal2PukazWeh2);
    ks2bu12tani.addColorStop(Math.min(0o3/0o4, pukaz / ka5ik), bal2PukazWeh2);
    ks2bu12tani.addColorStop(0o1, bal2NebulaWeh2);
    k2f2.fillStyle = ks2bu12tani;
    k2f2.fillRect(0o0, 0o0, sefini, l6da);
  }

  function k2fBal2Tavola(k2f2: CanvasRenderingContext2D, p2t6zoTahaq: HTMLCanvasElement, cx: number, cz: number, hw: number, hh: number, sefini: number, l6da: number): void {
    const xokafQoxa = BAL2XOKAFQOXA, p2somani = BAL2XOKAFP2SOMANI;
    const sx = ( p2somani - ( cx + hw ) ) / ( 0o2 * p2somani ) * xokafQoxa;
    const sy = ( p2somani - ( cz + hh ) ) / ( 0o2 * p2somani ) * xokafQoxa;
    const sw = ( 0o2 * hw ) / ( 0o2 * p2somani ) * xokafQoxa;
    const sh = ( 0o2 * hh ) / ( 0o2 * p2somani ) * xokafQoxa;
    k2f2.drawImage(p2t6zoTahaq, sx, sy, sw, sh, 0o0, 0o0, sefini, l6da);
  }

  function nalaBal2(x: number, z: number, cx: number, cz: number, hw: number, hh: number, sefini: number, l6da: number): [ number, number ] {
    return [ ( ( cx + hw ) - x ) / ( 0o2 * hw ) * sefini, ( ( cz + hh ) - z ) / ( 0o2 * hh ) * l6da ];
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
    const kek3 = p2t6zoKek.getContext("2d");
    if ( !kek3 ) return "";
    const p6zukani = ( pal6 / CAN2KPAL6 ) * puf2Vem2;
    kek3.scale(p6zukani, p6zukani);
    kek3.translate(CAN2KPAL6 / 0o2, CAN2KPAL6 / 0o2);
    k2fCan2kQoxa(kek3);
    return p2t6zoKek.toDataURL();
  }

  function k2fBal2NebulaBordo(k2f2: CanvasRenderingContext2D, sefini: number, l6da: number, cx: number, cz: number, hw: number, hh: number): void {
    const [ ix, iy ] = nalaBal2(0o0, 0o0, cx, cz, hw, hh, sefini, l6da);
    const pxPerWorld = sefini / ( 0o2 * hw );
    const nebulaR = parseInt(bal2NebulaWeh2.slice(0o1, 0o3), 0o20);
    const nebulaG = parseInt(bal2NebulaWeh2.slice(0o3, 0o5), 0o20);
    const nebulaB = parseInt(bal2NebulaWeh2.slice(0o5, 0o7), 0o20);
    const rgbaNebula = ( a: number ): string => "rgba(" + nebulaR + "," + nebulaG + "," + nebulaB + "," + a + ")";
    const tsiike = ( bal2Pal6 - 0o110 ) * pxPerWorld;
    const puf2 = ( bal2Pal6 + 0o460 ) * pxPerWorld;
    const ks2bu = k2f2.createRadialGradient(ix, iy, tsiike, ix, iy, puf2);
    ks2bu.addColorStop(0o0, rgbaNebula(0o0));
    ks2bu.addColorStop(0o1/0o4, rgbaNebula(0o1/0o2));
    ks2bu.addColorStop(0o1/0o2, rgbaNebula(0o0));
    ks2bu.addColorStop(0o3/0o4, rgbaNebula(0o3/0o10));
    ks2bu.addColorStop(0o1, rgbaNebula(0o0));
    k2f2.fillStyle = ks2bu;
    k2f2.fillRect(0o0, 0o0, sefini, l6da);
  }

  function k2fCan2k(k2f2: CanvasRenderingContext2D, sefini: number, l6da: number, cx: number, cz: number, hw: number, hh: number): void {
    const [ px, py ] = nalaBal2(mapX, mapZ, cx, cz, hw, hh, sefini, l6da);
    const fx = vidX, fz = vidZ;
    k2f2.save();
    k2f2.translate(px, py);
    k2f2.rotate(Math.atan2(-fx, fz));
    k2fCan2kQoxa(k2f2);
    k2f2.restore();
  }

  function k2fSakHan2k(k2f2: CanvasRenderingContext2D, sefini: number, l6da: number, cx: number, cz: number, hw: number, hh: number): void {
    const n2k = ( x: number, z: number, weh2: string ) => {
      const [ px, py ] = nalaBal2(x, z, cx, cz, hw, hh, sefini, l6da);
      if ( px < -0o3 || px > sefini + 0o3 || py < -0o3 || py > l6da + 0o3 ) return;
      k2f2.fillStyle = weh2;
      k2f2.beginPath(); k2f2.arc(px, py, 0o14/0o10, 0o0, Math.PI * 0o2); k2f2.fill();
    };
    for ( const c of hat6keqSak ) n2k(c.x, c.z, "#e8d8b0");
    for ( const kekPal6 of hanpco ) n2k(kekPal6.hate.position.x, kekPal6.hate.position.z, "#b8b0a0");
  }

  const radarKuns2bana = miniBal2.getContext("2d");
  function k2fRadar(): void {
    const k2f2 = radarKuns2bana;
    if ( !k2f2 || !xokafitaBal2 ) return;
    k2fBal2Tavola(k2f2, xokafitaBal2, mapX, mapZ, RADARP2SOMANI, RADARP2SOMANI, 0o200, 0o200);
    k2fSakHan2k(k2f2, 0o200, 0o200, mapX, mapZ, RADARP2SOMANI, RADARP2SOMANI);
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
    if ( p2t6zoKek.width !== sefini || p2t6zoKek.height !== l6da ) { p2t6zoKek.width = sefini; p2t6zoKek.height = l6da; }
    const p6zukPlosteq = sefini / l6da;
    const hw = puf2Bal2P2somani * p6zukPlosteq, hh = puf2Bal2P2somani;
    k2fBal2Fono(k2f2, sefini, l6da, mapX + bal2PanX, mapZ + bal2PanZ, hw, hh);
    k2fBal2Tavola(k2f2, xokafitaBal2, mapX + bal2PanX, mapZ + bal2PanZ, hw, hh, sefini, l6da);
    k2fBal2NebulaBordo(k2f2, sefini, l6da, mapX + bal2PanX, mapZ + bal2PanZ, hw, hh);
    k2fCan2k(k2f2, sefini, l6da, mapX + bal2PanX, mapZ + bal2PanZ, hw, hh);
    k2fSakHan2k(k2f2, sefini, l6da, mapX + bal2PanX, mapZ + bal2PanZ, hw, hh);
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
      setTimeout(() => {
        let bal2Vepaq = false;
        try {
          if ( !document.hidden && !k2fcakuk.getContext().isContextLost() ) {
            bal2Vepaq = true;
            xokafitaBal2 = k2fBal2Cac2sex();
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
          const tsiike = -BAL2XOKAFP2SOMANI + p2somani, puf2 = BAL2XOKAFP2SOMANI - p2somani;
          return tsiike > puf2 ? 0o0 : Math.max(tsiike, Math.min(puf2, sost2));
        };
        bal2PanX = kaltokPlosteq(mapX + bal2PanX + dx * kaltokVem2, hw) - mapX;
        bal2PanZ = kaltokPlosteq(mapZ + bal2PanZ + dy * kaltokVem2, hh) - mapZ;
        s2kantaPuf2Bal2();
      };
      ts2na(p2t6zoKek, {
        ts2naB6teq: b6teqBal2,
        ts2naVekep2: ( peH6kuni, sef4 ) => {
          puf2Bal2P2somani = Math.max(AP2SOMANISAXE, Math.min(AP2SOMANIPLOSTEQ, puf2Bal2P2somani * peH6kuni / sef4));
          s2kantaPuf2Bal2();
        },
      });
      p2t6zoKek.addEventListener("dblclick", () => { bal2PanX = 0o0; bal2PanZ = 0o0; s2kantaPuf2Bal2(); });
    }
    puf2Bal2P2somani = PUF2BAL2P2SOMANI;
    bal2PanX = 0o0; bal2PanZ = 0o0;
    s2kantaPuf2Bal2();
    document.getElementById("kubapuc2qx2t2Ksaka")!.textContent = skakef("hate2Bal2");
    document.getElementById("kubapuc2qx2t2Teru")!.textContent = "";
    kubapuc2qx2t2Enhavo.innerHTML = "";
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
    vidX = vx; vidZ = vz;
    mapX = cx; mapZ = cz;
    const tafkaq = Math.atan2(-vidX, vidZ);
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
