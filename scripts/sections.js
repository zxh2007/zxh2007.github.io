'use strict';

const { escapeHTML, slugize } = require('hexo-util');

const sections = ['AI', 'Algorithms', 'Alive'];
const categoryRoot = () => hexo.config.category_dir.replace(/\/+$/, '');
const sectionPath = name => {
  const slug = slugize(hexo.config.category_map?.[name] || name, { transform: hexo.config.filename_case });
  return `${categoryRoot()}/${slug}/`;
};

// Hexo generates populated categories itself. Keep all three section links usable before the first post.
hexo.extend.generator.register('empty-sections', function (locals) {
  return sections.filter(name => !locals.categories.some(category =>
    category.name === name && !category.parent && category.length
  )).map(name => ({
    path: `${sectionPath(name)}index.html`,
    layout: 'page',
    data: {
      title: name,
      layout: 'page',
      top_img: false,
      comments: false,
      content: '<p class="ls-section-empty">暂无文章</p>'
    }
  }));
});

hexo.extend.filter.register('after_render:html', function (html, data) {
  const current = sections.find(name => data.path?.startsWith(sectionPath(name)));
  const home = data.path === 'index.html';
  const categoryIndex = data.path === `${categoryRoot()}/index.html`;
  if (!home && !categoryIndex && !current) return html;

  const urlFor = hexo.extend.helper.get('url_for').bind({ config: hexo.config });
  const links = sections.map(name => {
    const path = sectionPath(name);
    const active = data.path === `${path}index.html` ? 'page' : 'location';
    const aria = current === name ? ` aria-current="${active}"` : '';
    return `<a href="${escapeHTML(urlFor(path))}"${aria}>${name}</a>`;
  }).join('');
  const navigation = `<nav class="ls-section-nav" aria-label="文章板块">${links}</nav>`;

  if (categoryIndex) return html.replace('<div class="category-lists">', opening => navigation + opening);
  return html.replace(/<div\b[^>]*\bid="(?:category|article-container|recent-posts)"[^>]*>/, opening => opening + navigation);
}, 25);
