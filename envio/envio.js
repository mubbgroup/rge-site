// Página de envio, versão de demonstração: nenhum arquivo é lido nem sai do aparelho.
(() => {
'use strict';
const $ = i => document.getElementById(i), TIPOS = ['csv', 'xlsx', 'xls', 'pdf', 'zip', 'json', 'parquet'], MAX = 50 * 1024 * 1024;
const tam = b => b > 1048575 ? (b / 1048576).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' MB' : Math.max(1, Math.round(b / 1024)).toLocaleString('pt-BR') + ' KB', dia = t => new Date(t).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
const item = (n, t, c = '') => { const l = document.createElement('li'), a = document.createElement('span'), b = document.createElement('span'); l.className = c; a.textContent = n; b.className = 'st'; b.textContent = t; l.append(a, b); return l };
let lista = [];
const pinta = () => $('files').replaceChildren(...lista.map(a => item(a.n, `${dia(a.t)}, ${tam(a.kb * 1024)}`)));
async function manda(l) {
  for (const f of l) {
    const li = item(f.name, 'enviando…'), st = li.lastChild; $('queue').prepend(li); const e = (f.name.split('.').pop() || '').toLowerCase(), erro = !TIPOS.includes(e) ? 'tipo não aceito' : !f.size ? 'arquivo vazio' : f.size > MAX ? 'passa de 50 MB' : '';
    await new Promise(r => setTimeout(r, erro ? 150 : 1100)); if (erro) { li.className = 'err'; st.textContent = erro; continue }
    li.className = 'ok'; st.textContent = 'recebido nesta demonstração'; lista.unshift({ n: f.name, t: AGORA(), kb: f.size / 1024 }); pinta();
  }
}
DEMO.rpc('painel_dados').then(d => { lista = d.arquivos; pinta() });
$('drop').onclick = () => $('file').click(); $('drop').onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $('file').click() } };
$('file').onchange = e => { manda([...e.target.files]); e.target.value = '' }; $('exemplo').onclick = () => manda([{ name: 'reservas_semana_51.xlsx', size: 187 * 1024 }]);
for (const t of ['dragenter', 'dragover', 'dragleave', 'drop']) document.addEventListener(t, e => { e.preventDefault(); $('drop').classList.toggle('over', (t === 'dragenter' || t === 'dragover') && $('drop').contains(e.target)); if (t === 'drop') manda([...e.dataTransfer.files]) });
})();
