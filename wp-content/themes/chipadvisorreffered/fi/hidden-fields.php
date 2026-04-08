
<!-- Rates sheet  Start-->
<?php 
   // Rate Sheet
   if(isset($rate_sheet['chip_reverse_mortgage']) && $rate_sheet['chip_reverse_mortgage'] != ''){
       $attachment_id = get_post_meta($rate_sheet['chip_reverse_mortgage'], 'document',true);
       $rate_sheet_URL = wp_get_attachment_url( $attachment_id );
       $rate_sheet['chip_reverse_mortgage'] = $rate_sheet_URL;
   }
   if(isset($rate_sheet['chip_max']) && $rate_sheet['chip_max'] != ''){
       $attachment_id = get_post_meta($rate_sheet['chip_max'], 'document',true);
       $rate_sheet_URL = wp_get_attachment_url( $attachment_id );
       $rate_sheet['chip_max'] = $rate_sheet_URL;
   }
   if(isset($rate_sheet['chip_open']) && $rate_sheet['chip_open'] != ''){
       $attachment_id = get_post_meta($rate_sheet['chip_open'], 'document',true);
       $rate_sheet_URL = wp_get_attachment_url( $attachment_id );
       $rate_sheet['chip_open'] = $rate_sheet_URL;
   }
   if(isset($rate_sheet['income_advantage']) && $rate_sheet['income_advantage'] != ''){
       $attachment_id = get_post_meta($rate_sheet['income_advantage'], 'document',true);
       $rate_sheet_URL = wp_get_attachment_url( $attachment_id );
       $rate_sheet['income_advantage'] = $rate_sheet_URL;
   }
   
   // Fact sheet
   if(isset($fact_sheet['chip_reverse_mortgage']) && $fact_sheet['chip_reverse_mortgage'] != ''){
       $attachment_id = get_post_meta($fact_sheet['chip_reverse_mortgage'], 'document',true);
       $fact_sheet_URL = wp_get_attachment_url( $attachment_id );
       $fact_sheet['chip_reverse_mortgage'] = $fact_sheet_URL;
   }
   if(isset($fact_sheet['chip_max']) && $fact_sheet['chip_max'] != ''){
       $attachment_id = get_post_meta($fact_sheet['chip_max'], 'document',true);
       $fact_sheet_URL = wp_get_attachment_url( $attachment_id );
       $fact_sheet['chip_max'] = $fact_sheet_URL;
   }
   if(isset($fact_sheet['chip_open']) && $fact_sheet['chip_open'] != ''){
       $attachment_id = get_post_meta($fact_sheet['chip_open'], 'document',true);
       $fact_sheet_URL = wp_get_attachment_url( $attachment_id );
       $fact_sheet['chip_open'] = $fact_sheet_URL;
   }
   if(isset($fact_sheet['income_advantage']) && $fact_sheet['income_advantage'] != ''){
       $attachment_id = get_post_meta($fact_sheet['income_advantage'], 'document',true);
       $fact_sheet_URL = wp_get_attachment_url( $attachment_id );
       $fact_sheet['income_advantage'] = $fact_sheet_URL;
   }
   if(isset($brochure_sheet['chip_reverse_mortgage']) && $brochure_sheet['chip_reverse_mortgage'] != ''){
       $attachment_id = get_post_meta($brochure_sheet['chip_reverse_mortgage'], 'document',true);
       $brochure_sheet_URL = wp_get_attachment_url( $attachment_id );
       $brochure_sheet['chip_reverse_mortgage'] = $brochure_sheet_URL;
   }
   if(isset($brochure_sheet['chip_max']) && $brochure_sheet['chip_max'] != ''){
       $attachment_id = get_post_meta($brochure_sheet['chip_max'], 'document',true);
       $brochure_sheet_URL = wp_get_attachment_url( $attachment_id );
       $brochure_sheet['chip_max'] = $brochure_sheet_URL;
   }
   if(isset($brochure_sheet['chip_open']) && $brochure_sheet['chip_open'] != ''){
       $attachment_id = get_post_meta($brochure_sheet['chip_open'], 'document',true);
       $brochure_sheet_URL = wp_get_attachment_url( $attachment_id );
       $brochure_sheet['chip_open'] = $brochure_sheet_URL;
   }
   if(isset($brochure_sheet['income_advantage']) && $brochure_sheet['income_advantage'] != ''){
       $attachment_id = get_post_meta($brochure_sheet['income_advantage'], 'document',true);
       $brochure_sheet_URL = wp_get_attachment_url( $attachment_id );
       $brochure_sheet['income_advantage'] = $brochure_sheet_URL;
   }
   if(isset($faq_sheet['chip_reverse_mortgage']) && $faq_sheet['chip_reverse_mortgage'] != ''){
       $attachment_id = get_post_meta($faq_sheet['chip_reverse_mortgage'], 'document',true);
       $faq_sheet_URL = wp_get_attachment_url( $attachment_id );
       $faq_sheet['chip_reverse_mortgage'] = $faq_sheet_URL;
   }
   if(isset($faq_sheet['chip_max']) && $faq_sheet['chip_max'] != ''){
       $attachment_id = get_post_meta($faq_sheet['chip_max'], 'document',true);
       $faq_sheet_URL = wp_get_attachment_url( $attachment_id );
       $faq_sheet['chip_max'] = $faq_sheet_URL;
   }
   if(isset($faq_sheet['chip_open']) && $faq_sheet['chip_open'] != ''){
       $attachment_id = get_post_meta($faq_sheet['chip_open'], 'document',true);
       $faq_sheet_URL = wp_get_attachment_url( $attachment_id );
       $faq_sheet['chip_open'] = $faq_sheet_URL;
   }
   if(isset($faq_sheet['income_advantage']) && $faq_sheet['income_advantage'] != ''){
       $attachment_id = get_post_meta($faq_sheet['income_advantage'], 'document',true);
       $faq_sheet_URL = wp_get_attachment_url( $attachment_id );
       $faq_sheet['income_advantage'] = $faq_sheet_URL;
   }
?>


<!-- Hidden Fields -->
    <input type="hidden" id="selected-prod" value="0">
    <input type="hidden" id="selected-intrest" value="0">
    <input type="hidden" id="selected-duration" value="0">
    <input type="hidden" id="selected-est-loan-amt-crm" value="0">
    <input type="hidden" id="selected-est-loan-amt-inadv" value="0">
    <input type="hidden" id="selected-est-loan-amt-cm" value="0">
    <input type="hidden" id="selected-est-loan-amt-co" value="0">
    <input type="hidden" id="income_advantage_initialrate" value="0">
    
    <input type="hidden" id="chip_reverse_mortgage-rate" value="<?php echo $rate_sheet['chip_reverse_mortgage']; ?>">
    <input type="hidden" id="chip_max-rate" value="<?php echo $rate_sheet['chip_max']; ?>">
    <input type="hidden" id="chip_open-rate" value="<?php echo $rate_sheet['chip_open']; ?>">
    <input type="hidden" id="income_advantage-rate" value="<?php echo $rate_sheet['income_advantage']; ?>">
    <!-- Rates sheet  END-->
    <!-- Fact sheet  Start-->
    <input type="hidden" id="chip_reverse_mortgage-fact" value="<?php echo $fact_sheet['chip_reverse_mortgage']; ?>">
    <input type="hidden" id="chip_max-fact" value="<?php echo $fact_sheet['chip_max']; ?>">
    <input type="hidden" id="chip_open-fact" value="<?php echo $fact_sheet['chip_open']; ?>">
    <input type="hidden" id="income_advantage-fact" value="<?php echo $fact_sheet['income_advantage']; ?>">
    <!-- Fact sheet  END-->
    <!-- Brochure  sheet  Start-->
    <input type="hidden" id="chip_reverse_mortgage-brochure" value="<?php echo $brochure_sheet['chip_reverse_mortgage']; ?>">
    <input type="hidden" id="chip_max-brochure" value="<?php echo $brochure_sheet['chip_max']; ?>">
    <input type="hidden" id="chip_open-brochure" value="<?php echo $brochure_sheet['chip_open']; ?>">
    <input type="hidden" id="income_advantage-brochure" value="<?php echo $brochure_sheet['income_advantage']; ?>">
    <!-- Brochure  sheet  END-->
    <!-- FAQ  sheet  Start-->
    <input type="hidden" id="chip_reverse_mortgage-faq" value="<?php echo $faq_sheet['chip_reverse_mortgage']; ?>">
    <input type="hidden" id="chip_max-faq" value="<?php echo $faq_sheet['chip_max']; ?>">
    <input type="hidden" id="chip_open-faq" value="<?php echo $faq_sheet['chip_open']; ?>">
    <input type="hidden" id="income_advantage-faq" value="<?php echo $faq_sheet['income_advantage']; ?>">


    <input type="hidden" id="finalResIncomeInput">
    <input type="hidden" id="popup-tbl-status" value="0">
<!-- Hidden Fields -->