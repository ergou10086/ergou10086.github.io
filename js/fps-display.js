(() => {
  let display = document.getElementById('fps');
  let startedAt = performance.now();
  let frames = 0;

  function reset() {
    startedAt = performance.now();
    frames = 0;
  }

  function sample(now) {
    frames += 1;
    const elapsed = now - startedAt;
    if (elapsed >= 1000) {
      if (display) display.textContent = 'FPS: ' + Math.round(frames * 1000 / elapsed);
      startedAt = now;
      frames = 0;
    }
    requestAnimationFrame(sample);
  }

  document.addEventListener('pjax:complete', () => {
    display = document.getElementById('fps');
    reset();
  });
  document.addEventListener('visibilitychange', reset);
  requestAnimationFrame(sample);
})();
