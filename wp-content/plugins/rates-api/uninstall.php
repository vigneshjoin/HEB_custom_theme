<?php 
/**
* @package RatesApi
*/
if (!defined('WP_UNINSTALL_PLUGIN')) {
	die();
}

// Clear db data

/*$rates = get_posts(array('post_type' => 'rates', 'numberposts' => -1));

foreach ($rates as $value) {
	wp_delete_post($rates->ID, true);
}*/

global $wpdb;
global $table_prefix;
$wpdb->query( "DROP TABLE ".$table_prefix."rates_api_data" );
$wpdb->query( "DROP TABLE ".$table_prefix."rates_api_id" );