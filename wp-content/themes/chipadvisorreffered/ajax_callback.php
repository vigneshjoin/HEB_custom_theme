<?php
define('CA_MSG_ENTER_POSTAL_CODE', 'Please enter a postal code');
define('CA_MSG_VALID_NAME', 'Please enter a valid Name');
define('CA_MSG_VALID_FIRST_NAME', 'Please enter a valid First Name');
define('CA_MSG_VALID_LAST_NAME', 'Please enter a valid Last Name');
define('CA_MSG_VALID_CITY', 'Please enter a valid City');
define('CA_MSG_VALID_PHONE', 'Please enter a valid Phone Number');
define('CA_MSG_VALID_EMAIL', 'Please enter a valid Email');
define('CA_MSG_SELECT_ONE', 'Please select any one');
define('CA_DEV_ADMIN_EMAIL', 'dev.admin@iquanti.com');
define('CA_ALERT_TEST_EMAIL', 'alerttest@iquanti.com');
define('CA_POSTAL_CODE_LABEL', 'Postal Code: ');


function contactFormAjaxCallback(){
    $name = '';
    $profession = '';
    $postalcode = '';
    $city = '';
    if(SERVER == 'stage'){
        $first_name = sanitize_text_field($_POST['first_name']);
        $last_name = sanitize_text_field($_POST['last_name']);
        $profession = sanitize_text_field($_POST['industry']);
        $postalcode = sanitize_text_field($_POST['zip']);
        $city = sanitize_text_field($_POST['city']);
    }else{
        $first_name = sanitize_text_field($_POST['first_name']);
        $last_name = sanitize_text_field($_POST['last_name']);
        $profession = sanitize_text_field($_POST['industry']);
        $postalcode = sanitize_text_field($_POST['zip']);
        $city = sanitize_text_field($_POST['city']);
    }
    $phone = sanitize_text_field($_POST['phone']);
    $email = sanitize_email($_POST['email']);
    $preferred = sanitize_text_field($_POST['preferred']);

    $result = contactFormValidate($first_name, $last_name, $phone, $email, $profession, $postalcode,$city);
    if ($result !== true) {
        wp_send_json_success($result);
        return;
    }
    $professionFull = $profession;

    if($profession == 'Mortgage Brokers')
        $profession = 'Broker';
    else if($profession == 'Wealth Advisor')
        $profession = 'Wealth Partner';
    else if($profession == 'Bank Professional')
        $profession = 'Bank';

    // Triggered salesforce web to lead form data capture
    $oid = '00Dau000000z5PN';
    $data = array(
        'id' => $oid,
        'Source' => 'Expert_Sales_Support',
        'type' => 'Partner',
        'campaign' => 'Sales Support Form Submission',
        'Partner' => array(
            'IsNew' => false,
            'FirstName' => $first_name,
            'LastName' => $last_name,
            'JobTitle' => $profession,
            'OrganizationName' => '',
            'Type' => $profession,
            'PostalCode' => $postalcode,
            'street' => '',
            'City' => $city,
            'Province' => 'ON',
            'Phone' => $phone,
            'Email' => $email,
        ),
    );
    // Triggered salesforce web to lead form data capture
    $ApiResult = webToLeadForm($data);

    $profession = $professionFull;
    $headers = array(
        'Content-Type: text/html; charset=UTF-8',
        'From:  Chip admin <chip.admin@iquanti.com>'
    );
    $subject = 'Sales Support Form Submission';
    $message = '<html><body>';
    $message .= '<p><strong>First Name:</strong> ' . $first_name . '</p>';
    $message .= '<p><strong>Last Name:</strong> ' . $last_name . '</p>';
    $message .= '<p><strong>Email:</strong> ' . $email . '</p>';
    $message .= '<p><strong>Phone Number:</strong> ' . $phone . '</p>';
    $message .= '<p><strong>Profession:</strong> ' . $profession . '</p>';
    $message .= '<p><strong>'.CA_POSTAL_CODE_LABEL . '</strong> ' . $postalcode . '</p>';
    $message .= '<p><strong>City:</strong> ' . $city . '</p>';
    $message .= '</body></html>';
    if(strtolower($email)==CA_ALERT_TEST_EMAIL  || SERVER == 'stage'){
        $sent = wp_mail(IQUANTITE_EMAIL , $subject, $message, $headers);
    }else{
        $sent = wp_mail(CHIP_TO_EMAIL_ADDRESS , $subject, $message, $headers);
    }
    if ($sent ) {
        $result = array('status' => 'success', 'message' => 'Form data submitted successfully and email sent', 'ApiResult' => $ApiResult, 'APIdata' => json_encode($data));
    } else {
        $result = array('status' => 'error', 'message' => 'Failed to send email', 'ApiResult' => $ApiResult,
    'END_POINT' => PROSPECTAPI, 'APIdata' => json_encode($data));
    }
    wp_send_json_success($result);
}

function webToLeadForm($data){
    if(isset($data['Partner']) && isset($data['Partner']['Email']) && strtolower($data['Partner']['Email']) != strtolower(CA_ALERT_TEST_EMAIL)){

        $authToken = getAuthenticationToken(AUTHAPI, USERNAME, CUSTOMERKEY);
        $curl = curl_init();
        curl_setopt_array($curl, array(
        CURLOPT_URL => PROSPECTAPI,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_ENCODING => '',
        CURLOPT_MAXREDIRS => 10,
        CURLOPT_TIMEOUT => 0,
        CURLOPT_FOLLOWLOCATION => true,
        CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
        CURLOPT_CUSTOMREQUEST => 'POST',
        CURLOPT_POSTFIELDS =>json_encode($data),
        CURLOPT_HTTPHEADER => array(
            'Content-Type: application/json',
            'Authorization: Bearer '. $authToken,
        ),
        ));
        $response = curl_exec($curl);
        curl_close($curl);
        $Result =  json_decode($response);
        return $Result;
    }
}


function contactFormValidate($first_name, $last_name, $phone, $email, $profession, $postalcode, $city) {
    $pattern = "/^[a-zA-Z]+(?:\s[a-zA-Z]+){0,2}$/";
    $phonePattern = "/^\d{10}$/";
    if($first_name == '' ){
        return array('status' => 'error', 'message' => CA_MSG_VALID_FIRST_NAME);
    }
    if(!preg_match($pattern, $first_name)){
        return array('status' => 'error', 'message' => CA_MSG_VALID_FIRST_NAME);
    }
    if(strlen($first_name) < 2){
        return array('status' => 'error', 'message' => CA_MSG_VALID_FIRST_NAME);
    }
    if($last_name == '' ){
        return array('status' => 'error', 'message' => CA_MSG_VALID_LAST_NAME);
    }
    if(!preg_match($pattern, $last_name)){
        return array('status' => 'error', 'message' => CA_MSG_VALID_LAST_NAME);
    }
    if(strlen($last_name) < 2){
        return array('status' => 'error', 'message' => CA_MSG_VALID_LAST_NAME);
    }
    if($phone == ''){
        return array('status' => 'error', 'message' => CA_MSG_VALID_PHONE);
    }
    if(!preg_match($phonePattern, $phone)){
        return array('status' => 'error', 'message' => CA_MSG_VALID_PHONE);
    }
    if($email == ''){
        return array('status' => 'error', 'message' => CA_MSG_VALID_EMAIL);
    }
    if($profession == ''){
        return array('status' => 'error', 'message' => CA_MSG_SELECT_ONE);
    }
    if($postalcode == ''){
        return array('status' => 'error', 'message' => CA_MSG_ENTER_POSTAL_CODE);
    }
    if($city == ''){
        return array('status' => 'error', 'message' => CA_MSG_VALID_CITY);
    }
    return true;
}

add_action('wp_ajax_contactFormAjaxAction', 'contactFormAjaxCallback');
add_action('wp_ajax_nopriv_contactFormAjaxAction', 'contactFormAjaxCallback'); 




function subscribeFormAjaxCallback(){

    $first_name = sanitize_text_field($_POST['first_name']);
    $last_name = sanitize_text_field($_POST['last_name']);
    $email = sanitize_email($_POST['email']);
    $position = sanitize_text_field($_POST['industry']);
    $postalCode = sanitize_text_field($_POST['zip']);
    $city1 = sanitize_text_field($_POST['city1']);
    $city2 = sanitize_text_field($_POST['city2']);
    $city = sanitize_text_field($_POST['city']);
    $phone = sanitize_text_field($_POST['phone_number']);
    $phonePattern = "/^\d{10}$/";
    
    if($first_name == ''){
        $result = array('status' => 'error', 'message' => CA_MSG_VALID_FIRST_NAME);
    }elseif($last_name == ''){
        $result = array('status' => 'error', 'message' => CA_MSG_VALID_LAST_NAME);
    }elseif($email == ''){
        $result = array('status' => 'error', 'message' => CA_MSG_VALID_EMAIL);
    }elseif($position == ''){
        $result = array('status' => 'error', 'message' => CA_MSG_SELECT_ONE);
    }elseif($postalCode == ''){
        $result = array('status' => 'error', 'message' => CA_MSG_ENTER_POSTAL_CODE);
    }elseif($city1 == '' && $city2 == ''){
        $result = array('status' => 'error', 'message' => CA_MSG_VALID_CITY);
    }elseif($city == ''){
        $result = array('status' => 'error', 'message' => CA_MSG_VALID_CITY);
    }elseif ($phone == '') {
        $result = array('status' => 'error', 'message' => CA_MSG_VALID_PHONE);
    }elseif(!preg_match($phonePattern, $phone)){
        $result = array('status' => 'error', 'message' => CA_MSG_VALID_PHONE);
    } 
    else{
        $positionFull = $position;
        if($position == 'Mortgage Broker')
            $position = 'Broker';
        else if($position == 'Wealth Advisor')
            $position = 'Wealth Partner';
        else if($position == 'Bank Professional')
            $position = 'Bank';

        // Triggered salesforce web to lead form data capture
        $oid = '00DAu00000BgjlZ';
        $data = array(
            'id' => $oid,
            'Source' => 'ChipAdvisor_Blog',
            'type' => 'Partner',
            'campaign' => 'Stay Informed Form Submission',
            'Partner' => array(
                'IsNew' => false,
                'FirstName' => $first_name,
                'LastName' => $last_name,
                'JobTitle' => $position,
                'OrganizationName' => '',
                'Type' => $position,
                'PostalCode' => $postalCode,
                'street' => '',
                'City' => $city,
                'Province' => 'ON',
                'Phone' => $phone,
                'Email' => $email,
            ),
        );
        // Triggered salesforce web to lead form data capture
        $ApiResult = webToLeadForm($data);

        // Email headers
        $headers = array(
            'Content-Type: text/html; charset=UTF-8',
            'From: Chip admin <chip.admin@iquanti.com>'
        );
        //$headers[] = 'CC: ' . CHIP_TO_EMAIL_ADDRESS_CC;
        // Email subject
        $subject = 'Stay Informed Form Submission';

        $position = $positionFull;
        // Email message
        $message = '<html><body>';
        $message .= '<p><strong>First Name:</strong> ' . $first_name . '</p>';
        $message .= '<p><strong>Last Name:</strong> ' . $last_name . '</p>';
        $message .= '<p><strong>Phone Number:</strong> ' . $phone . '</p>';
        $message .= '<p><strong>Email:</strong> ' . $email . '</p>';
        $message .= '<p><strong>Position:</strong> ' . $position . '</p>';
        $message .= '<p><strong>'.CA_POSTAL_CODE_LABEL . '</strong> ' . $postalCode . '</p>';
        $city = !empty($city1) ? $city1 : $city2;
        $message .= '<p><strong>City:</strong> ' . $city . '</p>';
        $message .= '</body></html>';

        // Send email
        if(strtolower($email)== CA_ALERT_TEST_EMAIL || SERVER == 'stage'){
            $sent = wp_mail(IQUANTITE_EMAIL , $subject, $message, $headers);
        }else{
        $sent = wp_mail(CHIP_TO_EMAIL_ADDRESS , $subject, $message, $headers);
        }
        if ($sent) {
            // Send response
            $result = array('status' => 'success', 'message' => 'Form data submitted successfully and email sent', 'ch' => $ch, 'httpcode' => $httpcode, 'ApiResult' => $ApiResult, 'APIdata' => json_encode($data));
        } else {
            // Send response
            $result = array('status' => 'error', 'message' => 'Failed to send email', 'ch' => $ch, 'httpcode' => $httpcode, 'ApiResult' => $ApiResult,'END_POINT' => PROSPECTAPI, 'APIdata' => json_encode($data));
        }
    }
    wp_send_json_success($result);
}

add_action('wp_ajax_subscribeFormAjaxAction', 'subscribeFormAjaxCallback');
add_action('wp_ajax_nopriv_subscribeFormAjaxAction', 'subscribeFormAjaxCallback'); 


// function webinarFormAjaxAction(){

//     $firstname = sanitize_text_field($_POST['firstname']);
//     $lastname = sanitize_text_field($_POST['lastname']);
//     $email = sanitize_email($_POST['email']);
//     $postal_code = sanitize_text_field($_POST['postal_code']);
    
//     if($firstname == ''){
//         $result = array('status' => 'error', 'message' => 'Please enter a valid First Name ');
//     }else if($lastname == ''){
//         $result = array('status' => 'error', 'message' => 'Please enter a valid Last Name');
//     }else if($email == ''){
//         $result = array('status' => 'error', 'message' => CA_MSG_VALID_EMAIL);
//     }else if($postal_code == ''){
//         $result = array('status' => 'error', 'message' => 'Please enter a valid Postal code');
//     }else{
//         // Email headers
//         $headers = array(
//             'Content-Type: text/html; charset=UTF-8',
//             'From: ' . $firstname . ' <' . $email . '>',
//             'Reply-To: ' . $email ,
//         );

//         // Email subject
//         $subject = 'Sales Support Form Submission';

//         // Email message
//         $message = '<html><body>';
//         $message .= '<p><strong>First Name:</strong> ' . $firstname . '</p>';
//         $message .= '<p><strong>Last Email:</strong> ' . $lastname . '</p>';
//         $message .= '<p><strong>Email:</strong> ' . $email . '</p>';
//         $message .= '<p><strong>Postal code:</strong> ' . $postal_code . '</p>';
//         $message .= '</body></html>';

//         /**
//          * Send data to pardot
//          */
//         $pardot_data = array(
//             'name' => $firstname, 
//             'lname' => $lastname, 
//             'email' => $email,
//             'postalcode' => $postal_code
//         );
//         webinar_pardot_handler($pardot_data);

//         /**
//          * Send email with form data
//          */
//         $sent = wp_mail(CHIP_TO_EMAIL_ADDRESS , $subject, $message, $headers);


//         if ($sent) {
//             // Send response
//             $result = array('status' => 'success', 'message' => 'Form data submitted successfully and email sent');
//         } else {
//             // Send response
//             $result = array('status' => 'error', 'message' => 'Failed to send email');
//         }
//     }
//     wp_send_json_success($result);
// }

// add_action('wp_ajax_webinarFormAjaxAction', 'webinarFormAjaxAction');
// add_action('wp_ajax_nopriv_webinarFormAjaxAction', 'webinarFormAjaxAction'); 

/**
 * BDM page search form
 */
function get_bdm_callback() {
    if (isset($_POST['postal_code'], $_POST['category'])) {
        // Retrieve postal code and category from AJAX request
        $postal_code = sanitize_text_field($_POST['postal_code']);
        $category = sanitize_text_field($_POST['category']);
        $postal_code_prefix = substr($postal_code, 0, 3);
        $args = array(
            'post_type' => 'bdms',
            'posts_per_page' => -1,
            'post_status' => 'publish',
            'orderby' => 'title', // Order by title
            'order' => 'ASC' ,
            'meta_query' => array(
                'relation' => 'OR',
                array(
                    'key' => 'postal_code',
                    'value' => $postal_code_prefix,
                    'compare' => 'LIKE',
                )
            )
        );

        // Check if $category is set before adding tax_query
        if (!empty($category)) {
            $args['tax_query'] = array(
                array(
                    'taxonomy' => 'focus-area-bdm',
                    'field' => 'slug',
                    'terms' => $category
                )
            );
        }



        // print_r($args);
        // Perform WP_Query to get BDM post types
        $bdm_query = new WP_Query($args);
        $posts = $bdm_query->posts;
        $post_count = count($posts);

        // Sorting posts manually based on desired order
        $sorted_posts = array(
            'Business Development Associate' => array(
                'Mortgage Broker' => array(),
            ),
            'Business Development Manager' => array(
                'Mortgage Broker' => array(),
                'Wealth Advisor' => array(),
                'Bank Professional' => array(),
            ),
        );

        $added_posts = array(); // Array to keep track of added posts
        $unique_main_categories = array(); // Initialize array to track unique main categories

        foreach ($posts as $post) {
            $main_categories = get_the_terms($post->ID, 'bdm-category');
            $focus_areas = get_the_terms($post->ID, 'focus-area-bdm');

            if (!empty($main_categories) && !empty($focus_areas)) {
                foreach ($main_categories as $main_category) {
                    foreach ($focus_areas as $focus_area) {
                        if (isset($sorted_posts[$main_category->name][$focus_area->name])) {
                            if (!in_array($post->ID, $added_posts)) { // Check if the post has already been added
                                $sorted_posts[$main_category->name][$focus_area->name][] = $post;
                                $added_posts[] = $post->ID; // Add post ID to the array
                            }
                        }
                    }
                }
            }
        }

        $bdms = '';
        if($sorted_posts[$main_category->name][$focus_area->name] != ''){
        foreach ($sorted_posts as $main_category_name => $focus_areas) {
            foreach ($focus_areas as $focus_area_name => $posts) {
                if (!empty($posts)) {
                    foreach ($posts as $post) {
                        setup_postdata($post);

                        $id = $post->ID;
                        $title = get_the_title($id);
                        $featured_image = get_the_post_thumbnail_url($id, 'thumbnail');
                        $territory = get_field('territory', $id);
                        $phone_number = get_field('phone_number', $id);
                        $toll_free_phone_number = get_field('toll_free_phone_number', $id);
                        $email_address = get_field('email_address', $id);
                        $linkedin_link = get_field('linkedin', $id);
                        $professional_website = get_field('professional_website', $id);
                        
                        $categories = get_the_terms($id, 'focus-area-bdm'); // Get the categories
                        $main_categories = get_the_terms($id, 'bdm-category'); // Get the main categories

                        // Initialize arrays to hold category names
                        $category_names = array();
                        $main_category_names = array();

                        // Extract category names
                        if (!empty($categories)) {
                            foreach ($categories as $category) {
                                $category_names[] = $category->name;
                            }
                        }

                        // Extract main categories names
                        if (!empty($main_categories)) {
                            foreach ($main_categories as $main_category) {
                                $main_category_names[] = $main_category->name;
                                if (!in_array($main_category->name, $unique_main_categories)) {
                                    $unique_main_categories[] = $main_category->name;
                                }
                            }
                        }

                        $bdms .= '<div class="bdm-post">';
                        $bdms .= '<div class="bdm-managers row" data-manager-id="' . base64_encode(base64_encode(base64_encode($id))) . '">';
                        $bdms .= '<div class="col-md-2">';
                        $bdms .= '<div class="featured-img">';
                        if ($featured_image) {
                            $bdms .= '<img src="' . $featured_image . '" alt="' . $title . '">';
                        } else {
                            $bdms .= '<img src="' . get_template_directory_uri() . '/assets/img/placeholder-feature-img.png" alt="' . $title . '">';
                        }
                        $bdms .= '</div>'; // .featured-img
                        $bdms .= '</div>'; // .col-md-2
                        $bdms .= '<div class="col-md-8">';
                        $titleTxt = $title;
                        if ($title) {
                            if ($professional_website['url']) {
                                $titleTxt = $title;
                            $bdms .= "<h5>
                                        <strong>
                                            <a class='underline' href='".$professional_website['url']."' >".$title."</a>
                                        </strong>
                                    </h5>";

                            }
                            else
                                $bdms .= '<h5><strong>' . $title . '</strong></h5>';
                        }
                        $bdms .= '<div class="bdm-taxonomies">';
                        if (!empty($main_category_names)) {
                            $bdms .= '<div class="main_categories">';
                            foreach ($main_category_names as $main_category_name) {
                                $bdms .= '<p>' . $main_category_name . '</p>';
                            }
                            $bdms .= '</div>'; // .main_categories
                        }
                        $bdms .= '<span class="cat-seperator">|</span>';
                        if (!empty($category_names)) {
                            $bdms .= '<div class="focus-area-categories">';
                            foreach ($category_names as $category_name) {
                                $bdms .= '<p>' . $category_name . '</p>';
                            }
                            $bdms .= '</div>'; // .focus-area-categories
                        }
                        $bdms .= '</div>'; // .bdm-taxonomies
                        if ($territory) {
                            $bdms .= '<p class="territory">' . $territory . '</p>';
                        }
                        $bdms .= '<div class="conatct-details">';
                        $bdms .= '<div>';
                            if ($phone_number) {
                                // Format phone number
                                $formatted_number = preg_replace('/[^0-9]/', '', $phone_number);
                                $area_code = substr($formatted_number, 0, 3);
                                $rest_of_number = substr($formatted_number, 3);
                                $part1 = substr($rest_of_number, 0, 3);
                                $part2 = substr($rest_of_number, 3);
                                $formatted_number = $area_code . '-' . $part1 . '-' . $part2;

                                $bdms .= '<div class="bdm-contact-details"><span><img src="'.home_url().'/wp-content/uploads/phone.svg"></span> <a href="tel:' . $formatted_number . '" class="phone-number">' . $formatted_number . ' </a></div>';


                            }

                            if($toll_free_phone_number){
                                $bdms .= '<div class="bdm-contact-details"><span><img src="'.home_url().'/wp-content/uploads/tollfree.svg" class="bdm-tollfree-icon"> </span><a href="tel:' . $toll_free_phone_number . '" class="toll-free-number">' . $toll_free_phone_number . '</a></div>';
                            }
                        $bdms .= '</div>';
                        $bdms .= '<div>';
                        if ($email_address) {
                            $bdms .= '<div class="bdm-contact-details"><span><img src="'.home_url().'/wp-content/uploads/email.svg" class="bdm-email-icon"></span><a href="mailto:' . $email_address . '" class="email">' . $email_address . ' </a></div>';
                        }if ($linkedin_link) {
                            $bdms .= '<div class="bdm-contact-details"><span><img src="'.home_url().'/wp-content/uploads/linkedin.svg" class="bdm-linkedin-icon"></span><a href="' . $linkedin_link . '" class="linked-in" target="_blank">LinkedIn</a></div>';
                        }
                        


                        if ($professional_website['url']) {


                            $professional_websiteTxt = trim($professional_website['link_text_optional']) ? $professional_website['link_text_optional'] : 'BDM Profile';

                            $newTab =  $professional_website['new_tab'] ? ' target="_blank" ' : '';

                            $bdms .= '<div class="bdm-contact-details"><span><img src="'.home_url().'/wp-content/uploads/profile.svg" class="bdm-profile-icon"></span><a href="' . $professional_website['url'] . '" class="linked-in" '.$newTab.'>'.$professional_websiteTxt.'</a></div>';
                        }
                        $bdms .= '</div>';
                        $bdms .= '</div>';
                         // .contact-details
                        $bdms .= '</div>'; // .col-md-8
                        $bdms .= '<div class="col-md-2 book-call-btn">';
                        $bdms .= '<button class="primary book-call-btn" data-bs-toggle="modal" data-bs-target="#bdm-modal" data-manager-id="' . base64_encode(base64_encode(base64_encode($id))) . '" data-manager-title="' . $title . '">Book a call</button>';
                        $bdms .= '</div>'; // .book-call-btn
                        $bdms .= '</div>'; // .bdm-managers
                        $bdms .= '</div>'; // .bdm-post


                        wp_reset_postdata();
                    }
                }
            }
        }

        // Create combined categories for title
        $combined_categories = array();
        foreach ($unique_main_categories as $category) {
            $words = explode(' ', $category); // Split category name into words
            if (!empty($combined_categories)) {
                $last_combined = end($combined_categories);
                $last_words = explode(' ', $last_combined);
                $common_words = array_intersect($words, $last_words);
                if (!empty($common_words)) {
                    $combined_categories[count($combined_categories) - 1] .= '/' . implode(' ', array_diff($words, $common_words));
                } else {
                    $combined_categories[] = $category;
                }
            } else {
                $combined_categories[] = $category;
            }
        }

        $bdmsTitle = '<div class="managers-count"><h5>We found <strong>' . $post_count . ' ' . implode(' / ', $combined_categories) . '</strong>';
        if (!empty($postal_code)) {
            $bdmsTitle .= ' in <strong>' . $postal_code . '</strong>';
        }
        $bdmsTitle .= '</h5></div>';

        echo $bdmsTitle;
        echo $bdms;

        // Return HTML for popup response
        $modalHtml = '<div class="modal fade bdm_modal" id="bdm-modal" tabindex="-1" aria-labelledby="bdm-modalLabel" aria-hidden="true">
                        <div class="modal-dialog">
                            <div class="modal-content">
                                <div class="modal-header">
                                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                </div>
                                <div class="modal-body">
                                    ' . do_shortcode('[bdm-form]') . '
                                </div>
                            </div>
                        </div>
                    </div>';

        // Inject the modal HTML at the end of the response
        echo $modalHtml;
    }else{
            $bdmsTitle = '<div class="managers-count"><h5>We found <strong>' . $post_count . ' Business Development Managers</strong>';
            if (!empty($postal_code)) {
                $bdmsTitle .= ' in <strong>' . $postal_code . '</strong>';
            }
            $bdmsTitle .= '</h5></div>';
    
            echo $bdmsTitle;
    }

    } else {
        // Return error message if postal code or category is not set
        echo 'Postal code or category is missing in the request.';
    }
    wp_die();
}

// Add action for logged-in and non-logged-in users
add_action('wp_ajax_get_bdm', 'get_bdm_callback');
add_action('wp_ajax_nopriv_get_bdm', 'get_bdm_callback');

/**
 * Ajax action for BDM form
 */
function bdmFormAjaxAction()
{
    $first_name = $_POST['first_name'];
    $last_name = $_POST['last_name'];
    $phone = sanitize_text_field($_POST['phone']);
    $email = sanitize_email($_POST['email']);
    // $manager_email = sanitize_email($_POST['manager-email']);
    $mid   = sanitize_text_field($_POST['mid']);
    $token = sanitize_text_field($_POST['mid_token']);

    $secret = CUSTOMERKEY;
    $check  = hash_hmac('sha256', $mid, $secret);

    if (!hash_equals($check, $token)) {
        wp_die('Invalid or tampered MID');
    }

    $manager_id = sanitize_text_field(base64_decode(base64_decode(base64_decode(sanitize_text_field($_POST['mid'])))));
    
    $profession = sanitize_text_field($_POST['industry']);
    $preferred = sanitize_text_field($_POST['preferred']);
    $postalcode = sanitize_text_field($_POST['zip']);
    $city = sanitize_text_field($_POST['city']);
    $pattern = "/^[a-zA-Z]+(?:\s[a-zA-Z]+){0,2}$/";
    $phonePattern = "/^\d{10}$/";

    $namePattern = "/<[\w\/!][^<>]*?>/g";
   

    if ($manager_id != '' && is_numeric($manager_id)) {
        $manager_email = get_field('email_address', $manager_id);
    }
    if (!preg_match('/^[a-zA-Z]+(?:\s[a-zA-Z]+){0,3}\s?$/', $first_name)) {
        $result = array('status' => 'error', 'message' => CA_MSG_VALID_FIRST_NAME);
    }elseif ($first_name == '') {
        $result = array('status' => 'error', 'message' => CA_MSG_VALID_FIRST_NAME);
    }elseif(strlen($first_name) < 2){
        $result = array('status' => 'error', 'message' => CA_MSG_VALID_FIRST_NAME);
    }elseif (!preg_match('/^[a-zA-Z\s.-]+$/', $first_name)) {
        $result = array('status' => 'error', 'message' => CA_MSG_VALID_FIRST_NAME);
    }elseif (preg_match('/<[^>]*>/', $first_name)) {
        $result = array('status' => 'error', 'message' => CA_MSG_VALID_FIRST_NAME);
    }elseif (!preg_match('/^[a-zA-Z]+(?:\s[a-zA-Z]+){0,3}\s?$/', $last_name)) {
        $result = array('status' => 'error', 'message' => CA_MSG_VALID_LAST_NAME);
    }elseif ($last_name == '') {
        $result = array('status' => 'error', 'message' => CA_MSG_VALID_LAST_NAME);
    }elseif(strlen($last_name) < 2){
        $result = array('status' => 'error', 'message' => CA_MSG_VALID_LAST_NAME);
    }elseif (!preg_match('/^[a-zA-Z\s.-]+$/', $last_name)) {
        $result = array('status' => 'error', 'message' => CA_MSG_VALID_LAST_NAME);
    }elseif (preg_match('/<[^>]*>/', $last_name)) {
        $result = array('status' => 'error', 'message' => CA_MSG_VALID_LAST_NAME);
    }elseif ($phone == '') {
        $result = array('status' => 'error', 'message' => CA_MSG_VALID_PHONE);
    }elseif(!preg_match($phonePattern, $phone)){
        $result = array('status' => 'error', 'message' => CA_MSG_VALID_PHONE);
    } elseif ($email == '') {
        $error = CA_MSG_VALID_EMAIL;
    } elseif ($profession == '') {
        $error = CA_MSG_SELECT_ONE;
    } elseif ($postalcode == '') {
        $result = array('status' => 'error', 'message' => CA_MSG_ENTER_POSTAL_CODE);
    }elseif ($manager_email == '') {
        $result = array('status' => 'error', 'message' => 'Invalid manager ID');
    }elseif ($manager_id == '') {
        $result = array('status' => 'error', 'message' => 'Invalid manager ID');
    } 
    // else if ($preferred == '') {
    //     $result = array('status' => 'error', 'message' => 'Please select the Preferred time');
    // } 
    else {
        if ($error !== null) {
            wp_send_json_success(array('status' => 'error', 'message' => $error));
            return;
        }
        // Email headers
        $headers = array(
            'Content-Type: text/html; charset=UTF-8',
            'From: Chip admin <chip.admin@iquanti.com>',
            'Reply-To: ' . $email
        );
        //$headers[] = 'CC: ' . CHIP_TO_EMAIL_ADDRESS_CC;
        // Email subject
        $subject = 'BDM Form Submission';
        // Email message
        $message = '<html><body>';
        $message .= '<p><strong>First Name:</strong> ' . $first_name . '</p>';
        $message .= '<p><strong>Last Name:</strong> ' . $last_name . '</p>';
        $message .= '<p><strong>Email:</strong> ' . $email . '</p>';
        $message .= '<p><strong>Phone Number:</strong> ' . $phone . '</p>';
        $message .= '<p><strong>Profession:</strong> ' . $profession . '</p>';
        $message .= '<p><strong>Postal code:</strong> ' . $postalcode . '</p>';
        $message .= '<p><strong>City:</strong> ' . $city . '</p>';
        $message .= '</body></html>';
         
        if($profession == 'Mortgage Broker')
            $profession = 'Broker';
        else if($profession == 'Wealth Advisor')
            $profession = 'Wealth Partner';
        else if($profession == 'Bank Professional')
            $profession = 'Bank';

        $data = array(
            'id' => '00DAu00000BL4Os',
            'Source' => 'Book a call form',
            'type' => 'Partner',
            'campaign' => $subject ,
            'Partner' => array(
                'IsNew' => false,
                'FirstName' => $first_name,
                'LastName' => $last_name,
                'JobTitle' => $profession,
                'OrganizationName' => '',
                'Type' => $profession,
                'PostalCode' => $postalcode,
                'street' => '',
                'City' => $city,
                'Province' => 'ON',
                'Phone' => $phone,
                'Email' => $email,
            ),
        );

       $ApiResult = webToLeadForm($data);

        if(strtolower($email)== CA_ALERT_TEST_EMAIL || SERVER == 'stage'){
            $sent = wp_mail(IQUANTITE_EMAIL , $subject, $message, $headers);  
        }
        else{
            $sent = wp_mail($manager_email , $subject, $message, $headers);
        }

        if ($sent) {
            $result = array('status' => 'success', 'message' => 'Form data submitted successfully and email sent', 'ApiResult' => $ApiResult,'END_POINT' => PROSPECTAPI, 'APIdata' => json_encode($data));
        } else {
            $result = array('status' => 'error', 'message' => 'Failed to send email', 'ApiResult' => $ApiResult,'END_POINT' => PROSPECTAPI, 'APIdata' => json_encode($data));
        }
    }
    wp_send_json_success($result);
}
add_action('wp_ajax_bdmFormAjaxAction', 'bdmFormAjaxAction');
add_action('wp_ajax_nopriv_bdmFormAjaxAction', 'bdmFormAjaxAction');

/**
 * Ajax action for Webinar form
 */

 function webinarFormAjaxCallback(){

    $first_name = sanitize_text_field($_POST['first_name']);
    $last_name = sanitize_text_field($_POST['last_name']);
    $email = sanitize_email($_POST['email']);
    $profession = sanitize_text_field($_POST['industry']);
    $postalCode = sanitize_text_field($_POST['zip']);
    $webinarURL = $_POST['webinarURL'];   
    $webinar_name = sanitize_text_field($_POST['webinar_name']); 
    $city = sanitize_text_field($_POST['city']);

    $phone = sanitize_text_field($_POST['phone_number']);
    $phonePattern = "/^\d{10}$/";

    
    if($first_name == ''){
        $result = array('status' => 'error', 'message' => CA_MSG_VALID_FIRST_NAME);
    }elseif($last_name == ''){
        $result = array('status' => 'error', 'message' => CA_MSG_VALID_LAST_NAME);
    }elseif($email == ''){
        $result = array('status' => 'error', 'message' => CA_MSG_VALID_EMAIL);
    }else if($profession == ''){
        $result = array('status' => 'error', 'message' => CA_MSG_SELECT_ONE);
    }else if($postalCode == ''){
        $result = array('status' => 'error', 'message' => CA_MSG_ENTER_POSTAL_CODE);
    }elseif ($phone == '') {
        $result = array('status' => 'error', 'message' => CA_MSG_VALID_PHONE);
    }elseif(!preg_match($phonePattern, $phone)){
        $result = array('status' => 'error', 'message' => CA_MSG_VALID_PHONE);
    }elseif($webinarURL == ''){
        $result = array('status' => 'error', 'message' => 'Invalid webinar URL');
    }elseif($city == ''){
        $result = array('status' => 'error', 'message' => CA_MSG_VALID_CITY);
    }else{
        $from = 'From: Chip admin <chip.admin@iquanti.com>'."\r\n"; 
        $headers  = 'MIME-Version: 1.0' . "\r\n";
        $headers .= "From: $from ". "\r\n";
        $headers .= 'Content-type: text/html; charset=iso-8859-1' . "\r\n"; 
        
        // $headers[] = 'CC: ' . CHIP_TO_EMAIL_ADDRESS_CC;
        // Email subject
        $subject = 'Your On-Demand Webinar Access Link';

        // Extract video ID and convert to watch URL
        if (preg_match('/\/embed\/([a-zA-Z0-9_-]+)/', $webinarURL, $matches)) {
            $videoId = $matches[1];
            $webinarURL = "https://www.youtube.com/watch?v=" . $videoId;
        }
        
        $message = '
        <html>
            <body style="font-family: Arial, sans-serif; background-color: #f4f4f4; margin: 0; padding: 0;">
                <!-- Header Section -->
                <table role="presentation" style="width: 100%; background-color: #00414d; color: #ffffff; padding: 20px 0; text-align: center;">
                    <tr>
                        <td>
                            <h1 style="margin: 0; font-size: 28px;"><img style="height: 50px;" src="https://www.hebadvisor.ca/wp-content/uploads/HEB_Main_logo_white_logo.svg"></h1>
                        </td>
                    </tr>
                </table>

                <!-- Main Content Section -->
                <table role="presentation" style="width: 100%; max-width: 600px; margin: 20px auto; background-color: #ffffff; padding: 20px; border-radius: 8px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);">
                    <tr>
                        <td>
                            <p style="font-size: 16px; color: #333333;">Hello '.$first_name.' '.$last_name.',</p>';

                $message.= '<p style="font-size: 16px; color: #333333;">';
                $message.= "
                Thank you for your interest in HomeEquity Bank's webinar!  </br></br> Here's your access to view the session: ".$webinar_name." </p>";
                            
                $message.= '<p>👉 <a href="'.$webinarURL.'"> Watch the Webinar Now </a></p>';

                $message.= "<p>We're ";
                $message.=' excited to help you explore opportunities with the CHIP Reverse Mortgage. If you have any questions or would like to speak with a Business Development Manager (BDM) or Business Development Associate (BDA), visit our BDM Finder here: <a href="https://www.hebadvisor.ca/bdm">https://www.hebadvisor.ca/bdm </a>
                        </p>
                
                            <p>Looking forward to growing our partnership together.</p>
                            <p>Best regards,</p>
                            <p>HomeEquity Bank </p>
                            </p>
                        </td>
                    </tr>
                </table>
                <!-- Footer Section -->
                <table role="presentation" style="width: 100%; background-color: #00414d; color: #ffffff; padding: 10px 0; text-align: center;">
                    <tr style="width: 100%; background-color: #00414d; color: #ffffff; padding: 10px 0; text-align: center;">
                        <td>
                        <p style="font-size: 14px; margin: 0;"> hebadvisor.ca </p>
                        
                        </td>
                    </tr>
                </table>
            </body>
        </html>';        

        // Send email
        // if (SERVER == 'stage') {
        //     $sent = wp_mail(CHIP_TO_EMAIL_ADDRESS , $subject, $message, $headers);
        // }else{
        //     $sent = wp_mail($email , $subject, $message, $headers);
        // }



        if($profession == 'Mortgage Broker')
            $profession = 'Broker';
        else if($profession == 'Wealth Advisor')
            $profession = 'Wealth Partner';
        else if($profession == 'Bank Professional')
            $profession = 'Bank';

        // Triggered salesforce web to lead form data capture
            $data = array(
                'id' => '00Dau000000z5PN',
                'Source' => 'View Webinar Form',
                'type' => 'Partner',
                'campaign' => $subject,
                'Partner' => array(
                    'IsNew' => false,
                    'FirstName' => $first_name,
                    'LastName' => $last_name,
                    'JobTitle' => $profession,
                    'OrganizationName' => '',
                    'Type' => $profession,
                    'PostalCode' => $postalCode,
                    'street' => '',
                    'City' => $city,
                    'Province' => 'ON',
                    'Phone' => $phone,
                    'Email' => $email,
                ),
            );

           $ApiResult = webToLeadForm($data);

        if(strtolower($email)== CA_ALERT_TEST_EMAIL){
            $sent = wp_mail('dev.admin@iquanti.com' , $subject, $message, $headers);  
        }else{
            $sent = wp_mail($email , $subject, $message, $headers);
        }

        
        if ($sent) {
            // Send response
            $result = array('status' => 'success', 'message' => 'Form data submitted successfully and email sent', 'ApiResult' => $ApiResult,'END_POINT' => PROSPECTAPI, 'APIdata' => json_encode($data));
        } else {
            // Send response
            $result = array('status' => 'error', 'message' => 'Failed to send email', 'ApiResult' => $ApiResult ,'END_POINT' => PROSPECTAPI, 'APIdata' => json_encode($data));
        }
    }

    wp_send_json_success($result);
 }
 add_action('wp_ajax_webinarFormAjaxAction', 'webinarFormAjaxCallback');
 add_action('wp_ajax_nopriv_webinarFormAjaxAction', 'webinarFormAjaxCallback');


/**
 * Resource / Document page search filter
 */
function getResourceCallback()
{
    $search = sanitize_text_field($_POST['search']);
        
    $args = array(
        'post_type' => 'resource',
        'posts_per_page' => -1,
        'orderby' => 'title',   
        'order' => 'ASC'
    );

    if(isset($_POST['search']) && $_POST['search'] != '')
        $args['s'] = $search;

    if($_POST['cat_cus'] != '' && $_POST['cat_res'] != '' && !in_array('all', $_POST['cat_res']) && in_array('all', $_POST['cat_cus']) ){
        $args['tax_query']['relation'] = 'AND';
    }

    if((isset($_POST['cat_res']) && $_POST['cat_res'] != '')  && !in_array('all', $_POST['cat_res'])){

        $args['tax_query'][]    = array(
                                    'taxonomy' => 'resource',
                                    'field'    => 'term_id',
                                    'terms'    => $_POST['cat_res'],
                                    'operator' => 'IN',
                                );

    }

    if((isset($_POST['cat_cus']) && $_POST['cat_cus'] != '') && !in_array('all', $_POST['cat_cus'])){

        $args['tax_query'][]    = array(
                                    'taxonomy' => 'customers',
                                    'field'    => 'term_id',
                                    'terms'    => $_POST['cat_cus'],
                                    'operator' => 'IN'
                                );

    }

    if(!empty($args)){
        
        /**
         * Perform WP_Query to get Resource post types
         */
        $ResourceQuery = new WP_Query($args);
        $ResourceCount = $ResourceQuery->post_count;
        $item = []; $items = []; 
        foreach($ResourceQuery->posts as $ResourceIndex => $Resource){
            $item = []; 

            $terms = wp_get_post_terms($Resource->ID, 'resource');
            $customers = wp_get_post_terms($Resource->ID, 'customers');
            $document = get_post_meta($Resource->ID,'document',true);
            $attachment = wp_get_attachment_url( $document);
            
            $customerItems = [];
            foreach($customers as $customerIndex => $customer){
                $customerItems[] = $customer->name;
            }
            $termsItems = [];
            foreach($terms as $termsIndex => $term){
                $termsItems[] = $term->name;
            }
            
            $item['post_id'] = $Resource->ID;
            $item['post_title'] = $Resource->post_title;
            $item['document'] = $attachment;
            $cat =  implode(', ',$customerItems);

            $item['catHtml'] = '';
            if($termsItems[0] != '' && count($customerItems) > 0)
                $item['catHtml'] = '<small>'.$termsItems[0].' | '.$cat.' </small>';
                
            $items[] = $item;
        }
        $result = array('status' => 'successfully', 'message' => 'Getting result', 'count'=> $ResourceCount , 'posts'=> $items , 'args' => $args, 'post' => $_POST);
    }
    else {
        $result = array('status' => 'error', 'message' => 'Please filter any', 'count'=> 0, 'args' => $args);
    }
    wp_send_json_success($result );
}

// Add action for logged-in and non-logged-in users
add_action('wp_ajax_resources', 'getResourceCallback');
add_action('wp_ajax_nopriv_resources', 'getResourceCallback');

// Add action for logged-in and non-logged-in users
add_action('wp_ajax_getCityByPostalcode', 'getCityByPostalcodeCallback');
add_action('wp_ajax_nopriv_getCityByPostalcode', 'getCityByPostalcodeCallback');
function getCityByPostalcodeCallback(){
    // get-city-by-postalcode.js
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

    wp_send_json_success($json);
}


// Add action for logged-in and non-logged-in users
add_action('wp_ajax_getCityByPostalcodeAjax', 'getCityByPostalcodeAjaxCallback');
add_action('wp_ajax_nopriv_getCityByPostalcodeAjax', 'getCityByPostalcodeAjaxCallback');
function getCityByPostalcodeAjaxCallback(){
    // get-city-by-postalcode.js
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

    if(count($json['CityArray']) == 0)
        wp_send_json_success(true);
    else
        wp_send_json_success(false);

}

add_action( 'wp_ajax_nopriv_referClientPageForm', 'referClientPageForm' );
add_action( 'wp_ajax_referClientPageForm', 'referClientPageForm' );

function referClientPageForm(){
    //token for auth
    $jwtToken = "";
    //bearer auth string
    $authorization = "";
    $UserFrom = isset($_REQUEST["Member_Status"]) ? $_REQUEST["Member_Status"] : '' ;
    $Language = isset($_REQUEST["language"]) ? $_REQUEST["language"] : '' ;
    $Salutation = isset($_REQUEST["salutation"]) ? $_REQUEST["salutation"] : '' ;
    $FirstName = isset($_REQUEST["first_name"]) ? $_REQUEST["first_name"] : '' ;
    $LastName = isset($_REQUEST["last_name"]) ? $_REQUEST["last_name"] : ' ' ;

    $DateOfBirth = isset($_REQUEST["00N70000003WQGv"]) ? $_REQUEST["00N70000003WQGv"] : '';
    $Phone = isset($_REQUEST["phone"]) ? $_REQUEST["phone"] : '';
    $Email = isset($_REQUEST["email"]) ? $_REQUEST["email"] : '';
    $MaritalStatus = isset($_REQUEST["00N70000003WQH0"]) ? $_REQUEST["00N70000003WQH0"] : '';
    $Street = isset($_REQUEST["street"]) ? $_REQUEST["street"] : '';
    $City = isset($_REQUEST["city"]) ? $_REQUEST["city"] : '';
    $Province = isset($_REQUEST["state_code"]) ? $_REQUEST["state_code"] : '';
    $PostalCode = isset($_REQUEST["zip"]) ? $_REQUEST["zip"] : '';
    $PropertyValue = isset($_REQUEST["00N700000043d2r"]) ? $_REQUEST["00N700000043d2r"] : '';
    $PropertyType = isset($_REQUEST["00N700000043d2m"]) ? $_REQUEST["00N700000043d2m"] : '';
    $SecuredDebt = isset($_REQUEST["00N700000043d3G"]) ? $_REQUEST["00N700000043d3G"] : '';
    $Salutation2 = isset($_REQUEST["salutation_2"]) ? $_REQUEST["salutation_2"] : '';
    $FirstName2 = isset($_REQUEST["first_name_2"]) ? $_REQUEST["first_name_2"] : '';
    $LastName2 = isset($_REQUEST["last_name_2"]) ? $_REQUEST["last_name_2"] : '';

    $Gender = '';
    $Gender2 = '';
    if(isset($_REQUEST['00N70000003WQHA']) && $_REQUEST['00N70000003WQHA'] != ''){
        $Gender = $_REQUEST['00N70000003WQHA'] == 'M' ? 'Male' : 'Female';
    }
    if(isset($_REQUEST['00N70000003WQHA_2']) && $_REQUEST['00N70000003WQHA_2'] != ''){
        $Gender2 = $_REQUEST['00N70000003WQHA_2'] == 'M' ? 'Male' : 'Female';
    }    
    $DateOfBirth2 = isset($_REQUEST["00N70000003WQGv_2"]) ? $_REQUEST["00N70000003WQGv_2"] : '';
    $Phone2 = isset($_REQUEST["phone_2"]) ? $_REQUEST["phone_2"] : '';
    $Email2 = isset($_REQUEST["email_2"]) ? $_REQUEST["email_2"] : '';
    $MaritalStatus2 = isset($_REQUEST["00N70000003WQH0_2"]) ? $_REQUEST["00N70000003WQH0_2"] : '';
    $AOMBRPSalutation = isset($_REQUEST["00N700000043eb9"]) ? $_REQUEST["00N700000043eb9"] : '';
    $AOMBNewPartner = isset($_REQUEST["new_partner"]) ? $_REQUEST["new_partner"] : '';
    $AOMBFirstName = isset($_REQUEST["00N700000043aCt"]) ? $_REQUEST["00N700000043aCt"] : '';
    $AOMBLastName = isset($_REQUEST["00N700000043ePm"]) ? $_REQUEST["00N700000043ePm"] : '';
    $AOMBJobTitle = isset($_REQUEST["00N700000043ePr"]) ? $_REQUEST["00N700000043ePr"] : '';
    $AOMBCompanyName = isset($_REQUEST["00N700000043ePw"]) ? $_REQUEST["00N700000043ePw"] : '';
    $AOMBCity = isset($_REQUEST["00N700000043eQ1"]) ? $_REQUEST["00N700000043eQ1"] : '';
    $AOMBProvince = isset($_REQUEST["00N700000043eQQ"]) ? $_REQUEST["00N700000043eQQ"] : '';
    $AOMBPostalCode = isset($_REQUEST["00N700000043eQ6"]) ? $_REQUEST["00N700000043eQ6"] : '';
    $AOMBPhone = isset($_REQUEST["00N700000043eQB"]) ? $_REQUEST["00N700000043eQB"] : '';
    $AOMBEmail = isset($_REQUEST["00N700000043aCy"]) ? $_REQUEST["00N700000043aCy"] : '';
    $ReferralSource = isset($_REQUEST["ReferralChannel"]) ? $_REQUEST["ReferralChannel"] : '';


    /* HTML Email Subject*/
    $subject ="Refer a client Estimate Request";
    /* HTML Email body*/
    $bodyMessage = 'Contact Method: '.$UserFrom.'<br/>';
    $bodyMessage .='Source: Internet'; 
    $bodyMessage .= '<br/>';
    $bodyMessage .= '<br/>';
    $bodyMessage .= "CLIENT'S CONTACT INFORMATION";
    $bodyMessage .= '<br/>';
    $bodyMessage .= '<br/>';
    $bodyMessage .= 'Borrower 1 Details<br/>';
    // $bodyMessage .= 'Salutation: '.utf8_encode(htmlentities($Salutation, ENT_QUOTES, 'UTF-8')).'<br/>';
    $bodyMessage .= 'First Name:'.$FirstName.'<br/>';
    $bodyMessage .= 'Last Name: '.$LastName.'<br/>';
    $bodyMessage .= 'Gender: '.$Gender.'<br/>';
    $bodyMessage .= 'Date Of Birth: '.$DateOfBirth.'<br/>';
    $bodyMessage .= 'Telephone: '.$Phone.'<br/>';
    $bodyMessage .= 'Email: '.utf8_encode(htmlentities($Email, ENT_QUOTES, 'UTF-8')).'<br/>';        
    $bodyMessage .= 'Marital Status: '.$MaritalStatus.'<br/>';
    $bodyMessage .= 'Street: '.$Street.'<br/>';
    $bodyMessage .= 'City: '.$City.'<br/>';
    $bodyMessage .= 'Province: '.$Province.'<br/>';
    $bodyMessage .= 'Postal Code: '.$PostalCode.'<br/>';
    $bodyMessage .= 'Property Value: $'.utf8_encode(htmlentities($PropertyValue, ENT_QUOTES, 'UTF-8')).'<br/>';
    $bodyMessage .= 'Secured Debt: $'.$SecuredDebt.'<br/>';
    $bodyMessage .= 'Property Type: '.utf8_encode(htmlentities($PropertyType, ENT_QUOTES, 'UTF-8')).'<br/>';
    $bodyMessage .= '<br/>';
    $bodyMessage .= 'Borrower 2 Details<br/>';
    // $bodyMessage .= 'Salutation: '.utf8_encode(htmlentities($Salutation2, ENT_QUOTES, 'UTF-8')).'<br/>';
    $bodyMessage .= 'First Name:'.$FirstName2.'<br/>';
    $bodyMessage .= 'Last Name: '.$LastName2.'<br/>';
    $bodyMessage .= 'Gender: '.$Gender2.'<br/>';
    $bodyMessage .= 'Date Of Birth: '.$DateOfBirth2.'<br/>';
    $bodyMessage .= 'Telephone: '.$Phone2.'<br/>';
    $bodyMessage .= 'Email: '.utf8_encode(htmlentities($Email2, ENT_QUOTES, 'UTF-8')).'<br/>';        
    $bodyMessage .= 'Marital Status: '.$MaritalStatus2.'<br/>';
    $bodyMessage .= '<br/>';
    $bodyMessage .= "ADVISOR OR MORTGAGE BROKER'S CONTACT INFORMATION";
    $bodyMessage .= '<br/>';
    // $bodyMessage .= 'Referral Partner Salutation: '.utf8_encode(htmlentities($AOMBRPSalutation, ENT_QUOTES, 'UTF-8')).'<br/>';
    $bodyMessage .= 'New Partner: '.$AOMBNewPartner.'<br/>';
    $bodyMessage .= 'First Name: '.$AOMBFirstName.'<br/>';
    $bodyMessage .= 'Last Name: '.$AOMBLastName.'<br/>';
    $bodyMessage .= 'Job Title: '.$AOMBJobTitle.'<br/>';
    $bodyMessage .= 'Company Name: '.$AOMBCompanyName.'<br/>';
    $bodyMessage .= 'City: '.$AOMBCity.'<br/>';
    $bodyMessage .= 'Province: '.$AOMBProvince.'<br/>';
    $bodyMessage .= 'PostalCode: '.$AOMBPostalCode.'<br/>';
    $bodyMessage .= 'Phone: '.$AOMBPhone.'<br/>';
    $bodyMessage .= 'Email: '.utf8_encode(htmlentities($AOMBEmail, ENT_QUOTES, 'UTF-8')).'<br/>';
    $bodyMessage .= 'Referral Source: '.utf8_encode(htmlentities($ReferralSource, ENT_QUOTES, 'UTF-8')).'<br/><br/>';
    $bodyMessage .= 'Language: '.$Language.'<br/>';
    $bodyMessage .= 'API Result: Success';
    $from = 'From: Chip admin <chip.admin@iquanti.com>'."\r\n"; 
    /* Email Headers*/      
    $headers  = 'MIME-Version: 1.0' . "\r\n";
    // $headers .= 'From: Chip admin <chip.admin@iquanti.com>'."\r\n";
    $headers .= "From: $from ". "\r\n";
    $headers .= 'Content-type: text/html; charset=iso-8859-1' . "\r\n";        
    if(strtolower($Email)==CA_ALERT_TEST_EMAIL  || SERVER == 'stage'){
        $sent = wp_mail(IQUANTITE_EMAIL, $subject, $bodyMessage, $headers);   
    }
    else{
       wp_mail( CHIP_TO_EMAIL_ADDRESS_REFER_A_CLIENT, $subject, $bodyMessage, $headers);    
    }
    

    $clients    =   array();
    array_push($clients, array(
            "FirstName"=> $FirstName,
            "LastName"=> $LastName,
            "Gender"=> $Gender,
            "DateOfBirth"=> date("Y-m-d",strtotime($DateOfBirth)),
            "Phone"=> $Phone,
            "Email"=> $Email,
            "MaritalStatus"=> $MaritalStatus
    ));
    if(!empty($FirstName2)){
        $client2=array(
                "FirstName"=> $FirstName2,
                "LastName"=> $LastName2 ,
                "Gender"=> $Gender2,
                "DateOfBirth"=> date("Y-m-d",strtotime($DateOfBirth2)),
                "Phone"=> $Phone2,
                "Email"=> $Email2,
                "MaritalStatus"=> $MaritalStatus2
        );
        array_push($clients,$client2);
        }
        $apiArray=array(
            "Source" =>"Chipadvisor Lead",
            "SecureDebt"=>(int)str_replace(',', '', $SecuredDebt),
            "Property"=>array(
                        "Street"=>$Street,
                        "City"=>$City,
                        "Province"=>$Province,
                        "PostalCode"=>str_replace(' ', '', $PostalCode),
                        "PropertyValue"=>(int)str_replace(',', '', $PropertyValue),
                        "PropertyType"=>$PropertyType

                        ),
            "Partner"=>array(
                    "IsNew"=> $AOMBNewPartner=='yes'? true : false,
                    "FirstName"=> $AOMBFirstName,
                    "LastName"=>$AOMBLastName,
                    "JobTitle"=> $AOMBJobTitle,
                    "OrganizationName"=> $AOMBCompanyName,
                    "ReferralChannel"=> $ReferralSource,
                    "PostalCode"=> str_replace(' ', '', $AOMBPostalCode),
                    "City"=> $AOMBCity,
                    "Province"=>$AOMBProvince,
                    "Phone"=> $AOMBPhone,
                    "Email"=> $AOMBEmail

            ),
            "Clients"=>$clients
        );


        if($_REQUEST["IsSiteAlert"] ==  'false'){
            $jwtToken = getAuthenticationToken(AUTHAPI, USERNAME, CUSTOMERKEY);
            $authorization = "Authorization: Bearer " . $jwtToken;
            $responseData =  sendDatatoselforce($apiArray, $authorization,RATESAPI);
        }
}

/*sub function for referClientPageForm send data to API */
function sendDatatoselforce($formdata,$auth,$ratesApi){
    $api_url = $ratesApi;
       $ch = curl_init($api_url);
       
       $sub_wrapper_string = json_encode($formdata);
       /* variables passing to api */
       echo $sub_wrapper_string;
      // exit();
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
         $api_response=json_decode($response);
       echo $api_response->isSuccessful;
       } else {
            return -1;
       }
}
/* sub function for referClientPageForm  Get authentication token*/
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

// generate_pdf_popupFormAjaxAction
add_action( 'wp_ajax_nopriv_generate_pdf_popupFormAjaxAction', 'generate_pdf_popupFormAjaxAction' );
add_action( 'wp_ajax_generate_pdf_popupFormAjaxAction', 'generate_pdf_popupFormAjaxAction');

function generate_pdf_popupFormAjaxAction(){
    $first_name = sanitize_text_field($_POST['first_name']);
    $last_name = sanitize_text_field($_POST['last_name']);
    $phone = sanitize_text_field($_POST['phone']);
    $email = sanitize_email($_POST['email']);
    $type = sanitize_text_field($_POST['industry']);
    $postal_code = sanitize_text_field($_POST['fpostal_code']);
    $city = sanitize_text_field($_POST['city']);

    if($first_name == ''){
        $result = array('status' => 'error', 'message' => CA_MSG_VALID_NAME);
    }elseif($last_name == ''){
        $result = array('status' => 'error', 'message' => CA_MSG_VALID_NAME);
    }elseif($phone == ''){
        $result = array('status' => 'error', 'message' => CA_MSG_VALID_PHONE);
    }elseif($email == ''){
        $result = array('status' => 'error', 'message' => CA_MSG_VALID_EMAIL);
    }elseif($type == ''){
        $result = array('status' => 'error', 'message' => CA_MSG_SELECT_ONE);
    }elseif($postal_code == ''){
        $result = array('status' => 'error', 'message' => CA_MSG_ENTER_POSTAL_CODE);
    }elseif($city == ''){
        $result = array('status' => 'error', 'message' => CA_MSG_VALID_CITY);
    }

    if($type == 'Mortgage Broker')
        $type = 'Broker';
    else if($type == 'Wealth Advisor')
        $type = 'Wealth Partner';
    else if($type == 'Bank Professional')
        $type = 'Bank';

    $data = array(
        'id' => '00DAu00000BL4Os',
        'Source' => 'FI Calculator',
        'type' => 'Partner',
        'campaign' => 'FI Calculator' ,
        'Partner' => array(
            'IsNew' => false,
            'FirstName' => $first_name,
            'LastName' => $last_name,
            'JobTitle' => $type,
            'OrganizationName' => "",
            'Type' => $type,
            'PostalCode' => $postal_code,
            'street' => '',
            'City' => $city,
            'Province' => 'ON',
            'Phone' => $phone,
            'Email' => $email,
        ),
    );
    
    $ApiResult = webToLeadForm($data);
    $result = array('status' => 'success', 'result' => $ApiResult ,'END_POINT' => PROSPECTAPI ,'APIdata' => json_encode($data));
    wp_send_json_success($result);
}

add_action( 'wp_ajax_nopriv_pardot_form_submit', 'event_form_submit_callback' );
add_action( 'wp_ajax_pardot_form_submit', 'event_form_submit_callback' );

function event_form_submit_callback(){
    $event_code = isset($_REQUEST["event_code"]) ? $_REQUEST["event_code"] : '' ;
    $last_name = isset($_REQUEST["last_name"]) ? $_REQUEST["last_name"] : '' ;
    $email = isset($_REQUEST["email"]) ? $_REQUEST["email"] : '' ;
    $phone_ext = isset($_REQUEST["phone_ext"]) ? $_REQUEST["phone_ext"] : '' ;
    $name = isset($_REQUEST["first_name"]) ? $_REQUEST["first_name"] : ' ' ;
    $company = isset($_REQUEST["company"]) ? $_REQUEST["company"] : ' ' ;
    $phone = isset($_REQUEST["phone"]) ? $_REQUEST["phone"] : '';
    $postal_code = isset($_REQUEST["zip"]) ? $_REQUEST["zip"] : '';
    // $city = isset($_REQUEST["city"]) ? $_REQUEST["city"] : '';
    $city = isset($_REQUEST["city_value"]) ? $_REQUEST["city_value"] : '';


    // if(is_array($city) && (isset($city[0]) && $city[0] != '') || (isset($city[1]) && $city[1] != '')){
    //     $citys = $city[0] != '' ? $city[0] : $city[1];
    // }
    // else{
    //     $citys = $city;
    // }
    /* HTML Email Subject*/
    $subject ="Event Form Submission";
    /* HTML Email body*/
    $bodyMessage = 'Event Code: '.$event_code.'<br/>';
    // $bodyMessage .= 'Borrower 1 Details<br/>';
    // $bodyMessage .= 'Salutation: '.utf8_encode(htmlentities($Salutation, ENT_QUOTES, 'UTF-8')).'<br/>';
    $bodyMessage .= 'First Name: '.$name.'<br/>';
    $bodyMessage .= 'Last Name:'.$last_name.'<br/>';
    $bodyMessage .= 'Email: '.utf8_encode(htmlentities($email, ENT_QUOTES, 'UTF-8')).'<br/>';
    $bodyMessage .= 'Phone ext: '.$phone_ext.'<br/>';
    $bodyMessage .= 'Company: '.$company.'<br/>';
    $bodyMessage .= 'Phone: '.$phone.'<br/>';        
    $bodyMessage .= 'Postal code: '.$postal_code.'<br/>';
    $bodyMessage .= 'City: '.$city.'<br/>';
    $bodyMessage .= '<br/>';

    $from = 'From: Chip admin <chip.admin@iquanti.com>'."\r\n"; 
    /* Email Headers*/      
    $headers  = 'MIME-Version: 1.0' . "\r\n";
    // $headers .= 'From: Chip admin <chip.admin@iquanti.com>'."\r\n";
    $headers .= "From: $from". "\r\n";
    $headers .= 'Content-type: text/html; charset=iso-8859-1' . "\r\n";        
    /* Send email to Admin */
    // $TO = CHIP_TO_EMAIL_ADDRESS;
    // $to = 'baljindersingh118901@gmail.com';


    $data = array(
        'id' => '00DAu00000BL4Os',
        'Source' => 'Events Form (ACTIVE)',
        'type' => 'Partner',
        'campaign' => $subject ,
        'Partner' => array(
            'IsNew' => false,
            'FirstName' => $name,
            'LastName' => $last_name,
            'JobTitle' => "",
            'OrganizationName' => $company,
            'Type' => "",
            'PostalCode' => $postal_code,
            'street' => '',
            'City' => $city,
            'Province' => 'ON',
            'Phone' => $phone,
            'Email' => $email,
        ),
    );
    $ApiResult = webToLeadForm($data);

    if(strtolower($email)== CA_ALERT_TEST_EMAIL || SERVER == 'stage'){
        $sent = wp_mail(IQUANTITE_EMAIL, $subject, $bodyMessage, $headers);   
    }
    else{
        $sent = wp_mail( CHIP_TO_EMAIL_ADDRESS, $subject, $bodyMessage, $headers);   
    }


    if($sent){
        $result = array('status' => 'success', 'message' => 'Form Submitted Successfull And Mail sent to this mail', 'PROSPECTAPI' => PROSPECTAPI, 'ApiResult' => $ApiResult, 'APIdata' => json_encode($data));
    }else{
        // echo "Failed to send mail";
        $result = array('status' => 'error', 'message' => 'Failed to send mail', 'PROSPECTAPI' => PROSPECTAPI, 'ApiResult' => $ApiResult, 'APIdata' => json_encode($data));
    }

    wp_send_json_success($result);
    
}

// BDM single page form submittion 
add_action( 'wp_ajax_nopriv_sendEmailBDMPagesTemplate', 'sendEmailBDMPagesTemplate' );
add_action( 'wp_ajax_sendEmailBDMPagesTemplate', 'sendEmailBDMPagesTemplate' );

function sendEmailBDMPagesTemplate(){

    $subject = 'Inquiry: Sales Page on www.hebadvisor.ca';
    $messageBody = "<p>Dear ".$_POST['fname']." ".$_POST['lname'].",</p>

        <p>You have received a message submitted through your BDM landing page. Please review the message below and reach out to your partner at your earliest convenience.</p>
        <table style='width: 100%; border-collapse: collapse;'>
        <tbody>
        <tr>
        <th style='border-style: solid;border-width: thin;'>Name</th>
        <th style='border-style: solid;border-width: thin;'>Email</th>
        <th style='border-style: solid;border-width: thin;'>Phone Number</th>
        <th style='border-style: solid;border-width: thin;'>Message</th>
        </tr>
        <tr>
        <td style='border-style: solid;border-width: thin;text-align: center;padding: 4px;'>".$_POST['name']."</td>
        <td style='border-style: solid;border-width: thin;text-align: center;padding: 4px;'>".$_POST['email']."</td>
        <td style='border-style: solid;border-width: thin;text-align: center;padding: 4px;'>".$_POST['phone']."</td>
        <td style='border-style: solid;border-width: thin;text-align: center;padding: 4px;'>".$_POST['message']."</td>
        </tr>
        </tbody>
        </table>
        <p>Thanks,<br>
        HomeEquity Bank Marketing</p>";

    $headers = array(
        'Content-Type: text/html; charset=UTF-8',
        'From:  HomeEquity Enquiry <refmarketingrequests@chip.ca>'
    );

    $current_domain = $_SERVER['HTTP_HOST'];
    $to =CA_DEV_ADMIN_EMAIL;
    if($current_domain == 'www.hebadvisor.ca') {

        if((isset($_POST['email']) && $_POST['email'] == CA_ALERT_TEST_EMAIL)  || (SERVER == 'stage')){
            $to = CA_DEV_ADMIN_EMAIL;
        }else{
            $to = $_POST['bdmemail'];
        }
        
     }
    $results = false;

    if ($_POST['name'] != '') {
        // $mailStatus = sendEmailBDMPages($subject, $messageBody, $to, $fromname, $fromid);
        $mailStatus = wp_mail($to , $subject, $messageBody, $headers);
        $results = $mailStatus ;
        // wp_send_json($mailStatus); 
    } 
    wp_send_json($results); 
}

// chunk
// Fi calculator pdf create and remove  Start
add_action('wp_ajax_chunks_pdf', 'chunks_pdfCalback'); // For logged-in users
add_action('wp_ajax_nopriv_chunks_pdf', 'chunks_pdfCalback'); // For non-logged-in users
    
function chunks_pdfCalback() {
   
    // Ensure required POST data is present
    if (!isset($_POST['pdfChunk']) || !isset($_POST['chunkIndex']) || !isset($_POST['totalChunks'])) {
        wp_send_json_error(array('message' => 'Missing data.'));
        return;
    }

    $randNumber = rand();
    // Get the chunk data and other parameters
    $pdfChunk = sanitize_text_field($_POST['pdfChunk']);
    $chunkIndex = intval($_POST['chunkIndex']);
    $totalChunks = intval($_POST['totalChunks']);
    $pdfname = $_POST['pdfName'] . $randNumber . '_.pdf';
    // Define the directory to store chunks
    $upload_dir = wp_upload_dir(); // This gives you the proper path to the uploads directory
    
    $generated_pdfs = $upload_dir['basedir'] . '/generated_pdfs/';
    $temp_dir = $upload_dir['basedir'] . 'temp_pdf_chunks/';
    $userTmpFolder = $upload_dir['basedir'] . '/generated_pdfs/' . $randNumber . '/';

    if (!is_dir($generated_pdfs)) {
        wp_mkdir_p($generated_pdfs);
    }
    if (!is_dir($temp_dir)) {
        wp_mkdir_p($temp_dir);
    }
    

    // Save the chunk to a temporary file
    $chunk_file = $temp_dir . "chunk_{$chunkIndex}.bin";
    file_put_contents($chunk_file, base64_decode($pdfChunk));

    // Check if all chunks have been uploaded
    if ($chunkIndex == $totalChunks - 1) {

        if (!is_dir($userTmpFolder)) {
            wp_mkdir_p($userTmpFolder);
        }

        // Combine all chunks into the final PDF
        $final_pdf_path = $userTmpFolder . $pdfname ;

        // Create the final PDF file by combining the chunks
        $final_pdf = fopen($final_pdf_path, 'wb');

        for ($i = 0; $i < $totalChunks; $i++) {
            $chunk_file_path = $temp_dir . "chunk_{$i}.bin";
            if (file_exists($chunk_file_path)) {
                fwrite($final_pdf, file_get_contents($chunk_file_path));
                unlink($chunk_file_path); // Optionally delete the chunk after writing it
            }
        }
        fclose($final_pdf);

        //$upload_dir['basedir'].'/wp-content/uploads/generated_pdfs/'
        $result = array(
            'pdfUrl' => home_url() . '/wp-content/uploads/generated_pdfs/'. $randNumber .'/' .$pdfname ,
            'temp_folder' => $randNumber
        );
        // Respond with the URL of the final PDF file
        wp_send_json_success( $result);
    } else {
        // Just send a success message for each chunk uploaded
        wp_send_json_success(array('message' => "Chunk {$chunkIndex} uploaded"));
    }
}

add_action('wp_ajax_remove_tmp_file_pdf', 'remove_tmp_file_pdfCalback'); // For logged-in users
add_action('wp_ajax_nopriv_remove_tmp_file_pdf', 'remove_tmp_file_pdfCalback'); // For non-logged-in users
    
function remove_tmp_file_pdfCalback() {

    $folderPath = $_POST['files'];
    $upload_dir = wp_upload_dir();
    $userTmpFolder = $upload_dir['basedir'].'/generated_pdfs/'.$folderPath;

    if(deleteFolder($userTmpFolder))
        echo 'Removed';
    else
        echo 'Not Removed';
}

function deleteFolder($folderPath) {
    // Ensure the folder exists and is a directory
    if (is_dir($folderPath)) {
        // Scan the directory for files and folders
        $files = array_diff(scandir($folderPath), array('.', '..'));

        foreach ($files as $file) {
            $filePath = $folderPath . DIRECTORY_SEPARATOR . $file;
            if (is_dir($filePath)) {
                // Recursively delete subdirectories
                deleteFolder($filePath);
            } else {
                // Delete individual files
                if (!unlink($filePath)) {
                    echo "Failed to delete file: $filePath";
                    return false;
                }
            }
        }

        // Remove the main folder itself
        if (!rmdir($folderPath)) {
            echo "Failed to delete folder: $folderPath";
            return false;
        }

        return true;
    } else {
        echo "Folder does not exist: $folderPath";
        return false;
    }
}

// Fi calculator pdf create and remove  END

/**
 * Add test data to Excel file when query parameter is present
 */
function test_excel_submission() {
    if (isset($_GET['test_excel_submission']) && $_GET['test_excel_submission'] === 'true') {
        // Dummy values for testing
        $event_code = "TEST_EVENT_" . date('Ymd');
        $last_name = "Test Last Name";
        $email = "test@example.com";
        $phone_ext = "123";
        $name = "Test First Name";
        $company = "Test Company";
        $phone = "5551234567";
        $postal_code = "A1B2C3";
        
        // Call the function with dummy data
        $result = wp_add_data_to_excel_file($event_code, $name, $last_name, $email, $phone_ext, $company, $phone, $postal_code);
        
        // Output the result for debugging
        if (is_wp_error($result)) {
            wp_die('Error: ' . $result->get_error_message());
        } else {
            wp_die('Test Excel submission completed successfully: ' . print_r($result, true));
        }
    }
}

$server = strpos($_SERVER['SERVER_NAME'], 'smallbizvoices') !== false || strpos($_SERVER['SERVER_NAME'], 'localhost') !== false ? 'stage' : 'live';

if ($server == 'stage') {
    add_action('init', 'test_excel_submission');
}
/**
 * Add data to Microsoft Excel file through Graph API
 * 
 * @return array|WP_Error Response data or error
 */
function wp_add_data_to_excel_file($event_code, $name, $last_name, $email, $phone_ext, $company, $phone, $postal_code) {
    // Microsoft Azure credentials
    $tenantId = "1e79c03f-43ba-4cd0-a095-fd5fdbad458d";
    $clientId = "66eb29ea-ab8a-4e8c-8f1a-61c5ecea4621";
    $clientSecret = "JIQ8Q~opAuYAwVZkJVCtNYOYkfPOih~5dbmOHb-4";
    
    // SharePoint details
    $sharepointlink = 'iquantiin.sharepoint.com';
    $sitelink = 'sites/Dev_Team-Docs';
    $foldername = 'Documents';
    $filePath = '/HEB_Form_Submission/FormResponses.xlsx';
    $tableName = "Table1";
    
    // Get access token
    $tokenResponse = get_access_token($tenantId, $clientId, $clientSecret);
    
    if (is_wp_error($tokenResponse)) {
        return $tokenResponse;
    }
    
    $accessToken = $tokenResponse['access_token'];
    
    // Get site ID
    $siteUrl = 'https://graph.microsoft.com/v1.0/sites/' . $sharepointlink . ':/' . $sitelink;
    $siteResponse = wp_remote_get($siteUrl, [
        'headers' => [
            'Authorization' => "Bearer $accessToken"
        ]
    ]);
    
    if (is_wp_error($siteResponse)) {
        return $siteResponse;
    }
    
    $siteInfo = json_decode(wp_remote_retrieve_body($siteResponse), true);
    $siteId = $siteInfo['id'];
    
    // Get drive ID
    $driveListUrl = "https://graph.microsoft.com/v1.0/sites/$siteId/drives";
    $driveResponse = wp_remote_get($driveListUrl, [
        'headers' => [
            'Authorization' => "Bearer $accessToken"
        ]
    ]);
    
    if (is_wp_error($driveResponse)) {
        return $driveResponse;
    }
    
    $driveList = json_decode(wp_remote_retrieve_body($driveResponse), true);
    $driveId = $driveList['value'][array_search($foldername, array_column($driveList['value'], 'name'))]['id'] ?? null;
    
    if (!$driveId) {
        return new WP_Error('drive_not_found', 'Drive not found');
    }
    
    // Get file ID
    $fileUrl = "https://graph.microsoft.com/v1.0/sites/$siteId/drives/$driveId/root:$filePath";
    $fileResponse = wp_remote_get($fileUrl, [
        'headers' => [
            'Authorization' => "Bearer $accessToken"
        ]
    ]);
    
    if (is_wp_error($fileResponse)) {
        return $fileResponse;
    }
    
    $fileData = json_decode(wp_remote_retrieve_body($fileResponse), true);
    $fileId = $fileData['id'];
    
    // Add data to Excel file
    $url = "https://graph.microsoft.com/v1.0/sites/$siteId/drives/$driveId/items/$fileId/workbook/tables/$tableName/rows/add";
    
    $data = [
        [
            $event_code, 
            $name,
            $last_name,
            $email,
            $company,
            $phone_ext,
            $phone,
            $postal_code,
            current_time('mysql')
        ]
    ];
    
    $body = json_encode(["values" => $data]);
    
    $response = wp_remote_post($url, [
        'headers' => [
            'Authorization' => "Bearer $accessToken",
            'Content-Type' => 'application/json'
        ],
        'body' => $body
    ]);
    
    if (is_wp_error($response)) {
        return $response;
    }
    
    return json_decode(wp_remote_retrieve_body($response), true);
}

/**
 * Get access token from Microsoft Azure
 * 
 * @param string $tenantId The tenant ID
 * @param string $clientId The client ID
 * @param string $clientSecret The client secret
 * @return array|WP_Error Access token data or error
 */
function get_access_token($tenantId, $clientId, $clientSecret) {
    $url = "https://login.microsoftonline.com/$tenantId/oauth2/v2.0/token";
    
    $body = [
        'client_id' => $clientId,
        'scope' => 'https://graph.microsoft.com/.default',
        'client_secret' => $clientSecret,
        'grant_type' => 'client_credentials'
    ];
    
    $response = wp_remote_post($url, [
        'body' => $body,
        'headers' => [
            'Content-Type' => 'application/x-www-form-urlencoded'
        ]
    ]);
    
    if (is_wp_error($response)) {
        return $response;
    }
    
    return json_decode(wp_remote_retrieve_body($response), true);
}

add_action('wp_ajax_sign_mid', 'sign_mid_callback');
add_action('wp_ajax_nopriv_sign_mid', 'sign_mid_callback');

function sign_mid_callback() {
    if (!isset($_POST['mid'])) {
        wp_send_json_error(['message' => 'MID missing']);
    }

    $mid = sanitize_text_field($_POST['mid']);
    $secret = CUSTOMERKEY; 
    $token  = hash_hmac('sha256', $mid, $secret);

    wp_send_json_success(['token' => $token]);
}