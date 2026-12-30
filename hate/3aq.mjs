// ≺⧼ ſɭэ ſɭᴜ , 💾 ⧽≻
import { createServer } from "http";
import { writeFile, mkdir, readFile } from "fs/promises";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const C2KVAHAKANI = 0o10115;
const HAZACE = fileURLToPath(new URL("..", import.meta.url));
const KANTA = join(HAZACE, "kanta");

// ⟪ ſɭэ ᶗ‹ , 📃 ⟫
const caqavop2Oxemani = JSON.parse(await readFile(join(KANTA, "mut6q-havop2", "caqavop2-oxemani.json"), "utf8"));
const hacaqavop2 = caqavop2Oxemani.k2fe;
const k2feKsaka = Object.keys(hacaqavop2).map(caqavop2 => caqavop2.replace(/\.ts$/, ""));
// ⟪ ſɭэ ᶗ‹ , 📃 ⟫
const HASUKF2QANIOXEMANI = {
  "bal2.ts": caqavop2Oxemani.oxemani["bal2.ts"],
  "kxe.ts": [ new RegExp("^export \\* from \"\\./[a-z0-9\\-]+/(" + k2feKsaka.join("|") + ")\\.js\";", "m") ],
};

// ⟪ ſȷwɔ˞ , 📃 ⟫
const SWIKEZ = join(HAZACE, "skek2", "bole", "swikez");
function swikezHasukf2qani(caqavop2) {
  if ( typeof caqavop2 !== "string" ) return null;
  const k2feSukf2q = /^swikez\/haswikez\/swikez-(\d{2})\.ts$/.exec(caqavop2);
  if ( k2feSukf2q ) {
    const swikezN2k = parseInt(k2feSukf2q[0o1], 0o12);
    if ( swikezN2k < 0o1 || swikezN2k > 0o143 ) return null;
    return [ "export function kf2Swikez" + swikezN2k + "(", "SpuroDateno" ];
  }
  if ( caqavop2 === "swikez/s2kanta.ts" ) return [ "export const HASWIKEZ" ];
  return null;
}
function caqavop2Hasukf2qani(caqavop2) {
  if ( typeof caqavop2 !== "string" ) return null;
  const k2feRuva = /^mut6q-havop2\/([a-z0-9\-]{1,40})\/([a-z0-9\-]+\.ts)$/.exec(caqavop2);
  if ( k2feRuva ) return hacaqavop2[k2feRuva[0o2]] ?? null;
  const hasozaRuva = /^mut6q-havop2\/([a-z0-9\-]+\.ts)$/.exec(caqavop2);
  if ( hasozaRuva ) return HASUKF2QANIOXEMANI[hasozaRuva[0o1]] ?? null;
  return null;
}
function s2l2meK2fe(caqavop2, k2feCa3aq) {
  const hasukf2qani = caqavop2Hasukf2qani(caqavop2) ?? swikezHasukf2qani(caqavop2);
  if ( !hasukf2qani || typeof k2feCa3aq !== "string" ) return false;
  if ( !k2feCa3aq.startsWith("//") ) return false;
  return hasukf2qani.every( hasukf2q => typeof hasukf2q === "string" ? k2feCa3aq.includes( hasukf2q ) : hasukf2q.test( k2feCa3aq ) );
}

function qa3akakHazace(caqavop2) {
  return caqavop2.startsWith("swikez/") ? join(SWIKEZ, caqavop2.slice(0o7)) : join(KANTA, caqavop2);
}

// ⟪ j͐ʃэ }ʃᴜ ꞁȷ̀ɜ ſɭɔ j͑ʃ'ɔ }ʃꞇ 📃 ⟫
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

const hate = createServer(async (vetace, vem2) => {
  if ( vetace.method === "OPTIONS" ) {
    vem2.writeHead(0o310, CORS);
    vem2.end();
    return;
  }
  if ( vetace.method === "GET" ) {
    vem2.writeHead(0o310, { ...CORS, "Content-Type": "text/plain; charset=utf-8" });
    vem2.end("<( j͑ʃ'ɔ ſ̀ȷᴜȝ )> j͑ʃ'ɜ ſןɹ ʌ JSON ʌ j͑ʃ'ᴜ ı],ᴜ ſȷᴜ ʌ j͑ʃᴜ ı],ᴜ ſ͕ɭᴜ ʌ j͑ʃᴜꞇ ( ʃɔ˞ɹ ｡ j͑ʃп́ꞇ ſɭɔƴ )");
    return;
  }
  if ( vetace.method !== "POST" ) {
    vem2.writeHead(0o625, { ...CORS, "Content-Type": "text/plain; charset=utf-8" });
    vem2.end("ſɭɹ ſᶘɔ ʌ POST ⟅");
    return;
  }
  const K61ECA3AQPLOSTEQ = 0o10 * 0o2000 * 0o2000;
  let k61eCa3aq = "";
  for await ( const k2feK2pa of vetace ) {
    k61eCa3aq += k2feK2pa;
    if ( k61eCa3aq.length > K61ECA3AQPLOSTEQ ) {
      vetace.destroy();
      vem2.writeHead(0o635, { ...CORS, "Content-Type": "text/plain; charset=utf-8" });
      vem2.end("( ſןᴜ j͐ʃэ ʌ ſןͷ̗ɜ j͑ʃƨɔȝ ) ꞙɭıɔ MiB");
      return;
    }
  }
  try {
    let hacaqavop2 = null;
    if ( k61eCa3aq.trim().startsWith("{") ) {
      const vefalCa3aq = JSON.parse(k61eCa3aq);
      hacaqavop2 = vefalCa3aq && typeof vefalCa3aq === "object" ? vefalCa3aq.hacaqavop2 || vefalCa3aq : null;
    }
    if ( !hacaqavop2 || typeof hacaqavop2 !== "object" ) {
      vem2.writeHead(0o620, { ...CORS, "Content-Type": "text/plain; charset=utf-8" });
      vem2.end("( j͑ʃ'ɜ ſןɹ ʌ ſןɔ ) ｡ ſןɔ ʌ ɭʃɹʞ ⟅");
      return;
    }
    const hatK2fe = Object.entries(hacaqavop2);
    for ( const [ caqavop2, k2feCa3aq ] of hatK2fe ) {
      if ( !s2l2meK2fe(caqavop2, k2feCa3aq) ) {
        vem2.writeHead(0o620, { ...CORS, "Content-Type": "text/plain; charset=utf-8" });
        vem2.end("( ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͑ʃɔ j͑ʃw ) " + caqavop2 + " ｡ ſןɔ ʌ ɭʃɹʞ ⟅");
        return;
      }
    }
    let k2fVek2fe = 0o0;
    for ( const [ caqavop2, k2feCa3aq ] of hatK2fe ) {
      await mkdir(dirname(qa3akakHazace(caqavop2)), { recursive: true });
      await writeFile(qa3akakHazace(caqavop2), k2feCa3aq, "utf8");
      k2fVek2fe++;
    }
    vem2.writeHead(0o310, { ...CORS, "Content-Type": "text/plain; charset=utf-8" });
    vem2.end("ok ｡ " + knak2fecajasai(k2fVek2fe) + " ʌ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ｡ j͑ʃ'ᴜ ı],ᴜ ſȷᴜ ʌ kanta/");
  } catch ( ha3ohk2nik2p2 ) {
    vem2.writeHead(0o764, { ...CORS, "Content-Type": "text/plain; charset=utf-8" });
    vem2.end("( ſ̀ȷɜᴜ̩ ſɭɹ }ʃꞇ ) " + ( ha3ohk2nik2p2 && ha3ohk2nik2p2.message ? ha3ohk2nik2p2.message : String(ha3ohk2nik2p2) ));
  }
});

const KNAK2FECAJASAI = "ɔıɿцэꞟɩƨ";

function knak2fecajasai( kekN2k ) {
  return "ꞙɭ" + Math.round( kekN2k ).toString( 0o10 ).replace( /[0-7]/g, k2feS2cax2l => KNAK2FECAJASAI[ Number( k2feS2cax2l ) ] );
}

const HACAQAVOP2VEK2FE = knak2fecajasai(Object.keys(hacaqavop2).length);

hate.listen(C2KVAHAKANI, "127.0.0.1", () => {
  console.log("<( j͑ʃ'ɔ ſ̀ȷᴜȝ )> http://127.0.0.1:" + C2KVAHAKANI + " → kanta/mut6q-havop2/<mapo>/ ( ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ " + HACAQAVOP2VEK2FE + " ｡ ʃᴜ j͐ʃɹ ʌ ſɟᴜ ſᶘᴜ ɽ͑ʃ'ᴜ ) ｡ swikez/ → skek2/bole/swikez/ ( j͑ʃп́ꞇ ſᶘᴜ ɽ͑ʃ'ᴜ )");
});
