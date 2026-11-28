(() => {
  document.querySelectorAll('[data-contact-dialog]').forEach(button => {
    const dialog = document.getElementById(button.dataset.contactDialog);
    button.addEventListener('click', () => dialog.showModal());
  });

  document.querySelectorAll('.ls-contact-dialog').forEach(dialog => {
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const { left, right, top, bottom } = dialog.getBoundingClientRect();
      if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
        dialog.close();
      }
    });
  });

  const qqDialog = document.getElementById('ls-qq-dialog');
  const field = qqDialog.querySelector('input');
  const status = qqDialog.querySelector('[role="status"]');
  qqDialog.querySelector('[data-copy-qq]').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(field.value);
      status.textContent = '已复制 QQ 号码';
    } catch {
      field.focus();
      field.select();
      status.textContent = '已选中号码，可手动复制';
    }
  });
  qqDialog.addEventListener('close', () => { status.textContent = ''; });
})();
