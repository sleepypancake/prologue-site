/**
 * Магазин: имена с большой бирки пишутся на бирках дизайнов и в карточке заказа, и обратно.
 * Остаётся на странице, пока пара сама не отправит письмо.
 */
const inputs = [...document.querySelectorAll<HTMLInputElement>('[data-names]')];
const outs = [...document.querySelectorAll<HTMLElement>('[data-nameout]')].map((element) => ({ element, usual: element.textContent ?? '' }));
const labels = [...document.querySelectorAll<HTMLElement>('[data-named]')].map((element) => ({ element, usual: element.textContent ?? '' }));

/** Длинные имена пишутся мельче, а совсем длинные в две строки. */
const fit = (element: HTMLElement): void => {
  if (!element.clientWidth) return;
  const fits = (): boolean => element.scrollWidth <= element.clientWidth && element.scrollHeight <= element.clientHeight + 1;
  for (const [size, two] of [[1, false], [0.88, false], [0.78, false], [0.88, true], [0.78, true], [0.68, true], [0.58, true]] as const) {
    element.classList.toggle('two', two);
    element.style.setProperty('--fit', String(size));
    if (fits()) return;
  }
};
let last = '';
const write = (names: string): void => {
  last = names;
  for (const { element, usual } of outs) {
    element.textContent = names || usual;
    fit(element);
  }
  for (const { element, usual } of labels) element.textContent = (names && element.dataset['named']) || usual;
};
const again = (): void => write(last);
void document.fonts.ready.then(again);
matchMedia('(max-width: 899px)').addEventListener('change', again);
for (const input of inputs)
  input.addEventListener('input', () => {
    for (const other of inputs) if (other !== input) other.value = input.value;
    write(input.value.trim());
  });
write(inputs.find(({ value }) => value)?.value.trim() ?? '');

export {};
