// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ꞁȷ̀ɜ ŋᷠɀƣ̋ᴜ ꝛ̗ j͐ʃɔ ſᶘᴜ 📃 ⧽≻

import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { so3akakSrgbJS, SO3AKAKTAJ2, HUFWUK2TSIJE, ku1oPufosakanSotlakak,
  kf2SotlakakUnihaqoxan, c2kSotlakakUnihaqoxan, kf2K2fcakukC2c2k, kf2QatsiikeCana,
  type SotlakakKu1o } from "../../skek2/p6kpu/1ije.js";
import { kf2K6xafQoxaKefoun } from "../../skek2/hapaq/hx0xfa/cat6h6kk6xafai.js";
import { veb6qaiWeh2, veb6qaiW2d2, hunanuWeh2, weh2Ruva }
  from "../../skek2/p6kpu/haweh2.js";
import { kfe, hakfe, kuns2bana2d } from "../cas2tas/dom.js";
import { tboBar6q } from "../../kanta/k2fe/s2cax2l.js";

ku1oPufosakanSotlakak();
const unuhaqoxa = kf2SotlakakUnihaqoxan();

// ⟪ ſɭᴜ ſןᴜ 📷 ⟫
const p2t6zo = kfe<HTMLCanvasElement>( "hunanuVop2" );
const k2fcakuk = new THREE.WebGLRenderer({ canvas: p2t6zo, antialias: true,
  preserveDrawingBuffer: true, powerPreference: "high-performance" });
kf2K2fcakukC2c2k( k2fcakuk, { hahunanu: true, hunanuHunaq: THREE.PCFShadowMap,
  pikslaVem2: Math.min( devicePixelRatio, 0o2 ) } );

const qena = new THREE.Scene();
qena.background = new THREE.Color( 0x181828 );
qena.fog = new THREE.FogExp2( 0x181828, 0o1/0o1000 );

const qatsiike = kf2QatsiikeCana( qena, k2fcakuk, { vem2: 0o1/0o40 } );

const catahaq = new THREE.PerspectiveCamera( 0o62, 0o1, 0o1/0o10, 0o1000 );
catahaq.position.set( 0o20, 0o12, 0o22 );
const hakama = new OrbitControls( catahaq, p2t6zo );
hakama.target.set( 0o0, 0o3, 0o0 );
hakama.enableDamping = true;
hakama.dampingFactor = 0o1/0o12;
hakama.minDistance = 0o3;
hakama.maxDistance = 0o106;
hakama.maxPolarAngle = Math.PI * 0o37/0o100;

const hemiTsije = new THREE.HemisphereLight( 0xc8d8e8, 0x383028, 0o1/0o25 );
qena.add( hemiTsije );
const suna = new THREE.DirectionalLight( 0xf8e8c8, 0o0 );
suna.position.set( 0o30, 0o50, 0o20 );
qena.add( suna );
const TAGAFONO = new THREE.Color( 0x78a8c0 );
const KREPUSKAFONO = new THREE.Color( 0x181828 );

// ⟪ ſɭɜ ſɭᴜ 🧱 ⟫
function lumitaPukek( hasukf2qani: THREE.MeshStandardMaterialParameters ): THREE.MeshStandardMaterial {
  return c2kSotlakakUnihaqoxan( new THREE.MeshStandardMaterial( hasukf2qani ), unuhaqoxa );
}

const mut6q = new THREE.Mesh( new THREE.PlaneGeometry( 0o170, 0o170 ),
  lumitaPukek({ color: 0x888078, roughness: 0o37/0o40, metalness: 0o0 }) );
mut6q.rotation.x = -Math.PI / 0o2;
mut6q.receiveShadow = true;
qena.add( mut6q );

const k6liqPukek = lumitaPukek({ color: 0xa89888, roughness: 0o7/0o10, metalness: 0o0 });
const k6liqA = new THREE.Mesh( new THREE.BoxGeometry( 0o44, 0o14, 0o3/0o5 ), k6liqPukek );
k6liqA.position.set( 0o0, 0o7, -0o10 );
k6liqA.castShadow = k6liqA.receiveShadow = true;
const k6liqB = new THREE.Mesh( new THREE.BoxGeometry( 0o3/0o5, 0o14, 0o44 ), k6liqPukek );
k6liqB.position.set( -0o10, 0o7, 0o0 );
k6liqB.castShadow = k6liqB.receiveShadow = true;
qena.add( k6liqA, k6liqB );

// ⟪ ſᶘɹ ſɭᴜ 🏮 ⟫
const cel2nu = new THREE.Mesh( new THREE.CylinderGeometry( 0o3/0o25, 0o17/0o50, 0o1, 0o4, 0o1 ),
  lumitaPukek({ color: 0x686058, roughness: 0o4/0o5, metalness: 0o1/0o10 }) );
cel2nu.rotation.y = Math.PI / 0o4;
cel2nu.castShadow = true;
qena.add( cel2nu );

const hateHuf = new THREE.Group();
qena.add( hateHuf );
const huf = new THREE.Mesh( new THREE.CylinderGeometry( 0o27/0o100, 0o1/0o5, 0o13/0o100, 0o4, 0o1 ),
  lumitaPukek({ color: 0xf8b058, roughness: 0o2/0o5, metalness: 0o3/0o5 }) );
huf.rotation.y = Math.PI / 0o4;
huf.castShadow = true;
hateHuf.add( huf );

const hxeuxfaPukek = ( weh2: number, k6liq: number ) => new THREE.MeshBasicMaterial({
  color: veb6qaiWeh2( weh2 ), toneMapped: false, transparent: true,
  opacity: veb6qaiW2d2( k6liq ), blending: THREE.AdditiveBlending,
  depthWrite: false, side: THREE.DoubleSide });
const hxeuxfaCa1ara = [
  new THREE.Mesh( kf2K6xafQoxaKefoun( 0o35/0o100, 0o21/0o100, 0o1, 0o55/0o100 ),
    hxeuxfaPukek( 0xf86818, 0o35/0o40 ) ),
  new THREE.Mesh( kf2K6xafQoxaKefoun( 0o23/0o100, 0o14/0o100, 0o3/0o4, 0o223/0o100 ),
    hxeuxfaPukek( 0xf8b040, 0o33/0o40 ) ),
  new THREE.Mesh( kf2K6xafQoxaKefoun( 0o10/0o100, 0o4/0o100, 0o1/0o2, 0o243/0o40 ),
    hxeuxfaPukek( 0xf8f0d0, 0o5/0o10 ) ),
];
for ( const hxeuxfa of hxeuxfaCa1ara ) { hxeuxfa.position.y = 0o3/0o10; hateHuf.add( hxeuxfa ); }

const dciPukek = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  uniforms: {
    stih2: { value: 0o0 }, k6liq: { value: veb6qaiW2d2( 0o15/0o40 ) },
    weh2: { value: new THREE.Color( veb6qaiWeh2( 0xf8b058 ) ) },
    pikslaVem2: { value: k2fcakuk.getPixelRatio() },
  },
  vertexShader: `
    attribute float ruva; attribute float pal6;
    uniform float stih2, pikslaVem2;
    varying float vPulsi;
    void main() {
      vPulsi = 0.75 + 0.25 * sin( stih2 * 9.0 + ruva * 7.0 );
      vec4 vop2Raqa = modelViewMatrix * vec4( position, 1.0 );
      gl_PointSize = pal6 * pikslaVem2 * ( 160.0 / -vop2Raqa.z );
      gl_Position = projectionMatrix * vop2Raqa;
    }
  `,
  fragmentShader: `
    uniform vec3 weh2; uniform float k6liq;
    varying float vPulsi;
    void main() {
      vec2 raqa = ( gl_PointCoord - vec2( 0.5 ) ) * 2.0;
      float sahakani = length( raqa );
      float tafkaq = atan( raqa.y, raqa.x );
      float h6kuni = abs( mod( tafkaq + 0.7853982, 1.5707963 ) - 0.7853982 );
      float kanta = pow( pow( cos( h6kuni ), 0.6 ) + pow( sin( h6kuni ), 0.6 ), -1.6667 );
      // ⟨ ɭʃᴜ ſןɹ j͑ʃᴜꞇ ʌ j͑ʃɔ ı],ꞇ 📃 ⟩
      float kanaqanidoma = sahakani / min( kanta, ${0o7 / 0o10} );
      float tasa = max( fwidth( sahakani ) * 2.0, ${0o1 / 0o100} );
      float s212 = 3.0 - smoothstep( 1.0 - tasa, 1.0, kanaqanidoma )
        - smoothstep( ${0o5 / 0o10} - tasa, ${0o5 / 0o10} + tasa, kanaqanidoma )
        - smoothstep( ${0o1 / 0o4} - tasa, ${0o1 / 0o4} + tasa, kanaqanidoma );
      gl_FragColor = vec4( weh2, s212 * ${0o1 / 0o4} * k6liq * vPulsi );
    }
  `,
});
const dciVecax2l = new THREE.BufferGeometry();
dciVecax2l.setAttribute( "position", new THREE.BufferAttribute( new Float32Array( [ 0o0, 0o2/0o5, 0o0 ] ), 0o3 ) );
dciVecax2l.setAttribute( "ruva", new THREE.BufferAttribute( new Float32Array( [ 0o0 ] ), 0o1 ) );
dciVecax2l.setAttribute( "pal6", new THREE.BufferAttribute( new Float32Array( [ 0o16 ] ), 0o1 ) );
const dciHan2k = new THREE.Points( dciVecax2l, dciPukek );
dciHan2k.frustumCulled = false;
hateHuf.add( dciHan2k );

const tsije = new THREE.PointLight( HUFWUK2TSIJE.weh2, HUFWUK2TSIJE.tlohe,
  HUFWUK2TSIJE.h6kuni, HUFWUK2TSIJE.so3akak );
tsije.castShadow = true;
tsije.shadow.mapSize.set( 0o2000, 0o2000 );
tsije.shadow.bias = -0o1/0o500;
qena.add( tsije );

const sukf2qKfe = ( ruva: string ) => kfe<HTMLInputElement>( ruva );
const ni10Kfe = ( ruva: string ) => kfe<HTMLOutputElement>( ruva );
let tsije3oheni = HUFWUK2TSIJE.tlohe;
let l6da = 0o4;
let laqasVem2 = 0o15/0o100;

const TAJ2VE3AQ: Record<string, string> = {
  tsije3oheni: String( HUFWUK2TSIJE.tlohe ), l6da: "4",
  h6kuni: String( HUFWUK2TSIJE.h6kuni ), laqasVem2: "0.15",
  tapu: String( SO3AKAKTAJ2.tapu ),
  cepu: String( SO3AKAKTAJ2.cepuTeru ),
  cepuPsaz: String( SO3AKAKTAJ2.cepuPsaz ),
  nar2sa: String( -SO3AKAKTAJ2.nar2sa ),
  kekN2k: String( 0o377 / SO3AKAKTAJ2.havem2 ),
  las: String( SO3AKAKTAJ2.las ),
};

function vefalSukf2q(): SotlakakKu1o {
  return {
    tapu: unuhaqoxa.tapu.value, cepuTeru: unuhaqoxa.cepuTeru.value,
    cepuPsaz: unuhaqoxa.cepuPsaz.value, nar2sa: unuhaqoxa.nar2sa.value,
    havem2: unuhaqoxa.vem2.value, las: unuhaqoxa.las.value,
    s2karanu: unuhaqoxa.s2karanu.value,
  };
}

function k2reiQa12te(): void {
  hemiTsije.intensity = 0o1/0o25 + laqasVem2;
  suna.intensity = laqasVem2 * 0o7/0o10;
  const qa12teWeh2 = KREPUSKAFONO.clone().lerp( TAGAFONO, laqasVem2 );
  qena.background = qa12teWeh2;
  ( qena.fog as THREE.FogExp2 ).color.copy( qa12teWeh2 );
  qatsiike.tlak2({ teru: qa12teWeh2, sost2: qa12teWeh2, psaz: qa12teWeh2, vem2: 0o1/0o40 });
}

function k2fQox2n2k(): void {
  const qox2n2kP2t6zo = kfe<HTMLCanvasElement>( "hunanuQox2n2k" );
  const qox2n2kK2fe = kuns2bana2d( qox2n2kP2t6zo );
  const pikslaVem2 = Math.min( devicePixelRatio, 0o2 );
  const k2feVahakani = qox2n2kP2t6zo.clientWidth || 0o1200;
  const k2feL6da = Math.round( k2feVahakani * 0o11/0o20 );
  qox2n2kP2t6zo.width = Math.round( k2feVahakani * pikslaVem2 );
  qox2n2kP2t6zo.height = Math.round( k2feL6da * pikslaVem2 );
  qox2n2kK2fe.setTransform( pikslaVem2, 0o0, 0o0, pikslaVem2, 0o0, 0o0 );
  qox2n2kK2fe.fillStyle = "#101010";
  qox2n2kK2fe.fillRect( 0o0, 0o0, k2feVahakani, k2feL6da );

  const tapuK2fe = 0o54, raqaK2fe = 0o20, tapuPal6 = 0o34, cepuPal6 = 0o42;
  const qox2n2kVahakani = k2feVahakani - tapuK2fe - raqaK2fe;
  const qox2n2kL6da = k2feL6da - tapuPal6 - cepuPal6;
  const h6kuniPlosteq = tsije.distance;
  const haskek2L6da = l6da + 0o3/0o10;
  const sukf2q = vefalSukf2q();

  qox2n2kK2fe.font = "10px monospace";
  qox2n2kK2fe.textAlign = "right";
  for ( let kek = 0o0; kek <= 0o377; kek += 0o20 ) {
    const k2feY = tapuPal6 + qox2n2kL6da * ( 0o1 - kek / 0o377 );
    qox2n2kK2fe.strokeStyle = kek % 0o100 === 0o0 ? "#383838" : "#202020";
    qox2n2kK2fe.lineWidth = 0o1;
    qox2n2kK2fe.beginPath(); qox2n2kK2fe.moveTo( tapuK2fe, k2feY ); qox2n2kK2fe.lineTo( k2feVahakani - raqaK2fe, k2feY ); qox2n2kK2fe.stroke();
    qox2n2kK2fe.fillStyle = "#888888";
    qox2n2kK2fe.fillText( "0x" + kek.toString( 0o20 ).padStart( 0o2, "0" ), tapuK2fe - 0o6, k2feY + 0o3 );
  }
// ⟨ ſɭэ ֭ſɭэ 📃 ⟩
  qox2n2kK2fe.textAlign = "center";
  qox2n2kK2fe.fillStyle = "#888888";
  for ( let h6kuni = 0o0; h6kuni <= h6kuniPlosteq; h6kuni += Math.max( 0o1, Math.round( h6kuniPlosteq / 0o10 ) ) ) {
    const k2feX = tapuK2fe + qox2n2kVahakani * ( h6kuni / h6kuniPlosteq );
    qox2n2kK2fe.fillText( String( h6kuni ), k2feX, k2feL6da - cepuPal6 + 0o24 );
  }
  qox2n2kK2fe.fillText( "֭ſɭэ ſɭw }ʃꞇ ʌ ſᶘɔ ɭl̀ɹȝ", tapuK2fe + qox2n2kVahakani / 0o2, k2feL6da - 0o6 );

  const tboK2feY = ( so3akak: number ) => tapuPal6 + qox2n2kL6da * ( 0o1 - Math.max( 0o0, Math.min( 0o1, so3akak ) ) );

// ⟨ ſɭᴜ ſןᴜ 📃 ⟩
  qox2n2kK2fe.strokeStyle = "#58a8f8";
  qox2n2kK2fe.lineWidth = 0o1;
  qox2n2kK2fe.beginPath();
  for ( let kek = 0o0; kek <= qox2n2kVahakani; kek++ ) {
    const so3akak = so3akakSrgbJS( kek / qox2n2kVahakani * h6kuniPlosteq, haskek2L6da, h6kuniPlosteq, 0o2, { ...sukf2q, s2karanu: 0o0 } );
    const k2feX = tapuK2fe + kek, k2feY = tboK2feY( so3akak );
    if ( kek === 0o0 ) qox2n2kK2fe.moveTo( k2feX, k2feY ); else qox2n2kK2fe.lineTo( k2feX, k2feY );
  }
  qox2n2kK2fe.stroke();

// ⟨ ſןɔ˞ᴜƴ 📃 ⟩
  if ( sukf2q.s2karanu > 0o0 ) {
    qox2n2kK2fe.beginPath();
    for ( let kek = 0o0; kek <= qox2n2kVahakani; kek++ ) {
      const so3akak = so3akakSrgbJS( kek / qox2n2kVahakani * h6kuniPlosteq, haskek2L6da, h6kuniPlosteq, 0o2, sukf2q );
      const k2feX = tapuK2fe + kek, k2feY = tboK2feY( so3akak );
      if ( kek === 0o0 ) qox2n2kK2fe.moveTo( k2feX, k2feY ); else qox2n2kK2fe.lineTo( k2feX, k2feY );
    }
    qox2n2kK2fe.lineTo( tapuK2fe + qox2n2kVahakani, tapuPal6 + qox2n2kL6da );
    qox2n2kK2fe.lineTo( tapuK2fe, tapuPal6 + qox2n2kL6da );
    qox2n2kK2fe.closePath();
    qox2n2kK2fe.fillStyle = "rgba(248,152,56,0.16)";
    qox2n2kK2fe.fill();
    qox2n2kK2fe.beginPath();
    for ( let kek = 0o0; kek <= qox2n2kVahakani; kek++ ) {
      const so3akak = so3akakSrgbJS( kek / qox2n2kVahakani * h6kuniPlosteq, haskek2L6da, h6kuniPlosteq, 0o2, sukf2q );
      const k2feX = tapuK2fe + kek, k2feY = tboK2feY( so3akak );
      if ( kek === 0o0 ) qox2n2kK2fe.moveTo( k2feX, k2feY ); else qox2n2kK2fe.lineTo( k2feX, k2feY );
    }
    qox2n2kK2fe.strokeStyle = "#f89838";
    qox2n2kK2fe.lineWidth = 0o2;
    qox2n2kK2fe.stroke();
  }

// ⟨ ſɭэ ᶗ‹ 📃 ⟩
  qox2n2kK2fe.textAlign = "left";
  qox2n2kK2fe.fillStyle = "#f8b058";
  qox2n2kK2fe.font = "12px monospace";
  qox2n2kK2fe.fillText( "j͑ʃ'ɔ ſןᴜ ɭʃэ -101010", tapuK2fe, 0o24 );
  qox2n2kK2fe.textAlign = "right";
  qox2n2kK2fe.fillStyle = "#58a8f8";
  qox2n2kK2fe.fillText( "ı],ᴜ ֭ſɭᴜ", k2feVahakani - raqaK2fe, 0o24 );
}

function tlak2K2feHaskek2(): void {
  const sukf2q = vefalSukf2q();
  const kekN2k = Math.round( 0o377 / sukf2q.havem2 );
  const weh2Ca1ara = Array.from({ length: 0o6 }, ( _, kek ) => weh2Ruva( hunanuWeh2( 0xf8f8f8, kek ) ) );
  const k2feCa1ara = [
    `j͑ʃ'ɔ ſןᴜ ɭʃэ ${kekN2k} · ſᶘɹ ɭʃᴜ }ʃꞇ ${sukf2q.las.toFixed( 0o2 )}`,
    `ɭʃᴜ ſןw ${sukf2q.tapu.toFixed( 0o2 )} · ſɟɔ ſןw ${sukf2q.cepuTeru.toFixed( 0o2 )} / ${sukf2q.cepuPsaz.toFixed( 0o3 )}`,
    `}ʃᴜ ɽ͑ʃ'ɹ j͑ʃᴜ ${sukf2q.nar2sa.toFixed( 0o1 )} · ֭ſɭэ ſɭw }ʃꞇ ${tsije.distance}`,
    weh2Ca1ara.join( " → " ),
  ];
  kfe( "haskek2K2fe" ).textContent = k2feCa1ara.join( "\n" );
}

// ⟪ ſɭэ ᶗ‹ 🔄 ⟫
function tlak2Sukf2q(): void {
  unuhaqoxa.tapu.value = Number( sukf2qKfe( "tapu" ).value );
  unuhaqoxa.cepuTeru.value = Number( sukf2qKfe( "cepu" ).value );
  unuhaqoxa.cepuPsaz.value = Number( sukf2qKfe( "cepuPsaz" ).value );
  unuhaqoxa.nar2sa.value = -Number( sukf2qKfe( "nar2sa" ).value );
  const kekN2k = Number( sukf2qKfe( "kekN2k" ).value );
  unuhaqoxa.vem2.value = 0o377 / kekN2k;
  unuhaqoxa.las.value = Number( sukf2qKfe( "las" ).value );
  unuhaqoxa.s2karanu.value = sukf2qKfe( "s2karanu" ).checked ? 0o1 : 0o0;
  tsije3oheni = Number( sukf2qKfe( "tsije3oheni" ).value );
  l6da = Number( sukf2qKfe( "l6da" ).value );
  laqasVem2 = Number( sukf2qKfe( "laqasVem2" ).value );
  tsije.distance = Number( sukf2qKfe( "h6kuni" ).value );

  ni10Kfe( "tsije3oheniVop2" ).textContent = tsije3oheni.toFixed( 0o1 );
  ni10Kfe( "l6daVop2" ).textContent = l6da.toFixed( 0o1 );
  ni10Kfe( "h6kuniVop2" ).textContent = String( tsije.distance );
  ni10Kfe( "laqasVem2Vop2" ).textContent = laqasVem2.toFixed( 0o2 );
  ni10Kfe( "tapuVop2" ).textContent = unuhaqoxa.tapu.value.toFixed( 0o2 );
  ni10Kfe( "cepuVop2" ).textContent = unuhaqoxa.cepuTeru.value.toFixed( 0o2 );
  ni10Kfe( "cepuPsazVop2" ).textContent = unuhaqoxa.cepuPsaz.value.toFixed( 0o3 );
  ni10Kfe( "nar2saVop2" ).textContent = ( -unuhaqoxa.nar2sa.value ).toFixed( 0o1 );
  ni10Kfe( "kekN2kVop2" ).textContent = String( kekN2k );
  ni10Kfe( "lasVop2" ).textContent = unuhaqoxa.las.value.toFixed( 0o2 );

  hateHuf.position.y = l6da;
  cel2nu.scale.y = l6da;
  cel2nu.position.y = l6da / 0o2;
  tsije.position.set( 0o0, l6da + 0o3/0o10, 0o0 );
  k2reiQa12te();
  k2fQox2n2k();
  tlak2K2feHaskek2();
}

for ( const ruva of Object.keys( TAJ2VE3AQ ) )
  sukf2qKfe( ruva ).addEventListener( "input", tlak2Sukf2q );
sukf2qKfe( "s2karanu" ).addEventListener( "input", tlak2Sukf2q );

// ⟨ ſɭэ ᶗ‹ 📃 ⟩
function s2tosaxSukf2q(): void {
  for ( const [ ruva, vepaq ] of Object.entries( TAJ2VE3AQ ) ) sukf2qKfe( ruva ).value = vepaq;
  sukf2qKfe( "s2karanu" ).checked = true;
  tlak2Sukf2q();
}
kfe( "s2tosax" ).addEventListener( "click", s2tosaxSukf2q );

const SAKXOVE3AQ: Record<string, [ number, number ]> = {
  tsije3oheni: [ 0o4, 0o40 ], l6da: [ 0o5/0o2, 0o7 ], h6kuni: [ 0o20, 0o54 ],
  laqasVem2: [ 0o0, 0o3/0o5 ], tapu: [ 0o2/0o5, 0o13/0o10 ],
  cepu: [ 0o4/0o5, 0o7/0o2 ], cepuPsaz: [ 0o3/0o10, 0o3/0o2 ],
  nar2sa: [ 0o1/0o2, 0o5 ], kekN2k: [ 0o10, 0o34 ], las: [ 0o1/0o25, 0o3/0o5 ],
};
kfe( "sakxo" ).addEventListener( "click", () => {
  for ( const [ ruva, [ puf2, plosteq ] ] of Object.entries( SAKXOVE3AQ ) ) {
    const vepaq = puf2 + Math.random() * ( plosteq - puf2 );
    sukf2qKfe( ruva ).value = ruva === "kekN2k" ? String( Math.round( vepaq ) ) : vepaq.toFixed( 0o2 );
  }
  sukf2qKfe( "s2karanu" ).checked = true;
  tlak2Sukf2q();
} );

// ⟨ ſɭᴜ ſןᴜ 📃 ⟩
kfe( "bana" ).addEventListener( "click", () => {
  k2fcakuk.render( qena, catahaq );
  p2t6zo.toBlob( ( vepaq ) => {
    if ( !vepaq ) return;
    const ruva = URL.createObjectURL( vepaq );
    const hazaceKfe = document.createElement( "a" );
    hazaceKfe.href = ruva;
    hazaceKfe.download = "1ale1a-hunanu.png";
    hazaceKfe.click();
    setTimeout( () => URL.revokeObjectURL( ruva ), tboBar6q( 0o106 / 0o100 ) );
  }, "image/png" );
} );

// ⟪ ſɭᴜ ſןᴜ 📏 ⟫
function kf2P2t6zoVahakani(): void {
  k2fcakuk.setSize( innerWidth, innerHeight, false );
  catahaq.aspect = innerWidth / innerHeight;
  catahaq.updateProjectionMatrix();
  k2fQox2n2k();
}
addEventListener( "resize", kf2P2t6zoVahakani );

// ⟪ ſɭᴜ ſןᴜ 🎞️ ⟫
k2fcakuk.setAnimationLoop( ( stih2 ) => {
  hakama.update();
  const stih2Sek = stih2 / 0o1000;
  const pulsi = 0o17/0o20 + 0o3/0o20 * Math.sin( stih2Sek * 0o11 ) * Math.sin( stih2Sek * 0o47/0o10 );
  tsije.intensity = tsije3oheni * pulsi;
  hxeuxfaCa1ara.forEach( ( hxeuxfa, ruva ) => {
    const pal6 = 0o1 + 0o3/0o25 * Math.sin( stih2Sek * 0o7 + ruva * 0o2 );
    hxeuxfa.scale.set( pal6, 0o1 + 0o14/0o100 * Math.sin( stih2Sek * 0o6 + ruva ), pal6 );
  } );
  dciPukek.uniforms.stih2.value = stih2Sek;
  k2fcakuk.render( qena, catahaq );
} );

kf2P2t6zoVahakani();
s2tosaxSukf2q();

const VulaCax2lTlaq = "hunanu-vula-cax2l";
const vulaKek = hakfe<HTMLButtonElement>( "#vula > button[data-vula-tabo]" );
const vulaKubaKek = hakfe<HTMLElement>( "#vula > [data-vula-panel]" );
let suplelaiVulaS2k61o = -0o1;
try {
  const tlaqVop2 = localStorage.getItem( VulaCax2lTlaq );
  if ( tlaqVop2 !== null ) {
    const vulaS2k61o = Number( tlaqVop2 );
    if ( Number.isInteger( vulaS2k61o ) && vulaS2k61o >= 0o0 && vulaS2k61o < vulaKek.length ) suplelaiVulaS2k61o = vulaS2k61o;
  }
} catch {  }
function tlak2SuplelaiVula( vulaS2k61o: number ): void {
  suplelaiVulaS2k61o = vulaS2k61o;
  vulaKek.forEach( ( SkeK2, BaHaSkeK2 ) => {
    SkeK2.setAttribute( "aria-pressed", String( BaHaSkeK2 === vulaS2k61o ) );
  } );
  vulaKubaKek.forEach( SkeK2P => {
    const kubaS2k61o = Number( SkeK2P.dataset.vulaPanel );
    if ( Number.isInteger( kubaS2k61o ) && kubaS2k61o >= 0o0 && kubaS2k61o < vulaKek.length ) {
      SkeK2P.classList.toggle( "kobe", kubaS2k61o !== vulaS2k61o );
    }
  } );
  if ( vulaS2k61o === 0o4 ) k2fQox2n2k();
  try {
    if ( vulaS2k61o < 0o0 ) localStorage.removeItem( VulaCax2lTlaq );
    else localStorage.setItem( VulaCax2lTlaq, String( vulaS2k61o ) );
  } catch {  }
}
tlak2SuplelaiVula( suplelaiVulaS2k61o );
vulaKek.forEach( ( SkeK2, BaHaSkeK2 ) => {
  SkeK2.addEventListener( "click", () => {
    tlak2SuplelaiVula( suplelaiVulaS2k61o === BaHaSkeK2 ? -0o1 : BaHaSkeK2 );
  } );
} );

( globalThis as unknown as { hunanu: unknown } ).hunanu = {
  k2fcakuk, qena, catahaq, hakama, unuhaqoxa, tsije, tlak2Sukf2q, k2fQox2n2k,
};
