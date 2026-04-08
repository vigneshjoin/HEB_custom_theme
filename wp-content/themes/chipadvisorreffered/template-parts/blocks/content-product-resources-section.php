<?php
/**
 * Block Name: Product resources Section
 */

// Initialize the $html variable
$html = '';

// Get resource fields
$resources_main_heading = get_field('resources_main_heading');
$resources_main_description = get_field('resources_main_description');
$download_section = get_field('download_section');

$html .= '<section class="product-resources-section">';
$html .= '<div class="container">';
$html .= '<div class="row">';

// Output main heading and description
$html .= '<div class="col-md-3">';
if ($resources_main_heading){
    $html .= '<h3 class="resources-main-heading"><strong>' . esc_html($resources_main_heading) . '</strong></h3>';
}
if ($resources_main_description){
    $html .= '<p class="resources-main-desc">' . esc_html($resources_main_description) . '</p>';
}
$html .= '</div>'; // Close col-md-3

// Output download section
$html .= '<div class="col-md-9 download-section">';
$html .= '<div class="row">';

// Download section 1
$html .= '<div class="col-md-4 text-center">';
$html .= '<div class="easy_image mb-25"><img src="' . CHIP_DIR_URI . '/assets/images/rate-icon.png" alt="rate-icon"></div>';
$html .= '<div class="below-content">';
$html .= '<h4 class=""><strong>Rates Sheet</strong></h4>';
$rate_sheet_pdf = isset($download_section['rate_sheet_post_id']) ? $download_section['rate_sheet_post_id'] : '';
$rate_sheet_document = get_field('document', $rate_sheet_pdf);
$rate_sheet_btn_text = 'Download';

// Check if the document link is empty
if (empty($rate_sheet_document)) {
    $html .= '<div class="download-btn1"><a class="download-btn primary disabled" target="_blank">' . $rate_sheet_btn_text . '</a></div>'; // Add disabled class
} else {
    $html .= '<div class="download-btn1"><a href="' . $rate_sheet_document . '" class="download-btn primary" target="_blank">' . $rate_sheet_btn_text . '</a></div>';
}
$html .= '</div></div>';

// Download section 2
$html .= '<div class="col-md-4 text-center">';
$html .= '<div class="easy_image mb-25"><img src="' . CHIP_DIR_URI . '/assets/images/fact-icon.png" alt="fact-icon"></div>';
$html .= '<div class="below-content">';
$html .= '<h4 class=""><strong>Fact Sheet</strong></h4>';
$fact_sheet_pdf = isset($download_section['fact_sheet_post_id']) ? $download_section['fact_sheet_post_id'] : '';
$fact_sheet_document = get_field('document', $fact_sheet_pdf);
$fact_sheet_btn_text = 'Download'; // Default button text

// Check if the document link is empty
if (empty($fact_sheet_document)) {
    $html .= '<div class="download-btn1"><a class="download-btn primary disabled" target="_blank">' . $fact_sheet_btn_text . '</a></div>'; // Add disabled class
} else {
    $html .= '<div class="download-btn1"><a href="' . $fact_sheet_document . '" class="download-btn primary" target="_blank">' . $fact_sheet_btn_text . '</a></div>';
}
$html .= '</div></div>';

// Download section 3
$html .= '<div class="col-md-4 text-center">';
$html .= '<div class="easy_image mb-25"><img src="' . CHIP_DIR_URI . '/assets/images/brochure-icon.png" alt="brochure-icon"></div>';
$html .= '<div class="below-content">';
$html .= '<h4 class=""><strong>Brochure</strong></h4>';
$brochure_sheet_pdf = isset($download_section['brochure_sheet_post_id']) ? $download_section['brochure_sheet_post_id'] : '';
$brochure_sheet_document = get_field('document', $brochure_sheet_pdf);
$brochure_sheet_btn_text = 'Download'; // Default button text

// Check if the document link is empty
if (empty($brochure_sheet_document)) {
    $html .= '<div class="download-btn1"><a class="download-btn primary disabled" target="_blank">' . $brochure_sheet_btn_text . '</a></div>'; // Add disabled class
} else {
    $html .= '<div class="download-btn1"><a href="' . $brochure_sheet_document . '" class="download-btn primary" target="_blank">' . $brochure_sheet_btn_text . '</a></div>';
}
$html .= '</div></div>';

$html .= '</div></div>'; // Close download-section and row
$html .= '</div>'; // Close container
$html .= '</section>'; // Close section

// Output the generated HTML
echo $html;
?>
