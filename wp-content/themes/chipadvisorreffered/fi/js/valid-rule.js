$.validator.addMethod("propertyQuoteMinValue", function(input, element, params) {
    var value = convertCurrencyToNumber(  input   );
    if( value < 250000 ){
        return false; 
    }
    return true; // Validation passed
}, "$250,000 minimum home value required!");

$.validator.addMethod("emaMinMaxValid", function(input, element, params) {
    // Remove non-numeric characters except decimal point
    var numericValue = parseFloat(input.replace(/[^\d.-]/g, ''));                

    var ema = convertCurrencyToNumber(  $("#ema").val()   );
    var ehv = convertCurrencyToNumber(  $("#ehv").val()   );
    var percent = Math.round(   ehv * 0.55  );                
    // var result = ehv <= percent;

    // Define min and max values
    var minValue    = 0;
    var maxValue    = percent;
    var InitialAdv  = convertCurrencyToNumber($("#iadv").val()) ;      //20000
    var planedAdv   = convertCurrencyToNumber($("#paapm").val()) ;    //1000

    var ResultAdv = InitialAdv + planedAdv;
    //paapm

    if( $("#selected-prod").val() == 2 ){
        
        minValue = ResultAdv;

        if (   numericValue < minValue || numericValue > maxValue   ) {
            return false; // Validation failed
        }

    }else{
        minValue = 0 ;

        if (   numericValue < minValue || numericValue > maxValue   ) {
            return false; // Validation failed
        }
       
    }
    return true; // Validation passed
}, "The entered value is outside of the approved range. We lend up to a maximum of 55% of the home’s value");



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

$.validator.addMethod("customPostalCodeValidation", function(value, element) {
    if (this.optional(element)) {
        return true;
    }
    var isValid = /^[ABCEGHJKLMNPRSTVXY]\d[ABCEGHJKLMNPRSTVWXYZ]( )?\d[ABCEGHJKLMNPRSTVWXYZ]\d$/i.test(value);
    if (isValid) {
        // if(isNullOrEmpty($("#place-city").val())  && isNullOrEmpty($("#city-dropdown").val())){
        //     var dropdown = $("#city-dropdown");
        //     var value = dropdown.val();
        //     var exists = dropdown.find('option[value="' + value + '"]').length > 0;

        //     if(isNullOrEmpty($("#place-city").val())  && isNullOrEmpty($("#city-dropdown").val())){
        //         $("#city-dropdown").addClass('error');
        //     }
        //     if(exists )
        //         return true;

            // return false;
        // }
    }
    return isValid;
}, "Enter a valid Postal Code");

$.validator.addMethod("ehvMinMaxValid", function(input, element, params) {
    // var InitialAdv  = convertCurrencyToNumber($("#iadv").val()) ;     //20000
    var pv   = convertCurrencyToNumber(  $("#property-value-for-quote-hidden").val()   ) ;    //1000
    var input   = convertCurrencyToNumber(  $("#ehv").val()   ) ;    //1000
    
    if( pv > input){ 
        return false;
    }
    return true; // Validation passed

}, function() {
    // Dynamically generate the error message
    var minValue = formatNumberAsCurrency($("#property-value-for-quote-hidden").val());
    return minValue + " Minimum Home Value required!";
});

$.validator.addMethod("iadvMinMaxValid", function(input, element, params) {
    // Initial advance must be a minimum of $20,000
    
    var val = convertCurrencyToNumber(  input   ) ;
    if( 20000 > val){ 
        return false;
    }
    return true; // Validation passed

},"Initial advance must be a minimum of $20,000");

$.validator.addMethod("paapmMinMaxValid", function(input, element, params) {
    var val = convertCurrencyToNumber(  input   ) ;
    if( 1000 > val){ 
        return false;
    }
    return true;

}, "Planned advances are subject to the current variable interest rate, the initial advance amount is subject to the interest rate selected.");