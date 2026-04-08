<?php
/**
 * Block Name: Fifty Five Banner Top Section
 *
 * This block displays a slider of the latest 5 blog posts with their featured images, titles, and descriptions.
 * It includes a heading and links to the blog posts.
 */
$heading55 = get_field('heading55');
$descriptions55 = get_field('descriptions55');
$image55 = get_field('image55');
$thumbImage = get_field('thumbimage');
$thumbImageVideoUrl = get_field('thumbimagevideourl');
$Autoplay = get_field('autoplay');
// Determine the class for the iframe based on autoplay setting

if (!empty($Autoplay) && strtolower($Autoplay[0]) == 'yes') {
    $popupAutoPlayClass = 'autoplay';
} else {
    $popupAutoPlayClass = '';
}


?>
<section class="hero-banner dark-green-bg white-bg-content blog-banner fifty-five-banner-top-section">
    <main class="main category-page">
        <div class="wp-block-group banner-section-fiftyfive">
            <div class="wp-block-group__inner-container">
                <div class="wp-block-columns container">
                    <div class="wp-block-column">
                        <figure class="wp-block-image size-full">
                            <img fetchpriority="high" decoding="async" width="1384" height="695" src="<?php echo $image55; ?>" alt="" class="left-side-image" sizes="(max-width: 1384px) 100vw, 1384px">
                        </figure>
                    </div>
                    <div class="wp-block-column">
                        <h2 class="wp-block-heading top-section-title"><?php echo $heading55; ?></h2>
                        <p class="top-section-des"><?php echo $descriptions55; ?>
                        </p>
                    </div>
                    <div class="wp-block-column">
                        <div id="" class="popup_block wp-block-image">
                            <figure class="aligncenter cs-banner-popup size-large">
                                <a class="popup_window" data-bs-toggle="modal" data-bs-target="#popup_modal-block" title="BannerYouTubeThumbnail_480x262-rev" href="#">
                                    <img decoding="async" width="480" height="262" src="<?php echo $thumbImage; ?>" class="right-attachment-large size-large <?php echo $popupAutoPlayClass; ?>" alt="">
                                </a>
                            </figure>
                        </div>

                        <div class="modal fade" id="popup_modal-block" tabindex="-1" aria-labelledby="modalTitle55" style="display: none;" aria-hidden="true">
                            <div class="modal-dialog modal-lg modal-dialog-centered" style="pointer-events: initial;">
                                <div class="modal_box_content position-relative">
                                    <button type="button" class="btn-close position-absolute top-0 end-0 m-3" data-bs-dismiss="modal" aria-label="Close"></button>
                                    <h2 id="modalTitle55" class="visually-hidden"><?php echo $heading55 ?></h2>
                                    <iframe width="700" height="350" title="55 &amp; Better | Real Customers, Real Stories" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen data-src="<?php echo $thumbImageVideoUrl; ?>" src="<?php echo $thumbImageVideoUrl; ?>" ></iframe>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </main>
</section>

<script type="text/javascript">
    // Handle the click event for the popup window
    jQuery(document).ready(function($) {
        // Only trigger the click on first page load, not on subsequent modal opens
        if (!sessionStorage.getItem('autoplayClicked')) {
            jQuery(".autoplay").first().trigger('click');
            sessionStorage.setItem('autoplayClicked', 'true');
        }
    })

    jQuery('#popup_modal-block').on('hidden.bs.modal', function (e) {
        var $iframe = jQuery(this).find('iframe');
        if ($iframe.length) {
            var src = $iframe.attr('src');
            $iframe.attr('src', src); // Reset src to stop the video
        }
    });
</script>