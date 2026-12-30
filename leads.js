// O único lugar por onde sai um contato: a entrada da demonstração (acesso.js) e o pedido de conversa (inicio.js) chamam daqui.
// O destino é um código em MARCA.leads (marca.js). Nunca pôr um e-mail ali: o código da página pode ser lido por qualquer um.
// Lista vazia: desligado, nada sai do aparelho, e as telas avisam que é uma prévia.
(() => {
  const feito = new Set(); // quem já recebeu este contato não recebe de novo quando a pessoa tenta outra vez
  // Três destinos, pelo formato do código: 20 letras minúsculas, a base própria; AKfyc…, o script da planilha no Google; qualquer outro, o FormSubmit.
  const um = async (codigo, d, corpo) => {
    const base = /^[a-z]{20}$/.test(codigo), g = codigo.startsWith('AKfyc'), nosso = base || g;
    const url = base ? `https://${codigo}.supabase.co/functions/v1/rge-lead` : g ? `https://script.google.com/macros/s/${codigo}/exec` : 'https://formsubmit.co/ajax/' + codigo;
    const r = await fetch(url, { method: 'POST', credentials: 'omit', headers: g ? { 'Content-Type': 'text/plain;charset=utf-8' } : { 'Content-Type': 'application/json', Accept: 'application/json' }, body: nosso ? JSON.stringify(d) : corpo, signal: AbortSignal.timeout?.(base ? 15000 : 30000) });
    const x = await r.json(); if (!r.ok || (nosso ? x.ok !== true : String(x.success) !== 'true')) throw new Error('não enviou'); // só vale quando o destino diz que recebeu
  };
  window.LEADS = {
    get ligado() { return MARCA.leads.length > 0 },
    // Dá certo quando pelo menos uma pessoa recebeu. Se ninguém recebeu, é erro, e a tela mostra o erro.
    async manda(d) {
      if (!this.ligado) throw new Error('sem destino');
      const veio = { painel: 'Painel de gestão', loja: 'Painel da loja', conversa: 'Conversa', envio: 'Envio de arquivos' }[d.pagina];
      const corpo = JSON.stringify({ Nome: d.nome, Telefone: d.telefone, email: d.email, Pedido: d.origem === 'conversa' ? 'Quer uma conversa' : 'Entrou na demonstração', ...(veio ? { Tela: veio } : {}), Idioma: d.idioma === 'en' ? 'Inglês' : 'Português',
        _subject: (d.origem === 'conversa' ? 'RGE: pedido de conversa de ' : 'RGE: novo contato na demonstração, ') + d.nome, _template: 'table', _honey: d.site || '' });
      // Entra assim que o primeiro disser que recebeu; os outros continuam por trás. Todos falharam: erro.
      await Promise.any(MARCA.leads.map(async c => { if (feito.has(c + corpo)) return; await um(c, d, corpo); feito.add(c + corpo) }));
    },
    // O que falta conferir, na ordem dos campos: nome, telefone, email. Vazio quando está tudo certo.
    falta: (d, minimo = 10) => !d.nome ? 'nome' : d.telefone.replace(/\D/g, '').length < minimo ? 'telefone' : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email) ? 'email' : ''
  };
})();
