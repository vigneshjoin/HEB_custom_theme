$("#property-value-for-quote").on("input change", function () {
    $(this).valid(); // Immediately validate when the user types
});

function validatingSection1() {
    jQuery("#fi-calculator").validate({
        rules: {
            age2: {
                required: function () {
                    return $("#gender2").val().trim() !== "";
                }
            },
            gender2: {
                required: function () {
                    return $("#age2").val().trim() !== "";
                }
            },
            age1: {
                required: true,
            },
            gender1: {
                required: true,
            },
            property_value_for_quote: {
                required: true,
                currencyRange:true
            },
            home_type: {
                required: true,
            },
            city: {
                required: true,
            },
            postal_code: {
                required: true,
                checkPostalCode:true                
            }
        },
        messages: {
            age1: {
                required: "Enter Homeowner 1 Age "
            },
            gender1: {
                required: "Select Homeowner 1 Gender"
            },
            age2: {
                required: "Enter Homeowner 2 Age "
            },
            gender2: {
                required: "Select Homeowner 2 Gender"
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
        }
    }); 
}

function TableCelCheking() {
    const $elements = $('td.table-cell-grey');
    $elements.addClass('inactive');
    $elements.removeClass('active');
}


function fetchCity(){
    $("#postal-code").removeClass("error");
    $("#post-code-error").hide().empty();
    
    //$("#city-dropdown").hide().empty();
    $("#place-city").val("");
    //$("#place-city").show();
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
            },
            error: function(response) {
                console.log(response);
                // Handle error
            }
        });
}

// generate-pdf-popup
jQuery(document).ready(function(){
    jQuery("#generate-pdf-popup").validate({
        rules: {
            phone: {
                required: true,
                phoneNumberValidationformat: true,
            },
            email: {
                required: true,
                email: true
            },
            last_name: {
                required: true,
                apattern: true,
                minlength: 2,
                maxlength: 20
            },
            first_name: {
                required: true,
                apattern: true,
                minlength: 2,
                maxlength: 20
            },
            clname: {
                required: true,
                apattern: true,
                minlength: 2,
                maxlength: 20
            },
            fname1: {
                apattern: true,
                minlength: 2,
                maxlength: 20
            },
            lname1: {
                apattern: true,
                minlength: 2,
                maxlength: 20
            },
            cfname: {
                required: true,
                alphabet_pattern: true,
                minlength: 2,
                maxlength: 20
            },
            industry: {
                required: true
            },
            city: {
                required: true,
            },
            postal_code: {
                    required: true,
                    checkPostalCode:true                
            },
            fpostal_code:{
                required: true,
                checkPostalCode:true    
            },
            fcity: {
                required: true,
            }
        },
        messages: {
            email: "Enter a valid Email",
            last_name: "Enter a valid Last name",
            first_name: "Enter a valid First name",
            clname: "Enter a valid Last name",
            cfname: "Enter a valid First name",
            phone: "Enter a valid phone number",
            lname1: "Enter a valid Last name",
            fname1: "Enter a valid First name",
            industry: "Select a Channel type",
            city: "Enter City/Town/Village",
            postal_code: "Enter Postal Code",
            fcity: "Enter City/Town/Village",
            fpostal_code: "Enter Postal Code"
        }
        // submitHandler: function (form) {

        //     var formattedNumber = jQuery("#aphone").val().replace(/(\d{3})(\d{3})(\d{4})/, "$1-$2-$3");
        //     jQuery("#aphone").val().replace(/(\d{3})(\d{3})(\d{4})/, "$1-$2-$3");
        //     jQuery("#aphone").val(formattedNumber);

        // }
    }); 
});

$.validator.addMethod("currencyRange", function(value, element) {
    // Remove non-numeric characters (e.g., "$" and ",")
    let numericValue = parseFloat(value.replace(/[^0-9.]/g, ""));
    
    // Check if the value is within range
    return numericValue >= 250000 && numericValue <= 999999999;
}, "$250,000 minimum home value required!");

$.validator.addMethod("customPhoneValidation", function(value, element) {
    if (this.optional(element)) {
        return true;
    }
    var isValid = /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/.test(value);
    if (isValid) {
        var formattedNumber = value.replace(/(\d{3})(\d{3})(\d{4})/, "$1-$2-$3");
        $(element).val(formattedNumber);
    }
    return isValid;
}, "Please enter a valid phone number");


$.validator.addMethod("checkPostalCode", function(value, element) {
    if (this.optional(element)) {
        return true;
    }   
    
    var isValid = /^[ABCEGHJKLMNPRSTVXYabceghjklmnprstvxy]{1}\d{1}[A-Za-z]{1} *\d{1}[A-Za-z]{1}\d{1}$/i.test(value);
    
    return isValid;
}, "Enter a valid Postal Code");