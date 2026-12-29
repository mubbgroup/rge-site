// A apresentação guiada: o cérebro ao fundo, o celular na frente e uma legenda que também pode ser ouvida.
(() => {
'use strict';
const PARADO = matchMedia('(prefers-reduced-motion:reduce)'), lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), suave = x => x * x * (3 - 2 * x);
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e };
const LUGAR = [[-.86, 1.04], [0, 1.4], [.86, 1.04], [1.16, .06], [-1.16, .06], [-.8, -1.02], [.8, -1.02]]; // vendas, reservas, avaliações, mídia, CRM, equipe, delivery

// O cérebro em uma tela: serve à capa e à apresentação. alvo muda, e o desenho vai atrás.
window.CEREBRO = (tela, { nos = null, forma = 1, solta = false } = {}) => {
  const M = ABERTURA.motor(tela, innerWidth >= 900), calmo = PARADO.matches; if (!M) tela.parentElement.classList.add('sem-gl');
  const V = LUGAR.map(([x, y], i) => [[x, y, 0], [x / 2 + y * .22, y / 2 - x * .18, .25], [x * .3, y * .3, 0], 0, 3, i / 9]); for (let i = 0; i < 4; i++) V.push([[.25, .1 - i * .08, .2], [1.1, .5 - i * .3, .4], [2.3, .35 - i * .24, 0], 1, 2, i / 4]);
  V.push([[0, -.4, .2], [.12, -.8, .3], [0, -1.7, 0], 2, 4]); M?.caminhos(V);
  let dens = Math.min(devicePixelRatio || 1, 2), lentos = 0, ax = 0, vx = 0; const E = { w: 1, h: 1, s: 100, d: dens, cx: 0, cy: 0, y: 0, z: 1, t: 0, m: 0, b: .8, gx: 0, gy: .12, f: solta ? 0 : forma, br: 1, g: new Float32Array(8), lg: 0 }, alvo = { lg: 0, cx: 0, cy: 0, s: 100, b: .8, br: 1, f: forma, n: 0, g: [] };
  const N = nos ? LUGAR.map(([x, y], i) => { const e = el('div', 'pn'); e.append(el('i'), el('b'), el('small')); nos.append(e); return { x, y, e, v: 0 } }) : [];
  const mede = () => { E.w = tela.clientWidth || 1; E.h = tela.clientHeight || 1; E.d = dens; tela.width = Math.round(E.w * dens); tela.height = Math.round(E.h * dens) };
  function passo(dt, ms) {
    if (ms > 34 && ms < 400 && ++lentos > 30 && dens > 1) { dens = Math.max(1, dens - .5); lentos = 0; mede() }
    E.t += dt; const k = calmo ? 1 : 1 - Math.exp(-dt * 2.6); for (const x of ['cx', 'cy', 's', 'b', 'br']) E[x] += (alvo[x] - E[x]) * k; E.lg += Math.max(-dt * 1.6, Math.min(dt * .62, alvo.lg - E.lg)) * (calmo ? 99 : 1); E.lg = lim(E.lg); E.f += (alvo.f - E.f) * (calmo ? 1 : 1 - Math.exp(-dt * 1.5));
    for (let i = 0; i < 8; i++) E.g[i] += ((alvo.g.includes(i) ? 1 : 0) - E.g[i]) * k; ax += vx; vx *= .94; ax *= 1 - dt * .25; E.gx = -.42 + .5 * Math.sin(E.t * .3) + ax + (1 - suave(lim(E.f))) * 1.8; E.gy = .13 + .05 * Math.sin(E.t * .43);
    M?.pinta(E); for (const n of N) { n.v += (alvo.n - n.v) * k; const d = 1 - lim(E.f), S = E.s; n.e.style.transform = `translate(${(E.cx + (n.x * (1 + d * .03) + (calmo ? 0 : .025 * Math.sin(E.t * .7 + n.x * 5))) * S).toFixed(1)}px,${(E.cy - (n.y * (1 + d * .05) + (calmo ? 0 : .03 * Math.sin(E.t * .9 + n.y * 4))) * S).toFixed(1)}px)`; n.e.style.opacity = n.v.toFixed(3); n.e.style.visibility = n.v < .04 ? 'hidden' : 'visible' }
  }
  mede(); return { E, alvo, N, mede, passo, vai: o => Object.assign(alvo, o), ja: () => { for (const x of ['cx', 'cy', 's', 'b', 'br']) E[x] = alvo[x] }, gira: d => { vx = d }, fim: () => M?.fim() };
};

// A voz: usa a gravação, quando o idioma tem todas as cenas, e se não a voz do próprio aparelho. Só começa depois de um toque.
// Um único tocador para todas as cenas: o iPhone só libera o som do elemento que começou no toque.
const VOZ = (() => {
  const S = window.speechSynthesis; let a = null, pre = null, usa = false, fala = null, vez = 0, ok = null, texto = '';
  const grav = i => { const T = IDIOMA.T.cenas, l = MARCA.voz?.[IDIOMA.id] || []; return T[i] && l.includes(T[i].v) ? `voz/${IDIOMA.id}-${T[i].v}.mp3` : null };
  const escolhe = () => { const L = IDIOMA.id === 'en' ? 'en-US' : 'pt-BR', v = (S?.getVoices() || []).filter(x => x.lang.replace('_', '-').startsWith(L)); return v.find(x => /natural|premium|enhanced|aprimorad/i.test(x.name)) || v.find(x => /google|luciana|francisca|samantha|aria/i.test(x.name)) || v[0] };
  function aparelho() { usa = false; a?.pause(); if (!S) return ok(); fala = new SpeechSynthesisUtterance(texto.replaceAll('RGE', IDIOMA.id === 'en' ? 'R G E' : 'R G É').replaceAll('CRM', 'C R M')); const z = escolhe(); fala.lang = z?.lang || (IDIOMA.id === 'en' ? 'en-US' : 'pt-BR'); if (z) fala.voice = z; fala.rate = 1.03; fala.onend = fala.onerror = ok; S.speak(fala) }
  try { S?.getVoices() } catch { }
  return {
    ha: () => !!grav(0) || !!S,
    cala() { vez++; usa = false; if (a) { a.onended = a.onerror = null; a.pause() } fala = null; try { S?.cancel() } catch { } },
    pausa() { usa ? a.pause() : S?.pause() }, segue() { usa ? a.play().catch(() => { }) : S?.resume() },
    tempo: () => usa && !a.ended ? a.currentTime : null, dura: () => usa && a.duration > 0 && isFinite(a.duration) ? a.duration : 0,
    desiste() { if (usa) a.currentTime > .3 ? (usa = false, a.pause(), ok()) : aparelho() }, // a gravação não chegou: segue sem ela
    diz(i, t, fim, desde = 0) {
      this.cala(); const v = vez; ok = () => v === vez && fim(); texto = t; const g = grav(i); if (!g) return aparelho();
      a = a || new Audio(); usa = true; a.preload = 'auto'; a.src = g; if (desde > .5) a.currentTime = desde; a.onended = ok; a.onerror = () => v === vez && aparelho(); a.play().catch(e => { if (v === vez && e.name === 'NotAllowedError') { usa = false; ok() } });
      const n = grav(i + 1); if (n) { pre = pre || new Audio(); pre.preload = 'auto'; pre.src = n }
    }
  };
})();

const IC = { play: '<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>', pausa: '<path d="M8 5v14M16 5v14" stroke-width="3"/>', ant: '<path d="M15 5l-7 7 7 7"/>', prox: '<path d="M9 5l7 7-7 7"/>', som: '<path d="M4 10v4h4l5 4V6l-5 4zM16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>', mudo: '<path d="M4 10v4h4l5 4V6l-5 4zM17 10l4 4M21 10l-4 4"/>' };
const ico = n => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;

// As redes, cada uma fechada no seu espaço
window.REDES = T => { const g = el('div', 'redes'); T.redes.forEach(([a, b], i) => { const d = el('div', i === 1 ? 'eu' : ''); d.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.500" width="14" height="10" rx="2.500"/><path d="M8 10.500V7.500a4 4 0 0 1 8 0v3"/></svg>'; d.append(el('b', '', a), el('span', '', b)); g.append(d) }); return g };

// O desenho da escolha: marketing com uma pessoa ou com cada gerente. Dez lojas embaixo, quem cuida em cima.
window.ESCOLHA = (k, T) => {
  const [t, x, cima, baixo] = T.escolha[k], d = el('div', 'esco ' + k), X = i => 14 + i * 21.300, NS = 'http://www.w3.org/2000/svg', s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 220 92'); s.setAttribute('aria-hidden', 'true');
  s.innerHTML = Array.from({ length: 10 }, (_, i) => `<path d="M110 26 L${X(i).toFixed(1)} 72"/>`).join('') + '<circle class="c" cx="110" cy="16" r="11"/>' + Array.from({ length: 10 }, (_, i) => `<circle class="l" cx="${X(i).toFixed(1)}" cy="78" r="7.500"/>`).join('');
  const r = el('p', 'esq0'); r.append(el('span', '', cima), el('span', '', baixo)); d.append(el('b', '', t), s, r, el('p', '', x)); return d;
};

// Abre a apresentação. Devolve o que a pessoa escolheu no fim: painel, conversa, contato ou pular.
window.PALCO = (com = false) => new Promise(sim => {
  const calmo = PARADO.matches, cx = el('section', 'palco'), tela = el('canvas'), nos = el('div', 'pl-n'), fn = el('div', 'pl-f'), fone = el('div', 'zap fone'), de = el('p', 'pl-de'), duo = el('div', 'pl-d'), d1 = el('div'), d2 = el('div'), img = el('div', 'pl-i'), tx = el('div', 'pl-t'), av = el('p', 'pl-a'), cap = el('p', 'pl-c'), h = el('h2'), p = el('p', 'pl-p'), fim = el('div', 'pl-b'), barra = el('div', 'pl-r'), seg = el('div', 'pl-s'), pular = el('button', 'pl-x'), tem = el('button', 'bt-tema pl-m'), cof = el('div', 'pl-q');
  const bt = c => { const b = el('button', c); b.type = 'button'; return b }, bP = bt('pl-k'), bA = bt('pl-k'), bN = bt('pl-k'), bS = bt('pl-k'); pular.type = 'button'; tela.setAttribute('aria-hidden', 'true'); nos.setAttribute('aria-hidden', 'true'); h.tabIndex = -1; cx.setAttribute('role', 'dialog'); cx.setAttribute('aria-modal', 'true'); cap.setAttribute('aria-hidden', 'true');
  for (const k of ['claro', 'escuro']) { const im = el('img', 'so-' + k); im.src = `painel-${k}.webp`; im.alt = ''; img.append(im) } fn.append(de, fone); duo.append(d1, d2); tx.append(cap, h, p, fim); barra.append(bP, bA, seg, bN, bS); tem.type = 'button'; cx.append(tela, nos, fn, duo, img, cof, tx, av, barra, tem, pular);
  const antes = document.activeElement; document.body.append(cx); document.documentElement.classList.add('com-abre');
  const C = CEREBRO(tela, { nos, forma: .12, solta: true }), N = IDIOMA.T.cenas.length; let c = -1, vivo = true, ult = performance.now(), toca = true, som = com && VOZ.ha(), falou = true, conv = [], rel = 0, dur = 0, saindo = false, ritmo = 1, casada = -1, tv = 0, parada = 0;
  for (let i = 0; i < N; i++) { const b = bt('pl-g'); b.append(el('i')); b.onclick = () => vai(i); seg.append(b) }
  const larga = () => innerWidth >= 900 && innerWidth > innerHeight * 1.05;
  function rotulos() { const T = IDIOMA.T, U = T.ui; cx.setAttribute('aria-label', U.nome); pular.textContent = U.pular; av.textContent = U.aviso; bA.innerHTML = ico('ant'); bN.innerHTML = ico('prox'); bA.setAttribute('aria-label', U.voltar); bN.setAttribute('aria-label', U.proxima); [...seg.children].forEach((b, i) => b.setAttribute('aria-label', `${U.cena} ${i + 1}: ${T.cenas[i].t}`)); botoes() }
  function botoes() { const U = IDIOMA.T.ui; bP.innerHTML = ico(toca ? 'pausa' : 'play'); bP.setAttribute('aria-label', toca ? U.pausar : U.tocar); bS.hidden = !VOZ.ha(); bS.innerHTML = ico(som ? 'som' : 'mudo'); bS.setAttribute('aria-label', som ? U.somDesliga : U.somLiga); bS.setAttribute('aria-pressed', som); bA.disabled = c <= 0; bN.disabled = c >= N - 1 }
  // Onde fica o cérebro em cada cena, no computador e no celular
  function arruma() {
    C.mede(); const w = cx.clientWidth, a = cx.clientHeight, L = larga(), z = IDIOMA.T.cenas[c]?.z, topo = L ? 0 : 52, baixo = L ? a - 76 : tx.getBoundingClientRect().top - 6, liv = baixo - topo;
    cx.style.setProperty('--ph', Math.round(liv) + 'px'); const cen = { b: .72, br: 1, n: 0, f: 1, g: [], lg: 0 }, par = z === 'duo' || z === 'escolha';
    if (z === 'agente') Object.assign(cen, { cx: L ? w * .69 : w / 2, cy: L ? a * .335 : topo + liv * .39, s: L ? Math.min(w * .5 / 3.1, a * .56 / 3) : Math.min(w / 3.1, liv * .74 / 3.3), n: 1, g: [0], br: 1 });
    else if (!z) Object.assign(cen, { cx: L ? w * .69 : w / 2, cy: L ? a * .47 : topo + liv / 2, s: L ? Math.min(w * .5 / 3.1, liv / 3.5) : Math.min(w / 3.1, liv / 3.45), n: 1, f: c === 0 ? .34 : 1, br: 1, g: c === 0 ? [] : [0] });
    else if (z === 'painel') Object.assign(cen, { cx: L ? w * .69 : w / 2, cy: L ? a * .24 : topo + liv * .24, s: L ? liv / 4.9 : liv / 3.8, br: .9, g: [2], lg: 1 });
    else if (par) Object.assign(cen, { cx: L ? w * .69 : w / 2, cy: L ? a * .46 : topo + liv / 2, s: L ? Math.min(w * .5 / 2.4, liv / 2.6) : w / 2.1, br: .42 });
    else Object.assign(cen, L ? { cx: w * .53, cy: a * .46, s: Math.min(w * .3 / 1.7, liv / 3.6), g: [1] } : { cx: w / 2, cy: topo + liv * .4, s: w / 1.9, br: .5 });
    C.vai(cen);
  }
  function vai(i) {
    c = i; const T = IDIOMA.T, S = T.cenas[i], z = S.z; rel = 0; ritmo = 1; casada = -1; parada = 0; conv = []; C.N.forEach((n, k) => { const [a, b] = z === 'agente' ? [T.setor[k], ''] : T.fontes[k]; n.e.children[1].textContent = a; n.e.children[2].textContent = b }); cof.textContent = ''; cx.dataset.cena = z === 'agente' ? z : z === 'escolha' ? 'duo' : z === 'duo' || z === 'painel' ? z : z ? 'fone' : 'cerebro'; d1.className = d2.className = ''; d1.textContent = d2.textContent = ''; h.textContent = S.t; p.textContent = S.n; cap.textContent = `${i + 1} ${T.ui.de} ${N}${S.o ? ', ' + T.ui.opcional : ''}`; fim.textContent = '';
    if (i === N - 1) for (const [k, x] of Object.entries(T.fim)) { if (k === 'contato' && !document.getElementById(k)) continue; const b = bt(k === 'painel' ? 'go' : ''); b.dataset.v = k; b.textContent = x; fim.append(b) }
    tx.classList.remove('entra'); void tx.offsetWidth; tx.classList.add('entra'); const J = matchMedia('(max-width:899px)').matches ? 1 : 1.08;
    if (z === 'duo') { conv = [ZAP.toca(d1, 'duoGerente', { mini: 1, lento: J }), ZAP.toca(d2, 'duoDirecao', { mini: 1, lento: J })]; const b = conv[1], t0 = conv[0].dur + .3; let e = 0; conv[1] = { dur: b.dur + t0, tick: d => { e += d; if (e > t0) b.tick(d) }, pula: () => b.pula() } }
    else if (z === 'agente') { const r = REDES(T); cof.append(r); let e = 0; conv = [{ dur: 7, tick: d => { e += d; if (e > 4.6) r.classList.add('on') }, pula: () => r.classList.add('on') }] }
    else if (z === 'escolha') { const l = [['central', d1, .5], ['livre', d2, 3.4]].map(([k, d, t0]) => { const e = ESCOLHA(k, T); d.append(e); return [e, t0] }); let e = 0; conv = [{ dur: 6.500, tick: d => { e += d; for (const [x, t0] of l) if (e > t0) x.classList.add('on') }, pula: () => l.forEach(([x]) => x.classList.add('on')) }] }
    else if (z && z !== 'painel') { const k = T.conversas[z]; conv = [ZAP.toca(fone, z, { lento: J })]; de.textContent = `${T.ui.celular} ${T.pessoas[k.p].n}, ${T.pessoas[k.p].c}` }
    if (calmo) conv.forEach(x => x.pula()); dur = Math.max(S.n.length / 15 + 1.2, ...conv.map(x => x.dur + .9)); falou = !som; if (som) { const k = i; VOZ.diz(i, S.n, () => { if (c === k) falou = true }); if (!toca) VOZ.pausa() } else VOZ.cala();
    [...seg.children].forEach((b, j) => { b.className = 'pl-g' + (j === i ? ' on' : j < i ? ' foi' : ''); b.setAttribute('aria-current', j === i); b.firstChild.style.transform = '' }); botoes(); arruma(); h.focus({ preventScroll: true }); cx.dataset.dur = dur.toFixed(1);
  }
  // Com a gravação, a conversa anda no passo dela: termina junto com a fala, sem correr nem arrastar demais
  function casa() { const A = VOZ.dura(); if (!A || casada === c) return; casada = c; const D = Math.max(0, ...conv.map(x => x.dur)); ritmo = D ? lim(D / Math.max(1, A - .2), .7, 1.45) : 1; dur = Math.max(A + .7, D / ritmo + .7); cx.dataset.dur = dur.toFixed(1); cx.dataset.ritmo = ritmo.toFixed(2) }
  function anda(t) {
    if (!vivo) return; const ms = t - ult, dt = Math.min(.05, ms / 1000); ult = t; C.passo(dt, ms);
    if (toca && !saindo && !document.hidden) {
      let d = dt; const v = som ? VOZ.tempo() : null; if (v !== null) { casa(); d = Math.max(0, dt + (v - rel - dt) * .12); parada = v === tv ? parada + dt : 0; tv = v; if (parada > 4) { parada = 0; VOZ.desiste() } }
      rel += d; conv.forEach(x => x.tick(d * ritmo)); seg.children[c].firstChild.style.transform = `scaleX(${lim(rel / dur)})`; if (rel >= dur && (falou || rel > dur * 1.7 + 4) && c < N - 1 && !calmo) vai(c + 1) }
    requestAnimationFrame(anda);
  }
  function fecha(v) { if (saindo) return; saindo = true; VOZ.cala(); cx.classList.add('sai'); document.removeEventListener('visibilitychange', some); setTimeout(() => { vivo = false; removeEventListener('resize', arruma); document.removeEventListener('keydown', tecla, true); C.fim(); cx.remove(); document.documentElement.classList.remove('com-abre'); antes?.isConnected && antes.focus?.({ preventScroll: true }); sim(v) }, calmo ? 0 : 320) }
  const some = () => { if (toca && som) document.hidden ? VOZ.pausa() : VOZ.segue() };
  const alterna = () => { toca = !toca; toca ? VOZ.segue() : VOZ.pausa(); botoes() };
  const tecla = e => { e.stopPropagation(); if (e.key === 'Escape') return fecha('pular'); if (e.key === 'ArrowRight' && c < N - 1) return vai(c + 1); if (e.key === 'ArrowLeft' && c > 0) return vai(c - 1); if (e.key === ' ' && e.target.tagName !== 'BUTTON') { e.preventDefault(); return alterna() } if (e.key !== 'Tab') return; const l = [...cx.querySelectorAll('button:not([hidden]):not(:disabled)')], i = l.indexOf(document.activeElement); e.preventDefault(); l[(i + (e.shiftKey ? -1 : 1) + l.length) % l.length].focus() };
  bP.onclick = alterna; bA.onclick = () => c > 0 && vai(c - 1); bN.onclick = () => c < N - 1 && vai(c + 1); bS.onclick = () => { som = !som; if (som) { falou = false; const k = c; VOZ.diz(c, IDIOMA.T.cenas[c].n, () => { if (c === k) falou = true }, rel); if (!toca) VOZ.pausa() } else { VOZ.cala(); falou = true } botoes() }; pular.onclick = () => fecha('pular');
  fim.onclick = e => { const v = e.target.closest('button')?.dataset.v; if (v) fecha(v) };
  let x0 = null; cx.addEventListener('pointerdown', e => { if (!e.target.closest('button')) x0 = [e.clientX, performance.now()] }); cx.addEventListener('pointerup', e => { if (!x0) return; const d = e.clientX - x0[0], r = performance.now() - x0[1]; x0 = null; if (r < 420 && Math.abs(d) > 56) { if (d < 0 && c < N - 1) vai(c + 1); else if (d > 0 && c > 0) vai(c - 1) } });
  document.addEventListener('keydown', tecla, true); addEventListener('resize', arruma); document.addEventListener('visibilitychange', some); rotulos(); document.dispatchEvent(new Event('tema-pinta')); vai(0); C.E.s = C.alvo.s * 1.25; C.E.cx = C.alvo.cx; C.E.cy = C.alvo.cy; if (calmo) toca = false, botoes(); requestAnimationFrame(t => { ult = t; anda(t) });
});
})();
