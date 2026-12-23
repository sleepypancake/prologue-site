/**
 * Маленький сервис вне России: принимает письмо с сайта и отправляет его в Telegram.
 * Настройки — только в панели хостинга: TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID, ALLOWED_ORIGINS.
 */
import { createServer, type IncomingMessage } from 'node:http';
import { limiter, readLetter } from './letters.ts';

const need = (name: string): string => {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`Не задана настройка ${name}`);
  return value;
};
const token = need('TELEGRAM_BOT_TOKEN');
const chat = need('TELEGRAM_CHAT_ID');
const origins = new Set((process.env['ALLOWED_ORIGINS'] ?? 'https://prologueinvites.com').split(',').map((origin) => origin.trim()));
/** Адрес Telegram меняется только в проверках. */
const telegram = process.env['TELEGRAM_API'] ?? 'https://api.telegram.org';
const allowed = limiter();
const MAX_BYTES = 20_000;

async function body(request: IncomingMessage): Promise<string | null> {
  const parts: Buffer[] = [];
  let size = 0;
  for await (const part of request) {
    size += part.length;
    if (size > MAX_BYTES) return null;
    parts.push(part);
  }
  return Buffer.concat(parts).toString('utf8');
}

/** Две попытки. В журнал идёт только код ошибки: ни письма, ни ключа в нём нет. */
async function deliver(text: string): Promise<boolean> {
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const answer = await fetch(`${telegram}/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chat, text, link_preview_options: { is_disabled: true } }),
        signal: AbortSignal.timeout(5000),
      });
      await answer.body?.cancel();
      if (answer.ok) return true;
      console.error(`Telegram ответил ${answer.status}, попытка ${attempt}`);
      if (answer.status < 500 && answer.status !== 429) return false;
    } catch (error) {
      console.error(`Telegram не ответил, попытка ${attempt}: ${error instanceof Error ? error.name : 'ошибка'}`);
    }
  }
  return false;
}

const server = createServer(async (request, response) => {
  const reply = (status: number, result: string): void => {
    response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
    response.end(JSON.stringify({ result }));
  };
  try {
    if (request.method === 'GET' && request.url === '/health') return reply(200, 'ok');
    if (request.url !== '/letter') return reply(404, 'not found');
    const origin = request.headers.origin ?? '';
    if (!origins.has(origin)) return reply(403, 'origin');
    response.setHeader('Access-Control-Allow-Origin', origin);
    response.setHeader('Vary', 'Origin');
    if (request.method !== 'POST') return reply(405, 'method');
    if (!request.headers['content-type']?.startsWith('application/x-www-form-urlencoded')) return reply(415, 'type');

    const text = await body(request);
    if (text === null) return reply(413, 'size');
    const letter = readLetter(new URLSearchParams(text));
    if (!letter.ok) return reply(letter.status, letter.reason);
    // X-Real-IP ставит сам Railway и заменяет присланный посетителем.
    const from = String(request.headers['x-real-ip'] ?? request.socket.remoteAddress ?? '');
    if (!allowed(from)) return reply(429, 'too many');
    return (await deliver(letter.message)) ? reply(200, 'sent') : reply(502, 'telegram');
  } catch (error) {
    console.error(`Ошибка: ${error instanceof Error ? error.name : 'неизвестная'}`);
    if (!response.headersSent) reply(500, 'error');
  }
});
server.requestTimeout = 10_000;
server.listen(Number(process.env['PORT'] ?? 8787), () => console.log('Жду письма'));
process.on('SIGTERM', () => server.close());
