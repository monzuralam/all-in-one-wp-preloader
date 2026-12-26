/**
 * All-in-One WP Preloader - Settings App and Getting Started page
 */
import { createRoot } from '@wordpress/element';

import App from './App';
import GettingStarted from './getting-started/GettingStarted';
import './admin.scss';
import './getting-started/getting-started.scss';

const root = document.getElementById( 'ai1wp-settings-root' );

if ( root ) {
	createRoot( root ).render( <App /> );
}

const gettingStarted = document.getElementById( 'ai1wp-getting-started-root' );

if ( gettingStarted ) {
	createRoot( gettingStarted ).render( <GettingStarted /> );
}
