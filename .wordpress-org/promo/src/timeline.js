/**
 * Timeline: turns the script + voiceover timings into frame ranges.
 *
 * src/voiceover.json is written by `npm run voiceover:sync`. It holds one
 * speech segment ( start / end seconds in the recording ) per beat. Without it,
 * speech length is estimated from the word count.
 */
import { SCENES } from './script';
import { computeTimeline } from './timeline-core';
import voiceover from './voiceover.json';

export const FPS = 30;

export function buildTimeline( fps = FPS ) {
	const segments = voiceover.segments || [];
	return {
		...computeTimeline( SCENES, segments, fps ),
		audioFile: segments.length ? voiceover.file : null,
	};
}

/**
 * Frame ( scene local ) when a word is spoken inside a beat, estimated from its
 * position in the sentence.
 */
export function wordFrame( beat, word ) {
	const position = beat.text.toLowerCase().indexOf( word.toLowerCase() );
	const fraction = position < 0 ? 0 : position / beat.text.length;
	return beat.from + Math.round( fraction * beat.speechFrames );
}
