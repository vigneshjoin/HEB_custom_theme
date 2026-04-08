<?php

/**
 * Event Form
 */
function event_form_shortcode()
{
   ob_start();
?>
  
   <div class="top_wrapper">
      <!-- check if side menu in responsive is enabled-->
      <!-- .header -->
      <section id="content" class="composer_content" style="background-color:#ffffff;">

         <div id="fws_65264cfb65966" class="wpb_row vc_row-fluid  animate_onoffset row-dynamic-el standard_section    " style="">
            <div style="position: absolute;top: 0;"></div>
            <div class="container  dark">
               <div class="section_clear">
                  <div class="vc_col-sm-12 wpb_column column_container with_padding " style="padding:" data-animation="none" data-delay="">
                     <div class="wpb_wrapper">
                        <div class="wpb_raw_code wpb_content_element wpb_raw_html">
                           <div class="wpb_wrapper">
                              <section class="contact-form">

                                 <div class="container form-wrap">
                                    <div class="container-form ">
                                       <div class="form">
                                          <div class="inner">
                                             <div class="title" id="fill-information">
                                                Please fill in the information below, to learn more about the <span>CHIP Reverse Mortgage</span>
                                                <p class="sub-title">(Fields marked <span class="required">*</span> are mandatory)</p>
                                             </div>
                                             <div id="form-data">
                                             <div class="thank-you" id="event-frm-tq-msg" style="display:none">
                                                <div class="event-form-thank">
                                                   <!-- <div class="title-event">
                                                      Please fill in the information below, to learn more about the <span>CHIP Reverse Mortgage</span>
                                                      <p class="sub-title">(Fields marked <span class="required">*</span> are mandatory)</p>
                                                   </div> -->
                                                   Thank you for your information! The form will reload in a couple seconds.
                                                </div>
                                             </div>


                                                <form method="POST" onsubmit="return false;" enctype="multi-part" id="pardot_form">
                                                   <input type="hidden" name="action" value="pardot_form_submit" >
                                                   <input type="hidden" name="retURL" value="<?php echo home_url(); ?>/thank-you" />
                                                   <input type="hidden" name="oid" value="<?= SF_ORGID ?>">
                                                   <input type=hidden name="recordType" id="recordType" value="<?= SF_RECTYPE ?>" />
                                                   <input type=hidden name="Language__c" id="Language__c" value="<?= SF_LANG ?>" />
                                                   <input type=hidden name="lead_source" id="lead_source" value="Events Form (ACTIVE)" />
                                                   <div class="row client-box">
                                                         <div class="form-field  event_code pd-text">
                                                            <label class="field-label" for="event_code">Event Code <span class="required">*</span></label>
                                                            <div class="input-field">
                                                               <input type="text" name="event_code" id="event_code" value="" tabindex="1" class="text form-control" size="30" maxlength="40" onchange="" onfocus="">
                                                            </div>
                                                         </div>
                                                         <div class="form-field  first_name pd-text     ">
                                                            <label class="field-label" for="name">First Name <span class="required">*</span></label>
                                                            <div class="input-field">
                                                               <input type="text" name="first_name" id="name" value="" class="text form-control" size="30" maxlength="40" onchange="" onfocus="" tabindex="2">
                                                            </div>
                                                         </div>
                                                         <div class="form-field  last_name pd-text     ">
                                                            <label class="field-label" for="name">Last Name <span class="required">*</span></label>
                                                            <div class="input-field">
                                                               <input type="text" name="last_name" id="last_name" value="" class="text form-control" size="30" maxlength="40" onchange="" onfocus="" tabindex="3">
                                                            </div>
                                                         </div>
                                                         <div class="form-field  company pd-text     ">
                                                            <label class="field-label" for="company">Company</label>
                                                            <div class="input-field">
                                                               <input type="text" name="company" id="company" value="" class="text form-control" size="30" maxlength="255" onchange="" onfocus="" tabindex="4">
                                                            </div>
                                                         </div>
                                                         <div class="form-field  email pd-text required required-custom   error ">
                                                            <label class="field-label" for="email">Email <span class="required">*</span></label>
                                                            <div class="input-field">
                                                               <input type="text" name="email" id="email" value="" class="text form-control" size="30" maxlength="255" onchange="" onfocus="" tabindex="5">
                                                            </div>
                                                         </div>
                                                         <div class="form-field  phone pd-text     ">
                                                            <label class="field-label" for="phone">Phone <span class="required">*</span></label>
                                                            <div class="input-field">
                                                               <input type="text" name="phone" id="phone" value="" class="text form-control phone" size="30" maxlength="10" oninput="" tabindex="6">
                                                            </div>
                                                         </div>
                                                         <div class="form-field  phone-ext pd-text     ">
                                                            <label class="field-label" for="phone_ext">Ext</label>
                                                            <div class="input-field">
                                                               <input type="text" name="phone_ext" id="phone_ext" value="" class="text form-control" size="3" maxlength="3" onchange="" onfocus="" tabindex="7">
                                                            </div>
                                                         </div>

                                                        <div class="form-field  zip pd-text   required required-custom   error  ">
                                                            <label class="field-label" for="zip">Business Postal Code<span class="required">*</span></label>
                                                            <div class="input-field">
                                                               <input class="form-control" id="business_postal_code" maxlength="7" name="zip" size="20" type="text" title="Enter a valid postal code" tabindex="8" required oninput="this.value = this.value.toUpperCase(); addSpace(this);"/>
                                                            </div>
                                                         </div>

                                                         <div class="form-field  zip pd-text   required required-custom   error  ">
                                                            <label class="field-label" for="zip">City/Town/Village<span class="required">*</span></label>
                                                            <div class="" id="city_selection" >
                                                               <select aria-required="true" class="form-select hidden form-control" name="city1" id="city-dropdown" aria-label="City / Town / Village Dropdown" style="display:none;"></select>

                                                               <input type="hidden" id="prov" name="prov">

                                                               <input placeholder="City/Town/Village" aria-required="true" type=" text" class="form-control" readonly="" id="place-city" name="city">
                                                               
                                                         </div>
                                                         </div>
                                                     
                                                   </div>
                                                   <div class="form-field submit">
                                                      <label class="field-label"></label>
                                                      <div class="input-field event-sumbit">
                                                         <button class="btn primary" id="submit-btn-event" type="submit"  href="javascript:void(0)" tabindex="9">Submit</button>
                                                      </div>
                                                   </div>
                                                </form>
                                                <!-- <div class="pardot_success_msg">
                                                </div> -->
                                             </div>
                                          </div>
                                       </div>
                                    </div>
                                 </div>
                              </section>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>

      </section>
   </div>
<?php
   return ob_get_clean();
}
// Register the shortcode
add_shortcode('event_form', 'event_form_shortcode');

?>