jQuery(document).ready(function(){
    // Email address 
    jQuery.validator.methods.email = function( value, element ) {
        var emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
        return this.optional( element ) || emailPattern.test( value );
    }

    jQuery.validator.addMethod('phoneNumberValidationStartOne', function (value) {
        var pattern = /^1\d{9}$/; // Ensures the number starts with "1" and is exactly 10 digits
        return pattern.test(value);
    }, 'Please enter a valid 10-digit mobile number starting with 1.');

    // only allowing alphabet letters only 
    jQuery.validator.addMethod('alphabet_pattern', function (value) {
        // var patternName = /^[a-zA-Z]+(?:\s[a-zA-Z]+){0,3}$/;

        var patternName = /^[a-zA-Z]+(?:\s[a-zA-Z]+){0,3}\s?$/;
        return patternName.test(value);
    }, 'Please enter a valid First Name');

    // mobile number not allowing staring 1 
    jQuery.validator.addMethod('mobileNumber', function (value) {
        var patternName = /^\d{10}$/;
        return patternName.test(value) && value.charAt(0) !== "1"
    }, 'Please enter a valid 10-digit mobile number that doesnt start with 1.');


    // Normal phone number validation
    jQuery.validator.methods.phonenumber = function( value, element ) {
        return this.optional( element ) || /^(\+1)?(\D{1,2})?([1-9]\d{2})(\D{1,2})?([1-9]\d{2})(\D{1,2})?(\d{4})$/.test( value );
    }

    jQuery.validator.addMethod('validAddress', function (value) {
        // Remove unknown operators and validate
        var sanitizedValue = value.replace(/[^a-zA-Z0-9,\s\/-]+/g, '');
        
        // Validate the sanitized value
        var pattern = /^[a-zA-Z0-9,\s\/-]+$/;
        return pattern.test(sanitizedValue);
    }, 'Please enter a valid address with only alphabets, numbers, commas, hyphens, spaces, and slashes');


// Postal Code validation for webinar form
    jQuery.validator.addMethod('postal_code', function (value) {
        var patternPostal = /^[ABCEGHJKLMNPRSTVXYabceghjklmnprstvxy]{1}\d{1}[A-Za-z]{1} *\d{1}[A-Za-z]{1}\d{1}$/;
        return patternPostal.test(value); 
    }, 'Please enter a valid US or Canadian postal code.');

    // Custom method to check for whitespace only
    jQuery.validator.addMethod("noWhitespace", function(value, element) {
        return this.optional(element) || /\S/.test(value);
    }, "This field cannot contain only spaces.");

    // Custom method to check for special characters
    jQuery.validator.addMethod("noSpecialChars", function(value, element) {
        return this.optional(element) || /^[a-zA-Z0-9 ]*$/.test(value);
    }, "Special characters are not allowed.");

    // For Search Form BDM page 
    jQuery.validator.addMethod("atLeastOne", function(value, element) {
        console.log("postal code");
        var postalCode = $("#postal-code").val();
        var category = $("#category").val();
        return (postalCode !== "" || category !== "");
    }, "Please choose any one field.");

    // Add custom validation method for valid postal code for BDM search
    jQuery.validator.addMethod("postal_code_search", function(value, element) {
        if (value === "") return true; // Allow empty postal code
        var patternPostal = /^[ABCEGHJKLMNPRSTVXYabceghjklmnprstvxy]{1}\d{1}[A-Za-z]{1} *\d{1}[A-Za-z]{1}\d{1}$/;
        return patternPostal.test(value); 
    }, 'Please enter a valid US or Canadian postal code.');

    jQuery.validator.addMethod('patternName', function (value) {
        var patternName = /^[a-zA-Z0-9,\s\/-]+$/;
        return patternName.test(value);
    }, 'Please enter a valid First Name');


    jQuery.validator.addMethod("checkOtherField", function (value, element) {
        return jQuery("#first_name_2").val() !== "" && value !== "";
    }, "This field is required.");


    jQuery.validator.addMethod('phoneNumberValidation', function (value) {
        var patternName = /^\d{10}$/;
        return patternName.test(value) && value.charAt(0) !== "1"
     }, 'Please enter a valid 10-digit mobile number that doesnt start with 1.');
 
     jQuery.validator.addMethod('phoneNumberValidationformat', function (value) {
        var patternName = /^(?!(000-000-0000)$)(?!(0){1})(?!(1){1})\d{3}-\d{3}-\d{4}$/;
        return patternName.test(value) && value.charAt(0) !== "1"
     }, 'Please enter a valid 10-digit mobile number that doesnt start with 1.');
 
       jQuery.validator.methods.dob = function (value, element) {
          return this.optional(element) || /^[0-3][0-9]\/[0-2][0-9]\/\d{4}$/.test(value);
       }
       jQuery.validator.methods.postalcode = function (value, element) {
          return this.optional(element) || /^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z][ -]?\d[ABCEGHJ-NPRSTV-Z]\d$/i.test(value);
       }
       jQuery.validator.methods.currency = function (value, element) {
          return this.optional(element) || /^((\d+)|(\d{1,3})(\,\d{3})*)(\.\d{2,})?$/.test(value);
       }

});

// home page contact form validation 
document.addEventListener('DOMContentLoaded', function() {

    if(document.getElementById('phone') != null){
        var phoneNumberInput = document.getElementById('phone');
        // Function to handle input event
        phoneNumberInput.addEventListener('input', function(event) {
            // Get the input value
            var inputValue = event.target.value;

            // Remove any non-numeric characters
            var numericValue = inputValue.replace(/\D/g, '');

            // Update the input value with only numeric characters
            phoneNumberInput.value = numericValue;
        });
    }

});





// jQuery.validator.methods.phonenumber = function( value, element ) {
//     return this.optional( element ) || /^(\+1)?(\D{1,2})?([1-9]\d{2})(\D{1,2})?([1-9]\d{2})(\D{1,2})?(\d{4})$/.test( value );
// }