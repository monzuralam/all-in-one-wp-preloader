import { COLORS, FONT, SITE } from '../theme';
import { Logo } from './Logo';

/**
 * The "Preloader" demo website shown behind the loaders.
 *
 * Optional `load` props simulate a messy page load:
 * - show:      0..1 per part ( nav, heading, text, image, cards )
 * - fallback:  heading still in the fallback font ( flash of unstyled text )
 * - imageSize: 0..1 image height, pushes the cards down ( layout shift )
 * - jitter:    vertical shake in px for the jumping layout
 * - flash:     image opacity flicker
 */
export const DemoSite = ( { scale = 1, load } ) => {
	const s = scale;
	const show = load ? load.show : { nav: 1, heading: 1, text: 1, image: 1, cards: 1 };
	const imageSize = load ? load.imageSize : 1;
	const jitter = load ? load.jitter || 0 : 0;
	const flash = load && load.flash !== undefined ? load.flash : 1;
	const headingFont = load && load.fallback ? 'Times New Roman, serif' : FONT;

	const line = ( width, color = '#d3d5e6', height = 10 ) => (
		<div style={ { width: width * s, height: height * s, borderRadius: height * s, background: color } } />
	);

	return (
		<div
			style={ {
				position: 'absolute',
				inset: 0,
				background: '#fff',
				fontFamily: FONT,
				color: COLORS.ink,
				overflow: 'hidden',
			} }
		>
			{ /* Nav */ }
			<div
				style={ {
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'space-between',
					padding: `${ 22 * s }px ${ 48 * s }px`,
					opacity: show.nav,
				} }
			>
				<div style={ { display: 'flex', alignItems: 'center', gap: 12 * s } }>
					<Logo size={ 34 * s } />
					<span style={ { fontSize: 22 * s, fontWeight: 700 } }>{ SITE.name }</span>
				</div>
				<div style={ { display: 'flex', gap: 34 * s, fontSize: 16 * s, color: '#5b5f7a', fontWeight: 500 } }>
					<span>Home</span>
					<span>Features</span>
					<span>Pricing</span>
					<span>Contact</span>
				</div>
			</div>

			<div style={ { transform: `translateY(${ jitter * s }px)` } }>
				{ /* Hero */ }
				<div style={ { display: 'flex', gap: 48 * s, padding: `${ 40 * s }px ${ 48 * s }px 0` } }>
					<div style={ { flex: 1 } }>
						<div
							style={ {
								fontFamily: headingFont,
								fontSize: 52 * s,
								lineHeight: 1.1,
								fontWeight: 800,
								letterSpacing: headingFont === FONT ? -1.5 * s : 0,
								opacity: show.heading,
							} }
						>
							Make every visit
							<br />
							feel instant.
						</div>
						<div style={ { display: 'flex', flexDirection: 'column', gap: 12 * s, marginTop: 26 * s, opacity: show.text } }>
							{ line( 460 ) }
							{ line( 420 ) }
							{ line( 340 ) }
						</div>
						<div
							style={ {
								marginTop: 32 * s,
								display: 'inline-flex',
								padding: `${ 14 * s }px ${ 28 * s }px`,
								borderRadius: 30 * s,
								background: COLORS.blue,
								color: '#fff',
								fontSize: 16 * s,
								fontWeight: 600,
								opacity: show.text,
							} }
						>
							Get started
						</div>
					</div>
					<div
						style={ {
							width: 520 * s,
							height: 300 * s * imageSize,
							borderRadius: 20 * s,
							overflow: 'hidden',
							opacity: show.image * flash,
							position: 'relative',
							background: 'linear-gradient(135deg, #e0e7ff, #f3e8ff)',
						} }
					>
						<svg width="100%" height={ 300 * s } viewBox="0 0 520 300" preserveAspectRatio="xMidYMax slice" style={ { position: 'absolute', bottom: 0 } }>
							<circle cx="390" cy="80" r="34" fill="#fff" fillOpacity="0.85" />
							<path d="M0 300 L170 140 L280 230 L370 170 L520 300 Z" fill="#a5b4fc" fillOpacity="0.8" />
							<path d="M120 300 L300 190 L520 300 Z" fill="#818cf8" fillOpacity="0.55" />
						</svg>
					</div>
				</div>

				{ /* Cards */ }
				<div style={ { display: 'flex', gap: 24 * s, padding: `${ 48 * s }px ${ 48 * s }px`, opacity: show.cards } }>
					{ [ 0, 1, 2 ].map( ( i ) => (
						<div
							key={ i }
							style={ {
								flex: 1,
								height: 190 * s,
								borderRadius: 16 * s,
								background: '#f4f5fb',
								padding: 24 * s,
								display: 'flex',
								flexDirection: 'column',
								gap: 14 * s,
							} }
						>
							<div style={ { width: 44 * s, height: 44 * s, borderRadius: 12 * s, background: '#e0e7ff' } } />
							{ line( 180, COLORS.ink, 12 ) }
							{ line( 240, '#d3d5e6', 9 ) }
							{ line( 200, '#d3d5e6', 9 ) }
						</div>
					) ) }
				</div>
			</div>
		</div>
	);
};
