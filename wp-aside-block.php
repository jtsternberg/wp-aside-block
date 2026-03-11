<?php
/*
Plugin Name: WP Aside Block
Description: Adds a custom aside block for WordPress.
Version: 1.0
Author: jtsternberg
*/

function wp_aside_block_register() {
    // Register block...
}

add_action('init', 'wp_aside_block_register');