// ≺⧼ j͑ʃп́ꞇ ſɭɔƴ ʌ ֭ſɭᴜ ֭ſɭw }ʃᴜȝ 🎵 ⧽≻

export interface BoleEg2b2 {
  t: number;
  i: string;
  f?: number;
  d: number;
  v?: number;
  dur?: number;
  cresc?: number;
  toot?: boolean;
  g?: number;
  gi?: number;
  gk?: number;
  gj?: number;
  gs?: number;
}

export interface HateCal {
  t: number;
  f: number;
  d: number;
  v: number;
  dur?: number;
  cresc?: boolean;
  toot?: boolean;
}

export interface Hate {
  id: number;
  n: string;
  i: string;
  len: number;
  notes: HateCal[];
}

export interface Qaroxema {
  n: string;
  a: number;
  b: number;
}

export interface SpuroDateno {
  events: BoleEg2b2[];
  bpq?: number;
  ppb?: number;
  dur: number;
  grupoj?: Hate[];
  secs: Qaroxema[];
}
