{
  const el = document.getElementById('obra');
  const draw = () => {
    const id = location.hash.slice(1);
    const o = OBRAS.find(x => x.id === id);
    if (!o) { el.innerHTML = `<p class="empty">${t('Obra não encontrada.', 'Artwork not found.')} <a href="obras.html">${t('Ver todas as obras', 'View all works')}</a>.</p>`; return; }
    document.title = o.nome + ' · Uiara Nunes';
    const s = SERIES[o.serie];
    const wa = waLink(t('Olá, Uiara. Gostaria de informações sobre a aquarela ', 'Hello, Uiara. I would like information about the watercolor ') + o.nome + ' (' + codigo(o) + ').');
    const compra = vendida(o)
      ? `<span class="tag">${t('Vendida', 'Sold')}</span><p class="note">${t('Esta obra foi vendida. Consulte as', 'This artwork has been sold. Please see the')} <a href="obras.html">${t('obras disponíveis', 'available works')}</a>.</p>`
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
    el.innerHTML = `<div class="work">
      ${imagens}
      <div>
        <p class="label">${t(`Série ${esc(s.nome)} · número ${o.n}`, `Series: ${esc(s.nome)} · number ${o.n}`)} · ${codigo(o)}</p>
        <h1>${esc(o.nome)}</h1>${EN ? `<p class="original">Original title: <i lang="pt-BR">${esc(o.nomePt)}</i></p>` : ''}
        <p>${t('Aquarela original sobre papel 100% algodão, 24 × 32 cm, sem moldura. É acompanhada de um certificado de autenticidade.', 'Original watercolor on 100% cotton paper, 24 × 32 cm (9.4 × 12.6 in), unframed. It comes with a certificate of authenticity.')}</p>
        ${compra}
        <div class="info">
          <details open><summary>${t('Envio', 'Shipping')}</summary><p>${t('Frete incluído no valor da obra, com envio para todo o território nacional.', 'Shipping anywhere in Brazil is included in the price of the artwork.')}</p></details>
          <details><summary>${t('Certificado de autenticidade', 'Certificate of authenticity')}</summary><p>${t('Toda obra é acompanhada de um certificado de autenticidade.', 'Every artwork comes with a certificate of authenticity.')}</p></details>
          <details><summary>${t('Aquisição de mais de uma obra', 'Purchasing more than one artwork')}</summary><p>${t('Para a aquisição de mais de uma obra, consulte condições especiais pelo', 'To purchase more than one artwork, please inquire about special terms via')} ${waA('WhatsApp', t('Olá, Uiara. Gostaria de consultar condições para adquirir mais de uma obra.', 'Hello, Uiara. I would like to ask about terms for purchasing more than one artwork.'))}.</p></details>
          <details><summary>${t('Sobre a série', 'About the series')}</summary><p>${esc(s.texto)}</p></details>
          <details><summary>${t('Trocas e devoluções', 'Returns and exchanges')}</summary><p>${t('Devoluções podem ser solicitadas em até 7 dias após o recebimento, pelo', 'Returns may be requested within 7 days of delivery via')} ${waA('WhatsApp', t('Olá, Uiara. Gostaria de solicitar a devolução da aquarela ', 'Hello, Uiara. I would like to request the return of the watercolor ') + o.nome + ' (' + codigo(o) + ').')}. ${t('A obra deve ser devolvida nas mesmas condições em que foi entregue, na embalagem original e acompanhada do certificado. Obras que apresentarem danos causados após a entrega não serão aceitas para devolução.', 'The artwork must be returned in the same condition in which it was delivered, in its original packaging and with the certificate. Works damaged after delivery will not be accepted for return.')}</p></details>
        </div>
      </div></div>`;
    el.querySelectorAll('.gal').forEach(galeria);
    const outras = OBRAS.filter(x => x.serie === o.serie && x.id !== o.id).sort((a, b) => a.n - b.n);
    document.getElementById('mais').innerHTML = outras.length ? `<h2>${t('Outras obras da série', 'Other works in the series')}</h2><div class="grid" style="margin-top:24px">${outras.map(cardObra).join('')}</div>
      <div class="row" style="justify-content:center;margin-top:40px"><a class="btn alt" href="serie.html#${esc(o.serie)}">${t('Ver a série completa', 'View the full series')}</a></div>` : '';
    scrollTo(0, 0);
  };
  addEventListener('hashchange', draw);
  draw();
}
