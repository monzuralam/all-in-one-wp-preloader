/**
 * Scene 1: a messy page load at preloader.local.
 * "First impressions happen fast. Often before your page has even finished loading."
 */
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Browser } from '../components/Browser';
import { DemoSite } from '../components/DemoSite';
import { OUT, progress, typed } from '../lib/anim';
import { SITE } from '../theme';

export const BROWSER_BOX = { left: 210, top: 100, width: 1500, height: 880 };

export const Hook = ( { scene } ) => {
	const frame = useCurrentFrame();
	const [ , loadBeat ] = scene.beats;
	const L = loadBeat.durationInFrames;
	const at = ( fraction ) => loadBeat.from + Math.round( fraction * L );

	const enter = progress( frame, 0, 24, OUT );
	const url = typed( SITE.url, frame, 10, 1.6 );
	const zoom = 1 + progress( frame, 0, scene.durationInFrames, ( x ) => x ) * 0.03;

	// Native loading bar crawls during the first line, then the page loads in pieces.
	const loading =
		frame < 40
			? 0
			: Math.min(
					0.99,
					0.08 + progress( frame, 40, loadBeat.from - 40, OUT ) * 0.27 + progress( frame, loadBeat.from, L * 0.85, OUT ) * 0.64
			  );

	const pop = ( fraction ) => progress( frame, at( fraction ), 4, OUT );
	const load = {
		show: {
			nav: pop( 0.1 ),
			heading: pop( 0.22 ),
			text: pop( 0.36 ),
			cards: pop( 0.46 ),
			image: pop( 0.6 ),
		},
		// The image pops in late and pushes everything down.
		imageSize: progress( frame, at( 0.6 ), 3, OUT ),
		// Web font arrives late: heading swaps from the fallback font.
		fallback: frame < at( 0.78 ),
	};

	return (
		<AbsoluteFill>
			<div
				style={ {
					position: 'absolute',
					...BROWSER_BOX,
					opacity: enter,
					transform: `translateY(${ ( 1 - enter ) * 60 }px) scale(${ ( 0.94 + enter * 0.06 ) * zoom })`,
				} }
			>
				<Browser width={ BROWSER_BOX.width } height={ BROWSER_BOX.height } url={ url } loading={ loading }>
					<DemoSite load={ load } />
				</Browser>
			</div>
		</AbsoluteFill>
	);
};
