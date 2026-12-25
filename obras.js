{
  const st = {serie: 'todas', disp: false, ordem: 'serie'};
  const chips = [['todas', t('Todas', 'All')], ...Object.entries(SERIES).map(([k, s]) => [k, s.nome])];
  const elC = document.getElementById('chips');
  const draw = () => {
    elC.hidden = chips.length < 3;
    elC.innerHTML = chips.map(([k, n]) => `<button type="button" data-k="${k}" aria-pressed="${st.serie === k}">${esc(n)}</button>`).join('');
    let l = OBRAS.filter(o => (st.serie === 'todas' || o.serie === st.serie) && (!st.disp || !vendida(o)));
    if (st.ordem === 'nome') l.sort((a, b) => a.nome.localeCompare(b.nome, t('pt', 'en')));
    else if (st.ordem === 'disp') l.sort((a, b) => vendida(a) - vendida(b) || a.n - b.n);
    else l.sort((a, b) => a.n - b.n);
    document.getElementById('total').textContent = l.length + (l.length === 1 ? t(' obra', ' work') : t(' obras', ' works'));
    document.getElementById('grid').innerHTML = l.length ? l.map(cardObra).join('') : `<p class="empty">${t('Nenhuma obra com esses filtros.', 'No works match these filters.')}</p>`;
  };
  elC.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { st.serie = b.dataset.k; draw(); } });
  document.getElementById('disp').addEventListener('change', e => { st.disp = e.target.checked; draw(); });
  document.getElementById('ordem').addEventListener('change', e => { st.ordem = e.target.value; draw(); });
  draw();
}
