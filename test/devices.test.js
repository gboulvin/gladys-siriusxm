import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DEVICE_POLL_FREQUENCIES, MUSIC_PLAYBACK_STATE } from '@gladysassistant/integration-sdk';
import { createFakeGladys } from '@gladysassistant/integration-sdk/testing';
import {
  DEVICE_BLUEPRINTS,
  buildDiscoveredDevices,
  createPoller,
  findBlueprintByDevice,
} from '../src/devices/index.js';
import { nowPlaying, resetLastTrack } from '../src/devices/nowPlaying.js';
import { normalizeConfig } from '../src/config.js';

const config = normalizeConfig();
const feed =
  (title, artist = 'Artist') =>
  async () => ({
    ok: true,
    json: async () => ({ title, artist }),
  });

test('Gladys accepts the discovery payload', async () => {
  const gladys = createFakeGladys();
  await gladys.publishDiscoveredDevices(buildDiscoveredDevices(gladys, config));
  assert.equal(gladys.fake.discoveredDevices.length, DEVICE_BLUEPRINTS.length);
});

test('every feature carries the columns Gladys needs to create it', () => {
  const gladys = createFakeGladys();
  for (const device of buildDiscoveredDevices(gladys, config)) {
    for (const feature of device.features) {
      assert.ok(feature.name, 'name');
      assert.ok(Number.isFinite(feature.min) && Number.isFinite(feature.max));
      assert.ok(feature.min <= feature.max);
      assert.equal(typeof feature.read_only, 'boolean');
      assert.equal(typeof feature.has_feedback, 'boolean');
    }
  }
});

test('the device is polled every minute', () => {
  const device = nowPlaying.buildDevice(createFakeGladys());
  assert.equal(device.should_poll, true);
  assert.equal(device.poll_frequency, DEVICE_POLL_FREQUENCIES.EVERY_MINUTES);
});

test('the external id does not depend on the channel', () => {
  const gladys = createFakeGladys();
  assert.equal(
    nowPlaying.buildDevice(gladys, normalizeConfig({ channel: 'a' })).external_id,
    nowPlaying.buildDevice(gladys, normalizeConfig({ channel: 'b' })).external_id,
  );
  const device = { external_id: nowPlaying.deviceExternalId(gladys) };
  assert.equal(findBlueprintByDevice(gladys, device), nowPlaying);
});

test('onPoll publishes the now playing states', async () => {
  const gladys = createFakeGladys();
  resetLastTrack();
  await nowPlaying.onPoll(gladys, config, feed('Song', 'Band'));
  const id = nowPlaying.deviceExternalId(gladys);
  assert.equal(gladys.fake.lastState(`${id}:title`), 'Song');
  assert.equal(gladys.fake.lastState(`${id}:artist`), 'Band');
  assert.equal(gladys.fake.lastState(`${id}:playback_state`), MUSIC_PLAYBACK_STATE.PLAYING);
});

test('track_changed fires on a change only, never on the first read', async () => {
  const gladys = createFakeGladys();
  resetLastTrack();
  await nowPlaying.onPoll(gladys, config, feed('One'));
  await nowPlaying.onPoll(gladys, config, feed('One'));
  assert.equal(gladys.fake.sceneEvents.length, 0);
  await nowPlaying.onPoll(gladys, config, feed('Two'));
  assert.equal(gladys.fake.sceneEvents.length, 1);
  assert.equal(gladys.fake.sceneEvents[0].key, 'track_changed');
  assert.equal(gladys.fake.sceneEvents[0].data.title, 'Two');
});

test('the poller reads at the refresh interval of the config', async (t) => {
  t.mock.timers.enable({ apis: ['Date'] });
  const gladys = createFakeGladys();
  resetLastTrack();
  t.mock.method(globalThis, 'fetch', feed('Song'));
  const poll = createPoller();
  const device = { external_id: nowPlaying.deviceExternalId(gladys) };
  const cfg = normalizeConfig({ poll_frequency: 120 });
  assert.equal(await poll(gladys, device, cfg), true);
  t.mock.timers.tick(DEVICE_POLL_FREQUENCIES.EVERY_MINUTES);
  assert.equal(await poll(gladys, device, cfg), false);
  t.mock.timers.tick(DEVICE_POLL_FREQUENCIES.EVERY_MINUTES);
  assert.equal(await poll(gladys, device, cfg), true);
});
