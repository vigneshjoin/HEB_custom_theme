jQuery(window).on('load', function () {
    knownUser();
    jQuery(".modal").modal({
        backdrop: 'static',
        keyboard: false,
    });

    jQuery("#webinar-modal .btn-close").click(function () {
        var form = jQuery("#webinarForm");
        form.trigger("reset");    
        jQuery("#webinar-modal #city1").show();
        jQuery("#webinar-modal #city2").hide();
        jQuery("#webinar-modal #city1").val("");
        jQuery("#webinar-modal #city2").empty();                // Reset form fields
        form.validate().resetForm();              // Clear validation error messages
        form.find('.error').removeClass('error'); // Remove red border classes if applied
    });
    // webinar-modal-btn
jQuery(".webinar-modal-btn").click(function () {
    //data-id
    var vYT_ID = jQuery(this).attr("btn-id");

    jQuery('#btn-yt-id').val(vYT_ID);
    jQuery('#btn-yt-id').attr('data-bs-target', jQuery(this).attr('target') );
    jQuery('#btn-yt-id').attr('watch-tube', jQuery(this).attr('watch-tube') );
    jQuery('#btn-yt-id').attr('webinar_name', jQuery(this).attr('webinar_name') );
    jQuery('#btn-yt-id').attr('post-id', jQuery(this).attr('post-id') );
});
 jQuery(".watch_recording").click(function () {
        var current_url = jQuery(this).attr("watch-tube");
        var modalId = jQuery(this).data("bs-target");
        jQuery('.video-modal-set').modal('show');
        jQuery('.video-modal-set').attr('id', modalId);
        jQuery('.video-modal-set').find("iframe").attr("src", current_url); 
    });
    jQuery(".closebtn").click(function () {
        var current_url = jQuery(this).parent().find("iframe").attr("src");
        jQuery(this).parent().find("iframe").attr("src", "");
        jQuery(".modal").modal('hide');
    });


// #webinarForm
jQuery("#webinarForm").validate({
    rules: {
        first_name: {
            required: true,
            alphabet_pattern: true,
            minlength: 2,
            maxlength: 20
        },
        last_name: {
            required: true,
            alphabet_pattern: true,
            minlength: 2,
            maxlength: 20
        },
        email: {
            required: true,
            email: true
        },
        phone_number: {
            required: true,
            mobileNumber:true
        },
        zip:{
            required: true,
            customPostalCodeValidation: true
        },
        industry:{
            required: true
        },
        postalcode:{
            required: true,
            customPostalCodeValidation: true
        },
        city1: {
            required: function(element) {
                $("#city1-error").remove();$("#city2-error").remove();
                return $("#city1").is(":visible") && $("#city1").val() === "";
            }
            },
        city2: {
            required: function(element) {
                $("#city1-error").remove();$("#city2-error").remove();
                return ($("#city2").is(":visible") && ($("#city2").val() === "" || $("#city2").val() === null));
            }
        }
    },
    messages: {
        first_name: "Please enter a valid first name",
        last_name: "Please enter a valid last name",
        email: "Please enter a valid email",
        phone_number: "Please enter a valid phone number",
        zip: {
            required: "Please enter a postal code",
            customPostalCodeValidation: "Enter a valid postal code"
        },
        postalcode:{
            required: "Please enter a postal code",
            customPostalCodeValidation: "Enter a valid postal code"
        },
        city1: "This field is required",
        city2: "This field is required",
    },
    submitHandler: function (form) {
        jQuery("#spin-loader").show();
        var adminAjaxUrl = jQuery("#admin_ajax_url").val();
        var formData = new FormData(jQuery('#webinarForm')[0]);
        formData.append('action', 'webinarFormAjaxAction'); 
        formData.append('webinarURL', jQuery('#btn-yt-id').attr('watch-tube' ));
        formData.append('webinar_name', jQuery('#btn-yt-id').attr('webinar_name' ) );

        var cityVal = jQuery("#webinarForm #city1").is(":visible") ? jQuery("#webinarForm #city1").val() : jQuery("#webinarForm #city2").val();
        formData.append('city', cityVal);
        
        jQuery('#webinar_name').val(    jQuery('#btn-yt-id').attr('webinar_name' )   );
        jQuery.ajax({
            url: adminAjaxUrl,
            data: formData,
            type: 'POST',
            processData: false,
            contentType: false,
            success: function (response) {                  

                // if(document.getElementById('webinarForm').getElementsByTagName('input')["email"].value.toLowerCase()!="alerttest@iquanti.com"){
                //     dropDownValues = {};
                //     var leadForm = document.getElementById('webinarForm');
                //      formDropdowns = leadForm.getElementsByTagName('select');
                //     for(i = 0; i < formDropdowns.length; i++){
                //         let dropdown = formDropdowns[i],
                //             name = dropdown.name,
                //             value = dropdown.value;
                //             dropDownValues[name] = value;
                //     }
                   
                //     document.querySelectorAll("#leadFormWrapper").length && document.querySelector(
                //         "#leadFormWrapper").remove();
                //     var leadFormWrapper = document.createElement('iframe');
       
                //     leadFormWrapper.id = 'leadFormWrapper';
                //     leadFormWrapper.style.display = 'none';
                //     leadForm.appendChild(leadFormWrapper);            
                //     var wrapperContent = leadFormWrapper.contentDocument || leadFormWrapper
                //         .contentWindow.document;            
                //      wrapperContent.body.appendChild(leadForm.cloneNode(true));
                //     formDropdowns = wrapperContent.getElementsByTagName('select');
                //     for(i = 0; i < formDropdowns.length; i++){
                //         let dropdown = formDropdowns[i],
                //             name = dropdown.name;
                //             value = dropdown.value,
        
                //         dropdown.value = dropDownValues[name];
                //     }
                //         var cityValue = jQuery("#city1").is(":visible") ? jQuery("#city1").val() : jQuery("#city2").val();
                //         var addressField = wrapperContent.createElement('input');
                //         addressField.type = 'hidden';
                //         addressField.name = 'city';
                //         addressField.value = cityValue;
                //         wrapperContent.body.querySelector('#webinarForm').appendChild(addressField);
                        
                //         wrapperContent.body.querySelector('#webinarForm').submit();
                // }
               if(response.success == true){
                    jQuery("#webinarForm").trigger("reset");
                    jQuery("#city1").show();
                    jQuery("#city2").hide();
                    jQuery("#city1").val("");
                    jQuery("#city2").empty();
                    jQuery(".btn-close").click();
                    var btnView = jQuery('#btn-yt-id').val();
                    // jQuery("#"+btnView).click();
                    jQuery('#btn-yt-id').val();
                    jQuery('#btn-yt-id').attr('data-bs-target' );
                    jQuery('#btn-yt-id').attr('watch-tube' );

                    var current_url = jQuery('#btn-yt-id').attr('watch-tube' );
                    var modalId = jQuery('#btn-yt-id').attr('data-bs-target' );
                    jQuery('.video-modal-set').attr('btn-id', modalId);
                    jQuery('.video-modal-set').find("iframe").attr("src", current_url); 
                    jQuery('.video-modal-set').modal('show');
                    alreadyRegisterWebinar();
                }else{
                    // alert("Something went wrong. Please try again later.");
                    console.log(response);    
                }

                setTimeout(function(){ jQuery("#spin-loader").hide(); }, 3000);
                
            },
            error: function (response) {
                console.log(response);
                alert("Something went wrong. Please try again later.",response);

            }
        });

    }
});

jQuery("#webinarForm #postal-code").on("keyup", function (e) {
        
        var value = jQuery(this).val();
        jQuery("#webinarForm #city1").val("");
        jQuery("#webinarForm #city2").hide();
        jQuery("#webinarForm #city1").show();

    if (value != null && value != undefined && value != "") {
        // converting uppercase
        jQuery(this).val(jQuery(this).val().toUpperCase());

        // Adding spaceing 
        let val = jQuery(this).val().split(' ').join('');
        let finalVal = val.match(/.{1,3}/g).join(' ');
        jQuery(this).val(finalVal);

        if (jQuery(this).val().length > 7) {
            jQuery(this).val(jQuery(this).val().slice(0, 7));
        }
    }else{
        jQuery("#webinarForm #city1").val("");
        jQuery("#webinarForm #city2").hide();
        jQuery("#webinarForm #city1").show();
        jQuery("#webinarForm #city1").removeAttr("disabled");

    }
});

function alreadyRegisterWebinar(){
    // Get the existing array from localStorage (or initialize empty array)
    var storedData = localStorage.getItem("webinarID");
    var webinarArray = [];
    try {
        webinarArray = storedData ? JSON.parse(storedData) : [];
        if (!Array.isArray(webinarArray)) {
            webinarArray = [];
        }
    } catch (e) {
        // In case JSON.parse fails (corrupted data), fallback to empty array
        webinarArray = [];
    }
    // Get the webinar_post_id attribute value
    var webinarID = jQuery('#btn-yt-id').attr('post-id');
    // Check if webinarID is not empty and not already in the array
    if (webinarID && webinarID !== "" && !webinarArray.includes(webinarID)) {
        webinarArray.push(webinarID);
        localStorage.setItem("webinarID", JSON.stringify(webinarArray));
    }
    knownUser();
}

function knownUser(){
    var storedData = localStorage.getItem("webinarID");
    try {
        var webinarArray = storedData ? JSON.parse(storedData) : [];
        if (Array.isArray(webinarArray)) {
            webinarArray.forEach(function(webinarID) {
                jQuery(".vd-"   + webinarID).show();
                jQuery(".frm-" + webinarID).hide();
            });
        }
    } catch (e) {
        console.error("Invalid localStorage data", e);
    }
}
});