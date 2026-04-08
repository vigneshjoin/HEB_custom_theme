<?php
/**
 * Block Name: block sidebar
 *
 * 
*/
    $Sidebarsectionclass           = get_field('block_sidebar_section_class');
    $SidebarSupportTitle           = get_field('block_sidebar_support_title');
    $SidebarSupportDescription     = get_field('block_sidebar_support_description');
    $SidebarSupportButtonText      = get_field('block_sidebar_support_button_text');
    $SidebarSupportButtonLink      = get_field('block_sidebar_support_button_link');
    $SidebarSupportButtonClass     = get_field('block_sidebar_support_button_class');
    $SidebarSupportImage1          = get_field('block_sidebar_support_expert_1');
    $SidebarSupportImage2          = get_field('block_sidebar_support_expert_2');
    $SidebarSupportImage3          = get_field('block_sidebar_support_expert_3');
?>
    <section  class="chip-sales <?php echo $Sidebarsectionclass; ?>">
        <div class="container">
            <div class="chip-sales-inner">
                    <div class="support-team">
                        <div class="team-1"> <img alt="team-1" class="" src="<?php echo $SidebarSupportImage1; ?>"> </div>
                        <div class="team-2"> <img alt="team-2" class="" src="<?php echo $SidebarSupportImage2; ?>"> </div>
                        <div class="team-3"> <img alt="team-3" class="" src="<?php echo $SidebarSupportImage3; ?>"> </div>
                    </div>
                        <h3 class="" ><?php echo $SidebarSupportTitle; ?></h3>
                        <p class="mb-4" ><?php echo $SidebarSupportDescription; ?></p>
                        <button title="Click here to <?php echo strtolower($SidebarSupportButtonText); ?>" data-bs-toggle="modal" data-bs-target="#contactfrm" class=" <?php echo $SidebarSupportButtonClass; ?> " href="<?php echo $SidebarSupportButtonLink; ?>"><?php echo $SidebarSupportButtonText; ?></button>
            </div>            
        </div>
    </section>


    <!-- contact form Modal -->
    <div class="modal fade" id="contactfrm" tabindex="-1" role="dialog" aria-labelledby="contactfrmTitle" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered sidebar-succsess" role="document">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="">Chat with Sales</h5>
                    <button type="button" class="close" data-bs-dismiss="modal" onClick="refreshPage()" aria-label="Close">
                    <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="description container">
                    <small> Thank you for your interest in our services. We will reach out to you shortly to discuss your needs and offer you the best solutions.</small>
                </div>

                <div class="modal-body">
                    <?php echo do_shortcode('[contact-form]'); ?>
                </div>
            </div>
        </div>
    </div>
    <!-- contact form Modal -->

    <!-- subscribe form Modal -->
    <div class="modal fade" id="subscribe" tabindex="-1" role="dialog" aria-labelledby="subscribeTitle" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered" role="document" style="width: 25%;">
        <div class="modal-content subscribe-form">
            <div class="modal-body ">
                <button type="button" class="close" data-bs-dismiss="modal" onClick="refreshPage()" aria-label="Close">
                    <span aria-hidden="true">×</span>
                </button>
                <?php echo do_shortcode('[subscribe-form]'); ?>
            </div>
        </div>
    </div>
    </div>
    <!-- subscribe form Modal -->


   