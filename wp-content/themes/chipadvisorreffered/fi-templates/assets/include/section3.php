<div class="accordion mt-3 accordion-3 hidden">
    <div class="accordion-item ">
        <h2 class="accordion-header" id="heading3">                
            <button class=" accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#section3" aria-expanded="true" aria-controls="section3"><span class="number">3</span> 
            <span class="title"> <?= $steps["step3_title"] ?></span>
            <div class="tool-tip3" style="margin-left: 10px;"> <span class="tooltip_que3">i</span> <span class="info-text mt-4"> <?= $step_3_hints; ?></span></div>
        </button>


            <!-- <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#section3" aria-expanded="true" aria-controls="section3"><span class="number">3</span> 
            <div class="title-wrap"> <div class="title"> <?= $steps["step3_title"] ?></div>
            <div class="sub-description"> <?= $step_3_hints; ?></div></div>
            </button> -->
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
                                <label  class="form-label" for="initialadvance">Planned Advance amount per month<sup>*</sup></label>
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
                    <div class="income-advantage-only hidden">
                          <p class="" id="step-3-description"><sup>*</sup>Planned Advances are issued at the posted variable rate (HomeEquity Bank Prime Rate + Guaranteed Spread).</p>
                    </div>
                    <div class="form-actions">
                        <div class="row">
                        <div class="col-md-6"> 
                            <span class="description">Please fill in all fields for your financial summary (<?= $step_3_hints; ?>)</span> 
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