import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createFakeGladys } from '@gladysassistant/integration-sdk/testing';
import { nowPlaying, resetLastTrack } from '../src/devices/nowPlaying.js';
import { SCENE_ACTIONS } from '../src/scenes.js';
import { normalizeConfig } from '../src/config.js';

const manifest = JSON.parse(
  await readFile(new URL('../gladys-assistant-integration.json', import.meta.url), 'utf8'),
);
const config = normalizeConfig();

const feed = (title, artist) => async () => ({ ok: true, json: async () => ({ title, artist }) });

test('refresh_now_playing returns exactly the declared outputs, and fires no event', async (t) => {
  t.mock.method(globalThis, 'fetch', feed('Song', 'Band'));
  const gladys = createFakeGladys();
  const result = await SCENE_ACTIONS.refresh_now_playing(gladys, { fields: {}, config });
  const declared = manifest.scene_actions
    .find((a) => a.key === 'refresh_now_playing')
    .outputs.map((o) => o.key);
  assert.deepEqual(Object.keys(result).sort(), [...declared].sort());
  assert.deepEqual(result, { title: 'Song', artist: 'Band', playing: true });
  assert.equal(gladys.fake.sceneEvents.length, 0, 'an action never fires a scene event');
  assert.equal(gladys.fake.lastState(`${nowPlaying.deviceExternalId(gladys)}:title`), 'Song');
});

test('refresh_now_playing on another channel leaves the device alone', async (t) => {
  t.mock.method(globalThis, 'fetch', feed('Other', 'Band'));
  const gladys = createFakeGladys();
  const result = await SCENE_ACTIONS.refresh_now_playing(gladys, {
    fields: { channel: 'octane' },
    config,
  });
  assert.equal(result.title, 'Other');
  assert.equal(gladys.fake.lastState(`${nowPlaying.deviceExternalId(gladys)}:title`), undefined);
});

test('refresh_now_playing fails when the service is down', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => ({ ok: false, status: 500 }));
  await assert.rejects(
    SCENE_ACTIONS.refresh_now_playing(createFakeGladys(), { fields: {}, config }),
    /HTTP 500/,
  );
});

test('the trigger data keys match the manifest fields and variables', async () => {
  resetLastTrack();
  const gladys = createFakeGladys();
  await nowPlaying.onPoll(gladys, config, feed('A', 'X'));
  await nowPlaying.onPoll(gladys, config, feed('B', 'Y'));
  const trigger = manifest.scene_triggers.find((tr) => tr.key === 'track_changed');
  const known = new Set([...trigger.fields, ...trigger.variables].map((f) => f.key));
  const { data } = gladys.fake.sceneEvents[0];
  for (const key of Object.keys(data)) {
    assert.ok(known.has(key) || key === 'device', `undeclared data key ${key}`);
  }
});
