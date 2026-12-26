/**
 * Animation helpers. Everything is driven by the frame number, never by the
 * clock, so every render is identical.
 */
import { Easing, interpolate } from 'remotion';

// Easings used by the plugin's CSS ( assets/css/style.css ).
export const CSS_EASE = Easing.bezier( 0.25, 0.1, 0.25, 1 );
export const CSS_EASE_IN_OUT = Easing.bezier( 0.42, 0, 0.58, 1 );
export const QUINT = Easing.bezier( 0.86, 0, 0.07, 1 );
export const QUINT_09 = Easing.bezier( 0.86, 0, 0.09, 1 );
export const RIPPLE = Easing.bezier( 0, 0.2, 0.8, 1 );

// Motion design easings for the video itself.
export const OUT = Easing.bezier( 0.16, 1, 0.3, 1 );
export const IN_OUT = Easing.bezier( 0.65, 0, 0.35, 1 );

export const clamp = ( value, min = 0, max = 1 ) => Math.min( max, Math.max( min, value ) );

/**
 * 0..1 progress between two frames.
 */
export function progress( frame, start, duration, easing = OUT ) {
	if ( duration <= 0 ) {
		return frame >= start ? 1 : 0;
	}
	return interpolate( frame, [ start, start + duration ], [ 0, 1 ], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
		easing,
	} );
}

/**
 * Eased progress of a CSS transition that started `elapsed` seconds ago.
 */
export function transition( elapsed, duration, easing, delay = 0 ) {
	if ( elapsed === null || elapsed === undefined ) {
		return 0;
	}
	return easing( clamp( ( elapsed - delay ) / duration ) );
}

/**
 * Position ( 0..1 ) inside an infinite CSS animation cycle.
 */
export function cycle( seconds, duration, delay = 0 ) {
	const x = ( seconds - delay ) / duration;
	return x < 0 ? 0 : x - Math.floor( x );
}

/**
 * CSS style keyframes: stops is [ [ offset, value ], ... ], easing per segment.
 */
export function keyframes( p, stops, easing ) {
	for ( let i = 0; i < stops.length - 1; i++ ) {
		const [ o1, v1 ] = stops[ i ];
		const [ o2, v2 ] = stops[ i + 1 ];
		if ( p <= o2 ) {
			const local = o2 === o1 ? 1 : clamp( ( p - o1 ) / ( o2 - o1 ) );
			return v1 + ( v2 - v1 ) * ( easing ? easing( local ) : local );
		}
	}
	return stops[ stops.length - 1 ][ 1 ];
}

/**
 * Typewriter: visible part of a string.
 */
export function typed( text, frame, start, framesPerChar = 2 ) {
	const count = Math.floor( clamp( ( frame - start ) / framesPerChar, 0, text.length ) );
	return text.slice( 0, count );
}
