<?php
/**
 * Block Name: Chip rates Case Study blocks
 *
*/
$main_heading = get_field('case_study_main_heading');
$main_description = get_field('case_study_main_description');
?>
<section class="case-study">
    <div class="container"><div class="case-study-section">
       <?php if ($main_heading != '' || $main_description != '') { ?>
        <div class="case-study-main">
          <?php if ($main_heading != '') { ?>
            <h3><?php echo $main_heading ?></h3>
          <?php } 
           if ($main_description != '') { ?>
          <p><?php echo $main_description ?></p>
        <?php } ?>
        </div>
      <?php } ?> 
        <div id="case_study_slider">
          <?php
              // Check if the repeater field has rows of data
                if (have_rows('case_studies_slider')) :
                  // Loop through the rows of data
                  while (have_rows('case_studies_slider')) : the_row();
                    // Get the sub field values
                    $image = get_sub_field('case_study_image');
                    $heading = get_sub_field('case_study_heading');
                    $description = get_sub_field('case_study_description');
                    $buttonText1 = get_sub_field('case_study_button_text1');
                    $buttonLink1 = get_sub_field('case_study_button_link_1');
                    $buttonText2 = get_sub_field('case_study_button_text2');
                    $buttonLink2 = get_sub_field('case_study_button_link_2');
              ?>
              <?php if ($image != '' || $heading != '' || $description != '' || $buttonText1 != '' || $buttonLink1 != '' || $buttonText2 != '' || $buttonLink2 != '') { ?>
                      <div class="inner d-flex">
                        <?php if ($image != '') { ?>
                        <div class="case-study-image">
                          <img src="<?php echo $image['url']; ?>" alt="<?php echo $heading; ?>">
                        </div>
                        <?php } 
                        if ($heading != '' || $description != '' || $buttonText1 != '' || $buttonLink1 != '' || $buttonText2 != '' || $buttonLink2 != '') { ?>
                        <div class="content-section">
                          <?php if ($heading != '') { ?>
                            <h3 class="sub-heading"><?php echo $heading; ?></h3>
                          <?php } ?>
                          <?php if ($description != '') { ?>
                            <p class="description"><?php echo $description; ?></p>
                          <?php } ?>
                          <div class="cta">
                            <?php if ($buttonText1 != '' || $buttonLink1 != '') { ?>
                              <a title="Click here to <?php echo strtolower($buttonText1); ?>" class="tp-caption slidelink primary" target="_blank" href="<?php echo $buttonLink1; ?>"><?php echo $buttonText1; ?></a>
                            <?php } if ($buttonText2 != '' || $buttonLink2 != '') {?>
                            <a title="Click here to <?php echo strtolower($buttonText2); ?>" class="tp-caption slidelink secondary" target="" href="<?php echo $buttonLink2; ?>"><?php echo $buttonText2; ?></a>
                             <?php } ?>
                          </div>
                        </div>
                      <?php } ?>
                      </div>
                  <?php } ?>    
                  <?php
                  endwhile;
                  else :
                  // no rows found
                endif;
                ?>
              </div>  
    </div></div>
</section>
