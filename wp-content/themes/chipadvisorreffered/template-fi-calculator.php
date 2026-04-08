<?php
   /**
    * Template Name: FI Calculator 
    */
   
   get_header();
   
   $rates_block_heading = get_field('rates_block_heading');
   $rate_sheet = get_field('rate_sheet');
   $fact_sheet = get_field('fact_sheet');
   $brochure_sheet = get_field('brochure_sheet');
   $faq_sheet = get_field('faq_sheet');
   $interested_in_more_resources = get_field('interested_in_more_resources');
   ?>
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
<input type="hidden" id="selected-prod" value="0">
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
<!-- FAQ  sheet  END-->
<link rel="stylesheet" href="<?= CHIP_ASSETS_URI ?>/css/fi-calculator/fi.css" crossorigin="anonymous">
<link rel="stylesheet" href="<?= CHIP_ASSETS_URI ?>/css/fi-calculator/pdf.css" crossorigin="anonymous">
<!-- custom styles -->
<link rel="stylesheet" href="<?= CHIP_ASSETS_URI ?>/css/fi-calculator/fi-calculator.css">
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
         <div class="page-container col-md-8">
            <div class="shadow-top calculator-section">
               <!--Section Started-->
               <div class="accordion-section">
                  <div class="accordion accordion-1">
                     <div class="accordion-item accordion-open">
                        <h2 class="accordion-header" id="heading1">                
                           <button class=" accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#section1" aria-expanded="true" aria-controls="section1">
                           <span class="number">1</span> <span class="title">Add your client's information</span></button>
                        </h2>
                        <div id="section1" class="accordion-collapse collapse show" aria-labelledby="heading1">
                           <div class="accordion-body">
                              <form action=""  class="" autocomplete="off" method="POST" onsubmit="return false" name="fi-calculator-form" id="fi-calculator">
                                 <div class="">
                                    <div class="d-flex">
                                       <!-- <form action="" method="post" id="fi-step1-frm" class="step-1"> -->
                                       <div class="row">
                                          <div class="col-12">
                                             <div class="sub_head">
                                                <label for="home-owner2">Homeowner 1 </label>
                                             </div>
                                          </div>
                                          <div class="col-md-6">
                                             <div class="mb-3">
                                                <label for="age1" class="form-label">Age</label>
                                                <select id="age1" name="age1" class="select entered form-select" aria-required="true" aria-label="Home Owner Age">
                                                   <option Value="" selected disabled>Select</option>
                                                   <?php 
                                                      for($i=55; $i<= 110; $i++){
                                                          echo '<option value="'.$i.'">'.$i.'</option>';
                                                      }
                                                      ?>
                                                </select>
                                             </div>
                                          </div>
                                          <div class="col-md-6">
                                             <div class="mb-3">
                                                <label for="gender1">Gender</label>
                                                <select aria-required="true" id="gender1" name="gender1" class="form-select select" aria-label="Home Owner Gender">
                                                   <option value="" selected disabled >Select</option>
                                                   <option value="m">Male</option>
                                                   <option value="f">Female</option>
                                                </select>
                                             </div>
                                          </div>
                                          <div class="col-12">
                                             <div class="sub_head">
                                                <label for="home-owner2">Homeowner 2 (Optional) </label>
                                             </div>
                                          </div>
                                          <div class="col-md-6">
                                             <div class="mb-3">
                                                <label for="age2">Age</label>
                                                <select id="age2" class="form-select " name="age2" aria-label="Second Home Owner Age">
                                                   <option value="" selected>Select</option>
                                                   <?php 
                                                      for($i=55; $i<= 110; $i++){
                                                          echo '<option value="'.$i.'">'.$i.'</option>';
                                                      }
                                                      ?>
                                                </select>
                                             </div>
                                          </div>
                                          <div class="col-md-6">
                                             <div class="mb-3">
                                                <label for="gender2">Gender</label>
                                                <select id="gender2" name="gender2" class="form-select select" aria-label="Second Home Owner Gender">
                                                   <option value selected>Select</option>
                                                   <option value="m">Male</option>
                                                   <option value="f">Female</option>
                                                </select>
                                             </div>
                                          </div>
                                          <div class="col-md-6">
                                             <div class="mb-3">
                                                <label class="estimated_value" for="property-value-for-quote">
                                                   <div class="label_text"> Estimated Home Value</div>
                                                   <div class="tool-tip"> <span class="tooltip_que">?</span> <span class="info-text" >Should the homeowner(s) decide to apply, an independent home appraisal is required and will be used to determine the loan amount they are eligible to receive. </span></div>
                                                </label>
                                                <input aria-required="true" class="form-control" placeholder="Estimated Home Value"  maxlength="12" id="property-value-for-quote" data-format="currency_round" data-min="250000"  data-max="999999999" data-a-sign="$" data-a-dec="." data-a-sep="," name="property_value_for_quote">
                                                <label id="label-property-value-for-quote" for="property-value-for-quote" generated="true" class="error" style="display:none"> </label>
                                             </div>
                                          </div>
                                          <div class="col-md-6">
                                             <div class="mb-3">
                                                <label for="home-type">Home Type &#xA0;</label>
                                                <select aria-required="true" id="home-type" name="home_type" class="form-select">
                                                   <option value=""  disabled selected>Home Type</option>
                                                   <option value="A1 - Single Family Dwelling">Single Family Dwelling</option>
                                                   <option value="A2 - Detached Duplex, Triplex, or Quadruplex">Detached Duplex, Triplex, or Quadruplex</option>
                                                   <option value="A3 - Link Home">Link Home</option>
                                                   <option value="A4 - Semi-Detached">Semi-Detached</option>
                                                   <option value="B2 - Townhouse / Row House">Townhouse / Row House</option>
                                                   <option value="B4 - Condo - Townhouse/Stacked Townhouse">Condo - Townhouse/Stacked Townhouse</option>
                                                   <!-- <option value="B7 - Townhouse">Townhouse</option> -->
                                                   <option value="C2 - Condo - Apartment Style">Condo - Apartment Style
                                                   </option>
                                                </select>
                                             </div>
                                          </div>
                                          <div class="col-md-6">
                                             <div class="mb-3">
                                                <label for="postal-code">Postal Code &#xA0;</label>
                                                <input aria-required="true" class="form-control" placeholder="Postal Code" id="postal-code" maxlength="7" name="postal_code">
                                                <label style="display:none;" for="postal-code" id="post-code-error" generated="true" class="error"></label>
                                             </div>
                                          </div>
                                          <div class="col-md-6">
                                             <div class="mb-3">
                                                <label for="place-city">City/Town/Village </label>
                                                <div class="col2" id="city_selection" data-selection="place-city">
                                                   <select aria-required="true" class="form-select hidden" id="city-dropdown" aria-label="City / Town / Village Dropdown" class="hidden"></select>
                                                   <input type="hidden" id="prov" name="prov">
                                                   <input placeholder="City/Town/Village" aria-required="true" type=" text" class="format-input " readonly id="place-city" name="city">
                                                   <label for="place-city" style="display:none;" id="place-city-label" generated="true" class="error">Enter City/Town/Village</label>
                                                </div>
                                             </div>
                                          </div>
                                          <div class="col-md-6"> </div>
                                          <div class="col-md-6 frm-1">
                                             <div class="mb-3">
                                                <div class="questions-button-container next-btn ">
                                                   <button type="submit" id="sec-1-btn" class="btn primary" data-btn-quote>See quote</button>
                                                </div>
                                             </div>
                                          </div>
                                       </div>
                                       <!-- </form> -->
                                       <div class="row">
                                          <div class=" container">
                                             <!-- ales Support -->
                                          </div>
                                       </div>
                                    </div>
                                 </div>
                              </form>
                           </div>
                        </div>
                     </div>
                  </div>
                  <div class="accordion mt-3 accordion-2 hidden">
                     <div class="accordion-item ">
                        <h2 class="accordion-header" id="heading2">                
                           <button class=" accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#section" aria-expanded="false" aria-controls="section"><span class="number">2</span> <span class="title"> Select the rate and product</span></button>
                        </h2>
                        <div id="section" class="accordion-collapse collapse show" aria-labelledby="heading2">
                           <div class="accordion-body">
                              <!--Section 2 Start-->
                              <div class="section-2 hidden">
                                 <a id="only-after-api-call" aria-label="Proceed Further" href="javascript:void(0);"></a>
                                 <div class="shadow-top"></div>
                                 <div class="section-title-container">
                                    <div class="po-text-bubble">
                                       <div class="ELA-bubble">
                                          <div>
                                             <p>
                                                Your client may be eligible for up to 
                                                <span class="bubble-yellow" id="range-bubble">$111,500</span> in tax-free cash.
                                             </p>
                                          </div>
                                       </div>
                                    </div>
                                    <div id="selected-product"></div>
                                 </div>
                                 <div class="product-options">
                                    <div class="option-table">
                                       <table class="option-table-content">
                                          <thead>
                                             <tr class="first-row">
                                                <th class="top-first-col text-white">Products</th>
                                                <th scope="col">
                                                   <p class="table-header-text mobile-only-table">CHIP Reverse Mortgage
                                                   </p>
                                                   <img id="logo-chip" alt="Chip reverse mortgage" src="<?= CHIP_ASSETS_URI ?>/images/CHIP.png" class="desktop-only-table">
                                                </th>
                                                
                                                <th scope="col">
                                                   <p class="table-header-text mobile-only-table">CHIP Max</p>
                                                   <img id="logo-max" alt="Chip max" src="<?= CHIP_ASSETS_URI ?>/images/Max.png" class="desktop-only-table">
                                                </th>
                                                <th class="top-last-col" scope="col">
                                                   <p class="table-header-text mobile-only-table">CHIP Open</p>
                                                   <img id="logo-open" alt="Chip Open" src="<?= CHIP_ASSETS_URI ?>/images/Open.png" class="desktop-only-table">
                                                </th>

                                                <th scope="col">
                                                   <p class="table-header-text mobile-only-table">Income Advantage</p>
                                                   <img id="logo-ia" alt="Income advantage" src="<?= CHIP_ASSETS_URI ?>/images/IA.png" class="desktop-only-table">
                                                </th>

                                             </tr>
                                          </thead>
                                          <tbody>
                                             <tr class="row-gray est-quote-table-row">
                                                <th scope="row">Details</th>
                                                <td>Unlock home equity</td>                                                
                                                <td>Access to home equity for homeowners aged 55-75</td>
                                                <td>Access a short-term financing solution</td>
                                                <td>Receive regular interval payments</td>
                                             </tr>
                                             <tr class="row-gray est-quote-table-row">
                                                <th scope="row">Estimated Loan Amount<sup>*</sup></th>
                                                <td class="chip-quote-range"><span></span></td>                                                
                                                <td class="max-quote-range"><span></span></td>
                                                <td class="open-quote-range"><span></span></td>
                                                <td class="ia-quote-range"><span></span></td>

                                             </tr>
                                          </tbody>
                                       </table>
                                    </div>
                                    <div id="custom-error-label" class="custom-error-label">
                                       <label id="err-select-product" for="select-product" class="error">Select Product and Rate from the Product Options Table</label>
                                    </div>
                                    <div class="bottom-btn form-actions">
                                       <label class="describe form-label">Please select a rate to create a financial illustration</label>
                                       <div class="left-btn">
                                          <a href="javascript:void(0);" class=" btn-download-Quote secondary" data-generate-pdf>Download Quote</a>
                                       </div>
                                       <div class="right-btn">
                                          <a href="javascript:void(0);" class=" btn-create-financial primary" data-get-fi>Create a Financial illustration</a>
                                       </div>
                                    </div>
                                 </div>
                              </div>
                              <!--Section 2 ends-->
                           </div>
                        </div>
                     </div>
                  </div>
                  <div class="accordion mt-3 accordion-3 hidden">
                     <div class="accordion-item ">
                        <h2 class="accordion-header" id="heading3">                
                           <button class=" accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#section3" aria-expanded="false" aria-controls="section3"><span class="number">3</span> <span class="title"> Build your client's Financial Illustration</span></button>
                        </h2>
                        <div id="section3" class="accordion-collapse collapse show" aria-labelledby="heading3">
                           <div class="accordion-body">
                              <!--Section 3 Started-->
                              <!-- <div class="shadow-top section-financial-illustration hidden"></div> -->
                              <div class="questions-section section-financial-illustration hidden">
                                 <div class="">
                                    <div class="d-flex">
                                       <div class="row">
                                          <div class="col-md-6">
                                             <div class="mb-3">
                                                <label for="mortgage-amount" class="form-label">Estimated Mortgage Amount</label>
                                                <input id="ema" class="input-field mort-value fetch-mort-value form-control" data-input-amt data-min="0" data-max="999999999" maxlength="12" type="text" value aria-label="Estimated Mortgage Amount" data-a-sign="$" data-a-dec="." data-a-sep="," data-format="currency_round" >
                                                <label style="display:none;" for="mortgage-amt" id="error-mortgage-amt-label" generated="true" class="error"></label>
                                             </div>
                                          </div>
                                          <div class="col-md-6">
                                             <div class="mb-3">
                                                <label for="homeequity" class="form-label">Estimated Home Value</label>
                                                <input id="ehv" class="input-field home-value form-control" data-input-amt data-min="250000" data-max="999999999" maxlength="12" type="text" value aria-label="Estimated Home Value" data-a-sign="$" data-a-dec="." data-a-sep="," data-format="currency_round" >
                                                <label style="display:none;" for="mortgage-amt" id="error-mortgage-amt2-label" generated="true" class="error"></label>
                                             </div>
                                          </div>
                                          <div class="col-md-6">
                                             <div class="mb-3">
                                                <label  class="form-label" for="Interestrate">Interest Rate</label>
                                                <input id="intrestRate" class="input-field term-value  form-control" data-input-amt data-min="0" data-max="20" maxlength="4" type="text" value aria-label="Interest Rate" data-a-sign="%" data-p-sign="s" data-n-sep="true" data-format="percent_round">
                                                <label style="display:none;" for="intrestR-label" id="error-intrestR-label" generated="true" class="error"></label>
                                             </div>
                                          </div>
                                          <div class="col-md-6">
                                             <div class="mb-3">
                                                <label  class="form-label" for="length-of-term">Term</label>
                                                <select id="length-of-term" name="length-of-term" class="select form-select" aria-label="length term">
                                                   <option value>3-Year</option>
                                                   <option value>5-Year</option>
                                                </select>

                                                <label style="display:none;" for="length-of-term-label" id="error-length-of-term" generated="true" class="error"></label>

                                             </div>
                                          </div>
                                          <div class="col-md-6 income-advantage-only hidden">
                                             <div class="mb-3">
                                                <label  class="form-label" for="initialadvance">Initial Advance (lump sum payment)</label>
                                                <input id="iadv" class="input-field init-adv-value  form-control" data-input-amt data-input-init-adv data-min="20000" data-max="999999999" maxlength="12" type="text" value="$20,000" aria-label="Initial Advance" data-a-sign="$" data-a-dec="." data-a-sep="," data-format="currency_round">
                                                <label style="display:none;" for="iadv-label" id="error-iadv-label" generated="true" class="error"></label>
                                             </div>
                                          </div>
                                          <div class="col-md-6 income-advantage-only hidden" >
                                             <div class="mb-3">
                                                <label  class="form-label" for="initialadvance">Planned Advance amount per month</label>
                                                <input id="paapm" class="input-field planned-adv form-control" data-input-amt data-input-plan-adv data-min="1000" data-max="999999999" maxlength="12" type="text" value="$1,000" aria-label="Planned Advances" data-a-sign="$" data-a-dec="." data-a-sep="," data-format="currency_round">
                                                <label style="display:none;" for="paapm-label" id="error-paapm-label" generated="true" class="error"></label>
                                             </div>
                                          </div>
                                          <div class="col-md-6 slider-wrap">
                                             <div class="mb-3">
                                                <label  class="form-label" for="illustrated years">Years to Display</label>
                                                <div class="slidecontainer">
                                                   <input type="range" min="1" max="20" value="10" class="slider home-year " aria-label="Years to Display range" autofocus name="illustrated years" id="illustrated years">
                                                   <input class="form-control input-field percentage-field home-year" data-min="1" data-max="20" maxlength="3" type="text" value="10" aria-label="Years to Display" id="number-years" data-format="months">
                                                </div>
                                             </div>
                                          </div>
                                          <div class="col-md-6 slider-wrap">
                                             <div class="mb-3">
                                                <label  class="form-label" for="Appreciation rate">Annual Home Appreciation Rate</label>
                                                <div class="slidecontainer">
                                                   <input type="range" min="0" max="12" value="3" class="slider home-apr" aria-label="Home appreciation percentage range" autofocus id="Appreciation rate" name="Appreciation rate">
                                                   <input class="form-control input-field percentage-field home-apr" data-min="0" data-max="12" maxlength="3" type="text" value="3%" aria-label="Annual Home Appreciation percentage" data-a-sign="%" data-p-sign="s" data-n-sep="true" id="appreciate-rate" data-format="percent_round">
                                                </div>
                                             </div>
                                          </div>
                                       </div>
                                    </div>
                                    <div class="form-actions">
                                       <div class="row">
                                          <div class="col-md-6"> 
                                             <span class="description">Please fill in all fields for your financial summary</span> 
                                          </div>
                                          <div class="col-md-6">
                                             <div class="questions-button-container next-btn">
                                                <a href="javascript:void(0);" class="btn-yellow primary" data-result-btn>See financial summary</a>
                                             </div>
                                          </div>
                                       </div>
                                    </div>
                                 </div>
                              </div>
                           </div>
                           <!--Section 3 ends-->
                        </div>
                     </div>
                  </div>
               </div>
               <div class="accordion mt-3 accordion-4 hidden">
                  <div class="accordion-item ">
                     <h2 class="accordion-header" id="heading4">                
                        <button class=" accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#section4" aria-expanded="false" aria-controls="section4"><span class="number">4</span> <span class="title"> Financial Summary </span></button>
                     </h2>
                     <div id="section4" class="accordion-collapse collapse show" aria-labelledby="heading4">
                        <div class="accordion-body">
                           <!--Section 4 Started-->
                           <div class="result-section hidden">
                              <div class="shadow-top"></div>
                              <div class="questions-section">
                                 <div class="content-container">
                                    <div id="pageResults" class="page-outer-container" data-page>
                                       <div class="results-section">
                                          <div class="content-container">
                                             <div class="graph-table-container">
                                                <div class="clearfix">
                                                   <div class="spacer"></div>
                                                   <div class="results-statement-mobile">
                                                      After <b><span data-disp-yrs>5 years</span></b> your client could have <b><span data-disp-eqty>$469,738</span></b> remaining in home equity.
                                                   </div>
                                                   <div class="mobile-graph">
                                                      <div class="graph-handle-wrapper">
                                                         <canvas id="mobile-graph"></canvas>
                                                         <div class="handles">
                                                            <span class="dotted-line"></span>
                                                            <span class="handle value" tabindex="-1"></span>
                                                            <span class="handle rev-mort-int" tabindex="-1"></span>
                                                            <span class="handle rev-mort" tabindex="-1"></span>
                                                         </div>
                                                         <div class="graph-home-val" data-disp-eqty>$2222</div>
                                                         <div class="legend">
                                                            <div class="leg">
                                                               <table class="legend-tab">
                                                                  <tr>
                                                                     <td>
                                                                        <div class="rev-mort"></div>
                                                                     </td>
                                                                     <td class="legend-text">Home Equity
                                                                     </td>
                                                                  </tr>
                                                               </table>
                                                            </div>
                                                            <div class="leg">
                                                               <table class="legend-tab">
                                                                  <tr>
                                                                     <td>
                                                                        <div class="home-value"></div>
                                                                     </td>
                                                                     <td class="legend-text">Interest</td>
                                                                  </tr>
                                                               </table>
                                                            </div>
                                                            <div class="leg">
                                                               <table class="legend-tab">
                                                                  <tr>
                                                                     <td>
                                                                        <div class="rev-mort-int"></div>
                                                                     </td>
                                                                     <td class="legend-text">
                                                                        Reverse Mortgage
                                                                     </td>
                                                                  </tr>
                                                               </table>
                                                            </div>
                                                         </div>
                                                      </div>
                                                   </div>
                                                   <div class="">
                                                      <div class="row">
                                                         <div class="col-12">
                                                            <table id="resultTable" aria-label="Results Table">
                                                               <tbody>
                                                                  <div class="input-container"    style="display:none">
                                                                     <div class="table-dropdown">
                                                                        <label>
                                                                           <select aria-label="Years to Display" id="mobileSelect">
                                                                              <option selected value="0">Today
                                                                              </option>
                                                                              <option selected value="1">In 1 Year
                                                                              </option>
                                                                              <option selected value="2">In 2 Year
                                                                              </option>
                                                                              <option selected value="3">In 3 Year
                                                                              </option>
                                                                              <option selected value="4">In 4 Year
                                                                              </option>
                                                                              <option selected value="5">In 5 Year
                                                                              </option>
                                                                           </select>
                                                                        </label>
                                                                     </div>
                                                                  </div>
                                                                  <!-- <img class="prod-img mobile-only" alt="logo of chip reverse mortgage" src="<?= CHIP_ASSETS_URI ?>/images/chip-rev-mort.png" width="225px" style="margin-left: 10px;"> -->
                                                                  <tr class="desktop-only desktop-header">
                                                                     <th class="desktop-only desktop-header">
                                                                        <img class="prod-img" src="<?= CHIP_ASSETS_URI ?>/images/IA-logo.png" alt="income advantage logo" width="95%">
                                                                     </th>
                                                                     <th class="desktop-only desktop-header">
                                                                        <b>Today</b>
                                                                     </th>
                                                                     <th class="desktop-only desktop-header">
                                                                        <b>In 5 Years</b>
                                                                     </th>
                                                                  </tr>
                                                                  <tr class="even-row">
                                                                     <td><b>Home Value</b></td>
                                                                     <td class="desktop-only">$1,000,000</td>
                                                                     <td>$1,480,244</td>
                                                                  </tr>
                                                                  <tr>
                                                                     <td><b>Reverse Mortgage</b></td>
                                                                     <td class="desktop-only">$500,000</td>
                                                                     <td>$500,000</td>
                                                                  </tr>
                                                                  <tr class="even-row">
                                                                     <td><b>Interest</b></td>
                                                                     <td class="desktop-only">$0</td>
                                                                     <td>$403,054</td>
                                                                  </tr>
                                                                  <tr class="remaining">
                                                                     <td class="round-cornerL"><b>Remaining Home Equity</b>
                                                                     </td>
                                                                     <td class="desktop-only">$500,000</td>
                                                                     <td class="round-cornerR">$577,191</td>
                                                                  </tr>
                                                               </tbody>
                                                            </table>
                                                            <div class="table-actions">
                                                               <div class="graph-button-container">
                                                                  <a href="javascript:void(0);" class="btn-text" data-table-popup>View Detailed table</a>
                                                               </div>
                                                               <div class="another-term-btn">
                                                                  <a href="javascript:void(0);" class="btn-yellow secondary" data-start-over>change product terms</a>
                                                               </div>
                                                            </div>
                                                         </div>
                                                         <div class="col-12 mt-4">
                                                            <div class="graph-container">
                                                               <div class="graph">
                                                                  <div class="results-statement">
                                                                     After <b><span data-disp-yrs>5 years</span></b> your client could have
                                                                     <b><span data-disp-eqty>$469,738</span></b> remaining in home equity.
                                                                     <div class="tooltip hidden" data-zero-he>
                                                                        <a href="javascript:void(0);" class="question-title-button" aria-label="No Negative Equity Guarantee tooltip. Due to our No Negative Equity Guarantee, as long as the client meets their mortgage obligations, HomeEquity Bank guarantees that the amount they will have to pay on their due date will not exceed the fair market value of their home. If their home depreciates in value, or the mortgage amount due is more than the gross proceeds from the sale of the property,HomeEquity Bank covers the difference between the sale price and the loan amount. Must maintain property, pay property taxes and homeowners&#x2019; insurance, and abide by your mortgage obligations. The guarantee excludes administrative expenses and interest that has accumulated after the due date."
                                                                           data-help-btn="nonegative_he">?</a>
                                                                        <div class="top negative">
                                                                           <h3>No Negative Equity Guarantee</h3>
                                                                           <p>
                                                                              Due to our No Negative Equity Guarantee, as long as the client meets their mortgage obligations, HomeEquity Bank guarantees
                                                                              <sup>[1]</sup> that the amount they will have to pay on their due date will not exceed the fair market value of their home. If their home depreciates in value, or the mortgage
                                                                              amount due is more than the gross proceeds from the sale of the property, HomeEquity Bank covers the difference between the sale price and the loan amount.
                                                                              <br>
                                                                              <br>
                                                                              <sup>[1]</sup> Must maintain property, pay property taxes and homeowners&#x2019; insurance, and abide by your mortgage obligations. The guarantee excludes administrative expenses
                                                                              and interest that has accumulated after the due date.
                                                                           </p>
                                                                           <i></i>
                                                                           <div class="hacky-solution"></div>
                                                                        </div>
                                                                     </div>
                                                                  </div>
                                                                  <div class="graph-handle-wrapper">
                                                                     <canvas id="desktop-graph"></canvas>
                                                                     <div class="handles">
                                                                        <span class="dotted-line"></span>
                                                                        <span class="handle value" tabindex="-1"></span>
                                                                        <span class="handle rev-mort-int" tabindex="-1"></span>
                                                                        <span class="handle rev-mort" tabindex="-1"></span>
                                                                     </div>
                                                                     <div class="graph-home-val" data-disp-eqty>
                                                                        $2222
                                                                     </div>
                                                                  </div>
                                                                  <div class="legend">
                                                                     <div class="leg">
                                                                        <table>
                                                                           <tr>
                                                                              <td class="rev-mort legicon"></td>
                                                                              <td class="legend-text">Home Equity
                                                                              </td>
                                                                           </tr>
                                                                        </table>
                                                                     </div>
                                                                     <div class="leg">
                                                                        <table>
                                                                           <tr>
                                                                              <td class="home-value legicon"></td>
                                                                              <td class="legend-text">Interest</td>
                                                                           </tr>
                                                                        </table>
                                                                     </div>
                                                                     <div class="leg">
                                                                        <table>
                                                                           <tr>
                                                                              <td class="rev-mort-int legicon"></td>
                                                                              <td class="legend-text">
                                                                                 Reverse Mortgage
                                                                              </td>
                                                                           </tr>
                                                                        </table>
                                                                     </div>
                                                                  </div>
                                                               </div>
                                                            </div>
                                                         </div>
                                                      </div>
                                                   </div>
                                                </div>
                                             </div>
                                             <div class="ctas-container form-actions">
                                                <div class="cta-container">
                                                   <div class="cta-button-container customize-btn">
                                                      <a href="javascript:void(0);" class="btn-yellow secondary" data-customize-report>Customize your Report</a>
                                                   </div>
                                                </div>
                                                <div class="cta-container contactapply">
                                                   <div class="cta-button-container download-btn">
                                                      <button class="downloadreportcta result-btn primary" data-download-button>
                                                      Download Financial Report
                                                      </button>
                                                   </div>
                                                </div>
                                             </div>
                                             <div class="popup-details hidden" id="customize-popup">
                                                <form action="" method="post" onsubmit="return false" name="generate-pdf-popup" id="generate-pdf-popup">
                                                   <div class="report-details" id="client-custom">
                                                      <a href="javascript:void(0);" class="close popup-close-button-2"><span class="sr-only">Close</span></a>
                                                      <div class="details-header">
                                                         <label>Client Details</label>
                                                      </div>
                                                      <div class="details-content">
                                                         <div class="content-title">
                                                            <p>First Name</p>
                                                         </div>
                                                         <div class="content-input">
                                                            <input placeholder="First Name"  aria-label="Client First Name" class="form-control fname" type="text" value>
                                                         </div>
                                                      </div>
                                                      <div class="details-content">
                                                         <div class="content-title">
                                                            <p>Last Name</p>
                                                         </div>
                                                         <div class="content-input">
                                                            <input placeholder="Last Name" aria-label="Client Last Name" class="form-control lname" type="text" value>
                                                         </div>
                                                      </div>
                                                   </div>
                                                   <div class="report-details" id="advisor-custom">
                                                      <div class="details-header">
                                                         <label>Advisor Details</label>
                                                      </div>
                                                      <div class="details-content">
                                                         <div class="content-title">
                                                            <p>First Name<sup>*</sup></p>
                                                         </div>
                                                         <div class="content-input">
                                                            <input placeholder="First Name" aria-label="Advisor First Name" aria-required="true" class="form-control fname" name="afname" type="text" value >
                                                         </div>
                                                      </div>
                                                      <div class="details-content">
                                                         <div class="content-title">
                                                            <p>Last Name<sup>*</sup></p>
                                                         </div>
                                                         <div class="content-input">
                                                            <input placeholder="Last Name" name="alname" aria-label="Advisor Last Name" aria-required="true" class=" lname form-control" type="text" value>
                                                         </div>
                                                      </div>
                                                      <div class="details-content">
                                                         <div class="content-title">
                                                            <p>Email Address<sup>*</sup></p>
                                                         </div>
                                                         <div class="content-input">
                                                            <input placeholder="Advisor Email Address" aria-label="Advisor Email Address" aria-required="true" name="aemail" class=" email form-control" type="text" value>
                                                         </div>
                                                      </div>
                                                      <div class="details-content">
                                                         <div class="content-title">
                                                            <p>Phone Number<sup>*</sup></p>
                                                         </div>
                                                         <div class="content-input">
                                                            <input placeholder="Phone Number" aria-label="Advisor Phone Number" aria-required="true" class="form-control number1" type="text" name="aphone" id="aphone" maxlength="12">

                                                            <label for="aphone" id="custom-aphone-error" generated="true" class="error" style="display: none;"></label>

                                                         </div>
                                                      </div>
                                                   </div>
                                                   <div class="cta-container contactapply">
                                                      <div class="cta-button-container download-btn">
                                                         <button type="submit" class="downloadreportcta result-btn primary" data-download-customize-report>
                                                         Download report
                                                         </button>
                                                      </div>
                                                   </div>
                                                </form>
                                             </div>
                                          </div>
                                       </div>
                                    </div>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </div>
                     <div class="canvas-graph-only hidden">
                        <canvas id="canvas-graph-only"></canvas>
                     </div>
                     <!--Section 4 ends-->
                  </div>
               </div>
            </div>
         </div>
         <div class=" col-md-4">
            <div class="sales-expert-frm" style="display: none;">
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
            <div class="subscribe">
               <!-- <button class="">Sign up for updates</button> -->
               <button type="button" class="btn primary" data-bs-toggle="modal" data-bs-target="#subscribe">Sign up for updates</button>
            </div>
         </div>
         <div class="get-started-section business-building-resources-section" id="get-start-section-sheets" style="display:none;">
            <div class='get-started-rates'>
               <h3><?php echo $rates_block_heading; ?></h3>
               <div class="row">
                  <div class="col-md-6 download-sheets">
                     <div class="col">
                        <p class="">Rate Sheet</p>
                        <a class="secondary rate-sheet-download-btn" href="" target="_blank" title="Click here to download" >Download</a>
                     </div>
                     <div class="col">
                        <p class="">Fact Sheet</p>
                        <a class="secondary fact-sheet-download-btn" href="" target="_blank" title="Click here to download" >Download</a>
                     </div>
                     <div class="col">
                        <p class="">Brochure</p>
                        <a class="secondary brochure-sheet-download-btn" target="_blank" title="Click here to download" href="">Download</a>
                     </div>
                     <div class="col">
                        <p class="">FAQs</p>
                        <a class="secondary faq-sheet-download-btn" target="_blank" title="Click here to download" href="">Download</a>
                     </div>
                     <div class="col">
                        <p class="">Interested in more resources?</p>
                        <a class="primary" title="Click to Learn More" href="<?php echo home_url().'/'. $interested_in_more_resources; ?>/">Learn More</a>
                     </div>
                  </div>
                  <div class="col-md-6 insights-col reading-time-hide">
                     <?php
                        echo do_shortcode('[blogs-items order="DESC"]');
                        ?>
                  </div>
               </div>
            </div>
         </div>
      </div>
   </div>
</div>
</div>
</div> 
</div> 
<!--End content-->
</div>
<!-- PDF section started -->
<div class="pdf-container" role="region" aria-label="Quote PDF Container">
   <rm-html-pdf id="client-pdf-content">
      <pdf-page-template id="pdf-page-template" size="letter">
         <div class="page-container">
            <div class="header">
               <pdf-columns class columns="76% 24%">
                  <div class="logo">
                     <img src="<?= CHIP_ASSETS_URI ?>/img/logo_en2.jpg" alt="logo" class="logo">
                  </div>
                  <div class="date" data-pdf-date>March 31, 2019 </div>
               </pdf-columns>
            </div>
            <div class="center-section pdf-content">
               <pdf-page-content></pdf-page-content>
            </div>
         </div>
      </pdf-page-template>
      <pdf-section template="pdf-page-template">
         <!-- page 1 -->
         <div class="content-container">
            <div class="intro-box table-append">
               <div class="intro-text">
                  <div class="header-report">Results:</div>
                  <!--                                <div class="spacer"></div>-->
                  <div class="row">
                     <pdf-columns class columns="50% 50%">
                        <div class="column-001">Estimated Reverse Mortgage Amount:</div>
                        <div class="column-002" data-pdf-value="mort">$XX,XXX</div>
                        <!-- <div class="column-003"></div>
                           <div class="column-004"></div> -->
                     </pdf-columns>
                  </div>
                  <div class="row">
                     <pdf-columns class columns="25% 75%">
                        <div class="column-001">Product:</div>
                        <div class="column-002" data-pdf-value="product">Income Advantage</div>
                        <!-- <div class="column-003"></div>
                           <div class="column-004"></div> -->
                     </pdf-columns>
                  </div>
                  <div class="row">
                     <pdf-columns class columns="25% 25% 25% 25%">
                        <div class="column-001">Term:</div>
                        <div class="column-002" data-pdf-value="term">5 Years</div>
                        <div class="column-003"></div>
                        <div class="column-004"></div>
                     </pdf-columns>
                  </div>
                  <div class="row">
                     <pdf-columns class columns="25% 25% 25% 25%">
                        <div class="column-001">Interest Rate:</div>
                        <div class="column-002" data-pdf-value="rates">5 Years</div>
                        <div class="column-003"></div>
                        <div class="column-004"></div>
                     </pdf-columns>
                  </div>
                  <div class="spacer"></div>
                  <div class="row">
                     <pdf-columns class columns="50% 50%">
                        <div class="column-001"><b>Homeowner 1 Details:</b></div>
                        <!-- <div class="column-002"></div> -->
                        <div class="column-003 homeowner-2"><b>Homeowner 2 Details:</b></div>
                        <!-- <div class="column-004"></div> -->
                     </pdf-columns>
                  </div>
                  <div class="spacer"></div>
                  <div class="row">
                     <pdf-columns class columns="25% 25% 25% 25%">
                        <div class="column-001">Age:</div>
                        <div class="column-002" data-pdf-value="age-1">55</div>
                        <div class="column-003 homeowner-2">Age:</div>
                        <div class="column-004 homeowner-2" data-pdf-value="age-2">58</div>
                     </pdf-columns>
                  </div>
                  <div class="row">
                     <pdf-columns class columns="25% 25% 25% 25%">
                        <div class="column-001">Gender:</div>
                        <div class="column-002" data-pdf-value="gender-1">M</div>
                        <div class="column-003 homeowner-2">Gender:</div>
                        <div class="column-004 homeowner-2" data-pdf-value="gender-2">F</div>
                     </pdf-columns>
                  </div>
                  <div class="spacer"></div>
                  <div class="row">
                     <pdf-columns class columns="25% 25% 25% 25%">
                        <div class="column-001">Postal Code:</div>
                        <div class="column-002" data-pdf-value="postal-code">A1A1A1</div>
                        <div class="column-003"></div>
                        <div class="column-004"></div>
                     </pdf-columns>
                  </div>
                  <div class="row">
                     <pdf-columns class columns="25% 75%">
                        <div class="column-001">City:</div>
                        <div class="column-002" data-pdf-value="city">Toronto</div>
                        <!-- <div class="column-003"></div> -->
                        <!-- <div class="column-004"></div> -->
                     </pdf-columns>
                  </div>
                  <div class="row">
                     <pdf-columns class columns="25% 75%">
                        <div class="column-001">Property Type:</div>
                        <div class="column-002" data-pdf-value="home-type">Condo-apartment</div>
                        <!-- <div class="column-003"></div> -->
                        <!-- <div class="column-004"></div> -->
                     </pdf-columns>
                  </div>
                  <div class="row">
                     <pdf-columns class columns="25% 25% 25% 25%">
                        <div class="column-001">Home Value:</div>
                        <div class="column-002" data-pdf-value="est-home-type">$500,000.00</div>
                        <div class="column-003"></div>
                        <div class="column-004"></div>
                     </pdf-columns>
                  </div>
                  <div class="spacer"></div>
                  <div>
                     Your client may be eligible for a <span data-pdf-value="mort">$XXX</span> <b data-pdf-value="product">tesxt</b>. Please contact your
                     Business Development Manager for more information. To locate your Business                         Development manager, please go to: <b>www.hebadvisor.ca/bdm.</b>
                  </div>
               </div>
               <!-- <div class="spacer"></div> -->
               <div class="header-report">Current Rates:</div>
               <div class="row">
                  <pdf-columns class columns="20% 20% 20% 20% 20%">
                     <div class="column-001">
                        <div class="info-box table-cell-chip table-cell-blue">
                           <div class="">Products</div>
                        </div>
                     </div>
                     <div class="column-002">
                        <div class="info-box table-cell-chip table-cell-blue">
                           <img class="white-logo" alt="Chip reverse mortgage" src="<?= CHIP_ASSETS_URI ?>/img/white-logo/CHIP.png">
                        </div>
                     </div>
                     
                     <div class="column-004">
                        <div class="info-box table-cell-chip table-cell-blue">
                           <img class="white-logo" alt="Chip Max" src="<?= CHIP_ASSETS_URI ?>/img/white-logo/Max.png">
                        </div>
                     </div>
                     <div class="column-005">
                        <div class="info-box table-cell-chip table-cell-blue">
                           <img class="white-logo" alt="Chip open" src="<?= CHIP_ASSETS_URI ?>/img/white-logo/Open.png">
                           <div class="corner-top-right-bar"><img src="<?= CHIP_ASSETS_URI ?>/img/top-right-bar.png" alt class></div>
                        </div>
                     </div>

                     <div class="column-003">
                        <div class="info-box table-cell-chip table-cell-blue">
                           <img class="white-logo" alt="Income advantage" src="<?= CHIP_ASSETS_URI ?>/img/white-logo/IA.png">
                        </div>
                     </div>

                  </pdf-columns>
               </div>
               <div class="row">
                  <pdf-columns class columns="20% 20% 20% 20% 20%">
                     <div class="column-001">
                        <div class="info-box table-cell-yellow" style="font-weight: bold;height:70px">Details
                        </div>
                     </div>
                     <div class="column-002">
                        <div class="info-box table-cell-yellow" style="font-weight: bold;height:70px;">Unlock home equity</div>
                     </div>
                     
                     <div class="column-004">
                        <div class="info-box table-cell-yellow" style="font-weight: bold;height:70px;">Access to home equity for homeowners aged 55-75</div>
                     </div>
                     <div class="column-005">
                        <div class="info-box table-cell-yellow" style="font-weight: bold;height:70px;">Access a short-term financing solution</div>
                     </div>

                     <div class="column-003">
                        <div class="info-box table-cell-yellow" style="font-weight: bold;height:70px;">Receive regular interval payments</div>
                     </div>

                  </pdf-columns>
               </div>
               <div class="row">
                  <pdf-columns class columns="20% 20% 20% 20% 20%">
                     <div class="column-001">
                        <div class="info-box table-cell-yellow" style="font-weight: bold;">Estimated
                           Loan Amount<sup>*</sup>
                        </div>
                     </div>
                     <div class="column-002">
                        <div class="info-box table-cell-yellow chip-quote-range" style="font-weight: bold; ">
                           <span> Mortgage Quote<br></span>
                        </div>
                     </div>
                     
                     <div class="column-004">
                        <div class="info-box table-cell-yellow max-quote-range" style="font-weight: bold">
                           <span>
                           N/A</span> <br>
                        </div>
                     </div>
                     <div class="column-005">
                        <div class="info-box table-cell-yellow open-quote-range" style="font-weight: bold">
                           <span>
                           N/A</span> <br>
                        </div>
                     </div>

                     <div class="column-003">
                        <div class="info-box table-cell-yellow ia-quote-range" style="font-weight: bold;">
                           <span> Mortgage
                           Quote <br></span>
                        </div>
                     </div>
                     
                  </pdf-columns>
               </div>
            </div>
            <div class="intro-box">
               <div class="intro-text">
                  For more information and the latest rates visit our site at
                  <b>https://www.hebadvisor.ca/</b>
               </div>
            </div>
            <!-- <div class="spacer"></div> -->
            <div class="legal-text">
               * Calculation results and chart are approximations based on the data you have entered and are for
               illustration purposes. HomeEquity Bank does not make any representations or warranties with respect
               to the calculation results. External factors are not accounted for
               in the calculations and are based on certain assumptions. The rate entered is a sample rate and is
               not considered a rate guarantee. HomeEquity Bank may change or update calculations without
               notification. This information is not intended as specific financial, legal, or tax advice for any
               individual and should not be relied on as such. Should the homeowner decide to proceed, an
               independent appraisal of the home, among other things, will be required in
               order to establish a precise evaluation.
            </div>
         </div>
      </pdf-section>
   </rm-html-pdf>
</div>
<div class="pdf-container-fullreport" role="region" aria-label="Detailed PDF Container">
   <rm-html-pdf id="client-pdf-content">
      <pdf-page-template id="pdf-page-template" size="letter">
         <div class="page-container">
            <div class="header">
               <pdf-columns class columns="76% 24%">
                  <div class="logo">
                     <img src="<?= CHIP_ASSETS_URI ?>/img/logo_en2.jpg" alt="logo" class="logo">
                     <p class="logo-text" id="pdf-main-title-html"> Reverse Mortgage Financial
                        Illustration
                     </p>
                  </div>
                  <div class="date" data-pdf-date>March 31, 2019 </div>
               </pdf-columns>
            </div>
            <div class="center-section pdf-content">
               <pdf-page-content></pdf-page-content>
            </div>
         </div>
      </pdf-page-template>
      <pdf-section template="pdf-page-template">
         <!-- page 1 -->
         <div class="content-container">
            <div class="intro-box">
               <div class="intro-text">
                  <div class="name uName">Created For: <span class="user-name">Jonathan MacDonell</span>
                  </div>
                  <!--                                <div class="spacer"></div>-->
                  <div class="name">Created By: <span class="advisor-name-phone">Aanenson
                     #647-123-1234</span>
                  </div>
                  <div class="spacer"></div>
                  A reverse mortgage is a loan that allows you to access the equity in your home
                  without requiring you to sell or make any regular mortgage payments. Home equity is the
                  difference between the market value of your home and any
                  remaining loans that are owed on the property.
               </div>
               <div class="spacer"></div>
               <pdf-columns class columns="30% 70%">
                  <div class="house-image">
                     <img src="<?= CHIP_ASSETS_URI ?>/img/house_image.jpg" alt="house" class="home-img">
                  </div>
                  <div class="intro-text">
                     <span class="name uName user-fname" style="margin-right:0px">Gertrude</span>
                     <span class="report-stem">Based</span> on your inputs, here is a personalized
                     summary of
                     what
                     your
                     reverse mortgage and home equity could look like over time.
                  </div>
               </pdf-columns>
               <div class="spacer"></div>
            </div>
            <div class="info-box">
               <pdf-columns class columns="50% 50%">
                  <div>
                     <div class="info-box-small">
                        <pdf-columns class columns="15% 85%">
                           <div class="info-box-icon"><img src="<?= CHIP_ASSETS_URI ?>/img/info-box-icon_001.png" alt="icon of a house" class="info-box-icon-img"></div>
                           <div class="info-box-details">
                              <div class="info-box-details-title">Approximate Home Value:</div>
                              <div class="info-box-details-value" data-pdf-value="estHomeValue">
                                 $500,000
                              </div>
                           </div>
                        </pdf-columns>
                     </div>
                     <div class="info-box-small">
                        <pdf-columns class columns="15% 85%">
                           <div class="info-box-icon"><img src="<?= CHIP_ASSETS_URI ?>/img/info-box-icon_002.png" alt="icon of reverse mortgage" class="info-box-icon-img"></div>
                           <div class="info-box-details">
                              <div class="info-box-details-title">Reverse Mortgage Amount:</div>
                              <div class="info-box-details-value" data-pdf-value="mortgageAmount">
                                 $100,000
                              </div>
                           </div>
                        </pdf-columns>
                     </div>
                     <div class="info-box-small">
                        <pdf-columns class columns="15% 85%">
                           <div class="info-box-icon"><img src="<?= CHIP_ASSETS_URI ?>/img/info-box-icon_003.png" alt="icon of a calendar" class="info-box-icon-img"></div>
                           <div class="info-box-details">
                              <div class="info-box-details-title">Years Remaining in Home:</div>
                              <div class="info-box-details-value" data-pdf-value="numberYears">10
                                 years
                              </div>
                           </div>
                        </pdf-columns>
                     </div>
                  </div>
                  <div>
                     <div class="info-box-small">
                        <pdf-columns class columns="15% 85%">
                           <div class="info-box-icon"><img src="<?= CHIP_ASSETS_URI ?>/img/info-box-icon_004.png" alt="icon of percentage" class="info-box-icon-img"></div>
                           <div class="info-box-details">
                              <div class="info-box-details-title">Interest Rate Term:</div>
                              <div class="info-box-details-value" data-pdf-value="term">5
                                 years
                              </div>
                           </div>
                        </pdf-columns>
                     </div>
                     <div class="info-box-small">
                        <pdf-columns class columns="15% 85%">
                           <div class="info-box-icon"><img src="<?= CHIP_ASSETS_URI ?>/img/info-box-icon_005.png" alt="icon of a house and a bill" class="info-box-icon-img"></div>
                           <div class="info-box-details">
                              <div class="info-box-details-title">Annual Home Appreciation Rate:</div>
                              <div class="info-box-details-value" data-pdf-value="appreciateRate">6%
                              </div>
                           </div>
                        </pdf-columns>
                     </div>
                     <div class="info-box-small">
                        <pdf-columns class columns="15% 85%">
                           <div class="info-box-icon"><img src="<?= CHIP_ASSETS_URI ?>/img/info-box-icon_006.png" alt="icon of selected product" class="info-box-icon-img"></div>
                           <div class="info-box-details">
                              <div class="info-box-details-title">Selected Product:</div>
                              <div class="info-box-details-value" data-pdf-value="chip_product">CHIP
                                 Reverse Mortgage
                              </div>
                           </div>
                        </pdf-columns>
                     </div>
                  </div>
               </pdf-columns>
            </div>
            <div>
               <pdf-columns class columns="50% 50%">
                  <div class="table-container-002">
                     <div class="table-row-odd" style="font-weight: bold;">
                        <pdf-columns class columns="5% 30% 30% 30% 5%">
                           <div class="left-cap"></div>
                           <div class="cell-001"></div>
                           <div class="cell-002">Today</div>
                           <div class="cell-003">In <span data-pdf-value="numberYears">5 Years</span>
                           </div>
                           <div class="right-cap"></div>
                        </pdf-columns>
                     </div>
                     <div class="table-row-even">
                        <pdf-columns class columns="5% 30% 30% 30% 5%">
                           <div class="left-cap"></div>
                           <div class="cell-001">Home Value</div>
                           <div class="cell-002" data-pdf-value="estHomeValue">$1,000,000</div>
                           <div class="cell-003" data-pdf-value="value_calc">$1,480,244</div>
                           <div class="right-cap"></div>
                        </pdf-columns>
                     </div>
                     <div class="table-row-odd">
                        <pdf-columns class columns="5% 30% 30% 30% 5%">
                           <div class="left-cap"></div>
                           <div class="cell-001">Reverse Mortgage</div>
                           <div class="cell-002" data-pdf-value="mortgageAmount">$500,000</div>
                           <div class="cell-003" data-pdf-value="mort_amt_calc">$500,000</div>
                           <div class="right-cap"></div>
                        </pdf-columns>
                     </div>
                     <div class="table-row-even addSpace">
                        <pdf-columns class columns="5% 30% 30% 30% 5%">
                           <div class="left-cap"></div>
                           <div class="cell-001">Interest</div>
                           <div class="cell-002" data-pdf-value="int_amt">$0</div>
                           <div class="cell-003" data-pdf-value="int_amt_calc">$403,054</div>
                           <div class="right-cap"></div>
                        </pdf-columns>
                     </div>
                     <div class="table-row-final">
                        <pdf-columns class columns="5% 30% 30% 30% 5%">
                           <div class="left-cap-blue"></div>
                           <div class="cell-001 cell-en">Remaining Home Equity </div>
                           <div class="cell-002" data-pdf-value="home_eqt">$500,000</div>
                           <div class="cell-003" data-pdf-value="home_eqt_calc">$577,191</div>
                           <div class="right-cap-blue"></div>
                        </pdf-columns>
                     </div>
                  </div>
                  <div class="graph">
                     <div class="results-statement">
                        After <b><span data-pdf-value="numberYears">10 years</span></b>
                        you could have <b><span data-disp-eqty data-pdf-value="home_eqt_calc">$272,009</span></b> remaining in home
                        equity.<span class="hidden data-zero-he"><sup>&#x2020;</sup></span>
                     </div>
                     <div class="graph-inner">
                        <img src="<?= CHIP_ASSETS_URI ?>/img/temp_graph.jpg" alt="graph" class="graph-img">
                        <div class="legend">
                           <div class="leg">
                              <table class="legend-tab">
                                 <tr>
                                    <td class="rev-mort-int-legicon"></td>
                                    <td class="legend-text">
                                       Home Equity
                                    </td>
                                 </tr>
                              </table>
                           </div>
                           <div class="leg">
                              <table class=" legend-tab">
                                 <tr>
                                    <td class="rev-mort-legicon"></td>
                                    <td class="legend-text">Interest</td>
                                 </tr>
                              </table>
                           </div>
                           <div class="leg">
                              <table class="legend-tab">
                                 <tr>
                                    <td class="home-value-legicon"></td>
                                    <td class="legend-text">Reverse Mortgage</td>
                                 </tr>
                              </table>
                           </div>
                        </div>
                     </div>
                  </div>
               </pdf-columns>
            </div>
         </div>
      </pdf-section>
      <pdf-section template="pdf-page-template">
         <!-- page 2 -->
         <div class="content-container">
            <div>
               <div class="table-container-003">
                  <div class="table-row-odd table-title">
                     <pdf-columns class="table-row-header" columns="2% 8% 15% 11% 15% 15% 15% 15% 4%">
                        <div class="left-cap"></div>
                        <div class="cell-001">Year</div>
                        <div class="cell-002">Reverse Mortgage </div>
                        <div class="cell-003">Interest Rate</div>
                        <div class="cell-004">Accrued Annual Interest</div>
                        <div class="cell-005">Estimated End of Year Mortgage Balance</div>
                        <div class="cell-006">Estimated
                           Future Home Equity
                        </div>
                        <div class="cell-007">Estimated Remaining <br>Home Equity</div>
                        <div class="right-cap"></div>
                     </pdf-columns>
                  </div>
                  <div class="table-row-even">
                     <pdf-columns class columns="2% 8% 15% 11% 15% 15% 15% 15% 4%">
                        <div class></div>
                        <div class="cell-001">0</div>
                        <div class="cell-002">$500,000</div>
                        <div class="cell-003">6%</div>
                        <div class="cell-004">$ -</div>
                        <div class="cell-005">$500,000</div>
                        <div class="cell-006">$1,000,000</div>
                        <div class="cell-007">$500,000</div>
                        <div class></div>
                     </pdf-columns>
                  </div>
                  <div class="table-row-odd">
                     <pdf-columns class columns="2% 8% 15% 11% 15% 15% 15% 15% 4%">
                        <div class></div>
                        <div class="cell-001">1</div>
                        <div class="cell-002">$500,000</div>
                        <div class="cell-003">6%</div>
                        <div class="cell-004">$30,450</div>
                        <div class="cell-005">$530,450</div>
                        <div class="cell-006">$1,040,000</div>
                        <div class="cell-007">$509,550</div>
                        <div class></div>
                     </pdf-columns>
                  </div>
               </div>
               <div class="legal-text foot-note-zero-he">&#x2020; The remaining home equity is $0 because the
                  client cannot have less than $0 equity, even though the reverse mortgage balance is greater than
                  the home value.
               </div>
               <div class="legal-text income-pdf-advantage-only">
                  <sup class="ia-sup">1</sup> Planned advances are subject to the current variable
                  interest rate, the
                  initial advance amount is subject to the interest rate selected.
               </div>
               <div class="legal-text special-rates-only"><sup class="special-rate-sup">2</sup> Special
                  interest rates are subject
                  to the selected term and will reset to the posted interest rate upon expiration of
                  special interest rate term.
               </div>
            </div>
            <!--                        <div class="spacer"></div>-->
            <div class="info-box">
               <div class="equity-icon">
                  <img src="<?= CHIP_ASSETS_URI ?>/img/info-equity-icon.png" alt="house" class="home-img">
               </div>
               <div class="equity-info"><span class="report-stem1">Based</span> on our calculations, after
                  <b><span data-pdf-value="numberYears" class="txtToLower">X years</span></b>&#xA0; you
                  could
                  have <b><span data-pdf-value="home_eqt_calc">$XXX</span></b> remaining in home equity.
               </div>
               <div class="corner-top-left-bar"><img src="<?= CHIP_ASSETS_URI ?>/img/top-left-bar.png" alt class>
               </div>
               <div class="corner-top-right-bar"><img src="<?= CHIP_ASSETS_URI ?>/img/top-right-bar.png" alt class>
               </div>
               <div class="corner-bottom-left-bar"><img src="<?= CHIP_ASSETS_URI ?>/img/bottom-left-bar.png" alt class>
               </div>
               <div class="corner-bottom-right-bar"><img src="<?= CHIP_ASSETS_URI ?>/img/bottom-right-bar.png" alt class>
               </div>
            </div>
            <div class="spacer" data-benefit-box></div>
            <div class="info-box data-benefit-box" data-benefit-box>
               <pdf-columns class columns="10% 90%">
                  <div class="benifits-icon">
                     <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon.png" alt="check mark" class="home-img">
                  </div>
                  <div class="equity-info">
                     <div class="benefit-text">Benefits of <span class="benefit-box-span-text selected-product">Income
                        Advantage</span>
                     </div>
                     <div class="benefit-box reverse-mortgage-benefit-box">
                        <pdf-columns class columns="3% 97%">
                           <div class="bullet-item">
                              <div class="benifits-icon-small">
                                 <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png" alt="bullet point" class="home-img">
                              </div>
                           </div>
                           <div>Access up to 55% of the value of your home in tax-free cash without
                              having to sell 
                           </div>
                        </pdf-columns>
                        <pdf-columns class columns="3% 97%">
                           <div class="bullet-item">
                              <div class="benifits-icon-small">
                                 <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png" alt="bullet point" class="home-img">
                              </div>
                           </div>
                           <div>Funds received are tax-free and can be used for whatever you choose
                           </div>
                        </pdf-columns>
                        <pdf-columns class columns="3% 97%">
                           <div class="bullet-item">
                              <div class="benifits-icon-small">
                                 <!-- <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png" alt="house"> -->
                                 <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png" alt="bullet point" class="home-img">
                              </div>
                           </div>
                           <div>No monthly mortgage payments required</div>
                        </pdf-columns>
                     </div>
                     <div class="benefit-box income-advantage-benefit-box">
                        <pdf-columns class columns="3% 97%">
                           <div class="bullet-item">
                              <div class="benifits-icon-small">
                                 <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png" alt="bullet point" class="home-img">
                              </div>
                           </div>
                           <div>Convenience of regularly scheduled advances</div>
                        </pdf-columns>
                        <pdf-columns class columns="3% 97%">
                           <div class="bullet-item">
                              <div class="benifits-icon-small">
                                 <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png" alt="bullet point" class="home-img">
                              </div>
                           </div>
                           <div>Provides you with additional income</div>
                        </pdf-columns>
                        <pdf-columns class columns="3% 97%">
                           <div class="bullet-item">
                              <div class="benifits-icon-small">
                                 <!-- <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png" alt="house"> -->
                                 <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png" alt="bullet point" class="home-img">
                              </div>
                           </div>
                           <div>Preserves investment portfolio</div>
                        </pdf-columns>
                        <pdf-columns class columns="3% 97%">
                           <div class="bullet-item">
                              <div class="benifits-icon-small">
                                 <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png" alt="bullet point" class="home-img">
                              </div>
                           </div>
                           <div>No monthly mortgage payments required</div>
                        </pdf-columns>
                     </div>
                     <div class="benefit-box chip-max-benefit-box">
                        <pdf-columns class columns="3% 97%">
                           <div class="bullet-item">
                              <div class="benifits-icon-small">
                                 <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png" alt="bullet point" class="home-img">
                              </div>
                           </div>
                           <div>Get access to cash for large unforeseen expenses</div>
                        </pdf-columns>
                        <pdf-columns class columns="3% 97%">
                           <div class="bullet-item">
                              <div class="benifits-icon-small">
                                 <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png" alt="bullet point" class="home-img">
                              </div>
                           </div>
                           <div>Funds received are tax-free and can be used for whatever you choose
                           </div>
                        </pdf-columns>
                        <pdf-columns class columns="3% 97%">
                           <div class="bullet-item">
                              <div class="benifits-icon-small">
                                 <!-- <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png" alt="house"> -->
                                 <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png" alt="bullet point" class="home-img">
                              </div>
                           </div>
                           <div>Avoid high-interest loans or an additional mortgage</div>
                        </pdf-columns>
                        <pdf-columns class columns="3% 97%">
                           <div class="bullet-item">
                              <div class="benifits-icon-small">
                                 <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png" alt="bullet point" class="home-img">
                              </div>
                           </div>
                           <div>No monthly mortgage payments required</div>
                        </pdf-columns>
                     </div>
                     <div class="benefit-box chip-open-benefit-box">
                        <pdf-columns class columns="3% 97%">
                           <div class="bullet-item">
                              <div class="benifits-icon-small">
                                 <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png" alt="bullet point" class="home-img">
                              </div>
                           </div>
                           <div>Access your home equity for short-term needs</div>
                        </pdf-columns>
                        <pdf-columns class columns="3% 97%">
                           <div class="bullet-item">
                              <div class="benifits-icon-small">
                                 <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png" alt="bullet point" class="home-img">
                              </div>
                           </div>
                           <div>Repay 100% of balance at any time with no prepayment charges</div>
                        </pdf-columns>
                        <pdf-columns class columns="3% 97%">
                           <div class="bullet-item">
                              <div class="benifits-icon-small">
                                 <!-- <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png" alt="house"> -->
                                 <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png" alt="bullet point" class="home-img">
                              </div>
                           </div>
                           <div>Flexibility to convert to a longer-term reverse mortgage solution at
                              anytime
                           </div>
                        </pdf-columns>
                        <pdf-columns class columns="3% 97%">
                           <div class="bullet-item">
                              <div class="benifits-icon-small">
                                 <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png" alt="bullet point" class="home-img">
                              </div>
                           </div>
                           <div>No monthly mortgage payments required</div>
                        </pdf-columns>
                     </div>
                  </div>
               </pdf-columns>
               <div class="corner-top-left-bar"><img src="<?= CHIP_ASSETS_URI ?>/img/top-left-bar.png" alt class>
               </div>
               <div class="corner-top-right-bar"><img src="<?= CHIP_ASSETS_URI ?>/img/top-right-bar.png" alt class>
               </div>
               <div class="corner-bottom-left-bar"><img src="<?= CHIP_ASSETS_URI ?>/img/bottom-left-bar.png" alt class>
               </div>
               <div class="corner-bottom-right-bar"><img src="<?= CHIP_ASSETS_URI ?>/img/bottom-right-bar.png" alt class>
               </div>
            </div>
            <!--                        <div class="spacer"></div>-->
            <div class="ready-box customizeable-report-only">
               <pdf-columns class columns="70% 30%">
                  <div class="ready-title">Ready to take the next step?</div>
                  <!-- <div class="call-number">
                     <a href="tel:18668222447" alt="phone" style="text-decoration: none;" class="advisor-phone">1.866.822.2447</a>
                     <div class="corner-top-left-bar">
                        <img src="<?= CHIP_ASSETS_URI ?>/img/top-left-bar.png" alt class>
                     </div>
                     <div class="corner-top-right-bar"><img src="<?= CHIP_ASSETS_URI ?>/img/top-right-bar.png" alt class></div>
                     <div class="corner-bottom-left-bar"><img src="<?= CHIP_ASSETS_URI ?>/img/bottom-left-bar.png" alt class></div>
                     <div class="corner-bottom-right-bar"><img src="<?= CHIP_ASSETS_URI ?>/img/bottom-right-bar.png" alt class></div>
                  </div> -->
               </pdf-columns>
            </div>
            <div class="name intro-box">
               <div class="intro-text">
                  If you would like to learn more about <b class="selected-product">Income Advantage</b>
                  and how it can be an
                  active tool in your financial plan, contact me, <b class="advisor-name">Jenniffer
                  Aanenson</b>, at
                  <b class="advisor-email">JAanenson@gmail.com</b> or reach me at <b class="advisor-phone">647-123-1234</b>.
               </div>
            </div>
            <div class="spacer"></div>
            <div class="legal-text">
               * Calculation results and chart are approximations based on the data you have entered and are for
               illustration purposes. HomeEquity Bank does not make any representations or warranties with respect
               to the calculation results. External factors are not accounted for
               in the calculations and are based on certain assumptions. The rate entered is a sample rate and is
               not considered a rate guarantee. HomeEquity Bank may change or update calculations without
               notification. This information is not intended as specific financial, legal, or tax
               advice for any individual and should not be relied on as such. Should the homeowner decide to
               proceed, an independent appraisal of the home, among other things, will be required in order to
               establish a precise evaluation.
            </div>
            <div class="spacer hidden"></div>
            <div class="legal-text hidden" data-zero-he>
               &#x2020; Due to our No Negative Equity Guarantee, as long as the client meets their mortgage
               obligations, HomeEquity Bank guarantees<sup>[1]</sup> that the amount they will have to pay
               on their due date will not exceed the fair market value of their home. If their home
               depreciates in value, or the mortgage amount due is more than the gross proceeds from the
               sale of the property, HomeEquity Bank covers the difference between the sale price and the
               loan amount.
            </div>
            <div class="spacer hidden"></div>
            <div class="legal-text hidden" data-zero-he>
               <sup>[1]</sup> Must maintain property, pay property taxes and homeowners&#x2019; insurance, and
               abide by your mortgage obligations. The guarantee excludes administrative expenses and
               interest that has accumulated after the due date.
            </div>
         </div>
         <!-- page 2 -->
      </pdf-section>
   </rm-html-pdf>
</div>
<img id="graph-bubble" alt src="<?= CHIP_ASSETS_URI ?>/images/bubble.png" class="hidden" style="display: none;">
<div id="spin-loader" style="display: none;">
   <div class="spin-loader loader"></div>
</div>
<!-- contact form Modal -->
<div class="modal fade" id="contactfrm" tabindex="-1" role="dialog" aria-labelledby="contactfrmTitle" aria-hidden="true">
   <div class="modal-dialog modal-dialog-centered" role="document">
      <div class="modal-content">
         <div class="modal-header">
            <h5 class="modal-title" id="">Chat with Sales</h5>
            <button type="button" class="close sales-close" id="sales-close" data-bs-dismiss="modal" aria-bs-label="Close">
            <span aria-hidden="true">&times;</span>
            </button>
         </div>
         <div id="msg-des" class="description container" style="display:none;">
            <small> Thank you for submitting. <br> Our support team will connect with you soon.</small>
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
   <div class="modal-dialog modal-dialog-centered mt-5" id="fi-sidebar-stay-infrm" role="document" style="width: 80%;">
      <div class="modal-content subscribe-form">
         <div class="modal-body ">
            <button type="button"  class="close sales-close" data-bs-dismiss="modal"  aria-bs-label="Close">
            <span aria-hidden="true">×</span>
            </button>
            <?php echo do_shortcode('[subscribe-form]'); ?>
         </div>
      </div>
   </div>
</div>
<!-- subscribe form Modal -->
<!-- PDF section ended -->
<?php get_footer(); ?>

<script>
   var site_url = "<?= home_url(); ?>";
   $(document).ready(function(){
       $('[data-toggle="tooltip"]').tooltip();
   });
  /* $(document).ready(function(){
       $('[data-bs-toggle="tooltip"]').tooltip();
   });*/
</script>
<!-- jQuery -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/FileSaver.js/2.0.5/FileSaver.min.js"></script>
<script src="<?= CHIP_ASSETS_URI ?>/js/fi-calculator/jquery.validate.js"></script>
<script src="<?= CHIP_ASSETS_URI ?>/js/fi-calculator/additional-methods.min.js"></script>
<script src="<?= CHIP_ASSETS_URI ?>/js/fi-calculator/jquery-ui.min.js"></script>
<script src="<?= CHIP_ASSETS_URI ?>/js/fi-calculator/autoNumeric.js"></script>
<script src="<?= CHIP_ASSETS_URI ?>/js/fi-calculator/jspdf.js"></script>
<script src="<?= CHIP_ASSETS_URI ?>/js/fi-calculator/open-sans.pdf-font.js"></script>
<script src="<?= CHIP_ASSETS_URI ?>/js/fi-calculator/rmlibrary.js"></script>
<!-- Define variables -->
<script src="<?= CHIP_ASSETS_URI ?>/js/fi-calculator/fi-define.js?ver=<?php echo rand(); ?>"></script>
<script src="<?= CHIP_ASSETS_URI ?>/js/fi-calculator/fi-custom.js"></script>
<script>
 $(window).on('load',function() {
 jQuery('#fi-calculator input.form-control').val('');
jQuery('#fi-calculator select').prop('selectedIndex', 0);
 //clear form data on page load
});
   __rmAmd.require(["main.js"]);
   $(document).ready(function() {
   $('.tool-tip').hover(function() {
       $('.info-text').fadeIn();
       }, function() {
           $('.info-text').fadeOut();
       });
   
       // sales-close
   
   });
   
   $(".sales-close").on('click', function(event) {
   
       $('input[name=name]').val('');
       $('input[name=phone]').val('');
       $('input[name=email]').val('');
       $('#profession').val('');
       // jQuery('input[name=preferred]').val('');
   
       $("input[name='preferred']").prop('checked', false);
       $("#contact-form").html(''); 
       $("#contact-form").html('Let us contact you');
       $("#contact-form").prop("disabled", false);
       $("#msg-des").hide();
       $("#contactForm").show();
   
   
       $(".success-msg-subscribe-form").hide();
       $("#subscribe-form").show();
   });
	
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



<style>
   .main-frm
   {
      width: 70%;
      margin-left: 5%;
   }
   .info {
      display: none;
      padding: 10px;
      background-color: #f9f9f9;
      border: 1px solid #ddd;
      margin-top: 10px;
   }
   /* Leader  */
   #spin-loader {
      z-index: 1000;
      position: fixed;
      top: 0;
      width: 100%;
      height: 100vh;
      text-align: center;
   }
   #spin-loader::before {
      content: "";
      background: rgb(0,0,0,0.5);
      position: fixed;
      width: 100%;
      height: 100vh;
      left: 0;
   }
   .spin-loader{
      margin: auto;
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      top: 0;
   }
   .spin-loader-scroll{
      overflow: hidden;
   }
   /* Leader  */
   /* Thank you msg */
   .success-msg-contact-form{
      display:none !important;
   }
   @media only screen and (max-width: 767px) {
      #fi-sidebar-stay-infrm{
         /* margin-left: 10%; */
      }
   }
   /* .success-msg-subscribe-form {
      position: relative;
      top: -20vh;
   } */
   /* Thank you msg */
</style>


<!-- Button trigger modal -->
<button type="button" id="down-pdf-popup" style="display:none;" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#PDFDownloadPopup">
</button>

<!-- Modal -->
<div class="modal fade" id="PDFDownloadPopup" tabindex="-1" role="dialog" aria-labelledby="PDFDownloadPopupTitle" aria-hidden="true">
  <div class="modal-dialog modal-dialog-centered" role="document">
    <div class="modal-content">
      <div class="modal-header">
            <h5> Are you sure you want to open PDF new tab?</h5>
      </div>
           
      <div class="modal-footer">
         <a type="button" id="downloadButton" href="" target="_blank" class="wp-block-button__link wp-element-button" >Yes</a>
         <a type="button" class="wp-block-button__link wp-element-button" id="downloadButtonClose" data-bs-dismiss="modal">No</a>
      </div>
    </div>
  </div>
</div>