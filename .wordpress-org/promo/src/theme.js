import { loadFont } from '@remotion/google-fonts/Inter';

const { fontFamily } = loadFont( 'normal', {
	weights: [ '400', '500', '600', '700', '800' ],
	subsets: [ 'latin' ],
} );

export const FONT = fontFamily;

export const COLORS = {
	blue: '#3858e9',
	purple: '#6c3fd1',
	violet: '#9b51e0',
	ink: '#1f2340',
	text: '#1e1e1e',
	muted: '#757575',
	border: '#e0e0e0',
	night: '#0b0d24',
};

export const GRADIENT = `linear-gradient(135deg, ${ COLORS.blue } 0%, ${ COLORS.purple } 55%, ${ COLORS.violet } 100%)`;
export const LOGO_GRADIENT = `linear-gradient(135deg, ${ COLORS.blue }, ${ COLORS.violet })`;

// Demo site shown in the video.
export const SITE = {
	name: 'Preloader',
	url: 'preloader.local',
};
