// ≺⧼ ſɟᴜ ı],ͷ̗ɔʞ ſɭᴜƽ ꞁȷ̀ᴜꞇ ʌ ſ͔ɭɔƽ 🖧 ⧽≻
import { createHash, randomBytes } from "crypto";

const GUID = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11";
const HEKEBAR6Q = 0o104373066732 / 0o40000000000 / 0o1750;
const C2KSTIH2 = 0o55 / HEKEBAR6Q;
const PUF2K61EVAHAKANI = 0o400000;
const PUF2NALAVAHAKANI = 0o400;
const PUF2VET6LIMAVAHAKANI = 0o20;

function semaWopo(ca3aq) {
  return createHash("sha1").update(ca3aq + GUID).digest("base64");
}

function kf2K61e(s2banani) {
  const buf = Buffer.from(s2banani, "utf8");
  const vahakani = buf.length;
  let wopo;
  if ( vahakani < 0o176 ) { wopo = Buffer.alloc(0o2); wopo[0o1] = vahakani; }
  else if ( vahakani < 0o200000 ) { wopo = Buffer.alloc(0o4); wopo[0o1] = 0o176; wopo.writeUInt16BE(vahakani, 0o2); }
  else { wopo = Buffer.alloc(0o10); wopo[0o1] = 0o177; wopo.writeBigUInt64BE(BigInt(vahakani), 0o2); }
  wopo[0o0] = 0x81;
  return Buffer.concat([ wopo, buf ]);
}

function bana(c2kS2qena, s2banani) {
  try { c2kS2qena.write(kf2K61e(s2banani)); } catch {}
}

function ksu(cak2p2, s2tona, s2banani) {
  for ( const cak2p2S2tona of cak2p2.values() ) {
    if ( cak2p2S2tona !== s2tona && cak2p2S2tona.nala === s2tona.nala ) bana(cak2p2S2tona.c2kS2qena, s2banani);
  }
}

export function c2kCaxlefkakai(hate, sukf2q = {}) {
  const cak2p2 = new Map();
  const hanala = new Map();
  let cavek2fe = 0o0;

  function kf2Ruva() {
    cavek2fe++;
    return randomBytes(0o4).toString("hex") + "-" + cavek2fe.toString(0o10);
  }

  function k2feQan2k(k61e) {
    return Number.isFinite(k61e.x) && Number.isFinite(k61e.y) && Number.isFinite(k61e.z)
      && ( k61e.r === undefined || Number.isFinite(k61e.r) )
      && ( k61e.m === undefined || Number.isFinite(k61e.m) );
  }
  function vekoh6(cak2p2S2tona, s2banani) {
    let k61e;
    try { k61e = JSON.parse(s2banani); } catch { return; }
    if ( k61e && k61e.t === "s2k61o" && typeof k61e.x === "number" && k2feQan2k(k61e) ) {
      const vepaq = { ...k61e, t: "s2k61o", id: cak2p2S2tona.ruva, ne3ak2: undefined };
      cak2p2S2tona.luj2 = { ...vepaq, l: k61e.l ?? cak2p2S2tona.luj2?.l };
      ksu(cak2p2, cak2p2S2tona, JSON.stringify(vepaq));
    } else if ( k61e && k61e.t === "nala" && Number.isFinite(k61e.p) && k61e.p >= 0o0 && k61e.p <= 0o1
      && typeof k61e.v === "string" && k61e.v.length <= PUF2VET6LIMAVAHAKANI ) {
      const nalaVop2 = { p: k61e.p, v: k61e.v };
      hanala.set(cak2p2S2tona.nala, nalaVop2);
      ksu(cak2p2, cak2p2S2tona, JSON.stringify({ t: "nala", ...nalaVop2 }));
    }
  }

  function sunta(cak2p2S2tona) {
    const { ruva, nala } = cak2p2S2tona;
    if ( !cak2p2.delete(ruva) ) return;
    if ( ![ ...cak2p2.values() ].some(s2tona => s2tona.nala === nala) ) hanala.delete(nala);
    ksu(cak2p2, cak2p2S2tona, JSON.stringify({ t: "sunta", id: ruva }));
    if ( sukf2q.sunta ) sukf2q.sunta(ruva, cak2p2.size);
  }

  function vefalK61e(k61eS2qena, cak2p2S2tona) {
    let kufu = k61eS2qena;
    while ( kufu.length >= 0o2 ) {
      const xaqadi = kufu[0o0];
      const p2sa = ( xaqadi & 0x80 ) !== 0o0;
      const kantaK2fe = xaqadi & 0x0f;
      const n2k2 = kufu[0o1];
      const kobeK61e = ( n2k2 & 0x80 ) !== 0o0;
      let vahakani = n2k2 & 0x7f;
      let n2k = 0o2;
      if ( vahakani === 0o176 ) { if ( kufu.length < n2k + 0o2 ) break; vahakani = kufu.readUInt16BE(n2k); n2k += 0o2; }
      else if ( vahakani === 0o177 ) {
        if ( kufu.length < n2k + 0o10 ) break;
        const vahakaniS2qena = kufu.readBigUInt64BE(n2k); n2k += 0o10;
        if ( vahakaniS2qena > BigInt(PUF2K61EVAHAKANI) ) { cak2p2S2tona.c2kS2qena.destroy(); return Buffer.alloc(0o0); }
        vahakani = Number(vahakaniS2qena);
      }
      if ( kantaK2fe === 0x0 || kantaK2fe === 0x1 ) {
        const l2haVahakani = cak2p2S2tona.hakek ? cak2p2S2tona.hakek.reduce(( vahakaniS2tona, s2tonaK61e ) => vahakaniS2tona + s2tonaK61e.length, 0o0) : 0o0;
        if ( l2haVahakani + vahakani > PUF2K61EVAHAKANI ) { cak2p2S2tona.c2kS2qena.destroy(); return Buffer.alloc(0o0); }
      }
      let k6liqani = null;
      if ( kobeK61e ) {
        if ( kufu.length < n2k + 0o4 ) break;
        k6liqani = kufu.subarray(n2k, n2k + 0o4); n2k += 0o4;
      }
      if ( kufu.length < n2k + vahakani ) break;
      let k61e = kufu.subarray(n2k, n2k + vahakani);
      n2k += vahakani;
      kufu = kufu.subarray(n2k);
      if ( k6liqani ) {
        k61e = Buffer.from(k61e);
        for ( let n2k2 = 0o0; n2k2 < k61e.length; n2k2++ ) k61e[n2k2] ^= k6liqani[n2k2 % 0o4];
      }
      if ( kantaK2fe === 0x1 || kantaK2fe === 0x0 ) {
        if ( kantaK2fe === 0x1 ) cak2p2S2tona.hakek = [];
        cak2p2S2tona.hakek.push(k61e.toString("utf8"));
        if ( p2sa ) {
          const s2banani = cak2p2S2tona.hakek.join("");
          cak2p2S2tona.hakek = [];
          vekoh6(cak2p2S2tona, s2banani);
        }
      } else if ( kantaK2fe === 0x8 ) {
        try { cak2p2S2tona.c2kS2qena.write(Buffer.from([ 0x88, 0x00 ])); } catch {}
        cak2p2S2tona.c2kS2qena.end();
        sunta(cak2p2S2tona);
        return kufu;
      } else if ( kantaK2fe === 0x9 ) {
        const k61eVem2 = Buffer.alloc(k61e.length + 0o2);
        k61eVem2[0o0] = 0x8a; k61eVem2[0o1] = k61e.length;
        k61e.copy(k61eVem2, 0o2);
        cak2p2S2tona.c2kS2qena.write(k61eVem2);
      }
    }
    return kufu;
  }

  hate.on("upgrade", ( vetace, c2kS2qena ) => {
    const ca3aq = vetace.headers["sec-websocket-key"];
    const [ k6h6, skek2lna = "" ] = ( vetace.url || "" ).split("?");
    if ( !ca3aq || k6h6 !== "/caxlefkakai" ) { c2kS2qena.destroy(); return; }
    c2kS2qena.write(
      "HTTP/1.1 101 Switching Protocols\r\n" +
      "Upgrade: websocket\r\n" +
      "Connection: Upgrade\r\n" +
      "Sec-WebSocket-Accept: " + semaWopo(ca3aq) + "\r\n\r\n"
    );
    const ruva = kf2Ruva();
    const nala = ( new URLSearchParams(skek2lna).get("nala") ?? "" ).slice(0o0, PUF2NALAVAHAKANI);
    const cak2p2S2tona = { c2kS2qena, ruva, nala, kxe: true, luj2: null, hakek: [], k61eS2qena: Buffer.alloc(0o0) };
    cak2p2.set(ruva, cak2p2S2tona);
    bana(c2kS2qena, JSON.stringify({ t: "ce3e", id: ruva, nala: hanala.get(nala) }));
    for ( const s2tona of cak2p2.values() ) {
      if ( s2tona !== cak2p2S2tona && s2tona.nala === nala && s2tona.luj2 ) bana(c2kS2qena, JSON.stringify({ ...s2tona.luj2, ne3ak2: true }));
    }
    ksu(cak2p2, cak2p2S2tona, JSON.stringify({ t: "veb6kek", id: ruva }));
    if ( sukf2q.veb6kek ) sukf2q.veb6kek(ruva, cak2p2.size);

    c2kS2qena.on("data", ( k61e ) => {
      cak2p2S2tona.kxe = true;
      cak2p2S2tona.k61eS2qena = Buffer.concat([ cak2p2S2tona.k61eS2qena, k61e ]);
      cak2p2S2tona.k61eS2qena = vefalK61e(cak2p2S2tona.k61eS2qena, cak2p2S2tona);
    });
    c2kS2qena.on("close", () => sunta(cak2p2S2tona));
    c2kS2qena.on("error", () => { try { c2kS2qena.destroy(); } catch {} });
  });

  // ⟨ ſɟᴜ ſ̀ȷɔƽ ʌ ſɟᴜ ſ͕ɭɹȝ 📃 ⟩
  const c2kS2tas = setInterval(() => {
    for ( const cak2p2S2tona of cak2p2.values() ) {
      if ( !cak2p2S2tona.kxe ) { cak2p2S2tona.c2kS2qena.destroy(); continue; }
      cak2p2S2tona.kxe = false;
      try { cak2p2S2tona.c2kS2qena.write(Buffer.from([ 0x89, 0x00 ])); } catch { cak2p2S2tona.c2kS2qena.destroy(); }
    }
  }, C2KSTIH2);
  if ( c2kS2tas.unref ) c2kS2tas.unref();
}
