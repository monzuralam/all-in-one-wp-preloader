/**
 * Scene 5: the settings page.
 * "Setup takes seconds. Turn it on, pick a design, add your logo, and choose a
 * color. The live preview shows exactly what visitors will see, before you save."
 *
 * The page is a recreation of the plugin's React settings page, laid out with
 * fixed coordinates so the cursor and camera can target each control.
 */
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Browser } from '../components/Browser';
import { Cursor } from '../components/Cursor';
import { DemoSite } from '../components/DemoSite';
import { LOADERS } from '../components/Loaders';
import { Logo } from '../components/Logo';
import { IN_OUT, OUT, progress } from '../lib/anim';
import { wordFrame } from '../timeline';
import { COLORS, FONT, SITE } from '../theme';

// Browser on the canvas, and its page area ( below the 44px bar ).
const BOX = { left: 160, top: 90, width: 1600, height: 900 };
const PAGE = { x: BOX.left, y: BOX.top + 44 };

const SWATCHES = [ '#ffffff', '#f0f0f1', '#1e1e1e', '#000000', '#2271b1', '#6c3fd1', '#00a32a', '#d63638' ];
const DESCRIPTIONS = [
	'Logo inside a spinning ring',
	'Centered image that slides away',
	'Image with a three-panel reveal',
	'Logo with bouncing dots, fades out',
	'Logo with a progress bar, slides up',
	'Logo with orbiting dot, curtains open',
	'Logo with ripples, circle reveal',
];

// Control positions ( page coordinates ).
const TOGGLE = { x: 226, y: 186 };
const card = ( n ) => {
	const i = n - 1;
	return { x: 208 + ( i % 4 ) * 205, y: 340 + Math.floor( i / 4 ) * 128, w: 193, h: 116 };
};
const SELECT_IMAGE = { x: 372, y: 754 };
const swatch = ( i ) => ( { x: 648 + i * 42, y: 752 } );
const PLAY = { x: 1500, y: 148 };
const SAVE = { x: 1511, y: 64 };

const defaultLogo = ( size ) => <Img src={ staticFile( 'ai1wp.png' ) } style={ { height: size } } />;
const customLogo = ( size ) => <Logo size={ size } />;

const CardBox = ( { x, y, w, h, title, right, children } ) => (
	<div style={ { position: 'absolute', left: x, top: y, width: w, height: h, background: '#fff', borderRadius: 8, boxShadow: '0 0 0 1px #e0e0e0, 0 1px 2px rgba(0,0,0,0.04)' } }>
		<div style={ { height: 56, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', borderBottom: '1px solid #f0f0f0', fontSize: 15, fontWeight: 600 } }>
			{ title }
			{ right }
		</div>
		{ children }
	</div>
);

export const Customize = ( { scene } ) => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	const [ intro, steps, preview ] = scene.beats;

	// Cues from the voiceover.
	const cueOn = wordFrame( steps, 'Turn it on' );
	const cueDesign = wordFrame( steps, 'pick a design' );
	const cueLogo = wordFrame( steps, 'add your logo' );
	const cueColor = wordFrame( steps, 'choose a color' );
	const cueZoom = wordFrame( preview, 'live preview' );
	const cuePlay = wordFrame( preview, 'what visitors' );
	const cueSave = wordFrame( preview, 'before you save' );

	const clickOn = cueOn + 8;
	const clickDesign = cueDesign + 10;
	const clickLogo = cueLogo + 10;
	const clickColor = cueColor + 10;
	const clickPlay = cuePlay;
	const clickSave = Math.max( cueSave + 22, preview.from + preview.speechFrames );

	// Settings state over time.
	const enabled = frame >= clickOn + 2;
	const layout = frame >= clickDesign + 2 ? 4 : 1;
	const custom = frame >= clickLogo + 6;
	const bg = frame >= clickColor + 2 ? '#1e1e1e' : null;
	const saved = frame >= clickSave + 3;
	const dirty = enabled && ! saved;

	// Camera: zoom into the live preview, then back out to save.
	const zoomIn = progress( frame, cueZoom - 4, 22, IN_OUT );
	const zoomOut = progress( frame, cueSave - 6, 20, IN_OUT );
	const zoom = zoomIn * ( 1 - zoomOut );
	// Zoom 2x with the browser's right edge at the frame edge, preview card centered vertically.
	const S = 1 + zoom;
	const focus = { x: interpolate( zoom, [ 0, 1 ], [ 960, 1280 ] ), y: interpolate( zoom, [ 0, 1 ], [ 540, 489 ] ) };

	const enter = progress( frame, 0, 24, OUT );
	const exit = progress( frame, scene.durationInFrames - 12, 12, IN_OUT );

	// Cursor path ( page coordinates ).
	const points = [
		{ frame: intro.from, x: 760, y: 520 },
		{ frame: clickOn - 12, x: 700, y: 400 },
		{ frame: clickOn, x: TOGGLE.x, y: TOGGLE.y, click: true },
		{ frame: clickDesign, x: card( 4 ).x + 96, y: card( 4 ).y + 58, click: true },
		{ frame: clickLogo, x: SELECT_IMAGE.x, y: SELECT_IMAGE.y, click: true },
		{ frame: clickColor, x: swatch( 2 ).x, y: swatch( 2 ).y, click: true },
		{ frame: clickPlay - 4, x: PLAY.x, y: PLAY.y },
		{ frame: clickPlay, x: PLAY.x, y: PLAY.y, click: true },
		{ frame: clickSave, x: SAVE.x, y: SAVE.y, click: true },
	];

	// Live preview: loops, and replays when "Play Animation" is clicked.
	const loader = LOADERS[ layout - 1 ];
	const replay = frame >= clickPlay;
	const previewT = ( replay ? frame - clickPlay : frame ) / fps;
	const previewHide = replay && previewT >= 1.2 ? previewT - 1.2 : null;
	const notice = 1 - progress( frame, clickOn + 2, 10, OUT );
	const previewTop = 192 + notice * 60;
	const snack = progress( frame, clickSave + 3, 14, OUT );

	return (
		<AbsoluteFill style={ { fontFamily: FONT, opacity: 1 - exit } }>
			<div style={ { position: 'absolute', inset: 0, transformOrigin: '0 0', transform: `translate(${ 960 - focus.x * S }px, ${ 540 - focus.y * S }px) scale(${ S })` } }>
				<div style={ { position: 'absolute', ...BOX, opacity: enter, transform: `translateY(${ ( 1 - enter ) * 80 }px)` } }>
					<Browser width={ BOX.width } height={ BOX.height } url={ `${ SITE.url }/wp-admin/admin.php?page=ai1wp-settings` }>
						<div style={ { position: 'absolute', inset: 0, background: '#f0f0f1', color: COLORS.text, fontSize: 13 } }>
							{ /* WP admin bar */ }
							<div style={ { position: 'absolute', left: 0, top: 0, right: 0, height: 32, background: '#1d2327', color: '#f0f0f1', display: 'flex', alignItems: 'center', gap: 22, padding: '0 14px', fontSize: 13 } }>
								<div style={ { width: 20, height: 20, borderRadius: '50%', border: '2px solid #a7aaad', boxSizing: 'border-box' } } />
								<span style={ { fontWeight: 600 } }>⌂&nbsp;&nbsp;{ SITE.name }</span>
								<span>+ New</span>
								<span style={ { marginLeft: 'auto' } }>Howdy, admin</span>
							</div>
							{ /* Admin menu */ }
							<div style={ { position: 'absolute', left: 0, top: 32, bottom: 0, width: 160, background: '#1d2327', color: '#f0f0f1', paddingTop: 10 } }>
								{ [ 'Dashboard', 'Posts', 'Media', 'Pages', 'Comments', 'Appearance', 'Plugins', 'Users', 'Tools', 'Settings' ].map( ( item ) => (
									<div key={ item } style={ { padding: '8px 14px', opacity: 0.85 } }>{ item }</div>
								) ) }
								<div style={ { padding: '8px 14px', background: '#2271b1', fontWeight: 600, lineHeight: 1.35 } }>All-in-One WP<br />Preloader</div>
							</div>

							{ /* Plugin header */ }
							<div style={ { position: 'absolute', left: 160, top: 32, right: 0, height: 64, background: '#fff', borderBottom: '1px solid #e0e0e0', display: 'flex', alignItems: 'center', padding: '0 24px', gap: 10 } }>
								<div style={ { width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg, #3858e9, #9b51e0)', display: 'flex', alignItems: 'center', justifyContent: 'center' } }>
									<div style={ { width: 16, height: 16, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.35)', borderTopColor: '#fff', transform: `rotate(${ frame * 12 }deg)` } } />
								</div>
								<span style={ { fontSize: 18, fontWeight: 600 } }>All-in-One WP Preloader</span>
								<span style={ { padding: '2px 8px', borderRadius: 20, background: '#f0f0f0', color: '#757575', fontSize: 12 } }>v1.0.1</span>
								<div style={ { marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 12 } }>
									{ dirty && (
										<span style={ { display: 'flex', alignItems: 'center', gap: 6, color: '#757575' } }>
											<span style={ { width: 8, height: 8, borderRadius: '50%', background: '#f0b849' } } />
											Unsaved changes
										</span>
									) }
									<div style={ { width: 130, height: 40, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, background: dirty ? '#3858e9' : '#e0e0e0', color: dirty ? '#fff' : '#a0a0a0' } }>
										Save Changes
									</div>
								</div>
							</div>

							{ /* General */ }
							<CardBox x={ 184 } y={ 120 } w={ 856 } h={ 120 } title="General">
								<div style={ { position: 'absolute', left: 24, top: 66, display: 'flex', alignItems: 'center', gap: 12 } }>
									<div style={ { width: 36, height: 20, borderRadius: 10, background: enabled ? '#3858e9' : '#fff', border: enabled ? 'none' : '1px solid #1e1e1e', boxSizing: 'border-box', position: 'relative' } }>
										<div style={ { position: 'absolute', top: enabled ? 4 : 3, left: enabled ? 20 : 3, width: 12, height: 12, borderRadius: '50%', background: enabled ? '#fff' : '#1e1e1e' } } />
									</div>
									<span style={ { fontSize: 14, fontWeight: 500 } }>Enable Preloader</span>
								</div>
								<div style={ { position: 'absolute', left: 72, top: 92, color: '#757575', fontSize: 12 } }>Show the preloader to visitors while the page loads.</div>
							</CardBox>

							{ /* Design */ }
							<CardBox x={ 184 } y={ 264 } w={ 856 } h={ 340 } title="Preloader Design" />
							{ LOADERS.map( ( item ) => {
								const box = card( item.n );
								const selected = item.n === layout;
								return (
									<div key={ item.n } style={ { position: 'absolute', left: box.x, top: box.y, width: box.w, height: box.h, boxSizing: 'border-box', borderRadius: 8, border: '1px solid #e0e0e0', boxShadow: selected ? '0 0 0 2px #3858e9' : 'none', background: '#fff', padding: 10 } }>
										<div style={ { height: 50, borderRadius: 6, background: '#f6f7f7', position: 'relative', overflow: 'hidden' } }>
											<Stage scale={ 0.06 } width={ 173 } height={ 50 }>
												<item.Component t={ frame / fps } hideT={ null } bg={ item.bg } logo={ customLogo } />
											</Stage>
										</div>
										<div style={ { marginTop: 8, fontWeight: 600 } }>{ `Loader ${ item.n }` }</div>
										<div style={ { color: '#757575', fontSize: 11, marginTop: 2 } }>{ DESCRIPTIONS[ item.n - 1 ] }</div>
									</div>
								);
							} ) }

							{ /* Appearance */ }
							<CardBox x={ 184 } y={ 628 } w={ 856 } h={ 200 } title="Appearance">
								<div style={ { position: 'absolute', left: 24, top: 72, fontWeight: 600, fontSize: 11, textTransform: 'uppercase' } }>Preloader Image</div>
								<div style={ { position: 'absolute', left: 24, top: 92, width: 88, height: 88, borderRadius: 8, border: '1px solid #e0e0e0', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fafafa', overflow: 'hidden' } }>
									{ custom ? (
										<div style={ { transform: `scale(${ 0.8 + progress( frame, clickLogo + 6, 12, OUT ) * 0.2 })` } }>{ customLogo( 56 ) }</div>
									) : (
										defaultLogo( 64 )
									) }
								</div>
								<div style={ { position: 'absolute', left: 128, top: 108, width: 120, height: 36, borderRadius: 4, border: '1px solid #3858e9', color: '#3858e9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 500 } }>
									{ custom ? 'Replace Image' : 'Select Image' }
								</div>
								<div style={ { position: 'absolute', left: 448, top: 72, fontWeight: 600, fontSize: 11, textTransform: 'uppercase' } }>Background Color</div>
								{ SWATCHES.map( ( color, i ) => {
									const pos = swatch( i );
									const active = bg === color;
									return (
										<div key={ color } style={ { position: 'absolute', left: pos.x - 184 - 16, top: pos.y - 628 - 16, width: 32, height: 32, borderRadius: '50%', background: color, boxShadow: active ? '0 0 0 2px #fff, 0 0 0 4px #1e1e1e' : 'inset 0 0 0 1px rgba(0,0,0,0.15)' } } />
									);
								} ) }
							</CardBox>

							{ /* Live preview */ }
							<CardBox x={ 1064 } y={ 120 } w={ 512 } h={ previewTop + 274 } title="Live Preview" right={
								<div style={ { padding: '6px 12px', borderRadius: 4, border: '1px solid #3858e9', color: '#3858e9', fontSize: 12, fontWeight: 500 } }>Play Animation</div>
							}>
								{ notice > 0.01 && (
									<div style={ { position: 'absolute', left: 16, top: 72, right: 16, height: 44 * notice, overflow: 'hidden', background: '#fcf9e8', borderLeft: '4px solid #dba617', display: 'flex', alignItems: 'center', padding: '0 12px', fontSize: 12, opacity: notice } }>
										Preloader is disabled. Visitors will not see it until you enable it.
									</div>
								) }
								<div style={ { position: 'absolute', left: 16, top: previewTop - 120, width: 480 } }>
									<Browser width={ 480 } height={ 330 } url={ SITE.url } scale={ 0.62 }>
										<Stage width={ 480 } height={ 303 } scale={ 1 / 3 }>
											<DemoSite />
											<loader.Component t={ previewT } hideT={ previewHide } bg={ bg || '#ffffff' } logo={ custom ? customLogo : defaultLogo } />
										</Stage>
									</Browser>
									<div style={ { marginTop: 12, color: '#757575', fontSize: 12 } }>Preview updates as you change settings. Changes are not saved until you click Save Changes.</div>
								</div>
							</CardBox>

							{ /* Snackbar */ }
							{ snack > 0 && (
								<div style={ { position: 'absolute', left: 184, top: 790, padding: '14px 20px', borderRadius: 4, background: '#1e1e1e', color: '#fff', fontSize: 14, opacity: snack, transform: `translateY(${ ( 1 - snack ) * 20 }px)` } }>
									Settings saved.
								</div>
							) }

							<Cursor frame={ frame } points={ points } />
						</div>
					</Browser>
				</div>
			</div>
		</AbsoluteFill>
	);
};

const Stage = ( { width, height, scale, children } ) => (
	<div style={ { position: 'absolute', left: 0, top: 0, width: width / scale, height: height / scale, transform: `scale(${ scale })`, transformOrigin: '0 0' } }>
		{ children }
	</div>
);
