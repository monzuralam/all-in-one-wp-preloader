/**
 * YouTube thumbnail ( 1280×720 ): headline on the left, three loaders in
 * browser windows fanned out on the right.
 *
 * Render: npm run thumbnail
 */
import { AbsoluteFill } from 'remotion';
import { Browser } from './components/Browser';
import { DemoSite } from './components/DemoSite';
import { Loader1, Loader4, Loader7, LOADERS } from './components/Loaders';
import { Logo, PluginIcon } from './components/Logo';
import { COLORS, FONT, GRADIENT, SITE } from './theme';

const YELLOW = '#ffd23f';
const logo = ( size ) => <Logo size={ size } />;
const bg = ( n ) => LOADERS[ n - 1 ].bg;

const Stage = ( { width, height, scale, children } ) => (
	<div style={ { position: 'absolute', left: 0, top: 0, width: width / scale, height: height / scale, transform: `scale(${ scale })`, transformOrigin: '0 0' } }>
		{ children }
	</div>
);

const Card = ( { left, top, width, height, rotate, zoom = 1, children } ) => (
	<div style={ { position: 'absolute', left, top, transform: `rotate(${ rotate }deg)` } }>
		<Browser width={ width } height={ height } url={ SITE.url } scale={ 0.8 }>
			<Stage width={ width } height={ height - 35 } scale={ zoom }>
				<DemoSite />
				{ children }
			</Stage>
		</Browser>
	</div>
);

const glow = ( x, y, r, alpha ) => (
	<div
		style={ {
			position: 'absolute',
			left: x - r,
			top: y - r,
			width: r * 2,
			height: r * 2,
			borderRadius: '50%',
			background: `radial-gradient(circle, rgba(255,255,255,${ alpha }) 0%, rgba(255,255,255,0) 70%)`,
		} }
	/>
);

export const Thumbnail = () => (
	<AbsoluteFill style={ { fontFamily: FONT, background: GRADIENT, overflow: 'hidden' } }>
		{ glow( 1000, 360, 520, 0.18 ) }
		{ glow( 80, 720, 380, 0.1 ) }

		{ /* Loaders, back to front */ }
		<Card left={ 790 } top={ 40 } width={ 450 } height={ 290 } rotate={ 6 } zoom={ 0.9 }>
			<Loader1 t={ 1.15 } hideT={ null } bg={ bg( 1 ) } logo={ logo } />
		</Card>
		<Card left={ 830 } top={ 455 } width={ 430 } height={ 280 } rotate={ -4 } zoom={ 1.2 }>
			<Loader4 t={ 0.48 } hideT={ null } bg={ bg( 4 ) } logo={ logo } />
		</Card>
		<Card left={ 650 } top={ 190 } width={ 500 } height={ 330 } rotate={ -2 } zoom={ 1.15 }>
			<Loader7 t={ 1.6 } hideT={ null } bg="#ffffff" logo={ logo } />
		</Card>

		{ /* Headline */ }
		<div style={ { position: 'absolute', left: 64, top: 58, display: 'flex', alignItems: 'center', gap: 16, color: '#fff' } }>
			<PluginIcon size={ 64 } />
			<div style={ { fontSize: 30, fontWeight: 700, letterSpacing: -0.5 } }>All-in-One WP Preloader</div>
		</div>

		<div style={ { position: 'absolute', left: 60, top: 168, color: '#fff', textShadow: '0 6px 30px rgba(20, 10, 80, 0.35)' } }>
			<div style={ { fontSize: 104, fontWeight: 800, letterSpacing: -4, lineHeight: 1 } }>
				<span style={ { color: YELLOW } }>7</span> Animated
			</div>
			<div style={ { fontSize: 104, fontWeight: 800, letterSpacing: -4, lineHeight: 1.04 } }>Preloaders</div>
			<div style={ { fontSize: 50, fontWeight: 700, letterSpacing: -1.5, marginTop: 14, opacity: 0.95 } }>for WordPress</div>
		</div>

		<div
			style={ {
				position: 'absolute',
				left: 64,
				top: 560,
				padding: '14px 30px',
				borderRadius: 999,
				background: YELLOW,
				color: COLORS.ink,
				fontSize: 34,
				fontWeight: 800,
				letterSpacing: 1,
				boxShadow: '0 12px 30px rgba(20, 10, 80, 0.35)',
			} }
		>
			FREE PLUGIN
		</div>
	</AbsoluteFill>
);
