# SiriusXM

Satellite radio: see what your SiriusXM channel plays.

## Installation

1. In Gladys, open **Integrations**, then the external integrations store.
2. Search for **SiriusXM** and click **Install**.
3. Wait for the container to start: the integration shows up in the list.

## Configuration

Open the **Configuration** tab and fill in:

- **Channel**: the identifier of the SiriusXM channel to follow (default `siriusxmhits1`).
- **Refresh interval**: how often the current track is read, in seconds (60 to 3600).

The integration reads the SiriusXM cloud: it needs an Internet connection and works worldwide, wherever the service is reachable. No account is requested.

## Usage

Go to **Discovery**, add the **SiriusXM** device: it exposes the playback state, the title and the artist of the channel (read only).

## Scenes and dashboards

- **Trigger** _Track changed_: fires when the channel starts a new track. Optional filter on the artist; variables `title`, `artist` and `channel`.
- **Action** _Read now playing_: reads the current track of a channel (the configured one by default) and returns `title`, `artist` and `playing` to the next actions.
- **Widget** _Now playing_: title, artist, channel and a refresh button.

## Help

A question or a problem? Ask on the [Gladys community forum](https://community.gladysassistant.com) or open an issue on the [GitHub repository](https://github.com/gboulvin/gladys-siriusxm/issues).
