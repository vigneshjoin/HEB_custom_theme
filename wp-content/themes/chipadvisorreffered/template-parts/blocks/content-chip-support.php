<?php
/**
 * Block Name: Chip Sales Supports 
 *
 * 
*/
    $chipsectionclass           = get_field('section_class');
    $chipSupportTitle           = get_field('support_title');
    $chipSupportDescription     = get_field('support_description');
    $chipSupportButtonText      = get_field('support_button_text');
    $chipSupportButtonLink      = get_field('support_button_link');
    $chipSupportButtonClass     = get_field('support_button_class');
    $chipSupportImage1          = get_field('support_expert_1');
    $chipSupportImage2          = get_field('support_expert_2');
    $chipSupportImage3          = get_field('support_expert_3');
?>
    <section  class="chip-sales <?php echo $chipsectionclass; ?>">
        <div class="container">
            <div class="chip-sales-inner">
                    <div class="support-team">
                        <div class="team-1"> <img alt="team-1" class="" src="<?php echo $chipSupportImage1; ?>"> </div>
                        <div class="team-2"> <img alt="team-2" class="" src="<?php echo $chipSupportImage2; ?>"> </div>
                        <div class="team-3"> <img alt="team-3" class="" src="<?php echo $chipSupportImage3; ?>"> </div>
                    </div>
                        <h3 class="" ><?php echo $chipSupportTitle; ?></h3>
                        <p class="mb-4" ><?php echo $chipSupportDescription; ?></p>
                        <a title="Click here to <?php echo strtolower($chipSupportButtonText); ?>" class=" <?php echo $chipSupportButtonClass; ?> " href="<?php echo $chipSupportButtonLink; ?>"><?php echo $chipSupportButtonText; ?></a>
            </div>            
        </div>
    </section>


    


   