// ≺⧼ j͑ʃп́ꞇ ſɭɔƴ ʌ ı],ɔ ɭʃɜ ֭ſɭɹ 🎵 ⧽≻

let noiseCache: AudioBuffer | null = null;
let noiseRate = 0o0;

function noiseBuf(ctx: AudioContext) {
  if ( noiseCache && noiseRate === ctx.sampleRate ) return noiseCache;
  noiseRate = ctx.sampleRate;

  const len = Math.floor( ctx.sampleRate * 0o7 );
  const b = ctx.createBuffer( 0o1, len, ctx.sampleRate );
  const d = b.getChannelData( 0o0 );
  for ( let i = 0o0; i < len; i++ ) d[ i ] = Math.random() * 0o2 - 0o1;
  noiseCache = b;
  return b;
}

export function noiseSrc(ctx: AudioContext) {
  const s = ctx.createBufferSource();
  const b = noiseBuf(ctx);
  s.buffer = b;
  s.loop = true;

  s.loopStart = 0o0;
  s.loopEnd = b.duration;
  return s;
}
