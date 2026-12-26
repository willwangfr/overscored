// A tiny mood reader: word and letter-group weights, learned offline. It runs in the page and sends nothing.
(function (root) {
  const norm = s => s.toLowerCase().replace(/[’‘]/g, "'").replace(/\d+/g, '0');
  function features(text) {
    const w = norm(text).match(/[a-z0']+/g) || [], f = new Set();
    w.forEach((x, i) => { f.add('w:' + x); if (i) f.add('b:' + w[i - 1] + ' ' + x); if (i > 1) f.add('t:' + w[i - 2] + ' ' + w[i - 1] + ' ' + x);
      if (x.length > 4) { const y = '<' + x + '>'; for (let k = 0; k + 5 <= y.length; k++) f.add('c:' + y.slice(k, k + 5)); } });
    if (w.length) f.add('s:' + w[0]); if (/!/.test(text)) f.add('p:!'); if (/\?/.test(text)) f.add('p:?'); if (/\.\.\.|…/.test(text)) f.add('p:...');
    if (/[A-Z]{3,}/.test(text) && text === text.toUpperCase()) f.add('p:CAPS');
    return [...f];
  }
  function read(model, text) {
    const s = model.bias.map(b => b / 100); let hits = 0;
    for (const f of features(text)) { const w = model.w[f]; if (w) { hits++; for (let i = 0; i < s.length; i++) s[i] += w[i] / 100; } }
    const m = Math.max(...s), e = s.map(x => Math.exp(x - m)), z = e.reduce((a, b) => a + b);
    return { p: e.map(x => x / z), hits, moods: model.moods };
  }
  const best = r => { let i = 0; r.p.forEach((p, k) => { if (p > r.p[i]) i = k; }); return [r.moods[i], r.p[i]]; };
  root.Mood = { features, read, best };
})(typeof module === 'object' ? module.exports : window);
