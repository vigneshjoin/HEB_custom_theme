<?php
//Production API URL's
$authApi = AUTHAPI;
$locationApi = LOCATIONAPI;

//iQuanti to change credentials as these credentials doesn't work for production
// $username = getenv('HEB_API_USERNAME');
// $customerKey = getenv('HEB_API_CUSTOMERKEY'); 
$username = USERNAME;
$customerKey = CUSTOMERKEY;


if (isset($_POST['query']) && !is_null($_POST['query'])) {
    $requestedQuery = $_POST['query'];
    $requestedQuery = filter_var($requestedQuery, FILTER_SANITIZE_FULL_SPECIAL_CHARS);
}

/*function getAuthenticationToken($authApi, $username, $customerKey)
{
    $api_url = $authApi;
    $ch = curl_init($api_url);
    $sub_wrapper = array("username" => $username, "customerKey" => $customerKey);
    $sub_wrapper_string = json_encode($sub_wrapper);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_POST, 1);
    curl_setopt($ch, CURLOPT_POSTFIELDS, $sub_wrapper_string);
    curl_setopt(
        $ch,
    CURLOPT_HTTPHEADER,
        array(
            'Content-Type: application/json',
            'Content-Length: ' . strlen($sub_wrapper_string)
        )
    );
    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    if ($httpCode == 200) {
        return $response;
    } else {
        return -1;
    }
}*/
/* Rest API Starts */
function getlocationAll($locationApi, $authorization)
{
    $curl = curl_init();

    curl_setopt_array($curl, array(
    CURLOPT_URL => $locationApi,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_ENCODING => '',
    CURLOPT_MAXREDIRS => 10,
    CURLOPT_TIMEOUT => 0,
    CURLOPT_FOLLOWLOCATION => true,
    CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
    CURLOPT_CUSTOMREQUEST => 'GET',
    CURLOPT_HTTPHEADER => array(
        'Content-Type: application/json',
        $authorization
        ),
    )
    );

    $response = curl_exec($curl);

    curl_close($curl);
    return $response;
}


if (!is_null($requestedQuery) && $requestedQuery == "getAllLocation") {
    $jwtToken = getAuthenticationToken($authApi, $username, $customerKey);
    $authorization = "Authorization: Bearer " . $jwtToken;
    $responseData = getlocationAll($locationApi, $authorization);
    json_encode($responseData, true);

}  else {
    throw new Exception('Invalid Request.');
}
