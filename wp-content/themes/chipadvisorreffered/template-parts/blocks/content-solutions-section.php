<?php
/**
 * Block Name: Clients Offers Tab
 *
 * 
*/
$offersTabDetails = get_field( 'our_solutions' );
$offersTabTitle = get_field( 'offers_title' );
$tabs       =   array();
$tabcontent =    array();
$html = '';
$downLoadIcon = home_url().'/wp-content/uploads/sim_card_download.svg';

foreach($offersTabDetails as $key => $tabDetails) {
    $class=''; $tabclass = '';
    if($key == 0){
        $class = 'active';
        $tabclass = ' in active';
    }

    $tabs[]='<li class="'.$class.'"><button class="tab_section" data-toggle="tab" href="#_'.$key.'">'.$tabDetails['tab_heading'].'</button></li>';


    $tabcontent[] = '<div id="_'.$key.'" class="custom-tab-pane tab-pane fade '.$tabclass.'">';
        
        // $tabcontent[] = '<div class="offering-content">';

        // $tabcontent[] = '<div class="row">';
            $lCls = '';
            if(isset($tabDetails['lclass']))
                $lCls = $tabDetails['lclass'];

            $tabcontent[] = '<div class="col-6 left-side-section '.$lCls.'">';

                if(isset($tabDetails['left_title']) && $tabDetails['left_title'] != ''){
                    $tabcontent[] = '<h4>'.$tabDetails['left_title'].'</h4>';
                }

                $tabcontent[] = '<div class="col left-side-section-lists">';

                    $tabcontent[] = '<ul>';

                        if(isset($tabDetails['left_resource_mapping']) && isset($tabDetails['left_resource_mapping'][0])){

                            $mappingCatId = $tabDetails['left_resource_mapping'][0];

                            $args = array(
                                'post_type' => 'resource', 
                                'tax_query' => array(
                                    array(
                                        'taxonomy' => 'customers', 
                                        'field' => 'term_id',
                                        'terms' => $mappingCatId 
                                    )
                                ),
                                'posts_per_page' => -1,
                                'orderby' => 'title', 
                                'order' => 'ASC' ,
                                'meta_query' => array(
                                    array(
                                        'key' => 'select_section',
                                        'value' => 'Learn & Educate',
                                        'compare' => '=',
                                    )
                                )
                            );
                            
                            $custom_query = new WP_Query($args);

                            if(isset($custom_query->posts) && is_array($custom_query->posts) && count($custom_query->posts)){
                                $listsItem = '';

                                foreach($custom_query->posts as $index => $post){

                                    $attachment_id = '';
                                    $attachment_id = get_post_meta($post->ID,'document',true);
                                    $attachment_url = wp_get_attachment_url($attachment_id);

                                    // select_section
                                        $listsItem.= '<li>';
                                            $listsItem.= '<a target="_blank" class="" href="'.$attachment_url.'"><p>'.$post->post_title.'</p></a>';
                                                $listsItem.= '<a target="_blank" class="" href="'.$attachment_url.'"><img src="'.$downLoadIcon.'" ></a>';
                                        $listsItem.= '</li>';
                                }
                                $tabcontent[] = $listsItem;
                            }
                        }
                    $tabcontent[] = '</ul>';
                $tabcontent[] = '</div>';
            $tabcontent[] = '</div>';
                
                $rCls = '';
                if(isset($tabDetails['rclass']))
                    $rCls = $tabDetails['rclass'];

            $tabcontent[] = '<div class="col-6 right-side-section '.$rCls.'">';
                if(isset($tabDetails['right_title']) && $tabDetails['right_title'] != ''){
                    $tabcontent[] = '<h4>'.$tabDetails['right_title'].'</h4>';
                }

                $tabcontent[] = '<div class="col right-side-section-lists">';

                    $tabcontent[] = '<ul>';

                        if(isset($tabDetails['right_resource_mapping']) && isset($tabDetails['right_resource_mapping'][0])){

                            $mappingCatId = $tabDetails['right_resource_mapping'][0];

                            $args = array(
                                'post_type' => 'resource', 
                                'tax_query' => array(
                                    array(
                                        'taxonomy' => 'customers', 
                                        'field' => 'term_id',
                                        'terms' => $mappingCatId 
                                    )
                                ),
                                'posts_per_page' => -1,
                                'orderby' => 'title', 
                                'order' => 'ASC' ,
                                'meta_query' => array(
                                    array(
                                        'key' => 'select_section',
                                        'value' => 'Getting your clients ready',
                                        'compare' => '=',
                                    )
                                )
                            );
                            
                            $custom_query = new WP_Query($args);

                            if(isset($custom_query->posts) && is_array($custom_query->posts) && count($custom_query->posts)){
                                $listsItem = '';

                                foreach($custom_query->posts as $index => $post){

                                    $attachment_id = '';
                                    $attachment_id = get_post_meta($post->ID,'document',true);
                                    $attachment_url = wp_get_attachment_url($attachment_id);
                                    
                                        $listsItem.= '<li>';
                                            $listsItem.= '<a class="" target="_blank" href="'.$attachment_url.'"><p>'.$post->post_title.'</p></a>';
                                                $listsItem.= '<a class="" target="_blank" href="'.$attachment_url.'"><img src="'.$downLoadIcon.'" ></a>';
                                        $listsItem.= '</li>';
                                }
                                $tabcontent[] = $listsItem;
                            }
                        }

                    $tabcontent[] = '</ul>';

                $tabcontent[] = '</div>';
            
            if(isset($tabDetails['description']) && $tabDetails['description'] != ''){
                $tabcontent[] = '<h6>'.$tabDetails['description'].'</h6>';
            }

            $tabcontent[] = '<div class="cta">';

                if(isset($tabDetails['button_link']) && $tabDetails['button_link'] != ''){
                    $tabcontent[] = '<a title="Click here to '.strtolower($tabDetails['button_text']).'" class="tp-caption slidelink primary" target="" href="'.$tabDetails['button_link'].'">'.$tabDetails['button_text'].'</a>';
                }
                
                if(isset($tabDetails['link']) && $tabDetails['link'] != ''){
                    $tabcontent[] = '<a title="Click here to '.strtolower($tabDetails['link_text']).'" class="tp-caption slidelink secondary" target="" href="'.$tabDetails['link'].'">'.$tabDetails['link_text'].'</a>';
                }


            $tabcontent[] ='</div>';
        $tabcontent[] = '</div>';
    $tabcontent[] = '</div>';
}

// disktop view
$html.= '<section class="resources-solution horizontal_tab header-desktop-responsive">
    <div class="container">
        <div class="inner">';
        $html.= '<h3>'.$offersTabTitle.' </h3> ';
            $html.= '<ul class="nav nav-tabs">';
            $html.= implode('',$tabs); 
            $html.= '</ul>';
        
            $html.= '<div class="tab-content" style="border-top: 4px solid #002e36;">';
            $html.= implode('',$tabcontent); 
            $html.= '</div>';
            $html.= '</div>';
            $html.= '</div></section>';
echo $html;
// disktop view


// Mobile view
echo '<section class="solution-section horizontal_tab header-mob-responsive" style="display: none;">';
    echo '<h3>'.$offersTabTitle.' </h3> ';
        echo '<div class="accordion" id="accordionOfferTab">';
    echo ' <div class="accordion">';
        foreach($offersTabDetails as $key => $tabDetails) {

            $cls = 'accordion-close';
                if($key == 0){
                    $cls = 'accordion-open';
                }
                
            echo '
                <div class="accordion-item '.$cls.'">
                <h2 class="accordion-header" id="heading'.$key.'">';
                ?>
                <button  href="javascript:void(0)" class="chip-offers-btn accordion-button<?php echo $key == 0 ? '' : ' collapsed'; ?>" type="button" data-bs-toggle="collapse" data-bs-target="#collapse<?php echo $key; ?>" aria-expanded="<?php echo $key == 0 ? 'true' : 'false'; ?>" aria-controls="collapse<?php echo $key; ?>">
                        <?php echo $tabDetails['tab_heading'] ; ?>
                </button>
                </h2>
                <div id="collapse<?php echo $key; ?>" class="accordion-collapse collapse<?php echo $key == 0 ? ' show' : ''; ?>" aria-labelledby="heading<?php echo $key; ?>" data-bs-parent="#accordionExample">
                    <div class="accordion-body">
                        <?php

                                echo '<div id="_'.$key.'" class="tab-pane fade '.$tabclass.'">';
                                    
                                    $lCls = '';
                                    if(isset($tabDetails['lclass']))
                                        $lCls = $tabDetails['lclass'];

                                    echo '<div class="container">';
                                        echo '<div class="">';
                                            echo '<div class="left-side-section '.$lCls.'">';

                                                if(isset($tabDetails['left_title']) && $tabDetails['left_title'] != ''){
                                                    echo '<h4>'.$tabDetails['left_title'].'</h4>';
                                                }

                                                echo '<div class=" left-side-section-lists">';

                                                    echo '<ul>';

                                                        if(isset($tabDetails['left_resource_mapping']) && isset($tabDetails['left_resource_mapping'][0])){

                                                            $mappingCatId = $tabDetails['left_resource_mapping'][0];

                                                            $args = array(
                                                                'post_type' => 'resource', 
                                                                'tax_query' => array(
                                                                    array(
                                                                        'taxonomy' => 'customers', 
                                                                        'field' => 'term_id',
                                                                        'terms' => $mappingCatId 
                                                                    )
                                                                ),
                                                                'orderby' => 'title', 
                                                                'order' => 'ASC' ,
                                                                'posts_per_page' => -1,
                                                                'meta_query' => array(
                                                                    array(
                                                                        'key' => 'select_section',
                                                                        'value' => 'Learn & Educate',
                                                                        'compare' => '=',
                                                                    )
                                                                )
                                                            );
                                                            
                                                            $custom_query = new WP_Query($args);

                                                            if(isset($custom_query->posts) && is_array($custom_query->posts) && count($custom_query->posts)){
                                                                $listsItem = '';

                                                                foreach($custom_query->posts as $index => $post){

                                                                    $attachment_id = '';
                                                                    $attachment_id = get_post_meta($post->ID,'document',true);
                                                                    $attachment_url = wp_get_attachment_url($attachment_id);

                                                                    // select_section
                                                                        $listsItem.= '<li>';
                                                                            $listsItem.= '<a class="" target="_blank" href="'.$attachment_url.'"><p>'.$post->post_title.'</p></a>';
                                                                                $listsItem.= '<a class="" target="_blank" href="'.$attachment_url.'"><img src="'.$downLoadIcon.'" ></a>';
                                                                        $listsItem.= '</li>';
                                                                }
                                                                echo $listsItem;
                                                            }
                                                        }
                                                    echo '</ul>';
                                                echo '</div>';
                                            echo '</div>';
                                                
                                            $rCls = '';
                                            if(isset($tabDetails['rclass']))
                                                $rCls = $tabDetails['rclass'];

                                            echo '<div class="right-side-section '.$rCls.'">';
                                                if(isset($tabDetails['right_title']) && $tabDetails['right_title'] != ''){
                                                    echo '<h4>'.$tabDetails['right_title'].'</h4>';
                                                }

                                                echo '<div class=" right-side-section-lists">';

                                                    echo '<ul>';

                                                        if(isset($tabDetails['right_resource_mapping']) && isset($tabDetails['right_resource_mapping'][0])){

                                                            $mappingCatId = $tabDetails['right_resource_mapping'][0];

                                                            $args = array(
                                                                'post_type' => 'resource', 
                                                                'tax_query' => array(
                                                                    array(
                                                                        'taxonomy' => 'customers', 
                                                                        'field' => 'term_id',
                                                                        'terms' => $mappingCatId 
                                                                    )
                                                                ),
                                                                'orderby' => 'title', 
                                                                'order' => 'ASC' ,
                                                                'posts_per_page' => -1,
                                                                'meta_query' => array(
                                                                    array(
                                                                        'key' => 'select_section',
                                                                        'value' => 'Getting your clients ready',
                                                                        'compare' => '=',
                                                                    )
                                                                )
                                                            );
                                                            
                                                            $custom_query = new WP_Query($args);

                                                            if(isset($custom_query->posts) && is_array($custom_query->posts) && count($custom_query->posts)){
                                                                $listsItem = '';

                                                                foreach($custom_query->posts as $index => $post){

                                                                    $attachment_id = '';
                                                                    $attachment_id = get_post_meta($post->ID,'document',true);
                                                                    $attachment_url = wp_get_attachment_url($attachment_id);
                                                                    
                                                                        $listsItem.= '<li>';
                                                                            $listsItem.= '<a class="" target="_blank" href="'.$attachment_url.'"><p>'.$post->post_title.'</p></a>';
                                                                                $listsItem.= '<a class="" target="_blank" href="'.$attachment_url.'"><img src="'.$downLoadIcon.'" ></a>';
                                                                        $listsItem.= '</li>';
                                                                }
                                                                echo $listsItem;
                                                            }
                                                        }

                                                    echo '</ul>';

                                                echo '</div>';
                                            
                                                if(isset($tabDetails['description']) && $tabDetails['description'] != ''){
                                                    echo '<h6>'.$tabDetails['description'].'</h6>';
                                                }

                                                echo '<div class="cta">';

                                                    if(isset($tabDetails['button_link']) && $tabDetails['button_link'] != ''){
                                                        echo '<a title="Click here to '.strtolower($tabDetails['button_text']).'" class="tp-caption slidelink primary" target="" href="'.$tabDetails['button_link'].'">'.$tabDetails['button_text'].'</a>';
                                                    }
                                                    
                                                    if(isset($tabDetails['link']) && $tabDetails['link'] != ''){
                                                        echo '<a title="Click here to '.strtolower($tabDetails['link_text']).'" class="tp-caption slidelink secondary" target="" href="'.$tabDetails['link'].'">'.$tabDetails['link_text'].'</a>';
                                                    }


                                                echo'</div>';
                                            echo '</div>';

                                        echo '</div>';
                                    echo '</div>';
                                echo '</div>';
                                
                        ?>
                    </div>
                </div>
            </div>
            <?php

        }
    echo '</div></div></div>';
echo '</section>';




