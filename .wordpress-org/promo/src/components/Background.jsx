import { AbsoluteFill } from 'remotion';
import { COLORS, GRADIENT } from '../theme';

/**
 * Animated backdrop: slow drifting light blobs over a dark or brand gradient.
 * `brand` ( 0..1 ) blends from the dark intro look to the brand gradient.
 */
export const Background = ( { frame, brand = 1 } ) => {
	const t = frame / 30;
	const blob = ( x, y, r, speed, phase, alpha ) => {
		const dx = Math.sin( t * speed + phase ) * 60;
		const dy = Math.cos( t * speed * 0.8 + phase ) * 40;
		return (
			<div
				style={ {
					position: 'absolute',
					left: x - r + dx,
					top: y - r + dy,
					width: r * 2,
					height: r * 2,
					borderRadius: '50%',
					background: `radial-gradient(circle, rgba(255,255,255,${ alpha }) 0%, rgba(255,255,255,0) 70%)`,
				} }
			/>
		);
	};

	return (
		<AbsoluteFill style={ { background: `radial-gradient(ellipse at 30% 20%, #1c2160 0%, ${ COLORS.night } 70%)` } }>
			<AbsoluteFill style={ { background: GRADIENT, opacity: brand } } />
			{ blob( 1650, 120, 520, 0.35, 0, 0.12 ) }
			{ blob( 200, 980, 460, 0.3, 2, 0.1 ) }
			{ blob( 960, 540, 700, 0.2, 4, 0.05 ) }
		</AbsoluteFill>
	);
};
