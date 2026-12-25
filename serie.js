// Endereço antigo (serie.html#passaros): leva à página própria da série
{
  const s = SERIES[location.hash.slice(1) || Object.keys(SERIES)[0]];
  location.replace(s ? pagina(s) : 'series.html');
}
