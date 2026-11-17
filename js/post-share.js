(() => {
  function shareData(panel) {
    return { title: panel.dataset.shareTitle, url: panel.querySelector('input').value };
  }

  function initialize() {
    for (const panel of document.querySelectorAll('.article-share')) {
      panel.querySelector('[data-share-action="copy"]').hidden = false;
      const native = panel.querySelector('[data-share-action="native"]');
      native.hidden = !navigator.share || (navigator.canShare && !navigator.canShare(shareData(panel)));
    }
  }

  document.addEventListener('click', async event => {
    const button = event.target.closest('button[data-share-action]');
    const panel = button?.closest('.article-share');
    if (!panel) return;
    const input = panel.querySelector('input');
    const status = panel.querySelector('[role="status"]');
    status.textContent = '';

    if (button.dataset.shareAction === 'native') {
      try {
        await navigator.share(shareData(panel));
      } catch (error) {
        if (error.name !== 'AbortError') status.textContent = '系统分享未能打开，可以复制链接或选择平台。';
      }
      return;
    }

    try {
      await navigator.clipboard.writeText(input.value);
      status.textContent = '已复制文章链接';
    } catch {
      input.focus();
      input.select();
      status.textContent = '链接已选中，请使用浏览器的复制功能。';
    }
  });

  initialize();
  document.addEventListener('pjax:complete', initialize);
})();
