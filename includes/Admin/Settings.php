<?php
/**
 * Settings page.
 *
 * @package AI1WP
 */

namespace AI1WP\Admin;

use AI1WP\Options;

// If this file is called directly, abort.
if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

/**
 * Settings Page
 * React app ( src/ ), built with @wordpress/scripts into build/.
 */
class Settings {

	/**
	 * Page Slug
	 */
	const PAGE = 'ai1wp-settings';

	/**
	 * Register Hooks
	 */
	public function __construct() {
		add_action( 'admin_menu', array( $this, 'menu' ) );
	}

	/**
	 * Admin Menu
	 */
	public function menu() {
		$hook = add_menu_page(
			__( 'All-in-One WP Preloader', 'all-in-one-wp-preloader' ),
			__( 'All-in-One WP Preloader', 'all-in-one-wp-preloader' ),
			'manage_options',
			self::PAGE,
			array( $this, 'render' )
		);
		add_action( 'admin_print_scripts-' . $hook, array( $this, 'enqueue' ) );

		// First submenu item: name it "Settings" instead of repeating the plugin name.
		add_submenu_page(
			self::PAGE,
			__( 'All-in-One WP Preloader', 'all-in-one-wp-preloader' ),
			__( 'Settings', 'all-in-one-wp-preloader' ),
			'manage_options',
			self::PAGE
		);
	}

	/**
	 * Admin Scripts
	 */
	public function enqueue() {
		self::enqueue_assets( true );
	}

	/**
	 * Enqueue the admin app (settings and Getting Started pages share one bundle).
	 *
	 * @param bool $with_media Load the Media Library, needed by the image picker.
	 */
	public static function enqueue_assets( $with_media ) {
		$asset_file = AI1WP_PATH . '/build/index.asset.php';
		if ( ! file_exists( $asset_file ) ) {
			return;
		}
		$asset = include $asset_file;

		if ( $with_media ) {
			wp_enqueue_media();
		}
		wp_enqueue_script( 'ai1wp-admin', AI1WP_URL . '/build/index.js', $asset['dependencies'], $asset['version'], true );
		wp_enqueue_style( 'ai1wp-admin', AI1WP_URL . '/build/index.css', array( 'wp-components' ), $asset['version'] );
		wp_style_add_data( 'ai1wp-admin', 'rtl', 'replace' );
		wp_set_script_translations( 'ai1wp-admin', 'all-in-one-wp-preloader', AI1WP_PATH . '/languages' );

		wp_add_inline_script( 'ai1wp-admin', 'window.ai1wpAdmin = ' . wp_json_encode( self::app_data() ) . ';', 'before' );
	}

	/**
	 * Settings App Data
	 */
	private static function app_data() {
		$layouts = array();
		foreach ( Options::layouts() as $value => $label ) {
			$layouts[] = array(
				'value' => (string) $value,
				'label' => $label,
			);
		}

		return array(
			'version'      => AI1WP_VERSION,
			'settings'     => Options::all(),
			'layouts'      => $layouts,
			'templates'    => self::preview_templates(),
			'styleUrl'     => AI1WP_URL . '/assets/css/style.css?ver=' . AI1WP_VERSION,
			'defaultImage' => Options::default_image(),
			'siteTitle'    => get_bloginfo( 'name' ),
			'siteUrl'      => home_url( '/' ),
			'settingsUrl'  => admin_url( 'admin.php?page=' . self::PAGE ),
			'pluginUrl'    => AI1WP_URL,
		);
	}

	/**
	 * Loader Markup for the Live Preview
	 * Same templates as the frontend.
	 */
	private static function preview_templates() {
		$templates = array();
		$logo      = Options::default_image();
		$text      = '';
		foreach ( array_keys( Options::layouts() ) as $value ) {
			ob_start();
			include AI1WP_PATH . '/templates/loader-' . $value . '.php';
			$templates[ (string) $value ] = ob_get_clean();
		}
		return $templates;
	}

	/**
	 * Settings Page Content
	 */
	public function render() {
		if ( ! current_user_can( 'manage_options' ) ) {
			return;
		}
		?>
		<div class="wrap ai1wp-wrap">
			<h1 class="screen-reader-text"><?php echo esc_html( get_admin_page_title() ); ?></h1>
			<?php if ( ! file_exists( AI1WP_PATH . '/build/index.asset.php' ) ) : ?>
				<div class="notice notice-error"><p><?php esc_html_e( 'Settings app is not built. Run "npm install && npm run build" in the plugin folder.', 'all-in-one-wp-preloader' ); ?></p></div>
			<?php endif; ?>
			<div id="ai1wp-settings-root"></div>
		</div>
		<?php
	}
}
