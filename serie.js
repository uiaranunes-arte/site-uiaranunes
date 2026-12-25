{
  let disp = false;
  const draw = () => {
    const id = location.hash.slice(1) || Object.keys(SERIES)[0], s = SERIES[id];
    if (!s) { document.getElementById('serie').innerHTML = `<p class="empty">${t('Série não encontrada.', 'Series not found.')} <a href="series.html">${t('Ver todas as séries', 'View all series')}</a>.</p>`; return; }
    document.title = t('Série ', 'Series: ') + s.nome + ' · Uiara Nunes';
    const todas = OBRAS.filter(o => o.serie === id).sort((a, b) => a.n - b.n);
    const d = todas.filter(o => !vendida(o)).length;
    document.getElementById('serie').innerHTML = `<div class="shead">
      <div><p class="label">${t('Série', 'Series')}</p><h1>${esc(s.nome)}</h1><p>${esc(s.texto)}</p></div>
      <div><p class="label" style="margin:0">${t(`${todas.length} de ${s.total} aves pintadas`, `${todas.length} of ${s.total} birds painted`)} · ${d} ${t(d === 1 ? 'disponível' : 'disponíveis', 'available')}</p>
        <div class="bar"><i style="width:${Math.round(todas.length / s.total * 100)}%"></i></div></div></div>`;
    const l = todas.filter(o => !disp || !vendida(o));
    document.getElementById('total').textContent = l.length + (l.length === 1 ? t(' obra', ' work') : t(' obras', ' works'));
    document.getElementById('grid').innerHTML = l.length ? l.map(cardObra).join('') : `<p class="empty">${t('Nenhuma obra disponível nesta série no momento.', 'No works available in this series at the moment.')}</p>`;
  };
  document.getElementById('disp').addEventListener('change', e => { disp = e.target.checked; draw(); });
  addEventListener('hashchange', draw);
  draw();
}
