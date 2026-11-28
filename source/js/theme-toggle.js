(() => {
  const nav = document.getElementById('nav');
  const nativeToggle = document.getElementById('darkmode');
  if (!nav || !nativeToggle) return;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'ls-theme-toggle';
  button.setAttribute('aria-label', '深色模式');
  button.innerHTML = `
    <svg class="ls-theme-moon" aria-hidden="true" viewBox="0 0 24 24"><path d="M20.9 13.3A9 9 0 0 1 10.7 3.1a9 9 0 1 0 10.2 10.2Z"/></svg>
    <svg class="ls-theme-sun" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>`;

  const root = document.documentElement;
  const syncButton = () => {
    const dark = root.dataset.theme === 'dark';
    button.setAttribute('aria-pressed', String(dark));
    button.title = dark ? '切换到浅色模式' : '切换到深色模式';
  };

  // Keep Butterfly's theme toggle, storage and article widget updates in one place.
  button.addEventListener('click', () => nativeToggle.click());
  syncButton();
  new MutationObserver(syncButton).observe(root, { attributeFilter: ['data-theme'] });
  nav.append(button);
  nativeToggle.hidden = true;
})();
