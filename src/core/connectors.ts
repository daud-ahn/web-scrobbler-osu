export interface ConnectorMeta {
	label: string;
	matches: string[];
	js: string;
	id: string;
	allFrames?: true;

	/**
	 * true if connector uses blocklist. Connector must implement {@link Connector.getChannelId}
	 */
	usesBlocklist?: true;

	/**
	 * true if website has its own scrobbling system the user needs to be aware of.
	 */
	hasNativeScrobbler?: true;
}

export default <ConnectorMeta[]>[
	{
		label: 'osu! playback bridge',
		matches: ['http://127.0.0.1:*/'],
		js: 'osu-bridge.js',
		id: 'osu-bridge',
	},
	{
		label: 'ARD Sounds',
		matches: ['*://www.ardsounds.de/*'],
		js: 'ardsounds.js',
		id: 'ardsounds',
	},
];
