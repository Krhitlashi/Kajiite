// ≺⧼ ſᶘᴜ sekvaS2cax2l͑ʃᴜ 🌊 ⧽≻

import * as THREE from "three";
import { KONTURAGLSL } from "../p6kpu/1ije.js";
import type { CanaUnihaqoxa } from "../p6kpu/1ije.js";
import { glataTona } from "../../kanta/k2fe/fkabe.js";
import { kf2Bufehazace } from "../p6kpu/hakox2q.js";
import { veb6qaiWeh2 } from "../p6kpu/haweh2.js";

export type Vop21asa = { caxlefkakai: THREE.Mesh; l6da1asaSukf2q: ( x: number, z: number ) => number };

export function vepaqK6si(qena: THREE.Scene,
  k6liqSukf2q: ( x: number ) => number,
  l6da1asaSukf2q: ( x: number ) => number,
  p2somaniSefini: number,
  xSaxeni: number,
  xSefini: number,
  havepat6ni: number,
  l6daSukf2q: ( x: number, z: number ) => number
): Vop21asa {
  return vepaqK6siKanto(qena, k6liqSukf2q, l6da1asaSukf2q, p2somaniSefini, xSaxeni, xSefini, havepat6ni, l6daSukf2q, false);
}

export function vepaqK6siLaqa(qena: THREE.Scene,
  k6liqSukf2q: ( z: number ) => number,
  l6da1asaSukf2q: ( z: number ) => number,
  p2somaniSefini: number,
  zSaxeni: number,
  zSefini: number,
  havepat6ni: number,
  l6daSukf2q: ( x: number, z: number ) => number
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
  l6daSukf2q: ( x: number, z: number ) => number,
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
    glataTona(tSefini, tSefini + 0o40, raqa) * ( tsiqP2somaniOfxeto > 0o0 ? 0o1 - glataTona(tSaxeni - tsiqP2somaniOfxeto, tSaxeni, raqa) : 0o1 );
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
    ? ( x: number, z: number ) => l6da1asaSukf2q(z)
    : ( x: number, z: number ) => l6da1asaSukf2q(x) };
}

export function vepaqS2xuru(qena: THREE.Scene,
  cx: number, cz: number, cabole: ( tafkaq: number ) => number, kafani1asa: number,
  l6daSukf2q: ( x: number, z: number ) => number
): Vop21asa {
  const has2nasce = 0o60, ken2qVek2fe = 0o10;
  const haxekuxa: number[] = [];
  const qan2k: number[] = [];
  const havecax2lani: number[] = [];
  for ( let sekvaS2cax2l = 0o0; sekvaS2cax2l <= ken2qVek2fe; sekvaS2cax2l++ ) {
    const p2somaniKof = sekvaS2cax2l / ken2qVek2fe;
    for ( let s2cax2l = 0o0; s2cax2l <= has2nasce; s2cax2l++ ) {
      const tafkaq = s2cax2l / has2nasce * Math.PI * 0o2;
      const ka5ik = sekvaS2cax2l === 0o0 ? 0o0 : cabole(tafkaq) * p2somaniKof;
      const x = cx + Math.cos(tafkaq) * ka5ik;
      const z = cz + Math.sin(tafkaq) * ka5ik;
      haxekuxa.push(x, kafani1asa + 0o1/0o20, z);
      qan2k.push(0o1/0o2 + 0o1/0o2 * p2somaniKof, Math.max(0o0, kafani1asa - l6daSukf2q(x, z)));
    }
  }
  for ( let sekvaS2cax2l = 0o0; sekvaS2cax2l < ken2qVek2fe; sekvaS2cax2l++ ) {
    for ( let s2cax2l = 0o0; s2cax2l < has2nasce; s2cax2l++ ) {
      const n2kA = sekvaS2cax2l * ( has2nasce + 0o1 ) + s2cax2l, n2kB = n2kA + 0o1;
      const n2kC = n2kA + has2nasce + 0o1, n2kD = n2kC + 0o1;
      havecax2lani.push(n2kA, n2kB, n2kD, n2kA, n2kD, n2kC);
    }
  }
  const zace = kf2Bufehazace(haxekuxa, havecax2lani, { qan2k });
  const pukek = kf2Pukek1asa(qena);
  const caxlefkakai = new THREE.Mesh(zace, pukek);
  caxlefkakai.renderOrder = 0o0;
  qena.add(caxlefkakai);

  return { caxlefkakai, l6da1asaSukf2q: ( x: number, z: number ) => kafani1asa };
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
    const sekvaN2k = n2kCatsara[Math.min(s2cax2l + 0o1, vek2fe - 0o1)];
    const antaN2k = n2kCatsara[Math.max(s2cax2l - 0o1, 0o0)];
    const c2w2q = new THREE.Vector3(sekvaN2k.x - antaN2k.x, 0o0, sekvaN2k.z - antaN2k.z).normalize();
    const flankaC2w2q = new THREE.Vector3().crossVectors(sozaC2w2q, c2w2q).normalize();
    const l6da = n2k.y + l6daOfxeto;
    const sefini = p2somaniSefini * ( sefiniSukf2q ? sefiniSukf2q(s2cax2l, vek2fe) : 0o1 );

    haxekuxaCatsara.set([
      n2k.x - flankaC2w2q.x * sefini, l6da, n2k.z - flankaC2w2q.z * sefini,
      n2k.x + flankaC2w2q.x * sefini, l6da, n2k.z + flankaC2w2q.z * sefini,
    ], s2cax2l * 0o6);
    qan2kCatsara.set([ 0o0, s2cax2l / ( vek2fe - 0o1 ), 0o1, s2cax2l / ( vek2fe - 0o1 ) ], s2cax2l * 0o4);

    if ( s2cax2l < vek2fe - 0o1 ) {
      const n2kA = s2cax2l * 0o2;
      cax2lCatsara.push(n2kA, n2kA + 0o1, n2kA + 0o2, n2kA + 0o1, n2kA + 0o3, n2kA + 0o2);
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
  x0: number, z0: number, x1: number, z1: number, vepat6ni: number,
  k6liqSukf2q: ( x: number, z: number ) => boolean,
  kafaniSukf2q: ( x: number, z: number ) => number,
  l6daSukf2q: ( x: number, z: number ) => number
): Vop21asa {

  const malproksimo = 0o3;
  const xMalproksimo = vepat6ni / malproksimo;
  const xVek2fe = Math.max(0o2, Math.round(( x1 - x0 ) / xMalproksimo));
  const zVek2fe = Math.max(0o2, Math.round(( z1 - z0 ) / xMalproksimo));
  const haxekuxa: number[] = [];
  const qan2k: number[] = [];
  const k6liqHac: number[] = [];
  const havecax2lani: number[] = [];
  const videblajCax2l: number[] = [];
  for ( let sekvaS2cax2l = 0o0; sekvaS2cax2l <= zVek2fe; sekvaS2cax2l++ ) {
    for ( let s2cax2l = 0o0; s2cax2l <= xVek2fe; s2cax2l++ ) {
      const x = x0 + ( x1 - x0 ) * s2cax2l / xVek2fe;
      const z = z0 + ( z1 - z0 ) * sekvaS2cax2l / zVek2fe;
      const mut6q = l6daSukf2q(x, z);
      const kafani = kafaniSukf2q(x, z);
      const jufu = kafani - mut6q;

      haxekuxa.push(x, kafani + 0o1/0o20, z);
      qan2k.push(0o1/0o2, Math.max(0o0, jufu));

      k6liqHac.push(k6liqSukf2q(x, z) ? 0o1 : 0o0);
    }
  }
  for ( let sekvaS2cax2l = 0o0; sekvaS2cax2l < zVek2fe; sekvaS2cax2l++ ) {
    for ( let s2cax2l = 0o0; s2cax2l < xVek2fe; s2cax2l++ ) {
      const n2kA = sekvaS2cax2l * ( xVek2fe + 0o1 ) + s2cax2l, n2kB = n2kA + 0o1;
      const n2kC = n2kA + xVek2fe + 0o1, n2kD = n2kC + 0o1;
      havecax2lani.push(n2kA, n2kB, n2kD, n2kA, n2kD, n2kC);

      const videble = ( k6liqHac[n2kA] === 0o1 && qan2k[n2kA * 0o2 + 0o1] > 0o0 )
        || ( k6liqHac[n2kB] === 0o1 && qan2k[n2kB * 0o2 + 0o1] > 0o0 )
        || ( k6liqHac[n2kC] === 0o1 && qan2k[n2kC * 0o2 + 0o1] > 0o0 )
        || ( k6liqHac[n2kD] === 0o1 && qan2k[n2kD * 0o2 + 0o1] > 0o0 );
      if ( videble ) videblajCax2l.push(n2kA, n2kB, n2kD, n2kA, n2kD, n2kC);
    }
  }
  const zace = new THREE.BufferGeometry();
  zace.setAttribute("position", new THREE.Float32BufferAttribute(haxekuxa, 0o3));
  zace.setAttribute("uv", new THREE.Float32BufferAttribute(qan2k, 0o2));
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

function kf2Pukek1asa(qena: THREE.Scene, k6liqita = false): THREE.ShaderMaterial {

  const cana = qena.userData.canaajUnihaqoxa as CanaUnihaqoxa | undefined;
  const k6liqHaxekuxa = k6liqita ? "attribute float aK6liq;\nvarying float vK6liq;\n" : "";
  const k6liqHaxekuxaS2kanta = k6liqita ? "vK6liq = aK6liq;\n" : "";
  const k6liqFragmento = k6liqita ? "varying float vK6liq;\n" : "";
  const k6liqS2kanta = k6liqita ? "if ( vK6liq < 0.5 ) discard;\n" : "";
  const jufuS2kanta = k6liqita ? "if ( jufu <= 0.0 ) discard;\n" : "";
  const m2m2JufuS2kanta = k6liqita
    ? "w2d2Kof *= smoothstep( 0.0, 0.15625, jufu );\n"
    : "";
  const bordaS2kanta = "float bordaBexKof = 1.0 - smoothstep( 0.0625, 0.75, jufu );";
  const pukek = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    transparent: true,
    depthWrite: false,

    fog: true,
    uniforms: THREE.UniformsUtils.merge([
      THREE.UniformsLib.fog,
      {
        uStih2: { value: 0o0 },
        uWeh2Vk2f: { value: new THREE.Color(veb6qaiWeh2(0x185868)) },
        uWeh2Soza: { value: new THREE.Color(veb6qaiWeh2(0x389898)) },
        uWeh2Boponi: { value: new THREE.Color(veb6qaiWeh2(0x68b8b0)) },

        uTop: cana?.uTop ?? { value: new THREE.Color(veb6qaiWeh2(0x78a8c0)) },
        uMid: cana?.uMid ?? { value: new THREE.Color(veb6qaiWeh2(0xb8d0d8)) },
        uBot: cana?.uBot ?? { value: new THREE.Color(veb6qaiWeh2(0xe0e8e8)) },
        uSunCol: cana?.uSunCol ?? { value: new THREE.Color(veb6qaiWeh2(0xf8f0d8)) },
        uWeh2Dci: { value: new THREE.Color(veb6qaiWeh2(0xf0f8f8)) },
        uWeh2Bex: { value: new THREE.Color(veb6qaiWeh2(0xf8f8f8)) },
        uSunDir: cana?.uSunDir ?? { value: new THREE.Vector3(0o4/0o10, 0o63/0o100, 0o23/0o100).normalize() },
      },
    ]),
    vertexShader: `${k6liqHaxekuxa}
      #include <fog_pars_vertex>
      uniform float uStih2;
      varying vec2 vQan2k;
      varying vec3 vSozaHaxekuxa;
      varying float vL6da;

      void main() {
        vQan2k = uv;
        ${k6liqHaxekuxaS2kanta}
        vec4 sozaHaxekuxa = modelMatrix * vec4(position, 1.0);
        vSozaHaxekuxa = sozaHaxekuxa.xyz;

        float x6mi1 = sin(sozaHaxekuxa.x * 0.140625 + sozaHaxekuxa.z * 0.09375 + uStih2 * 0.703125) * 0.078125;
        float x6mi2 = sin(sozaHaxekuxa.x * 0.078125 - sozaHaxekuxa.z * 0.125 + uStih2 * 1.09375 + 1.3125) * 0.05859375;
        float x6mi3 = sin((sozaHaxekuxa.x + sozaHaxekuxa.z) * 0.046875 + uStih2 * 0.5 + 2.125) * 0.03125;
        float x6mi4 = sin(sozaHaxekuxa.x * 0.1875 + sozaHaxekuxa.z * 0.0625 + uStih2 * 0.90625 + 0.703125) * 0.0234375;
        float x6mi5 = cos((sozaHaxekuxa.x - sozaHaxekuxa.z) * 0.09375 + uStih2 * 0.59375 + 3.6875) * 0.01953125;
        float l6daOfxeto = x6mi1 + x6mi2 + x6mi3 + x6mi4 + x6mi5;
        l6daOfxeto *= smoothstep( 0.0, 0.5, max( 0.0, uv.y ) );
        // ⟨ ı],э ŋᷠꞇ , ꞙɭı , ꞙɭı , ⟅ ⟩
        float malproksimo = length( cameraPosition - sozaHaxekuxa.xyz );
        l6daOfxeto *= 1.0 / ( 1.0 + malproksimo * 0.046875 );
        vL6da = l6daOfxeto;

        // ⟨ ſɭɹ ſןᴜ , ꞙɭı , ⟅ ⟩
        vec3 ofsetHaxekuxa = position + normal * l6daOfxeto;
        vec4 mvPosition = modelViewMatrix * vec4(ofsetHaxekuxa, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,
    fragmentShader: `${KONTURAGLSL}${k6liqFragmento}
      #include <fog_pars_fragment>
      uniform vec3 uWeh2Vk2f;
      uniform vec3 uWeh2Soza;
      uniform vec3 uWeh2Boponi;
      uniform vec3 uTop;
      uniform vec3 uMid;
      uniform vec3 uBot;
      uniform vec3 uSunCol;
      uniform vec3 uWeh2Dci;
      uniform vec3 uWeh2Bex;
      uniform vec3 uSunDir;
      uniform float uStih2;
      varying vec2 vQan2k;
      varying vec3 vSozaHaxekuxa;
      varying float vL6da;

      // ⟨ ſɭɹ ſןᴜ , ı],э ŋᷠꞇ , ⟅ ⟩
      vec3 x6miC2w2qa( vec3 n2k, float stih2, float malproksimo ) {
        float kof1 = cos(n2k.x * 0.140625 + n2k.z * 0.09375 + stih2 * 0.703125);
        float kof2 = cos(n2k.x * 0.078125 - n2k.z * 0.125 + stih2 * 1.09375 + 1.3125);
        float kof3 = cos((n2k.x + n2k.z) * 0.046875 + stih2 * 0.5 + 2.125);
        float kof4 = cos(n2k.x * 0.1875 + n2k.z * 0.0625 + stih2 * 0.90625 + 0.703125);
        float kof5 = sin((n2k.x - n2k.z) * 0.09375 + stih2 * 0.59375 + 3.6875);
        float dx = 0.1875 * 0.140625 * kof1 + 0.140625 * 0.078125 * kof2
          + 0.078125 * 0.046875 * kof3 + 0.0625 * 0.1875 * kof4 - 0.046875 * 0.09375 * kof5;
        float dz = 0.1875 * 0.09375 * kof1 - 0.140625 * 0.125 * kof2
          + 0.078125 * 0.046875 * kof3 + 0.0625 * 0.0625 * kof4 + 0.046875 * 0.09375 * kof5;
        // ⟨ ı],э ŋᷠꞇ , ꞙɭı , sekvaS2cax2l͑ʃɜ ſɭ,ᴜ , ꞙɭɔ , ꞙɭı , ꞙɭı , ꞙɭı , ⟅ ⟩
        float malproksimoKof = 1.0 / ( 1.0 + malproksimo * 0.03125 );
        float x6miKof1 = sin(n2k.x * 0.90625 + n2k.z * 0.703125 + stih2 * 3.5);
        float x6miKof2 = cos(n2k.x * 0.53125 - n2k.z * 1.15625 + stih2 * 4.25 + 1.0625);
        float x6miKof3 = sin(n2k.x * 1.34375 + n2k.z * 0.421875 + stih2 * 5.25 + 2.375);
        float x6miKof4 = cos(n2k.x * 0.28125 + n2k.z * 0.3125 - stih2 * 2.25 + 3.125);
        dx += malproksimoKof * (-0.012 * 0.90625 * x6miKof1 - 0.009 * 0.53125 * x6miKof2
          + 0.007 * 1.34375 * x6miKof3 - 0.010 * 0.28125 * x6miKof4);
        dz += malproksimoKof * (-0.012 * 0.703125 * x6miKof1 + 0.009 * 1.15625 * x6miKof2
          + 0.007 * 0.421875 * x6miKof3 - 0.010 * 0.3125 * x6miKof4);
        return normalize(vec3(-dx * 2.75, 1.0, -dz * 2.75));
      }

      void main() {
        ${k6liqS2kanta}
        float jufu = max(0.0, vQan2k.y);
        ${jufuS2kanta}

        vec3 lop2 = 1.0 - exp(-jufu * vec3(0.3125, 0.1875, 0.125));   // ꞟ/цɿ, ц/ıɩ, ı/8
        vec3 pukekWeh2 = mix(uWeh2Soza, uWeh2Vk2f, lop2);

        float x6miKen2q = 0.5 + 0.5 * sin(vSozaHaxekuxa.x * 0.1875 + vSozaHaxekuxa.z * 0.15625 + uStih2 * 0.5);
        x6miKen2q *= 0.5 + 0.5 * sin(vSozaHaxekuxa.x * 0.09375 - vSozaHaxekuxa.z * 0.25 - uStih2 * 0.375);
        pukekWeh2 = mix(pukekWeh2, uWeh2Boponi, x6miKen2q * 0.125);

        // ⟨ ſɭᴜ ſɭˬꞇƽ , ꞙɭı , ꞙɭı , ꞙɭı , ⟅ ꞙɭı ,
        //   ꞙɭı , ꞙɭı , ꞙɭɿ , ꞙɭı , ⟅ 📃 ⟩
        vec3 vidoHaxekuxa = cameraPosition - vSozaHaxekuxa;
        float malproksimo = length(vidoHaxekuxa);
        vec3 vidoC2w2q = vidoHaxekuxa / malproksimo;
        vec3 normal = x6miC2w2qa(vSozaHaxekuxa, uStih2, malproksimo);
        vec3 p2somaniC2w2q = normalize(vidoC2w2q + uSunDir);

        // ⟨ ꞙɭı , ꞙɭı , ꞙɭı , ꞙɭı , ⟅ ⟩
        float vidoNeberekKof = max(dot(vidoC2w2q, normal), 0.0);
        float fresnelP2somaniKof = 1.0 - vidoNeberekKof;
        float fresnelKof2 = fresnelP2somaniKof * fresnelP2somaniKof;
        float fresnel = 0.02 + 0.98 * fresnelKof2 * fresnelKof2 * fresnelP2somaniKof;

        // ⟨ sekvaS2cax2l͑ʃɜ ſᶘɹ , sekvaS2cax2l͑ʃᴜ ʃןᴜ , ⟅ ⟩
        // ⟨ ꞙɭı , ꞙɭı , ꞙɭı , ſᶘᴜ sekvaS2cax2l͑ʃᴜ , ꞙɭı , ⟅ ꞙɭı ,
        //   ꞙɭı , ꞙɭı , ꞙɭı ,
        //   ꞙɭı , ꞙɭı , ⟅ 📃 ⟩
        float neberekDciKof = max(dot(normal, p2somaniC2w2q), 0.0);
        float neberekDciKof2 = neberekDciKof * neberekDciKof;
        float neberekDciKof4 = neberekDciKof2 * neberekDciKof2;
        float neberekDciKof8 = neberekDciKof4 * neberekDciKof4;
        float neberekDciKof16 = neberekDciKof8 * neberekDciKof8;
        float neberekDciKof32 = neberekDciKof16 * neberekDciKof16;
        float neberekDciKof64 = neberekDciKof32 * neberekDciKof32;
        float dci = ( neberekDciKof64 * neberekDciKof64 ) * 0.75 * (0.5 + 0.5 * fresnel);
        float dciP2somani = neberekDciKof16 * 0.09375;

        float dciX6mi = 0.5 + 0.5 * sin(vSozaHaxekuxa.x * 0.3125 + vSozaHaxekuxa.z * 0.25 + uStih2 * 2.0);
        dciX6mi *= 0.5 + 0.5 * sin(vSozaHaxekuxa.x * 0.1875 - vSozaHaxekuxa.z * 0.3125 + uStih2 * 1.5);

        vec3 dciWeh2 = mix(uWeh2Dci, uSunCol, 0.5) * (dci + dciP2somani);
        // ⟨ ꞙɭı , ſɟᴜ }ʃᴜ , sekvaS2cax2l͑ʃɜ ſᶘɹ , ꞙɭı , ı],э ŋᷠꞇ , ⟅ ⟩
        vec3 peqeni = reflect(-vidoC2w2q, normal);
        float peqeniL6da = clamp(peqeni.y, 0.0, 1.0);
        vec3 peqeniWeh2 = mix(uBot, uMid, smoothstep(0.0, 0.3125, peqeniL6da));
        peqeniWeh2 = mix(peqeniWeh2, uTop, smoothstep(0.25, 0.875, peqeniL6da));
        float peqeniSo12 = max(dot(peqeni, normalize(uSunDir)), 0.0);
        float peqeniSo122 = peqeniSo12 * peqeniSo12;
        float peqeniSo124 = peqeniSo122 * peqeniSo122;
        float reflektaSo128 = peqeniSo124 * peqeniSo124;
        float peqeniSo1216 = reflektaSo128 * reflektaSo128;
        float peqeniSo1232 = peqeniSo1216 * peqeniSo1216;
        float peqeniSo1264 = peqeniSo1232 * peqeniSo1232;
        float peqeniSo12128 = peqeniSo1264 * peqeniSo1264;
        float so12Dci = peqeniSo12128 * peqeniSo12128 * 0.5;
        peqeniWeh2 += uSunCol * so12Dci;

        vec3 havem210niWeh2 = mix(pukekWeh2, peqeniWeh2, fresnel * 0.875) + dciWeh2;
        // ⟨ ᶅſɔ ֭ſɭɹ , ſɟᴜ }ʃᴜ , ʃɜ ſןɹ , ꞙɭı , ᶅſɔ ֭ſɭɹ , ſɭᴜ ſןᴜ , ⟅ ⟩
        vec3 kozunuTsasa = havem210niWeh2;

        havem210niWeh2 *= 1.0 + vL6da * 0.09375;

        // ⟨ ſᶘᴜ sekvaS2cax2l͑ʃᴜ , ſɭɜ ſɭᴜƽ , ᶅſɔ ֭ſɭɹ , ꞙɭı , ſɭэ ſɭ,sefini , ⟅ ⟩
        float m2m2Jufu = 1.0 - smoothstep( 0.0, 0.125, jufu );
        havem210niWeh2 = mix(havem210niWeh2, uWeh2Soza, m2m2Jufu * 0.5);

        // ⟨ ſᶘᴜ sekvaS2cax2l͑ʃᴜ , ꞙɭı , ſᶘᴜ sekvaS2cax2l͑ʃᴜ , ꞙɭı , ⟅ ⟩
        float w2d2Kof = 0.25 + 0.75 * (1.0 - exp(-jufu * 0.375));
        w2d2Kof = mix(w2d2Kof, 1.0, fresnel * 0.75);
        w2d2Kof = min(1.0, w2d2Kof + dciX6mi * 0.03125 + dci * 0.5);
        ${m2m2JufuS2kanta}

        // ⟨ ʃɜ ſןɹ , ꞙɭı , ꞙɭı , ⟅ ⟩
        ${bordaS2kanta}
        if ( bordaBexKof > 0.0 ) {
          float bexX6mi = 0.5 + 0.5 * sin( vSozaHaxekuxa.x * 0.4375 + vSozaHaxekuxa.z * 0.3125 + uStih2 * 0.875 );
          bexX6mi *= 0.5 + 0.5 * sin( vSozaHaxekuxa.x * 0.1875 - vSozaHaxekuxa.z * 0.28125 - uStih2 * 0.5 );
          float bexBoponi = 0.5 + 0.5 * sin(jufu * 18.0 - uStih2 * 1.75 + bexX6mi * 3.0);
          float bexS2nasce = smoothstep(0.625, 0.9375, bexBoponi);
          float bexKof = bordaBexKof * (0.1875 + 0.5 * bexX6mi + 0.3125 * bexS2nasce);
          havem210niWeh2 = mix(havem210niWeh2, uWeh2Bex, bexKof);
          kozunuTsasa = mix(kozunuTsasa, uWeh2Bex, bexKof);
          w2d2Kof = max(w2d2Kof, bexKof * 0.9375);
        }

        // ⟨ ı],э ŋᷠꞇ , ꞙɭı , ᶅſɔ ֭ſɭɹ , ꞙɭı , ⟅ ⟩
        vec3 kvantTsasa = konturaQox2n2k( kozunuTsasa )
          - vec3( konturaBando( konturaVem2DeLumo( kozunuTsasa, havem210niWeh2 ) ) * KONTURATONA );
        gl_FragColor = vec4( max( vec3( 0.0 ), kvantTsasa ), w2d2Kof );
        #include <fog_fragment>
      }
    `,
  });

  if ( cana ) Object.assign(pukek.uniforms, {
    uTop: cana.uTop, uMid: cana.uMid, uBot: cana.uBot,
    uSunCol: cana.uSunCol, uSunDir: cana.uSunDir,
  });
  return pukek;
}

export function tlak2Stih21asa(k6liq: Vop21asa, stih2: number): void {
  const mat = k6liq.caxlefkakai.material as THREE.ShaderMaterial;
  if ( mat.uniforms ) {
    mat.uniforms.uStih2.value = stih2;
  }
}
