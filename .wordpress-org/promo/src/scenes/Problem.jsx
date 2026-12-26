/**
 * Scene 2: what a messy load feels like.
 * "Half-loaded pages, jumping layouts, flashing images. It makes your site feel broken."
 */
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Browser } from '../components/Browser';
import { DemoSite } from '../components/DemoSite';
import { IN_OUT, OUT, progress } from '../lib/anim';
import { wordFrame } from '../timeline';
import { FONT, GRADIENT, SITE } from '../theme';
import { BROWSER_BOX } from './Hook';

const Chip = ( { frame, start, text, style } ) => {
	const p = progress( frame, start, 16, OUT );
	return (
		<div
			style={ {
				position: 'absolute',
				display: 'flex',
				alignItems: 'center',
				gap: 12,
				padding: '16px 26px',
				borderRadius: 40,
				background: 'rgba(15, 17, 45, 0.82)',
				border: '1px solid rgba(255,255,255,0.12)',
				color: '#fff',
				fontFamily: FONT,
				fontSize: 30,
				fontWeight: 600,
				boxShadow: '0 20px 50px rgba(0,0,0,0.35)',
				opacity: p,
				transform: `translateY(${ ( 1 - p ) * 30 }px) scale(${ 0.85 + p * 0.15 })`,
				...style,
			} }
		>
			<span style={ { width: 14, height: 14, borderRadius: '50%', background: '#ff5f57', boxShadow: '0 0 14px #ff5f57' } } />
			{ text }
		</div>
	);
};

export const Problem = ( { scene } ) => {
	const frame = useCurrentFrame();
	const [ list, broken ] = scene.beats;

	const half = wordFrame( list, 'Half-loaded' );
	const jumping = wordFrame( list, 'jumping' );
	const flashing = wordFrame( list, 'flashing' );
	const glitch = wordFrame( broken, 'broken' );

	// Half-loaded: cards and image are missing until "jumping layouts".
	const cardsIn = progress( frame, jumping, 3, OUT );
	// Jumping: decaying shake once the cards arrive.
	const since = frame - jumping;
	const jitter = since > 0 && since < 30 ? Math.sin( since * 1.3 ) * 34 * Math.exp( -since / 10 ) : 0;
	// Flashing: image flickers.
	const flick = frame - flashing;
	const flash = frame < flashing ? 0 : flick < 24 ? ( Math.floor( flick / 3 ) % 2 ? 0.15 : 1 ) : 1;

	const load = {
		show: { nav: 1, heading: 1, text: frame < half ? 0.4 : 1, cards: cardsIn, image: frame < flashing ? 0 : 1 },
		imageSize: 1,
		jitter,
		flash,
	};

	// "broken": RGB split + shake + red tint.
	const g = frame - glitch;
	const glitching = g >= 0 && g < 14;
	const shake = glitching ? Math.sin( g * 2.7 ) * 18 : 0;
	const tint = glitching ? 0.35 * ( 1 - g / 14 ) : 0;

	// Exit: brand gradient grows from the center.
	const exitStart = scene.durationInFrames - 18;
	const reveal = progress( frame, exitStart, 18, IN_OUT );

	const site = ( extra ) => (
		<Browser width={ BROWSER_BOX.width } height={ BROWSER_BOX.height } url={ SITE.url }>
			<DemoSite load={ load } />
			{ extra }
		</Browser>
	);

	return (
		<AbsoluteFill>
			<div style={ { position: 'absolute', ...BROWSER_BOX, transform: `translateX(${ shake }px) scale(1.03)` } }>
				{ site() }
				{ glitching && (
					<>
						<div style={ { position: 'absolute', inset: 0, transform: 'translateX(-10px)', mixBlendMode: 'screen', opacity: 0.6, filter: 'sepia(1) saturate(8) hue-rotate(-50deg)' } }>{ site() }</div>
						<div style={ { position: 'absolute', inset: 0, transform: 'translateX(10px)', mixBlendMode: 'screen', opacity: 0.6, filter: 'sepia(1) saturate(8) hue-rotate(150deg)' } }>{ site() }</div>
					</>
				) }
			</div>
			<AbsoluteFill style={ { background: 'radial-gradient(ellipse at center, rgba(255,0,0,0) 40%, rgba(255,40,60,1) 100%)', opacity: tint } } />

			<Chip frame={ frame } start={ half } text="Half-loaded pages" style={ { left: 90, top: 16 } } />
			<Chip frame={ frame } start={ jumping } text="Jumping layouts" style={ { right: 90, top: 470 } } />
			<Chip frame={ frame } start={ flashing } text="Flashing images" style={ { left: 120, bottom: 14 } } />

			<AbsoluteFill style={ { background: GRADIENT, clipPath: `circle(${ reveal * 120 }% at 50% 50%)` } } />
		</AbsoluteFill>
	);
};
