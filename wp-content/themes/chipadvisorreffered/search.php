<?php get_header(); ?>
<section class=" color-bg">
    <div class="container">
        <div class="row post-inner-sec webinar">
            <div class="webinar latest-webinar">

                <?php
$s=get_search_query();
$args = array(
                's' =>$s,
                'post_type' => 'post',
                'posts_per_page' => -1,
            );
    // The Query
$the_query = new WP_Query( $args );
$counter = 0 ;
if ( $the_query->have_posts() ) {
        // _e("<h3 class='category-title'>Below are the search results for:".get_query_var('s')."</h3>");
?>
                <div class="row head_search">
                    <div class="col">
                        <h3 class="category-title" style="font-weight:bold;color:#000">Below are the search results for:
                            <?php echo get_query_var('s'); ?> </h3>
                    </div>

                    <div class="col">
                        <div class="post-sidebar">
                            <div class="search-bar-post">
                                <form role="search" method="get" id="search-form-blog"
                                    action="<?php echo home_url('/'); ?>">
                                    <input required class="search" id="search-btn" type="text" name="s"
                                        placeholder="Search..." maxlength="255" value="">
                                    <div class=" icon"><img src="<?= home_url();?>/wp-content/uploads/search-1.svg">
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>


                <div class="grid-row consumer-insights"> <?php 
        while ( $the_query->have_posts() ) {
           $the_query->the_post();
                 ?>
                    <div class="card search-cards">
                        <?php // Get the featured image URL
                        $html = '';
                       
                        $post_thumbnail_url =   wp_get_attachment_url( get_post_thumbnail_id(get_the_ID()) ) ;

                        if($post_thumbnail_url =='') $post_thumbnail_url = home_url().'/wp-content/uploads/Image_not_available.png';


                        $post_permalink = get_the_permalink();
                        $post_id = get_the_ID(); // Replace with the ID of the post you want
                        $primary_category = get_primary_category($post_id);                                        
                        $the_excerpt = get_the_excerpt();
                    ?>
                        <div class="image">

                            <img decoding="async" src="<?php echo $post_thumbnail_url; ?>">
                        </div>
                        <div class="card-body">
                            <?php if( $primary_category != '') {?>
                            <p class="cat-name"><?php echo $primary_category->name; ?></p>
                            <?php } ?>
                            <h4 class="card-title">
                                <a href="<?php echo $post_permalink; ?>"><?php the_title(); ?></a>
                            </h4>

                            <div class="text-search"><?php the_excerpt(); ?></div>

                            <div class="read-more-action">
                                <?php if( $post_permalink != '') {?>
                                <a class="btn primary" href="<?php echo $post_permalink; ?>"
                                    title="Click here to read more">Read More</a>
                                <?php } ?>
                                <span class="reading-duration"><?php echo estimate_reading_time($post_id); ?></span>
                            </div>
                        </div>
                    </div>
                    <?php
                  // Start constructing card HTML
                if ($counter == 1) {
                    echo do_shortcode('[subscribe-form]');
                }
                 $counter ++;
        }
        ?>

                    <?php
        if ($the_query->found_posts < 2) {
            echo ' <div style="grid-column-start: 3;">';
            echo do_shortcode('[subscribe-form]');
            echo '</div>';
        }
        ?>
                </div>

                <div class="show-more">
                    <button id="show-more-results" style="display:none;"
                        class="show-more-btn tp-caption slidelink primary show-more-"
                        title="Click here to load more">Load more</button>

                </div>
                <div class="showing-cat">
                    <p id="postCounter"></p>
                </div>
                <?php
    }else{
?>
                <!-- <h2 class='not-found-heading' style='font-weight:bold;color:#000'>Nothing Found</h2> -->
                <div class="alert alert-info">
                    <p>Sorry, we couldn't find any results matching <?= '"'. $s.'"' ?></p>
                    <div class="search-bar-result-page col-md-4 mt-4">
                        <form role="search" method="get" id="search-form-blog" action="<?php echo home_url('/'); ?>">
                            <input required class="search" id="search-btn" type="text" name="s" placeholder="Search..."
                                maxlength="255" value="">
                            <div class=" icon"><img src="<?= home_url();?>/wp-content/uploads/search-1.svg">
                            </div>
                        </form>
                    </div>
                </div>

                <?php }
// Reset Post Data
wp_reset_postdata(); ?>



            </div>


        </div>
    </div>
</section>
<?php get_footer(); ?>