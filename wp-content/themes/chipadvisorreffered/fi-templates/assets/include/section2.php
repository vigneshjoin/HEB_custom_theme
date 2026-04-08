<div class="accordion mt-3 accordion-2 hidden">
    <div class="accordion-item ">
        <h2 class="accordion-header" id="heading2">   
            <button class=" accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#section" aria-expanded="true" aria-controls="section"><span class="number">2</span> <span class="title"> <?= $steps["step2_title"] ?></span></button>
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
                            <p style="display: none;">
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
                                <th class="top-first-col text-white">CHIP Reverse Mortgage</th>
                                <th class="top-first-col text-white">CHIP Max</th>
                                <th class="top-first-col text-white">CHIP Open</th>
                                <th class="top-first-col text-white">Income Advantage</th>

                                <!-- <th scope="col" class="mobile-only-table">
                                    <p class="table-header-text mobile-only-table">CHIP Reverse Mortgage
                                    </p> -->
                                    <!-- <img id="logo-chip" alt="Chip reverse mortgage" src="<?= CHIP_ASSETS_URI ?>/images/CHIP.png" class="desktop-only-table"> -->
                                <!-- </th> -->
                                <!-- <th scope="col" class="mobile-only-table"> -->
                                    <!-- <p class="table-header-text mobile-only-table">CHIP Max</p> -->
                                    <!-- <img id="logo-max" alt="Chip max" src="<?= CHIP_ASSETS_URI ?>/images/Max.png" class="desktop-only-table"> -->
                                <!-- </th> -->
                                <!-- <th class="top-last-col  mobile-only-table" scope="col"> -->
                                    <!-- <p class="table-header-text mobile-only-table">CHIP Open</p> -->
                                    <!-- <img id="logo-open" alt="Chip Open" src="<?= CHIP_ASSETS_URI ?>/images/Open.png" class="desktop-only-table"> -->
                                <!-- </th> -->
                                <!-- <th scope="col" class="mobile-only-table">
                                    <p class="table-header-text mobile-only-table">Income Advantage</p> -->
                                    <!-- <img id="logo-ia" alt="Income advantage" src="<?= CHIP_ASSETS_URI ?>/images/IA.png" class="desktop-only-table"> -->
                                <!-- </th> -->
                            </tr>
                            </thead>
                            <tbody>
                            <tr class="row-gray est-quote-table-row">
                                <th scope="row">Details</th>
                                <td>Unlock home equity</td>
                                <td>Option for clients to access greater loan amounts</td>
                                <td>Access a short-term financing solution</td>
                                <td>Receive regular interval payments</td>
                            </tr>
                            <tr class="row-gray est-quote-table-row">
                                <th scope="row">Estimated Loan Amount<sup>*</sup></th>
                                <td class="chip-quote-range" colspan="4"><span></span></td>
                                <td class="max-quote-range" style="display: none;"><span></span></td>
                                <td class="open-quote-range" style="display: none;"><span></span></td>
                                <td class="ia-quote-range" style="display: none;"><span></span></td>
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
                            <a href="javascript:void(0);" class=" btn-download-Quote secondary" data-generate-pdf>Download quote</a>
                        </div>
                        <div class="right-btn">
                            <a href="javascript:void(0);" class=" btn-create-financial primary" data-get-fi>Create a financial illustration</a>
                        </div>
                    </div>
                </div>
                </div>
                <!--Section 2 ends-->
            </div>
        </div>
    </div>
</div>