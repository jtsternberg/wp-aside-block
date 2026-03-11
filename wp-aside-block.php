<?php
/**
 * Plugin Name:       Aside Block (Float / Offset)
 * Description:       A Gutenberg Aside container block with float, offset, width constraints, variants, and block supports (colors/spacing/typography).
 * Version:           0.1.0
 * Requires at least: 6.2
 * Requires PHP:      7.4
 * Author:            jtsternberg
 * License:           GPL-2.0-or-later
 * Text Domain:       wp-aside-block
 */

if ( ! defined( 'ABSPATH' ) ) exit;

add_action( 'init', function () {
	$build_dir = __DIR__ . '/build';
	if ( file_exists( $build_dir . '/block.json' ) ) {
		register_block_type( $build_dir );
	}
} );
