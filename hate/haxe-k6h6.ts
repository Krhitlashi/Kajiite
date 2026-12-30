import { existsSync, readFileSync } from "fs";
import { homedir } from "os";
import { basename, extname, join } from "path";
import type { Plugin } from "vite";

const HAXE_HAZACE = "https://krhitlashi.github.io/";
const HAXE_K6H6 = join(homedir(), "ꞁȷ̀ɹ ſɭˬꞇᴜ ſɟɔ j͐ʃɹʞ");
const HAXE_KANTA = join(HAXE_K6H6, "֭ſɭᴜ ı],ɔ", "ſɟɔ j͐ʃɹʞ");
const HAXE_CAX2L: Record<string, string> = {
  ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".ttf": "font/ttf", ".otf": "font/otf", ".woff": "font/woff", ".woff2": "font/woff2",
};

export function kf2HaxeK6h6(): Plugin {
  return {
    name: "kf2-haxe-k6h6",
    apply: "serve",
    transformIndexHtml: ( vop2 ) => existsSync(HAXE_K6H6) ? vop2.split( HAXE_HAZACE ).join( "/haxe/" ) : vop2,
    configureServer( saxe ) {
      saxe.middlewares.use("/haxe", ( vetace, vepaq, ksoz ) => {
        const vop2K6h6 = join(HAXE_K6H6, decodeURIComponent(( vetace.url ?? "" ).split( "?" )[0o0]));
        const k6h6 = existsSync(vop2K6h6) ? vop2K6h6 : join(HAXE_KANTA, basename(vop2K6h6).replace( "__", "]," ));
        const cax2l = HAXE_CAX2L[ extname(k6h6) ];
        if ( !cax2l || !k6h6.startsWith(HAXE_K6H6) || !existsSync(k6h6) ) return ksoz();
        const vop2 = readFileSync(k6h6);
        vepaq.setHeader("Content-Type", cax2l);
        vepaq.end(extname(k6h6) === ".css" ? vop2.toString().split( "url(\"/" ).join( "url(\"/haxe/" ) : vop2);
      });
    },
  };
}
