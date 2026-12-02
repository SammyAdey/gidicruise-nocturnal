import test from 'node:test';
import assert from 'node:assert/strict';
import { rsvpIsOpen, bookingUrl, exaTicketCheckout } from '../src/lib/events.ts';
import { validateEnquiry, submitEnquiry } from '../src/lib/table-enquiries.ts';

const valid = { firstName: ' Ada ', lastName: ' Okafor ', email: ' ADA@example.com ', whatsapp: '+234 801 234 5678', eventDate: '2026-12-16', website: '' };
const env = { GIDICRUISE_ENQUIRIES_URL: 'https://storage.example.com/enquiries', GIDICRUISE_ENQUIRIES_SECRET: 'x'.repeat(32) };

test('normalizes contact details for December 16 table enquiries', () => {
  assert.deepEqual(validateEnquiry(valid), { firstName: 'Ada', lastName: 'Okafor', email: 'ada@example.com', whatsapp: '+234 801 234 5678', eventDate: '2026-12-16', tablePackage: '' });
});

test('rejects missing fields, malformed phone, December 21 and table preferences', () => {
  for (const changes of [{ firstName: '' }, { lastName: '' }, { email: 'no' }, { whatsapp: '---' }, { whatsapp: '+1' }, { whatsapp: '1234567890123456' }, { whatsapp: 2348012345678 }, { eventDate: '2025-12-16' }, { eventDate: '2026-12-21' }, { tablePackage: 'cabana' }, { website: 'spam' }, { firstName: 'Ada\nTest' }]) {
    assert.equal(validateEnquiry({ ...valid, ...changes }), null, JSON.stringify(changes));
  }
});

test('does not send personal details when storage is unconfigured or insecure', async () => {
  let calls = 0;
  const send = async () => { calls++; throw new Error('unexpected'); };
  for (const settings of [{}, { ...env, GIDICRUISE_ENQUIRIES_URL: 'http://storage.example.com' }, { ...env, GIDICRUISE_ENQUIRIES_SECRET: 'short' }]) {
    assert.equal((await submitEnquiry(valid, settings, send)).status, 503);
  }
  assert.equal(calls, 0);
});

test('only reports success after acknowledged storage, including safe retries', async () => {
  for (const status of ['saved', 'existing']) {
    const result = await submitEnquiry(valid, env, async (url, options) => {
      assert.equal(url, env.GIDICRUISE_ENQUIRIES_URL);
      const data = JSON.parse(options.body);
      assert.equal(data.eventDate, '2026-12-16');
      assert.equal(data.type, 'table-enquiry');
      assert.equal(data.email, 'ada@example.com');
      assert.equal(data.secret, env.GIDICRUISE_ENQUIRIES_SECRET);
      assert.equal(data.website, undefined);
      return Response.json({ ok: true, status });
    });
    assert.equal(result.status, 200);
    assert.equal(result.body.ok, true);
  }
});

test('unconfirmed writes, HTTP failures and timeouts never produce success', async () => {
  for (const send of [async () => Response.json({ ok: true }), async () => Response.json({ ok: false, status: 'saved' }), async () => Response.json({ ok: true, status: 'saved' }, { status: 500 }), async () => { throw new Error('timeout'); }]) {
    const result = await submitEnquiry(valid, env, send);
    assert.equal(result.status, 502);
    assert.equal(result.body.ok, undefined);
  }
});


test('RSVP opens at midnight Lagos on December 10, not midnight UTC', () => {
  assert.equal(rsvpIsOpen(Date.parse('2026-12-09T22:59:59.999Z')), false);
  assert.equal(rsvpIsOpen(Date.parse('2026-12-09T23:00:00.000Z')), true);
  assert.equal(rsvpIsOpen(Date.parse('2026-12-16T12:00:00.000Z')), true);
});

test('checkout links require HTTPS and cannot embed credentials or executable URLs', () => {
  for (const value of [undefined, '', 'javascript:alert(1)', 'http://checkout.example.com', 'https://user:secret@checkout.example.com']) {
    assert.equal(bookingUrl(value), undefined);
  }
  assert.equal(bookingUrl('https://checkout.example.com/event'), 'https://checkout.example.com/event');
});

test('EXA ticket URLs expose event id and origin for the popup embed', () => {
  assert.deepEqual(exaTicketCheckout('https://exa.theexhibit.co/events/LL-2026-y0civ94vp'), {
    href: 'https://exa.theexhibit.co/events/LL-2026-y0civ94vp',
    eventId: 'LL-2026-y0civ94vp',
    origin: 'https://exa.theexhibit.co',
  });
  assert.equal(exaTicketCheckout('https://exa.theexhibit.co/events/LL-2026-y0civ94vp/checkout'), undefined);
  assert.equal(exaTicketCheckout('https://checkout.example.com/event'), undefined);
  assert.equal(exaTicketCheckout('http://exa.theexhibit.co/events/LL-2026-y0civ94vp'), undefined);
});
