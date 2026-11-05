const test = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');
const os = require('node:os');
const app = require('../src/app');

test('GET / trả JSON Hello Cloud và thông tin môi trường hiện tại', async (t) => {
  const server = app.listen(0, '127.0.0.1');
  t.after(() => new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  }));
  await once(server, 'listening');

  const response = await fetch(`http://127.0.0.1:${server.address().port}/`);
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /application\/json/);
  const body = await response.json();
  assert.equal(body.message, 'Xin chào từ đám mây!');
  assert.equal(body.host, os.hostname());
  assert.equal(body.platform, `${os.type()} ${os.release()}`);
  assert.equal(body.cpus, os.cpus().length);
  assert.equal(body.memoryGB, Number((os.totalmem() / 1024 ** 3).toFixed(1)));
  assert.ok(Number.isInteger(body.uptimeSec) && body.uptimeSec >= 0);
  assert.ok(Number.isFinite(Date.parse(body.time)));
});
