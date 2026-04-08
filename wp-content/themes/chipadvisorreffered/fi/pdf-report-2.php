<!-- Reverse Mortgage Financial Illustration-1.pdf -->

<div class="container">
    <div class="pdf-report2" id="pdf-report2" style="display:none;">
        <div class="header">
            <img src="<?php echo home_url(); ?>/wp-content/themes/chipadvisorreffered/assets/img/logo_en2.jpg" alt="HomeEquity Bank">
            <div class="date"><?php echo date('F j, Y'); ?></div>
        </div>
        <div class="header-sub-hed">Reverse Mortgage Financial Illustration</div>
        <div class="content">

        <!-- <h1>Reverse Mortgage Financial Illustration</h1> -->
        <div class="">
            <div>
                <p>A reverse mortgage is a loan that allows you to access the equity in your home without requiring you to sell or make any regular mortgage payments. Home equity is the difference between the market value of your home and any remaining loans that are owed on the property.</p>
            </div>
        </div>
        <div class="summary_head">
            <img src="<?php echo home_url(); ?>/wp-content/themes/chipadvisorreffered/assets/img/house_image.jpg" alt="" style="width: 15%;">
            <p>Based on your inputs, here is a personalized summary of what your reverse mortgage and home equity could look like over time.</p>
        </div>
        <div class="summary">
            <div class="details">
                <div>
                    <p>Approximate Home Value: </p>
                    <strong><span class="font-bold" id="homeValue"></span></strong>
                    <p>Reverse Mortgage Amount: </p>
                    <strong><span class="font-bold" id="ReverseMortgageAmount"></span></strong>
                    <p>Years Remaining in Home: </p>
                    <strong><span class="font-bold" id="YearsRemaininginHome"></span></strong>
                </div>

                <div>
                    <p>Interest Rate Term:</p>
                    <strong><span class="font-bold" id="InterestRateTerm"></span></strong>
                    <p>Annual Home Appreciation Rate:</p>
                    <strong><span class="font-bold" id="annualHomeAppreciationRate"></span></strong>
                    <p>Selected Product: </p>
                    <strong><span class="font-bold" id="SelectedProduct"></span></strong>
                </div>

            </div>
        </div>

        <div >

        <div class="" >
            <table class="pdf-report-2-tbl-1 rates-table" id="pdf-report-2-tbl-2">
                <thead>
                    <tr>
                        <th></th>
                        <th>Today</th>
                        <th>In X Years</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Home Value</td>
                        <td></td>
                        <td></td>
                    </tr>
                    <tr>
                        <td>Reverse Mortgage</td>
                        <td></td>
                        <td></td>
                    </tr>
                    <tr>
                        <td>Interest</td>
                        <td>$0</td>
                        <td></td>
                    </tr>
                    <tr>
                        <td>Remaining Home Equity</td>
                        <td></td>
                        <td></td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div class="price-tag">
            <div class="graph-home-val" data-disp-eqty="">$XXXX</div>
        </div>

        <div class="pdf-canvas" id="pdf-canvas" >
        <!-- graph-container -->
        </div>

        </div>



        <div class="details-table" id="pop-tbl">
            <!-- Details table -->
            <table class="pop-tbl" id="popup-tbl">
                <tbody>
                        <tr class="title-row">
                        <th>Year</th>
                        <th>Reverse Mortgage</th>
                        <th>Interest Rate <sup class="special-rate-sup" style="display: none;">2</sup></th>
                        <th>Accrued Annual Interest</th>
                        <th>Estimated End of Year Mortgage Balance</th>
                        <th>Estimated Future Home Value</th>
                        <th>Estimated Remaining Home Equity</th>
                        </tr>
                </tbody>
            </table>
            <!-- Details table -->


        <div class="footnote"><br>
            <sup>1</sup> Special interest rates are subject to the selected term and will reset to the posted interest rate upon expiration of special interest rate term.
        </div>

        <div class="calculation-summary">
            <img src="dollar_icon.png" alt="Dollar Icon">
            <p>Based on our calculations, after <strong> <span id="year-selected-pdf"></span> </strong> you could have 
            <strong><span id="finalValPdf"></span></strong> remaining in home equity.</p>
        </div>

        <div class="benefits">
            <img src="check_icon.png" alt="Check Icon">
            <p><strong>Benefits of CHIP</strong><br>
            - Access up to 55% of the value of your home in tax-free cash without having to sell<br>
            - Funds received are tax-free and can be used for whatever you choose<br>
            - No monthly mortgage payments required</p>
        </div>

        <div class="disclaimer">
            * Calculation results and chart are approximations based on the data you have entered and are for illustration purposes. HomeEquity Bank does not make any representations or warranties with respect to the calculation results. External factors are not accounted for in the calculations and are based on certain assumptions. The rate entered is a sample rate and is not considered a rate guarantee. HomeEquity Bank may change or update calculations without notification. This information is not intended as specific financial, legal, or tax advice for any individual.
        </div>
    </div>
</div>