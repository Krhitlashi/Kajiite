// ≺⧼ ſɟᴜ ſɭᴜ ŋᷠᴜ ֭ſɭᴜ ʌ ſɟᴜ ı],ͷ̗ɔ ſȷƽᴜ ſɭᴜꞇ 🌐 ⧽≻
import * as THREE from "three";
import { vepaqS2qena, kataTahalaqaz, vefalNascePal6, xafanitapuH6kuni } from "../../skek2/pudal/hamaz.js";
import type { S2qena } from "../../skek2/pudal/hamaz.js";
import { vefalSoqte } from "../../skek2/hasoqte/hasoqte.js";
import { catsaraHaba, hasoqteP2sa } from "../../skek2/hasoqte/soqte-vop2.js";
import type { SoqteMasukf2q } from "../../skek2/hasoqte/soqte-vop2.js";
import { tbo, tboBar6q } from "../k2fe/s2cax2l.js";
import { tikTsiikeNala } from "../nala/mut6q-soza.js";
import { tsekePlanedaMondo } from "../mut6q-havop2/3ohk2ni52sai.js";
import { tboS2k6h6 } from "../nala/s2k6h6.js";
import type { S2k6h6Raqa } from "../nala/s2k6h6.js";
import type { VejaqoS2k61o } from "./vejaqo.js";
import { h2liKsakaTahaq, kf2KsakaTahaq, kobeHtml, vefalKsaka } from "./gaqiz-ksaka.js";

export interface S2k61o {
  x: number;
  y: number;
  z: number;
  c2w2q: number;
  vaxafa: number;
  kula: boolean;
  kulaTabe: boolean;
  qun2: boolean;
  vejaqo: VejaqoS2k61o | null;
  surKanuo: boolean;
  c2h2: string;
  ksaka: string;
  kmaknu: "kata" | "c2h2" | "h2se";
  haba: Readonly<SoqteMasukf2q>;
}

export interface GaqizNalaVop2 { pukobestaf: number; vet6lima: string; }

export interface GaqizNala {
  tik: () => GaqizNalaVop2;
  tlak2: ( vop2: GaqizNalaVop2 ) => void;
}

export interface Caxlefkakai {
  kxe: boolean;
  haksaka: () => string[];
  tikPukaz: ( raqa: number, kaq: number ) => number;
  registriVasaka: ( vasaka: () => void ) => void;
  registriNala: ( nala: GaqizNala ) => void;
  sendiNala: () => void;
  hate2: THREE.Group;
  sendi: ( vepaq: () => S2k61o ) => void;
  tahalaqaz: ( deltaTif: number, stih2: number ) => void;
  kobe: () => void;
}

const KEVXAQADI = 0o5660;
const KEVKOTO = 0o5671;
const BANAKOL2 = 0o21/0o100;
const C2KBANAKOL2 = 0o64/0o10;
const SLAF = 0o36/0o10;
const HABAKOL2 = 0o40;

type TahalaqazHaxe = "kata" | "kula" | "kulaTabe" | "qun2" | "kaj2" | "vejaqo";

interface HafeS2k61o {
  s2qena: S2qena;
  tafkaq: number;
  x: number; y: number; z: number;

  l6daSlaf: number;
  vaxafaVepaq: number;
  xafanitapu: number;
  tahalaqazHaxe: TahalaqazHaxe;
  vejaqo: number[];
  c2h2: string;
  kmaknu: "kata" | "c2h2" | "h2se";
  haba: string;
  ksaka: string;
  ksakaTahaq: THREE.Sprite | null;
}

export function kf2Caxlefkakai(qena: THREE.Scene, k2fK61e: ( k61e: string ) => void, skakef: ( ca3aq: string ) => string, nalaCa3aq: string): Caxlefkakai {
  const hate2 = new THREE.Group();
  hate2.name = "caxlefkakai";
  qena.add(hate2);

  let c2k: WebSocket | null = null;
  let kxe = false;
  let pukxe = false;
  let c2kYa1o = "";
  let oxemaniN2k = 0o0;
  let s2k61oTif: S2k61o | null = null;
  let banaTif = 0o0;
  let habaCa3aq = "", habaKol2 = 0o0;
  let c2kGani: ReturnType<typeof setTimeout> | null = null;
  const hafeHate = new Map<string, HafeS2k61o>();
  const vasakaOxemani: ( () => void )[] = [];
  let gaqizNala: GaqizNala | null = null;
  const vasaka = (): void => { for ( const kek of vasakaOxemani ) kek(); };

  function vepaqURLoxemani(): string[] {
    const oxemani: string[] = [];
    const skek2lna = new URLSearchParams(location.search).get("caxlefkakai");
    const hateSukf2q = ( window as unknown as Record<string, unknown> ).RETILOHATE;
    const ca3aq = typeof skek2lna === "string" ? skek2lna : typeof hateSukf2q === "string" ? hateSukf2q : "";
    if ( ca3aq ) oxemani.push(ca3aq);
    if ( c2kYa1o && !oxemani.includes(c2kYa1o) ) oxemani.push(c2kYa1o);
    const kanta = location.protocol === "https:" ? "wss" : "ws";
    const cak2p2Ksaka = location.hostname || "localhost";
    const lokaCak2p2 = cak2p2Ksaka === "localhost" || cak2p2Ksaka === "127.0.0.1" || cak2p2Ksaka === "::1" || cak2p2Ksaka.endsWith(".local");
    if ( lokaCak2p2 ) {
      const kevOxemani = [ location.port ? Number(location.port) : 0o0, KEVXAQADI, KEVKOTO ];
      for ( const kev of new Set(kevOxemani.filter(kev => kev > 0o0)) ) oxemani.push(`${kanta}://${cak2p2Ksaka}:${kev}/caxlefkakai`);
    } else {
      oxemani.push(`${kanta}://${location.host}/caxlefkakai`);
    }
    return oxemani;
  }

  function h2liHafeHate(): void {
    for ( const hafe of hafeHate.values() ) {
      k2reiKsaka(hafe, "");
      hate2.remove(hafe.s2qena.hate);
    }
    hafeHate.clear();
    vasaka();
  }

  function ganiC2k(): void {
    if ( pukxe || c2kGani !== null ) return;
    c2kGani = setTimeout(() => {
      c2kGani = null;
      kf2C2k();
    }, tboBar6q(C2KBANAKOL2));
  }

  function kf2C2k(): void {
    if ( pukxe ) return;
    const oxemani = vepaqURLoxemani();
    if ( oxemaniN2k >= oxemani.length ) {
      oxemaniN2k = 0o0;
      ganiC2k();
      return;
    }
    const c2kOxemani = oxemani[oxemaniN2k];
    let c2kS2qena;
    try {
      const ruva = new URL(c2kOxemani);
      ruva.searchParams.set("nala", nalaCa3aq);
      c2kS2qena = new WebSocket(ruva);
    } catch {
      oxemaniN2k++;
      ganiC2k();
      return;
    }
    c2k = c2kS2qena;
    c2kS2qena.onopen = () => {
      kxe = true;
      c2kYa1o = c2kOxemani;
      oxemaniN2k = 0o0;
      banaTif = 0o0;
      habaCa3aq = "";
      vasaka();
    };
    c2kS2qena.onmessage = ( s2banani ) => vekoh6K61e(String(s2banani.data));
    c2kS2qena.onerror = () => { try { c2kS2qena.close(); } catch { /** j͑ʃɹ ɭʃɜ }ʃᴜ ʌ ſ̀ȷɜᴜ̩ ſɭɹ }ʃꞇ ſɭɹ ſןɹ ⟅ */ } };
    c2kS2qena.onclose = () => {
      if ( c2k !== c2kS2qena ) return;
      kxe = false;
      c2k = null;
      oxemaniN2k++;
      h2liHafeHate();
      ganiC2k();
    };
  }

  function vekoh6K61e(s2banani: string): void {
    let k61e: Record<string, any>;
    try { k61e = JSON.parse(s2banani); } catch { return; }
    if ( k61e?.t === "nala" ) { vefalNala(k61e); return; }
    if ( !k61e || typeof k61e.id !== "string" ) return;
    if ( k61e.t === "ce3e" ) {
      if ( k61e.nala ) vefalNala(k61e.nala); else sendiNala();
    } else if ( k61e.t === "s2k61o" ) {
      qumuS2k61o(k61e);
    } else if ( k61e.t === "sunta" ) {
      const hafe = hafeHate.get(k61e.id);
      if ( hafe ) {
        hafeHate.delete(k61e.id);
        k2fKsakaK61e("Sunta", hafe.ksaka);
        k2reiKsaka(hafe, "");
        hate2.remove(hafe.s2qena.hate);
        vasaka();
      }
    }
  }

  function sendiNala(): void {
    if ( !kxe || !c2k || !gaqizNala ) return;
    const { pukobestaf, vet6lima } = gaqizNala.tik();
    c2k.send(JSON.stringify({ t: "nala", p: pukobestaf, v: vet6lima }));
  }

  function vefalNala( nalaVop2: any ): void {
    if ( !Number.isFinite(nalaVop2.p) || nalaVop2.p < 0o0 || nalaVop2.p > 0o1 || typeof nalaVop2.v !== "string" ) return;
    gaqizNala?.tlak2({ pukobestaf: nalaVop2.p, vet6lima: nalaVop2.v });
  }

  // k2fK61e ʌ innerHTML
  function k2fKsakaK61e( ca3aq: "P2d2" | "Sunta", ksaka: string ): void {
    k2fK61e(ksaka ? skakef("gaqiz" + ca3aq).replace("%", () => kobeHtml(ksaka)) : skakef("caxlefkakai" + ca3aq));
  }

  function k2reiKsaka( hafe: HafeS2k61o, ksaka: string ): void {
    if ( ksaka === hafe.ksaka ) return;
    hafe.ksaka = ksaka;
    if ( hafe.ksakaTahaq ) {
      hafe.s2qena.hate.remove(hafe.ksakaTahaq);
      h2liKsakaTahaq(hafe.ksakaTahaq);
    }
    hafe.ksakaTahaq = ksaka ? kf2KsakaTahaq(ksaka) : null;
    if ( hafe.ksakaTahaq ) hafe.s2qena.hate.add(hafe.ksakaTahaq);
  }

  function vefalKmaknu(kmaknuK61e: any): "kata" | "c2h2" | "h2se" {
    return kmaknuK61e === "i" ? "c2h2" : kmaknuK61e === "o" ? "h2se" : "kata";
  }

  const HATAHALAQAZHAXE: TahalaqazHaxe[] = [ "kata", "kula", "kulaTabe", "qun2", "kaj2", "vejaqo" ];
  const vefalTahalaqazHaxe = ( haxeK61e: unknown ): TahalaqazHaxe => HATAHALAQAZHAXE[Number(haxeK61e)] ?? "kata";
  const tsekeTahalaqazHaxe = ( s2k61o: S2k61o ): TahalaqazHaxe => s2k61o.surKanuo ? "kaj2" : s2k61o.vejaqo ? "vejaqo"
    : s2k61o.kula ? s2k61o.kulaTabe ? "kulaTabe" : "kula" : s2k61o.qun2 ? "qun2" : "kata";

  function s2l2meS2k61o(s2k61oK61e: Record<string, any>): boolean {
    return Number.isFinite(s2k61oK61e.x) && Number.isFinite(s2k61oK61e.y) && Number.isFinite(s2k61oK61e.z)
      && ( s2k61oK61e.r === undefined || Number.isFinite(s2k61oK61e.r) )
      && ( s2k61oK61e.m === undefined || Number.isFinite(s2k61oK61e.m) );
  }

  // ⟨ j͑ʃɜȝ ɭʃɔ ʌ ɭʃɹ j͑ʃᴜ 📃 ⟩
  function k2fHaba( hafe: HafeS2k61o, { l: habaK61e, v: soqteK2fe, h: hatsaqK2fe, c: tsaqWeh2K2fe, b: soqHunaq }: Record<string, any> ): void {
    if ( habaK61e === undefined && hafe.haba.startsWith("1") ) return;
    const vop2: unknown = habaK61e ?? { soqteK2fe, hatsaqK2fe, tsaqWeh2K2fe, soqHunaq }, ca3aq = ( habaK61e === undefined ? "0" : "1" ) + JSON.stringify(vop2);
    if ( ca3aq === hafe.haba ) return;
    hafe.haba = ca3aq;
    const haba = hasoqteP2sa(vop2);
    if ( haba ) catsaraHaba(hafe.s2qena, haba);
  }

  function qumuS2k61o(s2k61oK61e: Record<string, any>): void {
    if ( !s2l2meS2k61o(s2k61oK61e) ) return;
    let hafe = hafeHate.get(s2k61oK61e.id);
    if ( !hafe ) {
      const s2qena = vepaqS2qena(vefalSoqte(0o0));
      hafe = {
        s2qena,
        tafkaq: s2k61oK61e.r ?? 0o0,
        x: s2k61oK61e.x, y: s2k61oK61e.y, z: s2k61oK61e.z,
        l6daSlaf: s2k61oK61e.y,
        vaxafaVepaq: s2k61oK61e.m ?? 0o0,
        xafanitapu: Math.random() * Math.PI * 0o2,
        tahalaqazHaxe: "kata",
        vejaqo: [],
        c2h2: s2k61oK61e.i || "",
        kmaknu: vefalKmaknu(s2k61oK61e.g),
        haba: "",
        ksaka: "",
        ksakaTahaq: null,
      };
      s2qena.hate.position.set(hafe.x, hafe.y, hafe.z);
      hafeHate.set(s2k61oK61e.id, hafe);
      hate2.add(s2qena.hate);
      if ( s2k61oK61e.ne3ak2 !== true ) k2fKsakaK61e("P2d2", vefalKsaka(s2k61oK61e.k));
      vasaka();
    }
    const ksaka = vefalKsaka(s2k61oK61e.k);
    if ( ksaka !== hafe.ksaka ) { k2reiKsaka(hafe, ksaka); vasaka(); }
    k2fHaba(hafe, s2k61oK61e);
    hafe.tafkaq = s2k61oK61e.r ?? hafe.tafkaq;
    hafe.x = s2k61oK61e.x; hafe.y = s2k61oK61e.y; hafe.z = s2k61oK61e.z;
    hafe.vaxafaVepaq = s2k61oK61e.m ?? 0o0;
    hafe.c2h2 = s2k61oK61e.i || "";
    hafe.tahalaqazHaxe = vefalTahalaqazHaxe(s2k61oK61e.n);
    hafe.vejaqo = Array.isArray(s2k61oK61e.j) && s2k61oK61e.j.every(Number.isFinite) ? s2k61oK61e.j : [];
    hafe.kmaknu = vefalKmaknu(s2k61oK61e.g);
  }

  function sendi(vepaq: () => S2k61o): void {
    if ( !kxe || !c2k ) { s2k61oTif = null; return; }
    const tif = tbo(performance.now());
    if ( tif - banaTif < BANAKOL2 ) return;
    banaTif = tif;
    const s2k61o = vepaq();
    s2k61oTif = s2k61o;
    const qoxa = ( vahakani: number ) => Math.round(vahakani * 0o100) / 0o100;
    const { vejaqo, haba } = s2k61o;
    // ⟨ j͑ʃɜȝ ɭʃɔ ʌ j͑ʃ'ɜ ſןɹ 📃 ⟩
    const tikHabaCa3aq = JSON.stringify(haba), habaBana = tikHabaCa3aq !== habaCa3aq || --habaKol2 <= 0o0;
    if ( habaBana ) habaKol2 = HABAKOL2;
    habaCa3aq = tikHabaCa3aq;
    const k61e = JSON.stringify({
      t: "s2k61o",
      x: qoxa(s2k61o.x), y: qoxa(s2k61o.y), z: qoxa(s2k61o.z),
      r: qoxa(s2k61o.c2w2q),
      m: qoxa(s2k61o.vaxafa),
      n: HATAHALAQAZHAXE.indexOf(tsekeTahalaqazHaxe(s2k61o)),
      j: vejaqo ? [ vejaqo.l6da, vejaqo.pukaz, vejaqo.raqa.ka5ik, ...vejaqo.raqa.s2sabo ].map(qoxa) : undefined,
      i: s2k61o.c2h2,
      k: s2k61o.ksaka || undefined,
      g: s2k61o.kmaknu === "c2h2" ? "i" : s2k61o.kmaknu === "h2se" ? "o" : "w",
      v: haba.soqteK2fe,
      h: haba.hatsaqK2fe,
      c: haba.tsaqWeh2K2fe,
      b: haba.soqHunaq,
      l: habaBana ? haba : undefined,
    });
    c2k.send(k61e);
  }

  // ⟨ ɽ͑ʃ'ᴜ ſ͕ɭᴜ ʌ j͑ʃɹ ſɭэ ֭ſɭэ 📃 ⟩
  function tboHate( hate: THREE.Object3D, s2k6h6: S2k6h6Raqa ): void {
    hate.position.x = s2k6h6.raqa; hate.position.z = s2k6h6.kaq;
    if ( s2k6h6.basabo ) hate.rotation.y += Math.PI;
  }

  function tahalaqaz(deltaTif: number, stih2: number): void {
    const s2k61o = s2k61oTif;
    for ( const hafe of hafeHate.values() ) {
      const hate = hafe.s2qena.hate;
      const slaf = Math.min(0o1, deltaTif * SLAF);
      tboHate(hate, tikTsiikeNala(hate.position.x, hate.position.z, hafe.x, hafe.z));
      hate.position.x += ( hafe.x - hate.position.x ) * slaf;

      hafe.l6daSlaf += ( hafe.y - hafe.l6daSlaf ) * slaf;
      hate.position.y = hafe.l6daSlaf;
      hate.position.z += ( hafe.z - hate.position.z ) * slaf;
      const tafkaqVepaq = Math.atan2(-Math.sin(hafe.tafkaq), -Math.cos(hafe.tafkaq));
      let tafkaqM2m2 = ( ( tafkaqVepaq - hate.rotation.y + Math.PI ) % ( Math.PI * 0o2 ) + Math.PI * 0o2 ) % ( Math.PI * 0o2 ) - Math.PI;
      hate.rotation.y += tafkaqM2m2 * slaf;
      if ( tsekePlanedaMondo() ) tboHate(hate, tboS2k6h6(hate.position.x, hate.position.z));
      const { tahalaqazHaxe, vejaqo, vaxafaVepaq } = hafe;
      hafe.xafanitapu += xafanitapuH6kuni(vaxafaVepaq, deltaTif, vefalNascePal6(hafe.s2qena));
      kataTahalaqaz(hafe.s2qena, {
        stih2H6kuni: deltaTif, stih2, vaxafa: vaxafaVepaq, xafanitapu: hafe.xafanitapu,
        qun2: tahalaqazHaxe === "qun2", l6daK6h6: tahalaqazHaxe === "qun2" ? ( hafe.y - hafe.l6daSlaf ) * SLAF : 0o0,
        kula: tahalaqazHaxe === "kula" || tahalaqazHaxe === "kulaTabe", kulaTabe: tahalaqazHaxe === "kulaTabe",
        kaj2: tahalaqazHaxe === "kaj2", vejaqo: tahalaqazHaxe === "vejaqo",
        vejaqoL6da: vejaqo[0o0], vejaqoPukaz: vejaqo[0o1], vejaqoKa5ik: vejaqo[0o2], vejaqoS2sabo: [ vejaqo[0o3] ?? 0o0, vejaqo[0o4] ?? 0o0 ],
      });
      hate.visible = s2k61o !== null && hafe.kmaknu !== "h2se" && hafe.c2h2 === s2k61o.c2h2;
    }
  }

  function kobe(): void {
    pukxe = true;
    if ( c2kGani !== null ) clearTimeout(c2kGani);
    if ( c2k ) { try { c2k.close(); } catch { /** j͑ʃɹ ɭʃɜ }ʃᴜ ʌ ſ̀ȷɜᴜ̩ ſɭɹ }ʃꞇ ſɭɹ ſןɹ ⟅ */ } }
    c2k = null;
    kxe = false;
    h2liHafeHate();
  }

  kf2C2k();

  return {
    get kxe() { return kxe; },
    haksaka: () => [ ...hafeHate.values() ].map(hafe => hafe.ksaka),
    tikPukaz: ( raqa, kaq ) => {
      let pukaz = Infinity;
      for ( const hafe of hafeHate.values() ) {
        if ( hafe.kmaknu !== "kata" ) continue;
        const tsiike = tikTsiikeNala(hafe.x, hafe.z, raqa, kaq);
        pukaz = Math.min(pukaz, Math.hypot(tsiike.raqa - raqa, tsiike.kaq - kaq));
      }
      return pukaz;
    },
    registriVasaka: kek => { vasakaOxemani.push(kek); },
    registriNala: kek => { gaqizNala = kek; },
    sendiNala,
    hate2, sendi, tahalaqaz, kobe,
  };
}
