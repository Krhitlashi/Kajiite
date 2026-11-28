// ≺⧼ j͑ʃп́ꞇ ſɭɔƴ ʌ ɭ(ꞇԏ͕ᴎ 🎵 ⧽≻

import { noiseSrc as h1iq } from "./xetoh2.js";

const kozu = 0o1/0o20000;

export function kar7z(qa12ke: AudioContext, qa3akak: AudioNode, stih2: number, sahakani: number, j2wani: number, g2sa = 0o1, t6f = false) {
  const bole = qa12ke.createGain(), plosteq = ( t6f ? 0o3/0o40 : 0o20/0o100 ) * g2sa;
  const saboksahakani = t6f ? 0o1/0o20 : 0o1/0o10;
  const b6cam2sahakani = t6f ? 0o5/0o100 : 0o2/0o10;
  bole.gain.setValueAtTime(kozu, stih2);
  bole.gain.exponentialRampToValueAtTime(plosteq, stih2 + saboksahakani);
  bole.gain.setValueAtTime(plosteq, stih2 + Math.max(saboksahakani, sahakani - b6cam2sahakani));
  bole.gain.exponentialRampToValueAtTime(kozu, stih2 + sahakani);
  bole.gain.setValueAtTime(0o0/0o10, stih2 + sahakani);
  bole.connect(qa3akak);

  const j2wa = qa12ke.createOscillator();
  j2wa.type = "sawtooth";
  j2wa.frequency.value = j2wani;

  const h01elu = qa12ke.createOscillator();
  h01elu.type = "sine";
  h01elu.frequency.value = j2wani;
  const h01eluvem2 = qa12ke.createGain();
  h01eluvem2.gain.value = t6f ? 0o5/0o40 : 0o10/0o10;

  const hunutu5ekomani = qa12ke.createBiquadFilter();
  hunutu5ekomani.type = "lowpass";
  hunutu5ekomani.frequency.value = t6f ? 0o2570 : 0o1300;
  hunutu5ekomani.Q.value = 0o55/0o40;

  const xaqaditu5ekomani = qa12ke.createBiquadFilter();
  xaqaditu5ekomani.type = "bandpass";
  xaqaditu5ekomani.frequency.value = t6f ? 0o1234 : 0o1032;
  xaqaditu5ekomani.Q.value = t6f ? 0o4 : 0o5;

  const p2saditu5ekomani = qa12ke.createBiquadFilter();
  p2saditu5ekomani.type = "bandpass";
  p2saditu5ekomani.frequency.value = t6f ? 0o2032 : 0o1234;
  p2saditu5ekomani.Q.value = 0o4;

  const cakox2q = qa12ke.createGain();
  cakox2q.gain.value = 0o63/0o100;

  j2wa.connect(hunutu5ekomani);
  h01elu.connect(h01eluvem2);
  h01eluvem2.connect(hunutu5ekomani);
  hunutu5ekomani.connect(cakox2q);
  cakox2q.connect(xaqaditu5ekomani);
  xaqaditu5ekomani.connect(bole);

  const p2saditu5ekomanivem2 = qa12ke.createGain();
  p2saditu5ekomanivem2.gain.value = t6f ? 0o6/0o10 : 0o3/0o100;
  cakox2q.connect(p2saditu5ekomani);
  p2saditu5ekomani.connect(p2saditu5ekomanivem2);
  p2saditu5ekomanivem2.connect(bole);

  const csara: ( OscillatorNode | AudioBufferSourceNode )[] = [];
  if ( !t6f ) {
    const xaqadix6mi = qa12ke.createOscillator();
    xaqadix6mi.frequency.value = 0o7/0o100 + Math.random() * 0o5/0o100;
    const xaqadix6mivem2 = qa12ke.createGain();
    xaqadix6mivem2.gain.value = 0o252;
    xaqadix6mi.connect(xaqadix6mivem2);
    xaqadix6mivem2.connect(xaqaditu5ekomani.frequency);

    const p2sadix6mi = qa12ke.createOscillator();
    p2sadix6mi.frequency.value = 0o1/0o20 + Math.random() * 0o1/0o20;
    const p2sadix6mivem2 = qa12ke.createGain();
    p2sadix6mivem2.gain.value = 0o360;
    p2sadix6mi.connect(p2sadix6mivem2);
    p2sadix6mivem2.connect(p2saditu5ekomani.frequency);

    const naxox6mi = qa12ke.createOscillator();
    naxox6mi.frequency.value = 0o14/0o10 + Math.random() * 0o1/0o10;
    const naxox6mivem2 = qa12ke.createGain();
    naxox6mivem2.gain.value = 0o15/0o100;
    naxox6mi.connect(naxox6mivem2);
    naxox6mivem2.connect(cakox2q.gain);

    const hx6mi = h1iq(qa12ke);
    const htu5ekomani = qa12ke.createBiquadFilter();
    htu5ekomani.type = "bandpass";
    htu5ekomani.frequency.value = 0o404;
    htu5ekomani.Q.value = 0o63/0o100;
    const hvem2 = qa12ke.createGain();
    hvem2.gain.value = 0o6/0o1000;
    hx6mi.connect(htu5ekomani);
    htu5ekomani.connect(hvem2);
    hvem2.connect(bole);

    csara.push(xaqadix6mi, p2sadix6mi, naxox6mi, hx6mi);
  }

  [ j2wa, h01elu, ...csara ].forEach(tsiq => { tsiq.start(stih2); tsiq.stop(stih2 + sahakani + 0o5/0o40); });
}
