import test from 'node:test';
import assert from 'node:assert/strict';
import { userIdOf, accountKey, meOf } from './identity.js';

test('a numeric sub is the user id, as a number', () => {
  assert.equal(userIdOf('1'), 1);
  assert.equal(userIdOf('42'), 42);
  assert.equal(userIdOf('999999999999999'), 999999999999999);
});

test('the save key is the one the cookie sign-in wrote', () => {
  // Before: 'u:' + userId with userId a number. 7 -> 'u:7'.
  assert.equal(accountKey(userIdOf('7')), 'u:' + 7);
  assert.equal(accountKey(userIdOf('7')), 'u:7');
  assert.equal(accountKey(userIdOf('1234')), 'u:1234');
});

test('anything else is refused', () => {
  for (const sub of ['', '0', '07', '-1', '+1', ' 1', '1 ', '1\n', '1.0', '1e3', '0x10', '१२', 'abc', '12a',
    '1234567890123456', 'u:1', 'null', 1, 7.5, null, undefined, {}, ['1'], true]) {
    assert.equal(userIdOf(sub), null, `sub ${JSON.stringify(sub)}`);
  }
});

test('two different subs never share a key', () => {
  const keys = new Set();
  for (let i = 1; i <= 2000; i++) keys.add(accountKey(userIdOf(String(i))));
  assert.equal(keys.size, 2000);
});

test('a signed-in player is told who they are and where their account page is', () => {
  assert.deepEqual(meOf({ userId: 7, pseudo: 'Ada', isAdmin: true }, '/auth/account'),
    { auth: true, pseudo: 'Ada', admin: true, accountHref: '/auth/account' });
});

test('without sign-in (local network game) there is no account page to link to', () => {
  assert.deepEqual(meOf(null, undefined), { auth: false });
  assert.equal('accountHref' in meOf(null, '/auth/account'), false);
});
