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

// 1 st accordian  
// 2nd function calling
// step 2
//  ajax calling colloecting the datas from area rates
// maaping the array variables 
function getRatesAndQuoteAPICall(){
    $("#sec-1-btn").prop("disabled", "disabled");
    
    var city = '';
    if( !isNullOrEmpty( $("#place-city").val() ) ){
        city = $("#place-city").val();
    }else if( !isNullOrEmpty( $("#city-dropdown").val() ) ) {
        city = $("#city-dropdown").val();
    }
    var _rates = {
        CHIP: {},
        CHIPMAX: {},
        CHIPOPEN: {},
        IA: {},
    };

    // var income_advantage_initialrate = 0;
    var _rates_table = {
        max_row: 0,
        html_raw: "<tr></tr>",
        max_row_product: "CHIP",
    };

    $("#spin-loader").show();
    $.ajax({
        type: "POST",
        url: site_url + "/wp-content/themes/chipadvisorreffered/template-parts/fi-calculator-ajax.php",
        data: {
            query: "getAreaRates",
            city: city,
            prov: $("#prov").val(),
            code: $("#postal-code").val(),
        }, error: function (e) {
            $("#spin-loader").hide();
            console.log(e);
        },
        success: function (data) {
            $("#spin-loader").hide();
            data = JSON.parse(data);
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
                            $("#income_advantage_initialrate").val(income_advantage_initialrate);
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
            createRateTable(_rates, _rates_table);
        },
    });
}


// 1 st accordian  
// 3rd function calling
// step 3
// mapped array variables binding the html and PDF section

function createRateTable(_rates, _rates_table){
    var notAvailable = "n/a";
    $(".option-table-content tbody tr:not(:lt(2))").remove();
    // $("#pdf-table tbody tr:not(:lt(2))").remove();
    $(".pdf-report1 .rates-table table tbody tr:not(:lt(2))").remove();
    
    var chip_int,
        chipmax_int,
        chipopen_int,
        ia_int,
        posted_chip_int,
        posted_chipmax_int,
        posted_chipopen_int,
        posted_ia_int = notAvailable;
    var term = "Select a term";

    var term_drop = {
        chip: "",
        chipmax: "",
        chipopen: "",
        ia: "",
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

    var lang = "en";
    var chip_dd = '<option value="" disabled>' + term + "</option>";
    var chipmax_dd = '<option value="" disabled>' + term + "</option>";
    var chipopen_dd = '<option value="" disabled>' + term + "</option>";
    var ia_dd = '<option value="" disabled>' + term + "</option>";
    

    for (var i = 0; i < _rates_table.max_row; i++) {
        var rates_html = "";
        var pdf_html = "";

        chip_int = notAvailable;
        chipmax_int = notAvailable;
        chipopen_int = notAvailable;
        ia_int = notAvailable;
        posted_chip_int = notAvailable;
        posted_chipmax_int = notAvailable;
        posted_chipopen_int = notAvailable;
        posted_ia_int = notAvailable;

        current = _rates["CHIP"][i]["name"];
        current_fr = "Variable";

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

        rates_html += '<tr class="row-yellow"><th scope="row">' + current + "</th>";
        pdf_html += '<tr class="row-yellow"><th scope="row">' + current + "</th>";

        //chip-rm-rate-6-Month
        if (chip_int != notAvailable) {
            rates_html +=
                '<td class="active chip-rm-rate-value"  data-duration="'+current+'"  data-posted-rate="' +
                posted_chip_int +
                '" data-special-rate="' +
                chip_int +
                '"><label class="custom-radio"><input type="radio"  name="select-product" class="circle-check"><span class="radio-label" id="chip-rm-rate-'+current+'">' +
                formatInput("percent", chip_int) +
                "</span></label></td>";
        
            pdf_html +=
                '<td class="active chip-rm-rate-value" id="pdf-chip-rm-rate-'+current+'" data-duration="'+current+'"  data-posted-rate="' +
                posted_chip_int +
                '" data-special-rate="' +
                chip_int +
                '"><label class="custom-radio"><span class="radio-label">' +
                formatInput("percent", chip_int) +
                "</span></label></td>";
        
        } else {
            rates_html +=
                '<td class="inactive   data-duration="'+current+'"   chip-rm-rate-value table-cell-grey" aria-label="not available"><label class="custom-radio"><input type="radio" name="select-product" disabled  class="circle-check"><span class="radio-label" id="chip-rm-rate-'+current+'">' + chip_int + "</span></label></td>";

            pdf_html +='<td class="inactive   data-duration="'+current+'" id="pdf-chip-rm-rate-'+current+'"  chip-rm-rate-value table-cell-grey" aria-label="not available"><label class="custom-radio"><span class="radio-label">' + chip_int + "</span></label></td>";
        }
        if (chipmax_int != notAvailable) {
            rates_html +=
                '</td><td   data-duration="'+current+'"  class="active chip-max-rate-value" data-posted-rate="' +
                posted_chipmax_int +
                '" data-special-rate="' +
                chipmax_int +
                '"><label class="custom-radio"><input type="radio" name="select-product" class="circle-check"><span class="radio-label">' +
                formatInput("percent", chipmax_int) +
                "</span></label></td>";
        
            pdf_html +=
               '</td><td   data-duration="'+current+'"  class="active chip-max-rate-value" data-posted-rate="' +
                posted_chipmax_int +
                '" data-special-rate="' +
                chipmax_int +
                '"><label class="custom-radio"><span class="radio-label">' +
                formatInput("percent", chipmax_int) +
                "</span></label></td>";
        
        } else {
            rates_html +=
                '</td><td   data-duration="'+current+'"  class="inactive chip-max-rate-value table-cell-grey" aria-label="not available"><label class="custom-radio"><input type="radio" disabled name="select-product" class="circle-check"><span class="radio-label">' + chipmax_int + "</span></label></td>";
            pdf_html +=
                 '</td><td   data-duration="'+current+'"  class="inactive chip-max-rate-value table-cell-grey" aria-label="not available"><label class="custom-radio"><span class="radio-label">' + chipmax_int + "</span></label></td>";
        }
        if (chipopen_int != notAvailable) {
            rates_html +=
                '</td><td   data-duration="'+current+'"  class="active chip-open-rate-value" data-posted-rate="' +
                posted_chipopen_int +
                '" data-special-rate="' +
                chipopen_int +
                '"><label class="custom-radio"><input type="radio" name="select-product" class="circle-check"><span class="radio-label">' +
                formatInput("percent", chipopen_int) +
                "</span></label></td>";
        
            pdf_html +=
               '</td><td   data-duration="'+current+'"  class="active chip-open-rate-value" data-posted-rate="' +
                posted_chipopen_int +
                '" data-special-rate="' +
                chipopen_int +
                '"><label class="custom-radio"><span class="radio-label">' +
                formatInput("percent", chipopen_int) +
                "</span></label></td>";
        
        } else {
            rates_html +=
                '</td><td   data-duration="'+current+'"  class="inactive chip-open-rate-value table-cell-grey" aria-label="not available"><label class="custom-radio"><input  disabled type="radio" name="select-product" class="circle-check"><span class="radio-label">' +
                chipopen_int +
                "</span></label></td>";
        
            pdf_html +=
                '</td><td   data-duration="'+current+'"  class="inactive chip-open-rate-value table-cell-grey" aria-label="not available"><label class="custom-radio"><span class="radio-label">' +
                chipopen_int +
                "</span></label></td>";
        }

        if (ia_int != notAvailable) {
            rates_html +=
                '</td><td   data-duration="'+current+'"  class="active income-advantage-rate-value" data-posted-rate="' +
                posted_ia_int +
                '" data-special-rate="' +
                ia_int +
                '"><label class="custom-radio"><input type="radio" name="select-product" class="circle-check" posted_ia_int=" '+ia_int+' "><span class="radio-label">' +
                formatInput("percent", ia_int) +
                "</span></label></td></tr>";
        
            pdf_html +=
                '</td><td   data-duration="'+current+'"  class="active income-advantage-rate-value" data-posted-rate="' +
                posted_ia_int +
                '" data-special-rate="' +
                ia_int +
                '"><label class="custom-radio">' +
                formatInput("percent", ia_int) +
                "</span></label></td></tr>";
        } else {
            rates_html +=
                '</td><td   data-duration="'+current+'"  class="inactive income-advantage-rate-value table-cell-grey" aria-label="not available"><label class="custom-radio"><input type="radio" disabled name="select-product" class="circle-check"  posted_ia_int=" '+ia_int+' "><span class="radio-label">' +
                ia_int +
                "</span></label></td></tr>";
        
            pdf_html +=
                '</td><td   data-duration="'+current+'"  class="inactive income-advantage-rate-value table-cell-grey" aria-label="not available"><label class="custom-radio"><span class="radio-label">' +
                ia_int +
                "</span></label></td></tr>";
        }

        $(".option-table-content tbody").append(rates_html);
      
        $(".pdf-report1 .rates-table table tr:not(:lt(2))").remove();
        $(".pdf-report1 .rates-table table tbody tr:not(:lt(2))").remove();
        $(".pdf-report1 .rates-table tbody").append(pdf_html);
        $("#accordion-item-2").removeClass('hidden');
        $("#sec-1-btn").prop("disabled", false);
    }

    term_drop.chip = chip_dd;
    term_drop.chipmax = chipmax_dd;
    term_drop.chipopen = chipopen_dd;
    term_drop.ia = ia_dd;

    // check any table cells 
    eventListenerForTable(term_drop);
    soapAPIRequest();
    /* to make inactive elements unclickable */
    accordian(2);
}

function generatePDFFinancialIllustration(){
    cloneCanvasSection();
    setTimeout(function(){ 
        //Generating PDF 
        $("#spin-loader").show();
        $("#pdf-report2").show();
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF('p', 'mm', 'a4');
        var pdf2section = 'pdf-report2';
        const source = document.getElementById(pdf2section);

        var selectedYear = $("#number-years").val() > 1 ? $("#number-years").val()+' Years' : $("#number-years").val()+' Year' ;
        
        $("#year-selected-pdf").empty().html(selectedYear);
        
        var prod = '';
        if( $("#selected-prod").val() == 1)  prod = 'CHIP Reverse Mortgage';
        if( $("#selected-prod").val() == 2)  prod = 'Income Advantage';
        if( $("#selected-prod").val() == 3)  prod = 'CHIP Max';
        if( $("#selected-prod").val() == 4)  prod = 'CHIP Open';

        var intrestRate = $("#appreciate-rate").val().replace('%', '');
        $("#annualHomeAppreciationRate").empty().html(intrestRate+"%");
        $("#SelectedProduct").html(prod);

        $("#InterestRateTerm").html($("#length-of-term").val());
        $("#YearsRemaininginHome").html(selectedYear);
        $("#homeValue").html( $("#ehv").val() );

        $("#ReverseMortgageAmount").html($("#ema").val());

        //$("#popup-tbl-status").val()

        detailedFunction();
            
        function detailedFunction() {
            // Generate the PDF from HTML
            if($("#popup-tbl-status").val() == 1){
                pdf.html(source, {
                    callback: function (pdf) {

                        //Reverse Mortgage Financial Illustration.pdf
                        pdf.save('Reverse Mortgage Estimate.pdf');
                        $("#spin-loader").hide();
                        // $("#pdf-report2").hide();
                    },
                    // x: 10,
                    // y: 10,
                    // width: 190, 
                    // windowWidth: source.scrollWidth,

                    x: 0,              // Set to 0 to remove left margin
                    y: 0,              // Set to 0 to remove top margin
                    width: 210,        // Full width for A4 page (210mm)
                    windowWidth: source.scrollWidth,  // Use the scrollWidth of the source element
                    margin: [0, 0, 0, 0] // Remove all four margins (top, right, bottom, left)
                });
            }else{
                setTimeout(function(){ detailedFunction(); }, 1);
            }
        }
    }, 1000);
}


//Reverse Mortgage Estimate.pdf
function generatePDFEstimation(){
    $("#spin-loader").show();
    $("#pdf-report1").show();

    // Binding the value of PDF section all places 
    var prod = '';
    if( $("#selected-prod").val() == 1)  prod = 'CHIP Reverse Mortgage';
    if( $("#selected-prod").val() == 2)  prod = 'Income Advantage';
    if( $("#selected-prod").val() == 3)  prod = 'CHIP Max';
    if( $("#selected-prod").val() == 4)  prod = 'CHIP Open';
    if( $("#selected-prod").val() == 0)  prod = '';

    var Term            = $("#selected-duration").val();
    var InterestRate    = $("#selected-intrest").val();
    var age1            = $("#age1").val();
    var gender1         = $("#gender1").val();
    var age2            = $("#age2").val();
    var gender2         = $("#gender2").val();
    var postalCode      = $("#postal-code").val();
    
    if( !isNullOrEmpty( $("#place-city").val() ) ){
        var city        = $("#place-city").val();
    }else if( !isNullOrEmpty( $("#city-dropdown").val() ) ) {
        var city        = $("#city-dropdown").val();
    }

    var homeType        = $("#home-type").val();

    //Estimated Home Value
    var HV             =  $("#property-value-for-quote").val();
    var EHV             = formatNumberAsCurrency($("#selected-est-loan-amt-crm").val());

    $("#Estimated-Reverse-Mortgage-Amount-pdf").html(" <p><strong> " + EHV + "</p></strong>");
    $("#Product-pdf").html(" <p><strong> "+ prod + " </p></strong>" );
    $("#Term-pdf").html(Term);
    $("#InterestRate-pdf").html(InterestRate);
    $("#age1-pdf").html(" <p><strong> "+age1 + " </p></strong>");
    $("#gender1-pdf").html(gender1);
    
    if(gender1 == 'f')
        $("#gender1-pdf").html('<p><strong> Female </p></strong>');
    if(gender1 == 'm')
        $("#gender1-pdf").html('<p><strong> Male </p></strong>');
    

    $("#PostalCode-pdf").html(postalCode);
    $("#city-pdf").html(city);
    $("#PropertyType-pdf").html(HV);
    $("#HomeValue-pdf").html(homeType);
    $("#hv-prod").html(EHV + " " + prod);

    if(age2 != ''){
        $(".homeowner1-optinal").show();

        if(gender2 == 'f')
            $("#gender2-pdf").html('<p><strong> Female </p></strong>');
        if(gender2 == 'm')
            $("#gender2-pdf").html('<p><strong> Male </p></strong>');
        
        $("#age2-pdf").html("<p><strong>" + age2 + "</p></strong>");
    }

    //Generating PDF 
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF('p', 'mm', 'a4');
    const source = document.getElementById('pdf-report1');

    pdf.html(source, {
        callback: function (pdf) {
            pdf.save('Reverse Mortgage Estimate.pdf');
            $("#spin-loader").hide();
            // $("#pdf-report1").hide();
        },
        x: 0,              // Set to 0 to remove left margin
        y: 0,              // Set to 0 to remove top margin
        width: 210,        // Full width for A4 page (210mm)
        windowWidth: source.scrollWidth,  // Use the scrollWidth of the source element
        margin: [0, 0, 0, 0] // Remove all four margins (top, right, bottom, left)
        
    });
}