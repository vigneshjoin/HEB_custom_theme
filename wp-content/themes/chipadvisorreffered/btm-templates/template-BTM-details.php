<?php
   /**
    * Template Name: BDM Details
    */
   
   get_header();
  

   $first_name          = get_post_meta($post->ID, 'first_name', TRUE); 
   $last_name           = get_post_meta($post->ID, 'last_name', TRUE); 
   $position            = get_post_meta($post->ID, 'position', TRUE); 
   $telephone           = get_post_meta($post->ID, 'telephone', TRUE); 
   $mobile           = get_post_meta($post->ID, 'mobile', TRUE); 
   $fax                 = get_post_meta($post->ID, 'fax', TRUE);  
   $email_id            = get_post_meta($post->ID, 'email', TRUE); 
   $twitter             = get_post_meta($post->ID, 'twitter', TRUE); 
   $linkedin            = get_post_meta($post->ID, 'linkedin', TRUE); 
   $corporate_address   = get_post_meta($post->ID, 'corporate_address', TRUE); 
   $picture             =  wp_get_attachment_url( get_post_thumbnail_id($post->ID) );
   $post_content        = $post->post_content;

    

   $aboutTitle   = get_post_meta($post->ID, 'about_title', TRUE); 
   $aboutDesc   = get_post_meta($post->ID, 'about_description', TRUE); 
   $aboutPoints   = get_field('about_points');
   $aboutImage   = wp_get_attachment_url(get_post_meta($post->ID, 'image', TRUE));

   $obligationsTitle  = get_post_meta($post->ID, 'your_obligations_title', TRUE); 
   $obligationsDesc  = get_post_meta($post->ID, 'your_obligations_descriptions', TRUE); 
   
   $partnersTitle  = get_post_meta($post->ID, 'partners_title', TRUE); 
   $partnersDesc  = get_post_meta($post->ID, 'partners_description', TRUE); 
   $partnersPoints  = get_field('partners_poits'); 
   $PartnersImage   = wp_get_attachment_url(get_post_meta($post->ID, 'partners_images', TRUE)); 
      
?>
    
    <div class="top_wrapper">
   <span class="slider-img" style="background-image:url('<?php echo $picture; ?>');"></span>
   <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" crossorigin="anonymous">
   <script src="https://cdn.jsdelivr.net/jquery.validation/1.16.0/jquery.validate.min.js"></script>
   <script src="https://cdn.jsdelivr.net/jquery.validation/1.16.0/additional-methods.min.js"></script>
   
   
   <!-- <ul id="floatnav" class="fixed side-span-show">
      <li id="bluenav">
         <a href="javascript:void(0)">
            <span class="icon"> <img src="<?php echo home_url('wp-content/themes/chipadvisorreffered/assets/images/navbar.svg'); ?>"> </span>
            <span class="side-span">JUMP TO</span>
         </a>
      </li>
      <li>
         <a href="javascript:void(0)" selector="#about" class="scroll">
         <span class="icon"> <img src="<?php echo home_url('wp-content/themes/chipadvisorreffered/assets/images/user.svg'); ?>"> </span>
            <span class="side-span scrol-section">About <?php echo $first_name; ?></span>
         </a>
      </li>
      <li>
         <a href="javascript:void(0)" selector="#mortgage" class="scroll">
         <span class="icon"> <img src="<?php echo home_url('wp-content/themes/chipadvisorreffered/assets/images/home.svg'); ?>"> </span>
            <span class="side-span scrol-section">Reverse Mortgages</span></a></li>
      <li><a  href="javascript:void(0)" selector="#contact" class="scroll">
      <span class="icon"> <img src="<?php echo home_url('wp-content/themes/chipadvisorreffered/assets/images/email.svg'); ?>"> </span>
         <span class="side-span scrol-section">Contact <?php echo $first_name; ?></span></a></li>
      <li><a href="javascript:void(0)" selector="#tools" class="scroll">
      <span class="icon"> <img src="<?php echo home_url('wp-content/themes/chipadvisorreffered/assets/images/setting.svg'); ?>"> </span>
         <span class="side-span scrol-section">Partner Tools</span></a></li>

   </ul> -->


   <div class="container container-bdm gktest">
      <div class="col-md-12 col-sm-12 col-xs-12 profile">
         <div class="row">
            <div class="col-md-12 col-sm-12 col-xs-12">
               <div class="row">
                  <div class="col-md-3 col-sm-4 col-xs-6 picture">
                     <div class="profpic" style="background: url('<?php echo $picture; ?>') no-repeat center center;border-radius: 100%;">
                     </div>
                  </div> 
                  <div class="col-md-9 col-sm-8 col-xs-6 name">
                     <h2><?php echo ucfirst($first_name).' '.ucfirst($last_name); ?></h2>
                     <div class="position"><?php echo ucfirst($position); ?></div>
                     <div class="social">
                           <?php 
                              if($twitter != ''){
                                 ?>
                                    <a target="_blank" href="<?php echo $twitter; ?>">
                                       <img src="<?php echo home_url('wp-content/themes/chipadvisorreffered/assets/images/x-twitter.svg'); ?>">
                                    </a>

                              <?php
                              }
                           ?>

                           <?php 
                              if($linkedin != ''){
                                 ?>
                                    <a target="_blank"  href="<?php echo $linkedin; ?>">
                                    <img src="<?php echo home_url('wp-content/themes/chipadvisorreffered/assets/images/linkedin.svg'); ?>">
                                    </a>

                              <?php
                              }else{
                                 ?>
                                    <a target="_blank"  href="https://www.linkedin.com/company/homeequitybank/">
                                    <img src="<?php echo home_url('wp-content/themes/chipadvisorreffered/assets/images/linkedin.svg'); ?>">
                                    </a>

                              <?php
                              }
                           ?>
                        
                     </div>
                  </div>
               </div>
            </div>
         </div>
         <div class="row">
            <div class="col-md-3 col-sm-4 col-xs-12 prof-info">
            <p> <strong> Contact Information</strong></p>
               <table style="width: 100%;">
                  <tbody>
               <?php
                  if($telephone != ''){
                     echo '<tr>
                              <td style="padding-right: 11px; font-size: 14px;">Telephone</td>
                              <td style="font-size: 14px;">'.$telephone.'</td>
                           </tr>';
                  }

                     
                  if($fax != ''){
                     echo '<tr>
                              <td style="padding-right: 11px; font-size: 14px;">Fax</td>
                              <td style="font-size: 14px;">'.$fax.'</td>
                           </tr>';
                  }
                  if($mobile != ''){
                     echo '<tr>
                              <td style="padding-right: 11px; font-size: 14px;">Mobile</td>
                              <td style="font-size: 14px;">'.$mobile.'</td>
                           </tr>';
                  }
                  if($email_id != ''){
                     echo '<tr>
                           <td style="padding-right: 11px; font-size: 14px;">Email</td>
                           <td style="font-size: 14px;"><a href="mailto:'.$email_id.'">'.$email_id.'</a></td>
                        </tr>';
                  }
                        
               ?>
                  </tbody>
               </table>

               <div class="prof-info">
                  <p> <strong> Corporate Address</strong></p>
               </div>
               <p style="font-size: 14px;font-family: inherit; color: #777777;"><?php echo $corporate_address; ?></p>
            </div>
            <div class="col-md-9 col-sm-8 col-xs-12 about" id="about">
               <!-- <h1>About <?php echo ucfirst($first_name); ?></h1> -->
                <br>
               <?php echo $post_content; ?>
            </div>
         </div>



         <div class="row" style="display: none;">
            <div class="col-md-6 col-sm-6 col-xs-12" id="mortgage">
               <h1><?php echo $aboutTitle; ?></h1>
               <div><?php echo $aboutDesc; ?></div>

               <ul class="bullet">
                  <?php
                     foreach($aboutPoints as $item){
                        echo '<li>'.$item['point'].'</li>';
                     }
                  ?>
               </ul>
               <br>
               <p><strong><?php echo $obligationsTitle; ?></strong></p>
               <div><?php echo $obligationsDesc; ?></div>
            </div>

            <div class="col-md-6 col-sm-6 col-xs-12">
               <div class="pull-right mimg">
                  <img src="<?php echo $aboutImage; ?>" alt="" class="img-responsive">
               </div>
            </div>
         </div>
         
         <div class="row">
            <div class="col-md-12 col-sm-12 col-xs-12 cform" id="contact">
               <h1>Contact <?php echo $first_name; ?></h1>
               <!-- Contact Form Integration Starts -->

               <div class="success-msg-refer refer_success_msg" id="frm-msg" style="text-align: center;display: none;" >
                  <div class="success-msg-subscribe-refer">
                     <div class="success-msg-subscribe-form">
                           <button type="button" class="close" data-dismiss="modal" onclick="refreshPage()" aria-label="Close">
                              <span aria-hidden="true">×</span>
                           </button>
                           <div class="">
                              
                              <h2 class="head_h2">Your request has been submitted.</h2>
                           </div>
                     </div>
                  </div>
               </div>

               <div role="form" class="wpcf7 " id="wpcf7-f60-o1" lang="en-US" dir="ltr">
               <!-- <h4 id="frm-msg" style="text-align: center;display: none;" >Your request has been submitted.</h4> -->
                  
               
               
                  <form action="" method="post" class="wpcf7-form d-flex"  id="contact-fr-other-ages" name="contact-form">
                     <div class="col-md-6 col-sm-6 col-xs-12 cgray contact_details">
                        <div class="form-items">
                           <input type="hidden" value="Query for Drew Brown" name="bdm">
                           <input type="hidden" value="sendEmailBDMPagesTemplate" name="action">
                           <input type="hidden" value="<?php echo $first_name; ?>" name="fname">
                           <input type="hidden" value="<?php echo $last_name; ?>" name="lname">
                           <div class="contact_label">Full Name</div>
                           <div class="wpcf7-form-control-wrap full_name">
                              <input required type="text" name="name" id="full-name" value="" size="40" class="input-box wpcf7-form-control wpcf7-text wpcf7-validates-as-required cinput" aria-required="true" aria-invalid="false" required="">
                              <label for="name" generated="true" class="error" style="display: none;"></label>
                           </div>
                        </div>
                        <div class="form-items">
                           <div class="contact_label"> Email Address </div>
                           <div class="wpcf7-form-control-wrap email">
                              <input type="hidden" name="bdmemail" value="<?php echo $email_id; ?>">
                              <input type="email" name="email" id="email" value="" size="40" class="input-box wpcf7-form-control wpcf7-text wpcf7-email wpcf7-validates-as-required wpcf7-validates-as-email cinput" aria-required="true" aria-invalid="false" required="">

                              <label for="email" generated="true" class="error"  style="display: none;"></label>
                           </div>
                        </div>
                        <div class="form-items">
                           <div class="contact_label"> Contact Number </div>
                           <div class="wpcf7-form-control-wrap contact">
                              <input type="text" name="phone" id="phone" value="" size="14" class="wpcf7-form-control wpcf7-text cinput input-box" aria-invalid="false">
                              <label for="phone" generated="true" class="error"  style="display: none;"></label>
                           </div>
                        </div>
                     </div>
                     <div class="col-md-6 col-sm-6 col-xs-12 cwhite contact_message">
                        <div class="form-items">
                           <div class="contact_label">Message</div>
                           <div class="wpcf7-form-control-wrap message">
                              <textarea name="message" cols="40" id="msg" rows="10" class="wpcf7-form-control wpcf7-textarea" aria-invalid="false"></textarea>
                           </div>
                        </div>
                       
                     </div>

                        <div class="bdm-profile cta-section ">
                            <div class="bdm-profile-discloser">
                                 <p class="legal-text-disclosure">Please review our <a href="<?php echo HEB_SITE_URL; ?>privacy/" target="_blank" style="text-decoration: underline;">privacy policy</a> for details on how we handle and use your personal information.</p>
                           </div>

                           <div class="bdm-profile-cta mb-2">
                              <input type="submit" value="SUBMIT" id="submit-btn" class="wpcf7-form-control wpcf7-submit btnblue">
                           </div>
                        </div>

                     <div style="clear:both;"></div>
                  </form>
               </div>
               <!-- Contact Form Integration Ends -->
               
               
            </div>
         </div>
         <div class="row" style="display: none;">
            <div class="col-md-7 col-sm-7 col-xs-12" id="tools">
               <h1><?php echo $partnersTitle; ?></h1>
               <div><?php echo $partnersDesc; ?></div>
               <ul class="bullet">
                  <?php
                     foreach($partnersPoints as $item){
                        echo '<li>'.$item['point'].'</li>';
                     }
                  ?>
               </ul>
            </div>
            <div class="col-md-5 col-sm-5 col-xs-12">
               <div class="pull-right mimg">
                  <img src="<?php echo $PartnersImage; ?>" alt="" class="img-responsive">
               </div>
            </div>
         </div>
         <div class="row" style="display: none;">
            <div class="col-md-3 col-sm-3 col-xs-6 tools">

               <a href="<?php echo home_url(); ?>/financial-illustration-calculator/" ><img src="<?php echo home_url('wp-content/themes/chipadvisorreffered/assets/images/calculator.png'); ?>" alt="" class="img-responsive"></a>
            </div>
            <div class="col-md-3 col-sm-3 col-xs-6 tools">
               <a href="<?php echo home_url(); ?>/rates/"><img src="<?php echo home_url('wp-content/themes/chipadvisorreffered/assets/images/percent.png'); ?>" alt="" class="img-responsive"></a>
            </div>
            <div class="col-md-3 col-sm-3 col-xs-6 tools">
               <a href="<?php echo home_url(); ?>/income-advantage/" ><img src="<?php echo home_url('wp-content/themes/chipadvisorreffered/assets/images/house.png'); ?>" alt="" class="img-responsive"></a>
            </div>
            <div class="col-md-3 col-sm-3 col-xs-6 tools">
               <a href="<?php echo home_url(); ?>/chip-reverse-mortgage/" ><img src="<?php echo home_url('wp-content/themes/chipadvisorreffered/assets/images/briefcase.png'); ?>" alt="" class="img-responsive"></a>
            </div>
         </div>
      </div>
   </div>
</div>







<style>
    /* Thanks popup */
    .success-msg-subscribe-form {
        background-color: var(--dark-green);
        padding: 60px 30px;
        position: relative;
    }
    .success-msg-subscribe-form span {
        font-size: 30px;
        line-height: 20px;
        font-weight: 400;
        position: relative;
        z-index: 999;
        color: #fff;
    }
    .success-msg-subscribe-form button.close {
        position: absolute;
        right: 20px;
        top: 20px;
        border: none;
        background: transparent;
    }
    .success-msg-subscribe-refer {
      width: 90%;
      margin: auto;
      max-width: 400px;
      display: flex;
      height: 100%;
      align-items: center;
    }
    .refer_success_msg {
      position: fixed;
      z-index: 999;
      align-items: center;
      justify-content: center;
      background: rgba(0, 0, 0, 0.7);
      left: 0;
      right: 0;
      top: 0;
      bottom: 0;
    }

    .profile .cform .cgray, .profile .cform .cwhite{
      border: 0 !important;
    }

    #contact-fr-other-ages{
      flex-wrap: wrap;
      border: 1px solid #eee;
      background-color: #fafafa;
      padding: 15px;
    }
    
   .bdm-profile.cta-section {
   width: 100%;
    justify-content: space-between;
    display: flex;
    align-content: center;
    padding: 15px;
    align-items: center;
    grid-gap: 20px;
   }

   .bdm-profile-cta{
   text-align: end;
   margin: 0;
   }
   .bdm-profile-cta input {
      margin-top:0 !important
   }

   @media (max-width: 768px) {
       .bdm-profile.cta-section {
         display: grid;
          grid-template-columns: repeat(1,1fr);
       }
       .bdm-profile-cta {
          text-align: center;
       }
       .bdm-profile-discloser .legal-text-disclosure {
          text-align: center;
       }
   }

    .bdm-profile.cta-section .legal-text-disclosure {
         margin-bottom: 0;
      }
      .bdm-profile.cta-section .bdm-profile-cta.mb-2 {
         margin-bottom: 0 !important;
      }
      .bdm-profile.cta-section .bdm-profile-cta.mb-2 input {
         margin-bottom: 0;
      }
</style>
<!-- custom-other.css -->


<!-- wp-content\themes\chipadvisorreffered\btm-templates\custom-other.css -->
<link rel="stylesheet" href="<?php echo get_home_url(); ?>/wp-content/themes/chipadvisorreffered/btm-templates/custom-other.css">
<?php get_footer(); ?>

<script>

   jQuery("#bluenav").click(function(e){
      
      if(!jQuery("#floatnav").hasClass("side-span-show")){
         jQuery("#floatnav").addClass("side-span-show");
         jQuery(".side-span").show();
         // jQuery('#floatnav').width("17%");
      }else{
         jQuery("#floatnav").removeClass("side-span-show");
         jQuery(".side-span").hide();
         // jQuery('#floatnav').width("4%");
      }
   });
   jQuery.validator.addMethod('patternName', function (value) {
      var patternName = /^[^\d]+$/;
      return patternName.test(value); 
   }, 'Please enter a valid First Name');

    jQuery(function($) {
      
      $(document).ready(function(){
         $(".input-box").val("");
         $("textarea").val("");
         var footer = $('footer');
         var threshold = footer.offset().top - ($(window).height());

         $(window).scroll(function() {
            if ($(window).scrollTop() > threshold) {
               $("#floatnav").hide();
            }else{
               $("#floatnav").show();
            }
         });
         
            
            var imageUrl = "<?php echo home_url('/wp-content/uploads/2023/10/rect.png'); ?>";
            $(".grayline").css('background-image', 'url(' + imageUrl + ')');

            $("#contact-fr-other-ages").validate({
               rules: {
                  name: {
                        required: true,
                        patternName: true,
                  },
                  email: {
                        required: true,
                        email: true
                  },
                  phone: {
                        maxlength: 12,
                        minlength: 10,
                  },
               },
               messages: {
                  name: {
                        required: "Please enter your fullname",
                        patternName: "Please enter a validfullname",
                     },
                  email: "Please enter a valid email address",
                  phone: "Please enter a valid phone number",
               },
               submitHandler: function (form) {
                  mailAjax("<?php echo admin_url( 'admin-ajax.php' ) ?>");
               }
            })
            $(".scrol-section").click(function(){
               
               var landingSection = $(this).parent().attr("selector");
               $('html, body').animate({
                scrollTop: $( landingSection).offset().top - 50
            }, 1000); 
            });
      });

     
      function mailAjax(url){
         // wpcf7-form-control wpcf7-submit btnblue
         jQuery("#submit-btn").prop("disabled", true);
         jQuery("#submit-btn").val('SUBMITTING ...');
         var form = $('#contact-fr-other-ages')[0];
         var data = new FormData(form);
         jQuery.ajax({
            type: "POST",
            url: url,
            data: data,
            processData: false,
            contentType: false,
            cache:false,
            success: function(result) {
               console.info(result,'Mail As been sent ...');
               $("#full-name").val('');
               $("#email").val('');
               $("#phone").val('');
               $("#msg").val('');
               jQuery("#submit-btn").val('SUBMIT');
               // $("#wpcf7-f60-o1").hide();
               $("#frm-msg").show();

               // contact-fr-other-ages
               setTimeout(function(){ 
                     // $("#frm-msg").hide(); 
                     jQuery("#submit-btn").prop("disabled", false);
                  }, 5000);
               // if(url == 'https://go.chipadvisor.ca/l/899541/2020-11-24/8k2l'){
               //    window.location.href = "<?php echo home_url('bdm-thank-you'); ?>";
               // }else{
               //    mailAjax('https://go.chipadvisor.ca/l/899541/2020-11-24/8k2l');
               // }               
            },
            error: function(result) {
                  console.log(result);
                  jQuery("#submit-btn").val('SUBMIT');

            },
         });
      }
    });
    
</script>

<?php
if($twitter =='' && $linkedin == ''){
  // echo '<style>.profile .position{ margin-top: 40px !important; }</style>';
}
?>