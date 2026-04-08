<?php
$path_wp_content = preg_replace('/wp-content(?!.*wp-content).*/','',__DIR__);
include_once $path_wp_content."wp-load.php";

$table = "fsa_cities";
global $wpdb;
$term = $_REQUEST['term'];

$json = array();
if(isset($_REQUEST['type']) && $_REQUEST['type'] == 'getOtherValues')
{
    $arg = $term;
    if(strlen($term) >= 3)
        $arg = substr($term, 0, 3);
    
        $query = "SELECT postal_code, province FROM $table WHERE postal_code = '".$arg."'";
        $result = $wpdb->get_results($query, ARRAY_A);
        $json = array();
        foreach($result as $row)
        {
            $json = array(
            'province' => $row['province']
            );
         }     
         $query = "SELECT DISTINCT City FROM $table WHERE postal_code = '".$arg."' order by City";
         $result = $wpdb->get_results($query, ARRAY_A);
         $array = array();
         foreach($result as $row)
         {
             $array[] = $row['City']; 
         }
         $json['CityArray'] = $array;
}
else
{
    $query = "SELECT DISTINCT postal_code, province FROM $table WHERE postal_code LIKE '".$term."%' limit 5";
    $result = $wpdb->get_results($query, ARRAY_A);
    $json = array();
    foreach($result as $row)
    {
        $json[] = array(
        'value' => $row['postal_code'],
        'label' => $row['postal_code'],
        'province' => $row['province'],
        //'city' => $row['City']
        );
     }
}


echo json_encode($json);
?>