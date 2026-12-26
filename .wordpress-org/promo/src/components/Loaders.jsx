/**
 * The 7 preloaders, recreated from assets/css/style.css with the same sizes,
 * durations and easings, but driven by time values instead of CSS animations
 * so they render frame-perfect.
 *
 * Props:
 * - t:     seconds since the loader appeared ( loading animations )
 * - hideT: seconds since the page finished loading ( hide transition ), or null
 * - bg:    background color
 * - logo:  ( size ) => element
 */
import {
	CSS_EASE,
	CSS_EASE_IN_OUT,
	QUINT,
	QUINT_09,
	RIPPLE,
	clamp,
	cycle,
	keyframes,
	transition,
} from '../lib/anim';
import { FONT } from '../theme';

const ACCENT = '#3858e9';

const fill = {
	position: 'absolute',
	inset: 0,
	overflow: 'hidden',
};

const center = {
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'center',
};

// @keyframes fadeup ( 0.3s ): translateY( 20px ) + opacity 0 -> none.
const fadeup = ( t ) => {
	const p = CSS_EASE( clamp( t / 0.3 ) );
	return { opacity: p, transform: `translateY(${ ( 1 - p ) * 20 }px)` };
};

/**
 * Loader 1: logo inside a spinning ring. Hides: width -> 0 and top -> -100%
 * ( 1s, cubic-bezier( 0.86, 0, 0.09, 1 ) ).
 */
export const Loader1 = ( { t, hideT, bg = '#fff', logo } ) => {
	const h = transition( hideT, 1, QUINT_09 );
	return (
		<div style={ { ...fill, ...center, inset: 'auto', right: 0, top: `${ -h * 100 }%`, width: `${ ( 1 - h ) * 100 }%`, height: '100%', background: bg } }>
			<div style={ { ...center, position: 'relative', width: 140, height: 140, flexShrink: 0, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.2)', ...fadeup( t ) } }>
				<div
					style={ {
						position: 'absolute',
						left: 0,
						top: 0,
						width: '100%',
						height: '100%',
						boxSizing: 'border-box',
						borderRadius: '50%',
						border: '1px solid transparent',
						borderTopColor: '#fff',
						transform: `rotate(${ cycle( t, 0.6 ) * 360 }deg)`,
					} }
				/>
				{ logo( 100 ) }
			</div>
		</div>
	);
};

/**
 * Loader 2: image centered on the background. Hides: width -> 0 from the
 * right ( 0.7s, cubic-bezier( 0.86, 0, 0.07, 1 ) ).
 */
export const Loader2 = ( { hideT, bg = '#fff', logo } ) => {
	const h = transition( hideT, 0.7, QUINT );
	return (
		<div style={ { ...fill, ...center, inset: 'auto', right: 0, top: 0, width: `${ ( 1 - h ) * 100 }%`, height: '100%', background: bg } }>
			{ logo( 100 ) }
		</div>
	);
};

/**
 * Loader 3: image over three white panels. Hides: panels shrink to the left
 * one after another ( 0.8s, delays 0 / 0.1 / 0.2s ), image fades out ( 0.6s ).
 */
export const Loader3 = ( { hideT, bg = '#fff', logo } ) => {
	const fade = hideT === null ? 0 : CSS_EASE_IN_OUT( clamp( hideT / 0.6 ) );
	return (
		<div style={ fill }>
			{ [ 0, 1, 2 ].map( ( i ) => (
				<div key={ i } style={ { position: 'absolute', top: 0, left: `${ i * 33.3333 }%`, width: 'calc(33.3333% + 1px)', height: '100%', overflow: 'hidden' } }>
					<div style={ { position: 'absolute', left: 0, top: 0, height: '100%', width: `${ ( 1 - transition( hideT, 0.8, QUINT, i * 0.1 ) ) * 100 }%`, background: bg } } />
				</div>
			) ) }
			<div style={ { ...fill, ...center, opacity: 1 - fade } }>
				{ logo( 100 ) }
				<div style={ { position: 'absolute', right: 0, bottom: 0, padding: '10px 20px', background: '#fff', color: '#000', fontWeight: 600, fontSize: 15, fontFamily: FONT } }>
					Preloader Close
				</div>
			</div>
		</div>
	);
};

/**
 * Loader 4: logo with bouncing dots. Hides: fades out ( 0.6s ease ).
 */
export const Loader4 = ( { t, hideT, bg = '#fff', logo } ) => {
	const h = transition( hideT, 0.6, CSS_EASE );
	return (
		<div style={ { ...fill, ...center, flexDirection: 'column', background: bg, opacity: 1 - h } }>
			<div style={ { marginBottom: 24, ...fadeup( t ) } }>{ logo( 80 ) }</div>
			<div style={ { display: 'flex' } }>
				{ [ 0, 0.15, 0.3 ].map( ( delay ) => {
					const p = cycle( t, 1.2, delay );
					const scale = keyframes( p, [ [ 0, 0.4 ], [ 0.4, 1 ], [ 0.8, 0.4 ], [ 1, 0.4 ] ], CSS_EASE_IN_OUT );
					const opacity = keyframes( p, [ [ 0, 0.5 ], [ 0.4, 1 ], [ 0.8, 0.5 ], [ 1, 0.5 ] ], CSS_EASE_IN_OUT );
					return (
						<div key={ delay } style={ { width: 12, height: 12, margin: '0 4px', borderRadius: '50%', background: ACCENT, transform: `scale(${ scale })`, opacity } } />
					);
				} ) }
			</div>
		</div>
	);
};

/**
 * Loader 5: logo with a progress bar. Hides: slides up ( 0.8s, quint ).
 */
export const Loader5 = ( { t, hideT, bg = '#fff', logo } ) => {
	const h = transition( hideT, 0.8, QUINT );
	const bar = cycle( t, 1.4 );
	const left = -40 + CSS_EASE_IN_OUT( bar ) * 140;
	const pulse = cycle( t, 1.6 );
	const scale = keyframes( pulse, [ [ 0, 1 ], [ 0.5, 0.92 ], [ 1, 1 ] ], CSS_EASE_IN_OUT );
	const opacity = keyframes( pulse, [ [ 0, 1 ], [ 0.5, 0.7 ], [ 1, 1 ] ], CSS_EASE_IN_OUT );
	return (
		<div style={ { ...fill, ...center, background: bg, transform: `translateY(${ -h * 100 }%)` } }>
			<div style={ { position: 'absolute', left: 0, top: 0, width: '100%', height: 3, overflow: 'hidden', background: 'rgba(0,0,0,0.06)' } }>
				<div style={ { position: 'absolute', top: 0, left: `${ left }%`, width: '40%', height: '100%', background: ACCENT } } />
			</div>
			<div style={ { transform: `scale(${ scale })`, opacity } }>{ logo( 80 ) }</div>
		</div>
	);
};

/**
 * Loader 6: logo with an orbiting dot on two panels. Hides: logo fades
 * ( 0.3s ), panels slide out to the sides ( 0.9s quint, 0.2s delay ).
 */
export const Loader6 = ( { t, hideT, bg = '#fff', logo } ) => {
	const panels = transition( hideT, 0.9, QUINT, 0.2 );
	const logoOut = transition( hideT, 0.3, CSS_EASE );
	const panel = ( side ) => ( {
		position: 'absolute',
		top: 0,
		[ side ]: 0,
		width: 'calc(50% + 1px)',
		height: '100%',
		background: bg,
		transform: `translateX(${ ( side === 'left' ? -1 : 1 ) * panels * 100 }%)`,
	} );
	return (
		<div style={ fill }>
			<div style={ panel( 'left' ) } />
			<div style={ panel( 'right' ) } />
			<div style={ { ...fill, ...center } }>
				<div style={ { ...center, position: 'relative', width: 140, height: 140, opacity: 1 - logoOut, transform: `scale(${ 1 - logoOut * 0.1 })` } }>
					<div style={ { ...fadeup( t ) } }>{ logo( 80 ) }</div>
					<div
						style={ {
							position: 'absolute',
							left: '50%',
							top: 0,
							width: 10,
							height: 10,
							marginLeft: -5,
							borderRadius: '50%',
							background: ACCENT,
							transformOrigin: '5px 70px',
							transform: `rotate(${ cycle( t, 1.2 ) * 360 }deg)`,
						} }
					/>
				</div>
			</div>
		</div>
	);
};

/**
 * Loader 7: logo with ripples. Hides: shrinks into a circle ( clip-path,
 * 0.9s quint ).
 */
export const Loader7 = ( { t, hideT, bg = '#fff', logo } ) => {
	const h = transition( hideT, 0.9, QUINT );
	return (
		<div style={ { ...fill, ...center, background: bg, clipPath: `circle(${ ( 1 - h ) * 150 }% at 50% 50%)` } }>
			<div style={ { position: 'absolute', left: '50%', top: '50%' } }>
				{ [ 0, 1 ].map( ( delay ) => {
					const p = RIPPLE( cycle( t, 2, delay ) );
					const started = t >= delay;
					return (
						<div
							key={ delay }
							style={ {
								position: 'absolute',
								left: -60,
								top: -60,
								width: 120,
								height: 120,
								boxSizing: 'border-box',
								border: `2px solid ${ ACCENT }`,
								borderRadius: '50%',
								opacity: started ? 0.8 * ( 1 - p ) : 0,
								transform: `scale(${ 0.5 + p * 1.5 })`,
							} }
						/>
					);
				} ) }
			</div>
			<div style={ { position: 'relative', ...fadeup( t ) } }>{ logo( 80 ) }</div>
		</div>
	);
};

export const LOADERS = [
	{ n: 1, name: 'Spinning Ring', Component: Loader1, bg: '#1e1b4b', hide: 1 },
	{ n: 2, name: 'Smooth Slide', Component: Loader2, bg: '#e0f2fe', hide: 0.7 },
	{ n: 3, name: 'Three-Panel Reveal', Component: Loader3, bg: '#ffffff', hide: 1 },
	{ n: 4, name: 'Bouncing Dots', Component: Loader4, bg: '#f5f3ff', hide: 0.6 },
	{ n: 5, name: 'Progress Bar', Component: Loader5, bg: '#ffffff', hide: 0.8 },
	{ n: 6, name: 'Split Curtains', Component: Loader6, bg: '#111827', hide: 1.1 },
	{ n: 7, name: 'Circle Reveal', Component: Loader7, bg: '#eef2ff', hide: 0.9 },
];
