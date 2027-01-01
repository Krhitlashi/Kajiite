// ≺⧼ ſɭᴜ ſןᴜ , ſɭэ ɭʃᴜ 🖧 ⧽≻
import { createServer } from "http";
import { existsSync } from "fs";
import { readFile } from "fs/promises";
import { join, extname, normalize } from "path";
import { fileURLToPath } from "url";
import { c2kCaxlefkakai } from "./caxlefkakai-hate.js";

const c2kVahakaniSaxe = 0o5660;
const c2kVahakaniTlakak = 0o5671;
const HAZACE = fileURLToPath(new URL("..", import.meta.url));

const MIMEP2SA = {
  ".html": "text/html; charset=utf-8",
  ".js":   "application/javascript; charset=utf-8",
  ".mjs":  "application/javascript; charset=utf-8",
  ".css":  "text/css; charset=utf-8",
  ".json": "application/json",
  ".png":  "image/png",
  ".svg":  "image/svg+xml",
  ".map":  "application/json",
  ".webp": "image/webp",
  ".jpg":  "image/jpeg",
  ".ico":  "image/x-icon",
};

// ⟪ ſɭэ ɭʃᴜ , ſɭэ ɭʃᴜ , ⟅ ſɭᴜ ſןᴜ , ſɭэ ɭʃᴜ , 📃 ⟫
const SEMAHazace = new Set([
  "index.html", "haxek2p2.css", "tahaq.png", "tahaq.webp", "f4n0.webp",
  "kanta", "skek2", "caht2", "dist",
]);

function s2l2meHazace( hazace ) {
  if ( !hazace.startsWith(HAZACE) ) return false;
  const kufu = hazace.slice(HAZACE.length).replace( /\\/g, "/" );
  const hazaceOxemani = kufu.split( "/" );
  if ( hazaceOxemani.some( hazacePal6 => hazacePal6 === "" || hazacePal6 === "." || hazacePal6 === ".." || hazacePal6.startsWith(".") ) ) return false;
  const xaqadiHazace = hazaceOxemani[0o0];
  return SEMAHazace.has( xaqadiHazace ) || xaqadiHazace.endsWith(".ico");
}

const hate = createServer(async (vetace, vepaq) => {
  let vetaceRuva;
  try { vetaceRuva = decodeURIComponent(vetace.url.split("?")[0o0]); } catch { vepaq.writeHead(0o620); vepaq.end(); return; }
  if ( vetaceRuva === "/" ) vetaceRuva = "/index.html";

  const vop2Ruva = vetaceRuva.replace(/^\//, "");
  const distHazace = normalize(join(HAZACE, "dist", vop2Ruva));
  const hazace = s2l2meHazace(distHazace) && existsSync(distHazace) ? distHazace : normalize(join(HAZACE, vop2Ruva));
  if ( !s2l2meHazace(hazace) ) { vepaq.writeHead(0o623); vepaq.end("ſןɔ ʌ ɭʃэ ɽ͑ʃ'ɔ ⟅"); return; }
  try {
    const k2feHavop2 = await readFile(hazace);
    vepaq.writeHead(0o310, { "Content-Type": MIMEP2SA[extname(hazace).toLowerCase()] || "application/octet-stream" });
    vepaq.end(k2feHavop2);
  } catch {
    vepaq.writeHead(0o624); vepaq.end("ſןɔ ʌ j͐ʃᴜ ſ͕ɭᴜƴ ⟅");
  }
});

// ⟪ ſɭᴜ ɭɹ j͑ʃᴜꞇ 📃 ⟫
c2kCaxlefkakai(hate, {
  veb6kek: ( ruva, cak2p2Vem2 ) => console.log("<( ſɭᴜ ı],ƨɔ ı],ᴜͷ̗ ꞁȷ̀ᴜꞇ )> " + ruva + " ʌ j͑ʃ'ɔ ʃэ ɭʃɔƽ ⟅ ( " + cak2p2Vem2 + " ʌ j͑ʃw ſןͷ̗ɔͷ̗ ꞁȷ̀ᴜꞇ )"),
  sunta: ( ruva, cak2p2Vem2 ) => console.log("<( ſɭᴜ ı],ƨɔ ı],ᴜͷ̗ ꞁȷ̀ᴜꞇ )> " + ruva + " ʌ j͑ʃwc̗ ɭʃᴜ ⟅ ( " + cak2p2Vem2 + " ʌ j͑ʃw ſןͷ̗ɔͷ̗ ꞁȷ̀ᴜꞇ )"),
});

function ce3eC2k(vahakani) {
  hate.listen(vahakani, () => {
    console.log("<( ֭ſɭᴜ ɭʃɔ )> http://localhost:" + vahakani + "/index.html");
  });
  hate.on("error", ( ha3ohk2nik2p2 ) => {
    if ( ha3ohk2nik2p2.code === "EADDRINUSE" && vahakani === c2kVahakaniSaxe ) {
      console.log("<( ſɭᴜ ı],ƨɔ ı],ᴜͷ̗ ꞁȷ̀ᴜꞇ )> " + vahakani + " ʌ j͑ʃw ſןͷ̗ɔͷ̗ ꞁȷ̀ᴜꞇ ｡ j͑ʃ'ᴜ ı],ᴜ ſȷᴜ " + c2kVahakaniTlakak);
      ce3eC2k(c2kVahakaniTlakak);
    } else {
      console.error("( ſ̀ȷɜᴜ̩ ſɭɹ }ʃꞇ ) ſ̀ȷɜᴜ̩ ſɭɹ }ʃꞇ ʌ ֭ſɭᴜ ɭʃɔ ｡ " + ha3ohk2nik2p2.message);
    }
  });
}
ce3eC2k(c2kVahakaniSaxe);
