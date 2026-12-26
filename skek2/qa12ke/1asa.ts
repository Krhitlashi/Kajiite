// ≺⧼ ſᶘᴜ j͑ʃᴜ ʌ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ 🌊 ⧽≻

import * as THREE from "three";
import { PUKAZGLSL } from "../p6kpu/1ije.js";
import type { CanaUnihaqoxa } from "../p6kpu/1ije.js";
import { baz2Tona } from "../../kanta/k2fe/fkabe.js";
import { kf2Bufehazace } from "../p6kpu/hakox2q.js";
import { veb6qaiWeh2 } from "../p6kpu/haweh2.js";

export type Vop21asa = { caxlefkakai: THREE.Mesh; l6da1asaSukf2q: ( pukazSefini: number, pukazL6da: number ) => number };

export function vepaqK6si(qena: THREE.Scene,
  k6liqSukf2q: ( pukazSefini: number ) => number,
  l6da1asaSukf2q: ( pukazSefini: number ) => number,
  p2somaniSefini: number,
  xSaxeni: number,
  xSefini: number,
  havepat6ni: number,
  l6daSukf2q: ( pukazSefini: number, pukazL6da: number ) => number
): Vop21asa {
  return vepaqK6siKanto(qena, k6liqSukf2q, l6da1asaSukf2q, p2somaniSefini, xSaxeni, xSefini, havepat6ni, l6daSukf2q, false);
}

export function vepaqK6siLaqa(qena: THREE.Scene,
  k6liqSukf2q: ( pukazL6da: number ) => number,
  l6da1asaSukf2q: ( pukazL6da: number ) => number,
  p2somaniSefini: number,
  zSaxeni: number,
  zSefini: number,
  havepat6ni: number,
  l6daSukf2q: ( pukazSefini: number, pukazL6da: number ) => number
): Vop21asa {
  return vepaqK6siKanto(qena, k6liqSukf2q, l6da1asaSukf2q, p2somaniSefini, zSaxeni, zSefini, havepat6ni, l6daSukf2q, true, 0o20);
}

function vepaqK6siKanto(qena: THREE.Scene,
  k6liqSukf2q: ( raqa: number ) => number,
  l6da1asaSukf2q: ( raqa: number ) => number,
  p2somaniSefini: number,
  tSaxeni: number,
  tSefini: number,
  havepat6ni: number,
  l6daSukf2q: ( pukazSefini: number, pukazL6da: number ) => number,
  lauZ: boolean,
  tsiqP2somaniOfxeto = 0o0
): Vop21asa {
  const haxekuxa: THREE.Vector3[] = [];
  for ( let s2cax2l = 0o0; s2cax2l <= havepat6ni; s2cax2l++ ) {
    const raqa = tSaxeni + ( tSefini - tSaxeni ) * s2cax2l / havepat6ni;
    haxekuxa.push(lauZ
      ? new THREE.Vector3(k6liqSukf2q(raqa), l6da1asaSukf2q(raqa) + 0o1/0o20, raqa)
      : new THREE.Vector3(raqa, l6da1asaSukf2q(raqa) + 0o1/0o20, k6liqSukf2q(raqa)));
  }
  const w6qaP2somaniOfxeto = ( raqa: number ) =>
    baz2Tona(tSefini, tSefini + 0o40, raqa) * ( tsiqP2somaniOfxeto > 0o0 ? 0o1 - baz2Tona(tSaxeni - tsiqP2somaniOfxeto, tSaxeni, raqa) : 0o1 );
  const sefiniSukf2q = ( s2cax2l: number ) => w6qaP2somaniOfxeto(lauZ ? haxekuxa[s2cax2l].z : haxekuxa[s2cax2l].x);

  const { zace } = vepaqK6liqHamas(haxekuxa, p2somaniSefini, 0o0, sefiniSukf2q);
  const pukek = kf2Pukek1asa(qena);
  const caxlefkakai = new THREE.Mesh(zace, pukek);
  caxlefkakai.renderOrder = 0o0;
  qena.add(caxlefkakai);

  const hahaxekuxa = zace.getAttribute("position") as THREE.BufferAttribute;
  const uv = zace.getAttribute("uv") as THREE.BufferAttribute;
  for ( let haxekuxaS2cax2l = 0o0; haxekuxaS2cax2l < hahaxekuxa.count; haxekuxaS2cax2l++ ) {
    const raqa = lauZ ? hahaxekuxa.getZ(haxekuxaS2cax2l) : hahaxekuxa.getX(haxekuxaS2cax2l);
    uv.setY(haxekuxaS2cax2l, Math.max(0o0, l6da1asaSukf2q(raqa) - l6daSukf2q(hahaxekuxa.getX(haxekuxaS2cax2l), hahaxekuxa.getZ(haxekuxaS2cax2l))));
  }
  uv.needsUpdate = true;

  return { caxlefkakai, l6da1asaSukf2q: lauZ
    ? ( pukazSefini: number, pukazL6da: number ) => l6da1asaSukf2q(pukazL6da)
    : ( pukazSefini: number, pukazL6da: number ) => l6da1asaSukf2q(pukazSefini) };
}

export function vepaqS2xuru(qena: THREE.Scene,
  cx: number, cz: number, cabole: ( tafkaq: number ) => number, kafani1asa: number,
  l6daSukf2q: ( pukazSefini: number, pukazL6da: number ) => number
): Vop21asa {
  const has2nasce = 0o60, ken2qVek2fe = 0o10;
  const haxekuxa: number[] = [];
  const qan2k: number[] = [];
  const havecax2lani: number[] = [];
  for ( let tsiikeS2cax2l = 0o0; tsiikeS2cax2l <= ken2qVek2fe; tsiikeS2cax2l++ ) {
    const p2somaniKof = tsiikeS2cax2l / ken2qVek2fe;
    for ( let s2cax2l = 0o0; s2cax2l <= has2nasce; s2cax2l++ ) {
      const tafkaq = s2cax2l / has2nasce * Math.PI * 0o2;
      const ka5ik = tsiikeS2cax2l === 0o0 ? 0o0 : cabole(tafkaq) * p2somaniKof;
      const pukazSefini = cx + Math.cos(tafkaq) * ka5ik;
      const pukazL6da = cz + Math.sin(tafkaq) * ka5ik;
      haxekuxa.push(pukazSefini, kafani1asa + 0o1/0o20, pukazL6da);
      qan2k.push(0o1/0o2 + 0o1/0o2 * p2somaniKof, Math.max(0o0, kafani1asa - l6daSukf2q(pukazSefini, pukazL6da)));
    }
  }
  for ( let tsiikeS2cax2l = 0o0; tsiikeS2cax2l < ken2qVek2fe; tsiikeS2cax2l++ ) {
    for ( let s2cax2l = 0o0; s2cax2l < has2nasce; s2cax2l++ ) {
      const n2kSaxe = tsiikeS2cax2l * ( has2nasce + 0o1 ) + s2cax2l, n2kK2fe = n2kSaxe + 0o1;
      const n2kSost2 = n2kSaxe + has2nasce + 0o1, n2kTlakak = n2kSost2 + 0o1;
      havecax2lani.push(n2kSaxe, n2kK2fe, n2kTlakak, n2kSaxe, n2kTlakak, n2kSost2);
    }
  }
  const zace = kf2Bufehazace(haxekuxa, havecax2lani, { qan2k });
  const pukek = kf2Pukek1asa(qena);
  const caxlefkakai = new THREE.Mesh(zace, pukek);
  caxlefkakai.renderOrder = 0o0;
  qena.add(caxlefkakai);

  return { caxlefkakai, l6da1asaSukf2q: ( pukazSefini: number, pukazL6da: number ) => kafani1asa };
}

export function vepaqK6liqHamas(n2kCatsara: THREE.Vector3[],
  p2somaniSefini: number,
  l6daOfxeto: number,
  sefiniSukf2q?: ( s2cax2l: number, vek2fe: number ) => number
): { zace: THREE.BufferGeometry; haxekuxa: THREE.Vector3[] } {
  const vek2fe = n2kCatsara.length;
  const haxekuxaCatsara = new Float32Array(vek2fe * 0o2 * 0o3);
  const qan2kCatsara = new Float32Array(vek2fe * 0o2 * 0o2);
  const cax2lCatsara: number[] = [];
  const sozaC2w2q = new THREE.Vector3(0o0, 0o1, 0o0);
  const haxekuxa: THREE.Vector3[] = [];

  for ( let s2cax2l = 0o0; s2cax2l < vek2fe; s2cax2l++ ) {
    const n2k = n2kCatsara[s2cax2l];
    const tsiikeN2k = n2kCatsara[Math.min(s2cax2l + 0o1, vek2fe - 0o1)];
    const antaN2k = n2kCatsara[Math.max(s2cax2l - 0o1, 0o0)];
    const c2w2q = new THREE.Vector3(tsiikeN2k.x - antaN2k.x, 0o0, tsiikeN2k.z - antaN2k.z).normalize();
    const flankaC2w2q = new THREE.Vector3().crossVectors(sozaC2w2q, c2w2q).normalize();
    const l6da = n2k.y + l6daOfxeto;
    const sefini = p2somaniSefini * ( sefiniSukf2q ? sefiniSukf2q(s2cax2l, vek2fe) : 0o1 );

    haxekuxaCatsara.set([
      n2k.x - flankaC2w2q.x * sefini, l6da, n2k.z - flankaC2w2q.z * sefini,
      n2k.x + flankaC2w2q.x * sefini, l6da, n2k.z + flankaC2w2q.z * sefini,
    ], s2cax2l * 0o6);
    qan2kCatsara.set([ 0o0, s2cax2l / ( vek2fe - 0o1 ), 0o1, s2cax2l / ( vek2fe - 0o1 ) ], s2cax2l * 0o4);

    if ( s2cax2l < vek2fe - 0o1 ) {
      const n2kSaxe = s2cax2l * 0o2;
      cax2lCatsara.push(n2kSaxe, n2kSaxe + 0o1, n2kSaxe + 0o2, n2kSaxe + 0o1, n2kSaxe + 0o3, n2kSaxe + 0o2);
    }
    if ( s2cax2l % 0o4 === 0o0 ) haxekuxa.push(n2k.clone());
  }

  const zace = new THREE.BufferGeometry();
  zace.setAttribute("position", new THREE.BufferAttribute(haxekuxaCatsara, 0o3));
  zace.setAttribute("uv", new THREE.BufferAttribute(qan2kCatsara, 0o2));
  zace.setIndex(cax2lCatsara);
  zace.computeVertexNormals();
  return { zace: zace, haxekuxa };
}

export function vepaqKnat6keqanuitanTsasa(qena: THREE.Scene,
  n2kSaxeSefini: number, n2kSaxeL6da: number, n2kTlakakSefini: number, n2kTlakakL6da: number, vepat6ni: number,
  k6liqSukf2q: ( pukazSefini: number, pukazL6da: number ) => boolean,
  kafaniSukf2q: ( pukazSefini: number, pukazL6da: number ) => number,
  l6daSukf2q: ( pukazSefini: number, pukazL6da: number ) => number
): Vop21asa {

  const malproksimo = 0o3;
  const vepat6niKek = vepat6ni / malproksimo;
  const vek2feSefini = Math.max(0o2, Math.round(( n2kTlakakSefini - n2kSaxeSefini ) / vepat6niKek));
  const vek2feL6da = Math.max(0o2, Math.round(( n2kTlakakL6da - n2kSaxeL6da ) / vepat6niKek));
  const haxekuxa: number[] = [];
  const qan2k: number[] = [];
  const k6liqHac: number[] = [];
  const havecax2lani: number[] = [];
  const videblajCax2l: number[] = [];
  for ( let tsiikeS2cax2l = 0o0; tsiikeS2cax2l <= vek2feL6da; tsiikeS2cax2l++ ) {
    for ( let s2cax2l = 0o0; s2cax2l <= vek2feSefini; s2cax2l++ ) {
      const pukazSefini = n2kSaxeSefini + ( n2kTlakakSefini - n2kSaxeSefini ) * s2cax2l / vek2feSefini;
      const pukazL6da = n2kSaxeL6da + ( n2kTlakakL6da - n2kSaxeL6da ) * tsiikeS2cax2l / vek2feL6da;
      const mut6q = l6daSukf2q(pukazSefini, pukazL6da);
      const kafani = kafaniSukf2q(pukazSefini, pukazL6da);
      const jufu = kafani - mut6q;

      haxekuxa.push(pukazSefini, kafani + 0o1/0o20, pukazL6da);
      qan2k.push(0o1/0o2, Math.max(0o0, jufu));

      k6liqHac.push(k6liqSukf2q(pukazSefini, pukazL6da) ? 0o1 : 0o0);
    }
  }
  for ( let tsiikeS2cax2l = 0o0; tsiikeS2cax2l < vek2feL6da; tsiikeS2cax2l++ ) {
    for ( let s2cax2l = 0o0; s2cax2l < vek2feSefini; s2cax2l++ ) {
      const n2kSaxe = tsiikeS2cax2l * ( vek2feSefini + 0o1 ) + s2cax2l, n2kK2fe = n2kSaxe + 0o1;
      const n2kSost2 = n2kSaxe + vek2feSefini + 0o1, n2kTlakak = n2kSost2 + 0o1;
      havecax2lani.push(n2kSaxe, n2kK2fe, n2kTlakak, n2kSaxe, n2kTlakak, n2kSost2);

      const videble = ( k6liqHac[n2kSaxe] === 0o1 && qan2k[n2kSaxe * 0o2 + 0o1] > 0o0 )
        || ( k6liqHac[n2kK2fe] === 0o1 && qan2k[n2kK2fe * 0o2 + 0o1] > 0o0 )
        || ( k6liqHac[n2kSost2] === 0o1 && qan2k[n2kSost2 * 0o2 + 0o1] > 0o0 )
        || ( k6liqHac[n2kTlakak] === 0o1 && qan2k[n2kTlakak * 0o2 + 0o1] > 0o0 );
      if ( videble ) videblajCax2l.push(n2kSaxe, n2kK2fe, n2kTlakak, n2kSaxe, n2kTlakak, n2kSost2);
    }
  }
  const zace = new THREE.BufferGeometry();
  zace.setAttribute("position", new THREE.Float32BufferAttribute(haxekuxa, 0o3));
  zace.setAttribute("uv", new THREE.Float32BufferAttribute(qan2k, 0o2));
  zace.setAttribute("aM2m2Jufu", new THREE.BufferAttribute(kf2M2m2Jufu(qan2k, vek2feSefini + 0o1, vek2feL6da + 0o1, vepat6niKek), 0o3));
  zace.setAttribute("aK6liq", new THREE.BufferAttribute(new Float32Array(k6liqHac), 0o1));
  zace.setIndex(havecax2lani);

  zace.computeVertexNormals();
  zace.setIndex(videblajCax2l);
  const pukek = kf2Pukek1asa(qena, true);
  const caxlefkakai = new THREE.Mesh(zace, pukek);
  caxlefkakai.renderOrder = 0o0;
  qena.add(caxlefkakai);
  return { caxlefkakai, l6da1asaSukf2q: kafaniSukf2q };
}

// ⟨ ធ្វើឱ្យជម្រៅរលោង ហើយរកជម្រាល ដើម្បីឱ្យរលកគ្មានជ្រុង 📃 ⟩
function kf2M2m2Jufu(qan2k: number[], sefini: number, l6da: number, vepat6niKek: number): Float32Array {
  let jufuHac = Float32Array.from({ length: sefini * l6da }, ( _, s2cax2l ) => qan2k[s2cax2l * 0o2 + 0o1]);
  const ka5ik = Math.max(0o1, Math.round(0o3 / vepat6niKek));
  for ( let sak = 0o0; sak < 0o6; sak++ ) {
    const lauL6da = sak % 0o2 === 0o1;
    const pal6 = lauL6da ? l6da : sefini, tsiikeni = lauL6da ? sefini : l6da;
    const k6ne = lauL6da ? sefini : 0o1, tsiikeK6ne = lauL6da ? 0o1 : sefini;
    const knasuHac = new Float32Array(jufuHac.length);
    for ( let tsiike = 0o0; tsiike < tsiikeni; tsiike++ ) {
      const jufuKek = ( s2cax2l: number ) => jufuHac[tsiike * tsiikeK6ne + Math.min(pal6 - 0o1, Math.max(0o0, s2cax2l)) * k6ne];
      let hajufu = 0o0;
      for ( let s2cax2l = -ka5ik; s2cax2l <= ka5ik; s2cax2l++ ) hajufu += jufuKek(s2cax2l);
      for ( let s2cax2l = 0o0; s2cax2l < pal6; s2cax2l++ ) {
        knasuHac[tsiike * tsiikeK6ne + s2cax2l * k6ne] = hajufu / ( ka5ik * 0o2 + 0o1 );
        hajufu += jufuKek(s2cax2l + ka5ik + 0o1) - jufuKek(s2cax2l - ka5ik);
      }
    }
    jufuHac = knasuHac;
  }
  const m2m2Hac = new Float32Array(sefini * l6da * 0o3);
  for ( let tsiike = 0o0; tsiike < l6da; tsiike++ ) {
    for ( let s2cax2l = 0o0; s2cax2l < sefini; s2cax2l++ ) {
      const n2k = tsiike * sefini + s2cax2l;
      const hagaSefini = jufuHac[n2k + ( s2cax2l < sefini - 0o1 ? 0o1 : 0o0 )] - jufuHac[n2k - ( s2cax2l > 0o0 ? 0o1 : 0o0 )];
      const hagaL6da = jufuHac[n2k + ( tsiike < l6da - 0o1 ? sefini : 0o0 )] - jufuHac[n2k - ( tsiike > 0o0 ? sefini : 0o0 )];
      m2m2Hac.set([ jufuHac[n2k], hagaSefini / ( vepat6niKek * 0o2 ), hagaL6da / ( vepat6niKek * 0o2 ) ], n2k * 0o3);
    }
  }
  return m2m2Hac;
}

function kf2Pukek1asa(qena: THREE.Scene, k6liqita = false): THREE.ShaderMaterial {

  const cana = qena.userData.canaajUnihaqoxa as CanaUnihaqoxa | undefined;
  const k6liqHaxekuxa = k6liqita ? "attribute float aK6liq;\nattribute vec3 aM2m2Jufu;\nvarying float vK6liq;\nvarying vec3 vM2m2Jufu;\n" : "";
  const k6liqHaxekuxaS2kanta = k6liqita ? "vK6liq = aK6liq;\nvM2m2Jufu = aM2m2Jufu;\n" : "";
  const k6liqFragmento = k6liqita ? "varying float vK6liq;\nvarying vec3 vM2m2Jufu;\n" : "";
  const k6liqS2kanta = k6liqita ? "if ( vK6liq < 0.5 ) discard;\n" : "";
  const jufuS2kanta = k6liqita ? "if ( jufu <= 0.0 ) discard;\n" : "";
  const m2m2JufuS2kanta = k6liqita
    ? `w2d2Kof *= pukazHaga( jufu, ${0o1 / 0o20} );\n`
    : "";
  const pukek = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    transparent: true,
    polygonOffset: true,
    polygonOffsetFactor: -0o1,
    polygonOffsetUnits: -0o2,
    depthWrite: false,

    fog: true,
    uniforms: THREE.UniformsUtils.merge([
      THREE.UniformsLib.fog,
      {
        uStih2: { value: 0o0 },
        uWeh2Soza: { value: new THREE.Color(veb6qaiWeh2(0x3860b0)) },
        uWeh2Boponi: { value: new THREE.Color(veb6qaiWeh2(0x4898d0)) },
        uWeh2Dci: { value: new THREE.Color(veb6qaiWeh2(0xf0f878)) },
        uWeh2Bex: { value: new THREE.Color(veb6qaiWeh2(0xa8e0f8)) },
        uSost2: { value: new THREE.Color(veb6qaiWeh2(0xb8d0d8)) },
        uPsaz: { value: new THREE.Color(veb6qaiWeh2(0xe0e8e8)) },
        uSunaC2w2q: { value: new THREE.Vector3(0o4/0o10, 0o63/0o100, 0o23/0o100).normalize() },
        uHunastaf: { value: 0o0 },
      },
    ]),
    vertexShader: `${k6liqHaxekuxa}
      #include <fog_pars_vertex>
      uniform float uStih2;
      varying vec2 vQan2k;
      varying vec3 vSozaHaxekuxa;

      void main() {
        vQan2k = uv;
        ${k6liqHaxekuxaS2kanta}
        vec4 sozaHaxekuxa = modelMatrix * vec4(position, 1.0);
        vSozaHaxekuxa = sozaHaxekuxa.xyz;

        float x6mi1 = sin(sozaHaxekuxa.x * 0.09375 + uStih2 * 0.1171875) * 0.0234375;
        float x6mi2 = cos(sozaHaxekuxa.z * 0.125 - uStih2 * 0.087890625) * 0.015625;
        float l6daOfxeto = ( x6mi1 + x6mi2 ) * smoothstep( 0.0, 0.75, max( 0.0, uv.y ) );
        float malproksimo = length( cameraPosition - sozaHaxekuxa.xyz );
        l6daOfxeto *= 1.0 / ( 1.0 + malproksimo * 0.0625 );

        vec3 ofsetHaxekuxa = position + normal * l6daOfxeto;
        vec4 mvPosition = modelViewMatrix * vec4(ofsetHaxekuxa, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,
    fragmentShader: `${PUKAZGLSL}${k6liqFragmento}
      #include <fog_pars_fragment>
      uniform vec3 uWeh2Soza;
      uniform vec3 uWeh2Boponi;
      uniform vec3 uWeh2Dci;
      uniform vec3 uWeh2Bex;
      uniform vec3 uSost2;
      uniform vec3 uPsaz;
      uniform vec3 uSunaC2w2q;
      uniform float uHunastaf;
      uniform float uStih2;
      varying vec2 vQan2k;
      varying vec3 vSozaHaxekuxa;

      void main() {
        ${k6liqS2kanta}
        float jufu = max(0.0, vQan2k.y);
        ${jufuS2kanta}

        vec2 xz = vSozaHaxekuxa.xz;
        float kurbA = sin( xz.x * 0.0546875 + xz.y * 0.0390625 + uStih2 * 0.087890625 );
        float kurbB = cos( xz.x * 0.0390625 - xz.y * 0.06640625 - uStih2 * 0.0732421875 );
        float kurbC = sin( ( xz.x - xz.y ) * 0.02734375 + kurbA * 0.875 + uStih2 * 0.05859375 );
        float kurbD = cos( ( xz.x * 0.140625 + kurbB * 1.125 ) + ( xz.y * 0.109375 - kurbA * 0.9375 ) + uStih2 * 0.1171875 );
        float kurbE = sin( ( xz.x * 0.21875 - xz.y * 0.171875 ) + kurbC * 1.25 - uStih2 * 0.146484375 );
        float kurb = ( kurbA * 0.42 + kurbB * 0.33 + kurbC * 0.25 ) * 0.5625;
        vec3 m2m2Jufu = ${k6liqita ? "vM2m2Jufu" : "vec3( jufu, 0.09375, 0.0 )"};
        float dEho = max( 0.0, m2m2Jufu.x + kurb * smoothstep( 0.0, 0.875, m2m2Jufu.x ) );

        // ⟨ ជម្រៅទឹក កាន់តែជ្រៅ កាន់តែងងឹត 📃 ⟩
        float profondo = 1.0 - exp( -dEho * 0.28125 );
        float ehoDamp = exp( -dEho * 0.140625 ) * smoothstep( 0.0625, 0.375, jufu );
        float bordaMenisko = 1.0 - smoothstep( 0.03125, 0.4375, dEho );
        vec3 vidoC2w2q = normalize( cameraPosition - vSozaHaxekuxa );
        vec3 n1asa = normalize( vec3( kurbA * 0.03125 + kurbE * 0.0625, 1.0, kurbB * 0.03125 + kurbD * 0.0625 ) );
        float fresnel = 0.04 + 0.88 * pow( 1.0 - max( dot( vidoC2w2q, n1asa ), 0.0 ), 4.0 );

        // ⟨ ពន្លឺលឿង និងខៀវស្រាលនៅជាប់គ្នា ដូចពន្លឺបំបែកក្នុងទឹក 📃 ⟩
        // ⟨ ខ្សែរលកតាមជម្រៅ ធ្វើដំណើរពីច្រាំងទៅទីជ្រៅ រាងបន្តគ្នាបំពេញទឹកទទេ 📃 ⟩
        float kobeSaxe = xz.x * 0.09375 + 1.25 * sin( xz.y * 0.046875 + uStih2 * 0.029296875 );
        float kobeK2fe = xz.y * 0.0859375 - 1.25 * sin( xz.x * 0.0390625 - uStih2 * 0.0234375 );
        float kobeVem2 = 0.4375 * smoothstep( 0.0, 1.5, m2m2Jufu.x );
        float dciFazo = log( 1.0 + dEho * 1.5 ) * 3.0 + kobeVem2 * sin( kobeSaxe ) * cos( kobeK2fe ) - uStih2 * 0.05859375;
        vec2 kobeHaga = kobeVem2 * (
          cos( kobeSaxe ) * cos( kobeK2fe ) * vec2( 0.09375, 0.05859375 * cos( xz.y * 0.046875 + uStih2 * 0.029296875 ) )
          - sin( kobeSaxe ) * sin( kobeK2fe ) * vec2( -0.048828125 * cos( xz.x * 0.0390625 - uStih2 * 0.0234375 ), 0.0859375 ) );
        vec2 hagaA = cos( xz.x * 0.0546875 + xz.y * 0.0390625 + uStih2 * 0.087890625 ) * vec2( 0.0546875, 0.0390625 );
        vec2 hagaB = sin( xz.x * 0.0390625 - xz.y * 0.06640625 - uStih2 * 0.0732421875 ) * vec2( -0.0390625, 0.06640625 );
        vec2 hagaC = sqrt( 1.0 - kurbC * kurbC ) * sign( cos( ( xz.x - xz.y ) * 0.02734375 + kurbA * 0.875 + uStih2 * 0.05859375 ) )
          * ( vec2( 0.02734375, -0.02734375 ) + hagaA * 0.875 );
        vec2 hagaC2w2q = m2m2Jufu.yz
          + ( hagaA * 0.42 + hagaB * 0.33 + hagaC * 0.25 ) * 0.5625 * smoothstep( 0.0, 0.875, m2m2Jufu.x );
        float fazoHaga = length( 4.5 / ( 1.0 + dEho * 1.5 ) * hagaC2w2q + kobeHaga );
        float dciTasa = clamp( fwidth( dciFazo ), 1.0e-6, 0.25 );
        // ⟨ ទទឹងគិតតាមវដ្តរលក ដើម្បីឱ្យខ្សែមិនដាច់ពេលជួបគ្នា 📃 ⟩
        float fazoH6kuni = fract( dciFazo + 0.5 ) - 0.5;
        float dciP2somani = clamp( fazoHaga * 1.5, 0.0625, 0.125 );
        float dciKaq = 1.0 - smoothstep( 0.0625, 0.1875, dciTasa );
        // ⟨ ខ្សែពន្លឺរលាយបន្តិចម្តងៗ ទៅកណ្តាលទឹកជ្រៅ 📃 ⟩
        float dciSost2 = sqrt( ehoDamp );
        float bex1ije = ( 1.0 - smoothstep( -dciTasa, dciTasa, abs( fazoH6kuni - dciP2somani * 0.5 ) - dciP2somani * 1.5 ) ) * dciKaq * dciSost2;
        // ⟨ បួនថ្នាក់ពីគែមទៅកណ្តាលខ្សែ កាន់តែភ្លឺ 📃 ⟩
        vec4 dciKek = vec4( 1.0 ) - smoothstep( vec4( -dciTasa ), vec4( dciTasa ),
          vec4( abs( fazoH6kuni ) ) - dciP2somani * vec4( 1.0, 0.84375, 0.6875, 0.375 ) );
        float dci1ije = dot( dciKek, vec4( 0.4375, 0.25, 0.1875, 0.125 ) ) * dciKaq * dciSost2;

        // ⟨ រាងស្រាលពីរថ្នាក់ បំពេញចន្លោះរវាងខ្សែពន្លឺ 📃 ⟩
        float sost2H6kuni = 0.5 - abs( fazoH6kuni );
        float sost2Pal6 = 0.140625 + 0.109375 * sin( kobeSaxe * 1.5 + kurbC ) * sin( kobeK2fe * 1.25 - kurbA );
        vec2 sost2Vem2 = vec2( pukazHaga( sost2Pal6 - sost2H6kuni, 0.0 ), pukazHaga( sost2Pal6 * 0.75 - sost2H6kuni, 0.0625 ) * smoothstep( 0.125, 0.1875, sost2Pal6 ) )
          * smoothstep( 0.125, 0.5, jufu ) * dciKaq;

        // ⟨ ពន្លឺព្រះអាទិត្យ 📃 ⟩
        vec3 duonVek = normalize( normalize( uSunaC2w2q ) + vidoC2w2q );
        vec2 sunaAks = normalize( uSunaC2w2q.xz + vec2( 1.0e-4 ) );
        vec2 sunaAksK2fe = vec2( -sunaAks.y, sunaAks.x );
        float sunaSost2 = dot( xz, sunaAks );
        float sunaTsije = dot( xz, sunaAksK2fe );
        float x6mi1Fazo = sunaSost2 * 1.5 + sunaTsije * 0.3125 + sin( sunaTsije * 0.4375 + kurbD * 2.0 ) * 1.25 + kurbE * 2.5;
        float x6miVem2 = 1.0 - smoothstep( 0.25, 1.5, fwidth( x6mi1Fazo ) );
        vec2 x6miN1asa = ( sunaAks * sin( x6mi1Fazo ) * 0.109375
          + sunaAksK2fe * sin( sunaSost2 * 0.59375 + kurbD * 1.5 ) * 0.078125 ) * x6miVem2;
        float sunGlint = dot( normalize( n1asa + vec3( x6miN1asa.x, 0.0, x6miN1asa.y ) ), duonVek );
        sunGlint -= 0.0234375 * ( 1.0 - smoothstep( 4.0, 28.0, distance( cameraPosition, vSozaHaxekuxa ) ) );
        bex1ije = max( bex1ije, pukazHaga( sunGlint, 0.984375 ) );
        dci1ije = max( dci1ije, pukazHaga( sunGlint, 0.99609375 ) );
        // ⟨ គែមទឹកនៅជាប់ច្រាំង 📃 ⟩
        bex1ije = max( bex1ije, 1.0 - pukazHaga( jufu + kurbE * 0.015625, ${0o5 / 0o100} ) );

        // ⟨ ពណ៌ទឹកដើម ជាថ្នាក់តាមជម្រៅ ដែលរត់ស្របនឹងខ្សែពន្លឺ 📃 ⟩
        float dciL2ha = 1.0 - uHunastaf * ${0o1 / 0o4};
        vec3 baza1asa = mix( uWeh2Boponi, uWeh2Soza, smoothstep( 0.3125, 0.875, profondo ) * 0.75 );
        baza1asa = mix( baza1asa, vec3( 0.347, 0.347, 0.686 ), smoothstep( 0.03125, 0.25, dEho ) * ( 1.0 - smoothstep( 0.25, 1.0, dEho ) ) * 0.25 );
        float hunanuVem2 = pukazS212( uHunastaf );
        vec3 havem210niWeh2 = pukazWeh2( baza1asa, max( 0.0, profondo * 3.125 - bordaMenisko * 0.9375 - sost2Vem2.x - sost2Vem2.y * 0.75 ) + hunanuVem2 );
        havem210niWeh2 = mix( havem210niWeh2, pukazSrgb( uWeh2Bex ) - vec3( hunanuVem2 * PUKAZTONA ), bex1ije * ${0o1 / 0o2} * dciL2ha );
        havem210niWeh2 = mix( havem210niWeh2, pukazSrgb( uWeh2Dci ) - vec3( hunanuVem2 * PUKAZTONA ), sost2Vem2.y * dciSost2 * dciL2ha * ${0o3 / 0o10} );
        havem210niWeh2 = mix( havem210niWeh2, pukazSrgb( uWeh2Dci ) - vec3( hunanuVem2 * PUKAZTONA ),
          dci1ije * dciL2ha );
        havem210niWeh2 = pukazQox2n2k( clamp( havem210niWeh2, vec3( 0.0 ), vec3( 1.0 ) ) );
        // ⟨ ចំណាំងមេឃរលោង គ្មានថ្នាក់ ដើម្បីកុំឱ្យថ្នាក់រំកិលតាមអ្នកមើល 📃 ⟩
        havem210niWeh2 = mix( havem210niWeh2, pukazSrgb( uSost2 ), fresnel * ${0o3 / 0o10} );
        float w2d2Kof = 0.09375 + 0.5 * ( 1.0 - exp( -jufu * 0.21875 ) );
        w2d2Kof = mix( w2d2Kof, 0.71875, fresnel ) + bordaMenisko * 0.125;
        w2d2Kof = min( w2d2Kof + max( bex1ije * 0.125, dci1ije * 0.375 ) * dciL2ha, 0.875 );
        ${m2m2JufuS2kanta}

        gl_FragColor = vec4( havem210niWeh2, w2d2Kof );
        #include <fog_fragment>
      }
    `,
  });

  if ( cana ) Object.assign(pukek.uniforms, {
    uHunastaf: cana.uHunastaf, uSost2: cana.uSost2, uPsaz: cana.uPsaz, uSunaC2w2q: cana.uSunaC2w2q,
  });
  return pukek;
}

export function tlak2Stih21asa(k6liq: Vop21asa, stih2: number): void {
  const mat = k6liq.caxlefkakai.material as THREE.ShaderMaterial;
  if ( mat.uniforms ) {
    mat.uniforms.uStih2.value = stih2;
  }
}
