// Filtro "Somente disponíveis" da página de uma série
{
  const cartoes = [...document.querySelectorAll('#grid .card')], grid = document.getElementById('grid');
  const vazio = document.createElement('p');
  vazio.className = 'empty';
  vazio.textContent = t('Nenhuma obra disponível nesta série no momento.', 'No works available in this series at the moment.');
  const filtra = so => {
    const l = cartoes.filter(c => !so || !c.classList.contains('sold'));
    grid.replaceChildren(...(l.length ? l : [vazio]));
    document.getElementById('total').textContent = l.length + (l.length === 1 ? t(' obra', ' work') : t(' obras', ' works'));
  };
  const disp = document.getElementById('disp');
  disp.addEventListener('change', () => filtra(disp.checked));
  if (disp.checked) filtra(true); // o navegador pode manter a caixa marcada ao voltar
}
