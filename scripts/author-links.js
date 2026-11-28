'use strict';

const { escapeHTML } = require('hexo-util');

const socialRow = /(<div class="card-info-social-icons">)([\s\S]*?)(<\/div>)/;

hexo.extend.filter.register('after_render:html', function (html) {
  if (!socialRow.test(html)) return html;

  const { qq, email, reward_image: rewardImage } = hexo.locals.get('data').contacts;
  const qqNumber = escapeHTML(String(qq));
  const mailto = escapeHTML(`mailto:${email}`);
  const urlFor = hexo.extend.helper.get('url_for').bind({ config: hexo.config });
  const qrUrl = escapeHTML(urlFor(rewardImage));
  const closeButton = `<form method="dialog"><button class="ls-contact-close" aria-label="关闭" autofocus>
    <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg>
  </button></form>`;

  const controls = `
    <button type="button" class="ls-contact-icon" data-contact-dialog="ls-qq-dialog" aria-label="QQ" title="QQ" aria-haspopup="dialog" aria-controls="ls-qq-dialog">
      <i class="fab fa-qq" aria-hidden="true"></i>
    </button>
    <a class="ls-contact-icon" href="${mailto}" aria-label="发送邮件" title="Email">
      <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>
    </a>
    <button type="button" class="ls-contact-icon ls-coin-icon" data-contact-dialog="ls-reward-dialog" aria-label="打赏" title="打赏" aria-haspopup="dialog" aria-controls="ls-reward-dialog">
      <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="7.8"/><path d="m8.3 9 6.9-1.8M8.5 15v-3.8h7v3.2c0 .6-.3.9-.9.9h-.8m-1.8-6.8V17"/></svg>
    </button>`;

  const dialogs = `
    <dialog id="ls-qq-dialog" class="ls-contact-dialog" aria-labelledby="ls-qq-title">
      <div class="ls-contact-header"><h2 id="ls-qq-title">QQ</h2>${closeButton}</div>
      <div class="ls-qq-field">
        <input aria-label="QQ 号码" type="text" readonly value="${qqNumber}">
        <button type="button" data-copy-qq>复制</button>
      </div>
      <p class="ls-contact-status" role="status"></p>
    </dialog>
    <dialog id="ls-reward-dialog" class="ls-contact-dialog" aria-labelledby="ls-reward-title">
      <div class="ls-contact-header"><h2 id="ls-reward-title">打赏</h2>${closeButton}</div>
      <a class="ls-reward-image" href="${qrUrl}" target="_blank" rel="noopener" title="查看收款码原图">
        <img src="${qrUrl}" width="1708" height="1811" alt="支付宝收款码" loading="lazy">
      </a>
    </dialog>
    <script defer src="${escapeHTML(urlFor('/js/author-links.js'))}"></script>`;

  return html.replace(socialRow, (_, opening, links, closing) => opening + links + controls + closing)
    .replace('</body>', () => `${dialogs}</body>`);
}, 30);
