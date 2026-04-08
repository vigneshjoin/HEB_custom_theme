<?php
/**
 * Block Name: Home page slider
 *
 * 
 */
$align_class = $block['align'] ? 'align' . $block['align'] : '';
$id = 'custom_faq_block-' . $block['id'];
$additional_class = isset( $block['className'] ) ? $block['className'] : '';
$section_class =  get_field( 'section_class' );

$slider = array();
$slider['small_heading'] = get_field( 'small_heading' );
$slider['heading'] = get_field( 'heading' );
$slider['sub_heading'] = get_field( 'sub_heading' );
$slider['paragraph'] = get_field( 'paragraph' );
$slider['url'] = get_field( 'url' );
$slider['banner_image'] = get_field( 'banner_image' );
$slider['banner_logo_image'] = get_field( 'banner_logo_image' );
$slider['banner_text'] = get_field( 'banner_text' );
$slider['smallImage'] = get_field( 'small_image' );
$additional_class = get_field( 'additional_class' );

?>

<section class=" <?php echo $section_class; ?> ">
    <!-- Carousel template -->
    <div id="banner-btn" class="carousel slide container <?php echo $additional_class; ?>" data-bs-ride="carousel">
        <div class="carousel-inner">
            <div class="carousel-item banner-position">
                <div class="banner-content">
                    <?php

                    if(isset($slider['banner_text']) && $slider['banner_text']){

                            $image_src = $slider['banner_text']; // Get the image URL directly
                            $image_id = attachment_url_to_postid($image_src); // Convert image URL to attachment ID
                            $image_alt = get_post_meta($image_id, '_wp_attachment_image_alt', true); // Get the alt text
                            echo '<img src="'.$image_src.'" alt="'.esc_attr($image_alt).'" class="" style="width:60%">';
                                                
                    }

                    if(isset($slider['small_heading']) && $slider['small_heading'] != ''){
                        ?>
                            <div class="small_head"><?php echo $slider['small_heading'];?></div>
                            <?php
                    }

                    if(isset($slider['heading'])  && $slider['heading'] != ''){
                        ?>
                            <h1 class="" id="layer"><?php echo $slider['heading'];?></h1>
                            <?php
                    }
                    if(isset($slider['smallImage'])  && $slider['smallImage'] != ''){
                        $imageSrc = $slider['smallImage']; // Get the image URL directly
                        $image_id = attachment_url_to_postid($imageSrc); // Convert image URL to attachment ID
                        $image_alt = get_post_meta($image_id, '_wp_attachment_image_alt', true); // Get the alt text
                        echo '<img src="'.$imageSrc.'" alt="'.esc_attr($image_alt).'" class="d-block hero-img sub-image" style="width:100%">';
                    }
                    if(isset($slider['sub_heading']) && $slider['sub_heading'] != ''){
                            ?>
                        <h2 class="sub_heading" id="slide"><?php echo $slider['sub_heading'];?></h2>
                        <?php
                    }
                    if(isset($slider['paragraph'])   && $slider['paragraph'] != ''){
                            ?>
                        <p class="find-text"><?php echo $slider['paragraph'];?></p>
                        <?php
                    }
                        
                        $cta             = $slider['url']; 
                        $firsturl        = $cta['redirect_url'];   
                        $firsttitle      = $cta['title'];  
                        $firsttarget     = $cta['target']=="Yes"?"_blank" : ""; 

                        $url1        = $cta['redirect_url_1'];   
                        $title1      = $cta['title_1'];  
                        $target     = $cta['target_1']=="Yes"?"_blank" : ""; 

                        if((isset($firsttitle) && $firsttitle != '') || ( isset($title1) && $title1 != '')  ){
                            echo '<div class="cta"> ';
                                if($firsttitle != ''){
                                    echo '<a title="Click here to '.strtolower($firsttitle).'"  class="tp-caption slidelink primary" target="'.$firsttarget.'" href="'.$firsturl.'">'.$firsttitle.'</a>';

                                }
                                if($title1 != ''){
                                    echo '<a title="Click here to '.strtolower($title1).'" class="tp-caption slidelink secondary" target="'.$target.'" href="'.$url1.'">'.$title1.'</a>';
                                }
                            echo '</div>';
                        }
                                
                        ?>
                </div>
                <div class="banner-image">
                    <?php
                    if(isset($slider['banner_logo_image']) && $slider['banner_logo_image']) {

                        $image_src = $slider['banner_logo_image']; // Get the image URL directly
                        $image_id = attachment_url_to_postid($image_src); // Convert image URL to attachment ID
                        $image_alt = get_post_meta($image_id, '_wp_attachment_image_alt', true); // Get the alt text
                        echo '<div class="img-logo-overlay"><img src="'.$image_src.'" alt="'.esc_attr($image_alt).'" class=" banner-logo"></div>';
                    }

                    if(isset($slider['banner_image']) && $slider['banner_image']) {
                        $image_src = $slider['banner_image']; // Get the image URL directly
                        $image_id = attachment_url_to_postid($image_src); // Convert image URL to attachment ID
                        $image_alt = get_post_meta($image_id, '_wp_attachment_image_alt', true); // Get the alt text
                        echo '<img src="'.$image_src.'" alt="'.esc_attr($image_alt).'" class="d-block hero-img" style="width:100%">';
                    } 
                    ?>
                </div>
            </div>
        </div>
    </div>
</section>