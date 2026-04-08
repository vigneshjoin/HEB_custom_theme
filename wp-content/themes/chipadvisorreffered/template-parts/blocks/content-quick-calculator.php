<?php
/**
 * Block Name: Quick Calcultor
 *
 * 
*/
$Title = get_field( 'title' );
$Description = get_field( 'description' );
$SubTitle = get_field( 'sub_title' );
// $rightSide = get_field( 'right_side' );
$prefil = get_field( 'pre_fil_right_side' );
$Class = get_field('class');

?>



<section class="quick-calculator-main dark-green-skew-bottom horizontal_tab">
    <div id="spin-loader" style="display: none;">
    <div class="spin-loader loader"></div>
    </div>
    <div class="sub-section">
        <div class="inner <?= $Class ?>">
            <div class="container">
                <div class="inner">
                    <div class="inner-section">
                        <div class="top-header pt-lg-3">
                            <h2 class="text-left"><?= $Title ?></h2>
                            <p class="text-left"><?= $Description ?></p>
                            
                        </div>

                        <div class="inner-section">                           
                            <div class="frm-section">
                                <div class="row">
                                    <div class="col-md-6">
                                        <form action="" id="quick-calculator" method="post" class="quick-calculator-frm">
                                            <h4 class="text-left"><?= $SubTitle ?></h4>
                                            <div class="row  d-flex">
                                                <div class="col-md-6">
                                                    <div class="mb-3">
                                                        <label for="age" class="form-label">Age</label>
                                                        <input type="number" name="age" id="age1" min="55" max="149" class="form-control" placeholder="Homeowner Age">
                                                    </div>
                                                </div>

                                                <div class="col-md-6">
                                                    <div class="mb-3">
                                                        <label for="gender" class="form-label">Gender</label>
                                                        <select name="gender" id="gender1" class="form-select">
                                                            <option value="" selected disabled>Select</option>
                                                            <option value="m">Male</option>
                                                            <option value="f">Female</option>
                                                        </select>
                                                    </div>
                                                </div>

                                                <div class="col-md-6">
                                                    <div class="mb-3">
                                                        <label for="property_value_for_quote" class="form-label">Estimated Home Value</label>
                                                        <input type="text" name="property_value_for_quote" id="property-value-for-quote" class="form-control" placeholder="Estimated Home Value">
                                                    </div>
                                                </div>

                                                <div class="col-md-6">
                                                    <div class="mb-3">
                                                        <label for="home_type" class="form-label">Home Type</label>
                                                        <!-- <select name="home_type" id="home_type" class="form-select">
                                                            <option value="">Select Home Type</option>
                                                            <option value="Apartment">Apartment</option>
                                                            <option value="House">House</option>
                                                            <option value="Condo">Condo</option>
                                                        </select> -->

                                                        <select aria-required="true" id="home-type" name="home_type" class="form-select valid">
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
                                                        <label for="postal_code" class="form-label">Postal Code</label>
                                                        <input type="text" name="postal_code" id="post-code" class="form-control" placeholder="Postal Code">
                                                        <label for="postal-code" id="post-code-error" generated="true" class="error" style="display:none;"></label>
                                                    </div>
                                                </div>

                                                <div class="col-md-6">
                                                    <div class="mb-3">

                                                        <label for="city" class="form-label">City/Town/Village  </label>

                                                        <div class="col2" id="city_selection" data-selection="place-city">
                                                            <select aria-required="true" class="form-select hidden form-control" name="city" id="city-dropdown" aria-label="City / Town / Village Dropdown" style="display:none;"></select>

                                                            <input type="hidden" id="prov" name="prov">

                                                            <input placeholder="City/Town/Village" aria-required="true" type=" text" class="form-control" readonly="" id="place-city" name="city">
                                                            
                                                            <!-- <label for="place-city" style="" id="place-city-label" generated="true" class="error" style="display: none;">Enter City/Town/Village</label> -->
                                                        </div>


                                                    </div>
                                                </div>

                                                <div class="col-md-12 text-end">
                                                    <div class="">
                                                        <button type="submit" id="update-quote" class="btn btn-warning update-quote">See estimate</button>
                                                    </div>
                                                </div>
                                            </div>
                                        </form>
                                    </div>
                                               
                                    <div class="col-md-6 right-section mobile-right-section">
                                        <div class="col-md-12">
                                            <div id="pre-fill-quick-calculator">
                                                <span><?= $prefil ?> </span>

                                            </div>
                                            <div id="api-result" style="display:none;">

                                                <div class="valid-result">
                                                    <div class="result-values1">
                                                        <span>
                                                            <h3 id="result-quote1"></h3> is the amount your client may be eligible for in tax-free cash.*
                                                        </span>
                                                    </div>
                                                    <div class="result-values2">
                                                        <span>
                                                            <h3 id="result-quote2"></h3> in tax-free funds may be available for your client*
                                                        </span>
                                                    </div>
                                                </div>

                                                <div class="invalid-result-check" style="display:none;">
                                                    <span id="post-code-error-"></span>
                                                </div>

                                                <div class="move-to-rm-page">

                                                <div class="desclaimer api-result">
                                            *"Get a Detailed Quote" provides a refined estimate with additional details for a customized illustration.
                                       
                                    </div>
                                                    <button class="btn btn-warning update-quote" id="pass-to-rm" type="button">Get a detailed quote <img src="<?= home_url() ?>/wp-content/themes/chipadvisorreffered/assets/img/next-right-arrow.svg" style="width: 10%;"></button>

                                                </div>
                                                
                                                
                                            </div>
                                        </div>
                                    </div>

                                    
                                </div>
                            </div>
                        </div>
                            
                        </div>
                        <!-- </form> -->
                    </div>
                </div>
            </div>
        </div>

    </div>
</section>

<script>
    var site_url = "<?= home_url(); ?>";
</script>



