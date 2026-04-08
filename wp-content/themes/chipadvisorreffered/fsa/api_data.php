<?php
//Production API URL's
$authApi = "https://hebapi.chip.ca/api/authenticate/token";
$locationApi = "https://hebapi.chip.ca/api/location/getalllocations";

//iQuanti to change credentials as these credentials doesn't work for production
/*$username = "BA0aB559509A469db842015DFD19Ad41";
$customerKey = "57Add#EB29BE5!466F#9F24kl87D00B51F60C!*"; */
$username = "IQ-RD-Prod-55D1ACFF9A8A4FEDA7C73BFB27D832F4";
$customerKey = "WhVb11Zxox0OENXvU!JOKEROu&C3FZ(gEpzU82QTCKDbGOHsFMiFOUA";

if (isset($_POST['query']) && !is_null($_POST['query'])) {
    $requestedQuery = $_POST['query'];
    $requestedQuery = filter_var($requestedQuery, FILTER_SANITIZE_STRING);
    $requestedQuery = filter_var($requestedQuery, FILTER_SANITIZE_SPECIAL_CHARS);
}

function getAuthenticationToken($authApi, $username, $customerKey)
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
}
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
    // echo $responseData;
    json_encode($responseData, true);

}  else {
    throw new Exception('Invalid Request.');
}

