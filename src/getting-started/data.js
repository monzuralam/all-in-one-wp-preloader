/**
 * WordPress dependencies
 */
import { __, sprintf } from '@wordpress/i18n';

const data = window.ai1wpAdmin || {};

export const PLUGIN_URL =
	'https://wordpress.org/plugins/all-in-one-wp-preloader/';
export const SUPPORT_URL =
	'https://wordpress.org/support/plugin/all-in-one-wp-preloader/';
export const REVIEW_URL =
	'https://wordpress.org/support/plugin/all-in-one-wp-preloader/reviews/#new-post';
export const VIDEO_URL = 'https://youtu.be/GKhpnuLhDLE';

export const version = data.version || '';
export const pluginUrl = data.pluginUrl || '';

/**
 * Link to a section of the settings page ( App.js scrolls to it ).
 *
 * @param {string} section general, design, appearance, advanced or preview.
 * @return {string} URL.
 */
export const settingsLink = ( section ) =>
	`${ data.settingsUrl }${ section ? `#${ section }` : '' }`;

/**
 * The 7 designs, named as in the readme screenshots.
 *
 * @return {Array} Designs.
 */
export const getDesigns = () => [
	{
		value: '1',
		name: __( 'Spinning Ring', 'all-in-one-wp-preloader' ),
		desc: __(
			'Your logo inside a spinning ring.',
			'all-in-one-wp-preloader'
		),
	},
	{
		value: '2',
		name: __( 'Slide Away', 'all-in-one-wp-preloader' ),
		desc: __(
			'A centered image that slides away.',
			'all-in-one-wp-preloader'
		),
	},
	{
		value: '3',
		name: __( 'Three-Panel Reveal', 'all-in-one-wp-preloader' ),
		desc: __(
			'Three panels pull back to reveal the page.',
			'all-in-one-wp-preloader'
		),
	},
	{
		value: '4',
		name: __( 'Bouncing Dots', 'all-in-one-wp-preloader' ),
		desc: __(
			'Your logo with bouncing dots, fades out.',
			'all-in-one-wp-preloader'
		),
	},
	{
		value: '5',
		name: __( 'Progress Bar', 'all-in-one-wp-preloader' ),
		desc: __(
			'Your logo with a progress bar, slides up.',
			'all-in-one-wp-preloader'
		),
	},
	{
		value: '6',
		name: __( 'Split Curtain', 'all-in-one-wp-preloader' ),
		desc: __(
			'An orbiting dot, then curtains open.',
			'all-in-one-wp-preloader'
		),
	},
	{
		value: '7',
		name: __( 'Circle Reveal', 'all-in-one-wp-preloader' ),
		desc: __(
			'Soft ripples, then a closing circle.',
			'all-in-one-wp-preloader'
		),
	},
];

/**
 * Live summary of the saved settings.
 *
 * @return {Object} Cards and whether the preloader is on.
 */
export function getSetup() {
	const settings = data.settings || {};
	const designs = getDesigns();
	const design =
		designs.find( ( d ) => d.value === settings.layout ) || designs[ 0 ];

	return {
		enabled: !! settings.enable,
		layout: design.value,
		cards: [
			{
				id: 'status',
				icon: 'power',
				label: __( 'Preloader', 'all-in-one-wp-preloader' ),
				value: settings.enable
					? __( 'On', 'all-in-one-wp-preloader' )
					: __( 'Off', 'all-in-one-wp-preloader' ),
				note: settings.enable
					? __(
							'Visitors see it on every page',
							'all-in-one-wp-preloader'
						)
					: __(
							'Visitors don’t see it yet',
							'all-in-one-wp-preloader'
						),
				state: settings.enable ? 'on' : 'off',
				href: settingsLink( 'general' ),
			},
			{
				id: 'design',
				icon: 'layout',
				label: sprintf(
					/* translators: %s: design number */
					__( 'Design · Loader %s', 'all-in-one-wp-preloader' ),
					design.value
				),
				value: design.name,
				note: design.desc,
				href: settingsLink( 'design' ),
			},
			{
				id: 'image',
				icon: 'image',
				label: __( 'Preloader image', 'all-in-one-wp-preloader' ),
				value: settings.image
					? __( 'Your image', 'all-in-one-wp-preloader' )
					: __( 'Default', 'all-in-one-wp-preloader' ),
				note: settings.image
					? __( 'From your Media Library', 'all-in-one-wp-preloader' )
					: __(
							'The built-in image is used',
							'all-in-one-wp-preloader'
						),
				image: settings.image || data.defaultImage,
				href: settingsLink( 'appearance' ),
			},
			{
				id: 'color',
				icon: 'palette',
				label: __( 'Background color', 'all-in-one-wp-preloader' ),
				value: settings.bg_color
					? settings.bg_color.toUpperCase()
					: __( 'Default', 'all-in-one-wp-preloader' ),
				note: settings.bg_color
					? __( 'Custom color', 'all-in-one-wp-preloader' )
					: __(
							'Each design’s own color',
							'all-in-one-wp-preloader'
						),
				swatch: settings.bg_color || '',
				href: settingsLink( 'appearance' ),
			},
		],
	};
}

export const getFaqs = () => [
	{
		q: __( 'Where are the settings?', 'all-in-one-wp-preloader' ),
		a: __(
			'In your WordPress admin, open All-in-One WP Preloader → Settings in the left menu.',
			'all-in-one-wp-preloader'
		),
	},
	{
		q: __(
			'The preloader doesn’t show on my site. Why?',
			'all-in-one-wp-preloader'
		),
		a: __(
			'Check that Enable Preloader is on and your changes are saved, then clear any page cache. The preloader is added through the wp_body_open hook, which block themes and most modern classic themes support. A very old theme that doesn’t call wp_body_open() can’t show it.',
			'all-in-one-wp-preloader'
		),
	},
	{
		q: __( 'When does the preloader hide?', 'all-in-one-wp-preloader' ),
		a: __(
			'As soon as the browser has finished loading the page, including images, the preloader plays its hide animation and the page appears. If something is slow to load, it hides after the Maximum wait time (5 seconds by default), which you can change under Advanced.',
			'all-in-one-wp-preloader'
		),
	},
	{
		q: __( 'Can I use my own logo?', 'all-in-one-wp-preloader' ),
		a: __(
			'Yes. Choose any image from the Media Library under Preloader Image. If no image is selected, the default image is used.',
			'all-in-one-wp-preloader'
		),
	},
	{
		q: __(
			'Can I preview the preloader before turning it on?',
			'all-in-one-wp-preloader'
		),
		a: __(
			'Yes. The Live Preview on the settings page updates as you change the design, image or color, even while the preloader is off. Click Play Animation to replay the hide animation.',
			'all-in-one-wp-preloader'
		),
	},
	{
		q: __( 'Will it slow down my website?', 'all-in-one-wp-preloader' ),
		a: __(
			'The plugin adds no CSS or JavaScript files to your pages. Only the CSS for the design you chose and a tiny script are printed in the page, and only when the preloader is on. It doesn’t need jQuery and makes no external requests.',
			'all-in-one-wp-preloader'
		),
	},
	{
		q: __(
			'Will I lose my settings when I update from 1.0.0?',
			'all-in-one-wp-preloader'
		),
		a: __(
			'No. Your settings are moved to the new format automatically the first time the updated plugin runs.',
			'all-in-one-wp-preloader'
		),
	},
	{
		q: __(
			'What happens to my settings if I delete the plugin?',
			'all-in-one-wp-preloader'
		),
		a: __(
			'They’re kept, so you can reinstall without setting it up again. To remove everything, turn on Delete data on uninstall under Advanced before deleting the plugin. Deactivating always keeps your settings.',
			'all-in-one-wp-preloader'
		),
	},
];

// Kept in step with the changelog in readme.txt.
export const getReleases = () => [
	{
		version: '1.0.3',
		items: [
			[
				'new',
				__(
					'Loader Color setting for the ring, dots, bar and ripples.',
					'all-in-one-wp-preloader'
				),
			],
			[
				'new',
				__(
					'Logo Size setting, from 40 to 240 pixels.',
					'all-in-one-wp-preloader'
				),
			],
			[
				'new',
				__(
					'Loading Text setting, to show your own message under the logo.',
					'all-in-one-wp-preloader'
				),
			],
			[
				'new',
				__(
					'Maximum wait time setting (5 seconds by default), so a slow page never stays behind the preloader.',
					'all-in-one-wp-preloader'
				),
			],
			[
				'new',
				__(
					'Visitors with JavaScript turned off see the page instead of the preloader.',
					'all-in-one-wp-preloader'
				),
			],
			[
				'improved',
				__(
					'The preloader no longer needs jQuery.',
					'all-in-one-wp-preloader'
				),
			],
			[
				'improved',
				__(
					'Only the CSS for the chosen design is printed in the page, with no extra CSS or JavaScript files.',
					'all-in-one-wp-preloader'
				),
			],
			[
				'improved',
				__(
					'The preloader hides with CSS alone if its script is blocked or delayed.',
					'all-in-one-wp-preloader'
				),
			],
			[
				'improved',
				__(
					'Accessibility: screen readers announce "Loading" and ignore the preloader once it hides.',
					'all-in-one-wp-preloader'
				),
			],
			[
				'improved',
				__(
					'Accessibility: visitors who prefer reduced motion get a still preloader with a short fade.',
					'all-in-one-wp-preloader'
				),
			],
			[
				'improved',
				__(
					'Accessibility: choose a design with the arrow keys on the settings page.',
					'all-in-one-wp-preloader'
				),
			],
			[
				'improved',
				__(
					'New default image: a sharp, unbranded logo that works on any background color.',
					'all-in-one-wp-preloader'
				),
			],
			[
				'fix',
				__(
					'The Loader 3 close label is now a real button that closes the preloader.',
					'all-in-one-wp-preloader'
				),
			],
			[
				'fix',
				__(
					'Loader 3 now uses your background color on its three panels.',
					'all-in-one-wp-preloader'
				),
			],
			[
				'fix',
				__(
					'The Loader 1 ring is now visible on light backgrounds.',
					'all-in-one-wp-preloader'
				),
			],
		],
	},
	{
		version: '1.0.2',
		items: [
			[
				'new',
				__(
					'Getting Started page with a setup summary, step-by-step tutorials, FAQ and changelog.',
					'all-in-one-wp-preloader'
				),
			],
			[
				'new',
				__(
					'One-time welcome notice after the plugin is first activated.',
					'all-in-one-wp-preloader'
				),
			],
			[
				'new',
				__(
					'"Settings" and "Getting Started" links on the Plugins screen.',
					'all-in-one-wp-preloader'
				),
			],
			[
				'fix',
				__(
					'Loader 3 panels slide back one after another when the preloader hides, and no longer block the page afterwards.',
					'all-in-one-wp-preloader'
				),
			],
		],
	},
	{
		version: '1.0.1',
		items: [
			[
				'new',
				__(
					'Settings page rebuilt with React and WordPress components.',
					'all-in-one-wp-preloader'
				),
			],
			[
				'new',
				__(
					'Live preview with a replay button for the hide animation.',
					'all-in-one-wp-preloader'
				),
			],
			[
				'new',
				__(
					'4 new designs: Bouncing Dots, Progress Bar, Split Curtain and Circle Reveal.',
					'all-in-one-wp-preloader'
				),
			],
			[
				'new',
				__(
					'"Delete data on uninstall" option to remove all plugin data when the plugin is deleted.',
					'all-in-one-wp-preloader'
				),
			],
			[
				'improved',
				__(
					'Carbon Fields library removed, making the plugin much smaller.',
					'all-in-one-wp-preloader'
				),
			],
			[
				'improved',
				__(
					'Preloader CSS and JavaScript load only when the preloader is on.',
					'all-in-one-wp-preloader'
				),
			],
			[
				'improved',
				__(
					'Settings are stored in a single option and migrated automatically.',
					'all-in-one-wp-preloader'
				),
			],
			[
				'fix',
				__( 'Compatibility with jQuery 3.', 'all-in-one-wp-preloader' ),
			],
		],
	},
	{
		version: '1.0.0',
		items: [ [ 'new', __( 'First release.', 'all-in-one-wp-preloader' ) ] ],
	},
];

export const getBadgeLabel = ( type ) =>
	( {
		new: __( 'New', 'all-in-one-wp-preloader' ),
		improved: __( 'Improved', 'all-in-one-wp-preloader' ),
		fix: __( 'Fix', 'all-in-one-wp-preloader' ),
	} )[ type ];
