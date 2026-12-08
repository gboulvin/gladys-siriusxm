import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fetchNowPlaying, parseNowPlaying } from '../src/siriusxm.js';

test('parseNowPlaying reads a track, and tolerates missing fields', () => {
  assert.deepEqual(parseNowPlaying({ cut: { title: ' Hey ', artist: 'Queen' } }, 'c'), {
    channel: 'c',
    title: 'Hey',
    artist: 'Queen',
    playing: true,
  });
  assert.deepEqual(parseNowPlaying({}, 'c'), {
    channel: 'c',
    title: '',
    artist: '',
    playing: false,
  });
  assert.equal(parseNowPlaying(null, 'c').playing, false);
});

test('fetchNowPlaying queries the channel and parses the answer', async () => {
  let url;
  const fetchImpl = async (u) => {
    url = u;
    return { ok: true, json: async () => ({ title: 'T', artist: 'A' }) };
  };
  const track = await fetchNowPlaying({ channel: 'a b' }, fetchImpl);
  assert.match(url, /channel=a%20b$/);
  assert.equal(track.title, 'T');
});

test('fetchNowPlaying rejects on an HTTP error', async () => {
  await assert.rejects(
    fetchNowPlaying({ channel: 'x' }, async () => ({ ok: false, status: 503 })),
    /HTTP 503/,
  );
});
