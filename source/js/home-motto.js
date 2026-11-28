(() => {
  const motto = document.querySelector('.ls-motto');
  if (!motto) return;

  const text = motto.querySelector('.ls-motto-text');
  const phrases = JSON.parse(motto.dataset.mottos);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const typingInterval = 175;
  const holdDuration = 9000;
  let timer;

  const play = index => {
    const characters = Array.from(phrases[index]);
    let length = 0;
    motto.classList.add('is-typing');

    const typeNext = () => {
      length += 1;
      text.textContent = characters.slice(0, length).join('');

      if (length < characters.length) {
        timer = window.setTimeout(typeNext, typingInterval);
      } else {
        motto.classList.remove('is-typing');
        timer = window.setTimeout(() => play((index + 1) % phrases.length), holdDuration);
      }
    };

    typeNext();
  };

  const updateAnimation = () => {
    window.clearTimeout(timer);
    if (reducedMotion.matches) {
      motto.classList.remove('is-typing');
      text.textContent = phrases[0];
    } else {
      play(0);
    }
  };

  reducedMotion.addEventListener('change', updateAnimation);
  updateAnimation();
})();
