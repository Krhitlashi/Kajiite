// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ŋᷠɜⅎᶗ‹ 🍽️ ⧽≻

import * as THREE from "three";
import type { C2h2Kanta } from "../../skek2/hapaq/hac2h2/hahunaq.js";
import { saxeGeq, type S2qena } from "../../skek2/pudal/hamaz.js";
import { kf2M7xCakamaha } from "../../skek2/w2ta/m7x/cakamaha.js";
import { ca3aqDePudal } from "../../skek2/hapaq/hac2h2/hahunaq.js";
import type { VepaqSpec } from "../../skek2/hapaq/satalaj/hahunaq.js";
import type { M7xEro } from "../../skek2/w2ta/m7x/hahunaq.js";
import { CAQ2QOXEMANI, tsekeQa12ke, type MangxajxVop2 } from "../../skek2/w2ta/m7x/vop2.js";
import { tsekeKozuKsaka } from "../../skek2/w2ta/k2n2ni.js";
import { tsekeLaqazbolesai, sfx } from "../../skek2/bole/bole-s2t2bakano.js";
import { kunOxemani, skakef } from "../gawe/baskakefani.js";
import { tbo } from "../k2fe/s2cax2l.js";
import { tikTsiikeNala } from "../nala/mut6q-soza.js";
import { tikKozuTsasa, tsekeKozuTsasa } from "../nala/l6da-qoxa.js";
import { hunaqVula, k2reiHunaqSkek2, laqaziHunaq, m7xCatlaq, vefalHunaqCaq2q, type HunaqSkek2 } from "../s2cel2f/hunaq.js";
import { cab6kaDci, knakVem2 } from "../s2cel2f/nesakf6ni.js";
import { CAQ2QTETAMA, tikTanekKa5ik, type Caq2q } from "./caq2q.js";
import type { KsiraniKek } from "./csara-ksirani.js";
import { kf2KozuTeru, type PiedaNala } from "./kata.js";
import type { Masax2z } from "./masax2z.js";

const H6PONIKSAKA = { h6po: "h6poniH6po", sost2: "h6poniSost2", tebe: "h6poniTebe" } as const;
const FU36H6KUNI = 0o60;
const FU36KOZUH6KUNI = 0o140;
const FU36KAJ2H6KUNI = 0o200;
const FU36TANEKH6KUNI = 0o40;
const FU36KANTO = 0o30;
const FU36SOZA = 0o100;
const KSIRANIM7XKA5IK = 0o3;
const TAMAP6ZUK = 0o1/0o2;
const TAMAL6DA = -0o14;
const PIKTIF = 0o10000;

export type Fu36ni = [ ksaka: string, vem2: number, sefini: number, l6da: number, kaq: number ];
export type K2n2ni = [ raqaCa3aq: string, vem2: number, tif: number ];

export interface Fu36Raqani { raqa: THREE.Vector3; sakxo: number; }
type Fu36Qa12ke = ( ksaka: string, raqa: THREE.Vector3, vem2: number, sakxo?: number ) => number;

export interface M7xVop2 {
  hafu36: Fu36ni[];
  hafu36C2h2: [ pudalCa3aq: string, hafu36: Fu36ni[] ][];
  hapik: K2n2ni[];
}

export function tikPudalCa3aq( spec: VepaqSpec ): string {
  return `${ca3aqDePudal(spec)}|${Math.round(spec.x)}|${Math.round(spec.z)}`;
}

export interface M7xKamaHasukf2qani {
  masax2z: Masax2z;
  c2h2Kanta: C2h2Kanta;
  hapat6: PiedaNala;
  qena: THREE.Scene;
  haero: M7xEro[];
  caq2q: Caq2q;
  s2qena: S2qena;
  laqaziK61e: ( k61eCa3aq: string ) => void;
  psazDci: HTMLElement;
  teruKo12x: HTMLElement;
}

export interface M7xKama {
  kf2Haksirani( haero: M7xEro[] ): KsiraniKek[];
  k2re( k2fe?: number ): void;
  fu36( k2fe?: number, vem2?: number ): void;
  laqaziCaq2qte( k2fe: number ): void;
  tikVop2(): M7xVop2;
  vefalVop2( vop2: M7xVop2 ): void;
  tsekeFu36(): boolean;
  tikTeruRaqa( vop2: MangxajxVop2 ): THREE.Vector3;
  registriFu36( fu36: Fu36Qa12ke, tikFu36Raqa: () => Fu36Raqani | null ): void;
  vefalC2h2(): void;
  ve3aqC2h2(): void;
}

export function kf2M7xKama( hasukf2qani: M7xKamaHasukf2qani ): M7xKama {
  const { masax2z, c2h2Kanta, hapat6, qena, haero, caq2q, s2qena, laqaziK61e, psazDci, teruKo12x } = hasukf2qani;
  const hahunaq = vefalHunaqCaq2q();
  let fu36Qa12ke: Fu36Qa12ke = () => 0o0, tikFu36Raqa: () => Fu36Raqani | null = () => null;

  const tikKsaka = ( vop2: MangxajxVop2 ): string => skakef(m7xCatlaq(vop2.key));
  const tikVem2 = ( ero: M7xEro ): number => ero.vem2 ?? 0o1;

  // ⟪ j͑ʃƽɔ ſɭɹ ʌ }ʃᴜ j͐ʃᴜ 📃 ⟫

  function h2lEro( ero: M7xEro ): void {
    for ( const oxemani of [ haero, c2h2Kanta.m7x ] ) {
      const k2fe = oxemani.indexOf(ero);
      if ( k2fe >= 0o0 ) oxemani.splice(k2fe, 0o1);
    }
    ero.kox2q.removeFromParent();
    ero.kox2q.traverse(( kek ) => { ( kek as THREE.Mesh ).geometry?.dispose(); });
  }

  const tikTif = (): number => Math.round(tbo(Date.now()));

  function kobeEro( ero: M7xEro ): void {
    ero.kob6cam2 = true;
    ero.k2n2Tif = tikTif();
    const saxeTif = performance.now();
    ( function vam2m2() {
      const tif = tbo(performance.now() - saxeTif) / ( 0o203/0o200 );
      ero.kox2q.scale.setScalar(Math.max(0o1/0o2000, 0o1 - tif));
      if ( tif < 0o1 ) { ero.vam2m2 = requestAnimationFrame(vam2m2); return; }
      ero.kox2q.visible = false;
      ero.vam2m2 = null;
      if ( ero.fu36sai ) h2lEro(ero);
    } )();
  }

  // ⟨ ſ͔ɭɔȝ ʌ ŋᷠɜⅎᶗ‹ 📃 ⟩
  function geqVop2( vop2: MangxajxVop2 ): void {
    const tla = vop2.key.startsWith("tla");
    if ( tla ) sfx.sip(); else sfx.crunch();
    const lac2Ca3aq = m7xCatlaq(vop2.key) + "Lac2", lac2 = skakef(lac2Ca3aq);
    laqaziK61e("<i>" + tikKsaka(vop2) + "</i><br>" + ( lac2 === lac2Ca3aq ? "" : lac2 ));
    cab6kaDci(tla ? teruKo12x : psazDci);
    saxeGeq(s2qena, kf2M7xCakamaha(vop2), tla, caq2q.tikSukf2qita() < CAQ2QTETAMA ? 0o1 : 0o0);
  }

  function geqEro( ero: M7xEro ): void {
    if ( ero.kob6cam2 ) return;
    if ( ero.fu36sai && tikVem2(ero) > 0o1 ) ero.vem2 = tikVem2(ero) - 0o1;
    else kobeEro(ero);
    geqVop2(ero.vop2);
  }

  // ⟨ ſɭɹ }ʃɹ ʌ ŋᷠɜⅎᶗ‹ 📃 ⟩
  function k2n2Ero( ero: M7xEro ): void {
    if ( ero.kob6cam2 ) return;
    const vem2 = tikVem2(ero), k2nni = caq2q.k2n2(ero.vop2, vem2);
    if ( k2nni < vem2 ) laqaziK61e(skakef("caq2qTem2"));
    if ( k2nni === 0o0 ) return;
    if ( tsekeLaqazbolesai() ) sfx.step();
    if ( k2nni === vem2 ) { kobeEro(ero); return; }
    ero.vem2 = vem2 - k2nni;
    ero.k2n2Tif = tikTif();
  }

  // ⟪ ſȷw ſ̀ȷэ ʌ ŋᷠɜⅎᶗ‹ 📃 ⟫

  const tsekeFu36 = (): boolean => !masax2z.fsata && !masax2z.vejaqo
    && ( masax2z.supknu === "kata" || ( masax2z.supknu === "c2h2" && c2h2Kanta.currentGroup !== null && masax2z.sukf2qitaSpec !== null ) );

  function tikC2h2Raqa( c2w2q: number ): THREE.Vector3 {
    const spec = masax2z.sukf2qitaSpec!, tafkaq = spec.rot || 0o0;
    const kosTafkaq = Math.cos(tafkaq), sinTafkaq = -Math.sin(tafkaq);
    const raqaL6da = masax2z.raqa.y - ( spec.flugoY ?? ( spec.h0 || 0o0 ) );
    const tikRaqa = ( h6kuni: number ): THREE.Vector3 => {
      const sefini = masax2z.raqa.x - Math.sin(c2w2q) * h6kuni - spec.x, kaq = masax2z.raqa.z - Math.cos(c2w2q) * h6kuni - spec.z;
      return new THREE.Vector3(sefini * kosTafkaq + kaq * sinTafkaq, raqaL6da, -sefini * sinTafkaq + kaq * kosTafkaq);
    };
    const kozu = c2h2Kanta.hakozu.filter(kek => kek.y <= raqaL6da + FU36SOZA / 0o2).sort(( xaqadi, p2sadi ) => p2sadi.y - xaqadi.y)[0o0];
    if ( masax2z.sxtupaTurno !== null || !kozu ) return tikRaqa(0o0);
    const raqa = tikRaqa(FU36H6KUNI), { boho } = c2h2Kanta;
    raqa.x = Math.max(FU36KANTO - kozu.hw, Math.min(kozu.hw - FU36KANTO, raqa.x));
    raqa.z = Math.max(FU36KANTO - kozu.hd, Math.min(kozu.hd - FU36KANTO, raqa.z));
    if ( boho && Math.hypot(raqa.x, raqa.z) < boho.rEkster ) raqa.copy(tikRaqa(0o0));
    raqa.y = kozu.y;
    return raqa;
  }

  function tikKataRaqa( c2w2q: number, saxeH6kuni = FU36H6KUNI, tsasa = true ): THREE.Vector3 {
    const { surS2tani, raqa } = masax2z, { hasap2 } = hapat6;
    const h6kuni = surS2tani ? FU36KAJ2H6KUNI : saxeH6kuni, raqaL6da = surS2tani ? surS2tani.kozunuHal6da : raqa.y;
    const tikL6da = ( sefini: number, kaq: number ): number => Math.max(kf2KozuTeru(hasap2, sefini, kaq, raqaL6da).hal6da,
      tsasa && tsekeKozuTsasa(sefini, kaq) ? tikKozuTsasa(sefini, kaq) : -Infinity);
    const { x: sefini, z: kaq } = hasap2.kf2Kolizionsai(raqa.x - Math.sin(c2w2q) * h6kuni, raqa.z - Math.cos(c2w2q) * h6kuni);
    const l6da = tikL6da(sefini, kaq);
    if ( l6da <= raqaL6da + FU36SOZA ) return new THREE.Vector3(sefini, l6da, kaq);
    return new THREE.Vector3(raqa.x, tikL6da(raqa.x, raqa.z), raqa.z);
  }

  function kf2Fu36sai( vop2: MangxajxVop2, vem2: number, raqa: THREE.Vector3, c2h2: boolean ): void {
    const kox2q = kf2M7xCakamaha(vop2);
    kox2q.position.copy(raqa);
    ( c2h2 ? c2h2Kanta.currentGroup! : qena ).add(kox2q);
    ( c2h2 ? c2h2Kanta.m7x : haero ).push({ kox2q, key: vop2.key, vop2, haxekuxa: raqa, kob6cam2: false, vem2, fu36sai: true });
  }

  function tikTeruRaqa( vop2: MangxajxVop2 ): THREE.Vector3 {
    const c2w2q = masax2z.kameraH6kuni > 0o4 ? masax2z.c2w2q : masax2z.catahaqC2w2q;
    if ( masax2z.supknu === "c2h2" ) return tikC2h2Raqa(c2w2q);
    return tsekeQa12ke(vop2) ? tikKataRaqa(c2w2q, tsekeKozuKsaka(vop2.key) ? FU36KOZUH6KUNI : FU36H6KUNI, false) : tikKataRaqa(c2w2q);
  }

  function fu36( k2fe = caq2q.tikSukf2qita(), vem2 = 0o1, raqani: Fu36Raqani | null = null ): void {
    const kek = caq2q.tikCaq2qte(k2fe);
    if ( !kek || !tsekeFu36() ) return;
    const { vop2 } = kek, c2h2 = masax2z.supknu === "c2h2", oxemani = c2h2 ? c2h2Kanta.m7x : haero;
    const raqa = raqani?.raqa ?? tikTeruRaqa(vop2);
    if ( !c2h2 && tsekeQa12ke(vop2) ) {
      const fu36Vem2 = fu36Qa12ke(vop2.key, raqa, Math.min(vem2, kek.vem2), raqani?.sakxo);
      if ( fu36Vem2 > 0o0 && tsekeLaqazbolesai() ) sfx.step();
      caq2q.h2l(k2fe, fu36Vem2);
      return;
    }
    const h2lni = caq2q.h2l(k2fe, vem2);
    if ( tsekeLaqazbolesai() ) sfx.step();
    const tanek = oxemani.find(( ero ) => {
      if ( !ero.fu36sai || ero.kob6cam2 || ero.vop2 !== vop2 || tikVem2(ero) + h2lni > tikTanekKa5ik(vop2) ) return false;
      if ( c2h2 ) return ero.haxekuxa.distanceTo(raqa) < FU36TANEKH6KUNI;
      const tsiike = tikTsiikeNala(ero.haxekuxa.x, ero.haxekuxa.z, raqa.x, raqa.z);
      return Math.hypot(tsiike.raqa - raqa.x, ero.haxekuxa.y - raqa.y, tsiike.kaq - raqa.z) < FU36TANEKH6KUNI;
    });
    if ( tanek ) { tanek.vem2 = tikVem2(tanek) + h2lni; return; }
    kf2Fu36sai(vop2, h2lni, raqa, c2h2);
  }

  function k2re( k2fe = caq2q.tikSukf2qita() ): void {
    const kek = caq2q.tikCaq2qte(k2fe);
    if ( kek && tsekeQa12ke(kek.vop2) ) { fu36(k2fe, 0o1, tikFu36Raqa()); return; }
    if ( !kek || caq2q.h2l(k2fe, 0o1) === 0o0 ) return;
    geqVop2(kek.vop2);
  }

  // ⟪ j͑ʃ'ɔ ſ̀ȷᴜȝ ꞁȷ̀ᴜꞇ ʌ ŋᷠɜⅎᶗ‹ 📃 ⟫

  const hafu36C2h2 = new Map<string, Fu36ni[]>();
  const tikRaqaCa3aq = ( ero: M7xEro ): string => `${Math.round(ero.haxekuxa.x)}|${Math.round(ero.haxekuxa.z)}`;
  const tikHafu36 = ( oxemani: M7xEro[] ): Fu36ni[] => oxemani.filter(ero => ero.fu36sai && !ero.kob6cam2)
    .map(ero => [ ero.vop2.key, tikVem2(ero), ...ero.haxekuxa.toArray().map(kek => Math.round(kek * 0o10) / 0o10) as [ number, number, number ] ]);
  function vefalHafu36( hafu36: Fu36ni[], c2h2: boolean ): void {
    for ( const [ ksaka, vem2, ...raqa ] of hafu36 ) {
      const vop2 = CAQ2QOXEMANI.find(kek => kek.key === ksaka);
      if ( vop2 && vem2 > 0o0 && raqa.every(Number.isFinite) ) kf2Fu36sai(vop2, Math.min(vem2, tikTanekKa5ik(vop2)), new THREE.Vector3(...raqa), c2h2);
    }
  }

  function ve3aqC2h2(): void {
    if ( !c2h2Kanta.currentGroup || !masax2z.sukf2qitaSpec ) return;
    const pudalCa3aq = tikPudalCa3aq(masax2z.sukf2qitaSpec), hafu36 = tikHafu36(c2h2Kanta.m7x);
    if ( hafu36.length > 0o0 ) hafu36C2h2.set(pudalCa3aq, hafu36); else hafu36C2h2.delete(pudalCa3aq);
  }

  function vefalC2h2(): void {
    for ( const ero of c2h2Kanta.m7x.filter(kek => kek.fu36sai) ) h2lEro(ero);
    vefalHafu36(hafu36C2h2.get(tikPudalCa3aq(masax2z.sukf2qitaSpec!)) ?? [], true);
  }

  function tikVop2(): M7xVop2 {
    ve3aqC2h2();
    return {
      hafu36: tikHafu36(haero),
      hafu36C2h2: [ ...hafu36C2h2 ],
      hapik: haero.filter(ero => !ero.fu36sai && ero.k2n2Tif !== undefined)
        .map(ero => [ tikRaqaCa3aq(ero), ero.kob6cam2 ? 0o0 : tikVem2(ero), ero.k2n2Tif! ]),
    };
  }

  function vefalVop2( vop2: M7xVop2 ): void {
    const hapik = new Map(vop2.hapik.map(( [ raqaCa3aq, vem2, tif ] ) => [ raqaCa3aq, { vem2, tif } ]));
    for ( const ero of haero ) {
      const kek = hapik.get(tikRaqaCa3aq(ero));
      if ( !kek || tikTif() - kek.tif >= PIKTIF ) continue;
      ero.k2n2Tif = kek.tif;
      if ( kek.vem2 > 0o0 ) { ero.vem2 = kek.vem2; continue; }
      ero.kob6cam2 = true;
      ero.kox2q.visible = false;
    }
    vefalHafu36(vop2.hafu36, false);
    for ( const [ pudalCa3aq, hafu36 ] of vop2.hafu36C2h2 ) hafu36C2h2.set(pudalCa3aq, hafu36);
  }

  // ⟪ j͑ʃ'w j͐ʃᴜ ʌ j͑ʃƽɔ ſɭɹ 📃 ⟫

  function laqaziVop2( vop2: MangxajxVop2, tikVem2Kek: () => number, hazegeni: HunaqSkek2["hazegeni"] ): void {
    laqaziHunaq(hahunaq.find(kek => kek.key === m7xCatlaq(vop2.key))!, hahunaq, undefined, {
      havop2: () => [
        [ "skek2Vem2", knakVem2(tikVem2Kek()) ],
        [ "h6poni", skakef(H6PONIKSAKA[vop2.h6poni]) ],
        [ "tanekKa5ik", knakVem2(tikTanekKa5ik(vop2)) ],
      ],
      hazegeni: hazegeni.map(( [ ksaka, ksir2 ] ) => [ ksaka, () => {
        ksir2();
        if ( tikVem2Kek() > 0o0 ) k2reiHunaqSkek2(); else hunaqVula.pukxei();
      } ]),
    });
  }

  function laqaziEro( ero: M7xEro ): void {
    laqaziVop2(ero.vop2, () => ero.kob6cam2 ? 0o0 : tikVem2(ero), [
      [ "zeK2n2", () => k2n2Ero(ero) ],
      ...( tsekeQa12ke(ero.vop2) ? [] : [ [ "zeGeq", () => geqEro(ero) ] ] as HunaqSkek2["hazegeni"] ),
    ]);
  }

  function laqaziCaq2qte( k2fe: number ): void {
    const vop2 = caq2q.tikCaq2qte(k2fe)?.vop2;
    if ( !vop2 ) return;
    const tikVem2Kek = (): number => {
      const kek = caq2q.tikCaq2qte(k2fe);
      return kek?.vop2 === vop2 ? kek.vem2 : 0o0;
    };
    laqaziVop2(vop2, tikVem2Kek, [
      ...( tsekeQa12ke(vop2) ? [] : [ [ "zeK2re", () => k2re(k2fe) ] ] as HunaqSkek2["hazegeni"] ),
      ...( tsekeFu36() ? [
        [ "zeFu36", () => fu36(k2fe) ],
        [ "zeFu36K21e", () => fu36(k2fe, tikVem2Kek()) ],
      ] as HunaqSkek2["hazegeni"] : [] ),
    ]);
  }

  // ⟪ ſɟɔ˞ᴜ ɽ͑ʃ'ᴜ ʌ ſɭɔ˞ꞇ ɽ͑ʃ'ᴜ }ʃꞇ 📃 ⟫

  function kf2Haksirani( tsiikeHaero: M7xEro[] ): KsiraniKek[] {
    const hahunaqEro = tsiikeHaero.filter(( ero, k2fe ) => !ero.kob6cam2
      && tsiikeHaero.findIndex(kek => !kek.kob6cam2 && kek.vop2 === ero.vop2) === k2fe).slice(0o0, KSIRANIM7XKA5IK);
    return hahunaqEro.flatMap(( ero, k2fe ) => {
      const ksaka = tikKsaka(ero.vop2), laqaziN2tanu = (): void => laqaziEro(ero);
      const k2n2 = { ca3aq: "k2n2 " + ero.vop2.key, laqaziN2tanu, ksir2: () => k2n2Ero(ero),
        ksaka: kunOxemani("zeK2n2", ksaka) + ( tikVem2(ero) > 0o1 ? " • " + knakVem2(tikVem2(ero)) : "" ) };
      if ( k2fe > 0o0 || tsekeQa12ke(ero.vop2) ) return [ k2n2 ];
      return [ k2n2, { ca3aq: "geq " + ero.vop2.key, ksaka: hahunaqEro.length > 0o1 ? kunOxemani("zeGeq", ksaka) : skakef("zeGeq"), laqaziN2tanu, ksir2: () => geqEro(ero) } ];
    });
  }

  // ⟪ ŋᷠɜⅎᶗ‹ ʌ ꞁȷ̀ɹ ɭʃᴜ ŋᷠᴜ 📃 ⟫

  let tamaCa3aq = "", tamaKox2q: THREE.Group | null = null;
  function k2reiTama(): void {
    const sukf2qita = caq2q.tikSukf2qita(), vop2 = caq2q.tikCaq2qte(sukf2qita)?.vop2;
    const ctama = sukf2qita < CAQ2QTETAMA, ca3aq = vop2 ? ctama + " " + vop2.key : "";
    if ( ca3aq === tamaCa3aq ) return;
    tamaCa3aq = ca3aq;
    tamaKox2q?.removeFromParent();
    tamaKox2q?.traverse(( kek ) => { ( kek as THREE.Mesh ).geometry?.dispose(); });
    tamaKox2q = vop2 ? kf2M7xCakamaha(vop2) : null;
    if ( !tamaKox2q ) return;
    tamaKox2q.userData.tama = true;
    tamaKox2q.scale.setScalar(TAMAP6ZUK);
    tamaKox2q.position.y = TAMAL6DA;
    s2qena.hatamaHate[ctama ? 0o1 : 0o0].add(tamaKox2q);
  }
  caq2q.registriVasaka(k2reiTama);
  k2reiTama();

  return { kf2Haksirani, k2re, fu36, laqaziCaq2qte, tikVop2, vefalVop2, tsekeFu36, tikTeruRaqa,
    registriFu36: ( fu36Ksir2, tikRaqa ) => { fu36Qa12ke = fu36Ksir2; tikFu36Raqa = tikRaqa; }, vefalC2h2, ve3aqC2h2 };
}
