<?php

// Webinar latest section 
function webinarLatestSection($atts){

    $atts = shortcode_atts(array(
        'order' => 'DESC'
    ), $atts);

    $order = $atts['order'];

    $args = array(
        'post_type' => 'webinar',
        'posts_per_page' => 2,
        'orderby' => 'date',
        'order' => $order ,
        'post_status' => 'publish',
      );
      
      $webinarLists = new WP_Query($args);


            echo '<div class="row">';
            foreach($webinarLists->posts as $index =>$webinar){

                $image_id = get_post_meta($webinar->ID ,'feature_image', true);
                $image_url = '#';
                if($image_id != '')
                  $image_url = wp_get_attachment_url($image_id);
                
                echo '<div class="col-4">
                        <div class="card">
                        <div class="image"> <img src="'.$image_url.'" alt="'.$webinar->post_title.'"> </div>
                            <div class="card-body"> <div class="card-content">';
                            $terms = wp_get_post_terms($webinar->ID, 'webinar-categories');
                            
                            if(count($terms) > 0 && isset($terms[0]) && isset($terms[0]->name)){
                                echo '<div class="card-title">'.$terms[0]->name.'</div>';
                            }
                            
                            echo '<p class="card-text">'.$webinar->post_title.'</p></div>';
                            
                            $videoUrl = get_post_meta($webinar->ID ,'embed_video_url', true);

                            $button_url = get_post_meta($webinar->ID, 'button_url', true);
                           $idIndex = $index.rand();
                            if($videoUrl != ''){
                                echo '<div class="video-section"  > <button style="display: none; title="Click here to watch now" href="javascript:void(0);" id="watch_recording'.$index.'" watch-tube="'.$videoUrl.'" data-bs-toggle="modal" class="btn primary watch_recording vd-'.$webinar->ID.'" data-bs-target="#video-model-'.$idIndex.'" vd-post-id="'.$webinar->ID.'">Watch Now</button> </div>';
                                
                                 echo '<button class="primary book-call-btn webinar-modal-btn frm-'.$webinar->ID.'" data-bs-toggle="modal" id="webinar-modal-btn" watch-tube="' . $videoUrl . '" webinar_name="'.$webinar->post_title.'"  target="#video-model-' . $idIndex . '" btn-id="watch_recording' . $index . '" data-bs-target="#webinar-modal" post-id="'.$webinar->ID.'">View Webinar</button>';

                                echo '<div class="modal video-modal-set webinar-section-main" id="video-model-'.$idIndex.'">
                                        <div class="modal-dialog">
                                            <div id="popThank" style="display: block;">
                                                <div class="webinar-inner" style="display: block;">
                                                    <a title="close" href="javascript:void(0);" class="closebtn">x</a>
                                                    <div class="player">
        
                                                    <iframe class="yvideo" width="600" height="330" src="'.$videoUrl.'" frameborder="0" allowfullscreen=""></iframe>
        
                                                </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>';
                                
                            }

                           
                            elseif ($button_url != '') {
                                $button_text = $button_url['title'];
                                $button_link = $button_url['url'];
                                echo '<a href="'.$button_link.'" class="btn primary watch_recording" title="Click here to find your bdm">'.$button_text.'</a>'; 

                            }

                            else{
                                echo '<div class="video-section"><a href="#" class="btn primary" title="Click here to learn more">Learn More</a></div>';
                            }
        
                            echo ' </div>
                        </div>
                    </div>';
            }
            echo '</div>';
            // Webinar section ended
        echo viewWebinarPopup();
    echo '<script>
            jQuery(document).ready(function(){
                jQuery(".modal").modal({
                    backdrop: "static",
                    keyboard: false,
                });
        
                jQuery(".watch_recording").click(function(){
                    var current_url =  jQuery(this).attr("watch-tube");
                    jQuery(this).parent().find("iframe").attr("src",current_url);
                });
                jQuery(".closebtn").click(function(){
                    var current_url = jQuery(this).parent().find("iframe").attr("src");
                    jQuery(this).parent().find("iframe").attr("src",current_url);
                    jQuery(".modal").modal("hide");
                });
        
            });
        </script>';


    }
add_shortcode( 'webinar-latest-items', 'webinarLatestSection' );

// Webinar latest section 


// Blogs latest section 
function blogsLatest($atts){

    $atts = shortcode_atts(array(
        'order' => 'DESC'
    ), $atts);

    $order = $atts['order'];


    $args = array(
        'post_type' => 'post',
        'posts_per_page' => 3,
        'orderby' => 'date',
        'order' => $order ,
        'post_status' => 'publish',
      );
      $blogLists = new WP_Query($args);


        echo '<div class="row">';
        foreach($blogLists->posts as $index =>$blog){
            
            if($index == 0)
                continue;

            $image_url = get_the_post_thumbnail_url($blog->ID, 'full');//category
            
            echo '<div class="col-4">
                <div class="card">
                    <div class="image"> <img src="'.$image_url.'" alt="'.$blog->post_title.'"> </div>
                        <div class="card-body"> ';
                        $terms = wp_get_post_terms($blog->ID, 'category');
                        
                        if(count($terms) > 0 && isset($terms[0]) && isset($terms[0]->name)){
                            echo '<p class="cat-name">'.$terms[0]->name.'</p>';
                        }
                        echo '<a href="'.get_permalink($blog->ID).'">
                                <h4 class="card-title">'.wp_trim_words($blog->post_title, 10, '...').'</h4>
                            </a>';

                            $post_content = apply_filters('the_content', get_post($blog->ID)->post_content);
                            $description = wp_trim_words($post_content, 20, '...');

                        // echo '<p class="card-text">'.$description.'</p>';


                        echo '<div class="read-more-action">
                                    <a class="btn primary"
                                        href="'.get_permalink($blog->ID).'"
                                        title="Click here to read more">Read More</a>
                                    <span class="reading-duration pull-right mt-2 reading-time">'.estimate_reading_time($blog->ID).'</span>
                                </div>';

                        echo '</div>';
                        

                        //     $button_url = get_post_meta($blog->ID, 'button_url', true);
                        // $idIndex = $index.rand();


                    echo '</div>';
                echo '</div>';
        }
        echo '</div>';


    }
add_shortcode( 'blogs-items', 'blogsLatest' );

// Blogs latest section 

// Business building resources
function blogsLatestSection($atts){

    $atts = shortcode_atts(array(
        'order' => 'DESC'
    ), $atts);

    $order = $atts['order'];

    $args = array(
        'post_type' => 'post',
        'posts_per_page' => 1,
        'orderby' => 'date',
        'order' => $order ,
        'post_status' => 'publish',
      );
      $blogLists = new WP_Query($args);

        echo '<div class="row business-building-resources-section">';
        foreach($blogLists->posts as $index => $blog){

            $image_url = get_the_post_thumbnail_url($blog->ID, 'full');//category
            
            echo '<div class="col-4">
                    <div class="card">
                    <div class="image"> <img src="'.$image_url.'" alt="'.$blog->post_title.'"> </div>
                        <div class="card-body"> ';

                        echo '<div class="card-content-section">';
                        $terms = wp_get_post_terms($blog->ID, 'category');
                        
                            if(count($terms) > 0 && isset($terms[0]) && isset($terms[0]->name)){
                                echo '<p class="cat-name">'.$terms[0]->name.'</p>';
                            }
                            echo '<a href="'.get_permalink($blog->ID).'">
                                    <h4 class="card-title">'.$blog->post_title.'</h4>
                                </a>';

                                $post_content = apply_filters('the_content', get_post($blog->ID)->post_content);
                                $description = wp_trim_words($post_content, 60, '...');

                            echo '<p class="card-text">'.$description.'</p>';
                            echo '</div>';

                            echo '<div class="read-more-action">
                                        <a class="btn primary"
                                            href="'.get_permalink($blog->ID).'"
                                            title="Click here to read more">Read More</a>
                                        <span class="reading-duration pull-right mt-2 reading-time">'.estimate_reading_time($blog->ID).'</span>
                                    </div>';

                            echo '</div>';
                            

                            //     $button_url = get_post_meta($blog->ID, 'button_url', true);
                            // $idIndex = $index.rand();


                        echo '</div>';
                        echo '</div>';
        }
        // echo '</div>';

        $args = array(
            'post_type' => 'webinar',
            'posts_per_page' => 1,
            'orderby' => 'date',
            'order' => $order ,
            'post_status' => 'publish',
          );
          
        $webinarLists = new WP_Query($args);
        // Webinar section started 
        // echo '<div class="row">';
        foreach($webinarLists->posts as $index =>$webinar){

            $image_id = get_post_meta($webinar->ID ,'feature_image', true);
            $image_url = '#';
            if($image_id != '')
              $image_url = wp_get_attachment_url($image_id);
            
            echo '<div class="col-4">
                    <div class="card">
                    <div class="image"> 
                    
                    <img src="'.$image_url.'" alt="'.$webinar->post_title.'"> </div>';
                
                $terms = wp_get_post_terms($webinar->ID, 'webinar-categories');
                $videoUrl = get_post_meta($webinar->ID ,'embed_video_url', true);

                $button_url = get_post_meta($webinar->ID, 'button_url', true);
                $idIndex = $index.rand();

                    echo '<div class="card-body">';
                    echo '<div class="card-content-section section-webinar">';

                    if(count($terms) > 0 && isset($terms[0]) && isset($terms[0]->name)){
                        echo '<p class="cat-name">'.$terms[0]->name.' </p>';
                    }
                    echo '<h4 class="card-title">'.$webinar->post_title.'</h4>';
                    //echo '<p class="card-text"></p>';
                    echo '</div>';

                    if($videoUrl != ''){
                        echo '<div class="video-section"> ';
                        
                        echo '<button  style="display: none; title="Click here to watch now" href="javascript:void(0);" id="watch_recording'.$index.'" watch-tube="'.$videoUrl.'" data-bs-toggle="modal" class="btn primary watch_recording vd-'.$webinar->ID.'" data-bs-target="#video-model-'.$idIndex.'" vd-post-id="'.$webinar->ID.'">Watch Now</button>';

                        echo '<button class="primary book-call-btn webinar-modal-btn frm-'.$webinar->ID.'" data-bs-toggle="modal" id="webinar-modal-btn" watch-tube="' . $videoUrl . '" webinar_name="'.$webinar->post_title.'"  target="#' . $idIndex . '" btn-id="watch_recording' . $index . '" data-bs-target="#webinar-modal" post-id="'.$webinar->ID.'">View Webinar</button>';


                        echo '<div class="modal video-modal-set webinar-section-main" id="video-model-'.$idIndex.'">
                                    <div class="modal-dialog">
                                        <div id="popThank" style="display: block;">
                                            <div class="webinar-inner" style="display: block;">
                                                <a title="close" href="javascript:void(0);" class="closebtn">x</a>
                                                <div class="player">

                                                <iframe class="yvideo" width="600" height="330" src="'.$videoUrl.'" frameborder="0" allowfullscreen=""></iframe>
                                            </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>';
                        echo' </div>';
                    } elseif ($button_url != '') {
                        $button_text = $button_url['title'];
                        $button_link = $button_url['url'];
                        echo '<a href="'.$button_link.'" class="btn primary watch_recording" title="Click here to find your bdm">'.$button_text.'</a>'; 

                    }else{
                        echo '<div class="video-section"><a href="#" class="btn primary" title="Click here to learn more">Learn More</a></div>';
                    }

                    // echo '</p>';
                    echo '</div>';
                    echo '</div>
                </div>';
        }
        echo '</div>';

         // Webinar section ended
        echo viewWebinarPopup();
        echo '<script>
                jQuery(document).ready(function(){
                    jQuery(".modal").modal({
                        backdrop: "static",
                        keyboard: false,
                    });
            
                    jQuery(".watch_recording").click(function(){
                        var current_url =  jQuery(this).attr("watch-tube");
                        jQuery(this).parent().find("iframe").attr("src",current_url);
                    });
                    jQuery(".closebtn").click(function(){
                        var current_url = jQuery(this).parent().find("iframe").attr("src");
                        jQuery(this).parent().find("iframe").attr("src",current_url);
                        jQuery(".modal").modal("hide");
                    });
            
                });
            </script>';
}
add_shortcode( 'blogs-latest-items', 'blogsLatestSection' );


function viewWebinarPopup(){

    return '<div class="modal fade webinar_modal mt-3" id="webinar-modal" tabindex="-1" aria-labelledby="webinar-modalLabel" style="display: none;" aria-hidden="true">

            <div id="spin-loader" style="display: none;">
                <div class="spin-loader loader"></div>
            </div>
            <div class="modal-dialog">
                <div class="modal-content" >
                    <!-- <div class="modal-header">
                        
                    </div> -->

                    <div class="d-flex popup-frm-section">
                        <div class="col-6 left-side">
                            <img src="'.home_url().'/wp-content/uploads/Our-Solutions-Page.jpg" alt="webinar-image" class="webinar-image" id="webinar-image" >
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
                                <form class="common-sections-form" method="post" name="webinar-form" id="webinarForm" 
                                onsubmit="return false;" novalidate="novalidate" data-gtm-form-interact-id="0" role="form" novalidate="novalidate">

                                    <input type="hidden" name="retURL" value="'.home_url().'/thank-you">
                                    <input type="hidden" name="oid" value="'.SF_ORGID.'">
                                    <input type=hidden name="recordType" id="recordType" value="'.SF_RECTYPE.'" />
                                    <input type=hidden name="Language__c" id="Language__c" value="'.SF_LANG.'" />

                                    <input type="hidden" name="lead_source" id="lead_source" value="View Webinar Form">
                                    <input type="hidden" name="webinar_name" id="webinar_name"  value="">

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
                                    </div>

                                    <div class="mb-3"> 
                                        <label for="postal-code" class="form-label">City</label>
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

                                    <div class="common-webinar mt-2" style="line-height: normal; margin-bottom: 0;"><p class="legal-text-disclosure"><small>Please review our <a href="'.HEB_SITE_URL.'privacy/" target="_blank" style="text-decoration: underline;">privacy policy</a> for details on how we handle and use your personal information.</small></p>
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
        </div>';
}


// Business building resources


// Add custom column for categories in the admin listing page
function custom_post_type_columns($columns) {
    $columns['customers'] = 'Customers';
    return $columns;
}
add_filter('manage_resource_posts_columns', 'custom_post_type_columns');


function custom_post_type_column_data($column, $post_id) {

    if ($column === 'customers') {
        $categories = get_the_terms($post_id, 'customers'); // Replace 'category' with your custom taxonomy slug if needed
        if ($categories) {
            $category_names = array();
            foreach ($categories as $category) {
                $category_names[] = $category->name;
            }
            echo implode(', ', $category_names);
        } else {
            echo 'No categories';
        }
    }

}
add_action('manage_resource_posts_custom_column', 'custom_post_type_column_data', 10, 2);




// Add a meta box to the page edit screen
function add_custom_meta_box() {
    $post_types = array('post', 'page');
    add_meta_box(
        'custom_meta_box', // Unique ID for the meta box
        'Language URL',    // Box title
        'frPageUrlCallbac', // Content callback
        $post_types,            // Post type
        'normal',          // Context (normal, side, etc.)
        'high'             // Priority
    );
}
add_action('add_meta_boxes', 'add_custom_meta_box');

// Callback function to show the fields in the meta box
function frPageUrlCallbac($post) {
    // Retrieve current value based on page ID
    $custom_field_value = get_post_meta($post->ID, 'fr_link', true);
    ?>
    <!-- <label for="custom_field_input">Language URL :</label> -->
    <input type="text" name="custom_field_input" id="custom_field_input" value="<?php echo esc_attr($custom_field_value); ?>" />
    <?php
}

// Save the custom field data
function save_frPageUrl_data($post_id) {
    // Check if the custom field input is set
    if (isset($_POST['custom_field_input'])) {
        update_post_meta($post_id, 'fr_link', sanitize_text_field($_POST['custom_field_input']));
    }
}
add_action('save_post', 'save_frPageUrl_data');