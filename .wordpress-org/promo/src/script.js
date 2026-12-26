/**
 * Voiceover script.
 *
 * Each scene is split into beats ( sentences ). When recording, pause about
 * 1 second between scenes and about half a second between beats, so the sync
 * script can find every beat in the recording.
 *
 * `min` is the shortest time ( seconds ) a beat stays on screen, so visuals
 * always have room to play even if a line is read quickly.
 */
export const SCENES = [
	{
		id: 'hook',
		beats: [
			{ text: 'First impressions happen fast.', min: 2.2 },
			{ text: 'Often before your page has even finished loading.', min: 3 },
		],
	},
	{
		id: 'problem',
		beats: [
			{ text: 'Half-loaded pages, jumping layouts, flashing images.', min: 3.4 },
			{ text: 'It makes your site feel broken.', min: 2.4 },
		],
	},
	{
		id: 'brand',
		beats: [
			{ text: 'Meet All-in-One WP Preloader.', min: 2.6 },
			{ text: 'A beautiful loading screen for your WordPress site.', min: 3 },
		],
	},
	{
		id: 'designs',
		beats: [
			{ text: 'Choose from seven designs.', min: 2 },
			{ text: 'A spinning ring.', min: 2.2 },
			{ text: 'A smooth slide.', min: 2.2 },
			{ text: 'A three-panel reveal.', min: 2.2 },
			{ text: 'Bouncing dots.', min: 2.2 },
			{ text: 'A progress bar.', min: 2.2 },
			{ text: 'Split curtains.', min: 2.2 },
			{ text: 'And a circle reveal.', min: 2.2 },
			{ text: 'Each one hides with its own animation, the moment your page is ready.', min: 4.4 },
		],
	},
	{
		id: 'customize',
		beats: [
			{ text: 'Setup takes seconds.', min: 1.8 },
			{ text: 'Turn it on, pick a design, add your logo, and choose a color.', min: 4.6 },
			{ text: 'The live preview shows exactly what visitors will see, before you save.', min: 5.2 },
		],
	},
	{
		id: 'benefits',
		beats: [
			{ text: "It's lightweight, loads only when enabled, and works with block and classic themes.", min: 5 },
		],
	},
	{
		id: 'cta',
		beats: [
			{ text: 'All-in-One WP Preloader.', min: 2 },
			{ text: 'Free on WordPress.org.', min: 2.2 },
			{ text: 'Give every visit a great first impression.', min: 3.2 },
		],
	},
];
