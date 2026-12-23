import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { after, before, test } from 'node:test';
import { limiter, readLetter } from './letters.ts';

const letter = (fields: Record<string, string>) => readLetter(new URLSearchParams(fields));

test('хватает одной почты', () => {
  const result = letter({ email: ' anna@example.com ' });
  assert.ok(result.ok);
  assert.match(result.message, /Почта: anna@example\.com\nДата: ещё не решили/);
});

test('все поля доходят, незнакомый вариант пропускается', () => {
  const result = letter({ email: 'anna@example.com', date: '2027-06-14', names: 'Ани\nДавид', design: 'mist', package: '__proto__', lang: 'hy', page: '/hy/prices/', wishes: 'Длинный стол\r\nпод деревьями' });
  assert.ok(result.ok);
  assert.match(result.message, /Имена: Ани Давид/);
  assert.match(result.message, /Дата: 14\.06\.2027/);
  assert.match(result.message, /Дизайн: Garden Mist/);
  assert.doesNotMatch(result.message, /Пакет/);
  assert.match(result.message, /Язык: армянский/);
  assert.match(result.message, /Длинный стол\nпод деревьями$/);
});

test('карточка агентства приходит со своими полями', () => {
  const result = letter({ form: 'partner', email: 'hello@example.com', studio: 'Example Events', city: 'Ереван', kind: 'planners', season: 'ten', note: 'Две свадьбы в июне', names: 'лишнее', page: '/for-planners/' });
  assert.ok(result.ok);
  assert.match(result.message, /^Карточка от агентства\n\nПочта: hello@example\.com\nКто: Example Events\nГде: Ереван\nЧем занимаются: организаторы\nСвадеб за сезон: до десяти\n/);
  assert.match(result.message, /Две свадьбы в июне$/);
  assert.doesNotMatch(result.message, /Дата|Имена/);
});

test('опечатка в почте и робот не проходят', () => {
  for (const email of ['', 'anna@example,com', 'anna.example.com', 'anna@example', 'a b@example.com']) assert.deepEqual(letter({ email }), { ok: false, status: 400, reason: 'email' });
  assert.deepEqual(letter({ email: 'anna@example.com', website: 'x' }), { ok: false, status: 422, reason: 'robot' });
});

test('длинное письмо обрезается и помещается в сообщение Telegram', () => {
  const long = 'я'.repeat(9000);
  const result = letter({ email: 'anna@example.com', names: long, place: long, wishes: long });
  assert.ok(result.ok && result.message.length < 4096);
});

test('предел писем', () => {
  const allow = limiter(2, 1000, 3, 5000);
  assert.deepEqual([allow('a', 0), allow('a', 1), allow('a', 2)], [true, true, false]);
  assert.deepEqual([allow('b', 3), allow('c', 4)], [true, false]);
  assert.equal(allow('a', 5001), true);
});

let telegram: Server;
let child: ReturnType<typeof spawn>;
let url = '';
let log = '';
let status = 200;
const received: { path: string; body: { chat_id: string; text: string } }[] = [];
const site = 'https://prologueinvites.com';
const send = (fields: Record<string, string>, origin = site) => fetch(`${url}/letter`, { method: 'POST', headers: { Origin: origin }, body: new URLSearchParams(fields) });

before(async () => {
  telegram = createServer(async (request, response) => {
    let text = '';
    for await (const part of request) text += part;
    received.push({ path: request.url!, body: JSON.parse(text) });
    response.writeHead(status).end('{}');
  });
  await new Promise<void>((done) => telegram.listen(0, '127.0.0.1', done));
  const free = createServer();
  await new Promise<void>((done) => free.listen(0, '127.0.0.1', done));
  const port = (free.address() as AddressInfo).port;
  await new Promise((done) => free.close(done));
  child = spawn(process.execPath, ['server.ts'], {
    cwd: import.meta.dirname,
    env: { PATH: process.env['PATH'], PORT: String(port), TELEGRAM_BOT_TOKEN: 'test-token', TELEGRAM_CHAT_ID: '-1', TELEGRAM_API: `http://127.0.0.1:${(telegram.address() as AddressInfo).port}` },
  });
  child.stdout!.on('data', (part) => (log += part));
  child.stderr!.on('data', (part) => (log += part));
  url = `http://127.0.0.1:${port}`;
  for (let i = 0; i < 50 && !log.includes('Жду'); i++) await new Promise((done) => setTimeout(done, 50));
});
after(() => {
  child.kill();
  telegram.close();
});

test('сервис: письмо уходит в Telegram, чужой сайт и мусор — нет', async () => {
  const good = await send({ email: 'anna@example.com', wishes: '<b>пионы</b>' });
  assert.equal(good.status, 200);
  assert.equal(good.headers.get('access-control-allow-origin'), site);
  assert.equal(received[0]!.path, '/bottest-token/sendMessage');
  assert.match(received[0]!.body.text, /<b>пионы<\/b>/);
  assert.equal((await send({ email: 'anna@example.com' }, 'https://example.com')).status, 403);
  assert.equal((await send({ email: 'anna' })).status, 400);
  assert.equal((await fetch(`${url}/letter`, { headers: { Origin: site } })).status, 405);
  assert.equal((await send({ email: 'anna@example.com', wishes: 'я'.repeat(20_000) })).status, 413);
  assert.equal(received.length, 1);
});

test('сервис: Telegram молчит — честная ошибка, а в журнале ни письма, ни ключа', async () => {
  status = 500;
  assert.equal((await send({ email: 'anna@example.com', wishes: 'пионы' })).status, 502);
  assert.equal(received.length, 3);
  assert.doesNotMatch(log, /anna|пионы|test-token/);
});
