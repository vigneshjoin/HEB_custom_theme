<?php 
require_once 'config.php';
/*if ( ! get_transient( 'every_1_minutes' ) ) {
  set_transient( 'every_1_minutes', true, 1 * MINUTE_IN_SECONDS );
  add_action('wp_ajax_nopriv_rates_api_fun', 'rates_api_fun');
  add_action('wp_ajax_rates_api_fun', 'rates_api_fun');
}*/


add_action('rate_api_schedule','rates_api_fun');


function rates_api_fun(){
	$file = RATES_DIR_URI.'report.json';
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
	$result = wp_remote_retrieve_body( wp_remote_get(RATES_API_GETPRODUCT_TERMS, $args) );
	//  print_r($result);
	if (!empty($result)) {
		file_put_contents($file, $result);
	}else{
		file_put_contents($file, "");
		$to = 'dev.admin@iquanti.com';
		$subject = 'Rates API plugin Error';
		$message = 'Failed to fetch rates API data. The result was empty.  File name : functions.php';
		$headers = array('Content-Type: text/html; charset=UTF-8');
		wp_mail($to, $subject, $message, $headers);
	}
	/*$str = file_get_contents($file);
	$result = json_decode($str, true);
  print_r($result);
	foreach ($result as $key => $value) {
		echo "<pre>";
		echo $value['name']."\n";
		echo $value['shortName']."\n";
		echo $value['accounts'][0]['name']."\n";
		echo "</pre>";
	}*/
  /*if (!is_array($result) || empty($result)) {
    return false;
}*/
die();

}


add_action('wp_ajax_rates_api_fun_call_db', 'rates_api_fun_call_db');
add_action('wp_ajax_nopriv_rates_api_fun_call_db', 'rates_api_fun_call_db');

function rates_api_fun_call_db(){
	$file = RATES_DIR_URI.'report.json';
	$str = file_get_contents($file);
	$result = json_encode($str);
	$result = json_decode($result, true);
	echo $result; 
	die();
}

function my_enqueue() {
	global $post;
	$post_content = $post->post_content;

	if (has_shortcode( $post_content, 'chipadvisor_homebridge') !== false || has_shortcode( $post_content, 'chipca_reversemortgage') !== false || has_shortcode( $post_content, 'chipadvisor_reversemortgage') !== false || has_shortcode( $post_content, 'chipadvisor_chipmax') !== false || has_shortcode( $post_content, 'chipadvisor_chipopen') !== false || has_shortcode( $post_content, 'chipadvisor_incomeadvantage') !== false || has_shortcode( $post_content, 'homeequity_reversemortgage') !== false || has_shortcode( $post_content, 'homeequity_incomeadvantage') !== false || has_shortcode( $post_content, 'homeequity_chipmax') !== false || has_shortcode( $post_content, 'homeequity_chipopen') !== false || has_shortcode( $post_content, 'homeequity_additional_funds') !== false || has_shortcode( $post_content, 'homeequity_chiplegacy') !== false || has_shortcode( $post_content, 'chipconseiller_reversemortgage') !== false || has_shortcode( $post_content, 'chipconseiller_chipmax') !== false || has_shortcode( $post_content, 'chipconseiller_chipopen') !== false || has_shortcode( $post_content, 'chipconseiller_incomeadvantage') !== false|| has_shortcode( $post_content, 'banque_reversemortgage') !== false || has_shortcode( $post_content, 'banque_chipmax') !== false || has_shortcode( $post_content, 'banque_chipopen') !== false || has_shortcode( $post_content, 'banque_incomeadvantage') || has_shortcode( $post_content, 'banque_additional_funds') !== false || has_shortcode( $post_content, 'banque_chiplegacy') !== false || has_shortcode( $post_content, 'chipcafr_reversemortgage') !== false) {

		//chipadvisor_homebridge
		$time=time();
		
		wp_enqueue_script('jquery', 'https://ajax.googleapis.com/ajax/libs/jquery/3.1.1/jquery.min.js', array(), null, true);
		wp_enqueue_script( 'rates_api_ajax-script', plugins_url( '/inc/shortcodes_views/scripts.js' , __FILE__ ), array( 'jquery' ), $time );
		wp_localize_script( 'rates_api_ajax-script', 'my_ajax_object', array( 'ajax_url' => admin_url( 'admin-ajax.php' ) ) );
	}
		// var_dump(has_shortcode( $post_content, 'chipca_reversemortgage'));
	
}
add_action( 'wp_enqueue_scripts', 'my_enqueue' );

?>