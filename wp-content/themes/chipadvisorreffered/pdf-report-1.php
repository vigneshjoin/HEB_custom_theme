<div class="container">
    <div id="pdf-report1" class="pdf-report1" style="display:none">
        <div class="header">
        <img src="<?php echo home_url(); ?>/wp-content/themes/chipadvisorreffered/assets/img/logo_en2.jpg">
            <div class="header-date"><?php echo date('F d, Y'); ?> </div>
        </div>
        <div class="content" style="color: #01414d;margin: 15px 50px;">
            <h5>Results:</h5>

            <table class="sec1-tbl">
                <tr>
                    <th><p><strong>Estimated Reverse Mortgage Amount:</strong></p></th>
                    <th id="Estimated-Reverse-Mortgage-Amount-pdf"></th>
                </tr>
                <tr>
                    <th><p><strong>Product:</strong></p></th>
                    <th id="Product-pdf"></th>
                </tr>
                <tr>
                    <td><p><strong>Term:</strong></p></td>
                    <td id="Term-pdf"></td>
                </tr>
                <tr>
                    <td><p><strong>Interest Rate:</strong></p></td>
                    <td id="InterestRate-pdf"></td>
                </tr>
            </table> 

            <div style="display: flex;">
                <div class="">
                    <h5 class="mt-3">Homeowner 1 Details:</h5>
                    <table class="sec1-tbl">
                        <tr>
                            <th><p><strong>Age:</strong></p></th>
                            <th id="age1-pdf"></th>
                        </tr>
                        <tr>
                            <th><p><strong>Gender:</strong></p></th>
                            <td id="gender1-pdf"></td>
                        </tr>
                        <tr>
                            <th><p><strong>Postal Code:</strong></p></th>
                            <td id="PostalCode-pdf"></td>
                        </tr>
                        <tr>
                            <th><p><strong>City:</strong></p></th>
                            <td id="city-pdf"></td>
                        </tr>
                        <tr>
                            <th><p><strong>Property Type:</strong></p></th>
                            <td id="PropertyType-pdf"></td>
                        </tr>
                        <tr>
                            <th><p><strong>Home Value:</strong></p></th>
                            <td id="HomeValue-pdf"></td>
                        </tr>
                    </table> 
                </div>

                <div class="homeowner1-optinal" style="display: none;">
                    <h5 class="mt-3">Homeowner 2 Details:</h5>
                    <table class="sec1-tbl">
                        <tr>
                            <th><p><strong>Age 2:</strong></p></th>
                            <th id="age2-pdf"></th>
                        </tr>
                        <tr>
                            <th><p><strong>Gender 2:</strong></p></th>
                            <th id="gender2-pdf"></th>
                        </tr>
                    </table>
                </div>
            </div>

            <div class="fs-5">
                <p class="">Your client may be eligible for a <b><span id="hv-prod"></span></b>. 
                    Please contact your Business Development Manager for more information. 
                    To locate your Business Development manager, please go to: <b>
                    <a href="http://www.hebadvisor.ca/bdm" target="_blank">www.hebadvisor.ca/bdm.</a></b>
                </p>
            </div>

            <h5 class="mt-3">Current Rates:</h5>
            <div class="table-section">
                <table class="rates-table">
                    <thead>
                        <tr class="first-row" style="background-color: #00414c;color: #fff;">
                            <th class="top-first-col ">Product</th>
                            <th scope="col">
                                <img id="" alt="Chip reverse mortgage" src="<?= CHIP_ASSETS_URI ?>/images/CHIP.png" class="desktop-only-table">
                            </th>
                            <th scope="col">
                                <img id="" alt="Income advantage" src="<?= CHIP_ASSETS_URI ?>/img/white-logo/IA.png" class="desktop-only-table">
                            </th>
                            <th scope="col">
                                <img id="" alt="Chip max" src="<?= CHIP_ASSETS_URI ?>/images/Max.png" class="desktop-only-table" style="width: 55%;">
                            </th>
                            <th class="top-last-col" scope="col">
                                <img id="" alt="Chip Open" src="<?= CHIP_ASSETS_URI ?>/img/white-logo/Open.png" class="desktop-only-table">
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="row-gray est-quote-table-row">
                            <th scope="row">Details</th>
                            <td>Unlock home equity</td>
                            <td>Receive regular interval payments</td>
                            <td>Access to home equity for homeowners aged 55-75</td>
                            <td>Access a short-term financing solution</td>
                        </tr>
                        <tr class="row-gray est-quote-table-row">
                            <th scope="row">Estimated Loan Amount<sup>*</sup></th>
                            <td class="chip-quote-range"><span></span></td>
                            <td class="ia-quote-range"><span></span></td>
                            <td class="max-quote-range"><span></span></td>
                            <td class="open-quote-range"><span></span></td>
                        </tr>

                        <tr class="row-gray est-quote-table-row">
                            <th scope="row">Estimated Loan Amount<sup>*</sup></th>
                            <td class="chip-quote-range"><span></span></td>
                            <td class="ia-quote-range"><span></span></td>
                            <td class="max-quote-range"><span></span></td>
                            <td class="open-quote-range"><span></span></td>
                        </tr>
                        <tr class="row-gray est-quote-table-row">
                            <th scope="row">Estimated Loan Amount<sup>*</sup></th>
                            <td class="chip-quote-range"><span></span></td>
                            <td class="ia-quote-range"><span></span></td>
                            <td class="max-quote-range"><span></span></td>
                            <td class="open-quote-range"><span></span></td>
                        </tr>
                        <tr class="row-gray est-quote-table-row">
                            <th scope="row">Estimated Loan Amount<sup>*</sup></th>
                            <td class="chip-quote-range"><span></span></td>
                            <td class="ia-quote-range"><span></span></td>
                            <td class="max-quote-range"><span></span></td>
                            <td class="open-quote-range"><span></span></td>
                        </tr>
                        <tr class="row-gray est-quote-table-row">
                            <th scope="row">Estimated Loan Amount<sup>*</sup></th>
                            <td class="chip-quote-range"><span></span></td>
                            <td class="ia-quote-range"><span></span></td>
                            <td class="max-quote-range"><span></span></td>
                            <td class="open-quote-range"><span></span></td>
                        </tr>

                        <tr class="row-gray est-quote-table-row">
                            <th scope="row">Estimated Loan Amount<sup>*</sup></th>
                            <td class="chip-quote-range"><span></span></td>
                            <td class="ia-quote-range"><span></span></td>
                            <td class="max-quote-range"><span></span></td>
                            <td class="open-quote-range"><span></span></td>
                        </tr>

                    </tbody>
                </table>
            </div>
            <br>
            <div class="footer-sec" style="margin-top: 13.9rem !important;">
                <div class="header" style="margin-left: -50px;margin-right: -50px;">
                    <img src="<?php echo home_url(); ?>/wp-content/themes/chipadvisorreffered/assets/img/logo_en2.jpg">
                    <div class="header-date"><?php echo date('F d, Y'); ?> </div>
                </div>
                <p class="fs-4 mt-3">For more information and the latest rates visit our site at</p>
                <p class="fs-5"><b><a href="https://www.hebadvisor.ca/">https://www.hebadvisor.ca</a></b></p>
                <p class="fs-6">
                    * Calculation results and chart are approximations based on the data you have entered and are for illustration purposes. HomeEquity Bank does not make any representations or warranties with respect to the calculation
                    results. External factors are not accounted for in the calculations and are based on certain assumptions. The rate
                    entered is a sample rate and is not considered a rate guarantee. HomeEquity Bank may change or update calculations without notification. This information is not intended as specific financial, legal, or tax advice for any individual and should not be relied on as such. Should the homeowner decide to proceed, an independent appraisal of the home, among other things, will be required in order to establish a precise evaluation.
                </p>
            </div>
        </div>
    </div>
</div>

