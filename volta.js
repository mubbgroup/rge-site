// "Voltar ao início" no idioma em que a pessoa estava. A primeira página abre no mesmo idioma.
document.addEventListener('DOMContentLoaded', () => {
  let en = false; try { const q = new URLSearchParams(location.search).get('lang'); en = (q || localStorage.getItem('demo-idioma')) === 'en' } catch { }
  if (en) document.querySelectorAll('.volta0').forEach(a => { a.href = '../index.html?lang=en'; a.lang = 'en'; a.querySelector('span').textContent = 'Back to the start' });
});
