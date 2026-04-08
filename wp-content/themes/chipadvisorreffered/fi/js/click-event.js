$("[data-download-button]").on("click", function () {
    calculation(1);
    generatePDFFinancialIllustration();
});

$("[data-generate-pdf]").on("click", function () {

    if($("#selected-prod").val() > 0){
        $("#custom-error-label").empty().hide();
        generatePDFEstimation();
    }else{
        $("#custom-error-label").empty().show().append('<label id="err-select-product" for="select-product" class="error">Select an interest rate from the table to generate the Financial Illustration</label>');
    }

});



// 2nd accordion
$("[data-get-fi]").on("click", function () {
    $("#ehv").val($("#property-value-for-quote").val());

    if($("#selected-prod").val() > 0){
        $("#custom-error-label").empty().hide();
        $("#accordion-item-3").removeClass('hidden');
        accordian(3);
    }else{
        $("#accordion-item-3").addClass('hidden');
        $("#custom-error-label").empty().show().append('<label id="err-select-product" for="select-product" class="error">Select an interest rate from the table to generate the Financial Illustration</label>');
    }
});


$('#gender2').on('input', function() {
    updateValidation();
});

$('#age2').on('input', function() {
    updateValidation();
});


$("#postal-code").on("input", function (e) {

    if(!isNullOrEmpty($(this).val())){
        // converting uppercase
        $(this).val($(this).val().toUpperCase());

        // Adding spaceing 
        let val = $(this).val().split(' ').join('');
        let finalVal = val.match(/.{1,3}/g).join(' ');
        $(this).val(finalVal);

        if($(this).val().length == 7){
            fetchCity();
        }else {
            $("#place-city").val("");
            $("#place-city").removeClass("hidden");
            $("#city-dropdown").addClass("hidden");
        }
    }
});


$(".accordion-button").click(function(){
    var windowWidth = $(window).width();
    if (windowWidth >= 991) {

        var sidebarVal = 0;    
        var sidebarPlace = 0;

        if($(this).parent().parent().attr('id') === 'accordion-item-1')
            sidebarVal = 0;
        else if($(this).parent().parent().attr('id') === 'accordion-item-2')
            sidebarVal = 1;
        else if($(this).parent().parent().attr('id') === 'accordion-item-3')
            sidebarVal = 2;
        else if($(this).parent().parent().attr('id') === 'accordion-item-4')
            sidebarVal = 3;

        sidebarPlace = sidebarVal * 7.5;;

        $('#fi-sidebar').css('margin-top', sidebarPlace+'%');
    }        
});

$("#viewdetailtbl").on("click", function () {
    calculation(1);
});

$("#property-value-for-quote").on("input", function () {

    var ConvertResult = convertCurrencyToNumber($("#property-value-for-quote").val());
    $("#property-value-for-quote-hidden").val(ConvertResult);
    $("#ehv").val($(this).val());
});


 // section 4 download PDF popup 
 $("[data-customize-report]").on("click", function () {
    $("#customize-popup").removeClass("hidden");
    $("#customize-popup").addClass("popup-open");

});

// section 4 download PDF popup close button 
$("#customize-popup .popup-close-button-2").on("click", function () {

    if ($("#customize-popup").hasClass("popup-open")) {
        $("#customize-popup").addClass("hidden");
        $("#customize-popup").removeClass("popup-open");
        $("#customize-popup input").removeClass("error-outline");
        $("#customize-popup input").val("");
    }

});

// section 4 view table details
$("[data-table-popup]").on("click", function () {
    $("[data-info-popup] .prod-img").removeClass("hidden");
    $("[data-info-popup]").addClass("table-pop");
    calculation(1);
});

$("[data-start-over]").on("click", function () {
    $("#accordion-item-2 button").click();
    $(".selected-chip-rate").click();

    $("#accordion-item-3").addClass("hidden");
    $("#accordion-item-4").addClass("hidden");
    // $('#fi-sidebar').css('margin-top', sidebarPlace+'%');

});

// Tool tip hover
$('.tool-tip').hover(function() {
    $('.info-text').fadeIn();
    }, function() {
        $('.info-text').fadeOut();
});
// Tool tip hover

$("#ehv").on("keyup",function(){
    $("#ehv").valid();
});

$("#ehv").on("keyup",function(){
    $("#ema").valid();
});
