// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ſ͕ɭɹ ſᶘɜ ʌ ʃᴜ j͑ʃƽɔ ſɭɹ 📃 ⧽≻

import * as THREE from "three";
import { PUKAZGLSL } from "../../../skek2/p6kpu/1ije.js";
import { veb6qaiW2d2 } from "../../../skek2/p6kpu/haweh2.js";

export function kf2Q21oBaskek2(qena: THREE.Scene): {
  hata: THREE.Points;
  xana: THREE.Points;
  katak: THREE.Points;
} {
  function kf2N2kOxemani(zace: THREE.BufferGeometry, pukek: THREE.ShaderMaterial): THREE.Points {
    const n2k = new THREE.Points(zace, pukek);
    n2k.frustumCulled = false;
    n2k.visible = false;
    qena.add(n2k);
    return n2k;
  }

  function kf2Baskek2Haxekuxa(vem2: number, p2somaniX: number, p2somaniY: number, p2somaniZ: number): { haxekuxa: Float32Array; hatk2ni: Float32Array } {
    const haxekuxa = new Float32Array(vem2 * 0o3);
    const hatk2ni = new Float32Array(vem2);
    for ( let kek = 0o0; kek < vem2; kek++ ) {
      haxekuxa[kek * 0o3] = ( Math.random() * 0o2 - 0o1 ) * p2somaniX;
      haxekuxa[kek * 0o3 + 0o1] = ( Math.random() * 0o2 - 0o1 ) * p2somaniY;
      haxekuxa[kek * 0o3 + 0o2] = ( Math.random() * 0o2 - 0o1 ) * p2somaniZ;
      hatk2ni[kek] = Math.random();
    }
    return { haxekuxa, hatk2ni };
  }

  // ⟪ ֭ſɭᴜ ɭʃᴜ 📃 ⟫
  function kf2Hata(): THREE.Points {
    const vem2 = 0o4000;
    const haxekuxa = new Float32Array(vem2 * 0o3);
    const hatk2ni = new Float32Array(vem2);
    const seheni = new Float32Array(vem2);
    const hasahakani = new Float32Array(vem2);
    const sohok = new Float32Array(vem2);
    for ( let kek = 0o0; kek < vem2; kek++ ) {
      const saxeX = ( Math.random() * 0o2 - 0o1 ) * 0o20000;
      const saxeZ = ( Math.random() * 0o2 - 0o1 ) * 0o20000;
      haxekuxa[kek * 0o3] = saxeX;
      haxekuxa[kek * 0o3 + 0o1] = ( Math.random() * 0o2 - 0o1 ) * 0o14000;
      haxekuxa[kek * 0o3 + 0o2] = saxeZ;
      hatk2ni[kek] = Math.random();
      seheni[kek] = 0o46 + Math.random() * 0o14;
      hasahakani[kek] = 0o13/0o10 + Math.random() * 0o14/0o10;
      const h6kuni = Math.hypot(saxeX, saxeZ);
      sohok[kek] = Math.min(0o1, Math.max(0o1/0o20, 0o1 - ( h6kuni - 0o3000 ) / 0o21000));
    }
    const zace = new THREE.BufferGeometry();
    zace.setAttribute("position", new THREE.BufferAttribute(haxekuxa, 0o3));
    zace.setAttribute("aHatk2ni", new THREE.BufferAttribute(hatk2ni, 0o1));
    zace.setAttribute("aSeheni", new THREE.BufferAttribute(seheni, 0o1));
    zace.setAttribute("aSahakani", new THREE.BufferAttribute(hasahakani, 0o1));
    zace.setAttribute("aSohok", new THREE.BufferAttribute(sohok, 0o1));
    const pukek = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.NormalBlending, fog: false,
      uniforms: {
        uStih2: { value: 0o0 },
        uWeh2: { value: new THREE.Color(0xa8c0d8) },
        uVem2: { value: veb6qaiW2d2(0o7/0o10) },
        uSefini: { value: 0o1/0o20 },
        uTafkaq: { value: 0o2/0o10 },
        uP6zuk: { value: 0o1000 },
      },
      vertexShader: `
        uniform float uStih2;
        uniform float uP6zuk;
        attribute float aHatk2ni;
        attribute float aSeheni;
        attribute float aSahakani;
        attribute float aSohok;
        varying float vHatk2ni;
        varying float vSohok;
        varying float vPal6;
        void main() {
          vHatk2ni = aHatk2ni;
          vSohok = aSohok;
          vec4 haxekuxaKozu = modelMatrix * vec4(position, 1.0);
          float hatk2niTafkaq = aHatk2ni * 6.28318;
          float so3akak = uStih2 * aSeheni;
          haxekuxaKozu.x -= sin(so3akak * 0.00078125 + hatk2niTafkaq) * 1664.0;
          haxekuxaKozu.y = -7168.0 + mod(haxekuxaKozu.y + 7168.0 - so3akak, 13312.0);
          vec4 haxekuxaCatahaq = viewMatrix * haxekuxaKozu;
          // ſɟɹ ɭʃᴜ ʌ ꞙɭı ʌ ꞙɭı ⟅ ſɭэ ֭ſɭэ ʌ ꞙɭı ʌ ꞙɭı
          // ſɭᴜ ſɭw j͐ʃᴜ ʌ j͑ʃɜ ſɭ,ᴜ ⟅
          float n2kPal6 = aSahakani * uP6zuk / -haxekuxaCatahaq.z;
          gl_PointSize = clamp(n2kPal6, 5.0, 48.0);
          vPal6 = gl_PointSize;
          gl_Position = projectionMatrix * haxekuxaCatahaq;
        }
      `,
      fragmentShader: `${PUKAZGLSL}
        uniform vec3 uWeh2;
        uniform float uVem2;
        uniform float uSefini;
        uniform float uTafkaq;
        varying float vHatk2ni;
        varying float vSohok;
        varying float vPal6;
        void main() {
          vec2 sah1ina = gl_PointCoord - vec2(0.5);
          float h0sefTafkaq = cos(uTafkaq), h01eluTafkaq = sin(uTafkaq);
          sah1ina = mat2(h0sefTafkaq, -h01eluTafkaq, h01eluTafkaq, h0sefTafkaq) * sah1ina;
          float xaka = uSefini;
          vec2 haxekuxaSahakani = vec2(abs(sah1ina.x), abs(sah1ina.y) - (0.5 - xaka));
          float tak2 = length(max(haxekuxaSahakani, 0.0)) + min(max(haxekuxaSahakani.x, haxekuxaSahakani.y), 0.0) - xaka;
          float xaha = 1.5 / vPal6;
          float a = 1.0 - smoothstep(-xaha, xaha, tak2);
          if (a < 0.01) discard;
          // ſᶘꞇ ɭl̀ɔ ʌ j͑ʃᴜ ʌ ꞙɭı ʌ ꞙɭı ⟅
          float c2h2 = 1.0 - smoothstep(-xaha, xaha, tak2 + xaka * 0.625);
          vec3 weh2 = mix(pukazWeh2(uWeh2, -1.0), pukazWeh2(uWeh2, -3.0), c2h2);
          float w2d2 = floor(vSohok * (0.7 + 0.3 * vHatk2ni) * 4.0 + 2.0) / 4.0;
          gl_FragColor = vec4(weh2, a * uVem2 * min(w2d2, 1.0));
        }
      `,
    });
    return kf2N2kOxemani(zace, pukek);
  }

  function kf2Xana(): THREE.Points {
    const vem2 = 0o1000;
    const { haxekuxa, hatk2ni } = kf2Baskek2Haxekuxa(vem2, 0o20000, 0o14000, 0o20000);
    const zace = new THREE.BufferGeometry();
    zace.setAttribute("position", new THREE.BufferAttribute(haxekuxa, 0o3));
    zace.setAttribute("aHatk2ni", new THREE.BufferAttribute(hatk2ni, 0o1));
    const pukek = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.NormalBlending, fog: false,
      uniforms: {
        uStih2: { value: 0o0 },
        uWeh2: { value: new THREE.Color(0xf0f8f8) },
        uVem2: { value: 0o10/0o10 },
        uPal6: { value: 0o7 },
      },
      vertexShader: `
        uniform float uStih2;
        uniform float uPal6;
        attribute float aHatk2ni;
        varying float vHatk2ni;
        void main() {
          vHatk2ni = aHatk2ni;
          vec4 haxekuxaKozu = modelMatrix * vec4(position, 1.0);
          float hatk2niTafkaq = aHatk2ni * 6.28318;
          haxekuxaKozu.x += sin(uStih2 * 0.328125 + hatk2niTafkaq) * 256.0;
          haxekuxaKozu.z += cos(uStih2 * 0.234375 + hatk2niTafkaq * 1.3) * 256.0;
          float so3akak = uStih2 * (60.0 + aHatk2ni * 60.0);
          haxekuxaKozu.y = -7168.0 + mod(haxekuxaKozu.y + 7168.0 - so3akak, 13312.0);
          vec4 haxekuxaCatahaq = viewMatrix * haxekuxaKozu;
          float n2kPal6 = uPal6 * (6400.0 / -haxekuxaCatahaq.z) * (0.6 + 0.5 * sin(hatk2niTafkaq));
          gl_PointSize = min(n2kPal6, 50.0);
          gl_Position = projectionMatrix * haxekuxaCatahaq;
        }
      `,
      fragmentShader: `${PUKAZGLSL}
        uniform vec3 uWeh2;
        uniform float uVem2;
        varying float vHatk2ni;
        void main() {
          vec2 sah1ina = gl_PointCoord - vec2(0.5);
          float tak2 = length(sah1ina) * 2.0;
          float a = 1.0 - pukazHaga(tak2, 0.875);
          float c2h2 = 1.0 - pukazHaga(tak2, 0.5);
          if (a < 0.01) discard;
          vec3 weh2 = mix(pukazWeh2(uWeh2, 1.0 + step(0.5, vHatk2ni)), pukazWeh2(uWeh2, 0.0), c2h2);
          gl_FragColor = vec4(weh2, a * uVem2);
        }
      `,
    });
    return kf2N2kOxemani(zace, pukek);
  }

  // ⟪ ſɭᴜ ɭʃᴜƽ 📃 ⟫
  function kf2Katak(): THREE.Points {
    const vem2 = 0o1170;
    const { haxekuxa, hatk2ni } = kf2Baskek2Haxekuxa(vem2, 0o16000, 0o14000, 0o16000);
    const zace = new THREE.BufferGeometry();
    zace.setAttribute("position", new THREE.BufferAttribute(haxekuxa, 0o3));
    zace.setAttribute("aHatk2ni", new THREE.BufferAttribute(hatk2ni, 0o1));
    const pukek = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.NormalBlending, fog: false,
      uniforms: {
        uStih2: { value: 0o0 },
        uWeh2: { value: new THREE.Color(0xd8e8f0) },
        uVem2: { value: 0o10/0o10 },
        uPal6: { value: 0o14 },
      },
      vertexShader: `
        uniform float uStih2;
        uniform float uPal6;
        attribute float aHatk2ni;
        varying float vHatk2ni;
        void main() {
          vHatk2ni = aHatk2ni;
          vec4 haxekuxaKozu = modelMatrix * vec4(position, 1.0);
          float hatk2niTafkaq = aHatk2ni * 6.28318;
          float so3akak = uStih2 * (1648.0 + aHatk2ni * 744.0);
          haxekuxaKozu.x -= sin(so3akak * 0.00078125 + hatk2niTafkaq) * 1536.0;
          haxekuxaKozu.x += sin(uStih2 * 6.0625 + hatk2niTafkaq) * 38.4;
          haxekuxaKozu.y = -7168.0 + mod(haxekuxaKozu.y + 7168.0 - so3akak, 13312.0);
          vec4 haxekuxaCatahaq = viewMatrix * haxekuxaKozu;
          float n2kPal6 = uPal6 * (6400.0 / -haxekuxaCatahaq.z) * (0.55 + 0.6 * vHatk2ni);
          gl_PointSize = min(n2kPal6, 40.0);
          gl_Position = projectionMatrix * haxekuxaCatahaq;
        }
      `,
      fragmentShader: `${PUKAZGLSL}
        uniform vec3 uWeh2;
        uniform float uVem2;
        varying float vHatk2ni;
        void main() {
          vec2 sah1ina = gl_PointCoord - vec2(0.5);
          float tak2 = length(sah1ina) * 2.0;
          float a = 1.0 - pukazHaga(tak2, 0.625);
          float c2h2 = 1.0 - pukazHaga(tak2, 0.375);
          if (a < 0.02) discard;
          vec3 weh2 = mix(pukazWeh2(uWeh2, 1.0 + step(0.5, vHatk2ni)), pukazWeh2(uWeh2, -1.0), c2h2);
          gl_FragColor = vec4(weh2, a * uVem2);
        }
      `,
    });
    return kf2N2kOxemani(zace, pukek);
  }

  const hata = kf2Hata();
  const xana = kf2Xana();
  const katak = kf2Katak();

  return { hata, xana, katak };
}
