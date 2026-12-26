<?php
/**
 * Loader 3 template.
 *
 * @package AI1WP
 *
 * @var string $logo Preloader image URL.
 * @var string $text Loading text, empty for screen readers only.
 */

// If this file is called directly, abort.
if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}
?>
<div id="ai1wp-preloader" class="loader-wrap">
	<div class="ai1wp-style-3">
		<span class="<?php echo $text ? 'ai1wp-text' : 'ai1wp-sr-text'; ?>" role="status"><?php echo esc_html( $text ? $text : __( 'Loading…', 'all-in-one-wp-preloader' ) ); ?></span>
		<button type="button" class="ai1wp-style-3-close"><?php esc_html_e( 'Close', 'all-in-one-wp-preloader' ); ?></button>
	</div>
	<div class="layer layer-one"><span class="overlay"></span></div>
	<div class="layer layer-two"><span class="overlay"></span></div>
	<div class="layer layer-three"><span class="overlay"></span></div>
</div>
