<div class="accordion accordion-1">
    <div class="accordion-item accordion-open">
        <h2 class="accordion-header" id="heading1">                
            <button class=" accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#section1" aria-expanded="true" aria-controls="section1">
            <span class="number">1</span> <span class="title"><?= $steps["step1_title"] ?></span></button>
        </h2>
        <div id="section1" class="accordion-collapse collapse show" aria-labelledby="heading1">
            <div class="accordion-body">
                <form action=""  class="" autocomplete="off" method="POST" onsubmit="return false" name="fi-calculator-form" id="fi-calculator">
                <div class="">
                    <div class="d-flex">
                        <!-- <form action="" method="post" id="fi-step1-frm" class="step-1"> -->
                        <div class="row">

                            <div class="left-section col-md-6">

                                <div class="col-md-12">
                                    <div class="sub_head">
                                        <label for="home-owner2">Homeowner 1 </label>
                                    </div>
                                </div>

                                <div class="col-md-12">
                                    <div class="mb-3">
                                        <label for="age1" class="form-label">Age</label>

                                        <!-- <select id="age1" name="age1" class="select entered form-select" aria-required="true" aria-label="Homeowner Age">
                                            <option Value="" selected disabled>Select</option>
                                            <?php 
                                                // for($i=55; $i<= 110; $i++){
                                                // echo '<option value="'.$i.'">'.$i.'</option>';
                                                // }
                                                ?>
                                        </select> -->

                                        <input type="number" id="age1" name="age1" class="entered format-input" aria-required="true" min="55" max="149" aria-label="Homeowner Age" placeholder="Homeowner Age" required>
                                    </div>
                                </div>

                                <div class="col-md-12">
                                    <div class="mb-3">
                                        <label for="gender1">Gender</label>
                                        <select aria-required="true" id="gender1" name="gender1" class="form-select select" aria-label="Homeowner Gender">
                                            <option value="" selected disabled >Select</option>
                                            <option value="m">Male</option>
                                            <option value="f">Female</option>
                                        </select>
                                    </div>
                                </div>                                
                            </div>



                            <div class="right-section col-md-6">
                                <div class="col-md-12">
                                    <div class="sub_head">
                                        <label for="home-owner2">Homeowner 2 (Optional) </label>
                                    </div>
                                </div>

                                <div class="col-md-12">
                                    <div class="mb-3">
                                        <label for="age2">Age</label>
                                        <!-- <select id="age2" class="form-select " name="age2" aria-label="Second Homeowner Age"> -->
                                            <!-- <option value="" selected>Select</option> -->
                                            <?php 
                                                // for($i=55; $i<= 110; $i++){
                                                // echo '<option value="'.$i.'">'.$i.'</option>';
                                                // }
                                                ?>
                                        <!-- </select> -->

                                        <input type="number" id="age2" name="age2" class="format-input" max="149" aria-required="true" min="55" aria-label="Second Homeowner Age" placeholder="Second Homeowner Age" required>

                                    </div>
                                </div>

                                <div class="col-md-12">
                                    <div class="mb-3">
                                        <label for="gender2">Gender</label>
                                        <select id="gender2" name="gender2" class="form-select select" aria-label="Second Homeowner Gender">
                                            <option value selected>Select</option>
                                            <option value="m">Male</option>
                                            <option value="f">Female</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div class="col-md-6">
                                <div class="mb-3">
                                    <label class="estimated_value" for="property-value-for-quote">
                                        <div class="label_text"> Estimated Home Value</div>
                                        <div class="tool-tip"> <span class="tooltip_que">?</span> <span class="info-text" ><?= $step_1_EHV_hints; ?></span></div>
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
                                    <input aria-required="true" type="text" class="form-control" placeholder="Postal Code" id="postal-code" name="postal_code">
                                    <label style="display:none;" for="postal-code" id="post-code-error" generated="true" class="error"></label>
                                </div>
                            </div>

                            <div class="col-md-6">
                                <div class="mb-3">
                                    <label for="place-city">City/Town/Village </label>
                                    <div class="col2" id="city_selection" data-selection="place-city">
                                        <select aria-required="true" class="form-select hidden" name="city" id="city-dropdown" aria-label="City / Town / Village Dropdown" class="hidden"></select>
                                        <input type="hidden" id="prov" name="prov">
                                        <input placeholder="City/Town/Village" aria-required="true" type=" text" class="format-input " readonly id="place-city" name="city">
                                        <label for="place-city" style="display:none;" id="place-city-label" generated="true" class="error">Enter City/Town/Village</label>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="col-md-6"> </div>

                            <div class="col-md-12 frm-1">
                                <div class="mb-3">
                                    <div class="questions-button-container next-btn d-flex justify-content-end mt-3">
                                        <div class=" hidden step-1-hit" >
                                            <input type="hidden" id="estimated-rm-amount" value="$XX,XXX">
                                            <div>
                                                <p><span class="bubble-yellow" id="range-bubble-hit" style="font-weight: 700;font-size: 25px;"></span><sup>*</sup> is the amount your client may be eligible for in tax-free cash.</p>

                                                <p class="sub-description-small"><sup>*</sup>This quote is an estimate only.  Actual approved amounts will vary based on a detailed review and may be subject to different rates than posted. For a more detailed assessment, please speak with your BDM or BDA.</p>
                                                <!-- <p>
                                                    Your client may be eligible for up to 
                                                    <span class="bubble-yellow" id="range-bubble-hit" style="font-weight: 700;">$111,500</span> in tax-free cash.
                                                </p> -->
                                            </div>
                                        </div>
                                        <div class="sec-1-quote-btn-section">
                                            <button type="button" id="sec-1-quote-btn" class="btn primary">See quote</button>
                                        </div>                                       

                                        <!-- <button type="button" id="sec-1-quote-btn" class="btn text-decoration-underline">See quote111</button> -->
                                    
                                        <!-- <button type="submit" id="sec-1-btn" class="btn primary" data-btn-quote>Next step</button> -->
                                    </div>                                    
                                </div>
                            </div>

                            <div class="col-md-12 d-flex hidden" id="sec-1-quote-button-section">
                                <div class="col-md-6">
                                    <button href="javascript:void(0);" class=" btn-download-Quote secondary" id="step1PdfDownload">Download quote</button>
                                </div>
                                <div class="col-md-6">
                                    <button type="submit" id="sec-1-btn" data-btn-quote="" style="/*! text-align: right; */" class="btn primary pull-right">See rates</button>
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
