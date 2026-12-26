/**
 * Scene 6: benefits.
 * "It's lightweight, loads only when enabled, and works with block and classic themes."
 */
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { IN_OUT, OUT, progress } from '../lib/anim';
import { wordFrame } from '../timeline';
import { FONT, LOGO_GRADIENT } from '../theme';

const ICONS = {
	bolt: <path d="M13.5 2.5 L5 13.5 h6 l-1 8 L18.5 10.5 h-6 Z" fill="#fff" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />,
	power: (
		<>
			<path d="M12 3v8" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
			<path d="M6.3 7.3a8 8 0 1 0 11.4 0" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
		</>
	),
	layout: (
		<>
			<rect x="3.5" y="4" width="17" height="16" rx="2.5" fill="none" stroke="#fff" strokeWidth="2.2" />
			<path d="M3.5 9h17M9.5 9v11" fill="none" stroke="#fff" strokeWidth="2.2" />
		</>
	),
};

const CARDS = [
	{ word: 'lightweight', icon: 'bolt', title: 'Lightweight', text: 'No external requests' },
	{ word: 'loads only', icon: 'power', title: 'Loads only when enabled', text: 'No CSS or JS when it is off' },
	{ word: 'block and classic', icon: 'layout', title: 'Works with any theme', text: 'Block and classic themes' },
];

export const Benefits = ( { scene } ) => {
	const frame = useCurrentFrame();
	const [ beat ] = scene.beats;
	const title = progress( frame, 0, 20, OUT );
	const exit = progress( frame, scene.durationInFrames - 12, 12, IN_OUT );

	return (
		<AbsoluteFill style={ { fontFamily: FONT, color: '#fff', opacity: 1 - exit } }>
			<div style={ { position: 'absolute', top: 220, width: '100%', textAlign: 'center', opacity: title, transform: `translateY(${ ( 1 - title ) * 24 }px)` } }>
				<div style={ { fontSize: 22, fontWeight: 700, letterSpacing: 3, opacity: 0.8 } }>BUILT THE WORDPRESS WAY</div>
				<div style={ { fontSize: 72, fontWeight: 800, letterSpacing: -2, marginTop: 8 } }>Light. Fast. Anywhere.</div>
			</div>

			<div style={ { position: 'absolute', top: 470, width: '100%', display: 'flex', justifyContent: 'center', gap: 40 } }>
				{ CARDS.map( ( card ) => {
					const p = progress( frame, wordFrame( beat, card.word ) - 4, 20, OUT );
					return (
						<div
							key={ card.title }
							style={ {
								width: 440,
								height: 300,
								boxSizing: 'border-box',
								padding: 40,
								borderRadius: 24,
								background: 'rgba(255,255,255,0.12)',
								border: '1px solid rgba(255,255,255,0.25)',
								boxShadow: '0 30px 60px rgba(20, 10, 80, 0.3)',
								opacity: p,
								transform: `translateY(${ ( 1 - p ) * 60 }px)`,
							} }
						>
							<div style={ { width: 72, height: 72, borderRadius: 18, background: LOGO_GRADIENT, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.2)' } }>
								<svg width="36" height="36" viewBox="0 0 24 24">{ ICONS[ card.icon ] }</svg>
							</div>
							<div style={ { fontSize: 34, fontWeight: 700, marginTop: 34, letterSpacing: -0.5 } }>{ card.title }</div>
							<div style={ { fontSize: 22, marginTop: 10, opacity: 0.85 } }>{ card.text }</div>
						</div>
					);
				} ) }
			</div>
		</AbsoluteFill>
	);
};
