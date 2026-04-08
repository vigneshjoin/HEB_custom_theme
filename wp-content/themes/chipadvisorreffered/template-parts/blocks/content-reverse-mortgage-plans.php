<?php
/**
 * Block Name: Chip Reverse mortgage plans Section 
 *
 * 
*/

    $chipSupportTitle = get_field('title');
    $chipSupportDescription = get_field('description');
    $chipSupportButtonText = get_field('button_text');
    $chipSupportButtonLink = get_field('button_link');
    $chipSupportButtonClass = get_field('button_class');
    $background_images = get_field('background_images');
?>
    <section  class="chip-sales rm-plans">
        <div class="reverse-mortgage-plans">
          <div class="chip-sales-inner"> 
            <div class="banner-image custom-bg-image"> 
                <input type="hidden" value="<?php echo $background_images; ?> "> 
            </div>             
            <div class="">
                <h3 class=""><?php echo $chipSupportTitle; ?> </h3>
                <p class="mb-4" ><?php echo $chipSupportDescription; ?></p>
                <a title="Click here to <?php echo strtolower($chipSupportButtonText); ?> " class=" <?php echo $chipSupportButtonClass; ?>" href="<?php echo $chipSupportButtonLink; ?>"><?php echo $chipSupportButtonText; ?></a>
            </div>
          </div>
        </div>
    </section>