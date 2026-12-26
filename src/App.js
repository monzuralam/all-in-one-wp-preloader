/**
 * WordPress dependencies
 */
import { useEffect, useState } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import apiFetch from '@wordpress/api-fetch';
import {
	Button,
	Card,
	CardBody,
	CardHeader,
	Notice,
	RangeControl,
	Snackbar,
	TextControl,
	ToggleControl,
} from '@wordpress/components';

/**
 * Internal dependencies
 */
import LayoutPicker from './components/LayoutPicker';
import ImageControl from './components/ImageControl';
import ColorControl from './components/ColorControl';
import Preview from './components/Preview';

const { settings: initialSettings, version } = window.ai1wpAdmin;

export default function App() {
	const [ settings, setSettings ] = useState( initialSettings );
	const [ saved, setSaved ] = useState( initialSettings );
	const [ isSaving, setIsSaving ] = useState( false );
	const [ success, setSuccess ] = useState( '' );
	const [ error, setError ] = useState( '' );

	const isDirty = JSON.stringify( settings ) !== JSON.stringify( saved );

	const update = ( key ) => ( value ) =>
		setSettings( ( prev ) => ( { ...prev, [ key ]: value } ) );

	// Links such as ?page=ai1wp-settings#design (from the Getting Started page)
	// scroll to that section and highlight it briefly.
	useEffect( () => {
		const section = window.location.hash.replace( '#', '' );
		const element =
			section && document.getElementById( `ai1wp-section-${ section }` );
		if ( ! element ) {
			return;
		}
		element.scrollIntoView( { block: 'center' } );
		element.classList.add( 'is-highlighted' );
		const timer = setTimeout(
			() => element.classList.remove( 'is-highlighted' ),
			2000
		);
		return () => clearTimeout( timer );
	}, [] );

	// Warn before leaving with unsaved changes.
	useEffect( () => {
		if ( ! isDirty ) {
			return;
		}
		const warn = ( event ) => {
			event.preventDefault();
			event.returnValue = '';
		};
		window.addEventListener( 'beforeunload', warn );
		return () => window.removeEventListener( 'beforeunload', warn );
	}, [ isDirty ] );

	const save = async () => {
		setIsSaving( true );
		setError( '' );
		try {
			const response = await apiFetch( {
				path: '/wp/v2/settings',
				method: 'POST',
				data: { ai1wp_settings: settings },
			} );
			setSettings( response.ai1wp_settings );
			setSaved( response.ai1wp_settings );
			setSuccess( __( 'Settings saved.', 'all-in-one-wp-preloader' ) );
		} catch ( e ) {
			setError(
				e.message ||
					__(
						'Settings could not be saved.',
						'all-in-one-wp-preloader'
					)
			);
		} finally {
			setIsSaving( false );
		}
	};

	return (
		<div className="ai1wp-app">
			<header className="ai1wp-header">
				<div className="ai1wp-header__brand">
					<span className="ai1wp-header__logo" aria-hidden="true" />
					<h2 className="ai1wp-header__title">
						{ __(
							'All-in-One WP Preloader',
							'all-in-one-wp-preloader'
						) }
					</h2>
					<span className="ai1wp-badge">v{ version }</span>
				</div>
				<div className="ai1wp-header__actions">
					{ isDirty && (
						<span className="ai1wp-header__unsaved">
							{ __(
								'Unsaved changes',
								'all-in-one-wp-preloader'
							) }
						</span>
					) }
					<Button
						variant="primary"
						isBusy={ isSaving }
						disabled={ ! isDirty || isSaving }
						onClick={ save }
						__next40pxDefaultSize
					>
						{ isSaving
							? __( 'Saving…', 'all-in-one-wp-preloader' )
							: __( 'Save Changes', 'all-in-one-wp-preloader' ) }
					</Button>
				</div>
			</header>

			{ error && (
				<Notice
					className="ai1wp-error"
					status="error"
					onRemove={ () => setError( '' ) }
				>
					{ error }
				</Notice>
			) }

			<div className="ai1wp-body">
				<div className="ai1wp-main">
					<Card id="ai1wp-section-general">
						<CardHeader>
							<h3>
								{ __( 'General', 'all-in-one-wp-preloader' ) }
							</h3>
						</CardHeader>
						<CardBody>
							<ToggleControl
								__nextHasNoMarginBottom
								label={ __(
									'Enable Preloader',
									'all-in-one-wp-preloader'
								) }
								help={ __(
									'Show the preloader to visitors while the page loads.',
									'all-in-one-wp-preloader'
								) }
								checked={ settings.enable }
								onChange={ update( 'enable' ) }
							/>
						</CardBody>
					</Card>

					<Card id="ai1wp-section-design">
						<CardHeader>
							<h3>
								{ __(
									'Preloader Design',
									'all-in-one-wp-preloader'
								) }
							</h3>
						</CardHeader>
						<CardBody>
							<LayoutPicker
								value={ settings.layout }
								onChange={ update( 'layout' ) }
							/>
						</CardBody>
					</Card>

					<Card id="ai1wp-section-appearance">
						<CardHeader>
							<h3>
								{ __(
									'Appearance',
									'all-in-one-wp-preloader'
								) }
							</h3>
						</CardHeader>
						<CardBody className="ai1wp-appearance">
							<ImageControl
								value={ settings.image }
								onChange={ update( 'image' ) }
							/>
							<div className="ai1wp-appearance__fields">
								<RangeControl
									__nextHasNoMarginBottom
									__next40pxDefaultSize
									label={ __(
										'Logo Size (px)',
										'all-in-one-wp-preloader'
									) }
									min={ 40 }
									max={ 240 }
									value={
										settings.logo_size ||
										( [ '1', '2', '3' ].includes(
											settings.layout
										)
											? 100
											: 80 )
									}
									onChange={ ( value ) =>
										update( 'logo_size' )( value || 0 )
									}
								/>
								<TextControl
									__nextHasNoMarginBottom
									__next40pxDefaultSize
									label={ __(
										'Loading Text',
										'all-in-one-wp-preloader'
									) }
									help={ __(
										'Shown under the logo. Leave empty for no text.',
										'all-in-one-wp-preloader'
									) }
									placeholder={ __(
										'Loading…',
										'all-in-one-wp-preloader'
									) }
									maxLength={ 80 }
									value={ settings.loading_text }
									onChange={ update( 'loading_text' ) }
								/>
							</div>
							<ColorControl
								id="ai1wp-bg-color"
								label={ __(
									'Background Color',
									'all-in-one-wp-preloader'
								) }
								value={ settings.bg_color }
								onChange={ update( 'bg_color' ) }
							/>
							<ColorControl
								id="ai1wp-accent-color"
								label={ __(
									'Loader Color',
									'all-in-one-wp-preloader'
								) }
								help={
									[ '2', '3' ].includes( settings.layout )
										? __(
												'Loader 2 and Loader 3 have no moving parts to color.',
												'all-in-one-wp-preloader'
											)
										: __(
												'Color of the ring, dots, bar or ripples.',
												'all-in-one-wp-preloader'
											)
								}
								value={ settings.accent_color }
								onChange={ update( 'accent_color' ) }
							/>
						</CardBody>
					</Card>

					<Card id="ai1wp-section-advanced">
						<CardHeader>
							<h3>
								{ __( 'Advanced', 'all-in-one-wp-preloader' ) }
							</h3>
						</CardHeader>
						<CardBody className="ai1wp-advanced">
							<RangeControl
								__nextHasNoMarginBottom
								__next40pxDefaultSize
								label={ __(
									'Maximum wait time (seconds)',
									'all-in-one-wp-preloader'
								) }
								help={ __(
									'The preloader hides after this time, even if a slow image, font or ad is still loading.',
									'all-in-one-wp-preloader'
								) }
								min={ 1 }
								max={ 30 }
								value={ settings.max_wait }
								onChange={ ( value ) =>
									update( 'max_wait' )( value || 5 )
								}
							/>
							<ToggleControl
								__nextHasNoMarginBottom
								label={ __(
									'Delete data on uninstall',
									'all-in-one-wp-preloader'
								) }
								help={
									settings.delete_data
										? __(
												'All plugin settings will be removed when the plugin is deleted.',
												'all-in-one-wp-preloader'
											)
										: __(
												'Settings are kept when the plugin is deleted, so you can reinstall it without losing them.',
												'all-in-one-wp-preloader'
											)
								}
								checked={ settings.delete_data }
								onChange={ update( 'delete_data' ) }
							/>
						</CardBody>
					</Card>
				</div>

				<aside className="ai1wp-aside" id="ai1wp-section-preview">
					<Preview settings={ settings } />
				</aside>
			</div>

			{ success && (
				<div className="ai1wp-snackbar">
					<Snackbar onRemove={ () => setSuccess( '' ) }>
						{ success }
					</Snackbar>
				</div>
			) }
		</div>
	);
}
