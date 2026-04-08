<?php 
/**
* Plugin Name: Rates Api
* Description: Rates Api for showing rates on respective rates pages
* Version: 1.0.0
* Author: Vignesh
* Author URI: https://www.iquanti.com/
* @package RatesApi
*/

defined('ABSPATH') or die('You don\'t have access to this file');

define( 'RATES_DIR_URI', plugin_dir_path(__FILE__) );


/**
 * Creating Class for Rates Api Init
 */
class RatesApi
{
	function __construct()
	{
		add_action('admin_menu', 'my_plugin_menu');
		// require RATES_DIR_URI.'/inc/common/data/callback_data.php';
		require RATES_DIR_URI.'functions.php';

		// this function add custom interval (5 minutes) to the $schedules  
		function five_minutes_interval( $schedules ) {
			$schedules['five_minutes'] = array(
				'interval'  => 60 * 60,
				'display'   =>  esc_html__('60 Min'),
			);
			return $schedules;
		}

		// add a custom interval filter
		add_filter( 'cron_schedules', 'five_minutes_interval' );
	}
	function activate(){
		$this->form_data_activate();
		//rates_update_api();
		//rates_api_fun();
		flush_rewrite_rules();
	}
	function deactivate(){

		wp_clear_scheduled_hook('rate_api_schedule');

		/*global $wpdb;
		global $table_prefix;
		$wpdb->query( "DROP TABLE ".$table_prefix."rates_api_data" );
		$wpdb->query( "DROP TABLE ".$table_prefix."rates_api_id" );*/
		flush_rewrite_rules();
		
	}
	function uninstall(){
		
	}

	function form_data_activate(){

		if (!wp_next_scheduled('rate_api_schedule')) {
			wp_schedule_event(time(),'five_minutes', 'rate_api_schedule');
		}

		$file = RATES_DIR_URI.'report.json';
		if (!file_exists($file)) {
			$handle = fopen($file, 'w') or die('Cannot open file:  '.$file);
			$data = '';
			fwrite($handle, $data);
			fclose($handle);
		}
	$apiAuthUrl = RATES_API_TOKEN;
	$curl = curl_init();

	$sub_wrapper = array("username" => RATES_API_USERNAME, "customerKey" => RATES_API_CUSTOMERKEY);
	$sub_wrapper_string = json_encode($sub_wrapper);

	curl_setopt_array($curl, array(
		CURLOPT_URL => $apiAuthUrl,
		CURLOPT_RETURNTRANSFER => true,
		CURLOPT_ENCODING => "",
		CURLOPT_MAXREDIRS => 10,
		CURLOPT_TIMEOUT => 30,
		CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
		CURLOPT_CUSTOMREQUEST => "POST",
		CURLOPT_POSTFIELDS => $sub_wrapper_string,
		CURLOPT_HTTPHEADER => array(
			"cache-control: no-cache",
			"content-type: application/json",
		),
	));

	$response = curl_exec($curl);
	$err = curl_error($curl);

	curl_close($curl);

	if ($err) {
		echo "cURL Error #:" . $err;
	} else {
		$response;
	}

	$args = array(
		'headers' => array(
			'Authorization' => 'Bearer '.$response,
		)
	);
	//echo "rates api url".RATES_API_GETPRODUCT_TERMS;
	$result = wp_remote_retrieve_body( wp_remote_get(RATES_API_GETPRODUCT_TERMS, $args) );
	// print_r($result);
	if (!empty($result)) {
		file_put_contents($file, $result);
	}else{
		file_put_contents($file, "");
		$to = 'dev.admin@iquanti.com';
		$subject = 'Rates API plugin Error';
		$message = 'Failed to fetch rates API data. The result was empty. File name : rates-api.php';
		$headers = array('Content-Type: text/html; charset=UTF-8');
		wp_mail($to, $subject, $message, $headers);
	}

		

		// register_post_type( 'rates', ['public' => true, 'label' => 'Rates Automation'] );
		/*global $wpdb;
		global $table_prefix;
		$sql = "CREATE TABLE ".$table_prefix."rates_api_data ( id INT NOT NULL PRIMARY KEY AUTO_INCREMENT, productId VARCHAR(55) ,termsId  VARCHAR(55),terms VARCHAR(55), special_rates VARCHAR(55), closing_fees VARCHAR(55), annual_percentage VARCHAR(55),posted_rates VARCHAR(55), planned_advance_term VARCHAR(55), planned_advance_interest_rates VARCHAR(55), lum_sum_terms VARCHAR(55), updated_at DATETIME DEFAULT NOW());";
		$wpdb->query($sql);

		$sql2 = "CREATE TABLE ".$table_prefix."rates_api_id ( id INT NOT NULL PRIMARY KEY AUTO_INCREMENT, productId VARCHAR(55) , updated_at DATETIME DEFAULT NOW());";
		$wpdb->query($sql2);*/

		/*for ($i=2; $i < 6; $i++) { 
			$sqlinsert = "INSERT INTO ".$table_prefix."rates_api_id (id, productId, updated_at) VALUES  (NULL, '".$i."', NOW());";
			$wpdb->query($sqlinsert);
		}*/
		
	}
}

if (class_exists('RatesApi')) {
	$ratesApi = new RatesApi();
}


// activation hook
register_activation_hook(__FILE__, array( $ratesApi, 'activate' ) );
// Deactivation hook
register_deactivation_hook(__FILE__, array( $ratesApi, 'deactivate' ) );
// Uninstall hook

function my_plugin_menu() {
	add_menu_page('Rates Api Settings', 'RatesApi Settings', 'administrator', 'rates-api-settings', 'rates_api_settings_page', 'dashicons-admin-generic', 19);
}

function rates_api_settings_page(){
	require __DIR__.'/view/forms.php';
}


function include_shortcode(){
	/*shortcode */
	$shortcodes_dir_path = __DIR__ . '/inc/shortcodes/';
	$shortcodes_list = scandir( $shortcodes_dir_path );

	foreach ($shortcodes_list as $file ) {
		if( file_exists( $shortcodes_dir_path . $file ) && !in_array($file,array(".","..")) ){
			require_once $shortcodes_dir_path . $file;
			// echo $file;
		}
	}
}
add_action('init', 'include_shortcode');

add_action( 'admin_init', 'my_plugin_settings' );

function my_plugin_settings() {
	register_setting( 'rates-api-settings-group', 'rates_api_url' );
	register_setting( 'rates-api-settings-group', 'rates_username' );
	register_setting( 'rates-api-settings-group', 'rates_customer_key' );
}

