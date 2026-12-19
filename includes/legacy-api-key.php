<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

/**
 * Old versions saved the Mailchimp API key inside each block (config.apiKey), so anyone who could edit the post could read it.
 * Once, after the update, the key is removed from every Mailchimp block, revisions included. Nothing else in the post changes.
 * If the site has no Mailchimp connection of its own, the first valid key found becomes the site's key, so the forms keep their audiences.
 */
if ( ! class_exists( 'BPBFM_Legacy_Api_Key' ) ) {
	class BPBFM_Legacy_Api_Key {

		const DONE_OPTION = 'bpbfm_legacy_api_key_removed';

		public function __construct() {
			add_action( 'admin_init', [ $this, 'maybeRun' ] );
		}

		public function maybeRun() {
			if ( get_option( self::DONE_OPTION ) ) {
				return;
			}
			$this->run();
			add_option( self::DONE_OPTION, '1', '', false );
		}

		// Returns the number of posts (and revisions) that were changed.
		public function run() {
			global $wpdb;

			// phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- one-time cleanup; revisions must be included and no new revision may be created.
			$ids = $wpdb->get_col(
				$wpdb->prepare(
					"SELECT ID FROM {$wpdb->posts} WHERE post_content LIKE %s AND post_content LIKE %s",
					'%' . $wpdb->esc_like( '<!-- wp:mcb/mailchimp ' ) . '%',
					'%' . $wpdb->esc_like( '"apiKey":"' ) . '%'
				)
			);

			$firstKey = '';
			$changed  = 0;
			foreach ( $ids as $id ) {
				// phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- see above.
				$content = (string) $wpdb->get_var( $wpdb->prepare( "SELECT post_content FROM {$wpdb->posts} WHERE ID = %d", $id ) );
				$cleaned = $this->clean( $content, $firstKey );
				if ( $cleaned === $content ) {
					continue;
				}
				// phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery -- written directly so no revision keeps a copy of the key and no content filter runs.
				$wpdb->update( $wpdb->posts, [ 'post_content' => $cleaned ], [ 'ID' => (int) $id ] );
				clean_post_cache( (int) $id );
				++$changed;
			}

			$this->keepKey( $firstKey );
			return $changed;
		}

		// Removes config.apiKey from each Mailchimp block comment in $content; every other character stays as it was.
		public function clean( $content, &$firstKey ) {
			return preg_replace_callback(
				'#<!--\s+wp:mcb/mailchimp\s+(\{.*?\})\s+(/?)-->#s',
				function ( $match ) use ( &$firstKey ) {
					// Objects, not arrays, so that empty objects stay {} when the attributes are written back.
					$attributes = json_decode( $match[1] );
					if ( ! is_object( $attributes ) || ! isset( $attributes->config ) || ! is_object( $attributes->config ) || ! property_exists( $attributes->config, 'apiKey' ) ) {
						return $match[0];
					}
					$key = is_string( $attributes->config->apiKey ) ? $attributes->config->apiKey : '';
					if ( '' === $key ) {
						return $match[0];
					}
					if ( '' === $firstKey && preg_match( '/^[a-z0-9]+-us\d{1,3}$/i', $key ) ) {
						$firstKey = $key;
					}
					unset( $attributes->config->apiKey );
					return '<!-- wp:mcb/mailchimp ' . serialize_block_attributes( $attributes ) . ' ' . $match[2] . '-->';
				},
				$content
			);
		}

		// Only when the site has neither an API key nor a Mailchimp sign-in of its own.
		private function keepKey( $key ) {
			if ( '' === $key || ! class_exists( 'BPBFM_Mailchimp_API' ) ) {
				return;
			}
			list( $savedKey, $accessToken ) = BPBFM_Mailchimp_API::storedCredentials();
			if ( '' !== $savedKey || '' !== $accessToken ) {
				return;
			}
			$info = json_decode( (string) get_option( 'mcb-email-collect' ), true );
			$info = is_array( $info ) ? $info : [];
			$info['key'] = $key;
			$info['accessToken'] = '';
			update_option( 'mcb-email-collect', wp_json_encode( $info ) );
		}
	}
	new BPBFM_Legacy_Api_Key();
}
