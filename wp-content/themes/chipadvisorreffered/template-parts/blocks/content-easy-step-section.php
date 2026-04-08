<?php
/**
 * Block Name: Easy Step Section
 */

// Get the field values
$easy_step_heading = get_field('easy_step_heading');
$easy_steps = get_field('easy_steps');

$html = '';

// Start section
$html .= '<section class="easy-steps-section">';
    // Start container
    $html .= '<div class="container">';
    
    // Output heading if available
    if ($easy_step_heading) {
        $html .= '<h3 class="text-center"><strong>' . esc_html($easy_step_heading) . '</strong></h3>';
    }
    
    // Start row for steps
    $html .= '<div class="row easysteps-inner">';
    
    // Loop through each step
    foreach ($easy_steps as $step) {
        $step_image = esc_url($step['step_image']);
        $step_heading = $step['step_heading'];
        $step_content = $step['step_content'];
        $attachment_id = attachment_url_to_postid($step_image);
        $alt_text = get_post_meta($attachment_id, '_wp_attachment_image_alt', true); 
        
        // Output step
        $html .= '<div class="col-md-4 text-center">';
            if ($step_image) {
                $html .= '<div class="easy_image mb-25"><img src="' . $step_image . '" alt="' . esc_attr($alt_text) . '"></div>';
            }
            $html .= '<div class="below-content">';
                if ($step_heading) {
                    $html .= '<h4><strong>' . $step_heading . '</strong></h4>';
                }
                if ($step_content) {
                    $html .= '<p>' . $step_content . '</p>';
                }
            $html .= '</div>';
        $html .= '</div>';
    }
    
    // Close row
    $html .= '</div>'; 
    
    // Close container
    $html .= '</div>'; 
    
// Close section
$html .= '</section>'; 

// Output the generated HTML
echo $html;
?>
