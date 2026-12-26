<?php
/**
 * Loader 4 template.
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
<div id="ai1wp-preloader" class="preloader ai1wp-style-4">
	<span class="<?php echo $text ? 'ai1wp-text' : 'ai1wp-sr-text'; ?>" role="status"><?php echo esc_html( $text ? $text : __( 'Loading…', 'all-in-one-wp-preloader' ) ); ?></span>
	<img src="<?php echo esc_url( $logo ); ?>" alt="">
	<div class="ai1wp-style-4-dots">
		<span></span>
		<span></span>
		<span></span>
	</div>
</div>
