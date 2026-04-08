<?php
/**
 * Block Name: Webinar section Home page
 *
 * 
*/
if (is_admin()) {
  echo 'Shows latest Webinars lists';
}
?>
<section class="webinar">
  <div class="">
    <?php echo do_shortcode('[webinar-latest-items]'); ?> 
  </div>
</section>