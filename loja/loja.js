// Painel da loja, versão de demonstração: o gerente vê só a própria loja. Os dados vêm de dados.js, inventados, e nada sai desta página.
(() => {
'use strict';
const $ = i => document.getElementById(i);
const esc = s => String(s ?? '').replace(/[&<>"'`]/g, c => '&#' + c.charCodeAt(0) + ';');
const { ok, br, rs2, mi, pct, nota, sg, marcas, tom } = window.FORMATO;


// ---------- entrada: escolha de quem você quer ser ----------
let D = null, EU = null, tela = 'hoje', aba = 'per', abertas = false, lido = {};
const doEndereco = () => { try { return new URLSearchParams(location.search).get('loja') || location.hash.slice(1) } catch { return '' } };
function porta() {
  D = EU = null; document.querySelectorAll('.abre,.tour').forEach(e => e.dispatchEvent(new Event('fecha-ja'))); $('app').hidden = true; for (const i of ['main', 'loja', 'ate', 'eu', 'nav', 'folha']) $(i).textContent = ''; if ($('folha').open) $('folha').close();
  $('gate').hidden = false; $('porta').innerHTML = `<p class="marca" translate="no"><i class="sbl" aria-hidden="true"></i>${esc(MARCA.nome)}</p><h1>Painel da loja</h1><p class="lead">Na versão de verdade, o gerente abre pelo link que recebe no chat, com um código na primeira vez. Aqui, escolha uma loja para ver como ele.</p><ul class="esl">${DEMO.lojas.map(l => `<li><button type="button" data-a="entra" data-i="${esc(l.id)}"><b>${esc(l.n)}</b><span>${esc(l.c)}${l.gm ? ` · ${esc(l.gm)}` : ''}</span></button></li>`).join('')}</ul><p class="meta">Demonstração com dados fictícios.</p>`; scrollTo(0, 0);
}
function entra(id) { const l = DEMO.lojas.find(x => x.id === id); if (!l) return porta(); D = DEMO.loja(id); EU = { nome: l.gm ? l.gm.split(' ')[0] : 'Gerente', id }; tela = 'hoje'; aba = 'per'; abertas = false; lido = {}; mostra(1); if (window.JA_VIU && !JA_VIU(VIU)) abertura() }

// ---------- contas e textos ----------
const vs = (a, b) => ok(a) && ok(b) && b !== 0 ? 100 * (Math.abs(a) / Math.abs(b) - 1) : null;
const dt = s => { const [y, m, d] = s.split('-'); return `${d}/${m}` };
const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
// Variação: seta para onde foi, cor se isso é bom ou ruim, e sempre a base
const dl = (d, k, base, u = '%') => { if (!ok(d)) return ''; const z = !/[1-9]/.test(br(d, 1)); return `<small class="${z ? 'neu' : tom(k, d)}">${z ? 'igual' : (d > 0 ? '<i>▲</i>' : '<i>▼</i>') + sg(d, 1, u)} ${base}</small>` };
const tile = (n, v, ...d) => `<div class="tile"><span>${n}</span><b>${v}</b>${d.join('')}</div>`;
const NOME = { CMV: 'Custo da mercadoria (CMV)', 'Mão de obra': 'Custo de equipe' };
const nm = s => NOME[s] || s, ORC = 'vs. orçamento', A25 = 'vs. ' + (MARCA.hoje[0] - 1);
const custo = s => ['CMV', 'Mão de obra', 'Outras despesas', 'Marketing'].includes(s);
const linha = (per, s) => D.dre?.[per]?.find(x => x[0] === s && x[2] === 0)?.slice(3); // [ano anterior, Realizado, Orçamento]
const pesa = (per, s) => { const a = linha(per, s), b = linha(per, 'Receita líquida'); return a && b ? a.map((v, i) => 100 * Math.abs(v) / b[i]) : null };
const M = k => D.ope?.m?.[k]; // [ano anterior, Realizado, Orçamento ou meta, medida anterior]
const secao = (t, l, c) => `<section><h2>${t}</h2>${l ? `<p class="lead">${l}</p>` : ''}${c}</section>`;
const tabela = (cab, ls) => `<table><tr>${cab.map(c => `<th scope="col">${c}</th>`).join('')}</tr>${ls.map(l => `<tr>${l.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const emTabela = t => `<details><summary class="vt">Ver em tabela</summary>${t}</details>`;
const acima = d => `${pct(Math.abs(d))} ${d < 0 ? 'abaixo' : 'acima'}`, zero = d => !/[1-9]/.test(br(d, 1));
// Nota média das últimas 4 semanas contra as 4 anteriores, pelo número de avaliações
const media = l => { const n = l.reduce((t, x) => t + x[2], 0); return n ? l.reduce((t, x) => t + x[1] * x[2], 0) / n : null };
const leitura = () => { const a = media(D.rev.slice(-4)), b = D.rev.length >= 8 ? media(D.rev.slice(-8, -4)) : null, d = ok(a) && ok(b) ? a - b : null; return { a, b, d, t: !ok(d) ? '' : d >= .03 ? 'melhorou' : d <= -.03 ? 'caiu' : 'ficou estável' } };
// Régua: ano anterior atrás, Realizado na frente, orçamento é o traço
function regua(n, v, f, k, u = '%') {
  const [a, r, b] = v, mx = Math.max(...v.filter(ok).map(Math.abs)) * 1.04, w = x => (100 * Math.abs(x) / mx).toFixed(1) + '%', dif = (x, y) => u === ' p.p.' ? x - y : vs(x, y);
  return `<div class="reg"><p><span>${n}</span><b>${f(r)}</b></p><span class="bar" aria-hidden="true">${ok(a) ? `<i class="a" style="width:${w(a)}"></i>` : ''}<i class="r" style="width:${w(r)}"></i>${ok(b) ? `<s style="left:${w(b)}"></s>` : ''}</span><p>${ok(b) ? dl(dif(r, b), k, ORC, u) : '<small class="neu">sem orçamento</small>'}${ok(a) ? dl(dif(r, a), k, A25, u) : ''}</p></div>`;
}
const A0 = () => String(MARCA.hoje[0] - 1), A1 = () => String(MARCA.hoje[0]), legRegua = `<p class="leg"><span><i></i>Realizado</span><span><i class="a"></i>${A0()}</span><span><i class="m"></i>Orçamento</span></p>`;

// Linha com toque: o valor exato aparece escrito em cima do gráfico
function linhas(id, xs, series, f, ler) {
  const W = 340, H = 168, e = 34, d = 6, t = 10, b = 24, vals = series.flatMap(s => s.v).filter(ok), lo0 = Math.min(...vals), hi0 = Math.max(...vals), pad = (hi0 - lo0) * .12 || 1, ts = marcas(Math.max(0, lo0 - pad), hi0 + pad, 3), lo = Math.min(lo0 - pad, ts[0]), hi = Math.max(hi0 + pad, ts.at(-1));
  const x = i => e + (W - e - d) * (xs.length < 2 ? .5 : i / (xs.length - 1)), y = v => t + (H - t - b) * (1 - (v - lo) / (hi - lo)), passo = (W - e - d) / Math.max(1, xs.length - 1), i0 = Math.min(lido[id] ?? xs.length - 1, xs.length - 1), pula = Math.ceil(xs.length / 7);
  const cam = v => { let p = '', a = false; v.forEach((n, i) => { if (!ok(n)) { a = false; return } p += (a ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(n).toFixed(1); a = true }); return p };
  return `<div class="ler" id="ler-${id}" aria-live="polite">${ler(i0)}</div><svg viewBox="0 0 ${W} ${H}" data-g="${id}" role="group" aria-label="Gráfico. Toque em um ponto para ler o valor">${ts.map(v => `<line class="gd" x1="${e}" x2="${W - d}" y1="${y(v).toFixed(1)}" y2="${y(v).toFixed(1)}"></line><text class="at" x="${e - 6}" y="${(y(v) + 4).toFixed(1)}" text-anchor="end">${f(v)}</text>`).join('')}<line class="sel" x1="${x(i0)}" x2="${x(i0)}" y1="${t}" y2="${H - b}"></line>${series.map(s => `<path class="${s.c}" d="${cam(s.v)}"></path>` + (s.fc ? `<path class="lf" d="M${x(s.fc - 1)} ${y(s.v2[s.fc - 1])}L${x(s.fc)} ${y(s.v2[s.fc])}"></path><circle class="pt v" r="4.5" cx="${x(s.fc)}" cy="${y(s.v2[s.fc])}"></circle>` : '')).join('')}${xs.map((n, i) => (i % pula === (xs.length - 1) % pula ? `<text class="at" x="${x(i)}" y="${H - 6}" text-anchor="${i === xs.length - 1 ? 'end' : i ? 'middle' : 'start'}">${n}</text>` : '') + `<rect class="hit" tabindex="0" role="button" aria-label="${esc(ler(i).replace(/<[^>]+>/g, ' '))}" data-p="${i}" x="${x(i) - passo / 2}" y="0" width="${passo}" height="${H - b}"></rect>`).join('')}</svg>`;
}
const LER = {}, graf = (id, xs, s, f, ler) => { LER[id] = ler; return linhas(id, xs, s, f, ler) };

// ---------- primeiro acesso: abertura e tour. Só textos, nenhum número ----------
const VIU = 'demo-loja-1', noChat = () => 'no WhatsApp';
async function abertura() {
  const el = (t, c, x) => { const e = document.createElement(t); e.className = c; e.textContent = x; return e }, V = [0, -1.62, 0], C = [0, -.95, 0], G = [0, 1.55, 0], junta = (...l) => { const f = document.createDocumentFragment(); f.append(...l); return f };
  const fontes = [['Vendas', -1, .95], ['Reservas', 0, 1.38], ['Avaliações', 1, .95], ['Clientes', -1.04, -.85], ['Equipe', 0, -1.22], ['Delivery', 1.04, -.85]], q = EU.nome && EU.nome !== 'Gerente' ? `Oi, ${EU.nome}.` : 'Oi.';
  const r = await ABERTURA({
    nome: 'Conheça o seu parceiro de IA', vias: [...fontes.map(([, x, y], i) => [[x, y, 0], [x / 2 + y * .3, y / 2 - x * .2, .25], [x * .3, y * .3, 0], 0, 3, i / 9]),
      [[0, -.5, 0], [-.18, -.75, .2], C, 1, 3], [C, [.18, -.75, .2], [0, -.5, 0], 1, 3, .5], [C, [-.1, -1.28, .1], V, 1, 2], [V, [.1, -1.28, .1], C, 1, 2, .5], [G, [-.2, 1, .2], [0, .5, 0], 2, 3], [[0, .5, 0], [.2, 1, .2], G, 2, 2, .3]],
    nos: [...fontes.map(([t, x, y]) => ({ x, y, t, c: y > 0 ? 'cima' : '', em: [1] })), { x: 0, y: G[1], t: 'Gestão', c: 'dir gr', em: [4] }, { x: 0, y: C[1], t: 'WhatsApp', c: 'dir gr', em: [2, 4] }, { x: 0, y: V[1], t: 'Você', c: 'dir gr', em: [2, 4] }],
    cenas: [
      { t: `${q} Eu sou o seu parceiro de IA.`, p: `Trabalho com você na loja ${D.loja}. Eu leio os números, você cuida do salão e do time.`, z: 1.42 },
      { t: 'Eu acompanho tudo da sua loja.', p: 'Vendas, reservas, avaliações, clientes, equipe e delivery viram um resumo curto. Você vê só a sua loja.', z: 1.02, b: .8, g: [0], y: .06 },
      { t: `Fale comigo ${noChat()}, do seu jeito.`, p: 'Respondo pergunta e leio foto do salão, da cozinha ou de um relatório.', y: -.5, z: 1.25, b: .78, g: [1], extra: () => junta(el('p', 'ab-f eu', 'Resumo para a equipe'), el('p', 'ab-f', 'Preparei um resumo curto para você ler com o time na abertura.'), el('p', 'ab-q', 'Exemplo de conversa')) },
      { t: 'Um dia na loja, com a IA ao seu lado.', p: 'Com a loja fechada, eu separo as prioridades. No turno, o aviso chega, você decide e orienta o time.', aviso: 'Exemplo ilustrativo', y: -.1, z: 1.12, b: .95, br: .75, g: [], batidas: [
        { t: 'A loja fecha. Eu continuo.', p: 'Leio o dia que passou e separo o que importa para amanhã.', c: { k: 'lista', t: 'Prioridades de amanhã', l: ['Reservas do almoço', 'Avaliações da semana', 'Equipe do pico'] } },
        { t: 'O aviso chega antes do pico.', p: 'Você já sabe onde olhar primeiro.', c: { k: 'pulso', de: D.marca, t: 'O salão vai encher', x: 'Reforce a recepção às 20h.' } },
        { t: 'Eu digo o porquê e o que fazer.', p: 'O motivo, a ação sugerida e um toque para assumir a tarefa.', c: { k: 'fone', de: 'Exemplo de conversa', x: 'A segunda rodada de bebidas demorou ontem.', a: 'Sugestão: uma pessoa só para bebidas das 20h às 22h.', ok: 'Vou fazer' } },
        { t: 'No computador, a visão completa.', p: 'Vendas, reservas, avaliações e equipe da sua loja, lado a lado.', c: { k: 'tela', t: 'A loja no caminho da meta', x: 'Exemplo ilustrativo' } },
        { t: 'E a meta fica mais perto.', p: 'Um apoio de IA ao seu lado, 24 horas por dia.', c: { k: 'meta', t: 'Meta do dia', x: 'Exemplo' } }] },
      { t: 'Do começo ao fim do turno.', p: 'Eu sugiro. Quem conhece a loja e decide é você.', y: -.05, z: 1, b: .72, g: [1, 2], extra: () => { const d = el('div', '', ''); for (const [a, b] of [['Antes de abrir', 'Peça o resumo para a equipe.'], ['No turno', 'Tire dúvidas ou mande uma foto.'], ['Da gestão', `As tarefas chegam ${noChat()}, e você responde por lá.`]]) { const x = el('div', 'ab-h', ''); x.append(el('b', '', a), el('span', '', b)); d.append(x) } return d } }],
    fim: [['tour', 'Ver como funciona'], ['painel', 'Ir direto à minha loja']]
  });
  if (!D || r === 'sair') return; JA_VIU(VIU, 1); if (r === 'tour') setTimeout(tour, 700);
}
async function tour() {
  if (!D) return; tela = 'hoje'; mostra(1);
  await TOUR([
    { q: '.ab0 h2', t: 'Seu dia em uma frase', p: 'Abra e já saiba como a loja está. O detalhe fica logo abaixo.' },
    { q: '#parc .card', t: 'O que pedir para mim', p: `Escolha o momento do turno, copie o pedido e mande ${noChat()}.` },
    { q: '.brf', t: 'Pronto para ler com o time', p: 'O resumo sai dos dados da loja. Copie e ajuste do seu jeito.' },
    { q: '#nav', t: 'Os números da sua loja', p: 'Resultado, reservas e avaliações ficam aqui embaixo. Para rever a abertura ou este tour, toque no botão Guia, no alto.' }].filter(p => document.querySelector(p.q)));
}
// O que pedir no chat em cada parte do turno. A conversa simulada responde a estes pedidos.
const PEDE = [['Antes de abrir', [['resumo para a equipe', 'Um resumo curto para ler com o time'], ['bom dia', 'O que vai bem e até 3 pontos de atenção']]], ['No turno', [['Como estão minhas reservas?', 'O mês contra o ano passado'], ['O que puxou o custo da mercadoria?', 'A conta que mais pesou']]], ['No fechamento', [['O que mudou nas avaliações?', 'O que os clientes elogiam e o que incomoda'], ['tarefas', 'O que a gestão pediu e está em aberto']]]];
let momento = -1;
function parceiro() {
  const h = new Date(AGORA()).getHours(), m = momento < 0 ? h < 12 ? 0 : h < 21 ? 1 : 2 : momento, l = PEDE[m][1].filter(([x]) => true);
  return `<section id="parc"><h2>Seu parceiro de IA</h2><p class="lead">Copie um pedido e mande ${noChat()}, ou escreva do seu jeito.</p><div class="card"><div class="seg" role="group" aria-label="Momento do turno">${PEDE.map(([n], i) => `<button data-a="momento" data-i="${i}" aria-pressed="${i === m}">${n}</button>`).join('')}</div><ul class="ped">${l.map(([x, y], i) => `<li><p><b>${esc(x.replace(/^./, c => c.toUpperCase()))}</b><small class="neu">${esc(y)}</small></p><button class="b" data-a="pedido" data-i="${m}-${PEDE[m][1].findIndex(z => z[0] === x)}" aria-label="Copiar: ${esc(x)}">Copiar</button></li>`).join('')}</ul>${m === 1 ? '<p class="meta">Também leio foto do salão, da cozinha ou de um relatório. Escreva a pergunta na legenda.</p>' : ''}<a class="b" href="../conversa/index.html?loja=${encodeURIComponent(EU.id)}">Abrir a conversa simulada</a></div></section>`;
}

// ---------- telas ----------
// Só o que os números mostram, sem IA. O texto da equipe não leva resultado financeiro.
function resumo() {
  const f = [], ns = linha('per', 'Receita líquida'), m = pesa('per', 'EBITDA da loja'), c = M('clientes'), r = leitura(), d = ns && vs(ns[1], ns[2]);
  if (ns) f.push(`Em ${D.perl}, a receita líquida ficou ${zero(d) ? 'em linha com o orçamento' : acima(d) + ' do orçamento'}${m ? `, com margem EBITDA de ${pct(m[1])}` : ''}.`);
  if (c) { const k = vs(c[1], c[2]); f.push(`De ${dt(D.ope.de)} a ${dt(D.ope.ate)}, a loja recebeu ${br(c[1])} clientes, ${zero(k) ? 'em linha com o orçamento' : acima(k) + ' do orçamento'}.`) }
  if (!ns && r.t) f.push(`A nota média das últimas 4 semanas ${r.t}: ${br(r.a, 2)}, contra ${br(r.b, 2)} nas 4 anteriores.`);
  f.push(D.sig.length ? `O que mais pede atenção: ${D.sig[0][1].replace(/^(Receita|Custo|Reservas|Permanência)/, x => x.toLowerCase())}.` : 'Tudo dentro do esperado nesta leitura.');
  return f;
}
function briefing() {
  const f = [], c = M('clientes'), r = leitura(), mc = M('nota'), ec = M('auditoria'), z = D.res.dez, dc = c && vs(c[1], c[2]), d5 = c && vs(c[1], c[0]), u = D.rev.slice(-4), q = u.reduce((t, x) => t + x[2], 0), b = u.reduce((t, x) => t + (x[3] || 0), 0);
  const quando = c ? `de ${dt(D.ope.de)} a ${dt(D.ope.ate)}` : '';
  // um ponto positivo, quando existe nos dados
  if (r.t === 'melhorou') f.push(`Nossa nota subiu: ${br(r.a, 2)} nas últimas 4 semanas, contra ${br(r.b, 2)} nas 4 anteriores.`);
  else if (dc >= .5) f.push(`Recebemos mais gente que o previsto: ${br(c[1])} clientes ${quando}, ${pct(dc)} acima do orçamento.`);
  else if (d5 >= .5) f.push(`Recebemos mais gente que no ano passado: ${br(c[1])} clientes ${quando}, ${pct(d5)} acima de ${A0()}.`);
  else if (ec && ec[1] >= ec[2]) f.push(`Fomos bem na auditoria: ${pct(ec[1])}, com meta de ${br(ec[2])}%.`);
  else if (mc && mc[1] >= mc[2]) f.push(`Nossa nota está na meta: ${br(mc[1], 2)}, com meta de ${br(mc[2], 2)}.`);
  if (q) f.push(`${r.t === 'melhorou' || !r.t ? '' : `Nossa nota ${r.t}: ${br(r.a, 2)} nas últimas 4 semanas, contra ${br(r.b, 2)} nas 4 anteriores. `}De ${br(q)} avaliações, ${br(b)} ${b === 1 ? 'foi' : 'foram'} de 1 a 3 estrelas.`);
  if (z && ok(z[1]) && z[0]) f.push(z[1] < z[0] ? `As reservas de dezembro estão abaixo de ${A0()}: ${br(z[1])} até ${dt(z[2])}, contra ${br(z[0])} nos mesmos dias.` : `As reservas de dezembro estão acima de ${A0()}: ${br(z[1])} até ${dt(z[2])}, contra ${br(z[0])} nos mesmos dias.`);
  if (D.voz?.faz?.[0]) f.push(`Para combinarmos hoje: ${D.voz.faz[0][1].replace(/^./, x => x.toLowerCase())}`);
  return f;
}
const ponto1 = s => `<li class="pri"><div><h3>${esc(s[1])}</h3><p>${esc(s[2])}</p><div class="faz"><p class="meta">${s[0] === 'Experiência' ? 'Hipótese, não é resultado medido' : 'Sugestão: avalie com sua equipe'}</p><p>${esc(s[3])}</p></div><p class="meta">${esc(s[4])}</p></div></li>`;
// Na frase de abertura, só o desvio ganha cor
const destaca = s => esc(s).replace(/\d[\d.,]*% (abaixo|acima)/, (m, l) => `<span class="${l === 'abaixo' ? 'neg' : 'pos'}">${m}</span>`);
function hoje() {
  const n = D.sig.length, l = abertas ? D.sig : D.sig.slice(0, 3), ns = linha('per', 'Receita líquida'), m = pesa('per', 'EBITDA da loja'), c = M('clientes'), r = leitura(), F = D.ref || {}, bf = briefing(), rs = resumo(), h = new Date(AGORA()).getHours();
  const cmp = [ns && ok(F.ns) && ['Receita líquida vs. orçamento', sg(vs(ns[1], ns[2])), sg(F.ns)], D.clientes && ok(F.cli) && ['Clientes vs. orçamento', sg(vs(D.clientes[1], D.clientes[2])), sg(F.cli)], m && F.mg && ['Margem EBITDA', pct(m[1]), pct(+F.mg.at(-1)[1])], ok(r.a) && ok(F.nota) && ['Nota média, 4 semanas', br(r.a, 2), br(F.nota, 2)], D.ret && ok(F.ret) && ['Permanência da equipe', pct(D.ret[0]), pct(F.ret)]].filter(Boolean);
  return `<section class="ab0"><p class="oi">${h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'}, ${esc(EU.nome)}</p><h2>${destaca(rs[0])}</h2>${rs.length > 1 ? `<div class="res">${rs.slice(1).map(x => `<p>${esc(x)}</p>`).join('')}</div>` : ''}</section>
  ${parceiro()}
  ${D.tarefas?.length ? secao('Suas tarefas', '', `<div class="card">${D.tarefas.map(t => `<div class="reg"><p><span>${esc(t.x)}</span></p><small class="neu">${esc(t.quando)}</small></div>`).join('')}</div>`) : ''}
  ${bf.length ? secao('Para ler com a equipe', '', `<div class="card brf"><div id="brf">${bf.map(x => `<p>${esc(x)}</p>`).join('')}</div><button class="b" data-a="copia" id="bcopia">Copiar resumo</button></div>`) : ''}
  ${secao('Pontos de atenção', n ? '' : 'Tudo dentro do esperado nesta leitura.', n ? `<div class="card"><ol>${l.map(ponto1).join('')}</ol>${n > 3 ? `<button class="lnk" data-a="mais">${abertas ? 'Mostrar só os 3 primeiros' : `Ver ${n === 4 ? 'mais 1' : `outros ${n - 3}`}`}</button>` : ''}</div>` : '')}
  ${secao('Minha loja em números', '', `<div class="tiles">${ns ? tile(`Receita líquida, ${esc(D.per)}`, mi(ns[1]), dl(vs(ns[1], ns[2]), 'receita', ORC), dl(vs(ns[1], ns[0]), 'receita', A25)) : ''}${c ? tile(`Clientes, até ${dt(D.ope.ate)}`, br(c[1]), dl(vs(c[1], c[2]), 'clientes', ORC), dl(vs(c[1], c[0]), 'clientes', A25)) : ''}${m ? tile(`Margem EBITDA, ${esc(D.per)}`, pct(m[1]), dl(m[1] - m[2], 'resultado', ORC, ' p.p.'), dl(m[1] - m[0], 'resultado', A25, ' p.p.')) : ''}${ok(r.a) ? tile('Nota média, 4 semanas', nota(r.a), `<small class="${r.t === 'melhorou' ? 'pos' : r.t === 'caiu' ? 'neg' : 'neu'}">${r.t ? `${r.t}, era ${br(r.b, 2)}` : ''}</small>`) : ''}</div>`)}
  ${cmp.length ? secao('Minha loja e a média', 'As mesmas lojas juntas, só como referência', `<div class="card cmp">${tabela(['', 'Minha loja', 'Média'], cmp)}</div>`) : ''}`;
}
function loja() {
  const c = M('clientes'), cat = [['almoco', 'Almoço'], ['jantar', 'Jantar'], ['tarde', 'Tarde'], ['grupos', 'Grupos e eventos']].filter(([k]) => M(k)), sg0 = v => ok(v) ? sg(v) : '—';
  const cor = (v, k) => `<span class="${tom(k, v)}">${sg0(v)}</span>`, ds = M('desperdicio'), bb = M('bebida'), tp = M('preparo'), pp = M('ticket'), ec = M('auditoria');
  let h = '';
  if (D.dre) {
    const p = aba, L = D.dre[p], g = (n, s, k) => { const v = pesa(p, s); return v ? regua(n, v, x => pct(x), k, ' p.p.') : '' }, ns = linha(p, 'Receita líquida'), d = vs(ns[1], ns[2]);
    const lin = (x, forte) => { const k = custo(x[0]) || /^\(-\)/.test(x[1]) ? 'custo' : 'receita', d = vs(x[4], x[5]); return `<div class="ln${forte ? ' t' : ''}"><span>${esc(nm(x[1]))}</span><span>${br(Math.abs(x[4]))}</span><span class="${tom(k, d)}">${sg0(d)}</span></div>` };
    const blocos = L.filter(x => x[2] === 0).map(x => { const f = L.filter(y => y[0] === x[0] && y[2] === 1); return f.length ? `<details><summary>${lin(x, 1)}</summary><div class="sub">${tabela(['', A0(), 'Realizado', 'Orçamento'], f.map(y => [esc(nm(y[1])), ...[y[3], y[4], y[5]].map(v => br(Math.abs(v)))]))}</div></details>` : lin(x, 1) }).join('');
    // quem mais pesou no resultado, em pontos da receita, entre os três custos
    const pes = [['o custo da mercadoria', 'CMV'], ['o custo de equipe', 'Mão de obra'], ['as outras despesas', 'Outras despesas']].map(([n, s]) => { const v = pesa(p, s); return [n, v[1] - v[2]] }).sort((a, b) => b[1] - a[1])[0];
    const frase = `${p === 'per' ? `Em ${esc(D.perl)}` : `No ano, até ${esc(D.perl)}`}, a receita líquida ficou ${zero(d) ? 'em linha com o' : acima(d) + ' do'} orçamento.${pes[1] >= .1 ? ` Nos custos, o que mais pesou foi ${pes[0]}: ${br(pes[1], 1)} p.p. da receita acima do previsto.` : ' Os custos ficaram dentro do previsto em relação à receita.'}`;
    h += secao('Resultado da loja', p === 'per' ? `${esc(D.perl.replace(/^./, c => c.toUpperCase()))}, fechado em ${dt(D.per_ate)}` : `Soma de janeiro a ${esc(D.perl)}`, `<div class="seg" role="group" aria-label="Período">${[['per', D.perl.replace(/^./, c => c.toUpperCase())], ['ytd', 'No ano']].map(([k, n]) => `<button data-a="aba" data-i="${k}" aria-pressed="${k === p}">${esc(n)}</button>`).join('')}</div><p>${frase}</p><div class="card">${regua('Receita líquida', ns, mi, 'receita')}${g('Custo da mercadoria (CMV), % da receita', 'CMV', 'custo')}${g('Custo de equipe, % da receita', 'Mão de obra', 'custo')}${g('Margem EBITDA', 'EBITDA da loja', 'resultado')}${legRegua}</div>
    <div class="card"><h3>Conta a conta, em R$</h3><div class="dre"><div class="ln h"><span>Toque na linha para ver detalhe</span><span>Realizado</span><span>Orçamento</span></div>${blocos}</div><p class="meta">A última coluna é a diferença para o orçamento. Verde é bom para a loja, vermelho pede atenção.</p></div>`);
    if (D.mg?.p?.length > 1) { const xs = D.mg.p.map(x => x[0]), v = D.mg.p.map(x => +x[1]), R = D.ref?.mg && Object.fromEntries(D.ref.mg), w = R && xs.map(x => ok(+R[x]) ? +R[x] : null); h += secao('Margem EBITDA por mês', '', `<div class="card">${graf('mg', xs, [...(w ? [{ v: w, c: 'l25' }] : []), { v, c: 'l26' }], v => br(v) + '%', i => `<b>${pct(v[i])} em ${xs[i]}</b>${w ? `<small class="neu">média das mesmas lojas: ${pct(w[i])}</small>` : ''}`)}${w ? '<p class="leg"><span><i class="l"></i>Minha loja</span><span><i class="l a"></i>Mesmas lojas</span></p>' : ''}${emTabela(tabela(['Mês', 'Minha loja', ...(w ? ['Média'] : [])], xs.map((x, i) => [x, pct(v[i]), ...(w ? [pct(w[i])] : [])])))}</div>`) }
  }
  if (c) h += secao('Clientes', `De ${dt(D.ope.de)} a ${dt(D.ope.ate)}`, `<div class="card">${regua('Clientes', c, br, 'clientes')}${legRegua}${tabela(['Por momento', 'Clientes', A25], cat.map(([k, n]) => [n, br(M(k)[1]), cor(vs(M(k)[1], M(k)[0]), 'clientes')]))}</div>`);
  if (pp) h += secao('Ticket e cozinha', `Até ${dt(D.ope.ate)}`, `<div class="tiles">${tile('Ticket médio', rs2(pp[1]), dl(vs(pp[1], pp[2]), 'ticket', ORC), dl(vs(pp[1], pp[0]), 'ticket', A25))}${tile('Bebida por cliente', rs2(bb[1]), dl(vs(bb[1], bb[2]), 'ticket', ORC))}${tile('Desperdício', pct(ds[1]), `<small class="${ds[1] <= ds[2] ? 'pos' : 'neg'}">meta até ${pct(ds[2])}</small>`)}${tile('Tempo de preparo', br(tp[1], 1) + ' min', `<small class="${tp[1] <= tp[2] ? 'pos' : 'neg'}">meta até ${br(tp[2])} min</small>`)}</div>`);
  const eq = [D.ret && tile('Permanência em 12 meses', pct(D.ret[0]), `<small class="${D.ret[0] >= D.ret[3] ? 'pos' : 'neg'}">meta de ${br(D.ret[3])}%</small>`), D.ret && tile('Saídas no ano', br(D.ret[1]), `<small class="neu">limite de ${br(D.ret[2])}</small>`), D.hc && tile('Pessoas na equipe', br(D.hc[1]), `<small class="neu">orçamento ${br(D.hc[2])}, em ${A0()} eram ${br(D.hc[0])}</small>`), ec && tile('Auditoria da loja', pct(ec[1]), `<small class="${ec[1] >= ec[2] ? 'pos' : 'neg'}">meta de ${br(ec[2])}%</small>`, ok(ec[3]) ? `<small class="neu">antes, ${pct(ec[3])}</small>` : '')].filter(Boolean);
  return h + (eq.length ? secao('Equipe e auditoria', 'Para acompanhar a permanência da equipe', `<div class="tiles">${eq.join('')}</div>`) : '');
}
function reservas() {
  const at = Object.fromEntries(D.res.m), r = MES.map((_, i) => at[`${A1()}-${String(i + 1).padStart(2, '0')}`] ?? null), a = MES.map((_, i) => at[`${A0()}-${String(i + 1).padStart(2, '0')}`] ?? null), real = r.map((v, i) => i === 11 ? null : v), z = D.res.dez;
  const ler = i => `<b>${ok(r[i]) ? br(r[i]) : 'Sem dado'}${i === 11 && ok(r[i]) ? ' previstas' : ''} em ${MES[i]}/${A1()}</b><small class="neu">${ok(a[i]) ? `${br(a[i])} em ${MES[i]}/${A0()}, ${sg(vs(r[i], a[i]))}` : 'sem ano anterior para comparar'}</small>`;
  let h = secao('Reservas', 'Reservas atendidas da minha loja', `<div class="card">${z && ok(z[1]) ? `<div class="reg"><p><span>Dezembro, até ${dt(z[2])}</span><b>${br(z[1])}</b></p><p><small class="${tom('reservas', z[1] - z[0])}">${z[1] < z[0] ? '<i>▼</i>' : '<i>▲</i>'}${sg(vs(z[1], z[0]))} ${A25}</small><small class="neu">${br(z[0])} nos mesmos dias</small></p></div>` : ''}${graf('res', MES, [{ v: a, c: 'l25' }, { v: real, v2: r, c: 'l26', fc: ok(r[11]) && ok(r[10]) ? 11 : 0 }], v => br(v), ler)}<p class="leg"><span><i class="l"></i>${A1()}</span><span><i class="l a"></i>${A0()}</span><span><i class="f"></i>Previsão, não realizado</span></p>${emTabela(tabela(['Mês', A0(), A1(), 'Diferença'], MES.map((m, i) => [m, ok(a[i]) ? br(a[i]) : '—', ok(r[i]) ? br(r[i]) + (i === 11 ? '*' : '') : '—', ok(a[i]) && ok(r[i]) ? sg(vs(r[i], a[i])) : '—'])) + '<p class="meta">* Previsão, não realizado.</p>')}</div>`);
  const f = D.dlv.at(-1), X = D.dlx || {};
  if (f) h += secao('Delivery', `Semana de ${dt(f[0])} a ${dt(f[1])}, a última completa que recebi`, `<div class="tiles">${tile('Pedidos', br(f[2]))}${tile('Com atraso', pct(f[4]))}${tile('Nota média', f[7] ? nota(f[8]) : 'Sem dado', `<small class="neu">${f[7] ? `${br(f[7])} avaliações` : 'ninguém avaliou na semana'}</small>`)}${tile('Cancelamentos', br(f[3]))}</div><div class="card">${X.dia?.length ? `<div class="reg"><h3>Quando mais cancelam</h3><p>${esc(X.dia[0][0])}${X.hora?.length ? `, e das ${esc(X.hora[0][0].replace(/(\d\d):00-(\d\d):00/, '$1h às $2h'))}` : ''}</p><small class="neu">soma das últimas ${D.dlv.length} semanas</small></div>` : ''}${X.mot?.length ? `<details><summary class="vt">Ver os motivos</summary><ul class="lis">${X.mot.map(m => `<li>${esc(m)}</li>`).join('')}</ul></details>` : ''}${emTabela(tabela(['Semana', 'Pedidos', 'Atraso', 'Nota'], D.dlv.map(x => [`${dt(x[0])} a ${dt(x[1])}`, br(x[2]), pct(x[4]), x[7] ? br(x[8], 1) : '—'])))}</div>`);
  else h += secao('Delivery', `Sem dado de delivery para esta loja.${X.lojas ? ` Essa fonte cobre ${X.lojas} das ${X.total} lojas.` : ''}`, '');
  return h;
}
function clientes() {
  const R = D.rev, v = R.map(x => x[1]), u = R.slice(-4), q = u.reduce((t, x) => t + x[2], 0), b = u.reduce((t, x) => t + (x[3] || 0), 0), mc = M('nota'), xs = R.map(x => 'S' + x[0]), r = leitura();
  let h = R.length ? secao('Avaliações', r.t ? `A nota ${r.t} nas últimas 4 semanas: ${br(r.a, 2)}, contra ${br(r.b, 2)} nas 4 anteriores.` : `Semanas ${xs[0]} a ${xs.at(-1)} de ${A1()}`, `<div class="tiles">${mc ? tile('Nota média, 13 semanas', nota(mc[1]), `<small class="${mc[1] >= mc[2] ? 'pos' : 'neg'}">meta de ${br(mc[2], 2)}</small>`) : ''}${tile('Avaliações 1 a 3 ★', br(b), `<small class="neu">de ${br(q)} nas últimas 4 semanas, ${pct(100 * b / q)}</small>`)}</div><div class="card"><h3>Nota média por semana</h3>${graf('rev', xs, [{ v, c: 'l26' }], v => br(v, 1), i => `<b>${nota(v[i])}</b><small class="neu">${xs[i]}: ${br(R[i][2])} avaliações, ${br(R[i][3])} de 1 a 3 estrelas</small>`)}${emTabela(tabela(['Semana', 'Nota', 'Avaliações', '1 a 3 ★'], R.map(x => ['S' + x[0], br(x[1], 2), br(x[2]), br(x[3])])))}</div>`) : secao('Avaliações', 'Sem dado de avaliações para esta loja.', '');
  if (D.voz) h += secao('O que o cliente conta', 'Das avaliações das últimas semanas', `<div class="card"><div class="reg"><h3>O que elogia</h3><p class="tx">${esc(D.voz.bom)}</p></div><div class="reg"><h3>O que incomoda</h3><p class="tx">${esc(D.voz.ruim)}</p></div></div><div class="card"><div class="reg"><h3>Ideias para avaliar</h3><small class="neu">Hipótese, não é resultado medido</small></div>${D.voz.faz.map(([k, x]) => `<div class="reg"><b>${esc(k)}</b><p class="tx">${esc(x)}</p></div>`).join('')}</div>`);
  return h;
}
const IC = { hoje: 'M4 12l8-8 8 8M6 10v10h12V10', loja: 'M5 20V10M12 20V4M19 20v-7', reservas: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4', clientes: 'M12 4l2.5 5 5.5.8-4 3.9.9 5.5L12 16.600l-4.900 2.600.9-5.500-4-3.900 5.500-.8z' };
const TELAS = { hoje: ['Resumo', hoje], loja: ['Loja', loja], reservas: ['Reservas', reservas], clientes: ['Avaliações', clientes] };
function mostra(topo) {
  $('gate').hidden = true; $('app').hidden = false;
  $('ate').textContent = `Resultado até ${dt(D.per_ate)}, operação até ${dt(D.ope.ate)}`; $('loja').textContent = D.loja; $('eu').textContent = EU.nome.slice(0, 1).toUpperCase(); $('eu').setAttribute('aria-label', 'Seu acesso');
  $('nav').innerHTML = Object.entries(TELAS).map(([k, [n]]) => `<button data-a="tela" data-i="${k}"${k === tela ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[k]}"></path></svg>${n}</button>`).join('');
  $('main').innerHTML = TELAS[tela][1](); if (topo) { scrollTo(0, 0); $('loja').focus({ preventScroll: true }) }
}
function acesso() {
  $('folha').innerHTML = `<div class="fl"><h2>${esc(D.gerente)}</h2><p class="lead">Você vê só os números de ${esc(D.loja)}.</p><p>Na versão de verdade, o celular do gerente fica conectado por alguns dias e a gestão pode suspender o acesso a qualquer hora.</p><button class="b go" data-a="trocar">Ver outra loja</button><button class="b" data-a="fecha">Fechar</button></div>`;
  $('folha').setAttribute('aria-label', 'Seu acesso'); $('folha').showModal();
}
function guia() {
  $('folha').innerHTML = '<div class="fl"><h2>Guia</h2><p class="lead">Reveja quando quiser. Nada do que você já fez muda.</p><button class="b" data-a="rever">Ver a abertura</button><button class="b" data-a="retour">Fazer o tour</button><button class="b" data-a="fecha">Fechar</button></div>';
  $('folha').setAttribute('aria-label', 'Guia'); $('folha').showModal();
}
const A = {
  guia,
  copia: async () => { const t = [...$('brf').children].map(p => p.textContent).join('\n'); try { await navigator.clipboard.writeText(t); $('bcopia').textContent = 'Copiado' } catch { const r = document.createRange(); r.selectNodeContents($('brf')); getSelection().removeAllRanges(); getSelection().addRange(r); $('bcopia').textContent = 'Selecionei o texto, agora copie' } setTimeout(() => { if ($('bcopia')) $('bcopia').textContent = 'Copiar resumo' }, 4000) },
  tela: i => { tela = i; mostra(1) }, momento: i => { momento = +i; const y = scrollY; mostra(); scrollTo(0, y); document.querySelector(`[data-a="momento"][data-i="${i}"]`)?.focus({ preventScroll: true }) },
  pedido: async (i, b) => { const [m, n] = i.split('-').map(Number); try { await navigator.clipboard.writeText(PEDE[m][1][n][0]); b.textContent = 'Copiado' } catch { getSelection().selectAllChildren(b.closest('li').querySelector('b')); b.textContent = 'Copie o texto' } setTimeout(() => { if (b.isConnected) b.textContent = 'Copiar' }, 2500) },
  rever: () => { $('folha').close(); abertura() }, retour: () => { $('folha').close(); tour() }, mais: () => { abertas = !abertas; mostra() }, aba: i => { aba = i; const y = scrollY; mostra(); scrollTo(0, y) },
  eu: acesso, fecha: () => $('folha').close(), trocar: () => porta(), entra
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (b) return A[b.dataset.a](b.dataset.i, b);
  const p = e.target.closest('[data-p]'); if (p) ponto(p);
});
function ponto(p) { const s = p.closest('svg'), i = +p.dataset.p; lido[s.dataset.g] = i; $('ler-' + s.dataset.g).innerHTML = LER[s.dataset.g](i); const l = s.querySelector('.sel'), x = +p.getAttribute('x') + p.getAttribute('width') / 2; l.setAttribute('x1', x); l.setAttribute('x2', x) }
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('[data-p]')) { e.preventDefault(); ponto(e.target) } });
{ const q = doEndereco(); DEMO.lojas.some(l => l.id === q) ? entra(q) : porta() }
})();
