// -----------------------------------------------------------------------------
// Device type: SIRIUSXM CHANNEL. Read-only "now playing" of one channel,
// refreshed by polling. A track change also fires the `track_changed` scene
// trigger declared in the manifest.
// -----------------------------------------------------------------------------

import {
  createLogger,
  DEVICE_FEATURE_CATEGORIES,
  DEVICE_FEATURE_TYPES,
  DEVICE_POLL_FREQUENCIES,
  MUSIC_PLAYBACK_STATE,
} from '@gladysassistant/integration-sdk';
import { fetchNowPlaying } from '../siriusxm.js';

const DEVICE_TYPE = 'channel';
const logger = createLogger({ name: DEVICE_TYPE });

// Platform id of the device: the SiriusXM account is one logical player, so the
// id is fixed (the channel is a setting, not an identity: changing it must not
// orphan the history and the dashboards).
const PLATFORM_DEVICE_ID = 'player';

const FEATURE = { PLAYBACK: 'playback_state', TITLE: 'title', ARTIST: 'artist' };

// Scene trigger key, as declared in the manifest. Keys are forever.
export const TRACK_CHANGED_TRIGGER = 'track_changed';

// Last track seen by the poller, to fire the trigger on a CHANGE only.
let lastTrackKey = null;

export function resetLastTrack() {
  lastTrackKey = null;
}

export const nowPlaying = {
  key: DEVICE_TYPE,
  sceneTriggers: [TRACK_CHANGED_TRIGGER],

  deviceExternalId(gladys) {
    return gladys.externalIds(DEVICE_TYPE, PLATFORM_DEVICE_ID).device;
  },

  buildDevice(gladys) {
    const ids = gladys.externalIds(DEVICE_TYPE, PLATFORM_DEVICE_ID);
    const base = {
      category: DEVICE_FEATURE_CATEGORIES.MUSIC,
      read_only: true,
      has_feedback: false,
    };
    return {
      name: 'SiriusXM',
      external_id: ids.device,
      should_poll: true,
      poll_frequency: DEVICE_POLL_FREQUENCIES.EVERY_MINUTES,
      features: [
        {
          ...base,
          name: 'Playback',
          external_id: ids.feature(FEATURE.PLAYBACK),
          type: DEVICE_FEATURE_TYPES.MUSIC.PLAYBACK_STATE,
          min: MUSIC_PLAYBACK_STATE.PAUSED,
          max: MUSIC_PLAYBACK_STATE.BUFFERING,
        },
        {
          ...base,
          name: 'Title',
          external_id: ids.feature(FEATURE.TITLE),
          type: DEVICE_FEATURE_TYPES.MUSIC.TITLE,
          min: 0,
          max: 0,
        },
        {
          ...base,
          name: 'Artist',
          external_id: ids.feature(FEATURE.ARTIST),
          type: DEVICE_FEATURE_TYPES.MUSIC.ARTIST,
          min: 0,
          max: 0,
        },
      ],
    };
  },

  async onPoll(gladys, config, fetchImpl) {
    const track = await fetchNowPlaying(config, fetchImpl);
    await publishTrack(gladys, track);
    return track;
  },
};

/** Publish a track as the states of the device, without any scene event. */
export async function publishTrackStates(gladys, track) {
  await gladys.publishNowPlaying(nowPlaying.deviceExternalId(gladys), {
    playback_state: track.playing ? MUSIC_PLAYBACK_STATE.PLAYING : MUSIC_PLAYBACK_STATE.IDLE,
    title: track.title,
    artist: track.artist,
  });
}

/**
 * Publish a track as the states of the device, and fire `track_changed` when
 * it differs from the previous poll. Only the poller calls it: a scene action
 * must never fire an event itself (a scene bound to it would loop).
 */
export async function publishTrack(gladys, track) {
  const device = nowPlaying.deviceExternalId(gladys);
  await publishTrackStates(gladys, track);
  const key = `${track.channel}|${track.artist}|${track.title}`;
  const changed = lastTrackKey !== null && key !== lastTrackKey && track.playing;
  lastTrackKey = key;
  if (changed) {
    logger.info(`Track changed: ${track.artist} - ${track.title}`);
    await gladys.publishSceneEvent(TRACK_CHANGED_TRIGGER, {
      device,
      channel: track.channel,
      title: track.title,
      artist: track.artist,
    });
  }
}
