<?php
define( 'RATES_API_ENV', 'development' );

$apiurl = get_option('rates_api_url');
$username = get_option('rates_username');
$customerKey = get_option('rates_customer_key');


/*if (RATES_API_ENV == 'production') {
    $apiurl = "https://hebapi.chip.ca/";
    $username = "IQ-RD-Prod-55D1ACFF9A8A4FEDA7C73BFB27D832F4";
    $customerKey = "WhVb11Zxox0OENXvU!JOKEROu&C3FZ(gEpzU82QTCKDbGOHsFMiFOUA";
} else {
    $apiurl = "https://hebapisandbox.chip.ca/";
    $username = "BA0aB559509A469db842015DFD19Ad41";
    $customerKey = "57Add#EB29BE5!466F#9F24kl87D00B51F60C!*";
}*/

define( 'RATES_API_TOKEN', $apiurl."api/authenticate/token" );
define( 'RATES_API_GETPRODUCT_TERMS', $apiurl."api/product/getProductTerms" );

define( 'RATES_API_USERNAME', $username );
define( 'RATES_API_CUSTOMERKEY', $customerKey );
