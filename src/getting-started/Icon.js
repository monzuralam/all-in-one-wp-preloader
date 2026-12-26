// Small stroke icons ( 24x24 grid ) for the Getting Started page.
const PATHS = {
	arrowRight: (
		<>
			<path d="M5 12h14" />
			<path d="m13 6 6 6-6 6" />
		</>
	),
	arrowUpRight: (
		<>
			<path d="M7 17 17 7" />
			<path d="M8 7h9v9" />
		</>
	),
	chevronDown: <path d="m6 9 6 6 6-6" />,
	check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
	power: (
		<>
			<path d="M12 3v9" />
			<path d="M6.3 6.8a8 8 0 1 0 11.4 0" />
		</>
	),
	layout: (
		<>
			<rect x="3" y="3" width="7.5" height="7.5" rx="1.5" />
			<rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" />
			<rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" />
			<rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" />
		</>
	),
	image: (
		<>
			<rect x="3" y="4" width="18" height="16" rx="2" />
			<circle cx="9" cy="10" r="1.8" />
			<path d="m4 18 5.5-5.5L13 16l3-3 4 4" />
		</>
	),
	palette: (
		<>
			<path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-1 2-2 0-1.4-1-1.7-1-3a2 2 0 0 1 2-2h2a4 4 0 0 0 4-4c0-4-4-7-9-7z" />
			<circle cx="7.5" cy="11" r="1" />
			<circle cx="10.5" cy="7" r="1" />
			<circle cx="15" cy="7.5" r="1" />
		</>
	),
	play: <path d="M8 5.5v13l10.5-6.5z" />,
	eye: (
		<>
			<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
			<circle cx="12" cy="12" r="3" />
		</>
	),
	book: (
		<>
			<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" />
			<path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" />
		</>
	),
	video: (
		<>
			<rect x="2.5" y="5" width="19" height="14" rx="3" />
			<path d="m10 9 5 3-5 3z" />
		</>
	),
	lifeBuoy: (
		<>
			<circle cx="12" cy="12" r="9" />
			<circle cx="12" cy="12" r="3.5" />
			<path d="m5.6 5.6 3.9 3.9M14.5 14.5l3.9 3.9M18.4 5.6l-3.9 3.9M9.5 14.5l-3.9 3.9" />
		</>
	),
	question: (
		<>
			<circle cx="12" cy="12" r="9" />
			<path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6" />
			<path d="M12 17h.01" />
		</>
	),
	compass: (
		<>
			<circle cx="12" cy="12" r="9" />
			<path d="m15.5 8.5-2 5-5 2 2-5z" />
		</>
	),
	rocket: (
		<>
			<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2" />
			<path d="M9 15 6 12c1.5-4 5-9 13-9 0 8-5 11.5-9 13z" />
			<circle cx="14.5" cy="9.5" r="1.5" />
		</>
	),
	graduation: (
		<>
			<path d="m2 9 10-5 10 5-10 5z" />
			<path d="M6 11v5c2 2 10 2 12 0v-5" />
			<path d="M22 9v6" />
		</>
	),
	clock: (
		<>
			<circle cx="12" cy="12" r="9" />
			<path d="M12 7v5l3 2" />
		</>
	),
	bulb: (
		<>
			<path d="M9 18h6M10 21h4" />
			<path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" />
		</>
	),
	alert: (
		<>
			<circle cx="12" cy="12" r="9" />
			<path d="M12 7.5v5.5M12 16.5h.01" />
		</>
	),
	star: (
		<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
	),
};

export default function Icon( { name, size = 18, className = '' } ) {
	return (
		<svg
			className={ `ai1wp-gs-icon ${ className }` }
			width={ size }
			height={ size }
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.8"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
			focusable="false"
		>
			{ PATHS[ name ] }
		</svg>
	);
}
