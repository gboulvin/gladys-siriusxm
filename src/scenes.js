// -----------------------------------------------------------------------------
// Scene actions: operations a scene author places in a scene, declared in the
// manifest `scene_actions` and registered by index.js with `onSceneAction`.
// Scene TRIGGERS are the other direction: see src/devices/nowPlaying.js.
//
// Rules: `fields` arrive resolved; resolve an object of the declared scalar
// `outputs`; a throw fails THIS action only; never fire a scene event from an
// action (a scene bound to it would loop through the integration).
// -----------------------------------------------------------------------------

import { createLogger } from '@gladysassistant/integration-sdk';
import { publishTrackStates } from './devices/nowPlaying.js';
import { fetchNowPlaying } from './siriusxm.js';

const logger = createLogger({ name: 'scenes' });

export const SCENE_ACTIONS = {
  // Reads the channel now and publishes the states (no event: the poller
  // fires `track_changed`), then hands the track to the next scene actions.
  async refresh_now_playing(gladys, { fields, config }) {
    logger.info('Scene action refresh_now_playing');
    const channel = String(fields.channel ?? '').trim() || config.channel;
    const track = await fetchNowPlaying({ ...config, channel });
    // Only the configured channel is what the device shows.
    if (channel === config.channel) {
      await publishTrackStates(gladys, track);
    }
    return { title: track.title, artist: track.artist, playing: track.playing };
  },
};
