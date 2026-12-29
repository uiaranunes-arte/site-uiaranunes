// Site em dois idiomas: as páginas em português ficam na raiz e as em inglês em /en/, com os mesmos nomes de arquivo.
// t('texto em português', 'texto em inglês') devolve o texto do idioma da página. Ao mudar um, mude também o outro.
const EN = document.documentElement.lang === 'en';
// BASE leva à pasta do idioma (nas páginas de obras e séries é '../'); RAIZ leva à pasta principal, onde estão img/ e style.css
const BASE = document.documentElement.dataset.base || '';
const RAIZ = BASE + (EN ? '../' : '');
const t = (pt, en) => EN ? en : pt;

// Dados das obras (vêm da planilha "Aquarelas - link Asaas"). Para marcar como vendida, troque status para 'vendida'.
// Depois de mudar obras ou séries, rode "node ferramentas/gerar.js": ele refaz a página de cada uma e o sitemap.xml.
const CONTATO = {
  whatsapp: '5584994616182',
  email: 'uiaranunes@gmail.com',
  instagram: 'https://www.instagram.com/uiarann/',
  cpf: '048.380.294-89'
};
// Em cada obra, "texto" é o parágrafo sobre o pássaro, mostrado na página dela abaixo do nome (o de dentro de "en" é o da página em inglês).
// Obra que aparece inteira na primeira tela do site
const DESTAQUE = 'tucano-toco';
const SERIES = {
  passaros: {
    nome: 'Pássaros brasileiros',
    slug: 'passaros-brasileiros', // nome do arquivo da página
    total: 12,
    capa: 'arara-vermelha.jpg', // capa definida na planilha
    resumo: 'Doze aves presentes no cotidiano de quem vive no Brasil, do joão-de-barro ao sabiá-laranjeira.',
    texto: 'Esta série de aquarelas é dedicada a 12 aves brasileiras. Antes de escolher cada uma, observei quais pássaros estavam mais presentes no nosso cotidiano, mesmo em regiões diferentes, ou eram frequentemente associados ao Brasil. Identifiquei e pesquisei o que as distingue: do trabalho duro e do companheirismo do joão-de-barro ao canto regional do sabiá-laranjeira. Cada pássaro merece ser conhecido para além de suas cores, e sua imagem em aquarela convida você a contemplá-lo e ir além.',
    en: {
      nome: 'Brazilian Birds',
      slug: 'brazilian-birds',
      resumo: 'Twelve birds that are part of everyday life in Brazil, from the rufous hornero to the rufous-bellied thrush.',
      texto: 'This watercolor series is dedicated to 12 Brazilian birds. Before choosing each one, I observed which birds were most present in our everyday lives, even across different regions, or were most often associated with Brazil. I identified and researched what sets them apart: from the hard work and companionship of the rufous hornero to the regional song of the rufous-bellied thrush. Each bird deserves to be known beyond its colors, and its image in watercolor invites you to contemplate it and to look further.'
    }
  }
};
const OBRAS = [
  {id:'tucano-toco',nome:'Tucano-toco',serie:'passaros',n:1,img:'tucano-toco.jpg',mockup:'mockup-tucano-toco.jpg',preco:400,status:'vendida',alt:'Aquarela de um tucano-toco pousado num galho',texto:'É o maior dos tucanos, com mais de meio metro, e prefere lugares abertos, como o Cerrado e o Pantanal. Come frutas, insetos e até ovos de outras aves, e espalha sementes por onde passa. Mas todo mundo repara mesmo é no bico, que é leve e funciona como um ar-condicionado: solta calor nos dias quentes e o guarda nos frios. Quem diria que esse exagero todo era tão prático?',en:{nome:'Toco Toucan',slug:'toco-toucan',alt:'Watercolor of a toco toucan perched on a branch',texto:'The largest of all toucans, at around two feet long, it prefers open country such as Brazil’s Cerrado savanna and the Pantanal wetlands. It eats fruit, insects, and even other birds’ eggs, scattering seeds wherever it goes. But what everyone notices is the bill. It is surprisingly light, and it works like an air conditioner, releasing heat on hot days and holding it in on cold ones. Who knew something so over the top could be so practical?'}},
  {id:'arara-vermelha',nome:'Arara-vermelha',serie:'passaros',n:2,img:'arara-vermelha.jpg',mockup:'mockup-arara-vermelha.jpg',preco:400,status:'vendida',alt:'Aquarela de uma arara-vermelha pousada num galho',texto:'No Brasil, vive principalmente na Amazônia, onde come frutos e sementes que abre com o bico forte e faz o ninho em ocos de árvores altas. Mede quase 90 cm, boa parte só de cauda. É provável que você a ouça antes de vê-la, porque discrição nunca foi o forte dela. Quando o bando passar, repare: costuma haver duas voando bem juntinhas. São os casais, que costumam ficar juntos a vida inteira.',en:{nome:'Scarlet Macaw',slug:'scarlet-macaw',alt:'Watercolor of a scarlet macaw perched on a branch',texto:'In Brazil, it lives mainly in the Amazon, where it cracks open fruits and seeds with its powerful bill and nests in the hollows of tall trees. It is nearly three feet long, and much of that is tail. You will probably hear one before you see it, since being discreet was never its strong suit. When a flock flies by, look closely: you will often spot two flying side by side. Those are the couples, and they usually stay together for life.'}},
  {id:'bem-te-vi',nome:'Bem-te-vi',serie:'passaros',n:3,img:'bem-te-vi.jpg',mockup:'mockup-bem-te-vi.jpg',preco:400,status:'vendida',alt:'Aquarela de um bem-te-vi de peito amarelo num galho',texto:'Está por toda parte: no campo, na praia, no fio de luz em frente de casa. Come de tudo um pouco, de insetos e frutas a peixinhos e lagartixas. Canta o próprio nome e, com pouco mais de vinte centímetros, põe até gavião para correr. Quando se irrita, mostra a coroa, um topete amarelo que vive escondido entre as penas da cabeça. Aqui, prometeu se comportar.',en:{nome:'Great Kiskadee',slug:'great-kiskadee',alt:'Watercolor of a yellow-breasted great kiskadee on a branch',texto:'You can find it almost anywhere in Brazil: in the countryside, at the beach, on the power line outside your window. It eats a bit of everything, from insects and fruit to small fish and lizards. Brazilians call it <em lang="pt-BR">bem-te-vi</em>, “I saw you,” because that is what its call seems to say. At just over eight inches long, it will chase off even a hawk. When it gets worked up, it shows its crown, a patch of yellow feathers usually hidden on top of its head. Here, it promised to behave.'}},
  {id:'joao-de-barro',nome:'João-de-barro',serie:'passaros',n:4,img:'joao-de-barro.jpg',mockup:'mockup-joao-de-barro.jpg',preco:400,status:'disponivel',cartao:'https://www.asaas.com/000/c/5k205x0gzf5l2sk4',alt:'Aquarela de dois joões-de-barro no ninho de barro',texto:'É um pássaro de campos, pastos e cidades, que caminha pelo chão em busca de insetos e costuma cantar em dueto. Mas sua fama vem da casa. O casal a constrói junto, bolinha de barro por bolinha de barro, durante semanas, com a entrada separada do quarto dos filhotes. Nesta aquarela, a obra já terminou: um confere o telhado, o outro aproveita a porta.',en:{nome:'Rufous Hornero',slug:'rufous-hornero',alt:'Watercolor of two rufous horneros at their clay nest',texto:'A bird of fields, pastures, and cities, it walks along the ground looking for insects and often sings in duets. But its real claim to fame is its house. The couple builds it together, one little ball of mud at a time, over several weeks, with an entrance set apart from the nursery. In this watercolor, the work is done: one is checking the roof while the other enjoys the doorway.'}},
  {id:'beija-flor-tesoura',nome:'Beija-flor-tesoura',serie:'passaros',n:5,img:'beija-flor-tesoura.jpg',mockup:'mockup-beija-flor-tesoura.jpg',preco:400,status:'vendida',alt:'Aquarela de um beija-flor-tesoura roxo e verde num galho com folha',texto:'Vive no Cerrado, na Mata Atlântica, na Caatinga e em cidades arborizadas, e se alimenta de néctar e pequenos insetos. Seu nome vem da cauda longa e bifurcada, que parece uma tesoura aberta. Já a fama vem do gênio: com cerca de 10 gramas, compra briga com aves muito maiores por causa de um ipê florido. Esta pintura tem mais um motivo para ser especial: foi feita com duas tintas minerais compostas com pedras semipreciosas, a <em>Amethyst Genuine</em>, de ametista, e a <em>Jadeite Genuine</em>, de jadeíta. São elas que dão um brilho discreto ao corpo do beija-flor.',en:{nome:'Swallow-tailed Hummingbird',slug:'swallow-tailed-hummingbird',alt:'Watercolor of a purple and green swallow-tailed hummingbird on a branch with a leaf',texto:'It lives in the Cerrado, the Atlantic Forest, the Caatinga, and leafy cities, feeding on nectar and small insects. In Brazil, it is called <em lang="pt-BR">beija-flor-tesoura</em>, “scissor hummingbird,” because its long, forked tail looks like an open pair of scissors. Its fame comes from its temper: at about 10 grams, it picks fights with much larger birds over a single flowering tree. This painting has one more reason to be special: it was made with two mineral paints containing semiprecious stones, <em>Amethyst Genuine</em>, from amethyst, and <em>Jadeite Genuine</em>, from jadeite. They give the hummingbird’s body its subtle shimmer.'}},
  {id:'sabia-laranjeira',nome:'Sabiá-laranjeira',serie:'passaros',n:6,img:'sabia-laranjeira.jpg',mockup:'mockup-sabia-laranjeira.jpg',preco:400,status:'vendida',alt:'Aquarela de um sabiá-laranjeira num galho',texto:'Mora em matas, pomares e quintais, onde procura minhocas, insetos e frutas, e tem o hábito de furar laranjas maduras para beber o suco. É presença certa na nossa música e na nossa poesia. Seu canto não nasce pronto: o sabiá aprende parte dele ouvindo outros sabiás. Por isso, a melodia muda de região para região, como um sotaque. Como será o do sabiá que está perto de você?',en:{nome:'Rufous-bellied Thrush',slug:'rufous-bellied-thrush',alt:'Watercolor of a rufous-bellied thrush on a branch',texto:'It lives in woodlands, orchards, and backyards, where it looks for earthworms, insects, and fruit, and it has a habit of piercing ripe oranges to drink the juice. Known in Brazil as the <em lang="pt-BR">sabiá</em>, it is a constant presence in the country’s music and poetry. Its song does not come ready-made: the bird learns part of it by listening to other thrushes. That is why the melody changes from region to region, like an accent. What might the one nearest you sound like?'}}
];

// Nas páginas em inglês, usa os textos de "en" e guarda o nome original em nomePt
if (EN) [...Object.values(SERIES), ...OBRAS].forEach(x => { x.nomePt = x.nome; Object.assign(x, x.en); });

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const brl = v => 'R$ ' + v.toLocaleString('pt-BR');
// Endereço da página de uma obra ou série
const pagina = x => BASE + t('aquarelas/', 'watercolors/') + (x.slug || x.id) + '.html';
const vendida = o => o.status === 'vendida';
const cardObra = o => `
      <a class="card${vendida(o) ? ' sold' : ''}" href="${esc(pagina(o))}">
        <div class="pic">${o.img ? `<img src="${RAIZ}img/${esc(o.img)}" alt="${esc(o.alt)}" loading="lazy">` : `<span class="none">${t('Foto em breve', 'Photo coming soon')}</span>`}</div>
        <h2>${esc(o.nome)}</h2>
        <div class="meta">${t('Aquarela sobre papel 100% algodão', 'Watercolor on 100% cotton paper')} · <span style="white-space:nowrap">24 × 32 cm</span></div>
        ${vendida(o) ? `<span class="tag">${t('Vendida', 'Sold')}</span>` : `<div class="price">${brl(o.preco)}</div><span class="more">${t('Ver a obra', 'View artwork')} →</span>`}
      </a>`;
const cardSerie = (id, s) => {
  const n = OBRAS.filter(o => o.serie === id).length, d = OBRAS.filter(o => o.serie === id && !vendida(o)).length;
  return `<a class="scard" href="${esc(pagina(s))}">
    <div class="pic"><img src="${RAIZ}img/${esc(s.capa)}" alt="" loading="lazy"></div>
    <div><p class="label">${t(`${n} de ${s.total} obras pintadas`, `${n} of ${s.total} works painted`)} · ${d} ${t(d === 1 ? 'disponível' : 'disponíveis', 'available')}</p><h3>${esc(s.nome)}</h3><p class="meta">${esc(s.resumo)}</p><span class="more">${t('Ver a série', 'View series')} →</span></div></a>`;
};
const cartaoDestaque = o => `<a class="art" href="${esc(pagina(o))}"><img src="${RAIZ}img/${esc(o.img)}" alt="${esc(o.alt)}"></a>
    <div class="cap"><span><b>${esc(o.nome)}</b> · ${t('Série', 'Series:')} ${esc(SERIES[o.serie].nome)}</span><span>${vendida(o) ? `<a href="${BASE}obras.html">${t('Ver obras disponíveis', 'View available works')}</a>` : brl(o.preco) + t(' · disponível', ' · available')}</span></div>`;
const totalObras = n => n + (n === 1 ? t(' obra', ' work') : t(' obras', ' works'));
// Trechos das páginas início, obras e séries que dependem das obras. gerar.js grava cada um no HTML, para os buscadores;
// no navegador, preenche() só troca o trecho se o HTML estiver diferente dos dados.
const TRECHOS = {
  destaque: () => cartaoDestaque(OBRAS.find(o => o.id === DESTAQUE) || OBRAS.find(o => !vendida(o) && o.img)),
  series: () => Object.entries(SERIES).map(([id, s]) => cardSerie(id, s)).join(''),
  disp: () => OBRAS.filter(o => !vendida(o) && o.img).map(cardObra).join(''),
  total: () => totalObras(OBRAS.length),
  grid: () => [...OBRAS].sort((a, b) => a.n - b.n).map(cardObra).join('')
};
const waA = (txt, msg) => `<a href="${esc(waLink(msg))}" target="_blank" rel="noopener">${txt}</a>`;
const waLink = txt => CONTATO.whatsapp ? 'https://wa.me/' + CONTATO.whatsapp + '?text=' + encodeURIComponent(txt) : '';

// === FIM DOS DADOS === (ferramentas/gerar.js usa tudo o que está acima desta linha)

const preenche = (id, html = TRECHOS[id]()) => {
  const el = document.getElementById(id), novo = document.createElement('template');
  novo.innerHTML = html;
  if (el.innerHTML !== novo.innerHTML) el.innerHTML = html;
};

{
  const here = document.body.dataset.page;
  const head = document.querySelector('header');
  const links = [['index.html',t('Início','Home'),'inicio'],['series.html',t('Séries','Series'),'series'],['obras.html',t('Obras<span class="full"> à venda</span>','Works<span class="full"> for sale</span>'),'obras'],['sobre.html',t('Sobre','About'),'sobre'],['blog/','Blog','blog'],['perguntas.html',t('Perguntas','FAQ'),'perguntas']];
  const arquivo = location.pathname.split('/').pop() || 'index.html';
  const atual = /\.html$/.test(arquivo) ? arquivo : 'index.html';
  // Nas páginas de obras e séries o nome do arquivo muda com o idioma: o endereço da outra versão vem em data-outro
  const outro = document.body.dataset.outro, mesma = outro ? arquivo : atual;
  if (head) head.innerHTML = `<div class="wrap">
    <a class="logo" href="${BASE}index.html"><img src="${RAIZ}img/ramo.webp" alt=""><span>Uiara Nunes<small>${t('Arte original inspirada no Brasil', 'Original art inspired by Brazil')}</small></span></a>
    <nav aria-label="${t('Principal', 'Main')}">${links.map(([h,t,k]) => `<a href="${BASE}${h}"${here===k?' aria-current="page"':''}>${t}</a>`).join('')}</nav>
    <div class="idiomas" role="group" aria-label="${t('Idioma', 'Language')}"><a data-base="${EN ? outro || RAIZ + atual : mesma}" lang="pt-BR" hreflang="pt-BR" aria-label="Português"${EN ? '' : ' aria-current="true"'}>PT</a><a data-base="${EN ? mesma : outro || 'en/' + atual}" lang="en" hreflang="en" aria-label="English"${EN ? ' aria-current="true"' : ''}>EN</a></div></div>`;
  // O botão PT | EN leva à mesma página no outro idioma
  const idiomas = () => document.querySelectorAll('.idiomas a').forEach(a => { a.href = a.dataset.base + location.hash; });
  addEventListener('hashchange', idiomas);
  idiomas();
  const foot = document.querySelector('footer');
  if (foot) foot.innerHTML = `<div class="wrap">
    <div class="fbrand">Uiara Nunes</div>
    <p><a class="flink" href="${BASE}perguntas.html"${here==='perguntas'?' aria-current="page"':''}>${t('Perguntas frequentes', 'Frequently asked questions')}</a></p>
    <p>© ${new Date().getFullYear()} Uiara Nunes. ${t('Todos os direitos reservados.', 'All rights reserved.')}</p>
    <p>${t('As obras e as imagens deste site são protegidas pela Lei de Direitos Autorais (Lei 9.610/98). A compra de uma obra original não transfere os direitos de reprodução. Para licenciamento de imagens, entre em contato pelo', 'The works and images on this website are protected by the Brazilian Copyright Law (Law 9.610/98). The purchase of an original work does not transfer reproduction rights. For image licensing, please get in touch via')} <a href="${esc(waLink(t('Olá, Uiara. Gostaria de informações sobre o licenciamento de uma imagem.', 'Hello, Uiara. I would like information about licensing an image.')))}">WhatsApp</a>.</p>
    <p>${t('Contato', 'Contact')}: <a href="mailto:${esc(CONTATO.email)}">${esc(CONTATO.email)}</a> · Uiara Nunes · CPF ${CONTATO.cpf} · ${waA(t('WhatsApp (84) 99461-6182', 'WhatsApp +55 84 99461-6182'), t('Olá, Uiara.', 'Hello, Uiara.'))} · Florianópolis, SC${t(' · CEP 88036-205', ', 88036-205, Brazil')}</p>
  </div>`;
}

// Janela suspensa: qualquer imagem com data-zoom abre ampliada.
// Nas imagens de uma mesma galeria (.gal), dá para deslizar ou usar as setas.
{
  const lb = document.createElement('div');
  lb.className = 'lb';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', t('Imagem ampliada', 'Enlarged image'));
  lb.innerHTML = `<img alt=""><button type="button" class="fechar" aria-label="${t('Fechar', 'Close')}">×</button><button type="button" class="seta ant" aria-label="${t('Imagem anterior', 'Previous image')}">‹</button><button type="button" class="seta prox" aria-label="${t('Próxima imagem', 'Next image')}">›</button><p></p>`;
  document.body.appendChild(lb);
  const im = lb.querySelector('img'), cap = lb.querySelector('p'), x = lb.querySelector('.fechar');
  const ant = lb.querySelector('.ant'), prox = lb.querySelector('.prox');
  let back = null, lista = [], n = 0, toque = null;
  const show = k => {
    n = Math.max(0, Math.min(lista.length - 1, k));
    const t = lista[n];
    im.src = t.currentSrc || t.src; im.alt = t.alt; cap.textContent = t.dataset.zoom || '';
    im.classList.toggle('cena', t.classList.contains('cena'));
    ant.hidden = n === 0; prox.hidden = n === lista.length - 1;
  };
  const close = () => { lb.classList.remove('on'); document.body.style.overflow = ''; back?.focus?.({preventScroll: true}); };
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-zoom]');
    if (!t) return;
    e.preventDefault();
    back = t;
    const g = t.closest('.gal');
    lista = g ? [...g.querySelectorAll('[data-zoom]')] : [t];
    show(lista.indexOf(t));
    lb.classList.add('on'); document.body.style.overflow = 'hidden'; x.focus();
  });
  ant.addEventListener('click', e => { e.stopPropagation(); show(n - 1); });
  prox.addEventListener('click', e => { e.stopPropagation(); show(n + 1); });
  lb.addEventListener('click', close);
  lb.addEventListener('touchstart', e => { toque = e.touches.length === 1 ? e.touches[0].clientX : null; }, {passive: true});
  lb.addEventListener('touchend', e => {
    if (toque === null) return;
    const d = e.changedTouches[0].clientX - toque;
    toque = null;
    if (Math.abs(d) > 40) { e.preventDefault(); show(n + (d < 0 ? 1 : -1)); }
  });
  document.addEventListener('keydown', e => {
    const on = lb.classList.contains('on');
    if (e.key === 'Escape' && on) close();
    if (e.key === 'ArrowLeft' && on) show(n - 1);
    if (e.key === 'ArrowRight' && on) show(n + 1);
    if (e.key === 'Enter' && e.target.matches?.('[data-zoom]')) e.target.click();
  });
}

// Galeria da obra: a aquarela e a cena ilustrativa, lado a lado, com setas e pontos
const galeria = g => {
  const trilho = g.querySelector('.trilho'), slides = [...trilho.children], pontos = [...g.querySelectorAll('.pontos button')];
  const ant = g.querySelector('.ant'), prox = g.querySelector('.prox'), leg = g.querySelector('.hint');
  const atual = () => Math.round(trilho.scrollLeft / trilho.clientWidth);
  const ir = k => trilho.scrollTo({left: k * trilho.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
  const marca = () => {
    const k = atual();
    pontos.forEach((p, i) => i === k ? p.setAttribute('aria-current', 'true') : p.removeAttribute('aria-current'));
    slides.forEach((s, i) => { s.inert = i !== k; });
    ant.hidden = k === 0; prox.hidden = k === slides.length - 1;
    leg.textContent = slides[k].dataset.legenda;
  };
  ant.addEventListener('click', () => ir(atual() - 1));
  prox.addEventListener('click', () => ir(atual() + 1));
  pontos.forEach((p, i) => p.addEventListener('click', () => ir(i)));
  trilho.addEventListener('scroll', marca, {passive: true});
  marca();
};
document.querySelectorAll('.gal').forEach(galeria);

// Desativa o menu "Salvar imagem" do botão direito nas obras (só dificulta, não impede)
document.addEventListener('contextmenu', e => { if (e.target.closest('.pic, .art, .lb, .scard')) e.preventDefault(); });
document.addEventListener('dragstart', e => { if (e.target.tagName === 'IMG') e.preventDefault(); });

// Botão flutuante do WhatsApp
if (CONTATO.whatsapp) {
  const b = document.createElement('a');
  b.className = 'wa-float';
  b.href = waLink(t('Olá, Uiara. Gostaria de informações sobre suas obras.', 'Hello, Uiara. I would like information about your works.'));
  b.target = '_blank'; b.rel = 'noopener';
  b.setAttribute('aria-label', t('Conversar pelo WhatsApp', 'Chat on WhatsApp'));
  b.innerHTML = '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
  document.body.appendChild(b);
  // Some enquanto os botões de compra estão na tela, para não cobri-los
  const vis = new Set();
  const io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? vis.add(e.target) : vis.delete(e.target)); b.classList.toggle('off', vis.size > 0); });
  const watch = () => document.querySelectorAll('.work .row').forEach(r => io.observe(r));
  new MutationObserver(watch).observe(document.body, {childList: true, subtree: true});
  watch();
}

// Aviso de envios do fim de ano (texto aprovado por Uiara em 20/12/2026).
// Aparece uma vez por visitante e deixa de aparecer sozinho em 02/01/2027 (horário de Brasília).
{
  const KEY = 'aviso-envios-2026', FIM = new Date('2027-01-02T00:00:00-03:00');
  let visto = false;
  try { visto = localStorage.getItem(KEY) === '1'; } catch (e) {}
  if (new Date() < FIM && !visto && window.HTMLDialogElement) {
    const d = document.createElement('dialog');
    d.className = 'aviso';
    d.setAttribute('aria-labelledby', 'aviso-t');
    d.innerHTML = `<h2 id="aviso-t">${t('Aviso de envios', 'Shipping notice')}</h2><p>${t('As compras realizadas entre os dias 20 e 31 de dezembro serão enviadas a partir de 2 de janeiro de 2027. Agradeço a compreensão e desejo boas festas.', 'Purchases made between December 20 and 31 will be shipped from January 2, 2027. Thank you for your understanding, and happy holidays.')}</p><form method="dialog"><button class="btn">OK</button></form>`;
    d.addEventListener('close', () => { try { localStorage.setItem(KEY, '1'); } catch (e) {} d.remove(); });
    document.body.appendChild(d);
    d.showModal();
  }
}

// Botões de Instagram, WhatsApp e e-mail (início e sobre)
{
  const el = document.getElementById('social');
  const so = [['Instagram', CONTATO.instagram], ['WhatsApp', waLink(t('Olá, Uiara.', 'Hello, Uiara.'))], [t('E-mail', 'Email'), 'mailto:' + CONTATO.email]];
  if (el) el.innerHTML = so.map(([n, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${n}</a></li>`).join('');
}

// Links de WhatsApp escritos no HTML: a mensagem fica em data-wa
document.querySelectorAll('[data-wa]').forEach(a => { a.href = waLink(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });
