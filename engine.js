// The score. Everything takes an explicit time, so the same code plays live or renders offline.
(function (root) {
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  const MAJ = [0, 2, 4, 7, 9], MIN = [0, 3, 5, 7, 10], HAR = [0, 1, 3, 7, 8];
  // Every mood is built on D, so any one can cut to any other on the next beat.
  const MOODS = {
    neutral: { bpm: 84, scale: MAJ, lead: 'piano', chords: [[50, 57, 64, 66], [47, 54, 62, 66], [43, 55, 59, 62], [45, 57, 61, 64]], pad: .16, cut: 1100 },
    ominous: { bpm: 56, scale: HAR, lead: 'low', chords: [[38, 45, 50, 51], [38, 44, 50, 53]], pad: .5, cut: 480 },
    triumph: { bpm: 116, scale: MAJ, lead: 'brass', chords: [[50, 57, 62, 66], [43, 59, 62, 67], [47, 59, 62, 66], [45, 57, 61, 69]], pad: .46, cut: 3200 },
    anger: { bpm: 138, scale: MIN, lead: 'stab', chords: [[38, 50, 53, 57], [34, 50, 53, 58], [31, 50, 55, 58], [33, 49, 52, 57]], pad: .22, cut: 1300 },
    romance: { bpm: 70, scale: MAJ, lead: 'violin', chords: [[50, 57, 61, 66], [43, 59, 62, 66], [40, 55, 59, 62], [45, 55, 61, 64]], pad: .44, cut: 2100 },
    sad: { bpm: 58, scale: MIN, lead: 'piano', chords: [[38, 53, 57, 62], [34, 53, 58, 62], [41, 53, 57, 60], [36, 52, 55, 60]], pad: .3, cut: 850 },
    panic: { bpm: 152, scale: HAR, lead: 'pizz', chords: [[38, 50, 53, 57], [38, 51, 55, 58]], pad: .14, cut: 1700 },
    playful: { bpm: 124, scale: MAJ, lead: 'bell', chords: [[50, 57, 62, 66], [45, 57, 61, 67], [43, 59, 62, 67], [45, 57, 61, 64]], pad: .05, cut: 1500 },
    // Holiday moods: each letter plays the next note of a public domain tune, over a chord that fits all of it.
    xmas: { bpm: 104, scale: MAJ, lead: 'bell', chords: [[50, 57, 62, 66], [50, 57, 62, 69]], pad: .2, cut: 2400, tune: [2, 2, 2, 2, 2, 2, 2, 4, 0, 1, 2, 3, 3, 3, 3, 3, 2, 2, 2, 2, 1, 1, 2, 1, 4, 2, 2, 2, 2, 2, 2, 2, 4, 0, 1, 2, 3, 3, 3, 3, 3, 2, 2, 2, 4, 4, 3, 1, 0] },
    newyear: { bpm: 88, scale: MAJ, lead: 'brass', chords: [[50, 57, 62, 66], [50, 57, 62, 69]], pad: .5, cut: 2600, tune: [-3, 0, 0, 0, 2, 1, 0, 1, 2, 0, 0, 2, 4, 5, 5, 4, 2, 2, 0, 1, 0, 1, 2, 0, -2, -2, -3, 0] },
  };
  const DIATONIC = [0, 2, 4, 5, 7, 9, 11];
  function Engine(ac, out) {
    const bus = ac.createGain(), tone = ac.createBiquadFilter(), comp = ac.createDynamicsCompressor(), wet = ac.createConvolver(), send = ac.createGain(), master = ac.createGain();
    tone.type = 'lowpass'; tone.frequency.value = 14000; comp.threshold.value = -16; comp.ratio.value = 5; comp.attack.value = .004; comp.release.value = .22; master.gain.value = .8; send.gain.value = .5;
    const len = 2.8 * ac.sampleRate | 0, ir = ac.createBuffer(2, len, ac.sampleRate), noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    let s = 1; const rnd = () => ((s = Math.imul(s, 48271) % 2147483647) / 2147483647 + 1) % 1 * 2 - 1;
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let y = 0; for (let i = 0; i < len; i++) { y += (rnd() - y) * (.55 - .4 * i / len); d[i] = y * Math.pow(1 - i / len, 2.6); } }
    { const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = rnd(); }
    wet.buffer = ir; tone.connect(comp); tone.connect(send).connect(wet).connect(comp); comp.connect(master).connect(out);
    const music = ac.createGain(); music.connect(bus);
    const LOUD = { bruh: 3, boom: 1.3, fail: 2.4, cash: 2.6, scratch: 6, crickets: 5, rimshot: 2, ding: 2.4, horn: 4, fart: 2.4, knock: 1.8 };

    function osc(type, f, t, d, g, to, detune = 0) { const o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); o.detune.value = detune; o.connect(g); o.start(t); o.stop(t + d); return o; }
    function env(t, a, peak, d, dest, back) {
      const g = ac.createGain(); g.gain.setValueAtTime(.0001, t);
      // Backspace plays a note the wrong way round: a swell that cuts off.
      if (back) { g.gain.exponentialRampToValueAtTime(peak, t + d * .85); g.gain.linearRampToValueAtTime(.0001, t + d * .87); }
      else { g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + d); }
      g.connect(dest); return g;
    }
    const lp = (f, dest, q = .7) => { const b = ac.createBiquadFilter(); b.type = 'lowpass'; b.frequency.value = f; b.Q.value = q; b.connect(dest); return b; };
    const V = {
      piano(m, t, v, to, back) { const d = back ? .32 : 2.2, g = env(t, .004, .3 * v, d, lp(900 + 2600 * v, to), back), f = hz(m); osc('triangle', f, t, d, g); osc('sine', f * 2.001, t, d, env(t, .003, .1 * v, d * .5, to, back)); osc('sine', f * 4.01, t, .3, env(t, .002, .035 * v, .28, to, back)); },
      low(m, t, v, to, back) { V.piano(m - 24, t, v * 1.3, to, back); },
      bell(m, t, v, to, back) { const d = back ? .28 : 1.1, f = hz(m + 12); osc('sine', f, t, d, env(t, .002, .2 * v, d, to, back)); osc('sine', f * 3.0, t, .4, env(t, .002, .06 * v, .35, to, back)); },
      pizz(m, t, v, to, back) { const d = .24, g = env(t, .003, .3 * v, d, lp(2200, to, 2), back); osc('sawtooth', hz(m), t, d, g); },
      stab(m, t, v, to, back) { const d = .34, b = lp(1700, to, 1.5), g = env(t, .008, .2 * v, d, b, back); for (const c of [-9, 8]) osc('sawtooth', hz(m - 12), t, d, g, to, c); },
      brass(m, t, v, to, back, d = .7) { const b = lp(500, to, 1.2); b.frequency.setValueAtTime(500, t); b.frequency.linearRampToValueAtTime(2600, t + .09); b.frequency.exponentialRampToValueAtTime(900, t + d); const g = env(t, .03, .16 * v, d, b, back); for (const c of [-7, 0, 7]) osc('sawtooth', hz(m), t, d, g, to, c); },
      violin(m, t, v, to, back, d = 1.3) { const g = env(t, .09, .13 * v, d, lp(2600, to), back), o = osc('sawtooth', hz(m), t, d, g), p = osc('sawtooth', hz(m), t, d, g, to, 6), l = ac.createOscillator(), a = ac.createGain(); l.frequency.value = 5.6; a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(16, t + .4); l.connect(a); a.connect(o.detune); a.connect(p.detune); l.start(t); l.stop(t + d); },
    };
    function drum(t, v, f = 70, d = .5) { const g = env(t, .003, v, d, music), o = osc('sine', f * 1.9, t, d, g); o.frequency.exponentialRampToValueAtTime(f, t + .07); hiss(t, v * .3, .07, 700); }
    function hiss(t, v, d, f, type = 'bandpass', swell) { const n = ac.createBufferSource(), b = ac.createBiquadFilter(); n.buffer = noise; n.loop = true; b.type = type; b.frequency.value = f; const g = env(t, .002, v, d, music, swell); n.connect(b).connect(g); n.start(t, .3); n.stop(t + d); }
    function strings(notes, t, d, v, cut, trem) {
      const b = lp(cut, music), g = ac.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v * .11, t + Math.min(.5, d * .35)); g.gain.setValueAtTime(v * .11, t + d * .75); g.gain.linearRampToValueAtTime(.0001, t + d + .5); g.connect(b);
      let to = g; if (trem) { const w = ac.createGain(), l = ac.createOscillator(), a = ac.createGain(); w.gain.value = .6; l.frequency.value = trem; a.gain.value = .4; l.connect(a).connect(w.gain); l.start(t); l.stop(t + d + .6); w.connect(g); to = w; }
      for (const m of notes) for (const c of [-8, 7]) osc('sawtooth', hz(m), t, d + .6, to, music, c + (m % 3));
    }

    let mood = 'neutral', want = 'neutral', state = 'rest', step = 0, bar = 0, next = 0, energy = 0, heldAt = 0;
    const log = [];
    function play(t, dur) {                       // one sixteenth note of the current mood
      const m = MOODS[mood], c = m.chords[bar % m.chords.length], s = step % 16, e = .55 + .45 * energy, P = (k, n, v) => V[k](n, t, v * e, music), long = dur * 16;
      if (s === 0) strings(c, t, long, m.pad * (.7 + .5 * energy), m.cut * (.7 + .6 * energy), mood === 'ominous' ? 7 : 0);
      if (mood === 'neutral' && s % 4 === 0) P('piano', c[[0, 2, 3, 2][s / 4]] + (s ? 0 : 0), .5);
      if (mood === 'ominous') { if (s === 0) { drum(t, .55, 44, 1.4); V.piano(26, t, .9, music); } if (s === 3) drum(t, .3, 44, 1); if (s === 10 && bar % 2) P('violin', 75, .5); }
      if (mood === 'triumph') { if ([0, 6, 8, 12].includes(s)) { P('brass', c[3], .9); P('brass', c[1], .7); } if ([0, 8, 14, 15].includes(s)) drum(t, .55 * e, 74, .5); if (s === 0) hiss(t, .16, 1.1, 6500, 'highpass'); if (s % 2 === 0) P('violin', c[1 + (s / 2) % 3] + 24, .28); }
      if (mood === 'anger') { if ([0, 3, 6, 8, 11, 14].includes(s)) drum(t, (s % 8 ? .5 : .85) * e, 58, .35); if ([4, 12].includes(s)) hiss(t, .3 * e, .14, 1500); if ([0, 3, 6, 10].includes(s)) { P('stab', c[0] + 12, 1.1); P('stab', c[1] + 12, .8); } if (s % 2 === 0) P('pizz', c[0] + 12, .5); }
      if (mood === 'romance') { if (s % 2 === 0) P('piano', c[[0, 1, 2, 3, 2, 3, 1, 2][s / 2]] + (s > 7 ? 12 : 0), .42); if (s === 0 || s === 10) V.violin([78, 74, 76, 73][bar % 4] + (s ? 3 - bar % 2 : 0), t, .75 * e, music, false, dur * (s ? 6 : 10)); }
      if (mood === 'sad') { if ([0, 4, 6, 8, 12].includes(s)) P('piano', c[{ 0: 0, 4: 2, 6: 3, 8: 1, 12: 2 }[s]] + (s === 6 ? 12 : 0), .55); if (s === 0) V.violin(c[2] - 0, t, .6, music, false, long * .9); }
      if (mood === 'panic') { P('pizz', c[[0, 1, 2, 1, 3, 1, 2, 1][s % 8]] + 12, s % 4 ? .5 : .85); if (s % 4 === 0) hiss(t, .22, .03, 4200); if (s % 8 === 0) drum(t, .5, 50, .25); if (s === 8 && bar % 2) P('stab', 63, .9); }
      if (mood === 'xmas') { if (s % 2 === 0) { hiss(t, s % 4 ? .1 : .2, .09, 7800, 'highpass'); hiss(t + .045, .08, .06, 9000, 'highpass'); } if (s % 8 === 0) P('pizz', c[0] - (s ? 5 : 0), .9); if (s % 8 === 4) P('pizz', c[1], .5); }
      if (mood === 'newyear') { if (s === 0) { drum(t, .4 * e, 60, .8); hiss(t, .1, 1.4, 6000, 'highpass'); } if (s === 8) drum(t, .25 * e, 70, .5); if (s % 4 === 0) P('piano', c[s / 4], .4); }
      if (mood === 'playful') { if (s % 8 === 0) P('pizz', c[0] - 12 + (s ? 7 : 0), 1); if (s % 8 === 4) { P('pizz', c[2], .6); P('pizz', c[3], .6); } if ([2, 6, 7, 11, 14].includes(s)) P('bell', c[1 + s % 3] + 12, .45); }
    }
    // Made from scratch here: no samples, nothing borrowed.
    const fx = ac.createGain(), dip = ac.createGain(); fx.connect(comp); fx.connect(send); bus.connect(dip).connect(tone);
    const glide = (type, a, b, t, d, v, to = fx) => { const o = osc(type, a, t, d, env(t, .01, v, d, to)); o.frequency.exponentialRampToValueAtTime(b, t + d); return o; };
    const burst = (t, v, d, f, type = 'bandpass', q = 1, f2) => { const n = ac.createBufferSource(), b = ac.createBiquadFilter(); n.buffer = noise; n.loop = true; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f, t); if (f2) b.frequency.exponentialRampToValueAtTime(f2, t + d); n.connect(b).connect(env(t, .003, v, d, fx)); n.start(t, .1); n.stop(t + d); };
    const FX = {
      bruh(t) { // a low voice: a buzz pushed through the resonances of an "uh"
        const g = ac.createGain(), d = .62; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(1.5, t + .05); g.gain.setValueAtTime(1.5, t + .22); g.gain.exponentialRampToValueAtTime(.001, t + d); g.connect(fx);
        const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(118, t); o.frequency.exponentialRampToValueAtTime(74, t + d); o.start(t); o.stop(t + d);
        for (const [f0, f1, q, v] of [[380, 620, 7, 1], [900, 1180, 9, .6], [1500, 2450, 10, .25]]) { const b = ac.createBiquadFilter(), w = ac.createGain(); b.type = 'bandpass'; b.Q.value = q; b.frequency.setValueAtTime(f0, t); b.frequency.linearRampToValueAtTime(f1, t + .13); w.gain.value = v; o.connect(b).connect(w).connect(g); }
        burst(t, .3, .03, 500); burst(t + .4, .07, .26, 1100); },
      boom(t) { glide('sine', 130, 30, t, 1.7, .95); glide('triangle', 90, 36, t, .7, .4); burst(t, .5, .5, 260, 'lowpass'); },
      fail(t) { [[293, 0, .3], [277, .32, .3], [262, .64, .3], [247, .96, 1.1]].forEach(([f, o, d], i) => { const g = env(t + o, .03, .22, d, lp(1300, fx, 2)); for (const c of [-6, 6]) { const x = osc('sawtooth', f, t + o, d, g, fx, c); if (i === 3) x.frequency.linearRampToValueAtTime(f * .86, t + o + d); } }); },
      cash(t) { burst(t, .3, .05, 3000); burst(t + .1, .3, .05, 2400); for (const o of [.2, .32]) for (const f of [2093, 3136, 4186]) osc('sine', f, t + o, .9, env(t + o, .002, .1, .9, fx)); },
      scratch(t) { burst(t, .9, .13, 700, 'bandpass', 4, 3800); burst(t + .14, .9, .2, 3400, 'bandpass', 4, 350); },
      crickets(t) { for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) osc('sine', 4300 + r * 40, t + r * .55 + i * .05, .04, env(t + r * .55 + i * .05, .008, .09, .04, fx)); },
      rimshot(t) { glide('sine', 220, 150, t, .2, .6); glide('sine', 170, 110, t + .16, .22, .7); burst(t + .36, .4, .9, 6500, 'highpass'); burst(t + .36, .5, .1, 1800); },
      ding(t) { for (const [f, v] of [[1760, .26], [3520, .08], [5274, .04]]) osc('sine', f, t, 1.6, env(t, .002, v, 1.5, fx)); },
      horn(t) { for (const [o, d] of [[0, .12], [.16, .12], [.32, .7]]) for (const f of [466, 470, 587, 698]) osc('sawtooth', f, t + o, d, env(t + o, .01, .1, d, lp(3000, fx, 2))); },
      fart(t) { const g = env(t, .02, .5, .7, lp(520, fx, 5)), o = osc('sawtooth', 95, t, .7, g), l = ac.createOscillator(), a = ac.createGain(); o.frequency.linearRampToValueAtTime(58, t + .6); l.type = 'square'; l.frequency.setValueAtTime(23, t); l.frequency.linearRampToValueAtTime(34, t + .6); a.gain.value = 26; l.connect(a).connect(o.frequency); l.start(t); l.stop(t + .7); },
      knock(t) { for (const o of [0, .2, .4]) { glide('sine', 190, 95, t + o, .12, .8); burst(t + o, .3, .04, 900); } },
    };
    const bufs = {};
    const api = {
      load(s) { return Promise.all(Object.entries(s || {}).map(([k, b]) => ac.decodeAudioData(Uint8Array.from(atob(b), c => c.charCodeAt(0)).buffer).then(x => { bufs[k] = x; }, () => {}))); },
      get loaded() { return Object.keys(bufs).length; },
      FX: Object.keys(FX), // The score ducks under an effect, or the joke gets buried.
      sfx(k, t) { const b = bufs[k]; fx.gain.setValueAtTime(b ? 1 : LOUD[k], t); dip.gain.cancelScheduledValues(t); dip.gain.setTargetAtTime(.12, t, .015); dip.gain.setTargetAtTime(1, t + (b ? Math.max(.6, b.duration * .75) : .75), .3);
        if (b) { const n = ac.createBufferSource(); n.buffer = b; n.connect(fx); n.start(t); } else FX[k](t); },
      duck(on, t) { bus.gain.cancelScheduledValues(t); bus.gain.setTargetAtTime(on ? 0 : 1, t, .15); },
      MOODS, log,
      get mood() { return mood; }, get state() { return state; },
      setMood(k) { want = k; },
      key(deg, t, back) { const m = MOODS[want], n = m.tune ? 62 + 12 * Math.floor(deg / 7) + DIATONIC[(deg + 7) % 7] : 62 + 12 * Math.floor(deg / 5) + m.scale[deg % 5]; V[m.lead](n, t, back ? .8 : .75, bus, back); return n; },
      type(t) { energy = Math.min(1, energy + .09); if (state !== 'play') { if (state !== 'play' && next < t) { next = t; step = 0; } state = 'play'; music.gain.cancelScheduledValues(t); music.gain.setTargetAtTime(1, t, .03); tone.frequency.cancelScheduledValues(t); tone.frequency.setTargetAtTime(14000, t, .05); } },
      rewind(t) { state = 'rewind'; music.gain.cancelScheduledValues(t); music.gain.setTargetAtTime(.0, t, .05); tone.frequency.setTargetAtTime(1500, t, .08); energy *= .9; },
      hold(t) { if (state === 'hang') return; state = 'hang'; heldAt = t; tone.frequency.setTargetAtTime(14000, t, .05); music.gain.setTargetAtTime(1, t, .05); const min = ['sad', 'anger', 'panic', 'ominous'].includes(mood); strings([45, 57, 62, 64, 69], t, 7, .5, min ? 1100 : 1900, 9); },
      resolve(t) { state = 'end'; music.gain.cancelScheduledValues(t); music.gain.setTargetAtTime(1, t, .03); const min = MOODS[mood].scale !== MAJ, c = min ? [38, 50, 57, 62, 65] : [38, 50, 57, 62, 66]; strings(c, t, 2.6, .62, 2000); V.piano(38, t, .9, music); V.piano(min ? 77 : 78, t + .02, .6, music); drum(t, .35, 60, .8); },
      silence(t) { state = 'rest'; energy = 0; music.gain.cancelScheduledValues(t); music.gain.setTargetAtTime(0, t, .12); },
      mute(m, t) { master.gain.setTargetAtTime(m ? 0 : .8, t, .02); },
      // Schedule everything due before `until`. A new mood takes over on the next beat, not the next bar.
      run(now, until) {
        energy *= .994; if (next < now - .3) next = now;
        while (next < until) {
          if (state === 'play') {
            if (want !== mood && step % 4 === 0) { const was = mood; mood = want; step = 0; bar = 0; log.push([next, mood]); if (was !== mood) { drum(next, .5, 62, .9); hiss(next, .1, 1.2, 5200, 'highpass'); } }
            const d = 60 / MOODS[mood].bpm / 4; play(next, d); step++; if (step % 16 === 0) bar++; next += d;
          } else next += 60 / MOODS[mood].bpm / 4;
        }
      },
    };
    return api;
  }
  root.Score = { Engine, MOODS };
})(typeof module === 'object' ? module.exports : window);
