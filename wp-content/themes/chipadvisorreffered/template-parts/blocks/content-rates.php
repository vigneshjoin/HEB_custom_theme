<?php
/**
 * Block Name: Chip rates blocks
 *
 * 
*/
  $ratesHeding = get_field('rates_block_heading');
  $rates = get_field('rates');
  $visible_latest = get_field('visible_latest');
  $interestedLink = get_field('interested_in_more_resources');
  $faq_sheet_URL = ''; 
  $table_main_heading = '';
  ?>
  <!-- Interest rates under the CHIP Reverse Mortgage are competitive -->
<section class="horizontal_tab header-desktop-responsive">
    <div class="container">
      <div class="inner">
      <h3 id="dynamic_heading"></h3>
            <?php
              echo '<ul class="nav nav-tabs">';
                foreach($rates as $index => $rate){
                  $rate_value = $rate['table_main_heading'];
                  $activeCls = '';
                  if($index == 0)
                    $activeCls = 'active';

                  if(isset($rate['tab_heading']) && $rate['tab_heading'] != '')
                    echo '<li class="'. $activeCls.'">';
                    echo '<input type="hidden" class="active_tab_heading" value="'.$rate_value.'">';
                    echo '<button data-toggle="tab" class="rate_current_tab " id="rates-tab-'.$index.'" href="#_'.$index.'">'.$rate['tab_heading'].'</button>';
                    
                    $rate_sheet_URL = '';
                    $fact_sheet_URL = '';
                    $brochure_sheet_URL = '';
                    $FAQ = '';

                    if(isset($rate['rate_sheet_post_id']) && $rate['rate_sheet_post_id'] != ''){
                        $attachment_id = get_post_meta($rate['rate_sheet_post_id'], 'document',true);
                        $rate_sheet_URL = wp_get_attachment_url( $attachment_id );
                    }
                    if(isset($rate['fact_sheet_post_id']) && $rate['fact_sheet_post_id'] != ''){
                        $fact_attachment_id = get_post_meta($rate['fact_sheet_post_id'], 'document',true);
                        $fact_sheet_URL = wp_get_attachment_url( $fact_attachment_id );
                    }
                    if(isset($rate['brochure_sheet_post_id']) && $rate['brochure_sheet_post_id'] != ''){
                        $brochure_attachment_id = get_post_meta($rate['brochure_sheet_post_id'], 'document',true);
                        $brochure_sheet_URL = wp_get_attachment_url( $brochure_attachment_id );
                    }
                    if(isset($rate['faq_sheet_post_id']) && $rate['faq_sheet_post_id'] != ''){
                      $faq_attachment_id = get_post_meta($rate['faq_sheet_post_id'], 'document',true);
                      $faq_sheet_URL = wp_get_attachment_url( $faq_attachment_id );
                  }
                    
                    echo '<input type="hidden" class="current_tab_rate" value="'.$rate_sheet_URL.'">';
                    echo '<input type="hidden" class="current_tab_fact" value="'.$fact_sheet_URL.'">';
                    echo '<input type="hidden" class="current_tab_brochure" value="'.$brochure_sheet_URL.'">';
                    echo '<input type="hidden" class="current_tab_faq" value="'.$faq_sheet_URL.'">';
                    
                    echo '</li>';
                }
              echo '</ul>';


              echo '<div class="tab-content">';

              foreach($rates as $key => $rate){
                if($key == 0 )
                  echo '<div id="_'.$key.'" class="custom-tab-pane tab-pane fade  in active">';
                else
                  echo '<div id="_'.$key.'" class="custom-tab-pane tab-pane fade">';

                echo '<div class="">';

                if(isset($rate['short_code']) && $rate['short_code'] != ''){

                  $short_code = $rate['short_code'];
                  echo do_shortcode('['.$short_code.']');
                }
                echo '  </div>';
                echo '</div>';
              }
              echo '</div>';
            ?>
         </div>
    </div>
    <?php $hide_get_started_rates = get_field('hide_get_started_rates'); 
        if (!$hide_get_started_rates) {
      ?>
    <div class='get-started-rates container'>
        <h3 class="rates-get-started-section">Get Started</h3>
      
        <div class="row business-building-resources-section">
        <div class="col-6 download-sheets">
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
          <hr>
          <div class="col">
            <p class="">Interested in more resources?</p>
            <!-- interested_in_more_resources -->
            <a class="primary" title="Click to learn more" href="<?php echo $interestedLink; ?>">Learn More</a>
          </div>

        </div>
        <div class="col-6 insights-col reading-time-hide">
            <?php
              // echo do_shortcode('[webinar-latest-items order="ASC"]');
              echo do_shortcode('[blogs-items]');
            ?>
        </div>
    </div>
</div>
<?php } ?>


</section>

<!-- Mobile view -->
<?php

echo '<section class="rates horizontal_tab header-mob-responsive" style="display: none;"> <div class="container">';
echo '<h3 id="dynamic_heading">'.$table_main_heading.' </h3> ';
        echo '<div class="accordion" id="accordionOfferTab">';
    echo ' <div class="accordion">';
        foreach($rates as $key => $rate){
          $rate_value = $rate['table_main_heading'];
            $cls = 'accordion-close';
            if($key == 0)
                $cls = 'accordion-open';
                
            echo '
                <div class="accordion-item '.$cls.'">
                <h2 class="accordion-header" id="heading'.$key.'">';
                ?>
                <input type="hidden" class="active_tab_heading" value="<?php echo $rate_value?>" >
                <button  href="javascript:void(0)" class="rate_current_tab mobile-btn chip-offers-btn accordion-button<?php echo $key == 0 ? '' : ' collapsed'; ?>" type="button" data-bs-toggle="collapse" data-bs-target="#collapse<?php echo $key; ?>" aria-expanded="<?php echo $key == 0 ? 'true' : 'false'; ?>" aria-controls="collapse<?php echo $key; ?>" id="rates-tab-<?php echo $key;?>">
                        <?php 
                            echo $rate['tab_heading']; 

                            $rate_sheet_URL = '';
                            $fact_sheet_URL = '';
                            $brochure_sheet_URL = '';
                            $FAQ = '';

                            if(isset($rate['rate_sheet_post_id']) && $rate['rate_sheet_post_id'] != ''){
                                $attachment_id = get_post_meta($rate['rate_sheet_post_id'], 'document',true);
                                $rate_sheet_URL = wp_get_attachment_url( $attachment_id );
                            }
                            if(isset($rate['fact_sheet_post_id']) && $rate['fact_sheet_post_id'] != ''){
                                $fact_attachment_id = get_post_meta($rate['fact_sheet_post_id'], 'document',true);
                                $fact_sheet_URL = wp_get_attachment_url( $fact_attachment_id );
                            }
                            if(isset($rate['brochure_sheet_post_id']) && $rate['brochure_sheet_post_id'] != ''){
                                $brochure_attachment_id = get_post_meta($rate['brochure_sheet_post_id'], 'document',true);
                                $brochure_sheet_URL = wp_get_attachment_url( $brochure_attachment_id );
                            }
                            if(isset($rate['faq_sheet_post_id']) && $rate['faq_sheet_post_id'] != ''){
                              $faq_attachment_id = get_post_meta($rate['faq_sheet_post_id'], 'document',true);
                              $faq_sheet_URL = wp_get_attachment_url( $faq_attachment_id );
                          }
                            
                            echo '<input type="hidden" class="current_tab_rate" value="'.$rate_sheet_URL.'">';
                            echo '<input type="hidden" class="current_tab_fact" value="'.$fact_sheet_URL.'">';
                            echo '<input type="hidden" class="current_tab_brochure" value="'.$brochure_sheet_URL.'">';
                            echo '<input type="hidden" class="current_tab_faq" value="'.$faq_sheet_URL.'">';

                        ?>
                </button>
                </h2>
                <div class=" ">
                  <div id="collapse<?php echo $key; ?>" class="accordion-collapse collapse<?php echo $key == 0 ? ' show' : ''; ?>" aria-labelledby="heading<?php echo $key; ?>" data-bs-parent="#accordionExample">
                      <div class="accordion-body">
                          <?php
                              if(isset($rate['short_code']) && $rate['short_code'] != ''){

                                $short_code = $rate['short_code'];
                                echo do_shortcode('['.$short_code.']');
                              }
                          ?>
                      </div>
                  </div>
                </div>
            </div>
            <?php
        }
    echo '</div></div></div>';
     $hide_get_started_rates = get_field('hide_get_started_rates'); 
      if (!$hide_get_started_rates) {
      ?>
      <div class="container get-started-rates">
    <div class='row mobile_view'>
      <div class="col-12 get-start-section">
        <h3 class="rates-get-started-section">Get Started</h3>
      </div>
        
      <div class="col-12  get-start-section">
          <div class="">
            <p class="col">Rate Sheet</p>
            <a class="secondary rate-sheet-download-btn" href="" target="_blank">Download</a>
          </div>
          <div class="col">
            <p class="">Fact Sheet</p>
            <a class="secondary fact-sheet-download-btn" href="" target="_blank">Download</a>
          </div>
          <div class="col">
            <p class="">Brochure</p>
            <a class="secondary brochure-sheet-download-btn" target="_blank" href="">Download</a>
          </div>
          <div class="col">
            <p class="">FAQs</p>
            <a class="secondary faq-sheet-download-btn" target="_blank" href="">Download</a>
          </div>
          <hr>
          <div class="col learn">
            <p class="">Interested in more resources?</p>
            <a class="primary" title="Click to here learn more" href="<?php echo $interestedLink; ?>">Learn More</a>
          </div>
      </div>
      
      <div class="insights-col reading-time-hide">
          <?php
          
          echo do_shortcode('[blogs-items]');
          ?>
      </div>

    </div>
      </div>
      <?php } ?>
      </div>

      <?php
echo '</section>';

