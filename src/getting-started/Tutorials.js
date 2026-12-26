/**
 * WordPress dependencies
 */
import { __, sprintf } from '@wordpress/i18n';

/**
 * Internal dependencies
 */
import Icon from './Icon';
import {
	EnableArt,
	DesignArt,
	AppearanceArt,
	PreviewArt,
	TroubleArt,
} from './art';
import { settingsLink, SUPPORT_URL } from './data';

/**
 * Step-by-step guides. Text between ** ** is a label on screen and is shown
 * as a UI chip, so keep those words in step with the settings page.
 *
 * @return {Array} Tutorials.
 */
export const getTutorials = () => [
	{
		id: 'enable',
		icon: 'power',
		minutes: 1,
		title: __( 'Turn on your preloader', 'all-in-one-wp-preloader' ),
		intro: __(
			'Show a loading screen to visitors while each page loads.',
			'all-in-one-wp-preloader'
		),
		art: <EnableArt />,
		section: 'general',
		steps: [
			[
				__( 'Open the settings', 'all-in-one-wp-preloader' ),
				__(
					'Go to **All-in-One WP Preloader → Settings** in the admin menu.',
					'all-in-one-wp-preloader'
				),
			],
			[
				__( 'Switch it on', 'all-in-one-wp-preloader' ),
				__(
					'In the **General** card, turn on **Enable Preloader**.',
					'all-in-one-wp-preloader'
				),
			],
			[
				__( 'Save your changes', 'all-in-one-wp-preloader' ),
				__(
					'Click **Save Changes** at the top of the page.',
					'all-in-one-wp-preloader'
				),
			],
			[
				__( 'See it on your site', 'all-in-one-wp-preloader' ),
				__(
					'Open your site in a new tab. The preloader shows while the page loads, then hides.',
					'all-in-one-wp-preloader'
				),
			],
		],
		tip: __(
			'Save Changes only becomes clickable when something has changed. "Unsaved changes" appears next to it until you save.',
			'all-in-one-wp-preloader'
		),
	},
	{
		id: 'design',
		icon: 'layout',
		minutes: 1,
		title: __( 'Choose a design', 'all-in-one-wp-preloader' ),
		intro: __(
			'Pick one of the 7 animated designs.',
			'all-in-one-wp-preloader'
		),
		art: <DesignArt />,
		section: 'design',
		steps: [
			[
				__( 'Find the designs', 'all-in-one-wp-preloader' ),
				__(
					'On the settings page, scroll to the **Preloader Design** card. Each design shows a small animation and a short description.',
					'all-in-one-wp-preloader'
				),
			],
			[
				__( 'Select one', 'all-in-one-wp-preloader' ),
				__(
					'Click a design. It gets a highlighted border.',
					'all-in-one-wp-preloader'
				),
			],
			[
				__( 'Check the preview', 'all-in-one-wp-preloader' ),
				__(
					'The **Live Preview** on the right switches to the new design straight away.',
					'all-in-one-wp-preloader'
				),
			],
			[
				__( 'Save your changes', 'all-in-one-wp-preloader' ),
				__( 'Click **Save Changes**.', 'all-in-one-wp-preloader' ),
			],
		],
		tip: __(
			'Loader 2 and Loader 3 show your image across the whole background, so a wide image works best. The other designs show it as a small logo.',
			'all-in-one-wp-preloader'
		),
	},
	{
		id: 'logo',
		icon: 'image',
		minutes: 2,
		title: __( 'Add your own logo', 'all-in-one-wp-preloader' ),
		intro: __(
			'Replace the built-in image with your logo or any image.',
			'all-in-one-wp-preloader'
		),
		art: <AppearanceArt />,
		section: 'appearance',
		steps: [
			[
				__( 'Open the image picker', 'all-in-one-wp-preloader' ),
				__(
					'In the **Appearance** card, under **Preloader Image**, click **Select Image**.',
					'all-in-one-wp-preloader'
				),
			],
			[
				__( 'Choose your image', 'all-in-one-wp-preloader' ),
				__(
					'Pick an image from the Media Library, or upload a new one, then click **Use Image**.',
					'all-in-one-wp-preloader'
				),
			],
			[
				__( 'Change it later', 'all-in-one-wp-preloader' ),
				__(
					'Click **Replace Image** to pick another one, or **Remove** to go back to the default image.',
					'all-in-one-wp-preloader'
				),
			],
			[
				__( 'Save your changes', 'all-in-one-wp-preloader' ),
				__( 'Click **Save Changes**.', 'all-in-one-wp-preloader' ),
			],
		],
		tip: __(
			'Use a small, optimized image. A large file can take longer to load than the page itself.',
			'all-in-one-wp-preloader'
		),
	},
	{
		id: 'color',
		icon: 'palette',
		minutes: 1,
		title: __( 'Set the background color', 'all-in-one-wp-preloader' ),
		intro: __(
			'Match the loading screen to your brand or your site’s background.',
			'all-in-one-wp-preloader'
		),
		art: <AppearanceArt />,
		section: 'appearance',
		steps: [
			[
				__( 'Find the color setting', 'all-in-one-wp-preloader' ),
				__(
					'In the **Appearance** card, find **Background Color**.',
					'all-in-one-wp-preloader'
				),
			],
			[
				__( 'Pick a color', 'all-in-one-wp-preloader' ),
				__(
					'Click one of the colors, such as White, Dark, Blue or Purple, or open the custom color picker for any other color.',
					'all-in-one-wp-preloader'
				),
			],
			[
				__( 'Go back to the default', 'all-in-one-wp-preloader' ),
				__(
					'Click **Clear** to use each design’s own background again.',
					'all-in-one-wp-preloader'
				),
			],
			[
				__( 'Save your changes', 'all-in-one-wp-preloader' ),
				__( 'Click **Save Changes**.', 'all-in-one-wp-preloader' ),
			],
		],
		tip: __(
			'Pick the same color as your page background so the reveal feels seamless.',
			'all-in-one-wp-preloader'
		),
	},
	{
		id: 'preview',
		icon: 'eye',
		minutes: 1,
		title: __( 'Preview before you save', 'all-in-one-wp-preloader' ),
		intro: __(
			'See exactly what visitors will see, without changing your live site.',
			'all-in-one-wp-preloader'
		),
		art: <PreviewArt />,
		section: 'preview',
		steps: [
			[
				__( 'Find the preview', 'all-in-one-wp-preloader' ),
				__(
					'The **Live Preview** sits next to the settings, or below them on smaller screens.',
					'all-in-one-wp-preloader'
				),
			],
			[
				__( 'Try things out', 'all-in-one-wp-preloader' ),
				__(
					'Change the design, image or color. The preview updates right away, even while the preloader is off.',
					'all-in-one-wp-preloader'
				),
			],
			[
				__( 'Replay the animation', 'all-in-one-wp-preloader' ),
				__(
					'Click **Play Animation** to watch the preloader hide again.',
					'all-in-one-wp-preloader'
				),
			],
			[
				__( 'Save when you’re happy', 'all-in-one-wp-preloader' ),
				__(
					'Nothing changes on your site until you click **Save Changes**.',
					'all-in-one-wp-preloader'
				),
			],
		],
		tip: __(
			'If you leave the page with unsaved changes, your browser asks you to confirm first.',
			'all-in-one-wp-preloader'
		),
	},
	{
		id: 'troubleshoot',
		icon: 'alert',
		minutes: 3,
		title: __(
			'Fix a preloader that doesn’t show',
			'all-in-one-wp-preloader'
		),
		intro: __(
			'Work through these checks when visitors don’t see the preloader.',
			'all-in-one-wp-preloader'
		),
		art: <TroubleArt />,
		section: 'general',
		steps: [
			[
				__( 'Is it on and saved?', 'all-in-one-wp-preloader' ),
				__(
					'Check **Enable Preloader** is on and that there are no unsaved changes.',
					'all-in-one-wp-preloader'
				),
			],
			[
				__(
					'Is a cache serving old pages?',
					'all-in-one-wp-preloader'
				),
				__(
					'Clear the cache in your caching plugin or hosting panel, then reload your site.',
					'all-in-one-wp-preloader'
				),
			],
			[
				__( 'Does your theme support it?', 'all-in-one-wp-preloader' ),
				__(
					'The preloader is added through the wp_body_open hook. Block themes and most modern themes support it, but a very old theme may not. Try a default theme such as Twenty Twenty-Five to check.',
					'all-in-one-wp-preloader'
				),
			],
			[
				__( 'Does it stay too long?', 'all-in-one-wp-preloader' ),
				__(
					'The preloader hides once the whole page, including images, has loaded. Very large images or slow scripts keep it on screen longer.',
					'all-in-one-wp-preloader'
				),
			],
		],
		tip: __(
			'Still stuck? Ask on the support forum and include your theme’s name and a link to your site.',
			'all-in-one-wp-preloader'
		),
		help: true,
	},
];

// Turn **label** into a UI chip.
function Rich( { text } ) {
	return text.split( /\*\*(.+?)\*\*/g ).map( ( part, index ) =>
		index % 2 === 1 ? (
			<span key={ index } className="ai1wp-gs-ui">
				{ part }
			</span>
		) : (
			part
		)
	);
}

/**
 * Compact tutorial list for the Get Started tab.
 *
 * @param {Object}   props
 * @param {Function} props.openTutorial Opens a tutorial by id.
 */
export function TutorialList( { openTutorial } ) {
	return (
		<div className="ai1wp-gs-tutorial-grid">
			{ getTutorials().map( ( { id, icon, title, minutes }, index ) => (
				<button
					key={ id }
					type="button"
					className="ai1wp-gs-card ai1wp-gs-tile is-link"
					onClick={ () => openTutorial( id ) }
				>
					<span className="ai1wp-gs-chip">
						<Icon name={ icon } />
					</span>
					<span className="ai1wp-gs-tile__text">
						<small>
							{ sprintf(
								/* translators: %d: tutorial number */
								__( 'Tutorial %d', 'all-in-one-wp-preloader' ),
								index + 1
							) }
						</small>
						<strong>{ title }</strong>
						<span className="ai1wp-gs-meta">
							<Icon name="clock" size={ 13 } />
							{ sprintf(
								/* translators: %d: minutes */
								__( '%d min', 'all-in-one-wp-preloader' ),
								minutes
							) }
						</span>
					</span>
					<span className="ai1wp-gs-corner">
						<Icon name="arrowRight" size={ 14 } />
					</span>
				</button>
			) ) }
		</div>
	);
}

/**
 * The Tutorials tab: guide list on the left, the open guide on the right.
 *
 * @param {Object}   props
 * @param {string}   props.guide    Open tutorial id.
 * @param {Function} props.setGuide Opens a tutorial by id.
 */
export default function Tutorials( { guide, setGuide } ) {
	const tutorials = getTutorials();
	const index = Math.max(
		0,
		tutorials.findIndex( ( t ) => t.id === guide )
	);
	const current = tutorials[ index ];
	const next = tutorials[ index + 1 ];

	const open = ( id ) => {
		setGuide( id );
		const panel = document.querySelector( '.ai1wp-gs-tutorial' );
		if ( panel && panel.getBoundingClientRect().top < 100 ) {
			window.scrollTo( {
				top: panel.getBoundingClientRect().top + window.scrollY - 120,
				behavior: 'smooth',
			} );
		}
	};

	const minutes = ( value ) =>
		sprintf(
			/* translators: %d: minutes */
			__( '%d min', 'all-in-one-wp-preloader' ),
			value
		);

	return (
		<section className="ai1wp-gs-section">
			<div className="ai1wp-gs-heading">
				<h2>
					{ __(
						'Learn the preloader, step by step',
						'all-in-one-wp-preloader'
					) }
				</h2>
				<p>
					{ __(
						'Short guides for every setting. Pick one to get started.',
						'all-in-one-wp-preloader'
					) }
				</p>
			</div>

			<div className="ai1wp-gs-tutorials">
				<nav
					className="ai1wp-gs-card ai1wp-gs-tutorial-nav"
					aria-label={ __( 'Tutorials', 'all-in-one-wp-preloader' ) }
				>
					{ tutorials.map( ( t, i ) => (
						<button
							key={ t.id }
							type="button"
							className={ t.id === current.id ? 'is-active' : '' }
							aria-current={
								t.id === current.id ? 'step' : undefined
							}
							onClick={ () => open( t.id ) }
						>
							<span className="ai1wp-gs-tutorial-nav__num">
								{ i + 1 }
							</span>
							<span className="ai1wp-gs-tutorial-nav__text">
								<strong>{ t.title }</strong>
								<small>{ minutes( t.minutes ) }</small>
							</span>
						</button>
					) ) }
				</nav>

				<article
					className="ai1wp-gs-card ai1wp-gs-tutorial"
					key={ current.id }
				>
					<header className="ai1wp-gs-tutorial__head">
						<span className="ai1wp-gs-meta">
							{ sprintf(
								/* translators: 1: tutorial number, 2: number of tutorials */
								__(
									'Tutorial %1$d of %2$d',
									'all-in-one-wp-preloader'
								),
								index + 1,
								tutorials.length
							) }
							<span aria-hidden="true">·</span>
							<Icon name="clock" size={ 13 } />
							{ minutes( current.minutes ) }
						</span>
						<h3>{ current.title }</h3>
						<p>{ current.intro }</p>
					</header>

					<div className="ai1wp-gs-tutorial__art">
						{ current.art }
					</div>

					<ol className="ai1wp-gs-tutorial__steps">
						{ current.steps.map( ( [ title, text ], i ) => (
							<li key={ title }>
								<span className="ai1wp-gs-tutorial__num">
									{ i + 1 }
								</span>
								<div>
									<strong>{ title }</strong>
									<p>
										<Rich text={ text } />
									</p>
								</div>
							</li>
						) ) }
					</ol>

					{ current.tip && (
						<div className="ai1wp-gs-tip">
							<Icon name="bulb" size={ 18 } />
							<p>
								<strong>
									{ __( 'Tip:', 'all-in-one-wp-preloader' ) }
								</strong>{ ' ' }
								{ current.tip }
							</p>
						</div>
					) }

					<footer className="ai1wp-gs-tutorial__foot">
						{ current.help ? (
							<a
								className="ai1wp-gs-btn"
								href={ SUPPORT_URL }
								target="_blank"
								rel="noopener noreferrer"
							>
								{ __(
									'Ask on the support forum',
									'all-in-one-wp-preloader'
								) }
								<Icon name="arrowUpRight" size={ 14 } />
							</a>
						) : (
							<a
								className="ai1wp-gs-btn"
								href={ settingsLink( current.section ) }
							>
								{ __(
									'Try it in Settings',
									'all-in-one-wp-preloader'
								) }
								<Icon name="arrowRight" size={ 14 } />
							</a>
						) }
						{ next && (
							<button
								type="button"
								className="ai1wp-gs-next"
								onClick={ () => open( next.id ) }
							>
								<small>
									{ __(
										'Next tutorial',
										'all-in-one-wp-preloader'
									) }
								</small>
								<span>
									{ next.title }
									<Icon name="arrowRight" size={ 14 } />
								</span>
							</button>
						) }
					</footer>
				</article>
			</div>
		</section>
	);
}
