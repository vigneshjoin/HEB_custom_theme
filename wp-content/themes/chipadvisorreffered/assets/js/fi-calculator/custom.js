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
                required: true,
                // min: 250000,
                // max: 99999999

                // min: function() {
                //     return parseFloat($('#property-value-for-quote').data('min')); // Get min value from data-min attribute
                // },
                // max: function() {
                //     return parseFloat($('#property-value-for-quote').data('max')); // Get max value from data-max attribute
                // }
            },
            home_type: {
                required: true,
            },
            city: {
                required: true,
            },
            postal_code: {
                required: true,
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


// generate-pdf-popup
jQuery(document).ready(function(){
    jQuery("#generate-pdf-popup").validate({
        rules: {
            aphone: {
                required: true,
                phoneNumberValidation: true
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
            }

        },
        messages: {
            aemail: "Enter a valid Email",
            alname: "Enter a valid Last name",
            afname: "Enter a valid Last name",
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