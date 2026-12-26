// Piano mode: every key is always the same note, laid out like GarageBand's musical typing, so it can be learned.
{
const $ = id => document.getElementById(id), O = window.Overscored;
const CODES = ['KeyA', 'KeyW', 'KeyS', 'KeyE', 'KeyD', 'KeyF', 'KeyT', 'KeyG', 'KeyY', 'KeyH', 'KeyU', 'KeyJ', 'KeyK', 'KeyO', 'KeyL', 'KeyP', 'Semicolon', 'Quote']; // C4 to F5, one semitone each
const CAPS = CODES.map(c => c === 'Semicolon' ? ';' : c === 'Quote' ? '’' : c[3]);
const NAMES = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'], FLATS = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B'];
const finger = matchMedia('(pointer: coarse)').matches; // no keyboard to match, so show note names
if (finger) { document.body.classList.add('finger'); }
const label = (m, flat) => finger ? (flat ? FLATS : NAMES)[m % 12] : CAPS[m - 60];
const black = m => [1, 3, 6, 8, 10].includes(m % 12);
// Public domain tunes. Capitals are the octave from middle C, small letters the one above, :n is the length in beats.
const SONGS = {
  'Jingle Bells': [170, 'E E E:2 E E E:2 E G C:1.5 D:.5 E:4 F F F:1.5 F:.5 F E E E:.5 E:.5 E D D E D:2 G:2 E E E:2 E E E:2 E G C:1.5 D:.5 E:4 F F F:1.5 F:.5 F E E E:.5 E:.5 G G F D C:4'],
  'Deck the Halls': [150, 'c:1.5 Bb:.5 A G F G A F G:.5 A:.5 Bb:.5 G:.5 A:1.5 G:.5 F E F:2 c:1.5 Bb:.5 A G F G A F G:.5 A:.5 Bb:.5 G:.5 A:1.5 G:.5 F E F:2'],
  'Auld Lang Syne': [100, 'C F:1.5 F:.5 F A G:1.5 F:.5 G A F:1.5 F:.5 A c d:3 d c:1.5 A:.5 A F G:1.5 F:.5 G A F:1.5 D:.5 D C F:3'],
  'Happy Birthday': [110, 'C:.75 C:.25 D C F E:2 C:.75 C:.25 D C G F:2 C:.75 C:.25 c A F E D Bb:.75 Bb:.25 A F G F:2'],
  'Twinkle Twinkle': [120, 'C C G G A A G:2 F F E E D D C:2 G G F F E E D:2 G G F F E E D:2 C C G G A A G:2 F F E E D D C:2'],
  'Ode to Joy': [130, 'E E F G G F E D C C D E E:1.5 D:.5 D:2 E E F G G F E D C C D E D:1.5 C:.5 C:2'],
  'When the Saints': [170, 'C E F G:4 C E F G:4 C E F G:2 E:2 C:2 E:2 D:4 E E D C:3 C E:2 G:2 G F:4 E F G:2 E:2 C:2 D:2 C:4'],
  'Für Elise': [140, 'e d# e d# e B d c A:3 C E A B:3 E G# B c:3 E e d# e d# e B d c A:3 C E A B:3 E c B A:4'],
};
const PITCH = { C: 60, D: 62, E: 64, F: 65, G: 67, A: 69, B: 71, c: 72, d: 74, e: 76, f: 77 };
const parse = s => s.split(' ').map(x => { const [n, b] = x.split(':'); return { m: PITCH[n[0]] + (n[1] === '#' ? 1 : n[1] === 'b' ? -1 : 0), b: +(b || 1), flat: n[1] === 'b' }; });

let on = false, shift = 0, song = null, at = 0, wrong = 0, played = [], demo = 0, moved = 0, down = new Map();
$('keys').innerHTML = CODES.map((c, i) => { const m = 60 + i, w = CODES.slice(0, i).filter((_, j) => !black(60 + j)).length; return `<button type="button" tabindex="-1" class="${black(m) ? 'b' : 'w'}" data-i="${i}" style="${black(m) ? `left:calc(${w} * 100% / 11)` : ''}"><b>${CAPS[i]}</b><i>${NAMES[m % 12]}</i></button>`; }).join('');
const keys = [...$('keys').children], el = i => keys.find(k => +k.dataset.i === i);
// Show the letters printed on this person's own keyboard, where the browser can tell us.
navigator.keyboard?.getLayoutMap?.().then(map => CODES.forEach((c, i) => { const v = map.get(c); if (v) { CAPS[i] = v.toUpperCase(); el(i).firstChild.textContent = CAPS[i]; } if (song) lesson(); }), () => {});
$('tune').innerHTML = '<option value="">Play freely</option>' + Object.keys(SONGS).map(s => `<option>${s}</option>`).join('');

function lesson() {
  $('line').innerHTML = song ? song.notes.map((n, i) => `<span class="${i < at ? 'did' : i === at ? 'next' : ''}" style="flex:0 0 ${Math.max(34, 30 + n.b * 26)}px">${label(n.m, n.flat)}</span>`).join('') : '';
  keys.forEach(k => k.classList.toggle('next', !!song && !demo && song.notes[at]?.m === 60 + +k.dataset.i));
  const s = $('line').children[at]; if (s) $('line').scrollTo({ left: s.offsetLeft - $('line').clientWidth / 2 + s.offsetWidth / 2, behavior: O.calm || performance.now() - moved < 260 ? 'auto' : 'smooth' }); moved = performance.now();
}
const say = t => { $('tell').textContent = t; };
function pick(name) {
  demo++; demo = 0; at = 0; wrong = 0; played = []; song = name ? { name, bpm: SONGS[name][0], notes: parse(SONGS[name][1]) } : null; $('hear').disabled = !song; lesson();
  say(song ? `Press the lit key. Wider letters last longer.` : finger ? 'Tap the keys, or slide along them.' : 'Middle row is the white keys, the row above is the black keys. Z and X change octave.');
}
function sound(m) { O.wake(); const E = O.engine; if (E) E.note(m, O.now(), $('voice').value); played.push({ m, born: performance.now(), flat: song?.notes.some(n => n.flat) }); if (played.length > 80) played.shift(); }
function press(i, byHand = true) {
  const m = 60 + i + (byHand ? shift * 12 : 0); el(i)?.classList.add('down'); sound(m);
  if (!byHand || !song || demo) return;
  if (at >= song.notes.length) { at = 0; wrong = 0; }
  if (song.notes[at].m === 60 + i) { at++; if (at === song.notes.length) { say(wrong ? `You played ${song.name}, with ${wrong} wrong ${wrong === 1 ? 'key' : 'keys'}. Once more?` : `You played ${song.name} without a mistake.`); setTimeout(() => on && O.engine?.sfx('applause', O.now()), 500); } else if (at === 1) say('Keep going.'); }
  else { wrong++; say(`That was ${label(60 + i, false)}. The next key is ${label(song.notes[at].m, song.notes[at].flat)}.`); }
  lesson();
}
const lift = i => el(i)?.classList.remove('down');
async function hear() {
  if (!song) return; if (demo) return stopDemo(); const me = demo = Date.now(), beat = 60000 / song.bpm; at = 0; wrong = 0; $('hear').textContent = 'Stop'; O.wake(); let t = performance.now() + 150;
  for (let k = 0; k < song.notes.length; k++) { const n = song.notes[k]; await new Promise(r => setTimeout(r, Math.max(0, t - performance.now()))); if (demo !== me) return; at = k; lesson(); press(n.m - 60, false); setTimeout(() => lift(n.m - 60), Math.min(260, n.b * beat * .8)); t += n.b * beat; }
  await new Promise(r => setTimeout(r, Math.max(0, t - performance.now()))); if (demo === me) { stopDemo(); say('Your turn. Press the lit key.'); }
}
function stopDemo() { demo = 0; at = 0; $('hear').textContent = 'Hear it'; keys.forEach(k => k.classList.remove('down')); lesson(); }

function show(v) {
  if (v === on) return; on = v; document.body.classList.toggle('piano', v); O.leaveTyping(v); $('mode').textContent = v ? 'Back to typing' : 'Piano'; $('mode').setAttribute('aria-pressed', v);
  if (v) { document.activeElement?.blur(); shift = 0; if (!$('tune').dataset.set) { $('tune').dataset.set = 1; $('tune').value = O.festive() ? 'Jingle Bells' : 'Ode to Joy'; } pick($('tune').value); requestAnimationFrame(draw); } else { demo = 0; $('hear').textContent = 'Hear it'; }
}
$('mode').onclick = e => { e.currentTarget.blur(); show(!on); };
$('tune').onchange = e => { stopDemo(); pick(e.target.value); e.target.blur(); }; $('voice').onchange = e => e.target.blur(); $('hear').onclick = e => { e.currentTarget.blur(); hear(); };
addEventListener('keydown', e => {
  if (!on || e.metaKey || e.ctrlKey || e.altKey || e.target.tagName === 'SELECT') return; if (e.code === 'Escape') return show(false);
  const i = CODES.indexOf(e.code); if (i >= 0) { e.preventDefault(); if (!e.repeat && !down.has(e.code)) { down.set(e.code, i); if (demo) stopDemo(); press(i); } return; }
  if ((e.code === 'KeyZ' || e.code === 'KeyX') && !e.repeat) { shift = Math.max(-2, Math.min(2, shift + (e.code === 'KeyX' ? 1 : -1))); say(shift ? `${Math.abs(shift)} octave${Math.abs(shift) > 1 ? 's' : ''} ${shift > 0 ? 'up' : 'down'}.` : 'Back at middle C.'); }
});
addEventListener('keyup', e => { if (down.has(e.code)) { lift(down.get(e.code)); down.delete(e.code); } });
addEventListener('blur', () => { down.clear(); keys.forEach(k => k.classList.remove('down')); });
const touch = new Map(), under = e => { const k = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('#keys button'); return k ? +k.dataset.i : null; };
$('keys').addEventListener('pointerdown', e => { const i = under(e); if (i === null) return; e.preventDefault(); $('keys').setPointerCapture(e.pointerId); if (demo) stopDemo(); touch.set(e.pointerId, i); press(i); });
$('keys').addEventListener('pointermove', e => { if (!touch.has(e.pointerId)) return; const i = under(e), was = touch.get(e.pointerId); if (i !== null && i !== was) { lift(was); touch.set(e.pointerId, i); press(i); } }); // sliding a finger along plays a run
for (const t of ['pointerup', 'pointercancel']) $('keys').addEventListener(t, e => { if (touch.has(e.pointerId)) { lift(touch.get(e.pointerId)); touch.delete(e.pointerId); } });

const cv = $('staff'), g = cv.getContext('2d');
function draw(ms) {
  if (!on) return; requestAnimationFrame(draw); const W = cv.clientWidth, H = cv.clientHeight, D = Math.min(devicePixelRatio || 1, 2); if (cv.width !== Math.round(W * D) || cv.height !== Math.round(H * D)) { cv.width = Math.round(W * D); cv.height = Math.round(H * D); }
  g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H); g.fillStyle = g.strokeStyle = getComputedStyle(document.body).color; O.snow(g, W, H, ms);
  const s = Math.max(9, Math.min(16, H / 13)), y0 = H / 2 - 2 * s, left = 26 + s * 4.2, gap = s * 2.7, room = Math.max(1, Math.floor((W - left - 30) / gap)), show = played.slice(-room), recent = show.length ? ms - show[show.length - 1].born : 1e9, amp = O.calm ? 0 : Math.max(0, 1 - recent / 700) * s * .3;
  g.globalAlpha = .75; g.lineWidth = 1.1; for (let l = 0; l < 5; l++) { g.beginPath(); for (let x = 20; x <= W - 20; x += 12) g[x === 20 ? 'moveTo' : 'lineTo'](x, y0 + l * s + Math.sin(x * .02 + l * 1.7 + ms * .03) * Math.sin(Math.PI * (x - 20) / (W - 40)) * amp); g.stroke(); } g.globalAlpha = 1; O.clef(g, 26, y0, s);
  show.forEach((n, i) => { const pc = n.m % 12, letter = (n.flat ? [0, 1, 1, 2, 2, 3, 4, 4, 5, 5, 6, 6] : [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6])[pc], st = letter + 7 * (Math.floor(n.m / 12) - 5), y = y0 + 4 * s - (st - 2) * s / 2, x = left + i * gap, z = O.calm ? 1 : 1 + .9 * Math.max(0, 1 - (ms - n.born) / 220) ** 2, up = st < 6 ? -1 : 1, R = s * .62;
    g.lineWidth = 1.2; for (let k = 0; k >= st; k -= 2) { const ly = y0 + 4 * s - (k - 2) * s / 2; g.beginPath(); g.moveTo(x - s, ly); g.lineTo(x + s, ly); g.stroke(); } for (let k = 12; k <= st; k += 2) { const ly = y0 + 4 * s - (k - 2) * s / 2; g.beginPath(); g.moveTo(x - s, ly); g.lineTo(x + s, ly); g.stroke(); }
    g.beginPath(); g.ellipse(x, y, R * 1.12 * z, R * .8 * z, -.36, 0, 7); g.fill(); g.lineWidth = 1.6; g.beginPath(); g.moveTo(x - up * R * .95, y); g.lineTo(x - up * R * .95, y + up * s * 3.2); g.stroke();
    if (black(n.m)) { g.font = `${s * 1.7}px "Old Standard TT",Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n.flat ? '♭' : '♯', x - s * 1.35, y); }
    g.font = `400 ${Math.max(13, s * 1.05)}px "Old Standard TT",Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillText((n.flat ? FLATS : NAMES)[pc], x, y0 + 4 * s + s * 4.4); });
  g.textAlign = 'start';
}
window.__piano = { SONGS, parse, CODES, get at() { return at; }, get on() { return on; }, get played() { return played.map(n => n.m); }, get demo() { return !!demo; } };
}
