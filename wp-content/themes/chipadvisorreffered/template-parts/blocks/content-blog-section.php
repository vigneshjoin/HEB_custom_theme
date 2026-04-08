<?php

/**
 * Block Name: Featured blog section
 *
 * 
 */
$show_post_no = 3;
$categories = get_all_categories_of_post_type();
$catID = 0 ;
if(isset($_GET) && isset($_GET['cat_id'])){
    $cat_slug = get_category_by_slug(strip_tags($_GET['cat_id'])); 
    $catID = $cat_slug->term_id;
}

?>
<div class="container">
    <div class="row">
        <div class="blog-category">
            <div class="blog-category-left">
                <input type="hidden" name="category_id" id="category_id" value="<?= $catID ?>">
                <!-- <button class="category-btn -all"><a href="<?php echo home_url('/insights'); ?>">All</a></button> -->
            </div>
            <div class="blog-category-right">
                <button class="category-btn -all active" onclick="location.href='<?php echo home_url('/insights'); ?>';" title="Click here to all">All</button>
                <?php foreach ($categories as $category) { ?>
                    <button title="Click here to <?php echo strtolower($category->name); ?>" class="category-btn tab-<?php echo $category->slug; ?>" data-cat-id="<?php echo $category->term_id; ?>" data-cat-name="<?php echo $category->slug; ?>"><?php echo $category->name; ?> (<?php echo $category->count; ?>) </button>
                <?php } ?>
            </div>
        </div>
    </div>
</div>

<div class="category-section">
    <div class="container">
       
            <div class="cat-section main-category">
               
                <div class="resource-building-main">
                    <section class="webinar latest-webinar">
                        <div class="">
                            <div class="grid-row main-category-list">
                                <?php
                                $html = ''; // Initialize HTML variable 
                                $counter = 0;
                                    $show_post_no = 14;
                                    $data_offset = 14;
                                    $page_size = 6;
                                $first_cat_args = array(
                                    'posts_per_page' => $show_post_no,
                                    'post_type' => 'post',
                                    'orderby' => 'date',
                                    'order' => 'DESC',

                                );
                                $blog_posts = new WP_Query($first_cat_args);
                                $post_count = $blog_posts->post_count;
                                $found_posts = $blog_posts->found_posts;

                                if ($blog_posts->have_posts()) :
                                    while ($blog_posts->have_posts()) :
                                        $blog_posts->the_post();
                                        $image_url = (has_post_thumbnail()) ? get_the_post_thumbnail_url() : '/wp-content/uploads/CHIP-HELOC-Downsizing-PT-3-Graphic-for-recording-on-chipadvisor.ca-.jpg';
                                        $description = (get_the_content()) ? get_the_content() : "--";
                                        $post_title = get_the_title();
                                        $post_permalink = get_the_permalink();
                                       
                                        $section1 = '';$formSection = '';
                                        // Start constructing card HTML
                                        if ($counter == 2) {
                                            $html .= do_shortcode('[subscribe-form]');
                                        }
                                        if($counter == 0 || $counter == 1){
                                            $section1 = 'insights-innor-section';
                                            $formSection = ' insights-card-with-form';
                                        }
                                        $counter++;
                                        $html .= '<div class="col-4 ' . $formSection . '">
                                              <div class="card">';

                                        // Add image if available
                                        if ($image_url != '') {
                                            $html .= '<div class="image"> <img src="' . $image_url . '" alt="' . $post_title . '"> </div>';
                                        }

                                        $html .= '<div class="card-body">';
                                        $post_id = get_the_ID();
                                        $primary_category = get_primary_category($post_id);

                                        $html .= '<div class="card-body-innor '.$section1.'">';

                                        if($counter == 1 || $counter == 2){
                                            $html .= '<div class="insights-innor-section">';
                                        }
                                        if ($primary_category->name) {
                                            $html .= '<p class="cat-name">' . $primary_category->name. '</p>';
                                        }
                                        if ($post_title) {
                                            $html .= '<a href="' . $post_permalink . '"><h4 class="card-title">' . $post_title . '</h4></a>';
                                        }

                                        // Add description and hosted by information
                                        

                                        //.card-body-innor.insights-innor-section .card p.card-text
                                        if($counter == 1 || $counter == 2){
                                            if (!empty($description)) {
                                                $html .= '<p class="card-text">' . wp_trim_words($description, 100, '...') . '</p>';
                                            }
                                        }else{
                                            if (!empty($description)) {
                                                $html .= '<p class="card-text">' . wp_trim_words($description, 20, '...') . '</p>';
                                            }
                                        }

                                        if($counter == 1 || $counter == 2){
                                            $html .= '</div>';
                                        }
                                        $html .= '</div>';

                                        $html .= '<div class="read-more-action">
                                                            <a class="btn primary" href="' . $post_permalink . '" title="Click here to read more">Read More</a>
                                                            <span class="reading-duration">'.estimate_reading_time($post_id).'</span>
                                                    </div>';
                                        // Close card-body and card div
                                        $html .= '</div>
                                          </div>
                                      </div>';
                                    endwhile;
                                    wp_reset_postdata();
                                else :
                                    esc_html_e('Sorry, no posts matched your criteria.');
                                endif;
                                // Output the constructed HTML
                                echo $html;
                                ?>
                            </div>
                            
                        </div>
                    </section>
                </div>
                <div class="show-more">
                    <?php if ($post_count >= 3  &&  $found_posts > 3) { ?>
                        <button class="show-more-btn1 tp-caption slidelink primary show-more-" data-cat-name="" data-offset="<?php echo $data_offset; ?>" data-page-size="<?php echo  $page_size; ?>"   title="Click here to show more">Show more</button>
                    <?php } ?>
                </div>
                <div class="showing-cat">
                    <?php 
                    $count_posts = wp_count_posts( 'post' )->publish;
                    ?>
                    <p>Showing <span class="main-count"><?php echo $post_count ; ?></span> of <?= $count_posts ?></p>
                </div>
            </div>
            <?php $i = 1;
        foreach ($categories as $category) { ?>
            <div class="cat-section <?php echo $category->slug; ?>-wrapper d-none">
                <div class="category-title">
                    <h3><?php echo $category->name; ?></h3>
                </div>

                <div class="resource-building-main">
                    <section class="webinar latest-webinar">
                        <div class="">
                            <div class="grid-row <?php echo $category->slug; ?>">
                                
                            </div>

                        </div>
                    </section>
                </div>
                <div class="show-more">
                    
                        <button class="show-more-btn tp-caption slidelink primary show-more-<?php echo $category->slug; ?>" data-cat-name="<?php echo $category->slug; ?>" data-offset="<?php echo $data_offset; ?>" data-page-size="<?php echo  $page_size; ?>"   title="Click here to show more">Show more</button>
                   
                </div>
                <div class="showing-cat">
                     <p>Showing <span class="<?php echo $category->slug; ?>-count"></span> of <?php echo $category->count; ?></p> 
                </div> 
            </div>
        <?php $i++;
        } ?>
    </div>
</div>