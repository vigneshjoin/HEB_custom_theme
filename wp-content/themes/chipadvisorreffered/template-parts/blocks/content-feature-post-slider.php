<?php
/**
 * Block Name: Feature Posts Slider
 * Style sheet : Use style sheet for this block 
 * Path :wp-content\themes\chipadvisorreffered\assets\css\insight-custom-style.css
 */
$postsIDsArray = get_field('section_title');
$sectionTitle = get_field('title');
$postsIDs = [];
if (is_array($postsIDsArray)) {
  foreach ($postsIDsArray as $item) {
    if (isset($item['select_blogs'])) {
      $postsIDs[] = $item['select_blogs'];
    }
  }
}

?>
<section class="feature-posts">
  <div class="section-title"><h4><?php echo $sectionTitle; ?></h4></div>
  <div class="main-section">
    <div class="consumer-insights post-slider">
      
      <?php
      $html = '';
      if (!empty($postsIDs)) :
        foreach ($postsIDs as $post_id) {
          $image_url = get_the_post_thumbnail_url($post_id);
          if (!$image_url) {
            $image_url = home_url() . '/wp-content/uploads/Image_not_available.png';
          }
          $slider_thumbnail_id = get_post_thumbnail_id($post_id);
          $slider_alt_text = get_post_meta($slider_thumbnail_id, '_wp_attachment_image_alt', true);
          if (!$slider_alt_text) {
            $slider_alt_text = esc_attr(get_the_title($post_id));
          }
          $description = !empty(get_post_field('post_content', $post_id)) ? get_post_field('post_content', $post_id) : "--";
          $slider_post_title = get_the_title($post_id);
          $post_permalink = get_permalink($post_id);
          $terms = get_the_category($post_id);
          $category_name = (!empty($terms) && isset($terms[0]->name)) ? $terms[0]->name : '';

          $html .= '<div class="posts-slider-items">
                
            <div class="card">';
          if ($image_url != '') {
            $html .= '<div class="image">
                      <a href="' . esc_url($post_permalink) . '" title="Click here to ' . strtolower(esc_attr($slider_post_title)) . '">
                      <img src="' . esc_url($image_url) . '" alt="' . esc_attr($slider_alt_text) . '">
                        </a>
              </div>';
          }
          $html .= '<div class="card-body">';
          // if ($category_name) {
          //   $html .= '<p class="cat-name">' . esc_html($category_name) . '</p>';
          // }
          if ($slider_post_title) {
            $html .= '<a href="' . esc_url($post_permalink) . '" title="Click here to ' . strtolower(esc_attr($slider_post_title)) . '"><h4 class="card-title">' . esc_html($slider_post_title) . '</h4></a>';
          }
          // if (!empty($description)) {
          //   $html .= '<p class="card-text">' . wp_trim_words($description, 20, '...') . '</p>';
          // }
          // $html .= '<div class="">
          //     <a class="btn primary" target="_blank" href="' . esc_url($post_permalink) . '" title="Click here to read more">Read More</a>
          //   </div>';
          $html .= '</div>
            </div>
          </div>';
        }
      else :
        $html .= esc_html__('Sorry, no posts matched your criteria.');
      endif;
      echo $html;
      ?>
    </div>
  </div>
</section>
