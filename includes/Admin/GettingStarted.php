<?php
/**
 * Getting Started page.
 *
 * @package AI1WP
 */

namespace AI1WP\Admin;

// If this file is called directly, abort.
if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

/**
 * Getting Started Page
 * Welcome screen with a setup summary, tutorials, FAQ and changelog.
 * Rendered by the same React bundle as the settings page ( src/getting-started/ ).
 */
class GettingStarted {

	/**
	 * Page Slug
	 */
	const PAGE = 'ai1wp-getting-started';

	/**
	 * Option: show the welcome notice.
	 */
	const NOTICE_OPTION = 'ai1wp_show_welcome';

	/**
	 * Option: the welcome notice was queued once already.
	 */
	const QUEUED_OPTION = 'ai1wp_welcome_queued';

	/**
	 * Register Hooks
	 */
	public function __construct() {
		add_action( 'admin_menu', array( $this, 'menu' ), 11 );
		add_action( 'admin_init', array( $this, 'maybe_dismiss_notice' ) );
		add_action( 'admin_notices', array( $this, 'maybe_show_notice' ) );
		add_filter( 'admin_body_class', array( $this, 'body_class' ) );
		add_filter( 'plugin_action_links_' . plugin_basename( AI1WP_FILE ), array( $this, 'action_links' ) );
	}

	/**
	 * Queue the welcome notice, on the first activation only.
	 */
	public static function activate() {
		if ( get_option( self::QUEUED_OPTION ) ) {
			return;
		}
		update_option( self::QUEUED_OPTION, 1, false );
		update_option( self::NOTICE_OPTION, 1, false );
	}

	/**
	 * Getting Started URL
	 */
	public static function url() {
		return admin_url( 'admin.php?page=' . self::PAGE );
	}

	/**
	 * Admin Menu
	 */
	public function menu() {
		$hook = add_submenu_page(
			Settings::PAGE,
			__( 'Getting Started - All-in-One WP Preloader', 'all-in-one-wp-preloader' ),
			__( 'Getting Started', 'all-in-one-wp-preloader' ),
			'manage_options',
			self::PAGE,
			array( $this, 'render' )
		);

		if ( $hook ) {
			add_action( 'admin_print_scripts-' . $hook, array( $this, 'enqueue' ) );
			// Opening the page counts as seeing the welcome notice.
			add_action( 'load-' . $hook, array( __CLASS__, 'clear_notice' ) );
		}
	}

	/**
	 * Admin Scripts
	 */
	public function enqueue() {
		Settings::enqueue_assets( false );
	}

	/**
	 * Page Content
	 */
	public function render() {
		if ( ! current_user_can( 'manage_options' ) ) {
			return;
		}
		?>
		<div class="ai1wp-gs-wrap">
			<h1 class="screen-reader-text"><?php echo esc_html( get_admin_page_title() ); ?></h1>
			<?php if ( ! file_exists( AI1WP_PATH . '/build/index.asset.php' ) ) : ?>
				<div class="notice notice-error"><p><?php esc_html_e( 'Settings app is not built. Run "npm install && npm run build" in the plugin folder.', 'all-in-one-wp-preloader' ); ?></p></div>
			<?php endif; ?>
			<div id="ai1wp-getting-started-root"></div>
		</div>
		<?php
	}

	/**
	 * Current admin page slug.
	 *
	 * @return string
	 */
	private static function current_page() {
		// phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Only reads which admin page is open.
		return isset( $_GET['page'] ) ? sanitize_key( wp_unslash( $_GET['page'] ) ) : '';
	}

	/**
	 * Body Class
	 * Lets the hero span the full width of the content area.
	 *
	 * @param string $classes Admin body classes.
	 * @return string
	 */
	public function body_class( $classes ) {
		if ( self::PAGE === self::current_page() ) {
			$classes .= ' ai1wp-getting-started-page';
		}
		return $classes;
	}

	/**
	 * Plugin Row Links
	 *
	 * @param array $links Plugin action links.
	 * @return array
	 */
	public function action_links( $links ) {
		array_unshift(
			$links,
			'<a href="' . esc_url( admin_url( 'admin.php?page=' . Settings::PAGE ) ) . '">' . esc_html__( 'Settings', 'all-in-one-wp-preloader' ) . '</a>',
			'<a href="' . esc_url( self::url() ) . '">' . esc_html__( 'Getting Started', 'all-in-one-wp-preloader' ) . '</a>'
		);
		return $links;
	}

	/**
	 * Stop showing the welcome notice.
	 */
	public static function clear_notice() {
		delete_option( self::NOTICE_OPTION );
	}

	/**
	 * Handle the notice's "Dismiss" link.
	 */
	public function maybe_dismiss_notice() {
		// phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Nonce is checked below.
		if ( empty( $_GET['ai1wp_dismiss_welcome'] ) || ! current_user_can( 'manage_options' ) ) {
			return;
		}

		check_admin_referer( 'ai1wp_dismiss_welcome' );
		self::clear_notice();

		wp_safe_redirect( remove_query_arg( array( 'ai1wp_dismiss_welcome', '_wpnonce' ) ) );
		exit;
	}

	/**
	 * One-time welcome notice after the first activation.
	 */
	public function maybe_show_notice() {
		if ( ! get_option( self::NOTICE_OPTION ) || ! current_user_can( 'manage_options' ) ) {
			return;
		}

		// Not on the plugin's own pages.
		if ( in_array( self::current_page(), array( Settings::PAGE, self::PAGE ), true ) ) {
			return;
		}

		$dismiss_url = wp_nonce_url( add_query_arg( 'ai1wp_dismiss_welcome', '1' ), 'ai1wp_dismiss_welcome' );

		printf(
			'<div class="notice notice-info"><p><strong>%1$s</strong> %2$s</p><p><a href="%3$s" class="button button-primary">%4$s</a> <a href="%5$s" class="button-link">%6$s</a></p></div>',
			esc_html__( 'Thanks for installing All-in-One WP Preloader!', 'all-in-one-wp-preloader' ),
			esc_html__( 'Pick a design, add your logo and see it live before you turn it on.', 'all-in-one-wp-preloader' ),
			esc_url( self::url() ),
			esc_html__( 'Get started', 'all-in-one-wp-preloader' ),
			esc_url( $dismiss_url ),
			esc_html__( 'Dismiss', 'all-in-one-wp-preloader' )
		);
	}
}
