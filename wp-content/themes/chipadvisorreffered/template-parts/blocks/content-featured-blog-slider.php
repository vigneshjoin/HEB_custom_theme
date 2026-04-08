<?php

/**
 * Block Name: Featured blog slider section
 *
 * 
*/
$slider_heading = get_field( 'slider_heading' );
?>
<?php
// $categories = get_all_categories_of_post_type();
// $slider_img_array = [];
// foreach ($categories as $category) {
//     $cat_args = array(
//         'category_name' => $category->name,
//         'posts_per_page' => 1,
//         'post_type' => 'post',
//         'orderby' => 'date',
//         'order' => 'DESC',
    
//     );
//     $categories_slider_posts = new WP_Query($cat_args);
//     if ($categories_slider_posts->have_posts()):
//         while ($categories_slider_posts->have_posts()):
//             $categories_slider_posts->the_post();
//             $image_url = (has_post_thumbnail()) ? get_the_post_thumbnail_url() : '/wp-content/uploads/CHIP-HELOC-Downsizing-PT-3-Graphic-for-recording-on-chipadvisor.ca-.jpg';
//             $description = (get_the_content()) ? get_the_content() : "--";
//             $post_title = get_the_title();
//             $post_permalink = get_the_permalink();
    
//             $slider_img_array[] = [
//                 'cat_name' => $category->name,
//                 'term_id' => $category->term_id,
//                 'image_url' => $image_url,
//                 'description' => $description,
//                 'post_title' => $post_title,
//                 'post_permalink' => $post_permalink,
//                 'cat_slug' => $category->slug,
//             ];
//         endwhile;
//         wp_reset_postdata();
//     endif;
// }

// Latest 5 blogs
$slider_img_array = [];

$args = array(
    'post_type' => 'post',
    'posts_per_page'    => 5,
    'orderby' => 'date',
    'order' => 'DESC',
    'post_status' => 'publish'
);
$latest_slider_posts = new WP_Query($args);

if ($latest_slider_posts->have_posts()):
    while ($latest_slider_posts->have_posts()):

        $latest_slider_posts->the_post();
        $image_url = (has_post_thumbnail()) ? get_the_post_thumbnail_url() : '/wp-content/uploads/CHIP-HELOC-Downsizing-PT-3-Graphic-for-recording-on-chipadvisor.ca-.jpg';
        $description = (get_the_content()) ? get_the_content() : "--";
        $post_title = get_the_title();
        $post_permalink = get_the_permalink();

        $post_id = get_the_ID();
        $category = get_the_category( $post_id );
        $categoryName = $category[0]->name;
        $categoryTermId = $category[0]->term_id;
        $categorySlug = $category[0]->slug;

        $slider_img_array[] = [
            'cat_name' => $categoryName,
            'term_id' => $categoryTermId,
            'image_url' => $image_url,
            'description' => $description,
            'post_title' => $post_title,
            'post_permalink' => $post_permalink,
            'cat_slug' => $categorySlug,
        ];


    endwhile;
    wp_reset_postdata();

endif;




?>
<section class="hero-banner dark-green-bg  white-bg-content blog-banner">
    <div class="featured-heading container">
        <h1><?= $slider_heading; ?></h1>
    </div>
   <!-- Banner section starts -->
    <div id="banner-btn" class="carousel slide" data-bs-ride="carousel">
        <?php if (!empty($slider_img_array) && count($slider_img_array) > 0) { ?>
            <?php foreach ($slider_img_array as $slider_img_index => $slider_img_detail) { ?>
                <div class="carousel-inner">
                    <div class="carousel-item banner-position">
                        <div class="banner-content">
                            <?php
                            if ($slider_img_detail['cat_name'] != '') { ?>
                                <div class="small_head mb-3 banner-link-cursor">
                                    <a class="" href="/insights/?cat_id=<?php echo $slider_img_detail['cat_slug'];?>"><?php echo $slider_img_detail['cat_name'] ?></a>
                                </div>

                            <?php }
                            if ($slider_img_detail['post_title'] != '') { ?>

                                <!-- <h1><?php echo wp_trim_words($slider_img_detail['post_title'], 10, '...'); ?></h1> -->
                                <h1><?php echo $slider_img_detail['post_title']; ?></h1>
                            <?php }
                            if ($slider_img_detail['description'] != '') { ?>

                                <p><?php echo wp_trim_words($slider_img_detail['description'], 20, '...'); ?></p>
                            <?php }
                            if ($slider_img_detail['post_permalink'] != '') { ?>
                                <div class="cta"> <a class="tp-caption slidelink primary"
                                        href="<?php echo $slider_img_detail['post_permalink'] ?>"  title="Click here to continue reading">Continue
                                        Reading</a>
                                </div>
                            <?php } ?>
                        </div>
                        <?php  //End banner-content div condition
                                if ($slider_img_detail['image_url'] != '') { ?>
                            <div class="banner-image">
                                <img decoding="async" src="<?php echo $slider_img_detail['image_url'] ?>"
                                    alt="page banner showcasing" class="d-block hero-img" style="width:100%">
                            </div>
                        <?php } ?>
                    </div>
                </div>
            <?php } ?>
        <?php } ?>
    </div>
</section>

<!-- /**
 * Banner slider js
*/ -->
<script>
    jQuery(document).ready(function() {
        jQuery('#banner-btn').slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            dots: true,
            arrows: false,
            autoplay: true,
            autoplaySpeed: 5000,
            infinite: true,
            responsive: [{
                breakpoint: 767, // breakpoint for tablet
                settings: {
                    slidesToShow: 1,
                    dots: true,
                    slidesToScroll: 1
                }
            }]
        });
    });
</script>