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
$html= '';

foreach($offersTabDetails as $key => $tabDetails) {
    $class=''; $tabclass = '';
    if($key == 0){
        $class = 'active';
        $tabclass = ' in active';
    }

    $tabs[]='<li class="'.$class.'"><button class="tab_section" data-toggle="tab" href="#_'.$key.'">'.$tabDetails['tab_heading'].'</button></li>';


        $tabcontent[] = '<div id="_'.$key.'" class="tab-pane custom-tab-pane fade '.$tabclass.'">';
        if(isset($tabDetails['image']) && $tabDetails['image'] != ''){
            $image_id = attachment_url_to_postid($tabDetails['image']); // Convert image URL to attachment ID
            $image_alt = get_post_meta($image_id, '_wp_attachment_image_alt', true); // Get the alt text
            $tabcontent[] = '<div class="offering-image">
                            <img src="'.$tabDetails['image'].'" alt="'.esc_attr($image_alt).'" class="d-block">
                        </div>';
        }
        $tabcontent[] = '<div class="offering-content">';
            if(isset($tabDetails['title']) && $tabDetails['title'] != ''){
                $tabcontent[] = '<h3>'.$tabDetails['title'].'</h3>';
            }
            
            if(isset($tabDetails['description']) && $tabDetails['description'] != ''){
                $tabcontent[] = '<p>'.$tabDetails['description'].'</p>';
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


// desktop view
$html.= '<section class="our-solution dark-green-skew-bottom horizontal_tab header-desktop-responsive">
    <div class="container">
        <div class="inner">';
        $html.=  '<h2>'.$offersTabTitle.' </h2> ';
            $html.=  '<ul class="nav nav-tabs">';
                $html.=  implode('',$tabs); 
            $html.=  '</ul>';
        
    $html.=  '<div class="tab-content" style="border-top: 4px solid #002e36;">';
        $html.=  implode('',$tabcontent); 
    $html.=  '</div>';
    $html.=  '</div>';
$html.=  '</div></section>';

echo $html ;
// desktop view


// Mobile view
echo '<section class="our-solution horizontal_tab header-mob-responsive" style="display: none;">';
    echo '<h3 class="text-white">'.$offersTabTitle.' </h3> ';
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

                                if(isset($tabDetails['image']) && $tabDetails['image'] != ''){
                                    echo '<div class="offering-image">
                                                <img src="'.$tabDetails['image'].'" alt="" class="d-block">
                                            </div>';
                                }
                                echo '<div class="offering-content">';
                                    if(isset($tabDetails['title']) && $tabDetails['title'] != ''){
                                        echo '<h3>'.$tabDetails['title'].'</h3>';
                                    }
                                    
                                    if(isset($tabDetails['description']) && $tabDetails['description'] != ''){
                                        echo '<p>'.$tabDetails['description'].'</p>';
                                    }

                                    echo '<div class="cta">';

                                        if(isset($tabDetails['button_link']) && $tabDetails['button_link'] != ''){
                                            echo '<a class="tp-caption slidelink primary" target="" href="'.$tabDetails['button_link'].'" title="Click here to '.strtolower($tabDetails['button_text']).'">'.$tabDetails['button_text'].'</a>';
                                        }
                                        
                                        if(isset($tabDetails['link']) && $tabDetails['link'] != ''){
                                            echo '<a title="Click here to '.strtolower($tabDetails['link_text']).'" class="tp-caption slidelink secondary" target="" href="'.$tabDetails['link'].'">'.$tabDetails['link_text'].'</a>';
                                        }


                                    echo'</div>';
                                echo '</div>';
                        ?>
                    </div>
                </div>
            </div>
            <?php

        }
    echo '</div></div></div>';
echo '</section>';




