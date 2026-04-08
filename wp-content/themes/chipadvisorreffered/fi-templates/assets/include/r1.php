<div class="pdf-container pdf-container-step-2" role="region" aria-label="Quote PDF Container">
   <rm-html-pdf id="client-pdf-content">
      <pdf-page-template id="pdf-page-template" size="letter">
         
         <div class="page-container">
            <div class="header" style="padding-left: 15px;">
               <pdf-columns class columns="76% 24%">
                  <div class="logo">
                     <img style="height: 54px; width: 176px;" src="<?= CHIP_ASSETS_URI ?>/img/logo_en2.jpg" alt="logo" class="logo">
                  </div>
                  <div style="margin-top: 20px; " class="date" data-pdf-date>March 31, 2019 </div>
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
                  <!--                                
                  <div class="spacer"></div>-->
                  <div class="row">
                     <pdf-columns class columns="25% 50%">
                        <div class="column-001">Estimated Reverse Mortgage Amount:</div>
                        <div class="column-002" data-pdf-value="mort" id="rates1Pdf_selected_amount" style="margin-top: 10px;">$XX,XXX</div>
                        <!-- <div class="column-003"></div>
                           <div class="column-004"></div> -->
                     </pdf-columns>
                  </div>
                  <div class="row result-section-pdf">
                     <pdf-columns class columns="25% 75%">
                        <div class="column-001">Product:</div>
                        <div class="column-002" data-pdf-value="product">Income Advantage</div>
                        <!-- <div class="column-003"></div>
                           <div class="column-004"></div> -->
                     </pdf-columns>
                  </div>
                  <div class="row result-section-pdf">
                     <pdf-columns class columns="25% 25% 25% 25%">
                        <div class="column-001">Term:</div>
                        <div class="column-002" data-pdf-value="term">5 Years</div>
                        <div class="column-003"></div>
                        <div class="column-004"></div>
                     </pdf-columns>
                  </div>
                  <div class="row result-section-pdf">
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
                     Your client may be eligible for a <span data-pdf-value="mort">$XXX</span> 
                     <b data-pdf-value="product" class="result-section-pdf">tesxt</b>Please contact your
                     Business Development Manager for more information. To locate your Business Development Manager, please go to: <b><a href="https://www.hebadvisor.ca/bdm">www.hebadvisor.ca/bdm.</a></b>
                  </div>
               </div>
               <!-- <div class="spacer"></div> -->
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
                           <!-- <img class="white-logo" alt="Chip reverse mortgage" src="<?= CHIP_ASSETS_URI ?>/img/white-logo/CHIP.png"> -->
                        </div>
                     </div>
                     
                     <div class="column-004">
                        <div class="info-box table-cell-chip table-cell-blue">
                        <div style="margin-top: 10px;">CHIP Max</div>
                           <!-- <img class="white-logo" alt="Chip Max" src="<?= CHIP_ASSETS_URI ?>/img/white-logo/Max.png"> -->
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
                        <div class="info-box table-cell-yellow" style="font-weight: bold;height:70px">Details
                        </div>
                     </div>
                     <div class="column-002">
                        <div class="info-box table-cell-yellow" style="font-weight: bold;height:70px;">Unlock home equity</div>
                     </div>
                     
                     <div class="column-004">
                        <div class="info-box table-cell-yellow" style="font-weight: bold;height:70px;">Option for clients to access greater loan amounts</div>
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
                  <pdf-columns class columns="20% 80% 0% 0% 0%">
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
                     
                     <div class="column-004" style="display: none;">
                        <div class="info-box table-cell-yellow max-quote-range" id="r1-pdf-amt" style="font-weight: bold">
                           <span>
                           N/A</span> <br>
                        </div>
                     </div>
                     <div class="column-005" style="display: none;">
                        <div class="info-box table-cell-yellow open-quote-range" style="font-weight: bold">
                           <span>
                           N/A</span> <br>
                        </div>
                     </div>

                     <div class="column-003" style="display: none;">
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
                  <b><a href="https://www.hebadvisor.ca/" target="_blank">
                     https://www.hebadvisor.ca/</a></b>
               </div>
            </div>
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