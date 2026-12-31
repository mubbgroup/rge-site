// A página de entrada: a capa viva, a conversa por pessoa, as funções (com marketing como opção) e o pedido de contato
window.EN = {
  idi: 'Language', h1: 'An agent that specializes in restaurants, on every manager’s WhatsApp.', ld: 'It’s not just another system. RGE knows the industry’s challenges, brings your numbers together and tells each manager what to do now.',
  g1: 'The industry’s central brain, with your data always kept apart', g2: 'RGE is made for restaurants. What it learns about the industry makes the agent better for every group. What belongs to your group never goes to another.', g3: 'Gets better for everyone', g4: 'Industry knowledge: the right questions, ways to act and the way restaurant people talk.', g5: 'Stays with you only', v1: 'A manager’s day, from opening to close', v2: 'Sérgio asks by voice note, talks to the waiter who was late and praises Dalva in front of the team. RGE helps at every step.', v3: 'A 1 minute 23 video in Portuguese, with sound. Made-up data and people, AI images and voices.', v6: 'The same chat, up close', v7: 'The whole day on the phone screen: the morning’s points, the voice note, the task taken on, the feedback and the night’s wrap-up.', v8: 'A 1 minute 20 video in Portuguese, with sound. Made-up data and people, AI voices.', v5: 'Play the video',
  g6: 'Sales, guests, staff, chats and house rules. Each group has its own closed space, and none can see another.', ent: 'Open the dashboard demo', como: 'See how it works', w1: 'Prefer to watch?', w2: 'Nothing plays on its own. Pick what you want to see and press to start.', w3: 'The narrated tour', w4: 'RGE from start to finish, in about 2 and a half minutes. You can pause, skip and go back.', ver: 'Watch the tour', mudo: 'Watch without sound', r1: 'Growth that shows up in the margin', r2: 'Selling more only matters if you keep more. RGE shows the revenue and margin of every store, what’s weighing on them and where to start.', r3: 'Each cause in its place', r4: 'Fewer guests, people returning less often, or a promotion that leaves little? Each one calls for a different action.', r5: 'More reasons to come back', r6: 'Who came only once, who stopped coming, and what the team can improve for the next visit.', r7: 'An owner and a measure', r8: 'Every recommendation comes with a person, a deadline and the number that will show whether to expand, adjust or stop.', r9: 'Numbers from a made-up group. In yours, financial results only show to the people you allow.',
  av: 'A dashboard, a store view and a chat to try, with made-up data. The dashboard is in Portuguese for now.',
  c1: 'Talk to it as each person on your team', c2: 'There is one brain. What changes is what each person can see and ask for. Pick a person and a question.', pess: 'People', perg: 'Questions',
  m1: 'The whole shift, in one chat', m2: 'Managers open WhatsApp and run the day from there, from numbers to people.', k1: 'Start of the day', k2: 'The three things that need attention, before opening.', k3: 'The reason behind the numbers', k4: 'Sales, costs, reviews and delivery, with the reason and the source.', k5: 'Leading the team', k6: 'How to give feedback, who to recognize and what to bring to the meeting.', k7: 'Tasks with follow-up', k8: 'Leadership asks, the manager answers, and everyone sees what moved.', k9: 'Access per person', k10: 'Each person sees only what they should. Leadership sets it and can change it anytime.', k11: 'House rules', k12: 'Leadership says how the group works, and the answers follow.',
  o0: 'Optional', m3: 'Marketing, media and CRM', m4: 'If you want, campaigns join the same chat. You choose who they stay with.', mkl: 'Who runs marketing',
  p1: 'Decision makers see it all in one dashboard', p2: 'Every store, every task and every reply, with the source of every number. This is the dashboard of a made-up group with ten stores. Click around freely.', p3: 'Open the dashboard', p4: 'See the store view',
  e1: 'How RGE comes into your group', e2: 'It starts with what you already have and grows in stages.', e3: 'Setup', e4: 'We organize the data, write the rules with your leadership, and the first managers start using it. At first, data comes in as files.', e5: 'Integrations', e6: 'Sales, bookings, reviews, delivery and staff data start arriving on their own, as far as each system allows.', e7: 'Growth', e8: 'New questions, voice, photos and new AI models, with support every month.', e9: 'The data stays yours.', e10: 'See the full proposal',
  t1: 'Want to see RGE with your own numbers?', t2: 'Leave your contact, and the RGE team will reach out to set up a conversation.', n1: 'Your name', n3: 'Phone, with country code', n4: 'Email', lg: 'We only use your details to talk to you about RGE.',
  ft: 'Demo. The Casa Tamarilo group, its stores, people, chats and numbers are made up. WhatsApp, media and CRM are simulated here and not connected to any account. The narration voice is synthetic.', ft2: 'WhatsApp and Meta are trademarks of Meta Platforms. Google is a trademark of Google. RGE is not affiliated with these companies.'
};
document.addEventListener('DOMContentLoaded', () => {
  'use strict';
  const $ = i => document.getElementById(i), calmo = matchMedia('(prefers-reduced-motion:reduce)').matches, el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e };
  let palco = false;

  // ---------- a capa ----------
  const C = CEREBRO($('cer')), larga = () => innerWidth >= 900;
  function arruma() { C.mede(); const w = $('capa').clientWidth, a = $('capa').clientHeight; C.vai(larga() ? { cx: w * .635, cy: a * .5, s: Math.min(w * .42 / 2, a / 2.7), b: .95, br: 1, g: [] } : { cx: w * .5, cy: document.querySelector('.cel').offsetTop - 84, s: w / 2.35, b: .95, br: 1, g: [2] }); if (calmo) C.ja() }
  let capaVista = true, zm = null, za = null, zi = 0, ult = 0; const RODA = ['abertura', 'gestao', 'nota'];
  const proxima = () => { za = ZAP.toca($('zc'), RODA[zi++ % RODA.length]); if (calmo) za.pula() };
  function anda(t) { const ms = t - ult, dt = Math.min(.05, ms / 1000); ult = t; if (capaVista && !palco && !document.hidden) { C.passo(dt, ms); if (!calmo) { za.tick(dt); if (za.fim) { za.espera = (za.espera || 0) + dt; if (za.espera > 2.6) proxima() } } } if (vivoP && !palco && !document.hidden) zp?.tick(dt); if (!$('mkf').hidden && !palco && !document.hidden) zm?.tick(dt); requestAnimationFrame(anda) }
  C.E.f = calmo ? 1 : 0; arruma(); C.ja(); addEventListener('resize', arruma); new IntersectionObserver(e => { capaVista = e[0].isIntersecting }).observe($('capa'));

  // ---------- a conversa por pessoa ----------
  let quem = 'gerente', qual = 'nota', zp = null, vivoP = false; const feitas = new Set();
  const conta = () => { zp = ZAP.toca($('zp'), qual); feitas.add(qual); if (calmo) zp.pula(); perguntas(); const T = IDIOMA.T, p = T.pessoas[quem]; $('zde').textContent = `${T.ui.celular} ${p.n}, ${p.c}` };
  function perguntas() { const T = IDIOMA.T; $('per').textContent = ''; for (const k of T.ordem[quem]) { const b = el('button', 'pgt', T.conversas[k].q); b.type = 'button'; b.setAttribute('aria-pressed', k === qual); b.onclick = () => { qual = k; vivoP = true; conta() }; $('per').append(b) } }
  function acesso() { const T = IDIOMA.T, p = T.pessoas[quem], en = IDIOMA.id === 'en'; $('ace').textContent = ''; for (const [a, b] of [[en ? 'Sees' : 'Vê', p.ve], [en ? 'Can' : 'Pode', p.pode], [en ? (quem === 'direcao' ? 'Rule' : 'Doesn’t see') : quem === 'direcao' ? 'Regra' : 'Não vê', p.nao]]) { const d = el('div'); d.append(el('dt', '', a), el('dd', '', b)); $('ace').append(d) } }
  function abas() { const T = IDIOMA.T; $('abas').textContent = ''; for (const k of ['gerente', 'direcao']) { const b = el('button', ''); b.type = 'button'; b.dataset.k = k; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', k === quem); b.tabIndex = k === quem ? 0 : -1; b.append(el('b', '', T.pessoas[k].aba), el('span', '', T.pessoas[k].r)); b.onclick = () => troca(k); $('abas').append(b) } }
  function troca(k) { quem = k; $('livre').href = 'conversa/index.html' + (k === 'gerente' ? '' : '?loja=' + k); qual = IDIOMA.T.ordem[k][0]; vivoP = true; abas(); acesso(); conta() }
  $('abas').addEventListener('keydown', e => { const l = [...$('abas').children], i = l.indexOf(document.activeElement), d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!d || i < 0) return; e.preventDefault(); troca(l[(i + d + l.length) % l.length].dataset.k); $('abas').querySelector('[aria-selected=true]').focus() });
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { vivoP = true; o.disconnect() } }, { threshold: .35 }).observe($('zp'));

  // ---------- marketing, como opção ----------
  // A escolha vale também na conversa de teste, que lê a mesma chave.
  const KM = 'demo-marketing'; let mk = 'central', mkAberto = false; try { if (localStorage.getItem(KM) === 'livre') mk = 'livre' } catch { }
  function opcao() {
    const T = IDIOMA.T, en = IDIOMA.id === 'en', C = T.conversas[mk === 'livre' ? 'gerenteMkt' : 'email']; $('mk').querySelectorAll('button').forEach(b => { b.textContent = T.escolha[b.dataset.k][0]; b.setAttribute('aria-pressed', b.dataset.k === mk) }); $('mkx').textContent = T.escolha[mk][1];
    $('mkv').textContent = mkAberto ? (en ? 'Hide the example' : 'Fechar o exemplo') : en ? 'See an example' : 'Ver um exemplo'; $('mkv').setAttribute('aria-expanded', mkAberto); $('mkf').hidden = !mkAberto; if (!mkAberto) return;
    zm = ZAP.toca($('mkz'), mk === 'livre' ? 'gerenteMkt' : 'email'); if (calmo) zm.pula(); $('mkd').textContent = `${T.ui.celular} ${T.pessoas[C.p].n}, ${T.pessoas[C.p].c}`;
  }
  $('mk').onclick = e => { const k = e.target.closest('button')?.dataset.k; if (!k || k === mk) return; mk = k; try { localStorage.setItem(KM, k) } catch { } opcao() }; $('mkv').onclick = () => { mkAberto = !mkAberto; opcao() };

  // ---------- o pedido de contato ----------
  // Sem a seção de contato na página (monta-pacote.py tira quando está desligada), nada aqui roda.
  const F = $('f'); let manda = false;
  function botao() { if (!F) return; const X = IDIOMA.T.form; $('ir').textContent = manda ? X.enviando : X.envia; $('ir').disabled = manda; $('er').textContent = ''; $('okt').textContent = LEADS.ligado ? X.ok : X.previa }
  if (F) {
    F.addEventListener('input', () => { $('er').textContent = '' });
    F.addEventListener('submit', async e => {
      e.preventDefault(); if (manda) return; const X = IDIOMA.T.form, en = IDIOMA.id === 'en', d = { origem: 'conversa', idioma: IDIOMA.id }; for (const k of ['nome', 'telefone', 'email', 'site']) d[k] = F.elements[k].value.trim();
      const x = LEADS.falta(d, en ? 8 : 10); if (x) { $('er').textContent = X.falta[x]; return F.elements[x].focus() }
      if (LEADS.ligado) { manda = true; botao(); try { await LEADS.manda(d); try { localStorage.setItem('demo-acesso', '1') } catch { } } catch { manda = false; botao(); $('er').textContent = X.erro; return } manda = false }
      F.hidden = true; $('ok').hidden = false; $('ok').focus();
    });
  }

  // ---------- a apresentação ----------
  async function apresenta(som) { palco = true; calaVideos(); const r = await PALCO(som); palco = false; if (r === 'painel') location.href = 'painel/index.html'; else if (r === 'conversa' || r === 'contato') $(r).scrollIntoView({ behavior: calmo ? 'auto' : 'smooth' }) }
  $('ver').onclick = () => apresenta(true); $('mudo').onclick = () => apresenta(false);

  // ---------- a introdução animada, sem pedir contato ----------
  $('como').onclick = async () => { if (palco) return; palco = true; calaVideos(); const r = await INTRODUCAO({ en: IDIOMA.id === 'en', inicio: true }); palco = false; if (r === 'painel') location.href = 'painel/index.html' };

  // Vídeos: só carregam e tocam quando a pessoa aperta
  const EMPE = matchMedia('(max-width: 700px) and (orientation: portrait)');
  const VID = [['fgr', 'gerente'], ['fte', 'tela']].map(([id, k]) => { const c = $(id), v = c.querySelector('video'), b = c.querySelector('.fpl'); b.onclick = () => { calaVideos(v); v.controls = true; b.hidden = true; v.play().catch(() => { b.hidden = false; v.controls = false }); v.focus({ preventScroll: true }) }; v.onended = () => { v.controls = false; b.hidden = false; v.load() }; return { c, v, b, k } });
  function calaVideos(menos) { VID.forEach(x => x.v !== menos && x.v.pause()) }
  function filme() { let ha = false; VID.forEach(({ c, v, b, k }) => { const d = MARCA.video?.[k] || {}, V = EMPE.matches && d.ptv ? 'v' : '', L = IDIOMA.id === 'en' && d['en' + V] ? 'en' : 'pt', f = d[L + V]; c.hidden = !f; if (!f) return; ha = true; if (v.getAttribute('src') !== f && (v.paused || !v.controls)) { v.src = f; v.poster = d['capa' + V] || d.capa || ''; v.controls = false; b.hidden = false } }); $('filme').hidden = !ha }
  EMPE.onchange = filme;
  const tudo = () => { filme(); $('mgv').replaceChildren(...['margem', 'promo'].map(k => ZAP.CARD[k](IDIOMA.T.cards[k]))); $('set').replaceChildren(...IDIOMA.T.setor.map(x => el('li', '', x))); proxima(); abas(); acesso(); conta(); opcao(); botao() };
  IDIOMA.muda(() => { zi = 0; tudo() }); tudo(); requestAnimationFrame(t => { ult = t; anda(t) });
});
