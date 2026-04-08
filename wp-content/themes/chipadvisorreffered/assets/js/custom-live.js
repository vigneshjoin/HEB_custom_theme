jQuery(function($) {
    $(document).ready(function(){
        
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
        $("#contactForm #postal-code").on("keyup", function (e) {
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


        jQuery.validator.addMethod("customPostalCodeValidation", function(value, element) {
            if (this.optional(element)) {
                return true;
            }
            var isValid = /^[ABCEGHJKLMNPRSTVXY]\d[ABCEGHJKLMNPRSTVWXYZ]( )?\d[ABCEGHJKLMNPRSTVWXYZ]\d$/i.test(value);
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
                email: {
                    required: true,
                    email: true
                },
                phone: {
                    required: true,
                    // mobileNumber:true

                },
                preferred: {
                    required: true
                },
                profession:{
                    required: true
                },
                postalcode:{
                    required: true,
                    customPostalCodeValidation: true
                }
            },
            messages: {
                name: "Please enter a valid name",
                email: "Please enter a valid email",
                phone: "Please enter a valid phone number",
                preferred: "Please select the preferred time",
                profession: "This field is required",
                postalcode: "Please enter a postal code",
            },
            submitHandler: function (form) {
                contactForm();
            }
        });
        phonevalidation()
    // Contact form section
        
        

    // subscribe form section
        jQuery("#subscribe-form").validate({
            rules: {
                email: {
                    required: true,
                    email: true
                },
                position: {
                    required: true
                }
            },
            messages: {
                email: "Please enter a valid email",
                position: "This field is required",
            },
            submitHandler: function (form) {
                subscribeForm();
            }
        });

        jQuery('#subscribe-form-btn').on('click', function(event) {
            if (!jQuery('#subscribe-form').valid()) {
                jQuery(this).parent().parent().parent().parent().parent('section').addClass('subscribe-form-err');
                jQuery('.webinar').addClass('subscribe-form-err');
            }else{
                jQuery(this).parent().parent().parent().parent().parent('section').removeClass('subscribe-form-err');
                jQuery('.webinar').removeClass('subscribe-form-err');
            } 
        });
    // subscribe form section


        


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
        console.info('submit contact-form');
        var adminAjaxUrl = jQuery("#admin_ajax_url").val();
        // var form = jQuery('#contact-form')[0];
        var formData = new FormData(jQuery('#contactForm')[0]);
        formData.append('action', 'contactFormAjaxAction'); // AJAX action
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
    var formData = new FormData(jQuery('#subscribe-form')[0]);
    formData.append('action', 'subscribeFormAjaxAction'); // AJAX action
    jQuery("#subscribe-form-btn").html('');
    jQuery("#subscribe-form-btn").html('Please wait...');
    jQuery("#subscribe-form-btn").prop("disabled", true);

    jQuery.ajax({
        url: adminAjaxUrl,
        data: formData,
        type: 'POST',
        processData: false,  // Important: prevent jQuery from processing the formData
        contentType: false,  // Important: prevent jQuery from setting contentType
        success: function(response) {
            console.log(response);
            // Handle success

            jQuery('input[name=email]').val('');
            jQuery('#position').val('');

            jQuery(".success-msg-subscribe-form").show();
            jQuery('#subscribe-form').hide();
            jQuery("#subscribe-form-btn").prop("disabled", false);
            jQuery("#subscribe-form-btn").html('Subscribe');
            // setTimeout(function(){  
            //     jQuery(".success-msg-subscribe-form").hide(); 
            //     jQuery('#subscribe-form').show();
            // }, 5000);
            // success-msg-subscribe-form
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
// function webinarForm(){
//     console.info('submit webinar-form');
//     var adminAjaxUrl = jQuery("#admin_ajax_url").val();
//     var formData = new FormData(jQuery('#webinarForm')[0]);
//     formData.append('action', 'webinarFormAjaxAction'); // AJAX action
//     jQuery("#webinar-form").html('');
//     jQuery("#webinar-form").html('Please wait...');
//     jQuery("#webinar-form").prop("disabled", true);

//     jQuery.ajax({
//         url: adminAjaxUrl,
//         data: formData,
//         type: 'POST',
//         processData: false,  // Important: prevent jQuery from processing the formData
//         contentType: false,  // Important: prevent jQuery from setting contentType
//         success: function(response) {
//             // console.log(response);
//             jQuery("#webinarForm").hide();
//             jQuery(".success-msg-webinar-form").show();
            
//         },
//         error: function(response) {
//             console.log(response);
//         }
//     });
// }


// Function to handle screen size change
function handleScreenSizeChange() {
    var windowWidth = jQuery(window).width();

    if (windowWidth >= 991) {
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

    // Apply validation
    jQuery("#search-form").validate({
        rules: {
            postal_code: {
                atLeastOne: true, // Apply the custom method to this field
                postal_code_search: true // Apply the postal code validation to this field
            },
            category: {
                atLeastOne: true // Apply the custom method to this field
            }
        },
        messages: {
            postal_code: {
                required: "Please enter a postal code",
                postal_code_search: "Please enter a valid postal code"
            }
        },
        errorPlacement: function(error, element) {
            // Display one error message for both fields
            if (element.attr("name") === "postal_code" || element.attr("name") === "category") {
                $("#error-message").html(error);  // Append error message to the error container
               
            }
        },
        success: function(label) {
            // Remove error only when at least one field is filled
            if ($("#postal-code").val() !== "" || $("#category").val() !== null) {
                $("#error-message").empty(); // Remove error message
                
                $("input[name='postal_code'], select[name='category']").removeClass("error"); // Remove error class from postal code and category fields
            }
        },
        invalidHandler: function(event, validator) {
            // Show error message if the form is invalid
            $("#error-message").show();
        }
    });

    // Prevent form submission and handle it with searchForm function
    jQuery("#search-form").submit(function(event) {
        if (jQuery("#search-form").valid()) {
            event.preventDefault(); // Prevent default form submission if validation fails
            searchForm(); // Perform search
        } else {
            jQuery(".bdm-posts").hide();
            // Show error message if the form is invalid
            $("#error-message").show();

        }
    });

    jQuery(document).on('change',"#category",function(){
       // jQuery(".bdm-posts").hide();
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
    function bdmForm() {
        console.info('submit bdm-form');
        var adminAjaxUrl = jQuery("#admin_ajax_url").val();
        var formData = new FormData(jQuery('#bdmForm')[0]);
        formData.append('action', 'bdmFormAjaxAction'); // AJAX action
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
                name: {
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
                profession: {
                    required: true
                },
                postalcode: {
                    required: true,
                    customPostalCodeValidation: true
                }
            },
            messages: {
                name: "Please enter a valid name",
                email: "Please enter a valid email",
                phone: "Please enter a valid phone number",
                preferred: "Please select the preferred time",
                profession: "This field is required",
                postalcode: "Please enter a postal code",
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
function phonevalidation(){
        jQuery('#bdmForm #phone,#contactForm #phone').on('input', function() {
            var sanitizedValue = this.value.replace(/[^0-9]/g, '');
            if (this.value !== sanitizedValue) {
                this.value = sanitizedValue;
            }
        });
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

        if (!jQuery('body').hasClass('page-template-template-fi-calculator')) {
            window.location.reload();
        }

    });

    jQuery(document).ready(function(){
      
        if (sessionStorage.getItem('bannerClosed')) {
          if(jQuery(".wp-block-group").hasClass("featured-webinar-registration")){
          jQuery(".featured-webinar-registration").hide();
          }
      }
  
      // Add event listener to the close button
     jQuery("#webinar-banner-close").on("click", function(e){
          // Hide the banner
          jQuery(".featured-webinar-registration").hide();
          // Set a flag in sessionStorage
          sessionStorage.setItem('bannerClosed', 'true');
      });
      });