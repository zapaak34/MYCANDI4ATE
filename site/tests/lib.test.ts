import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildIcs, icsDate, icsEscape, icsFold } from '../src/lib/ics.ts';
import { validateSubmission } from '../src/lib/forms.ts';

test('icsDate converts ISO to UTC basic format', () => {
  assert.equal(icsDate('2026-12-15T19:00:00Z'), '20261215T190000Z');
});

test('icsEscape escapes commas, semicolons and newlines', () => {
  assert.equal(icsEscape('a,b;c\nd'), 'a\\,b\\;c\\nd');
});

test('icsFold keeps short lines and folds long ones', () => {
  assert.equal(icsFold('SUMMARY:short'), 'SUMMARY:short');
  const folded = icsFold('DESCRIPTION:' + 'é'.repeat(60));
  for (const line of folded.split('\r\n')) {
    assert.ok(new TextEncoder().encode(line).length <= 75);
  }
  assert.ok(folded.includes('\r\n '));
});

test('buildIcs builds a valid calendar', () => {
  const ics = buildIcs(
    [{ slug: 'x', start: '2026-12-15T19:00:00Z', end: '2026-12-15T21:00:00Z', title: 'T', description: 'D', place: 'P' }],
    { calendarName: 'Cal', baseUrl: 'https://example.org' },
  );
  assert.ok(ics.startsWith('BEGIN:VCALENDAR\r\n'));
  assert.ok(ics.includes('UID:x@moncandidat'));
  assert.ok(ics.includes('URL:https://example.org/agenda/x/'));
  assert.ok(ics.endsWith('END:VCALENDAR\r\n'));
});

test('validateSubmission rejects missing consent and bad email', () => {
  assert.deepEqual(validateSubmission({ type: 'newsletter', email: 'bad', consent: false }), ['consent', 'email']);
});

test('validateSubmission accepts a proper newsletter signup', () => {
  assert.deepEqual(validateSubmission({ type: 'newsletter', email: 'a@b.fr', consent: true }), []);
});

test('validateSubmission treats honeypot as invalid', () => {
  assert.deepEqual(validateSubmission({ type: 'contact', email: 'a@b.fr', message: 'hi', consent: true, website: 'x' }), ['honeypot']);
});

test('validateSubmission requires a report message of 10+ chars', () => {
  assert.deepEqual(validateSubmission({ type: 'report', message: 'court', consent: true }), ['message']);
});
