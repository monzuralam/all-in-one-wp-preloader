/**
 * Print scene and beat timings ( frames and seconds ).
 */
import { readFileSync } from 'node:fs';
import { SCENES } from '../src/script.js';
import { computeTimeline } from '../src/timeline-core.js';

const FPS = 30;
const voiceover = JSON.parse( readFileSync( new URL( '../src/voiceover.json', import.meta.url ), 'utf8' ) );
const timeline = computeTimeline( SCENES, voiceover.segments || [], FPS );

for ( const scene of timeline.scenes ) {
	console.log( `${ scene.id.padEnd( 10 ) } frame ${ String( scene.from ).padStart( 4 ) }  ${ ( scene.from / FPS ).toFixed( 1 ).padStart( 5 ) }s  ( ${ ( scene.durationInFrames / FPS ).toFixed( 1 ) }s )` );
	for ( const beat of scene.beats ) {
		console.log( `             ${ String( scene.from + beat.from ).padStart( 4 ) }  ${ beat.text }` );
	}
}
console.log( `total      ${ timeline.durationInFrames } frames, ${ ( timeline.durationInFrames / FPS ).toFixed( 1 ) }s` );
