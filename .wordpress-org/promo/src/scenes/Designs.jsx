/**
 * Scene 4: the 7 designs. Each loader's hide animation reveals the next one,
 * then all 7 loop in a grid.
 * "Choose from seven designs. A spinning ring. ... Each one hides with its own
 * animation, the moment your page is ready."
 */
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { Browser } from '../components/Browser';
import { DemoSite } from '../components/DemoSite';
import { LOADERS } from '../components/Loaders';
import { Logo } from '../components/Logo';
import { IN_OUT, OUT, progress } from '../lib/anim';
import { FONT, SITE } from '../theme';

const BOX = { left: 240, top: 200, width: 1440, height: 810 };
const logo = ( size ) => <Logo size={ size } />;

/**
 * A loader on top of the demo site, rendered at full size and scaled down.
 */
const Stage = ( { width, height, scale = 1, children } ) => (
	<div style={ { position: 'absolute', left: 0, top: 0, width: width / scale, height: height / scale, transform: `scale(${ scale })`, transformOrigin: '0 0' } }>
		{ children }
	</div>
);

export const Designs = ( { scene } ) => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	const beats = scene.beats;
	const intro = beats[ 0 ];
	const outro = beats[ 8 ];

	// When each loader appears and starts hiding ( scene frames ).
	const hideStart = LOADERS.map( ( loader, k ) =>
		k < 6 ? beats[ k + 2 ].from - Math.round( loader.hide * fps * 0.7 ) : outro.from + 6
	);
	const appear = LOADERS.map( ( loader, k ) => ( k === 0 ? 0 : hideStart[ k - 1 ] ) );

	// Current heading: "Seven designs" during the intro, then the loader being named.
	let current = -1;
	beats.slice( 1, 8 ).forEach( ( beat, k ) => {
		if ( frame >= beat.from ) {
			current = k;
		}
	} );

	const grid = outro.from + 30;
	const toGrid = progress( frame, grid, 20, IN_OUT );
	const enter = progress( frame, 0, 24, OUT );
	const exit = progress( frame, scene.durationInFrames - 12, 12, IN_OUT );

	const heading = frame >= outro.from ? 'Each hides with its own animation' : current < 0 ? 'Seven beautiful designs' : LOADERS[ current ].name;
	const eyebrow = frame >= outro.from ? 'THE MOMENT YOUR PAGE IS READY' : current < 0 ? 'CHOOSE YOUR STYLE' : `LOADER ${ current + 1 } OF 7`;
	const headingKey = frame >= outro.from ? 'outro' : current;
	const headingStart = frame >= outro.from ? outro.from : current < 0 ? 0 : beats[ current + 1 ].from;
	const headingIn = progress( frame, headingStart, 14, OUT );

	return (
		<AbsoluteFill style={ { fontFamily: FONT, color: '#fff', opacity: 1 - exit } }>
			{ /* Heading */ }
			<div key={ headingKey } style={ { position: 'absolute', left: BOX.left, top: 56, opacity: headingIn, transform: `translateY(${ ( 1 - headingIn ) * 24 }px)` } }>
				<div style={ { fontSize: 20, fontWeight: 700, letterSpacing: 3, opacity: 0.8 } }>{ eyebrow }</div>
				<div style={ { fontSize: 64, fontWeight: 800, letterSpacing: -1.5, marginTop: 6 } }>{ heading }</div>
			</div>

			{ /* Progress dots */ }
			<div style={ { position: 'absolute', right: 1920 - BOX.left - BOX.width, top: 120, display: 'flex', gap: 12, opacity: 1 - toGrid } }>
				{ LOADERS.map( ( loader, k ) => (
					<div key={ k } style={ { width: k === current ? 36 : 12, height: 12, borderRadius: 6, background: '#fff', opacity: k <= current ? 1 : 0.3 } } />
				) ) }
			</div>

			{ /* Big browser: loaders reveal each other */ }
			<div
				style={ {
					position: 'absolute',
					...BOX,
					opacity: enter * ( 1 - toGrid ),
					transform: `translateY(${ ( 1 - enter ) * 80 }px) scale(${ 1 - toGrid * 0.15 })`,
				} }
			>
				<Browser width={ BOX.width } height={ BOX.height } url={ SITE.url }>
					<DemoSite />
					{ LOADERS.map( ( loader, k ) => ( { loader, k } ) )
						.reverse()
						.map( ( { loader, k } ) => {
							const end = hideStart[ k ] + Math.ceil( loader.hide * fps ) + 2;
							if ( frame < appear[ k ] || frame > end ) {
								return null;
							}
							const { Component } = loader;
							return (
								<Component
									key={ k }
									t={ ( frame - appear[ k ] ) / fps }
									hideT={ frame >= hideStart[ k ] ? ( frame - hideStart[ k ] ) / fps : null }
									bg={ loader.bg }
									logo={ logo }
								/>
							);
						} ) }
				</Browser>
			</div>

			{ /* Grid: all 7 loop through loading, hiding, page */ }
			{ frame >= grid &&
				LOADERS.map( ( loader, k ) => {
					const W = 400;
					const H = 250;
					const row = k < 4 ? 0 : 1;
					const col = row ? k - 4 : k;
					const rowWidth = ( row ? 3 : 4 ) * W + ( ( row ? 3 : 4 ) - 1 ) * 30;
					const x = ( 1920 - rowWidth ) / 2 + col * ( W + 30 );
					const y = 300 + row * ( H + 50 );
					const start = grid + k * 3;
					const pop = progress( frame, start, 18, OUT );
					const period = 2.6;
					const local = ( frame - start ) / fps + k * 0.3;
					const tc = local - Math.floor( local / period ) * period;
					const { Component } = loader;
					return (
						<div key={ k } style={ { position: 'absolute', left: x, top: y, opacity: pop, transform: `translateY(${ ( 1 - pop ) * 40 }px) scale(${ 0.9 + pop * 0.1 })` } }>
							<Browser width={ W } height={ H } url={ SITE.url } scale={ 0.55 }>
								<Stage width={ W } height={ H - 24 } scale={ 0.3 }>
									<DemoSite />
									<Component t={ tc } hideT={ tc >= 1.3 ? tc - 1.3 : null } bg={ loader.bg } logo={ logo } />
								</Stage>
							</Browser>
							<div style={ { marginTop: 14, fontSize: 22, fontWeight: 600, textAlign: 'center' } }>
								<span style={ { opacity: 0.7 } }>{ k + 1 }</span>&nbsp;&nbsp;{ loader.name }
							</div>
						</div>
					);
				} ) }
		</AbsoluteFill>
	);
};
