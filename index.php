<?php
/**
 * Plugin Name: Block for Mailchimp – Add Email Subscription Forms and Collect Leads
 * Description: Connect your Mailchimp with your WordPress.
 * Version: 1.1.20
 * Requires at least: 6.5
 * Requires PHP: 7.4
 * Author: bPlugins
 * Author URI: https://bplugins.com
 * License: GPLv2 or later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: block-for-mailchimp
 */
// ABS PATH
if ( !defined( 'ABSPATH' ) ) {
    exit;
}

// Another copy of this plugin, or the Pro version, is already loaded: let it run alone. Nothing is deactivated.
// The function and class below are declared inside if-blocks on purpose: PHP would otherwise declare them before this check runs.
if ( function_exists( 'bpbfm_fs' ) || function_exists( 'mcb_fs' ) || class_exists( 'BPBFM_Plugin' ) ) {
    return;
}

// Constant
define( 'BPBFM_PLUGIN_VERSION', '1.1.20' );
define( 'BPBFM_DIR', plugin_dir_url( __FILE__ ) );
define( 'BPBFM_DIR_PATH', plugin_dir_path( __FILE__ ) );
define( 'BPBFM_ASSETS_DIR', plugin_dir_url( __FILE__ ) . 'assets/' );
define( 'BPBFM_DASHBOARD_SLUG', 'bpbfm-dashboard' );

// Create a helper function for easy SDK access.
if ( ! function_exists( 'bpbfm_fs' ) ) {
    function bpbfm_fs() {
        global $bpbfm_fs;
        if ( !isset( $bpbfm_fs ) ) {
            // Include Freemius SDK.
            require_once dirname( __FILE__ ) . '/vendor/freemius-lite/start.php';

            $bpbfm_config = array(
                'id'                  => '16870',
                'slug'                => 'block-for-mailchimp',
                'type'                => 'plugin',
                'public_key'          => 'pk_be17ce2b79a810296764efd7ca327',
                'is_premium'          => false,
                'menu'                => array(
                    'slug'           => 'edit.php?post_type=block-for-mailchimp',
                    'first-path'     => 'edit.php?post_type=block-for-mailchimp&page=' . BPBFM_DASHBOARD_SLUG,
                    'support'        => false,
                ),
            );
            $bpbfm_fs = fs_lite_dynamic_init( $bpbfm_config );
        }
        return $bpbfm_fs;
    }
}

// Init Freemius.
bpbfm_fs();
// Signal that SDK was initiated.
do_action( 'bpbfm_fs_loaded' );

// Mailchimp block
if ( ! class_exists( 'BPBFM_Plugin' ) ) {
    class BPBFM_Plugin {
        public function __construct() {
            $this->load_classes();
            add_action( 'enqueue_block_assets', [$this, 'mailChimpBlockAssets'] );
            add_action( 'admin_enqueue_scripts', [$this, 'adminEnqueueScripts'] );
            add_action( 'init', [$this, 'onInit'] );
            add_action( 'admin_init', [$this, 'registerSetting'] );
            add_action( 'rest_api_init', [$this, 'registerSetting'] );
            add_filter( 'plugin_action_links', [$this, 'plugin_action_links'], 10, 2);
            add_filter( 'plugin_row_meta', array($this, 'insert_plugin_row_meta'), 10, 2);
        }

        public function plugin_action_links( $links, $file ) {
            if ( plugin_basename( __FILE__ ) === $file ) {
                $links['go_pro'] = sprintf(
                    '<a href="%s" style="%s" target="_blank" rel="noopener noreferrer">%s</a>',
                    esc_url( 'https://bplugins.com/products/mailchimp-block/#pricing' ),
                    esc_attr( 'color:#4527a4;font-weight:bold' ),
                    esc_html__( 'Go Pro!', 'block-for-mailchimp' )
                );
            }
            return $links;
        }

        public function load_classes() {
            require_once plugin_dir_path( __FILE__ ) . '/mailchimp/API.php';
            require_once plugin_dir_path( __FILE__ ) . '/includes/admin-menu.php';
            require_once plugin_dir_path( __FILE__ ) . '/shortCode.php';
        }

        // Extending row meta
        public function insert_plugin_row_meta( $links, $file ) {
            if ( plugin_basename( __FILE__ ) === $file ) {
                // docs & faq
                $links[] = sprintf( '<a href="%s" target="_blank" rel="noopener noreferrer">%s</a>', esc_url( 'https://bplugins.com/docs/mailchimp-block/' ), esc_html__( 'Docs & FAQs', 'block-for-mailchimp' ) );
                // Demos
                $links[] = sprintf( '<a href="%s" target="_blank" rel="noopener noreferrer">%s</a>', esc_url( 'https://bplugins.com/products/mailchimp-block/#demos' ), esc_html__( 'Demos', 'block-for-mailchimp' ) );
            }
            return $links;
        }

        // The option keeps its original name: it already holds every site's Mailchimp connection, and the Pro version reads it too.
        public function registerSetting() {
            register_setting( 'mcb-email-collect', 'mcb-email-collect', array(
                'show_in_rest'      => array(
                    'name'   => 'mcb-email-collect',
                    'schema' => array(
                        'type' => 'string',
                    ),
                ),
                'type'              => 'string',
                'default'           => '',
                'sanitize_callback' => 'sanitize_text_field',
                'auth_callback'     => function() {
                    return current_user_can( 'manage_options' );
                },
            ) );
        }

        public function mailChimpBlockAssets() {
            wp_localize_script( 'mcb-mailchimp-view-script', 'bpbfmFormData', [
                'ajaxUrl' => admin_url( 'admin-ajax.php' ),
                'nonce'   => wp_create_nonce( 'bpbfm_submit_form' ),
            ] );

            if ( is_admin() ) {
                wp_localize_script( 'mcb-mailchimp-editor-script', 'bpbfmEditorData', [
                    'ajaxUrl'             => admin_url( 'admin-ajax.php' ),
                    'audienceIdNonce'     => wp_create_nonce( 'bpbfm_audience_ids' ),
                    'accessTokenNonce'    => wp_create_nonce( 'bpbfm_get_access_token' ),
                    'audienceListNonce'   => wp_create_nonce( 'bpbfm_audience_list' ),
                ] );
            }
        }

        // Shortcode copy button on the plugin's own list screen
        public function adminEnqueueScripts( $hook ) {
            $screen = function_exists( 'get_current_screen' ) ? get_current_screen() : null;
            if ( 'edit.php' !== $hook || ! $screen || 'block-for-mailchimp' !== $screen->post_type ) {
                return;
            }
            wp_enqueue_style( 'bpbfm-admin', BPBFM_ASSETS_DIR . 'css/admin.css', [], BPBFM_PLUGIN_VERSION );
            wp_enqueue_script( 'bpbfm-admin', BPBFM_ASSETS_DIR . 'js/admin.js', ['wp-i18n'], BPBFM_PLUGIN_VERSION, true );
            wp_set_script_translations( 'bpbfm-admin', 'block-for-mailchimp', BPBFM_DIR_PATH . 'languages' );
        }

        public function onInit() {
            register_block_type( __DIR__ . '/build' );
        }
    }
    new BPBFM_Plugin();
}
