jQuery(function($) {
    $(document).ready(function(){
        // subscribeFormValidation();
        // Call handleScreenSizeChange function initially
        handleScreenSizeChange();
        jQuery(window).resize(handleScreenSizeChange);


        // custom-bg-image
        // plan section
        if ($(".banner-image").hasClass('custom-bg-image')) {
            var plan_bg = $('.custom-bg-image input').val()
            $('.custom-bg-image').css('background-image', 'url("'+plan_bg+'")');
        }
        // plan section

        $('.menu-item-has-children > a').click(function(e) {
            e.preventDefault(); // Prevent the default action of the link
            
            //var $submenu = $(this).siblings('.sub-menu');
            
            // Close all open submenus
            //$('.sub-menu').not($submenu).slideUp();
            $('.menu-item-has-children').not($(this).parent()).removeClass('active');
        
            // Toggle the submenu of the clicked menu item
            //$submenu.slideToggle();
            $(this).parent('.menu-item-has-children').toggleClass('active');
        });



        console.log('Version '+$.fn.jquery);
        //Header section responsive toggle
        $.noConflict();
        $("#toggle-btn").click(function(){
            if ($(".mobile-sub-menu").hasClass('active')) {

                $(".mobile-sub-menu").removeClass('active');
                $(".mobile-sub-menu").addClass('inactive');
                $("#site-navigation").hide();
            }else{
                $(".mobile-sub-menu").addClass('active');
                $(".mobile-sub-menu").removeClass('inactive');
                $("#site-navigation").show();
            }
            
        });
        //Header section responsive toggle
        $(document).on('click', function(event) {
            // Check if the clicked element is not a child of .mobile-sub-menu
            if (!$(event.target).closest('.menu-toggle,.mobile-sub-menu').length) {
                $('.mobile-sub-menu').removeClass('active').addClass('inactive'); // Remove 'active' class and add 'inactive' class
                $('.menu-toggle').removeClass('active')
            }
        });

        $(".menu-toggle").click(function(){           
            jQuery(this).toggleClass('active')
        });

    // Contact form section

        $(document).on("keyup", "#contactForm #postal-code, #subscribe-form #postal-code", function (e) {
            var value = $(this).val();
            if (value != null && value != undefined && value != "") {
                // converting uppercase
                $(this).val($(this).val().toUpperCase());

                // Adding spaceing 
                let val = $(this).val().split(' ').join('');
                let finalVal = val.match(/.{1,3}/g).join(' ');
                $(this).val(finalVal);

                if ($(this).val().length > 7) {
                    $(this).val($(this).val().slice(0, 7));
                }
            }else{
                // Clear #city1 in the relevant form (contactForm or subscribe-form)
                if ($(this).closest('form').attr('id') === 'contactForm') {
                    $("#contactForm #city1").val('');
                } else if ($(this).closest('form').attr('id') === 'subscribe-form') {
                    $("#subscribe-form #city1").val('');
                }
            }
        });


        jQuery.validator.addMethod("customPostalCodeValidation", function(value, element) {
            if (this.optional(element)) {
                return true;
            }
            var isValid = /^[ABCEGHJKLMNPRSTVXY]\d[ABCEGHJKLMNPRSTVWXYZ]( )?\d[ABCEGHJKLMNPRSTVWXYZ]\d$/i.test(value);
            jQuery("#place-city").removeAttr("disabled");
            if(!isValid){
                jQuery("#place-city").prop("disabled", true);
            }
            return isValid;
        }, "Enter a valid Postal Code");

        jQuery("#contactForm").validate({
            rules: {
                name: {
                    required: true,
                    alphabet_pattern: true,
                    minlength: 2,
                    maxlength: 20
                },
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
                phone: {
                    required: true,
                    mobileNumber:true
                    // phoneNumberValidationStartOne: true

                },
                preferred: {
                    required: true
                },
                industry:{
                    required: true
                },
                zip:{
                    required: true,
                    customPostalCodeValidation: true
                },
                profession:{
                    required: true
                },
                postalcode:{
                    required: true,
                    customPostalCodeValidation: true
                },
                city1: {
                    required: function(element) {
                        jQuery("#contactForm #city2-error").remove();
                        return $("#contactForm #city1").is(":visible") && $("#contactForm #city1").val() === "";
                    }
                },
                city2: {
                    required: function(element) {
                        jQuery("#contactForm #city1-error").remove();
                        return ($("#contactForm #city2").is(":visible") && ($("#contactForm #city2").val() === "" || $("#contactForm #city2").val() === null));
                    }
                }
            },
            messages: {
                first_name: "Please enter a valid first name",
                last_name: "Please enter a valid last name",
                name: "Please enter a valid name",
                email: "Please enter a valid email",
                phone: "Please enter a valid phone number",
                preferred: "Please select the preferred time",
                industry: "This field is required",
                zip: {
                    required: "Please enter a postal code",
                    customPostalCodeValidation: "Enter a valid postal code"
                },
                profession: "This field is required",
                postalcode: {
                    required: "Please enter a postal code",
                    customPostalCodeValidation: "Enter a valid postal code"
                },
                city1: "Enter City/Town/Village",
                city2: "Enter City/Town/Village",
            },
            submitHandler: function (form) {
                contactForm();
            }
        });
        phonevalidation()
    // Contact form section



        


        // offers tab 
            jQuery('.chip-offers-btn').click(function(){
                
                if (jQuery(this).parent().parent().hasClass('accordion-open')) {
                    jQuery(this).parent().parent().removeClass('accordion-open');
                }

                jQuery('.chip-offers-btn').each(function() {
                    
                    if (jQuery(this).parent().parent().hasClass('accordion-open')) {
                        jQuery(this).addClass('collapsed');
                        jQuery(this).parent().parent().removeClass('accordion-open').addClass('accordion-close');
                        jQuery(this).parent().parent().find('.accordion-collapse').removeClass('show');
                    }
                });

                
                jQuery('html, body').animate({
                    scrollTop: jQuery(this).offset().top-70
                }, 500, 'swing');

                // setTimeout(function(){ 
                    if (jQuery(this).parent().parent().hasClass('accordion-close')) {
                        jQuery(this).parent().parent().removeClass('accordion-close');
                        jQuery(this).parent().parent().addClass('accordion-open');
                    }else{
                        jQuery(this).parent().parent().removeClass('accordion-open');
                        jQuery(this).parent().parent().toggleClass('accordion-close');
                    }
                // }, 3000);

            });

            jQuery('.chip-product-btn').click(function(){
               
                if (jQuery(this).parent().parent().hasClass('accordion-open')) {
                    jQuery(this).parent().parent().removeClass('accordion-open');
                }
                jQuery('.chip-product-btn').each(function() {
                    
                    if (jQuery(this).parent().parent().hasClass('accordion-open')) {
                        jQuery(this).addClass('collapsed');
                        jQuery(this).parent().parent().removeClass('accordion-open').addClass('accordion-close');
                        jQuery(this).parent().parent().find('.accordion-collapse').removeClass('show');
                    }
                });

                jQuery('html, body').animate({
                    scrollTop: jQuery(this).offset().top-70
                }, 500, 'swing');

                // setTimeout(function(){
                    if (jQuery(this).parent().parent().hasClass('accordion-close')) {
                        jQuery(this).parent().parent().removeClass('accordion-close');
                        jQuery(this).parent().parent().addClass('accordion-open');
                    }else{
                        jQuery(this).parent().parent().removeClass('accordion-open');
                        jQuery(this).parent().parent().toggleClass('accordion-close');
                    }
                // }, 500);

                

            });

        // offers tab 

        // all tabs
        $('.rate_current_tab, .tab_section').click(function(){
            var tabSelection = jQuery(this).attr('href').replace("#",'');
            
            jQuery('.custom-tab-pane').removeClass('active');
            jQuery("#"+tabSelection).addClass('active');
            jQuery(".nav.nav-tabs li").removeClass('active');
            jQuery(this).parent().addClass('active');

        });
         // all tabs

        // Rates
            // Set the initial value of <h3> to the value of the hidden input in the initially active tab For desktop
            var initialValue = $('.horizontal_tab.header-desktop-responsive .nav.nav-tabs li.active input.active_tab_heading').val();
            $('#dynamic_heading').text(initialValue);
            $('.horizontal_tab.header-desktop-responsive .nav.nav-tabs li').click(function() {
                $('#dynamic_heading').empty();
                var currentValue = $(this).find('.active_tab_heading').val();
                $('#dynamic_heading').text(currentValue);
            });
            // Set the initial value of <h3> to the value of the hidden input in the initially active tab For Mobile
            var initialValue = $('.rates.horizontal_tab.header-mob-responsive .accordion-item.accordion-open input.active_tab_heading').val();
            $('.rates.header-mob-responsive #dynamic_heading').text(initialValue);
        
            // Event listener for accordion item click
            $('.rates.horizontal_tab.header-mob-responsive .accordion-item button').on('click', function() {
                // Update dynamic heading on click
                var currentValue = $(this).siblings('.active_tab_heading').val();
                $('.header-mob-responsive #dynamic_heading').text(currentValue);
            });
            jQuery('.rate_current_tab').click(function(){
                var selectedProduct = $(this).html();
                var tabOpenCount = 0;

                jQuery(".rates-get-started-section").empty();
                jQuery(".rates-get-started-section").html("Get Started with "+selectedProduct);

                jQuery('.chip-offers-btn').each(function() {
                    if (!jQuery(this).parent().parent().hasClass('accordion-open')) {
                        tabOpenCount++;
                    }
                });
                if(tabOpenCount == jQuery('.chip-offers-btn').length){
                    // console.info('No accordion open');
                    jQuery(".get-start-section").hide();
                }else{
                    jQuery(".get-start-section").show();
                }

                // workes on mobile devices
                if(jQuery(this).hasClass('mobile-btn')){
                    // console.info('mobile click');
                    var current_tab_rate = jQuery(this).find('.current_tab_rate').val();
                    var current_tab_fact = jQuery(this).find('.current_tab_fact').val();
                    var current_tab_brochure = jQuery(this).find('.current_tab_brochure').val();
                    var current_tab_faq = jQuery(this).find('.current_tab_faq').val();

                }else{  // workes on desktop devices

                    var current_tab_rate = jQuery(this).closest('li').find('.current_tab_rate').val();
                    var current_tab_fact = jQuery(this).closest('li').find('.current_tab_fact').val();
                    var current_tab_brochure = jQuery(this).closest('li').find('.current_tab_brochure').val();
                    var current_tab_faq = jQuery(this).closest('li').find('.current_tab_faq').val();

                }
                    jQuery('.rate-sheet-download-btn').attr('href', '#');
                    jQuery('.fact-sheet-download-btn').attr('href', '#');
                    jQuery('.brochure-sheet-download-btn').attr('href', '#');
                    jQuery('.faq-sheet-download-btn').attr('href', '#');


                    if(current_tab_rate != '')
                        jQuery('.rate-sheet-download-btn').attr('href', current_tab_rate);
                    else{
                        jQuery('.rate-sheet-download-btn').attr('href', '#');
                    }

                    
                    if(current_tab_fact != '')
                        jQuery('.fact-sheet-download-btn').attr('href', current_tab_fact);
                    else
                        jQuery('.fact-sheet-download-btn').attr('href', '#');


                    if(current_tab_brochure != '')
                        jQuery('.brochure-sheet-download-btn').attr('href', current_tab_brochure);
                    else
                        jQuery('.brochure-sheet-download-btn').attr('href', '#');


                    if(current_tab_faq != '')
                        jQuery('.faq-sheet-download-btn').attr('href', current_tab_faq);
                    else
                        jQuery('.faq-sheet-download-btn').attr('href', '#');

                    
                    if(current_tab_rate != ''  ){
                        jQuery('.chip-reverse-mortgage-rate-sheet').empty().append('<a class="p-2 border border-dark rate-sheet-download-btn" target="_blank" href="'+current_tab_rate+'" title="Click here to download rate sheet">Download Rate Sheet </a>');

                        jQuery('.chip-max-rate-sheet').empty().append('<a class="p-2 border border-dark rate-sheet-download-btn" target="_blank" href="'+current_tab_rate+'" title="Click here to download rate sheet">Download Rate Sheet</a>');


                        jQuery('.chip-open-rate-sheet').empty().append('<a class="p-2 border border-dark rate-sheet-download-btn" target="_blank" href="'+current_tab_rate+'" title="Click here to download rate sheet">Download Rate Sheet</a>');

                        jQuery('.income-advantage-rate-sheet').empty().append('<a class="p-2 border border-dark rate-sheet-download-btn" target="_blank" href="'+current_tab_rate+'" title="Click here to download rate sheet">Download Rate Sheet</a>');
                    }
            });

        // Rates


        // Footer back to top button 
            jQuery('#back-to-top').click(function(){
                jQuery("html, body").animate({ scrollTop: 0 }, 600);
                return false;
            });
        // Footer back to top button 

    });
});

// Contact form section
    function contactForm(){
        var adminAjaxUrl = jQuery("#admin_ajax_url").val();
        // var form = jQuery('#contact-form')[0];

        var cityVal = jQuery("#contactForm #city1").is(":visible") ? jQuery("#contactForm #city1").val() : jQuery("#contactForm #city2").val();

        let formData = new FormData(jQuery('#contactForm')[0]);
        formData.append('action', 'contactFormAjaxAction'); // AJAX action
        formData.append('city', cityVal);
        jQuery("#contact-form").html('');
        jQuery("#contact-form").html('Please wait...');
        jQuery("#contact-form").prop("disabled", true);

        jQuery.ajax({
            url: adminAjaxUrl,
            data: formData,
            type: 'POST',
            processData: false,  // Important: prevent jQuery from processing the formData
            contentType: false,  // Important: prevent jQuery from setting contentType
            success: function(response) {
                // if(document.getElementById('contactForm').getElementsByTagName('input')["email"].value.toLowerCase()!="alerttest@iquanti.com"){
                //     dropDownValues = {};
                //     var leadForm = document.getElementById('contactForm');
                //     formDropdowns = leadForm.getElementsByTagName('select');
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

                //     wrapperContent.body.appendChild(leadForm.cloneNode(true));
                //     formDropdowns = wrapperContent.getElementsByTagName('select');
                //     for(i = 0; i < formDropdowns.length; i++){
                //         let dropdown = formDropdowns[i],
                //             name = dropdown.name;
                //             value = dropdown.value,

                //         dropdown.value = dropDownValues[name];
                //     }
                //     let cityValue = jQuery("#contactForm #city1").is(":visible") ? jQuery("#contactForm #city1").val() : jQuery("#contactForm #city2").val();
                //     let addressField = wrapperContent.createElement('input');
                //     addressField.type = 'hidden';
                //     addressField.name = 'city';
                //     addressField.value = cityValue;
                //     wrapperContent.body.querySelector('#contactForm').appendChild(addressField);

                // }

                // console.log(response);
                jQuery("#contactForm").hide();
                jQuery(".success-msg-contact-form").show();
                jQuery("#msg-des").show();
                jQuery('input[name=name]').val('');
                jQuery('input[name=phone]').val('');
                jQuery('input[name=email]').val('');
                jQuery('#profession').val('');
                jQuery('#postal-code').val('');
                // jQuery('input[name=preferred]').val('');

                $("input[name='preferred']").prop('checked', false);
                jQuery("#contact-form").html(''); 
                jQuery("#contact-form").html('Let us contact you');
                jQuery("#contact-form").prop("disabled", false);

                // setTimeout(function(){  
                //     jQuery(".success-msg-contact-form").hide();
                //     jQuery("#contactForm").show();
                // }, 5000);
                
            },
            error: function(response) {
                console.log(response);
                // Handle error
            }
        });
    }
// Contact form section


// subscribe form section
function subscribeForm(){
    var adminAjaxUrl = jQuery("#admin_ajax_url").val();
    // Temporarily enable all disabled fields to ensure they are included in FormData
    let $form = jQuery('#subscribe-form');
    let $disabled = $form.find(':input:disabled').removeAttr('disabled');
    let formData = new FormData($form[0]);
    $disabled.attr('disabled', 'disabled'); // Re-disable the fields
    var cityVal = jQuery("#subscribe-form #city1").is(":visible") ? jQuery("#subscribe-form #city1").val() : jQuery("#subscribe-form #city2").val();
    formData.append('city', cityVal);
    formData.append('action', 'subscribeFormAjaxAction'); // AJAX action
    jQuery("#subscribe-form-btn").html('');
    jQuery("#subscribe-form-btn").html('Please wait...');
    jQuery("#subscribe-form-btn").prop("disabled", true);
    console.info('formData',formData);
    jQuery.ajax({
        url: adminAjaxUrl,
        data: formData,
        type: 'POST',
        processData: false,  // Important: prevent jQuery from processing the formData
        contentType: false,  // Important: prevent jQuery from setting contentType
        success: function(response) {
            // if(document.getElementById('subscribe-form').getElementsByTagName('input')["email"].value.toLowerCase()!="alerttest@iquanti.com"){
            //     dropDownValues = {};
            //     var leadForm = document.getElementById('subscribe-form');
            //     formDropdowns = leadForm.getElementsByTagName('select');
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
    
            //     wrapperContent.body.appendChild(leadForm.cloneNode(true));
            //     formDropdowns = wrapperContent.getElementsByTagName('select');
            //     for(i = 0; i < formDropdowns.length; i++){
            //         let dropdown = formDropdowns[i],
            //             name = dropdown.name;
    
            //         dropdown.value = dropDownValues[name];
            //     }
            //     var cityValue = jQuery("#subscribe-form #city1").is(":visible") ? jQuery("#subscribe-form #city1").val() : jQuery("#subscribe-form #city2").val();
            //         var addressField = wrapperContent.createElement('input');
            //         addressField.type = 'hidden';
            //         addressField.name = 'city';
            //         addressField.value = cityValue;
            //         wrapperContent.body.querySelector('#subscribe-form').appendChild(addressField);
            //     console.log(wrapperContent.body.innerHTML);
            //     wrapperContent.body.querySelector('#subscribe-form').submit();
            // }

            jQuery('input[name=email]').val('');
            jQuery('#industry').val('');
            jQuery(".success-msg-subscribe-form").show();
            jQuery('#subscribe-form').hide();
            jQuery("#subscribe-form-btn").prop("disabled", false);
            jQuery("#subscribe-form-btn").html('Subscribe');
        },
        error: function(response) {
            console.log(response);
            // Handle error
        }
    });
}

/**
 * Webinar form section
 */
function addSpace (element) {
    let val = jQuery(element).val().split(' ').join(''); 
    let finalVal = val.match(/.{1,3}/g).join(' ');   
    jQuery(element).val(finalVal);       // Update the input box.
}


// Function to handle screen size change
function handleScreenSizeChange() {
    var windowWidth = jQuery(window).width();

    if (windowWidth >= 992) {
        // Screen size is greater than or equal to 768px
        // Trigger your code here for larger screens
        console.log('Screen size is large');
        jQuery(".header-mob-responsive").hide();
        jQuery(".header-desktop-responsive").show();
    } else {
        jQuery(".header-mob-responsive").show();
        jQuery(".header-desktop-responsive").hide();
    }
}
/************** rate_sheet_document add to button *****************/
    jQuery(document).ready(function() {
        // Find the input element with class rate_sheet_document
        var rateSheetValue = $('body').find('input.rate_sheet_document').val();
        
        // Create an <a> tag with an empty href attribute
        var link = $('<a>', {
            'class': 'p-2 border border-dark rate-sheet-download-btn',
            'target': '_blank',
            'href': ''
        }).text('Download Rate Sheet');
        
        $('div.income-advantage-rate-sheet').append(link.clone());
        $('div.chip-max-rate-sheet').append(link.clone());
        $('div.chip-open-rate-sheet').append(link.clone());
        $('div.chip-reverse-mortgage-rate-sheet').append(link.clone());
        
        // Set the href attribute of the <a> tags
        $('div.income-advantage-rate-sheet a.rate-sheet-download-btn').attr('href', rateSheetValue);
        $('div.chip-max-rate-sheet a.rate-sheet-download-btn').attr('href', rateSheetValue);
        $('div.chip-open-rate-sheet a.rate-sheet-download-btn').attr('href', rateSheetValue);
        $('div.chip-reverse-mortgage-rate-sheet a.rate-sheet-download-btn').attr('href', rateSheetValue);
    });

/**
 * BDM page serach form 
**/   
jQuery(document).ready(function($)
 {
    // Function to extract URL parameter by name
    function getUrlParameter(name) {
        var url = window.location.href;
        var params = new URLSearchParams(url.split('?')[1]);
        return params.get(name);
    }
    function searchForm() {
        var adminAjaxUrl = $("#admin_ajax_url").val();
        var postalCode = $("#postal-code").val(); // Corrected ID
        var category = $("#category").val(); // Corrected ID
        $('.bdm-posts').hide();
        // Show loader
        $('#loader').show();
        // AJAX call
        jQuery.ajax({
            url: adminAjaxUrl,
            type: 'POST',
            data: {
                action: 'get_bdm',
                postal_code: postalCode,
                category: category
            },
            success: function(response) {
                // Hide loader
                $('#loader').hide();
                $('.bdm-posts').show();
                $('.bdm-posts').html(response);
                validation();
                phonevalidation();
            },
            error: function(xhr, status, error) {
                // Hide loader
                $('#loader').hide();
                $('.bdm-posts').show();
                $('.bdm-posts').html(response);
                console.error(xhr.responseText);
            }
        });
    }

    // Prevent form submission and handle it with searchForm function
    jQuery("#search-form").submit(function(event) {
        event.preventDefault();
        var postal_code_val=$("#postal-code").val();
        var category_val=$("#category").val();
        var error_valid=true;
        if(postal_code_val=='' && category_val==''){
            $("#error-message").html('<label class="error">Please choose any one field.</label>');
            $("#search-form input").addClass("error");
            error_valid=false;
        }else if(postal_code_val != ''){
            var patternPostal = /^[ABCEGHJKLMNPRSTVXYabceghjklmnprstvxy]{1}\d{1}[A-Za-z]{1} *\d{1}[A-Za-z]{1}\d{1}$/;
            if (!patternPostal.test(postal_code_val)) {
                $("#postal-code").addClass("error");
                error_valid=false;
                $("#error-message").html('<label class="error">Please enter a valid postal code.</label>');
            }
        }
       if (error_valid) {
        $("#search-form input").removeClass("error");
             // Prevent default form submission if validation fails
            searchForm(); // Perform search
            $("#error-message").html('');
        } else {
            jQuery(".bdm-posts").hide();
            // Show error message if the form is invalid
            $("#error-message").show();

        }
    });
    
    // Get URL parameter and set the category select box value if it matches an option
    var channelParam = getUrlParameter('channel');
    if (channelParam) {
        var categoryOption = $("#category option[value='" + channelParam + "']");
        if (categoryOption.length > 0) {
            categoryOption.prop('selected', true);
            searchForm(); // Trigger search with the selected category
        }
    }
    /**
     * BDM popup validation function
    */
    // Function to check if input contains HTML tags
    function containsHTML(input) {
        var pattern = /<[^>]*>/g; // Regex to detect HTML tags
        return pattern.test(input);
    }
    function bdmForm() {
        // console.info('submit bdm-form');
        var cityVal = jQuery("#bdmForm #city1").is(":visible") ? jQuery("#bdmForm #city1").val() : jQuery("#bdmForm #city2").val();
        var adminAjaxUrl = jQuery("#admin_ajax_url").val();
        let formData = new FormData(jQuery('#bdmForm')[0]);
        formData.append('action', 'bdmFormAjaxAction'); // AJAX action
        formData.append('city', cityVal);

        var isValid = true;
        // Loop through form fields
        jQuery('#bdmForm').find("input, textarea, select").each(function () {
            var fieldValue = jQuery(this).val();
            if (containsHTML(fieldValue)) {
                isValid = false;
                alert("HTML tags are not allowed in " + jQuery(this).attr('name'));
                return false; // Break loop on first error
            }
        });

        if(isValid){

            jQuery("#bdm-form").html('');
            jQuery("#bdm-form").html('Please wait...');
            jQuery("#bdm-form").prop("disabled", true);
            jQuery.ajax({
                url: adminAjaxUrl,
                data: formData,
                type: 'POST',
                processData: false,
                contentType: false,
                success: function (response) {
                    if (typeof response !== "undefined" && response && response.data) {
                        if(response.data.status == 'error'){
                            jQuery("#bdmForm").hide();
                            jQuery(".success-msg-bdm-form p").empty();
                            jQuery(".success-msg-bdm-form p").html(response.data.message);
                            jQuery(".success-msg-bdm-form").show();
                            jQuery("#bdm-form").prop("disabled", false);
                            return;
                        }else{
                            jQuery(".success-msg-bdm-form p").html("Thank you for submitting. Our support team will connect with you soon.");
                        }
                    } else {
                        // Handle undefined or unexpected response
                        jQuery(".success-msg-bdm-form p").html("An unexpected error occurred. Please try again.");
                        jQuery(".success-msg-bdm-form").show();
                        jQuery("#bdm-form").prop("disabled", false);
                        return;
                    }

                    // if(document.getElementById('bdmForm').getElementsByTagName('input')["email"].value.toLowerCase()!="alerttest@iquanti.com"){
                    //     dropDownValues = {};
                    //     var leadForm = document.getElementById('bdmForm');
                    //     formDropdowns = leadForm.getElementsByTagName('select');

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
            
                    //     wrapperContent.body.appendChild(leadForm.cloneNode(true));
                    //     formDropdowns = wrapperContent.getElementsByTagName('select');
                    //     for(i = 0; i < formDropdowns.length; i++){
                    //         let dropdown = formDropdowns[i],
                    //             name = dropdown.name;
                    //             value = dropdown.value,
            
                    //         dropdown.value = dropDownValues[name];
                    //     }
                    //     var cityValue = jQuery("#bdmForm #city1").is(":visible") ? jQuery("#bdmForm #city1").val() : jQuery("#bdmForm #city2").val();
                    //     var addressField = wrapperContent.createElement('input');
                    //     addressField.type = 'hidden';
                    //     addressField.name = 'city';
                    //     addressField.value = cityValue;
                    //     wrapperContent.body.querySelector('#bdmForm').appendChild(addressField);
                    //     console.log(wrapperContent.body.innerHTML);
                    //     wrapperContent.body.querySelector('#bdmForm').submit();
        
                    // }

                    
                    jQuery("#bdmForm").hide();
                    jQuery("#bdm-form-top").hide();
                    jQuery(".success-msg-bdm-form").show();
                    jQuery('input[name=name]').val('');
                    jQuery('input[name=phone]').val('');
                    jQuery('input[name=email]').val('');
                    jQuery('#profession').val('');
                    $("input[name='preferred']").prop('checked', false);
                    jQuery("#bdm-form").html('');
                    jQuery("#bdm-form").html('Submit request');
                    jQuery("#bdm-form").prop("disabled", false);
                },
                error: function (response) {
                    console.log(response);
                }
            });
        }
    }
    /**
     * BDM Modal Validation function
    */
    function validation() {

        $("#bdmForm #postal-code").on("keyup", function (e) {
            var value = $(this).val();
            if (value != null && value != undefined && value != "") {
                // converting uppercase
                $(this).val($(this).val().toUpperCase());

                // Adding spaceing 
                let val = $(this).val().split(' ').join('');
                let finalVal = val.match(/.{1,3}/g).join(' ');
                $(this).val(finalVal);

                if ($(this).val().length > 7) {
                    $(this).val($(this).val().slice(0, 7));
                }
            }
        });


        jQuery("#bdmForm").validate({
            rules: {
                first_name: {
                    required: true,
                    noWhitespace: true,
                    alphabet_pattern: true,
                    minlength: 2,
                    maxlength: 20,
                    noSpecialChars: true
                },
                last_name: {
                    required: true,
                    noWhitespace: true,
                    alphabet_pattern: true,
                    minlength: 2,
                    maxlength: 20,
                    noSpecialChars: true
                },
                email: {
                    required: true,
                    email: true
                },
                phone: {
                    required: true,
                    mobileNumber: true
                },
                preferred: {
                    required: true
                },
                industry: {
                    required: true
                },
                zip: {
                    required: true,
                    customPostalCodeValidation: true
                },
                city1: {
                    required: function(element) {
                        jQuery("#bdmForm #city2-error").remove();
                        return $("#bdmForm #city1").is(":visible") && $("#bdmForm #city1").val() === "";
                    }
                },
                city2: {
                    required: function(element) {
                        jQuery("#bdmForm #city1-error").remove();
                        return ($("#bdmForm #city2").is(":visible") && ($("#bdmForm #city2").val() === "" || $("#bdmForm #city2").val() === null));
                    }
                }
            },
            messages: {
                first_name: "Please enter a valid first name",
                last_name: "Please enter a valid last name",
                email: "Please enter a valid email",
                phone: "Please enter a valid phone number",
                preferred: "Please select the preferred time",
                industry: "This field is required",
                postalcode: "Please enter a postal code",
                city1: "Enter City/Town/Village",
                city2: "Enter City/Town/Village",
                zip: {
                    required: "Please enter a postal code",
                    customPostalCodeValidation: "Enter a valid postal code"
                },
            },
            submitHandler: function (form) {
                bdmForm();
            }
        });
    }
    
});
window.addEventListener('load', toggleButton);
function toggleButton() {

    var windowWidth = jQuery(window).width();

    
    var button = document.getElementById('acc-btn');
    if (!button) return; // Ensure button exists

    // if (window.innerWidth > 767) {
    //     button.setAttribute('disabled', ''); // Add the disabled attribute
    // } else {
    //     button.removeAttribute('disabled'); // Remove the disabled attribute
    // }

    if (windowWidth >= 991) {
        $("#acc-btn").setAttribute('disabled', ''); // Add the disabled attribute
    }else {
        button.removeAttribute('disabled'); // Remove the disabled attribute
        setTimeout(function(){ console.info('-mobile screen'); $("#acc-btn").click()}, 1000);
    }
}


// subscribe_obj = {
//         email: {
//             required: !0,
//             msg: "Please enter a valid email",
//             id:"s-email",
//             email: !0,
//         },
//         industry: { required: !0,  msg: "This field is required" },
//     };

//  jQuery('body').on('click', '#subscribe-form-btn', function() {
jQuery(document).on("click", "#subscribe-form-btn", function (e) {
    subscribeFormValidation();
    console.info('clicked subscribe-form-btn');
    // if (!MyValidator.init(subscribe_obj)) {
    //     jQuery(this).parent().parent().parent().parent().parent('section').addClass('subscribe-form-err');
    //     jQuery('.webinar').addClass('subscribe-form-err');
    // }else{
    //     jQuery(this).parent().parent().parent().parent().parent('section').removeClass('subscribe-form-err');
    //     jQuery('.webinar').removeClass('subscribe-form-err');
    //     subscribeForm();
    // } 
});




function phonevalidation(){
        jQuery('#bdmForm #phone,#contactForm #phone').on('input', function() {
            var sanitizedValue = this.value.replace(/[^0-9]/g, '');
            if (this.value !== sanitizedValue) {
                this.value = sanitizedValue;
            }
        });
    }

     function refreshPage(){
        // window.location.reload();
     } 

      jQuery(document).ready(function(){
        setTimeout(function(){
            jQuery('body').show();
        });

        //Resource listing page left side filter side bar section
        var windowWidth = jQuery(window).width();
        if (windowWidth < 991) {
            $(".all-documents #acc-btn").click();
        }
        //Resource listing page left side filter side bar section

     });

     /*jQuery('#search-btn').keyup(function () {
        if(jQuery('#search-btn').val() == ''){
            console.log("test");
            return false;
        }else{
            jQuery("#search-form").submit();
        }
    });*/
    jQuery(document).on('click', '.close', function() { 
        jQuery("#frm-msg").hide();
    });

    jQuery(document).on('click', '.close', function() { 
        // window.location.reload();

        if (!jQuery('body').hasClass('page-template-template-fi-calculator') && !jQuery('body').hasClass('dont-refresh-page')) {
            // window.location.reload();
        }else{
            //console.log(jQuery(this).parent().parent().prop('className'));
            if(jQuery(this).parent().parent().prop('className')=='success-msg-subscribe-refer'){
                window.location.reload();
            }
            jQuery('#msg-des').hide();
            setTimeout(function () {
                jQuery('.modal-body form').show();
                jQuery('.modal-body form').trigger("reset");

            },2000);
            jQuery(".success-msg-contact-form").hide();
            
        }
        jQuery(".success-msg-subscribe-form").hide();

    });

    /* blog search function */
        jQuery(document).on("keypress", "#search-form-blog", function (e) {
        var key = e.charCode || e.keyCode || 0;     
        if (key == 13) {
            if($("#search-btn").val().trim()==''){
                e.preventDefault();
            }
          
        }
      });
    jQuery(document).ready(function(){
      jQuery("#search-form-blog .icon").click(function(){
            //console.log("clicked")
            if($("#search-btn").val()!=''){
                jQuery("#search-form-blog").submit();
            }
      });
      if (sessionStorage.getItem('bannerClosed')) {
        if(jQuery(".wp-block-group").hasClass("featured-webinar-registration")){
            jQuery(".featured-webinar-registration").hide();
        }
    }
    if (sessionStorage.getItem('greenBannerClosed')) {
        if(jQuery(".wp-block-group").hasClass("green-banner")){
            jQuery(".green-banner").hide();
        }
    }

    // Add event listener to the close button
   jQuery("#green-webinar-banner-close").on("click", function(e){
        // Hide the banner
        jQuery(".green-banner").hide();
        // Set a flag in sessionStorage
        sessionStorage.setItem('greenBannerClosed', 'true');
    });

    // Add event listener to the close button
   jQuery("#webinar-banner-close").on("click", function(e){
        // Hide the banner
        jQuery(".featured-webinar-registration").hide();
        // Set a flag in sessionStorage
        sessionStorage.setItem('bannerClosed', 'true');
    });

    // Add event listener to the close button
   jQuery("#webinar-green-banner-close").on("click", function(e){
        // Hide the banner
        jQuery(".green-banner").hide();
        // Set a flag in sessionStorage
        sessionStorage.setItem('greenbannerClosed', 'true');
    });

    var selectConstruct = '';
    jQuery(document).on("blur", "#postal-code, #fpostal_code", function () {
        var formId = $(this).closest('form').attr('id');
        var postalCode = jQuery(this).val();
        if (postalCode.length >= 3) { // Check if postal code length is equal or greater than 6
            $.ajax({
                url: site_url + "/wp-content/themes/chipadvisorreffered/template-parts/fi-calculator/getData.php",
                type: "POST",
                dataType: "json",
                data: {
                    term: postalCode,
                    type: "getOtherValues",
                },
                success: function (d) {
                    jQuery("#"+formId+" #city1-error").remove();
                    jQuery("#"+formId+" #city2-error").remove();
                    jQuery("#"+formId+" #fcity1-error").remove();
                    jQuery("#"+formId+" #fcity2-error").remove();
                    jQuery("#"+formId+" #post-code-error").hide();
                    jQuery("#"+formId+" #postal-code-error").hide();
                    jQuery("#"+formId+" #fpostal-code-error").hide();
                    jQuery("#"+formId+" #fplace-city-error").hide();
                    //postal-code-error
                    if(d.CityArray.length == 0){
                        jQuery("#"+formId+" #post-code-error").show().empty().html("Thank you. Your postal code is outside the region that HomeEquity Bank typically funds. Please contact your BDM.");
                        jQuery("#"+formId+" #postal-code-error").show().empty().html("Thank you. Your postal code is outside the region that HomeEquity Bank typically funds. Please contact your BDM.");
                        jQuery("#"+formId+" #fpostal-code-error").show().empty().html("Thank you. Your postal code is outside the region that HomeEquity Bank typically funds. Please contact your BDM.");
                        
                    }
                    else if (d.CityArray.length > 1) {
                        jQuery("#"+formId+" #city2").empty();
                        jQuery("#"+formId+" #city2-error").remove();
                        jQuery("#"+formId+" #city1").hide().val('');

                        jQuery("#"+formId+" #fcity2").empty();
                        jQuery("#"+formId+" #fcity2-error").remove();
                        jQuery("#"+formId+" #fcity1").hide().val('');
                        jQuery("#"+formId+" #city2").show();
                        jQuery("#"+formId+" #fcity2").show();
                        jQuery("#"+formId+" #fplace-city").hide();


                        selectConstruct = '<option selected disabled value="">Select a city</option>'; // Reset options
                        for (var i = 0; i < d.CityArray.length; i++) {
                            selectConstruct += "<option value=\"" + (d.CityArray[i]) + "\">" + (d.CityArray[i]) + "</option>";
                        }
                        jQuery("#"+formId+" #city2").append(selectConstruct);
                        jQuery("#"+formId+" #fcity2").append(selectConstruct);
                        jQuery("#"+formId+" #city1-error").remove();
                        jQuery("#"+formId+" #city2-error").remove();
                        jQuery("#"+formId+" #city2").removeClass("error");
                        jQuery("#"+formId+" #fcity2").removeClass("error");
                    } 
                    else {  
                        jQuery("#"+formId+" #city2").hide().empty().val('');
                        jQuery("#"+formId+" #fcity2").hide().empty().val('');
                        jQuery("#"+formId+" #city1").show().val(d.CityArray[0]);
                        jQuery("#"+formId+" #city1-error").empty();
                        jQuery("#"+formId+" #city2-error").empty();
                        jQuery("#"+formId+" #city1-error").remove();
                        jQuery("#"+formId+" #city2-error").remove();
                        jQuery("#"+formId+" #city1").removeClass("error");
                        jQuery("#"+formId+" #city1").prop("disabled", true);
                        jQuery("#"+formId+" #fcity1").removeClass("error");
                        jQuery("#"+formId+" #fcity1").prop("disabled", true);
                    }
                },
                error: function (xhr, status, error) {
                    console.error("Error fetching data:", error);
                }
            });
        } else {
            console.warn("Postal code must be at least 6 characters long.");
        }
    });
    });

    // $(document).on("mouseover", "#subscribe-form", function () {
    //     console.log("Mouse is over the form");
    //     subscribeFormValidation(); // your function
    // });
     // subscribe form section
    function subscribeFormValidation(){

        // if (!$('#subscribe-form').length) {
        //     console.info('subscribeFormValidation if condition');
        //     subscribeFormValidation();
        //     return; // Exit if the form does not exist
        // }
        console.info('subscribeFormValidation');
        jQuery("#subscribe-form").validate({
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
                phone_number: {
                    required: true,
                    mobileNumber:true
                    // phoneNumberValidationStartOne: true

                },
                            
                email: {
                    required: true,
                    email: true
                },
                industry: {
                    required: true
                },

                zip:{
                    required: true,
                    customPostalCodeValidation: true
                },
                city1: {
                    required: function(element) {
                        jQuery("#subscribe-form #city2-error").remove();
                        return $("#subscribe-form #city1").is(":visible") && $("#subscribe-form #city1").val() === "";
                    }
                },
                city2: {
                    required: function(element) {
                        jQuery("#subscribe-form #city1-error").remove();
                        return ($("#subscribe-form #city2").is(":visible") && ($("#subscribe-form #city2").val() === "" || $("#subscribe-form #city2").val() === null));
                    }
                }
            },
            messages: {
                first_name: "Please enter a valid first name",
                last_name: "Please enter a valid last name",
                email: "Please enter a valid email",
                industry: "This field is required",
                zip: "Please enter a postal code",
                city1: "Enter City/Town/Village",
                city2: "Enter City/Town/Village",
                phone_number: "Please enter a valid phone number"
            },
            submitHandler: function (form) {
                subscribeForm();
            }
        });
    }
       
    // subscribe form section


// const waitForForm = setInterval(function () {
    
//         console.log("Form found, attaching event");
//         $('#subscribe-form').on("mouseover", function () {
//             console.log("Mouse is over the form");
//             subscribeFormValidation();
//         });
//         clearInterval(waitForForm);
// }, 200);