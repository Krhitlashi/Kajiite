// ≺⧼ ſȷwɔ˞ ʌ ſɭ,ɔ ſ͔ɭɔ 🚀 ⧽≻
import { spawn } from "child_process";
import { fileURLToPath } from "url";

const HAZACE = fileURLToPath(new URL("..", import.meta.url));
const k2feCak2p2Oxemani = [];

function kol2(k2feCak2p2) {
  if ( !k2feCak2p2 || k2feCak2p2.exitCode !== null || k2feCak2p2.signalCode !== null ) return;
  if ( process.platform === "win32" && k2feCak2p2.pid ) {
    try { spawn("taskkill", [ "/pid", String(k2feCak2p2.pid), "/T", "/F" ]); return; } catch { }
  }
  try { k2feCak2p2.kill(); } catch { }
}

function ce3eK2fe(skek2lnaOxemani, ksaka) {
  const k2feCak2p2 = spawn(process.execPath, skek2lnaOxemani, { cwd: HAZACE, stdio: "inherit" });
  k2feCak2p2Oxemani.push(k2feCak2p2);
  k2feCak2p2.on("exit", ( ni10 ) => {
    console.log(`<( ${ksaka} ſɭɜ ſɭw j͐ʃᴜ ʌ j͑ʃɜ j͑ʃƨɹ ${ni10 ?? 0o0} )>`);
    for ( const k2feCak2p2Tra of k2feCak2p2Oxemani ) if ( k2feCak2p2Tra !== k2feCak2p2 ) kol2(k2feCak2p2Tra);
    process.exit(ni10 ?? 0o0);
  });
  return k2feCak2p2;
}

ce3eK2fe([ "hate/hate.js" ], "caxlefkakai");
ce3eK2fe([ "node_modules/vite/bin/vite.js" ], "vite");
ce3eK2fe([ "hate/3aq.mjs" ], "vetlaqilo");

for ( const kol2S2kanta of [ "SIGINT", "SIGTERM" ] ) {
  process.on(kol2S2kanta, () => {
    for ( const k2feCak2p2 of k2feCak2p2Oxemani ) kol2(k2feCak2p2);
    process.exit(0o0);
  });
}
