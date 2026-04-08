<?php 
// function webinar_pardot_handler($pardot_data){

// 	$name  = $pardot_data['name'];
// 	$lname = $pardot_data['lname'];
// 	$email = $pardot_data['email'];
// 	$postalcode = $pardot_data['postalcode'];
	
// 	$ch = curl_init();
// 	$url = "https://go.chipadvisor.ca/l/899541/2020-11-24/8jqg";
// 	curl_setopt($ch, CURLOPT_URL,$url);
// 	curl_setopt($ch, CURLOPT_POST, 1);
// 	curl_setopt($ch, CURLOPT_HTTPHEADER, array('Content-Type: application/x-www-form-urlencoded'));
// 	curl_setopt($ch, CURLOPT_POSTFIELDS, "name=$name&lname=$lname&email=$email&postalcode=$postalcode");
// 	curl_setopt($ch, CURLOPT_HEADER, true);

// 	// Receive server response ...
// 	curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

// 	$server_output = curl_exec($ch);
// 	$httpcode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
// 	curl_close ($ch);
// /*	if ($httpcode == 200) {		
// 		echo true;		
// 	}else{
// 		echo false;
// 	}*/
	
// }
?>