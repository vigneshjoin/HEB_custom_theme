<?php
/**
 * Block Name: Featured blog arrow slider
 *
 * This block displays a slider of the latest 5 blog posts with their featured images, titles, and descriptions.
 * It includes a heading and links to the blog posts.
 */
$sliderDetails = get_field('real_customers_and_real_stories');
$slider_heading = get_field('slider_heading');
$block_class = '';
if (isset($block['className']) && !empty($block['className'])) {
    $block_class = esc_attr(' ' . $block['className']);
}

//Real Customers, Real Stories

?>
<section class="hero-banner white-bg-content blog-banner featured-blog-arrow-slider <?= $block_class; ?>">
    <div class="featured-heading container white-content">
        <h1><?= $slider_heading; ?></h1>
    </div>
   <!-- Banner section starts -->
    <div id="banner-btn" class="carousel slide" data-bs-ride="carousel">
        <?php if (!empty($sliderDetails)) { ?>
            <?php foreach ($sliderDetails as $index => $slider_img_detail) { ?>
                <div class="carousel-inner">
                    <div class="carousel-item banner-position">
                        <div class="banner-content">
                            <?php
                            if ($slider_img_detail['title'] != '') { ?>
                                <h3><?php echo $slider_img_detail['title']; ?></h3>
                            <?php }
                            if ($slider_img_detail['description'] != '') { ?>
                                <p><?php echo $slider_img_detail['description']; ?></p>
                            <?php }
                            ?>
                        </div>
                        <?php
                            if ($slider_img_detail['image'] != '') { ?>
                                <div class="banner-image">
                                    <a class="popup_window" data-bs-toggle="modal" data-bs-target="#popup_modal-block-slides" title="BannerYouTubeThumbnail_480x262-rev" href="#" yt-link="<?php echo $slider_img_detail['youtube_url']; ?>">
                                        <img decoding="async" src="<?php echo $slider_img_detail['image'] ?>"
                                        alt="page banner showcasing" class="d-block hero-img" style="width:100%">
                                    </a>
                                </div>
                        <?php } ?>
                    </div>
                </div>
            <?php } ?>
        <?php } ?>
    </div>
</section>

<div class="popup-section">
    <div class="modal fade popup_modal" id="popup_modal-block-slides" tabindex="-1" aria-labelledby="modalTitle55" style="display: none;" aria-hidden="true">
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

        $("#popup_modal-block-slides .btn-close").on("click", function() {
            var $iframe = $("#popup_modal-block-slides iframe");
            $iframe.attr("src", ""); // Reset the src to stop the video
        });

        $(".popup_window").on("click", function() {
            var ytLink = $(this).attr("yt-link");
            var $iframe = $("#popup_modal-block-slides iframe");
            $iframe.attr("src", ytLink); // Set the src to the YouTube link
        });

        $('#banner-btn').slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            dots: true,
            arrows: true,
            prevArrow: '<button type="button" class="slick-prev custom-arrow"><span>&lt;</span></button>',
            nextArrow: '<button type="button" class="slick-next custom-arrow"><span>&gt;</span></button>',
            autoplay: false,
            autoplaySpeed: 5000,
            infinite: true,
            pauseOnHover: false,
            swipe: false,
            draggable: false,
            responsive: [
                {
                    breakpoint: 767,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1,
                        dots: true,
                        arrows: true,
                        swipe: true,
                        draggable: true
                    }
                }
            ]
        });
    });

    // Reset the iframe src when the modal is closed to stop the video
    // This is to ensure that the video stops playing when the modal is closed
    jQuery('.popup_modal').on('hidden.bs.modal', function (e) {
        var $iframe = jQuery(this).find('iframe');
        if ($iframe.length) {
            var src = $iframe.attr('src');
            $iframe.attr('src', src); // Reset src to stop the video
        }
    });
</script>