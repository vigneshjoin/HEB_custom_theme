jQuery(document).ready(function () {


    jQuery("#business_postal_code").on("keyup", function (event) {
        
        console.info($(this).val());

        if($(this).val() == ""){
            $("#place-city").val('');
            $("#city-dropdown").empty();
            $("#city-dropdown").hide();
            $("#place-city").show();

        }
        
        $(this).val($(this).val().toUpperCase());
    
        var pos = jQuery("#business_postal_code").val().toUpperCase();
    
        if( pos.length > 7){
            jQuery(this).val(pos.substring(0, 7));
        }
    
        if (!isNullOrEmpty(pos) && pos.length >= 3) {
                addSpace(this);
            if(pos.length >= 6 ){
                $("#place-city").val('');
                findCity(pos);
            } 
        }else{
           
            jQuery("#prov").val('');
        }
    });

    
    jQuery(window).keydown(function (event) {
        if (event.keyCode == 13) {
            event.preventDefault();
            return false;
        }
    });
});

function addSpace(element) {
    let val = jQuery(element).val().split(' ').join('');
    let finalVal = val.match(/.{1,3}/g).join(' ');
    jQuery(element).val(finalVal);
}


function isNullOrEmpty(value) {
	if (value == null || value == undefined || value == "") {
		return true;
	} else {
		return false;
	}
}
jQuery.validator.addMethod("cdnPostal", function (postal, element) {
    return this.optional(element) ||
        postal.match(/[a-zA-Z][0-9][a-zA-Z](-| |)[0-9][a-zA-Z][0-9]/);
}, "Please specify a valid postal code."); // validate form on keyup and submit

jQuery.validator.addMethod("alphabetsnspace", function (value, element) {
    return this.optional(element) || /^[a-zA-Z ]*$/.test(value);
});

jQuery.validator.methods.phonenumber = function (value, element) {
    return this.optional(element) || /^(\+1)?(\D{1,2})?([1-9]\d{2})(\D{1,2})?([1-9]\d{2})(\D{1,2})?(\d{4})$/.test(value);
}
jQuery.validator.addMethod('mobileNumber', function (value) {
    var patternName = /^\d{10}$/;
    return patternName.test(value) && value.charAt(0) !== "1"
}, 'Please enter a phone number');
jQuery().ready(function () {

    // validate signup form on keyup and submit
    jQuery("#pardot_form").validate({
        rules: {
            // name: "alpha",
            // last_name: "required",
            event_code: {
                required: true,
            },
            name: {
                alphabetsnspace: true,
                minlength: 2,
                maxlength: 50,
                required: true,
            },
            last_name: {
                alphabetsnspace: true,
                minlength: 2,
                maxlength: 50,
                required: true,
            },
            company: {
                alphabetsnspace: true,
                minlength: 2,
                maxlength: 50,
            },
            email: {
                required: true,
                email: true
            },
            phone: {
                phoneNumberValidation: true,
                required: true,
                // mobileNumber: true
                //number: true
            },
            phone_ext: {
                maxlength: 3,
                minlength: 1,
                number: true
            },
            postal_code: {
                minlength: 6,
                maxlength: 7,
                cdnPostal: true,
                required: true
            },
            zip: {
                required: true,
                postalcode: true
            },
         PostalCode: {
            required: true,
            postalcode: true
         },
         city:{
            required: true,
         },
         city1:{
            required: true,
         }
        },
        messages: {
            /*name: {
                alpha: "Special Characters not allowed"
            },*/
            city1: "Enter City/Town/Village",
            event_code: "Please enter a valid event code",
            first_name: {
                alphabetsnspace: "Only alphabets and spaces please",
                required: "Please enter a first name",
            },
            last_name: {
                alphabetsnspace: "Only alphabets and spaces please",
                required: "Please enter a last name",
            },
            company: {
                alphabetsnspace: "Only alphabets and spaces please",
            },
            email: "Please enter a valid email address",
            phone: {
                minlength: "Please enter valid phone number",
                maxlength: "Please enter valid phone number",
                number: "Characters are not allowed",
                required: "Please enter a phone number",
                phoneNumberValidation: "Please enter valid phone number",
            },
            phone_ext: {
                minlength: "Please enter valid Extenstion number",
                maxlength: "Please enter valid Extenstion number",
                number: "Characters are not allowed"
            },
            postal_code: {
                cdnPostal: "Format: A1A1A1",
            },
            "zip": {
                // required: "Please enter a postal code",
                postalcode: "Please enter a postal code",
             },
             "PostalCode": {
                // required: "Please enter a postal code",
                postalcode: "Please enter a valid Zip",
             },
             city:  "Enter City/Town/Village"
        },
        
        submitHandler: function () {
           handle_submit_event_form();
            jQuery("#pardot_form").hide();
            jQuery(".title").hide();
            jQuery("#event-frm-tq-msg").show();
            jQuery("#fill-information").hide();

            jQuery('html, body').animate({
                scrollTop: jQuery($(".container-form")).offset().top-70
            }, 500, 'swing');

                // if(document.getElementById('pardot_form').getElementsByTagName('input')["email"].value.toLowerCase()!="alerttest@iquanti.com"){
                //     var leadForm = document.getElementById('pardot_form');

                //     document.querySelectorAll("#leadFormWrapper").length && document.querySelector(
                //         "#leadFormWrapper").remove();
                //     var leadFormWrapper = document.createElement('iframe');

                //     leadFormWrapper.id = 'leadFormWrapper';
                //     leadFormWrapper.style.display = 'none';
                //     leadForm.appendChild(leadFormWrapper);

                //     var wrapperContent = leadFormWrapper.contentDocument || leadFormWrapper
                //         .contentWindow.document;

                //     wrapperContent.body.appendChild(leadForm.cloneNode(true));
                //     wrapperContent.body.querySelector('#pardot_form').submit();
                // }
            
        }
    });
    jQuery('.phone').on('input', function() {
        var sanitizedValue = this.value.replace(/[^0-9]/g, '');
        if (this.value !== sanitizedValue) {
            this.value = sanitizedValue;
        }
    });
});
jQuery("#postal_code").on("keypress", function () {
    jQuery(this).val(function (_, val) {
        return val.toUpperCase();
    });
});

function handle_submit_event_form() {
    jQuery("#submit-btn-event").attr('disabled', 'disabled');
    var adminAjaxUrl = $("#admin_ajax_url").val();
    var form_data = jQuery("#pardot_form").serialize();
    var cityVal = jQuery("#pardot_form #city-dropdown").is(":visible") 
    ? jQuery("#pardot_form #city-dropdown").val() 
    : jQuery("#pardot_form #place-city").val();

    form_data += '&city_value=' + encodeURIComponent(cityVal);

    jQuery("#submit-btn-event").html('');
    jQuery("#submit-btn-event").html('Submitting ...');
    jQuery("#submit-btn-event").prop("disabled", true);
    // console.log(form_data);
    var successMessageUrl = myScriptParams.successMessageUrl;
    // console.log(successMessageUrl);
    jQuery.ajax({
        url: adminAjaxUrl,
        method: "POST",
        data: form_data,
        success: function (e) {
            // alert("success");
            console.log(e);
            //alert(e);
            jQuery('html, body').animate({
                scrollTop: jQuery(".contact-form").offset().top
            }, +20);
            // location.reload();
            setTimeout(function () {
                jQuery(".pardot_success_msg").remove();
                jQuery("#pardot_form").show();
                jQuery("#pardot_form")[0].reset();
                // location.reload();
            }, 5000);
        //    jQuery('html, body').scrollTop($('.container-form').offset().top+10);
        //     jQuery(".pardot_success_msg").load(successMessageUrl, function () {
        //         jQuery('.success-msg-subscribe-form').show();
        //         jQuery('#pardot_form').hide();
        //         jQuery("#submit-btn-event").removeAttr('disabled');
        //         $('#pardot_form')[0].reset();
        //        jQuery("#submit-btn-event").html('Submit');
        //     });
        }
    });
}
function findCity(postalCode,asy=true) {
   
    $("#place-city").val("");
    $("#post-code-error").hide();
    $("#city-dropdown").empty();
    
    var finder = postalCode[0] + postalCode[1] + postalCode[2];
    var term = "";
    term = "Select a city"
    var selectConstruct = '<option selected disabled value="">' + term + "</option>";

    if (postalFormatChecker(finder)) {
        //var cityVales=
        jQuery.ajax({                    
            url: site_url +"/wp-content/themes/chipadvisorreffered/template-parts/fi-calculator/getData.php",
            type: "POST",
            async: asy,
            dataType: "json",
            data: {
                term: finder,
                type: "getOtherValues"
            },
            success: function success(d) {
                jQuery("#prov").val(d.province);
                jQuery("#fprov").val(d.province);

                if (d.CityArray.length > 1) {
                    for (var i = 0; i < d.CityArray.length; i++) {
                        selectConstruct += "<option value=\"" + (d.CityArray[i]) + "\">" + (d.CityArray[i]) + "</option>";
                    }
                    jQuery("#city-dropdown").empty().append(selectConstruct);
                    jQuery("#city-dropdown").show();
                    jQuery("#place-city").hide();
                    $("#place-city").val("");
                } 
                else if(d.CityArray.length == 0){
                    jQuery("#city-dropdown").hide();
                    jQuery("#place-city").show();
                    jQuery('#post-code-error').empty().html('Thank you. Your postal code is outside the region that HomeEquity Bank typically funds. Please contact your BDM.');
                    $("#place-city").val("");
                    $("#city-dropdown").empty();

                }
                else {         
                    jQuery("#city-dropdown").hide(); 
                    jQuery("#place-city").show();
                    jQuery("#place-city").val(d.CityArray[0]);
                    jQuery("#fplace-city").val(d.CityArray[0]);
                    jQuery("#city-dropdown").empty();
                    
                }
            }
        })
    } 
}

function postalFormatChecker(postalcode) {
    var cont = true;
    jQuery.each(postalcode.split(""), function (k, v) {
        if (k % 2 == 0) {
            if (/^[a-zA-Z]+$/.test(v) == false) {
                cont = false;
            }
        } else {
            if (jQuery.isNumeric(v) == false) {
                cont = false;
            }
        }
    });
    return cont;
}