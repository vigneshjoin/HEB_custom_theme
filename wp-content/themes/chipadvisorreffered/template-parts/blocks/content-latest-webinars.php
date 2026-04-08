<?php
/**
 * Block Name: Latest Webinar section Webinar page
 *
 * 
 */
$args = array(
  'post_type' => 'webinar',
  'posts_per_page' => -1,
  'orderby' => 'date',
  'order' => 'DESC',
     'post_status' => 'publish',
);
$webinarLists = new WP_Query($args);
?>
<section class="webinar latest-webinar">
    <div class="">
        <div class="grid-row">
            <?php
            $html = ''; // Initialize HTML variable

            // Modal HTML (defined once)
            $modalHtml = '<div class="modal video-modal-set webinar-section-main" id="video-model-%s">
                            <div class="modal-dialog">
                                <div id="popThank" style="display: block;">
                                    <div class="webinar-inner" style="display: block;">
                                        <a  title="close" href="javascript:void(0);" class="closebtn">x</a>
                                        <div class="player">
                                            <iframe class="yvideo" width="600" height="330" src="%s" frameborder="0" allowfullscreen=""></iframe>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>';

            foreach ($webinarLists->posts as $index => $webinar) {
                $hostedby = get_post_meta($webinar->ID, 'hosted_by', true);
                $description = get_post_meta($webinar->ID, 'description', true);
                $image_id = get_post_meta($webinar->ID, 'feature_image', true);
                $image_url = ($image_id != '') ? wp_get_attachment_url($image_id) : '#';

                // Start constructing card HTML
                $html .= '<div class="col-4">
                            <div class="card">';

                // Add image if available
                if ($image_id != '') {
                    $html .= '<div class="image"> <img src="' . $image_url . '" alt="' . $webinar->post_title . '"> </div>';
                }

                $html .= '<div class="card-body">';

                // Add category title if available
                $terms = wp_get_post_terms($webinar->ID, 'webinar-categories');
                if (count($terms) > 0 ) {
                    $html .= '<h4 class="card-title">' . $terms[0]->name . '</h4>';
                }

                // Add description and hosted by information
                if (!empty($description)) {
                  $html .= '<p class="card-text">' . $description . '</p>';
                }
                if (!empty($hostedby)) {
                  $html .= '<p class=""><b>Hosted by: </b>' . $hostedby . '</p>';
                }

                // Add video URL if available
                $videoUrl = get_post_meta($webinar->ID, 'embed_video_url', true);
                $button_url = get_post_meta($webinar->ID, 'button_url', true);

                $options = get_post_meta($webinar->ID, 'options', true);
                if(empty($options)){
                    if($videoUrl)  $options = 'Embed Video URL';
                    if($button_url)  $options = 'Button text';
                }
                if ($videoUrl != '' && $options == 'Embed Video URL') {
                    $modalId = 'video-model-' . $index; // Unique modal ID for each webinar
                    
                    $html .= '<button style="display: none;" id="watch_recording' . $index . '" watch-tube="' . $videoUrl . '" data-bs-toggle="modal" class="btn primary watch_recording vd-'.$webinar->ID.'" data-bs-target="#' . $modalId . '" vd-post-id="'.$webinar->ID.'" title="Click here to watch now">Watch Now</button>';

                    $html .='<button class="primary book-call-btn webinar-modal-btn frm-'.$webinar->ID.'" data-bs-toggle="modal" id="webinar-modal-btn" watch-tube="' . $videoUrl . '" webinar_name="'.$webinar->post_title.'"  target="#' . $modalId . '" btn-id="watch_recording' . $index . '" data-bs-target="#webinar-modal" post-id="'.$webinar->ID.'">View Webinar</button>';

                }

                if ($button_url != ''  && $options == 'Button text') {
                    $button_text = $button_url['title'];
                    $button_link = $button_url['url'];
                    $html .= '<a href="'.$button_link.'" class="btn primary" title="Click here to '.strtolower($button_text).'">'.$button_text.'</a>'; 
                }

                // Close card-body and card div
                $html .= '</div>
                        </div>
                    </div>';
            }

            // Output the constructed HTML
            echo $html;
            // Output the modal HTML outside the loop
            echo sprintf($modalHtml, 'video-model-0', '');
            ?>
        </div>
    </div>
</section>


<!-- <button class="primary book-call-btn" data-bs-toggle="modal" data-bs-target="#webinar-modal" >Book a call</button> -->


<div class="modal fade webinar_modal mt-3" id="webinar-modal" tabindex="-1" aria-labelledby="webinar-modalLabel" style="display: none;" aria-hidden="true">

    <div id="spin-loader" style="display: none;">
        <div class="spin-loader loader"></div>
    </div>
    <div class="modal-dialog">
        <div class="modal-content" >
            <!-- <div class="modal-header">
                
            </div> -->

            <div class="d-flex popup-frm-section">
                <div class="col-6 left-side">
                    <img src="<?php echo home_url(); ?>/wp-content/uploads/Our-Solutions-Page.jpg" alt="webinar-image" class="webinar-image" id="webinar-image" >
                </div>
                <div class="col-6 right-side">
                    <div class="webinar-form-top d-flex">
                        
                        <div class="col-11">
                            <h5 class="modal-title" id="webinar-modalLabel" > <span class="manager-title">Enter details below</span></h5>
                        </div>
                        
                        <div class="form-desc col-1">
                            <!-- <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button> -->
                            <button type="button" class="btn-close" data-bs-dismiss="modal">
                                <span aria-hidden="true">×</span>
                            </button>
                        </div>
                    </div>

                    <div class="modal-body">
                        <form class="latest-webinar-form" method="post" name="webinar-form" id="webinarForm" 
                        onsubmit="return false;" novalidate="novalidate" data-gtm-form-interact-id="0" role="form" novalidate="novalidate">
                            
                            <input type="hidden" name="webinar_name" id="webinar_name"  value="">
                            <input type="hidden" name="retURL" value="<?php echo home_url();?>/thank-you" />
                            <input type="hidden" name="oid" value="<?php  echo SF_ORGID; ?>">
                            <input type=hidden name="recordType" id="recordType" value="<?php  echo SF_RECTYPE; ?>" />
                            <input type=hidden name="Language__c" id="Language__c" value="<?php  echo SF_LANG; ?>" />
                            <input type=hidden name="lead_source" id="lead_source" value="View Webinar Form" />

                            <div class="mb-3">
                                <label for="first_name" class="form-label">First Name</label>
                                <input type="text"  id="first_name" class="form-control" value="" name="first_name" placeholder="Enter your first name" />
                            </div>

                            <div class="mb-3">
                                <label for="last_name" class="form-label">Last Name</label>
                                <input type="text"  id="last_name" class="form-control" value="" name="last_name" placeholder="Enter your last name" />
                            </div>
                            <div class="mb-3">
                                <label for="phone_number" class="form-label">Phone Number</label>
                                <input type="text"  id="phone_number" class="form-control" value="" name="phone_number" placeholder="Enter your phone number" />
                            </div>
                            <div class="mb-3">
                                <label for="email" class="form-label">Email</label>
                                <input type="text" class="form-control" value="" id="email" name="email"
                                    placeholder="Enter your email address">
                            </div>
                            
                            <div class="mb-3">
                                <label for="postal-code" class="form-label">Postal Code</label>
                                <input type="text" id="postal-code" class="form-control" maxlength="10" name="zip" value="" placeholder="Enter your postal code">
                                <label id="postal-code-error" class="error" for="postal-code"  style="display:none"></label>
                            </div>

                            <div class="mb-3"> 
                                <label for="city" class="form-label">City</label>
                                <input type="text" name="city1" id="city1" class="form-control" placeholder="Enter City/Town/Village" value="" readonly autocomplete="off">
                                <select name="city2" id="city2" class="form-control form-select pointer-cursor" style="display:none">
                                </select>
                            </div>

                            <div class="mb-3 select-box">
                                <label for="industry" class="form-label">Channel</label>
                                
                                <select name="industry" id="profession" class="form-control form-select pointer-cursor">
                                    <option value="" selected disabled>Please select an option</option>
                                    <option value="Mortgage Broker">Mortgage Broker</option>
                                    <option value="Wealth Advisor">Wealth Advisor</option>
                                    <option value="Bank Professional">Bank Professional</option>
                                </select>
                            </div>
                            <input type="hidden" id="btn-yt-id" value="">
                            <button type="submit" tabindex="" class="primary" id="webinar-form" style="margin: 0 25%;"title="Click here to View now">View Now</button>

                            <div class="latest-webinar mt-2"><p class="legal-text-disclosure " style="line-height: normal; margin-bottom: 0;"><small>Please review our <a href="<?php echo HEB_SITE_URL;?>privacy/" target="_blank" style="text-decoration: underline;">privacy policy</a> for details on how we handle and use your personal information.</small></p>
                            </div>
                        </form>
                        <div class="success-msg-webinar-form thankyou-message" style="display: none;">
                            <p>Thank you for submitting. Our support team will connect with you soon. </p>
                        </div>
                    </div>
                </div>
            </div>


        </div>
    </div>
</div>