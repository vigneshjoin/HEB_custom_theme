<?php
   /**
    * Template Name: FI update 
   */
   
   get_header();
   
   $rates_block_heading = get_field('rates_block_heading');
   $rate_sheet = get_field('rate_sheet');
   $fact_sheet = get_field('fact_sheet');
   $brochure_sheet = get_field('brochure_sheet');
   $faq_sheet = get_field('faq_sheet');
   $interested_in_more_resources = get_field('interested_in_more_resources');
   $stay_inform_CTA_text = get_field('stay_inform_CTA_text');
   $expert_sales_meta_value = get_field('enable_expert_sales_form');
   $stay_inform_meta_value = get_field('enable_stay_inform_form');

   $FormStatus1 = $expert_sales_meta_value == 1 ? 1 : 0;
   $FormStatus2 = $stay_inform_meta_value == 1 ? 1 : 0;
   $FrmStatus = $FormStatus1 + $FormStatus2;
   $step_1_EHV_hints = get_field('step_1_EHV_hints');
   $step_3_hints     = get_field('step_3_hints');
   
   $steps = [];
   for ($i = 1; $i <= 4; $i++) {
       $steps["step{$i}_title"] = get_field("step{$i}_title");
   }
  
   include "assets/include/hidden-value.php"; 

?>

<link rel="stylesheet" href="<?= CHIP_FI ?>/assets/css/fi.css?ver=<?php echo rand(); ?>">
<link rel="stylesheet" href="<?= CHIP_FI ?>/assets/css/pdf.css?ver=<?php echo rand(); ?>">
<link rel="stylesheet" href="<?= CHIP_FI ?>/assets/css/fi-calculator.css?ver=<?php echo rand(); ?>">
<!-- custom styles -->
   <div class="main-content">
      <?php the_content(); ?>

      <div class="popup hidden" role="dialog" aria-modal="true" data-info-popup>
         <div class="popup-header">
            <div class="infoTitle">Info</div>
            <a href="javascript:void(0);" class="close popup-close-button"><span class="sr-only">Close</span></a>
         </div>
         <div class="popup-content"></div>
      </div>

      <!-- BEGIN: Content  -->
      <div class="container rm-calculator">
         <div class="row">
         <?php if($FrmStatus == 0){
            echo '<div class="col-md-2"></div>';
            } ?>
            <div class="page-container col-md-8">
               <div class="shadow-top calculator-section">
                  <!--Section Started-->
                  <div class="accordion-section">
                     
                     <?php include "assets/include/section1.php";?>
                     <?php include "assets/include/section2.php";?>
                     <?php include "assets/include/section3.php";?>
                     <?php include "assets/include/section4.php";?>
                 
                  </div>
               </div>
            
               <?php include "assets/include/sidebar.php"; ?>
            </div>
            <?php if($FrmStatus == 0){

                  echo '<div class="col-md-2"></div>';
               } ?>

            <?php include "assets/include/rates-section.php"; ?>

         </div>
      </div>
   </div>

<!-- PDF section started -->
<?php 

include "assets/include/r1.php"; 
// include "assets/include/r2.php"; 
include "assets/include/r3.php"; 

?>

<img id="graph-bubble" alt src="<?= CHIP_ASSETS_URI ?>/images/bubble.png" class="hidden" style="display: none;">

<div id="spin-loader" style="display: none;">
   <div class="spin-loader loader"></div>
</div>

<?php include "assets/include/model-box.php"; ?>

<!-- PDF section ended -->
<?php get_footer(); ?>

<script>
   var site_url = "<?= home_url(); ?>";
   $(document).ready(function(){
       $('[data-toggle="tooltip"]').tooltip();
   });
</script>
<!-- jQuery -->
 <!-- fi-templates -->
<script src="<?= CHIP_FI ?>/assets/js/jquery.validate.js?ver=<?php echo rand(); ?>"></script>
<script src="<?= CHIP_FI ?>/assets/js/additional-methods.min.js?ver=<?php echo rand(); ?>"></script>
<script src="<?= CHIP_FI ?>/assets/js/jquery-ui.min.js?ver=<?php echo rand(); ?>"></script>
<script src="<?= CHIP_FI ?>/assets/js/autoNumeric.js?ver=<?php echo rand(); ?>"></script>
<script src="<?= CHIP_FI ?>/assets/js/jspdf.js?ver=<?php echo rand(); ?>"></script>
<script src="<?= CHIP_FI ?>/assets/js/open-sans.pdf-font.js?ver=<?php echo rand(); ?>"></script>
<script src="<?= CHIP_FI ?>/assets/js/rmlibrary.js?ver=<?php echo rand(); ?>"></script>
<!-- Define variables -->

<!-- FI define JS -->
<script src="<?= CHIP_FI ?>/assets/js/define.js?ver=<?php echo rand(); ?>"></script>
<script src="<?= CHIP_FI ?>/assets/js/validator.js?ver=<?php echo rand(); ?>"></script>
<script src="<?= CHIP_FI ?>/assets/js/helper.js?ver=<?php echo rand(); ?>"></script>

<script src="<?= CHIP_FI ?>/assets/js/fi-common.js?ver=<?php echo rand(); ?>"></script>
<script src="<?= CHIP_FI ?>/assets/js/fi-pdf.js?ver=<?php echo rand(); ?>"></script>
<script src="<?= CHIP_FI ?>/assets/js/fi-graph.js?ver=<?php echo rand(); ?>"></script>
<script src="<?= CHIP_FI ?>/assets/js/fi-calculation.js?ver=<?php echo rand(); ?>"></script>
<script src="<?= CHIP_FI ?>/assets/js/fi-define.js?ver=<?php echo rand(); ?>"></script>

<!-- FI define JS -->


<script src="<?= CHIP_FI ?>/assets/js/fi-custom.js?ver=<?php echo rand(); ?>"></script>
<script src="<?= CHIP_FI ?>/assets/js/inline.js?ver=<?php echo rand(); ?>"></script>
<link rel="stylesheet" href="<?php echo CHIP_FI; ?>/assets/css/inline.css" >