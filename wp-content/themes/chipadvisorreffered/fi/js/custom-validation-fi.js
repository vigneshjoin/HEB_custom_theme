$(document).ready(function(){ 
    

    // 1 st accordian 
    $("#fi-calculator-frm").validate({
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
                propertyQuoteMinValue:true
            },
            home_type: {
                required: true,
            },
            city: {
                required: true
            },
            citydrop:{
                required: true,
            },
            postal_code: {
                required: true,
                customPostalCodeValidation: true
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
            citydrop:{
                required: "Enter City/Town/Village"
            },
            postal_code: {
                required: "Enter Postal Code"
            }
        },
        submitHandler: function (form) {
            $("#spin-loader").show();
            $("#accordion-item-2").addClass("hidden");
            $("#accordion-item-3").addClass("hidden");
            $("#accordion-item-4").addClass("hidden");
            getRatesAndQuoteAPICall();
        }
    });
    
    $("#fi-calculator-frm-3").validate({
        rules: {
            ema: {
                required: true,
                emaMinMaxValid:true
            },
            ehv: {
                required: true,
                ehvMinMaxValid : true
            },
            length_of_term: {
                required: true,
            },
            number_years: {
                required: true,
            },
            appreciate_rate: {
                required: true,
            },
            intrestRate: {
                required: true,
            },
            iadv: {
                required: true,
                iadvMinMaxValid : true
            },
            paapm:{
                required: true,
                paapmMinMaxValid : true
                
            }
        },
        messages: {
            ema: {
                required: "Enter Estimated Mortgage Amount"
            },
            ehv: {
                required        : "Enter Estimated Home Value",
                // ehvMinMaxValid  :  " minimum home value required!"
            },
            intrestRate: {
                required: "Enter Intrest rate",
            },
            length_of_term: {
                required: "Enter Length of term",
            },
            number_years: {
                required: "Enter Number years",
            },
            appreciate_rate: {
                required: "Enter Appreciate Rate",
            },
            iadv: {
                required: "Enter Appreciate Rate",
            },
            paapm: {
                required: "Enter Appreciate Rate",
            }
        },        
        onchange: function(element) {
            $(element).valid(); // Trigger validation when keyup event occurs
        },
        onkeyup: function(element) {
            $(element).valid(); // Trigger validation when keyup event occurs
        },
        onfocusout: function(element) {
            $(element).valid(); // Trigger validation when focus leaves the field
        },
        submitHandler: function (form) {
            $("#accordion-item-4").removeClass('hidden');
            $("#accordion-item-4 button.accordion-button").click();
            accordian(4);
            $("#spin-loader").show();
            setTimeout(function(){ 
                $("#spin-loader").hide();
                bindValSummaryTable(10);   
            }, 3000);
        }
    });

    $("#generate-pdf-popup").validate({
        rules: {
            aphone: {
                required: true,
                phoneNumberValidation: true,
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

$("#property-value-for-quote, input[data-input-amt].home-value, input[data-input-amt].mort-value, input[data-input-plan-adv], input[data-input-init-adv], input[data-input-amt].term-value, .slidecontainer input.home-year, .slidecontainer input.home-apr"
).autoNumeric("init", { aPad: false });

