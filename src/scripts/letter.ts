/**
 * Письмо с сайта. Уходит только по кнопке и только то, что вписала пара; на странице
 * ничего не запоминается. «Письмо у нас» показываем, лишь когда сервис это подтвердил.
 */
const mail = document.querySelector<HTMLElement>('[data-letter]');
const form = mail?.querySelector('form');
if (mail && form) start(mail, form);

export {};

function start(mail: HTMLElement, form: HTMLFormElement): void {
  const find = <T extends HTMLElement>(selector: string): T => mail.querySelector<T>(selector)!;
  const email = find<HTMLInputElement>('[name=email]');
  // у карточки агентства нет даты свадьбы
  const date = mail.querySelector<HTMLInputElement>('[name=date]');
  const undecided = mail.querySelector<HTMLInputElement>('[name=undecided]');
  const button = find<HTMLButtonElement>('[type=submit]');
  const hint = find('#letter-hint');
  const failed = find('.failed');
  const sent = find('.sent');

  const today = new Date();
  if (date) date.min = [today.getFullYear(), today.getMonth() + 1, today.getDate()].map((part) => String(part).padStart(2, '0')).join('-');
  const settle = (): void => { if (date && undecided) date.disabled = undecided.checked; };
  undecided?.addEventListener('change', settle);
  // браузер сам восстанавливает галочку, когда на страницу возвращаются
  settle();
  // на телефоне дату показывает наша строка: в ней или подсказка, или выбранный день
  const mask = date?.nextElementSibling;
  const usual = mask?.textContent ?? '';
  const blank = (): void => {
    if (!date || !mask) return;
    date.classList.toggle('blank', !date.value);
    const shown = date.value ? date.value.split('-').reverse().join('.') : usual;
    if (mask.textContent !== shown) mask.textContent = shown;
  };
  for (const name of ['input', 'change', 'blur']) date?.addEventListener(name, blank);
  // пока открыт календарь, сверяемся сами: не полагаемся на то, что телефон сообщит о каждом выборе
  let watch = 0;
  date?.addEventListener('focus', () => { clearInterval(watch); watch = window.setInterval(blank, 200); });
  date?.addEventListener('blur', () => clearInterval(watch));
  addEventListener('pageshow', blank);
  blank();

  const judge = (wrong: boolean): void => {
    email.setAttribute('aria-invalid', String(wrong));
    hint.classList.toggle('wrong', wrong);
    hint.textContent = hint.dataset[wrong ? 'error' : 'hint'] ?? '';
  };
  email.addEventListener('input', () => { if (email.validity.valid) judge(false); });

  // «выбрать Dusk», «на заказ от $250»: форма внизу уже знает ответ
  for (const link of document.querySelectorAll<HTMLElement>('[data-pick]'))
    link.addEventListener('click', () => {
      const answer = [...form.querySelectorAll<HTMLInputElement>('[type=radio]')].find(({ value }) => value === link.dataset['pick']);
      if (answer) answer.checked = true;
    });

  find('.fix').addEventListener('click', () => {
    mail.classList.remove('done');
    email.focus();
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    failed.textContent = '';
    judge(!email.validity.valid);
    if (!email.validity.valid) return email.focus();
    if (date && !date.disabled && !date.reportValidity()) return;

    const data = new URLSearchParams();
    for (const [name, value] of new FormData(form)) if (typeof value === 'string' && value && name !== 'undecided') data.set(name, value);
    data.set('lang', mail.dataset['lang'] ?? '');
    data.set('page', location.pathname);

    const label = button.textContent;
    button.disabled = true;
    button.textContent = button.dataset['busy'] ?? label;
    const arrived = await deliver(mail.dataset['letter'] ?? '', data);
    button.disabled = false;
    button.textContent = label;
    if (!arrived) {
      failed.textContent = failed.dataset['text'] ?? '';
      button.focus({ preventScroll: true });
      return;
    }

    for (const place of mail.querySelectorAll('[data-echo=email]')) place.textContent = email.value.trim();
    const day = mail.querySelector<HTMLElement>('[data-echo=date]');
    if (day) day.textContent = date && data.has('date') ? new Date(`${date.value}T12:00`).toLocaleDateString(mail.dataset['lang'] === 'en' ? 'en-GB' : mail.dataset['lang'], { day: 'numeric', month: 'long', year: 'numeric' }).replace(/\s?г\.$/, '') : (day.dataset['usual'] ?? '');
    mail.classList.add('done');
    sent.focus({ preventScroll: true });
    // на телефоне кнопка далеко от конверта: показываем, как он прилетел
    const envelope = find('.fly');
    if (envelope.getBoundingClientRect().top < 90) envelope.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
}

/** Сервис отвечает 200 только после того, как письмо дошло до нас. */
async function deliver(url: string, data: URLSearchParams): Promise<boolean> {
  if (!url) return false;
  try {
    const answer = await fetch(url, { method: 'POST', body: data, credentials: 'omit', signal: AbortSignal.timeout(20_000) });
    return answer.ok;
  } catch {
    return false;
  }
}
