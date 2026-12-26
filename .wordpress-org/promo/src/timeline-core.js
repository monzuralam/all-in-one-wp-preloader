/**
 * Timing math shared by the video ( timeline.js ) and the Node scripts.
 */

// Estimated speaking rate when there is no recording yet ( words per second ).
const WORDS_PER_SECOND = 2.6;

// Breathing room after a beat, between scenes, and at the very end ( seconds ).
const PAD_BEAT = 0.3;
const PAD_SCENE = 0.7;
const PAD_END = 1.6;

export function computeTimeline( scenes, segments, fps ) {
	const result = [];
	let frame = 0;
	let index = 0;

	scenes.forEach( ( scene, sceneIndex ) => {
		const sceneFrom = frame;
		const beats = [];

		scene.beats.forEach( ( beat, beatIndex ) => {
			const segment = segments[ index++ ];
			const words = beat.text.split( /\s+/ ).length;
			const speech = segment ? segment.end - segment.start : words / WORDS_PER_SECOND;

			let pad = PAD_BEAT;
			if ( beatIndex === scene.beats.length - 1 ) {
				pad = sceneIndex === scenes.length - 1 ? PAD_END : PAD_SCENE;
			}

			const durationInFrames = Math.round( Math.max( beat.min, speech + pad ) * fps );
			beats.push( {
				...beat,
				from: frame - sceneFrom,
				durationInFrames,
				speechFrames: Math.round( speech * fps ),
				audio: segment ? { start: segment.start, end: segment.end } : null,
			} );
			frame += durationInFrames;
		} );

		result.push( {
			id: scene.id,
			from: sceneFrom,
			durationInFrames: frame - sceneFrom,
			beats,
		} );
	} );

	return { scenes: result, durationInFrames: frame };
}
