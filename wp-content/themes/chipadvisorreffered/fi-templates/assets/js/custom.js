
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

$("#aphone").keyup(function() {
    for (var e = this.value.replace(/\D/g, ""), t = "", a = 0; e.length > 3 && 2 > a;)(t += e.substr(0, 3) + "-"), (e = e.substr(3)), a++;
    (t += e), (this.value = t);
})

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


// // only allowing alphabet letters only 
// jQuery.validator.addMethod('alphabet_pattern', function (value) {
//     var patternName = /^[a-zA-Z]+(?:\s[a-zA-Z]+){0,3}\s?$/;
//     return patternName.test(value);
// }, 'Please enter a valid First Name');


