<?php
/**
 * Frontend preloader.
 *
 * @package AI1WP
 */

namespace AI1WP;

// If this file is called directly, abort.
if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

/**
 * Frontend Preloader
 */
class Frontend {

	/**
	 * Register Hooks
	 */
	public function __construct() {
		add_action( 'wp_enqueue_scripts', array( $this, 'enqueue' ) );
		add_action( 'wp_head', array( $this, 'noscript' ) );
		add_action( 'wp_body_open', array( $this, 'render' ) );
	}

	/**
	 * Enqueue Style
	 * Printed inline, so the preloader adds no render-blocking request.
	 */
	public function enqueue() {
		if ( ! Options::get( 'enable' ) ) {
			return;
		}

		wp_register_style( 'ai1wp', false, array(), AI1WP_VERSION );
		wp_enqueue_style( 'ai1wp' );
		wp_add_inline_style( 'ai1wp', $this->style() . $this->dynamic_style() . $this->failsafe_style() );
	}

	/**
	 * Hide the preloader when JavaScript is turned off.
	 */
	public function noscript() {
		if ( ! Options::get( 'enable' ) ) {
			return;
		}
		echo '<noscript><style>' . esc_html( $this->selector() ) . '{display:none !important;}</style></noscript>' . "\n";
	}

	/**
	 * CSS of the Chosen Design
	 * Takes the shared rules and one "Preloader Style N" section from style.css.
	 */
	private function style() {
		$css      = $this->read( 'css/style.css' );
		$sections = preg_split( '~/\*-+\s*// (Shared|Preloader Style \d+)\s.*?\*/~s', $css, -1, PREG_SPLIT_DELIM_CAPTURE );
		$chosen   = '';
		$count    = is_array( $sections ) ? count( $sections ) : 0;

		for ( $i = 1; $i + 1 < $count; $i += 2 ) {
			if ( in_array( $sections[ $i ], array( 'Shared', 'Preloader Style ' . Options::get( 'layout' ) ), true ) ) {
				$chosen .= $sections[ $i + 1 ];
			}
		}

		// Remove comments and extra white space.
		$chosen = preg_replace( '~/\*.*?\*/~s', '', $chosen );
		return trim( preg_replace( '/\s+/', ' ', $chosen ) );
	}

	/**
	 * Failsafe Style
	 * Hides the preloader with CSS alone if the script is blocked, delayed or broken.
	 * Starts 2 seconds after the maximum wait time, so it never cuts the hide animation.
	 */
	private function failsafe_style() {
		$delay = Options::get( 'max_wait' ) + 2;
		return '@keyframes ai1wp-failsafe{to{visibility:hidden;}}' . $this->selector() . '{animation:ai1wp-failsafe 1ms linear ' . $delay . 's forwards;}';
	}

	/**
	 * Selector of the Outer Preloader Element
	 */
	private function selector() {
		$layout = Options::get( 'layout' );
		return '3' === $layout ? '.loader-wrap' : '.ai1wp-style-' . $layout;
	}

	/**
	 * Read a File From the Assets Folder
	 *
	 * @param string $file Path inside assets/.
	 * @return string
	 */
	private function read( $file ) {
		// phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- Local plugin file.
		return (string) file_get_contents( AI1WP_PATH . '/assets/' . $file );
	}

	/**
	 * Preloader Dynamic Style
	 */
	private function dynamic_style() {
		$settings = Options::all();
		$layout   = $settings['layout'];
		$bg_color = $settings['bg_color'];
		$accent   = $settings['accent_color'];
		$dark     = Options::is_dark( $bg_color );
		$vars     = '';
		$rules    = '';

		// Loader 1 keeps a white ring on dark backgrounds, unless a color is chosen.
		if ( ! $accent && '1' === $layout && $dark ) {
			$accent = '#ffffff';
		}

		if ( $bg_color ) {
			$vars .= '--ai1wp-bg:' . $bg_color . ';';
			// Loader 3 & 6 color their inner panels with --ai1wp-bg.
			if ( ! in_array( $layout, array( '3', '6' ), true ) ) {
				$rules .= 'background-color:' . $bg_color . ';';
			}
		}
		if ( $accent ) {
			$vars .= '--ai1wp-accent:' . $accent . ';';
		}
		if ( $settings['logo_size'] ) {
			$vars .= '--ai1wp-logo:' . $settings['logo_size'] . 'px;';
		}
		if ( $dark ) {
			$vars .= '--ai1wp-text:#ffffff;';
		}
		// Loader 2 & 3 show the image as background, others use an <img> tag.
		if ( in_array( $layout, array( '2', '3' ), true ) ) {
			$rules .= 'background-image:url("' . esc_url( $this->logo() ) . '");';
		}

		return ( $vars ? $this->selector() . '{' . $vars . '}' : '' )
			. ( $rules ? '.ai1wp-style-' . $layout . '{' . $rules . '}' : '' );
	}

	/**
	 * Preloader Content
	 */
	public function render() {
		if ( ! Options::get( 'enable' ) ) {
			return;
		}

		$logo = $this->logo();
		$text = Options::get( 'loading_text' );
		include AI1WP_PATH . '/templates/loader-' . Options::get( 'layout' ) . '.php';

		wp_print_inline_script_tag(
			trim( preg_replace( '~^/\*.*?\*/~s', '', $this->read( 'js/main.js' ) ) ),
			array(
				'id'               => 'ai1wp-js',
				'data-max-wait'    => (string) Options::get( 'max_wait' ),
				// Ask Cloudflare and LiteSpeed not to delay it: the page stays covered until it runs.
				'data-cfasync'     => 'false',
				'data-no-optimize' => '1',
			)
		);
	}

	/**
	 * Preloader Image
	 * If no image select then load default image.
	 */
	private function logo() {
		$image = Options::get( 'image' );
		return $image ? $image : Options::default_image();
	}
}
