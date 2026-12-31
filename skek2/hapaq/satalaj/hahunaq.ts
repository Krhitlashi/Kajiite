// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ ֭ſɭᴜ ֭ſɭw }ʃᴜȝ 📃 ⧽≻

import type * as THREE from "three";

export interface VepaqHunaq { labelKey: string; wall: number; catu5ek: number; chip: string; lac2Key: string; }
export const TIPARO: Record<string, VepaqHunaq> = {
  kap2:   { labelKey: "vepaqHunaqKap2",      wall: 0x184838, catu5ek: 0xd8b068, chip: "#78a88880", lac2Key: "vepaqS2kantaKap2" },
  geqqa:  { labelKey: "vepaqHunaqGeqqa",  wall: 0x584028, catu5ek: 0xd8c898, chip: "#c8a86880", lac2Key: "vepaqS2kantaGeqqa" },
  kasafeo: { labelKey: "vepaqHunaqKasafeo",    wall: 0xd8c898, catu5ek: 0xd8b068, chip: "#e0d0a880", lac2Key: "vepaqS2kantaKasafeo" },
  ka5asexazxipo: { labelKey: "vepaqHunaqStacioxipo", wall: 0xc8c8c8, catu5ek: 0xd8b068, chip: "#c8c8c880", lac2Key: "vepaqS2kantaStacioxipo" },
  kawuk2:   { labelKey: "vepaqHunaqTuro",        wall: 0x205040, catu5ek: 0xd8b068, chip: "#88b8a080", lac2Key: "vepaqS2kantaTuro" },
  qaman2: { labelKey: "vepaqHunaqSanktejo",  wall: 0x184038, catu5ek: 0xe0c078, chip: "#e0c07880", lac2Key: "vepaqS2kantaSanktejo" },
};

export const HAVEM2K2FE: Record<string, number> = {
  kap2: 0o4, geqqa: 0o4, kasafeo: 0o4, ka5asexazxipo: 0o4, kawuk2: 0o10, qaman2: 0o7,
};

export interface VepaqSpec { x: number; z: number; type: string; name: string; havem2: number; w: number; d: number; b6k61oL6da: number; psaz?: number; b6k61oL6daSub?: number; rot: number; fixed?: string; h0?: number; diamond?: boolean; flugoY?: number; sost2?: boolean; }

const paqMaterialaTlaq = new Map<string, THREE.MeshStandardMaterial>();
export function paqPukek(ca3aq: string, kf2: () => THREE.MeshStandardMaterial): THREE.MeshStandardMaterial {
  let pukekVop2 = paqMaterialaTlaq.get(ca3aq);
  if ( !pukekVop2 ) { pukekVop2 = kf2(); paqMaterialaTlaq.set(ca3aq, pukekVop2); }
  return pukekVop2;
}
