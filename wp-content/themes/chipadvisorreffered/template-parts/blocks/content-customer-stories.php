<?php
/**
 * Block Name: content customer stories
 *
 * This block displays a slider of the latest 5 blog posts with their featured images, titles, and descriptions.
 * It includes a heading and links to the blog posts.
 */
?>
<section class="filtering ">
    <div class="filter-section">
        <div class="container">
            <div class="row">
                <div class="blog-category">
                    <div class="blog-category-right">
                        <div class="Browse">Browse</div>
                        <button class="category-btn all active" title="Click here to all" data-cat-id="all">All</button>
                        <?php
                            // Display category buttons
                            // You can replace the category IDs and names with your actual categories   
                            $terms = get_terms(array(
                                'taxonomy' => 'customer-stories-categories',
                                'hide_empty' => false,
                            ));

                            if (!empty($terms) && !is_wp_error($terms)) {
                                foreach ($terms as $term) {
                                    // Get post count for this category and post type
                                    $count = new WP_Query(array(
                                        'post_type' => 'customer-stories',
                                        'tax_query' => array(
                                            array(
                                                'taxonomy' => 'customer-stories-categories',
                                                'field'    => 'term_id',
                                                'terms'    => $term->term_id,
                                            ),
                                        ),
                                        'posts_per_page' => 1,
                                        'fields' => 'ids',
                                    ));
                                    $post_count = $count->found_posts;

                                    if($post_count > 0){

                                        echo '<button title="Click here to ' . esc_attr($term->slug) . '" class="category-btn tab-' . esc_attr($term->slug) . ' cat-id-'.$term->term_id.' " data-cat-id="' . esc_attr($term->term_id) . '" data-cat-name="' . esc_attr($term->slug) . '">' . esc_html($term->name) . ' (' . esc_html($post_count) . ') </button>';

                                    }

                                    wp_reset_postdata();
                                }
                            }
                        ?>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<section class="row-category category-bg category-content real-customer-storys-items">
    <div class="container">
        <div class="category-post-content">
            <div class="row">
               
                <?php
                    // customer-stories
                    $args = array(
                        'post_type' => 'customer-stories',
                        'posts_per_page' => -1,
                        'post_status' => 'publish',
                    );

                    $query = new WP_Query($args);

                    if ($query->have_posts()) :
                        while ($query->have_posts()) : $query->the_post();
                            // Make sure ACF is active and the field name is correct
                            $video_url = function_exists('get_field') ? get_field('yt_link', get_the_ID()) : '';
                            $description = get_the_excerpt();
                            $image_url = get_the_post_thumbnail_url(get_the_ID(), 'full');
                            $title = get_the_title();
                            $permalink = $video_url ;
                            $iframe_class =  'iframe_modal';
                            $iframID = 'popup_modal_stories_yt';

                            $terms = get_the_terms(get_the_ID(), 'customer-stories-categories');
                            $term_ids = array();
                            if ($terms && !is_wp_error($terms)) {
                                foreach ($terms as $term) {
                                    $term_ids[] = "cat-id-".$term->term_id;
                                }
                            }

                            // Merge term IDs into a space-separated string like "cat-id-1 cat-id-2"
                            $cat_classes = implode(' ', $term_ids);
                            // data-bs-toggle="modal" data-bs-target="#popup_modal-block-slides"
                            ?>
                            <div class="col-md-4 customer-stories-block storie-item <?php echo $cat_classes; ?>">
                                <article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
                                    <?php if ($image_url): ?>
                                        <div class="image">
                                            <a data-bs-toggle="modal" data-bs-target="#<?php echo $iframID; ?>" href="javascript:void(0)" yt-link="<?php echo $permalink; ?>" class="<?php echo $iframe_class; ?>" title="<?php echo esc_attr($title); ?>">
                                                <img src="<?php echo esc_url($image_url); ?>" alt="<?php echo esc_attr($title); ?>" loading="lazy" decoding="async">
                                            </a>
                                        </div>
                                    <?php endif; ?>
                                    <div class="name">
                                        <h2>
                                            <a href="javascript:void(0)" yt-link="<?php echo $permalink; ?>" class="<?php echo $iframe_class; ?>" data-bs-toggle="modal" data-bs-target="#<?php echo $iframID; ?>" title="<?php echo esc_attr($title); ?>">
                                                <?php echo esc_html($title); ?>
                                            </a>
                                        </h2>
                                    </div>
                                    <div class="cntnt1 word-length">
                                        <p><?php echo esc_html($description); ?></p>
                                    </div>
                                    <div class="continue-div">
                                        <a href="javascript:void(0)" yt-link="<?php echo $permalink; ?>" title="Watch Video" class="btn continue-btn <?php echo $iframe_class; ?>" data-bs-toggle="modal" data-bs-target="#<?php echo $iframID; ?>">
                                            <?php echo 'Watch Video' ; ?>
                                        </a>
                                    </div>
                                </article>
                            </div>
                            <?php
                        endwhile;
                        wp_reset_postdata();
                    
                    endif;
                ?>
                

            </div>
        </div>
    </div>
</section>


<div class="popup-section">
    <div class="modal fade popup_modal" id="popup_modal_stories_yt" tabindex="-1" aria-labelledby="modalTitle55" style="display: none;" aria-hidden="true">
        <div class="modal-dialog modal-lg modal-dialog-centered" style="pointer-events: initial;">
            <div class="modal_box_content position-relative">
                <button type="button" class="btn-close position-absolute top-0 end-0 m-3" data-bs-dismiss="modal" aria-label="Close"></button>
                <iframe width="700" height="350" title="55 &amp; Better | Real Customers, Real Stories" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen data-src="" src="" ></iframe>
            </div>
        </div>
    </div>
</div>


<script>
    // yt-link
    jQuery(function($) {

        $(".category-btn").on("click", function() {
            var catId = $(this).data("cat-id");

            //active
            $(".category-btn").removeClass("active");
            $(this).addClass("active");

            // Hide all stories   category-btn
            if (catId === "all") {
                $(".storie-item").show(); // Show all stories
            } else {
                $(".storie-item").hide();
                $(".cat-id-" + catId).show();
            }
        });




            $("#popup_modal_stories_yt .btn-close").on("click", function() {
                var $iframe = $("#popup_modal_stories_yt iframe");
                $iframe.attr("src", ""); // Reset the src to stop the video
            });


            $("a.iframe_modal").on("click", function() {
                var ytLink = $(this).attr("yt-link");
                console.info(ytLink);
                var $iframe = $("#popup_modal_stories_yt iframe");
                $iframe.attr("src", ytLink); // Set the src to the YouTube link
            });

            

        // Reset the iframe src when the modal is closed to stop the video
        // This is to ensure that the video stops playing when the modal is closed
        $('.popup_modal').on('hidden.bs.modal', function (e) {
            var $iframe = $(this).find('iframe');
            if ($iframe.length) {
                var src = $iframe.attr('src');
                $iframe.attr('src', src); // Reset src to stop the video
            }
        });
    });
</script>