<?php
    if ( ! defined( 'ABSPATH' ) ) exit;
    // Note: $attributes is available directly from the block render callback scope.
    $bpbfm_id = wp_unique_id( 'mcbMailChimp-' );

    // Blocks saved by old versions may still hold a Mailchimp API key; it must never reach the page.
    $bpbfm_attributes = $attributes;
    if ( isset( $bpbfm_attributes['config'] ) && is_array( $bpbfm_attributes['config'] ) ) {
        unset( $bpbfm_attributes['config']['apiKey'] );
        $bpbfm_attributes['config']['sig'] = class_exists( 'BPBFM_Mailchimp_API' ) && ! empty( $bpbfm_attributes['config']['audienceId'] ) && is_string( $bpbfm_attributes['config']['audienceId'] )
            ? BPBFM_Mailchimp_API::audienceSig( $bpbfm_attributes['config']['audienceId'] )
            : '';
    }
    ?>

    <div
        <?php
            echo wp_kses_post( get_block_wrapper_attributes() ); ?>
            id="<?php echo esc_attr( $bpbfm_id ); ?>"
            data-attributes='<?php echo esc_attr( wp_json_encode( $bpbfm_attributes ) ); ?>'>
    </div>
