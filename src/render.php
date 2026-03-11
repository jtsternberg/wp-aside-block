<?php
/**
 * Server-side render.
 *
 * @var array    $attributes
 * @var string   $content
 * @var WP_Block $block
 */

function jt_aside_css_len( $value, $unit ) {
	if ( ! is_numeric( $value ) ) return '';
	$unit = in_array( $unit, array( 'px', '%', 'rem', 'em', 'vw' ), true ) ? $unit : 'px';
	return (string) $value . $unit;
}

$variant = isset( $attributes['variant'] ) ? sanitize_key( $attributes['variant'] ) : 'default';
$float   = isset( $attributes['float'] ) ? sanitize_key( $attributes['float'] ) : 'none';

$width = jt_aside_css_len( $attributes['widthValue'] ?? 0, $attributes['widthUnit'] ?? 'px' );

$minw = (int) ( $attributes['minWidthValue'] ?? 0 ) > 0
	? jt_aside_css_len( $attributes['minWidthValue'], $attributes['minWidthUnit'] ?? 'px' )
	: '';

$maxw = (int) ( $attributes['maxWidthValue'] ?? 0 ) > 0
	? jt_aside_css_len( $attributes['maxWidthValue'], $attributes['maxWidthUnit'] ?? 'px' )
	: '';

$offset = jt_aside_css_len( $attributes['offsetValue'] ?? 0, $attributes['offsetUnit'] ?? 'px' );

$mobile_behavior  = isset( $attributes['mobileBehavior'] ) ? sanitize_key( $attributes['mobileBehavior'] ) : 'inline';
$mobile_breakpoint = isset( $attributes['mobileBreakpoint'] ) ? (int) $attributes['mobileBreakpoint'] : 782;

$classes = array(
	'is-variant-' . $variant,
	'is-float-' . $float,
	'is-mobile-' . $mobile_behavior,
);

$style = array(
	'--jt-aside-width:' . $width,
	'--jt-aside-offset:' . $offset,
	'--jt-aside-breakpoint:' . $mobile_breakpoint . 'px',
);

if ( $minw ) $style[] = '--jt-aside-min-width:' . $minw;
if ( $maxw ) $style[] = '--jt-aside-max-width:' . $maxw;

$wrapper_attributes = get_block_wrapper_attributes( array(
	'class' => implode( ' ', $classes ),
	'style' => implode( ';', $style ) . ';',
) );
?>
<aside <?php echo $wrapper_attributes; ?>>
	<?php echo $content; ?>
</aside>