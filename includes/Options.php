<?php
/**
 * Plugin settings.
 *
 * @package AI1WP
 */

namespace AI1WP;

// If this file is called directly, abort.
if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

/**
 * Plugin Settings
 * All settings are stored in a single option.
 */
class Options {

	/**
	 * Option Name
	 */
	const OPTION = 'ai1wp_settings';

	/**
	 * Preloader Design Options
	 */
	public static function layouts() {
		return array(
			'1' => __( 'Loader 1', 'all-in-one-wp-preloader' ),
			'2' => __( 'Loader 2', 'all-in-one-wp-preloader' ),
			'3' => __( 'Loader 3', 'all-in-one-wp-preloader' ),
			'4' => __( 'Loader 4', 'all-in-one-wp-preloader' ),
			'5' => __( 'Loader 5', 'all-in-one-wp-preloader' ),
			'6' => __( 'Loader 6', 'all-in-one-wp-preloader' ),
			'7' => __( 'Loader 7', 'all-in-one-wp-preloader' ),
		);
	}

	/**
	 * Default Settings
	 */
	public static function defaults() {
		return array(
			'enable'       => false,
			'image'        => '',
			'logo_size'    => 0, // 0: the size of each design.
			'loading_text' => '',
			'bg_color'     => '',
			'accent_color' => '',
			'layout'       => '1',
			'max_wait'     => 5,
			'delete_data'  => false,
		);
	}

	/**
	 * Register Setting
	 * Runs on init so it is available to the REST API ( /wp/v2/settings ) used by the settings app.
	 */
	public static function register() {
		register_setting(
			'ai1wp_settings',
			self::OPTION,
			array(
				'type'              => 'object',
				'sanitize_callback' => array( __CLASS__, 'sanitize' ),
				'default'           => self::defaults(),
				'show_in_rest'      => array(
					'schema' => array(
						'type'                 => 'object',
						'additionalProperties' => false,
						'properties'           => array(
							'enable'       => array( 'type' => 'boolean' ),
							'image'        => array( 'type' => 'string' ),
							'logo_size'    => array( 'type' => 'integer' ),
							'loading_text' => array( 'type' => 'string' ),
							'bg_color'     => array( 'type' => 'string' ),
							'accent_color' => array( 'type' => 'string' ),
							'layout'       => array(
								'type' => 'string',
								'enum' => array_map( 'strval', array_keys( self::layouts() ) ),
							),
							'max_wait'     => array( 'type' => 'integer' ),
							'delete_data'  => array( 'type' => 'boolean' ),
						),
					),
				),
			)
		);
	}

	/**
	 * Default Preloader Image
	 */
	public static function default_image() {
		return AI1WP_URL . '/assets/images/default-logo.svg';
	}

	/**
	 * Get All Settings
	 * Sanitized on read too, so stored values are always safe to output.
	 */
	public static function all() {
		$settings = get_option( self::OPTION, array() );
		return self::sanitize( wp_parse_args( is_array( $settings ) ? $settings : array(), self::defaults() ) );
	}

	/**
	 * Get Single Setting
	 *
	 * @param string $key Setting key.
	 * @return mixed
	 */
	public static function get( $key ) {
		$settings = self::all();
		return isset( $settings[ $key ] ) ? $settings[ $key ] : null;
	}

	/**
	 * Sanitize Settings
	 *
	 * @param mixed $input Raw settings.
	 * @return array
	 */
	public static function sanitize( $input ) {
		$input   = is_array( $input ) ? $input : array();
		$layouts = self::layouts();
		$layout  = isset( $input['layout'] ) ? (string) $input['layout'] : '';
		$color   = isset( $input['bg_color'] ) ? sanitize_hex_color( $input['bg_color'] ) : '';
		$accent  = isset( $input['accent_color'] ) ? sanitize_hex_color( $input['accent_color'] ) : '';
		$size    = isset( $input['logo_size'] ) ? (int) $input['logo_size'] : 0;
		$text    = isset( $input['loading_text'] ) ? sanitize_text_field( $input['loading_text'] ) : '';
		$wait    = isset( $input['max_wait'] ) ? (int) $input['max_wait'] : 5;

		return array(
			'enable'       => ! empty( $input['enable'] ),
			'image'        => isset( $input['image'] ) ? esc_url_raw( $input['image'] ) : '',
			// Pixels, 0 for the size of the design.
			'logo_size'    => $size > 0 ? min( 240, max( 40, $size ) ) : 0,
			'loading_text' => mb_substr( $text, 0, 80 ),
			'bg_color'     => $color ? $color : '',
			'accent_color' => $accent ? $accent : '',
			'layout'       => isset( $layouts[ $layout ] ) ? $layout : '1',
			// Seconds.
			'max_wait'     => min( 30, max( 1, $wait ) ),
			'delete_data'  => ! empty( $input['delete_data'] ),
		);
	}

	/**
	 * Check if White Text Reads Better Than Dark Text on a Color
	 *
	 * @param string $color Hex color, empty for the default white background.
	 * @return bool
	 */
	public static function is_dark( $color ) {
		$hex = ltrim( $color, '#' );
		if ( 3 === strlen( $hex ) ) {
			$hex = $hex[0] . $hex[0] . $hex[1] . $hex[1] . $hex[2] . $hex[2];
		}
		if ( 6 !== strlen( $hex ) ) {
			return false;
		}

		// WCAG relative luminance.
		$luminance = 0;
		foreach ( array( 0.2126, 0.7152, 0.0722 ) as $i => $weight ) {
			$channel    = hexdec( substr( $hex, $i * 2, 2 ) ) / 255;
			$luminance += $weight * ( $channel <= 0.03928 ? $channel / 12.92 : pow( ( $channel + 0.055 ) / 1.055, 2.4 ) );
		}
		// Contrast with white is higher than with #1e1e1e below this point.
		return $luminance < 0.2;
	}
}
