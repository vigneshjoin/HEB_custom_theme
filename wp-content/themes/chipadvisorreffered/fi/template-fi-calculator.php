<?php
   /**
    * Template Name: Final - FI Calculator Version 2
    */
   
   get_header();
   
   $rates_block_heading = get_field('rates_block_heading');
   $rate_sheet = get_field('rate_sheet');
   $fact_sheet = get_field('fact_sheet');
   $brochure_sheet = get_field('brochure_sheet');
   $faq_sheet = get_field('faq_sheet');
   $interested_in_more_resources = get_field('interested_in_more_resources');

   include_once "hidden-fields.php";
?>

<!-- custom styles sheet -->
<link rel="stylesheet" href="<?= CHIP_DIR_URI ?>/fi/css/custom-fi.css">
<link rel="stylesheet" href="<?= CHIP_DIR_URI ?>/fi/css/pdf-style.css">
<!-- custom styles sheet -->


<div class="main-content fi-calculator-page">
   <?php the_content(); ?>

   <div class="container rm-calculator">
        <div class="row">
            <div class="page-container  col-md-8">
                <?php
                    include_once "sections.php";
                ?>
            </div>

            <?php
                include_once "sidebar.php";
                include_once "get-started.php";
            ?>

        </div>
   </div>
</div>

<?php
include_once "popup.php";


?>



<div id="spin-loader" style="display: none;">
   <div class="spin-loader loader"></div>
</div>


<?php get_footer(); ?>

<!-- CDN -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.4.0/jspdf.umd.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.21/jspdf.plugin.autotable.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/require.js/2.3.6/require.min.js"></script>

<!-- lib -->
<script src="<?= CHIP_DIR_URI ?>/fi/js/functions.js"></script>
<script src="<?= CHIP_DIR_URI ?>/fi/js/valid-rule.js"></script>
<script src="<?= CHIP_DIR_URI ?>/fi/js/common-function.js"></script>
<script src="<?= CHIP_DIR_URI ?>/fi/js/autoNumeric.js"></script>
<script src="<?= CHIP_DIR_URI ?>/fi/js/rmlibrary.js"></script>
<!-- lib -->

 <!--custom Javascript  -->
<script src="<?= CHIP_DIR_URI ?>/fi/js/custom-validation-fi.js"></script>
<script src="<?= CHIP_DIR_URI ?>/fi/js/lib.js"></script>
<script src="<?= CHIP_DIR_URI ?>/fi/js/graph.js"></script>
<script src="<?= CHIP_DIR_URI ?>/fi/js/click-event.js"></script>
 <!--custom Javascript  -->


 
<!-- CDN -->



<!-- PDF section  -->
<?php //include 'generate-pdf-design.php'; ?>
<?php include 'pdf-report-1.php'; ?>
<?php include 'pdf-report-2.php'; ?>
<!-- PDF section  -->

<script>
   var site_url = "<?php echo home_url(); ?>";
   var CHIP_ASSETS_URI = "<?php echo CHIP_ASSETS_URI ?>";
   var FINRESULT ;
   var income_advantage_initialrate = 0;
   __rmAmd.require(["main.js"]);



//    Testing code
   $(window).on('load', function(){	
      // ?manualtesting=true
      const urlParams = new URLSearchParams(window.location.search);

      // Check if 'manualtesting' parameter is set to 'true'
      if (urlParams.get('manualtesting') == 'true') {

         $("#age1").val(56);
         $("#gender1").val("m");
         $("#age2").val(79);
         $("#gender2").val("f");
         $("#property-value-for-quote").val("$2,500,000");
         $("#postal-code").val("L1L 1L1");
         $("#home-type").val("A3 - Link Home");
         $("#place-city").val("Oshawa");
         $("#property-value-for-quote-hidden").val("2500000") ;
         $("#sec-1-btn").click();
      }
      

   });
</script>
