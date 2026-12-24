// ≺⧼ ſןᴜȝ ʌ ſɭɹ ſןᴜ 🏙️ ⧽≻

import * as THREE from "three";
import { hatanekHavem2 } from "../../skek2/hapaq/satalaj-hapaq.js";
import { MURAKLINO } from "../../skek2/hapaq/satalaj/haqoxa.js";
import type { VepaqSpec } from "../../skek2/hapaq/satalaj/hahunaq.js";

// Skips what stands wholly behind buildings. The view around the camera is cut into thin
// directions; each remembers how high the buildings there reach and how far away they end.
// Something is hidden only when every direction it covers is blocked in front of it, so the
// test can miss a hidden thing but never hides a visible one.

const TAFKAQVEM2 = 0o2000;
const TAFKAQ = Math.PI * 0o2 / TAFKAQVEM2;
const PLOSTEQ = 0o200;
// Slack for camera steps between updates, and for walls being a little rounded.
const VEPAT6 = 0o1/0o4;
const M2M2 = 0o3/0o10;

interface Mura { x: number; z: number; kos: number; sin: number; hw: number; hd: number; psaz: number; teru: number; ka5ik: number }

export interface Paqkobe {
  // Returns true when the camera has moved far enough for earlier answers to be out of date.
  tlak2( catahaq: THREE.Vector3 ): boolean;
  tsekeKobe( x: number, y: number, z: number, ka5ik: number ): boolean;
}

export function kf2Paqkobe( hatspec: VepaqSpec[] ): Paqkobe {
  const hamura: Mura[] = [];
  for ( const spec of hatspec ) {
    const psaz = spec.h0 ?? 0o0;
    // Storeys get narrower going up, so below each storey's top the building is at least that wide.
    for ( const { y, hw, hd } of hatanekHavem2(spec.w, spec.d, spec.havem2, spec.b6k61oL6da) ) {
      const kozuiHw = hw - MURAKLINO - M2M2, kozuiHd = hd - MURAKLINO - M2M2;
      if ( kozuiHw < 0o1/0o2 || kozuiHd < 0o1/0o2 ) continue;
      hamura.push({ x: spec.x, z: spec.z, kos: Math.cos(spec.rot), sin: Math.sin(spec.rot),
        hw: kozuiHw, hd: kozuiHd, psaz, teru: psaz + y + spec.b6k61oL6da - M2M2, ka5ik: Math.hypot(kozuiHw, kozuiHd) });
    }
  }

  // Per direction: highest slope blocked, lowest slope blocked, distance where the blocker ends.
  const hatseuni: { teru: number; psaz: number; h6kuni: number }[][] = Array.from({ length: TAFKAQVEM2 }, () => []);
  let cx = NaN, cy = 0o0, cz = 0o0;

  // Distance at which a ray from the camera enters a building's footprint, or Infinity.
  function vefalSaxe( mura: Mura, dx: number, dz: number ): number {
    const rx = cx - mura.x, rz = cz - mura.z;
    const ox = mura.kos * rx - mura.sin * rz, oz = mura.sin * rx + mura.kos * rz;
    const vx = mura.kos * dx - mura.sin * dz, vz = mura.sin * dx + mura.kos * dz;
    let saxe = 0o0, tlakak = Infinity;
    for ( const [ o, v, h ] of [ [ ox, vx, mura.hw ], [ oz, vz, mura.hd ] ] ) {
      if ( Math.abs(v) < 1e-9 ) { if ( Math.abs(o) > h ) return Infinity; continue; }
      const a = ( -h - o ) / v, b = ( h - o ) / v;
      saxe = Math.max(saxe, Math.min(a, b));
      tlakak = Math.min(tlakak, Math.max(a, b));
    }
    return tlakak > saxe && saxe > 0o0 ? saxe : Infinity;
  }

  function k2fHatseuni(): void {
    for ( const tseuni of hatseuni ) tseuni.length = 0o0;
    for ( const mura of hamura ) {
      const dx = mura.x - cx, dz = mura.z - cz;
      const h6kuni = Math.hypot(dx, dz);
      if ( h6kuni > PLOSTEQ || h6kuni <= mura.ka5ik + 0o1 || mura.teru <= cy ) continue;
      const sost2 = Math.atan2(dz, dx), p2somani = Math.asin(mura.ka5ik / h6kuni);
      const saxeKek = Math.ceil(( sost2 - p2somani ) / TAFKAQ), tlakakKek = Math.floor(( sost2 + p2somani ) / TAFKAQ);
      let xaqadi = vefalSaxe(mura, Math.cos(saxeKek * TAFKAQ), Math.sin(saxeKek * TAFKAQ));
      for ( let kek = saxeKek; kek < tlakakKek; kek++ ) {
        const tafkaq = ( kek + 0o1 ) * TAFKAQ;
        const ksoz = vefalSaxe(mura, Math.cos(tafkaq), Math.sin(tafkaq));
        const saxe = Math.max(xaqadi, ksoz);
        xaqadi = ksoz;
        if ( saxe === Infinity ) continue;
        hatseuni[kek & ( TAFKAQVEM2 - 0o1 )].push({
          teru: ( mura.teru - cy ) / saxe, psaz: ( mura.psaz - cy ) / saxe, h6kuni: h6kuni + mura.ka5ik });
      }
    }
  }

  function kobeJe( kek: number, saxe: number, teru: number, psaz: number ): boolean {
    const tseuni = hatseuni[kek & ( TAFKAQVEM2 - 0o1 )];
    for ( let mura = 0o0; mura < tseuni.length; mura++ ) {
      const kek2 = tseuni[mura];
      if ( kek2.h6kuni < saxe && kek2.teru > teru && kek2.psaz < psaz ) return true;
    }
    return false;
  }

  return {
    tlak2( catahaq: THREE.Vector3 ): boolean {
      if ( Math.abs(catahaq.x - cx) < VEPAT6 && Math.abs(catahaq.y - cy) < VEPAT6 && Math.abs(catahaq.z - cz) < VEPAT6 ) return false;
      cx = catahaq.x; cy = catahaq.y; cz = catahaq.z;
      k2fHatseuni();
      return true;
    },
    tsekeKobe( x: number, y: number, z: number, ka5ik: number ): boolean {
      const dx = x - cx, dz = z - cz;
      const h6kuni = Math.sqrt(dx * dx + dz * dz);
      const surok = ka5ik + 0o2 * VEPAT6;
      const saxe = h6kuni - surok;
      if ( saxe < 0o1 ) return false;
      const teruKek = y + surok - cy, psazKek = y - surok - cy;
      const teru = teruKek / ( teruKek > 0o0 ? saxe : h6kuni + surok );
      const psaz = psazKek / ( psazKek < 0o0 ? saxe : h6kuni + surok );
      const sost2 = Math.atan2(dz, dx), p2somani = Math.asin(surok / h6kuni);
      // Most things are in plain view, and the middle or an edge shows it at once.
      const saxeKek = Math.floor(( sost2 - p2somani ) / TAFKAQ), tlakakKek = Math.floor(( sost2 + p2somani ) / TAFKAQ);
      if ( !kobeJe(Math.floor(sost2 / TAFKAQ), saxe, teru, psaz) || !kobeJe(saxeKek, saxe, teru, psaz)
        || !kobeJe(tlakakKek, saxe, teru, psaz) ) return false;
      for ( let kek = saxeKek + 0o1; kek < tlakakKek; kek++ ) if ( !kobeJe(kek, saxe, teru, psaz) ) return false;
      return true;
    },
  };
}

// ⟪ ſɭɹ ſןᴜ 🏗 ⟫

let laqaziKobe = false;

// Hides an object from the main picture only. Shadows, clicks and the map still see it.
class KobeLayers extends THREE.Layers {
  kobe = false;
  override test( hafe: THREE.Layers ): boolean {
    return !( this.kobe && laqaziKobe ) && super.test(hafe);
  }
}

function ve3aqKobe( oxemani: THREE.Object3D, kobe: boolean ): void {
  if ( oxemani.layers instanceof KobeLayers ) { oxemani.layers.kobe = kobe; return; }
  if ( !kobe ) return;
  const layers = new KobeLayers();
  layers.mask = oxemani.layers.mask;
  layers.kobe = true;
  oxemani.layers = layers;
}

export interface PaqkobeKanta {
  tona( catahaq: THREE.Vector3, laqazi: boolean ): void;
  k2f( vepaq: () => void ): void;
  kobesai: number;
  ceme: boolean;
}

export interface PaqkobeKek { oxemani: THREE.Object3D; x: number; y: number; z: number; ka5ik: number }

export function kf2PaqkobeKanta( k2fcakuk: THREE.WebGLRenderer, hatspec: VepaqSpec[],
  kant2: PaqkobeKek[], hataxalaqaz: { hate: THREE.Object3D; l6da: number; ka5ik: number }[] ): PaqkobeKanta {
  const paqkobe = kf2Paqkobe(hatspec);
  const hakant2 = kant2.filter(kek => kek.ka5ik < 0o60);
  let n2k = 0o0, laqaziTlakak = false;

  const hunanu = k2fcakuk.shadowMap as unknown as { render: ( ...hat: unknown[] ) => void };
  const hunanuK2f = hunanu.render.bind(k2fcakuk.shadowMap);
  hunanu.render = ( ...hat: unknown[] ): void => {
    const xaqadi = laqaziKobe;
    laqaziKobe = false;
    hunanuK2f(...hat);
    laqaziKobe = xaqadi;
  };

  const kanta: PaqkobeKanta = {
    kobesai: 0o0,
    ceme: true,
    tona( catahaq: THREE.Vector3, laqazi: boolean ): void {
      laqaziTlakak = laqazi && kanta.ceme;
      if ( !laqaziTlakak ) return;
      if ( paqkobe.tlak2(catahaq) ) {
        kanta.kobesai = 0o0;
        for ( const kek of hakant2 ) {
          // Shown again only by the distance check, which runs before this one.
          if ( !kek.oxemani.visible ) { ve3aqKobe(kek.oxemani, false); continue; }
          const kobe = paqkobe.tsekeKobe(kek.x, kek.y, kek.z, kek.ka5ik);
          if ( kobe ) kanta.kobesai++;
          ve3aqKobe(kek.oxemani, kobe);
        }
      }
      // Walkers and fish move slowly: a quarter of them each frame is enough.
      n2k = ( n2k + 0o1 ) & 0o3;
      for ( let kek = n2k; kek < hataxalaqaz.length; kek += 0o4 ) {
        const { hate, l6da, ka5ik } = hataxalaqaz[kek];
        if ( !hate.visible ) continue;
        const kobe = paqkobe.tsekeKobe(hate.position.x, hate.position.y + l6da, hate.position.z, ka5ik);
        if ( hate.userData.paqkobe === kobe ) continue;
        hate.userData.paqkobe = kobe;
        hate.traverse(oxemani => ve3aqKobe(oxemani, kobe));
      }
    },
    k2f( vepaq: () => void ): void {
      laqaziKobe = laqaziTlakak;
      try { vepaq(); } finally { laqaziKobe = false; }
    },
  };
  return kanta;
}
