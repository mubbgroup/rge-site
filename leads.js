// O único lugar por onde sai um contato: a entrada da demonstração (acesso.js) e o pedido de conversa (inicio.js) chamam daqui.
// Cada pessoa que recebe tem um código em MARCA.leads (marca.js), que o FormSubmit manda para ela depois de confirmar o e-mail. Nunca pôr um e-mail ali: o código da página pode ser lido por qualquer um.
// Lista vazia: desligado, nada sai do aparelho, e as telas avisam que é uma prévia.
(() => {
  const VAI = 'https://formsubmit.co/ajax/', feito = new Set(); // quem já recebeu este contato não recebe de novo quando a pessoa tenta outra vez
  const um = async (codigo, corpo) => {
    const r = await fetch(VAI + codigo, { method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: corpo, signal: AbortSignal.timeout?.(20000) });
    const x = await r.json(); if (!r.ok || String(x.success) !== 'true') throw new Error('não enviou'); // o serviço responde "false" enquanto o e-mail não foi confirmado
  };
  window.LEADS = {
    get ligado() { return MARCA.leads.length > 0 },
    // Dá certo quando pelo menos uma pessoa recebeu. Se ninguém recebeu, é erro, e a tela mostra o erro.
    async manda(d) {
      if (!this.ligado) throw new Error('sem destino');
      const veio = { painel: 'Painel de gestão', loja: 'Painel da loja', conversa: 'Conversa', envio: 'Envio de arquivos' }[d.pagina];
      const corpo = JSON.stringify({ Nome: d.nome, Telefone: d.telefone, email: d.email, Pedido: d.origem === 'conversa' ? 'Quer uma conversa' : 'Entrou na demonstração', ...(veio ? { Tela: veio } : {}), Idioma: d.idioma === 'en' ? 'Inglês' : 'Português',
        _subject: (d.origem === 'conversa' ? 'RGE: pedido de conversa de ' : 'RGE: novo contato na demonstração, ') + d.nome, _template: 'table', _honey: d.site || '' });
      const r = await Promise.allSettled(MARCA.leads.map(async c => { if (feito.has(c + corpo)) return; await um(c, corpo); feito.add(c + corpo) }));
      if (!r.some(x => x.status === 'fulfilled')) throw new Error('ninguém recebeu');
    },
    // O que falta conferir, na ordem dos campos: nome, telefone, email. Vazio quando está tudo certo.
    falta: (d, minimo = 10) => !d.nome ? 'nome' : d.telefone.replace(/\D/g, '').length < minimo ? 'telefone' : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email) ? 'email' : ''
  };
})();
