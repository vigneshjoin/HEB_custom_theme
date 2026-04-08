<?php
/**
 * Block Name: Key Insights sections 
 * Style sheet : Use style sheet for this block 
 * Path :wp-content\themes\chipadvisorreffered\assets\css\insight-custom-style.css
 * * 
*/
$args = array(
  'post_type' => 'post',
  'posts_per_page' => 3,
  'orderby' => 'date',   
  'order' => 'DESC' 
);
$InsightsLists = new WP_Query($args);

if (is_admin()) {
  echo 'Key Insights sections';
}

?>

  <section class="key-insides-main container">
    <div class="row">

    <?php 
      foreach($InsightsLists->posts as $index => $insight){
          // $image_id = get_post_meta($webinar->ID ,'feature_image', true);
          
          // if($image_id != '')
          //   $image_url = wp_get_attachment_url($image_id,'full');
          // else
          //   $image_url = home_url().'/wp-content/uploads/Image_not_available.png';


            $image_url = (has_post_thumbnail($insight->ID)) ? get_the_post_thumbnail_url($insight->ID) : '/wp-content/uploads/CHIP-HELOC-Downsizing-PT-3-Graphic-for-recording-on-chipadvisor.ca-.jpg';

          ?>
          <div class="col">

          <div class="card">

            <div class="image"> 
              <img src="<?php echo $image_url; ?> " alt="<?php echo $insight->post_title; ?> ">
            </div>
            <div class="card-body">
              <?php 
                $terms = get_the_category($insight->ID);
                // if(count($terms) > 0 && isset($terms[0]) && isset($terms[0]->name)){

                //<a href="'.home_url().'/insights?cat_id='.$terms[0]->slug.'" > </a>
                  echo '<h5 class="card-title"> '.$terms[0]->name.'</h5>';
                // }
              ?>
              <p class="card-text"> <a href="<?php echo get_permalink($insight->ID); ?>"> <?php echo $insight->post_title; ?> </a></p>
            </div>
          </div>
          
        </div>
      <?php } ?>
    </div>
  </section>