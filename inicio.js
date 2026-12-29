{
  const d = OBRAS.filter(o => !vendida(o) && o.img);
  const f = OBRAS.find(o => o.id === DESTAQUE) || d[0];
  document.getElementById('destaque').innerHTML = `<a class="art" href="${esc(pagina(f))}"><img src="${RAIZ}img/${esc(f.img)}" alt="${esc(f.alt)}"></a>
    <div class="cap"><span><b>${esc(f.nome)}</b> · ${t('Série', 'Series:')} ${esc(SERIES[f.serie].nome)}</span><span>${vendida(f) ? `<a href="obras.html">${t('Ver obras disponíveis', 'View available works')}</a>` : brl(f.preco) + t(' · disponível', ' · available')}</span></div>`;
  document.getElementById('series').innerHTML = Object.entries(SERIES).map(([id, s]) => cardSerie(id, s)).join('');
  document.getElementById('disp').innerHTML = d.map(cardObra).join('');
}
// Textos recentes do blog em carrossel. Funciona com qualquer número de <article>.
{
  const cx = document.getElementById('textos'), itens = cx ? [...cx.querySelectorAll('article')] : [];
  if (itens.length > 1) {
    const TEMPO = 6000; // milissegundos em cada texto
    const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches; // quem desativa animações troca só pelos botões
    let i = 0, parado = calmo, sobre = false, movendo = false, relogio;
    const secao = cx.closest('section');
    const icone = () => parado ? '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2l10 6-10 6z"/></svg>' : '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2h4v12H3zM9 2h4v12H9z"/></svg>';
    cx.insertAdjacentHTML('afterend', `<div class="controles">
      <button type="button" class="seta" data-passo="-1" aria-label="${t('Texto anterior', 'Previous post')}">‹</button>
      <div class="pontos">${itens.map(a => `<button type="button" aria-label="${esc(a.querySelector('h3').textContent)}"></button>`).join('')}</div>
      <button type="button" class="seta" data-passo="1" aria-label="${t('Próximo texto', 'Next post')}">›</button>
      <button type="button" class="seta pausa"></button></div>`);
    const ctl = cx.nextElementSibling, pontos = [...ctl.querySelectorAll('.pontos button')], pausa = ctl.querySelector('.pausa');
    const marcar = () => pontos.forEach((p, k) => k === i ? p.setAttribute('aria-current', 'true') : p.removeAttribute('aria-current'));
    const agendar = () => { clearTimeout(relogio); if (!parado && !sobre) relogio = setTimeout(() => ir(i + 1, 1), TEMPO); };
    const botao = () => { pausa.innerHTML = icone(); pausa.setAttribute('aria-label', parado ? t('Girar os textos automaticamente', 'Rotate posts automatically') : t('Pausar o carrossel', 'Pause the carousel')); };
    const ir = (n, sentido) => {
      n = (n + itens.length) % itens.length;
      if (movendo || n === i) return agendar();
      const sai = itens[i], entra = itens[n], longe = x => ({transform: `translateX(${x * 100}%)`, opacity: 0}), aqui = {transform: 'none', opacity: 1};
      const modo = {duration: calmo ? 0 : 600, easing: 'ease-in-out'};
      movendo = true; i = n; entra.classList.add('on'); marcar();
      entra.animate([longe(sentido), aqui], modo);
      sai.animate([aqui, longe(-sentido)], modo).onfinish = () => { sai.classList.remove('on'); movendo = false; };
      agendar();
    };
    ctl.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b === pausa) { parado = !parado; botao(); agendar(); }
      else if (b.dataset.passo) ir(i + +b.dataset.passo, +b.dataset.passo);
      else { const n = pontos.indexOf(b); ir(n, n > i ? 1 : -1); }
    });
    // Espera enquanto a pessoa lê com o mouse em cima ou navega pelo teclado
    const espera = v => () => { sobre = v; agendar(); };
    cx.addEventListener('mouseenter', espera(true)); cx.addEventListener('mouseleave', espera(false));
    secao.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) espera(true)(); }); secao.addEventListener('focusout', espera(false));
    // No celular, deslizar o dedo troca o texto
    let x0 = 0, y0 = 0;
    cx.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, {passive: true});
    cx.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) ir(i + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    }, {passive: true});
    cx.classList.add('gira'); itens[0].classList.add('on'); marcar(); botao(); agendar();
  }
}
