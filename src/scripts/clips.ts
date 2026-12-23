/** Видео играет, только пока видно. При «уменьшить движение» остаётся заставка. */
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const paused = new WeakSet<HTMLVideoElement>();

const load = (video: HTMLVideoElement) => {
  if (!video.src && video.dataset['src']) video.src = video.dataset['src'];
};

const play = (video: HTMLVideoElement) => {
  load(video);
  video.muted = true;
  // Режим энергосбережения может запретить автозапуск: тогда остаётся заставка.
  video.play().catch(() => {});
};

const observer = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries) {
      const video = target as HTMLVideoElement;
      if (isIntersecting && !paused.has(video)) play(video);
      else video.pause();
    }
  },
  { rootMargin: '200px 0px' },
);

for (const button of document.querySelectorAll<HTMLButtonElement>('button.clip')) {
  const video = button.querySelector('video');
  if (!video) continue;
  if (!calm) observer.observe(video);
  button.addEventListener('click', () => {
    if (video.paused) {
      paused.delete(video);
      play(video);
    } else {
      paused.add(video);
      video.pause();
    }
  });
}

export {};
