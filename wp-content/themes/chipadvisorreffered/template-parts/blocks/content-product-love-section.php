<?php
/**
 * Block Name: Product Love Section
 */

// Get the field values
$client_love_heading = get_field('client_love_heading');
$client_love_description = get_field('client_love_description');

$html = '';

// Start section
$html .= '<section class="client-love-section">';

// Check if heading is available
if ($client_love_heading) {
    // Start container for heading
    $html .= '<div class="container">';
    
    // Output heading
    $html .= '<h3 class="love-head text-center white"><strong>' . $client_love_heading . '</strong></h3>';
    
    // End container for heading
    $html .= '</div>';
}

// Check if description is available
if ($client_love_description) {
    // Start container for description
    $html .= '<div class="container">';
    
    // Start sub-content for description
    $html .= '<div class="sub-content">';
    
    // Loop through each description row
    foreach ($client_love_description as $row) {
        $sub_heading = $row['sub_heading'];
        $sub_content = $row['sub_content'];
        
        // Start inner-content row
        $html .= '<div class="row inner-content">';
        
        // Output sub-heading if available
        $html .= '<div class="col-md-4">';
        if (!empty($sub_heading)) {
            $html .= '<h4 class="love-sub-head white">';
            $html .= '<strong>' . $sub_heading . '</strong>';
            $html .= '</h4>';
        }
        $html .= '</div>';

        // Output sub-content if available
        if (!empty($sub_content)) {
            $html .= '<div class="col-md-8 mb-20 white">' . $sub_content . '</div>';
        }
        
        // End inner-content row
        $html .= '</div>';
    }
    
    // End sub-content for description
    $html .= '</div>';
    
    // End container for description
    $html .= '</div>';
}

// End section
$html .= '</section>';

// Output the generated HTML
echo $html;
?>
