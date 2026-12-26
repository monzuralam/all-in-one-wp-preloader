/**
 * Scene 3: brand reveal.
 * "Meet All-in-One WP Preloader. A beautiful loading screen for your WordPress site."
 */
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { PluginIcon } from '../components/Logo';
import { IN_OUT, OUT, progress } from '../lib/anim';
import { wordFrame } from '../timeline';
import { FONT } from '../theme';

const TITLE = [ 'All-in-One', 'WP', 'Preloader' ];

export const Brand = ( { scene } ) => {
	const frame = useCurrentFrame();
	const [ meet, tagline ] = scene.beats;
	const titleAt = wordFrame( meet, 'All-in-One' );

	const icon = progress( frame, 2, 26, OUT );
	const draw = progress( frame, 6, 30, IN_OUT );
	const spin = ( frame / 30 ) * 220;
	// Icon starts centered and moves up as the title arrives.
	const lift = progress( frame, titleAt - 4, 22, OUT );

	const exit = progress( frame, scene.durationInFrames - 14, 14, IN_OUT );

	return (
		<AbsoluteFill style={ { fontFamily: FONT, color: '#fff', opacity: 1 - exit, transform: `scale(${ 1 + exit * 0.06 })` } }>
			<div
				style={ {
					position: 'absolute',
					left: 960 - 110,
					top: interpolate( lift, [ 0, 1 ], [ 540 - 110, 250 - 110 ] ),
					transform: `scale(${ 0.5 + icon * 0.5 })`,
					opacity: icon,
					filter: 'drop-shadow(0 30px 60px rgba(20, 10, 80, 0.45))',
				} }
			>
				<PluginIcon size={ 220 } draw={ draw } spin={ spin } />
			</div>

			<div style={ { position: 'absolute', top: 430, width: '100%', display: 'flex', justifyContent: 'center', gap: 28 } }>
				{ TITLE.map( ( word, i ) => {
					const p = progress( frame, titleAt + i * 4, 20, OUT );
					return (
						<div key={ word } style={ { overflow: 'hidden', paddingBottom: 8 } }>
							<div style={ { fontSize: 104, fontWeight: 800, letterSpacing: -3, transform: `translateY(${ ( 1 - p ) * 110 }%)`, opacity: p } }>
								{ word }
							</div>
						</div>
					);
				} ) }
			</div>

			{ ( () => {
				const p = progress( frame, tagline.from, 22, OUT );
				return (
					<div style={ { position: 'absolute', top: 600, width: '100%', textAlign: 'center', fontSize: 40, fontWeight: 500, opacity: p * 0.9, transform: `translateY(${ ( 1 - p ) * 30 }px)` } }>
						A beautiful loading screen for your WordPress site.
					</div>
				);
			} )() }
		</AbsoluteFill>
	);
};
