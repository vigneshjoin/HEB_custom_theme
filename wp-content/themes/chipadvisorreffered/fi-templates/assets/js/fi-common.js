function parseNumber(value) {
    // Remove all non-digit characters except for the decimal point
     value = value.replace(/[^0-9.]+/g, '');
     // Parse the cleaned string as a float
     return parseFloat(value);
 }
 function isNullOrEmpty(value) {
    if (value == null || value == undefined || value == "") {
        return true;
    } else {
        return false;
    }
}

 function pageScroll(_top, callback) {
    jQuery("html, body").animate(
        {
            scrollTop: _top,
        },
        500,
        callback
    );
}

function closeCustomizationPopUp() {
    if (jQuery("#customize-popup").hasClass("popup-open")) {
        jQuery("#customize-popup").addClass("hidden");
        jQuery("#customize-popup").removeClass("popup-open");
        jQuery("#customize-popup input").removeClass("error-outline");
        // jQuery("#customize-popup input").val("");
    }
}

function init() {
    var _urlParams = window.location.href.split("?")[1];
    if (window.location.href.indexOf("fi=") > 0) {
        IsFinancialIllustration = _urlParams.split("fi=")[1].split("&")[0];
    }
    if (IsFinancialIllustration == "true") {
        jQuery(".ELA-bubble").addClass("hidden");
        jQuery(".calculator-section, .est-quote-table-row, [data-generate-pdf]").addClass("hidden");
        jQuery(".section-2").removeClass("hidden");

        // jQuery(".accordion-2").removeClass("hidden");

    }
}

var lang = "en";
var clicking = false;
var parser = new DOMParser();
var xmlDoc;
var isSpeciaRate = true;
var result = {
    isQuoteEligible: "False",
    isCHIPEligible: "False",
    isMaxEligible: "False",
    isOpenEligible: "False",
    isIncomeAdvantageEligible: "False",
    quoteAmount: "",
    maxAmount: "",
    openAmount: "",
    chipAmount: "",
    iaAmount: "",
};
var api_counter = 0;

//variables
var term_drop = {
    chip: "",
    chipmax: "",
    chipopen: "",
    ia: "",
};
var final_calculation = {
    mortgageAmount: 0,
    estHomeValue: 0,
    interestRate: 0,
    appreciateRate: 0,
    numberYears: 0,
    advanceAmount: 0,
    plannedAdvance: 0,
    term: "",
};
var quote_calculator = {
    age1: 0,
    gen1: "",
    age2: 0,
    gen2: "",
    postal_code: "",
    city: "",
    home_type: "",
    home_type_index: "",
    est_prop_value: "",
};
var _rates = {
    CHIP: {},
    CHIPMAX: {},
    CHIPOPEN: {},
    IA: {},
};
var income_advantage_initialrate = 0;
var _rates_table = {
    max_row: 0,
    html_raw: "<tr></tr>",
    max_row_product: "CHIP",
};
var product_selection = {
    product_name: "",
    product_rate: 0,
    product_duration: "",
    property_value: 0,
    mort_min: 0,
    mort_max: 0,
    posted_rate: 0,
};
var data_quote_pdf = {
    product: "",
    term: "",
    "age-1": "",
    "age-2": "",
    "gender-1": "",
    "gender-2": "",
    "postal-code": "",
    city: "",
    "home-type": "",
    "est-home-type": "",
    mort: "",
    rates: "",
};
var data_final_pdf = {
    mortgageAmount: 0,
    estHomeValue: 0,
    interestRate: 0,
    appreciateRate: 0,
    numberYears: 0,
    advanceAmount: 0,
    plannedAdvance: 0,
    term: 0,
    value_calc: 0,
    mort_amt_calc: 0,
    int_amt_calc: 0,
    home_eqt_calc: 0,
    home_eqt: 0,
    chip_product: "",
};
var finalRes;
var IsFinancialIllustration;

$(document).ready(function () {

    pageScroll(0);

    $("#downloadButton").on("click", function () {
        $("#PDFDownloadPopup").modal('hide');
    });

    $("[data-start-btn]").on("click", function () {
        pageScroll(document.getElementsByClassName("page-container")[0].offsetTop);
    });

    $(".product-options table .aria-tooltip").on("focusin", function () {
        $(this).attr("aria-hidden", "false");
    });
    $(".product-options table .aria-tooltip").on("focusout", function () {
        $(this).attr("aria-hidden", "true");
    });


    $("[data-customize-report]").on("click", function () {
        $("#customize-popup").removeClass("hidden");
        $("#customize-popup").addClass("popup-open");

        // heading4

        $('html, body').animate({
            scrollTop: $('.remaining').offset().top
        }, 1000); 
    });

    jQuery("#customize-popup .popup-close-button-2").on("click", function () {
        closeCustomizationPopUp();
    });

    

    jQuery("[data-download-customize-report]").on("keydown", function (e) {
        if (e.which == 9) {
            jQuery("#customize-popup .popup-close-button-2").focus();
        }
        event.preventDefault();
    });

    jQuery("#customize-popup #advisor-custom input").on("change", function () {
        if (jQuery(this).hasClass("fname")) {
            if (isNullOrEmpty(jQuery("#customize-popup #advisor-custom .fname").val())) {
                jQuery("#customize-popup #advisor-custom .fname").addClass("error-outline");
            } else {
                jQuery("#customize-popup #advisor-custom .fname").removeClass("error-outline");
            }
        }
        if (jQuery(this).hasClass("lname")) {
            if (isNullOrEmpty(jQuery("#customize-popup #advisor-custom .lname").val())) {
                jQuery("#customize-popup #advisor-custom .lname").addClass("error-outline");
            } else {
                jQuery("#customize-popup #advisor-custom .lname").removeClass("error-outline");
            }
        }
        if (jQuery(this).hasClass("email")) {
            if (
                isNullOrEmpty(jQuery("#customize-popup #advisor-custom .email").val()) ||
                !validateEmail(jQuery("#customize-popup #advisor-custom .email").val())
            ) {
                jQuery("#customize-popup #advisor-custom .email").addClass("error-outline");
            } else {
                jQuery("#customize-popup #advisor-custom .email").removeClass("error-outline");
            }
        }
        if (jQuery(this).hasClass("number1")) {
            if (
                isNullOrEmpty(jQuery("#customize-popup #advisor-custom .number1").val()) ||
                !validatePhoneNumber(jQuery("#customize-popup #advisor-custom .number1").val())
            ) {
                jQuery("#customize-popup #advisor-custom .number1").addClass("error-outline");
            } else {
                jQuery("#customize-popup #advisor-custom .number1").removeClass("error-outline");
                var formattedNumber = jQuery("#customize-popup #advisor-custom .number1")
                    .val()
                    .replace(/(\d{3})(\d{3})(\d{4})/, "$1-$2-$3");
                jQuery("#customize-popup #advisor-custom .number1").val(formattedNumber);
            }
        }
    });
});

// step one quote hit
$("#sec-1-quote-btn").on("click", function () {
    $("#fi-calculator").valid();
    var step1 = $("#fi-calculator").valid();    
    if(step1 == true){

        getValueForQuote();// mapping variable values
        $('.step-1-hit').addClass('hidden');
        $('#spin-loader').show();
        $("#sec-1-quote-btn").prop("disabled",true);
        getQuoteStep1Hint(
            quote_calculator.home_type,
            { age: quote_calculator.age1, gender: quote_calculator.gen1 },
            { age: quote_calculator.age2, gender: quote_calculator.gen2 },
            quote_calculator.est_prop_value,
            quote_calculator.postal_code,
            quote_calculator.city
        );
    }
});

$('#fi-calculator').on('change input', function () {
   $('.step-1-hit').addClass('hidden');
   $("#sec-1-btn").addClass("hidden");
   $(".accordion-2").addClass('hidden');
   $("#step1PdfDownload").addClass('hidden');
   $(".sec-1-quote-btn-section").removeClass("hidden");
   $('.questions-button-container').addClass('justify-content-end');
   $(".accordion-2").addClass('hidden');
   $(".accordion-3").addClass('hidden');
   $(".accordion-4").addClass('hidden');
   $("#get-start-section-sheets").hide();
   $(".selected-chip-rate").click();
});


jQuery.validator.addMethod('apattern', function (value, element) {
    var patternName = /^[a-zA-Z]+(?:\s[a-zA-Z]+){0,3}\s?$/;
    return this.optional(element) || patternName.test(value); // Allow empty values
}, 'Please enter a valid First Name');