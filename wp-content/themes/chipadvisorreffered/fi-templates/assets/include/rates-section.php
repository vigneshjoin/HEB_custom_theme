<div class="get-started-section business-building-resources-section" id="get-start-section-sheets" style="display:none;">
    <div class='get-started-rates'>
        <h3><?php echo $rates_block_heading; ?></h3>
        <div class="row">
            <div class="col-md-6 download-sheets">
                <div class="col">
                <p class="">Rate Sheet</p>
                <a class="secondary rate-sheet-download-btn" href="" target="_blank" title="Click here to download" >Download</a>
                </div>
                <div class="col">
                <p class="">Fact Sheet</p>
                <a class="secondary fact-sheet-download-btn" href="" target="_blank" title="Click here to download" >Download</a>
                </div>
                <div class="col">
                <p class="">Brochure</p>
                <a class="secondary brochure-sheet-download-btn" target="_blank" title="Click here to download" href="">Download</a>
                </div>
                <div class="col">
                <p class="">FAQs</p>
                <a class="secondary faq-sheet-download-btn" target="_blank" title="Click here to download" href="">Download</a>
                </div>
                <div class="col">
                <p class="">Interested in more resources?</p>
                <a class="primary" title="Click to Learn More" href="<?php echo home_url().'/'. $interested_in_more_resources; ?>/">Learn More</a>
                </div>
            </div>
            <div class="col-md-6 insights-col reading-time-hide">
                <?php
                echo do_shortcode('[blogs-items order="DESC"]');
                ?>
            </div>
        </div>
    </div>
</div>