/**
 * WordPress dependencies
 */
import { useCallback, useEffect, useRef, useState } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import {
	Button,
	Card,
	CardBody,
	CardHeader,
	Notice,
} from '@wordpress/components';

const { templates, styleUrl, defaultImage, siteTitle, siteUrl } =
	window.ai1wpAdmin;

// Delay before the "page loaded" state, same as visitors waiting for the page.
const PLAY_DELAY = 1200;

// Same as Options::is_dark().
function isDark( color ) {
	let hex = color.replace( '#', '' );
	if ( hex.length === 3 ) {
		hex = hex.replace( /./g, '$&$&' );
	}
	if ( hex.length !== 6 ) {
		return false;
	}
	const luminance = [ 0.2126, 0.7152, 0.0722 ].reduce( ( sum, weight, i ) => {
		const channel = parseInt( hex.substr( i * 2, 2 ), 16 ) / 255;
		return (
			sum +
			weight *
				( channel <= 0.03928
					? channel / 12.92
					: Math.pow( ( channel + 0.055 ) / 1.055, 2.4 ) )
		);
	}, 0 );
	return luminance < 0.2;
}

// Same rules as Frontend::dynamic_style().
function dynamicStyle( settings, image ) {
	const { layout, bg_color: color, logo_size: logoSize } = settings;
	const dark = isDark( color );
	const accent =
		settings.accent_color || ( layout === '1' && dark ? '#ffffff' : '' );
	let vars = '';
	let rules = '';
	if ( color ) {
		vars += `--ai1wp-bg:${ color };`;
		// Loader 3 & 6 color their inner panels with --ai1wp-bg.
		if ( ! [ '3', '6' ].includes( layout ) ) {
			rules += `background-color:${ color };`;
		}
	}
	if ( accent ) {
		vars += `--ai1wp-accent:${ accent };`;
	}
	if ( logoSize ) {
		vars += `--ai1wp-logo:${ logoSize }px;`;
	}
	if ( dark ) {
		vars += '--ai1wp-text:#ffffff;';
	}
	// Loader 2 & 3 show the image as background, others use an <img> tag.
	if ( [ '2', '3' ].includes( layout ) ) {
		rules += `background-image:url("${ image.replace( /"/g, '%22' ) }");`;
	}
	return `#ai1wp-preloader{${ vars }}.ai1wp-style-${ layout }{${ rules }}`;
}

function escapeHtml( text ) {
	const div = document.createElement( 'div' );
	div.textContent = text;
	return div.innerHTML;
}

function previewDocument( layout ) {
	return (
		'<!doctype html><html><head>' +
		`<link rel="stylesheet" href="${ styleUrl }">` +
		'<style>' +
		'body{margin:0;padding:40px;font:14px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;color:#50575e;}' +
		'h2{margin:0 0 8px;color:#1e1e1e;}' +
		'</style>' +
		'<style id="ai1wp-dynamic"></style>' +
		'</head><body>' +
		`<h2>${ escapeHtml( siteTitle ) }</h2>` +
		`<p>${ escapeHtml(
			__(
				'Your page content appears here once the preloader hides.',
				'all-in-one-wp-preloader'
			)
		) }</p>` +
		( templates[ layout ] || '' ) +
		'</body></html>'
	);
}

export default function Preview( { settings } ) {
	const frame = useRef();
	const timer = useRef();
	const playing = useRef( false );
	const [ run, setRun ] = useState( 0 );

	const image = settings.image || defaultImage;

	// Apply the settings to the current preview document.
	const apply = useCallback( () => {
		const doc = frame.current && frame.current.contentDocument;
		const style = doc && doc.getElementById( 'ai1wp-dynamic' );
		if ( ! style ) {
			return;
		}
		style.textContent = dynamicStyle( settings, image );
		doc.querySelectorAll( '.preloader img' ).forEach( ( img ) => {
			img.src = image;
		} );
		const text = doc.querySelector( '#ai1wp-preloader [role="status"]' );
		if ( text ) {
			text.className = settings.loading_text
				? 'ai1wp-text'
				: 'ai1wp-sr-text';
			text.textContent =
				settings.loading_text ||
				__( 'Loading…', 'all-in-one-wp-preloader' );
		}
	}, [ settings, image ] );

	useEffect( apply, [ apply ] );
	useEffect( () => () => clearTimeout( timer.current ), [] );

	const onLoad = () => {
		apply();
		const { body } = frame.current.contentDocument;
		const close = body.querySelector( '.ai1wp-style-3-close' );
		if ( close ) {
			close.addEventListener( 'click', () =>
				body.classList.add( 'page-loaded' )
			);
		}
		if ( playing.current ) {
			playing.current = false;
			const doc = frame.current.contentDocument;
			timer.current = setTimeout(
				() => doc.body.classList.add( 'page-loaded' ),
				PLAY_DELAY
			);
		}
	};

	const play = () => {
		clearTimeout( timer.current );
		playing.current = true;
		setRun( ( value ) => value + 1 );
	};

	return (
		<Card className="ai1wp-preview">
			<CardHeader>
				<h3>{ __( 'Live Preview', 'all-in-one-wp-preloader' ) }</h3>
				<Button variant="secondary" size="compact" onClick={ play }>
					{ __( 'Play Animation', 'all-in-one-wp-preloader' ) }
				</Button>
			</CardHeader>
			<CardBody>
				{ ! settings.enable && (
					<Notice status="warning" isDismissible={ false }>
						{ __(
							'Preloader is disabled. Visitors will not see it until you enable it.',
							'all-in-one-wp-preloader'
						) }
					</Notice>
				) }
				<div className="ai1wp-browser">
					<div className="ai1wp-browser__bar" aria-hidden="true">
						<span className="ai1wp-browser__dots">
							<span />
							<span />
							<span />
						</span>
						<span className="ai1wp-browser__url">{ siteUrl }</span>
					</div>
					<iframe
						key={ `${ settings.layout }-${ run }` }
						ref={ frame }
						className="ai1wp-browser__frame"
						title={ __(
							'Preloader Preview',
							'all-in-one-wp-preloader'
						) }
						srcDoc={ previewDocument( settings.layout ) }
						onLoad={ onLoad }
					/>
				</div>
				<p className="ai1wp-preview__help">
					{ __(
						'Preview updates as you change settings. Changes are not saved until you click Save Changes.',
						'all-in-one-wp-preloader'
					) }
				</p>
			</CardBody>
		</Card>
	);
}
