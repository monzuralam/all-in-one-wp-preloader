/**
 * Sync the video to a voiceover recording.
 *
 * Finds the pauses in the recording with ffmpeg's silencedetect, splits it at
 * the longest pauses into one segment per beat of src/script.js, and writes
 * src/voiceover.json. The video then times every scene and beat to the voice.
 *
 * Usage:
 *   npm run voiceover:sync                         ( uses public/voiceover.wav )
 *   npm run voiceover:sync -- path/to/my-vo.mp3    ( copies it into public/ )
 *   npm run voiceover:sync -- my-vo.mp3 --noise=-35 --min-silence=0.3
 *
 * --noise        Silence threshold in dB ( default -38 ). Raise it ( e.g. -32 ) for a noisy room.
 * --min-silence  Shortest pause that counts, in seconds ( default 0.25 ).
 */
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, writeFileSync } from 'node:fs';
import { basename, extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SCENES } from '../src/script.js';

const root = fileURLToPath( new URL( '..', import.meta.url ) );
const args = process.argv.slice( 2 );
const option = ( name, fallback ) => {
	const arg = args.find( ( a ) => a.startsWith( `--${ name }=` ) );
	return arg ? Number( arg.split( '=' )[ 1 ] ) : fallback;
};
const noise = option( 'noise', -38 );
const minSilence = option( 'min-silence', 0.25 );

// Recording: copy it into public/ so the video can load it.
const input = args.find( ( a ) => ! a.startsWith( '--' ) );
let file = 'voiceover.wav';
if ( input ) {
	file = `voiceover${ extname( input ).toLowerCase() }`;
	if ( resolve( input ) !== resolve( root, 'public', file ) ) {
		copyFileSync( input, resolve( root, 'public', file ) );
		console.log( `Copied ${ basename( input ) } to public/${ file }` );
	}
}
const audio = resolve( root, 'public', file );
if ( ! existsSync( audio ) ) {
	console.error( `No recording found at public/${ file }. Pass the file: npm run voiceover:sync -- path/to/voiceover.wav` );
	process.exit( 1 );
}

// Detect silences.
const run = spawnSync( 'npx', [ 'remotion', 'ffmpeg', '-hide_banner', '-nostats', '-i', `"${ audio }"`, '-af', `silencedetect=noise=${ noise }dB:d=${ minSilence }`, '-f', 'null', '-' ], { cwd: root, shell: true, encoding: 'utf8' } );
const log = `${ run.stdout }\n${ run.stderr }`;
const duration = parseDuration( log );
if ( ! duration ) {
	console.error( 'Could not read the recording with ffmpeg.\n' + log.slice( -800 ) );
	process.exit( 1 );
}

const silences = [];
let start = null;
for ( const line of log.split( /\r?\n/ ) ) {
	const s = line.match( /silence_start: ([\d.]+)/ );
	const e = line.match( /silence_end: ([\d.]+)/ );
	if ( s ) {
		start = Number( s[ 1 ] );
	}
	if ( e && start !== null ) {
		silences.push( { start, end: Number( e[ 1 ] ) } );
		start = null;
	}
}
if ( start !== null ) {
	silences.push( { start, end: duration } );
}

const EDGE = 0.02;
const speechStart = silences.length && silences[ 0 ].start <= EDGE ? silences[ 0 ].end : 0;
const last = silences[ silences.length - 1 ];
const speechEnd = last && last.end >= duration - EDGE ? last.start : duration;
const gaps = silences.filter( ( g ) => g.start > speechStart && g.end < speechEnd );

// One segment per beat: split at the longest pauses.
const beats = SCENES.flatMap( ( scene ) => scene.beats.map( ( beat ) => ( { scene: scene.id, text: beat.text } ) ) );
const needed = beats.length - 1;
if ( gaps.length < needed ) {
	console.error( `Found ${ gaps.length + 1 } spoken parts, but the script has ${ beats.length } beats.` );
	console.error( 'Pause about half a second between sentences and 1 second between scenes, or try --noise=-32 / --min-silence=0.2.' );
	process.exit( 1 );
}
const ranked = [ ...gaps ].sort( ( a, b ) => b.end - b.start - ( a.end - a.start ) );
const cuts = ranked.slice( 0, needed ).sort( ( a, b ) => a.start - b.start );

const segments = beats.map( ( beat, i ) => ( {
	start: round( i === 0 ? speechStart : cuts[ i - 1 ].end ),
	end: round( i === beats.length - 1 ? speechEnd : cuts[ i ].start ),
} ) );

writeFileSync( resolve( root, 'src/voiceover.json' ), JSON.stringify( { file, segments }, null, '\t' ) + '\n' );

// Report.
console.log( `\nRecording: public/${ file } ( ${ duration.toFixed( 1 ) }s )\n` );
let scene = '';
beats.forEach( ( beat, i ) => {
	if ( beat.scene !== scene ) {
		scene = beat.scene;
		console.log( `  ${ scene }` );
	}
	const seg = segments[ i ];
	console.log( `    ${ seg.start.toFixed( 2 ).padStart( 6 ) } - ${ seg.end.toFixed( 2 ).padStart( 6 ) }  ${ beat.text }` );
} );

const shortestCut = cuts.reduce( ( min, g ) => Math.min( min, g.end - g.start ), Infinity );
const longestKept = ranked.slice( needed ).reduce( ( max, g ) => Math.max( max, g.end - g.start ), 0 );
if ( longestKept && shortestCut < longestKept * 1.25 ) {
	console.warn( `\nWarning: some pauses inside sentences ( ${ longestKept.toFixed( 2 ) }s ) are almost as long as pauses between them ( ${ shortestCut.toFixed( 2 ) }s ).` );
	console.warn( 'Check the list above. If a line is split wrong, re-record with clearer pauses between sentences.' );
}
console.log( '\nWrote src/voiceover.json. Preview with: npm run studio' );

function parseDuration( text ) {
	const m = text.match( /Duration: (\d+):(\d+):([\d.]+)/ );
	return m ? Number( m[ 1 ] ) * 3600 + Number( m[ 2 ] ) * 60 + Number( m[ 3 ] ) : 0;
}

function round( value ) {
	return Math.round( value * 1000 ) / 1000;
}
