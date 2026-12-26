/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';

/**
 * Internal dependencies
 */
import Icon from './Icon';
import { pluginUrl } from './data';

// Decorative mini-previews of the settings page. All aria-hidden.

const SWATCHES = [
	'#ffffff',
	'#1e1e1e',
	'#2271b1',
	'#6c3fd1',
	'#00a32a',
	'#d63638',
];

export function Thumb( { layout } ) {
	return (
		<span
			className={ `ai1wp-layout__thumb ai1wp-layout__thumb--${ layout }` }
			aria-hidden="true"
		>
			<span />
			<span />
			<span />
		</span>
	);
}

export function EnableArt() {
	return (
		<div className="ai1wp-gs-art" aria-hidden="true">
			<div className="ai1wp-gs-art__title">
				{ __( 'General', 'all-in-one-wp-preloader' ) }
			</div>
			<div className="ai1wp-gs-art__row">
				<span className="ai1wp-gs-art__text">
					<strong>
						{ __( 'Enable Preloader', 'all-in-one-wp-preloader' ) }
					</strong>
					<i />
				</span>
				<span className="ai1wp-gs-art__toggle is-on">
					<i />
				</span>
			</div>
			<span className="ai1wp-gs-art__button">
				{ __( 'Save Changes', 'all-in-one-wp-preloader' ) }
			</span>
		</div>
	);
}

export function DesignArt() {
	return (
		<div className="ai1wp-gs-art ai1wp-gs-art--designs" aria-hidden="true">
			{ [ '1', '4', '7' ].map( ( layout ) => (
				<div
					key={ layout }
					className={ `ai1wp-gs-art__design ${
						layout === '4' ? 'is-selected' : ''
					}` }
				>
					<Thumb layout={ layout } />
				</div>
			) ) }
		</div>
	);
}

export function AppearanceArt() {
	return (
		<div
			className="ai1wp-gs-art ai1wp-gs-art--appearance"
			aria-hidden="true"
		>
			<div className="ai1wp-gs-art__image">
				<img
					src={ `${ pluginUrl }/assets/images/default-logo.svg` }
					alt=""
				/>
			</div>
			<div className="ai1wp-gs-art__swatches">
				{ SWATCHES.map( ( color, index ) => (
					<span
						key={ color }
						className={ index === 3 ? 'is-selected' : '' }
						style={ { background: color } }
					/>
				) ) }
			</div>
		</div>
	);
}

export function PreviewArt() {
	return (
		<div className="ai1wp-gs-art ai1wp-gs-art--preview" aria-hidden="true">
			<div className="ai1wp-gs-art__browser">
				<span />
				<span />
				<span />
			</div>
			<div className="ai1wp-gs-art__screen">
				<Thumb layout="1" />
			</div>
			<span className="ai1wp-gs-art__play">
				<Icon name="play" size={ 12 } />
				{ __( 'Play Animation', 'all-in-one-wp-preloader' ) }
			</span>
		</div>
	);
}

export function TroubleArt() {
	return (
		<div className="ai1wp-gs-art ai1wp-gs-art--trouble" aria-hidden="true">
			<div className="ai1wp-gs-art__check is-ok">
				<Icon name="check" size={ 12 } />
				{ __( 'Enable Preloader', 'all-in-one-wp-preloader' ) }
			</div>
			<div className="ai1wp-gs-art__check is-ok">
				<Icon name="check" size={ 12 } />
				{ __( 'Changes saved', 'all-in-one-wp-preloader' ) }
			</div>
			<div className="ai1wp-gs-art__check is-warn">
				<Icon name="alert" size={ 12 } />
				<code>wp_body_open()</code>
			</div>
		</div>
	);
}
