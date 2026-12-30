// Tudo o que muda de um cliente para outro fica aqui. Trocar o nome neste arquivo troca em todas as telas.
window.MARCA = Object.freeze({
  nome: 'RGE',                        // nome do produto, curto, usado nas frases
  nomeLongo: 'Restaurant Growth Engine', // nome por extenso, ao lado do curto onde há espaço
  rede: 'Casa Tamarilo',              // rede fictícia que aparece na demonstração
  suporte: 'o suporte',               // quem cuida do acesso, em frases como "fale com o suporte"
  dominio: 'casatamarilo.example',    // só para os e-mails de exemplo; .example nunca é um endereço de verdade
  hoje: [2026, 12, 16, 10, 20],       // a demonstração vive sempre neste dia: ano, mês, dia, hora, minuto
  canais: { telegram: false, whatsapp: true }, // canais ligados na simulação
  gerentes: true,                     // simula a resposta dos gerentes às tarefas
  leads: ['fcenerlmqkboyfwgcrip', '44b9f0ba19682e27ea8326387e29c6d3'], // para onde vai cada contato (leads.js): a base própria, e o código do FormSubmit de quem recebe por e-mail; nunca um e-mail. Vazio: desligado, e as telas avisam que nada foi enviado
  // Vídeos da primeira página, no fim dela, só com clique. Vazio: não aparece. Sem inglês, usa o português.
  // gerente: em destaque; pt e capa deitados, ptv e capav em pé, para celular. tela: a conversa em pé, na moldura de celular, logo abaixo.
  video: { gerente: { pt: 'video/gerente.mp4', ptv: 'video/gerente-celular.mp4', en: '', env: '', capa: 'video/gerente.webp', capav: 'video/gerente-celular.webp' }, tela: { pt: 'video/tela.mp4', en: '', capa: 'video/tela.webp' } },
  voz: { pt: ['1', '2', 'agente', '3', '4', 'gestao', 'acesso', 'margem', 'marketing', '5', '6', '7', '9'], en: ['1', '2', 'agente', '3', '4', 'gestao', 'acesso', 'margem', 'marketing', '5', '6', '7', '9'] }             // cenas já gravadas, pelo nome (v em textos.js). As que faltam usam a voz do aparelho
});
// O relógio da demonstração: começa no dia acima e anda junto com o relógio de verdade
window.AGORA = (() => { const [a, m, d, h, n] = MARCA.hoje, base = new Date(a, m - 1, d, h, n).getTime(), t0 = Date.now(); return () => base + Date.now() - t0 })();
// Escreve o nome nas partes fixas das páginas
document.addEventListener('DOMContentLoaded', () => {
  document.title = document.documentElement.hasAttribute('data-inicio') ? `${MARCA.nome}, ${MARCA.nomeLongo}` : `${document.title} | ${MARCA.nome}`;
  document.querySelectorAll('[data-nome]').forEach(e => { e.textContent = MARCA.nome });
  document.querySelectorAll('[data-nome-longo]').forEach(e => { e.textContent = MARCA.nomeLongo });
  document.querySelectorAll('[data-rede]').forEach(e => { e.textContent = MARCA.rede });
  document.querySelectorAll('[data-email]').forEach(e => { e.value = 'voce@' + MARCA.dominio });
});
