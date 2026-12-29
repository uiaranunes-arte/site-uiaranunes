// Gera a página de cada obra e série, em português e inglês, e o sitemap.xml.
// Também grava as obras e séries dentro de index.html, obras.html e series.html, entre os comentários "gerado".
// Uso, na pasta do site: node ferramentas/gerar.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const raiz = path.join(__dirname, '..');
const ler = f => fs.readFileSync(path.join(raiz, f), 'utf8');

const [dados, resto] = ler('site.js').split('// === FIM DOS DADOS ===');
if (resto === undefined) throw new Error('Não encontrei a linha "FIM DOS DADOS" em site.js');
const modelos = ler('ferramentas/modelos.js');
const idioma = (lang, base = '../') => vm.runInNewContext(dados + modelos, {document: {documentElement: {lang, dataset: {base}}}});
const pt = idioma('pt-BR'), en = idioma('en'), SITE = pt.SITE;

// Apaga as páginas geradas antes, para não sobrar a de uma obra que mudou de nome
for (const d of ['aquarelas', 'en/watercolors']) {
  fs.rmSync(path.join(raiz, d), {recursive: true, force: true});
  fs.mkdirSync(path.join(raiz, d), {recursive: true});
}

const pares = ['', 'obras.html', 'series.html', 'sobre.html', 'perguntas.html'].map(f => [f, 'en/' + f]);
for (const p of pt.paginas) {
  const e = en.paginas.find(x => x.chave === p.chave);
  pares.push([p.arquivo, e.arquivo]);
  for (const [site, eu, outra] of [[pt, p, e], [en, e, p]]) {
    const url = SITE + eu.arquivo;
    fs.writeFileSync(path.join(raiz, eu.arquivo), site.documento({
      ...eu, url, outraUrl: SITE + outra.arquivo, dados: eu.dados?.(url),
      outro: path.posix.relative(path.posix.dirname(eu.arquivo), outra.arquivo)
    }));
  }
}

// Só o conteúdo do elemento entre <!-- gerado:id --> e <!-- /gerado:id --> é refeito; o resto da página é escrito à mão
const TRECHOS_DE = {'index.html': ['destaque', 'series', 'disp'], 'obras.html': ['total', 'grid'], 'series.html': ['series']};
for (const [lang, pasta] of [['pt-BR', ''], ['en', 'en/']]) {
  const {TRECHOS} = idioma(lang, '');
  for (const [f, ids] of Object.entries(TRECHOS_DE)) {
    let html = ler(pasta + f);
    for (const id of ids) {
      const re = new RegExp(`(<!-- gerado:${id} -->\\s*<[^>]*>)[\\s\\S]*?(</\\w+>\\s*<!-- /gerado:${id} -->)`);
      if (!re.test(html)) throw new Error(`Não encontrei o trecho gerado:${id} em ${pasta + f}`);
      html = html.replace(re, (_, abre, fecha) => abre + TRECHOS[id]() + fecha);
    }
    fs.writeFileSync(path.join(raiz, pasta + f), html);
  }
}

const links = ([a, b]) => `<xhtml:link rel="alternate" hreflang="pt-BR" href="${SITE}${a}"/><xhtml:link rel="alternate" hreflang="en" href="${SITE}${b}"/><xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${a}"/>`;
// As páginas do blog são escritas à mão; aqui elas só entram no sitemap. O data-outro de cada texto em português
// diz qual é a versão em inglês; se ele não levar a en/blog/, o texto entra sozinho.
const blog = [];
for (const f of fs.readdirSync(path.join(raiz, 'blog')).filter(f => f.endsWith('.html')).sort()) {
  const a = 'blog/' + (f === 'index.html' ? '' : f);
  const b = ler('blog/' + f).match(/data-outro="\.\.\/(en\/blog\/[^"]*)"/)?.[1];
  if (b === undefined) { blog.push(a); continue; }
  if (!fs.existsSync(path.join(raiz, b))) throw new Error(`blog/${f} aponta para ${b}, que não existe`);
  pares.push([a, b]);
}
fs.writeFileSync(path.join(raiz, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...pares.flatMap(p => p.map(u => `<url><loc>${SITE}${u}</loc>${links(p)}</url>`)), ...blog.map(u => `<url><loc>${SITE}${u}</loc></url>`)].join('\n')}
</urlset>
`);
for (const p of [...pt.paginas, ...en.paginas]) console.log(`${p.arquivo}\n  ${p.titulo}\n  ${p.descricao} (${p.descricao.length})`);
