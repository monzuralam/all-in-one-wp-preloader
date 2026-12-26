/**
 * Write out/promo.srt: one caption per beat, timed to where its voiceover
 * plays in the rendered video ( same timeline and audio margins as Promo.jsx ).
 *
 * Usage: npm run subtitles
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { SCENES } from '../src/script.js';
import { computeTimeline } from '../src/timeline-core.js';

const FPS = 30;
const AUDIO_PRE = 0.05;
const HOLD = 0.5;

const voiceover = JSON.parse( readFileSync( new URL( '../src/voiceover.json', import.meta.url ), 'utf8' ) );
const timeline = computeTimeline( SCENES, voiceover.segments || [], FPS );

const beats = timeline.scenes.flatMap( ( scene ) =>
	scene.beats.map( ( beat ) => {
		const from = ( scene.from + beat.from ) / FPS;
		// The recording starts a little before the segment, so speech starts a little after the beat.
		const lead = beat.audio ? beat.audio.start - Math.max( 0, Math.round( ( beat.audio.start - AUDIO_PRE ) * FPS ) ) / FPS : 0;
		return { text: beat.text, start: from + lead, speech: beat.speechFrames / FPS, next: from + beat.durationInFrames / FPS };
	} )
);

const srt = beats
	.map( ( beat, i ) => {
		const end = Math.min( beat.next, beat.start + beat.speech + HOLD );
		return `${ i + 1 }\n${ stamp( beat.start ) } --> ${ stamp( end ) }\n${ beat.text }\n`;
	} )
	.join( '\n' );

mkdirSync( new URL( '../out/', import.meta.url ), { recursive: true } );
writeFileSync( new URL( '../out/promo.srt', import.meta.url ), srt );
console.log( `Wrote out/promo.srt ( ${ beats.length } captions )` );

function stamp( seconds ) {
	const ms = Math.round( seconds * 1000 );
	const pad = ( n, size = 2 ) => String( n ).padStart( size, '0' );
	return `${ pad( Math.floor( ms / 3600000 ) ) }:${ pad( Math.floor( ms / 60000 ) % 60 ) }:${ pad( Math.floor( ms / 1000 ) % 60 ) },${ pad( ms % 1000, 3 ) }`;
}
