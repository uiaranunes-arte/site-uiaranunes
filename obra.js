// Endereço antigo (obra.html#joao-de-barro): leva à página própria da obra
{
  const o = OBRAS.find(x => x.id === location.hash.slice(1));
  location.replace(o ? pagina(o) : 'obras.html');
}
