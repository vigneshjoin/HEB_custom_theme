
jQuery(document).ready(function () {
    $(".handle").on("mousedown touchstart", function (event) {
        clicking = true;
        event.preventDefault();
    });
    
    $("body").on("mouseup touchend", function () {
        clicking = false;
    });
    
    $(".handle").on("dragover", function () {
        return false;
    });
});
    
//data-btn-quote section 1 click
jQuery("[data-btn-quote]").on("click", function () {

    $(".selected-chip-rate").click();
    $(".accordion-2").removeClass('hidden');
    /*comment click event */
    //$(".accordion-1 button.accordion-button").click();
    $("#err-select-product").remove();
    $(".accordion-2").get(0)?.scrollIntoView({ behavior: 'smooth' });

   /* if($(".accordion-2 h2 button").hasClass('collapsed')){
        $(".accordion-2 h2 button").click();
        $('.accordion-1').get(0)?.scrollIntoView({ behavior: 'smooth' });
    }else{
        if($(".accordion-1 h2 button").hasClass('collapsed')){
            $(".accordion-1 h2 button").click();
        }
        $('.accordion-1').get(0)?.scrollIntoView({ behavior: 'smooth' });
    }*/
    return false;

    
    if (isNullOrEmpty($("#city-dropdown").val()) && $("#place-city").val() == '') {
        $("#place-city").addClass('error');
        // setTimeout(function(){  
            $("#city-dropdown").addClass('error'); 
            $("#place-city").addClass('error'); 
            $("#place-city-label").show(); 
        // }, 300);
    }else{
        $("#place-city").removeClass('error');
        $("#city-dropdown").removeClass('error'); 
        $("#place-city-label").hide();
    }
    //validateQuote
    // jQuery("#fi-calculator").valid();
    getValueForQuote();
    jQuery('#place-city').removeClass('error');
    jQuery(".accordion-2").addClass('hidden');
    jQuery(".accordion-3").addClass('hidden');
    jQuery(".accordion-4").addClass('hidden');
    // validatingSection1();
    var validFrm =  validateQuote();
    //var validFrm=validatingSection1();
    if(validFrm) {
        jQuery('#label-property-value-for-quote').hide();
        jQuery('#label-property-value-for-quote').html('');
        getRatesAndQuoteAPICall();
    }  
    
    jQuery(".accordion-2").addClass('hidden');
});


jQuery("[data-get-FI]").on("click", function () {
    //jQuery("#length-of-term").attr("disabled", true);

    var accordion3 = true;

    if (IsFinancialIllustration == "true") {
        product_selection.property_value = 700000;
        product_selection.mort_min = 300000;
        product_selection.mort_max = 345000;
    }
    if (
        product_selection.product_rate != 0 &&
        product_selection.product_duration != "" &&
        product_selection.product_rate != ""
    ) {
        if (product_selection.product_name !== element_mapping.elementMap.strings[lang].ia) {
            jQuery(".income-advantage-only").addClass("hidden");
            jQuery(element_mapping.elementMap.financial_illustration_calculator.mortgage).attr("data-min", 0);
        } else {
            jQuery(".income-advantage-only").removeClass("hidden");
            jQuery(element_mapping.elementMap.financial_illustration_calculator.mortgage).attr("data-min", 21000);
        }


        jQuery(element_mapping.elementMap.financial_illustration_calculator.term_length).val(product_selection.product_duration);
        jQuery(element_mapping.elementMap.financial_illustration_calculator.mortgage).attr(
            "data-max",
            formatInput("", product_selection.property_value) * 0.55
        );
        var homeValue = product_selection.mort_max / 0.55;
        homeValue < 250000 ? (homeValue = 250000) : "";
        jQuery(element_mapping.elementMap.financial_illustration_calculator.home_value).attr("data-min", homeValue);


        if (product_selection.product_name == element_mapping.elementMap.strings[lang].max) {
            jQuery(element_mapping.elementMap.financial_illustration_calculator.mortgage).val(
                formatInput("currency", product_selection.mort_max)
            );
            // jQuery("#selected-amt-pdf").html(formatInput("currency", product_selection.mort_min)) 
        } else {
            jQuery(element_mapping.elementMap.financial_illustration_calculator.mortgage).val(
                formatInput("currency", product_selection.mort_min)
            );

            // jQuery("#selected-amt-pdf").html(formatInput("currency", product_selection.mort_min))
        }


        jQuery(element_mapping.elementMap.financial_illustration_calculator.home_value).val(
            formatInput("currency", product_selection.property_value)
        );
        jQuery(element_mapping.elementMap.financial_illustration_calculator.interest_rates).val(
            formatInput("percent", product_selection.product_rate)
        );


        // console.log("element map");
        // console.log(element_mapping.elementMap);
        // console.log("mortgage"+formatInput("", jQuery(element_mapping.elementMap.financial_illustration_calculator.mortgage).val()));
        // console.log("planned_advance"+formatInput("", jQuery(element_mapping.elementMap.financial_illustration_calculator.planned_advance).val()));

        jQuery(element_mapping.elementMap.financial_illustration_calculator.initial_advance).attr(
            "data-max",
            Math.round(
                formatInput("", jQuery(element_mapping.elementMap.financial_illustration_calculator.mortgage).val()) -
                formatInput("", jQuery(element_mapping.elementMap.financial_illustration_calculator.planned_advance).val())
            )
        );
        jQuery(element_mapping.elementMap.financial_illustration_calculator.planned_advance).attr(
            "data-max",
            Math.round(formatInput("", jQuery(".fetch-mort-value").val())) -
            Math.round(formatInput("", jQuery(element_mapping.elementMap.financial_illustration_calculator.initial_advance).val()))
        );
        jQuery(element_mapping.elementMap.financial_illustration_calculator.home_year).val(10);
        jQuery(element_mapping.elementMap.financial_illustration_calculator.home_apr).val(formatInput("percent_round", 3));
        jQuery(".slidecontainer input[type='range'].home-apr").val(3);
        jQuery(".section-financial-illustration").removeClass("hidden");
        jQuery(".section-financial-illustration input").removeClass("error-outline");
        
        // pageScroll(document.getElementsByClassName("section-financial-illustration")[0].offsetTop);
        
        jQuery(element_mapping.elementMap.financial_illustration_calculator.interest_rates).removeClass("value-changed");
        jQuery("#custom-error-label").empty();
        $(".accordion-3").show();
        // $(".accordion-3 button.accordion-button").click(); 
    } else {
        jQuery("#custom-error-label").empty().show().append('<label id="err-select-product" for="select-product" class="error">Select an interest rate from the table to generate the Financial Illustration</label>');
        accordion3 = false;
    }
    
    if( accordion3 ){
       

        // jQuery('html, body').animate({
        //     scrollTop: jQuery('.rm-calculator').offset().top
        // }, 1000); 

        jQuery(".accordion-3").removeClass('hidden');
        if($("#heading3 button").hasClass("collapsed")){
            jQuery(".accordion-3 button.accordion-button").click();
        }
        jQuery('html, body').animate({
            scrollTop: jQuery('.accordion-3').offset().top-70
        }, 1000);
    }
    else 
        jQuery(".accordion-3").show().addClass('hidden');                
        $(".rate-sheet-download-btn").attr('href', '#');
        $(".fact-sheet-download-btn").attr('href', '#');
        $(".brochure-sheet-download-btn").attr('href', '#');
        $(".faq-sheet-download-btn").attr('href', '#');
        
    if($("#selected-prod").val() > 0 ){

        if($("#selected-prod").val() == 1){
            $(".rate-sheet-download-btn").attr('href', $("#chip_reverse_mortgage-rate").val() );
            $(".fact-sheet-download-btn").attr('href', $("#chip_reverse_mortgage-fact").val() );
            $(".brochure-sheet-download-btn").attr('href', $("#chip_reverse_mortgage-brochure").val() );
            $(".faq-sheet-download-btn").attr('href', $("#chip_reverse_mortgage-faq").val() );
        }
        if($("#selected-prod").val() == 2){
            $(".rate-sheet-download-btn").attr('href', $("#income_advantage-rate").val() );
            $(".fact-sheet-download-btn").attr('href', $("#income_advantage-fact").val() );
            $(".brochure-sheet-download-btn").attr('href', $("#income_advantage-brochure").val() );
            $(".faq-sheet-download-btn").attr('href', $("#income_advantage-faq").val() );
        }
        if($("#selected-prod").val() == 3){
            $(".rate-sheet-download-btn").attr('href', $("#chip_max-rate").val() );
            $(".fact-sheet-download-btn").attr('href', $("#chip_max-fact").val() );
            $(".brochure-sheet-download-btn").attr('href', $("#chip_max-brochure").val() );
            $(".faq-sheet-download-btn").attr('href', $("#chip_max-faq").val() );
        }if($("#selected-prod").val() == 4){
            $(".rate-sheet-download-btn").attr('href', $("#chip_open-rate").val() );
            $(".fact-sheet-download-btn").attr('href', $("#chip_open-fact").val() );
            $(".brochure-sheet-download-btn").attr('href', $("#chip_open-brochure").val() );
            $(".faq-sheet-download-btn").attr('href', $("#chip_open-faq").val() );
        }
    }
    setTimeout(function(){ $('.circle-check').prop('checked', false); }, 3000);
   /* if(!$(".accordion-1 h2 button").hasClass('collapsed')){
        $(".accordion-1 h2 button").click();
    }*/
    
});

/* on key press event for planned advance amount */
jQuery("#paapm").keyup(function(){
        
    var planned_adv     =   Math.round(formatInput("", jQuery("#paapm").val()));
    if(planned_adv  >=  1000){

        var PAmax = Math.round(formatInput("", jQuery("#ema").val()))  - Math.round(formatInput("", jQuery("#iadv").val())) ;

        if(PAmax < Math.round(formatInput("", jQuery("#paapm").val()) )){

            jQuery("#paapm").addClass("error");
            jQuery("#error-paapm-label").empty().show().html('Planned Advance amount should be less than or equal to the Estimated Mortgage Amount minus the Initial Advance');
        }else{
            jQuery("#paapm").removeClass("error");
            jQuery("#error-paapm-label").hide();
        }
    }else if(planned_adv    <   1000){

        jQuery("#paapm").addClass("error");
        jQuery("#error-paapm-label").empty().show().html('Planned Advance amount should be less than or equal to the Estimated Mortgage Amount minus the Initial Advance');

    }
});

$(".slidecontainer input[type='range']").on("input change", function () {
    if (jQuery(this).hasClass("home-apr")) {
        jQuery(this)
            .siblings("input")
            .val(formatInput("percent_round", jQuery(this).val()));
        jQuery(this)
            .siblings("input")
            .addClass("completed-field");
    } else {
        jQuery(this)
            .siblings("input")
            .val(formatInput("", jQuery(this).val()));
        jQuery(this)
            .siblings("input")
            .addClass("completed-field");
        jQuery(".result-section").is(":visible") ? reverseMortCal(false, false) : "";
    }
});

$(".slidecontainer input[type='text']").on("change", function () {
    // validateInputs(this);
    _formattedVal = formatInput("", parseNumber(jQuery(this).val()) || 0);
    jQuery(this)
        .siblings("input[type='range']")
        .val(_formattedVal);
    jQuery(this).val(formatInput("percent", _formattedVal));
    jQuery(this).addClass("completed-field");
});

$(".slidecontainer input").on("change", function (event) {
    event.target.value = Math.round(formatInput("", event.target.value));
    if (validateInputs(event, true, true)) {
        //openPopup(element_mapping.elementMap.strings[lang].popheading.error, element_mapping.elementMap.strings[lang].outOfRange);
        applyPopupAccessibility(this, jQuery("[data-info-popup]"));
    }
    if (jQuery(this).hasClass("home-apr")) {
        
        jQuery(this)
            .siblings("input")
            .addClass("completed-field");
    } else {
        
        jQuery(this)
            .siblings("input")
            .addClass("completed-field");
        jQuery(".result-section").is(":visible") ? reverseMortCal(false, false) : "";
    }
});

$("#length-of-term").on("change", function () {
    if (isNullOrEmpty(jQuery(this).val())) {
        jQuery(this).addClass("error-outline");
        jQuery("#error-length-of-term").show().html(element_mapping.elementMap.strings[lang].selectTerm)
        
    } else {
        jQuery(this).removeClass("error-outline");
        jQuery("#error-length-of-term").hide();

    }
});


jQuery("[data-input-amt]").on("change", function () {

    jQuery("#error-mortgage-amt-label").empty().hide();
    jQuery("#ehv").removeClass('error');
    jQuery("#error-mortgage-amt2-label").empty().hide();

    if (!(jQuery(this).hasClass("init-adv-value") || jQuery(this).hasClass("planned-adv"))) {
        if (validateInputs(event, true, false)) {
                if(jQuery(this).hasClass("mort-value")){
                // openPopup(element_mapping.elementMap.strings[lang].popheading.error, element_mapping.elementMap.strings[lang].outOfRange1);
                jQuery("#ema").addClass('error');
                jQuery("#error-mortgage-amt-label").empty().show().text(element_mapping.elementMap.strings[lang].outOfRange1);
                
            }else{
                jQuery(this).addClass('error');
                jQuery("#error-mortgage-amt2-label").empty().show().text(element_mapping.elementMap.strings[lang].outOfRange);
            }
            applyPopupAccessibility(this, jQuery("[data-info-popup]"));
        }else{
            jQuery("#ehv").removeClass('error');
            jQuery("#error-mortgage-amt-label").empty().hide();
            jQuery(this).removeClass('error');
            jQuery("#error-mortgage-amt2-label").empty().hide();
        }
        if (event.target.classList.contains("term-value")) {
            jQuery(element_mapping.elementMap.financial_illustration_calculator.interest_rates).addClass("value-changed");
        }

        if (event.target.classList.contains("mort-value")) {
            var homeValue = Math.round(formatInput("", event.target.value) / 0.55);
            homeValue < 250000 ? (homeValue = 250000) : "";
            jQuery(element_mapping.elementMap.financial_illustration_calculator.home_value).attr("data-min", homeValue);
            jQuery(element_mapping.elementMap.financial_illustration_calculator.initial_advance).attr(
                "data-max",
                Math.round(formatInput("", event.target.value))
            );
            jQuery(element_mapping.elementMap.financial_illustration_calculator.planned_advance).attr(
                "data-max",
                Math.round(formatInput("", event.target.value)) -
                Math.round(
                    formatInput("", jQuery(element_mapping.elementMap.financial_illustration_calculator.initial_advance).val())
                )
            );
            if (jQuery(element_mapping.elementMap.financial_illustration_calculator.initial_advance).is(":visible")) {
                
                getValueForCalculation();
                validateCalulation();
            }
        }
        if (event.target.classList.contains("home-value")) {
            jQuery(element_mapping.elementMap.financial_illustration_calculator.mortgage).attr(
                "data-max",
                Math.round(formatInput("", event.target.value) * 0.55)
            );
        }
    }

    //Estimated Mortgage Amount
    if (event.target.classList.contains("init-adv-value")) {

        jQuery(element_mapping.elementMap.financial_illustration_calculator.planned_advance).attr(
            "data-max",
            Math.round(formatInput("", jQuery(".fetch-mort-value").val())) - Math.round(formatInput("", jQuery(this).val()))
        );
    }
    validationSection3();
});

// step 1 download Quote
$("#step1PdfDownload").on("click", function () {

   
    data_quote_pdf["age-1"] = $("#age1").val();
    data_quote_pdf["age-2"] = $("#age2").val();
    data_quote_pdf["gender-1"] = $("#gender1").val().toUpperCase();
    data_quote_pdf["gender-2"] = $("#gender2").val().toUpperCase();
    data_quote_pdf["postal-code"] = $("#postal-code").val();
    data_quote_pdf.city             = $("#" + $("#city_selection").attr("data-selection")).val();
    data_quote_pdf["home-type"] = $("#home-type option:selected").text();
    data_quote_pdf["est-home-type"] =  $("#property-value-for-quote").val();

    var pdfContainer = $(".pdf-container");
    // var pdfContainer = $(".pdf-container");

    if (isNullOrEmpty(data_quote_pdf["age-2"]) || isNullOrEmpty(data_quote_pdf["gender-2"])) {
        // homeowner-2
        pdfContainer.find(".homeowner-2").each(function (idx) {
            $(this).css("display", "none");
        });
    } else {
        // homeowner-2
        pdfContainer.find(".homeowner-2").each(function (idx) {
            $(this).css("display", "inline-block");
        });
    }
    pdfContainer.find("[data-pdf-date]").text(formatDate(new Date(), "mmmm dd, yyyy", lang));

    pdfContainer.find("[data-pdf-value]").each(function (idx) {
        $(this).text(data_quote_pdf[$(this).data("pdfValue")]);
    });

    //Estimated Reverse Mortgage Amount
    var EstimatedAmt = $.trim($("#range-bubble-hit").html());
    pdfContainer.find('[data-pdf-value="home-type"]').html($("#home-type option:selected").html());
    pdfContainer.find('[data-pdf-value="est-home-type"]').html($("#property-value-for-quote").val());
    pdfContainer.find('[data-pdf-value="mort"]').html(EstimatedAmt+".");

    // $("#rates1Pdf_selected_amount").html($("#rates1Pdf_selected_amount").html());
    
    var content_1 = $("#rates1Pdf_selected_amount").html();
    var updated_1 = content_1.slice(0, -1); 
    $("#rates1Pdf_selected_amount").html(updated_1);

    $(".result-section-pdf").hide();
    generatePDF();     
});


//Quote pdf generation
jQuery("[data-generate-pdf]").on("click", function () {
    $(".result-section").show();
    $(".result-section-pdf").show();
    // alert("debug the mobile issue");
    var term = "Please select a rate to download your quote";
    if (
        product_selection.product_rate != 0 &&
        product_selection.product_duration != "" &&
        product_selection.product_rate != ""
    ) {
        var pdfContainer = jQuery(".pdf-container");

        var pdfContainer2 = jQuery(".pdf-container2nd");

        data_quote_pdf.product = product_selection.product_name;
        data_quote_pdf.term = product_selection.product_duration;
        data_quote_pdf["age-1"] = quote_calculator.age1;
        data_quote_pdf["age-2"] = quote_calculator.age2 ? quote_calculator.age2 : '' ;
        data_quote_pdf["gender-1"] = quote_calculator.gen1.toUpperCase();
        data_quote_pdf["gender-2"] = quote_calculator.gen2 ? quote_calculator.gen2.toUpperCase() : '';
        data_quote_pdf["postal-code"] = quote_calculator.postal_code;
        data_quote_pdf.city = quote_calculator.city;
        data_quote_pdf["home-type"] = $("#home-type option:selected").html();
        data_quote_pdf["est-home-type"] = quote_calculator.est_prop_value;
        if (product_selection.product_name == element_mapping.elementMap.strings[lang].max) {
            data_quote_pdf.mort = formatCurrency(product_selection.mort_max, { lang: lang, decPlaces: 0 });
            
        } else {
            data_quote_pdf.mort = formatCurrency(product_selection.mort_min, { lang: lang, decPlaces: 0 });
        }

        data_quote_pdf.rates = formatInput("percent", product_selection.product_rate);
        if (isNullOrEmpty(data_quote_pdf["age-2"]) || isNullOrEmpty(data_quote_pdf["gender-2"])) {
            // homeowner-2
            pdfContainer.find(".homeowner-2").each(function (idx) {
                jQuery(this).css("display", "none");
            });
        } else {
            // homeowner-2
            pdfContainer.find(".homeowner-2").each(function (idx) {
                jQuery(this).css("display", "inline-block");
            });
        }
        lang == "en"
            ? pdfContainer.find("[data-pdf-date]").text(formatDate(new Date(), "mmmm dd, yyyy", lang))
            : pdfContainer.find("[data-pdf-date]").text(formatDate(new Date(), "dd mmmm yyyy", lang));
        pdfContainer.find("[data-pdf-value]").each(function (idx) {

            console.debug('data_quote_pdf[jQuery(this).data("pdfValue")] ',data_quote_pdf[jQuery(this).data("pdfValue")])

            jQuery(this).text(data_quote_pdf[jQuery(this).data("pdfValue")]);
        });

        $("b.result-section-pdf").html(  $("b.result-section-pdf").html() +". ");

         generatePDF();  
        
        jQuery("#custom-error-label").empty();
        
    } else {
        jQuery("#custom-error-label").empty().show().append('<label id="err-select-product" for="select-product" class="error">'+term+'</label>');
    }
    
});

jQuery("[data-result-btn]").on("click", function () {
    //jQuery("#length-of-term").removeAttr('disabled');
    jQuery("#error-paapm-label").hide();
    jQuery("#error-iadv-label").hide();
    jQuery("#paapm").removeClass('error');
    jQuery("#iadv").removeClass('error');
    jQuery(".accordion-4").removeClass('hidden');
    var prod = '';
    if( $("#selected-prod").val() == 1)  prod = 'CHIP Reverse Mortgage';
    if( $("#selected-prod").val() == 2)  prod = 'Income Advantage';
    if( $("#selected-prod").val() == 3)  prod = 'CHIP Max';
    if( $("#selected-prod").val() == 4)  prod = 'CHIP Open';
    if( $("#selected-prod").val() == 0)  prod = '';

    jQuery('.get-started-rates h3').empty().html("Get Started with "+prod);
    jQuery(".get-started-section").show();

    var status = validateCalulation(true);
    // console.log("status of third step: " + status);
    if (status) {
       // jQuery(".accordion-3 button.accordion-button").click();
    }
    reverseMortCal(true, true); 
    //jQuery(".accordion-3 button.accordion-button").click();

    if(!jQuery("#section4").hasClass('show')){
        pageScroll((document.getElementsByClassName("accordion-4")[0].offsetTop + 180), removeAPIInfo);
        
        setTimeout(function(){ 
            jQuery(".accordion-4 .accordion-item button.accordion-button").click();
        }, 1000);
    }else{
        jQuery("#ema").removeClass('error');
        jQuery("#error-mortgage-amt-label").hide();
    }

    // data-result-btn
    if($(".accordion-4 h2 button").hasClass('collapsed')){
        $(".accordion-4 h2 button").click();
        $('.accordion-4').get(0)?.scrollIntoView({ behavior: 'smooth' });
    }
    
        /*if(!$(".accordion-1 h2 button").hasClass('collapsed')){
            $(".accordion-1 h2 button").click();
            $('.accordion-3').get(0)?.scrollIntoView({ behavior: 'smooth' });
        }
        if(!$(".accordion-2 h2 button").hasClass('collapsed')){
            $(".accordion-2 h2 button").click();
            $('.accordion-3').get(0)?.scrollIntoView({ behavior: 'smooth' });
        }
        if(!$(".accordion-3 h2 button").hasClass('collapsed')){
            $(".accordion-3 h2 button").click();
            $('.accordion-3').get(0)?.scrollIntoView({ behavior: 'smooth' });
        }*/
    
        setTimeout(() => {
            $('.accordion-4').get(0)?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    
});

jQuery("[data-start-over]").on("click", function () {
    
    jQuery(".accordion-3").removeClass('hidden');
    if($("#heading3 button").hasClass("collapsed")){
        jQuery(".accordion-3 button.accordion-button").click();
    }
   
    jQuery('html, body').animate({
        scrollTop: jQuery(".accordion-3").offset().top-70
    }, 500, 'swing');
    jQuery(".accordion-4").addClass("hidden");
    // jQuery(".accordion-3").addClass("hidden");
    // jQuery(".get-started-section").hide();
});

//validator listeners

//view graph table
jQuery("[data-table-popup]").on("click", function () {

    jQuery("[data-info-popup] .prod-img").removeClass("hidden");
    jQuery("[data-info-popup]").addClass("table-pop");

    var tableReturnData = buildTable(finalRes);

    openPopup(element_mapping.elementMap.strings[lang].table.tabelTitle, tableReturnData.popupcontent);

    if (isSpeciaRate) {
        jQuery(".special-rate-sup").css("display", "inline-block");
        jQuery(".special-rate-sup").text(tableReturnData.spBulletNumber);
    } else {
        jQuery(".special-rate-sup").css("display", "none");
    }
    applyPopupAccessibility(this, jQuery("[data-info-popup]"));

});

//close popup
jQuery("[data-info-popup] .popup-close-button, .popup-blocker").on("click", function () {
    if (!jQuery("[data-info-popup]").hasClass("api-call-waiting")) {
        jQuery("[data-info-popup], .popup-blocker").addClass("hidden");
        jQuery("[data-info-popup] .prod-img").addClass("hidden");
        jQuery("body").removeClass("stop-scroll");
        jQuery("[data-info-popup]").removeClass("table-pop");
        removePopupAccessibility(jQuery("[data-info-popup]"));
        if (jQuery("#customize-popup").hasClass("popup-open")) {
            jQuery("#customize-popup").removeClass("z-index-low");
        }
    }
});

jQuery("#city-dropdown").on("change", function () {
    if (isNullOrEmpty(jQuery("#" + jQuery("#city_selection").attr("data-selection")).val())) {
        jQuery(element_mapping.elementMap.financial_illustration_quote.city_name.city_dropdown).addClass("error-outline");
    } else {
        jQuery(element_mapping.elementMap.financial_illustration_quote.city_name.city_dropdown).removeClass("error-outline");
    }
});

jQuery("#postal-code").on("keyup", function (event) {
    $("#city_selection label.error").hide();
    if($(this).val() == ""){
        $("#place-city").val('');
    }
    
    $(this).val($(this).val().toUpperCase());

    var pos = jQuery(element_mapping.elementMap.financial_illustration_quote.postal_code)
        .val()
        .toUpperCase();

    if( pos.length > 7){
        jQuery(this).val(pos.substring(0, 7));
    }

    // console.info('--');
    if (!isNullOrEmpty(pos) && pos.length >= 3) {
            addSpace(this);
        if(pos.length >= 6 ){
            $("#place-city").val('');
            window.findCity(pos);
        } 
    }else{
        postalCodeFieldShowHide(2);
        jQuery("#city_selection").addClass("removeafter");
        jQuery("#city_selection").attr("data-selection", "place-city");
        jQuery("#city_selection").removeClass("select-arrow");
        jQuery("#prov").val('');
    }
});

jQuery("#fpostal_code").on("keyup", function (event) {
    // $("#fcity_selection label.error").hide();

    if($("#fpostal_code").val() == ""){
        $("#fpostal_code").val('');
    }
    
    $("#fpostal_code").val($("#fpostal_code").val().toUpperCase());

    var pos = $("#fpostal_code").val().toUpperCase();

    if( pos.length > 7){
        $("#fpostal_code").val(pos.substring(0, 7));
    }

    // console.info('--');
    if (!isNullOrEmpty(pos) && pos.length >= 3) {
            addSpace("#fpostal_code");
        if(pos.length >= 6 ){
            $("#fplace-city").val('');
            window.findCity(pos);
        } 
    }else{
        postalCodeFieldShowHide(2);
        $("#fplace-city").val('');
        $("#fcity_selection").addClass("removeafter");
        $("#fcity_selection").attr("data-selection", "fcity-dropdown");
        $("#fcity_selection").removeClass("select-arrow");
        $("#fprov").val('');
    }
});

function addSpace(element) {
    let val = jQuery(element).val().split(' ').join('');
    let finalVal = val.match(/.{1,3}/g).join(' ');
    jQuery(element).val(finalVal);       // Update the input box.
}

jQuery(
    element_mapping.elementMap.financial_illustration_quote.home_owner_1.age +
    " , " +
    element_mapping.elementMap.financial_illustration_quote.home_owner_1.gender +
    " , " +
    element_mapping.elementMap.financial_illustration_quote.home_owner_2.age +
    " , " +
    element_mapping.elementMap.financial_illustration_quote.home_owner_2.gender +
    " , " +
    element_mapping.elementMap.financial_illustration_quote.home_type
).on("change", function () {
    if (isNullOrEmpty(event.target.value)) {
        event.target.classList.add("error-outline");
    } else {
        event.target.classList.remove("error-outline");
    }
});




function ratesPDFMergeReport(){
    
    data_quote_pdf["age-2"] = $("#age2").val();    
    data_quote_pdf["gender-2"] = $("#gender2").val().toUpperCase();
    data_quote_pdf["age-1"] = $("#age1").val();
    var age2 = $("#age2").val();
    data_quote_pdf["gender-1"] = $("#gender1").val().toUpperCase();
    var gender2 = $("#gender2").val().toUpperCase();
    data_quote_pdf["postal-code"] = $("#postal-code").val();
    data_quote_pdf.city             = $("#" + $("#city_selection").attr("data-selection")).val();
    data_quote_pdf["home-type"] = $("#home-type option:selected").text();
    data_quote_pdf["est-home-type"] =  $("#property-value-for-quote").val();

    var pdfContainer = $(".pdf-container-fullreport");

    if (isNullOrEmpty(age2) || isNullOrEmpty(gender2)) {
        // homeowner-2
        pdfContainer.find(".homeowner-2").each(function (idx) {
            $(this).css("display", "none");
        });
    } else {
        // homeowner-2
        pdfContainer.find(".homeowner-2").each(function (idx) {
            $(this).css("display", "inline-block");
        });
    }
    pdfContainer.find("[data-pdf-date]").text(formatDate(new Date(), "mmmm dd, yyyy", lang));

    pdfContainer.find("[data-pdf-value]").each(function (idx) {
        $(this).text(data_quote_pdf[$(this).data("pdfValue")]);
    });

    //Estimated Reverse Mortgage Amount
    var EstimatedAmt =  $("#range-bubble-hit").html();
    pdfContainer.find('[data-pdf-value="home-type"]').html($("#home-type option:selected").html());
    pdfContainer.find('[data-pdf-value="est-home-type"]').html($("#property-value-for-quote").val());
    pdfContainer.find('[data-pdf-value="mort"]').html(EstimatedAmt+".");


    var prod = '';
    if( $("#selected-prod").val() == 1)  prod = 'CHIP Reverse Mortgage';
    if( $("#selected-prod").val() == 2)  prod = 'Income Advantage';
    if( $("#selected-prod").val() == 3)  prod = 'CHIP Max';
    if( $("#selected-prod").val() == 4)  prod = 'CHIP Open';
    if( $("#selected-prod").val() == 0)  prod = '';

    jQuery("#selected-prod-pdf").empty();
    jQuery("#selected-prod-pdf").html(prod);
    jQuery("#selected-product-txt-pdf").empty();
    jQuery("#selected-product-txt-pdf").html(prod);
    // jQuery("#selected-prod-amt-pdf").empty();
    // jQuery("#selected-prod-amt-pdf").html( jQuery("#rates1Pdf_selected_amount").html() );

    jQuery("#selected-rates-pdf").empty();
    jQuery("#selected-rates-pdf").empty();

    jQuery("#selected-rates-pdf").empty();
    jQuery("#selected-rates-pdf").html( jQuery(".selected-chip-rate label span").html() );

    // jQuery("#selected-amt-pdf").empty();
    // jQuery("#selected-amt-pdf").html(jQuery("#rates1Pdf_selected_amount").html() );
}


jQuery("[data-download-button]").on("click", function () {
    var yrs = jQuery("#number-years").val();

    if(yrs > 10) {
        jQuery(".pdf-container-fullreport #client-pdf-content").addClass("change-font-size");

    }else{
        jQuery(".pdf-container-fullreport #client-pdf-content").removeClass("change-font-size");
    }

    data_final_pdf.mortgageAmount = formatInput("currency_round", finalRes[0].mort_amt);
    data_final_pdf.estHomeValue = formatInput("currency_round", final_calculation.estHomeValue);
    data_final_pdf.interestRate = formatInput("percent_round", final_calculation.interestRate);
    data_final_pdf.appreciateRate = formatInput("percent_round", final_calculation.appreciateRate);
    data_final_pdf.numberYears = formatInput("", final_calculation.numberYears);
    data_final_pdf.advanceAmount = formatInput("currency_round", final_calculation.advanceAmount);
    data_final_pdf.plannedAdvance = formatInput("", final_calculation.plannedAdvance);
    data_final_pdf.term = product_selection.product_duration;
    jQuery(".selected-product").text(product_selection.product_name);
    if (data_final_pdf.numberYears > 1) {
        lang == "en"
            ? (data_final_pdf.numberYears = data_final_pdf.numberYears + " years")
            : (data_final_pdf.numberYears = data_final_pdf.numberYears + " ans");
    } else {
        lang == "en"
            ? (data_final_pdf.numberYears = data_final_pdf.numberYears + " year")
            : (data_final_pdf.numberYears = data_final_pdf.numberYears + " an");
    }
    if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
        data_final_pdf.int_amt_calc = formatCurrency(findIAinterest(finalRes.length), {
            lang: lang,
            decPlaces: 0,
        });
        data_final_pdf.mort_amt_calc = formatCurrency(finalRes[finalRes.length - 1].mort_amt, {
            lang: lang,
            decPlaces: 0,
        });
    } else {
        data_final_pdf.mort_amt_calc = formatCurrency(finalRes[0].mort_balance, { lang: lang, decPlaces: 0 });
        data_final_pdf.int_amt_calc = formatCurrency(
            finalRes[final_calculation.numberYears].mort_balance - finalRes[0].mort_balance,
            {
                lang: lang,
                decPlaces: 0,
            }
        );
    }
    data_final_pdf.value_calc = formatCurrency(finalRes[final_calculation.numberYears].est_home_val, {
        lang: lang,
        decPlaces: 0,
    });
    data_final_pdf.home_eqt_calc = formatCurrency(finalRes[final_calculation.numberYears].est_home_equity, {
        lang: lang,
        decPlaces: 0,
    });
    data_final_pdf.home_eqt = formatCurrency(finalRes[0].est_home_equity, { lang: lang, decPlaces: 0 });
    data_final_pdf.chip_product = product_selection.product_name;

    //viki

    ratesPDFMergeReport();
    var pdfContainer = jQuery(".pdf-container-fullreport");
    lang == "en"
        ? pdfContainer.find("[data-pdf-date]").text(formatDate(new Date(), "mmmm dd, yyyy", lang))
        : pdfContainer.find("[data-pdf-date]").text(formatDate(new Date(), "dd mmmm yyyy", lang));
    pdfContainer.find("[data-pdf-value]").each(function (idx) {
        jQuery(this).text(data_final_pdf[jQuery(this).data("pdfValue")]);
    });
    pdfContainer.find(".name").each(function (idx) {
        jQuery(this).css("display", "none");
    });
    pdfContainer.find(".report-stem").text(element_mapping.elementMap.strings[lang].upperBased);
    var pdfTableReturn = buildPDFTable(finalRes);
    if (isSpeciaRate) {
        jQuery(".special-rate-sup").text(pdfTableReturn);
        jQuery(".pdf-container-fullreport, .special-rates-only , .special-rate-sup").css("display", "inline-block");
    } else {
        jQuery(".pdf-container-fullreport, .special-rates-only, .special-rate-sup").css("display", "none");
    }
    jQuery("#pdf-main-title-html").text(element_mapping.elementMap.strings[lang].pdfNames.pdf1);
    jQuery(".customizeable-report-only").css("display", "none");
    benefitBoxPDF();
    fetchGraphAndDownload(element_mapping.elementMap.strings[lang].pdfNames.pdf1);

    jQuery("#selected-amt-pdf").empty();
    jQuery("#selected-amt-pdf").html(jQuery("#3rdPDFamt").html() );
});

jQuery("[data-download-customize-report]").on("click", function () {
    ratesPDFMergeReport();

    var yrs = jQuery("#number-years").val();

    if(yrs > 10) {
        jQuery(".pdf-container-fullreport #client-pdf-content").addClass("change-font-size");

    }else{
        jQuery(".pdf-container-fullreport #client-pdf-content").removeClass("change-font-size");
    }
    
    var date_term = "";
    lang == "en" ? (date_term = "mmmm dd, yyyy") : (date_term = "dd mmmm yyyy");

    var resultValidate = jQuery("#generate-pdf-popup").valid();

    if (resultValidate) {
        if(document.getElementById('generate-pdf-popup').getElementsByTagName('input')["email"].value.toLowerCase()!="alerttest@iquanti.com"){
            var adminAjaxUrl = $("#admin_ajax_url").val();
            var formElement = jQuery('#generate-pdf-popup')[0];
            
            if (formElement) {
                var formData = new FormData(formElement);

                
                formData.append('action', 'generate_pdf_popupFormAjaxAction');

                var cityVal = jQuery("#generate-pdf-popup #fcity-dropdown").is(":visible") ? jQuery("#generate-pdf-popup #fcity-dropdown").val() : jQuery("#generate-pdf-popup #fplace-city").val();

                formData.append('city', cityVal);


            
                jQuery.ajax({
                    url: adminAjaxUrl,
                    method: "POST",
                    data: formData,
                    processData: false,   // 🔹 prevents jQuery from processing data
                    contentType: false,   // 🔹 prevents jQuery from setting incorrect header
                    success: function (response) {
                        console.log("Response:", response);
                    },
                    error: function (xhr, status, error) {
                        console.error("AJAX Error:", error);
                    }
                });
            } else {
                console.error("Form #generate-pdf-popup not found!");
            }
            

            // dropDownValues = {};
            // var leadForm = document.getElementById('generate-pdf-popup');
            // formDropdowns = leadForm.getElementsByTagName('select');
            // for(i = 0; i < formDropdowns.length; i++){
            //     let dropdown = formDropdowns[i],
            //         name = dropdown.name,
            //         value = dropdown.value;
            //         dropDownValues[name] = value;
            // }
            // document.querySelectorAll("#leadFormWrapper").length && document.querySelector(
            //     "#leadFormWrapper").remove();
            // var leadFormWrapper = document.createElement('iframe');

            // leadFormWrapper.id = 'leadFormWrapper';
            // leadFormWrapper.style.display = 'none';
            // leadForm.appendChild(leadFormWrapper);

            // var wrapperContent = leadFormWrapper.contentDocument || leadFormWrapper
            //     .contentWindow.document;

            // wrapperContent.body.appendChild(leadForm.cloneNode(true));
            // formDropdowns = wrapperContent.getElementsByTagName('select');
            // for(i = 0; i < formDropdowns.length; i++){
            //     let dropdown = formDropdowns[i],
            //         name = dropdown.name;
            //         value = dropdown.value,

            //     dropdown.value = dropDownValues[name];
            // }
        
        
            // //console.log('Submitting iframe content');
            // console.log(wrapperContent.body.innerHTML);
            // wrapperContent.body.querySelector('#generate-pdf-popup').submit();

        }

        data_final_pdf.mortgageAmount = formatInput("currency_round", finalRes[0].mort_amt);
        data_final_pdf.estHomeValue = formatInput("currency_round", final_calculation.estHomeValue);
        data_final_pdf.interestRate = formatInput("percent_round", final_calculation.interestRate);
        data_final_pdf.appreciateRate = formatInput("percent_round", final_calculation.appreciateRate);
        data_final_pdf.numberYears = formatInput("", final_calculation.numberYears);
        data_final_pdf.advanceAmount = formatInput("currency_round", final_calculation.advanceAmount);
        data_final_pdf.plannedAdvance = formatInput("", final_calculation.plannedAdvance);
        data_final_pdf.term = product_selection.product_duration;
        jQuery(".selected-product").text(product_selection.product_name);


        if (data_final_pdf.numberYears > 1) {
            lang == "en"
                ? (data_final_pdf.numberYears = data_final_pdf.numberYears + " years")
                : (data_final_pdf.numberYears = data_final_pdf.numberYears + " ans");
        } else {
            lang == "en"
                ? (data_final_pdf.numberYears = data_final_pdf.numberYears + " year")
                : (data_final_pdf.numberYears = data_final_pdf.numberYears + " an");
        }

        if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
            data_final_pdf.int_amt_calc = formatCurrency(findIAinterest(finalRes.length), {
                lang: lang,
                decPlaces: 0,
            });
            data_final_pdf.mort_amt_calc = formatCurrency(finalRes[finalRes.length - 1].mort_amt, {
                lang: lang,
                decPlaces: 0,
            });
        } else {
            data_final_pdf.mort_amt_calc = formatCurrency(finalRes[0].mort_balance, { lang: lang, decPlaces: 0 });
            data_final_pdf.int_amt_calc = formatCurrency(
                finalRes[final_calculation.numberYears].mort_balance - finalRes[0].mort_balance,
                {
                    lang: lang,
                    decPlaces: 0,
                }
            );
        }
        data_final_pdf.int_amt = formatCurrency(0, { lang: lang, decPlaces: 0 });
        data_final_pdf.value_calc = formatCurrency(finalRes[final_calculation.numberYears].est_home_val, {
            lang: lang,
            decPlaces: 0,
        });
        data_final_pdf.home_eqt_calc = formatCurrency(finalRes[final_calculation.numberYears].est_home_equity, {
            lang: lang,
            decPlaces: 0,
        });
        data_final_pdf.home_eqt = formatCurrency(finalRes[0].est_home_equity, { lang: lang, decPlaces: 0 });
        data_final_pdf.chip_product = product_selection.product_name;
        var pdfContainer = jQuery(".pdf-container-fullreport");

        pdfContainer.find("[data-pdf-date]").text(formatDate(new Date(), date_term, lang));

        pdfContainer.find("[data-pdf-value]").each(function (idx) {
            jQuery(this).text(data_final_pdf[jQuery(this).data("pdfValue")]);
        });
        pdfContainer.find(".name").each(function (idx) {
            jQuery(this).css("display", "inline-block");
        });
        if (
            isNullOrEmpty(jQuery("#customize-popup #client-custom .fname").val()) &&
            isNullOrEmpty(jQuery("#customize-popup #client-custom .lname").val())
        ) {
            pdfContainer.find(".user-name").each(function (idx) {
                jQuery(this).css("display", "none");
            });
            // uName
            pdfContainer.find(".uName").each(function (idx) {
                jQuery(this).css("display", "none");
            });
            pdfContainer.find(".report-stem").text(element_mapping.elementMap.strings[lang].upperBased);
        } else if (
            !isNullOrEmpty(jQuery("#customize-popup #client-custom .fname").val()) ||
            !isNullOrEmpty(jQuery("#customize-popup #client-custom .lname").val())
        ) {
            jQuery(".user-name").css("display", "inline-block");
            jQuery(".user-name").text(
                jQuery("#customize-popup #client-custom .fname").val() +
                " " +
                jQuery("#customize-popup #client-custom .lname").val()
            );
            if (!isNullOrEmpty(jQuery("#customize-popup #client-custom .fname").val())) {
                jQuery(".user-fname").css("display", "inline-block");
                pdfContainer.find(".report-stem").text(element_mapping.elementMap.strings[lang].lowerBased);
                jQuery(".user-fname").text(jQuery("#customize-popup #client-custom .fname").val() + ",");
            } else {
                jQuery(".user-fname").css("display", "none");
                pdfContainer.find(".report-stem").text(element_mapping.elementMap.strings[lang].upperBased);
            }
        }
        jQuery(".advisor-name-phone").text(
            jQuery("#customize-popup #advisor-custom .fname").val() +
            " " +
            jQuery("#customize-popup #advisor-custom .lname").val() +
            " " +
            jQuery("input[name='phone']").val()
        );
        jQuery(".advisor-name").text(
            jQuery("#customize-popup #advisor-custom .fname").val() +
            " " +
            jQuery("#customize-popup #advisor-custom .lname").val()
        );
        jQuery(".advisor-email").text(jQuery("#customize-popup #advisor-custom .email").val());
        jQuery(".advisor-phone").text(jQuery("input[name='phone']").val());
        
        
        var pdfTableReturn = buildPDFTable(finalRes);

        if (isSpeciaRate) {
            jQuery(".special-rate-sup").text(pdfTableReturn);
            jQuery(".pdf-container-fullreport, .special-rates-only , .special-rate-sup").css("display", "inline-block");
        } else {
            jQuery(".pdf-container-fullreport, .special-rates-only, .special-rate-sup").css("display", "none");
        }
        jQuery("#pdf-main-title-html").text(element_mapping.elementMap.strings[lang].pdfNames.pdf2);
        jQuery(".customizeable-report-only").css("display", "block");
        benefitBoxPDF();
        fetchGraphAndDownload(element_mapping.elementMap.strings[lang].pdfNames.pdf2);

    }
});
    

    function getValueForQuote() {
        quote_calculator.age1 = jQuery(element_mapping.elementMap.financial_illustration_quote.home_owner_1.age).val();
        quote_calculator.age2 = jQuery(element_mapping.elementMap.financial_illustration_quote.home_owner_2.age).val();
        quote_calculator.gen1 = jQuery(element_mapping.elementMap.financial_illustration_quote.home_owner_1.gender).val();
        quote_calculator.gen2 = jQuery(element_mapping.elementMap.financial_illustration_quote.home_owner_2.gender).val();
        quote_calculator.city = jQuery("#" + jQuery("#city_selection").attr("data-selection")).val();
        quote_calculator.home_type = jQuery(element_mapping.elementMap.financial_illustration_quote.home_type).val();
        quote_calculator.est_prop_value = jQuery(element_mapping.elementMap.financial_illustration_quote.est_value_home_for_quote).val();
        quote_calculator.postal_code = jQuery(element_mapping.elementMap.financial_illustration_quote.postal_code).val();
    }

    function getValueForCalculation() {                
        final_calculation.mortgageAmount = parseNumber(jQuery(element_mapping.elementMap.financial_illustration_calculator.mortgage).val());
        final_calculation.estHomeValue = parseNumber(jQuery(element_mapping.elementMap.financial_illustration_calculator.home_value).val());
        final_calculation.plannedAdvance = parseNumber(
            jQuery(element_mapping.elementMap.financial_illustration_calculator.planned_advance).val()
        );
        final_calculation.advanceAmount = parseNumber(
            jQuery(element_mapping.elementMap.financial_illustration_calculator.initial_advance).val()
        );

        final_calculation.interestRate = parseNumber(
            jQuery(element_mapping.elementMap.financial_illustration_calculator.interest_rates).val()
        );

        final_calculation.numberYears = parseNumber(jQuery(element_mapping.elementMap.financial_illustration_calculator.home_year).val());
        final_calculation.appreciateRate = parseNumber(jQuery(element_mapping.elementMap.financial_illustration_calculator.home_apr).val());
        final_calculation.term = jQuery(element_mapping.elementMap.financial_illustration_calculator.term_length).val();
    }

    function validateQuote() {
        var validation = true;
        var postal_val = true;
        var err_array = [];
        var err_msg = "";

        jQuery("input, select").removeClass("error-outline");
        if (isNullOrEmpty(quote_calculator.age1)) {
            validation = false;
            jQuery(element_mapping.elementMap.financial_illustration_quote.home_owner_1.age).addClass("error-outline");
            err_array.push(element_mapping.elementMap.strings[lang].quote.age1);
            
        }else{ jQuery("#age1-error").remove(); }
        if (isNullOrEmpty(quote_calculator.gen1)) {
            validation = false;
            jQuery(element_mapping.elementMap.financial_illustration_quote.home_owner_1.gender).addClass("error-outline");
            err_array.push(element_mapping.elementMap.strings[lang].quote.gender1);

        }else{ jQuery("#gender1-error").remove(); }
        if (!(isNullOrEmpty(quote_calculator.age2) && isNullOrEmpty(quote_calculator.gen2))) {
            if (isNullOrEmpty(quote_calculator.gen2)) {
                validation = false;
                jQuery(element_mapping.elementMap.financial_illustration_quote.home_owner_2.gender).addClass("error-outline");
                err_array.push(element_mapping.elementMap.strings[lang].quote.gender2);
            }
            if (isNullOrEmpty(quote_calculator.age2)) {
                validation = false;
                jQuery(element_mapping.elementMap.financial_illustration_quote.home_owner_2.age).addClass("error-outline");
                err_array.push(element_mapping.elementMap.strings[lang].quote.age2);
            }
        }else{ jQuery("#age2-error").remove();jQuery("#gender2-error").remove(); }



        if (isNullOrEmpty(quote_calculator.city)) {
            validation = false;
            jQuery("#" + jQuery("#city_selection").attr("data-selection")).addClass("error-outline");
            err_array.push(element_mapping.elementMap.strings[lang].quote.city);

        }else{ jQuery("#city-dropdown-error").remove(); }

        if (isNullOrEmpty(quote_calculator.home_type)) {
            validation = false;
            jQuery(element_mapping.elementMap.financial_illustration_quote.home_type).addClass("error-outline");
            err_array.push(element_mapping.elementMap.strings[lang].quote.homeType);

        } else {
            quote_calculator.home_type_index = jQuery(element_mapping.elementMap.financial_illustration_quote.home_type)[0].selectedIndex;
            jQuery("#home-type-error").remove();
        }
        if (
            isNullOrEmpty(quote_calculator.est_prop_value) ||
            Math.round(formatInput("",quote_calculator.est_prop_value)) < 250000 ||
            Math.round(formatInput("",quote_calculator.est_prop_value)) > 999999999
        ) {
            validation = false;
            jQuery(element_mapping.elementMap.financial_illustration_quote.est_value_home_for_quote).addClass("error-outline");

            if (isNullOrEmpty(quote_calculator.est_prop_value)) {
                err_array.push(element_mapping.elementMap.strings[lang].quote.homeEquity);

                setTimeout(function(){ 
                    jQuery("#label-property-value-for-quote").empty().show().html(element_mapping.elementMap.strings[lang].quote.homeEquity);
                }, 1000);
            } else if (
                Math.round(formatInput("",quote_calculator.est_prop_value)) < 250000 ||
                Math.round(formatInput("",quote_calculator.est_prop_value)) > 999999999
            ) {
                err_array.push(element_mapping.elementMap.strings[lang].outOfRange);

                setTimeout(function(){ 
                    jQuery("#label-property-value-for-quote").empty().show().html(element_mapping.elementMap.strings[lang].outOfRange);
                }, 1000);
            }
            
        }else{  jQuery("#property-value-for-quote-error").remove(); }
        for (var i = 0; i < err_array.length; i++) {
            if (i == err_array.length - 1) {
                err_msg += err_array[i];
            } else {
                err_msg += err_array[i] + "<br>";
            }
        }
        
        if (err_array.length != 0) {
            
            jQuery('#property-value-for-quote').removeClass('error');
            jQuery('#place-city').removeClass('error');
            jQuery('#place-city').removeClass('error');
            jQuery('#city-dropdown').removeClass('error');
            jQuery('#place-city').removeClass('error');
            jQuery('#label-property-value-for-quote').hide();
            jQuery('#label-property-value-for-quote').html('');

            jQuery("#fi-calculator").valid();
            
        }
        return validation;
    }

    //initializers

    $(
        "#property-value-for-quote, input[data-input-amt].home-value, input[data-input-amt].mort-value, input[data-input-plan-adv], input[data-input-init-adv], input[data-input-amt].term-value, .slidecontainer input.home-year, .slidecontainer input.home-apr"
    ).autoNumeric("init", { aPad: false });

    //validation functions and other functions

    function validateCalulation(isPopUpTarget) {
        if (isPopUpTarget === void 0) isPopUpTarget = true;

        var validation = true;
        var err_array = [];
        var err_msg = "";
        var focusElement;
        var isFocusedFound = true;
        var isPlannedValidate = true;
        var isInitialValidate = true;
        if (isNullOrEmpty(final_calculation.mortgageAmount) || isNaN(final_calculation.mortgageAmount)) {
            validation = false;
            if (isFocusedFound) {
                focusElement = jQuery(element_mapping.elementMap.financial_illustration_calculator.mortgage)[0];
                isFocusedFound = false;
            }
            err_array.push(element_mapping.elementMap.strings[lang].calculator.mortgageAmount);
            jQuery(element_mapping.elementMap.financial_illustration_calculator.mortgage).addClass("error-outline");
        }
        if (isNullOrEmpty(final_calculation.estHomeValue) || isNaN(final_calculation.estHomeValue)) {
            validation = false;
            if (isFocusedFound) {
                focusElement = jQuery(element_mapping.elementMap.financial_illustration_calculator.home_value)[0];
                isFocusedFound = false;
            }
            err_array.push(element_mapping.elementMap.strings[lang].calculator.estHomeValue);
            jQuery(element_mapping.elementMap.financial_illustration_calculator.home_value).addClass("error-outline");
        }
        if (
            (isNullOrEmpty(final_calculation.interestRate) || isNaN(final_calculation.interestRate)) &&
            final_calculation.interestRate != 0
        ) {
            validation = false;
            if (isFocusedFound) {
                focusElement = jQuery(element_mapping.elementMap.financial_illustration_calculator.interest_rates)[0];
                isFocusedFound = false;
            }
            err_array.push(element_mapping.elementMap.strings[lang].calculator.interestRate);
            jQuery(element_mapping.elementMap.financial_illustration_calculator.interest_rates).addClass("error-outline");
        }
        if (isNullOrEmpty(final_calculation.term)) {
            validation = false;
            if (isFocusedFound) {
                focusElement = jQuery(element_mapping.elementMap.financial_illustration_calculator.term_length)[0];
                isFocusedFound = false;
            }
            err_array.push(element_mapping.elementMap.strings[lang].calculator.term);
            jQuery(element_mapping.elementMap.financial_illustration_calculator.term_length).addClass("error-outline");
        }
        if (
            (isNullOrEmpty(final_calculation.advanceAmount) || isNaN(final_calculation.advanceAmount)) &&
            jQuery(element_mapping.elementMap.financial_illustration_calculator.initial_advance).is(":visible") &&
            isInitialValidate
        ) {
            validation = false;
            isInitialValidate = false;
            if (isFocusedFound) {
                focusElement = jQuery(element_mapping.elementMap.financial_illustration_calculator.initial_advance)[0];
                isFocusedFound = false;
            }
            err_array.push(element_mapping.elementMap.strings[lang].calculator.advanceAmount);
            jQuery(element_mapping.elementMap.financial_illustration_calculator.initial_advance).addClass("error-outline");
        }
        if (jQuery(element_mapping.elementMap.financial_illustration_calculator.initial_advance).is(":visible") && isInitialValidate) {
            var returnInitialVal = initialAndPlanned(
                jQuery(element_mapping.elementMap.financial_illustration_calculator.initial_advance),
                "initAdvError",
                false
            );
            if (!returnInitialVal.cont) {
                validation = false;
                if (isFocusedFound) {
                    focusElement = jQuery(element_mapping.elementMap.financial_illustration_calculator.initial_advance)[0];
                    isFocusedFound = false;
                }
                err_array.push(element_mapping.elementMap.strings[lang].calculator["initAdvError"][returnInitialVal.err_ref]);
            }
        }
        if (isNullOrEmpty(final_calculation.numberYears)) {
            validation = false;
            if (isFocusedFound) {
                focusElement = jQuery(element_mapping.elementMap.financial_illustration_calculator.home_year)[0];
                isFocusedFound = false;
            }
            err_array.push(element_mapping.elementMap.strings[lang].calculator.numberYears);
            jQuery(element_mapping.elementMap.financial_illustration_calculator.home_year).addClass("error-outline");
        }
        if (isNullOrEmpty(final_calculation.appreciateRate) && final_calculation.appreciateRate < 0) {
            validation = false;
            if (isFocusedFound) {
                focusElement = jQuery(element_mapping.elementMap.financial_illustration_calculator.appreciateRate)[0];
                isFocusedFound = false;
            }
            err_array.push(element_mapping.elementMap.strings[lang].calculator.appreciateRate);
            jQuery(element_mapping.elementMap.financial_illustration_calculator.appreciateRate).addClass("error-outline");
        }
        if (
            (isNullOrEmpty(final_calculation.plannedAdvance) || isNaN(final_calculation.plannedAdvance)) &&
            jQuery(element_mapping.elementMap.financial_illustration_calculator.planned_advance).is(":visible") &&
            isPlannedValidate
        ) {
            validation = false;
            isPlannedValidate = false;
            if (isFocusedFound) {
                focusElement = jQuery(element_mapping.elementMap.financial_illustration_calculator.planned_advance)[0];
                isFocusedFound = false;
            }
            err_array.push(element_mapping.elementMap.strings[lang].calculator.plannedAdvance);
            jQuery(element_mapping.elementMap.financial_illustration_calculator.planned_advance).addClass("error-outline");
        }
        if (jQuery(element_mapping.elementMap.financial_illustration_calculator.planned_advance).is(":visible") && isPlannedValidate) {
            var returnInitialVal = initialAndPlanned(
                jQuery(element_mapping.elementMap.financial_illustration_calculator.planned_advance),
                "plannedAdvError",
                false
            );
            if (!returnInitialVal.cont) {
                validation = false;
                if (isFocusedFound) {
                    focusElement = jQuery(element_mapping.elementMap.financial_illustration_calculator.planned_advance)[0];
                    isFocusedFound = false;
                }
                err_array.push(element_mapping.elementMap.strings[lang].calculator["plannedAdvError"][returnInitialVal.err_ref]);
            }
        }

        for (var i = 0; i < err_array.length; i++) {
            if (i == err_array.length - 1) {
                err_msg += err_array[i];
            } else {
                err_msg += err_array[i] + "<br>";
            }
        }
        if (err_array.length != 0) {
            if (isPopUpTarget) {
                // openPopup(element_mapping.elementMap.strings[lang].popheading.error, err_msg);
                applyPopupAccessibility(focusElement, jQuery("[data-info-popup]"));
            }
        }
        return validation;
    }

    function createRateTable(status = 1) {
        // jQuery(".option-table-content tbody tr:not(:first)").remove();
        jQuery(".option-table-content tbody tr:not(:lt(2))").remove();
        jQuery(".pdf-container .intro-box.table-append .removeable-rows").remove();
        jQuery(".pdf-container-fullreport .intro-box.table-append .removeable-rows").remove();
        var chip_int,
            chipmax_int,
            chipopen_int,
            ia_int,
            posted_chip_int,
            posted_chipmax_int,
            posted_chipopen_int,
            posted_ia_int = element_mapping.elementMap.strings[lang].notAvailable;
        var term = "";
        lang == "en" ? (term = "Select a term") : (term = "SÃ©lectionner  Terme");
        var chip_dd = '<option value="">' + term + "</option>";
        var chipmax_dd = '<option value="">' + term + "</option>";
        var chipopen_dd = '<option value="">' + term + "</option>";
        var ia_dd = '<option value="">' + term + "</option>";
        for (var i = 0; i < _rates_table.max_row; i++) {
            var rates_html = "";
            var pdf_html = "";
            // var // pdf_html1 = "";
            chip_int = element_mapping.elementMap.strings[lang].notAvailable;
            chipmax_int = element_mapping.elementMap.strings[lang].notAvailable;
            chipopen_int = element_mapping.elementMap.strings[lang].notAvailable;
            ia_int = element_mapping.elementMap.strings[lang].notAvailable;
            posted_chip_int = element_mapping.elementMap.strings[lang].notAvailable;
            posted_chipmax_int = element_mapping.elementMap.strings[lang].notAvailable;
            posted_chipopen_int = element_mapping.elementMap.strings[lang].notAvailable;
            posted_ia_int = element_mapping.elementMap.strings[lang].notAvailable;

            current = _rates["CHIP"][i]["name"];
            current_fr = "Variable";
            if (lang == "fr") {
                if (current == "6-Month") {
                    current_fr = "6 mois";
                } else if (current == "1-Year") {
                    current_fr = "1 an";
                } else if (current == "3-Year") {
                    current_fr = "3 ans";
                } else if (current == "5-Year") {
                    current_fr = "5 ans";
                }
            }
            for (var a = 0; a < _rates["CHIP"].length; a++) {
                if (_rates["CHIP"][a] != undefined && _rates["CHIP"][a]["name"] == current) {
                    chip_int = _rates["CHIP"][a]["specialRate"];
                    posted_chip_int = _rates["CHIP"][a]["postedRate"];
                    lang == "en"
                        ? (chip_dd += "<option value=\"" + current + "\">" + current + "</option>")
                        : (chip_dd += "<option value=\"" + current_fr + "\">" + current_fr + "</option>");
                    break;
                }
            }
            for (var b = 0; b < _rates["CHIPMAX"].length; b++) {
                if (_rates["CHIPMAX"][b] != undefined && _rates["CHIPMAX"][b]["name"] == current) {
                    chipmax_int = _rates["CHIPMAX"][b]["specialRate"];
                    posted_chipmax_int = _rates["CHIPMAX"][b]["postedRate"];
                    lang == "en"
                        ? (chipmax_dd += "<option value=\"" + current + "\">" + current + "</option>")
                        : (chipmax_dd += "<option value=\"" + current_fr + "\">" + current_fr + "</option>");
                    break;
                }
            }
            for (var c = 0; c < _rates["CHIPOPEN"].length; c++) {
                if (_rates["CHIPOPEN"][c] != undefined && _rates["CHIPOPEN"][c]["name"] == current) {
                    chipopen_int = _rates["CHIPOPEN"][c]["specialRate"];
                    posted_chipopen_int = _rates["CHIPOPEN"][c]["postedRate"];
                    lang == "en"
                        ? (chipopen_dd += "<option value=\"" + current + "\">" + current + "</option>")
                        : (chipopen_dd += "<option value=\"" + current_fr + "\">" + current_fr + "</option>");
                    break;
                }
            }
            for (var d = 0; d < _rates["IA"].length; d++) {
                if (_rates["IA"][d] != undefined && _rates["IA"][d]["name"] == current) {
                    ia_int = _rates["IA"][d]["specialRate"];
                    posted_ia_int = _rates["IA"][d]["postedRate"];
                    lang == "en"
                        ? (ia_dd += "<option value=\"" + current + "\">" + current + "</option>")
                        : (ia_dd += "<option value=\"" + current_fr + "\">" + current_fr + "</option>");
                    break;
                }
            }
            if (lang == "fr") {
                if (current == "6-Month") {
                    current = "6 mois";
                } else if (current == "1-Year") {
                    current = "1 an";
                } else if (current == "3-Year") {
                    current = "3 ans";
                } else if (current == "5-Year") {
                    current = "5 ans";
                }
            }

            rates_html += '<tr class="row-yellow"><th scope="row ">' + current + "</th>";

            if (chip_int != element_mapping.elementMap.strings[lang].notAvailable) {
                rates_html +=
                    '<td class="active chip-rm-rate-value col-'+current+' " data-posted-rate="' +
                    posted_chip_int +
                    '" data-special-rate="' +
                    chip_int +
                    '"><label class="custom-radio"><input type="radio"  name="select-product" class="circle-check"><span class="radio-label" id="chip-rm-rate-'+current+'">' +
                    formatInput("percent", chip_int) +
                    "</span></label></td>";
            } else {
                rates_html +=
                    '<td class="inactive chip-rm-rate-value table-cell-grey col-'+current+' " aria-label="not available"><label class="custom-radio"><input type="radio" name="select-product" disabled  class="circle-check"><span class="radio-label" id="chip-rm-rate-'+current+'">' + chip_int + "</span></label></td>";
            }

            if (chipmax_int != element_mapping.elementMap.strings[lang].notAvailable) {
                rates_html +=
                    '</td><td class="active chip-max-rate-value col-'+current+'" data-posted-rate="' +
                    posted_chipmax_int +
                    '" data-special-rate="' +
                    chipmax_int +
                    '"><label class="custom-radio"><input type="radio" name="select-product" class="circle-check"><span class="radio-label">' +
                    formatInput("percent", chipmax_int) +
                    "</span></label></td>";
            } else {
                rates_html +=
                    '</td><td class="inactive chip-max-rate-value table-cell-grey col-'+current+'" aria-label="not available"><label class="custom-radio"><input type="radio" disabled name="select-product" class="circle-check"><span class="radio-label">' + chipmax_int + "</span></label></td>";
            }
            if (chipopen_int != element_mapping.elementMap.strings[lang].notAvailable) {
                rates_html +=
                    '</td><td class="active chip-open-rate-value col-'+current+'" data-posted-rate="' +
                    posted_chipopen_int +
                    '" data-special-rate="' +
                    chipopen_int +
                    '"><label class="custom-radio"><input type="radio" name="select-product" class="circle-check"><span class="radio-label">' +
                    formatInput("percent", chipopen_int) +
                    "</span></label></td>";
            } else {
                rates_html +=
                    '</td><td class="inactive chip-open-rate-value table-cell-grey col-'+current+'" aria-label="not available"><label class="custom-radio"><input  disabled type="radio" name="select-product" class="circle-check"><span class="radio-label">' +
                    chipopen_int +
                    "</span></label></td>";
            }            

            if (ia_int != element_mapping.elementMap.strings[lang].notAvailable) {
                rates_html +=
                    '</td><td class="active income-advantage-rate-value col-'+current+'" data-posted-rate="' +
                    posted_ia_int +
                    '" data-special-rate="' +
                    ia_int +
                    '"><label class="custom-radio"><input type="radio" name="select-product" class="circle-check" posted_ia_int=" '+ia_int+' "><span class="radio-label">' +
                    formatInput("percent", ia_int) +
                    "</span></label></td></tr>";
            } else {
                rates_html +=
                    '</td><td class="inactive income-advantage-rate-value table-cell-grey col-'+current+'" aria-label="not available"><label class="custom-radio"><input type="radio" disabled name="select-product" class="circle-check"  posted_ia_int=" '+ia_int+' "><span class="radio-label">' +
                    ia_int +
                    "</span></label></td></tr>";
            }
            
            // PDF making

            if (i != _rates_table.max_row - 1) {
                
                pdf_html +=
                    '<div class="row removeable-rows"><pdf-columns class="" columns="20% 20% 20% 20% 20%"><div class="column-001"><div class="info-box table-cell-green">' +
                    current +
                    "</div></div>";

                    // pdf_html1 +=' <tr class="row-gray est-quote-table-row">';
                    // pdf_html1 +=' <th scope="row">'+current+'</th>';

                if (chip_int != element_mapping.elementMap.strings[lang].notAvailable) {
                    pdf_html +=
                        '<div class="column-002"><div class="info-box chip-rm-rate-value table-cell-green chip-rm-rate-pdf-'+current+'  col-pdf-'+current+'" id="chip-rm-rate-pdf-'+current+'"> ' +
                        formatInput("percent", chip_int) +
                        " </div></div>";

                    // pdf_html1 +='<td class="chip-quote-range"><span>'+formatInput("percent", chip_int) +'</span></td>';

                } else {
                    pdf_html +=
                        '<div class="column-002"><div class="info-box chip-rm-rate-value table-cell-grey chip-rm-rate-pdf-'+current+' col-pdf-'+current+'" id="chip-rm-rate-pdf-'+current+'"> ' +
                        chip_int +
                        " </div></div>";
                    
                    // pdf_html1 +='<td class="chip-quote-range"><span>'+formatInput("percent", chip_int) +'</span></td>';
                }
                
                if (chipmax_int != element_mapping.elementMap.strings[lang].notAvailable) {
                    pdf_html +=
                        '<div class="column-004"><div class="info-box chip-max-rate-value table-cell-green  col-pdf-'+current+'"> ' +
                        formatInput("percent", chipmax_int) +
                        " </div></div>";
                    
                        
                        // pdf_html1 +='<td class="max-quote-range"><span>'+formatInput("percent", chipmax_int) +'</span></td>';

                } else {
                    pdf_html +=
                        '<div class="column-004"><div class="info-box chip-max-rate-value table-cell-grey col-pdf-'+current+'"> ' +
                        chipmax_int +
                        " </div></div>";
                        // pdf_html1 +='<td class="max-quote-range"><span>'+formatInput("percent", chipmax_int) +'</span></td>';
                }
                if (chipopen_int != element_mapping.elementMap.strings[lang].notAvailable) {
                    pdf_html +=
                        '<div class="column-005"><div class="info-box chip-open-rate-value table-cell-green col-pdf-'+current+'"> ' +
                        formatInput("percent", chipopen_int) +
                        " </div></div>";
                    
                        // pdf_html1 +='<td class="open-quote-range"><span>'+formatInput("percent", chipmax_int) +'</span></td>';

                } else {
                    pdf_html +=
                        '<div class="column-005"><div class="info-box chip-open-rate-value table-cell-grey col-pdf-'+current+'"> ' +
                        chipopen_int +
                        " </div></div>";
                    
                        // pdf_html1 +='<td class="open-quote-range"><span>'+formatInput("percent", chipmax_int) +'</span></td>';

                }

                if (ia_int != element_mapping.elementMap.strings[lang].notAvailable) {
                    pdf_html +=
                        '<div class="column-003"><div class="info-box income-advantage-rate-value table-cell-green col-pdf-'+current+'"> ' +
                        formatInput("percent", ia_int) +
                        " </div></div>";
                    
                        
                    // pdf_html1 +='<td class="ia-quote-range"><span>'+formatInput("percent", ia_int) +'</span></td>';

                } else {
                    pdf_html +=
                        '<div class="column-003"><div class="info-box income-advantage-rate-value table-cell-grey col-pdf-'+current+'"> ' +
                        ia_int +
                        " </div></div>";

                    // pdf_html1 +='<td class="ia-quote-range"><span>'+formatInput("percent", ia_int) +'</span></td>';
                    // pdf_html1 +='</tr>';
                }

            } else {
                pdf_html +=
                    '<div class="row removeable-rows"><pdf-columns class="" columns="20% 20% 20% 20% 20%"><div class="column-001"><div class="info-box table-cell-green">' +
                    current +
                    '<div class="corner-bottom-left-bar"></div></div></div>';

                if (chip_int != element_mapping.elementMap.strings[lang].notAvailable) {
                    pdf_html +=
                        '<div class="column-002"><div class="info-box chip-rm-rate-value chip-rm-rate-pdf-'+current+' table-cell-green col-pdf-'+current+'" id="chip-rm-rate-pdf-'+current+'"> ' +
                        formatInput("percent", chip_int) +
                        " </div></div>";

                } else {
                    pdf_html +=
                        '<div class="column-002"><div class="info-box chip-rm-rate-value table-cell-grey chip-rm-rate-pdf-'+current+' col-pdf-'+current+'" id="chip-rm-rate-pdf-'+current+'"> ' +
                        chip_int +
                        " </div></div>";
                }

                if (chipmax_int != element_mapping.elementMap.strings[lang].notAvailable) {
                    pdf_html +=
                        '<div class="column-004"><div class="info-box chip-max-rate-value table-cell-green col-pdf-'+current+'"> ' +
                        formatInput("percent", chipmax_int) +
                        " </div></div>";

                } else {
                    pdf_html +=
                        '<div class="column-004"><div class="info-box chip-max-rate-value table-cell-grey col-pdf-'+current+'"> ' +
                        chipmax_int +
                        " </div></div>";
                }
                if (chipopen_int != element_mapping.elementMap.strings[lang].notAvailable) {
                    pdf_html +=
                        '<div class="column-005"><div class="info-box chip-open-rate-value table-cell-green col-pdf-'+current+'"> ' +
                        formatInput("percent", chipopen_int) +
                        " </div></div>";

                } else {
                    pdf_html +=
                        '<div class="column-005"><div class="info-box chip-open-rate-value table-cell-grey"> ' +
                        chipopen_int +
                        '</div></div>';

                }

                if (ia_int != element_mapping.elementMap.strings[lang].notAvailable) {
                    pdf_html +=
                        '<div class="column-003"><div class="info-box income-advantage-rate-value table-cell-green col-pdf-'+current+'"> ' +
                        formatInput("percent", ia_int) +
                        " </div></div>";

                } else {
                    pdf_html +=
                        '<div class="column-003"><div class="info-box income-advantage-rate-value table-cell-grey col-pdf-'+current+'"> ' +
                        ia_int +
                        " </div></div>";
                }

            }

            // jQuery(".option-table-content tbody tr:not(:first)").remove();
            // jQuery(".option-table-content tbody tr:not(:lt(2))").remove();
            jQuery(".option-table-content tbody").append(rates_html);
            jQuery(".pdf-container .intro-box.table-append").append(pdf_html);

            jQuery(".pdf-container-fullreport .intro-box.table-append").append(pdf_html);
            // jQuery(".rates-table tbody").append(// // pdf_html1);
        }
        term_drop.chip = chip_dd;
        term_drop.chipmax = chipmax_dd;
        term_drop.chipopen = chipopen_dd;
        term_drop.ia = ia_dd;
        eventListenerForTable();  // mapping and validation for table
        soapAPIRequest(
            quote_calculator.home_type,
            { age: quote_calculator.age1, gender: quote_calculator.gen1 },
            { age: quote_calculator.age2, gender: quote_calculator.gen2 },
            quote_calculator.est_prop_value,
            quote_calculator.postal_code,
            quote_calculator.city,
            status
        );
        /* to make inactive elements unclickable */
        


    }

    function eventListenerForTable() {
        jQuery(
            ".product-options td.active"
        ).on("click", function (event) {

            jQuery('.accordion-3').addClass("hidden");
            jQuery('.accordion-4').addClass("hidden");
            if (!event.target.classList.contains("active")) {
                return;
            }
            
            jQuery("#logo-chip,#logo-ia,#logo-max,#logo-open").css("opacity", "0.5");
            if (event.target.classList.contains("selected-chip-rate")) {
                event.target.classList.remove("selected-chip-rate");
                //$(this).prop('checked', false);
                product_selection.product_rate = 0;
                product_selection.product_duration = "";
                product_selection.product_name = "";
                $("#selected-prod").val(0);
                $('input[type="radio"]').prop('checked', false);

                $(".accordion-3").hide();
                $('#selected-prod-details').remove();
                // $(".ELA-bubble").append('<span id="selected-prod-details">You selected <b>X</b> at <b>X</b> for <b>X</b> </span>');
            } else {
                afterScrollUp();
                jQuery(
                    "td.active.chip-max-rate-value,td.active.chip-open-rate-value,td.active.chip-rm-rate-value,td.active.income-advantage-rate-value"
                ).removeClass("selected-chip-rate");
                event.target.classList.add("selected-chip-rate");
                $("#selected-prod").val(0);
                if ($(this).hasClass('chip-rm-rate-value')) {
                    $("#selected-prod").val(1);
                }
                if ($(this).hasClass('income-advantage-rate-value')) {
                    $("#selected-prod").val(2);
                }
                if ($(this).hasClass('chip-max-rate-value')) {
                    $("#selected-prod").val(3);
                }
                if ($(this).hasClass('chip-open-rate-value')) {
                    $("#selected-prod").val(4);
                }

                var closestRadio = $('.selected-chip-rate').find('input[type="radio"]');
                closestRadio.prop('checked', true);
                jQuery("#custom-error-label").empty();

                if (event.target.classList.contains("chip-max-rate-value")) {
                    product_selection.product_name = element_mapping.elementMap.strings[lang].max;
                    jQuery("#logo-max").css("opacity", "1");
                    jQuery(element_mapping.elementMap.financial_illustration_calculator.term_length).html(term_drop.chipmax);
                } else if (event.target.classList.contains("chip-open-rate-value")) {
                    product_selection.product_name = element_mapping.elementMap.strings[lang].open;
                    jQuery("#logo-open").css("opacity", "1");
                    jQuery(element_mapping.elementMap.financial_illustration_calculator.term_length).html(term_drop.chipopen);
                } else if (event.target.classList.contains("chip-rm-rate-value")) {
                    product_selection.product_name = element_mapping.elementMap.strings[lang].chip;
                    jQuery("#logo-chip").css("opacity", "1");
                    jQuery(element_mapping.elementMap.financial_illustration_calculator.term_length).html(term_drop.chip);
                } else if (event.target.classList.contains("income-advantage-rate-value")) {
                    product_selection.product_name = element_mapping.elementMap.strings[lang].ia;
                    jQuery("#logo-ia").css("opacity", "1");
                    jQuery(element_mapping.elementMap.financial_illustration_calculator.term_length).html(term_drop.ia);
                }
                product_selection.posted_rate = formatInput("", event.target.dataset.postedRate);
                product_selection.product_rate = formatInput("", event.target.dataset.specialRate);
                product_selection.product_duration = event.target.parentElement.firstChild.innerText;

                var prod = '';
                if( $("#selected-prod").val() == 1)  prod = 'CHIP Reverse Mortgage';
                if( $("#selected-prod").val() == 2)  prod = 'Income Advantage';
                if( $("#selected-prod").val() == 3)  prod = 'CHIP Max';
                if( $("#selected-prod").val() == 4)  prod = 'CHIP Open';
                if( $("#selected-prod").val() == 0)  prod = '';

                $('#selected-prod-details').remove();
                $(".ELA-bubble").append('<span id="selected-prod-details">You selected <b>'+ prod +'</b> at <b>'+ event.target.dataset.specialRate +'</b> for <b>'+ event.target.parentElement.firstChild.innerText +'</b> </span>');
            }
        });
    }

    function buildTable(data) {
        var popupcontent,
            table,
            row,
            fnotebln = true;
        var disclaimerBullet = 0;
        popupcontent = jQuery("<div></div>");
        table = jQuery("<table class='pop-tb'></table>");
        row = jQuery("<tr class='title-row'></tr>");
        if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
            element_mapping.elementMap.strings[lang].table.tableHeadingIA.forEach(function (title) {
                row.append("<th>" + title + "</th>");
            });
        } else {
            element_mapping.elementMap.strings[lang].table.tableHeading.forEach(function (title) {
                row.append("<th>" + title + "</th>");
            });
        }
        table.append(row);
        data.forEach(function (d, i) {
            row = jQuery("<tr></tr>");
            if (i % 2 === 0) { row.addClass("even-row"); }

            if(i > 0){
                row.append("<td>" + i + "</td>"); //year
            }else{
                row.append("<td>Current State</td>"); //year
            }

            // row.append("<td>" + i + "</td>"); //year
            row.append("<td>" + formatInput("currency_round", d.mort_amt).replace(/\s/gi, "&nbsp;") + "</td>"); //principal
            row.append("<td>" + formatInput("percent", d.int_rate).replace(/\s/gi, "&nbsp;") + "</td>"); //interest rate

            if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
                row.append("<td>" + $("#paapm").val() + "</td>"); //interest rate
                row.append("<td>" + formatInput("percent", d.planned_advance_rate).replace(/\s/gi, "&nbsp;") + "</td>"); //interest rate
            }
            
            row.append("<td>" + formatInput("currency_round", d.acc_ann_int).replace(/\s/gi, "&nbsp;") + "</td>"); //accrued annual interest
            row.append("<td>" + formatInput("currency_round", d.mort_balance).replace(/\s/gi, "&nbsp;") + "</td>"); //est eoy mort bal
            row.append("<td>" + formatInput("currency_round", d.est_home_val).replace(/\s/gi, "&nbsp;") + "</td>"); //est home value
            row.append("<td>" + formatInput("currency_round", d.est_home_equity).replace(/\s/gi, "&nbsp;") + "</td>"); //est rem home equity
            if (d.est_home_equity <= 0 && fnotebln) {
                row.find("td:last").html(row.find("td:last").text() + "<sup>†</sup>");
                fnotebln = false;
            }
            table.append(row);
        });

        popupcontent.append(table);
        if (!fnotebln) {
            popupcontent.append("<div class='footnote'>† " + element_mapping.elementMap.strings[lang].table.tableFootNote + "</div>");
        }
        if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
            disclaimerBullet++;
            popupcontent.append(
                "<div class='footnote'><sup>" +
                disclaimerBullet +
                "</sup> " +
                element_mapping.elementMap.strings[lang].table.plannedAdvance +
                " </div>"
            );
        }
        if (isSpeciaRate) {
            disclaimerBullet++;
            popupcontent.append(
                "<div class='footnote'><sup>" +
                disclaimerBullet +
                "</sup> " +
                element_mapping.elementMap.strings[lang].table.specialRate +
                "</div>"
            );
        }

        popupcontent.append("<div class='footnote'><br></div>");

        return { popupcontent: popupcontent, spBulletNumber: disclaimerBullet };
    }

    function buildPDFTable(data) {
        var table, row, rowChild, roundedCorners;
        var fnotebln = true;
        var bulletNumber = 0;
        table = jQuery("<div class='table-container-003'></div>");

        row = jQuery('<div class="table-row-odd table-title"></div>');
        if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
            rowChild = jQuery('<pdf-columns columns="2% 8% 10% 10% 8% 12% 12% 10% 14% 14%"></pdf-columns>');
        } else {
            rowChild = jQuery('<pdf-columns columns="2% 7% 15% 12% 15% 15% 15% 15% 4%"></pdf-columns>');
        }
        rowChild.append("<div class='left-cap'></div>");

        if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {

            element_mapping.elementMap.strings[lang].table.tableHeadingIA.forEach(function (title, i) {

                // if( i == 3){
                //     rowChild.append("<div class='cell-00" + (i + 1) + "'> Monthly amount</div>");
                // }
                rowChild.append("<div class='cell-00" + (i + 1) + "'>" + title + "</div>");
            });

        } else {
            element_mapping.elementMap.strings[lang].table.tableHeading.forEach(function (title, i) {
                rowChild.append("<div class='cell-00" + (i + 1) + "'>" + title + "</div>");
            });
        }

        rowChild.append('<div class="right-cap"></div>');
        row.append(rowChild);

        roundedCorners =
            '<div class="corner-top-left-bar"><img src="'+site_url+'/wp-content/themes/chipadvisorreffered/assets/img/top-left-bar.png" alt="corner" class=""></div><div class="corner-bottom-left-bar"></div>';

        // row.append(roundedCorners);

        table.append(row);
        jQuery("[data-benefit-box]").removeClass("hidden");
        data.forEach(function (d, i) {
            // i == 11 ? jQuery("[data-benefit-box]").addClass("hidden") : "";
            var evenClass = i % 2 === 0 ? "table-row-even" : "table-row-odd",
                capLeft =
                    i % 2 === 0 ? '<img src="'+site_url+'/wp-content/themes/chipadvisorreffered/assets/img/table-cap-left.jpg" alt="corner" class="home-img">' : "",
                capRight =
                    i % 2 === 0 ? '<img src="'+site_url+'/wp-content/themes/chipadvisorreffered/assets/img/table-cap-right.jpg" alt="corner" class="home-img">' : "";

            row = jQuery('<div class="' + evenClass + '"></div>');
            if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
                        rowChild = jQuery('<pdf-columns columns="2% 8% 10% 10% 8% 12% 12% 10% 14% 14%"></pdf-columns>');
            } else {
                rowChild = jQuery('<pdf-columns columns="2% 10% 12% 12% 15% 15% 15% 15% 4%"></pdf-columns>');
            }
            rowChild.append('<div class="left-cap"></div>');
            if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
                // rowChild.append("<div class='cell-001'>" + i + "</div>"); //year
                if(i > 0){
                    rowChild.append("<div class='cell-001'>" + i + "</div>"); //year
                }else{
                    rowChild.append("<div class='cell-001'>Current State</div>"); //year
                }
                rowChild.append("<div class='cell-002'>" + formatInput("currency_round", d.mort_amt) + "</div>"); //principal
                rowChild.append("<div class='cell-003'>" + formatInput("percent", d.int_rate) + "</div>"); //interest rate
                
                rowChild.append("<div class='cell-003'>" + $("#paapm").val() + "</div>"); //test



                rowChild.append("<div class='cell-004'>" + formatInput("percent", d.planned_advance_rate) + "</div>"); //accrued annual interest
                rowChild.append("<div class='cell-005'>" + formatInput("currency_round", d.acc_ann_int) + "</div>"); //accrued annual interest
                rowChild.append("<div class='cell-006'>" + formatInput("currency_round", d.mort_balance) + "</div>"); //est eoy mort bal
                rowChild.append("<div class='cell-007'>" + formatInput("currency_round", d.est_home_val) + "</div>"); //est home value
                rowChild.append("<div class='cell-008'>" + formatInput("currency_round", d.est_home_equity) + "</div>"); //est rem home equity
            } else {
                if(i > 0){
                    rowChild.append("<div class='cell-001'>" + i + "</div>"); //year
                }else{
                    rowChild.append("<div class='cell-001'>Current State</div>"); //year
                }

                // rowChild.append("<div class='cell-001'>" + i + "</div>"); //year
                rowChild.append("<div class='cell-002'>" + formatInput("currency_round", d.mort_amt) + "</div>"); //principal
                rowChild.append("<div class='cell-003'>" + formatInput("percent", d.int_rate) + "</div>"); //interest rate
                rowChild.append("<div class='cell-004'>" + formatInput("currency_round", d.acc_ann_int) + "</div>"); //accrued annual interest
                rowChild.append("<div class='cell-005'>" + formatInput("currency_round", d.mort_balance) + "</div>"); //est eoy mort bal
                rowChild.append("<div class='cell-006'>" + formatInput("currency_round", d.est_home_val) + "</div>"); //est home value
                rowChild.append("<div class='cell-007'>" + formatInput("currency_round", d.est_home_equity) + "</div>"); //est rem home equity
            }

            rowChild.append('<div class="right-cap"></div>');

            row.append(rowChild);
            if (d.est_home_equity <= 0 && fnotebln) {
                if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
                    row.find(".cell-008").html(row.find(".cell-008").text() + "<sup>†</sup>");
                } else {
                    row.find(".cell-007").html(row.find(".cell-007").text() + "<sup>†</sup>");
                }
                fnotebln = false;
            }
            // row.append(roundedCorners);

            table.append(row);
        });
        if (!fnotebln) {
            jQuery(".foot-note-zero-he").css("display", "inline-block");
        } else {
            jQuery(".foot-note-zero-he").css("display", "none");
        }
        if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
            bulletNumber++;
            jQuery(".ia-sup").text(bulletNumber);
            jQuery(".pdf-container-fullreport .income-pdf-advantage-only").css("display", "inline-block");
        } else {
            jQuery(".pdf-container-fullreport .income-pdf-advantage-only").css("display", "none");
        }
        jQuery(".pdf-container-fullreport")
            .find(".table-container-003")
            .replaceWith(table);

        return ++bulletNumber;
    }

    

    function benefitBoxPDF() {
        jQuery(".benefit-box").css("display", "none");
        if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
            jQuery(".income-advantage-benefit-box").css("display", "block");
        } else if (product_selection.product_name == element_mapping.elementMap.strings[lang].chip) {
            jQuery(".reverse-mortgage-benefit-box").css("display", "block");
        } else if (product_selection.product_name == element_mapping.elementMap.strings[lang].max) {
            jQuery(".chip-max-benefit-box").css("display", "block");
        } else if (product_selection.product_name == element_mapping.elementMap.strings[lang].open) {
            jQuery(".chip-open-benefit-box").css("display", "block");
        }
    }

    function validateCustomReport(focusElement) {
        var _ret = true;
        var err_array = [];
        var err_msg = "";
        var isFocusedFound = true;
        if (isNullOrEmpty(jQuery("#customize-popup #advisor-custom .fname").val())) {
            _ret = false;
            jQuery("#customize-popup #advisor-custom .fname").addClass("error-outline");
            if (isFocusedFound) {
                focusElement = jQuery("#customize-popup #advisor-custom .fname")[0];
                isFocusedFound = false;
            }
            err_array.push(element_mapping.elementMap.strings[lang].popUpErrors.firstName.required);
        } else {
            jQuery("#customize-popup #advisor-custom .fname").removeClass("error-outline");
        }
        if (isNullOrEmpty(jQuery("#customize-popup #advisor-custom .lname").val())) {
            _ret = false;
            jQuery("#customize-popup #advisor-custom .lname").addClass("error-outline");
            if (isFocusedFound) {
                focusElement = jQuery("#customize-popup #advisor-custom .lname")[0];
                isFocusedFound = false;
            }
            err_array.push(element_mapping.elementMap.strings[lang].popUpErrors.lastName.required);
        } else {
            jQuery("#customize-popup #advisor-custom .lname").removeClass("error-outline");
        }
        if (isNullOrEmpty(jQuery("#customize-popup #advisor-custom .email").val())) {
            _ret = false;
            jQuery("#customize-popup #advisor-custom .email").addClass("error-outline");
            if (isFocusedFound) {
                focusElement = jQuery("#customize-popup #advisor-custom .email")[0];
                isFocusedFound = false;
            }
            err_array.push(element_mapping.elementMap.strings[lang].popUpErrors.email.required);
        } else if (!validateEmail(jQuery("#customize-popup #advisor-custom .email").val())) {
            _ret = false;
            jQuery("#customize-popup #advisor-custom .email").addClass("error-outline");
            if (isFocusedFound) {
                focusElement = jQuery("#customize-popup #advisor-custom .email")[0];
                isFocusedFound = false;
            }
            err_array.push(element_mapping.elementMap.strings[lang].popUpErrors.email.wrongFormat);
        } else {
            jQuery("#customize-popup #advisor-custom .email").removeClass("error-outline");
        }

        if (isNullOrEmpty(jQuery("#customize-popup #advisor-custom .number1").val())) {
            _ret = false;
            jQuery("#customize-popup #advisor-custom .number1").addClass("error-outline");
            if (isFocusedFound) {
                focusElement = jQuery("#customize-popup #advisor-custom .number1")[0];
                isFocusedFound = false;
            }
            err_array.push(element_mapping.elementMap.strings[lang].popUpErrors.phone.required);
        } else if (!validatePhoneNumber(jQuery("#customize-popup #advisor-custom .number1").val())) {
            _ret = false;
            jQuery("#customize-popup #advisor-custom .number1").addClass("error-outline");
            if (isFocusedFound) {
                focusElement = jQuery("#customize-popup #advisor-custom .number1")[0];
                isFocusedFound = false;
            }
            err_array.push(element_mapping.elementMap.strings[lang].popUpErrors.phone.wrongFormat);
        } else {
            jQuery("#customize-popup #advisor-custom .number1").removeClass("error-outline");
        }
        for (var i = 0; i < err_array.length; i++) {
            if (i == err_array.length - 1) {
                err_msg += err_array[i];
            } else {
                err_msg += err_array[i] + "<br>";
            }
        }
        if (err_array.length != 0) {
            jQuery("#customize-popup").addClass("z-index-low");
        }
        return _ret;
    }

    

    function fetchGraphAndDownload(nameOfPdf) {
        // jQuery("#devicePix").text(devicePixelRatio);
        var whichId = "canvas-graph-only";
        var arrowPoint = { arrowPointY: 0, arrowPointX: 0 };
        if (mapping[mapping.length - 1].diff > 0) {
            arrowPoint = maketheCurl(
                whichId,
                graphMapping[graphMapping.length - 1].x * devicePixelRatio - 10,
                graphMapping[graphMapping.length - 1].yHome * devicePixelRatio,
                graphMapping[graphMapping.length - 1].x * devicePixelRatio - 10,
                graphMapping[graphMapping.length - 1].yInterest * devicePixelRatio,
                false,
                3,
                "white"
            );
            var canvas = document.getElementById(whichId);
            var ctx = canvas.getContext("2d");
            ctx.webkitImageSmoothingEnabled = false;
            ctx.mozImageSmoothingEnabled = false;
            ctx.imageSmoothingEnabled = false;
            var img = document.getElementById("graph-bubble");
            var fontSize;
            if (jQuery(".mobile-graph").is(":visible")) {
                fontSize = 50 * devicePixelRatio;
            } else {
                fontSize = 30 * devicePixelRatio;
            }
            ctx.font = fontSize + "px 'Open Sans', sans-serif";
            var enlargedTextBoxWidth =
                getTextWidth(formatCurrency(mapping[mapping.length - 1].diff, { lang: lang, decPlaces: 0 }), ctx.font) *
                1.2;
            var imgX = arrowPoint.arrowPointX - enlargedTextBoxWidth;
            var imgY = arrowPoint.arrowPointY;
            var imgWidth = enlargedTextBoxWidth;
            var imgHeight = fontSize * 1.5;
            ctx.drawImage(img, imgX, imgY - imgHeight / 2, imgWidth, imgHeight);

            ctx.textBaseline = "middle";
            ctx.textAlign = "center";
            ctx.fillStyle = "#00414d";
            ctx.font = fontSize + "px 'Open Sans', sans-serif";
            ctx.fillText(
                formatCurrency(mapping[mapping.length - 1].diff, { lang: lang, decPlaces: 0 }),
                imgX + enlargedTextBoxWidth / 2.1,
                imgY
            );
        }
        var urlString = jQuery("#" + whichId)[0].toDataURL("image/png", 1.0);
        jQuery("#client-pdf-content .graph img").attr("src", urlString);
        
        jQuery("#selected-prod-amt-pdf").html( jQuery("#3rdPDFamt").html() );
        jQuery("#selected-amt-pdf").html( jQuery("#3rdPDFamt").html() );
        // This is old report code 
        generateSecondPDF(nameOfPdf);
        // generate3rdPDF(nameOfPdf);


    }

    function updateResults(year) {
        var yearsText = inYearsText(year);
        jQuery("#pageResults #resultTable tr:eq(0) th:eq(2) b").text(inYearsText(year));
        jQuery("#pageResults #resultTable tr:eq(1) td:eq(2)").text(
            formatCurrency(finalRes[year].est_home_val, { lang: lang, decPlaces: 0 })
        );
        if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
            jQuery("#pageResults #resultTable tr:eq(2) td:eq(2)").text(
                formatCurrency(finalRes[year].mort_amt, { lang: lang, decPlaces: 0 })
            );
        } else {
            jQuery("#pageResults #resultTable tr:eq(2) td:eq(2)").text(
                formatCurrency(finalRes[0].mort_balance, { lang: lang, decPlaces: 0 })
            );
        }
        if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
            jQuery("#pageResults #resultTable tr:eq(3) td:eq(2)").text(
                formatCurrency(findIAinterest(year + 1), { lang: lang, decPlaces: 0 })
            );
        } else {
            jQuery("#pageResults #resultTable tr:eq(3) td:eq(2)").text(
                formatCurrency(finalRes[year].mort_balance - finalRes[0].mort_balance, { lang: lang, decPlaces: 0 })
            );
        }
        jQuery("#pageResults #resultTable tr:eq(4) td:eq(2)").text(
            formatCurrency(finalRes[year].est_home_equity, { lang: lang, decPlaces: 0 })
        );
        //
        jQuery("[data-disp-yrs]").text(yearsText.substring(yearsText.indexOf(" ")));
        // Add non-breaking space for French.
        var homeEquityValue = formatCurrency(finalRes[year].est_home_equity, { lang: lang, decPlaces: 0 });
        if (lang === "fr") {
            homeEquityValue = homeEquityValue.replace(/\s/gi, "&nbsp;");
        }
        jQuery("[data-disp-eqty]").html(homeEquityValue);
    }

    function inYearsText(years) {
        return years === 1 || years === 0
            ? element_mapping.elementMap.strings[lang].inYear.replace("___", years)
            : element_mapping.elementMap.strings[lang].inYears.replace("___", years);
    }

    function findIAinterest(itereator) {
        var output = 0;
        for (var i = 0; i < itereator; i++) {
            output += finalRes[i].acc_ann_int;
        }
        return output;
    }

    function afterScrollUp() {
        product_selection.product_name = "";
        product_selection.product_rate = 0;
        product_selection.product_duration = "";
        jQuery(".section-financial-illustration").addClass("hidden");

        // jQuery('.section-3').addClass('hidden');
        // jQuery('.section-4').addClass('hidden');

        jQuery(".result-section").addClass("hidden");
        closeCustomizationPopUp();
    }

    //API CALLS
    function reduceXML(data) {
        var products = data.responseData.productQuotes;

        var location_Code = data.responseData.locationCode;
        // console.info('location_Code',location_Code);

        if(location_Code == 'A' || location_Code == 'B'){
            
            jQuery('#chip-rm-rate-6-Month').empty().html('n/a');
            jQuery('#chip-rm-rate-6-Month').parent().parent().addClass('table-cell-grey');
            jQuery('#chip-rm-rate-6-Month').parent().parent().addClass('inactive');

            jQuery('.chip-rm-rate-pdf-6-Month').addClass('table-cell-grey');
            jQuery('.chip-rm-rate-pdf-6-Month').empty().html('n/a');
        }
        
        // console.info(' data.quoteAmount', data.quoteAmount);
        jQuery("#range-bubble").text(formatInput("currency_round", data.quoteAmount));
        if (products[0]['isEligible'] == true) {
            product_selection.property_value = quote_calculator.est_prop_value;
            product_selection.mort_min = parseNumber(products[0]['amount'].toString());
            product_selection.mort_max = parseNumber(products[2]['amount'].toString());

            // jQuery(".chip-quote-range span").text(formatInput("currency_round", products[0]['amount']));
            jQuery(".chip-quote-range span").text( jQuery("#range-bubble-hit").html() );

            jQuery(".chip-quote-range").removeClass("inactive");
            jQuery(".chip-quote-range").removeClass("table-cell-grey");
            checkIfNA("chip-rm-rate-value");
        } else {
            jQuery(".chip-rm-rate-value").removeClass("active");
            jQuery(".chip-rm-rate-value").addClass("inactive");
            jQuery(".chip-quote-range span").text(element_mapping.elementMap.strings[lang].notAvailable.toUpperCase());
            jQuery(".chip-quote-range").addClass("inactive");
            jQuery(".chip-quote-range").addClass("table-cell-grey");
            jQuery(".chip-rm-rate-value").addClass("table-cell-grey");
            jQuery(".chip-rm-rate-value").removeClass("table-cell-green");
            
        }
        if (result.isCHIPEligible == "True") {
        } else {
        }
        if (products[1]['isEligible'] == true) {
            jQuery(".ia-quote-range span").text(formatInput("currency_round", products[1]['amount']));
            jQuery(".ia-quote-range").removeClass("inactive");
            checkIfNA("income-advantage-rate-value");
            jQuery(".ia-quote-range").removeClass("table-cell-grey");
            jQuery(".income-advantage-rate-value").removeClass("inactive");
            jQuery(".income-advantage-rate-value").addClass("active");
        } else {
            jQuery(".income-advantage-rate-value").removeClass("active");
            jQuery(".income-advantage-rate-value").addClass("inactive");
            jQuery(".ia-quote-range span").text(element_mapping.elementMap.strings[lang].notAvailable.toUpperCase());
            jQuery(".ia-quote-range").addClass("inactive");
            jQuery(".ia-quote-range").addClass("table-cell-grey");
            jQuery(".income-advantage-rate-value").addClass("table-cell-grey1");
            jQuery(".income-advantage-rate-value").removeClass("table-cell-green");
            jQuery(".income-advantage-rate-value").removeClass("active");
            jQuery(".income-advantage-rate-value").addClass("inactive");
        }
        if (products[2]['isEligible'] == true) {
            jQuery(".max-quote-range span").text(formatInput("currency_round", products[2]['amount']));
            jQuery(".max-quote-range").removeClass("inactive");
            checkIfNA("chip-max-rate-value");
            jQuery(".max-quote-range").removeClass("table-cell-grey");
            if (products[0]['amount'] != products[2]['amount']) {

                if(products[0]['amount'] > products[2]['amount']){
                    jQuery("#range-bubble").html(
                        formatInput("currency_round", products[0]['amount']) 
                    );
                }else{
                    jQuery("#range-bubble").html(
                        formatInput("currency_round", products[2]['amount']) 
                    );
                }

                // jQuery("#range-bubble").html(
                //     formatInput("currency_round", products[0]['amount']) +
                //     " - " +
                //     "\n" +
                //     formatInput("currency_round", products[2]['amount'])
                // );
            } else {
                jQuery("#range-bubble").html(
                    formatInput("currency_round", products[0]['amount']));
            }
            // jQuery(".chip-max-rate-value").removeClass("inactive");
            // jQuery(".chip-max-rate-value").addClass("active");
        } else {
            jQuery(".chip-max-rate-value").removeClass("active");
            jQuery(".chip-max-rate-value").addClass("inactive");

            jQuery(".max-quote-range span").text(element_mapping.elementMap.strings[lang].notAvailable.toUpperCase());
            jQuery(".max-quote-range").addClass("inactive");
            jQuery(".max-quote-range").addClass("table-cell-grey");
            jQuery(".chip-max-rate-value").addClass("table-cell-grey");
            jQuery(".chip-max-rate-value").removeClass("table-cell-green");
            jQuery(".chip-max-rate-value").children('input[type="radio"]').prop("disabled", true);
        }
        if (products[3]['isEligible'] == true) {
            jQuery(".open-quote-range span").text(formatInput("currency_round", products[3]['amount']));
            jQuery(".open-quote-range").removeClass("inactive");
            checkIfNA("chip-open-rate-value");
            jQuery(".open-quote-range").removeClass("table-cell-grey");

            // jQuery(".chip-open-rate-value").removeClass("inactive");
            // jQuery(".chip-open-rate-value").addClass("active");
        } else {
            jQuery(".chip-open-rate-value").removeClass("active");
            jQuery(".chip-open-rate-value").addClass("inactive");
            jQuery(".open-quote-range span").text(element_mapping.elementMap.strings[lang].notAvailable.toUpperCase());
            jQuery(".open-quote-range").addClass("inactive");
            jQuery(".open-quote-range").addClass("table-cell-grey");
            jQuery(".chip-open-rate-value").addClass("table-cell-grey");
            jQuery(".chip-open-rate-value").removeClass("table-cell-green");
            jQuery(".chip-max-rate-value").children('input[type="radio"]').prop("disabled", true);
        }
        document.getElementsByClassName("section-2")[0].classList.remove("hidden");
        removeAPIInfo();
        // pageScroll((document.getElementsByClassName("section-2")[0].offsetTop + 180), removeAPIInfo);
        jQuery(".inactive").each(function() {
            $(this).find("input").prop("disabled",true);
            $(this).click(false);
            });
        TableCelCheking();
    }

    function checkIfNA(className) {
        var collection = jQuery("." + className);
        for (var i = 0; i < collection.length; i++) {
            
            if (collection[i].outerText != element_mapping.elementMap.strings[lang].notAvailable) {
                collection[i].classList.add("active");
                collection[i].classList.remove("inactive");
                collection[i].classList.remove("table-cell-grey");
                collection[i].classList.add("table-cell-green");
                jQuery(".chip-max-rate-value").children('input[type="radio"]').prop("checked", true);
            }
        }
    }

    function removeAPIInfo() {
        jQuery("[data-info-popup]").removeClass("api-call-waiting");
        jQuery("[data-info-popup], .popup-blocker").addClass("hidden");
        jQuery("[data-info-popup] .prod-img").addClass("hidden");
        jQuery("body").removeClass("stop-scroll");
        jQuery("[data-info-popup]").removeClass("table-pop");
        // removePopupAccessibility(jQuery("[data-info-popup]"));
        api_counter == 0;
    }

    function soapAPIRequest(homeType, homeOwner1, homeOwner2, estHomeValue, partialPostalCode, city,status = 1) {
        
        lpurl = window.location.href;
        
        // REPLACE /wp-content/themes/chipadvisorreffered/assets/data/index.php WITH THE LOCATION OF PHP FILE.
        jQuery.ajax({
            type: "POST",
            url: site_url+"/wp-content/themes/chipadvisorreffered/template-parts/fi-calculator-ajax.php",
            dataType: "json",
            data: {
                query: "getQuote",
                homeType: homeType,
                homeOwner1Age: homeOwner1.age,
                homeOwner2Age: homeOwner2.age ? homeOwner2.age : 0,
                homeOwner1Gender: homeOwner1.gender.toUpperCase(),
                homeOwner2Gender: homeOwner2.gender ? homeOwner2.gender.toUpperCase() : 0,
                estHomeValue: parseNumber(estHomeValue),
                partialPostalCode: partialPostalCode[0] + partialPostalCode[1] + partialPostalCode[2],
                propertyLocation: city,
                prov:jQuery("#prov").val()
            },
            error: function (e) {
                console.log("manual header error" + e.status);
                console.log(e);
            },
            success: function (data) {
                let updatedQuote = 0;
                if(status == 1){
                    jQuery("#property-value-for-quote").removeClass('error');
                    jQuery('#label-property-value-for-quote').hide();
                    jQuery("#city-dropdown").removeClass('error');
                    
                    jQuery("#place-city").removeClass('error');
                    jQuery(".accordion-1 button.accordion-button").click();

                    jQuery(".accordion-2").removeClass('hidden');

                    if(!jQuery("#section").hasClass('show')){
                        jQuery(".accordion-2 button.accordion-button").click();
                    }
                    /* jQuery('html, body').animate({
                        scrollTop: jQuery('.calculator-section').offset().top
                    }, 1000);  */
                    jQuery("#spin-loader").hide();
                    jQuery("body").removeClass("spin-loader-scroll");
                    jQuery("#sec-1-btn").removeAttr("disabled");
                    jQuery("#custom-error-label").empty();

                    setTimeout(function(){ 
                        jQuery('.circle-check').each(function() {
                            jQuery(this).prop('checked', false);
                        });
                    }, 3000);
                }
                if(status == 2){
                    $(".accordion-2").addClass('hidden');
                    $(".accordion-3").addClass('hidden');
                    $("#sec-1-quote-btn").removeAttr("disabled");
                    $('#spin-loader').hide();
                    $("#sec-1-btn").removeAttr("disabled");
                    $("#sec-1-btn").removeClass("hidden");
                    $("body").removeClass("spin-loader-scroll");
                    $('.step-1-hit').removeClass('hidden');
                    $("#step1PdfDownload").removeClass('hidden');
                    $('.questions-button-container').removeClass('justify-content-end');
                    $('.sec-1-quote-btn-section').addClass('hidden');
                    
                    var qamt =  parseInt(String(data.quoteAmount).replace(/,/g, ""));
                    var rangeVal_10 = qamt + (qamt * 0.10);
                    var rangeVal =  data.quoteAmount;

                    // updatedQuote =  persentageCalculation(qamt, estHomeValue);
                    // $("#range-bubble-hit").text(formatInput("currency_round",rangeVal) + " - " + formatInput("currency_round",rangeVal_10) ); 
                    // $("#range-bubble-hit").text(formatInput("currency_round",rangeVal) + " - " + formatInput("currency_round",updatedQuote) ); 
                    
                    $("#sec-1-quote-button-section").removeClass('hidden');
                    var products = data.responseData.productQuotes;
                    if (products[0]['isEligible'] == true) {
                        $("#estimated-rm-amount").val(formatInput("currency_round", products[0]['amount']));

                        // if (products[0]['amount'] != products[2]['amount']) {


                        //     if(products[0]['amount'] > products[2]['amount']){
                        //         var qamt =  parseInt(String(products[0]['amount']).replace(/,/g, ""));
                        //         var rangeVal_10 =  qamt + ( qamt * 0.10);
                        //         var rangeVal = products[0]['amount'];
                                
                        //         updatedQuote =  persentageCalculation(qamt, estHomeValue);
                        //         // jQuery("#range-bubble-hit").html(formatInput("currency_round",rangeVal) + " - " + formatInput("currency_round",rangeVal_10) )
                        //         jQuery("#range-bubble-hit").html(formatInput("currency_round",rangeVal) + " - " + formatInput("currency_round",updatedQuote) )
                        //     }else{
                        //         var qamt =  parseInt(String(products[2]['amount']).replace(/,/g, ""));
                        //         var rangeVal_10 = qamt + ( qamt * 0.10 );
                        //         var rangeVal =  products[2]['amount'];
                        //         updatedQuote =  persentageCalculation(qamt, estHomeValue);
                        //         // jQuery("#range-bubble-hit").html(formatInput("currency_round", rangeVal) + " - " +  formatInput("currency_round",rangeVal_10) );

                        //         jQuery("#range-bubble-hit").html(formatInput("currency_round", rangeVal) + " - " +  formatInput("currency_round",updatedQuote) );
                        //     }

                        // } else {

                            console.log("data.quoteAmount:", products[0]['amount']);
                            var qamt = parseInt(String(products[0]['amount']).replace(/,/g, ""));
                            // var qamt =  parseInt(products[0]['amount'].replace(/,/g, ""));
                            var rangeVal_10 = qamt + ( qamt * 0.10 );
                            var rangeVal = qamt;
                            updatedQuote =  persentageCalculation(qamt, estHomeValue);
                            // jQuery("#range-bubble-hit").html( formatInput("currency_round",rangeVal) + " - " + formatInput("currency_round",rangeVal_10) );

                            jQuery("#range-bubble-hit").html( formatInput("currency_round", products[0]['amount'] ) + " - " + formatInput("currency_round",updatedQuote) );
                        // }
                    }
                }

                reduceXML(data);
            },
        });
    }


    function getQuoteStep1Hint(homeType, homeOwner1, homeOwner2, estHomeValue, partialPostalCode, city){
        $('.step-1-hit').addClass('hidden');
        getRatesAndQuoteAPICall(2);
        $("#sec-1-quote-btn").removeAttr("disabled");
        return false;
    }

    function initialAndPlanned($this, errorMsg, isPopTarget) {
        var cont = true;
        var err_ref = "";
        if (!isPopTarget) {
            $this = $this[0];
        }
        if (formatInput("", jQuery($this).val()) < $this.dataset.min) {
            if (isPopTarget) {
                openPopup(
                    element_mapping.elementMap.strings[lang].popheading.error,
                    element_mapping.elementMap.strings[lang].calculator[errorMsg]["more"]
                );
                applyPopupAccessibility($this, jQuery("[data-info-popup]"));
            }
            jQuery($this).addClass("error-outline");
            cont = false;
            err_ref = "more";
        } else if (
            formatInput("", jQuery($this).val()) >= $this.dataset.min &&
            formatInput("", jQuery($this).val()) > $this.dataset.max
        ) {
            if (isPopTarget) {
                openPopup(
                    element_mapping.elementMap.strings[lang].popheading.error,
                    element_mapping.elementMap.strings[lang].calculator[errorMsg]["less"]
                );
                applyPopupAccessibility($this, jQuery("[data-info-popup]"));
            }
            jQuery($this).addClass("error-outline");
            cont = false;
            err_ref = "less";
        } else {
            jQuery($this).removeClass("error-outline");
            cont = true;
        }
        // _formattedVal = formatInput("", jQuery($this).val());
        // jQuery($this).val(formatInput("currency", _formattedVal));
        return { cont: cont, err_ref: err_ref };
    }

    function validateEmail(mail) {
        if (/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(mail)) {
            return true;
        }
        return false;
    }
    function validatePhoneNumber(phone) {
        if (/^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/.test(phone)) {
            return true;
        }
        return false;
    }
    function resetMobileResults(years) {
        var select = jQuery("#mobileSelect");
        select
            .children()
            .not(":first")
            .remove();
        select
            .children()
            .first()
            .removeAttr("selected");
        for (var x = 1; x <= years; x++) {
            select.append('<option value="' + x + '">' + inYearsText(x) + "</option>");
        }
        select
            .children()
            .last()
            .attr("selected", "true");
    }

    function reverseMortCal(scrollOnUpdate, isPopUpTarget) {
        // parseNumber  assigning the value in array
        getValueForCalculation();
        if (validateCalulation(isPopUpTarget)) {
            var specialRateTerm =
                formatInput("", product_selection.product_duration) != null
                    ? formatInput("", product_selection.product_duration)
                    : 0;
            var specialRate = product_selection.posted_rate;
            if (
                specialRate == final_calculation.interestRate ||
                jQuery(element_mapping.elementMap.financial_illustration_calculator.interest_rates).hasClass("value-changed")
            ) {
                isSpeciaRate = false;
                specialRate = final_calculation.interestRate;
            } else {
                isSpeciaRate = true;

            }
            
            if (product_selection.product_name === 'Income Advantage') {

                console.debug("---------------------------- initialization Income Advantage ----------------------------");
                
                console.debug("final_calculation:", final_calculation);

                // final_calculation
                    // advanceAmount: 20000
                    // appreciateRate: 3
                    // estHomeValue: 2500000
                    // interestRate: 7.86
                    // mortgageAmount: 1001500
                    // numberYears: 10
                    // plannedAdvance: 1000
                    // term: "Variable"

                console.debug("estHomeValue:", final_calculation.estHomeValue); //2500000
                console.debug("mortgageAmount:", final_calculation.mortgageAmount);  //1001500
                console.debug("appreciateRate:", final_calculation.appreciateRate);  //3
                console.debug("numberYears:", final_calculation.numberYears);       //10
                console.debug("advanceAmount:", final_calculation.advanceAmount);   //20000
                console.debug("specialRate:", specialRate);                         //7.86   need to check 
                console.debug("plannedAdvance:", final_calculation.plannedAdvance);  //1000
                console.debug("income_advantage_initialrate:", income_advantage_initialrate);   // 7.86   specialRate
                console.debug("interestRate:", final_calculation.interestRate);                 // 7.86
                console.debug("specialRateTerm:", specialRateTerm);                             //NAN
                console.debug("isSpeciaRate:", isSpeciaRate);                                  // False


                finalRes = initIncomeAdvantage(
                    final_calculation.estHomeValue,
                    final_calculation.mortgageAmount,
                    final_calculation.appreciateRate,
                    final_calculation.numberYears,
                    final_calculation.advanceAmount,
                    specialRate,
                    final_calculation.plannedAdvance,
                    income_advantage_initialrate,
                    final_calculation.interestRate,
                    specialRateTerm,
                    isSpeciaRate
                );

            } else {

                console.debug("---------------------------- initialization Reverse Mortgage ----------------------------");
                console.debug("estHomeValue:", final_calculation.estHomeValue);
                console.debug("mortgageAmount:", final_calculation.mortgageAmount);
                console.debug("appreciateRate:", final_calculation.appreciateRate);
                console.debug("numberYears:", final_calculation.numberYears);
                console.debug("specialRate:", specialRate);
                console.debug("interestRate:", final_calculation.interestRate);
                console.debug("specialRateTerm:", specialRateTerm);
                console.debug("isSpeciaRate:", isSpeciaRate);

                finalRes = initReverseMortgage(
                    final_calculation.estHomeValue,
                    final_calculation.mortgageAmount,
                    final_calculation.appreciateRate,
                    final_calculation.numberYears,
                    specialRate,
                    final_calculation.interestRate,
                    specialRateTerm,
                    isSpeciaRate
                );
            }

            console.info(finalRes[final_calculation.numberYears].est_home_equity);
            if (finalRes[final_calculation.numberYears].est_home_equity == 0) {
                jQuery("[data-zero-he]").removeClass("hidden");
                jQuery(".data-zero-he").css("display", "inline-block");
            } else {
                jQuery("[data-zero-he]").addClass("hidden");
                jQuery(".data-zero-he").css("display", "none");
            }
            var imgsrc = "";
            if (product_selection.product_name == element_mapping.elementMap.strings[lang].chip) {
                lang == "en"
                    ? (imgsrc = site_url+"/wp-content/themes/chipadvisorreffered/assets/images/chip-rev-mort.png")
                    : (imgsrc = site_url+"/wp-content/themes/chipadvisorreffered/assets/images/chip-rev-mort-fr.png");
            } else if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
                lang == "en"
                    ? (imgsrc = site_url+"/wp-content/themes/chipadvisorreffered/assets/images/income-advantage.png")
                    : (imgsrc = site_url+"/wp-content/themes/chipadvisorreffered/assets/images/income-advantage-fr.png");
            } else if (product_selection.product_name == element_mapping.elementMap.strings[lang].open) {
                lang == "en"
                    ? (imgsrc = site_url+"/wp-content/themes/chipadvisorreffered/assets/images/chip-open.png")
                    : (imgsrc = site_url+"/wp-content/themes/chipadvisorreffered/assets/images/chip-open-fr.png");
            } else if (product_selection.product_name == element_mapping.elementMap.strings[lang].max) {
                lang == "en"
                    ? (imgsrc = site_url+"/wp-content/themes/chipadvisorreffered/assets/images/chip-max.png")
                    : (imgsrc = site_url+"/wp-content/themes/chipadvisorreffered/assets/images/chip-max-fr.png");
            }
            var yearsText = inYearsText(final_calculation.numberYears);
            jQuery("#pageResults #resultTable tr:eq(0) th:eq(2) b").text(inYearsText(final_calculation.numberYears));
            jQuery("[data-disp-yrs]").text(yearsText.substring(yearsText.indexOf(" ")));
            // Add non-breaking space for French.
            var homeEquityValue = formatCurrency(finalRes[final_calculation.numberYears].est_home_equity, {
                lang: lang,
                decPlaces: 0,
            });
            if (lang === "fr") {
                homeEquityValue = homeEquityValue.replace(/\s/gi, "&nbsp;");
            }
            jQuery("[data-disp-eqty]").html(homeEquityValue);
            
            jQuery("#pageResults #resultTable tr:eq(1) td:eq(1)").text(
                formatCurrency(finalRes[0].est_home_val, { lang: lang, decPlaces: 0 })
            );
            jQuery("#pageResults #resultTable tr:eq(2) td:eq(1)").text(
                formatCurrency(finalRes[0].mort_balance, { lang: lang, decPlaces: 0 })
            );
            jQuery("#pageResults #resultTable tr:eq(3) td:eq(1)").text(
                formatCurrency(finalRes[0].acc_ann_int, { lang: lang, decPlaces: 0 })
            );
            jQuery("#pageResults #resultTable tr:eq(4) td:eq(1)").text(
                formatCurrency(finalRes[0].est_home_equity, { lang: lang, decPlaces: 0 })
            );

            jQuery("#pageResults #resultTable tr:eq(1) td:eq(2)").text(
                formatCurrency(finalRes[final_calculation.numberYears].est_home_val, { lang: lang, decPlaces: 0 })
            );
            if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
                jQuery("#pageResults #resultTable tr:eq(2) td:eq(2)").text(
                    formatCurrency(finalRes[finalRes.length - 1].mort_amt, { lang: lang, decPlaces: 0 })
                );
            } else {
                jQuery("#pageResults #resultTable tr:eq(2) td:eq(2)").text(
                    formatCurrency(finalRes[0].mort_balance, { lang: lang, decPlaces: 0 })
                );
            }
            if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
                jQuery("#pageResults #resultTable tr:eq(3) td:eq(2)").text(
                    formatCurrency(findIAinterest(finalRes.length), { lang: lang, decPlaces: 0 })
                );
            } else {
                jQuery("#pageResults #resultTable tr:eq(3) td:eq(2)").text(
                    formatCurrency(finalRes[final_calculation.numberYears].mort_balance - finalRes[0].mort_balance, {
                        lang: lang,
                        decPlaces: 0,
                    })
                );
            }

            jQuery("#pageResults #resultTable tr:eq(4) td:eq(2)").text(
                formatCurrency(finalRes[final_calculation.numberYears].est_home_equity, { lang: lang, decPlaces: 0 })
            );
            resetMobileResults(final_calculation.numberYears);
            jQuery("#mobileSelect").on("change", function () {
                var resultsTableYears = parseInt(jQuery(this).val());
                positionHandles(mapping[resultsTableYears]);
                updateResults(resultsTableYears);
            });
            jQuery(".prod-img").attr("src", imgsrc);
            jQuery(".prod-img").attr("alt", product_selection.product_name);
            jQuery(".result-section").removeClass("hidden");
            // mapping;
            currentMappedPosition = null;
            clicking = false;

            // scrollOnUpdate ? pageScroll(document.getElementsByClassName("result-section")[0].offsetTop) : "";
            drawReverseMortgageGraph(finalRes);
            drawGraphForPDF(finalRes);

            setTimeout(function(){ 
                jQuery(window)
                .off("resize")
                .on("resize", function () {
                    drawReverseMortgageGraph(finalRes);
                    drawGraphForPDF(finalRes);
                });
            }, 1000);
            
        }else{
            jQuery(".accordion-4").addClass('hidden');
            jQuery(".get-started-section").hide();
            // jQuery(".accordion-3 button.accordion-button").click();
        }
    }

    function getTextWidth(text, font) {
        var canvas = document.createElement("canvas");
        var context = canvas.getContext("2d");
        context.font = font;
        var textMetrics = context.measureText(text);

        return textMetrics.width;
    }

    function getProvinceCode(postalCode) {
        var postalCodeInitial = postalCode[0];
        if (postalCodeInitial == "T") {
            return "AB";
        } else if (postalCodeInitial == "V") {
            return "BC";
        } else if (postalCodeInitial == "R") {
            return "MB";
        } else if (postalCodeInitial == "E") {
            return "NB";
        } else if (postalCodeInitial == "A") {
            return "NL";
        } else if (postalCodeInitial == "B") {
            return "NS";
        } else if (postalCodeInitial == "X") {
            if (
                postalCode[0] + postalCode[0] + postalCode[0] == "X0A" ||
                postalCode[0] + postalCode[0] + postalCode[0] == "X0B" ||
                postalCode[0] + postalCode[0] + postalCode[0] == "X0C"
            ) {
                return "NU";
            } else if (
                postalCode[0] + postalCode[0] + postalCode[0] == "X1A" ||
                postalCode[0] + postalCode[0] + postalCode[0] == "X0E" ||
                postalCode[0] + postalCode[0] + postalCode[0] == "X0G"
            ) {
                return "NT";
            } else {
                return "NU";
            }
        } else if (
            postalCodeInitial == "K" ||
            postalCodeInitial == "L" ||
            postalCodeInitial == "M" ||
            postalCodeInitial == "N" ||
            postalCodeInitial == "P"
        ) {
            return "ON";
        } else if (postalCodeInitial == "G" || postalCodeInitial == "H" || postalCodeInitial == "J") {
            return "QC";
        } else if (postalCodeInitial == "S") {
            return "SK";
        } else if (postalCodeInitial == "Y") {
            return "YT";
        } else if (postalCodeInitial == "C") {
            return "PE";
        }
    }

    function getRatesAndQuoteAPICall(status = 1) {
        jQuery("#sec-1-btn").prop("disabled", "disabled");
        jQuery("body").addClass("spin-loader-scroll");
        jQuery("#spin-loader").show();
        jQuery("#loader").show();
        $("#place-city").removeClass('error');
        jQuery("#place-city-label").hide();
        
        jQuery.ajax({
            type: "POST",
            url: site_url+"/wp-content/themes/chipadvisorreffered/template-parts/fi-calculator-ajax.php",
            data: {
                query: "getAreaRates",
                city: quote_calculator.city,
                prov: jQuery("#prov").val(),
                code: quote_calculator.postal_code,
            }, error: function (e) {
                jQuery("#loader").hide();
                console.log("manual header error" + e.status);
                console.log(e);
                
            },
            success: function (data) {
                jQuery("#loader").hide();
                if (data == -1) {
                    if (api_counter == 0) {
                        getRatesAndQuoteAPICall();
                        api_counter += 1;
                    } else {
                        removeAPIInfo();
                        // openPopup(element_mapping.elementMap.strings[lang].popheading.error, "Error Message Here");
                        applyPopupAccessibility(jQuery("#only-after-api-call"), jQuery("[data-info-popup]"));
                    }
                    return;
                }
                data = JSON.parse(data);
                // console.log(data);
                for (var i = 0; i < data.length; i++) {
                    if (data[i]["name"] == "CHIP Reverse Mortgage") {
                        for (var j = 0; j < data[i]["accounts"].length; j++) {
                            if (data[i]["accounts"][j]["name"] == "Main") {
                                _rates.CHIP = data[i]["accounts"][j]["terms"];
                            }
                        }
                    } else if (data[i]["name"] == "CHIP Max") {
                        for (var k = 0; k < data[i]["accounts"].length; k++) {
                            if (data[i]["accounts"][k]["name"] == "Main") {
                                _rates.CHIPMAX = data[i]["accounts"][k]["terms"];
                            }
                        }
                    } else if (data[i]["name"] == "CHIP Open") {
                        for (var l = 0; l < data[i]["accounts"].length; l++) {
                            if (data[i]["accounts"][l]["name"] == "Main") {
                                _rates.CHIPOPEN = data[i]["accounts"][l]["terms"];
                            }
                        }
                    } else if (data[i]["name"] == "Income Advantage") {
                        for (var m = 0; m < data[i]["accounts"].length; m++) {
                            if (data[i]["accounts"][m]["name"] == "Main") {
                                _rates.IA = data[i]["accounts"][m]["terms"];
                            }
                            if (data[i]["accounts"][m]["name"] == "Scheduled") {
                                income_advantage_initialrate = data[i]["accounts"][m]["terms"][0]["specialRate"];
                            }
                        }
                    }
                }
                for (obj in _rates) {
                    if (_rates_table.max_row < _rates[obj].length) {
                        _rates_table.max_row = _rates[obj].length;
                        _rates_table.max_row_product = obj;
                    }
                }
                $(".ELA-bubble").hide(); 
                $("#selected-prod").val(0);
                createRateTable(status );
            },
        });
    }
    // });


    function validationSection3() {
        if(jQuery("#ehv").val() == ""){
            jQuery("#ehv").addClass('error');
            jQuery("#error-mortgage-amt2-label").empty().show().html('Enter Estimated Home Value');
        }
    
        if(jQuery("#ema").val()  == ""  || formatInput("", jQuery("#ema").val())  == 0){
            jQuery("#ema").addClass('error');
            jQuery("#error-mortgage-amt-label").empty().show().html('Enter Estimated Home Value');
        }else{
            if (!$("#error-mortgage-amt-label").is(":visible")) {
                jQuery("#ema").removeClass('error');
            }
        }
    
        if(jQuery("#iadv").val()  == ""){
            jQuery("#iadv").addClass('error');
            jQuery("#error-iadv-label").empty().show().html('Enter Initial Advance');
            
        }else if(  Math.round(formatInput("", jQuery("#iadv").val()))  < 20000 ){
            jQuery("#iadv").addClass('error');
            jQuery("#error-iadv-label").empty().show().html('Initial advance must be a minimum of $20,000');
            jQuery("#iadv").val("$20,000")
        }else if(  
            Math.round(formatInput("", jQuery("#iadv").val()))  > 20000  
        ){
            var minIA = 20000;
            var maxIA = (Math.round(formatInput("", jQuery("#ema").val()))) - Math.round(formatInput("", jQuery("#paapm").val())) ;

            if( maxIA <  Math.round(formatInput("", jQuery("#iadv").val()))){

                jQuery("#error-iadv-label").empty().show().html('Initial advance must be less than reverse mortgage amount');
                jQuery("#iadv").addClass('error');
            }else{
                jQuery("#error-iadv-label").empty().hide();
                jQuery("#iadv").removeClass('error');
            }
        }else{
            jQuery("#error-iadv-label").empty().hide();
            jQuery("#iadv").removeClass('error');
        }
        var planedAdv = Math.round(formatInput("", jQuery("#ema").val())) -   Math.round(formatInput("", jQuery("#iadv").val()))
        
        if(jQuery("#paapm").val()  == ""){
            jQuery("#paapm").addClass("error");
            jQuery("#error-paapm-label").empty().show().html('Enter Initial Advance');
    
        }else if(Math.round(formatInput("", jQuery("#paapm").val()))  < 1000){
            jQuery("#paapm").addClass("error");
            jQuery("#error-paapm-label").empty().show().html('Planned advances must be a minimum of $1,000 per month ');
            jQuery("#paapm").val('$1,000');
        }
        else if( Math.round(formatInput("", jQuery("#paapm").val()) )  >  1000){

            var PAmax = Math.round(formatInput("", jQuery("#ema").val()))  - Math.round(formatInput("", jQuery("#iadv").val())) ;

            if(PAmax < Math.round(formatInput("", jQuery("#paapm").val()) )){

                jQuery("#paapm").addClass("error");
                jQuery("#error-paapm-label").empty().show().html('Planned Advance amount should be less than or equal to the Estimated Mortgage Amount minus the Initial Advance');
            }else{
                jQuery("#paapm").removeClass("error");
                jQuery("#error-paapm-label").hide();
            }
        }
        else{
            jQuery("#error-paapm-label").empty().hide();
            jQuery("#paapm").removeClass("error");
        }
    
    
        if(jQuery("#intrestRate").val() == ""){
            jQuery("#intrestRate").addClass("error");
            jQuery("#error-intrestR-label").empty().show().html('Enter Interest Rate');
        }
        // else if(Math.round(formatInput("", jQuery("#intrestRate").val()))  < 1000){
            // jQuery("#error-intrestR-label").empty().show().html('Planned advances must be a minimum of $1,000 per month ');
        // }
        else{
            jQuery("#error-intrestR-label").empty().hide();
            jQuery("#intrestRate").removeClass("error");
        }
    }

    function postalCodeFieldShowHide(status = 1 ){
        jQuery("#place-city").prop("disabled", true);
            if( status == 1 ){
                jQuery("#place-city").addClass("hidden");
                jQuery("#city-dropdown").removeClass("hidden");
                jQuery("#post-code-error").hide();
            }else{
                jQuery("#place-city").val('');
                jQuery("#place-city").removeClass("hidden");
                jQuery("#city-dropdown").addClass("hidden");
            }
    }


// function persentageCalculation(mortgage_max, home_value){

//     console.info(mortgage_max, home_value);
//     let tenPercent = mortgage_max * 0.10;
//     let tenPercentvalue = tenPercent + mortgage_max;
//     var numericValue = Number(home_value.replace(/[$,]/g, ""));
//     let homeLimit = numericValue * 0.59;
//     let result = tenPercentvalue > homeLimit ? homeLimit : tenPercentvalue;
//     result = Math.round(result);
//     return result;
// }

function persentageCalculation(mortgage_max, home_value) {
    console.info(mortgage_max, home_value);

    // Normalize home_value to a number
    let numericValue;
    if (typeof home_value === "number") {
        numericValue = home_value;
    } else if (typeof home_value === "string") {
        numericValue = Number(home_value.replace(/[$,]/g, ""));
    } else {
        console.error("Invalid home_value format");
        numericValue = 0;
    }

    let tenPercent = mortgage_max * 0.10;
    let tenPercentvalue = tenPercent + mortgage_max;
    let homeLimit = numericValue * 0.59;

    let result = tenPercentvalue > homeLimit ? homeLimit : tenPercentvalue;
    result = Math.round(result);

    return result;
}

