<?php
/**
 * Block Name: Simple slider
 *
 * This block displays a slider of the latest 5 blog posts with their featured images, titles, and descriptions.
 * It includes a heading and links to the blog posts.
 */
$sliderDetails = get_field('slider');
$block_class = '';
if (isset($block['className']) && !empty($block['className'])) {
    $block_class = esc_attr(' ' . $block['className']);
}

?>
<section class="hero-banner white-bg-content blog-banner featured-blog-arrow-slider <?= $block_class; ?>">
    <div class="featured-heading container white-content">
        <h1><?= $slider_heading; ?></h1>
    </div>
   <!-- Banner section starts 12121 -->
    <div id="simple-slider" class="carousel slide" data-bs-ride="carousel">
        <?php if (!empty($sliderDetails)) { ?>

            <?php foreach ($sliderDetails as $index => $slider_img_detail) { ?>
                <div class="carousel-inner">
                    <div class="carousel-item banner-position">
                        <div class="banner-content-description d-flex align-items-center justify-content-between">
                            <?php

                            if($slider_img_detail['side'] == 'left'){
                                
                                    if ($slider_img_detail['banner_image'] != '') { ?>
                                        <div class="banner-image left-side">
                                            <img decoding="async" src="<?php echo $slider_img_detail['banner_image'] ?>"
                                                alt="page banner showcasing" class="d-block hero-img">
                                            
                                        </div>
                                <?php }

                                if ($slider_img_detail['description'] != '') { ?>
                                <div class="description"><p><?php echo $slider_img_detail['description']; ?></p></div>
                                <?php }
                                
                            }else{

                                if ($slider_img_detail['description'] != '') { ?>
                                <div class="description"><p><?php echo $slider_img_detail['description']; ?></p></div>
                                <?php }
                                    if ($slider_img_detail['banner_image'] != '') { ?>
                                        <div class="banner-image right-side">
                                            <img decoding="async" src="<?php echo $slider_img_detail['banner_image'] ?>"
                                                alt="page banner showcasing" class="d-block hero-img">
                                           
                                        </div>
                                <?php } ?>

                                

                                <?php 
                            }
                            ?>
                            
                        </div>
                        
                    </div>
                </div>
            <?php } ?>

        <?php } ?>
    </div>
</section>


<script>

    // yt-link
    jQuery(function($) {

        $('#simple-slider').slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            arrows:false,
            dots: true,
            prevArrow: '<button type="button" class="slick-prev custom-arrow"><span>&lt;</span></button>',
            nextArrow: '<button type="button" class="slick-next custom-arrow"><span>&gt;</span></button>',
            autoplay: false,
            autoplaySpeed: 5000,
            infinite: true,
            pauseOnHover: false,
            swipe: true,
            draggable: true,
            responsive: [
                {
                    breakpoint: 767,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1,
                        dots: true,
                        arrows: true,
                        swipe: true,
                        draggable: true
                    }
                }
            ]
        });
    });


</script>