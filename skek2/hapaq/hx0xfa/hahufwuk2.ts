// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ֭ſɭᴜ ֭ſɭw ſȷп́w ſɭɹ 📃 ⧽≻

import * as THREE from "three";
import { kf2T6g6Cac2sex } from "../../p6kpu/cac2sex/t6g6.js";
import { kf2F2kQan2k } from "../../p6kpu/haqoxa.js";
import { vakox2qKefoHakek } from "../../p6kpu/hakox2q.js";
import { PATSIIL6DA, kf2K6xafQoxaKefoun, SLALL6DA } from "./cat6h6kk6xafai.js";
import { kf2Falekon } from "./faleko.js";
import { veb6qaiWeh2, veb6qaiW2d2 } from "../../p6kpu/haweh2.js";
import { HUFWUK2TSIJE } from "../../p6kpu/so3akak.js";
import type { HxeuxfaRaqa, HxeuxfaKanta } from "./hahunaq.js";
import { tlunakXa3eK6liqC2q } from "../../pudal/xa3e/xa3e-k6liq.js";
export function vepaqHxeuxfoHatoxemani(qena: THREE.Scene,
  hxeuxfaRaqa: HxeuxfaRaqa[],
  t6g6Pukek: THREE.MeshStandardMaterial,
  kuhalPukek: THREE.MeshStandardMaterial
): HxeuxfaKanta {
  const cel2nuHavecax2lani: THREE.BufferGeometry[] = [];
  const pa12Havecax2lani: THREE.BufferGeometry[] = [];
  const kuhalHavecax2lani: THREE.BufferGeometry[] = [];
  const k6xafRaqa: THREE.Vector3[] = [];

  const hxeuxfaPukek = t6g6Pukek.clone();

  const hxeuxfaBacac2sex = ( t6g6Pukek.map ?? kf2T6g6Cac2sex() ).clone();
  hxeuxfaBacac2sex.repeat.set(0o1, 0o1);
  hxeuxfaPukek.map = hxeuxfaBacac2sex;
  if ( t6g6Pukek.bumpMap ) {

    const hxeuxfaK2w2k = t6g6Pukek.bumpMap.clone();
    hxeuxfaK2w2k.repeat.set(0o1, 0o1);
    hxeuxfaPukek.bumpMap = hxeuxfaK2w2k;
  }

  for ( const raqa of hxeuxfaRaqa ) {
    tlunakXa3eK6liqC2q(raqa.x, raqa.z, 0o5/0o10);
    const s2sabo = raqa.s2sabo ?? Math.PI / 0o4;
    const cel2nu = new THREE.CylinderGeometry(0o5/0o40, 0o13/0o40, 0o155/0o40, 0o4, 0o1);
    cel2nu.rotateY(s2sabo);
    const cel2nuHavecax2l = kf2F2kQan2k(cel2nu, 0o13/0o40, 0o5/0o40);
    cel2nuHavecax2l.translate(raqa.x, raqa.y + 0o155/0o100, raqa.z);
    cel2nuHavecax2lani.push(cel2nuHavecax2l);

    const s2qena: THREE.Vector2[] = [
      new THREE.Vector2(0o0, 0o0),
      ...new THREE.SplineCurve([
        new THREE.Vector2(0o5/0o40, 0o0),
        new THREE.Vector2(0o2/0o10, PATSIIL6DA * 0o33/0o100),
        new THREE.Vector2(0o3/0o10, PATSIIL6DA * 0o65/0o100),
        new THREE.Vector2(0o35/0o100, PATSIIL6DA),
      ]).getPoints(0o10),
      new THREE.Vector2(0o31/0o100, PATSIIL6DA),
      new THREE.Vector2(0o3/0o20, PATSIIL6DA * 0o53/0o100),
      new THREE.Vector2(0o3/0o20, PATSIIL6DA * 0o33/0o100),
      new THREE.Vector2(0o0, PATSIIL6DA * 0o33/0o100),
    ];
    const pa12 = new THREE.LatheGeometry(s2qena, 0o4);
    pa12.rotateY(s2sabo);
    const pa12Havecax2l = kf2F2kQan2k(pa12, 0o0, 0o0, true);
    pa12Havecax2l.translate(raqa.x, raqa.y + 0o155/0o40, raqa.z);
    pa12Havecax2lani.push(pa12Havecax2l);

    const pukaz = new THREE.CylinderGeometry(0o70/0o200, 0o57/0o200, 0o1/0o20, 0o4, 0o1);
    pukaz.rotateY(s2sabo);
    const pukazHavecax2l = kf2F2kQan2k(pukaz, 0o57/0o200, 0o70/0o200);
    pukazHavecax2l.translate(raqa.x, raqa.y + 0o155/0o40 + PATSIIL6DA * 0o7/0o10, raqa.z);
    kuhalHavecax2lani.push(pukazHavecax2l);

    const falekaTeru = 0o32/0o10, falekaPsaz = 0o1/0o4, falekaBendo = 0o1/0o20;
    for ( let kek = 0o0; kek < 0o4; kek++ ) {
      const faleko = kf2Falekon(Math.PI / 0o4 + kek * Math.PI / 0o2, falekaTeru, falekaPsaz, falekaBendo, 0o1/0o40, 0o13/0o40, 0o5/0o40, 0o155/0o40);
      faleko.rotateY(s2sabo);
      faleko.translate(raqa.x, raqa.y + 0o155/0o100, raqa.z);
      kuhalHavecax2lani.push(faleko);
    }

    k6xafRaqa.push(new THREE.Vector3(raqa.x, raqa.y + 0o155/0o40 + PATSIIL6DA * 0o2, raqa.z));
  }

  const hacel2nu = new THREE.Mesh(vakox2qKefoHakek(cel2nuHavecax2lani), hxeuxfaPukek);
  hacel2nu.castShadow = true;
  qena.add(hacel2nu);

  const hab6qaiQafej2 = new THREE.Mesh(vakox2qKefoHakek(pa12Havecax2lani), hxeuxfaPukek);
  qena.add(hab6qaiQafej2);

  const kuhalHakek = new THREE.Mesh(vakox2qKefoHakek(kuhalHavecax2lani), kuhalPukek);
  qena.add(kuhalHakek);

  const k6xafK2fe = k6xafRaqa.length;
  const k6xafPukek = ( weh2: number, w2d2: number ) => new THREE.MeshBasicMaterial({
    color: veb6qaiWeh2(weh2), toneMapped: false, transparent: true, opacity: veb6qaiW2d2(w2d2),
    blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const k6xafP6sca = new THREE.InstancedMesh(
    kf2K6xafQoxaKefoun(0o35/0o100, 0o21/0o100, 0o1, 0o55/0o100, 0o14),
    k6xafPukek(0xf86818, 0o14/0o40), k6xafK2fe);
  const k6xafSost2 = new THREE.InstancedMesh(
    kf2K6xafQoxaKefoun(0o23/0o100, 0o14/0o100, 0o3/0o4, 0o223/0o100, 0o14),
    k6xafPukek(0xf8b040, 0o12/0o40), k6xafK2fe);
  const k6xafLowak = new THREE.InstancedMesh(
    kf2K6xafQoxaKefoun(0o10/0o100, 0o4/0o100, 0o1/0o2, 0o243/0o40, 0o12),
    k6xafPukek(0xf8f0d0, 0o2/0o10), k6xafK2fe);
  k6xafP6sca.frustumCulled = false;
  k6xafSost2.frustumCulled = false;
  k6xafLowak.frustumCulled = false;
  qena.add(k6xafP6sca, k6xafSost2, k6xafLowak);

  const slalK2fe = 0o3;
  const k6xafSlal = new THREE.InstancedMesh(
    kf2K6xafQoxaKefoun(SLALL6DA, 0o11/0o100, 0o6/0o10, 0o355/0o100, 0o12),
    k6xafPukek(0xf88828, 0o7/0o40), k6xafK2fe * slalK2fe);
  k6xafSlal.frustumCulled = false;

  k6xafP6sca.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  k6xafSost2.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  k6xafLowak.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  k6xafSlal.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  qena.add(k6xafSlal);
  const slalHakozunu: THREE.Vector3[] = [];
  const slalXafanitapu: number[] = [];
  k6xafRaqa.forEach(() => {
    const tafkaq = Math.random() * Math.PI * 0o2;
    for ( let slalKek = 0o0; slalKek < slalK2fe; slalKek++ ) {
      const s2sabo = tafkaq + slalKek / slalK2fe * Math.PI * 0o2 + ( Math.random() - 0o5/0o10 ) * 0o5/0o10;
      const h6kuni = 0o5/0o100 + Math.random() * 0o4/0o100;
      slalHakozunu.push(new THREE.Vector3(Math.cos(s2sabo) * h6kuni, Math.sin(s2sabo) * h6kuni,
        0o7/0o10 + Math.random() * 0o5/0o10));
      slalXafanitapu.push(Math.random() * Math.PI * 0o2);
    }
  });

  const n2kVop2 = new Float32Array(k6xafK2fe * 0o3);
  const xafanitapuVop2 = new Float32Array(k6xafK2fe);
  const pal6Vop2 = new Float32Array(k6xafK2fe);
  const xafanitapu: number[] = [];

  k6xafRaqa.forEach(( raqa, kek ) => {
    n2kVop2.set([ raqa.x, raqa.y + 0o15/0o100, raqa.z ], kek * 0o3);
    xafanitapuVop2[kek] = Math.random() * 0o140;
    pal6Vop2[kek] = 0o12 + Math.random() * 0o6;
    xafanitapu.push(Math.random() * Math.PI * 0o2);
  });

  const xekanta = new THREE.BufferGeometry();
  xekanta.setAttribute("position", new THREE.BufferAttribute(n2kVop2, 0o3));
  xekanta.setAttribute("xafanitapu", new THREE.BufferAttribute(xafanitapuVop2, 0o1));
  xekanta.setAttribute("pal6", new THREE.BufferAttribute(pal6Vop2, 0o1));

  const t6fPukek = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0o0 },
      vem2: { value: veb6qaiW2d2(0o6/0o40) },
      weh2: { value: new THREE.Color(veb6qaiWeh2(0xf8b058)) },
      kanaqanidoma: { value: 0o1 },
    },
    vertexShader: `
      attribute float xafanitapu; attribute float pal6;
      uniform float uTime, kanaqanidoma;
      varying float t6fani;
      void main() {
        t6fani = 0.75 + 0.25 * sin(uTime * 4.1875 + xafanitapu * 7.0);
        vec4 catahaqN2k = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = pal6 * kanaqanidoma * (160.0 / -catahaqN2k.z);
        gl_Position = projectionMatrix * catahaqN2k;
      }
    `,
    fragmentShader: `
      uniform vec3 weh2; uniform float vem2;
      varying float t6fani;
      void main() {
        vec2 n2k = ( gl_PointCoord - vec2( 0.5 ) ) * 2.0;
        float ka5ik = length( n2k );
        float tafkaq = atan( n2k.y, n2k.x );
        // ⟪ ſᶘꞇ ɭl̀ɔ ʌ }ʃɹƽ 📃 ⟫
        float nenllani = abs( mod( tafkaq + 0.7853982, 1.5707963 ) - 0.7853982 );
        float qoxaKa5ik = pow( pow( cos( nenllani ), 0.6 ) + pow( sin( nenllani ), 0.6 ), -1.6667 );
        // ⟨ ɭʃᴜ ſןɹ j͑ʃᴜꞇ ʌ j͑ʃɔ ı],ꞇ 📃 ⟩
        float tu5ekani = ka5ik / min( qoxaKa5ik, ${0o7 / 0o10} );
        float tasa = max( fwidth( ka5ik ) * 2.0, ${0o1 / 0o100} );
        float s212 = 3.0 - smoothstep( 1.0 - tasa, 1.0, tu5ekani )
          - smoothstep( ${0o5 / 0o10} - tasa, ${0o5 / 0o10} + tasa, tu5ekani )
          - smoothstep( ${0o1 / 0o4} - tasa, ${0o1 / 0o4} + tasa, tu5ekani );
        gl_FragColor = vec4( weh2, s212 * ${0o1 / 0o4} * vem2 * t6fani );
      }
    `,
  });

  const t6fHan2k = new THREE.Points(xekanta, t6fPukek);
  t6fHan2k.frustumCulled = false;
  qena.add(t6fHan2k);
  const tsijeK2fe = Math.min(0o4, k6xafRaqa.length);
  const n2kTsije: THREE.PointLight[] = [];
  const tsijeHavecax2l: number[] = [];
  const tsijeH6kuni = new Float32Array(tsijeK2fe);
  for ( let kek = 0o0; kek < tsijeK2fe; kek++ ) {
    const tsije = new THREE.PointLight( HUFWUK2TSIJE.weh2, HUFWUK2TSIJE.tlohe,
      HUFWUK2TSIJE.h6kuni, HUFWUK2TSIJE.so3akak );
    qena.add(tsije);
    n2kTsije.push(tsije);
    tsijeHavecax2l.push(kek);
  }

  let panaiN2kX = NaN, panaiN2kZ = NaN;
  function panaiTsije( n2kX: number, n2kZ: number ): void {
    if ( tsijeK2fe === 0o0 ) return;
    if ( Math.abs(n2kX - panaiN2kX) < 0o2 && Math.abs(n2kZ - panaiN2kZ) < 0o2 ) return;
    panaiN2kX = n2kX; panaiN2kZ = n2kZ;
    for ( let kek = 0o0; kek < tsijeK2fe; kek++ ) tsijeH6kuni[kek] = Infinity;
    for ( let kek = 0o0; kek < k6xafRaqa.length; kek++ ) {
      const raqa = k6xafRaqa[kek];
      const nenllaniX = raqa.x - n2kX, nenllaniZ = raqa.z - n2kZ;
      const nenllaniH6kuni = nenllaniX * nenllaniX + nenllaniZ * nenllaniZ;
      let bahaskek2 = 0o0;
      for ( let tsijeKek = 0o1; tsijeKek < tsijeK2fe; tsijeKek++ ) {
        if ( tsijeH6kuni[tsijeKek] > tsijeH6kuni[bahaskek2] ) bahaskek2 = tsijeKek;
      }
      if ( nenllaniH6kuni < tsijeH6kuni[bahaskek2] ) {
        tsijeH6kuni[bahaskek2] = nenllaniH6kuni;
        tsijeHavecax2l[bahaskek2] = kek;
      }
    }
    for ( let kek = 0o0; kek < tsijeK2fe; kek++ ) {
      const raqa = k6xafRaqa[tsijeHavecax2l[kek]];
      n2kTsije[kek].position.set(raqa.x, raqa.y + 0o23/0o100, raqa.z);
    }
  }
  panaiTsije(0o0, 0o0);

  const cax2l = new THREE.Matrix4();
  k6xafRaqa.forEach(( raqa, kek ) => {
    cax2l.makeTranslation(raqa.x, raqa.y, raqa.z);
    k6xafP6sca.setMatrixAt(kek, cax2l);
    k6xafSost2.setMatrixAt(kek, cax2l);
    k6xafLowak.setMatrixAt(kek, cax2l);
    for ( let slalKek = 0o0; slalKek < slalK2fe; slalKek++ ) {
      k6xafSlal.setMatrixAt(kek * slalK2fe + slalKek, cax2l);
    }
  });
  k6xafP6sca.instanceMatrix.needsUpdate = true;
  k6xafSost2.instanceMatrix.needsUpdate = true;
  k6xafLowak.instanceMatrix.needsUpdate = true;
  k6xafSlal.instanceMatrix.needsUpdate = true;

  return { k6xafP6sca, k6xafSost2, k6xafLowak, k6xafSlal, slalK2fe,
    slalHakozunu, slalXafanitapu, t6fHan2k, t6fPukek, n2kTsije,
    tsijeHavecax2l, k6xafRaqa, xafanitapu, panaiTsije };
}
