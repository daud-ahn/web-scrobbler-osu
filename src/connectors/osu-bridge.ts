const selector = '#playback[data-osu-bridge="1"]';
function attempt() {
	const data = document.querySelector<HTMLElement>(selector)?.dataset;
	return data?.attempt && (data.status === 'playing' || data.status === 'paused')
		? data
		: null;
}
Connector.playerSelector = selector;
Connector.getArtist = () => attempt()?.artist;
Connector.getTrack = () => attempt()?.title;
Connector.getUniqueID = () => attempt()?.attempt;
Connector.getDuration = () => Number(attempt()?.durationMs || 0) / 1000;
Connector.getCurrentTime = () => Number(attempt()?.positionMs || 0) / 1000;
Connector.isPlaying = () => attempt()?.status === 'playing';

export {};
