import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeConfig, DEFAULT_CONFIG } from '../src/config.js';

test('normalizeConfig returns the defaults when called with no argument', () => {
  assert.deepEqual(normalizeConfig(), DEFAULT_CONFIG);
});

test('normalizeConfig keeps user values and trims the channel', () => {
  assert.equal(normalizeConfig({ channel: '  octane ' }).channel, 'octane');
});

test('normalizeConfig falls back to the default channel when blank', () => {
  assert.equal(normalizeConfig({ channel: '   ' }).channel, DEFAULT_CONFIG.channel);
});

test('normalizeConfig coerces the interval and ignores garbage', () => {
  assert.equal(normalizeConfig({ poll_frequency: '600' }).poll_frequency, 600);
  assert.equal(normalizeConfig({ poll_frequency: 'abc' }).poll_frequency, 60);
});
