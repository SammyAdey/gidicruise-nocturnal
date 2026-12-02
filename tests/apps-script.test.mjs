import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const code = readFileSync(new URL('../google-apps-script/TableEnquiries.gs', import.meta.url), 'utf8');
function runtime(options = {}) {
  const rows = [['Timestamp', 'First Name', 'Last Name', 'Email', 'WhatsApp', 'Event Date', 'Table Preference', 'Source', 'Type']];
  const props = { ...(options.props || { GIDICRUISE_ENQUIRIES_SECRET: 'x'.repeat(32), GIDICRUISE_ENQUIRIES_SHEET_ID: 'new-sheet-only' }) };
  const logs = [];
  const sheet = { getLastColumn: () => 9, getLastRow: () => rows.length, getRange: (r, c, h, w) => ({ getValues: () => rows.slice(r - 1, r - 1 + h).map(row => row.slice(c - 1, c - 1 + w)), setNumberFormat() {}, setValues(values) { rows[r - 1] = values[0]; }, setFontWeight() { return this; } }), setName() {}, setFrozenRows() {}, setColumnWidth() {}, setColumnWidths() {} };
  const created = { id: 'created-sheet', url: 'https://docs.google.com/spreadsheets/d/created-sheet/edit', getId: () => 'created-sheet', getUrl: () => 'https://docs.google.com/spreadsheets/d/created-sheet/edit', getSheets: () => [sheet] };
  const context = vm.createContext({
    ContentService: { MimeType: { JSON: 'json' }, createTextOutput: text => ({ setMimeType: () => JSON.parse(text) }) },
    PropertiesService: { getScriptProperties: () => ({ getProperty: key => props[key], setProperties: values => Object.assign(props, values) }) },
    LockService: { getScriptLock: () => ({ waitLock() {}, hasLock: () => true, releaseLock() {} }) },
    SpreadsheetApp: { create: () => created, openById: id => { assert.equal(id, props.GIDICRUISE_ENQUIRIES_SHEET_ID); return { getUrl: () => `https://docs.google.com/spreadsheets/d/${id}/edit`, getSheetByName: name => { assert.equal(name, 'Table Enquiries'); return sheet; } }; }, flush() {} },
    Utilities: { getUuid: () => '123e4567-e89b-12d3-a456-426614174000' },
    Logger: { log: message => logs.push(String(message)) },
  });
  vm.runInContext(code, context);
  return { rows, props, logs, setup: () => context.setupLagosLanding(), submit: data => context.doPost({ postData: { contents: JSON.stringify(data) } }) };
}
const valid = { secret: 'x'.repeat(32), firstName: '=Test', lastName: 'Guest', email: 'test@example.com', whatsapp: '+2348012345678', eventDate: '2026-12-16', tablePackage: '', source: 'gidicruise-website', type: 'table-enquiry' };
test('persists safe text and deduplicates retries for December 16', () => {
  const { rows, submit } = runtime();
  assert.equal(submit(valid).status, 'saved');
  assert.equal(rows[1][1], "'=Test");
  assert.equal(rows[1][4], "'+2348012345678");
  assert.equal(submit({ ...valid, email: ' TEST@EXAMPLE.COM ' }).status, 'existing');
  assert.equal(rows.length, 2);
});
test('rejects unauthorized or invalid enquiries without writing', () => {
  const { rows, submit } = runtime();
  for (const change of [{ secret: 'bad' }, { whatsapp: '---' }, { eventDate: '2025-12-21' }, { eventDate: '2026-12-21' }, { tablePackage: 'cabana' }]) assert.equal(submit({ ...valid, ...change }).ok, false);
  assert.equal(rows.length, 1);
});
test('setupLagosLanding creates a dedicated sheet once and preserves properties on rerun', () => {
  const first = runtime({ props: {} });
  first.setup();
  assert.equal(first.props.GIDICRUISE_ENQUIRIES_SHEET_ID, 'created-sheet');
  assert.ok(first.props.GIDICRUISE_ENQUIRIES_SECRET.length >= 32);
  assert.ok(first.logs.some(line => line.includes('https://docs.google.com/spreadsheets/d/created-sheet/edit')));
  const second = runtime({ props: { ...first.props } });
  second.setup();
  assert.equal(second.props.GIDICRUISE_ENQUIRIES_SHEET_ID, 'created-sheet');
  assert.ok(second.logs.some(line => line.includes('Already configured')));
});
