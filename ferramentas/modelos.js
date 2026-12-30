// Modelos das páginas de obras e séries. Rodam em ferramentas/gerar.js, junto com os dados do início de site.js.
const SITE = 'https://uiaranunes.com.br/';
const minuscula = s => s.charAt(0).toLowerCase() + s.slice(1);

const tituloObra = o => t(`Aquarela de ${minuscula(o.nome)}`, `${o.nome} Watercolor`) + ' · Uiara Nunes';
const descricaoObra = o => t(
  `${o.alt.replace(/^Aquarela/, 'Aquarela original')}, por Uiara Nunes. Papel 100% algodão, 24 × 32 cm, com certificado. `,
  `${o.alt.replace(/^Watercolor/, 'Original watercolor')}, by Uiara Nunes. 100% cotton paper, 24 × 32 cm, with certificate. `)
  + (vendida(o) ? t(`Série ${SERIES[o.serie].nome}.`, `${SERIES[o.serie].nome} series.`)
    : t('Frete incluído para todo o Brasil.', 'Shipping included within Brazil.'));
const tituloSerie = s => t(`${s.nome} em aquarela`, `${s.nome} in Watercolor`) + ' · Uiara Nunes';
const descricaoSerie = s => t('Série de aquarelas originais de Uiara Nunes. ', 'Original watercolor series by Uiara Nunes. ') + s.resumo;

// Dados estruturados: dizem aos buscadores o que é a obra. O preço só entra enquanto ela está à venda.
const dadosObra = (o, url) => ({
  '@context': 'https://schema.org',
  '@type': vendida(o) ? 'VisualArtwork' : ['VisualArtwork', 'Product'],
  name: o.nome, description: descricaoObra(o), url, image: SITE + 'img/' + o.img,
  artform: t('Pintura', 'Painting'), artMedium: t('Aquarela', 'Watercolor'), artworkSurface: t('Papel 100% algodão, livre de ácido', '100% cotton, acid-free paper'),
  creator: {'@type': 'Person', name: 'Uiara Nunes', url: SITE},
  offers: vendida(o) ? undefined : {'@type': 'Offer', price: o.preco, priceCurrency: 'BRL', availability: 'https://schema.org/InStock', url}
});

const documento = ({titulo, descricao, url, outraUrl, outro, imagem, dados, page, corpo, scripts = ''}) => `<!DOCTYPE html>
<!-- Página gerada por ferramentas/gerar.js. Não edite aqui: mude site.js ou ferramentas/modelos.js e gere de novo. -->
<html lang="${t('pt-BR', 'en')}" data-base="${BASE}">
<head>
<meta charset="utf-8">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(descricao)}">
<meta name="robots" content="noai, noimageai">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="pt-BR" href="${t(url, outraUrl)}">
<link rel="alternate" hreflang="en" href="${t(outraUrl, url)}">
<link rel="alternate" hreflang="x-default" href="${t(url, outraUrl)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Uiara Nunes">
<meta property="og:locale" content="${t('pt_BR', 'en_US')}">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(descricao)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}img/${esc(imagem)}">
<link rel="icon" href="${RAIZ}img/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Karla:wght@400;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${RAIZ}style.css">${dados ? `
<script type="application/ld+json">${JSON.stringify(dados).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body data-page="${page}" data-outro="${outro}">
<header></header>
<main class="wrap">
${corpo}
</main>
<footer></footer>
<script src="${RAIZ}site.js"></script>${scripts}
</body>
</html>
`;

const corpoObra = o => {
  const s = SERIES[o.serie];
  const wa = waLink(t('Olá, Uiara. Gostaria de informações sobre a aquarela ', 'Hello, Uiara. I would like information about the watercolor ') + o.nome + '.');
  const compra = vendida(o)
    ? `<span class="tag">${t('Vendida', 'Sold')}</span><p class="note">${t('Esta obra foi vendida. Consulte as', 'This artwork has been sold. Please see the')} <a href="${BASE}obras.html">${t('obras disponíveis', 'available works')}</a>.</p>`
    : `<div class="price">${brl(o.preco)}</div>
       <div class="row">
         <a class="btn" href="${esc(o.cartao)}" target="_blank" rel="noopener">${t('Comprar', 'Buy')}</a>
         <a class="btn alt" href="${esc(wa)}" target="_blank" rel="noopener">${t('Informações pelo WhatsApp', 'Inquire via WhatsApp')}</a>
       </div>
       <p class="note">${t('Pagamento com cartão de crédito, processado com segurança pela Asaas. Frete incluído para todo o Brasil.', 'Price in Brazilian reais (BRL). Payment by credit card, securely processed by Asaas. Shipping included throughout Brazil.')}</p>${EN ? `<p class="note">For delivery to other countries, please contact me via ${waA('WhatsApp', 'Hello, Uiara. I would like to ask about shipping a watercolor to another country.')} before purchasing. International shipping is charged separately.</p>` : ''}`;
  const ilustrativa = t('Imagem ilustrativa. A obra é vendida sem moldura.', 'Illustrative image. The artwork is sold unframed.');
  const pintura = o.img && `<img src="${RAIZ}img/${esc(o.img)}" alt="${esc(o.alt)}" data-zoom="${esc(o.nome)} · ${t('clique para fechar', 'click to close')}" tabindex="0">`;
  const imagens = !o.img ? `<div class="pic"><p class="none">${t('Foto em breve', 'Photo coming soon')}</p></div>`
    : !o.mockup ? `<div class="pic">${pintura}<p class="hint">${t('Clique na imagem para ampliar', 'Click the image to enlarge')}</p></div>`
    : `<div class="pic gal" role="group" aria-label="${t('Imagens da obra', 'Images of the artwork')}">
      <div class="palco">
        <div class="trilho">
          <div data-legenda="${t('Clique na imagem para ampliar', 'Click the image to enlarge')}">${pintura}</div>
          <div data-legenda="${ilustrativa}"><img class="cena" src="${RAIZ}img/${esc(o.mockup)}" width="960" height="1200" alt="${t(`Aquarela ${esc(o.nome)} emoldurada sobre um aparador, ao lado de um livro com uma xícara`, `${esc(o.nome)} watercolor, framed, on a sideboard next to a book and a cup`)}" data-zoom="${ilustrativa}" tabindex="0"></div>
        </div>
        <button type="button" class="seta ant" aria-label="${t('Imagem anterior', 'Previous image')}">‹</button>
        <button type="button" class="seta prox" aria-label="${t('Próxima imagem', 'Next image')}">›</button>
      </div>
      <div class="pontos"><button type="button" aria-label="${t('Ver a aquarela', 'View the watercolor')}"></button><button type="button" aria-label="${t('Ver a obra em um ambiente', 'View the artwork in a room')}"></button></div>
      <p class="hint" aria-live="polite"></p>
    </div>`;
  const outras = OBRAS.filter(x => x.serie === o.serie && x.id !== o.id).sort((a, b) => a.n - b.n);
  return `  <a class="back" id="voltar" href="${BASE}obras.html">← ${t('Todas as obras', 'All works')}</a>
  <div id="obra"><div class="work">
    ${imagens}
    <div>
      <p class="label">${t(`Série ${esc(s.nome)} · número ${o.n}`, `Series: ${esc(s.nome)} · number ${o.n}`)}</p>
      <h1>${esc(o.nome)}</h1>${EN ? `<p class="original">Original title: <i lang="pt-BR">${esc(o.nomePt)}</i></p>` : ''}${o.texto ? `
      <p class="ave">${o.texto}</p>` : ''}
      <p>${t('Aquarela original feita com tintas profissionais sobre papel 100% algodão, livre de ácido (acid free). Mede 24 × 32 cm, sem moldura. É acompanhada de um certificado de autenticidade.', 'Original watercolor painted with professional-grade paints on 100% cotton, acid-free paper. It measures 24 × 32 cm (9.4 × 12.6 in), unframed. It comes with a certificate of authenticity.')}</p>
      ${compra}
      <div class="info">
        <details open><summary>${t('Envio', 'Shipping')}</summary><p>${t('Frete incluído no valor da obra, com envio para todo o território nacional.', 'Shipping anywhere in Brazil is included in the price of the artwork.')}</p></details>
        <details><summary>${t('Certificado de autenticidade', 'Certificate of authenticity')}</summary><p>${t('Toda obra é acompanhada de um certificado de autenticidade.', 'Every artwork comes with a certificate of authenticity.')}</p></details>
        <details><summary>${t('Aquisição de mais de uma obra', 'Purchasing more than one artwork')}</summary><p>${t('Para a aquisição de mais de uma obra, consulte condições especiais pelo', 'To purchase more than one artwork, please inquire about special terms via')} ${waA('WhatsApp', t('Olá, Uiara. Gostaria de consultar condições para adquirir mais de uma obra.', 'Hello, Uiara. I would like to ask about terms for purchasing more than one artwork.'))}.</p></details>
        <details><summary>${t('Sobre a série', 'About the series')}</summary><p>${esc(s.texto)}</p></details>
        <details><summary>${t('Trocas e devoluções', 'Returns and exchanges')}</summary><p>${t('Devoluções podem ser solicitadas em até 7 dias após o recebimento, pelo', 'Returns may be requested within 7 days of delivery via')} ${waA('WhatsApp', t('Olá, Uiara. Gostaria de solicitar a devolução da aquarela ', 'Hello, Uiara. I would like to request the return of the watercolor ') + o.nome + '.')}. ${t('A obra deve ser devolvida nas mesmas condições em que foi entregue, na embalagem original e acompanhada do certificado. Obras que apresentarem danos causados após a entrega não serão aceitas para devolução.', 'The artwork must be returned in the same condition in which it was delivered, in its original packaging and with the certificate. Works damaged after delivery will not be accepted for return.')}</p></details>
      </div>
    </div></div></div>
  <section id="mais" style="padding-top:clamp(32px,5vw,56px)">${outras.length ? `<h2>${t('Outras obras da série', 'Other works in the series')}</h2><div class="grid" style="margin-top:24px">${outras.map(cardObra).join('')}</div>
      <div class="row" style="justify-content:center;margin-top:40px"><a class="btn alt" href="${esc(pagina(s))}">${t('Ver a série completa', 'View the full series')}</a></div>` : ''}</section>`;
};

const corpoSerie = (id, s) => {
  const todas = OBRAS.filter(o => o.serie === id).sort((a, b) => a.n - b.n);
  const d = todas.filter(o => !vendida(o)).length;
  return `  <a class="back" href="${BASE}series.html">← ${t('Todas as séries', 'All series')}</a>
  <div id="serie"><div class="shead">
    <div><p class="label">${t('Série', 'Series')}</p><h1>${esc(s.nome)}</h1><p>${esc(s.texto)}</p></div>
    <div><p class="label" style="margin:0">${t(`${todas.length} de ${s.total} aves pintadas`, `${todas.length} of ${s.total} birds painted`)} · ${d} ${t(d === 1 ? 'disponível' : 'disponíveis', 'available')}</p>
      <div class="bar"><i style="width:${Math.round(todas.length / s.total * 100)}%"></i></div></div></div></div>
  <div class="tools">
    <p class="meta" id="total" style="margin:0">${todas.length}${todas.length === 1 ? t(' obra', ' work') : t(' obras', ' works')}</p>
    <label><input type="checkbox" id="disp"> ${t('Somente disponíveis', 'Available only')}</label>
  </div>
  <div class="grid" id="grid" style="padding-bottom:clamp(48px,7vw,96px)">${todas.map(cardObra).join('')}</div>`;
};

// Lista de páginas deste idioma, lida por gerar.js
const arquivoDe = x => t('aquarelas/', 'en/watercolors/') + (x.slug || x.id) + '.html';
({
  paginas: [
    ...OBRAS.map(o => ({chave: 'obra:' + o.id, arquivo: arquivoDe(o), titulo: tituloObra(o), descricao: descricaoObra(o), imagem: o.img, page: 'obras', dados: url => dadosObra(o, url), corpo: corpoObra(o)})),
    ...Object.entries(SERIES).map(([id, s]) => ({chave: 'serie:' + id, arquivo: arquivoDe(s), titulo: tituloSerie(s), descricao: descricaoSerie(s), imagem: s.capa, page: 'series', corpo: corpoSerie(id, s), scripts: `\n<script src="${RAIZ}serie-filtro.js"></script>`}))
  ],
  documento, SITE, TRECHOS
});
