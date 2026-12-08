import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { verifySignature } from '../builder/auth.mjs';

const secret = 'test-secret';
const body = Buffer.from('{"a":1}');
const good = 'sha256=' + createHmac('sha256', secret).update(body).digest('hex');

test('accepts a valid signature', () => {
  assert.equal(verifySignature(body, good, secret), true);
});

test('rejects a tampered body', () => {
  assert.equal(verifySignature(Buffer.from('{"a":2}'), good, secret), false);
});

test('rejects a missing signature', () => {
  assert.equal(verifySignature(body, undefined, secret), false);
});

test('rejects when no secret is configured', () => {
  assert.equal(verifySignature(body, good, ''), false);
});
