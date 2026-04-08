<!-- Sections -->
 <!-- accordion section STARTED -->
 <div class="main-accordion-section">
    <div class="accordion" id="accordionItems">
        <!-- 1st section  -->
        <div class="accordion-item" id="accordion-item-1">
            <h2 class="accordion-header" id="headingOne">
            <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
            <span class="number">1</span> <span class="title">Add your client's information</span>
            </button>
            </h2>
            <div id="collapseOne" class="accordion-collapse collapse show" aria-labelledby="headingOne" data-bs-parent="#accordionExample">
            <div class="accordion-body">

                <form action="" autocomplete="off" method="post" class="fi-calculator-frm" id="fi-calculator-frm" onsubmit="return false" name="fi-calculator-form">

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
                                    <option value="" selected="" disabled="">Select</option>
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
                                    <option value="" selected="" disabled="">Select</option>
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
                                    <option value="" selected="">Select</option>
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
                                    <option value="" selected="" >Select</option>
                                    <option value="m">Male</option>
                                    <option value="f">Female</option>
                                </select>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="mb-3">
                                <label class="estimated_value" for="property-value-for-quote">
                                    <div class="label_text"> Estimated Home Value</div>
                                    <div class="tool-tip"> <span class="tooltip_que">?</span><span class="info-text" style="display: none;">Should the homeowner(s) decide to apply, an independent home appraisal is required and will be used to determine the loan amount they are eligible to receive. </span></div>
                                </label>
                                <input type="hidden" name="property-value-for-quote-hidden" id="property-value-for-quote-hidden">
                                <input aria-required="true" class="form-control" placeholder="Estimated Home Value" maxlength="12" id="property-value-for-quote" data-format="currency_round" data-min="250000" data-max="999999999" data-a-sign="$" data-a-dec="." data-a-sep="," name="property_value_for_quote">
                                <label id="label-property-value-for-quote" for="property-value-for-quote" generated="true" class="error" style="display:none"> </label>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="mb-3">
                                <label for="home-type">Home Type &nbsp;</label>
                                <select aria-required="true" id="home-type" name="home_type" class="form-select">
                                    <option value="" disabled="" selected="">Home Type</option>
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
                                <label for="postal-code">Postal Code &nbsp;</label>
                                <input aria-required="true" class="form-control" placeholder="Postal Code" id="postal-code" maxlength="7" name="postal_code">
                                <label style="display:none;" for="postal-code" id="post-code-error" generated="true" class="error"></label>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="mb-3 place-city-disabled">
                                <label for="place-city">City/Town/Village </label>
                                <div class="col2" id="city_selection" data-selection="place-city">
                                    <select aria-required="true" name="citydrop" class="form-select hidden" id="city-dropdown" aria-label="City / Town / Village Dropdown"></select>
                                    <input type="hidden" id="prov" name="prov">
                                    <input placeholder="City/Town/Village" aria-required="true" type=" text" class="format-input " readonly="" id="place-city" name="city">
                                    <label for="place-city" style="display:none;" id="place-city-label" generated="true" class="error">Enter City/Town/Village</label>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-6"> </div>
                        <div class="col-md-6 frm-1">
                            <div class="mb-3">
                                <div class="questions-button-container next-btn ">
                                    <button type="submit" id="sec-1-btn" class="btn primary" data-btn-quote="">See rates</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
            </div>
        </div>
        <!-- 1st section  -->

        <!-- 2st section  -->
        <div class="accordion-item mt-3 hidden" id="accordion-item-2">
            <h2 class="accordion-header" id="headingTwo">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
            <span class="number">2</span> <span class="title"> Select the rate and product</span>
            </button>
            </h2>
            <div id="collapseTwo" class="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#accordionExample">
            <div class="accordion-body">

                <div class="section-2">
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
                    <div class="product-options "  id="option-table-content-tbl">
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
                                    <td class="heading">Unlock home equity</td>
                                    <td class="heading">Access to home equity for homeowners aged 55-75</td>
                                    <td class="heading">Access a short-term financing solution</td>
                                    <td class="heading">Receive regular interval payments</td>
                                </tr>
                                <tr class="row-gray est-quote-table-row">
                                    <th scope="row">Estimated Loan Amount<sup>*</sup></th>
                                    <td class="heading chip-quote-range"><span></span></td>
                                    <td class="heading max-quote-range"><span></span></td>
                                    <td class="heading open-quote-range"><span></span></td>
                                    <td class="heading ia-quote-range"><span></span></td>
                                </tr>
                            </tbody>
                        </table>
                        </div>
                        <div id="custom-error-label" class="custom-error-label">
                        <label id="err-select-product" style="display:none;" for="select-product" class="error">Select Product and Rate from the Product Options Table</label>
                        </div>
                        <div class="bottom-btn form-actions">
                            <label class="describe form-label" >Please select a rate to download your quote</label>
                        <div class="left-btn">
                            <a href="javascript:void(0);" class="btn-download-Quote secondary" data-generate-pdf>Download Quote</a>
                        </div>
                        <div class="right-btn">
                            <a href="javascript:void(0);" class="btn-create-financial primary" data-get-fi>Create a Financial illustration</a>
                        </div>
                        </div>
                    </div>
                </div>

            </div>
            </div>
        </div>
        <!-- 2st section  -->

        <!-- 3st section  -->
        <div class="accordion-item mt-3 hidden"  id="accordion-item-3">
            <h2 class="accordion-header" id="headingThree">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
            <span class="number">3</span> <span class="title"> Build your client's Financial Illustration</span>
            </button>
            </h2>
            <div id="collapseThree" class="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#accordionExample">
                <div class="accordion-body">

                    <div class="section-3">
                        <form action="" method="post" class="fi-calculator-frm-2" id="fi-calculator-frm-3" onsubmit="return false" name="fi-calculator-form-2">
                            <div class="d-flex">
                                <div class="row">
                                    <div class="col-md-6">
                                        <div class="mb-3">
                                        <label for="mortgage-amount" class="form-label">Estimated Mortgage Amount</label>
                                        
                                        
                                        <input id="ema" name="ema" class="input-field mort-value fetch-mort-value form-control" data-input-amt="" data-min="0" data-max="137500000" type="text" value="" aria-label="Estimated Mortgage Amount" data-a-sign="$" data-a-dec="." data-a-sep="," data-format="currency_round" placeholder="Estimated Mortgage Amount">


                                        <label style="display:none;" for="ema" id="error-mortgage-amt-label" generated="true" class="error"></label>
                                        </div>
                                    </div>
                                    <div class="col-md-6">
                                        <div class="mb-3">
                                        <label for="homeequity" class="form-label">Estimated Home Value</label>
                                        <input id="ehv" name="ehv" class="input-field home-value form-control" data-input-amt="" data-min="4545454.545454545" data-max="999999999" type="text" value="" aria-label="Estimated Home Value" placeholder="Estimated Home Value" data-a-sign="$" data-a-dec="." data-a-sep="," data-format="currency_round">
                                        <label style="display:none;" for="ehv" id="error-mortgage-amt2-label" generated="true" class="error"></label>
                                        </div>
                                    </div>
                                    <div class="col-md-6">
                                        <div class="mb-3">
                                        <label class="form-label" for="Interestrate">Interest Rate</label>


                                        <input id="intrestRate" name="intrestRate"  class="input-field term-value form-control" data-input-amt="" data-min="0" data-max="20"  type="text" value="" placeholder="Interest Rate" aria-label="Interest Rate" data-a-sign="%" data-p-sign="s" data-n-sep="true" data-format="percent_round">
                                        
                                        <label style="display:none;" for="intrestRate" id="error-intrestR-label" generated="true" class="error"></label>
                                        </div>
                                    </div>
                                    <div class="col-md-6">
                                        <div class="mb-3">
                                        <label class="form-label" for="length-of-term">Term</label>
                                        <select id="length-of-term" name="length_of_term" class="select form-select" aria-label="length term">
                                            <option value="">Select a term</option>
                                            <option value="Variable">Variable</option>
                                            <option value="6-Month">6-Month</option>
                                            <option value="1-Year">1-Year</option>
                                            <option value="3-Year">3-Year</option>
                                            <option value="5-Year">5-Year</option>
                                        </select>
                                        </div>
                                    </div>
                                    <div class="col-md-6 income-advantage-only hidden">
                                        <div class="mb-3">
                                        <label class="form-label" for="initialadvance">Initial Advance (lump sum payment)</label>
                                        <input id="iadv" name="iadv" class="input-field init-adv-value form-control" data-input-amt="" data-input-init-adv="" data-min="20000" data-max="2499000" maxlength="12" type="text" value="$20,000" aria-label="Initial Advance" placeholder="Initial Advance" data-a-sign="$" data-a-dec="." data-a-sep="," data-format="currency_round">
                                        <label style="display:none;" for="iadv" id="error-iadv-label" generated="true" class="error"></label>
                                        </div>
                                    </div>
                                    <div class="col-md-6 income-advantage-only hidden">
                                        <div class="mb-3">
                                        <label class="form-label" for="initialadvance">Planned Advance amount per month</label>
                                        <input id="paapm" name="paapm" class="input-field planned-adv form-control" data-input-amt="" data-input-plan-adv="" data-min="1000" data-max="2480000" maxlength="12" type="text" value="$1,000" aria-label="Planned Advances" placeholder="Planned Advances" data-a-sign="$" data-a-dec="." data-a-sep="," data-format="currency_round">
                                        <label style="display:none;" for="paapm" id="error-paapm-label" generated="true" class="error"></label>
                                        </div>
                                    </div>
                                    <div class="col-md-6 slider-wrap">
                                        <div class="mb-3">
                                        <label class="form-label" for="illustrated years">Years to Display</label>
                                        <div class="slidecontainer">
                                            <input type="range" min="1" max="20" value="10" class="slider home-year" aria-label="Years to Display range1" autofocus="" name="illustrated years" id="illustrated years">
                                            <input placeholder="Years to Display" class="form-control input-field percentage-field home-year" data-min="1" data-max="20" maxlength="3" type="text" value="10" aria-label="Years to Display" name="number_years" id="number-years" data-format="months">
                                        </div>
                                        </div>
                                    </div>
                                    <div class="col-md-6 slider-wrap">
                                        <div class="mb-3">
                                        <label class="form-label" for="Appreciation rate">Annual Home Appreciation Rate</label>
                                        <div class="slidecontainer">
                                            <input type="range" min="0" max="12" value="3" class="slider home-apr" aria-label="Home appreciation percentage range" autofocus="" id="Appreciation rate" name="Appreciation_rate">
                                            <input class="form-control input-field percentage-field home-apr" data-min="0" data-max="12" placeholder="Annual Home Appreciation Rate" maxlength="3" type="text" value="3%" aria-label="Annual Home Appreciation percentage" data-a-sign="%" data-p-sign="s" data-n-sep="true" id="appreciate-rate" name="appreciate_rate" data-format="percent_round">
                                        </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="form-actions">
                                <div class="row">
                                    <div class="col-md-6"> 
                                        <span class="description">Please fill in all fields for your financial summary </span> 
                                    </div>
                                    <div class="col-md-6">
                                        <div class="questions-button-container next-btn">
                                        <button type="submit" class="btn-yellow primary pull-right" data-result-btn="">See financial summary</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>

            </div>
        </div>
        <!-- 3st section  -->

        <!-- 4st section  -->
        <div class="accordion-item mt-3 hidden"  id="accordion-item-4">
            <h2 class="accordion-header" id="headingfour">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse4" aria-expanded="false" aria-controls="collapse4">
            <span class="number">4</span> <span class="title"> Financial Summary </span>
            </button>
            </h2>
            <div id="collapse4" class="accordion-collapse collapse" aria-labelledby="headingfour" data-bs-parent="#accordionExample">
            <div class="accordion-body">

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
                                                    <a class="btn-text pointer-cursor" data-table-popup data-bs-toggle="modal" data-bs-target="#modelViewTable">View Detailed table</a>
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
                                                <input placeholder="Phone Number" aria-label="Advisor Phone Number" aria-required="true" class="form-control number1" type="text" name="aphone" id="aphone">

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
        </div>
        <!-- 4st section  -->
    </div>
</div>
 <!-- accordion section END -->
<!-- Sections -->
