<?php

/**
 * Refer client Form
 */
function refer_client_form_shortcode()
{
   ob_start();
?>
   <style>
     
      .refere-a-client-cta-section.submit-btn {
         display: grid;
         align-content: center;
         justify-content: left;
         grid-template-columns: 70% 30%;
         padding: 30px;
         align-items: center;
         text-align: left;
      }
      .button-section {
         text-align: end;
         margin: 0;
      }
      .refere-a-client-cta-section.submit-btn button {
         min-width: auto;
      }
      @media (max-width: 991px) {
         .refere-a-client-cta-section.submit-btn {
            grid-template-columns: repeat(1, 1fr);
         }
      }
   </style>

   <form onsubmit="return false;" method="POST" id="referform" autocomplete="off">
      <input type="hidden" name="oid" value="00D1h0000008ka5">
      <input type="hidden" name="action" value="referClientPageForm">
      <input type="hidden" name="retURL" value="<?php echo home_url(); ?>/thank-you" />
      <input type="hidden" name="country_code" id="priority" value="CA">
      <input type="hidden" name="lead_source" value="Web">
      <input type="hidden" name="Campaign_ID" id="Campaign_ID" value="7010g000000mgpBAAQ">
      <input type="hidden" name="Member_Status" value="Arrived Via English Site">
      <input type="hidden" name="00N70000003WUqd" id="00N70000003WUqd" value="Referred">
      <input type="hidden" name="00N70000003WQGy" id="00N70000003WQGy" value="Internet">
      <input type="hidden" name="lead_source" id="lead_source" value="Referral Partner">
      <input type="hidden" name="00N0g0000047tjG" id="00N0g0000047tjG" value="1">
      <input type="hidden" name="00N1h000000FrNJ" id="00N1h000000FrNJ" value="1">
      <input type="hidden" name="00N700000043eQL" id="00N700000043eQL" value="Auto-Route">
      <!-- Form Card 1 Starts -->
      <div class="form-card-box">
         <h4 class="card-heading"><span>1</span>Borrower 1</h4>
         <div class="row client-box">
            <div class="col-xs-12 col-sm-6 ">
               <div class="client-box-col-8">
                  <label class="lblblk" for="first_name">First Name<span class="required">*</span></label>
                  <input class="form-control" id="first_name" maxlength="40" name="first_name" size="20" type="text" tabindex="1" required />
               </div>
               <div class="client-box-col-8">
                  <label class="lblblk" for="phone">Phone<span class="required">*</span></label>
                  <input class="form-control phone" id="phone" maxlength="10" name="phone" size="20" type="text" title="Enter a valid phone number" tabindex="3" required />
               </div>
               <div class="client-box-col-8">
                  <label class="lblblk" for="00N70000003WQHA">Gender</label>
                  <select class="disable-select-one form-control form-select" id="00N70000003WQHA" name="00N70000003WQHA" title="Select gender" tabindex="5">
                     <option value="" selected disabled>Select</option>
                     <option value="M">Male</option>
                     <option value="F">Female</option>
                  </select>
               </div>
               <div class="client-box-col-8">
                  <label class="lblblk" for="00N70000003WQH0">Marital Status</label>
                  <select class="disable-select-one form-control form-select" id="00N70000003WQH0" name="00N70000003WQH0" title="Select marital status" tabindex="7">
                     <option value="" selected disabled>Select</option>
                     <option value="Never Married">Never Married</option>
                     <option value="Married">Married</option>
                     <option value="Common Law">Common Law</option>
                     <option value="Separated">Separated</option>
                     <option value="Divorced">Divorced</option>
                     <option value="Widowed">Widowed</option>
                  </select>
               </div>

            </div>
            <div class="col-xs-12 col-sm-6">
               <div class="client-box-col-8">
                  <label class="lblblk" for="last_name">Last Name<span class="required">*</span></label>
                  <input class="form-control" id="last_name" maxlength="80" name="last_name" size="20" type="text" tabindex="2" required />
               </div>

               <div class="client-box-col-8">
                  <label class="lblblk" for="email">Email<span class="optional"></span></label>
                  <input class="form-control" id="email" maxlength="80" name="email" size="20" type="text" tabindex="4" />
               </div>
               <div class="client-box-col-8">
                  <label class="lblblk">Date of Birth</label>
                  <span class="dateInput dateOnlyInput">
                     <input class="form-control" id="DateOfBirth" readonly name="00N70000003WQGv" type="text" placeholder="MM/DD/YYYY" data-date-format="mm/dd/yy" title="Please enter correct format MM/DD/YYYY" tabindex="6" />
                  </span>
                  <!--  <span id="error-datepic">Please enter correct format MM/DD/YYYY</span> -->
               </div>

            </div>
         </div>
      </div>
      <!-- Form Card 2 Starts -->
      <div class="form-card-box second-box">
         <h4 class="card-heading"><span>2</span>Borrower 2</h4>
         <!-- <span id="flip">Borrower 2 (Optional) <span id="close" class="">+</span></span> -->
         <div class="radio-card2">
            <label class="lblblk">Is there an additional borrower?</label>
            <br />
            <div class="new-partner-radio">
               <input type="radio" name="toggle" id="toggleYes" class="toggle-radio" value="yes" tabindex="8">Yes
               <input type="radio" name="toggle" id="toggleNo" class="toggle-radio" value="no" tabindex="9" >
               No
            </div>
         </div>

         <div class="row client-box" id="panel">
            <div class="col-xs-12 col-sm-6 ">
               <div class="client-box-col-8">
                  <label class="lblblk" for="first_name_2">First Name<span class="required">*</span></label>
                  <input class="form-control" id="first_name_2" maxlength="40" name="first_name_2" size="20" type="text" tabindex="10">
               </div>
               <div class="client-box-col-8">
                  <label class="lblblk" for="phone">Phone<span class="required">*</span></label>
                  <input class="form-control phone" id="phone_2" maxlength="10" name="phone_2" size="20" type="text" required title="Enter a valid phone number" tabindex="12">
               </div>

               <div class="client-box-col-8">
                  <label class="lblblk" for="00N70000003WQHA_2">Gender</label>
                  <select class="disable-select-one form-control form-select" id="00N70000003WQHA_2" name="00N70000003WQHA_2" title="Select gender" tabindex="14" >
                     <option value="" selected disabled>Select</option>
                     <option value="M">Male</option>
                     <option value="F">Female</option>
                  </select>
               </div>
               <div class="client-box-col-8">
                  <label class="lblblk" for="00N70000003WQH0">Marital Status</label>
                  <select class="disable-select-one form-control form-select" id="00N70000003WQH0_2" name="00N70000003WQH0_2" title="Select marital status" tabindex="16" >
                     <option value="" selected disabled>Select</option>
                     <option value="Never Married">Never Married</option>
                     <option value="Married">Married</option>
                     <option value="Common Law">Common Law</option>
                     <option value="Separated">Separated</option>
                     <option value="Divorced">Divorced</option>
                     <option value="Widowed">Widowed</option>
                  </select>
               </div>
            </div>
            <div class="col-xs-12 col-sm-6">
               <div class="client-box-col-8">
                  <label class="lblblk" for="last_name_2">Last Name<span class="required">*</span></label>
                  <input class="form-control" id="last_name_2" maxlength="80" name="last_name_2" size="20" type="text" tabindex="11">
               </div>
               <div class="client-box-col-8">
                  <label class="lblblk" for="email_2">Email</label>
                  <input class="form-control" id="email_2" maxlength="80" name="email_2" size="20" type="text" tabindex="13">
               </div>
               <div class="client-box-col-8">
                  <label class="lblblk">Date of Birth</label>
                  <span class="dateInput dateOnlyInput">
                     <input class="form-control" id="DateOfBirth_2" readonly name="00N70000003WQGv_2" type="text" placeholder="MM/DD/YYYY" data-date-format="mm/dd/yy" title="Please enter correct format MM/DD/YYYY" tabindex="15">
                  </span>
                  <!-- <span id="error-datepic">Please enter correct format MM/DD/YYYY</span> -->
               </div>



            </div>
         </div>
      </div>
      <!-- Form Card 3 Starts -->
      <div class="third-box">
         <input type="text" style="display:none;" placeholder="street_number" disabled="true" id="street_number" name="street_number">
         <input type="text" style="display:none;" placeholder="route" disabled="true" id="route" name="route">
         <input type="text" style="display:none;" placeholder="country" disabled="true" id="country" name="country">
         <input style="display:none;" id="locality" disabled="true" />
         <input style="display:none;" id="administrative_area_level_1" disabled="true" />
         <input style="display:none;" id="postal_code" disabled="true" />
         <input style="display:none;" id="country" disabled="true" />
         <input value="" id="post_codeempty" style="display:none;" disabled="true" />
         <div class="form-card-box">
            <h4 class="card-heading"><span>3</span>Property details</h4>
            <div class="row client-box">
               <div class="col-xs-12 col-sm-6 ">
                  <div class="client-box-col-8">
                     <div>
                        <label class="lblblk" for="street">Street</label>
                     </div>
                     <div>
                        <input class="form-control" type="text" name="street" tabindex="17" id="street" onkeyup="geolocate()" />
                     </div>
                  </div>
                  <div class="client-box-col-8">
                     <div>
                        <label class="lblblk" for="state_code">Province</label>
                     </div>
                     <div>
                        <select class="disable-select-one form-control form-select" id="province" name="state_code" title="Select a province" tabindex="19">
                           <option value="" selected disabled>Select</option>
                           <option value="AB">Alberta</option>
                           <option value="BC">British Columbia</option>
                           <option value="MB">Manitoba</option>
                           <option value="NB">New Brunswick</option>
                           <option value="NL">Newfoundland and Labrador</option>
                           <option value="NT">Northwest Territories</option>
                           <option value="NS">Nova Scotia</option>
                           <option value="NU">Nunavut</option>
                           <option value="ON">Ontario</option>
                           <option value="PE">Prince Edward Island</option>
                           <option value="QC">Quebec</option>
                           <option value="SK">Saskatchewan</option>
                           <option value="YT">Yukon</option>
                        </select>
                     </div>
                  </div>
                  <div class="client-box-col-8" required>
                     <div><label class="lblblk">Property Value</label></div>
                     <div class="currency-input">
                        <input class="form-control" id="PropertyValue" maxlength="255" name="00N700000043d2r" size="20" type="text" data-a-sign="$ " tabindex="21" />
                     </div>
                  </div>
                  <div class="client-box-col-8" style="clear:both;">
                     <label class="lblblk">Secured Debt</label>
                     <div class="currency-input">
                        <input class="form-control" id="SecuredDebt" maxlength="255" name="00N700000043d3G" size="20" type="text" tabindex="23">
                     </div>
                  </div>
               </div>
               <div class="col-xs-12 col-sm-6 ">
                  <div class="client-box-col-8">
                     <div>
                        <label class="lblblk" for="city">City</label>
                     </div>
                     <div>
                        <input class="form-control" id="city" maxlength="40" name="city" size="20" type="text" tabindex="18" />
                     </div>
                  </div>

                  <div class="client-box-col-8">
                     <div>
                        <label class="lblblk" for="zip">Postal Code</label>
                     </div>
                     <div>
                        <input class="form-control" id="post_code" maxlength="7" name="zip" size="20" type="text" title="Enter a valid postal code"  oninput="this.value = this.value.toUpperCase(); addSpace(this);" tabindex="20" />
                     </div>
                  </div>

                  <div class="client-box-col-8">
                     <div>
                        <label class="lblblk" for="00N700000043d2m">Property Type</label>
                     </div>
                     <div>
                        <select class="disable-select-one form-control form-select" id="00N700000043d2m" name="00N700000043d2m" title="Select a property type" tabindex="22" >
                           <option value="" selected disabled>Select</option>
                           <option value="Single Family Dwelling">Single Family Dwelling</option>
                           <option value="Detached Duplex, Triplex, or Quadruplex">Detached Duplex, Triplex, or Quadruplex
                           </option>
                           <option value="Link Home">Link Home</option>
                           <option value="Semi-Detached">Semi-Detached</option>
                           <option value="Townhouse / Row House">Townhouse / Row House</option>
                           <option value="Condo - Apartment Style">Condo - Apartment Style</option>
                        </select>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
      <!-- Form Card 4 Starts -->
      <div class="form-card-box fourth-card">
         <h4 class="card-heading"><span>4</span>Advisor or Mortgage Broker Contact</h4>
         <div class="row client-box">
            <div class="col-xs-12 col-sm-6 ">
               <div class="client-box-col-8">
                  <label class="lblblk" for="first_name">First Name<span class="required">*</span></label>
                  <input class="form-control" id="00N700000043aCt" maxlength="255" name="00N700000043aCt" size="20" type="text" required="" aria-required="true" tabindex="24">
               </div>

               <div class="client-box-col-8">
                  <label class="lblblk" for="job_title">Job Title<span class="required">*</span></label>
                  <input class="form-control" id="00N700000043ePr" maxlength="255" name="00N700000043ePr" size="20" type="text" required="" aria-required="true" tabindex="26">
               </div>
               <div class="client-box-col-8">
                  <label class="lblblk">Postal Code<span class="required">*</span></label>
                  <input class="form-control" id="PostalCode" maxlength="7" name="00N700000043eQ6" title="Enter a valid postal code" size="20" type="text" oninput="this.value = this.value.toUpperCase(); addSpace(this);" required  tabindex="28"/>
               </div>
               <div class="client-box-col-8">
                  <label class="lblblk">Phone<span class="required">*</span></label>
                  <input class="form-control phone" id="ReferralPhone" maxlength="10" name="00N700000043eQB" size="20" type="text" title="Enter a valid phone number" required="" aria-required="true" tabindex="30">
               </div>
               <div class="client-box-col-8">
                  <label class="lblblk">Email</label>
                  <input class="form-control" id="ReferralEmail" maxlength="255" name="00N700000043aCy" size="20" type="text" tabindex="32" />
               </div>


            </div>
            <div class="col-xs-12 col-sm-6">
               <div class="client-box-col-8">
                  <label class="lblblk" for="last_name">Last Name<span class="required">*</span></label>
                  <input class="form-control" id="00N700000043ePm" maxlength="255" name="00N700000043ePm" size="20" type="text" required="" aria-required="true" tabindex="25">
               </div>
               <div class="client-box-col-8">
                  <label class="lblblk" for="organization_name">Organization Name<span class="required">*</span></label>
                  <input id="00N700000043ePw" class="form-control" maxlength="255" name="00N700000043ePw" size="20" type="text" required="" aria-required="true" tabindex="27">
               </div>

               <div class="client-box-col-8">
                  <label class="lblblk">City<span class="required">*</span></label>
                  <input class="form-control" id="00N700000043eQ1" maxlength="255" name="00N700000043eQ1" size="20" type="text" required="" aria-required="true" tabindex="29">
               </div>
               <div class="client-box-col-8">
                  <label class="lblblk">Province<span class="required">*</span></label>
                  <select class="disable-select-one form-control form-select" id="00N700000043eQQ" name="00N700000043eQQ" title="Select a province" required="" aria-required="true" tabindex="31">
                     <option value="" selected disabled>Select</option>
                     <option value="AB">Alberta</option>
                     <option value="BC">British Columbia</option>
                     <option value="MB">Manitoba</option>
                     <option value="NB">New Brunswick</option>
                     <option value="NL">Newfoundland and Labrador</option>
                     <option value="NT">Northwest Territories</option>
                     <option value="NS">Nova Scotia</option>
                     <option value="NU">Nunavut</option>
                     <option value="ON">Ontario</option>
                     <option value="PE">Prince Edward Island</option>
                     <option value="QC">Quebec</option>
                     <option value="SK">Saskatchewan</option>
                     <option value="YT">Yukon</option>
                  </select>
               </div>
               <div class="client-box-col-8">
                  <label class="lblblk"> Referral Channel<span class="required">*</span></label>
                  <select class="disable-select-one form-control form-select" name="ReferralChannel" id="ReferralChannel" tabindex="33">
                     <option value="" selected disabled>Select</option>
                     <option value="BANK/CREDIT UNION - Retail/Branch Banking (incl. SBB)">BANK/CREDIT UNION -
                        Retail/Branch Banking (incl. SBB)</option>
                     <option value="BANK/CREDIT UNION - Mortgage Specialist">BANK/CREDIT UNION - Mortgage Specialist
                     </option>
                     <option value="BANK/CREDIT UNION - Investment Specialist/Financial Planners">BANK/CREDIT UNION -
                        Investment Specialist/Financial Planners</option>
                     <option value="BANK/CREDIT UNION - Collections/Account Recovery/Helps">BANK/CREDIT UNION -
                        Collections/Account Recovery/Helps</option>
                     <option value="BROKER - Mortgage Broker/Agent">BROKER - Mortgage Broker/Agent</option>
                     <option value="WEALTH - Wealth/Investment Advisor">WEALTH - Wealth/Investment Advisor</option>
                  </select>
               </div>

            </div>
            <!-- <div class="client-box-col-8">
               <label class="lblblk" for="new_partner">Is this a new partner?<span class="optional">(Optional)</span></label>
               <div class="new-partner-radio">
                  <input type="radio" class="lblblk" name="new_partner" value="yes" tabindex="34"> Yes
                  <input type="radio" class="lblblk" name="new_partner" value="no" tabindex="35"> No
               </div>
            </div> -->
            <div class="client-box-col-8">
               <label class="lblblk">Client consent<span class="required">*</span></label>
               <div class="new-partner-radio check-box-mg">
                  <input required type="checkbox" id="custom-checkbox" class="lblblk" name="" value="" tabindex="36">
                  <label for="custom-checkbox" class="custom-checkbox-label">Does your client consent to a referral to HomeEquity Bank?</label>

               </div>
            </div>
            <br>
         </div>
      </div>

      <div class="refere-a-client-cta-section submit-btn">
         <div class="privacy-discloser mt-3">
            <p class="legal-text-disclosure">
            <small>Please review our <a href="<?php echo HEB_SITE_URL; ?>privacy/" target="_blank" style="text-decoration: underline;">privacy policy</a> for details on how we handle and use your personal information.</small></p>
         </div>

          <div class="button-section">
            <button class="btn-bt align-center default primary" id="submit-btn-refer" type="button" tabindex="37" href="javascript:void(0)" onclick="refersubmit()">Send referral</button>
         </div>
         
      </div>

      

   </form>
   <div class="refer_success_msg"></div>
   <?php
   return ob_get_clean();
}
// Register the shortcode
add_shortcode('refer_client_form', 'refer_client_form_shortcode');

?>