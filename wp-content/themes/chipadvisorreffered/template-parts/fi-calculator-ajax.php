<?php


$server = strpos($_SERVER['SERVER_NAME'], 'smallbizvoices') !== false || strpos($_SERVER['SERVER_NAME'], 'localhost') !== false ? 'stage' : 'live';

if( $server == 'stage' ){  
  $authApi      = "https://hebapisandbox.chip.ca/api/authenticate/token";
  $ratesApi     = "https://hebapisandbox.chip.ca/api/product/requestproducts";
  $username     = "BA0aB559509A469db842015DFD19Ad41";
  $customerKey  = "57Add#EB29BE5!466F#9F24kl87D00B51F60C!*";
}else{
  $authApi      = "https://hebapi.chip.ca/api/authenticate/token";
  $ratesApi     = "https://hebapi.chip.ca/api/product/requestproducts";
  $username     = "IQ-RD-Prod-55D1ACFF9A8A4FEDA7C73BFB27D832F4";
  $customerKey  = "WhVb11Zxox0OENXvU!JOKEROu&C3FZ(gEpzU82QTCKDbGOHsFMiFOUA";
}


//Production API URL's
// $authApi = "https://hebapi.chip.ca/api/authenticate/token";
// $ratesApi = "https://hebapi.chip.ca/api/product/requestproducts";
/*$authApi = "https://hebapisandbox.chip.ca/api/authenticate/token";
$ratesApi = "https://hebapisandbox.chip.ca/api/Product/RequestProducts";*/

//Quote API
/* $quoteApi = "https://apisandbox.chip.ca/QuoteService/SalesForceInterface.asmx";
$quoteApi = "https://api.chip.ca/SalesForce/SalesForceInterface.asmx";
$soapAction = "http://HomEquityBank.Chip.API.SalesForceInterface/GetChipData";*/

//iQuanti to change credentials as these credentials doesn't work for production
/*$username = "BA0aB559509A469db842015DFD19Ad41";
$customerKey = "57Add#EB29BE5!466F#9F24kl87D00B51F60C!*";*/
// $username = "IQ-RD-Prod-55D1ACFF9A8A4FEDA7C73BFB27D832F4";
// $customerKey = "WhVb11Zxox0OENXvU!JOKEROu&C3FZ(gEpzU82QTCKDbGOHsFMiFOUA";


/*rest api data */
$apiHost = "api.chip.ca";
    
    $param = array(
        'Male' => 'M',
        'Female' =>  'F',
        'Gender' => '',
      );



//identify which query to excute
$requestedQuery = "";
//token for auth
$jwtToken = "";
//bearer auth string
$authorization = "";
//for rates API
$city = "";
$prov = "";
$code = "";
//for Quote API
$homeType = "";
$homeOwner1Age = "";
$homeOwner2Age = "";
$homeOwner1Gender = "";
$homeOwner2Gender = "";
$estHomeValue = "";
$partialPostalCode = "";
$propertyLocation = "";
//final result
$responseData = "";

if (isset($_POST['query']) && !is_null($_POST['query'])) {
    $requestedQuery = $_POST['query'];
    $requestedQuery = htmlspecialchars($requestedQuery, ENT_QUOTES, 'UTF-8');
    $requestedQuery = filter_var($requestedQuery, FILTER_SANITIZE_SPECIAL_CHARS);
}
//For rates API
if (isset($_POST['city']) && !is_null($_POST['query'])) {
    $city = $_POST['city'];
    if (strpos($city, "'") == false) {
      $city = htmlspecialchars($city, ENT_QUOTES, 'UTF-8');
      $city = filter_var($city, FILTER_SANITIZE_SPECIAL_CHARS);
    }
}
if (isset($_POST['prov']) && !is_null($_POST['prov'])) {
    $prov = $_POST['prov'];
    $prov =  htmlspecialchars($prov, ENT_QUOTES, 'UTF-8');
    $prov = filter_var($prov, FILTER_SANITIZE_SPECIAL_CHARS);
}
if (isset($_POST['code']) && !is_null($_POST['code'])) {
    $code = $_POST['code'];
    $code =  htmlspecialchars($code, ENT_QUOTES, 'UTF-8');
    $code = filter_var($code, FILTER_SANITIZE_SPECIAL_CHARS);
}
//For Quote API
if (isset($_POST['homeType']) && !is_null($_POST['homeType'])) {
    $homeType = $_POST['homeType'];
    $homeType =  htmlspecialchars($homeType, ENT_QUOTES, 'UTF-8');
    $homeType = filter_var($homeType, FILTER_SANITIZE_SPECIAL_CHARS);
}
if (isset($_POST['homeOwner1Age']) && !is_null($_POST['homeOwner1Age'])) {
    $homeOwner1Age = $_POST['homeOwner1Age'];
    $homeOwner1Age =  htmlspecialchars($homeOwner1Age, ENT_QUOTES, 'UTF-8');
    $homeOwner1Age = filter_var($homeOwner1Age, FILTER_SANITIZE_SPECIAL_CHARS);
}
if (isset($_POST['homeOwner2Age']) && !is_null($_POST['homeOwner2Age'])) {
    $homeOwner2Age = $_POST['homeOwner2Age'];
    $homeOwner2Age = htmlspecialchars($homeOwner2Age, ENT_QUOTES, 'UTF-8');
    $homeOwner2Age = filter_var($homeOwner2Age, FILTER_SANITIZE_SPECIAL_CHARS);
}
if (isset($_POST['homeOwner1Gender']) && !is_null($_POST['homeOwner1Gender'])) {
    $homeOwner1Gender = $_POST['homeOwner1Gender'];
    $homeOwner1Gender = htmlspecialchars($homeOwner1Gender, ENT_QUOTES, 'UTF-8');
    $homeOwner1Gender = filter_var($homeOwner1Gender, FILTER_SANITIZE_SPECIAL_CHARS);
}
if (isset($_POST['homeOwner2Gender']) && !is_null($_POST['homeOwner2Gender'])) {
    $homeOwner2Gender = $_POST['homeOwner2Gender'];
    $homeOwner2Gender =  htmlspecialchars($homeOwner2Gender, ENT_QUOTES, 'UTF-8');
    $homeOwner2Gender = filter_var($homeOwner2Gender, FILTER_SANITIZE_SPECIAL_CHARS);
}
if (isset($_POST['estHomeValue']) && !is_null($_POST['estHomeValue'])) {
    $estHomeValue = floatval($_POST['estHomeValue']);
}
if (isset($_POST['partialPostalCode']) && !is_null($_POST['partialPostalCode'])) {
    $partialPostalCode = $_POST['partialPostalCode'];
    $partialPostalCode =  htmlspecialchars($partialPostalCode, ENT_QUOTES, 'UTF-8');
    $partialPostalCode = filter_var($partialPostalCode, FILTER_SANITIZE_SPECIAL_CHARS);
}
if (isset($_POST['propertyLocation']) && !is_null($_POST['propertyLocation'])) {
    $propertyLocation = $_POST['propertyLocation'];
    /*$propertyLocation = htmlspecialchars($propertyLocation, ENT_QUOTES, 'UTF-8');
    $propertyLocation = filter_var($propertyLocation, FILTER_SANITIZE_SPECIAL_CHARS);*/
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
    curl_setopt($ch, CURLOPT_HTTPHEADER, array(
        'Content-Type: application/json',
        'Content-Length: ' . strlen($sub_wrapper_string)
    ));
    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    if ($httpCode == 200) {
        return $response;
    } else {
        return -1;
    }
}

function getAreaRates($ratesApi, $city, $prov, $code, $auth)
{
    $api_url = $ratesApi;
    $ch = curl_init($api_url);
    $sub_wrapper = array("City" => $city, "Province" => $prov, "PostalCode" => $code);
    $sub_wrapper_string = json_encode($sub_wrapper);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_POST, 1);
    curl_setopt($ch, CURLOPT_POSTFIELDS, $sub_wrapper_string);
    curl_setopt($ch, CURLOPT_HTTPHEADER, array(
        'Content-Type: application/json',
        'Content-Length: ' . strlen($sub_wrapper_string), $auth
    ));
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
function getcalculatorOutputRest($paramArrayRest, $authApi, $username, $customerKey)
{
  $jwtToken = getAuthenticationToken($authApi, $username, $customerKey);
  $authorization = "Authorization: Bearer " . $jwtToken;
  $responseData = requestQuote($paramArrayRest,$authorization);
  $MORTGAGEMAX = '';
  $IsEligible = '';
  $CHIPMAX = '';
  $CHIPopen='';
  $statusx = '';
  $statusxchipmax = ''; 
  $IsEligibleReversermortage = '';
  $IsEligibleChipopen='';
  // $responseData = json_encode($responseData);
  $responseData = json_decode($responseData, true);
  // return $responseData; 
  $dataRest = array();
  // print_r($responseData);
  foreach($responseData['productQuotes'] as $results)
  {
    $dataRest['product'] = $results['productType'];
    if($dataRest['product'] == 'CHIP'){
      $responseData['productQuotes'][2]['amount'] = $results['amount'];
    }

    switch ($results['productType']) {
      case "CHIP":
        $IsEligibleReversermortage = $results['isEligible'];
        $MORTGAGEMAX =$results['amount'];
        $statusx=$results['ineligibleReason'];
        break;
      case "CHIP Max":
        $IsEligibleChipmax =$results['isEligible'];
        $CHIPMAX      =  $results['amount'];
        $statusxchipmax =  $results['ineligibleReason'];
        break;
      case "Income Advantage":
        $IsEligibleChipincome =$results['isEligible'];
        $CHIPincome =$results['amount'];
        break;
      case "CHIP Open":
        $IsEligibleChipopen =$results['isEligible'];
        $CHIPopen =$results['amount'];
    }
  }
  if($IsEligibleReversermortage == 1 && $IsEligibleChipmax == 0 && $IsEligibleChipopen == 0 ){
    $IsEligible='true';$Eligiblefor = 'reversemortgage';
  }
  if($IsEligibleReversermortage == 1 && $IsEligibleChipmax == 1 && $IsEligibleChipopen == 1){
    $IsEligible='true';$Eligiblefor = 'all';
  }      
  if($IsEligibleReversermortage == 0 && $IsEligibleChipmax == 1 && $IsEligibleChipopen == 0 ){
    $IsEligible='true';$Eligiblefor = 'chipmax';
  }
  if($IsEligibleReversermortage == 1 && $IsEligibleChipmax == 0 && $IsEligibleChipopen == 1){
    $IsEligible='true';$Eligiblefor = 'chipopen';
  }   
  if($IsEligibleReversermortage == 0 && $IsEligibleChipmax == 0 && $IsEligibleChipopen == 0){
    $IsEligible='false';
  }
  $output = array(
    'status'=>$IsEligible, 
    'amount'=>$MORTGAGEMAX,
    'chipmaxamount'=>$CHIPMAX,
    'ineligible_reason' => $statusx,
    'chipmax_ineligible_reason' => $statusxchipmax,
  );
 $josn=array();
 $josn['status'] = $IsEligible; 
  //echo "eligible".$IsEligible;
  if($IsEligible == 'true') {
    if($MORTGAGEMAX < 25000 ){
      $output['invalid'] = 1;$json['invalid'] = 1;  
      $josn['reason'] = '<h1>Thank you.</h1><p>Minimum amount HomEquity Bank will loan is $25,000.</p><p> Please contact a customer service representative at <span>1-866-522-2447.<span></p>';
      //throw new lowLoanamtException(json_encode($json));
    }
    if($Eligiblefor == 'reversemortgage' ){
      $eligibleCopy =  $paramArrayRest['lang'] == 'fr' ? 'Vous pourriez être admissible à </br><strong>'.number_format($MORTGAGEMAX, 0, ',', ' ').' $</strong></br> en fonction des renseignements que vous nous avez fournis.' : '<strong>$'.number_format($MORTGAGEMAX).'</strong></br> is the amount you may be eligible for based on the information you provided.';
      $josn['reason'] = $eligibleCopy;
      $josn['quoteAmount'] = number_format($MORTGAGEMAX);
    
    
    }
      else if($Eligiblefor == 'chipmax' ){
        $eligibleCopy =  $paramArrayRest['lang'] == 'fr' ? 'Vous pourriez être admissible à </br><strong>'.number_format($CHIPMAX, 0, ',', ' ').' $</strong></br> en fonction des renseignements que vous nous avez fournis.' : '<strong>$'.number_format($CHIPMAX).'</strong></br> is the amount you may be eligible for based on the information you provided.';
        
        $josn['reason'] = $eligibleCopy;
        $josn['quoteAmount'] = number_format($CHIPMAX);
      }
      else if($Eligiblefor == 'chipopen' ){
        $eligibleCopy =  $paramArrayRest['lang'] == 'fr' ? 'Vous pourriez être admissible à </br><strong>'.number_format($CHIPopen, 0, ',', ' ').' $</strong></br> en fonction des renseignements que vous nous avez fournis.' : '<strong>$'.number_format($CHIPopen).'</strong></br> is the amount you may be eligible for based on the information you provided.';           
        $josn['reason'] = $eligibleCopy;
        $josn['quoteAmount'] = number_format($CHIPopen);
      }
    else if($Eligiblefor == 'all' ){
      if(number_format($MORTGAGEMAX) != number_format($CHIPMAX)){
        $eligibleCopy = $paramArrayRest['lang'] == 'fr' ? 'Vous pourriez être admissible à </br><strong>' .number_format($MORTGAGEMAX, 0, ',', ' ').' $ - '.number_format($CHIPMAX, 0, ',', ' ').' $</strong></br> en fonction des renseignements que vous nous avez fournis.' : 'You may be eligible for </br><strong>$'.number_format($MORTGAGEMAX).' - $'.number_format($CHIPMAX).'</strong></br> based on the information you provided.';
      } else{
        $eligibleCopy =  $paramArrayRest['lang'] == 'fr' ? 'Vous pourriez être admissible à </br><strong>'.number_format($CHIPMAX, 0, ',', ' ').' $</strong></br> en fonction des renseignements que vous nous avez fournis.' : '<strong>$'.number_format($CHIPMAX).'</strong></br> is the amount you may be eligible for based on the information you provided.';
      }
      
      $josn['reason'] = $eligibleCopy;
      $josn['quoteAmount'] = number_format($MORTGAGEMAX).' - $'.number_format($CHIPMAX);
    }
  }
  if(strtolower($IsEligible) == 'false'){
    $josn['invalid'] = 1;
    switch($statusx){
      case "Debt":
      $josn['reason']='<h1>Thank you.</h1><p>Based on the information you provided, your debt exceeds the amount of funds you may qualify for. </p><p>Please contact a customer service representative at <span>1-866-522-2447</span> to learn about how you may still qualify.</p>';break;
      case "Quote-Low": 
      $josn['reason']='<h1>Thank you.</h1><p>Your home value must be at least $250,000 to be approved by HomEquity Bank.</p><p> Please contact a customer service representative at <span>1-866-522-2447.</span></p>';break;
      case "Location" : $josn['reason']='<h1>Thank you.</h1><p>Your postal code is outside the region that HomEquity Bank typically funds.</p><p> Please contact a customer service representative at <span>1-866-522-2447.</span></p>';break;
      case 'Property' :
      $josn['reason'] = "Client’s property value must be above $250,000 to be approved by HomEquity Bank. Please contact your Business Development Manager.";
      default: 
      $josn['reason']='<h1>Thank you for providing your information. </h1><p class="non-eligible">Please give us a call at <span style="display:block">1-866-758-2447</span> to discuss your individual circumstances</p>';break;
    }
  }
  $josn['responseData'] =  $responseData;
  echo json_encode($josn);
}
function requestQuote($paramArrayRest, $auth)
{
  $server = strpos($_SERVER['SERVER_NAME'], 'smallbizvoices') !== false || strpos($_SERVER['SERVER_NAME'], 'localhost') !== false ? 'stage' : 'live';
  
  if( $server == 'stage' ){
    $api_url = 'https://hebapisandbox.chip.ca/api/quote/requestquote';
  }else{
    $api_url = 'https://hebapi.chip.ca/api/quote/requestquote';
  }

  // $api_url = 'https://hebapi.chip.ca/api/quote/requestquote';
  $ch = curl_init($api_url);
   //var_dump($auth);
  $sub_wrapper = array("ProductType" => "CHIP","TermType" => "1-Year","Property" => array ("PostalCode" =>$paramArrayRest["postal_code"],"City" => $paramArrayRest["city"], "Province" => $paramArrayRest["prov"],"PropertyType" => $paramArrayRest["home_type"],"HomeValue" => $paramArrayRest["home_value"]), "Customers" => array(array("Age" => $paramArrayRest["age1"],"DateOfBirth" => null,"Gender" => $paramArrayRest["sex1"]),array("Age" => $paramArrayRest["age2"],"DateOfBirth" => null,"Gender" => $paramArrayRest["sex2"])));
  $sub_wrapper_string = json_encode($sub_wrapper);
 //var_dump($sub_wrapper_string);
  curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
  curl_setopt($ch, CURLOPT_POST, 1);
  curl_setopt($ch, CURLOPT_POSTFIELDS, $sub_wrapper_string);
  curl_setopt($ch, CURLOPT_HTTPHEADER, array(
    'Content-Type: application/json',
    'Content-Length: ' . strlen($sub_wrapper_string), $auth
  ));
  $response = curl_exec($ch);
  $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
  curl_close($ch);
   // echo $response;
  if ($httpCode == 200) {
    return $response;
  } else {
    return;
  }
}
/* Rest API Ends */
if (!is_null($requestedQuery) && $requestedQuery == "getAreaRates") {
    $jwtToken = getAuthenticationToken($authApi, $username, $customerKey);
    $authorization = "Authorization: Bearer " . $jwtToken;
    $responseData =  getAreaRates($ratesApi, $city, $prov, $code, $authorization);
    echo $responseData;
} else if (!is_null($requestedQuery) && $requestedQuery == "getQuote") {
    //header("HTTP/1.1 501 Internal Server Error");
    //$responseData = getQuote($quoteApi, $homeType, $homeOwner1Age, $homeOwner2Age, $homeOwner1Gender, $homeOwner2Gender, $estHomeValue, $partialPostalCode, $propertyLocation, $soapAction);
    $homeTypeRest = strstr($_POST['homeType'], '-', false);
      $homeTypeRest = substr($homeTypeRest, 2);
    $testArray = array(
      'age1' => (int)$_POST['homeOwner1Age'],
      'age2' => !empty($_POST['homeOwner2Age'])?(int)$_POST['homeOwner2Age']:null,
      'sex2' => isset($_POST['homeOwner2Gender']) ? $_POST['homeOwner2Gender'] : '',
      'sex1' => $_POST['homeOwner1Gender'],
      'sex2' => isset($_POST['homeOwner2Gender']) ? $_POST['homeOwner2Gender'] : '',
      'home_value' => ($_POST['estHomeValue']*1),
      // 'postal_code' => substr($_POST['post_code'], 0, 6),
      'postal_code' => str_replace(" ", "", $_POST['partialPostalCode']),
      'city' => stripslashes($propertyLocation) ,
      'prov' => $_POST['prov'],
      'home_type' =>$homeTypeRest,
      'lang'=>"en"
    );
    $responseData = getcalculatorOutputRest($testArray, $authApi, $username, $customerKey);
    echo $responseData;
} else {
    throw new Exception('Invalid Request.');
}
