// A entrada da demonstração: nome, telefone e e-mail antes do painel, da loja, da conversa e do envio de arquivos.
// Com um destino em marca.js, envia por leads.js. Sem ele, é só uma prévia, e a tela avisa. monta-pacote.py tira esta entrada quando não há para onde enviar.
// Não é uma trava de segurança: o que está atrás dela são dados inventados.
(() => {
  const K = 'demo-acesso', R = document.documentElement;
  const tem = () => { try { return localStorage.getItem(K) === '1' || sessionStorage.getItem(K) === '1' } catch { return false } };
  const guarda = sempre => { try { (sempre ? localStorage : sessionStorage).setItem(K, '1') } catch { } };
  let en = false; try { const q = new URLSearchParams(location.search).get('lang'); en = (q || localStorage.getItem('demo-idioma')) === 'en' } catch { }
  const pagina = (location.pathname.match(/(painel|loja|conversa|envio)\/(?:index\.html)?$/) || [])[1] || 'painel', passa = () => document.getElementById('direto')?.click(); // no painel, quem já se apresentou não repete a entrada de exemplo
  if (tem()) return document.addEventListener('DOMContentLoaded', passa);
  R.classList.add('acs-on');
  const T = en ? {
    volta: 'Back to the tour', h: 'One step, and it’s yours to explore', p: { painel: 'Leave your contact to open the dashboard of a made-up group with ten stores.', loja: 'Leave your contact to open the store view, made for managers.', conversa: 'Leave your contact to try the chat and ask whatever you like.', envio: 'Leave your contact to see how the data comes in.' }[pagina],
    n: 'Your name', t: 'Phone, with country code', e: 'Email', b: 'Open the demo', bb: 'Sending', lg: 'We only use your details to talk to you about RGE.', previa: 'Preview: nothing you type here is sent or saved.',
    fn: 'Enter your name.', ft: 'Check the phone number, with the country code.', fe: 'Check the email address.', erro: 'I couldn’t send your details. What you typed is still here, so you can try again.', sem: 'Open without sending'
  } : {
    volta: 'Voltar à apresentação', h: 'Só um passo para explorar', p: { painel: 'Deixe seu contato para abrir o painel de uma rede inventada, com dez lojas.', loja: 'Deixe seu contato para abrir o painel da loja, feito para o gerente.', conversa: 'Deixe seu contato para testar a conversa e perguntar o que quiser.', envio: 'Deixe seu contato para ver como os dados entram.' }[pagina],
    n: 'Seu nome', t: 'Telefone, com DDD', e: 'E-mail', b: 'Entrar na demonstração', bb: 'Enviando', lg: 'Usamos seus dados só para falar com você sobre o RGE.', previa: 'Prévia: nada do que você digitar aqui é enviado nem guardado.',
    fn: 'Preencha o seu nome.', ft: 'Confira o telefone, com o DDD.', fe: 'Confira o e-mail.', erro: 'Não consegui enviar os seus dados. O que você digitou continua aqui, para tentar de novo.', sem: 'Entrar sem enviar'
  };
  document.addEventListener('DOMContentLoaded', () => {
    const resto = [...document.body.children].filter(x => x.tagName !== 'SCRIPT' && !x.inert); resto.forEach(x => { x.inert = true });
    const S = document.createElement('section'); S.className = 'acs'; S.setAttribute('aria-labelledby', 'acs-h');
    S.innerHTML = `<div class="acs-c"><header><a class="acs-m" href="../index.html" translate="no"><i class="sbl" aria-hidden="true"></i><b></b></a><a class="acs-l" href="../index.html"></a></header>
<div class="acs-x"><h1 id="acs-h"></h1><p class="acs-p"></p>
<form novalidate><p hidden><label>Site <input name="site" tabindex="-1" autocomplete="off"></label></p>
<label><span></span><input name="nome" autocomplete="name" maxlength="80"></label><label><span></span><input name="telefone" type="tel" inputmode="tel" autocomplete="tel" maxlength="24"></label><label><span></span><input name="email" type="email" inputmode="email" autocomplete="email" maxlength="120"></label>
<p class="acs-e" role="alert"></p><button class="acs-b"></button><button type="button" class="acs-s" hidden></button>
<p class="acs-g"></p><p class="acs-v" hidden></p></form></div></div>
<div class="acs-i" aria-hidden="true"><img class="so-claro" src="../painel-claro.webp" alt=""><img class="so-escuro" src="../painel-escuro.webp" alt=""></div>`;
    const q = s => S.querySelector(s), F = q('form'), L = [...F.querySelectorAll('label > span')], V = k => F.elements[k].value.trim(), liga = LEADS.ligado;
    S.lang = en ? 'en' : 'pt-BR'; q('.acs-m b').textContent = MARCA.nome; q('.acs-l').textContent = T.volta; q('h1').textContent = T.h; q('.acs-p').textContent = T.p; [T.n, T.t, T.e].forEach((x, i) => { L[i].textContent = x });
    q('.acs-b').textContent = T.b; q('.acs-s').textContent = T.sem; q('.acs-g').textContent = T.lg; q('.acs-v').textContent = T.previa; q('.acs-v').hidden = !!liga;
    document.body.prepend(S); if (matchMedia('(pointer:fine)').matches) F.elements.nome.focus();
    const abre = sempre => { guarda(sempre); resto.forEach(x => { x.inert = false }); R.classList.remove('acs-on'); S.remove(); passa() };
    const erra = (x, k) => { q('.acs-e').textContent = x; for (const c of ['nome', 'telefone', 'email']) F.elements[c].toggleAttribute('aria-invalid', c === k); if (k) F.elements[k].focus() };
    F.addEventListener('input', () => erra('')); q('.acs-s').onclick = () => abre(false); let manda = false;
    F.addEventListener('submit', async e => {
      e.preventDefault(); if (manda) return;
      const d = { origem: 'entrada', pagina, idioma: en ? 'en' : 'pt' }; for (const k of ['nome', 'telefone', 'email', 'site']) d[k] = V(k);
      const x = LEADS.falta(d, en ? 8 : 10); if (x) return erra({ nome: T.fn, telefone: T.ft, email: T.fe }[x], x);
      erra(''); if (!liga) return abre(false);
      const b = q('.acs-b');
      manda = true; b.disabled = true; b.textContent = T.bb;
      try { await LEADS.manda(d); abre(true) }
      catch { manda = false; b.disabled = false; b.textContent = T.b; q('.acs-e').textContent = T.erro; q('.acs-s').hidden = false }
    });
  });
})();
