
jQuery(document).ready(function () {
   initializeDatepickerAndValidator();
});
function initializeDatepickerAndValidator() {
   /********************* DateOfBirth_2 **************/
   jQuery("#DateOfBirth_2").datepicker({
      dateFormat: "mm/dd/yy",
      defaultDate: new Date(1930, 1, 1),
      changeMonth: true,
      changeYear: true,
      yearRange: "c-30:c+100",
      onSelect: function (dateText, inst) {
         var dateset = jQuery('#DateOfBirth_2').val();
         jQuery("#referform").validate().element("#DateOfBirth_2");
                  if (dateset != ''){
            jQuery("#error-datepic").hide();
         }
      }
   });
   /********************* DateOfBirth **************/
   jQuery("#DateOfBirth").datepicker({
      dateFormat: "mm/dd/yy",
      defaultDate: new Date(1930, 1, 1),
      changeMonth: true,
      changeYear: true,
      yearRange: "c-30:c+100",
      onSelect: function (dateText, inst) {
         var dateset = jQuery('#DateOfBirth').val();
         jQuery("#referform").validate().element("#DateOfBirth");
         if (dateset != ''){
            jQuery("#error-datepic").hide();
         }
      }
   });

     jQuery('.phone').on('input', function() {
         var sanitizedValue = this.value.replace(/[^0-9]/g, '');
         if (this.value !== sanitizedValue) {
             this.value = sanitizedValue;
         }
     });

   /********************* validator.messages **************/
   jQuery.extend(jQuery.validator.messages, {
      required: "This field is required",
      currency: "Enter valid Amount"
   });




   /********************* Jquery validate function **************/
   jQuery("#referform").validate({
      rules: {
         first_name_2: {
            alphabet_pattern: true,
            noWhitespace: true,
            minlength: 2,
            maxlength: 20
         }, last_name_2: {
            alphabet_pattern: true,
            noWhitespace: true,
            minlength: 2,
            maxlength: 20
         },
         first_name: {
            required: true,
            alphabet_pattern: true,
            noWhitespace: true,
            minlength: 2,
            maxlength: 20
         },
         last_name: {
            required: true,
            alphabet_pattern: true,
            noWhitespace: true,
            minlength: 2,
            maxlength: 20
         },
         email: {
            email: true
         },
         email_2: {
            email: true
         },
         phone: {
            required: true,
            phoneNumberValidation: true,
         },
         phone_2: {
            required: true,
            phoneNumberValidation: true,
         },
         // 'DateOfBirth': {
         //    required: true
         // },
         'zip': {
            // required: true,
            postalcode: true
         },
         'PostalCode': {
            required: true,
            postalcode: true
         },
         'ReferralChannel': {
            required: true,
         },
         // 'street': {
         //    validAddress: true
         //    // patternName: true
         // },
         // 'city': {
            // validAddress:true
         //    patternName: true
         // },
         "00N700000043aCy": {
            email: true
         },
         "00N700000043eQB": {
            required: true,
            mobileNumber: true
         },
         "00N700000043eQ6": {
            postalcode: true
         },
         '00N700000043d2r': {
            // required: true,
            currency: true
         },
         '00N700000043d3G': {
            currency: true
         },
         "00N700000043ePm": {
            required: true,
            patternName: true,
            noWhitespace: true,
            minlength: 2,
            maxlength: 20
         },
         "00N700000043ePr": {
            required: true,
            alphabet_pattern: true,
            noWhitespace: true,
            minlength: 2,
            maxlength: 20
         },
         "00N700000043ePw": {
            patternName: true,
            alphabet_pattern: true,
            noWhitespace: true,
            minlength: 2,
         },
         "00N700000043eQ1": {
            patternName: true,
            alphabet_pattern: true,
         },
         "00N700000043aCt": {
            required: true,
            alphabet_pattern: true,
            noWhitespace: true,
            minlength: 2,
            maxlength: 20
         }
      },
      messages: {
         email: {
            email: "Enter a valid email address",
         },
         email_2: {
            email: "Enter a valid email address",
         },
         "00N700000043aCy": {
            email: "Enter a valid email address",
         },
         "00N700000043ePr": {
            alphabet_pattern: "Please enter a valid Job Title",
         },
         "first_name_2": {
            alphabet_pattern: "Please enter a valid First Name",
         },
         "first_name": {
            alphabet_pattern: "Please enter a valid First Name",
         },
         "last_name": {
            alphabet_pattern: "Please enter a valid Last Name",
         },
         "last_name_2": {
            alphabet_pattern: "Please enter a valid Last Name",
         },
         "phone": {
            required: "Please enter a valid phone number",
            mobileNumber: "Please enter a valid phone number ",
         },
         "phone_2": {
            required: "Please enter a valid phone number",
            mobileNumber: "Please enter a valid phone number ",
         },
         "city": {
            patternName: "Please enter a valid City",
         }, "street": {
            validAddress: "Please enter valid Street",
         },
         // "DateOfBirth": {
            // required:"Please enter a valid Date of Birth",
         // },
         "zip": {
            // required: "Please enter a postal code",
            postalcode: "Please enter a postal code",
         },
         "PostalCode": {
            // required: "Please enter a postal code",
            postalcode: "Please enter a postal code",
         },
         "ReferralChannel": {
            // required: "Please enter a Referral Channel",
         },
         "00N700000043eQB": {
            required: "Please enter a valid phone number",
            mobileNumber: "Please enter a valid phone number",
         },
         "00N700000043eQ6": {
            postalcode: "Please enter a postal code",
         },
         "00N700000043d3G": {
            // required:"Please enter a  Secured Debt",
            currency: "Please enter a valid  Secured Debt",
         },
         "00N700000043d2r": {
            // required:"Please enter a property value",
            currency: "Please enter a valid property value",
         },
         "00N700000043ePm": {
            // required:"Please enter a Last Name",
            patternName: "Please enter a valid Last Name",
         },
         "00N700000043ePw": {
            patternName: "Please enter a valid Organization Name",
            alphabet_pattern: "Please enter a valid Organization Name"
         },
         "00N700000043eQ1": {
            patternName: "Please enter a valid City",
            alphabet_pattern: "Please enter a valid City"
         },
         "00N700000043aCt": {
            // required:"Please enter First Name",
            patternName: "Please enter a valid First Name"
         }
      }
   });
}
function addSpace(element) {
   let val = jQuery(element).val().split(' ').join('');
   let finalVal = val.match(/.{1,3}/g).join(' ');
   jQuery(element).val(finalVal);       // Update the input box.
}
function checkIfJqueryIsLoaded() {
   if (window.jQuery) {
      initializeDatepickerAndValidator();
   } else {
      setTimeout(checkIfJqueryIsLoaded, 100);
      // checkIfJqueryIsLoaded;
      initializeDatepickerAndValidator
   }
}
checkIfJqueryIsLoaded();
function refersubmit() {
   if (jQuery("#first_name_2").val() !== "") {
      // jQuery("#DateOfBirth_2").prop('required', true);
      jQuery("#first_name_2").prop('required', true);
      jQuery("#phone_2").prop('required', true);
      jQuery("#last_name_2").prop('required', true);
   }
   var valid = false;
   var submitflag = false;
   if (jQuery("#referform").valid()) {
      valid = true;
   }

   if (valid == false) {
      if ( jQuery("#first_name").val() == "" || jQuery("#phone").val() == "" || jQuery("#last_name").val() == "" || jQuery("#email").val() == "") {

         jQuery('html, body').animate({
            scrollTop: jQuery('.error:visible:first').offset().top - 150
         }, 1000);
      }
      else if (
         // (jQuery("#DateOfBirth_2").is(":visible") && jQuery("#DateOfBirth_2").val() == "") ||
         (jQuery("#last_name_2").is(":visible") && jQuery("#last_name_2").val() == "") ||
         (jQuery("#phone_2").is(":visible") && jQuery("#phone_2").val() == "") ||
         (jQuery("#first_name_2").is(":visible") && jQuery("#first_name_2").val() == "")) {

         console.info('0000');
         jQuery('html, body').animate({
            scrollTop: jQuery('.error:visible:first').offset().top - 125
         }, 1000);
      }
      else if (jQuery("#00N700000043aCt").val() == "" || jQuery("#00N700000043ePm").val() == "" || jQuery("#00N700000043ePr").val() == "" || jQuery("#00N700000043ePw").val() == "" || jQuery("#ReferralChannel").val() == "" || jQuery("#PostalCode").val() == "" || jQuery("#00N700000043eQ1").val() == "" || jQuery("#00N700000043eQQ").val() == "" || jQuery("#ReferralPhone").val() == "") {

         jQuery('html, body').animate({
            scrollTop: jQuery('.error:visible:first').offset().top - 100
         }, 1000);
      }
   } else {
      var guid = 'xxxxxxxx-xxxx-xxxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
         var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
         return v.toString(16);
      });
      var isAlertsite = "false";
      var ret = jQuery("input[name = 'retURL']");
      ret.val(ret.val() + "?code=" + guid);
      var emailID = jQuery("input[name = 'email']").val();
      if (emailID == "alerttest@iquanti.com") {
         var isAlertsite = "true";
      }
      jQuery("#submit-btn-refer").attr('disabled', 'disabled');
      var adminAjaxUrl = $("#admin_ajax_url").val();
      var formdstatya = jQuery("#referform").serialize();
      jQuery("#submit-btn-refer").html('');
        jQuery("#submit-btn-refer").html('Submitting ...');
        jQuery("#submit-btn-refer").prop("disabled", true);
      var successMessageUrl = myScriptParams.successMessageUrl;
      jQuery.ajax({
         url: adminAjaxUrl,
         method: "POST",
         data: jQuery("#referform").serialize() + "&validation_string=" + guid + "&language=EN&IsSiteAlert=" + isAlertsite,
         success: function (e) {
            jQuery(".refer_success_msg").load(successMessageUrl, function() {
               jQuery('.success-msg-subscribe-form').show();
               // jQuery('#referform').hide();
               jQuery("#submit-btn-refer").removeAttr('disabled');
               jQuery("#referform").submit();
           });
         }
      });

   }
}

//Geo location auto complete
var placeSearch, autocomplete;
var componentForm = {
   street_number: 'short_name',
   route: 'long_name',
   locality: 'long_name',
   administrative_area_level_1: 'short_name',
   country: 'long_name',
   postal_code: 'short_name'
};
function initAutocomplete() {
   autocomplete = new google.maps.places.Autocomplete(
      document.getElementById('street'), {
      radius: 1000,
      types: ['address'],
      componentRestrictions: {
         country: "CA"
      }
   });
   autocomplete.setFields(['address_component']);
   autocomplete.addListener('place_changed', fillInAddress);
}

function fillInAddress() {
   var place = autocomplete.getPlace();
   for (var component in componentForm) {
      document.getElementById(component).value = '';
      document.getElementById(component).disabled = false;
   }
   for (var i = 0; i < place.address_components.length; i++) {
      var addressType = place.address_components[i].types[0];
      if (componentForm[addressType]) {
         var val = place.address_components[i][componentForm[addressType]];
         document.getElementById(addressType).value = val;
      }
   }
   document.getElementById("post_code").value = document.getElementById("postal_code").value;
   if (document.getElementById("post_code").value == "") {
      document.getElementById("post_codeempty").value = "empty";
   }
   document.getElementById("province").value = document.getElementById("administrative_area_level_1").value;
   document.getElementById("city").value = document.getElementById("locality").value;
   jQuery("#post_code").removeClass('empty');
   jQuery("#province").removeClass('empty');
   jQuery("#city").removeClass('empty');
}
function geolocate() {
   if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(function (position) {
         var geolocation = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
         };
         var circle = new google.maps.Circle({
            center: geolocation,
            radius: position.coords.accuracy
         });
         autocomplete.setBounds(circle.getBounds());
      });
   }
}

function getParameter(theParameter, url) {
   if (typeof (url) === 'undefined') { params = window.location.search.substr(1).split('&'); }
   else { params = url; }
   for (var i = 0; i < params.length; i++) {
      var p = params[i].split('=');
      if (p[0] == theParameter) {
         return decodeURIComponent(p[1]);
      }
   }
   return false;
}
jQuery(document).ready(function () {
   jQuery("#panel").hide();
   if (jQuery("#panel").is(":visible")) {
      jQuery("#close").removeClass("open");
   }
   jQuery("#flip").click(function () {
      jQuery("#close").addClass("open");
      if (jQuery("#panel").is(":visible")) {
         jQuery("#close").removeClass("open");
      }
      jQuery("#panel").slideToggle("slow");
   });
   var c = getParameter("readonly")
   console.log(c);
   if (c == "true") { document.getElementsByClassName("g-recaptcha")[0].dataset.sitekey = "<?php echo $resitekey; ?>"; }
});

jQuery('#PropertyValue, #SecuredDebt').keyup(function (event) {
   // skip for arrow keys
   if (event.which >= 37 && event.which <= 40) {
      event.preventDefault();
   }
   jQuery(this).val(function (index, value) {
      // value = value.replace(/\D/g, "")    //remove the alphabets
      value = value.replace(/[a-zA-Z]/g, "") //remove the alphabets
      value = value.replace(/,/g, ''); // remove commas from existing input
      return numberWithCommas(value); // add commas back in
   });
});

function numberWithCommas(x) {
   var parts = x.toString().split(".");
   parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
   return parts.join(".");
}

$(document).ready(function() {
    $(".toggle-radio").change(function() {
        if ($(this).val() == "yes") {
            $("#panel").slideDown();
        } else {
            $("#panel").slideUp();
        }
    });
});
/* Refer a client popup close*/
jQuery(document).on('click', '.success-msg-subscribe-refer .close', function() { 
   window.location.reload();

});