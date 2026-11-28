'use strict';

const { escapeHTML } = require('hexo-util');

// Extend the rendered home view without forking Butterfly or modifying its files.
hexo.extend.filter.register('after_render:html', function (html, data) {
  // Hexo's page renderer supplies the output route here, not the Pug source path.
  if (data.path !== 'index.html') return html;

  const copy = hexo.locals.get('data').home;
  const urlFor = hexo.extend.helper.get('url_for').bind({ config: hexo.config });
  const text = value => escapeHTML(String(value || ''));
  const url = value => text(urlFor(value));
  const latest = hexo.locals.get('posts').sort('-date').first();
  const primaryHref = latest ? url(latest.path) : url('/archives/');
  const mottos = copy.mottos || [];
  const motto = mottos.length ? `<p class="ls-motto" lang="zh-Hant" data-mottos="${text(JSON.stringify(mottos))}">
    <span class="ls-motto-text" aria-hidden="true">${text(mottos[0])}</span>
    <span class="ls-motto-readable">${text(mottos.join(' '))}</span>
  </p>` : '';

  const hero = `<div class="ls-cover-photo" aria-hidden="true"></div><div id="site-info" class="ls-hero">
    <div class="ls-hero-copy">
      <p class="ls-greeting">${text(copy.greeting)} <a href="${url('/about/')}">${text(hexo.config.author)}</a></p>
      <h1 id="site-title">${text(hexo.config.title)}</h1>
      ${motto}
      <div class="ls-actions">
        <a class="ls-button ls-primary" href="${primaryHref}">${text(copy.primary_label)}</a>
        <a class="ls-button ls-secondary" href="${url('/about/')}">${text(copy.secondary_label)}</a>
      </div>
    </div>
  </div><div id="scroll-down">`;

  const homeHeader = /<div id="site-info">[\s\S]*?<\/div><div id="scroll-down">/;
  if (!homeHeader.test(html)) {
    hexo.log.warn('Homepage extension: Butterfly home header changed; keeping the original header.');
    return html;
  }

  html = html.replace(homeHeader, () => hero);
  const section = `<div class="ls-section-heading"><h2>${text(copy.section_title)}</h2><a href="${url('/archives/')}">全部文章</a></div>`;
  html = html.replace(/(<div\b[^>]*\bid="recent-posts"[^>]*>)/, match => match + section);
  const homeScripts = ['/js/home-cover-scroll.js'];
  if (motto) homeScripts.push('/js/home-motto.js');
  const scripts = homeScripts.map(path => `<script defer src="${url(path)}"></script>`).join('');
  html = html.replace('</body>', () => `${scripts}</body>`);

  const credits = `<p class="ls-cover-credits">
    封面摄影：<a href="https://commons.wikimedia.org/wiki/File:Lake_Kawaguchiko_and_Mount_Fuji_at_sunset_during_the_Momijigari_period.jpg" title="Lake Kawaguchiko and Mount Fuji at sunset during the Momijigari period">Moyan Brenn</a>（<a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>）、<a href="https://www.pexels.com/photo/mt-fuji-japan-1108701/">Liger Pham</a>（<a href="https://www.pexels.com/license/">Pexels</a>）
  </p>`;
  return html.replace('<div class="footer-other">', match => match + credits);
}, 20);
