$(window).on('load',function() {
    jQuery('#fi-calculator input.form-control').val('');
    jQuery('#fi-calculator select').prop('selectedIndex', 0);
    //clear form data on page load
 });
 
 __rmAmd.require("@rmlibrary/formatting")
 __rmAmd.require("@rmlibrary/graph");
var rmlibrary_htmlpdf = __rmAmd.require("@rmlibrary/html-pdf");

var black = "#000000";
var yellow = "#fcdd04";
var green = "#79c691";
var blue = "#00414d";
var lang = "en";
var mapping;
var graphMapping;
var currentMappedPosition = null;
var clicking = false;

 $(document).ready(function() {

   validatingSection1();
   init();

     // sales-close

   $(".handles").hide();
   $(".graph-home-val").hide();
 });
 
 $(".sales-close").on('click', function(event) {
     $('input[name=name]').val('');
     $('input[name=phone]').val('');
     $('input[name=email]').val('');
     $('#profession').val('');
     // jQuery('input[name=preferred]').val('');
 
     $("input[name='preferred']").prop('checked', false);
     $("#contact-form").html(''); 
     $("#contact-form").html('Let us contact you');
     $("#contact-form").prop("disabled", false);
     $("#msg-des").hide();
     $("#contactForm").show();
     $(".success-msg-subscribe-form").hide();
     $("#subscribe-form").show();
 });
  
  //Testing code
 $(window).on('load', function(){	
    // ?manualtesting=true
    const urlParams = new URLSearchParams(window.location.search);

    // Check if 'manualtesting' parameter is set to 'true'
    if (urlParams.get('manualtesting') == 'true') {

      //  $("#age1").val(87);
      //  $("#gender1").val("f");
      $("#age1").val(101);
       $("#gender1").val("f");
       $("#age2").val(101);
       $("#gender2").val("f");
       $("#property-value-for-quote").val("$400,000");
       $("#postal-code").val("M1B 1B1");
       $("#home-type").val("B4 - Condo - Townhouse/Stacked Townhouse");
       $("#place-city").val("Toronto");
       $("#property-value-for-quote-hidden").val("400000") ;
       $("#sec-1-quote-btn").click();
    }else if(urlParams.get('quickCalculator') != ''){
      
        // Log the entire object
        var sessionData = sessionStorage.getItem("quickCalculatorDetails");

        var session = sessionData ? JSON.parse(sessionData) : null;

        if ( (session?.randNumber != undefined) &&  (session.randNumber != '' && urlParams.get('quickCalculator') == session.randNumber) ) {
            $("#age1").val(session.Age);
            $("#gender1").val(session.Gender);
            $("#property-value-for-quote").val(session.PropertyValue);
            $("#postal-code").val(session.PostalCode);
            $("#home-type").val(session.HomeType);
            $("#prov").val(session.prov);
            $("#property-value-for-quote-hidden").val(session.propertyHidden) ;

            if(session.CityOption == 2){
              $("#place-city").val(session.City);
              window.findCity(session.PostalCode);
            }else{
              $("#place-city").val(session.City);
              $("#sec-1-quote-btn").click();
              sessionStorage.removeItem("quickCalculatorDetails");
            }
            setTimeout(function() {
              $('html, body').animate({
                scrollTop: $('#heading1').offset().top - 100
              }, 1000);
            }, 2000);


        }

    }


 });


//  see-quote