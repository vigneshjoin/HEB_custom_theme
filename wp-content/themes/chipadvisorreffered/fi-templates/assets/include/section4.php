<div class="accordion mt-3 accordion-4 hidden">
    <div class="accordion-item ">
        <h2 class="accordion-header" id="heading4">                
            <button class=" accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#section4" aria-expanded="false" aria-controls="section4"><span class="number">4</span> <span class="title"> <?= $steps["step4_title"] ?> </span></button>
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
                                                    <tr class="desktop-only desktop-header">
                                                        <th class="desktop-only desktop-header">
                                                            <div class="prod-img"> </div>
                                                            <!-- <img class="prod-img" src="<?= CHIP_ASSETS_URI ?>/images/IA-logo.png" alt="income advantage logo" width="95%"> -->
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
                                                    <a href="javascript:void(0);" class="btn-text view_detail_table" data-table-popup>View detailed table</a>
                                                    </div>
                                                    <div class="another-term-btn">
                                                    <a href="javascript:void(0);" class="btn-yellow secondary" data-start-over>Change product terms</a>
                                                    </div>
                                                </div>
                                                <div class="info-text-slider"><p>(Move slider left and right to review table variances)</p></div>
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
                                        <a href="javascript:void(0);" class="btn-yellow secondary" data-customize-report>Customize your financial report </a>
                                        </div>
                                    </div>
                                    <div class="cta-container contactapply">
                                        <div class="cta-button-container download-btn">
                                        <button class="downloadreportcta result-btn primary" data-download-button>
                                        Download financial report
                                        </button>
                                        </div>
                                    </div>
                                </div>
                                <div class="popup-details hidden" id="customize-popup">
                                <form method="post" onsubmit="return false" name="generate_pdf_popup" id="generate-pdf-popup">
                                    <input type="hidden" name="retURL" value="<?= home_url() ?>/thank-you" />
                        <input type="hidden" name="oid" value="<?= SF_ORGID ?>">
                        <input type=hidden name="recordType" id="recordType"
                                                                    value="<?= SF_RECTYPE ?>" />
                                                                    <input type=hidden name="Language__c" id="Language__c" value="<?= SF_LANG  ?>" />
                        <input type=hidden name="lead_source" id="lead_source"
                                                                    value="FI Calculator" />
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
                                                <input placeholder="First Name"  aria-label="Client First Name" class="form-control fname" name="fname1" type="text" value>
                                            </div>
                                        </div>
                                        <div class="details-content">
                                            <div class="content-title">
                                                <p>Last Name</p>
                                            </div>
                                            <div class="content-input">
                                                <input placeholder="Last Name" aria-label="Client Last Name" class="form-control lname" name="lname1" type="text" value>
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
                                                <input placeholder="First Name" aria-label="Advisor First Name" aria-required="true" class="form-control fname" name="first_name" type="text" value >
                                            </div>
                                        </div>
                                        <div class="details-content">
                                            <div class="content-title">
                                                <p>Last Name<sup>*</sup></p>
                                            </div>
                                            <div class="content-input">
                                                <input placeholder="Last Name" name="last_name" aria-label="Advisor Last Name" aria-required="true" class=" lname form-control" type="text" value>
                                            </div>
                                        </div>
                                        <div class="details-content">
                                            <div class="content-title">
                                                <p>Email Address<sup>*</sup></p>
                                            </div>
                                            <div class="content-input">
                                                <input placeholder="Advisor Email Address" aria-label="Advisor Email Address" aria-required="true" name="email" class=" email form-control" type="text" value>
                                            </div>
                                        </div>
                                        <div class="details-content">
                                            <div class="content-title">
                                                <p>Phone Number<sup>*</sup></p>
                                            </div>
                                            <div class="content-input">
                                                <input placeholder="Phone Number" aria-label="Advisor Phone Number" aria-required="true" class="form-control number1" type="text" name="phone" id="aphone" maxlength="12">
                                                <label for="aphone" id="custom-aphone-error" generated="true" class="error" style="display: none;"></label>
                                            </div>
                                        </div>
                                        
                                        <!-- <div> -->
                                            <div class="details-content">
                                                <div class="content-title">
                                                    <p>Channel type<sup>*</sup></p>
                                                </div>
                                                <div class="content-input">
                                                    <select name="industry" id="channel_type" class="cursor-pointer form-control form-select ">
                                                        <option class="cursor-pointer" selected disabled value="">Channel type</option>
                                                        <option class="cursor-pointer" value="Mortgage Broker">Mortgage Broker</option>
                                                        <option class="cursor-pointer" value="Wealth Advisor">Wealth Advisor</option>
                                                        <option class="cursor-pointer" value="Bank Professional">Bank Professional</option>
                                                    </select>
                                                </div>
                                            </div>

                                            <div class="details-content">
                                                <div class="content-title">
                                                    <p>Postal Code<sup>*</sup></p>
                                                </div>
                                                <div class="content-input">
                                                    <input placeholder="Postal Code" aria-label="Postal Code" aria-required="true" class="form-control" type="text" name="fpostal_code" id="fpostal_code">
                                                    <label for="postal_code" id="custom-fpostal-code-error" generated="true" class="error" style="display: none;"></label>
                                                </div>
                                            </div>

                                            <div class="details-content">
                                                <div class="content-title">
                                                    <p>City/Town/Village<sup>*</sup></p>
                                                </div>
                                                <div class="content-input" id="fcity_selection" data-selection="fcity-dropdown">
                                                    <select aria-required="true" class="form-select hidden" name="fcity" id="fcity-dropdown" aria-label="City / Town / Village Dropdown" class="hidden"></select>

                                                    <label for="fcity-dropdown"  style="display:none;" id="fcity-dropdown-label" generated="true" class="error">Enter City/Town/Village</label>

                                                    <input type="hidden" id="fprov" name="fprov">
                                                    <input placeholder="City/Town/Village" aria-required="true" type=" text" class="format-input " readonly id="fplace-city" name="fcity1">

                                                    <label for="fplace-city" style="display:none;" id="fplace-city-label" generated="true" class="error">Enter City/Town/Village</label>
                                                </div>
                                            </div>

                                        </div>
                                        <div class="cta-container contactapply">
                                            <div class="cta-button-container download-btn">
                                                <button type="submit" class="downloadreportcta result-btn primary" data-download-customize-report>
                                                Download customized financial report
                                                </button>
                                            </div>

                                            <div class="">
                                                <p class="legal-text-disclosure" style="color: var(--bs-accordion-color);">Please review our <a href="<?php echo HEB_SITE_URL; ?>privacy/" target="_blank" style="text-decoration: underline;">privacy policy</a> for details on how we handle and use your personal information.</p>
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
    </div> </div>
</div>