// O celular da demonstração: uma conversa que anda sozinha. Quem chama dá o tempo (tick), então pausar é só parar de chamar.
window.ZAP = (() => {
'use strict';
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e };
// Ilustrações próprias, no lugar das fotos do banco de imagens
const FOTO = [
  '<rect width="160" height="120" fill="#e9dcc6"/><circle cx="80" cy="62" r="47" fill="#fffaf1"/><circle cx="80" cy="62" r="35" fill="#f3e6d2"/><circle cx="80" cy="62" r="23" fill="#b5342b"/><path d="M62 52q18-15 36 1M59 63q21-13 42 0M63 74q17-11 34 0" stroke="#e2705a" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="80" cy="60" r="8" fill="#f2b632"/><path d="M99 43q13-9 18 3-10 7-18-3zM55 83q-13 4-15-7 11-4 15 7z" fill="#4f7d45"/><circle cx="110" cy="79" r="3" fill="#b5342b"/><circle cx="48" cy="48" r="2.500" fill="#b5342b"/>',
  '<rect width="160" height="120" fill="#2c1d22"/><circle cx="80" cy="40" r="44" fill="#f2b632" opacity=".16"/><circle cx="80" cy="40" r="24" fill="#f7cf74" opacity=".28"/><path d="M0 82h160v38H0z" fill="#7d2f2a"/><path d="M0 82h160v7H0z" fill="#9a4038"/><rect x="75" y="42" width="10" height="34" rx="2" fill="#fbeed6"/><path d="M80 24q9 10 0 18-9-8 0-18z" fill="#ffd36b"/><ellipse cx="80" cy="79" rx="12" ry="3.500" fill="#c9a26b"/><g fill="none" stroke="#f3e3d3" stroke-width="2"><path d="M37 38h22q0 20-11 20T37 38zM48 58v22M40 81h16M101 38h22q0 20-11 20t-11-20zM112 58v22M104 81h16"/></g><path d="M39 46h18q-2 10-9 10t-9-10zM103 46h18q-2 10-9 10t-9-10z" fill="#c8434a"/><ellipse cx="48" cy="103" rx="25" ry="8" fill="#fffaf1"/><ellipse cx="112" cy="103" rx="25" ry="8" fill="#fffaf1"/><ellipse cx="48" cy="102" rx="14" ry="4" fill="#ead9c0"/><ellipse cx="112" cy="102" rx="14" ry="4" fill="#ead9c0"/>',
  '<rect width="160" height="120" fill="#3a342e"/><ellipse cx="80" cy="62" rx="63" ry="41" fill="#fffaf1"/><ellipse cx="80" cy="62" rx="51" ry="31" fill="#eee2cf"/><path d="M38 62q24-25 60-6l19-14-4 20 4 20-19-14q-36 19-60-6z" fill="#c98b4a"/><path d="M62 50l-6 25M75 47l-6 31M88 50l-5 25" stroke="#7c4a22" stroke-width="3" stroke-linecap="round"/><circle cx="48" cy="60" r="2.500" fill="#2c1d22"/><path d="M96 84q11-10 22 0-11 8-22 0z" fill="#f2b632"/><path d="M46 84q8-11 18-4-7 10-18 4zM100 38q10-6 15 3-9 6-15-3z" fill="#4f7d45"/>'];
const foto = i => `<svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${FOTO[i]}</svg>`;
const TOM = ['var(--b1)', 'var(--b2)', 'var(--b3)', 'var(--b4)', 'var(--b5)'];
const CARD = {
  base: c => { const d = el('div', 'zc zc-b'); d.append(el('small', '', c.t), el('b', 'zn', c.n), el('small', '', c.u)); const b = el('div', 'zbar'); c.l.forEach(([, p], i) => { const s = el('i'); s.style.flexGrow = p; s.style.background = TOM[i]; b.append(s) }); const u = el('ul'); c.l.forEach(([n, p, v], i) => { const l = el('li'), k = el('i'); k.style.background = TOM[i]; l.append(k, el('span', '', n), el('b', '', v)); u.append(l) }); d.append(b, u); return d },
  fotos: c => { const d = el('div', 'zc zc-f'); d.append(el('small', '', c.t)); const g = el('div', 'zfs'); c.l.forEach((n, i) => { const f = el('figure', i === 1 ? 'on' : ''); f.innerHTML = foto(i); f.append(el('figcaption', '', n)); g.append(f) }); d.append(g, el('p', '', c.s)); return d },
  email: c => { const d = el('div', 'zc zc-e'), h = el('div', 'zeh'), f = el('div', 'zef'), b = el('div', 'zeb'); h.append(el('small', '', c.de), el('b', '', c.a)); f.innerHTML = foto(1); b.append(el('strong', '', c.t), el('p', '', c.p), el('span', 'zbt', c.b), el('small', '', c.r)); d.append(h, f, b); return d },
  sms: c => { const d = el('div', 'zc zc-s'); d.append(el('small', '', c.t), el('p', '', c.p)); return d },
  margem: c => { const d = el('div', 'zc zc-m'), m = Math.max(...c.l.map(x => x[1])), g = el('div', 'zk'); c.k.forEach(([a, b, x]) => { const q = el('div'); q.append(el('small', '', a), el('b', 'zn', b), el('small', '', x)); g.append(q) }); d.append(el('small', '', c.t), g, el('small', '', c.x)); c.l.forEach(([n, v, t]) => { const l = el('div', 'zcn'), b = el('i'); b.style.width = v / m * 100 + '%'; l.append(el('span', '', n), b, el('b', '', t)); d.append(l) }); return d },
  promo: c => { const d = el('div', 'zc zc-p'), t = el('table'), h = el('tr'); c.h.forEach((x, i) => { const q = el('th', '', x); q.scope = 'col'; h.append(q) }); h.append(el('td')); t.append(h); c.l.forEach(([a, b, x, y, bom]) => { const r = el('tr'), q = el('th', '', a); q.scope = 'row'; r.append(q, el('td', '', b), el('td', '', x), el('td', bom ? 'sobe' : 'cai', y)); t.append(r) }); d.append(el('small', '', c.t), t, el('small', '', c.s)); return d },
  canais: c => { const d = el('div', 'zc zc-c'), m = Math.max(...c.l.map(x => x[1])); d.append(el('small', '', c.t)); c.l.forEach(([n, v, t], i) => { const l = el('div', 'zcn'), b = el('i'); b.style.width = v / m * 100 + '%'; b.className = i ? 'c2' : ''; l.append(el('span', '', n), b, el('b', '', t)); d.append(l) }); return d }
};
function monta(raiz, pessoa, mini) { // devolve a área das mensagens
  const T = IDIOMA.T; raiz.classList.add('zap'); raiz.classList.toggle('mini', !!mini); raiz.textContent = '';
  const h = el('div', 'zh'), av = el('span', 'zav'), n = el('div'); av.append(el('i', 'sbl mini')); av.setAttribute('aria-hidden', 'true');
  if (mini) n.append(el('b', '', T.pessoas[pessoa].aba), el('small', '', `${T.ui.celular} ${T.pessoas[pessoa].n}`)); else n.append(el('b', '', MARCA.nome), el('small', '', T.ui.online));
  h.append(av, n); const m = el('div', 'zm'); raiz.append(h, m); if (!mini) { const r = el('div', 'zr'); r.setAttribute('aria-hidden', 'true'); r.innerHTML = '<span></span><i><svg viewBox="0 0 24 24"><rect x="9" y="4" width="6" height="11" rx="3"/><path d="M6 12a6 6 0 0 0 12 0M12 18v3"/></svg></i>'; raiz.append(r) } return m;
}
function bolha(quem, r, T) {
  const b = el('div', 'zb' + (quem === 'eu' ? ' eu' : ''));
  if (r.audio) { const a = el('div', 'zau'); a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg><span class="on">' + [5, 9, 14, 8, 16, 11, 6, 13, 17, 10, 7, 12, 15, 9, 5, 8, 12, 6].map(h => `<i style="height:${h}px"></i>`).join('') + '</span>'; a.append(el('small', '', r.audio)); a.setAttribute('aria-label', T.ui.audio); b.append(a) }
  if (r.t) b.append(el('p', r.audio ? 'ztr' : '', r.t)); if (r.l) { const u = el('ul'); r.l.forEach(x => u.append(el('li', '', x))); b.append(u) } if (r.p) b.append(el('p', '', r.p)); if (r.s) b.append(el('small', '', r.s));
  if (r.b) { const g = el('div', 'zbs'); r.b.forEach(x => g.append(el('span', '', x))); b.append(g) } return b;
}
// Prepara a conversa. lento > 1 dá mais tempo de leitura.
function toca(raiz, k, { mini, lento = 1 } = {}) {
  const T = IDIOMA.T, C = T.conversas[k], M = monta(raiz, C.p, mini), ev = []; let t = .35, rel = 0, i = 0, ult = null, dig = null;
  const poe = e => { M.append(e); M.scrollTop = 1e6; return e }, em = (d, f) => { t += d; ev.push([t, f]) }, tam = r => typeof r === 'string' ? r.length : (r.t || '').length + (r.p || '').length + (r.l || []).join('').length;
  const digita = () => { dig = el('div', 'zb zdig'); dig.append(el('i'), el('i'), el('i')); dig.setAttribute('aria-label', T.ui.escrevendo); poe(dig) }, para = () => { dig?.remove(); dig = null };
  for (const [q, a, b] of C.m) {
    if (q === 'hora') { em(0, () => poe(el('p', 'zho', a))) }
    else if (q === 'eu') { em(.55, () => poe(bolha('eu', { t: a }, T))); t += .7 * lento }
    else if (q === 'audio') { em(.55, () => poe(bolha('eu', { audio: a, t: b }, T))); t += 1.5 * lento }
    else if (q === 'ia') { em(.15, digita); em(.8 + Math.min(.7, tam(a) * .004), () => { para(); ult = poe(bolha('ia', a, T)) }); t += Math.min(4.6, .7 + tam(a) * .021) * lento }
    else if (q === 'card') { em(.15, digita); em(1.05, () => { para(); const b = el('div', 'zb zcard'); b.append(CARD[a](T.cards[a])); poe(b) }); t += (a === 'email' ? 2.6 : 2.1) * lento }
    else if (q === 'toque') { let x = ''; em(.2, () => { const s = ult?.querySelectorAll('.zbs span')[a]; if (s) { s.classList.add('ap'); x = s.textContent } }); em(.45, () => { ult?.querySelector('.zbs')?.remove(); poe(bolha('eu', { t: x }, T)) }); t += .6 }
  }
  const dur = t + .5;
  return { dur, M, get fim() { return rel >= dur }, tick(dt) { rel += dt; while (i < ev.length && ev[i][0] <= rel) ev[i++][1]() }, pula() { while (i < ev.length) ev[i++][1](); rel = dur; M.scrollTop = 1e6 } };
}
return { toca, monta, foto, CARD };
})();
