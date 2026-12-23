/** Запись Prologue Studio: играет по кнопке, главы перематывают. На телефоне своя запись и своё время глав. */
const phone = matchMedia('(max-width: 899px)');

for (const box of document.querySelectorAll<HTMLElement>('.film-box')) {
  const video = box.querySelector('video')!;
  const stop = (): void => {
    box.classList.remove('on');
    video.controls = false;
  };
  const play = (from?: number): void => {
    const address = video.dataset[phone.matches ? 'm' : 'd']!;
    if (video.getAttribute('src') !== address) video.src = address;
    box.classList.add('on');
    video.controls = true;
    const go = (): void => {
      if (from !== undefined) video.currentTime = from;
      video.play().catch(stop);
    };
    if (video.readyState) go();
    else video.addEventListener('loadedmetadata', go, { once: true });
    if (!video.readyState) video.load();
  };
  box.querySelector('.play')!.addEventListener('click', () => {
    play();
    video.focus({ preventScroll: true });
  });
  video.addEventListener('ended', stop);
  // повернули телефон: запись другая, начинаем сначала
  phone.addEventListener('change', () => {
    video.pause();
    video.removeAttribute('src');
    stop();
  });

  for (const chapter of document.querySelectorAll<HTMLElement>('[data-chapter]'))
    chapter.addEventListener('click', () => {
      box.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      play(Number(chapter.dataset[phone.matches ? 'mchapter' : 'chapter']));
    });
}

export {};
