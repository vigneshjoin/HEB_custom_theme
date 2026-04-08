<?php
/*
 Template Name: Custom Post Template
 Template Post Type: post
*/

get_header(); 



$post_title = get_the_title();
$primary_category = get_primary_category(get_the_ID());
// Get the categories of the current post
$current_post_categories = get_the_category();
$current_post_categories = $current_post_categories[0]->slug;
// Get the featured image URL
if (has_post_thumbnail()) {
    $post_thumbnail_url = get_the_post_thumbnail_url();
    $thumbnail_id = get_post_thumbnail_id( get_the_ID() );
    // Get the alt text of the post thumbnail.
    $alt_text = get_post_meta( $thumbnail_id, '_wp_attachment_image_alt', true );


} else {
    $post_thumbnail_url = ''; // Optional: Set a default image URL
    $alt_text = $post_title;
}
// Start the loop.
while (have_posts()) : the_post();

?>


    <div id="primary" class="content-area">        
        <!-- <main id="main" class="site-main" role="main"> -->
        <div class="main-content single-blog-page">
            <section class=" hero-banner dark-green-bg tiny-banner ">
                <!-- Carousel template -->
                <div id="banner-btn" class="carousel slide container" data-bs-ride="carousel">
                    <div class="carousel-inner">
                        <div class="carousel-item banner-position">
                            <div class="banner-content">
                                <a class="text-white" href="/insights/?cat_id=<?php echo $primary_category->slug;?>"><?php echo $primary_category->name; ?></a>
                                <?php if($post_title != ''){ ?>
                                    <h1 class="mt-3" id="layer"><?php echo $post_title; ?></h1>
                                <?php } ?>
                                <div class="sinle-blog-content">
                                    <div class="post-date">                                        
                                        <img src="/wp-content/uploads/calendar_month.svg">                                        
                                        <span>Updated on </span>
                                        <span class="post-date"><?php echo get_the_date(); ?></span>
                                    </div>
                                    <div class="post-time">
                                        <img src="/wp-content/uploads/schedule.svg">
                                        <span><?php echo estimate_reading_time($post_id); ?></span>
                                    </div>
                                    <div class="post-category">
                                        <!-- <img src="/wp-content/uploads/layers-1.svg"> -->
                                        <?php
                                        $post_id = get_the_ID();
                                        $primary_category = get_primary_category($post_id);?>
                                        <span class="post-category">

                                        <!-- <span href="javascript:void(0)"><?php echo $primary_category->name; ?></span> -->


                                        <!-- <a href="/insights/?cat_id=<?php echo $primary_category->term_id;?>"><?php echo $primary_category->name; ?></a> -->
                                    </span>
                                    </div>
                                </div>
                                <div class="social-icon">
                                    <a target="_blank" href="https://x.com/intent/post?text='<?php echo ucfirst(get_the_title()).'?:'. get_permalink(); ?>"> <img src="/wp-content/uploads/twitter-1.svg"></a>
                                    
                                    <a  target="_blank" href="http://www.facebook.com/sharer.php?u=<?php echo get_permalink();?>"> <img src="/wp-content/uploads/facebook-1.svg"></a>
                                    
                                    <a  target="_blank" href="http://linkedin.com/shareArticle?mini=true&url=<?php echo get_permalink();?>"> <img src="/wp-content/uploads/ri-linkedin-fill-1.svg"></a>
                                    
                                    <a  target="_blank" href="https://wa.me/?text=<?php echo urlencode(get_the_title(). ' ' . get_permalink());?>"> <img src="/wp-content/uploads/whatsapp-1.svg"></a>
                                    
                                    <a  target="_blank" href="mailto:?subject=Are you the right advisor for your client?&body=<?php echo get_permalink();?>"> <img src="/wp-content/uploads/mail-1.svg"></a>

                                </div>
                            </div>
                            <div class="banner-image single-banner-image">
                                <?php
                                if ($post_thumbnail_url) {
                                    echo '<img src="' . esc_url($post_thumbnail_url) . '" alt="' . esc_attr($alt_text) . '">';
                                }
                                ?>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Sidebar section -->
            <section class=" color-bg">
                <div class="container">
                    <div class="row post-inner-sec">
                        <div class="col-md-8 post-text">
                            <?php the_content(); ?>
                        </div>
                        <div class="col-md-4 post-sidebar">
                            <div class="search-bar-post"  style="display:none;">
                            <form role="search" method="get" id="search-form" action="<?php echo home_url('/'); ?>">
                                        <input class="search" id="search-btn" type="text" name="s" placeholder="Search..." value="<?php the_search_query(); ?>">
                                </form>
                            </div>
                            <div class="sidebar-post" style="display:none;">
                                <span>Our Recommended Reads</span>
                                <?php
                                // Custom query to get all posts
                                $args = array(
                                    'post_type' => 'post', // Default post type
                                    'posts_per_page' => 3, // Retrieve 3 posts
                                    'meta_query' => array(
                                        array(
                                            'key' => 'our_recommended_reads', // Filter posts with this meta key
                                            'value' => 'show', // Assuming 'Show' is the value you want to filter by
                                            'compare' => 'like' // Comparison operator
                                        ),
                                    ),
                                    'orderby' => 'modified', // Order by the last modified date
                                    'order' => 'DESC' // Order in descending order
                                );
                                $all_posts_query = new WP_Query($args);

                                if ($all_posts_query->have_posts()) :
                                    while ($all_posts_query->have_posts()) : $all_posts_query->the_post();

                                        // Get the post title
                                        $recommended_post_title = get_the_title();

                                        // Get the post content (description)
                                        $post_content = get_the_content();
                                        $CurrentCategories = wp_get_post_categories(get_the_ID(), array('fields' => 'all'));
                                        // Get the featured image URL
                                        if (has_post_thumbnail()) {
                                            $post_thumbnail_url = get_the_post_thumbnail_url();

                                            $thumbnail_id = get_post_thumbnail_id( get_the_ID() );
                                            // Get the alt text of the post thumbnail.
                                            $related_alt_text = get_post_meta( $thumbnail_id, '_wp_attachment_image_alt', true );
                                            
                                        } else {
                                            $post_thumbnail_url = ''; // Optional: Set a default image URL
                                            $related_alt_text = $recommended_post_title;
                                        }
                                ?>
                                        <div class="post-row">
                                            <div class="post-img"><?php if ($post_thumbnail_url) 
                                            {
                                                echo '<img src="' . esc_url($post_thumbnail_url) . '" alt="' . esc_attr($related_alt_text) . '">';
                                            } ?>
                                            </div>

                                            <div class="side-pots-content">
                                                <?php
                                                ?>
                                                <a href="<?php the_permalink(); ?>" title="<?php the_title_attribute(); ?>">
                                                    <?php echo $recommended_post_title; ?>
                                                </a>
                                                <?php


                                                        if (!empty($CurrentCategories)) {
                                                            if(count($CurrentCategories) > 0){
                                                                echo '<div class="side-post-text mt-4"><a href="/insights/?cat_id='. $CurrentCategories[0]->slug.'">' . wp_kses_post($CurrentCategories[0]->name ). '</a></div>';
                                                            }
                                                        }


                                                    // if (!empty($CurrentCategories)) {
                                                    //     if(count($CurrentCategories) > 0){
                                                    //         echo '<div class="side-post-text">' . $CurrentCategories[0]->name . '</div>';
                                                    //     }
                                                        // foreach ($categories as $category) {
                                                        //     echo '<li>' . esc_html($category->name) . '</li>';
                                                        // }
                                                    // } 
                                                
                                                // echo '<div class="side-post-text">' . wp_kses_post($post_content) . '</div>';
                                                ?>
                                            </div>
                                        </div>

                                <?php
                                    endwhile;
                                else :
                                    echo '<p>No posts found</p>';
                                endif;

                                // Reset post data to default query
                                wp_reset_postdata();
                                ?>
                            </div>

                            <?php echo do_shortcode('[subscribe-form]'); ?>

                        </div>
                    </div>

                    <div class="related-posts"  style="display:none;">
                        <h3>Related Post</h3>
                    </div>
                    </main><!-- .site-main -->
                </div><!-- .content-area -->
            </section>
            <?php
            $args = array(
                'taxonomy'   => 'category',
                'object_ids' => get_posts(array(
                    'post_type'      => 'post',
                    'numberposts'    => -1,  // Get all posts
                    'fields'         => 'ids', // Get only the IDs
                    'post_status'    => 'publish',
                )),
                'hide_empty' => false, // Show all categories, even those without posts
            );
            $categories = get_terms($args);
            ?>
            <div class="container"  style="display:none;">
                <div class="blog-category">
                    <div class="blog-category-left">
                        <button  onclick="window.location.href='/insights';"  class="category-btn single-category-btn category-btn-all" data-cat-name="">All</button>
                    </div>
                    <div class="blog-category-right">
                        <?php foreach ($categories as $category) { ?>
                            <button class="single-category-btn category-btn tab-<?php echo $category->slug; ?>" data-cat-name="<?php echo $category->slug; ?>"><?php echo $category->name; ?>(<?php echo $category->count;?>)</button>
                        <?php } ?>
                    </div>
                </div>
            </div>
        </div>

        <div class="category-section"  style="display:none;">
            <div class="container">
                <div class="cat-section consumer-insights-wrapper">
                    <div class="resource-building-main">
                        <?php
                        // Set up the arguments for WP_Query
                        $first_cat_args = array(
                            'category_name' => 'Consumer Insights',
                            'posts_per_page' => 6,
                            'post_type' => 'post',
                            'orderby' => 'date',
                            'order' => 'DESC',

                        );
                        $first_cat_query = new WP_Query($first_cat_args);
                        ?>
                        <section class="webinar latest-webinar">
                            <div class="">
                                <div class="consumer-insights post-slider">
                                    <?php
                                    $html = ''; // Initialize HTML variable
                                    if ($first_cat_query->have_posts()) :
                                        while ($first_cat_query->have_posts()) :
                                            $first_cat_query->the_post();
                                            $image_url = (has_post_thumbnail()) ? get_the_post_thumbnail_url() : '/wp-content/uploads/CHIP-HELOC-Downsizing-PT-3-Graphic-for-recording-on-chipadvisor.ca-.jpg';
                                            $description = (get_the_content()) ? get_the_content() : "--";
                                            $slider_post_title = get_the_title();
                                            $post_permalink = get_the_permalink();
                                            // Start constructing card HTML

                                            
                                            
                                            $html .= '<div class="">
                                              <div class="card">';

                                            // Add image if available
                                            if ($image_url != '') {

                                                $thumbnail_id = get_post_thumbnail_id( get_the_ID() );
                                                // Get the alt text of the post thumbnail.
                                                $slider_alt_text = get_post_meta( $thumbnail_id, '_wp_attachment_image_alt', true );

                                                
                                                $html .= '<div class="image"> <img src="' . $image_url . '" alt="' . $slider_alt_text . '"> </div>';
                                            }

                                            $html .= '<div class="card-body">';
                                            $slider_post_id = get_the_ID(); // Replace with the ID of the post you want
                                            $primary_category = get_primary_category($slider_post_id);
                                            if ($primary_category->name) {
                                                $html .= '<p class="cat-name">' . $primary_category->name. '</p>';
                                            }
                                            if ($slider_post_title) {
                                                $html .= '<a href="' . $post_permalink . '"><h4 class="card-title">' . $slider_post_title . '</h4></a>';
                                            }

                                            // Add description and hosted by information
                                            if (!empty($description)) {
                                                $html .= '<p class="card-text">' . wp_trim_words($description, 20, '...') . '</p>';
                                            }

                                            $html .= '<div class="">
                                                                <a class="btn primary" target="_blank" href="' . $post_permalink . '">Read More</a>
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
                </div>

            </div>
        </div>
        <input type = "hidden" class="hidden-cat" value="<?php echo esc_attr($current_post_categories); ?>">
    </div>
    </div>
    </div> 
    <?php
        // End the loop.
        endwhile;
    ?>
<?php get_footer(); ?>