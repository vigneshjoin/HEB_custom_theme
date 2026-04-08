<!-- Step 3 PDF report -->
<div class="pdf-container-fullreport" role="region" aria-label="Detailed PDF Container">
    <rm-html-pdf id="client-pdf-content" class="change-font-size">

        
        <!-- temp -->
        <pdf-page-template id="pdf-page-template" size="letter">
            <div class="page-container">
                <div class="header" style="padding-left: 15px;">
                    <pdf-columns class columns="76% 24%">
                        <div class="logo">
                            <img style="height: 54px; width: 176px;" src="<?= CHIP_ASSETS_URI ?>/img/logo_en2.jpg" alt="logo" class="logo">
                            <p class="logo-text" id="pdf-main-title-html"> Reverse Mortgage Financial
                                Illustration
                            </p>
                        </div>
                        <div class="date" style="margin-top: 60px;" data-pdf-date>March 31, 2019 </div>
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
                <div class="intro-box table-append">
                    <div class="intro-text">
                      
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
                        
                        <div class="spacer"></div>
                        
                    </div>
                    <div class="spacer"></div> 
                      
                <div class="info-box">
                    <pdf-columns class columns="50% 50%">
                        <div>
                            <div class="info-box-small">
                                <pdf-columns class columns="15% 85%">
                                    <div class="info-box-icon"><img
                                            src="<?= CHIP_ASSETS_URI ?>/img/info-box-icon_001.png" alt="icon of a house"
                                            class="info-box-icon-img"></div>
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
                                    <div class="info-box-icon"><img
                                            src="<?= CHIP_ASSETS_URI ?>/img/info-box-icon_002.png"
                                            alt="icon of reverse mortgage" class="info-box-icon-img"></div>
                                    <div class="info-box-details">
                                        <div class="info-box-details-title" id="info-box-details-title-IA">Estimated Reverse Mortgage Amount:</div>
                                        <div class="info-box-details-value" id="3rdPDFamt"
                                            data-pdf-value="mortgageAmount">
                                            $100,000
                                        </div>
                                    </div>
                                </pdf-columns>
                            </div>
                            <div class="info-box-small">
                                <pdf-columns class columns="15% 85%">
                                    <div class="info-box-icon"><img
                                            src="<?= CHIP_ASSETS_URI ?>/img/info-box-icon_003.png"
                                            alt="icon of a calendar" class="info-box-icon-img"></div>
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
                                    <div class="info-box-icon"><img
                                            src="<?= CHIP_ASSETS_URI ?>/img/info-box-icon_004.png"
                                            alt="icon of percentage" class="info-box-icon-img"></div>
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
                                    <div class="info-box-icon"><img
                                            src="<?= CHIP_ASSETS_URI ?>/img/info-box-icon_005.png"
                                            alt="icon of a house and a bill" class="info-box-icon-img"></div>
                                    <div class="info-box-details">
                                        <div class="info-box-details-title">Annual Home Appreciation Rate:</div>
                                        <div class="info-box-details-value" data-pdf-value="appreciateRate">6%
                                        </div>
                                    </div>
                                </pdf-columns>
                            </div>
                            <div class="info-box-small">
                                <pdf-columns class columns="15% 85%">
                                    <div class="info-box-icon"><img
                                            src="<?= CHIP_ASSETS_URI ?>/img/info-box-icon_006.png"
                                            alt="icon of selected product" class="info-box-icon-img"></div>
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
                    <div class="header-report" style="margin-top:25px;">Current Rates:</div>
                    <div class="row">
                        <pdf-columns class columns="20% 20% 20% 20% 20%">
                            <div class="column-001">
                                <div class="info-box table-cell-chip table-cell-blue">
                                    <div class="" style="margin-top: 10px;">Products</div>
                                </div>
                            </div>
                            <div class="column-002">
                                <div class="info-box table-cell-chip table-cell-blue">
                                    <div style="margin-top: 10px;">CHIP Reverse Mortgage</div>   
                                    <!-- <img class="white-logo" alt="Chip reverse mortgage"
                                        src="<?= CHIP_ASSETS_URI ?>/img/white-logo/CHIP.png"> -->
                                </div>
                            </div>

                            <div class="column-004">
                                <div class="info-box table-cell-chip table-cell-blue">
                                    <div style="margin-top: 10px;">CHIP Max</div>   
                                    <!-- <img class="white-logo" alt="Chip Max"
                                        src="<?= CHIP_ASSETS_URI ?>/img/white-logo/Max.png"> -->
                                </div>
                            </div>
                            <div class="column-005">
                                <div class="info-box table-cell-chip table-cell-blue">
                                    <div style="margin-top: 10px;">CHIP Open</div>   
                                    <!-- <img class="white-logo" alt="Chip open" src="<?= CHIP_ASSETS_URI ?>/img/white-logo/Open.png"> -->
                                    <!-- <div class="corner-top-right-bar"><img src="<?= CHIP_ASSETS_URI ?>/img/top-right-bar.png" alt class></div> -->
                                </div>
                            </div>
                            <div class="column-003">
                                <div class="info-box table-cell-chip table-cell-blue">
                                    <div style="margin-top: 10px;">Income Advantage</div>   
                                    <!-- <img class="white-logo" alt="Income advantage" src="<?= CHIP_ASSETS_URI ?>/img/white-logo/IA.png"> -->
                                </div>
                            </div>

                        </pdf-columns>
                    </div>
                    <div class="row">
                        <pdf-columns class columns="20% 20% 20% 20% 20%">
                            <div class="column-001">
                                <div class="info-box table-cell-yellow" style="font-weight: bold;height:50px">Details
                                </div>
                            </div>
                            <div class="column-002">
                                <div class="info-box table-cell-yellow" style="font-weight: bold;height:50px;">Unlock home equity</div>
                            </div>

                            <div class="column-004">
                                <div class="info-box table-cell-yellow" style="font-weight: bold;height:50px;">Option for clients to access greater loan amounts</div>
                            </div>
                            <div class="column-005">
                                <div class="info-box table-cell-yellow" style="font-weight: bold;height:50px;">Access a
                                    short-term financing solution</div>
                            </div>

                            <div class="column-003">
                                <div class="info-box table-cell-yellow" style="font-weight: bold;height:50px;">Receive
                                    regular interval payments</div>
                            </div>

                        </pdf-columns>
                    </div>
                    <div class="row">
                        <pdf-columns class columns="20% 80% 0% 0% 0%">
                            <div class="column-001">
                                <div class="info-box table-cell-yellow" style="font-weight: bold;height:32px">Estimated
                                    Loan Amount<sup>*</sup>
                                </div>
                            </div>
                            <div class="column-002">
                                <div class="info-box table-cell-yellow chip-quote-range" style="font-weight: bold;height:32px ">
                                    <span> Mortgage Quote<br></span>
                                </div>
                            </div>

                            <div class="column-004" style="display: none;">
                                <div class="info-box table-cell-yellow max-quote-range" style="font-weight: bold;height:32px">
                                    <span>
                                        N/A</span> <br>
                                </div>
                            </div>
                            <div class="column-005" style="display: none;">
                                <div class="info-box table-cell-yellow open-quote-range" style="font-weight: bold;height:32px">
                                    <span>
                                        N/A</span> <br>
                                </div>
                            </div>

                            <div class="column-003" style="display: none;">
                                <div class="info-box table-cell-yellow ia-quote-range" style="font-weight: bold;height:32px">
                                    <span> Mortgage
                                        Quote <br></span>
                                </div>
                            </div>

                        </pdf-columns>
                    </div>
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
                                you could have <b><span data-disp-eqty
                                        data-pdf-value="home_eqt_calc">$272,009</span></b> remaining in home
                                equity.<span class="hidden data-zero-he"><sup>&#x2020;</sup></span>
                            </div>
                            <div class="graph-inner">
                                <img src="<?= CHIP_ASSETS_URI ?>/img/temp_graph.jpg" alt="graph" class="graph-img">
                                <div class="legend">
                                    <pdf-columns class="d-flex" columns="35% 30% 35%">
                                        <div style="width: 100%;">
                                            <div style="display: inline-block; vertical-align: middle; background-color: #00414d; border: solid green; height: 10px; width: 10px; margin-right: 5px;"></div>
                                            <div style="display: inline-block; vertical-align: middle;">Home Equity</div>
                                        </div>

                                        <div style="width: 100%;">
                                            <div style="display: inline-block; vertical-align: middle; background-color: #79c691; border: solid green; height: 10px; width: 10px; margin-right: 5px;"></div>
                                            <div style="display: inline-block; vertical-align: middle;">Interest</div>
                                        </div>

                                        <div style="width: 100%;">
                                            <div style="display: inline-block; vertical-align: middle; background-color: #fcdd04; border: solid green; height: 10px; width: 10px; margin-right: 5px;"></div>
                                            <div style="display: inline-block; vertical-align: middle;">Reverse Mortgage</div>
                                        </div>

                                    </pdf-columns>
                                </div>
                                    <!-- <div class="leg d-flex"> -->
                                        
                                        <!-- <td class="legend-text"> Home Equity </td> -->
                                        <!-- <table class="legend-tab">
                                            <tr>
                                                <td class="rev-mort-int-legicon"></td>
                                                <td class="legend-text">
                                                    Home Equity
                                                </td>
                                            </tr>
                                        </table> -->
                                    <!-- </div>
                                    <div class="leg">
                                        <div style="background-color: green;border: solid green;height: 10px;width: 10px;"></div>
                                        <div>Interest</div> -->
                                        <!-- <table class=" legend-tab">
                                            <tr>
                                                <td class="rev-mort-legicon"></td>
                                                <td class="legend-text">Interest</td>
                                            </tr>
                                        </table> -->
                                    <!-- </div>
                                    <div class="leg">
                                        <div style="background-color: green;border: solid green;height: 10px;width: 10px;"></div>
                                        <div>Reverse Mortgage</div> -->
                                        <!-- <table class="legend-tab">
                                            <tr>
                                                <td class="home-value-legicon"></td>
                                                <td class="legend-text">Reverse Mortgage</td>
                                            </tr>
                                        </table> -->
                                    <!-- </div> -->
                                
                            </div>
                        </div>
                    </pdf-columns>
                </div>
                <div class="spacer"></div>
                <div>
                    <div class="table-container-003">
                        <div class="table-row-odd table-title">
                            <pdf-columns class="table-row-header" columns="8% 8% 12% 11% 14% 14% 14% 15% 4%">
                                <div class="left-cap"></div>
                                <div class="cell-001">Year</div>
                                <div class="cell-002">Reverse Mortgage </div>
                                <div class="cell-003">Interest Rate</div>
                                <div class="cell-004">Monthly</div>
                                <div class="cell-005">Accrued Annual Interest</div>
                                <div class="cell-006">Estimated End of Year Mortgage Balance</div>
                                <div class="cell-007">Estimated
                                    Future Home Equity
                                </div>
                                <div class="cell-008">Estimated Remaining <br>Home Equity</div>
                                <div class="right-cap"></div>
                            </pdf-columns>
                        </div>
                        <div class="table-row-even">
                            <pdf-columns class columns="8% 8% 12% 11% 14% 14% 14% 15% 4%">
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

                    <!-- <div class="content-container"> -->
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
                    <!-- </div> -->
                </div>
            </div>
        <!-- </pdf-section>
        <pdf-section template="pdf-page-template"> -->
            <!-- page 2 -->
            <div class="content-container">
                


                <!-- <div class="content-container"> -->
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
                    
                   
                    <div class="corner-bottom-right-bar"><img src="<?= CHIP_ASSETS_URI ?>/img/bottom-right-bar.png" alt
                            class>
                    </div>
                </div>
                <div class="spacer" data-benefit-box></div>

                <div class="info-box data-benefit-box" data-benefit-box>
                    <pdf-columns class columns="10% 90%">
                        <div class="benifits-icon">
                            <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon.png" alt="check mark"
                                class="home-img">
                        </div>
                        <div class="equity-info">
                            <div class="benefit-text">Benefits of <span
                                    class="benefit-box-span-text selected-product">Income
                                    Advantage</span>
                            </div>
                            <div class="benefit-box reverse-mortgage-benefit-box">
                                <pdf-columns class columns="3% 97%">
                                    <div class="bullet-item">
                                        <div class="benifits-icon-small">
                                            <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png"
                                                alt="bullet point" class="home-img">
                                        </div>
                                    </div>
                                    <div>Access up to 55% of the value of your home in tax-free cash without
                                        having to sell
                                    </div>
                                </pdf-columns>
                                <pdf-columns class columns="3% 97%">
                                    <div class="bullet-item">
                                        <div class="benifits-icon-small">
                                            <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png"
                                                alt="bullet point" class="home-img">
                                        </div>
                                    </div>
                                    <div>Funds received are tax-free and can be used for whatever you choose
                                    </div>
                                </pdf-columns>
                                <pdf-columns class columns="3% 97%">
                                    <div class="bullet-item">
                                        <div class="benifits-icon-small">
                                            <!-- <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png" alt="house"> -->
                                            <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png"
                                                alt="bullet point" class="home-img">
                                        </div>
                                    </div>
                                    <div>No monthly mortgage payments required</div>
                                </pdf-columns>
                            </div>
                            <div class="benefit-box income-advantage-benefit-box">
                                <pdf-columns class columns="3% 97%">
                                    <div class="bullet-item">
                                        <div class="benifits-icon-small">
                                            <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png"
                                                alt="bullet point" class="home-img">
                                        </div>
                                    </div>
                                    <div>Convenience of regularly scheduled advances</div>
                                </pdf-columns>
                                <pdf-columns class columns="3% 97%">
                                    <div class="bullet-item">
                                        <div class="benifits-icon-small">
                                            <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png"
                                                alt="bullet point" class="home-img">
                                        </div>
                                    </div>
                                    <div>Provides you with additional income</div>
                                </pdf-columns>
                                <pdf-columns class columns="3% 97%">
                                    <div class="bullet-item">
                                        <div class="benifits-icon-small">
                                            <!-- <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png" alt="house"> -->
                                            <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png"
                                                alt="bullet point" class="home-img">
                                        </div>
                                    </div>
                                    <div>Preserves investment portfolio</div>
                                </pdf-columns>
                                <pdf-columns class columns="3% 97%">
                                    <div class="bullet-item">
                                        <div class="benifits-icon-small">
                                            <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png"
                                                alt="bullet point" class="home-img">
                                        </div>
                                    </div>
                                    <div>No monthly mortgage payments required</div>
                                </pdf-columns>
                            </div>
                            <div class="benefit-box chip-max-benefit-box">
                                <pdf-columns class columns="3% 97%">
                                    <div class="bullet-item">
                                        <div class="benifits-icon-small">
                                            <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png"
                                                alt="bullet point" class="home-img">
                                        </div>
                                    </div>
                                    <div>Get access to cash for large unforeseen expenses</div>
                                </pdf-columns>
                                <pdf-columns class columns="3% 97%">
                                    <div class="bullet-item">
                                        <div class="benifits-icon-small">
                                            <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png"
                                                alt="bullet point" class="home-img">
                                        </div>
                                    </div>
                                    <div>Funds received are tax-free and can be used for whatever you choose
                                    </div>
                                </pdf-columns>
                                <pdf-columns class columns="3% 97%">
                                    <div class="bullet-item">
                                        <div class="benifits-icon-small">
                                            <!-- <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png" alt="house"> -->
                                            <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png"
                                                alt="bullet point" class="home-img">
                                        </div>
                                    </div>
                                    <div>Avoid high-interest loans or an additional mortgage</div>
                                </pdf-columns>
                                <pdf-columns class columns="3% 97%">
                                    <div class="bullet-item">
                                        <div class="benifits-icon-small">
                                            <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png"
                                                alt="bullet point" class="home-img">
                                        </div>
                                    </div>
                                    <div>No monthly mortgage payments required</div>
                                </pdf-columns>
                            </div>
                            <div class="benefit-box chip-open-benefit-box">
                                <pdf-columns class columns="3% 97%">
                                    <div class="bullet-item">
                                        <div class="benifits-icon-small">
                                            <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png"
                                                alt="bullet point" class="home-img">
                                        </div>
                                    </div>
                                    <div>Access your home equity for short-term needs</div>
                                </pdf-columns>
                                <pdf-columns class columns="3% 97%">
                                    <div class="bullet-item">
                                        <div class="benifits-icon-small">
                                            <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png"
                                                alt="bullet point" class="home-img">
                                        </div>
                                    </div>
                                    <div>Repay 100% of balance at any time with no prepayment charges</div>
                                </pdf-columns>
                                <pdf-columns class columns="3% 97%">
                                    <div class="bullet-item">
                                        <div class="benifits-icon-small">
                                            <!-- <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png" alt="house"> -->
                                            <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png"
                                                alt="bullet point" class="home-img">
                                        </div>
                                    </div>
                                    <div>Flexibility to convert to a longer-term reverse mortgage solution at
                                        anytime
                                    </div>
                                </pdf-columns>
                                <pdf-columns class columns="3% 97%">
                                    <div class="bullet-item">
                                        <div class="benifits-icon-small">
                                            <img src="<?= CHIP_ASSETS_URI ?>/img/info-benefit-icon-small.png"
                                                alt="bullet point" class="home-img">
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
                    
                    <div class="corner-bottom-right-bar"><img src="<?= CHIP_ASSETS_URI ?>/img/bottom-right-bar.png" alt
                            class>
                    </div>
                </div>
                <!--                        <div class="spacer"></div>-->
                <div class="ready-box customizeable-report-only">
                    <pdf-columns class columns="70% 30%">
                        <div class="ready-title">Ready to take the next step?</div>
                     
                    </pdf-columns>
                </div>
                <div class="name intro-box">
                    <div class="intro-text">
                        If you would like to learn more about <b class="selected-product">Income Advantage</b>
                        and how it can be an
                        active tool in your financial plan, contact me, <b class="advisor-name">Jenniffer
                            Aanenson</b>, at
                        <b class="advisor-email">JAanenson@gmail.com</b> or reach me at <b
                            class="advisor-phone">647-123-1234</b>.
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
                <!-- </div> -->
            </div>
            <!-- page 2 -->
        </pdf-section>
    </rm-html-pdf>
</div>