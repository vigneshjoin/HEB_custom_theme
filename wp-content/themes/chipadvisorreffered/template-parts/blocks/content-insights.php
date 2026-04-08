<?php
/**
 * Block Name: Insights section
 *
 * 
*/
if (is_admin()) {
  echo 'Shows latest Blogs lists';
}
?>
<section class="webinar">
  <div class="">
    <?php echo do_shortcode('[blogs-latest-items]'); ?> 
  </div>
</section>