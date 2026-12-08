// -----------------------------------------------------------------------------
// Dashboard widget: what the configured SiriusXM channel plays. The content is
// declarative (the core renders it); the tiles are bound to the device
// features, so they follow the published states live.
// -----------------------------------------------------------------------------

import { createLogger, WIDGET_COLORS } from '@gladysassistant/integration-sdk';
import { nowPlaying, publishTrackStates } from './devices/nowPlaying.js';
import { fetchNowPlaying } from './siriusxm.js';

const logger = createLogger({ name: 'widgets' });

export const NOW_PLAYING_WIDGET = 'now_playing';
const ACTIONS = { REFRESH: 'refresh' };

function featureId(gladys, type) {
  return nowPlaying.buildDevice(gladys).features.find((f) => f.type === type).external_id;
}

export const WIDGETS = {
  [NOW_PLAYING_WIDGET]: {
    async get(gladys, { config }) {
      logger.debug(`onWidgetGet <- ${NOW_PLAYING_WIDGET}`);
      return {
        // The channel only changes with the config, which nudges the widget.
        ttl_seconds: 300,
        components: [
          {
            type: 'value',
            label: { en: 'Title', fr: 'Titre', de: 'Titel', es: 'Título' },
            icon: 'music',
            device_feature: featureId(gladys, 'title'),
          },
          {
            type: 'value',
            label: { en: 'Artist', fr: 'Artiste', de: 'Künstler', es: 'Artista' },
            icon: 'user',
            device_feature: featureId(gladys, 'artist'),
          },
          {
            type: 'status',
            items: [
              {
                label: { en: 'Channel', fr: 'Chaîne', de: 'Sender', es: 'Canal' },
                icon: 'radio',
                value: config.channel,
                color: WIDGET_COLORS.NEUTRAL,
              },
            ],
          },
          {
            type: 'button',
            label: { en: 'Refresh', fr: 'Actualiser', de: 'Aktualisieren', es: 'Actualizar' },
            icon: 'refresh-cw',
            style: 'secondary',
            action: { key: ACTIONS.REFRESH },
          },
        ],
      };
    },

    async action(gladys, { actionKey, config }) {
      logger.info(`onWidgetAction <- ${NOW_PLAYING_WIDGET}.${actionKey}`);
      if (actionKey === ACTIONS.REFRESH) {
        const track = await fetchNowPlaying(config);
        await publishTrackStates(gladys, track);
        return {
          en: 'Now playing refreshed.',
          fr: 'Lecture en cours actualisée.',
          de: 'Aktuelle Wiedergabe aktualisiert.',
          es: 'Reproducción actual actualizada.',
        };
      }
      throw new Error(`Unknown widget action: ${actionKey}`);
    },
  },
};

/** Ask the core to re-pull every widget now instead of waiting for the TTL. */
export function refreshWidgets(gladys) {
  for (const key of Object.keys(WIDGETS)) {
    gladys.requestWidgetRefresh(key);
  }
}
