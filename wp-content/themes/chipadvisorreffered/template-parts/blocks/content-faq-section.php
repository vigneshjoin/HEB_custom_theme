<?php
/**
 * Block Name: FAQ Section
 */

// Get the FAQ repeater field
$faq_section = get_field('faq-section');

$html = '';

// Check if $faq_section is not null and is an array
if ($faq_section && is_array($faq_section)) {
    
    /**
     * If $faq_section is not null and is an array, proceed with displaying the FAQ section
     */
    
    // Start FAQ section
    $html .= '<section class="faq-section 11">';
    $html .= '<div class="container">';
    $html .= '<div class="accordion" id="faqAccordion">';
    
    // Loop through each FAQ item
    $count = 0;
    foreach ($faq_section as $index => $row) {
        $faq_title = $row['faq_title'];
        $faq_description = $row['faq_description']; // wpautop() adds <p> tags to the description
        
        // Check if it's a new row
        if ($count % 2 === 0) {
            $html .= '<div class="row">';
        }
        
        // FAQ item
        $html .= '<div class="col-md-12">';
        $html .= '<div class="accordion-item">';
        $html .= '<h4 class="accordion-header" id="heading' . $index . '">';
        $html .= '<button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse' . $index . '" aria-expanded="true" aria-controls="collapse' . $index . '">';
        if ($faq_title) {
            $html .= '<strong>' . $faq_title . '</strong>';
        }
        $html .= '</button>';
        $html .= '</h4>';
        $html .= '<div id="collapse' . $index . '" class="accordion-collapse collapse" aria-labelledby="heading' . $index . '" data-bs-parent="#faqAccordion">';
        $html .= '<div class="accordion-body">';
        if ($faq_description) {
            $html .= '<p>' . $faq_description . '</p>';
        }
        $html .= '</div>';
        $html .= '</div>';
        $html .= '</div>';
        $html .= '</div>';
        
        // Check if it's the end of the row
        if (($count + 1) % 2 === 0 || ($index + 1) === count($faq_section)) {
            $html .= '</div><!-- .row -->';
        }
        
        $count++;
    }
    
    // End FAQ section
    $html .= '</div>'; // End accordion
    $html .= '</div>'; // End container
    $html .= '</section>';// End faq-section
}

// Output the generated HTML
echo $html;
?>
