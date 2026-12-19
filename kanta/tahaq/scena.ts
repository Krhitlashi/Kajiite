// ≺⧼ ſ͕ɭɔ }ʃᴜ ʌ j͑ʃᴜ̭ɔ }ʃᴜ 🎬 ⧽≻
import * as THREE from "three";
import { l6da, tsasaVem2, tsasaVem2Tsiike, SKULPTAPASO, SKULPTAORIGINO } from "../nala/mut6q-soza.js";
import { baz2Tona } from "../k2fe/fkabe.js";
import { kf2T6g6Pukek, kf2T6hnaPukek, kf2Cah6k6Pukek, kf2KuhalPukek } from "../../skek2/p6kpu/pukek.js";
import { kf2GrundanCac2sex } from "../../skek2/p6kpu/cac2sex/kozu-cac2sex.js";
import { kf2GrundanBumpanCac2sex } from "../../skek2/p6kpu/cac2sex/kozu-cac2sex-tok.js";
import { kf2NebulTavolanCac2sex } from "../../skek2/p6kpu/cac2sex/f2m2sexazai-tanek.js";
import { kf2KozuanCac2sex } from "../../skek2/p6kpu/cac2sex/mut6q-soza.js";
import { k2w2k, hagek2fhagasai, mut6qWeh2,
  mut6qK6h6Weh2En } from "../../skek2/p6kpu/mut6q-haweh2.js";
import { h6kuniQoxa, ka5ikH6kuni, NALAPSAZY } from "../../skek2/p6kpu/mapqoxa.js";
import { veb6qaiWeh2Skek, veb6qaiW2d2 } from "../../skek2/p6kpu/haweh2.js";
import { catsaraTonan, catsaraQatsiiken, kf2GelesTsijen }
  from "../../skek2/p6kpu/1ije.js";
import { kxeBal2 } from "../mut6q-havop2/bal2-s2kanta.js";
import { jaqoRuvaKozunu } from "../mut6q-havop2/3ohk2ni52sai.js";
import { tlak2S2weh2Fasw2d2 } from "../../skek2/hapaq/satalaj/fasw2d2.js";
import { laqaziTlohk2nik2p2 } from "./scena/3ohk2nik2p2.js";
import { CAK2P2KUFU3OHENI, KMAKANAQANIDOMAC2TA, KAK2PIKSLA, HUNANUBAL2, HUNANUKAK2 } from "./scena/cak2p2.js";
import { kf2Cana } from "./scena/cana.js";
import { MAHAVEM2, kf2Haweh2 } from "./scena/haweh2.js";
import { kf2Q21oBaskek2 } from "./scena/q21o-baskek2.js";
import { vakox2qB6Vecax2l } from "../../skek2/p6kpu/hakox2q.js";
import type { ScenaKanta, Vet6lima } from "./scena/hahunaq.js";

export const KOZUNUQOXA = "kozunuQoxa";

export function kf2Kagani(p2t6zo: HTMLCanvasElement, b6tem2Kuba: HTMLElement): ScenaKanta {

  let k2fcakuk: THREE.WebGLRenderer;
  try {

    k2fcakuk = new THREE.WebGLRenderer({ canvas: p2t6zo, antialias: KAK2PIKSLA, powerPreference: "high-performance" });
  } catch {
    laqaziTlohk2nik2p2(b6tem2Kuba);
    throw new Error("( ſ̀ȷɜᴜ̩ ſɭɹ }ʃꞇ ) WebGL ʌ ꞙɭɔ ʌ ſɭ,ɔ ſ͔ɭɔ");
  }
  catsaraTonan( k2fcakuk, { hahunanu: HUNANUKAK2, ombraHunaq: THREE.PCFShadowMap,
    pikslaRacio: Math.min( devicePixelRatio, KMAKANAQANIDOMAC2TA ) } );

  k2fcakuk.shadowMap.autoUpdate = false;
  k2fcakuk.shadowMap.needsUpdate = true;

  k2fcakuk.setSize(innerWidth, innerHeight);

  const qena = new THREE.Scene();

  qena.fog = new THREE.FogExp2(0xc8d8d8, MAHAVEM2);

  const catahaq = new THREE.PerspectiveCamera(0o60, innerWidth / innerHeight, 0o15/0o40, 0o1400);
  catahaq.position.set(0o40, 0o30, 0o100);
  catahaq.rotation.order = "YXZ";

  const catahaqTanP2sa = 0o2 * Math.tan(catahaq.fov * Math.PI / 0o550);

  const kozunUnihaqoxa = { hunastaf: { value: 0o0 } };

  const kf2KozunPukek = ( pukek: THREE.MeshStandardMaterial ): THREE.MeshStandardMaterial => {
    pukek.onBeforeCompile = ( s2k2p2ni ) => {
      s2k2p2ni.uniforms.uKozunHunastaf = kozunUnihaqoxa.hunastaf;
      s2k2p2ni.vertexShader = s2k2p2ni.vertexShader.replace(
        "#include <common>",
        `#include <common>
        attribute float aKozunOmbro;
        varying vec3 vKozunPoz;
        varying vec3 vKozunP6kpu;
        varying float vKozunOmbro;`
      ).replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        vKozunPoz = position;
        vKozunP6kpu = normal;
        vKozunOmbro = aKozunOmbro;`
      );
      s2k2p2ni.fragmentShader = s2k2p2ni.fragmentShader.replace(
        "#include <common>",
        `#include <common>
        #define KONTURAMUT6Q
        uniform float uKozunHunastaf;
        varying vec3 vKozunPoz;
        varying vec3 vKozunP6kpu;
        varying float vKozunOmbro;
        float kKozunBando = ${0o0}.0;
        float kozunHash( vec2 p ) {
          vec3 p3 = fract( vec3( p.xyx ) * ${0o63 / 0o1000} );
          p3 += dot( p3, p3.yzx + ${0o41}.0 );
          return fract( ( p3.x + p3.y ) * p3.z );
        }
        float kozunBruo( vec2 p ) {
          vec2 i = floor( p );
          vec2 f = fract( p );
          vec2 u = f * f * f * ( f * ( f * ${0o6}.0 - ${0o17}.0 ) + ${0o12}.0 );
          return mix(
            mix( kozunHash( i ), kozunHash( i + vec2( ${0o1}.0, ${0o0}.0 ) ), u.x ),
            mix( kozunHash( i + vec2( ${0o0}.0, ${0o1}.0 ) ), kozunHash( i + vec2( ${0o1}.0, ${0o1}.0 ) ), u.x ),
            u.y
          );
        }
        float kozunLoboj( vec2 qan ) {
          vec2 c2ta = floor( qan );
          vec2 loka = fract( qan );
          float sumo = ${0o0}.0;
          for ( int dy = -1; dy <= 1; dy++ ) {
            for ( int dx = -1; dx <= 1; dx++ ) {
              vec2 kanto = vec2( float( dx ), float( dy ) );
              vec2 ruva = c2ta + kanto;
              vec2 sakxoN2k = vec2( kozunHash( ruva ), kozunHash( ruva + vec2( ${0o13}.0, ${0o37}.0 ) ) );
              vec2 sost2 = kanto + ${0o1 / 0o4} + sakxoN2k * ${0o1 / 0o2};
              vec2 phaka = loka - sost2;
              float ka5ik = ${0o5 / 0o10} + kozunHash( ruva + vec2( ${0o25}.0, ${0o17}.0 ) ) * ${0o1 / 0o4};
              float kW = max( ${0o0}.0, ${0o1}.0 - dot( phaka, phaka ) / ( ka5ik * ka5ik ) );
              sumo += kW * kW;
            }
          }
          return clamp( sumo, ${0o0}.0, ${0o1}.0 );
        }
        float kozunFolio( float vem2, float plosteq ) {
          #if __VERSION__ >= 300
            float tasa = max( fwidth( vem2 ) * ${0o3 / 0o2}, ${0o1 / 0o40} );
          #else
            float tasa = ${0o1 / 0o20};
          #endif
          return smoothstep( plosteq - tasa, plosteq + tasa, vem2 );
        }`
      ).replace(
        "#include <map_fragment>",
        `#ifdef USE_MAP
          kKozunBando = ${0o2}.0;
          float kDist = length( vViewPosition );
          float kMezDist = ${0o1}.0 - smoothstep( ${0o140}.0, ${0o440}.0, kDist );
          vec2 kP = vKozunPoz.xz;
          vec3 kNorm = normalize( vKozunP6kpu );
          float kHaga = ${0o1}.0 - clamp( kNorm.y, ${0o0}.0, ${0o1}.0 );

          float kWarpMacro = kozunBruo( kP * ${0o1 / 0o100} ) - ${0o1 / 0o2};
          float kWarpMeso = kozunBruo( kP * ${0o1 / 0o30} + vec2( kWarpMacro, -kWarpMacro ) ) - ${0o1 / 0o2};
          float kFlatMask = ${0o1}.0 - smoothstep( ${0o1 / 0o10}, ${0o3 / 0o10}, kHaga );
          float kTopoY = vKozunPoz.y + ( kWarpMacro * ${0o3 / 0o2} + kWarpMeso * ${0o3 / 0o4} ) * kFlatMask;

          float kSignY = kTopoY >= ${0o0}.0 ? ${0o1}.0 : ${-0o1}.0;
          float kIso = kSignY * log( ${0o1}.0 + abs( kTopoY ) * ${0o1 / 0o4} ) * ${0o3 / 0o2};
          float kTopoWave = ${0o1 / 0o2} + ${0o1 / 0o2} * cos( kIso * ${Math.PI * 0o2} );

          vec2 kQanLobe = kP * ${0o1 / 0o12}
            + vec2( kWarpMacro * ${0o2}.0 + kWarpMeso * ${0o1 / 0o2}, kWarpMeso * ${0o2}.0 + kWarpMacro * ${0o1 / 0o2} )
            + kNorm.xz * ( kTopoY * ${0o1 / 0o4} );
          float kLobes = kozunLoboj( kQanLobe );
          float kKampo = mix( kTopoWave, kLobes * ${0o5 / 0o10} + kTopoWave * ${0o3 / 0o10}, ${0o1 / 0o4} + ${0o3 / 0o4} * kMezDist );

          float kS1 = kozunFolio( kKampo, ${0o1 / 0o4} );
          float kS2 = kozunFolio( kKampo, ${0o1 / 0o2} );
          float kS3 = kozunFolio( kKampo, ${0o3 / 0o4} );
          float kTopoBando = ${0o3}.0 - kS1 - kS2 - kS3;

          float kSubQan = kozunLoboj( vec2( kP.x * ${0o1 / 0o12} + kWarpMeso, vKozunPoz.y * ${0o1 / 0o4} ) );
          float kSubWave = ${0o1 / 0o2} + ${0o1 / 0o2} * cos( vKozunPoz.y * ${Math.PI} );
          float kSubKampo = kSubQan * ${0o1 / 0o2} + kSubWave * ${0o1 / 0o2};
          float kSubBando = ${0o3}.0 - kozunFolio( kSubKampo, ${0o1 / 0o4} )
            - kozunFolio( kSubKampo, ${0o1 / 0o2} )
            - kozunFolio( kSubKampo, ${0o3 / 0o4} );

          float kSubT = ${0o1}.0 - kozunFolio( vKozunPoz.y, ${-0o1 / 0o2} );
          kKozunBando = mix( kTopoBando, kSubBando, kSubT );
        #endif`
      ).replace(
        "#include <normal_fragment_maps>",
        `#include <normal_fragment_maps>
        #ifdef USE_BUMPMAP
          normal = normalize( mix( nonPerturbedNormal, normal, ${0o1}.0 - smoothstep( ${0o10}.0, ${0o34}.0, length( vViewPosition ) ) ) );
        #endif`
      );
    };
    pukek.customProgramCacheKey = () => "kozun-tereno";
    return pukek;
  };

  const q21oKanta = catsaraQatsiiken( qena, k2fcakuk );

  const { cana, canaajUnihaqoxa } = kf2Cana(qena);

  const hunastafC2ta = 0o2 * 0o200 / HUNANUBAL2;
  const { hemiTsije, sotsiiWeh2Cakamaha: sotsii } = kf2GelesTsijen( qena, {
    canaWeh2: 0xc8e0e8, kozuWeh2: 0x485848, canaVem2: 0o63/0o100,
    sotsiiWeh2: 0xf8f0d8, sotsiiVem2: 0o45/0o40, sotsiiHaxekuxa: [ 0o110, 0o160, 0o40 ],
    hahunanu: HUNANUKAK2, ombraBal2: HUNANUBAL2, ombraP2somani: 0o200,
    ombraTsiike: 0o20, ombraMaltsiike: 0o520,

    ombraBiaso: -0o1 / ( 0o2 * HUNANUBAL2 ),
    ombraNormalBiaso: Math.max( 0o4/0o10, hunastafC2ta * 0o22/0o10 ),
  } );

  const so12Tahaq = new THREE.TextureLoader().load(new URL("./scena/sotsii.png", import.meta.url).href);
  so12Tahaq.colorSpace = THREE.SRGBColorSpace;
  so12Tahaq.magFilter = THREE.LinearFilter;
  so12Tahaq.minFilter = THREE.LinearMipmapLinearFilter;
  so12Tahaq.generateMipmaps = true;
  const sunaSprajto = new THREE.Sprite(new THREE.SpriteMaterial({
    map: so12Tahaq, color: 0xf8f0d8, transparent: true, opacity: 0o30/0o100,
    blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false,
  }));
  sunaSprajto.scale.setScalar(0o56);
  qena.add(sunaSprajto);

  const HAWEH2 = kf2Haweh2();

  let cutluVet6lima: Vet6lima = "nebula";
  let tlakakaiPukobestaf = 0o0;

  const hunastafC2taQox2n2k = ( sotsii.shadow.camera.right - sotsii.shadow.camera.left ) / sotsii.shadow.mapSize.x;

  const HUNANUKALTOK = hunastafC2taQox2n2k;
  const SO12C2W2Q = new THREE.Vector3().copy(sotsii.position).normalize();
  let so12H6kuni = sotsii.position.length();
  const HUNANUC2W2Q = new THREE.Vector3();
  const HUNANUX2PA = new THREE.Vector3();
  const HUNANUX2PA2 = new THREE.Vector3();
  const HUNANUSOST2 = new THREE.Vector3();
  const SO12RAQASOST2 = new THREE.Vector3();
  let hunanuSost2Sefini = 0o0, hunanuSost2L6da = 0o0;

  function k2reiHunanunSost2(): void {
    HUNANUC2W2Q.copy(SO12C2W2Q);
    const h6kuni = so12H6kuni;
    if ( h6kuni === 0o0 ) return;
    HUNANUX2PA2.set(0o0, 0o1, 0o0);
    if ( Math.abs(HUNANUC2W2Q.y) > 0o777/0o1000 ) HUNANUX2PA2.set(0o0, 0o0, 0o1);
    HUNANUX2PA.crossVectors(HUNANUX2PA2, HUNANUC2W2Q).normalize();
    HUNANUX2PA2.crossVectors(HUNANUC2W2Q, HUNANUX2PA).normalize();
    const x2paVem2 = Math.round(( hunanuSost2Sefini * HUNANUX2PA.x + hunanuSost2L6da * HUNANUX2PA.z ) / HUNANUKALTOK) * HUNANUKALTOK;
    const sakVem2 = Math.round(( hunanuSost2Sefini * HUNANUX2PA2.x + hunanuSost2L6da * HUNANUX2PA2.z ) / HUNANUKALTOK) * HUNANUKALTOK;
    HUNANUSOST2.set(0o0, 0o0, 0o0).addScaledVector(HUNANUX2PA, x2paVem2).addScaledVector(HUNANUX2PA2, sakVem2);
    sotsii.target.position.copy(HUNANUSOST2);
    sotsii.position.copy(HUNANUSOST2).addScaledVector(HUNANUC2W2Q, h6kuni);
  }

  function tlak2Hunanu( pukazSefini: number, pukazL6da: number ): boolean {
    if ( pukazSefini === hunanuSost2Sefini && pukazL6da === hunanuSost2L6da ) return false;
    hunanuSost2Sefini = pukazSefini; hunanuSost2L6da = pukazL6da;
    const hunanuSaxeSefini = HUNANUSOST2.x, hunanuSaxeL6da = HUNANUSOST2.z;
    k2reiHunanunSost2();
    return HUNANUSOST2.x !== hunanuSaxeSefini || HUNANUSOST2.z !== hunanuSaxeL6da;
  }

  function k2reiHaweh2(): void {
    const hunastaf = tlakakaiPukobestaf;
    const vet6Bal2 = HAWEH2[cutluVet6lima];
    const h2lVem2 = ( saxeVem2: THREE.Color | THREE.Vector3 | number, tlakakVem2: THREE.Color | THREE.Vector3 | number ): any =>
      saxeVem2 instanceof THREE.Color ? veb6qaiWeh2Skek(( saxeVem2 as THREE.Color ).clone().lerp(tlakakVem2 as THREE.Color, hunastaf)) :
      saxeVem2 instanceof THREE.Vector3 ? ( saxeVem2 as THREE.Vector3 ).clone().lerp(tlakakVem2 as THREE.Vector3, hunastaf) :
      saxeVem2 + ( tlakakVem2 as number - saxeVem2 ) * hunastaf;
    canaajUnihaqoxa.uTop.value = h2lVem2(vet6Bal2.h2hafaf2.soza, vet6Bal2.pukobestaf.soza);
    canaajUnihaqoxa.uMid.value = h2lVem2(vet6Bal2.h2hafaf2.sost2, vet6Bal2.pukobestaf.sost2);
    canaajUnihaqoxa.uBot.value = h2lVem2(vet6Bal2.h2hafaf2.psaz, vet6Bal2.pukobestaf.psaz);
    canaajUnihaqoxa.uSunCol.value = h2lVem2(vet6Bal2.h2hafaf2.sunaHaweh2, vet6Bal2.pukobestaf.sunaHaweh2);
    canaajUnihaqoxa.uHunastaf.value = hunastaf;
    SO12RAQASOST2.copy(vet6Bal2.h2hafaf2.sunaHaxekuxa).lerp(vet6Bal2.pukobestaf.sunaHaxekuxa, hunastaf);
    canaajUnihaqoxa.uSunDir.value.copy(SO12RAQASOST2).normalize();

    veb6qaiWeh2Skek(qena.fog!.color.copy(vet6Bal2.h2hafaf2.maha).lerp(vet6Bal2.pukobestaf.maha, hunastaf));
    ( qena.fog as THREE.FogExp2 ).density = h2lVem2(vet6Bal2.h2hafaf2.mahaVem2, vet6Bal2.pukobestaf.mahaVem2);
    veb6qaiWeh2Skek(hemiTsije.color.copy(vet6Bal2.h2hafaf2.hemiCana).lerp(vet6Bal2.pukobestaf.hemiCana, hunastaf));
    veb6qaiWeh2Skek(hemiTsije.groundColor.copy(vet6Bal2.h2hafaf2.hemiKozu).lerp(vet6Bal2.pukobestaf.hemiKozu, hunastaf));
    hemiTsije.intensity = h2lVem2(vet6Bal2.h2hafaf2.hemiVem2, vet6Bal2.pukobestaf.hemiVem2);

    // ⟨ ſȷᴜɔ˞ ᶅſɹ ɭ(ɹ ʌ ᶅſɔ ֭ſɭɹ ʌ ſɟᴜ }ʃᴜ 📃 ⟩
    q21oKanta.tlak2({
      teru: canaajUnihaqoxa.uTop.value,
      sost2: canaajUnihaqoxa.uMid.value,
      psaz: canaajUnihaqoxa.uBot.value,
      sotsiiWeh2: canaajUnihaqoxa.uSunCol.value,
      sotsiiC2w2q: canaajUnihaqoxa.uSunDir.value,
      hunastaf: hunastaf,
      vem2: h2lVem2(0o1, 0o2/0o10),
    });
    veb6qaiWeh2Skek(sotsii.color.copy(vet6Bal2.h2hafaf2.sunaHaweh2).lerp(vet6Bal2.pukobestaf.sunaHaweh2, hunastaf));
    sotsii.intensity = h2lVem2(vet6Bal2.h2hafaf2.sunaVem2, vet6Bal2.pukobestaf.sunaVem2);
    kozunUnihaqoxa.hunastaf.value = hunastaf;
    SO12C2W2Q.copy(vet6Bal2.h2hafaf2.sunaHaxekuxa).lerp(vet6Bal2.pukobestaf.sunaHaxekuxa, hunastaf);
    so12H6kuni = SO12C2W2Q.length();
    if ( so12H6kuni > 0o0 ) SO12C2W2Q.divideScalar(so12H6kuni);
    k2reiHunanunSost2();
    k2fcakuk.toneMappingExposure = h2lVem2(vet6Bal2.h2hafaf2.t6fani, vet6Bal2.pukobestaf.t6fani);
    sunaSprajto.position.copy(SO12RAQASOST2).multiplyScalar(0o510);
    sunaSprajto.material.color.copy(sotsii.color);
    sunaSprajto.material.opacity = veb6qaiW2d2(h2lVem2(vet6Bal2.h2hafaf2.sprajtaVem2, vet6Bal2.pukobestaf.sprajtaVem2));
    eniraPukek.emissiveIntensity = h2lVem2(0o3/0o100, 0o52/0o100);
    tlak2S2weh2Fasw2d2(hunastaf);
  }

  function k2reiSupknu(hunastaf: number): void {
    tlakakaiPukobestaf = hunastaf;
    k2reiHaweh2();
  }

  function k2reiVet6lima(kek4: Vet6lima): void {
    cutluVet6lima = kek4;
    hata.visible = kek4 === "pluva";
    katak.visible = kek4 === "hajla";
    xana.visible = kek4 === "nega";
    k2reiHaweh2();
  }

  function k2reiK2fcakuk(): void {
    q21oKanta.k2rei();
    k2fcakuk.shadowMap.enabled = HUNANUKAK2;
    k2fcakuk.shadowMap.needsUpdate = true;
  }

  function tlak2Q21o(hunastaf: number): void {
    if ( !hata.visible && !xana.visible && !katak.visible ) return;
    if ( hata.visible ) {
      const hataPukek = hata.material as THREE.ShaderMaterial;
      hataPukek.uniforms.uStih2.value = hunastaf;
      hataPukek.uniforms.uSefini.value = k2fcakuk.domElement.height / catahaqTanP2sa;
    }
    if ( xana.visible ) (xana.material as THREE.ShaderMaterial).uniforms.uStih2.value = hunastaf;
    if ( katak.visible ) (katak.material as THREE.ShaderMaterial).uniforms.uStih2.value = hunastaf;
    hata.position.copy(catahaq.position);
    xana.position.copy(catahaq.position);
    katak.position.copy(catahaq.position);
  }

  const dioritaPukek = kf2T6g6Pukek(undefined, 0o6/0o10);
  const andezitaPukek = kf2T6hnaPukek();
  // ⟨ ſȷᴜɔ˞ ᶅſɹ ɭ(ɹ 📃 ⟩
  const eniraPukek = kf2Cah6k6Pukek();
  const oraPukek = kf2KuhalPukek(0xd8b068);

  const { hata, xana, katak } = kf2Q21oBaskek2(qena);

  const kxeBal2Havop2 = kxeBal2();
  const bal2Qoxa = kxeBal2Havop2.qoxa;
  const bal2Pal6 = kxeBal2Havop2.pal6;

  const jaqoHate = new THREE.Group();
  qena.add(jaqoHate);

  ( function vepaqJaqo(): void {
    function jaqoL6da(px: number, pz: number, tk2ni: number): number {
      const pukazSefini = px / 0o100 + tk2ni * 0o10;
      const pukazL6da = pz / 0o100 + tk2ni * 0o20 + 0o20;
      const pukazTafkaq = ( kek5: number, kek4: number ): number => 0o1 - Math.abs(0o2 * k2w2k(kek5, kek4) - 0o1);

      const sx = pukazSefini + ( k2w2k(pukazSefini * 0o2 + 0o31, pukazL6da * 0o2 + 0o7) - 0o1/0o2 ) * 0o4/0o10;
      const sz = pukazL6da + ( k2w2k(pukazSefini * 0o2 - 0o13, pukazL6da * 0o2 + 0o41) - 0o1/0o2 ) * 0o4/0o10;
      const pal6Vem2 = k2w2k(pukazSefini, pukazL6da);

      const h2lVem2 = 0o13/0o40 + 0o25/0o40 * pal6Vem2 * pal6Vem2;
      const n2k = pukazTafkaq(sx * 0o3, sz * 0o3);
      const xetoh2P2sa = pukazTafkaq(sx * 0o4 + 0o11, sz * 0o4 - 0o5);

      const xetoh2Sost2 = pukazTafkaq(sx * 0o6 + 0o23, sz * 0o6 + 0o3);

      const xetoh2Tafkaq = pukazTafkaq(sx * ( 0o3/0o2 ) + 0o13, sz * ( 0o3/0o2 ) + 0o27);
      // ⟨ ſɟɔ ɭʃɹ ʌ ſᶘɔ ŋᷠɹ ŋᷠɹ 📃 ⟩
      const xetoh2Jufu = pukazTafkaq(sx * 0o10, sz * 0o10);
      const cehe = pukazTafkaq(sx * 0o22, sz * 0o22);

      return 0o13
        + 0o36 * pal6Vem2
        + 0o13 * xetoh2Tafkaq * ( 0o60/0o100 + 0o40/0o100 * ( 0o1 - pal6Vem2 ))
        + 0o24 * n2k * h2lVem2
        + 0o12 * xetoh2Sost2 * ( 0o40/0o100 + 0o60/0o100 * h2lVem2 )
        + 0o10 * xetoh2P2sa * ( 0o40/0o100 + 0o60/0o100 * h2lVem2 )
        + 0o03 * xetoh2Jufu * ( 0o40/0o100 + 0o60/0o100 * pal6Vem2 )
        + 0o02 * cehe * h2lVem2;
    }

    const MAHAWEH2 = new THREE.Color(0xc8d8d8);

    function jaqoWeh2K2rei(natakatomasai: THREE.Color, hal6daKek: number, pukazSefini: number, pukazL6da: number,
      haga: number, h6kuni: number): void {
      const xanaL6daVop2 = ( k2w2k(pukazSefini / 0o70, pukazL6da / 0o70) - 0o1/0o2 ) * 0o16
        + ( k2w2k(pukazSefini / 0o16, pukazL6da / 0o16) - 0o1/0o2 ) * 0o7;
      mut6qWeh2(natakatomasai, hal6daKek + xanaL6daVop2, pukazSefini, pukazL6da, haga);
      if ( h6kuni > 0o0 ) natakatomasai.lerp(MAHAWEH2, h6kuni * 0o35/0o100);
    }

    const jaqoCac2sex = kf2GrundanCac2sex();
    const jaqoBumpCac2sex = CAK2P2KUFU3OHENI ? null : kf2GrundanBumpanCac2sex();
    const jaqoPukek = kf2KozunPukek(new THREE.MeshStandardMaterial({
      color: 0xffffff, roughness: 0o35/0o40, metalness: 0o0, vertexColors: true,
      map: jaqoCac2sex,
      ...( jaqoBumpCac2sex ? { bumpMap: jaqoBumpCac2sex, bumpScale: 0o1/0o20 } : {} ),
      side: THREE.DoubleSide,
    }));
    const jaqoH6kuni = kf2KozunPukek(new THREE.MeshStandardMaterial({
      color: 0xffffff, roughness: 0o37/0o40, metalness: 0o0, vertexColors: true,
      map: jaqoCac2sex,
      side: THREE.DoubleSide,
    }));

    function t2q2N2k(h6kuni: number, ang: number): { x: number; z: number; nx: number; nz: number } {
      const pukaz = ka5ikH6kuni(bal2Qoxa, bal2Pal6, ang) + h6kuni;
      const pukazSefini = Math.cos(ang) * pukaz, pukazL6da = Math.sin(ang) * pukaz;
      const pa = 0o1/0o2000;
      const ra = ka5ikH6kuni(bal2Qoxa, bal2Pal6, ang - pa) + h6kuni;
      const rb = ka5ikH6kuni(bal2Qoxa, bal2Pal6, ang + pa) + h6kuni;
      const tx = Math.cos(ang + pa) * rb - Math.cos(ang - pa) * ra;
      const tz = Math.sin(ang + pa) * rb - Math.sin(ang - pa) * ra;
      const sahakani = Math.hypot(tx, tz) || 0o1;
      let nx = -tz / sahakani, nz = tx / sahakani;
      if ( nx * Math.cos(ang) + nz * Math.sin(ang) < 0o0 ) { nx = -nx; nz = -nz; }
      return { x: pukazSefini, z: pukazL6da, nx, nz };
    }

    function l6daTafkaq(kozuni: number, vem2Q6k2: number, tk2ni: number): ( ang: number ) => number {
      return ( ang: number ): number =>
        kozuni + ( k2w2k(Math.cos(ang) * 0o4 + tk2ni, Math.sin(ang) * 0o4 + tk2ni * 0o3) - 0o1/0o2 ) * vem2Q6k2;
    }

    function l6daTafkaqPukaz(kozunuP2somani: number, tk2ni: number): ( ang: number ) => number {
      return ( ang: number ): number => {
        const kek5 = Math.cos(ang) * 0o4 + tk2ni;
        const kek4 = Math.sin(ang) * 0o4 + tk2ni * 0o3;
        return kozunuP2somani * ( 0o3/0o10 + 0o5/0o10 * k2w2k(kek5, kek4) + 0o2/0o10 * k2w2k(kek5 * 0o3 + 0o7, kek4 * 0o3 + 0o5) );
      };
    }

    function kf2MontanRingon(
      l6daVagado: ( ang: number ) => number,
      jufu: number, cel2nuVek: number, hax2paVek: number,
      tk2ni: number, p6zukani: ( ang: number ) => number, h6kuni: number,
      pukek: THREE.MeshStandardMaterial,
): void {
      const hacel2nu = cel2nuVek + 0o1;
      const hax2pa = hax2paVek + 0o1;
      const suprVem2 = hacel2nu * hax2pa;
      const psaz = NALAPSAZY - 0o4;

      const psazHavecax2lVem2 = 0o2 * ( hacel2nu + hax2pa );
      const l2haVem2 = suprVem2 + psazHavecax2lVem2;
      const haxekuxa = new Float32Array(l2haVem2 * 0o3);
      const haweh2 = new Float32Array(l2haVem2 * 0o3);

      const hauv = new Float32Array(l2haVem2 * 0o2);
      const psazHavecax2l = new Int32Array(suprVem2).fill(-0o1);
      let psazVem2 = 0o0;
      const tonaH6kuni = jufu / hax2paVek;
      const tonaTafkaq = 0o2 * Math.PI * ( bal2Pal6 + 0o100 ) / cel2nuVek;
      const hal6da = new Float32Array(suprVem2);

      const cel2nuSefini = new Float64Array(hacel2nu), cel2nuL6da = new Float64Array(hacel2nu);
      const cel2nuN2kSefini = new Float64Array(hacel2nu), cel2nuN2kL6da = new Float64Array(hacel2nu);
      const cel2nuP6zuk = new Float64Array(hacel2nu), cel2nuPukaz = new Float64Array(hacel2nu);
      for ( let kek3 = 0o0; kek3 < hacel2nu; kek3 ++ ) {
        const ang = kek3 / cel2nuVek * Math.PI * 0o2;
        const c2q = t2q2N2k(l6daVagado(ang), ang);
        cel2nuSefini[kek3] = c2q.x; cel2nuL6da[kek3] = c2q.z;
        cel2nuN2kSefini[kek3] = c2q.nx; cel2nuN2kL6da[kek3] = c2q.nz;
        cel2nuP6zuk[kek3] = p6zukani(ang);
        cel2nuPukaz[kek3] = l6da(c2q.x, c2q.z);
      }

      for ( let kek4 = 0o0; kek4 < hax2pa; kek4 ++ ) {
        const tn = kek4 / hax2paVek;
        for ( let kek3 = 0o0; kek3 < hacel2nu; kek3 ++ ) {
          const kek = kek4 * hacel2nu + kek3;
          const pukazSefini = cel2nuSefini[kek3] + cel2nuN2kSefini[kek3] * tn * jufu;
          const pukazL6da = cel2nuL6da[kek3] + cel2nuN2kL6da[kek3] * tn * jufu;

          const sost2 = 0o40/0o100 + 0o24/0o100 * k2w2k(pukazSefini / 0o40 + tk2ni * 0o10, pukazL6da / 0o40 + tk2ni * 0o30);
          const kr = Math.min(0o1, tn / sost2);
          const xahaVem2 = kr * kr * ( 0o3 - 0o2 * kr );
          const so3akakVem2 = baz2Tona(sost2, 0o1, tn);
          const s2qena = xahaVem2 * ( 0o1 - so3akakVem2 );

          const saxeVem2 = 0o1 - baz2Tona(0o0, 0o1/0o4, tn);

          const hal6daKek = cel2nuPukaz[kek3] * saxeVem2
            + jaqoL6da(pukazSefini, pukazL6da, tk2ni) * cel2nuP6zuk[kek3] * s2qena
            + NALAPSAZY * so3akakVem2;
          hal6da[kek] = hal6daKek;
          haxekuxa[kek * 0o3] = pukazSefini; haxekuxa[kek * 0o3 + 0o1] = hal6daKek; haxekuxa[kek * 0o3 + 0o2] = pukazL6da;
          const uvx = pukazSefini / 0o3000 + 0o1/0o2, uvz = pukazL6da / 0o3000 + 0o1/0o2;
          hauv[kek * 0o2] = uvx; hauv[kek * 0o2 + 0o1] = uvz;
        }
      }
      // ⟨ ᶅſɔ ֭ſɭɹ 📃 ⟩
      const jaqoWeh2 = new THREE.Color();
      for ( let kek4 = 0o0; kek4 < hax2pa; kek4 ++ ) {
        for ( let kek3 = 0o0; kek3 < hacel2nu; kek3 ++ ) {
          const kek = kek4 * hacel2nu + kek3;
          const pukazSefini = haxekuxa[kek * 0o3], hal6daKek = hal6da[kek], pukazL6da = haxekuxa[kek * 0o3 + 0o2];
          const km = ( kek3 + cel2nuVek - 0o1 ) % cel2nuVek, kp = ( kek3 + 0o1 ) % cel2nuVek;
          const vm = ( kek4 > 0o0 ? kek4 - 0o1 : kek4 ) * hacel2nu + kek3;
          const vp = ( kek4 < hax2paVek ? kek4 + 0o1 : kek4 ) * hacel2nu + kek3;
          const tafkaqHaga = ( hal6da[kek4 * hacel2nu + kp] - hal6da[kek4 * hacel2nu + km] ) / ( 0o2 * tonaTafkaq );
          const h6kuniHaga = ( hal6da[vp] - hal6da[vm] ) / ( 0o2 * tonaH6kuni );
          jaqoWeh2K2rei(jaqoWeh2, hal6daKek, pukazSefini, pukazL6da, Math.hypot(tafkaqHaga, h6kuniHaga), h6kuni);
          haweh2[kek * 0o3] = jaqoWeh2.r;
          haweh2[kek * 0o3 + 0o1] = jaqoWeh2.g;
          haweh2[kek * 0o3 + 0o2] = jaqoWeh2.b;
        }
      }

      const psazK2rei = ( kek: number ): number => {
        const xaqadiVecax2l = psazHavecax2l[kek];
        if ( xaqadiVecax2l >= 0o0 ) return xaqadiVecax2l;
        const k2feKek = suprVem2 + psazVem2++;
        psazHavecax2l[kek] = k2feKek;
        haxekuxa[k2feKek * 0o3] = haxekuxa[kek * 0o3];
        haxekuxa[k2feKek * 0o3 + 0o1] = psaz;
        haxekuxa[k2feKek * 0o3 + 0o2] = haxekuxa[kek * 0o3 + 0o2];
        hauv[k2feKek * 0o2] = hauv[kek * 0o2]; hauv[k2feKek * 0o2 + 0o1] = hauv[kek * 0o2 + 0o1];
        mut6qK6h6Weh2En(jaqoWeh2, psaz, haxekuxa[kek * 0o3 + 0o1]);
        haweh2[k2feKek * 0o3] = jaqoWeh2.r;
        haweh2[k2feKek * 0o3 + 0o1] = jaqoWeh2.g;
        haweh2[k2feKek * 0o3 + 0o2] = jaqoWeh2.b;
        return k2feKek;
      };

      const havecax2lani = new Uint32Array(0o6 * hax2paVek * cel2nuVek + 0o14 * ( cel2nuVek + hax2paVek ));
      let vecax2lVem2 = 0o0;
      const kf2Tafkaq = ( saxeVecax2l: number, k2feVecax2l: number, tlakakVecax2l: number, saxeVecax2lKek: number, k2feVecax2lKek: number, tlakakVecax2lKek: number ): void => {
        havecax2lani[vecax2lVem2++] = saxeVecax2l; havecax2lani[vecax2lVem2++] = k2feVecax2l; havecax2lani[vecax2lVem2++] = tlakakVecax2l;
        havecax2lani[vecax2lVem2++] = saxeVecax2lKek; havecax2lani[vecax2lVem2++] = k2feVecax2lKek; havecax2lani[vecax2lVem2++] = tlakakVecax2lKek;
      };
      for ( let kek4 = 0o0; kek4 < hax2paVek; kek4 ++ ) {
        for ( let kek3 = 0o0; kek3 < cel2nuVek; kek3 ++ ) {
          const kekSaxe = kek4 * hacel2nu + kek3, kekSost2 = kekSaxe + hacel2nu, kekTlakak = kekSost2 + 0o1;
          if ( ( kek3 + kek4 ) % 0o2 === 0o0 ) {
            kf2Tafkaq(kekSaxe, kekSost2, kekTlakak, kekSaxe, kekTlakak, kekSaxe + 0o1);
          } else {
            kf2Tafkaq(kekSaxe, kekSost2, kekSaxe + 0o1, kekSost2, kekTlakak, kekSaxe + 0o1);
          }
        }
      }
      const k2reiPukaz = ( kekSaxe: number, kekTlakak: number ): void => {
        const fa = psazK2rei(kekSaxe), fb = psazK2rei(kekTlakak);
        kf2Tafkaq(kekSaxe, kekTlakak, fb, kekSaxe, fb, fa);
      };
      for ( let kek3 = 0o0; kek3 < cel2nuVek; kek3 ++ ) {
        k2reiPukaz(kek3, kek3 + 0o1);
        k2reiPukaz(hax2paVek * hacel2nu + kek3, hax2paVek * hacel2nu + kek3 + 0o1);
      }
      for ( let kek4 = 0o0; kek4 < hax2paVek; kek4 ++ ) {
        k2reiPukaz(kek4 * hacel2nu, ( kek4 + 0o1 ) * hacel2nu);
        k2reiPukaz(kek4 * hacel2nu + cel2nuVek, ( kek4 + 0o1 ) * hacel2nu + cel2nuVek);
      }
      const zace = new THREE.BufferGeometry();
      const xekuxaK2fe = suprVem2 + psazVem2;
      zace.setAttribute("position", new THREE.BufferAttribute(haxekuxa.subarray(0o0, xekuxaK2fe * 0o3), 0o3));
      zace.setAttribute("color", new THREE.BufferAttribute(haweh2.subarray(0o0, xekuxaK2fe * 0o3), 0o3));
      zace.setAttribute("uv", new THREE.BufferAttribute(hauv.subarray(0o0, xekuxaK2fe * 0o2), 0o2));
      zace.setAttribute("aKozunOmbro", new THREE.BufferAttribute(new Float32Array(xekuxaK2fe), 0o1));
      zace.setIndex(new THREE.BufferAttribute(havecax2lani.subarray(0o0, vecax2lVem2), 0o1));
      zace.computeVertexNormals();
      const cakamaha = new THREE.Mesh(zace, pukek);
      cakamaha.receiveShadow = h6kuni === 0o0;
      cakamaha.frustumCulled = false;
      jaqoHate.add(cakamaha);
    }

    const t2q2Hacel2nu = CAK2P2KUFU3OHENI ? 0o400 : 0o1000;

    const jaqoRuva = jaqoRuvaKozunu();
    kf2MontanRingon(l6daTafkaq(0o16, 0o10, jaqoRuva), 0o240, t2q2Hacel2nu,
      CAK2P2KUFU3OHENI ? 0o24 : 0o40,
      jaqoRuva, l6daTafkaqPukaz(0o1, jaqoRuva), 0o0, jaqoPukek);

    kf2MontanRingon(l6daTafkaq(0o200, 0o60, jaqoRuva + 0o40), 0o200, t2q2Hacel2nu >> 0o1,
      CAK2P2KUFU3OHENI ? 0o14 : 0o24,
      jaqoRuva + 0o20, l6daTafkaqPukaz(0o7/0o10, jaqoRuva + 0o20), 0o35/0o100, jaqoH6kuni);
  } )();

  ( function vepaqKozun(pal6: number, c2taVek2fe: number): void {
    const zace = new THREE.PlaneGeometry(pal6, pal6, c2taVek2fe, c2taVek2fe);
    zace.rotateX(-Math.PI / 0o2);
    if ( bal2Qoxa === "t6hk2" ) zace.rotateY(Math.PI / 0o4);
    const raqa = zace.attributes.position;
    const haxekuxa = raqa.array as Float32Array;
    const haweh2 = new Float32Array(raqa.count * 0o3);
    const weh2 = new THREE.Color();
    const vepat6ni = pal6 / c2taVek2fe;
    const sx = c2taVek2fe + 0o1;
    const hal6da = new Float32Array(raqa.count);

    for ( let kek = 0o0; kek < raqa.count; kek++ ) {
      const pukazSefini = haxekuxa[kek * 0o3], pukazL6da = haxekuxa[kek * 0o3 + 0o2];
      const kekL6da = l6da(pukazSefini, pukazL6da);
      hal6da[kek] = kekL6da;
      haxekuxa[kek * 0o3 + 0o1] = kekL6da;
    }
    for ( let kek = 0o0; kek < raqa.count; kek++ ) {
      const pukazSefini = haxekuxa[kek * 0o3], pukazL6da = haxekuxa[kek * 0o3 + 0o2];
      const kekL6da = hal6da[kek];
      const k2pa = kek % sx;
      const haga = ( k2pa > 0o0 && k2pa < sx - 0o1 && kek >= sx && kek < raqa.count - sx )
        ? Math.hypot(hal6da[kek + 0o1] - hal6da[kek - 0o1], hal6da[kek + sx] - hal6da[kek - sx]) / ( 0o2 * vepat6ni )
        : 0o0;
      mut6qWeh2(weh2, kekL6da, pukazSefini, pukazL6da, haga, tsasaVem2Tsiike);
      haweh2[kek * 0o3] = weh2.r; haweh2[kek * 0o3 + 0o1] = weh2.g; haweh2[kek * 0o3 + 0o2] = weh2.b;
    }
    const mut6qHunanu = new Float32Array(raqa.count);
    for ( let kek = 0o0; kek < raqa.count; kek++ ) {
      const k2pa = kek % sx, l6daKek = Math.floor(kek / sx);
      if ( k2pa === 0o0 || k2pa === sx - 0o1 || l6daKek === 0o0 || l6daKek === sx - 0o1 ) continue;
      const sost2Hal6da = ( hal6da[kek - 0o1] + hal6da[kek + 0o1] + hal6da[kek - sx] + hal6da[kek + sx]
        + hal6da[kek - sx - 0o1] + hal6da[kek - sx + 0o1]
        + hal6da[kek + sx - 0o1] + hal6da[kek + sx + 0o1] ) / 0o10;
      mut6qHunanu[kek] = Math.min(0o1, Math.max(0o0, ( sost2Hal6da - hal6da[kek] ) / ( 0o24 / 0o10 )));
    }
    zace.setAttribute("color", new THREE.BufferAttribute(haweh2, 0o3));
    zace.setAttribute("aKozunOmbro", new THREE.BufferAttribute(mut6qHunanu, 0o1));
    const k21eHavecax2l = hagek2fhagasai(c2taVek2fe);
    zace.setIndex(new THREE.BufferAttribute(k21eHavecax2l, 0o1));
    zace.computeVertexNormals();

    const kozuPukek = kf2KozunPukek(new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 0o7/0o10,
      map: kf2GrundanCac2sex(),
      ...( CAK2P2KUFU3OHENI ? {} : { bumpMap: kf2GrundanBumpanCac2sex(), bumpScale: 0o1/0o20 } ),
    }));
    const kozuCakamaha = new THREE.Mesh(zace, kozuPukek);
    kozuCakamaha.receiveShadow = true;
    qena.add(kozuCakamaha);

    const brosxaCac2sex = kf2KozuanCac2sex();

    const brosxaPukek = new THREE.MeshStandardMaterial({
      map: brosxaCac2sex, color: 0xffffff, transparent: true,
      alphaTest: 0o1/0o10, depthWrite: false, side: THREE.DoubleSide, roughness: 0o1,
      polygonOffset: true, polygonOffsetFactor: -0o1, polygonOffsetUnits: -0o1,
    });
    const brosxaHavecax2lani: THREE.BufferGeometry[] = [];
    const brosxaVek2fe = 0o30;
    for ( let kek = 0o0; kek < brosxaVek2fe; kek++ ) {
      const xetoh2Bal6 = k2w2k(kek * 0o7/0o10, kek * 0o11/0o10);
      const tafkaq = Math.floor(kek * 0o115/0o40 / ( Math.PI / 0o2 )) * ( Math.PI / 0o2 ) + xetoh2Bal6 * 0o1/0o2;
      const h6kuni = 0o30 + k2w2k(kek * 0o13/0o10, kek * 0o17/0o10) * 0o300;
      const pukazSefini = Math.round(Math.cos(tafkaq) * h6kuni / SKULPTAPASO) * SKULPTAPASO;
      const pukazL6da = Math.round(Math.sin(tafkaq) * h6kuni / SKULPTAPASO) * SKULPTAPASO;
      const sost2Hal6da = l6da(pukazSefini, pukazL6da);
      if ( sost2Hal6da < tsasaVem2(pukazSefini, pukazL6da) + 0o1/0o10 ) continue;
      const ka5ik = 0o1 + k2w2k(pukazSefini / 0o20, pukazL6da / 0o20) * 0o2;
      if ( h6kuniQoxa(bal2Qoxa, bal2Pal6, pukazSefini, pukazL6da) > -ka5ik ) continue;
      const brosxaVecax2l = new THREE.PlaneGeometry(0o2 * ka5ik, 0o2 * ka5ik, 0o20, 0o20);
      brosxaVecax2l.rotateX(-Math.PI / 0o2);
      brosxaVecax2l.rotateY(xetoh2Bal6 * Math.PI * 0o2);
      const brosxaHaxekuxa = brosxaVecax2l.attributes.position;
      for ( let kek2 = 0o0; kek2 < brosxaHaxekuxa.count; kek2++ ) {
        const h6kuniSefini = brosxaHaxekuxa.getX(kek2), h6kuniL6da = brosxaHaxekuxa.getZ(kek2);
        brosxaHaxekuxa.setXYZ(kek2, pukazSefini + h6kuniSefini, l6da(pukazSefini + h6kuniSefini, pukazL6da + h6kuniL6da) + 0o2/0o100, pukazL6da + h6kuniL6da);
      }
      brosxaVecax2l.computeVertexNormals();
      brosxaHavecax2lani.push(brosxaVecax2l);
    }
    if ( brosxaHavecax2lani.length > 0o0 ) {
      const brosxo = new THREE.Mesh(vakox2qB6Vecax2l(brosxaHavecax2lani), brosxaPukek);
      for ( const kekVecax2l of brosxaHavecax2lani ) kekVecax2l.dispose();
      qena.add(brosxo);
    }

  } )(0o1400, CAK2P2KUFU3OHENI ? 0o160 : 0o240);

  ( function vepaqH6kuniKs2bu(): void {
    const HACEL2NU = CAK2P2KUFU3OHENI ? 0o60 : 0o100;
    const HAVESEFESTAF = CAK2P2KUFU3OHENI ? 0o14 : 0o20;
    const h6kuniPlosteq = 0o6000;
    const hacel2nu = HACEL2NU + 0o1;
    const hax2pa = HAVESEFESTAF + 0o1;
    const vem2 = hacel2nu * hax2pa;
    const haxekuxa = new Float32Array(vem2 * 0o3);
    const haweh2 = new Float32Array(vem2 * 0o3);
    const hauv = new Float32Array(vem2 * 0o2);
    const weh2 = new THREE.Color();
    for ( let kek4 = 0o0; kek4 < hax2pa; kek4++ ) {
      const h6kuniVem2 = kek4 / HAVESEFESTAF;
      for ( let kek3 = 0o0; kek3 < hacel2nu; kek3++ ) {
        const kek = kek4 * hacel2nu + kek3;
        const ang = kek3 / HACEL2NU * Math.PI * 0o2;
        const pukaz = ka5ikH6kuni(bal2Qoxa, bal2Pal6, ang);
        const h6kuniPal6 = pukaz + ( h6kuniPlosteq - pukaz ) * h6kuniVem2 * h6kuniVem2;
        const pukazSefini = Math.cos(ang) * h6kuniPal6, pukazL6da = Math.sin(ang) * h6kuniPal6;
        const l6daVop2 = ( k2w2k(pukazSefini / 0o200, pukazL6da / 0o200) - 0o1/0o2 ) * 0o20 * h6kuniVem2;
        haxekuxa[kek * 0o3] = pukazSefini;
        haxekuxa[kek * 0o3 + 0o1] = NALAPSAZY + l6daVop2;
        haxekuxa[kek * 0o3 + 0o2] = pukazL6da;
        mut6qWeh2(weh2, 0o0, pukazSefini, pukazL6da, 0o0);
        haweh2[kek * 0o3] = weh2.r;
        haweh2[kek * 0o3 + 0o1] = weh2.g;
        haweh2[kek * 0o3 + 0o2] = weh2.b;
        hauv[kek * 0o2] = pukazSefini / 0o3000 + 0o1/0o2;
        hauv[kek * 0o2 + 0o1] = pukazL6da / 0o3000 + 0o1/0o2;
      }
    }
    const havecax2lani: number[] = [];
    for ( let kek4 = 0o0; kek4 < HAVESEFESTAF; kek4++ ) {
      for ( let kek3 = 0o0; kek3 < HACEL2NU; kek3++ ) {
        const kekSaxe = kek4 * hacel2nu + kek3, kekK2fe = kekSaxe + 0o1, kekSost2 = kekSaxe + hacel2nu, kekTlakak = kekSost2 + 0o1;
        if ( ( kek3 + kek4 ) % 0o2 === 0o0 ) {
          havecax2lani.push(kekSaxe, kekTlakak, kekSost2, kekSaxe, kekK2fe, kekTlakak);
        } else {
          havecax2lani.push(kekSaxe, kekK2fe, kekSost2, kekK2fe, kekTlakak, kekSost2);
        }
      }
    }
    const zace = new THREE.BufferGeometry();
    zace.setAttribute("position", new THREE.BufferAttribute(haxekuxa, 0o3));
    zace.setAttribute("color", new THREE.BufferAttribute(haweh2, 0o3));
    zace.setAttribute("uv", new THREE.BufferAttribute(hauv, 0o2));
    zace.setAttribute("aKozunOmbro", new THREE.BufferAttribute(new Float32Array(vem2), 0o1));
    zace.setIndex(havecax2lani);
    zace.computeVertexNormals();
    const ks2buCakamaha = new THREE.Mesh(zace, kf2KozunPukek(new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 0o7/0o10, map: kf2GrundanCac2sex(),
    })));
    ks2buCakamaha.frustumCulled = false;
    qena.add(ks2buCakamaha);
  } )();

  ( function vepaqMahaT2q2(): void {
    const p6sca = 0o4000;
    const cac2sex = kf2NebulTavolanCac2sex();
    const pukek = new THREE.MeshBasicMaterial({
      map: cac2sex, transparent: true, vertexColors: true, depthWrite: false,
      side: THREE.DoubleSide, fog: false,
    });
    const mahaC2ta = CAK2P2KUFU3OHENI ? 0o60 : 0o100;
    const zace = new THREE.PlaneGeometry(0o2 * p6sca, 0o2 * p6sca, mahaC2ta, mahaC2ta);
    zace.rotateX(-Math.PI / 0o2);
    const hahaxekuxa = zace.attributes.position;
    const haweh2 = new Float32Array(hahaxekuxa.count * 0o4);
    const hauv = new Float32Array(hahaxekuxa.count * 0o2);
    for ( let kek = 0o0; kek < hahaxekuxa.count; kek++ ) {
      const pukazSefini = hahaxekuxa.getX(kek), pukazL6da = hahaxekuxa.getZ(kek);
      const w2d2Vem2 = baz2Tona(0o0, 0o600, h6kuniQoxa(bal2Qoxa, bal2Pal6, pukazSefini, pukazL6da));
      haweh2[kek * 0o4] = 0o1; haweh2[kek * 0o4 + 0o1] = 0o1; haweh2[kek * 0o4 + 0o2] = 0o1; haweh2[kek * 0o4 + 0o3] = w2d2Vem2;
      hauv[kek * 0o2] = pukazSefini / 0o100; hauv[kek * 0o2 + 0o1] = pukazL6da / 0o100;
    }
    zace.setAttribute("color", new THREE.BufferAttribute(haweh2, 0o4));
    zace.setAttribute("uv", new THREE.BufferAttribute(hauv, 0o2));

    const mahaSefini = mahaC2ta + 0o1;
    const mahaHavecax2l = zace.getIndex()!.array.filter(( vecax2lani, kek ) => {
      const c2taKek = Math.floor(kek / 0o6);
      const c2taSefini = c2taKek % mahaC2ta, c2taL6da = Math.floor(c2taKek / mahaC2ta);
      const kekSaxe = c2taL6da * mahaSefini + c2taSefini, kekK2fe = kekSaxe + 0o1, kekSost2 = kekSaxe + mahaSefini, kekTlakak = kekSost2 + 0o1;
      return haweh2[kekSaxe * 0o4 + 0o3] > 0o0 || haweh2[kekK2fe * 0o4 + 0o3] > 0o0
        || haweh2[kekSost2 * 0o4 + 0o3] > 0o0 || haweh2[kekTlakak * 0o4 + 0o3] > 0o0;
    });
    zace.setIndex(new THREE.BufferAttribute(mahaHavecax2l, 0o1));
    const cakamaha = new THREE.Mesh(zace, pukek);
    cakamaha.position.y = 0o1/0o40;
    cakamaha.frustumCulled = false;
    qena.add(cakamaha);
  } )();

  return { k2fcakuk, qena, catahaq, dioritaPukek, andezitaPukek, eniraPukek, oraPukek, cana, canaajUnihaqoxa, hemiTsije, suna: sotsii, sunaSprajto, k2reiSupknu, k2reiVet6lima, tlak2Q21o, tlak2Hunanu, k2reiK2fcakuk, plosteqKanaqanidoma: KMAKANAQANIDOMAC2TA };
}
