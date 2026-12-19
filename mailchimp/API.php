<?php
if (!defined('ABSPATH')) {exit;}

if(!class_exists('BPBFM_Mailchimp_API')) {
    class BPBFM_Mailchimp_API
    {

        public function __construct()
        {
            add_action('wp_ajax_bpbfm_audience_list', [$this, 'mcbAudienceList']);
            add_action('wp_ajax_bpbfm_get_access_token', [$this, 'mcb_get_access_token']);
            add_action('wp_ajax_bpbfm_submit_form', [$this, 'mcbSubmit_Form_Data']);
            add_action('wp_ajax_nopriv_bpbfm_submit_form', [$this, 'mcbSubmit_Form_Data']);
            add_action('wp_ajax_bpbfm_audience_ids', [$this, 'mcbSubmit_Form_AudienceId']);

            // Old action names, kept so pages cached before 1.1.20 keep working.
            add_action('wp_ajax_mcbAudienceList', [$this, 'mcbAudienceList']);
            add_action('wp_ajax_mcb_get_access_token', [$this, 'mcb_get_access_token']);
            add_action('wp_ajax_mcbSubmit_Form_Data', [$this, 'mcbSubmit_Form_Data']);
            add_action('wp_ajax_nopriv_mcbSubmit_Form_Data', [$this, 'mcbSubmit_Form_Data']);
            add_action('wp_ajax_mcbSubmit_Form_AudienceId', [$this, 'mcbSubmit_Form_AudienceId']);
        }

        // The saved Mailchimp connection: [ API key, OAuth access token ], each '' when not set.
        public static function storedCredentials() {
            $info = json_decode( (string) get_option( 'mcb-email-collect' ), true );
            return [
                is_array( $info ) && is_string( $info['key'] ?? null ) ? $info['key'] : '',
                is_array( $info ) && is_string( $info['accessToken'] ?? null ) ? $info['accessToken'] : '',
            ];
        }

        // Audience names and IDs only: what the block's audience drop-down needs, nothing more about the account.
        private function audienceSummary( $data ) {
            $lists = [];
            foreach ( ( is_array( $data ) && is_array( $data['lists'] ?? null ) ) ? $data['lists'] : [] as $list ) {
                if ( isset( $list['id'], $list['name'] ) ) {
                    $lists[] = [ 'id' => (string) $list['id'], 'name' => (string) $list['name'] ];
                }
            }
            return $lists;
        }

        // Signature printed with a form's audience ID; the subscribe handler accepts only an audience a published form names.
        public static function audienceSig( $audienceId ) {
            return wp_hash( 'bpbfm-audience|' . (string) $audienceId );
        }

        // Data centre from an API key such as "abc123-us21"; '' when it is not a Mailchimp data centre.
        private function dataCenter( $apiKey ) {
            $pos = strrpos( (string) $apiKey, '-' );
            $dc  = false === $pos ? '' : substr( $apiKey, $pos + 1 );
            return preg_match( '/^us\d{1,3}$/', $dc ) ? $dc : '';
        }

        /**
         * Fetch audience lists via OAuth access token.
         * S-01: Added capability check.
         * S-03: Changed from $_GET to $_POST for sensitive data.
         * S-07: Changed wp_remote_get to wp_safe_remote_get.
         */
        public function mcbAudienceList() {
            // Anyone who can edit posts may list the audiences, so editors can build forms too; the token never reaches them.
            if ( ! current_user_can( 'edit_posts' ) ) {
                wp_send_json_error( esc_html__( 'Unauthorized', 'block-for-mailchimp' ), 403 );
            }

            // Check if the nonce parameter exists (S-03: now from POST)
            if (!isset($_POST['nonce'])) {
                wp_send_json_error( esc_html__( 'Nonce is missing', 'block-for-mailchimp' ), 400 );
            }
        
            // Unslash and sanitize the nonce
            $nonce = sanitize_text_field(wp_unslash($_POST['nonce']));
        
            // Verify the nonce
            if (!wp_verify_nonce($nonce, 'bpbfm_audience_list')) {
                wp_send_json_error( esc_html__( 'Security check failed.', 'block-for-mailchimp' ), 403 );
            }
        
            // Administrators may pass the token they just signed in with; everyone else uses the saved one.
            $accessToken = current_user_can( 'manage_options' ) && ! empty( $_POST['accessToken'] ) ? sanitize_text_field( wp_unslash( $_POST['accessToken'] ) ) : self::storedCredentials()[1];
            if ( '' === $accessToken ) {
                wp_send_json_error( esc_html__( 'Access token is required', 'block-for-mailchimp' ), 400 );
            }
        
            // Make the first API request to get metadata
            $response = wp_safe_remote_get("https://login.mailchimp.com/oauth2/metadata", [
                "method" => "GET",
                "headers" => [
                    "Authorization" => "Bearer " . $accessToken,
                ],
            ]);
        
            if (is_wp_error($response)) {
                wp_send_json_error( esc_html__( 'Failed to fetch data from Mailchimp', 'block-for-mailchimp' ), 500 );
            }
        
            $body = wp_remote_retrieve_body($response);
            $metadata = json_decode($body, true);
        
            // Check if the API endpoint exists in the metadata
            if (isset($metadata['api_endpoint'])) {
                $endpoint_url = $metadata['api_endpoint'];

                // S-02: Validate that the endpoint matches Mailchimp's domain pattern
                if ( ! preg_match( '#^https://[a-z0-9]+\.api\.mailchimp\.com$#i', $endpoint_url ) ) {
                    wp_send_json_error( esc_html__( 'Invalid Mailchimp API endpoint', 'block-for-mailchimp' ), 400 );
                }

                $url = "$endpoint_url/3.0/lists";
        
                // S-07: Use wp_safe_remote_get instead of wp_remote_get
                $response = wp_safe_remote_get("$url?count=1000&offset=0", [
                    "method" => "GET",
                    "headers" => [
                        "Authorization" => "Bearer " . $accessToken, 
                    ],
                ]);
        
                if (is_wp_error($response)) {
                    wp_send_json_error( esc_html__( 'Failed to fetch audience lists from Mailchimp', 'block-for-mailchimp' ), 500 );
                }
        
                $data = json_decode( wp_remote_retrieve_body( $response ), true );

                wp_send_json_success( [
                    'lists'        => $this->audienceSummary( $data ),
                    'endpoint_url' => esc_url_raw( $url ),
                ] );
            } else {
                wp_send_json_error( esc_html__( 'Invalid response from Mailchimp', 'block-for-mailchimp' ), 500 );
            }
        }
        
        /**
         * Get access token from bPlugins OAuth relay.
         * S-01: Added capability check.
         * S-03: Changed from $_GET to $_POST for sensitive data.
         * S-08: Proper error response on nonce failure.
         */
        public function mcb_get_access_token () {
            // S-01: Capability check
            if ( ! current_user_can( 'manage_options' ) ) {
                wp_send_json_error( esc_html__( 'Unauthorized', 'block-for-mailchimp' ), 403 );
            }

            // S-03: Nonce from POST, S-08: Proper error response
            if ( ! wp_verify_nonce( isset( $_POST['nonce'] ) ? sanitize_text_field( wp_unslash( $_POST['nonce'] ) ): '', 'bpbfm_get_access_token' ) ) {
                wp_send_json_error( esc_html__( 'Security check failed.', 'block-for-mailchimp' ), 403 );
            }

            // S-03: State from POST
            $state = isset( $_POST['state'] ) ? sanitize_text_field( wp_unslash( $_POST['state'] ) ) : '';
            if ( ! preg_match( '/^[A-Za-z0-9]{10,64}$/', $state ) ) {
                wp_send_json_error( esc_html__( 'Invalid request.', 'block-for-mailchimp' ), 400 );
            }

            $response = wp_safe_remote_get( add_query_arg( 'state', rawurlencode( $state ), 'https://api.bplugins.com/wp-json/mailchimp/v1/get-token/' ) );
            if ( is_wp_error( $response ) ) {
                wp_send_json_error( esc_html__( 'Something went wrong!', 'block-for-mailchimp' ), 500 );
            }

            $body  = json_decode( wp_remote_retrieve_body( $response ), true );
            $token = is_array( $body ) && isset( $body['access_token'] ) && is_string( $body['access_token'] ) ? sanitize_text_field( $body['access_token'] ) : '';
            if ( '' === $token ) {
                wp_send_json_error( esc_html__( 'Mailchimp did not return an access token.', 'block-for-mailchimp' ), 502 );
            }

            // Only the token goes back to the browser, not the whole HTTP response.
            wp_send_json_success( [ 'access_token' => $token ] );
        }

        /**
         * Handle form submission — subscribe a user to Mailchimp.
         * S-03: Changed from $_GET to $_POST for sensitive data (email, names).
         * S-02: Validate endpoint_url against Mailchimp domain pattern.
         * S-08: Proper error response on nonce failure.
         */
        public function mcbSubmit_Form_Data() {
            // S-03: Nonce from POST, S-08: Proper error response
            $nonce = isset( $_POST['nonce'] ) ? sanitize_text_field( wp_unslash( $_POST['nonce'] ) ) : '';
            // 'mcbFormData' is the nonce name before 1.1.20, still accepted so pages served from a cache keep working.
            $isCurrentNonce = (bool) wp_verify_nonce( $nonce, 'bpbfm_submit_form' );
            if ( ! $isCurrentNonce && ! wp_verify_nonce( $nonce, 'mcbFormData' ) ) {
                wp_send_json_error( esc_html__( 'Security check failed.', 'block-for-mailchimp' ), 403 );
            }

            $data =  get_option('mcb-email-collect');
            $info = json_decode($data, true);
        
            $apiKey = isset($info['key']) ? $info['key'] : '';
            // S-03: All form data from POST
            $audienceId = isset( $_POST['audienceId'] ) ? sanitize_text_field( wp_unslash( $_POST['audienceId'] ) ) : '';
            $email = isset( $_POST['email'] ) ? sanitize_email( wp_unslash( $_POST['email'] ) ) : '';
            $fName = isset( $_POST['fName'] ) ? sanitize_text_field( wp_unslash( $_POST['fName'] )) : '';
            $lName = isset( $_POST['lName'] ) ? sanitize_text_field( wp_unslash( $_POST['lName'] )) : '';
            // S-02/S-09: Validate endpoint_url with esc_url_raw
            $endpoint_url = isset( $_POST['endpoint_url'] ) ? esc_url_raw( wp_unslash($_POST['endpoint_url']) ) : '';
            $accessToken = isset($info['accessToken']) ? $info['accessToken'] : '';
            
            $dc = $this->dataCenter( $apiKey );

            if (!$dc && !$endpoint_url) {
                echo wp_json_encode(['success' => false, 'status' => 502, 'message' => esc_html__('Invalid API Key or endpoint URL!', 'block-for-mailchimp')]);
                wp_die();
            }
        
            // Mailchimp list IDs are letters and digits only; anything else could reach another API path.
            if ( ! preg_match( '/^[a-z0-9]{1,32}$/i', $audienceId ) ) {
                echo wp_json_encode(['success' => false, 'status' => 510, 'message' => esc_html__('Audience ID Required!', 'block-for-mailchimp')]);
                wp_die();
            }
        
            // Pages from 1.1.20 on carry a signature for their audience, so a request cannot pick another list in the account.
            // Pages cached before 1.1.20 use the old nonce, which nothing creates any more: that path closes within 24 hours.
            if ( $isCurrentNonce ) {
                $sig = isset( $_POST['sig'] ) ? sanitize_text_field( wp_unslash( $_POST['sig'] ) ) : '';
                if ( ! hash_equals( self::audienceSig( $audienceId ), $sig ) ) {
                    echo wp_json_encode(['success' => false, 'status' => 403, 'message' => esc_html__('This form is not allowed to subscribe to that audience.', 'block-for-mailchimp')]);
                    wp_die();
                }
            }

            if (!$email) {
                echo wp_json_encode(['success' => false, 'status' => 511, 'message' => esc_html__('Email Address Required!', 'block-for-mailchimp')]);
                wp_die();
            }
        
            $url = '';
            $headers = ["Content-Type" => "application/json"];

            if ($apiKey && $dc) {
                $url = "https://$dc.api.mailchimp.com/3.0/lists/$audienceId/members";
                $headers["Authorization"] = "apikey " . $apiKey;
            } else if ($endpoint_url) {
                // S-02: Validate endpoint_url matches Mailchimp domain pattern before use
                if ( ! preg_match( '#^https://[a-z0-9]+\.api\.mailchimp\.com/3\.0/lists$#i', $endpoint_url ) ) {
                    echo wp_json_encode(['success' => false, 'status' => 400, 'message' => esc_html__('Invalid endpoint URL!', 'block-for-mailchimp')]);
                    wp_die();
                }
                $url = "$endpoint_url/$audienceId/members";
                $headers["Authorization"] = "Bearer " . $accessToken;
            } else {
                echo wp_json_encode(['success' => false, 'status' => 500, 'message' => esc_html__('API Key or endpoint URL Required!', 'block-for-mailchimp')]);
                wp_die();
            }
        
            $response = wp_safe_remote_post($url, [
                "method" => "POST",
                "headers" => $headers,
                "body" => wp_json_encode([
                    "email_address" => $email,
                    "status" => "subscribed",
                    'merge_fields' => [
                        'FNAME' => $fName,
                        'LNAME' => $lName
                    ],
                ]),
            ]);
        
            if (is_wp_error($response)) {
                echo wp_json_encode(['success' => false, 'status' => 500, 'message' => esc_html__('Failed to connect to Mailchimp', 'block-for-mailchimp')]);
                wp_die();
            }
        
            $body = wp_remote_retrieve_body($response);
            $data = json_decode($body, true);
        
            if (isset($data['status']) && $data['status'] == 'subscribed') {
                echo wp_json_encode(['status' => $data['status'], 'message' => esc_html__('Successfully subscribed', 'block-for-mailchimp')]);
            } else {
                echo wp_json_encode(['status' => isset($data['status']) ? $data['status'] : 'error', 'message' => esc_html__('Failed to subscribe', 'block-for-mailchimp')]);
            }
        
            wp_die();
        }

        /**
         * Fetch audience IDs via API key.
         * S-01: Added capability check.
         * S-03: Changed from $_GET to $_POST for sensitive data.
         * S-07: Changed wp_remote_get to wp_safe_remote_get.
         * S-08: Proper error response on nonce failure.
         */
        public function mcbSubmit_Form_AudienceId()
        {
            // Anyone who can edit posts may list the audiences; only administrators may try a key of their own.
            if ( ! current_user_can( 'edit_posts' ) ) {
                wp_send_json_error( esc_html__( 'Unauthorized', 'block-for-mailchimp' ), 403 );
            }

            // S-03: Nonce from POST, S-08: Proper error response
            if ( ! wp_verify_nonce( isset( $_POST['nonce'] ) ? sanitize_text_field( wp_unslash( $_POST['nonce'] ) ) : '', 'bpbfm_audience_ids' ) ) {
                wp_send_json_error( esc_html__( 'Security check failed.', 'block-for-mailchimp' ), 403 );
            }

            $apiKey = current_user_can( 'manage_options' ) && ! empty( $_POST['apiKey'] ) ? sanitize_text_field( wp_unslash( $_POST['apiKey'] ) ) : self::storedCredentials()[0];
            $dc = $this->dataCenter( $apiKey );

            if (!$dc) {
                echo wp_json_encode(['success' => false, 'status' => 502, 'message' => esc_html__('Invalid API Key!', 'block-for-mailchimp')]);
                wp_die();
            }

            $res = wp_safe_remote_get("https://$dc.api.mailchimp.com/3.0/lists?count=1000&offset=0", [
                "headers" => [
                    "Authorization" => "Basic " . $apiKey,
                    "Content-Type" => "application/json",
                ],
            ]);
            if ( is_wp_error( $res ) ) {
                wp_send_json_error( esc_html__( 'Something went wrong!', 'block-for-mailchimp' ), 500 );
            }
            wp_send_json_success( [ 'lists' => $this->audienceSummary( json_decode( wp_remote_retrieve_body( $res ), true ) ) ] );
        }
    }
    new BPBFM_Mailchimp_API();
}