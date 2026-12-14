/** Обложка листает три истории сама, пока человек не выбрал одну из них. */
const slider = document.querySelector<HTMLElement>('[data-slider]');
const track = slider?.querySelector<HTMLElement>('[data-slider-track]');

if (slider && track) {
  const buttons = [...slider.querySelectorAll<HTMLButtonElement>('button[data-slide]')];
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current = 0;
  let chosen = false;
  let held = false;

  const show = (index: number) => {
    current = index;
    track.style.transform = `translateX(${-100 * index}%)`;
    for (const [i, button] of buttons.entries()) button.setAttribute('aria-pressed', String(i === index));
  };

  for (const [index, button] of buttons.entries()) {
    button.addEventListener('click', () => {
      chosen = true;
      show(index);
    });
  }

  for (const area of slider.querySelectorAll('[data-slider-pause]')) {
    area.addEventListener('pointerenter', () => (held = true));
    area.addEventListener('pointerleave', () => (held = false));
    area.addEventListener('focusin', () => (held = true));
    area.addEventListener('focusout', () => (held = false));
  }

  // Картинки за краем телефона ленивые: догружаем их до первого перелистывания.
  window.addEventListener('load', () => {
    for (const image of track.querySelectorAll('img')) image.loading = 'eager';
    if (calm) return;
    setInterval(() => {
      if (!chosen && !held) show((current + 1) % buttons.length);
    }, 4000);
  });
}
