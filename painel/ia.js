// A IA da demonstração. As respostas são contas feitas na hora sobre os números fictícios da tela: nenhum modelo é chamado e nada sai do navegador.
window.RESPONDE = (() => {
'use strict';
const semAc = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
return function responde(q, x) {
  const { D, V, F, ST, byId, real, isLoja, escopo, nomeLoja, perN, val, cmpL, pctNS, mostra, linN, IX, NS, GU, semanas4, rank, sigs, LV, ANO, mn, saldoP, tetoP, pioresLinhas, ate, vs, sum, list, pl, FM } = x;
  const { br, mi, rs, sg, sgm, nota: est, ok } = FM, pc = (n, d = 1) => br(n, d) + '%', n = semAc(q), tem = (...l) => l.some(r => r.test(n)), abs = v => pc(Math.abs(v)), ab = v => v < 0 ? 'abaixo' : 'acima';
  const cit = ST.filter(s => n.includes(semAc(s.n))), um = cit[0] || (isLoja(real(F.loja)) ? byId[real(F.loja)] : null), id = um ? um.id : F.loja, E = um ? [um] : escopo(), quem = um ? um.n : F.loja === 'rede' ? 'A rede' : nomeLoja(F.loja), er = IX['EBITDA da loja'], p = F.p;
  const R = (resposta, fontes, ev, o = {}) => ({ resposta, fontes, ev: ev && { colunas: ev[0], linhas: ev[1] }, ressalvas: o.r || [], perguntas: o.p || [], acao: o.a || '' });
  const f4 = V.rev.w.at(-1), av = s => semanas4([s], f4), av0 = s => semanas4([s], f4 - 4), y = ANO() - 1, um0 = v => `R$ ${br(Math.abs(v))}`;

  // O que explica um alerta de uma loja
  if (um && tem(/o que explica|por que|porque|motivo/)) {
    const l = sigs(um), a = l.find(z => n.includes(semAc(z[3])) || n.includes(semAc(z[1]))) || l[0];
    if (a) return R(`${a[4]} ${l.length > 1 ? `Na mesma loja também pesam: ${list(l.filter(z => z !== a).slice(0, 3).map(z => z[1].toLowerCase()))}.` : 'É o único tema fora do esperado nessa loja.'}`, [a[1] === 'Reservas' ? 'reservas' : a[1] === 'Avaliações' ? 'reviews' : a[1] === 'Delivery' ? 'delivery' : a[1] === 'Retenção' ? 'equipe' : 'pl_loja', 'prioridades'], [['Tema', 'O que aparece', 'Nota'], l.slice(0, 5).map(z => [z[1], z[3], br(z[0])])], { a: a[5], r: ['A nota diz a ordem de atenção, não a causa.'], p: [`Que linhas de custo mais passaram do orçado em ${um.n}?`, `Como estão as avaliações de ${um.n}?`] });
    return R(`${um.n} não tem nenhum tema fora do esperado agora.`, ['prioridades'], null, { p: ['Onde devo agir primeiro esta semana?'] });
  }
  if (tem(/retencao baixa|junto com retencao/)) {
    const t = ST.map(s => ({ s, m: cmpL(s.id, D.per, IX['Mão de obra'], 2, 'pct').d, r: 100 * V.ret[s.id][0] })).sort((a, b) => b.m - a.m), j = t.filter(z => z.m >= .6 && z.r < D.meta_ret);
    return R(j.length ? `Em ${pl(j.length, 'loja', 'lojas')}, sim: ${list(j.map(z => z.s.n))} estão com mão de obra acima do orçado e retenção abaixo da meta. Nas outras, um tema aparece sem o outro.` : 'Não nesta base: nenhuma loja tem os dois problemas ao mesmo tempo.', ['pl_rede', 'equipe'], [['Loja', 'Mão de obra vs. orçado', 'Retenção'], t.map(z => [z.s.n, sg(z.m, 1, ' p.p.'), pc(z.r)])], { r: ['Andar junto não prova que um causa o outro.'], p: ['Que lojas estão em risco de perder equipe?'] });
  }
  if (tem(/equipe|retencao|saida|turnover|pessoas/)) {
    if (tem(/menor que|abaixo do orcado|falta gente|faltam pessoas/)) { const t = ST.map(s => ({ s, h: V.hc[s.id] })).map(z => ({ ...z, d: z.h[1] - z.h[2] })).sort((a, b) => a.d - b.d), m = t.filter(z => z.d < 0); return R(m.length ? `${m.length === 1 ? 'Só' : `${m.length} lojas:`} ${list(m.map(z => `${z.s.n} (${br(-z.d)} a menos)`))}.` : 'Nenhuma loja está com equipe menor que a orçada.', ['equipe'], [['Loja', 'Pessoas', 'Orçado', 'Diferença'], t.map(z => [z.s.n, br(z.h[1]), br(z.h[2]), sgm(z.d, br)])], { r: ['Menos gente pode ser bom ou ruim: depende do movimento.'], p: ['Que lojas estão em risco de perder equipe?'] }) }
    const t = ST.map(s => ({ s, r: 100 * V.ret[s.id][0], z: saldoP(V.ret[s.id]) })).sort((a, b) => a.r - b.r), m = t.filter(z => z.r < D.meta_ret);
    return R(`${pl(m.length, 'loja está', 'lojas estão')} abaixo da meta de ${D.meta_ret}%. A mais baixa é ${t[0].s.n}, com ${pc(t[0].r)}${t[0].z < 0 ? ` e ${br(-t[0].z)} saídas acima do limite até ${D.perl}` : ''}.`, ['equipe'], [['Loja', 'Retenção', 'Saldo até o limite'], t.map(z => [z.s.n, pc(z.r), br(z.z)])], { a: `Em ${t[0].s.n}, conversar esta semana com quem está nos primeiros 90 dias e anotar o que cada um precisa.`, r: [`Retenção em 12 meses, fechada em ${ate('ret')}.`], p: ['Mão de obra acima do orçado anda junto com retenção baixa?', 'Onde a equipe está menor que o orçado?'] });
  }
  if (tem(/delivery|entrega/)) {
    const k = V.dlv.w.length - 2, t = ST.filter(s => V.dlv.v[s.id]).map(s => ({ s, d: V.dlv.v[s.id][k] })).sort((a, b) => b.d[2] - a.d[2]);
    return R(`${t[0].s.n}: ${pc(100 * t[0].d[2], 0)} dos pedidos atrasaram na última semana cheia, com preparo de ${br(t[0].d[3], 1)} minutos. Depois vem ${t[1].s.n}, com ${pc(100 * t[1].d[2], 0)}.`, ['delivery'], [['Loja', 'Pedidos', 'Com atraso', 'Preparo (min)'], t.map(z => [z.s.n, br(z.d[0]), pc(100 * z.d[2], 0), br(z.d[3], 1)])], { a: `Em ${t[0].s.n}, separar uma bancada e uma pessoa para o delivery das 19h às 22h por uma semana e comparar o atraso.`, r: [`A fonte cobre ${t.length} de ${ST.length} lojas.`], p: ['Que loja mais piorou nas avaliações?'] });
  }
  if (tem(/sugerem|30 dias/)) {
    const o = rank().map(r => r.s.id), a = V.acoes.filter(z => !z[1] && E.some(s => s.id === z[0])).sort((a, b) => o.indexOf(a[0]) - o.indexOf(b[0])).slice(0, 5);
    return R(`Começaria por ${byId[a[0][0]].n}: ${a[0][3][0].toLowerCase() + a[0][3].slice(1)}`, ['voc', 'reviews'], [['Loja', 'Ação sugerida', 'Como medir'], a.map(z => [byId[z[0]].n, z[3], z[4]])], { a: a[0][3], r: ['São hipóteses tiradas das avaliações, não resultado medido.'], p: ['Que loja mais piorou nas avaliações?'] });
  }
  if (tem(/avalia|nota|estrela|reclama/)) {
    const t = E.map(s => ({ s, a: av(s.id), b: av0(s.id) })).filter(z => z.a && z.b).sort((a, b) => (a.a.nota - a.b.nota) - (b.a.nota - b.b.nota)), z = t[0];
    return R(`${um ? um.n + ' está' : `${z.s.n} foi quem mais piorou: está`} com nota ${est(z.a.nota)} nas últimas 4 semanas, contra ${est(z.b.nota)} nas 4 anteriores. Notas de 1 a 3 estrelas são ${pc(z.a.p)} do total.`, ['reviews'], [['Loja', 'Nota, 4 semanas', 'Antes', 'De 1 a 3 ★'], t.map(k => [k.s.n, est(k.a.nota), est(k.b.nota), pc(k.a.p)])], { a: `Ler as notas baixas de ${z.s.n} uma a uma e levar o tema que mais se repete para o encontro de abertura.`, p: ['O que as avaliações sugerem fazer nos próximos 30 dias?'] });
  }
  if (tem(/site|funil|etapa/)) {
    const f = V.funil.at(-1), et = ['Sessões do site', 'Página da unidade', 'Início de reserva', 'Reserva concluída'], q3 = [1, 2, 3].map(k => 100 - 100 * f[k + 1] / f[k]), k = q3.indexOf(Math.max(...q3));
    return R(`A maior perda é entre ${et[k].toLowerCase()} e ${et[k + 1].toLowerCase()}: ${pc(q3[k])} param aí em ${mn(f[0])}. De ponta a ponta, ${br(100 * f[4] / f[1], 2)}% das sessões viram reserva.`, ['funil'], [['Etapa', 'Volume', 'Seguem da anterior'], et.map((e, i) => [e, br(f[i + 1]), i ? pc(100 * f[i + 1] / f[i]) : '—'])], { r: ['O funil existe só para a rede, sem quebra por loja.'], p: ['Como estão as reservas de dezembro contra o ano passado?'] });
  }
  if (tem(/reserva/)) {
    if (tem(/dezembro/)) { const t = E.map(s => ({ s, v: vs(s.dez[0], s.dez[2]) })).sort((a, b) => a.v - b.v), a = sum(E, s => s.dez[0]), b = sum(E, s => s.dez[2]); return R(`${quem} tem ${br(a)} reservas atendidas até ${E[0].dez[1]}, ${abs(vs(a, b))} ${ab(vs(a, b))} dos mesmos dias de ${y}.${um ? '' : ` A maior queda é de ${t[0].s.n}, ${sg(t[0].v)}.`}`, ['reservas'], [['Loja', `Dezembro ${ANO()}`, `Mesmos dias de ${y}`, 'Variação'], t.map(z => [z.s.n, br(z.s.dez[0]), br(z.s.dez[2]), sg(z.v)])], { r: ['Mês ainda aberto: só entram dias já atendidos.'], p: ['Que lojas mais caíram em reservas no último mês?'] }) }
    const i = V.rsv.m.length - 2, t = E.map(s => ({ s, a: V.rsv.v[s.id][i], b: V.rsv.v[s.id][i - 12] })).map(z => ({ ...z, v: vs(z.a, z.b) })).sort((a, b) => a.v - b.v), c = t.filter(z => z.v < 0);
    return R(um ? `${um.n} atendeu ${br(t[0].a)} reservas em ${mn(V.rsv.m[i])}, ${abs(t[0].v)} ${ab(t[0].v)} de ${y}.` : c.length ? `Em ${mn(V.rsv.m[i])}, ${list(c.slice(0, 3).map(z => `${z.s.n} (${sg(z.v)})`))} ${c.length > 1 ? 'caíram' : 'caiu'} mais contra ${y}.` : `Nenhuma loja caiu em ${mn(V.rsv.m[i])}.`, ['reservas'], [['Loja', mn(V.rsv.m[i]), mn(V.rsv.m[i - 12]), 'Variação'], t.map(z => [z.s.n, br(z.a), br(z.b), sg(z.v)])], { a: c.length ? `Em ${c[0].s.n}, falar com grupos e empresas que vieram no fim do ano passado e confirmar as reservas abertas.` : '', p: ['Em que etapa do site mais se perde reserva?'] });
  }
  if (tem(/agir|primeiro|prioridade|critic|atencao/)) {
    const r = rank().filter(z => E.includes(z.s)), a = sigs(r[0].s)[0];
    return R(`Por ${r[0].s.n}. O tema mais grave é ${a[1].toLowerCase()}: ${a[3][0].toLowerCase() + a[3].slice(1)}.${r.length > 1 ? ` Depois, ${list(r.slice(1, 3).map(z => z.s.n))}.` : ''}`, ['prioridades'], [['Loja', 'Status', 'Nota', 'Tema mais grave'], r.slice(0, 6).map(z => [z.s.n, LV[z.l], br(z.n), sigs(z.s)[0]?.[1] || '—'])], { a: a[5], r: ['O status é a média das três maiores notas de problema da loja.'], p: ['Quais lojas mais explicam o desvio da receita contra o orçado?', 'Que lojas estão em risco de perder equipe?'] });
  }
  if (tem(/custo|linha|despesa|cmv|gast/)) {
    const L = um || F.loja !== 'rede' && isLoja(real(F.loja)) ? pioresLinhas(real(id), p) : V.pl.l.map((l, i) => ({ l, i, v: val(id, p, i) })).filter(z => z.v && z.v[2] < 0 && (z.l[3] === 2 || z.l[3] === 1 && !V.pl.l.some(k => k[3] === 2 && k[1] === z.l[2])) && z.l[0] !== 'Receita líquida' && z.l[0] !== 'Administração central').map(z => ({ i: z.i, x: z.v[2] - z.v[1] })).filter(z => z.x > 0).sort((a, b) => b.x - a.x);
    if (!L.length) return R(`Nenhuma linha de custo passou do orçado em ${perN(p)}.`, ['pl_loja']);
    return R(`${list(L.slice(0, 3).map(z => `${linN(z.i)} (${um0(z.x)} a mais)`))}, em ${perN(p)}, ${um ? um.n : 'na soma das lojas'}.`, [um ? 'pl_loja' : 'pl_rede'], [['Linha', 'Realizado', 'Orçado', 'A mais'], L.slice(0, 6).map(z => { const v = val(id, p, z.i); return [linN(z.i), rs(-v[1]), rs(-v[2]), rs(z.x)] })], { r: ['Valor em reais: uma parte acompanha a venda, para cima ou para baixo.'], p: ['O desvio veio de clientes ou de ticket?', 'O que segurou a margem EBITDA?'] });
  }
  if (tem(/ticket|clientes/)) {
    const t = E.map(s => ({ s, c: cmpL(s.id, p, GU(), 2)?.d, r: cmpL(s.id, p, NS(), 2)?.d })).filter(z => ok(z.c) && ok(z.r)).map(z => ({ ...z, k: 100 * ((1 + z.r / 100) / (1 + z.c / 100) - 1) })).sort((a, b) => a.r - b.r), C = cmpL(id, p, GU(), 2).d, G = cmpL(id, p, NS(), 2).d, K = 100 * ((1 + G / 100) / (1 + C / 100) - 1);
    return R(`${Math.abs(C) >= Math.abs(K) ? 'Mais de clientes' : 'Mais de ticket'}. ${quem} ficou com clientes ${abs(C)} ${ab(C)} e ticket ${abs(K)} ${ab(K)} do orçado em ${perN(p)}.`, ['pl_rede'], [['Loja', 'Receita', 'Clientes', 'Ticket'], t.map(z => [z.s.n, sg(z.r), sg(z.c), sg(z.k)])], { r: ['Todas as variações são contra o orçado.'], p: ['Que linhas de custo mais passaram do orçado?'] });
  }
  if (tem(/margem|ebitda|lucro|resultado/)) {
    const g = [['CMV', 'CMV'], ['Mão de obra', 'Mão de obra'], ['Outras despesas', 'Outras despesas'], ['Marketing', 'Marketing']].map(([k, m]) => ({ m, c: cmpL(id, p, IX[k], 2, 'pct') })).sort((a, b) => b.c.d - a.c.d), m = cmpL(id, p, er, 2, 'pct');
    return R(`A margem EBITDA ficou em ${pc(pctNS(id, p, er))}, ${br(Math.abs(m.d), 1)} p.p. ${ab(m.d)} do orçado. O que mais pesou foi ${g[0].m.toLowerCase() === 'cmv' ? 'o CMV' : g[0].m.toLowerCase()}, ${br(Math.abs(g[0].c.d), 1)} p.p. ${ab(g[0].c.d)}.`, ['pl_rede', 'margem'], [['Linha', '% da receita', 'Orçado', 'Diferença'], g.map(z => [z.m, pc(pctNS(id, p, IX[z.m])), pc(pctNS(id, p, IX[z.m], 2)), sg(z.c.d, 1, ' p.p.')])], { r: [`${quem}, ${perN(p)}.`], p: ['Que linhas de custo mais passaram do orçado?'] });
  }
  if (tem(/mudou|ano passado|contra 20|receita|venda|desvio|fatur/)) {
    const k = tem(/orcado|desvio/) ? 2 : 0, rf = k ? 'do orçado' : 'de ' + y, t = E.map(s => ({ s, c: cmpL(s.id, p, NS(), k) })).sort((a, b) => a.c.abs - b.c.abs), g = cmpL(id, p, NS(), k), neg = t.filter(z => z.c.abs < 0), tn = sum(neg, z => z.c.abs);
    return R(`${quem} ficou ${abs(g.d)} ${ab(g.d)} ${rf} em ${perN(p)}.${um || !neg.length ? '' : neg.length > 3 ? ` ${list(neg.slice(0, 3).map(z => z.s.n))} somam ${br(100 * sum(neg.slice(0, 3), z => z.c.abs) / tn)}% do que faltou.` : ` Só ${list(neg.map(z => z.s.n))} ${neg.length > 1 ? 'ficaram' : 'ficou'} abaixo.`}`, ['pl_rede'], [['Loja', 'Receita', k ? 'Orçado' : String(y), 'Diferença'], t.map(z => { const v = val(z.s.id, p, NS()); return [z.s.n, mi(v[1]), mi(v[k]), sg(z.c.d)] })], { p: ['O desvio veio de clientes ou de ticket?', 'Onde devo agir primeiro esta semana?'] });
  }
  return R('Nesta demonstração eu respondo sobre os temas do painel: receita, margem, custos, reservas, site, avaliações, delivery e equipe. Na versão ligada aos dados da sua rede, a pergunta é livre.', [], null, { p: ['Onde devo agir primeiro esta semana?', 'Quais lojas mais explicam o desvio da receita contra o orçado?', 'Como estão as reservas de dezembro contra o ano passado?'] });
};
})();
