<div class=" col-md-4" id="fi-sidebar">
    <div class="sales-expert-frm">
    <section class="chip-sales">

    <?php
        $sectionCls =      get_post_meta(get_the_ID(), 'block_sidebar_section_class',true);
        $attachment_id1 =     get_post_meta(get_the_ID(), 'block_sidebar_support_expert_1',true);
        $expert_1 =  wp_get_attachment_url($attachment_id1);

        $attachment_id2 =      get_post_meta(get_the_ID(), 'block_sidebar_support_expert_2',true);
        $expert_2 =  wp_get_attachment_url($attachment_id2);

        $attachment_id3 =     get_post_meta(get_the_ID(), 'block_sidebar_support_expert_3',true);
        $expert_3 =  wp_get_attachment_url($attachment_id3);

        $support_title =     get_post_meta(get_the_ID(), 'block_sidebar_support_title',true);
        $support_des =     get_post_meta(get_the_ID(), 'block_sidebar_support_description',true);
        $supportBtnText =     get_post_meta(get_the_ID(), 'block_sidebar_support_button_text',true);
        $supportBtnLink =     get_post_meta(get_the_ID(), 'block_sidebar_support_button_link',true);
        $supportBtnCls =     get_post_meta(get_the_ID(), 'block_sidebar_support_button_class',true);
    ?>
        <div class="<?php echo $sectionCls ;?>">
            <div class="chip-sales-inner">
                <div class="support-team">
                <div class="team-1"> <img decoding="async" alt="team-1" class="" src="<?php echo $expert_1; ?>"> </div>
                <div class="team-2"> <img decoding="async" alt="team-2" class="" src="<?php echo $expert_2; ?>"> </div>
                <div class="team-3"> <img decoding="async" alt="team-3" class="" src="<?php echo $expert_3; ?>"> </div>
                </div>
                <h3 class=""><?php echo $support_title; ?></h3>
                <p class="mb-4"><?php echo $support_des; ?></p>
                <button title="Click here to <?php echo $supportBtnText; ?>" type="button" class="btn btn-primary <?php echo $supportBtnCls; ?>" data-bs-toggle="modal" data-bs-target="#contactfrm"><?php echo $supportBtnText; ?></button>
            </div>
        </div>
    </section>
    </div>
    <div class="subscribe">
    <!-- <button class="">Sign up for updates</button> -->
    <button type="button" class="btn primary" data-bs-toggle="modal" data-bs-target="#subscribe">Sign up for updates</button>
    </div>
</div>




