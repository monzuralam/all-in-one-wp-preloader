import { interpolate } from 'remotion';
import { IN_OUT, clamp } from '../lib/anim';

/**
 * Animated mouse cursor.
 *
 * points: [ { frame, x, y, click? } ] in the parent's coordinates. The cursor
 * glides between points and shows a ripple on clicks.
 */
export const Cursor = ( { frame, points, scale = 1 } ) => {
	if ( ! points.length ) {
		return null;
	}

	let x = points[ 0 ].x;
	let y = points[ 0 ].y;
	for ( let i = 0; i < points.length - 1; i++ ) {
		const a = points[ i ];
		const b = points[ i + 1 ];
		if ( frame >= a.frame && frame <= b.frame ) {
			const p = interpolate( frame, [ a.frame, b.frame ], [ 0, 1 ], { easing: IN_OUT } );
			x = a.x + ( b.x - a.x ) * p;
			y = a.y + ( b.y - a.y ) * p;
		}
	}
	const last = points[ points.length - 1 ];
	if ( frame > last.frame ) {
		x = last.x;
		y = last.y;
	}

	// Click: press ( shrink ) and ripple during 12 frames after a click point.
	let press = 0;
	let ripple = null;
	points.forEach( ( point ) => {
		if ( point.click ) {
			const t = frame - point.frame;
			if ( t >= 0 && t < 14 ) {
				press = Math.max( press, 1 - Math.abs( t - 3 ) / 4 );
				ripple = clamp( t / 14 );
			}
		}
	} );

	return (
		<div style={ { position: 'absolute', left: 0, top: 0, transform: `translate(${ x }px, ${ y }px)`, zIndex: 50, pointerEvents: 'none' } }>
			{ ripple !== null && (
				<div
					style={ {
						position: 'absolute',
						left: -22 * scale,
						top: -22 * scale,
						width: 44 * scale,
						height: 44 * scale,
						borderRadius: '50%',
						border: `${ 3 * scale }px solid rgba(56, 88, 233, ${ 0.7 * ( 1 - ripple ) })`,
						transform: `scale(${ interpolate( ripple, [ 0, 1 ], [ 0.3, 1.4 ] ) })`,
					} }
				/>
			) }
			<svg
				width={ 28 * scale }
				height={ 28 * scale }
				viewBox="0 0 28 28"
				style={ { transform: `scale(${ 1 - press * 0.15 })`, transformOrigin: '4px 4px', filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.3))' } }
			>
				<path d="M4 2 L4 22 L9.5 17 L13 25 L16.5 23.5 L13 15.5 L20.5 15.5 Z" fill="#111" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
			</svg>
		</div>
	);
};
