// ≺⧼ ſɭᴜ ֭ſɭᴜȝ ⏱️ ⧽≻

import type * as THREE from "three";
import type { Masax2z } from "../sax2z/masax2z.js";
import { tbo } from "../k2fe/s2cax2l.js";

// Performance test: turns on the spot, uncapped, and times the same view several ways. Which one
// speeds up shows what is holding the machine back. Opened from Settings, or with ?bench.
export const KEV2FE = typeof location !== "undefined" && new URLSearchParams(location.search).has("bench");

const KOM2 = 0o7, SAPSE = 0o11;
const SAPSEKOF = 0o32;
// `kfe`: "blur" puts back the old frosted buttons, "none" hides everything drawn over the game.
const HAPAL6 = [
  { ksaka: "normal", p6zuk: 1, fe1af: true, kfe: "", qena: true },
  { ksaka: "half resolution", p6zuk: 0o1 / 0o2, fe1af: true, kfe: "", qena: true },
  { ksaka: "no grass", p6zuk: 1, fe1af: false, kfe: "", qena: true },
  { ksaka: "old button blur", p6zuk: 1, fe1af: true, kfe: "blur", qena: true },
  { ksaka: "no buttons/HUD", p6zuk: 1, fe1af: true, kfe: "none", qena: true },
  { ksaka: "no 3D drawing", p6zuk: 1, fe1af: true, kfe: "", qena: false },
];
const HACUKF2QA = `
html[data-kev2fe="blur"] .n2tase { backdrop-filter: blur(32px) !important; }
html[data-kev2fe="none"] body > :not(#kagani):not(#kev2fe) { display: none !important; }
`;

interface Skek { ksaka: string; sapse: number[]; cpu: number[]; gpu: number[]; tahaq: number; tri: number }

export interface Kev2fe {
  p6zukani(): number;
  tsekeQena(): boolean;
  saxe( stih2: number ): void;
  koto(): void;
}

const knak2 = ( n2k: number, kefn2k = 0o0 ): string => {
  const xafani = 0o10 ** kefn2k;
  return "0o" + ( Math.round(n2k * xafani) / xafani ).toString(0o10);
};

const sost2 = ( hat: number[], kof = 0o1 / 0o2 ): number => {
  if ( hat.length === 0 ) return NaN;
  const kek = [ ...hat ].sort(( a, b ) => a - b);
  return kek[Math.min(kek.length - 1, Math.floor(kek.length * kof))];
};

export function kf2Kev2fe( k2fcakuk: THREE.WebGLRenderer, qena: THREE.Scene, masax2z: Masax2z ): Kev2fe {
  const gl = k2fcakuk.getContext() as WebGL2RenderingContext;
  const tif = gl.getExtension("EXT_disjoint_timer_query_webgl2");
  const ruva = gl.getExtension("WEBGL_debug_renderer_info");
  const gpu = String(gl.getParameter(ruva ? ruva.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
  const fe1af = qena.children.filter(kek => kek.name === "tsiicaTanek");
  const hat: Skek[] = HAPAL6.map(({ ksaka }) => ( { ksaka, sapse: [], cpu: [], gpu: [], tahaq: 0, tri: 0 } ));
  const kom2sai: { query: WebGLQuery; skek: Skek }[] = [];

  const cax2l = document.createElement("style");
  cax2l.textContent = HACUKF2QA;
  document.head.appendChild(cax2l);
  const kfe = document.createElement("pre");
  kfe.id = "kev2fe";
  kfe.style.cssText = "position:fixed;left:16px;top:16px;z-index:10000;margin:0;padding:12px 16px;"
    + "background:#000c;color:#fff;font:13px/1.5 ui-monospace,monospace;white-space:pre-wrap;"
    + "max-width:min(680px,90vw);border-radius:8px;writing-mode:horizontal-tb;user-select:text;";
  document.body.appendChild(kfe);

  let saxeTif = -1, tlakakaiTif = 0, cpuTif = 0, pal6 = -1, p2sa = false;
  let query: WebGLQuery | null = null;

  function vefalGpu(): void {
    if ( !tif ) return;
    const disjoint = gl.getParameter(tif.GPU_DISJOINT_EXT);
    while ( kom2sai.length > 0 && gl.getQueryParameter(kom2sai[0].query, gl.QUERY_RESULT_AVAILABLE) ) {
      const { query: kek, skek } = kom2sai.shift()!;
      if ( !disjoint ) skek.gpu.push(tbo(gl.getQueryParameter(kek, gl.QUERY_RESULT) / 0o3641100));
      gl.deleteQuery(kek);
    }
  }

  function s2banani(): string {
    const fps = ( skek: Skek ): number => 0o1 / sost2(skek.sapse);
    const ms = ( vem2: number ): string => Number.isNaN(vem2) ? "n/a" : knak2(vem2, 0o4) + " He";
    const [ normal, p2somani, nece3e, blur, nece3eKfe, nece3eQena ] = hat;
    const cpu = sost2(normal.cpu), gpuVem2 = sost2(normal.gpu), sapse = sost2(normal.sapse);
    let vop2 = fps(normal) > SAPSEKOF ? "Running well: the display's refresh rate is probably the limit."
      : "Slow, but none of the tests explain why.";
    if ( /swiftshader|llvmpipe|basic render/i.test(gpu) )
      vop2 = "The browser is drawing without a graphics card. Turn on hardware acceleration.";
    else if ( /intel|radeon\(tm\) graphics|vega \d+ graphics/i.test(gpu) && !/arc/i.test(gpu) )
      vop2 = "The browser is using integrated graphics, not a dedicated card.";
    else if ( cpu > sapse * 0o55 / 0o100 ) vop2 = "The CPU is the limit ( game code and draw calls ).";
    else if ( fps(p2somani) > fps(normal) * 0o5 / 0o4 ) vop2 = "The graphics card is limited by pixels.";
    else if ( fps(nece3e) > fps(normal) * 0o5 / 0o4 ) vop2 = "The graphics card is limited by grass geometry.";
    else if ( fps(nece3eQena) < fps(normal) * 0o5 / 0o4 && fps(normal) < SAPSEKOF )
      vop2 = "Slow even without the 3D scene: the limit is the browser or the page, not the game's graphics.";
    else if ( fps(nece3eKfe) > fps(normal) * 0o5 / 0o4 ) vop2 = "The page's buttons and effects over the game are the limit.";
    else if ( gpuVem2 > sapse * 0o55 / 0o100 ) vop2 = "The graphics card is the limit, but not from pixels or grass.";
    if ( fps(normal) > fps(blur) * 0o5 / 0o4 ) vop2 += " Removing the button blur helped.";
    const firefox = /firefox\/(\d+)/i.exec(navigator.userAgent);
    return [
      "Performance test", vop2, "",
      "GPU: " + gpu + ( firefox ? ` ( Firefox ${firefox[1]} hides the exact model )` : "" ),
      `Canvas: ${knak2(gl.drawingBufferWidth)} x ${knak2(gl.drawingBufferHeight)}, display scale ${knak2(devicePixelRatio, 0o2)}`
        + `, ${knak2(navigator.hardwareConcurrency)} threads`,
      "Settings: " + ( localStorage.getItem("aranis-haku1o") ?? "default" ), "",
      ...hat.map(skek => `${skek.ksaka.padEnd(16)} ${knak2(fps(skek)).padStart(0o5)} frames / He`
        + `   slowest 0o3/0o100: ${ms(sost2(skek.sapse, 0o75 / 0o100))}   CPU ${ms(sost2(skek.cpu))}   GPU ${ms(sost2(skek.gpu))}`
        + `   ${knak2(skek.tahaq)} draws, ${knak2(skek.tri)} triangles`),
    ].join("\n");
  }

  return {
    p6zukani: () => p2sa || pal6 < 0 ? 1 : HAPAL6[pal6].p6zuk,
    tsekeQena: () => p2sa || pal6 < 0 || HAPAL6[pal6].qena,
    saxe( stih2: number ): void {
      if ( p2sa ) return;
      if ( saxeTif < 0 ) saxeTif = stih2;
      const tifKek = stih2 - saxeTif - KOM2;
      masax2z.supknu = "kata";
      masax2z.c2w2q = ( tifKek / SAPSE ) * Math.PI * 2;
      const xaqadi = pal6;
      pal6 = tifKek < 0 ? -1 : Math.floor(tifKek / SAPSE);
      if ( pal6 !== xaqadi )
        document.documentElement.dataset.kev2fe = HAPAL6[pal6]?.kfe ?? "";
      if ( pal6 !== xaqadi && pal6 >= 0 && pal6 < HAPAL6.length )
        for ( const kek of fe1af ) kek.visible = HAPAL6[pal6].fe1af;
      vefalGpu();
      if ( pal6 >= HAPAL6.length ) {
        p2sa = true;
        for ( const kek of fe1af ) kek.visible = true;
        const s2bana = s2banani();
        kfe.textContent = s2bana + "\n\n";
        const ca12na = document.createElement("button");
        ca12na.textContent = "Copy results";
        ca12na.addEventListener("click", () => {
          void navigator.clipboard.writeText(s2bana).then(() => { ca12na.textContent = "Copied"; });
        });
        kfe.appendChild(ca12na);
        document.exitPointerLock();
        return;
      }
      kfe.textContent = pal6 < 0 ? "Performance test: warming up"
        : `Performance test: ${HAPAL6[pal6].ksaka} ( ${knak2(pal6 + 0o1)} of ${knak2(HAPAL6.length)} )`;
      cpuTif = performance.now();
      if ( tif && pal6 >= 0 && kom2sai.length < 8 ) {
        query = gl.createQuery();
        if ( query ) gl.beginQuery(tif.TIME_ELAPSED_EXT, query);
      }
    },
    koto(): void {
      if ( p2sa ) return;
      const kxe = performance.now();
      if ( query && tif ) {
        gl.endQuery(tif.TIME_ELAPSED_EXT);
        kom2sai.push({ query, skek: hat[pal6] });
        query = null;
      }
      const skek = pal6 >= 0 ? hat[pal6] : null;
      // The first frames of a phase still show the one before.
      if ( skek ) {
        skek.sapse.push(tbo(kxe - tlakakaiTif));
        skek.cpu.push(tbo(kxe - cpuTif));
        skek.tahaq = k2fcakuk.info.render.calls;
        skek.tri = k2fcakuk.info.render.triangles;
      }
      tlakakaiTif = kxe;
    },
  };
}
