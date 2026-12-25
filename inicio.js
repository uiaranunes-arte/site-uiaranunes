{
  const d = OBRAS.filter(o => !vendida(o) && o.img);
  const f = OBRAS.find(o => o.id === DESTAQUE) || d[0];
  document.getElementById('destaque').innerHTML = `<a class="art" href="obra.html#${esc(f.id)}"><img src="${RAIZ}img/${esc(f.img)}" alt="${esc(f.alt)}"></a>
    <div class="cap"><span><b>${esc(f.nome)}</b> · ${t('Série', 'Series:')} ${esc(SERIES[f.serie].nome)}</span><span>${vendida(f) ? `<a href="obras.html">${t('Ver obras disponíveis', 'View available works')}</a>` : brl(f.preco) + t(' · disponível', ' · available')}</span></div>`;
  document.getElementById('series').innerHTML = Object.entries(SERIES).map(([id, s]) => cardSerie(id, s)).join('');
  document.getElementById('disp').innerHTML = d.map(cardObra).join('');
}
