function fetchCity(){
    $("#postal-code").removeClass("error");
    $("#post-code-error").hide().empty();
    
    $("#city-dropdown").hide().empty();
    $("#place-city").val("");
    $("#place-city").show();
    $("#place-city-label").hide();
    var adminAjaxUrl = $("#admin_ajax_url").val();
        var postalCode = $("#postal-code").val();
        var term = "Select a city";
        var selectConstruct = '<option value="">' + term + "</option>";
        $.ajax({
            url: adminAjaxUrl,
            data: {action: "getCityByPostalcode",term: postalCode, type:'getOtherValues'},
            type: 'POST',
            success: function(result) {
                var d = result.data;
                $("#postal-code").removeClass("error");
                $("#post-code-error").hide();
                $("#prov").val(d.province);
                if (d.CityArray.length > 1) {

                    // $("#city-dropdown").html("");
                    for (var i = 0; i < d.CityArray.length; i++) {
                        selectConstruct += "<option value=\"" + (d.CityArray[i]) + "\">" + (d.CityArray[i]) + "</option>";
                    }
                    $("#city-dropdown").show();
                    $("#place-city").hide().addClass("hidden");
                    $("#city-dropdown").removeClass("hidden");
                    $("#city-dropdown").removeClass("error");
                    $("#city_selection").removeClass("removeafter");
                    $("#city_selection").attr("data-selection", "city-dropdown");
                    $("#city_selection").addClass("select-arrow-city");
                    $("#city-dropdown").empty().append(selectConstruct);
                } 
                else if(d.CityArray.length == 0){
                    $("#postal-code").addClass("error");
                    $("#post-code-error").show().empty().html("Thank you. Your postal code is outside the region that HomeEquity Bank typically funds. Please contact your BDM.");
                    $("#place-city").show();
                   
                }
                else {
                    $("#place-city").removeClass("hidden");
                    $("#place-city").removeClass("error");
                    $("#place-city").val(d.CityArray[0]);
                    $("#city-dropdown").hide().addClass("hidden");
                    $("#place-city").show();
                    $("#city_selection").addClass("removeafter");
                    $("#city_selection").attr("data-selection", "place-city");
                    $("#place-city").prop("disabled", true);
                    $("#city_selection").removeClass("select-arrow");
                }
            },
            error: function(response) {
                console.log(response);
                // Handle error
            }
        });
}

function formatCurrency( options){
    // return options;
    
    var defaultCurrencySymbol = "$";
    // console.info('options',options);
    var formattedNumber = parseNumber(options);
    var formattedNumber = options;
    // if (options.currencySymbol) {
    //     formattedNumber = options.currencySymbol + formattedNumber;
    // }
    // else {
        formattedNumber = defaultCurrencySymbol + formattedNumber;
    // }
    return options;
}

function formatPercentage(value){
    var formattedNumber = value;
    formattedNumber = formattedNumber + "%";
    return formattedNumber;
}


function addTrailingZeroes(numStr, decPlaces) {
    for (var i = 0; i < decPlaces; ++i) {
        numStr += "0";
    }
    return numStr;
}

function formatInput(format, val) {
    var lang = "en"; //window.document.documentElement.lang.toLowerCase().indexOf("fr") >= 0 ? "fr" : "en";
    var _input = "";

    switch (format) {
        case "currency":
            _input = formatNumberAsCurrency(val);
            break;
        case "percent":
            _input = formatPercentage(val);
            break;
        case "number":
            _input = parseNumber(val);
            break;
        case "percent_round":
            _input = formatPercentage(val);
            break;
        case "currency_round":
            _input = formatNumberAsCurrency(val);
            break;
        default:
            _input = formatNumberAsCurrency(val);
    }
    return _input;
}

function parseNumber(value) {
    // Remove all non-digit characters except for the decimal point
    //  value = value.replace(/[^0-9.]+/g, '');

     value =  value.toString().replace(/[^0-9.]+/g, '');
     // Parse the cleaned string as a float
     return parseFloat(value);
 }

function soapAPIRequest() {

    $("#property-value-for-quote-hidden").val(convertCurrencyToNumber($("#property-value-for-quote").val()))

    var homeOwner1Age              =   $("#age1").val();
    var homeOwner2Age              =   $("#age2").val() ? $("#age2").val() : 0;
    var homeOwner1Gender           =   $("#gender1").val();
    var homeOwner2Gender           =   $("#gender2").val()  ? $("#gender2").val().toUpperCase() : 0 ;
    var estHomeValue            =   convertCurrencyToNumber($("#property-value-for-quote").val()) ;
    var homeType                =   $("#home-type").val();
    var partialPostalCode       =   $("#postal-code").val();
    // var city                    =   $("#place-city").val();

    if( !isNullOrEmpty( $("#place-city").val() ) ){
        var city = $("#place-city").val();
    }else if( !isNullOrEmpty( $("#city-dropdown").val() ) ) {
        var city = $("#city-dropdown").val();
    }


    $("#spin-loader").show();
    $.ajax({
        type: "POST",
        url: site_url+"/wp-content/themes/chipadvisorreffered/template-parts/fi-calculator-ajax.php",
        dataType: "json",
        data: {
            query: "getQuote",
            homeType: homeType,
            homeOwner1Age: homeOwner1Age,
            homeOwner2Age: homeOwner2Age ? homeOwner2Age : 0,
            homeOwner1Gender: homeOwner1Gender.toUpperCase(),
            homeOwner2Gender: homeOwner2Gender ? homeOwner2Gender.toUpperCase() : 0,
            estHomeValue: estHomeValue,
            partialPostalCode: partialPostalCode, //partialPostalCode[0] + partialPostalCode[1] + partialPostalCode[2],
            propertyLocation: city,
            prov:$("#prov").val()
        },
        error: function (e) {
            console.log("manual header error" + e.status);
            console.log(e);
            if (e.status == 500 || e.status == 501 || e.status == 502 || e.status == 503 || e.status == 504 || e.status == 400) {
                //alert(lpurl);

                //Need to add
                // $.ajax({
                //     url: site_url+"/wp-content/themes/chipadvisorreffered/assets/script/senderroremail.php------",
                //     type: "POST",
                //     data: { lpurlData: lpurl },
                //     success: function (result) {
                //         //$("#div1").html(result);
                //     }
                // });

            }
        },
        success: function (data) {
            $("#spin-loader").hide();
            $(".accordion-2").removeClass('hidden');
            $("#spin-loader").hide();
            reduceXML(data);
        },
    });
}

function reduceXML(data) {
    var products = data.responseData.productQuotes;
    var notAvailable = "n/a";
    var product_selection = {
        product_name: "",
        product_rate: 0,
        product_duration: "",
        property_value: 0,
        mort_min: 0,
        mort_max: 0,
        posted_rate: 0,
    };

    var location_Code = data.responseData.locationCode;
    console.info('location_Code ******************');

    if(location_Code == 'A' || location_Code == 'B'){
        
        jQuery('#chip-rm-rate-6-Month').empty().html('n/a');
        jQuery('#chip-rm-rate-6-Month').parent().parent().addClass('table-cell-grey');
        jQuery('#chip-rm-rate-6-Month').parent().parent().addClass('inactive');

        jQuery('#chip-rm-rate-pdf-6-Month').addClass('table-cell-grey');
        jQuery('#chip-rm-rate-pdf-6-Month').empty().html('n/a');


        // pdf-chip-rm-rate-   PDF 
        jQuery('#pdf-chip-rm-rate-6-Month').empty().html('n/a');
        jQuery('#pdf-chip-rm-rate-6-Month').addClass('table-cell-grey');
        jQuery('#pdf-chip-rm-rate-6-Month').addClass('inactive');

    }
    
    $("#range-bubble").text(formatInput("currency_round", data.quoteAmount));

    if (products[0]['isEligible'] == true) {
        $(".chip-quote-range span").text(formatInput("currency_round", products[0]['amount']));
        checkIfNA("chip-rm-rate-value");
        $("#selected-est-loan-amt-crm").val(products[0]['amount']);
    } else {
        $(".chip-quote-range span").text(notAvailable.toUpperCase());        
    }
    if (products[1]['isEligible'] == true) {
        $(".ia-quote-range span").text(formatInput("currency_round", products[1]['amount']));
        $("#selected-est-loan-amt-inadv").val(products[1]['amount']);
        checkIfNA("income-advantage-rate-value");
    } else {
        $(".ia-quote-range span").text(notAvailable.toUpperCase());
    }
    if (products[2]['isEligible'] == true) {
        $(".max-quote-range span").text(formatInput("currency_round", products[2]['amount']));
        $("#selected-est-loan-amt-cm").val(products[2]['amount']);
        $(".max-quote-range").removeClass("inactive");
        checkIfNA("chip-max-rate-value");
        $(".max-quote-range").removeClass("table-cell-grey");
        if (products[0]['amount'] != products[2]['amount']) {
            $("#range-bubble").html(
                formatInput("currency_round", products[0]['amount']) +
                " - " +
                "\n" +
                formatInput("currency_round", products[2]['amount'])
            );
        } else {
            $("#range-bubble").html(
                formatInput("currency_round", products[0]['amount']));
        }
    } else {
        $(".max-quote-range span").text(notAvailable.toUpperCase());
        $(".chip-max-rate-value").children('input[type="radio"]').prop("disabled", true);
    }
    if (products[3]['isEligible'] == true) {
        $(".open-quote-range span").text(formatInput("currency_round", products[3]['amount']));
        $("#selected-est-loan-amt-co").val(products[3]['amount']);
        checkIfNA("chip-open-rate-value");
        $(".open-quote-range").removeClass("table-cell-grey");
    } else {
        $(".open-quote-range span").text(notAvailable.toUpperCase());
        $(".chip-max-rate-value").children('input[type="radio"]').prop("disabled", true);
    }

    $(".inactive").each(function() {
        $(this).removeClass("active");
        $(this).find("input").prop("disabled",true);
        $(this).click(false);
     });

    $('#option-table-content-tbl td').each(function() {
  
        if(!$(this).hasClass('table-cell-green') && !$(this).hasClass('table-cell-grey') && !$(this).hasClass('chip-quote-range') &&
            !$(this).hasClass('ia-quote-range')  && !$(this).hasClass('max-quote-range') && !$(this).hasClass('open-quote-range')  && 
            !$(this).hasClass('heading') )
        {
                $(this).addClass('table-cell-grey');
                $(this).addClass('inactive');
                $(this).removeClass('active');
        }
    });
}


function checkIfNA(className) {
    var collection = $("." + className);
    for (var i = 0; i < collection.length; i++) {
        
        if (collection[i].outerText != "n/a") {
            collection[i].classList.add("active");
            collection[i].classList.remove("inactive");
            collection[i].classList.remove("table-cell-grey");
            collection[i].classList.add("table-cell-green");
            $(".chip-max-rate-value").children('input[type="radio"]').prop("checked", true);
        }
    }
}



function isNullOrEmpty(value) {
    if (value == null || value == undefined || value == "") {
        return true;
    } else {
        return false;
    }
}

// Number convertion and redo
function convertCurrencyToNumber(formattedValue) {

    // return parseFloat(value.replace(/[$,]/g, ''));

    var dollarFormat = /^\$\d{1,3}(,\d{3})*(\.\d{2})?$/;
    if(dollarFormat.test(formattedValue)){

        // Remove the dollar sign and any commas      var s = "$250,000"; s.replace(/[$,]/g, '')
        var number = formattedValue.replace(/[$,]/g, '');
        
        // Convert the string to a number
        return isNaN(number) ? 0 : parseInt(number, 10);
    }else{
       return formattedValue;
    }
}


function formatNumberAsCurrency(number) {
    if(number != undefined){
        // Convert the number to a string and add thousand separators
        var formattedNumber = number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
            
        // Add the dollar sign
        return '$' + formattedNumber;
    }else{
        return number;
    }
}
// Number convertion and redo


// 1 st accordian  
// 4th function calling
// step 4
// 3rd accordian binding the value
// Table cell click event 
function eventListenerForTable(term_drop) {
    $(".product-options td.active").on("click", function (event) {
        if (!event.target.classList.contains("active")) {
            return;
        }
        
        $("#logo-chip,#logo-ia,#logo-max,#logo-open").css("opacity", "0.5");

        if (event.target.classList.contains("selected-chip-rate")) {
            event.target.classList.remove("selected-chip-rate");
            
            $("#selected-prod").val(0);
            $('input[type="radio"]').prop('checked', false);
            $('#selected-prod-details').remove();
            $(".ELA-bubble").append('<span id="selected-prod-details">You selected <b>X</b> at <b>X</b> for <b>X</b> </span>');

        } else {
            $(
                "td.active.chip-max-rate-value,td.active.chip-open-rate-value,td.active.chip-rm-rate-value,td.active.income-advantage-rate-value"
            ).removeClass("selected-chip-rate");

            event.target.classList.add("selected-chip-rate");

            $("#selected-prod").val(0);

            if ($(this).hasClass('chip-rm-rate-value')) {
                $("#selected-prod").val(1);
                
                $('#selected-prod-img').attr('src', site_url + "/wp-content/themes/chipadvisorreffered/assets/images/chip-rev-mort.png");
                $('.prod-img').attr('src', site_url + "/wp-content/themes/chipadvisorreffered/assets/images/chip-rev-mort.png");
            }
            if ($(this).hasClass('income-advantage-rate-value')) {
                $("#selected-prod").val(2);

                $('#selected-prod-img').attr('src',site_url+"/wp-content/themes/chipadvisorreffered/assets/images/income-advantage.png");
                $('.prod-img').attr('src',site_url+"/wp-content/themes/chipadvisorreffered/assets/images/income-advantage.png");
            }
            if ($(this).hasClass('chip-max-rate-value')) {
                $("#selected-prod").val(3);
                
                $('#selected-prod-img').attr('src', site_url + "/wp-content/themes/chipadvisorreffered/assets/images/chip-max.png");
                $('.prod-img').attr('src', site_url + "/wp-content/themes/chipadvisorreffered/assets/images/chip-max.png");
            }
            if ($(this).hasClass('chip-open-rate-value')) {
                $("#selected-prod").val(4);
                
                $('#selected-prod-img').attr('src',  site_url + "/wp-content/themes/chipadvisorreffered/assets/images/chip-open.png");
                $('.prod-img').attr('src',  site_url + "/wp-content/themes/chipadvisorreffered/assets/images/chip-open.png");
            }

            var closestRadio = $('.selected-chip-rate').find('input[type="radio"]');
            closestRadio.prop('checked', true);
            $("#custom-error-label").empty();

            if (event.target.classList.contains("chip-max-rate-value")) {
                $("#logo-max").css("opacity", "1");
                $("#length-of-term").html(term_drop.chipmax);
            } else if (event.target.classList.contains("chip-open-rate-value")) {
                $("#logo-open").css("opacity", "1");
                $("#length-of-term").html(term_drop.chipopen);
            } else if (event.target.classList.contains("chip-rm-rate-value")) {
                $("#logo-chip").css("opacity", "1");
                $("#length-of-term").html(term_drop.chip);
            } else if (event.target.classList.contains("income-advantage-rate-value")) {
                $("#logo-ia").css("opacity", "1");
                $("#length-of-term").html(term_drop.ia);
            }
            var prod = '';
            if( $("#selected-prod").val() == 1)  prod = 'CHIP Reverse Mortgage';
            if( $("#selected-prod").val() == 2)  prod = 'Income Advantage';
            if( $("#selected-prod").val() == 3)  prod = 'CHIP Max';
            if( $("#selected-prod").val() == 4)  prod = 'CHIP Open';
            if( $("#selected-prod").val() == 0)  prod = '';

            $('#selected-prod-details').remove();
            $(".ELA-bubble").append('<span id="selected-prod-details">You selected <b>'+ prod +'</b> at <b>'+ event.target.dataset.specialRate +'</b> for <b>'+ event.target.parentElement.firstChild.innerText +'</b> </span>');
        }

        // Show 2 fields only for income advantage product selected
        
        setTimeout(function(){ 

            $(".section-3 .income-advantage-only").addClass("hidden");
            $("#length-of-term").val($(event.target).attr('data-duration'));
            $("#intrestRate").val($(event.target).attr('data-posted-rate')+"%");
            $("#selected-intrest").val($(event.target).attr('data-special-rate'));
            $("#selected-duration").val($(event.target).attr('data-duration'));
            $("#selected-est-loan-amt").val($(event.target).attr('data-posted-rate')) ;


           var selectProd =  $("#selected-prod").val();
           $(".get-started-section").show();
            switch (selectProd) {
                case "1":
                    $("#ema").val($("td.chip-quote-range span").html());
                    // bind the document PDF urls get started section 
                    $(".rate-sheet-download-btn").attr('href', $("#chip_reverse_mortgage-rate").val() );
                    $(".fact-sheet-download-btn").attr('href', $("#chip_reverse_mortgage-fact").val() );
                    $(".brochure-sheet-download-btn").attr('href', $("#chip_reverse_mortgage-brochure").val() );
                    $(".faq-sheet-download-btn").attr('href', $("#chip_reverse_mortgage-faq").val() );

                    break;
                case "2":                    
                    $(".section-3 .income-advantage-only").removeClass("hidden");
                    $("#ema").val($("td.ia-quote-range span").html());
                    // bind the document PDF urls get started section 
                    $(".rate-sheet-download-btn").attr('href', $("#income_advantage-rate").val() );
                    $(".fact-sheet-download-btn").attr('href', $("#income_advantage-fact").val() );
                    $(".brochure-sheet-download-btn").attr('href', $("#income_advantage-brochure").val() );
                    $(".faq-sheet-download-btn").attr('href', $("#income_advantage-faq").val() );
                    
                    break;
                case "3":
                    $("#ema").val($("td.max-quote-range span").html());
                    // bind the document PDF urls get started section 
                    $(".rate-sheet-download-btn").attr('href', $("#chip_max-rate").val() );
                    $(".fact-sheet-download-btn").attr('href', $("#chip_max-fact").val() );
                    $(".brochure-sheet-download-btn").attr('href', $("#chip_max-brochure").val() );
                    $(".faq-sheet-download-btn").attr('href', $("#chip_max-faq").val() );
                    
                    break;
                case "4":
                    $("#ema").val($("td.open-quote-range span").html());
                    // bind the document PDF urls get started section 
                    $(".rate-sheet-download-btn").attr('href', $("#chip_open-rate").val() );
                    $(".fact-sheet-download-btn").attr('href', $("#chip_open-fact").val() );
                    $(".brochure-sheet-download-btn").attr('href', $("#chip_open-brochure").val() );
                    $(".faq-sheet-download-btn").attr('href', $("#chip_open-faq").val() );
                    
                    break;
            }

            $("#ehv").val($("#property-value-for-quote").val());
                
        }, 1000);
    });
}

//  accordian 4

function bindValSummaryTable(){

    console.info('FINRESULT-----------',FINRESULT);
    // number-years
    var SelectedYear = parseInt($("#number-years").val());
    var SelectedYearTxt  = SelectedYear > 1 ? "In " + SelectedYear + " Years"  : "In " + SelectedYear + " Year" ; 
    var SelectedYearTxt2  = SelectedYear > 1 ?  SelectedYear + " Years"  :  SelectedYear + " Year" ; 
    
    var selectProd =  $("#selected-prod").val();

    $(".selected-year").empty().html(SelectedYearTxt2);
    $("#pageResults #resultTable tr:eq(0) th:eq(2) b").text(SelectedYearTxt);
    $("#pdf-report-2-tbl-2 tr:eq(0) th:eq(2) b").text(SelectedYearTxt);

    // PDF
    // $("#pdf-report-2-tbl-2 tr:eq(0) th:eq(0)").text();
    // $('.prod-img').attr('src')//, site_url + "/wp-content/themes/chipadvisorreffered/assets/images/chip-rev-mort.png");

    $("#pdf-report-2-tbl-2 tr:eq(0) th:eq(2)").text(SelectedYearTxt);

    //pdf-report-2-tbl-2   number-years

    
    // 2nd row

        var ehvVal = convertCurrencyToNumber($("#ehv").val());
        var emaVal = convertCurrencyToNumber($("#ema").val());
        

        $("#pageResults #resultTable tr:eq(1) td:eq(1)").text( ehvVal );
        $("#pageResults #resultTable tr:eq(2) td:eq(1)").text( emaVal ); 
        
        //PDF
        $("#pdf-report-2-tbl-2 tr:eq(1) td:eq(1)").text( ehvVal );
        $("#pdf-report-2-tbl-2 tr:eq(2) td:eq(1)").text( emaVal );

        
        $("#pageResults #resultTable tr:eq(4) td:eq(1)").text( formatNumberAsCurrency(ehvVal - emaVal) );
        $("#pdf-report-2-tbl-2 tr:eq(4) td:eq(1)").text( formatNumberAsCurrency(ehvVal - emaVal) );


        if(selectProd == 2){

            var iaVal = convertCurrencyToNumber($("#iadv").val());
            var selectedYear =  $("#number-years").val();
            var calIaval = iaVal - 20000;
            // $("#pageResults #resultTable tr:eq(2) td:eq(2)").text();


            $("#pageResults #resultTable tr:eq(2) td:eq(1)").text( $("#iadv").val() ); 
            //PDF            
            $("#pdf-report-2-tbl-2 tr:eq(2) td:eq(1)").text( $("#iadv").val()  );


            $("#pageResults #resultTable tr:eq(4) td:eq(1)").text( formatNumberAsCurrency(ehvVal - iaVal ) );
            $("#pdf-report-2-tbl-2 tr:eq(4) td:eq(1)").text( formatNumberAsCurrency(ehvVal - iaVal) );
            // selectedYear             
                $("#pageResults #resultTable tr:eq(2) td:eq(2)").text( formatNumberAsCurrency(FINRESULT[selectedYear].mort_amt)); 

        }


    // 2nd row


    // 3rd row
        var years = SelectedYear;
        var percentage = $("#appreciate-rate").val().replace('%', '');
        var decimalPercentage = percentage / 100;
        var finalValue = Math.ceil(ehvVal * Math.pow((1 + decimalPercentage), years));


        if(selectProd == 2){

            $("#pageResults #resultTable tr:eq(4) td:eq(2)").text( formatNumberAsCurrency(FINRESULT[years].est_home_equity) );

            //est_home_equity
        }


        // console.info('FINRESULT ',FINRESULT);
        $("#pageResults #resultTable tr:eq(1) td:eq(2)").text( formatNumberAsCurrency(finalValue) );
        $("#pdf-report-2-tbl-2 tr:eq(1) td:eq(2)").text( formatNumberAsCurrency(finalValue) );

    // 3rd row

    $("#pdf-report-2-tbl-2 tr:eq(2) td:eq(2)").text(  $("#pageResults #resultTable tr:eq(2) td:eq(2)").text() );
    $("#pdf-report-2-tbl-2 tr:eq(3) td:eq(2)").text(  $("#pageResults #resultTable tr:eq(3) td:eq(2)").text() );
    $("#pdf-report-2-tbl-2 tr:eq(4) td:eq(2)").text(  $("#pageResults #resultTable tr:eq(4) td:eq(2)").text() );


    

    // reverseMortCal(true, true); 
    calculation(3);


}

// Reverse Mortgage Estimate
function updateValidation() {
    if ($('#gender2').val() || $('#age2').val()) {
        $('#age2').rules('add', {
            required: true,
            messages: {
                required: "Select Homeowner 2 age"
            }
        });
        $('#gender2').rules('add', {
            required: true,
            messages: {
                required: "Select Homeowner 2 Gender"
            }
        });
    } else {
        $('#gender2').rules('remove', 'required');
        $('#age2').rules('remove', 'required');
    }    
}


// Calculation sheet started
function calculation(status){

    console.info('calculation function enter');
    FINRESULT = [];
    // ------------------------------------------- 
    // final_calculation.estHomeValue 250000000 
    // final_calculation.mortgageAmount 2500000 
    // final_calculation.appreciateRate 3 		(static  = 3%)
    // final_calculation.numberYears 10 		(static  = 10 yrs)
    // specialRate 10.86 						(selected intrest rate)
    // final_calculation.interestRate 10.86  	(selected intrest rate)
    // specialRateTerm NaN      				(var/6 month)
    // isSpeciaRate false 
    // -------------------------------------------

        var estHomeValue = convertCurrencyToNumber( $("#ehv").val() );
        var selectedProd = $("#selected-prod").val();
        var totalIntVal = 0;
        var mortgageAmount = 0;  

        if(selectedProd == 1){
            mortgageAmount = $("#selected-est-loan-amt-crm").val();
        }else if(selectedProd == 2){
            mortgageAmount = $("#selected-est-loan-amt-inadv").val();
        }else if(selectedProd == 3){
            mortgageAmount = $("#selected-est-loan-amt-cm").val();
        }else if(selectedProd == 4){
            mortgageAmount = $("#selected-est-loan-amt-co").val();
        }
    
        var appreciateRate = 3;   

        appreciateRateInd = $("#appreciate-rate").val().replace("%","");

        if(appreciateRateInd != '' || appreciateRateInd > 0 ) {
            appreciateRate = appreciateRateInd ;
        }
        var numberYears = 10;
        var numberYearsSelected = $("#number-years").val();

        if(numberYearsSelected != '' || numberYearsSelected > 0 ) {
            numberYears = numberYearsSelected ;
        }

        var specialRate = parseFloat($("#selected-intrest").val().replace('%', ''));   //selected %
        var interestRate = specialRate;   //selected %
        var specialRateTerm = $("#selected-duration").val().replace(/\D/g, '');   //selected duration (var/6 month)

        if(selectedProd == 2){

            var advanceAmount = convertCurrencyToNumber($("#iadv").val());
            var plannedAdvance = convertCurrencyToNumber($("#paapm").val());
            console.info('income_advantage_initialrate',income_advantage_initialrate);
            var income_advantage_initialrate = $("#income_advantage_initialrate").val(); //9.86;

            var finalRes = initIncomeAdvantage(
                estHomeValue,
                mortgageAmount,
                appreciateRate,
                numberYears,
                advanceAmount,
                specialRate,
                plannedAdvance,
                income_advantage_initialrate,
                interestRate,
                specialRateTerm,false
            )
                
            console.log('viki - finalRes',finalRes);
            FINRESULT = finalRes;
            if(status == 1){
                makeDetailTable(finalRes, selectedProd);
            }else if(status == 2){
                $("#pageResults #resultTable tr:eq(1) td:eq(2)").text(   formatNumberAsCurrency(finalRes[numberYearsSelected].est_home_val)   );
                $("#pdf-report-2-tbl-2 tr:eq(1) td:eq(2)").text(   formatNumberAsCurrency(finalRes[numberYearsSelected].est_home_val)   );
                
                console.info('finalRes ',  finalRes);
                console.info('binding the value for Reverse Mortgage : X year column ',  formatNumberAsCurrency(finalRes[numberYearsSelected].mort_amt));
                console.info('numberYearsSelected ',  numberYearsSelected);

                $("#pageResults #resultTable tr:eq(2) td:eq(2)").text(   formatNumberAsCurrency(finalRes[numberYearsSelected].mort_amt)   );
                $("#pdf-report-2-tbl-2 tr:eq(2) td:eq(2)").text(   formatNumberAsCurrency(finalRes[numberYearsSelected].mort_amt)   );
                $.each(finalRes, function(index, v) {
                    totalIntVal = totalIntVal + v.acc_ann_int;
                });
                
                $("#pageResults #resultTable tr:eq(3) td:eq(2)").text(   formatNumberAsCurrency(totalIntVal)   );
                $("#pdf-report-2-tbl-2 tr:eq(3) td:eq(2)").text(   formatNumberAsCurrency(totalIntVal)   );

                $("#pageResults #resultTable tr:eq(4) td:eq(2)").text(   formatNumberAsCurrency(finalRes[numberYearsSelected].est_home_equity)   );

                $("#finalValPdf").html(formatNumberAsCurrency(finalRes[numberYearsSelected].est_home_equity) );

                $("#pdf-report-2-tbl-2 tr:eq(4) td:eq(2)").text(   formatNumberAsCurrency(finalRes[numberYearsSelected].est_home_equity)   );
    
                $("[data-disp-eqty]").html(formatNumberAsCurrency(finalRes[numberYearsSelected].est_home_equity)  );
                $("[data-disp-eqty").html(formatNumberAsCurrency(finalRes[numberYearsSelected].est_home_equity)  ); 
                
            }else if(status == 3){
                
                makeDetailTable(finalRes, selectedProd)
            }
            
        }else{

            finalRes = initReverseMortgage(
                estHomeValue,
                mortgageAmount,
                appreciateRate,
                numberYears,
                specialRate,
                interestRate,
                specialRateTerm,
                false
            );

            //drawReverseMortgageGraph
            FINRESULT = finalRes;
            console.debug('FINRESULT',FINRESULT);

            console.info('calculation status', status);


            if(status == 1){
                makeDetailTable(finalRes, selectedProd);
            }else if(status == 2){
                $("#pageResults #resultTable tr:eq(1) td:eq(2)").text(   formatNumberAsCurrency(finalRes[numberYearsSelected].est_home_val)   );
               
               
                console.info('finalRes ',  finalRes);
                console.info('binding the value for Reverse Mortgage : X year column ',  formatNumberAsCurrency(finalRes[numberYearsSelected].mort_amt));
                console.info('numberYearsSelected ',  numberYearsSelected);
               
                $("#pageResults #resultTable tr:eq(2) td:eq(2)").text(   formatNumberAsCurrency(finalRes[numberYearsSelected].mort_amt)   );
                $("#pageResults #resultTable tr:eq(3) td:eq(2)").text(   formatNumberAsCurrency(finalRes[numberYearsSelected].total_int)   );
                $("#pageResults #resultTable tr:eq(4) td:eq(2)").text(   formatNumberAsCurrency(finalRes[numberYearsSelected].est_home_equity)   );
                
                $("#finalValPdf").html(formatNumberAsCurrency(finalRes[numberYearsSelected].est_home_equity)   );

                $("#pdf-report-2-tbl-2 tr:eq(1) td:eq(2)").text(   formatNumberAsCurrency(finalRes[numberYearsSelected].est_home_val)   );
                $("#pdf-report-2-tbl-2 tr:eq(2) td:eq(2)").text(   formatNumberAsCurrency(finalRes[numberYearsSelected].mort_amt)   );
                $("#pdf-report-2-tbl-2 tr:eq(3) td:eq(2)").text(   formatNumberAsCurrency(finalRes[numberYearsSelected].total_int)   );
                $("#pdf-report-2-tbl-2 tr:eq(4) td:eq(2)").text(   formatNumberAsCurrency(finalRes[numberYearsSelected].est_home_equity)   );

                $("[data-disp-eqty]").html(formatNumberAsCurrency(finalRes[numberYearsSelected].est_home_equity)  );
                $("[data-disp-eqty").html(formatNumberAsCurrency(finalRes[numberYearsSelected].est_home_equity)  );   
                
            }else if(status == 3){
                makeDetailTable(finalRes, selectedProd);
            }
        }
}


function makeDetailTable(finalRes, selectedProd){

    console.debug('makeDetailTable');
    var rates_html = '';
    // Clean table rows

    $(".pop-tb tbody tr").remove();
    $(".pop-tbl tbody tr").remove();

    if(selectedProd == 2){
        rates_html += ' <tr class="title-row">';
            rates_html += ' <th>Year</th>';
            rates_html += ' <th>Reverse Mortgage</th>';
            rates_html += ' <th>Interest Rate <sup class="special-rate-sup" style="display: none;">2</sup></th>';

            rates_html += ' <th>Planned Advanced Interest Rate</th>';
            rates_html += ' <th>Accrued Annual Interest</th>';
            rates_html += ' <th>Estimated End of Year Mortgage Balance</th>';
            rates_html += ' <th>Estimated Future Home Value</th>';
            rates_html += ' <th>Estimated Remaining Home Equity</th>';
        rates_html += '</tr>';

        $.each(finalRes, function(index, v) {

            rates_html += '<tr class="">';        

                rates_html += '<td>'+index+'</td>';

                rates_html += '<td>'+  formatNumberAsCurrency(v.mort_amt)  +'</td>';
                rates_html += '<td>'+  v.int_rate  +'%</td>';
                rates_html += '<td>'+  v.planned_advance_rate  +'%</td>';
                rates_html += '<td>'+ formatNumberAsCurrency(v.acc_ann_int) +'</td>';
                rates_html += '<td>'+ formatNumberAsCurrency(v.mort_balance) +'</td>';
                rates_html += '<td>'+ formatNumberAsCurrency(v.est_home_val) +'</td>';
                rates_html += '<td>'+ formatNumberAsCurrency(v.est_home_equity) +'</td>';
            rates_html += '</tr>';

        });
    }else{
            rates_html += ' <tr class="title-row">';
                rates_html += ' <th>Year</th>';
                rates_html += ' <th>Reverse Mortgage</th>';
                rates_html += ' <th>Interest Rate <sup class="special-rate-sup" style="display: none;">2</sup></th>';

                // rates_html += ' <th>Planned Advanced Interest Rate</th>';
                rates_html += ' <th>Accrued Annual Interest</th>';
                rates_html += ' <th>Estimated End of Year Mortgage Balance</th>';
                rates_html += ' <th>Estimated Future Home Value</th>';
                rates_html += ' <th>Estimated Remaining Home Equity</th>';
            rates_html += '</tr>';

        $.each(finalRes, function(index, v) {

            rates_html += '<tr class="">';        

                rates_html += '<td>'+index+'</td>';

                rates_html += '<td>'+  formatNumberAsCurrency(v.mort_amt)  +'</td>';
                rates_html += '<td>'+  v.int_rate  +'%</td>';
                rates_html += '<td>' +  formatNumberAsCurrency(v.acc_ann_int ) + '</td>';
                rates_html += '<td>'+ formatNumberAsCurrency(v.mort_balance) +'</td>';
                rates_html += '<td>'+ formatNumberAsCurrency(v.est_home_val) +'</td>';
                rates_html += '<td>'+ formatNumberAsCurrency(v.est_home_equity) +'</td>';
            rates_html += '</tr>';

        });
    }
    $(".pop-tb tbody").append(rates_html);
    $(".pop-tbl tbody").empty().append(rates_html);
    $("#popup-tbl-status").val(1);
}

//Calculation part
function initReverseMortgage(
    estimatedValueOfHome,
    mortgageAmount,
    homeApprecitionRate,
    timelineInYears,
    interestRate,
    specialInterestRate,
    specilTerm,
    considerSpecialRates
) {
    var home = [];

    home.value = estimatedValueOfHome;
    home.apr_rate = homeApprecitionRate;
    home.mort_amt = mortgageAmount;
    home.int_rate = interestRate;
    home.disp_yrs = timelineInYears;
    special_rate = specialInterestRate;
    term = specilTerm;
    posted_rate = interestRate;
    consider_special = considerSpecialRates;

    return calcResult(home, special_rate, term, posted_rate, consider_special);
}

function calcResult(home, special_rate, term, posted_rate, consider_special) {
    
    // jQuery.extend(true, home, _home);
    var calc_result = [];
    var mort_increase = 0;
    for (var i = 0; i <= home.disp_yrs; i++) {
        var result = {
            int_rate: 0,
            eq_int_rate: 0,
            acc_ann_int: 0,
            mort_balance: 0,
            est_home_val: 0,
            est_home_equity: 0,
            total_int: 0,
            mort_amt: 0,
        };
        
        if (isNaN(term)) {
            term = 5;
        }
        else {
            term = term;
        }
        if (i <= term && consider_special) {
            home.int_rate = special_rate;
        }
        else {
            home.int_rate = posted_rate;
        }
        if (i > 1 && (i % 5) - 1 == 0) {
            home.int_rate += mort_increase;
        }

        result.int_rate = home.int_rate;
        
        result.eq_int_rate = home.int_rate / 2 + ((100 + home.int_rate / 2) * (home.int_rate / 2)) / 100;
        if (i > 0) {
            result.mort_balance = Math.round(calc_result[i - 1].mort_balance * (1 + result.eq_int_rate / 100));
            result.acc_ann_int = Math.round(result.mort_balance - calc_result[i - 1].mort_balance);
            result.est_home_val = Math.round(calc_result[i - 1].est_home_val * (1 + home.apr_rate / 100));
            result.total_int = Math.round(calc_result[i - 1]["total_int"] + result.acc_ann_int);
        } else {
            result.mort_balance = Math.round(home.mort_amt);
            result.est_home_val = Math.round(home.value);
        }
        result.est_home_equity =
            result.est_home_val - result.mort_balance > 0 ? Math.round(result.est_home_val - result.mort_balance) : 0;
        result.mort_amt = Math.round(home.mort_amt);

        calc_result.push(result);
    }
    return calc_result;
}




// Accordian validation
function accordian(accordian){

    

    var sec = ['','collapseOne','collapseTwo','collapseThree','collapse4'];
    
    $("#"+sec[accordian]).addClass("show");
    $("#"+sec[accordian]).addClass("collapse");

    // setTimeout(function(){
    //     $("#"+sec[accordian]).addClass("show");
    //     $("#"+sec[accordian]).addClass("collapse");

    // }, 3000);
    var accordionItem = $(".sales-expert-frm")

    $('html, body').animate({
        scrollTop: accordionItem.offset().top
    }, 500); 

    for(var i = 1; i < sec.length; i++){
        if(i != accordian){
            $("#"+sec[i]).removeClass("show");
            $("#"+sec[i]).addClass("collapse");
        }
    }
    var windowWidth = $(window).width();

    if (windowWidth >= 991) {
        var sidebarVal = accordian - 1;    
        var sidebarPlace = sidebarVal * 7.5;
        $('#fi-sidebar').css('margin-top', sidebarPlace+'%');
    }
}
// Accordian validation


// PDF



// pdf-report2

 // Function to clone the canvas content
 function cloneCanvasSection() {
    var sourceCanvas = document.getElementById('desktop-graph');
    // var context = sourceCanvas.getContext('2d');

     // Create a new canvas element
     var targetCanvas = document.createElement('canvas');
     targetCanvas.width = sourceCanvas.width;
     targetCanvas.height = sourceCanvas.height;
     var targetContext = targetCanvas.getContext('2d');

     // Copy the content from the source canvas to the target canvas
     targetContext.drawImage(sourceCanvas, 0, 0);

     $('#pdf-canvas').empty();
     // Append the cloned canvas to the target div
     document.getElementById('pdf-canvas').appendChild(targetCanvas);
 }






// graph
function drawReverseMortgageGraph(results, justdraw) {
    if (justdraw === void 0) justdraw = false;

    var parentWidth = jQuery(".mobile-graph").is(":visible")
        ? jQuery(".graph-handle-wrapper").width()
        : jQuery(".graph").outerWidth();

    var canvas = jQuery("#mobile-graph").is(":visible") ? jQuery("#mobile-graph")[0] : jQuery("#desktop-graph")[0];
    var css = graph.getReverseMortgageGraphCss();
    var dataset = graph.getReverseMortgageGraphDataset(results, css.canvasCss.padding, false);
    var options = graph.getReverseMortgageGraphOptions(results);

    // const ctx = canvas.getContext("2d");
    canvas.width = parentWidth * devicePixelRatio;
    canvas.height = (jQuery(".mobile-graph").is(":visible") ? parentWidth * 0.7 : 240) * devicePixelRatio;
    canvas.style.width = parentWidth + "px";
    canvas.style.height = (canvas.height / devicePixelRatio) + "px";
    jQuery(".dotted-line").css("height", (((canvas.height - css.canvasCss.padding.bottom) / devicePixelRatio) + "px"));

    // const printDataset = [];
    // jQuery.extend(true, printDataset, dataset);
    // drawGraph(jQuery("#desktop-graph")[0], options, css, printDataset);
    // console.log(options);
    rmlibrary_graph.drawGraph(canvas, options, css, dataset);

    console.debug(canvas);
    console.debug(options, css);
    console.debug( dataset);
    //always draw desktop graph and use it for pdf

    //
    if (!justdraw) {
        mapping = mapXYPositions(dataset);
        if (currentMappedPosition) {
            currentMappedPosition = mapping.filter(function (map) { return map.diff === currentMappedPosition.diff; })[0];
        }
        if (!currentMappedPosition) {
            currentMappedPosition = mapping[mapping.length - 1];
        }

        positionHandles(currentMappedPosition);
    }
}

function toFixedAndParse(number) {
    number = parseFloat(number);
    number = number.toFixed(2);
    number = parseFloat(number);
    return number;
}