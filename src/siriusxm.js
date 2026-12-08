// -----------------------------------------------------------------------------
// SiriusXM client (cloud). Reads what a channel is playing right now.
//
// SiriusXM publishes no official public API: the endpoint below is the
// unofficial now-playing feed. It is isolated in this file so a change on the
// service side only touches `NOW_PLAYING_URL` and `parseNowPlaying`.
// Tests inject `fetchImpl`: they never touch the network.
// -----------------------------------------------------------------------------

export const NOW_PLAYING_URL = 'https://www.siriusxm.com/player/nowplaying';

const REQUEST_TIMEOUT_MS = 10_000;

/**
 * Normalize the payload of the feed. Tolerant on purpose: a missing field
 * becomes an empty string, never `undefined`, so the states are always texts.
 * @param {any} payload parsed JSON
 * @param {string} channel channel id
 */
export function parseNowPlaying(payload, channel) {
  const cut = payload?.cut ?? payload?.nowPlaying ?? payload ?? {};
  const title = String(cut.title ?? cut.song ?? '').trim();
  const artist = String(cut.artist ?? '').trim();
  return { channel, title, artist, playing: title !== '' };
}

/**
 * Fetch the current track of a channel.
 * @param {{ channel: string }} config
 * @param {typeof fetch} [fetchImpl]
 */
export async function fetchNowPlaying(config, fetchImpl = globalThis.fetch) {
  const url = `${NOW_PLAYING_URL}?channel=${encodeURIComponent(config.channel)}`;
  const response = await fetchImpl(url, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  if (!response.ok) {
    throw new Error(`SiriusXM answered HTTP ${response.status}`);
  }
  return parseNowPlaying(await response.json(), config.channel);
}
