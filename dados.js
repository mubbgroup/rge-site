// Os dados da demonstração. Tudo aqui é inventado: a rede, as lojas, as pessoas e os números nascem de uma semente fixa,
// então as telas contam sempre a mesma história e as contas fecham entre elas. Nenhum pedido sai desta página.
window.DEMO = (() => {
'use strict';
const [ANO, MESH, DIAH] = MARCA.hoje, M1 = MESH - 1, DIA = 864e5; // M1: último mês fechado
const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'], MESN = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const p2 = n => String(n).padStart(2, '0'), iso = (m, d, a = ANO) => `${a}-${p2(m)}-${p2(d)}`, soma = (a, f = x => x) => a.reduce((t, x) => t + f(x), 0), R = Math.round;
const isoT = t => { const d = new Date(t); return iso(d.getMonth() + 1, d.getDate(), d.getFullYear()) }, volta = n => isoT(AGORA() - n * DIA);
const nf = (n, d = 0) => new Intl.NumberFormat('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d }).format(n), rs = n => 'R$\u00a0' + nf(R(n));
const semente = t => { let h = 2166136261; for (const c of t) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = h + 0x6D2B79F5 | 0; let x = Math.imul(h ^ h >>> 15, 1 | h); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296 } };
const perto = (r, f) => 1 + (r() + r() - 1) * f; // em torno de 1, com desvio máximo f

// ---------- a rede ----------
// base: receita bruta de um mês comum. rec, cli: desvio do último mês contra o orçado, em %. cmv, mo: p.p. acima do orçado. des: conta que estourou e quanto.
// res: reservas do último mês contra o ano anterior. bx: % de notas baixas. ret: permanência. atr: atraso no delivery.
const LOJAS = [
  { id: 'cambui', n: 'Cambuí', c: 'Campinas', base: 912e3, tk: 97.4, rec: 3.2, cli: 1.9, cmv: .2, mo: -.3, des: ['Uniformes', 24], res: 6, bx: 3.1, nota: 4.71, ret: 68, atr: 9, av: 74, rv: 909, gm: 'Renata Prado' },
  { id: 'batel', n: 'Batel', c: 'Curitiba', base: 1068e3, tk: 104.9, rec: 6.4, cli: 4.1, cmv: -.5, mo: -.6, des: ['Sistemas', 9], res: 11, bx: 2.3, nota: 4.78, ret: 74, atr: 7, av: 91, rv: 1150, gm: 'Otávio Lins' },
  { id: 'moinhos', n: 'Moinhos', c: 'Porto Alegre', base: 987e3, tk: 101.6, rec: -1.3, cli: -2.4, cmv: .3, mo: 1.7, des: ['Horas extras', 38], res: 2, bx: 3.8, nota: 4.66, ret: 57, atr: 14, av: 66, rv: 1001, gm: 'Camila Rosset' },
  { id: 'bueno', n: 'Setor Bueno', c: 'Goiânia', base: 803e3, tk: 86.8, rec: -10.4, cli: -12.6, cmv: .5, mo: 2.3, des: ['Energia', 27], res: -22, bx: 5.6, nota: 4.49, ret: 32, atr: 12, av: 58, rv: 738, gm: 'Júlio Amaral' },
  { id: 'trindade', n: 'Trindade', c: 'Florianópolis', base: 846e3, tk: 99.2, rec: 1.6, cli: .7, cmv: .1, mo: .2, des: ['Manutenção do imóvel', 64], res: 4, bx: 4.9, nota: 4.63, ret: 63, atr: 0, av: 71, rv: 835, gm: 'Bianca Weiss' },
  { id: 'boa_viagem', n: 'Boa Viagem', c: 'Recife', base: 941e3, tk: 92.7, rec: -2.7, cli: 1.1, cmv: 3.3, mo: .4, des: ['Gás', 71], res: -7, bx: 8.7, nota: 4.41, ret: 52, atr: 17, av: 83, rv: 983, gm: 'Marília Torres' },
  { id: 'aldeota', n: 'Aldeota', c: 'Fortaleza', base: 829e3, tk: 90.3, rec: 4.5, cli: 5.2, cmv: .4, mo: -.2, des: ['Limpeza', 15], res: 9, bx: 3.4, nota: 4.69, ret: 66, atr: 10, av: 62, rv: 777, gm: 'Fábio Nogueira' },
  { id: 'praia_canto', n: 'Praia do Canto', c: 'Vitória', base: 724e3, tk: 93.8, rec: -4.8, cli: -3.9, cmv: .8, mo: .5, des: ['Utensílios', 46], res: -24, bx: 4.2, nota: 4.58, ret: 61, atr: 0, av: 49, rv: 676, gm: '' },
  { id: 'gonzaga', n: 'Gonzaga', c: 'Santos', base: 676e3, tk: 84.5, rec: -11.7, cli: -8.2, cmv: 1.6, mo: 1.1, des: ['Comissão do delivery', 88], res: -13, bx: 10.4, nota: 4.31, ret: 41, atr: 29, av: 55, rv: 612, gm: 'Sérgio Paiva' },
  { id: 'sumare', n: 'Jardim Sumaré', c: 'Ribeirão Preto', base: 612e3, tk: 88.1, rec: .8, cli: 2.6, cmv: .3, mo: 2.4, des: ['Treinamento', 52], res: 31, bx: 3.9, nota: 4.64, ret: 55, atr: 0, av: 57, rv: 565, gm: '' , abriu: 3 } // aberta em março do ano anterior
];
const NOVA = 'sumare', META_RET = 60, POR = Object.fromEntries(LOJAS.map(l => [l.id, l]));
const EPOCA = [.93, .9, .97, .95, 1.03, 1.02, 1.07, .98, .97, 1.01, 1.05, 1.21];

// ---------- as contas da loja ----------
// [grupo, conta de cima, nome, nível, parte da receita, fixo ou variável]
const PR = [['Pratos', 55.6], ['Bebidas sem álcool', 11.3], ['Drinks', 9.1], ['Vinhos', 6.4], ['Cervejas', 4.7], ['Sobremesas', 5.8], ['Delivery', 7.1]], IMP = 9.4;
const CT = [
  ['CMV', '', 'CMV', 0], ['CMV', 'CMV', 'Proteínas', 1, 12.4], ['CMV', 'CMV', 'Hortifrúti', 1, 4.3], ['CMV', 'CMV', 'Mercearia e massas', 1, 5.2], ['CMV', 'CMV', 'Laticínios', 1, 2.6], ['CMV', 'CMV', 'Bebidas', 1, 5.5], ['CMV', 'CMV', 'Embalagens', 1, .9],
  ['Lucro bruto', '', 'Lucro bruto', 0],
  ['Mão de obra', '', 'Mão de obra', 0], ['Mão de obra', 'Mão de obra', 'Salão', 1, 8.2, 1], ['Mão de obra', 'Mão de obra', 'Cozinha', 1, 7.7, 1], ['Mão de obra', 'Mão de obra', 'Bar', 1, 1.8, 1], ['Mão de obra', 'Mão de obra', 'Administração da loja', 1, 2.7, 1], ['Mão de obra', 'Mão de obra', 'Encargos e benefícios', 1, 5.1, 1], ['Mão de obra', 'Mão de obra', 'Horas extras', 1, .8, 1], ['Mão de obra', 'Mão de obra', 'Treinamento', 1, .4, 1],
  ['Outras despesas', '', 'Outras despesas', 0],
  ['Outras despesas', 'Outras despesas', 'Consumo', 1], ['Outras despesas', 'Consumo', 'Energia', 2, 2.3, 1], ['Outras despesas', 'Consumo', 'Água', 2, .8, 1], ['Outras despesas', 'Consumo', 'Gás', 2, .9], ['Outras despesas', 'Consumo', 'Internet e telefone', 2, .2, 1],
  ['Outras despesas', 'Outras despesas', 'Ocupação', 1], ['Outras despesas', 'Ocupação', 'Aluguel', 2, 6.3, 2], ['Outras despesas', 'Ocupação', 'Condomínio', 2, 1.3, 2], ['Outras despesas', 'Ocupação', 'IPTU e seguro', 2, .7, 2], ['Outras despesas', 'Ocupação', 'Manutenção do imóvel', 2, .8, 1],
  ['Outras despesas', 'Outras despesas', 'Operação', 1], ['Outras despesas', 'Operação', 'Utensílios', 2, .7, 1], ['Outras despesas', 'Operação', 'Limpeza', 2, .8, 1], ['Outras despesas', 'Operação', 'Uniformes', 2, .3, 1], ['Outras despesas', 'Operação', 'Taxas de cartão', 2, 1.9], ['Outras despesas', 'Operação', 'Comissão do delivery', 2, 1.1], ['Outras despesas', 'Operação', 'Sistemas', 2, .6, 1], ['Outras despesas', 'Operação', 'Outras contas', 2, .5, 1],
  ['Marketing', '', 'Marketing', 0, 1.9, 1],
  ['EBITDA da loja', '', 'EBITDA da loja', 0]
];
const ADM = [['Equipe central', 2.8], ['Serviços de terceiros', 1.1], ['Sistemas centrais', .6], ['Viagens', .2]];
const L = [['Clientes', '', 'Clientes', 0], ['Receita líquida', '', 'Receita líquida', 0], ...PR.map(([n]) => ['Receita líquida', 'Receita líquida', n, 1]), ['Receita líquida', 'Receita líquida', '(-) Impostos sobre vendas', 1], ...CT.map(x => x.slice(0, 4)), ['Administração central', '', 'Administração central', 0], ...ADM.map(([n]) => ['Administração central', 'Administração central', n, 1]), ['EBITDA da rede', '', 'EBITDA da rede', 0]];
const IL = n => L.findIndex(l => l[2] === n && (n !== 'Bebidas' || l[0] === 'CMV')), NIVEL0 = 1 + 1 + PR.length + 1;
// Um mês de uma loja: cada conta com [ano anterior, realizado, orçado]
function mes(j, m) {
  const r = semente(`${j.id}/${m}`), forte = m === M1 ? 1 : .22 + .5 * r(), fech = j.abriu && m < j.abriu, orc = j.base * EPOCA[m - 1] * perto(r, .02);
  const real = orc * (1 + j.rec / 100 * forte) * (m === M1 ? 1 : perto(r, .025)), ant = fech ? 0 : j.abriu ? orc * (.6 + .031 * m) * perto(r, .02) : orc * (.945 + .03 * r()), v = L.map(() => [0, 0, 0]);
  const tk = [j.tk * .957 * perto(r, .012), 0, j.tk * perto(r, .006)], cO = orc / tk[2], cR = cO * (1 + j.cli / 100 * forte) * (m === M1 ? 1 : perto(r, .02));
  v[0] = [R(ant / tk[0]), R(cR), R(cO)];
  PR.forEach(([, q], i) => { const mix = i === 6 && !j.atr ? .25 : 1; v[2 + i] = [ant, real, orc].map((t, k) => R(t * q / 100 * mix * (k === 2 ? 1 : perto(r, .07)))) });
  const br = [0, 1, 2].map(k => soma(PR, (_, i) => v[2 + (PR.indexOf(_))][k])); v[2 + PR.length] = br.map(t => -R(t * IMP / 100)); v[1] = br.map((t, k) => t + v[2 + PR.length][k]);
  const rl = v[1], aj = v[1][2] ? 1 : 0;
  CT.forEach((c, i) => {
    if (c[4] === undefined) return; const o = NIVEL0 + i, q = c[4] / 100 * (c[0] === 'Mão de obra' ? 1.0 : 1) * perto(semente(j.id + c[2]), .08), [g, , n, , , fixo] = c, orca = rl[2] * q;
    let re = fixo === 2 ? orca : fixo ? orca * .75 + rl[1] * q * .25 : rl[1] * q, la = fixo === 2 ? rl[0] && rl[2] * q * .96 : rl[0] * q * (fixo ? 1.01 : 1); re *= fixo === 2 ? 1 : perto(r, .035); la *= fixo === 2 ? 1 : perto(r, .04);
    if (n === 'Proteínas') re += rl[1] * j.cmv / 100 * forte * .8; if (n === 'Hortifrúti') re += rl[1] * j.cmv / 100 * forte * .2; if (g === 'Mão de obra') re = orca * rl[1] / rl[2] * perto(r, .012); if (n === 'Salão' || n === 'Cozinha') re += rl[1] * j.mo / 100 * forte / 2;
    if (n === j.des[0]) re = orca * (1 + j.des[1] / 100 * (m === M1 ? 1 : .25));
    v[o] = [-R(la) || 0, -R(re), -R(orca)];
  });
  return fecha(v);
}
function fecha(v) { // os totais são sempre a soma das contas de baixo
  L.forEach((l, i) => { if (l[3] === 1 && L.some(z => z[3] === 2 && z[0] === l[0] && z[1] === l[2])) v[i] = [0, 1, 2].map(k => soma(L.map((z, q) => z[3] === 2 && z[0] === l[0] && z[1] === l[2] ? v[q][k] : 0))) });
  for (const g of ['CMV', 'Mão de obra', 'Outras despesas']) v[IL(g)] = [0, 1, 2].map(k => soma(L.map((z, q) => z[3] === 1 && z[0] === g ? v[q][k] : 0)));
  const V = n => v[IL(n)]; v[IL('Lucro bruto')] = [0, 1, 2].map(k => v[1][k] + V('CMV')[k]); v[IL('EBITDA da loja')] = [0, 1, 2].map(k => V('Lucro bruto')[k] + V('Mão de obra')[k] + V('Outras despesas')[k] + V('Marketing')[k]); return v;
}
const mais = a => a[0].map((_, i) => [0, 1, 2].map(k => soma(a, x => x[i][k])));
const PM = Object.fromEntries(LOJAS.map(j => [j.id, Array.from({ length: M1 }, (_, i) => mes(j, i + 1))]));
const iAdm = IL('Administração central'), semAdm = v => v.map((x, i) => i >= iAdm ? null : x), PER = MES[M1 - 1];
function rede(v, chave) { const r = semente(chave); ADM.forEach(([, q], i) => { v[iAdm + 1 + i] = [0, 1, 2].map(k => -R(v[1][k] * q / 100 * (k === 2 ? 1 : perto(r, .09)))) }); v[iAdm] = [0, 1, 2].map(k => soma(ADM, (_) => v[iAdm + 1 + ADM.indexOf(_)][k])); v[L.length - 1] = [0, 1, 2].map(k => v[IL('EBITDA da loja')][k] + v[iAdm][k]); return v }
const PL = { [PER]: {}, ANO: {} };
for (const j of LOJAS) { PL[PER][j.id] = semAdm(PM[j.id][M1 - 1]); PL.ANO[j.id] = semAdm(mais(PM[j.id])) }
PL[PER].rede = rede(mais(LOJAS.map(j => PM[j.id][M1 - 1])), 'adm-mes'); PL.ANO.rede = rede(mais(LOJAS.map(j => mais(PM[j.id]))), 'adm-ano');
const iE = IL('EBITDA da loja'), mg = (v, k = 1) => v[1][k] ? Math.round(1000 * v[iE][k] / v[1][k]) / 1000 : null;
const conj = ids => { const y = mais(ids.map(i => mais(PM[i]))); return { p: Array.from({ length: M1 }, (_, m) => mg(mais(ids.map(i => PM[i][m])))), y: mg(y), a: mg(y, 0), b: mg(y, 2) } };
const TODAS = LOJAS.map(l => l.id), MESMAS = TODAS.filter(i => i !== NOVA), EB = Object.fromEntries([...TODAS.map(i => [i, conj([i])]), ['rede', conj(TODAS)], ['mesmas', conj(MESMAS)], ['novas', conj([NOVA])]]);
const doMes = (id, n, k) => PM[id][M1 - 1][IL(n)][k], pct = (id, n, k) => 100 * Math.abs(doMes(id, n, k)) / PM[id][M1 - 1][1][k];

// ---------- equipe ----------
const HC = {}, RET = {};
for (const j of LOJAS) {
  const r = semente('eq' + j.id), o = R(j.base / 15800 * perto(r, .08)), re = o - R(3 * r()) + (j.mo > 1.5 ? 3 : 0), a = R(o * (j.abriu ? .82 : .97)), c = PM[j.id][M1 - 1][0]; HC[j.id] = [a, re, o, c[0] / a, c[1] / re, c[2] / o];
  const sai = R(re * (1 - j.ret / 100) * .82), teto = R(o * (1 - META_RET / 100) * .98); RET[j.id] = [j.ret / 100 + (r() - .5) / 100, re + 1, sai, teto];
}
for (const [k, ids] of [['rede', TODAS], ['mesmas', MESMAS]]) { const s = [0, 1, 2].map(i => soma(ids, x => HC[x][i])), c = [0, 1, 2].map(i => soma(ids, x => PM[x][M1 - 1][0][i])); HC[k] = [...s, ...s.map((x, i) => c[i] / x)] }
RET.rede = [soma(TODAS, i => RET[i][0] * RET[i][1]) / soma(TODAS, i => RET[i][1]), null, null, null];

// ---------- reservas: 24 meses, o último é previsão ----------
const RSV = { m: [], v: {} }, DEZ = {};
for (const a of [ANO - 1, ANO]) for (let m = 1; m <= 12; m++) RSV.m.push(`${a}-${p2(m)}`);
for (const j of LOJAS) {
  const r = semente('rs' + j.id), b = j.rv, v0 = EPOCA.map((e, i) => j.abriu && i + 1 < j.abriu ? null : R(b * e * (i === 11 ? 1.16 : 1) * perto(r, .1) * (j.abriu ? .62 + .03 * i : 1))), v1 = v0.map((x, i) => R((x ?? b * .72) * (1 + (i === M1 - 1 ? j.res : i === M1 ? j.res * .8 : j.res * .3 + 3) / 100) * (i === M1 - 1 ? 1 : perto(r, .05))));
  RSV.v[j.id] = [...v0, ...v1]; const f = (DIAH - 1) / 31 * .93; DEZ[j.id] = [R(v1[M1] * f * perto(r, .03)), `${p2(DIAH - 1)}/${p2(MESH)}`, R(v0[M1] * f)];
}
RSV.v.rede = RSV.m.map((_, i) => soma(TODAS, id => RSV.v[id][i] || 0));

// ---------- avaliações: 13 semanas, segunda a domingo ----------
const SEM = Array.from({ length: 13 }, (_, i) => 38 + i), REV = {}, PERFIL = {}, domingo = iso(12, 13);
for (const j of LOJAS) {
  const r = semente('av' + j.id); REV[j.id] = SEM.map((_, i) => { const n = R(j.av * (.7 + .62 * r())), pior = i > 8 ? 1 : .72, q = Math.min(n, R(n * j.bx / 100 * pior * (.55 + .95 * r()))), alvo = j.nota + (i > 8 ? 0 : .05) + (r() - .5) * .07; return [Math.round(1000 * Math.min(4.98, alvo - (q / n - j.bx / 100) * 1.6)) / 1000, n, q] });
  const rec = R(soma(REV[j.id], x => x[1]) * 1.04), bx = R(rec * j.bx / 100 * .93); PERFIL[j.id] = [R(rec * (5.2 + 4 * r())), rec, bx];
}

// ---------- delivery: cada cancelamento é sorteado um a um e depois somado ----------
const DLV = { w: [[iso(11, 9), iso(11, 15)], [iso(11, 16), iso(11, 22)], [iso(11, 23), iso(11, 29)], [iso(11, 30), iso(12, 6)], [iso(12, 7), iso(12, 13)]], v: {}, mot: [], fx: [] };
const MOTS = [['Demora na entrega', 34], ['Item em falta', 24], ['Cliente desistiu', 16], ['Pedido trocado', 12], ['Endereço não encontrado', 8], ['Embalagem aberta', 6]], DS = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'], HS = ['10:00-12:00', '12:00-14:00', '14:00-16:00', '16:00-18:00', '18:00-20:00', '20:00-22:00', '22:00-00:00'];
const pesa = (r, l) => { let x = r() * soma(l, y => y[1]); for (const [n, q] of l) if ((x -= q) < 0) return n; return l[0][0] };
for (const j of LOJAS.filter(l => l.atr)) {
  const r = semente('dl' + j.id), cont = {}, junta = (k, v) => { cont[k] = (cont[k] || 0) + v };
  DLV.v[j.id] = DLV.w.map((_, w) => {
    const n = R(j.base / 5400 * perto(r, .18) * (w === 4 ? .44 : 1)), c = R(n * (.012 + j.atr / 900) * (.6 + .9 * r())), a = Math.max(.02, j.atr / 100 * perto(r, .22)); let perda = 0;
    for (let i = 0; i < c; i++) { const x = Math.round(100 * (58 + 96 * r())) / 100; perda += x; junta(`m|${w}|${pesa(r, MOTS)}`, x); junta(`d|${w}|${pesa(r, DS.map((d, k) => [k, [7, 8, 9, 12, 21, 26, 17][k]]))}`, 1); junta(`h|${w}|${pesa(r, HS.map((d, k) => [k, [4, 19, 9, 4, 25, 31, 8][k]]))}`, 1) }
    return [n, c, a, Math.round(10 * (24 + j.atr * .45 + 4 * r())) / 10, Math.min(1, .9 + .12 * r()), w === 4 && r() > .6 ? null : Math.round(100 * (4.72 - j.atr / 70 + (r() - .5) * .16)) / 100, Math.round(100 * perda) / 100];
  });
  for (const [k, v] of Object.entries(cont)) { const [t, w, x] = k.split('|'); t === 'm' ? DLV.mot.push([j.id, +w, x, Math.round(100 * v) / 100]) : DLV.fx.push([j.id, +w, t, (t === 'd' ? DS : HS)[x], +x + 1, v]) }
}

// ---------- operação da quinzena, mais nova que o resultado ----------
const OPE = {};
for (const j of LOJAS) {
  const r = semente('op' + j.id), c = PM[j.id][M1 - 1][0], f = .47, o = R(c[2] * 1.12 * f), n = [R(o * (1 + (j.cli * .85 + (r() - .5) * 2) / 100)), o, R(c[0] * 1.12 * f)];
  const tkO = Math.round(j.tk * 1.012 * 100) / 100, tk = [Math.round(tkO * (1 + (j.rec - j.cli) / 100 * .9) * 100) / 100, tkO, Math.round(j.tk * .963 * 100) / 100], d = [.31, .47, .13, .09].map(q => R(n[0] * q * perto(r, .09))); d[1] += n[0] - soma(d); const d0 = [.32, .46, .13, .09].map(q => R(n[2] * q * perto(r, .09))); d0[1] += n[2] - soma(d0);
  const ult = REV[j.id], q = soma(ult, x => x[1]);
  OPE[j.id] = { clientes: n, ticket: tk, faixas: d.map((x, i) => [x, d0[i]]), desperdicio: [Math.round(10 * (3.1 + Math.max(0, j.cmv) * .9 + r() * .6)) / 10, 3.5], bebida: [Math.round(100 * tk[0] * (.29 + .02 * r())) / 100, Math.round(100 * tkO * .305) / 100], preparo: [Math.round(10 * (14.5 + (j.bx - 2) * .8 + 2 * r())) / 10, 17], nota: [Math.round(100 * soma(ult, x => x[0] * x[1]) / q + 2) / 100, 4.6], auditoria: [Math.round(10 * Math.min(99.2, 97.4 - j.bx * .95 + 2 * r())) / 10, 90, Math.round(10 * (91 + 6 * r())) / 10] };
}

// ---------- o que as avaliações sugerem ----------
// Por tema: pontos fortes, atritos e uma hipótese com ação e medida para cada horizonte
const VOZ = {
  espera: ['Recepção simpática e ambiente bonito aparecem em quase todo elogio.', 'A fila sem previsão de tempo e a demora para receber o cardápio são citadas em noites de sexta e sábado.', [['A espera incomoda mais quando ninguém diz quanto falta.', 'Avisar o tempo de espera na chegada e atualizar a cada 10 minutos nas noites cheias.', 'Minutos de espera informados e reais; desistências na porta.'], ['Parte da fila pode ser mesa pronta esperando limpeza.', 'Testar uma pessoa só para liberar mesas entre 20h e 22h.', 'Minutos entre a saída de um grupo e a chegada do próximo.'], ['Lista de espera pelo celular pode segurar quem desistiria.', 'Avaliar lista de espera digital em um mês de teste, com a loja vizinha de comparação.', 'Clientes recuperados; nota média nas noites cheias.']]],
  ritmo: ['O cliente elogia o sabor e reconhece a equipe pelo nome.', 'Pratos da mesma mesa chegam em tempos diferentes quando a cozinha está cheia.', [['O prato que chega sozinho estraga a experiência da mesa toda.', 'Combinar no passe que nenhuma mesa sai incompleta e registrar as exceções por uma semana.', 'Mesas com diferença de mais de 4 minutos entre pratos.'], ['A ordem de produção pode não considerar o tempo de cada praça.', 'Testar disparo por tempo de preparo nas mesas de quatro ou mais.', 'Tempo de preparo no pico; pratos devolvidos.'], ['O cardápio pode concentrar pedidos em uma praça só.', 'Rever o equilíbrio entre praças antes da próxima troca de cardápio.', 'Pedidos por praça no pico; tempo médio de saída.']]],
  bebida: ['A carta de drinks recebe elogio espontâneo.', 'A segunda rodada demora, e o cliente precisa chamar mais de uma vez.', [['Bebida que não volta é venda perdida e nota menor.', 'Combinar uma passada pelas mesas 15 minutos depois do prato principal.', 'Bebidas por cliente; chamados repetidos.'], ['O bar pode estar atendendo salão e balcão na mesma fila.', 'Testar um atendente dedicado às mesas nas noites de sexta.', 'Tempo entre pedido e entrega da bebida.'], ['Um segundo ponto de apoio pode encurtar o caminho.', 'Simular um posto de bebidas no fundo do salão antes de qualquer obra.', 'Passos por atendimento; bebidas por cliente.']]],
  ruido: ['A localização e a decoração são os elogios mais comuns.', 'O barulho no salão interno aparece em jantares de casal e de família.', [['A conversa difícil pesa mais que a comida em algumas notas 3.', 'Baixar o som depois das 20h e oferecer a área externa primeiro para casais.', 'Pedidos de troca de mesa; menções a barulho.'], ['O som pode estar mais alto perto das caixas.', 'Medir o volume em quatro pontos do salão e redistribuir as caixas.', 'Volume por ponto; nota de ambiente.'], ['Materiais que absorvem som podem mudar a experiência.', 'Orçar painéis acústicos para o salão interno.', 'Nota de ambiente antes e depois.']]],
  conta: ['O atendimento ganha elogio do começo ao prato principal.', 'O fechamento da conta demora, principalmente no almoço de dias úteis.', [['Quem almoça com hora marcada lembra da demora no fim.', 'Levar a maquininha junto com a conta no almoço.', 'Minutos entre pedir a conta e pagar.'], ['Um caixa só pode estar segurando a saída.', 'Testar pagamento na mesa por código em metade do salão.', 'Giro de mesas no almoço; menções à conta.'], ['O pagamento antecipado pode servir a grupos.', 'Avaliar conta aberta com cartão para mesas de empresa.', 'Tempo de permanência; retorno de grupos.']]],
  delivery: ['Quem come no salão recomenda e volta.', 'No delivery, o prato chega frio e às vezes falta item.', [['Falta de item é o atrito mais fácil de tirar.', 'Conferir cada sacola em voz alta com a lista do pedido antes de fechar.', 'Pedidos com item faltando; cancelamentos.'], ['A montagem disputa espaço com o salão no pico.', 'Separar uma bancada e uma pessoa para o delivery das 19h às 22h.', 'Tempo de preparo; pedidos com atraso.'], ['Alguns pratos não viajam bem.', 'Reduzir o cardápio do delivery aos pratos que chegam bem em 30 minutos.', 'Nota do delivery; margem por pedido.']]],
  boas: ['As boas-vindas e a sobremesa da casa são lembradas em detalhe.', 'Aniversários combinados antes nem sempre chegam ao conhecimento do salão.', [['Promessa feita na reserva e esquecida na mesa vira nota baixa.', 'Ler as reservas com observação no encontro de abertura e definir um responsável.', 'Observações de reserva cumpridas.'], ['Falta um lugar único para anotar pedidos especiais.', 'Testar um quadro de ocasiões do dia entre recepção e cozinha.', 'Pedidos especiais entregues no prazo.'], ['Ocasiões especiais podem virar produto.', 'Desenhar uma opção de comemoração com valor fechado.', 'Reservas de comemoração; valor por grupo.']]],
  temperatura: ['O cliente elogia a apresentação dos pratos e a atenção da equipe.', 'Prato morno e ponto diferente do pedido aparecem em semanas de casa cheia.', [['O prato pode estar esperando no passe.', 'Medir por uma semana quanto cada prato espera no passe no jantar.', 'Minutos no passe; pratos devolvidos.'], ['A anotação do ponto pode se perder entre salão e cozinha.', 'Repetir o ponto na mesa e destacar na comanda.', 'Devoluções por ponto; desperdício de proteína.'], ['O equipamento do passe pode não dar conta do pico.', 'Avaliar uma segunda estação aquecida.', 'Temperatura na mesa; nota de comida.']]],
  vegetais: ['As opções leves e os vegetais recebem elogio de quem almoça na semana.', 'Falta clareza sobre alergênicos e trocas possíveis.', [['A dúvida sobre ingredientes atrasa o pedido.', 'Deixar com cada garçom um cartão de alergênicos por prato.', 'Dúvidas levadas à cozinha; pedidos refeitos.'], ['Trocas combinadas podem reduzir pedidos refeitos.', 'Definir três trocas padrão e treinar a equipe.', 'Pedidos refeitos; tempo de atendimento.'], ['O cardápio pode mostrar isso sozinho.', 'Incluir símbolos de alergênicos na próxima impressão.', 'Dúvidas por turno; nota de atendimento.']]],
  equipe: ['A casa nova é elogiada pela estrutura e pela simpatia.', 'A equipe ainda se perde nas mesas do fundo e nas dúvidas do cardápio.', [['Quem chegou há pouco precisa de apoio no turno, não só no treinamento.', 'Colocar cada novato com um veterano nas duas primeiras semanas.', 'Dúvidas por turno; permanência em 90 dias.'], ['A divisão do salão pode estar grande demais.', 'Testar praças menores no jantar.', 'Mesas por garçom; tempo até o primeiro atendimento.'], ['Uma trilha curta pode formar mais rápido.', 'Montar uma trilha de quatro semanas com prova prática.', 'Tempo até atender sozinho; nota de atendimento.']]]
};
const TEMA = { cambui: 'vegetais', batel: 'boas', moinhos: 'espera', bueno: 'conta', trindade: 'ruido', boa_viagem: 'temperatura', aldeota: 'bebida', praia_canto: 'ritmo', gonzaga: 'delivery', sumare: 'equipe' };
const ACOES = LOJAS.flatMap(j => { const [bom, ruim, h] = VOZ[TEMA[j.id]]; return h.map(([hip, faz, med], i) => [j.id, i, hip, faz, med, bom, ruim]) });

// ---------- alertas: cada tema vira uma nota de 0 a 100 ----------
const CONTA = [['Receita', 'Começa a contar em 2% abaixo do orçado: 42 pontos, e cada ponto percentual a mais soma 5,5.'], ['CMV', 'Conta a partir de 0,6 p.p. sobre o orçado: 40 pontos, e cada p.p. soma 18.'], ['Mão de obra', 'Conta a partir de 0,6 p.p. sobre o orçado: 32 pontos, e cada p.p. soma 16.'], ['Despesas', 'Olha só a despesa com o maior salto, acima de 18% e de R$ 1 mil: 34 pontos, até o máximo de 78.'], ['Reservas', 'Conta quando o mês cai mais de 5% contra o ano anterior: 40 pontos, até o máximo de 92.'], ['Avaliações', 'Conta quando as notas de 1 a 3 chegam a 4,5% do total: 34 pontos, até o máximo de 92.'], ['Retenção', `Conta quando a loja está sob a meta de ${META_RET}%: 40 pontos, até o máximo de 94.`], ['Delivery', 'Conta quando 12% dos pedidos saem atrasados: 30 pontos, até o máximo de 85.']];
const dm = s => s.slice(8) + '/' + s.slice(5, 7), fimM = iso(M1, new Date(ANO, M1, 0).getDate()), FR = `${MESN[M1 - 1]} (até ${dm(fimM)})`;
const quatro = (id, a, b) => { const l = REV[id].slice(a, b); return [soma(l, x => x[2]), soma(l, x => x[1])] };
function sinais(j) {
  const s = [], id = j.id, P = PM[id][M1 - 1], rl = P[1], c = P[0], d = 100 * (rl[1] / rl[2] - 1), dc = 100 * (c[1] / c[2] - 1), add = (n, ...x) => s.push([Math.round(10 * Math.max(0, Math.min(100, n))) / 10, ...x]), pp = n => pct(id, n, 1) - pct(id, n, 2);
  if (d <= -2) add(42 + 5.5 * (-d - 2), 'Receita', true, `Receita líquida ${nf(-d, 1)}% abaixo do orçado`, `${rs(rl[1])} contra ${rs(rl[2])} no orçado. Clientes: ${nf(c[1])} contra ${nf(c[2])}.`, dc / d >= .5 ? 'Faltou mais cliente que ticket. Escolha os dias e horários mais fracos e confirme as reservas da semana.' : 'Faltou mais ticket que cliente. Trabalhe bebida e sobremesa na mesa.', FR);
  const x = pp('CMV'); if (x >= .6) { const w = L.map((l, i) => [l, i]).filter(([l]) => l[0] === 'CMV' && l[3] === 1).map(([l, i]) => [l[2], 100 * -P[i][1] / rl[1], 100 * -P[i][2] / rl[2]]).sort((a, b) => b[1] - b[2] - a[1] + a[2])[0]; add(40 + 18 * (x - .6), 'CMV', true, `CMV ${nf(x, 1)} p.p. acima do orçado`, `${nf(pct(id, 'CMV', 1), 1)}% da receita contra ${nf(pct(id, 'CMV', 2), 1)}% no orçado. O que mais pesou: ${w[0]} (${nf(w[1], 1)}% contra ${nf(w[2], 1)}%).`, 'Confira porções, perdas e contagem de estoque nesta semana.', FR) }
  const y = pp('Mão de obra'); if (y >= .6) add(32 + 16 * (y - .6), 'Mão de obra', true, `Mão de obra ${nf(y, 1)} p.p. acima do orçado`, `${nf(pct(id, 'Mão de obra', 1), 1)}% da receita contra ${nf(pct(id, 'Mão de obra', 2), 1)}% no orçado.`, 'Reveja a escala dos horários mais vazios antes de mexer no salão cheio.', FR);
  const de = L.map((l, i) => [l, i]).filter(([l]) => ['Outras despesas', 'Mão de obra'].includes(l[0]) && l[3] === (l[0] === 'Mão de obra' ? 1 : 2)).map(([l, i]) => [l[2], -P[i][1], -P[i][2]]).filter(z => z[1] - z[2] >= 1000 && z[1] / z[2] >= 1.18).sort((a, b) => b[1] / b[2] - a[1] / a[2])[0]; if (de) { const q = 100 * (de[1] / de[2] - 1); add(Math.min(78, 34 + .55 * q), 'Despesas', true, `${de[0]} ${nf(q)}% acima do orçado`, `${rs(de[1])} contra ${rs(de[2])} no orçado.`, 'Abra a conta e veja se foi preço, consumo ou lançamento de outro mês.', FR) }
  const v = RSV.v[id], ra = v[11 + M1], rb = v[M1 - 1], q = 100 * (ra / rb - 1); if (q < -5) add(Math.min(92, 40 + 1.6 * (-q - 5)), 'Reservas', false, `Reservas de ${MESN[M1 - 1]} ${nf(-q)}% abaixo de ${ANO - 1}`, `${nf(ra)} atendidas contra ${nf(rb)} em ${MES[M1 - 1]}/${ANO - 1}.`, 'Fale com grupos e empresas que vieram no fim do ano passado e confirme as reservas abertas.', `${MES[M1 - 1]}/${ANO}`);
  const [lo, n] = quatro(id, 9, 13), t = 100 * lo / n; if (t >= 4.5) add(Math.min(92, 34 + 8 * (t - 4.5)), 'Avaliações', false, `${nf(t, 1)}% das avaliações recentes são de 1 a 3 estrelas`, `${lo} de ${n} nas semanas ${SEM[9]} a ${SEM[12]}.`, 'Leia as notas baixas uma a uma, responda e leve o tema que mais se repete para o encontro de abertura.', `semana ${SEM[12]} (até ${dm(domingo)})`);
  const re = 100 * RET[id][0]; if (re < META_RET) add(Math.min(94, 40 + 1.3 * (META_RET - re)), 'Retenção', false, `Retenção da equipe em ${nf(re)}%, meta de ${META_RET}%`, `${RET[id][2]} saídas no ano, limite de ${RET[id][3]}.`, 'Converse com quem está nos primeiros 90 dias e veja quem precisa de apoio.', FR);
  const D4 = DLV.v[id]?.[3], at = D4 && 100 * D4[2]; if (at >= 12) add(Math.min(85, 30 + 2 * (at - 12)), 'Delivery', false, `${nf(at)}% dos pedidos do delivery com atraso`, `${D4[0]} pedidos na semana de ${dm(DLV.w[3][0])} a ${dm(DLV.w[3][1])}.`, 'Separe quem monta o delivery no pico e acompanhe o tempo de preparo.', `semana de ${dm(DLV.w[3][0])}`);
  const a = ACOES.find(z => z[0] === id && !z[1]); s.sort((p, z) => z[0] - p[0]); s.push([40, 'Experiência', false, 'O que aparece nas avaliações', a[2], a[3], `avaliações até ${dm(domingo)}`]); return s;
}

// ---------- mídia, site e verba ----------
const FUNIL = Array.from({ length: M1 }, (_, i) => { const r = semente('fu' + i), s = R(88400 * EPOCA[i] * (.86 + .035 * i) * perto(r, .06)), a = R(s * (.318 + .008 * r())), b = R(a * (.372 + .03 * r())), c = R(b * (.231 + .004 * i + .01 * r())); return [`${ANO}-${p2(i + 1)}`, s, a, b, c] });
const VERBA = [['Agência de conteúdo', 38500, 38500, 'Contrato'], ['Mídia paga', 61200, 72400, 'Plano revisado para o fim do ano'], ['Fotos e vídeos', 12800, 9700, 'Estimativa'], ['Ações com criadores locais', 15400, 18900, 'Estimativa'], ['CRM e e-mail', 6300, 6300, 'Contrato'], ['Eventos nas lojas', 9800, 12100, 'Estimativa'], ['Cardápios e impressos', 7100, 5200, 'Estimativa'], ['Pesquisa com clientes', 4200, 4200, 'Plano']];
const MIDIA = (() => {
  const u = FUNIL.at(-1), p = FUNIL.at(-2), ms = [M1 - 2, M1 - 1, M1].map(m => `${ANO}-${p2(m)}`), A = u[0], v = (a, b) => Math.round(1000 * (a / b - 1)) / 10, o = [];
  const inv = [47300, 51900, 58600], cl = [31240, 33870, 37460], im = [1184000, 1236000, 1402000], g = (k, un, x, y, yoy) => o.push(['geral', k, A, un, x, v(x, y), yoy]);
  g('investimento', 'BRL', inv[2], inv[1], 18.6); g('impressoes', 'n', im[2], im[1], 22.4); g('cliques', 'n', cl[2], cl[1], 27.9); g('cpc', 'BRL', Math.round(100 * inv[2] / cl[2]) / 100, inv[1] / cl[1], -7.2); g('sessoes', 'n', u[1], p[1], 16.8); g('reservas', 'n', RSV.v.rede[11 + M1], RSV.v.rede[10 + M1], null); g('reservas_site', 'n', u[4], p[4], null); g('custo_reserva', 'BRL', Math.round(100 * inv[2] / u[4]) / 100, inv[1] / p[4], null);
  ms.forEach((m, i) => { const gi = R(inv[i] * .62), mi = inv[i] - gi, vis = [2870, 3140, 3590][i], gc = [418, 462, 537][i], mc = [193, 208, 236][i], pl = [241, 268, 301][i], d2 = (a, b) => Math.round(100 * a / b) / 100; o.push(['google', 'investimento', m, 'BRL', gi], ['google', 'visitas', m, 'n', vis], ['google', 'custo_visita', m, 'BRL', d2(gi, vis)], ['google', 'conv_site', m, 'n', gc], ['google', 'custo_conv_site', m, 'BRL', d2(gi, gc)], ['meta', 'investimento', m, 'BRL', mi], ['meta', 'conv_plataforma', m, 'n', pl], ['meta', 'custo_conv_plataforma', m, 'BRL', d2(mi, pl)], ['meta', 'conv_site', m, 'n', mc], ['meta', 'custo_conv_site', m, 'BRL', d2(mi, mc)]) });
  return o;
})();

// ---------- clientes e campanhas ----------
// seg: [grupo, contatos, o que fazer]. camp: [nome, canal, dia, enviados, abertura em %, reservas, situação]
const CRM = { total: 86400, seg: [['Vieram uma vez', 31200, 'Convidar para a segunda visita'], ['Voltaram 2 ou 3 vezes', 22500, 'Criar o costume: mesmo dia, mesma loja'], ['Frequentes', 12700, 'Reconhecer e avisar antes das novidades'], ['Frequentes que sumiram', 6900, 'Perguntar o que houve e chamar de volta'], ['Mais de 1 ano sem vir', 13100, 'Uma última tentativa, depois parar']],
  camp: [['Convite para a segunda visita', 'E-mail', iso(MESH, 22), 1840, null, null, 'agendada'], ['Segunda visita, para quem não abriu', 'SMS', iso(MESH, 22), null, null, null, 'agendada'], ['Sentimos a sua falta', 'E-mail', iso(MESH, 18), 3210, null, null, 'aprovar'], ['Aniversariantes de dezembro', 'WhatsApp', iso(MESH, 5), 1310, 71, 88, 'enviada'], ['Volte com um amigo', 'E-mail', iso(MESH, 1), 4120, 38, 96, 'enviada'], ['Almoço de sexta', 'SMS', iso(M1, 27), 2060, null, 41, 'enviada']] };

// ---------- pessoas, tarefas e uso ----------
const atras = (d, h, m = 0) => { const x = new Date(AGORA() - d * DIA); x.setHours(h, m, 0, 0); return Math.min(x.getTime(), AGORA() - 6e4) }, EU = `voce@${MARCA.dominio}`, OUTRA = `diretoria@${MARCA.dominio}`;
const pessoas = [{ id: 'x1', n: 'Você', r: 'x', s: null, f: 'final 0142', on: true, in: true, pl: true }, { id: 'x2', n: 'Helena Duarte', r: 'x', s: null, f: 'final 7730', on: true, in: true, pl: true }, ...LOJAS.filter(l => l.gm).map((l, i) => ({ id: 'g' + i, n: l.gm, r: 'g', s: l.id, f: 'final ' + String(1000 + (semente(l.gm)() * 8999 | 0)), on: true, in: i !== 6, pl: i % 3 !== 1 })), { id: 'g9', n: 'Caio Mendonça', r: 'g', s: 'praia_canto', f: 'final 3365', on: false, in: true, pl: false }];
let prox = 40; const tarefa = (s, x, pr, st, g, d, k, ev = [], by = EU) => ({ id: prox++, s, x, p: volta(-pr), st, g, t: d, m: ev.at(-1)?.t || d, by, lt: null, te: false, ch: null, fa: false, o: k ? { k, fin: false, mot: '', mg: '', base: sinais(POR[s]).find(z => z[1] === k)?.[3] || '', per: MESN[M1 - 1] } : null, ev: [{ t: d, de: 'p', tp: 'pedido', x }, ...ev] });
const ga = (t, tp, x) => ({ t, de: 'g', tp, x });
const acoes = [
  tarefa('gonzaga', 'Vale separar quem monta o delivery no pico e acompanhar o tempo de preparo.', 2, 'aberta', 'ajuda', atras(1, 9, 40), 'Delivery', [ga(atras(1, 15, 12), 'vou'), ga(atras(0, 9, 5), 'ajuda', 'Falta uma pessoa para a bancada na sexta. Posso chamar um extra?')]),
  tarefa('boa_viagem', 'Vale conferir porções, perdas e contagem de estoque nesta semana.', 3, 'aberta', 'ajuste', atras(2, 10, 15), 'CMV', [ga(atras(1, 11, 30), 'ajuste', 'Prefiro contar o estoque na segunda, quando a câmara está mais vazia.')]),
  tarefa('bueno', 'Vale conversar com quem está nos primeiros 90 dias e ver quem precisa de apoio.', 4, 'aberta', 'vou', atras(2, 14), 'Retenção', [ga(atras(2, 16, 20), 'vou')]),
  tarefa('moinhos', 'Vale rever a escala de terça e quarta, sem mexer no salão cheio.', 5, 'aberta', 'vou', atras(3, 10), 'Mão de obra', [ga(atras(3, 10, 48), 'vou', 'Já redesenhei a de terça.')], OUTRA),
  tarefa('trindade', 'Mandar três orçamentos para o conserto do telhado da varanda.', 1, 'aberta', '', atras(1, 16, 30), 'Despesas'),
  tarefa('batel', 'Contar no encontro de abertura o que deu certo nas reservas de novembro.', -1, 'feita', 'vou', atras(6, 9), null, [ga(atras(5, 10), 'vou'), ga(atras(3, 11, 20), 'feito', 'Feito. O que mais ajudou foi confirmar os grupos na véspera.')]),
  tarefa('aldeota', 'Testar a passada de bebida 15 minutos depois do prato principal.', -2, 'feita', 'vou', atras(8, 10), null, [ga(atras(8, 10, 30), 'vou'), ga(atras(2, 22, 10), 'foto'), ga(atras(2, 22, 11), 'feito', 'A equipe gostou. Vou manter às sextas.')], OUTRA),
  tarefa('cambui', 'Deixar com cada garçom um cartão de alergênicos por prato.', -3, 'feita', 'vou', atras(9, 15), null, [ga(atras(9, 15, 30), 'vou'), ga(atras(4, 12), 'feito', 'Pronto, plastificado e no bolso de todo mundo.')])
];
const regras = [{ x: 'Sempre mostrar a data do dado antes de comparar.', s: null }, { x: 'Falar com o gerente em tom de sugestão, nunca de cobrança.', s: null }, { x: 'Em semana de feriado, comparar com o mesmo feriado do ano anterior.', s: null }, { x: 'Lembrar da reforma da varanda ao falar de clientes de novembro.', s: 'Trindade' }];
const usoR = semente('uso'), dias = Array.from({ length: 14 }, (_, i) => [volta(13 - i), 11 + R(usoR() * 14) + (i > 6 ? 5 : 0)]), usoL = Object.fromEntries(LOJAS.filter(l => l.gm).map(l => { const r = semente('us' + l.id), f = l.ret > 60 ? 3.2 : 2; return [l.id, Array.from({ length: 7 }, () => r() < .2 ? 0 : 1 + (r() * f | 0))] }));
const temas = [['Reservas', 96], ['Encontro de abertura', 81], ['Avaliações', 64], ['CMV e estoque', 52], ['Escala da equipe', 47], ['Delivery', 29]], t30 = soma(temas, x => x[1]);
const uso = { dias, lojas: usoL, temas, total30: t30, pessoas30: 10, canais: { tg: MARCA.canais.telegram ? { on: true, t30: MARCA.canais.whatsapp ? R(t30 * .4) : t30, d7: soma(dias.slice(7), x => x[1]), p30: 10 } : null, wa: MARCA.canais.whatsapp ? { on: true, t30: R(t30 * .6), d7: R(soma(dias.slice(7), x => x[1]) * .6), p30: 8 } : null } };
const fontes = [
  { id: 'res', n: 'Resultado', q: `${MESN[M1 - 1].replace(/^./, c => c.toUpperCase())} fechado`, u: 'receita, CMV, mão de obra, despesas e margem', f: 'uma planilha com uma aba por loja', ate: fimM, lim: 40 },
  { id: 'ope', n: 'Operação', q: 'Primeira quinzena', u: 'clientes, ticket, desperdício e auditoria', f: 'exportação do sistema de vendas', ate: domingo, lim: 5 },
  { id: 'rev', n: 'Avaliações', q: `Semana ${SEM[12]}`, u: 'nota e reclamações', f: 'uma planilha com uma linha por avaliação, sem nome de cliente', ate: domingo, lim: 9 },
  { id: 'rsv', n: 'Reservas', q: 'Todas as lojas', u: 'reservas atendidas e previsão', f: 'exportação do sistema de reservas, sem nome nem telefone de cliente', ate: iso(MESH, DIAH - 1), lim: 4 },
  { id: 'dlv', n: 'Delivery', q: 'Última semana incompleta', u: 'atrasos, cancelamentos e nota', f: 'exportação dos aplicativos de entrega', ate: iso(12, 9), lim: 5 },
  { id: 'ret', n: 'Retenção', q: `${MESN[M1 - 1].replace(/^./, c => c.toUpperCase())} fechado`, u: 'permanência e saídas da equipe', f: 'relatório do RH por mês', ate: fimM, lim: 40 }];
const arquivos = [{ n: 'reservas_dezembro.xlsx', ok: true, t: atras(0, 8, 12), kb: 418 }, { n: 'avaliacoes_semana_50.csv', ok: true, t: atras(2, 9, 3), kb: 263 }, { n: 'vendas_1a_quinzena.csv', ok: true, t: atras(2, 8, 55), kb: 3920 }, { n: 'resultado_novembro.xlsx', ok: true, t: atras(9, 17, 20), kb: 1240 }, { n: 'resultado_novembro_previa.xlsx', sub: true, t: atras(13, 18, 2), kb: 1190 }];
const registro = [{ e: EU, x: 'entrou no painel', t: atras(0, 10, 2) }, { e: EU, x: 'subiu reservas_dezembro.xlsx', t: atras(0, 8, 12) }, { e: OUTRA, x: 'mandou tarefa para Aldeota', t: atras(8, 10) }, { e: OUTRA, x: 'liberou Bianca Weiss como gerente de Trindade', t: atras(11, 14, 25) }];
const adiados = {};
let perguntas = 3;

// ---------- o que as telas pedem ----------
const recebe = () => Object.fromEntries(pessoas.filter(p => p.r === 'g' && p.on).map(p => [p.s, { h: AGORA(), te: false }]));
const TXT = {
  g: ['Clientes', 'Pessoas atendidas no salão e pedidos do delivery.', 'Do sistema de vendas.'], ns: ['Receita líquida', 'Tudo o que a loja vendeu, já sem os impostos sobre vendas.', 'Mesmas lojas é a soma das que têm base de comparação nos dois anos.'], gp: ['Lucro bruto', 'Receita líquida menos CMV.', 'Resultado do mês.'], mo: ['Mão de obra', 'Salários, encargos, benefícios, horas extras e treinamento da loja.', 'Acima do orçado é desfavorável.'], mkt: ['Marketing', 'Verba de marketing da loja sobre a receita líquida.', 'Acima do orçado é desfavorável.'], er: ['EBITDA da loja', 'O que sobra depois de CMV, mão de obra, despesas da loja e marketing, antes da administração central.', 'Resultado do mês.'],
  al: ['Precisa de atenção', 'Um alerta por loja, o de maior nota. Aparecem no máximo três; o resto fica em "Ver mais".', 'Os limites são ajustados com cada rede. Os alertas olham sempre o último dado de cada fonte.'], fx: ['Cancelamentos por dia e por hora', 'Número de pedidos cancelados.', 'O sistema traz dia e hora em separado, por isso são dois quadros.'], hc: ['Pessoas na equipe', 'Pessoas contratadas no mês e quantos clientes cada uma atende, em média.', 'Do RH e do sistema de vendas.'], fun: ['Funil do site', 'Sessões do site, página da loja, início de reserva e reserva concluída.', 'Só existe no nível da rede.'],
  dlv: ['Delivery', `Cobertura: ${Object.keys(DLV.v).length} lojas e ${DLV.w.length} semanas.`, 'A última semana está incompleta. Por isso a tela abre na semana anterior.'], mid: ['Indicadores de mídia', 'Investimento, alcance e reservas que vieram do digital.', 'As conversões da plataforma e as do site contam coisas diferentes e não se somam.'], mkp: ['Verba do mês', 'Referência é o plano. Revisado é a previsão mais nova.', 'É previsão, não é realizado.'], ret: ['Retenção em 12 meses', 'Parte da equipe que ficou nos últimos 12 meses.', 'A meta é definida pela rede.'], rev: ['Avaliações', 'Nota média e parte com 1 a 3 estrelas. Na rede, a nota é ponderada pelo número de avaliações.', 'Semana sem avaliação aparece como lacuna.'],
  rsv: ['Reservas', 'Reservas atendidas, do sistema de reservas.', `${MESN[MESH - 1].replace(/^./, c => c.toUpperCase())} de ${ANO} é previsão.`], voc: ['Perfil das avaliações', 'Janela recente: últimas 13 semanas.', 'Só contagem, sem nome de cliente.'], ope: ['Operação da quinzena', 'Do dia 1º até a data do último arquivo do sistema de vendas.', 'Mais nova que o resultado, que fecha por mês.'], crit: ['Status da loja', 'Média das três maiores notas de problema da loja, de 0 a 100. Crítica a partir de 75, atenção de 50 a 74.', 'Os cortes são ajustados com cada rede.']
};
const dadosPainel = () => ({
  marca: MARCA.nome, eu: EU, per: PER, pern: M1, perl: MESN[M1 - 1], meta_ret: META_RET, conta: CONTA, fontes, uso, regras, pessoas, acoes: [...acoes].sort((a, b) => b.t - a.t), arquivos, registro, recebe: recebe(), painel: [{ e: EU, u: atras(0, 10, 2) }, { e: OUTRA, u: atras(1, 18, 40) }, { e: `operacoes@${MARCA.dominio}`, u: atras(4, 9, 15) }],
  lojas: LOJAS.map(j => { const v = PM[j.id][M1 - 1], o = v[IL('CMV')], mo = v[IL('Mão de obra')]; return { id: j.id, n: j.n, c: j.c, p: [v[1][1], v[1][2], v[1][0], v[0][1], v[0][2], v[0][0]], b: OPE[j.id], dez: DEZ[j.id], ret: [100 * RET[j.id][0], RET[j.id][2], RET[j.id][3]], sig: sinais(j) } })
});
const visoes = () => ({ pl: { l: L, v: PL }, eb: EB, hc: HC, ret: RET, nc: NOVA, rsv: RSV, rev: { w: SEM, v: REV }, dlv: DLV, voc: PERFIL, funil: FUNIL, mkt: VERBA, midia: MIDIA, crm: CRM, acoes: ACOES, txt: TXT, adiados: { ...adiados }, ia: { on: true, dia: 30, usadas: perguntas } });
const copia = o => structuredClone(o), log = (x) => registro.unshift({ e: EU, x, t: AGORA() }), erro = m => { throw new Error(m) }, avisa = d => window.dispatchEvent(new CustomEvent('demo-resposta', { detail: d }));
// O gerente de mentira lê, assume e às vezes conta o que fez
const FALAS = ['Combinado, começo hoje.', 'Boa ideia. Vou levar para o encontro de abertura.', 'Vou fazer e te conto na sexta.', 'Fechado. Já falei com a equipe do salão.'];
let nf0 = 0; const responde = a => { if (!MARCA.gerentes) return; const x = nf0++ % 2 ? '' : FALAS[(nf0 >> 1) % FALAS.length]; setTimeout(() => { if (a.st !== 'aberta' || !acoes.includes(a)) return; a.g = 'vou'; a.m = AGORA(); a.ch = null; a.ev.push(ga(a.m, 'vou', x)); avisa({ loja: POR[a.s].n, x: x || 'Vou fazer' }) }, 7000 + 2500 * (nf0 % 3)) };
const RPC = {
  painel_dados: () => dadosPainel(), painel_visoes: () => visoes(), painel_ativo: () => true, painel_extra: () => [],
  painel_alerta: ({ chave, dias: d }) => { if (d) adiados[chave] = volta(-d); else delete adiados[chave]; return true },
  painel_tarefa_nova: ({ lojas, texto, prazo, origem }) => {
    if (!texto || texto.length > 280) erro('texto_invalido'); if (!prazo || prazo < volta(0)) erro('prazo_invalido'); if (!lojas?.length) erro('loja_invalida'); const rc = recebe(); if (lojas.some(l => !rc[l])) erro('sem_gerente');
    const lt = 'l' + prox, ids = lojas.map(s => { const a = tarefa(s, texto, 0, 'aberta', '', AGORA(), null); a.p = prazo; a.o = origem || null; a.lt = lt; a.ch = AGORA(); acoes.unshift(a); responde(a); return a.id }); log(`mandou tarefa para ${lojas.length > 1 ? lojas.length + ' lojas' : POR[lojas[0]].n}`); return { ids, chega: null, teste: false };
  },
  painel_tarefa_desfaz: ({ ids }) => { for (const i of ids) { const k = acoes.findIndex(a => a.id === i); if (k < 0 || !acoes[k].ch) erro('ja_enviada'); acoes.splice(k, 1) } return true },
  painel_tarefa_muda: ({ id, acao, valor }) => {
    const a = acoes.find(x => x.id === id) || erro('loja_invalida'), ev = (tp, x) => { a.m = AGORA(); a.ev.push({ t: a.m, de: 'p', tp, x }) };
    if (acao === 'lembrar') { const u = a.ev.findLast(e => e.tp === 'lembrete'); if (u && AGORA() - u.t < 4 * 36e5) erro('lembrado_agora'); ev('lembrete'); responde(a) }
    else if (acao === 'responder') { ev('resposta', valor); a.g = 'vou'; responde(a) } else if (acao === 'prazo') { a.p = valor; const [, m, d] = valor.split('-'); ev('prazo', `${d}/${m}`) }
    else if (acao === 'feita') { a.st = 'feita'; ev('fim') } else if (acao === 'cancelada') { a.st = 'cancelada'; ev('cancelada') } else if (acao === 'aberta') { a.st = 'aberta'; a.g = ''; ev('reaberta'); responde(a) } else if (acao === 'reenviar') { a.fa = false; responde(a) }
    return true;
  },
  painel_pessoa_muda: ({ id, campo, valor }) => { const p = pessoas.find(x => x.id === id); if (campo === 'on' && !valor && p.r === 'x' && pessoas.filter(x => x.r === 'x' && x.on).length < 2) erro('ultima_gestao'); p[campo] = valor; log(campo === 'on' ? `${valor ? 'reativou' : 'suspendeu'} ${p.n}` : `mudou o acesso ao financeiro de ${p.n}`); return true },
  painel_pessoa_nova: ({ nome, fone, nivel, loja, financeiro }) => { const f = String(fone || '').replace(/\D/g, ''); if (!nome?.trim()) erro('nome_invalido'); if (!/^\d{2}9\d{8}$/.test(f)) erro('fone_invalido'); if (nivel === 'g' && !loja) erro('loja_invalida'); pessoas.push({ id: 'n' + pessoas.length, n: nome.trim(), r: nivel, s: loja, f: 'final ' + f.slice(-4), on: true, in: false, pl: !!financeiro }); log(`liberou ${nome.trim()}`); return true },
  painel_envio: ({ nome, kb }) => { arquivos.unshift({ n: nome, ok: false, t: AGORA(), kb }); log(`subiu ${nome}`); return true }
};
async function rpc(fn, args) { await new Promise(r => setTimeout(r, fn === 'painel_dados' ? 380 : 90)); return copia(RPC[fn](args || {})) }

// ---------- a página do gerente ----------
function loja(id) {
  const j = POR[id] || LOJAS[0], per = PM[j.id][M1 - 1], ano = mais(PM[j.id]), dre = v => L.map((l, i) => [l, v[i]]).filter(([l]) => l[0] !== 'Clientes' && l[3] < 2 && !['Administração central', 'EBITDA da rede'].includes(l[0])).map(([l, x]) => [l[0], l[2], l[3], ...x]);
  const [bom, ruim, hs] = VOZ[TEMA[j.id]], o = OPE[j.id], dl = DLV.v[j.id], EQ = { Receita: 'Receita', CMV: 'Custo da mercadoria', 'Mão de obra': 'Custo de equipe' }, y = MESMAS.map(i => PM[i][M1 - 1]), tot = k => soma(y, v => v[1][k]), q4 = MESMAS.map(i => REV[i].slice(9)).flat();
  const conta = (t, f) => { const c = {}; for (const [s, , k, n, , v] of DLV.fx) if (s === j.id && k === t) c[n] = (c[n] || 0) + v; return Object.entries(c).sort((a, b) => b[1] - a[1]) };
  return copia({ marca: MARCA.nome, loja: j.n, cidade: j.c, pl: true, per: PER, perl: MESN[M1 - 1], per_ate: fimM, ano: ANO, clientes: per[0], dre: { per: dre(per), ytd: dre(ano) }, mg: { p: EB[j.id].p.map((x, i) => [MES[i], Math.round(1000 * x) / 10]) },
    ope: { de: iso(MESH, 1), ate: domingo, w: SEM[12], m: { clientes: [o.clientes[2], o.clientes[0], o.clientes[1]], ticket: [o.ticket[2], o.ticket[0], o.ticket[1]], almoco: [o.faixas[0][1], o.faixas[0][0]], jantar: [o.faixas[1][1], o.faixas[1][0]], tarde: [o.faixas[2][1], o.faixas[2][0]], grupos: [o.faixas[3][1], o.faixas[3][0]], desperdicio: [null, ...o.desperdicio], bebida: [null, ...o.bebida], preparo: [null, ...o.preparo], nota: [null, ...o.nota], auditoria: [null, ...o.auditoria] } },
    sig: sinais(j).map(s => [s[1] === 'Experiência' ? s[1] : EQ[s[1]] || s[1], s[3].replace(/orçado/g, 'orçamento'), s[4].replace(/orçado/g, 'orçamento'), s[5].replace(/^(\p{Lu})(\p{Ll}*)/u, (m, a, b) => a + b), s[6]]),
    res: { m: RSV.m.map((m, i) => [m, RSV.v[j.id][i]]).filter(x => x[1] !== null), dez: [DEZ[j.id][2], DEZ[j.id][0], iso(MESH, DIAH - 1)] }, rev: REV[j.id].map((x, i) => [SEM[i], ...x]), voz: { bom, ruim, faz: hs.map((h, i) => [['Próximos 30 dias', 'De 1 a 3 meses', 'Mais adiante'][i], h[1]]) },
    dlv: dl ? dl.slice(0, 4).map((x, i) => [...DLV.w[i], x[0], x[1], 100 * x[2], x[3], 100 * x[4], x[5] ? R(x[0] * .14) : 0, x[5]]) : [], dlx: { lojas: Object.keys(DLV.v).length, total: LOJAS.length, dia: conta('d'), hora: conta('h'), mot: [...new Set(DLV.mot.filter(x => x[0] === j.id).map(x => x[2]))].sort() },
    hc: HC[j.id].slice(0, 3), ret: [100 * RET[j.id][0], RET[j.id][2], RET[j.id][3], META_RET], tarefas: acoes.filter(a => a.s === j.id && a.st === 'aberta').map(a => ({ x: a.x, quando: `Prazo sugerido: ${dm(a.p)}` })),
    ref: { ns: 100 * (tot(1) / tot(2) - 1), cli: 100 * (soma(y, v => v[0][1]) / soma(y, v => v[0][2]) - 1), nota: soma(q4, x => x[0] * x[1]) / soma(q4, x => x[1]), ret: 100 * soma(MESMAS, i => RET[i][0]) / MESMAS.length, mg: EB.mesmas.p.map((x, i) => [MES[i], Math.round(1000 * x) / 10]) }, gerente: j.gm || 'Gerente' });
}
return { rpc, loja, lojas: LOJAS.map(l => ({ id: l.id, n: l.n, c: l.c, gm: l.gm })), contou: () => { perguntas++ }, bruto: () => ({ painel: dadosPainel(), visoes: visoes() }) };
})();
