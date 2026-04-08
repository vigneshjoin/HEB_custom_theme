<?php

/**
 * Block Name: Featured Webinar section Webinar page
 *
 * 
 */
$bannerCls     =  get_field('banner_class');
?>
<section class="hero-banner dark-green-bg  white-bg-content <?= $bannerCls ?>">
    <?php
    $featured_default_image     =  get_field('featured_default_image');
    $featured_default_text      =  get_field('featured_default_text');
    $featured_default_link      =  get_field('featured_default_link_');
    $featured_default_link_text =  get_field('featured_default_link_text');
    $featured_default_sub_heading = get_field('featured_default_sub_heading');
    $dateField                      = get_field('date');
    $description                    = get_field('featured_description');
    ?>
    <!-- Banner section starts -->
    <div id="banner-btn" class="carousel slide container" data-bs-ride="carousel">
        <div class="carousel-inner">
            <div class="carousel-item banner-position">
                <?php if ($featured_default_text != '' || $featured_default_sub_heading != '' || $featured_default_description != '' || $featured_default_link_text != '') { ?>
                    <div class="banner-content">
                        <?php
                        if ($featured_default_text != '') { ?>
                            <div class="small_head mb-3"><?php echo $featured_default_text ?></div>
                        <?php }

                            if ($featured_default_sub_heading != '') { ?>

                                <h1><?php echo $featured_default_sub_heading ?></h1>
                            <?php }

                        if (!empty($description)) { ?>
                            <div class="banner-description mb-3"><?php echo $description ?></div>
                        <?php }

                         if ($dateField != '') { ?>
                            <div class="small_head"><?php echo $dateField; ?></div>
                        <?php
                        }
                        
                        if ($featured_default_link_text != '') { ?>
                            <div class="cta"> <a title="Sign up for this webinar" class="tp-caption slidelink primary" target="_blank" href="<?php echo $featured_default_link ?>"><?php echo $featured_default_link_text ?></a>
                            </div>
                        <?php } ?>
                    </div>
                <?php } //End banner-content div condition
                if ($featured_default_image != '') {
                    $featured_default_image_id = attachment_url_to_postid($featured_default_image); // Convert image URL to attachment ID                    
                        $featured_default_image_alt = get_post_meta($featured_default_image_id, '_wp_attachment_image_alt', true); // Get the alt text
                        $featured_default_image_alt = esc_attr($featured_default_image_alt);
                ?>
                    <div class="banner-image">
                        <img decoding="async" src="<?php echo $featured_default_image; ?>" alt="<?php echo $featured_default_image_alt; ?>" class="d-block hero-img" style="width:100%">
                    </div>
                <?php } ?>
            </div>
        </div>
    </div>
</section>