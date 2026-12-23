/**
 * Магазин: имена с большой бирки пишутся на бирках дизайнов и в карточке заказа,
 * туда же попадает выбранный дизайн. Всё остаётся на странице: ничего не отправляется
 * и не запоминается.
 */
const input = document.querySelector<HTMLInputElement>('[data-names]');
const outs = [...document.querySelectorAll<HTMLElement>('[data-nameout]')].map((element) => ({ element, usual: element.textContent ?? '' }));

const write = (): void => {
  const names = input?.value.trim() ?? '';
  for (const { element, usual } of outs) {
    element.textContent = names || usual;
    element.classList.toggle('filled', names !== '');
    // длинные имена пишутся мельче, чтобы поместились на бирку
    element.style.setProperty('--fit', String(Math.min(1, Math.max(0.6, 14 / (names || usual).length))));
  }
};
input?.addEventListener('input', write);
write();

const chosen = document.querySelector<HTMLElement>('[data-pickout]');
for (const link of document.querySelectorAll<HTMLElement>('[data-pick]'))
  link.addEventListener('click', () => {
    if (!chosen) return;
    chosen.textContent = link.dataset['pick'] ?? '';
    chosen.classList.add('filled');
  });

export {};
