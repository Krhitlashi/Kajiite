// ≺⧼ ſ͕ɭɔ }ʃᴜ ʌ j͑ʃᴜ̭ɔ }ʃᴜ 🎬 ⧽≻
import * as THREE from "three";
import { tsasaVem2, tsasaVem2Tsiike, tikPukazH6kuni, SKULPTAPASO, SKULPTAORIGINO, SKULPTAAKVANIVELO } from "../nala/mut6q-soza.js";
import { l6daQoxa, teruTsasa, tikTsasaQoxa, k2reiKozuL6da, k2flakTezeL6da, tikTezeL6da, kf2XalKagani, KEKVEK2FE } from "../nala/l6da-qoxa.js";
import { k2reiTsafKozu } from "../nala/1af-kozu.js";
import { baz2Tona } from "../k2fe/fkabe.js";
import { C2QTSIQ, S2K6H6PAL6, S2K6H6SOST2, BASABOSEFINI } from "../nala/s2k6h6.js";
import { mut6qBs2Weh2 } from "../../skek2/p6kpu/bs2-haweh2.js";
import { kf2T6g6Pukek, kf2T6hnaPukek, kf2Cah6k6Pukek, kf2KuhalPukek } from "../../skek2/p6kpu/pukek.js";
import { kf2GrundanCac2sex } from "../../skek2/p6kpu/cac2sex/kozu-cac2sex.js";
import { kf2GrundanBumpanCac2sex } from "../../skek2/p6kpu/cac2sex/kozu-cac2sex-tok.js";
import { kf2H2sPukek } from "../nala/kaxte/h2s.js";
import { kf2KozuanCac2sex } from "../../skek2/p6kpu/cac2sex/mut6q-soza.js";
import { k2w2k, mut6qWeh2,
  mut6qK6h6Weh2En } from "../../skek2/p6kpu/mut6q-haweh2.js";
import { h6kuniQoxa, ka5ikH6kuni, NALAPSAZY } from "../../skek2/p6kpu/mapqoxa.js";
import { veb6qaiWeh2Skek, veb6qaiW2d2 } from "../../skek2/p6kpu/haweh2.js";
import { KOZUS212GLSL, XALKAGANI, kozuHunastafUnihaqoxa, k2reiKozuXal } from "../../skek2/p6kpu/kozu-s212.js";
import { kf2K2fcakukC2c2k, kf2QatsiikeCana, kf2GelesᶅijeCakamaha }
  from "../../skek2/p6kpu/1ije.js";
import { kxeBal2 } from "../mut6q-havop2/bal2-s2kanta.js";
import { jaqoRuvaKozunu, tsekePlanedaMondo } from "../mut6q-havop2/3ohk2ni52sai.js";
import { tlak2S2weh2Fasw2d2 } from "../../skek2/hapaq/satalaj/fasw2d2.js";
import { laqaziTlohk2nik2p2 } from "./scena/3ohk2nik2p2.js";
import { CAK2P2KUFU3OHENI, KMAKANAQANIDOMAC2TA, KAK2PIKSLA, HUNANUBAL2, HUNANUKAK2 } from "./scena/cak2p2.js";
import { kf2Cana } from "./scena/cana.js";
import { MAHAVEM2, SEXAZSAXE, SEXAZTERU, SEXAZMAHA, SEXAZMAHAKUQA, SEXAZ1ASA, SEXAZPLOSTEQ, kf2Haweh2 } from "./scena/haweh2.js";
import { tlak2Q21oVem2 } from "../../skek2/p6kpu/q21o.js";
import { kf2Q21oBaskek2, tsasaL6daUnihaqoxa } from "./scena/q21o-baskek2.js";
import { kf2SexazF2m2 } from "./scena/sexaz-f2m2.js";
import { PLOSTEQ3AKAK } from "./kobe.js";
import { KUQAKA5IK, kuqaKanta, laqaziKuqa } from "../../skek2/p6kpu/kuqa-kozu.js";
import { vakox2qB6Vecax2l } from "../../skek2/p6kpu/hakox2q.js";
import type { ScenaKanta, Vet6lima } from "./scena/hahunaq.js";

export const KOZUNUQOXA = "kozunuQoxa";
const CATAHAQPLOSTEQ = 0o140000;

export function kf2Kagani(qa5esc2: HTMLCanvasElement, b6tem2Kuba: HTMLElement): ScenaKanta {

  let k2fcakuk: THREE.WebGLRenderer;
  try {

    k2fcakuk = new THREE.WebGLRenderer({ canvas: qa5esc2, antialias: KAK2PIKSLA, powerPreference: "high-performance" });
  } catch {
    laqaziTlohk2nik2p2(b6tem2Kuba);
    throw new Error("( ſ̀ȷɜᴜ̩ ſɭɹ }ʃꞇ ) WebGL ʌ ꞙɭɔ ʌ ſɭ,ɔ ſ͔ɭɔ");
  }
  const qena = new THREE.Scene(), sferaMondo = tsekePlanedaMondo();
  if ( sferaMondo ) laqaziKuqa(k2fcakuk, qena);
  kf2K2fcakukC2c2k( k2fcakuk, { hahunanu: HUNANUKAK2, hunanuHunaq: THREE.PCFShadowMap,
    pikslaVem2: Math.min( devicePixelRatio, KMAKANAQANIDOMAC2TA ),
    h2sPlosteq: sferaMondo ? PLOSTEQ3AKAK : 0o0 } );

  // j͑ʃɹ ɭʃɜ }ʃᴜ ʌ ſ̀ȷɜᴜ̩ ſɭɹ }ʃꞇ ſɭɹ ſןɹ ⟅
  k2fcakuk.debug.checkShaderErrors = new URLSearchParams(location.search).has("vop2kekai");

  k2fcakuk.shadowMap.autoUpdate = false;
  k2fcakuk.shadowMap.needsUpdate = true;

  k2fcakuk.setSize(innerWidth, innerHeight);

  qena.fog = new THREE.FogExp2(0xc8d8d8, MAHAVEM2);

  const catahaq = new THREE.PerspectiveCamera(0o60, innerWidth / innerHeight, 0o32, CATAHAQPLOSTEQ);
  catahaq.position.set(0o4000, 0o3000, 0o10000);
  catahaq.rotation.order = "YXZ";

  const kozuUnihaqoxa = kozuHunastafUnihaqoxa;

  const kf2KozuPukek = ( pukek: THREE.MeshStandardMaterial ): THREE.MeshStandardMaterial => {
    pukek.onBeforeCompile = ( s2k2p2ni ) => {
      s2k2p2ni.uniforms.uKozuHunastaf = kozuUnihaqoxa.hunastaf;
      s2k2p2ni.uniforms.uKozuXal = kozuUnihaqoxa.xal;
      s2k2p2ni.uniforms.uKozuS2k6h6 = kozuUnihaqoxa.s2k6h6;
      s2k2p2ni.vertexShader = s2k2p2ni.vertexShader.replace(
        "#include <common>",
        `#include <common>
        attribute float aKozuHunanu;
        varying vec3 vKozuRaqa;
        varying float vKozuHunanu;`
      ).replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        vKozuRaqa = position;
        vKozuHunanu = aKozuHunanu;`
      );
      s2k2p2ni.fragmentShader = s2k2p2ni.fragmentShader.replace(
        "#include <common>",
        `#include <common>
        #define PUKAZMUT6Q
        uniform float uKozuHunastaf;
        varying vec3 vKozuRaqa;
        varying float vKozuHunanu;
        float kKozuS212 = ${0o0}.0;
        ${KOZUS212GLSL}`
      ).replace(
        "#include <map_fragment>",
        `#ifdef USE_MAP
          kKozuS212 = kozuS212( vKozuRaqa );
        #endif`
      ).replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        #ifdef USE_MAP
          diffuseColor.rgb = kozuXalWeh2( diffuseColor.rgb, vKozuRaqa.xz );
        #endif`
      ).replace(
        "#include <normal_fragment_maps>",
        `#include <normal_fragment_maps>
        #ifdef USE_BUMPMAP
          normal = normalize( mix( nonPerturbedNormal, normal, ${0o1}.0 - smoothstep( ${0o1000}.0, ${0o3400}.0, length( vViewPosition ) ) ) );
        #endif`
      );
    };
    pukek.customProgramCacheKey = () => "kozu-tereno";
    return pukek;
  };

  const q21oKanta = kf2QatsiikeCana( qena, k2fcakuk );

  const { cana, canaajUnihaqoxa } = kf2Cana(qena);

  const hunastafC2ta = 0o40000 / HUNANUBAL2;
  const { hemiTsije, sunaWeh2Cakamaha: suna } = kf2GelesᶅijeCakamaha( qena, {
    canaWeh2: 0xc8e0e8, kozuWeh2: 0x485848, canaVem2: 0o63/0o100,
    sunaWeh2: 0xf8f0d8, sunaVem2: 0o45/0o40, sunaHaxekuxa: [ 0o11000, 0o16000, 0o4000 ],
    hahunanu: HUNANUKAK2, hunanuBal2: HUNANUBAL2, hunanuP2somani: 0o20000,
    hunanuTsiike: 0o2000, hunanuMaltsiike: 0o52000,

    hunanuVem2: -0o1 / ( 0o2 * HUNANUBAL2 ),
    hunanuKox2qVem2: Math.max( 0o40, hunastafC2ta * 0o22/0o10 ),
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
  sunaSprajto.scale.setScalar(0o5600);
  qena.add(sunaSprajto);

  const HAWEH2 = kf2Haweh2();
  const Q21OX2CA: Record<Vet6lima, number> = { f2m2: 0o0, hata: 0o1, katak: 0o5/0o10, "1afa": 0o1/0o10 };

  let cutluVet6lima: Vet6lima = "f2m2";
  let tlakakaiPukobestaf = 0o0;
  let tlakakaiG2z = 0o1;
  let g2zVem2 = 0o1;
  let mahaVem2 = MAHAVEM2, sexazVem2 = 0o0;
  const mahaWeh2 = new THREE.Color(), sexazWeh2 = new THREE.Color();

  const hunastafC2taQox2n2k = ( suna.shadow.camera.right - suna.shadow.camera.left ) / suna.shadow.mapSize.x;

  const HUNANUKALTOK = hunastafC2taQox2n2k;
  const SO12C2W2Q = new THREE.Vector3().copy(suna.position).normalize();
  let so12H6kuni = suna.position.length();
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
    suna.target.position.copy(HUNANUSOST2);
    suna.position.copy(HUNANUSOST2).addScaledVector(HUNANUC2W2Q, h6kuni);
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
    canaajUnihaqoxa.uTeru.value = h2lVem2(vet6Bal2.h2hafaf2.soza, vet6Bal2.pukobestaf.soza);
    canaajUnihaqoxa.uSost2.value = h2lVem2(vet6Bal2.h2hafaf2.sost2, vet6Bal2.pukobestaf.sost2);
    canaajUnihaqoxa.uPsaz.value = h2lVem2(vet6Bal2.h2hafaf2.psaz, vet6Bal2.pukobestaf.psaz);
    canaajUnihaqoxa.uSunaWeh2.value = h2lVem2(vet6Bal2.h2hafaf2.sunaHaweh2, vet6Bal2.pukobestaf.sunaHaweh2);
    canaajUnihaqoxa.uHunastaf.value = hunastaf;
    SO12RAQASOST2.copy(vet6Bal2.h2hafaf2.sunaHaxekuxa).lerp(vet6Bal2.pukobestaf.sunaHaxekuxa, hunastaf);
    canaajUnihaqoxa.uSunaC2w2q.value.copy(SO12RAQASOST2).normalize();

    veb6qaiWeh2Skek(mahaWeh2.copy(vet6Bal2.h2hafaf2.maha).lerp(vet6Bal2.pukobestaf.maha, hunastaf));
    mahaVem2 = h2lVem2(vet6Bal2.h2hafaf2.mahaVem2, vet6Bal2.pukobestaf.mahaVem2);
    k2reiSexaz();
    veb6qaiWeh2Skek(hemiTsije.color.copy(vet6Bal2.h2hafaf2.hemiCana).lerp(vet6Bal2.pukobestaf.hemiCana, hunastaf));
    veb6qaiWeh2Skek(hemiTsije.groundColor.copy(vet6Bal2.h2hafaf2.hemiKozu).lerp(vet6Bal2.pukobestaf.hemiKozu, hunastaf));
    hemiTsije.intensity = h2lVem2(vet6Bal2.h2hafaf2.hemiVem2, vet6Bal2.pukobestaf.hemiVem2);

    // ⟨ ſȷᴜɔ˞ ᶅſɹ ɭ(ɹ ʌ ᶅſɔ ֭ſɭɹ ʌ ſɟᴜ }ʃᴜ 📃 ⟩
    q21oKanta.tlak2({
      teru: canaajUnihaqoxa.uTeru.value,
      sost2: canaajUnihaqoxa.uSost2.value,
      psaz: canaajUnihaqoxa.uPsaz.value,
      sunaWeh2: canaajUnihaqoxa.uSunaWeh2.value,
      sunaC2w2q: canaajUnihaqoxa.uSunaC2w2q.value,
      hunastaf: hunastaf,
      vem2: h2lVem2(0o1, 0o2/0o10),
    });
    veb6qaiWeh2Skek(suna.color.copy(vet6Bal2.h2hafaf2.sunaHaweh2).lerp(vet6Bal2.pukobestaf.sunaHaweh2, hunastaf));
    suna.intensity = h2lVem2(vet6Bal2.h2hafaf2.sunaVem2, vet6Bal2.pukobestaf.sunaVem2);
    kozuUnihaqoxa.hunastaf.value = hunastaf;
    SO12C2W2Q.copy(vet6Bal2.h2hafaf2.sunaHaxekuxa).lerp(vet6Bal2.pukobestaf.sunaHaxekuxa, hunastaf);
    so12H6kuni = SO12C2W2Q.length();
    if ( so12H6kuni > 0o0 ) SO12C2W2Q.divideScalar(so12H6kuni);
    k2reiHunanunSost2();
    k2fcakuk.toneMappingExposure = h2lVem2(vet6Bal2.h2hafaf2.t6fani, vet6Bal2.pukobestaf.t6fani);
    sunaSprajto.position.copy(SO12RAQASOST2).multiplyScalar(0o510);
    sunaSprajto.material.color.copy(suna.color);
    sunaSprajto.material.opacity = veb6qaiW2d2(h2lVem2(vet6Bal2.h2hafaf2.sprajtaVem2, vet6Bal2.pukobestaf.sprajtaVem2));
    eniraPukek.emissiveIntensity = h2lVem2(0o3/0o100, 0o52/0o100);
    tlak2S2weh2Fasw2d2(hunastaf);
  }

  function k2reiSexaz(): void {
    const sexazMaha = 0o1 - ( 0o1 - sexazVem2 ) ** 0o2;
    ( qena.fog as THREE.FogExp2 ).density = mahaVem2 * ( 0o1 + ( ( sferaMondo ? SEXAZMAHAKUQA : SEXAZMAHA ) - 0o1 ) * sexazMaha );
    canaajUnihaqoxa.uSexaz.value = sexazVem2;
    sexazWeh2.copy(canaajUnihaqoxa.uTeru.value).lerp(SEXAZ1ASA, ( 0o1 - tlakakaiPukobestaf ) * 0o3/0o10);
    qena.fog!.color.copy(mahaWeh2).lerp(sexazWeh2, sexazMaha);
    canaajUnihaqoxa.uSexazPsaz.value.copy(qena.fog!.color);
    const plosteq = CATAHAQPLOSTEQ + ( SEXAZPLOSTEQ - CATAHAQPLOSTEQ ) * sexazVem2;
    if ( catahaq.far === plosteq ) return;
    catahaq.far = plosteq;
    catahaq.updateProjectionMatrix();
  }

  function k2reiSupknu(hunastaf: number): void {
    tlakakaiPukobestaf = hunastaf;
    k2reiHaweh2();
  }

  function k2reiVet6lima(vet6lima: Vet6lima): void {
    cutluVet6lima = vet6lima;
    hata.visible = vet6lima === "hata";
    katak.visible = vet6lima === "katak";
    xana.visible = vet6lima === "1afa";
    k2reiHaweh2();
  }

  function k2reiK2fcakuk(): void {
    q21oKanta.k2rei();
    k2fcakuk.shadowMap.enabled = HUNANUKAK2;
    k2fcakuk.shadowMap.needsUpdate = true;
  }

  function k2reiG2z(laqazi: boolean): void {
    tlakakaiG2z = laqazi ? 0o1 : 0o0;
  }

  // ⟨ ſןw ſɟᴜ }ʃᴜ ʌ j͐ʃэ ɭ(ᴜ 📃 ⟩
  function tlak2Sexaz(): void {
    const sexazK2fe = baz2Tona(SEXAZSAXE, SEXAZTERU, kuqaKanta.l6da);
    if ( sexazK2fe !== sexazVem2 ) { sexazVem2 = sexazK2fe; k2reiSexaz(); }
    canaajUnihaqoxa.uSexazL6da.value = sferaMondo ? kuqaKanta.tafkaq
      : sexazVem2 * Math.atan2(Math.max(0o0, kuqaKanta.l6da), SEXAZPLOSTEQ);
    canaajUnihaqoxa.uSexazTeru.value.copy(kuqaKanta.teru);
    sexazF2m2.tlak2();
  }

  function tlak2Q21o(hunastaf: number): void {
    g2zVem2 += ( tlakakaiG2z - g2zVem2 ) * 0o16/0o100;
    if ( Math.abs(tlakakaiG2z - g2zVem2) < 0o1/0o400 ) g2zVem2 = tlakakaiG2z;
    canaajUnihaqoxa.uStih2.value = hunastaf;
    canaajUnihaqoxa.uG2z.value = g2zVem2;
    tlak2Q21oVem2(Q21OX2CA[cutluVet6lima], cutluVet6lima === "1afa" ? 0o1 : 0o0, hunastaf, !jaqoHate.visible);
    const tsasaL6da = tsasaVem2Tsiike(catahaq.position.x, catahaq.position.z);
    tsasaL6daUnihaqoxa.value = catahaq.position.y < tsasaL6da ? tsasaL6da : SKULPTAAKVANIVELO;
    for ( const baskek2 of [ hata, xana, katak ] ) {
      if ( baskek2.visible ) ( baskek2.material as THREE.ShaderMaterial ).uniforms.uStih2.value = hunastaf;
    }
  }

  const dioritaPukek = kf2T6g6Pukek(undefined, 0o6/0o10);
  const andezitaPukek = kf2T6hnaPukek();
  // ⟨ ſȷᴜɔ˞ ᶅſɹ ɭ(ɹ 📃 ⟩
  const eniraPukek = kf2Cah6k6Pukek();
  const oraPukek = kf2KuhalPukek(0xd8b068);

  const { hata, xana, katak } = kf2Q21oBaskek2(qena);

  const sexazF2m2 = kf2SexazF2m2(qena, canaajUnihaqoxa, sferaMondo ? KUQAKA5IK * 0o5/0o4 : SEXAZPLOSTEQ / 0o2);

  const kxeBal2Havop2 = kxeBal2();
  const bal2Qoxa = kxeBal2Havop2.qoxa;
  const bal2Pal6 = kxeBal2Havop2.pal6;

  const jaqoHate = new THREE.Group();
  qena.add(jaqoHate);

  if ( !sferaMondo ) ( function vepaqJaqo(): void {
    function jaqoL6da(pukazSefiniVem2: number, pukazL6daVem2: number, tk2ni: number): number {
      const pukazSefini = pukazSefiniVem2 / 0o10000 + tk2ni * 0o10;
      const pukazL6da = pukazL6daVem2 / 0o10000 + tk2ni * 0o20 + 0o20;
      const pukazTafkaq = ( raqKek: number, kaqKek: number ): number => 0o1 - Math.abs(0o2 * k2w2k(raqKek, kaqKek) - 0o1);

      const pukazSefiniKozunu = pukazSefini + ( k2w2k(pukazSefini * 0o2 + 0o31, pukazL6da * 0o2 + 0o7) - 0o1/0o2 ) * 0o4/0o10;
      const pukazL6daKozunu = pukazL6da + ( k2w2k(pukazSefini * 0o2 - 0o13, pukazL6da * 0o2 + 0o41) - 0o1/0o2 ) * 0o4/0o10;
      const pal6Vem2 = k2w2k(pukazSefini, pukazL6da);

      const h2lVem2 = 0o13/0o40 + 0o25/0o40 * pal6Vem2 * pal6Vem2;
      const n2k = pukazTafkaq(pukazSefiniKozunu * 0o3, pukazL6daKozunu * 0o3);
      const xetoh2P2sa = pukazTafkaq(pukazSefiniKozunu * 0o4 + 0o11, pukazL6daKozunu * 0o4 - 0o5);

      const xetoh2Sost2 = pukazTafkaq(pukazSefiniKozunu * 0o6 + 0o23, pukazL6daKozunu * 0o6 + 0o3);

      const xetoh2Tafkaq = pukazTafkaq(pukazSefiniKozunu * ( 0o3/0o2 ) + 0o13, pukazL6daKozunu * ( 0o3/0o2 ) + 0o27);
      // ⟨ ſɟɔ ɭʃɹ ʌ ſᶘɔ ŋᷠɹ ŋᷠɹ 📃 ⟩
      const xetoh2Jufu = pukazTafkaq(pukazSefiniKozunu * 0o10, pukazL6daKozunu * 0o10);
      const cehe = pukazTafkaq(pukazSefiniKozunu * 0o22, pukazL6daKozunu * 0o22);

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
      haga: number, h6kuni: number, kekVem2: number): void {
      const pukazVem2 = h6kuni > 0o0 ? 0o1 : baz2Tona(0o1/0o20, 0o1/0o4, kekVem2);
      const xanaL6daVop2 = ( k2w2k(pukazSefini / 0o7000, pukazL6da / 0o7000) - 0o1/0o2 ) * 0o1600
        + ( k2w2k(pukazSefini / 0o1600, pukazL6da / 0o1600) - 0o1/0o2 ) * 0o700;
      mut6qWeh2(natakatomasai, hal6daKek + xanaL6daVop2 * pukazVem2, pukazSefini, pukazL6da, haga, undefined, 0o3/0o4 * pukazVem2);
      if ( h6kuni > 0o0 ) natakatomasai.lerp(MAHAWEH2, h6kuni * 0o35/0o100);
    }

    const jaqoCac2sex = kf2GrundanCac2sex();
    const jaqoT6g6Cac2sex = CAK2P2KUFU3OHENI ? null : kf2GrundanBumpanCac2sex();
    const jaqoPukek = kf2KozuPukek(new THREE.MeshStandardMaterial({
      color: 0xffffff, roughness: 0o35/0o40, metalness: 0o0, vertexColors: true,
      map: jaqoCac2sex,
      ...( jaqoT6g6Cac2sex ? { bumpMap: jaqoT6g6Cac2sex, bumpScale: 0o1/0o20 } : {} ),
      side: THREE.DoubleSide,
    }));
    const jaqoH6kuni = kf2KozuPukek(new THREE.MeshStandardMaterial({
      color: 0xffffff, roughness: 0o37/0o40, metalness: 0o0, vertexColors: true,
      map: jaqoCac2sex,
      side: THREE.DoubleSide,
    }));

    function randoPukaz(tafkaq: number): number {
      return ka5ikH6kuni(bal2Qoxa, bal2Pal6, tafkaq);
    }

    function t2q2N2k(h6kuni: number, tafkaqH6kuni: number): { pukazSefini: number; pukazL6da: number; n2kSefini: number; n2kL6da: number } {
      const pukaz = randoPukaz(tafkaqH6kuni) + h6kuni;
      const pukazSefini = Math.cos(tafkaqH6kuni) * pukaz, pukazL6da = Math.sin(tafkaqH6kuni) * pukaz;
      const tafkaqKek = 0o1/0o2000;
      const ka5ikSaxeVem2 = randoPukaz(tafkaqH6kuni - tafkaqKek) + h6kuni;
      const ka5ikK2feVem2 = randoPukaz(tafkaqH6kuni + tafkaqKek) + h6kuni;
      const tafkaqXekuxaSefini = Math.cos(tafkaqH6kuni + tafkaqKek) * ka5ikK2feVem2 - Math.cos(tafkaqH6kuni - tafkaqKek) * ka5ikSaxeVem2;
      const tafkaqXekuxaL6da = Math.sin(tafkaqH6kuni + tafkaqKek) * ka5ikK2feVem2 - Math.sin(tafkaqH6kuni - tafkaqKek) * ka5ikSaxeVem2;
      const tafkaqXekuxaH6kuni = Math.hypot(tafkaqXekuxaSefini, tafkaqXekuxaL6da) || 0o100;
      let n2kSefini = -tafkaqXekuxaL6da / tafkaqXekuxaH6kuni, n2kL6da = tafkaqXekuxaSefini / tafkaqXekuxaH6kuni;
      if ( n2kSefini * Math.cos(tafkaqH6kuni) + n2kL6da * Math.sin(tafkaqH6kuni) < 0o0 ) { n2kSefini = -n2kSefini; n2kL6da = -n2kL6da; }
      return { pukazSefini, pukazL6da, n2kSefini, n2kL6da };
    }

    function l6daTafkaq(kozui: number, vem2Q6k2: number, tk2ni: number): ( tafkaqH6kuni: number ) => number {
      return ( tafkaqH6kuni: number ): number =>
        kozui + ( k2w2k(Math.cos(tafkaqH6kuni) * 0o4 + tk2ni, Math.sin(tafkaqH6kuni) * 0o4 + tk2ni * 0o3) - 0o1/0o2 ) * vem2Q6k2;
    }

    function l6daTafkaqPukaz(kozunuP2somani: number, tk2ni: number): ( tafkaqH6kuni: number ) => number {
      return ( tafkaqH6kuni: number ): number => {
        const raqKek = Math.cos(tafkaqH6kuni) * 0o4 + tk2ni;
        const kaqKek = Math.sin(tafkaqH6kuni) * 0o4 + tk2ni * 0o3;
        return kozunuP2somani * ( 0o3/0o10 + 0o5/0o10 * k2w2k(raqKek, kaqKek) + 0o2/0o10 * k2w2k(raqKek * 0o3 + 0o7, kaqKek * 0o3 + 0o5) );
      };
    }

    function kf2JaqoC2q(
      l6daVagado: ( tafkaqH6kuni: number ) => number,
      jufu: number, cel2nuVek: number, hax2paVek: number,
      tk2ni: number, p6zukani: ( tafkaqH6kuni: number ) => number, h6kuni: number,
      pukek: THREE.MeshStandardMaterial,
): void {
      const hacel2nu = cel2nuVek + 0o1;
      const hax2pa = hax2paVek + 0o1;
      const teruVem2 = hacel2nu * hax2pa;
      const psaz = NALAPSAZY - 0o400;

      const psazHavecax2lVem2 = 0o2 * ( hacel2nu + hax2pa );
      const l2haVem2 = teruVem2 + psazHavecax2lVem2;
      const haxekuxa = new Float32Array(l2haVem2 * 0o3);
      const haweh2 = new Float32Array(l2haVem2 * 0o3);

      const hauv = new Float32Array(l2haVem2 * 0o2);
      const psazHavecax2l = new Int32Array(teruVem2).fill(-0o1);
      let psazVem2 = 0o0;
      const tonaH6kuni = jufu / hax2paVek;
      const tonaTafkaq = 0o2 * Math.PI * ( bal2Pal6 + 0o10000 ) / cel2nuVek;
      const hal6da = new Float32Array(teruVem2);

      const cel2nuSefini = new Float64Array(hacel2nu), cel2nuL6da = new Float64Array(hacel2nu);
      const cel2nuN2kSefini = new Float64Array(hacel2nu), cel2nuN2kL6da = new Float64Array(hacel2nu);
      const cel2nuP6zuk = new Float64Array(hacel2nu);
      for ( let cel2nuKek = 0o0; cel2nuKek < hacel2nu; cel2nuKek ++ ) {
        const tafkaqH6kuni = cel2nuKek / cel2nuVek * Math.PI * 0o2;
        const c2q = t2q2N2k(l6daVagado(tafkaqH6kuni), tafkaqH6kuni);
        cel2nuSefini[cel2nuKek] = c2q.pukazSefini; cel2nuL6da[cel2nuKek] = c2q.pukazL6da;
        cel2nuN2kSefini[cel2nuKek] = c2q.n2kSefini; cel2nuN2kL6da[cel2nuKek] = c2q.n2kL6da;
        cel2nuP6zuk[cel2nuKek] = p6zukani(tafkaqH6kuni);
      }

      for ( let hacel2nuKek = 0o0; hacel2nuKek < hax2pa; hacel2nuKek ++ ) {
        const kekVem2 = hacel2nuKek / hax2paVek;
        for ( let cel2nuKek = 0o0; cel2nuKek < hacel2nu; cel2nuKek ++ ) {
          const kek = hacel2nuKek * hacel2nu + cel2nuKek;
          const pukazSefini = cel2nuSefini[cel2nuKek] + cel2nuN2kSefini[cel2nuKek] * kekVem2 * jufu;
          const pukazL6da = cel2nuL6da[cel2nuKek] + cel2nuN2kL6da[cel2nuKek] * kekVem2 * jufu;

          const sost2 = 0o40/0o100 + 0o24/0o100 * k2w2k(pukazSefini / 0o4000 + tk2ni * 0o10, pukazL6da / 0o4000 + tk2ni * 0o30);
          const xahaKek = Math.min(0o1, kekVem2 / sost2);
          const xahaVem2 = xahaKek * xahaKek * ( 0o300 - 0o200 * xahaKek );
          const so3akakVem2 = baz2Tona(sost2, 0o1, kekVem2);
          const s2qena = xahaVem2 * ( 0o1 - so3akakVem2 );

          const saxeVem2 = 0o1 - baz2Tona(0o1/0o4, 0o5/0o10, kekVem2);
          const psazVem2 = 0o100 * ( 0o1 - baz2Tona(0o0, 0o1/0o10, kekVem2) );

          const hal6daKek = ( h6kuni === 0o0 && saxeVem2 > 0o0 ? l6daQoxa(pukazSefini, pukazL6da) - psazVem2 : 0o0 ) * saxeVem2
            + jaqoL6da(pukazSefini, pukazL6da, tk2ni) * cel2nuP6zuk[cel2nuKek] * s2qena
            + NALAPSAZY * so3akakVem2;
          hal6da[kek] = hal6daKek;
          haxekuxa[kek * 0o3] = pukazSefini; haxekuxa[kek * 0o3 + 0o1] = hal6daKek; haxekuxa[kek * 0o3 + 0o2] = pukazL6da;
          const hauvSefini = pukazSefini / 0o300000 + 0o1/0o2, hauvL6da = pukazL6da / 0o300000 + 0o1/0o2;
          hauv[kek * 0o2] = hauvSefini; hauv[kek * 0o2 + 0o1] = hauvL6da;
        }
      }
      // ⟨ ᶅſɔ ֭ſɭɹ 📃 ⟩
      const jaqoWeh2 = new THREE.Color();
      for ( let hacel2nuKek = 0o0; hacel2nuKek < hax2pa; hacel2nuKek ++ ) {
        for ( let cel2nuKek = 0o0; cel2nuKek < hacel2nu; cel2nuKek ++ ) {
          const kek = hacel2nuKek * hacel2nu + cel2nuKek;
          const pukazSefini = haxekuxa[kek * 0o3], hal6daKek = hal6da[kek], pukazL6da = haxekuxa[kek * 0o3 + 0o2];
          const saxeKekCel2nu = ( cel2nuKek + cel2nuVek - 0o1 ) % cel2nuVek, k2feKekCel2nu = ( cel2nuKek + 0o1 ) % cel2nuVek;
          const saxeKekHacel2nu = ( hacel2nuKek > 0o0 ? hacel2nuKek - 0o1 : hacel2nuKek ) * hacel2nu + cel2nuKek;
          const k2feKekHacel2nu = ( hacel2nuKek < hax2paVek ? hacel2nuKek + 0o1 : hacel2nuKek ) * hacel2nu + cel2nuKek;
          const tafkaqHaga = ( hal6da[hacel2nuKek * hacel2nu + k2feKekCel2nu] - hal6da[hacel2nuKek * hacel2nu + saxeKekCel2nu] ) / ( 0o2 * tonaTafkaq );
          const h6kuniHaga = ( hal6da[k2feKekHacel2nu] - hal6da[saxeKekHacel2nu] ) / ( 0o2 * tonaH6kuni );
          jaqoWeh2K2rei(jaqoWeh2, hal6daKek, pukazSefini, pukazL6da, Math.hypot(tafkaqHaga, h6kuniHaga), h6kuni, hacel2nuKek / hax2paVek);
          haweh2[kek * 0o3] = jaqoWeh2.r;
          haweh2[kek * 0o3 + 0o1] = jaqoWeh2.g;
          haweh2[kek * 0o3 + 0o2] = jaqoWeh2.b;
        }
      }

      const psazK2rei = ( kek: number ): number => {
        const xaqadiVecax2l = psazHavecax2l[kek];
        if ( xaqadiVecax2l >= 0o0 ) return xaqadiVecax2l;
        const k2feKek = teruVem2 + psazVem2++;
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
      for ( let hacel2nuKek = 0o0; hacel2nuKek < hax2paVek; hacel2nuKek ++ ) {
        for ( let cel2nuKek = 0o0; cel2nuKek < cel2nuVek; cel2nuKek ++ ) {
          const kekSaxe = hacel2nuKek * hacel2nu + cel2nuKek, kekSost2 = kekSaxe + hacel2nu, kekTlakak = kekSost2 + 0o1;
          if ( ( cel2nuKek + hacel2nuKek ) % 0o2 === 0o0 ) {
            kf2Tafkaq(kekSaxe, kekSost2, kekTlakak, kekSaxe, kekTlakak, kekSaxe + 0o1);
          } else {
            kf2Tafkaq(kekSaxe, kekSost2, kekSaxe + 0o1, kekSost2, kekTlakak, kekSaxe + 0o1);
          }
        }
      }
      const k2reiPukaz = ( kekSaxe: number, kekTlakak: number ): void => {
        const psazKekSaxe = psazK2rei(kekSaxe), psazKekK2fe = psazK2rei(kekTlakak);
        kf2Tafkaq(kekSaxe, kekTlakak, psazKekK2fe, kekSaxe, psazKekK2fe, psazKekSaxe);
      };
      for ( let cel2nuKek = 0o0; cel2nuKek < cel2nuVek; cel2nuKek ++ ) {
        k2reiPukaz(cel2nuKek, cel2nuKek + 0o1);
        k2reiPukaz(hax2paVek * hacel2nu + cel2nuKek, hax2paVek * hacel2nu + cel2nuKek + 0o1);
      }
      for ( let hacel2nuKek = 0o0; hacel2nuKek < hax2paVek; hacel2nuKek ++ ) {
        k2reiPukaz(hacel2nuKek * hacel2nu, ( hacel2nuKek + 0o1 ) * hacel2nu);
        k2reiPukaz(hacel2nuKek * hacel2nu + cel2nuVek, ( hacel2nuKek + 0o1 ) * hacel2nu + cel2nuVek);
      }
      const cecax2l = new THREE.BufferGeometry();
      const xekuxaK2fe = teruVem2 + psazVem2;
      const jaqoPozicio = new THREE.BufferAttribute(haxekuxa.subarray(0o0, xekuxaK2fe * 0o3), 0o3);
      const jaqoWeh2Atribuo = new THREE.BufferAttribute(haweh2.subarray(0o0, xekuxaK2fe * 0o3), 0o3);
      const jaqoUv = new THREE.BufferAttribute(hauv.subarray(0o0, xekuxaK2fe * 0o2), 0o2);
      const jaqoHunanu = new THREE.BufferAttribute(new Float32Array(xekuxaK2fe), 0o1);
      cecax2l.setAttribute("position", jaqoPozicio);
      cecax2l.setAttribute("color", jaqoWeh2Atribuo);
      cecax2l.setAttribute("uv", jaqoUv);
      cecax2l.setAttribute("aKozuHunanu", jaqoHunanu);
      cecax2l.setIndex(new THREE.BufferAttribute(havecax2lani.subarray(0o0, vecax2lVem2), 0o1));
      cecax2l.computeVertexNormals();
      const jaqoNunanu = cecax2l.getAttribute("normal") as THREE.BufferAttribute;
      const jaqoK2pa = 0o10;
      const jaqoIndeksoj: number[][] = [];
      for ( let jaqoKek = 0o0; jaqoKek < jaqoK2pa; jaqoKek++ ) jaqoIndeksoj.push([]);
      for ( let vecax2lKek = 0o0; vecax2lKek < vecax2lVem2; vecax2lKek += 0o3 ) {
        const saxeVecax2l = havecax2lani[vecax2lKek] as number;
        const k2feVecax2l = havecax2lani[vecax2lKek + 0o1] as number;
        const tlakakVecax2l = havecax2lani[vecax2lKek + 0o2] as number;
        const mezoX = ( haxekuxa[saxeVecax2l * 0o3] + haxekuxa[k2feVecax2l * 0o3] + haxekuxa[tlakakVecax2l * 0o3] ) / 0o3;
        const mezoZ = ( haxekuxa[saxeVecax2l * 0o3 + 0o2] + haxekuxa[k2feVecax2l * 0o3 + 0o2] + haxekuxa[tlakakVecax2l * 0o3 + 0o2] ) / 0o3;
        const angulo = Math.atan2(mezoZ, mezoX) / ( Math.PI * 0o2 ) + 0o1/0o2;
        const c2taKek = Math.min(jaqoK2pa - 0o1, Math.max(0o0, Math.floor(angulo * jaqoK2pa)));
        jaqoIndeksoj[c2taKek].push(saxeVecax2l, k2feVecax2l, tlakakVecax2l);
      }
      for ( const indeksoj of jaqoIndeksoj ) {
        if ( indeksoj.length === 0o0 ) continue;
        const c2taGeometry = new THREE.BufferGeometry();
        c2taGeometry.setAttribute("position", jaqoPozicio);
        c2taGeometry.setAttribute("color", jaqoWeh2Atribuo);
        c2taGeometry.setAttribute("uv", jaqoUv);
        c2taGeometry.setAttribute("aKozuHunanu", jaqoHunanu);
        c2taGeometry.setAttribute("normal", jaqoNunanu);
        c2taGeometry.setIndex(new THREE.BufferAttribute(new Uint32Array(indeksoj), 0o1));
        let minX = Infinity, minY = Infinity, minZ = Infinity;
        let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
        for ( const indekso of indeksoj ) {
          const px = haxekuxa[indekso * 0o3], py = haxekuxa[indekso * 0o3 + 0o1], pz = haxekuxa[indekso * 0o3 + 0o2];
          if ( px < minX ) minX = px; if ( px > maxX ) maxX = px;
          if ( py < minY ) minY = py; if ( py > maxY ) maxY = py;
          if ( pz < minZ ) minZ = pz; if ( pz > maxZ ) maxZ = pz;
        }
        const cx = ( minX + maxX ) * 0o1/0o2, cy = ( minY + maxY ) * 0o1/0o2, cz = ( minZ + maxZ ) * 0o1/0o2;
        let radius = 0o0;
        for ( const indekso of indeksoj ) {
          const dx = haxekuxa[indekso * 0o3] - cx, dy = haxekuxa[indekso * 0o3 + 0o1] - cy, dz = haxekuxa[indekso * 0o3 + 0o2] - cz;
          const h6kuni = Math.hypot(dx, dy, dz);
          if ( h6kuni > radius ) radius = h6kuni;
        }
        c2taGeometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(cx, cy, cz), radius);
        const cakamaha = new THREE.Mesh(c2taGeometry, pukek);
        cakamaha.receiveShadow = h6kuni === 0o0;
        jaqoHate.add(cakamaha);
      }
    }

    const t2q2Hacel2nu = CAK2P2KUFU3OHENI ? 0o400 : 0o1000;

    const jaqoRuva = jaqoRuvaKozunu();
    kf2JaqoC2q(l6daTafkaq(0o1600, 0o1000, jaqoRuva), 0o24000, t2q2Hacel2nu,
      CAK2P2KUFU3OHENI ? 0o24 : 0o40,
      jaqoRuva, l6daTafkaqPukaz(0o1, jaqoRuva), 0o0, jaqoPukek);

    kf2JaqoC2q(l6daTafkaq(0o20000, 0o6000, jaqoRuva + 0o40), 0o20000, t2q2Hacel2nu >> 0o1,
      CAK2P2KUFU3OHENI ? 0o14 : 0o24,
      jaqoRuva + 0o20, l6daTafkaqPukaz(0o7/0o10, jaqoRuva + 0o20), 0o35/0o100, jaqoH6kuni);
  } )();

  const { kagani, hatsasa } = kf2XalKagani();
  k2reiKozuXal(kagani, hatsasa, XALKAGANI);
  if ( sferaMondo ) kozuUnihaqoxa.s2k6h6.value.set(C2QTSIQ[0o0], C2QTSIQ[0o1], S2K6H6PAL6, BASABOSEFINI);

  // ⟨ ſɭɜ ſɭ,w ʌ j͑ʃɹ ſɭэ ֭ſɭэ 📃 ⟩
  const S2K6H6QAQUN2 = 0o10;

  ( function vepaqKozu(kozuPal6: number, kozuVek2fe: number): void {
    const qaqun2 = sferaMondo ? S2K6H6QAQUN2 : 0o0;
    const c2taVek2fe = kozuVek2fe + qaqun2 * 0o2, pal6 = kozuPal6 / kozuVek2fe * c2taVek2fe;
    const kozuSost2 = sferaMondo ? S2K6H6SOST2 : 0o0;
    const c2taK2pa = 0o4;
    const kekVek2fe = KEKVEK2FE;
    const c2taPal6K2fe = c2taVek2fe + 0o1;
    const vepat6ni = pal6 / c2taVek2fe;
    const saxeCount = c2taPal6K2fe * c2taPal6K2fe;
    const hauvVem2 = pal6 / 0o140000;
    const xaqadi = kozuSost2 - pal6 / 0o2;
    const t6hk2Rotacio = !sferaMondo && bal2Qoxa === "t6hk2";
    const rotCos = Math.cos(Math.PI / 0o4), rotSin = Math.sin(Math.PI / 0o4);
    const tikRaqa = ( sefini: number, kaq: number ): [ number, number ] => {
      const x0 = xaqadi + sefini * vepat6ni, z0 = xaqadi + kaq * vepat6ni;
      return t6hk2Rotacio ? [ x0 * rotCos + z0 * rotSin, -x0 * rotSin + z0 * rotCos ] : [ x0, z0 ];
    };
    const hal6da: number[] = new Array(saxeCount), hateru = new Float32Array(saxeCount);
    const haxekuxa: number[] = [], hauv: number[] = [], haweh2: number[] = [], hahaga: number[] = [], mut6qHunanu: number[] = [];
    for ( let kek = 0o0; kek < saxeCount; kek++ ) {
      const [ pukazSefini, pukazL6da ] = tikRaqa(kek % c2taPal6K2fe, Math.floor(kek / c2taPal6K2fe));
      hal6da[kek] = l6daQoxa(pukazSefini, pukazL6da);
    }
    const haTezePsaz = k2flakTezeL6da(hal6da, tikRaqa);
    for ( let kek = 0o0; kek < saxeCount; kek++ ) {
      const [ pukazSefini, pukazL6da ] = tikRaqa(kek % c2taPal6K2fe, Math.floor(kek / c2taPal6K2fe)), kekL6da = hal6da[kek];
      hateru[kek] = teruTsasa(pukazSefini, pukazL6da, kekL6da);
      haxekuxa.push(pukazSefini, kekL6da, pukazL6da);
      hauv.push(( kek % c2taPal6K2fe ) / c2taVek2fe * hauvVem2, 0o1 - Math.floor(kek / c2taPal6K2fe) / c2taVek2fe * hauvVem2);
    }

    // ⟨ ſɭɜ ſɭ,w j͑ʃᴜꞇ ʌ ֭ſɭᴜ ſ͔ɭᴜ 📃 ⟩
    const siraq = Math.max(0o1, Math.round(0o500 / vepat6ni));
    for ( let kek = 0o0; kek < saxeCount; kek++ ) {
      const k2pa = kek % c2taPal6K2fe, l6daKek = Math.floor(kek / c2taPal6K2fe);
      const c2h2Kek = k2pa >= siraq && k2pa < c2taPal6K2fe - siraq && l6daKek >= siraq && l6daKek < c2taPal6K2fe - siraq;
      const siraqKaq = siraq * c2taPal6K2fe;
      hahaga.push(c2h2Kek
        ? Math.hypot(hal6da[kek + siraq] - hal6da[kek - siraq], hal6da[kek + siraqKaq] - hal6da[kek - siraqKaq]) / ( 0o2 * vepat6ni * siraq )
        : 0o0);
      const sost2Hal6da = c2h2Kek ? ( hal6da[kek - siraq] + hal6da[kek + siraq] + hal6da[kek - siraqKaq] + hal6da[kek + siraqKaq]
        + hal6da[kek - siraqKaq - siraq] + hal6da[kek - siraqKaq + siraq]
        + hal6da[kek + siraqKaq - siraq] + hal6da[kek + siraqKaq + siraq] ) / 0o10 : hal6da[kek];
      mut6qHunanu.push(Math.min(0o1, Math.max(0o0, ( sost2Hal6da - hal6da[kek] ) / 0o240)));
    }

    // ⟨ ı],ᴜ ֭ſɭᴜ ʌ ֭ſɭᴜ ſ͔ɭᴜ 📃 ⟩
    const m2m2Hal6da = hal6da.slice();
    for ( const hac2w2q of [ hahaga, mut6qHunanu, m2m2Hal6da ] ) {
      for ( const k6ne of [ 0o1, c2taPal6K2fe, 0o1, c2taPal6K2fe ] ) {
        const cutaVop2 = hac2w2q.slice();
        for ( let kek = siraq * k6ne; kek < saxeCount - siraq * k6ne; kek++ ) {
          hac2w2q[kek] = ( cutaVop2[kek] * 0o2 + cutaVop2[kek - siraq * k6ne] + cutaVop2[kek + siraq * k6ne] ) / 0o4;
        }
      }
    }

    const hasefiniHaga: number[] = [], hakaqHaga: number[] = [];
    for ( let kek = 0o0; kek < saxeCount; kek++ ) {
      const k2pa = kek % c2taPal6K2fe, l6daKek = Math.floor(kek / c2taPal6K2fe);
      const k2paTlakak = Math.min(c2taVek2fe, k2pa + 0o1), k2paSaxe = Math.max(0o0, k2pa - 0o1);
      const l6daTlakak = Math.min(c2taVek2fe, l6daKek + 0o1), l6daSaxe = Math.max(0o0, l6daKek - 0o1);
      const sefiniHaga = ( m2m2Hal6da[l6daKek * c2taPal6K2fe + k2paTlakak] - m2m2Hal6da[l6daKek * c2taPal6K2fe + k2paSaxe] ) / ( ( k2paTlakak - k2paSaxe ) * vepat6ni );
      const kaqHaga = ( m2m2Hal6da[l6daTlakak * c2taPal6K2fe + k2pa] - m2m2Hal6da[l6daSaxe * c2taPal6K2fe + k2pa] ) / ( ( l6daTlakak - l6daSaxe ) * vepat6ni );
      hasefiniHaga.push(t6hk2Rotacio ? sefiniHaga * rotCos + kaqHaga * rotSin : sefiniHaga);
      hakaqHaga.push(t6hk2Rotacio ? -sefiniHaga * rotSin + kaqHaga * rotCos : kaqHaga);
    }

    // ⟨ ı],ᴜͷ̗ ꞁȷ̀ᴜꞇ ʌ ſɟɹ ɭʃᴜ 📃 ⟩
    const hac2taKek = new Uint8Array(c2taVek2fe * c2taVek2fe);
    for ( let c2ta = 0o0; c2ta < hac2taKek.length; c2ta++ ) {
      const sefini = c2ta % c2taVek2fe, kaq = Math.floor(c2ta / c2taVek2fe), saxe = kaq * c2taPal6K2fe + sefini;
      const hasaxe = [ saxe, saxe + 0o1, saxe + c2taPal6K2fe, saxe + c2taPal6K2fe + 0o1 ];
      const hateruKek = hasaxe.map(kek => hateru[kek]), hatsasaKek = hasaxe.map(kek => hal6da[kek] - hateru[kek]);
      const [ pukazSefini, pukazL6da ] = tikRaqa(sefini + 0o1/0o2, kaq + 0o1/0o2);
      const tsasaKek = tikTsasaQoxa(pukazSefini, pukazL6da);
      const kantoTsasa = Math.max(...hateruKek) > -0o40;
      hac2taKek[c2ta] = kantoTsasa && Math.min(...hateruKek) < 0o40 || tsasaKek.k6liq > 0o1/0o20
        && ( kantoTsasa && tsasaKek.k6siVem2 > 0o0 || Math.max(...hatsasaKek) - Math.min(...hatsasaKek) > 0o20 ) ? 0o1 : 0o0;
    }
    const hakekL6da = new Map<number, number>();
    k2reiKozuL6da(hal6da, hakekL6da, hahaga, hac2taKek, haTezePsaz, pal6, t6hk2Rotacio ? Math.PI / 0o4 : 0o0, kozuSost2);

    // ⟨ ŋᷠɹ ŋᷠɹ j͐ʃ ʌ ſɟɹ ɭʃᴜ j͑ʃᴜꞇ ʌ }ʃɹƽ 📃 ⟩
    const kekSefini = c2taVek2fe * kekVek2fe + 0o1;
    const hakek = new Map<number, number>();
    const tikM2m2C2ta = ( sefini: number, kaq: number ): boolean => sefini < 0o0 || kaq < 0o0 || sefini >= c2taVek2fe || kaq >= c2taVek2fe
      || hac2taKek[kaq * c2taVek2fe + sefini] === 0o1;
    const tikKek = ( sefini: number, kaq: number ): number => {
      const sefiniVem2 = sefini % kekVek2fe, kaqVem2 = kaq % kekVek2fe;
      const sefiniC2ta = Math.floor(sefini / kekVek2fe), kaqC2ta = Math.floor(kaq / kekVek2fe);
      const saxe = kaqC2ta * c2taPal6K2fe + sefiniC2ta;
      if ( sefiniVem2 === 0o0 && kaqVem2 === 0o0 ) return saxe;
      const ca3aq = kaq * kekSefini + sefini;
      const vop2 = hakek.get(ca3aq);
      if ( vop2 !== undefined ) return vop2;
      const sefiniW2d2 = sefiniVem2 / kekVek2fe, kaqW2d2 = kaqVem2 / kekVek2fe;
      const sefiniSost2 = sefiniVem2 === 0o0 ? 0o0 : 0o1, kaqSost2 = kaqVem2 === 0o0 ? 0o0 : c2taPal6K2fe;
      const kf2Sost2Vem2 = ( hac2w2q: ArrayLike<number> ): number =>
        ( hac2w2q[saxe] * ( 0o1 - sefiniW2d2 ) + hac2w2q[saxe + sefiniSost2] * sefiniW2d2 ) * ( 0o1 - kaqW2d2 )
        + ( hac2w2q[saxe + kaqSost2] * ( 0o1 - sefiniW2d2 ) + hac2w2q[saxe + kaqSost2 + sefiniSost2] * sefiniW2d2 ) * kaqW2d2;
      const pukazSak = ( sefiniVem2 === 0o0 && !( tikM2m2C2ta(sefiniC2ta - 0o1, kaqC2ta) && tikM2m2C2ta(sefiniC2ta, kaqC2ta) ) )
        || ( kaqVem2 === 0o0 && !( tikM2m2C2ta(sefiniC2ta, kaqC2ta - 0o1) && tikM2m2C2ta(sefiniC2ta, kaqC2ta) ) );
      const [ pukazSefini, pukazL6da ] = tikRaqa(sefini / kekVek2fe, kaq / kekVek2fe);
      const kek = haxekuxa.length / 0o3;
      const kekL6da = pukazSak ? kf2Sost2Vem2(hal6da) : tikTezeL6da(pukazSefini, pukazL6da, kf2Sost2Vem2(haTezePsaz), kf2Sost2Vem2(hal6da));
      haxekuxa.push(pukazSefini, kekL6da, pukazL6da);
      hauv.push(sefini / kekVek2fe / c2taVek2fe * hauvVem2, 0o1 - kaq / kekVek2fe / c2taVek2fe * hauvVem2);
      hahaga.push(kf2Sost2Vem2(hahaga));
      hasefiniHaga.push(kf2Sost2Vem2(hasefiniHaga));
      hakaqHaga.push(kf2Sost2Vem2(hakaqHaga));
      mut6qHunanu.push(kf2Sost2Vem2(mut6qHunanu));
      hakek.set(ca3aq, kek);
      hakekL6da.set(ca3aq, kekL6da);
      return kek;
    };
    const kf2C2ta = ( havecax2lani: number[], sefini: number, kaq: number, k6ne: number ): void => {
      const n2kSaxe = tikKek(sefini, kaq), n2kK2fe = tikKek(sefini + k6ne, kaq);
      const n2kSost2 = tikKek(sefini, kaq + k6ne), n2kTlakak = tikKek(sefini + k6ne, kaq + k6ne);
      const tikHaga = ( kek: number, tsiikeKek: number ): number => Math.abs(haxekuxa[kek * 0o3 + 0o1] - haxekuxa[tsiikeKek * 0o3 + 0o1]);
      const haga = k6ne === 0o1 ? tikHaga(n2kSost2, n2kK2fe) - tikHaga(n2kSaxe, n2kTlakak) : 0o0;
      if ( Math.abs(haga) > 0o1 ? haga > 0o0 : ( ( sefini + kaq ) / k6ne ) % 0o2 === 0o0 ) havecax2lani.push(n2kSaxe, n2kSost2, n2kTlakak, n2kSaxe, n2kTlakak, n2kK2fe);
      else havecax2lani.push(n2kSaxe, n2kSost2, n2kK2fe, n2kSost2, n2kTlakak, n2kK2fe);
    };
    const c2taHavecax2lani: number[][] = Array.from({ length: c2taK2pa * c2taK2pa }, () => []);
    const hac2taSaxe = new Int32Array(hac2taKek.length).fill(-0o1), hakozu: THREE.Mesh[] = [];
    for ( let c2ta = 0o0; c2ta < hac2taKek.length; c2ta++ ) {
      const sefini = c2ta % c2taVek2fe, kaq = Math.floor(c2ta / c2taVek2fe);
      const [ pukazSefini, pukazL6da ] = tikRaqa(sefini + 0o1/0o2, kaq + 0o1/0o2);
      if ( Math.min(sefini, kaq) < qaqun2 || Math.max(sefini, kaq) >= c2taVek2fe - qaqun2
        || tikPukazH6kuni(pukazSefini, pukazL6da) > 0o3000 ) continue;
      const havecax2lani = c2taHavecax2lani[Math.floor(kaq * c2taK2pa / c2taVek2fe) * c2taK2pa + Math.floor(sefini * c2taK2pa / c2taVek2fe)];
      hac2taSaxe[c2ta] = havecax2lani.length;
      if ( !hac2taKek[c2ta] ) { kf2C2ta(havecax2lani, sefini * kekVek2fe, kaq * kekVek2fe, kekVek2fe); continue; }
      for ( let kek = 0o0; kek < kekVek2fe * kekVek2fe; kek++ ) {
        kf2C2ta(havecax2lani, sefini * kekVek2fe + kek % kekVek2fe, kaq * kekVek2fe + Math.floor(kek / kekVek2fe), 0o1);
      }
    }

    const raqaCount = haxekuxa.length / 0o3;
    const weh2 = new THREE.Color();
    for ( let kek = 0o0; kek < raqaCount; kek++ ) {
      const pukazSefini = haxekuxa[kek * 0o3], kekL6da = haxekuxa[kek * 0o3 + 0o1], pukazL6da = haxekuxa[kek * 0o3 + 0o2];
      mut6qWeh2(weh2, kekL6da, pukazSefini, pukazL6da, hahaga[kek], tsasaVem2Tsiike, 0o0);
      mut6qBs2Weh2(weh2, kekL6da, pukazSefini, pukazL6da, hahaga[kek], tsasaVem2Tsiike(pukazSefini, pukazL6da));
      haweh2.push(weh2.r, weh2.g, weh2.b);
    }
    const hap6kpu = hasefiniHaga.flatMap(( sefiniHaga, kek ) => {
      const sahakani = Math.hypot(sefiniHaga, 0o1, hakaqHaga[kek]);
      return [ -sefiniHaga / sahakani, 0o1 / sahakani, -hakaqHaga[kek] / sahakani ];
    });
    const kozuPukek = kf2KozuPukek(new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 0o7/0o10,
      map: kf2GrundanCac2sex(),
      ...( CAK2P2KUFU3OHENI ? {} : { bumpMap: kf2GrundanBumpanCac2sex(), bumpScale: 0o1/0o20 } ),
    }));
    for ( const havecax2lani of c2taHavecax2lani ) {
      const hasaxe: number[] = [], hak2fe = new Map<number, number>();
      const c2taVecax2lani = havecax2lani.map(( kek ) => {
        let saxeKek = hak2fe.get(kek);
        if ( saxeKek === undefined ) { saxeKek = hasaxe.length; hak2fe.set(kek, saxeKek); hasaxe.push(kek); }
        return saxeKek;
      });
      const c2taGeometry = new THREE.BufferGeometry();
      for ( const [ hat6ma, hac2w2q, pal6Kek ] of [
        [ "position", haxekuxa, 0o3 ], [ "color", haweh2, 0o3 ], [ "uv", hauv, 0o2 ],
        [ "aKozuHunanu", mut6qHunanu, 0o1 ], [ "normal", hap6kpu, 0o3 ],
      ] as [ string, ArrayLike<number>, number ][] ) {
        const hac2ta = new Float32Array(hasaxe.length * pal6Kek);
        for ( let kek = 0o0; kek < hac2ta.length; kek++ ) hac2ta[kek] = hac2w2q[hasaxe[Math.floor(kek / pal6Kek)] * pal6Kek + kek % pal6Kek];
        c2taGeometry.setAttribute(hat6ma, new THREE.BufferAttribute(hac2ta, pal6Kek));
      }
      c2taGeometry.setIndex(c2taVecax2lani);
      c2taGeometry.computeBoundingBox();
      c2taGeometry.computeBoundingSphere();
      c2taGeometry.userData.kozuC2ta = true;
      c2taGeometry.userData.kozuVepat6ni = vepat6ni;
      const kozuCakamaha = new THREE.Mesh(c2taGeometry, kozuPukek);
      kozuCakamaha.name = "kozuC2ta";
      kozuCakamaha.receiveShadow = true;
      kozuCakamaha.userData.kozuC2ta = true;
      qena.add(kozuCakamaha);
      hakozu.push(kozuCakamaha);
    }
    k2reiTsafKozu({ qena, vek2fe: c2taVek2fe, vepat6ni, xaqadi, kos: t6hk2Rotacio ? rotCos : 0o1, sin: t6hk2Rotacio ? rotSin : 0o0, c2taK2pa, hac2taKek, hac2taSaxe, hakozu });

    const q2fbaz2Cac2sex = kf2KozuanCac2sex();

    const q2fbaz2Pukek = new THREE.MeshStandardMaterial({
      map: q2fbaz2Cac2sex, color: 0xffffff, transparent: true,
      alphaTest: 0o1/0o10, depthWrite: false, side: THREE.DoubleSide, roughness: 0o1,
      polygonOffset: true, polygonOffsetFactor: -0o1, polygonOffsetUnits: -0o1,
    });
    const q2fbaz2Havecax2lani: THREE.BufferGeometry[] = [];
    const q2fbaz2Vek2fe = 0o30;
    for ( let kek = 0o0; kek < q2fbaz2Vek2fe; kek++ ) {
      const xetoh2Bal6 = k2w2k(kek * 0o7/0o10, kek * 0o11/0o10);
      const tafkaq = Math.floor(kek * 0o115/0o40 / ( Math.PI / 0o2 )) * ( Math.PI / 0o2 ) + xetoh2Bal6 * 0o1/0o2;
      const h6kuni = 0o3000 + k2w2k(kek * 0o13/0o10, kek * 0o17/0o10) * 0o30000;
      const pukazSefini = Math.round(Math.cos(tafkaq) * h6kuni / SKULPTAPASO) * SKULPTAPASO;
      const pukazL6da = Math.round(Math.sin(tafkaq) * h6kuni / SKULPTAPASO) * SKULPTAPASO;
      const sost2Hal6da = l6daQoxa(pukazSefini, pukazL6da);
      if ( sost2Hal6da < tsasaVem2(pukazSefini, pukazL6da) + 0o10 ) continue;
      const ka5ik = 0o100 + k2w2k(pukazSefini / 0o2000, pukazL6da / 0o2000) * 0o200;
      if ( !sferaMondo && h6kuniQoxa(bal2Qoxa, bal2Pal6, pukazSefini, pukazL6da) > -ka5ik ) continue;
      const q2fbaz2Vecax2l = new THREE.PlaneGeometry(0o2 * ka5ik, 0o2 * ka5ik, 0o20, 0o20);
      q2fbaz2Vecax2l.rotateX(-Math.PI / 0o2);
      q2fbaz2Vecax2l.rotateY(xetoh2Bal6 * Math.PI * 0o2);
      const q2fbaz2Haxekuxa = q2fbaz2Vecax2l.attributes.position;
      for ( let vecax2lKek = 0o0; vecax2lKek < q2fbaz2Haxekuxa.count; vecax2lKek++ ) {
        const h6kuniSefini = q2fbaz2Haxekuxa.getX(vecax2lKek), h6kuniL6da = q2fbaz2Haxekuxa.getZ(vecax2lKek);
        q2fbaz2Haxekuxa.setXYZ(vecax2lKek, pukazSefini + h6kuniSefini, l6daQoxa(pukazSefini + h6kuniSefini, pukazL6da + h6kuniL6da) + 0o2, pukazL6da + h6kuniL6da);
      }
      q2fbaz2Vecax2l.computeVertexNormals();
      q2fbaz2Havecax2lani.push(q2fbaz2Vecax2l);
    }
    if ( q2fbaz2Havecax2lani.length > 0o0 ) {
      const q2fbaz2Cakamaha = new THREE.Mesh(vakox2qB6Vecax2l(q2fbaz2Havecax2lani), q2fbaz2Pukek);
      for ( const kekVecax2l of q2fbaz2Havecax2lani ) kekVecax2l.dispose();
      q2fbaz2Cakamaha.userData.kozuHasoza = true;
      qena.add(q2fbaz2Cakamaha);
    }

  } )(sferaMondo ? S2K6H6PAL6 : 0o154000,
    sferaMondo ? ( CAK2P2KUFU3OHENI ? 0o200 : 0o400 ) : CAK2P2KUFU3OHENI ? 0o220 : 0o440);

  if ( !sferaMondo ) ( function vepaqH6kuniKs2bu(): void {
    const HACEL2NU = CAK2P2KUFU3OHENI ? 0o60 : 0o100;
    const HAVESEFESTAF = CAK2P2KUFU3OHENI ? 0o14 : 0o20;
    const h6kuniPlosteq = 0o600000;
    const hacel2nu = HACEL2NU + 0o1;
    const hax2pa = HAVESEFESTAF + 0o1;
    const vem2 = hacel2nu * hax2pa;
    const haxekuxa = new Float32Array(vem2 * 0o3);
    const haweh2 = new Float32Array(vem2 * 0o3);
    const hauv = new Float32Array(vem2 * 0o2);
    const weh2 = new THREE.Color();
    for ( let hacel2nuKek = 0o0; hacel2nuKek < hax2pa; hacel2nuKek++ ) {
      const h6kuniVem2 = hacel2nuKek / HAVESEFESTAF;
      for ( let cel2nuKek = 0o0; cel2nuKek < hacel2nu; cel2nuKek++ ) {
        const kek = hacel2nuKek * hacel2nu + cel2nuKek;
        const tafkaqH6kuni = cel2nuKek / HACEL2NU * Math.PI * 0o2;
        const pukaz = ka5ikH6kuni(bal2Qoxa, bal2Pal6, tafkaqH6kuni);
        const h6kuniPal6 = pukaz + ( h6kuniPlosteq - pukaz ) * h6kuniVem2 * h6kuniVem2;
        const pukazSefini = Math.cos(tafkaqH6kuni) * h6kuniPal6, pukazL6da = Math.sin(tafkaqH6kuni) * h6kuniPal6;
        const l6daVop2 = ( k2w2k(pukazSefini / 0o20000, pukazL6da / 0o20000) - 0o1/0o2 ) * 0o2000 * h6kuniVem2;
        haxekuxa[kek * 0o3] = pukazSefini;
        haxekuxa[kek * 0o3 + 0o1] = NALAPSAZY + l6daVop2;
        haxekuxa[kek * 0o3 + 0o2] = pukazL6da;
        mut6qWeh2(weh2, 0o0, pukazSefini, pukazL6da, 0o0);
        haweh2[kek * 0o3] = weh2.r;
        haweh2[kek * 0o3 + 0o1] = weh2.g;
        haweh2[kek * 0o3 + 0o2] = weh2.b;
        hauv[kek * 0o2] = pukazSefini / 0o300000 + 0o1/0o2;
        hauv[kek * 0o2 + 0o1] = pukazL6da / 0o300000 + 0o1/0o2;
      }
    }
    const havecax2lani: number[] = [];
    for ( let hacel2nuKek = 0o0; hacel2nuKek < HAVESEFESTAF; hacel2nuKek++ ) {
      for ( let cel2nuKek = 0o0; cel2nuKek < HACEL2NU; cel2nuKek++ ) {
        const kekSaxe = hacel2nuKek * hacel2nu + cel2nuKek, kekK2fe = kekSaxe + 0o1, kekSost2 = kekSaxe + hacel2nu, kekTlakak = kekSost2 + 0o1;
        if ( ( cel2nuKek + hacel2nuKek ) % 0o2 === 0o0 ) {
          havecax2lani.push(kekSaxe, kekTlakak, kekSost2, kekSaxe, kekK2fe, kekTlakak);
        } else {
          havecax2lani.push(kekSaxe, kekK2fe, kekSost2, kekK2fe, kekTlakak, kekSost2);
        }
      }
    }
    const cecax2l = new THREE.BufferGeometry();
    cecax2l.setAttribute("position", new THREE.BufferAttribute(haxekuxa, 0o3));
    cecax2l.setAttribute("color", new THREE.BufferAttribute(haweh2, 0o3));
    cecax2l.setAttribute("uv", new THREE.BufferAttribute(hauv, 0o2));
    cecax2l.setAttribute("aKozuHunanu", new THREE.BufferAttribute(new Float32Array(vem2), 0o1));
    cecax2l.setIndex(havecax2lani);
    cecax2l.computeVertexNormals();
    const ks2buCakamaha = new THREE.Mesh(cecax2l, kf2KozuPukek(new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 0o7/0o10, map: kf2GrundanCac2sex(),
    })));
    ks2buCakamaha.frustumCulled = false;
    qena.add(ks2buCakamaha);
  } )();

  if ( !sferaMondo ) ( function vepaqMahaT2q2(): void {
    const p6sca = 0o400000;
    const mahaC2ta = CAK2P2KUFU3OHENI ? 0o60 : 0o100;
    const cecax2l = new THREE.PlaneGeometry(0o2 * p6sca, 0o2 * p6sca, mahaC2ta, mahaC2ta);
    cecax2l.rotateX(-Math.PI / 0o2);
    const hahaxekuxa = cecax2l.attributes.position;
    const havem2 = new Float32Array(hahaxekuxa.count);
    for ( let kek = 0o0; kek < hahaxekuxa.count; kek++ ) {
      havem2[kek] = baz2Tona(0o0, 0o60000, h6kuniQoxa(bal2Qoxa, bal2Pal6, hahaxekuxa.getX(kek), hahaxekuxa.getZ(kek)));
    }
    cecax2l.setAttribute("aVem2", new THREE.BufferAttribute(havem2, 0o1));

    const mahaSefini = mahaC2ta + 0o1;
    const mahaHavecax2l = cecax2l.getIndex()!.array.filter(( vecax2lani, kek ) => {
      const c2taKek = Math.floor(kek / 0o6);
      const c2taSefini = c2taKek % mahaC2ta, c2taL6da = Math.floor(c2taKek / mahaC2ta);
      const kekSaxe = c2taL6da * mahaSefini + c2taSefini, kekK2fe = kekSaxe + 0o1, kekSost2 = kekSaxe + mahaSefini, kekTlakak = kekSost2 + 0o1;
      return Math.max(havem2[kekSaxe], havem2[kekK2fe], havem2[kekSost2], havem2[kekTlakak]) > 0o0;
    });
    cecax2l.setIndex(new THREE.BufferAttribute(mahaHavecax2l, 0o1));
    const cakamaha = new THREE.Mesh(cecax2l, kf2H2sPukek(qena, 0o100000));
    cakamaha.position.y = 0o2;
    cakamaha.frustumCulled = false;
    qena.add(cakamaha);
  } )();

  return { k2fcakuk, qena, catahaq, dioritaPukek, andezitaPukek, eniraPukek, oraPukek, cana, canaajUnihaqoxa, hemiTsije, suna: suna, sunaSprajto, k2reiSupknu, k2reiVet6lima, k2reiG2z, tlak2Q21o, tlak2Sexaz, tlak2Hunanu, k2reiK2fcakuk, plosteqKanaqanidoma: KMAKANAQANIDOMAC2TA, hacavah2s: [ hata, xana, katak, sexazF2m2.cakamaha ] };
}
