<?php
if (!defined('ABSPATH')) {exit;}
if(!class_exists('BPBFM_AdminMenu')) {

    class BPBFM_AdminMenu {

        public function __construct() {
            add_action( 'admin_enqueue_scripts', [$this, 'adminEnqueueScripts'] );
            add_action( 'admin_menu', [$this, 'adminMenu'] );
        }

        public function adminEnqueueScripts($hook) {
            // Only load on our own admin page (Demo & Help submenu)
            if ( 'block-for-mailchimp_page_' . BPBFM_DASHBOARD_SLUG !== $hook ) {
                return;
            }
            $asset = include BPBFM_DIR_PATH . 'build/admin-dashboard.asset.php';
            wp_enqueue_style( 'bpbfm-admin-dashboard', BPBFM_DIR . 'build/admin-dashboard.css', [], $asset['version'] );
            wp_enqueue_script( 'bpbfm-admin-dashboard', BPBFM_DIR . 'build/admin-dashboard.js', array_unique( array_merge( $asset['dependencies'], [ 'wp-util', 'wp-i18n', 'wp-core-data' ] ) ), $asset['version'], true );
            wp_set_script_translations( 'bpbfm-admin-dashboard', 'block-for-mailchimp', BPBFM_DIR_PATH . 'languages' );
        }

        public function adminMenu(){
            add_submenu_page(
                'edit.php?post_type=block-for-mailchimp',
                __('Demo & Help', 'block-for-mailchimp'),
                __('Demo & Help', 'block-for-mailchimp'),
                'manage_options',
                BPBFM_DASHBOARD_SLUG,
                [$this, 'renderDashboard']
            );
        }

        public function renderDashboard()
        {
            ?>
            <div id='bpbfmDashboard'
                data-info='<?php echo esc_attr( wp_json_encode( [
                    'version'  => BPBFM_PLUGIN_VERSION,
                    'adminUrl' => admin_url(),
                ] ) ); ?>'
            >
            </div>
        <?php } 
    }
    new BPBFM_AdminMenu();
}
