<?php 



?>
<div class=" col-md-4">
    <?php
        if($expert_sales_meta_value <> 1)
            echo '<div class="sales-expert-frm" style="display: none;">';
        else
            echo '<div class="sales-expert-frm">';
        
    ?>    
        <section class="chip-sales">
            <div class="">
                <div class="chip-sales-inner">
                <div class="support-team">
                    <div class="team-1"> <img decoding="async" alt="team-1" class="" src="<?php echo home_url(); ?>/wp-content/uploads/Home-Page-Expert-Sales-Support-Image.png"> </div>
                    <div class="team-2"> <img decoding="async" alt="team-2" class="" src="<?php echo home_url(); ?>/wp-content/uploads/Home-Page-Expert-Sales-Support-Image-2.png"> </div>
                    <div class="team-3"> <img decoding="async" alt="team-3" class="" src="<?php echo home_url(); ?>/wp-content/uploads/Home-Page-Expert-Sales-Support-Image-3.png"> </div>
                </div>
                <h3 class="">Expert Sales Support</h3>
                <p class="mb-4">Connect with our top-tier sales professionals dedicated to elevating your business with personalized reverse mortgage solutions</p>
                <button title="Click here to let us contact you" type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#contactfrm">Let us contact you</button>
                </div>
            </div>
        </section>
    </div>

    <?php
        if($stay_inform_meta_value <> 1)
            echo '<div class="subscribe" style="display: none;">';
        else
            echo '<div class="subscribe">';
        
    ?>
        <button type="button" class="btn primary" data-bs-toggle="modal" data-bs-target="#subscribe"><?= $stay_inform_CTA_text ?></button>
    </div>
</div>