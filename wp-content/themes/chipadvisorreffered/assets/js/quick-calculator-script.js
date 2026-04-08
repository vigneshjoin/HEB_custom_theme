$(document).ready(function () {

    $("#property-value-for-quote").on("input", function () {
        let inputVal = $(this).val().replace(/[^0-9]/g, ''); // Remove non-numeric characters
        let formattedValue = formatCurrency(inputVal); 
        $(this).val(formattedValue);
    });


    $("#pass-to-rm").on("click", function (e) {
        var age1    = $("#age1").val();
        var gender1 = $("#gender1").val();
       
        var property        = $("#property-value-for-quote").val();
        var postalCode      = $("#post-code").val();
        var homeType        = $("#home-type").val();
        var placeCity       = jQuery("#" + jQuery("#city_selection").attr("data-selection")).val();
        var property_hidden =  property.replace(/[^0-9]/g, '');

        //  array with numbers
        var randNumber = ( Math.floor(Math.random() * 9999) ); 

        var quickCalculatorDetails = {
            "Age": age1,
            "Gender": gender1,
            "PropertyValue": property,
            "PostalCode": postalCode,
            "HomeType": homeType,
            "City": placeCity,
            "prov": $("#prov").val(),
            "CityOption":  $("#city-dropdown").is(":visible") ? 2 : 1,
            "propertyHidden": property_hidden,
            "randNumber":randNumber
        };
        // Convert object to JSON string & store in sessionStorage
        sessionStorage.setItem("quickCalculatorDetails", JSON.stringify(quickCalculatorDetails));


        // Clear the form data
        $("#age1").val("");
        $("#gender1").val("");
        $("#property-value-for-quote").val("");
        $("#post-code").val("");
        $("#home-type").val("");
        $("#place-city").val("");
        $("#place-city").show();
        $("#city-dropdown").hide();

        $(location).attr("href", "financial-illustration-calculator/?quickCalculator="+randNumber);
    });

    //post-code
    $("#post-code").on("input", function (e) {
        var value = $(this).val();
        $(".post-code1").empty();
        $(".post-code1").hide();
        if (value != null && value != undefined && value != "") {
            // converting uppercase
            $(this).val($(this).val().toUpperCase());

            // Adding spaceing 
            let val = $(this).val().split(' ').join('');
            let finalVal = val.match(/.{1,3}/g).join(' ');
            $(this).val(finalVal);

            if ($(this).val().length > 7) {
                $(this).val($(this).val().slice(0, 7));
            }

            if($(this).val().length >= 7){
                $("#city-dropdown").hide();
                $("#place-city").val('');
                $("#place-city").show();
                fetchCity();
            }
        }
    });

    function formatCurrency(amount) {
        return "$" + amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }

    $("#quick-calculator").on("input change", "input, select, textarea", function () {
        $("#api-result").hide();
        $(".api-result").hide();
        $("#pre-fill-quick-calculator").show();
        $("#pre-fill-quick-calculator").parent().parent().addClass("mobile-right-section");
    });

    $("#quick-calculator").validate({
        rules: {
            age: {
                required: true,
            },
            gender: {
                required: true,
            },
            property_value_for_quote: {
                required: true,
                currencyRange:true
            },
            home_type: {
                required: true,
            },
            // city: {
            //     required: true,
            // },
            city: {
                required: function () {
                    // Check if #place-city or #city-dropdown is visible and empty
                    if ($("#place-city").is(":visible") && $("#place-city").val().trim() == "") {
                        return true; // Input field is visible but empty, trigger error
                    }
                    if ($("#city-dropdown").is(":visible") && $("#city-dropdown").val() == null) {
                        return true; // Select field is visible but no option selected, trigger error
                    }
                    return false; // If a visible field has a value, no error
                }
            },
            postal_code: {
                required: true,
                checkPostalCode:true                
            }
        },
        messages: {
            age: {
                required: "Enter Homeowner Age "
            },
            gender: {
                required: "Select Homeowner Gender"
            },
            property_value_for_quote: {
                required: "Enter Estimated Home Value"
            },
            home_type: {
                required: "Select Home Type"
            },
            city: {
                required: "Enter City/Town/Village"
            },
            postal_code: {
                required: "Enter Postal Code"
            }
        },
        submitHandler: function (form) {
            
            $("#update-quote").prop("disabled", true);
            $("#api-result").hide();
            $(".api-result").hide();
            $("#pre-fill-quick-calculator").show();
            var city                = $("#" + $("#city_selection").attr("data-selection")).val()
            var partialPostalCode   = $("#post-code").val();
            var amount = $("#property-value-for-quote").val();
            var property_value_for_quote = parseFloat(amount.replace(/[$,]/g, ''));
            $("#spin-loader").show()
            jQuery.ajax({
                type: "POST",
                url: site_url+"/wp-content/themes/chipadvisorreffered/template-parts/fi-calculator-ajax.php",
                dataType: "json",
                data: {
                    query: "getQuote",
                    homeType: $("#home-type").val(),
                    homeOwner1Age: $("#age1").val(),
                    homeOwner1Gender: $("#gender1").val().toUpperCase(),
                    estHomeValue: property_value_for_quote,
                    partialPostalCode: partialPostalCode[0] + partialPostalCode[1] + partialPostalCode[2],
                    propertyLocation: city,
                    prov:$("#prov").val()



                    // query: "getQuote",
                    // homeType: homeType,
                    // homeOwner1Age: homeOwner1.age,
                    // homeOwner2Age: homeOwner2.age ? homeOwner2.age : 0,
                    // homeOwner1Gender: homeOwner1.gender.toUpperCase(),
                    // homeOwner2Gender: homeOwner2.gender ? homeOwner2.gender.toUpperCase() : 0,
                    // estHomeValue: parseNumber(estHomeValue),
                    // partialPostalCode: partialPostalCode[0] + partialPostalCode[1] + partialPostalCode[2],
                    // propertyLocation: city,
                    // prov:jQuery("#prov").val()


                },
                error: function (e) {
                    console.log("manual header error" + e.status);
                    console.log(e);
                    $("#spin-loader").hide();
                    $("#update-quote").removeAttr("disabled");
                },
                success: function (data) { 
                    let mortgage_max;
                    let home_value = property_value_for_quote; 
                    let updatedQuote;

                    $("#spin-loader").hide();
                    $("#update-quote").removeAttr("disabled");
                    if (data.quoteAmount && data.quoteAmount !== null && data.quoteAmount !== "") { 
                        
                        $(".mobile-right-section").removeClass("mobile-right-section");

                        $("#pre-fill-quick-calculator").hide();
                        $("#api-result").show();
                        $(".api-result").show();
                        $(".result-values2").hide();
                        $(".result-values1").hide();

                        var products = data.responseData.productQuotes; 
                       
                        if (products[2]['isEligible'] == true) {

                                var  amt1 = formatCurrency(products[0]['amount']);
                                var  amt2 = formatCurrency(products[2]['amount']);
                                console.info(amt1,amt2);
                               
                            // if (products[0]['amount'] != products[2]['amount']) {


                            //     if(products[0]['amount'] > products[2]['amount']){

                            //        updatedQuote = persentageCalculation( products[0]['amount'] , home_value);

                            //         // jQuery("#result-quote1").html(
                            //         //    formatCurrency( products[0]['amount']) +" - "+ formatCurrency(products[0]['amount'] + ( products[0]['amount'] * 0.10))
                            //         // );

                            //          jQuery("#result-quote1").html(
                            //            formatCurrency( products[0]['amount']) +" - " + formatCurrency(updatedQuote)
                            //         );



                            //         $(".result-values1").show();
                            //     }else{
                                    
                            //         updatedQuote = persentageCalculation( products[2]['amount'] , home_value);

                            //         // jQuery("#result-quote2").html(
                            //         //   formatCurrency( products[2]['amount']) +" - "+ formatCurrency( products[2]['amount'] + ( products[2]['amount'] * 0.10))
                            //         // );

                            //         jQuery("#result-quote2").html(
                            //           formatCurrency( products[2]['amount']) +" - "+ formatCurrency( updatedQuote)
                            //         ); 
                            //         $(".result-values2").show();
                            //     }
                            // }else if(data.quoteAmount.includes("-")){

                            //     updatedQuote = persentageCalculation(products[2]['amount'], home_value);

                            //     // jQuery("#result-quote2").html(
                            //     //    formatCurrency( products[2]['amount']) +" - "+ formatCurrency( products[2]['amount'] + ( products[2]['amount'] * 0.10))
                            //     // );

                            //     jQuery("#result-quote2").html(
                            //        formatCurrency( products[2]['amount']) +" - "+ formatCurrency(updatedQuote)
                            //     );

                            //     $(".result-values2").show();
                            // }else{
                                updatedQuote = persentageCalculation(products[2]['amount'], home_value);
                                // jQuery("#result-quote2").html(
                                //    formatCurrency( products[2]['amount']) +" - "+ formatCurrency( products[2]['amount'] + ( products[2]['amount'] * 0.10))
                                // );

                                jQuery("#result-quote2").html(
                                   formatCurrency( products[2]['amount']) +" - "+ formatCurrency( updatedQuote )
                                );

                                $(".result-values2").show();
                            // }

                        }else{
                            if(data.quoteAmount.includes("-")){
                                $("#result-quote2").empty();

                               updatedQuote =  persentageCalculation(data.quoteAmount, home_value);

                                // $("#result-quote2").html(
                                //   formatCurrency( data.quoteAmount) +" - "+  formatCurrency( data.quoteAmount + ( data.quoteAmount * 0.10))
                                // );
                                 $("#result-quote2").html(
                                  formatCurrency( data.quoteAmount) +" - "+  formatCurrency( updatedQuote )
                                );
                                $(".result-values2").show();
                            }else{

                                $("#result-quote1").empty();
                                var qamt =  parseInt(data.quoteAmount.replace(/,/g, ""));

                                updatedQuote = persentageCalculation(qamt, home_value);

                                // $("#result-quote1").html(
                                //     formatCurrency(qamt) 
                                //     +" - "+  
                                //     formatCurrency( qamt + ( qamt * 0.10) )
                                // );

                                 $("#result-quote1").html(
                                    formatCurrency(qamt) 
                                    +" - "+  
                                    formatCurrency( updatedQuote )
                                );

                                $(".result-values1").show();
                            }
                        }
                    }	
                    
                },
            });
        }
    }); 

 });

 $.validator.addMethod("currencyRange", function(value, element) {
    // Remove non-numeric characters (e.g., "$" and ",")
    let numericValue = parseFloat(value.replace(/[^0-9.]/g, ""));
    
    // Check if the value is within range
    return numericValue >= 250000 && numericValue <= 999999999;
}, "$250,000 minimum home value required!");


$("#property-value-for-quote").on("input", function () {
    let value = $(this).val().replace(/[^0-9]/g, ''); // Remove non-numeric characters
    
    if (value.length > 9) { // Limit to 9 digits
        value = value.substring(0, 9);
    }

    let formattedValue = Number(value).toLocaleString(); // Add commas
    $(this).val("$" + formattedValue);
});

// Prevent non-numeric characters on keypress
$("#property-value-for-quote").on("keypress", function (e) {
    let charCode = e.which || e.keyCode;
    if (charCode < 48 || charCode > 57) { // Only allow 0-9
        e.preventDefault();
    }
});

// Ensure '$' is always there
$("#property-value-for-quote").on("blur", function () {
    if ($(this).val() === "$" || $(this).val() === "") {
        $(this).val("$");
    }
});

$.validator.addMethod("checkPostalCode", function(value, element) {
    if (this.optional(element)) {
        return true;
    }   
    
    var isValid = /^[ABCEGHJKLMNPRSTVXYabceghjklmnprstvxy]{1}\d{1}[A-Za-z]{1} *\d{1}[A-Za-z]{1}\d{1}$/i.test(value);
    
    return isValid;
}, "Enter a valid Postal Code");

function formatCurrency(number) {
    return number.replace(/\B(?=(\d{3})+(?!\d))/g, ",").replace(/^/, "$");
}

function fetchCity(){
    $("#city-dropdown-error").remove();
    $("#update-quote").prop("disabled", true);
    var adminAjaxUrl = $("#admin_ajax_url").val();
    var postalCode = $("#post-code").val();
    var term = "Select a city";
    var selectConstruct = '<option value="" selected disabled>' + term + "</option>";
    $("#post-code-error").hide();
    $("#place-city-error").hide();
    // post-code1
    $(".post-code1").hide();
    $.ajax({
        url: adminAjaxUrl,
        data: {action: "getCityByPostalcode",term: postalCode, type:'getOtherValues'},
        type: 'POST',
        success: function(result) {
            var d = result.data;
            $("#post-code").removeClass("error");
            

            $(".post-code1").empty();
            $(".post-code1").hide();
            $("#post-code-error").hide();
            $("#prov").val(d.province);
            if (d.CityArray.length > 1) {

                for (var i = 0; i < d.CityArray.length; i++) {
                    selectConstruct += "<option value=\"" + (d.CityArray[i]) + "\">" + (d.CityArray[i]) + "</option>";
                }
                $("#city-dropdown").show();
                $("#place-city").hide();
                $("#place-city").addClass("hidden");
                $("#city-dropdown").show().removeClass("hidden");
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

            $("#update-quote").removeAttr("disabled");
        },
        error: function(response) {
            console.log(response);
            // Handle error
        }
    });
}

// function persentageCalculation(mortgage_max, home_value){
//     let tenPercent = mortgage_max * 0.10;
//     let tenPercentvalue = tenPercent + mortgage_max;
//     let homeLimit = (home_value.toLocaleString()) * 0.59;
//     let result = tenPercentvalue > homeLimit ? homeLimit : tenPercentvalue;
//         console.info("Percentage Calculation Result: ", result);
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
