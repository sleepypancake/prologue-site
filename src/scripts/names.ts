/**
 * Магазин: имена с большой бирки пишутся на бирках дизайнов и в карточке заказа, и обратно.
 * Остаётся на странице, пока пара сама не отправит письмо.
 */
const inputs = [...document.querySelectorAll<HTMLInputElement>('[data-names]')];
const outs = [...document.querySelectorAll<HTMLElement>('[data-nameout]')].map((element) => ({ element, usual: element.textContent ?? '' }));
const labels = [...document.querySelectorAll<HTMLElement>('[data-named]')].map((element) => ({ element, usual: element.textContent ?? '' }));

const write = (names: string): void => {
  for (const { element, usual } of outs) {
    element.textContent = names || usual;
    // длинные имена пишутся мельче, чтобы поместились на бирку
    element.style.setProperty('--fit', String(Math.min(1, Math.max(0.6, 14 / (names || usual).length))));
  }
  for (const { element, usual } of labels) element.textContent = (names && element.dataset['named']) || usual;
};
for (const input of inputs)
  input.addEventListener('input', () => {
    for (const other of inputs) if (other !== input) other.value = input.value;
    write(input.value.trim());
  });
write(inputs.find(({ value }) => value)?.value.trim() ?? '');

export {};
