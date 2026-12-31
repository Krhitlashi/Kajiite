// ≺⧼ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ j͑ʃ'ɜ ſןɹ 📃 ⧽≻

// ⟨ ֭ſɭэ ſןɜ }ʃꞇ 📃 ⟩
export type H6poni = "h6po" | "sost2" | "tebe";
export const TANEKKA5IK: Record<H6poni, number> = { h6po: 0o40, sost2: 0o100, tebe: 0o400 };

export interface MangxajxVop2 { key: string; kef: string; weh2K2fe: number; c2xKef: string; h6poni: H6poni; }
export const FOKS: MangxajxVop2[] = [
  { key: "fok0", kef: "ហ្វុក អ៊ីម៉ាសាយ · សំបកលីគែន", weh2K2fe: 0xe0d8c0, c2xKef: "នំបុ័ងលីគែនក្តៅ , ទាយឺត , ចំហាយក្តៅ។", h6poni: "sost2" },
  { key: "fok1", kef: "ហ្វុក អ៊ីម៉ាសាយ · ស្រទាប់ស្លឹកមីន", weh2K2fe: 0xd0e0c8, c2xKef: "ស្រទាប់ត្រជាក់លើសាច់ដិត · ព្រៃដកដង្ហើម។", h6poni: "sost2" },
  { key: "fok2", kef: "ហ្វុក អ៊ីម៉ាសាយ · ម្រេច", weh2K2fe: 0xd8c8b0, c2xKef: "ម្រេចខ្មៅចាប់ · នំបុ័ងឆ្លើយផ្អែម។", h6poni: "sost2" },
];
export const TLAS: MangxajxVop2[] = [
  { key: "tla0", kef: "តឡាទីវ៉ា · បុរាណ", weh2K2fe: 0xc8e8d0, c2xKef: "ទឹកខ្មេះ , ទឹកដោះគោ , ស្លឹកមីន , ភ្លឹបភ្លែត · សំឡេងភ្លឺ។", h6poni: "h6po" },
  { key: "tla1", kef: "តឡាទីវ៉ា · ទឹកឃ្មុំ", weh2K2fe: 0xe8d0a0, c2xKef: "ទឹកឃ្មុំលើជាតិអាស៊ីត · ស្លឹកមីនខាងក្រោម។", h6poni: "h6po" },
  { key: "tla2", kef: "តឡាទីវ៉ា · ទឹកស្ករបេធូឡាត្រជាក់", weh2K2fe: 0xc0e0e8, c2xKef: "ទឹកស្ករបេធូឡាត្រជាក់ · ជ្រលងក្នុងកែវ។", h6poni: "h6po" },
];
export const PUSSXLEFOPIKOXEMANI: MangxajxVop2[] = [
  { key: "puss0", kef: "ពូសស្លេហ្វូ · កែវមុក្តា", weh2K2fe: 0xe8e8f8, c2xKef: "ផ្ទុះត្រជាក់ជាតិទឹក ជាមួយរសជាតិផ្អែមស្រាលក្រោយបរិភោគ។", h6poni: "tebe" },
];

export const M7XOXEMANI: MangxajxVop2[] = [ ...FOKS, ...TLAS, ...PUSSXLEFOPIKOXEMANI ];
