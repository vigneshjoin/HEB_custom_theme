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

// Trigger validation update on change/input
$('#gender2').on('input', function() {
    updateValidation();
});

$('#age2').on('input', function() {
    updateValidation();
});

function validatingSection1() {
    jQuery("#fi-calculator").validate({
        rules: {
            age2: {
                required: false
            },
            gender2: {
                required: false
            },
            age1: {
                required: true,
            },
            gender1: {
                required: true,
            },
            property_value_for_quote: {
                required: true
            },
            home_type: {
                required: true,
            },
            city: {
                required: true,
            },
            postal_code: {
                required: true,
                customPostalCodeValidation:true,
                
            }
        },
        messages: {
            age1: {
                required: "Select Homeowner 1 Age "
            },
            gender1: {
                required: "Select Homeowner 1 Gender"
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

// $("#postal-code").on("change", function (e) {
//     if($(this).val().length == 7){
//         fetchCity();
//     }
// });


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

$.validator.addMethod("customPostalCodeValidation", function(value, element) {
    if (this.optional(element)) {
        return true;
    }   
    
    var isValid = /^[ABCEGHJKLMNPRSTVXYabceghjklmnprstvxy]{1}\d{1}[A-Za-z]{1} *\d{1}[A-Za-z]{1}\d{1}$/i.test(value);
    
    return isValid;
}, "Enter a valid Postal Code");



// generate-pdf-popup
jQuery(document).ready(function(){
    jQuery("#generate-pdf-popup").validate({
        rules: {
            aphone: {
                required: true,
                phoneNumberValidationformat: true,
            },
            aemail: {
                required: true,
                email: true
            },
            alname: {
                required: true,
                alphabet_pattern: true,
                minlength: 2,
                maxlength: 20
            },
            afname: {
                required: true,
                alphabet_pattern: true,
                minlength: 2,
                maxlength: 20
            },
            clname: {
                required: true,
                alphabet_pattern: true,
                minlength: 2,
                maxlength: 20
            },
            cfname: {
                required: true,
                alphabet_pattern: true,
                minlength: 2,
                maxlength: 20
            }

        },
        messages: {
            aemail: "Enter a valid Email",
            alname: "Enter a valid Last name",
            afname: "Enter a valid First name",
            clname: "Enter a valid Last name",
            cfname: "Enter a valid First name",
            aphone: "Enter a valid phone number",
        }
        // submitHandler: function (form) {

        //     var formattedNumber = jQuery("#aphone").val().replace(/(\d{3})(\d{3})(\d{4})/, "$1-$2-$3");
        //     jQuery("#aphone").val().replace(/(\d{3})(\d{3})(\d{4})/, "$1-$2-$3");
        //     jQuery("#aphone").val(formattedNumber);

        // }
    }); 
});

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