/**
 * Scene 7: call to action.
 * "All-in-One WP Preloader. Free on WordPress.org. Give every visit a great first impression."
 */
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { PluginIcon } from '../components/Logo';
import { IN_OUT, OUT, progress, typed } from '../lib/anim';
import { COLORS, FONT } from '../theme';

const NAME = 'All-in-One WP Preloader';

export const Cta = ( { scene } ) => {
	const frame = useCurrentFrame();
	const [ name, free, tagline ] = scene.beats;

	const icon = progress( frame, 0, 24, OUT );
	const title = progress( frame, 6, 22, OUT );
	const search = progress( frame, free.from, 20, OUT );
	const query = typed( NAME, frame, free.from + 10, 1.1 );
	const caret = Math.floor( frame / 15 ) % 2 === 0;
	const line = progress( frame, tagline.from, 22, OUT );
	const fadeOut = progress( frame, scene.durationInFrames - 15, 15, IN_OUT );

	return (
		<AbsoluteFill style={ { fontFamily: FONT, color: '#fff' } }>
			<div style={ { position: 'absolute', left: 960 - 80, top: 150, opacity: icon, transform: `scale(${ 0.6 + icon * 0.4 })`, filter: 'drop-shadow(0 30px 60px rgba(20, 10, 80, 0.45))' } }>
				<PluginIcon size={ 160 } spin={ ( frame / 30 ) * 220 } />
			</div>
			<div style={ { position: 'absolute', top: 350, width: '100%', textAlign: 'center', fontSize: 84, fontWeight: 800, letterSpacing: -2.5, opacity: title, transform: `translateY(${ ( 1 - title ) * 30 }px)` } }>
				{ NAME }
			</div>

			{ /* Free on WordPress.org + search box */ }
			<div style={ { position: 'absolute', top: 500, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26, opacity: search, transform: `translateY(${ ( 1 - search ) * 30 }px)` } }>
				<div style={ { padding: '10px 26px', borderRadius: 40, background: '#fff', color: COLORS.blue, fontSize: 28, fontWeight: 800, letterSpacing: 0.5 } }>
					FREE ON WORDPRESS.ORG
				</div>
				<div style={ { width: 820, height: 84, borderRadius: 42, background: 'rgba(255,255,255,0.95)', boxShadow: '0 25px 60px rgba(20, 10, 80, 0.35)', display: 'flex', alignItems: 'center', gap: 20, padding: '0 34px', boxSizing: 'border-box', color: COLORS.ink, fontSize: 32, fontWeight: 500 } }>
					<svg width="32" height="32" viewBox="0 0 24 24">
						<circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="#757575" strokeWidth="2.4" />
						<path d="M15.5 15.5L21 21" stroke="#757575" strokeWidth="2.4" strokeLinecap="round" />
					</svg>
					<span>
						{ query }
						<span style={ { opacity: caret ? 1 : 0, color: COLORS.blue } }>|</span>
					</span>
				</div>
			</div>

			<div style={ { position: 'absolute', top: 800, width: '100%', textAlign: 'center', fontSize: 44, fontWeight: 600, opacity: line, transform: `translateY(${ interpolate( line, [ 0, 1 ], [ 30, 0 ] ) }px)` } }>
				Give every visit a great first impression.
			</div>

			<AbsoluteFill style={ { background: COLORS.night, opacity: fadeOut } } />
		</AbsoluteFill>
	);
};
