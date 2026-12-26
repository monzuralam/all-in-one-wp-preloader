/**
 * Hide the preloader once the page has loaded, or after the maximum wait time.
 * Printed inline right after the preloader markup ( Frontend::render() ).
 */
( function () {
	var script = document.currentScript;
	var wait = ( script && parseInt( script.getAttribute( 'data-max-wait' ), 10 ) ) || 5;
	var preloader = document.getElementById( 'ai1wp-preloader' );
	var close = preloader && preloader.querySelector( '.ai1wp-style-3-close' );
	var timer;

	function hide() {
		clearTimeout( timer );
		window.removeEventListener( 'load', hide );
		document.body.classList.add( 'page-loaded' );

		// Some designs only slide away, so take them out of reach of assistive technology too.
		if ( preloader ) {
			if ( preloader.contains( document.activeElement ) ) {
				document.activeElement.blur();
			}
			preloader.setAttribute( 'aria-hidden', 'true' );
		}
	}

	if ( 'complete' === document.readyState ) {
		hide();
		return;
	}

	if ( close ) {
		close.addEventListener( 'click', hide );
	}

	window.addEventListener( 'load', hide );
	timer = setTimeout( hide, wait * 1000 );
} )();
