/**
 * Placeholder voiceover with the Windows built-in speech engine ( System.Speech ).
 *
 * Speaks every beat of src/script.js, joins them with the same pauses a real
 * recording should have ( 0.5s between beats, 1s between scenes ) and writes
 * public/voiceover.wav. Then run `npm run voiceover:sync`.
 */
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { SCENES } from '../src/script.js';

const RATE = 44100;
const PAUSE_BEAT = 0.5;
const PAUSE_SCENE = 1.0;
const LEAD = 0.4;
const TAIL = 0.6;

const beats = SCENES.flatMap( ( scene, s ) => scene.beats.map( ( beat, b ) => ( { text: beat.text, sceneEnd: b === scene.beats.length - 1, s } ) ) );
const dir = mkdtempSync( join( tmpdir(), 'ai1wp-vo-' ) );

try {
	writeFileSync( join( dir, 'beats.json' ), JSON.stringify( beats.map( ( beat ) => beat.text ) ), 'utf8' );
	const ps = `
Add-Type -AssemblyName System.Speech
$synth = New-Object System.Speech.Synthesis.SpeechSynthesizer
$female = $synth.GetInstalledVoices() | Where-Object { $_.VoiceInfo.Gender -eq 'Female' } | Select-Object -First 1
if ($female) { $synth.SelectVoice($female.VoiceInfo.Name) }
$synth.Rate = 0
$format = New-Object System.Speech.AudioFormat.SpeechAudioFormatInfo(${ RATE }, [System.Speech.AudioFormat.AudioBitsPerSample]::Sixteen, [System.Speech.AudioFormat.AudioChannel]::Mono)
$texts = Get-Content -Raw -Encoding UTF8 '${ join( dir, 'beats.json' ) }' | ConvertFrom-Json
$i = 0
foreach ($text in $texts) {
  $synth.SetOutputToWaveFile((Join-Path '${ dir }' "beat-$i.wav"), $format)
  $synth.Speak($text)
  $i++
}
$synth.SetOutputToNull()
Write-Output $synth.Voice.Name
`;
	writeFileSync( join( dir, 'tts.ps1' ), ps, 'utf8' );
	const run = spawnSync( 'powershell', [ '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', join( dir, 'tts.ps1' ) ], { encoding: 'utf8' } );
	if ( run.status !== 0 ) {
		throw new Error( run.stderr || 'Speech synthesis failed.' );
	}
	console.log( `Voice: ${ run.stdout.trim() }` );

	const silence = ( seconds ) => Buffer.alloc( Math.round( seconds * RATE ) * 2 );
	const parts = [ silence( LEAD ) ];
	beats.forEach( ( beat, i ) => {
		parts.push( pcm( readFileSync( join( dir, `beat-${ i }.wav` ) ) ) );
		if ( i < beats.length - 1 ) {
			parts.push( silence( beat.sceneEnd ? PAUSE_SCENE : PAUSE_BEAT ) );
		}
	} );
	parts.push( silence( TAIL ) );

	const data = Buffer.concat( parts );
	writeFileSync( new URL( '../public/voiceover.wav', import.meta.url ), wav( data ) );
	console.log( `Wrote public/voiceover.wav ( ${ ( data.length / 2 / RATE ).toFixed( 1 ) }s, ${ beats.length } beats ). Now run: npm run voiceover:sync` );
} finally {
	rmSync( dir, { recursive: true, force: true } );
}

// PCM samples of a 16-bit mono WAV file.
function pcm( buffer ) {
	let offset = 12;
	while ( offset < buffer.length ) {
		const id = buffer.toString( 'ascii', offset, offset + 4 );
		const size = buffer.readUInt32LE( offset + 4 );
		if ( id === 'data' ) {
			return buffer.subarray( offset + 8, offset + 8 + size );
		}
		offset += 8 + size + ( size % 2 );
	}
	throw new Error( 'No data chunk in WAV file.' );
}

function wav( data ) {
	const header = Buffer.alloc( 44 );
	header.write( 'RIFF', 0 );
	header.writeUInt32LE( 36 + data.length, 4 );
	header.write( 'WAVE', 8 );
	header.write( 'fmt ', 12 );
	header.writeUInt32LE( 16, 16 );
	header.writeUInt16LE( 1, 20 );
	header.writeUInt16LE( 1, 22 );
	header.writeUInt32LE( RATE, 24 );
	header.writeUInt32LE( RATE * 2, 28 );
	header.writeUInt16LE( 2, 32 );
	header.writeUInt16LE( 16, 34 );
	header.write( 'data', 36 );
	header.writeUInt32LE( data.length, 40 );
	return Buffer.concat( [ header, data ] );
}
