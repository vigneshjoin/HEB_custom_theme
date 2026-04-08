$(document).ready(function(){

    var typingTimer;
    var doneTypingInterval = 1000;
    //fi-calculator-frm
    $('#fi-calculator-frm').on('submit', function(e) {
        e.preventDefault();
        $("#fi-calculator-frm").validate({
            rules: {
                age1:{
                    required: true,
                },
                gender1:{
                    required: true,
                },
                ehv:{
                    required: true,
                },
                home_type:{
                    required: true,
                },
                city:{
                    required: true,
                },
                postal_code:{
                    required: true,
                },
            },
            messages: {

                age1:{
                    required: "Select Homeowner 1 Age. "
                },
                gender1:{
                    required: "Select Homeowner 1 Gender."
                },
                ehv:{
                    required: "Enter Home Value."
                },
                home_type:{
                    required: "Select Home Type."
                },
                city:{
                    required: "Enter City/Town/Village."
                },
                postal_code:{
                    required: "Enter Postal Code."
                }
            },
            // errorPlacement: function(error, element) {
                // Display one error message for both fields
                // if (element.attr("name") === "postal_code" || element.attr("name") === "category") {
                //     $("#error-message").html(error);  // Append error message to the error container
                // }
            // },
            // success: function(label) {
            submitHandler: function (form) {

                getValueForQuote();
                // return false;
                // Remove error only when at least one field is filled
                // if ($("#postal-code").val() !== "" || $("#category").val() !== null) {
                //     $("#error-message").empty(); // Remove error message
                //     $("input[name='postal_code'], select[name='category']").removeClass("error"); // Remove error class from postal code and category fields
                // }
            },
            invalidHandler: function(event, validator) {
                // Show error message if the form is invalid
                // $("#error-message").show();
            }
        });
    });



    $("#postal-code").focusout(function () {
        addSpace(this);
        function addSpace(element) {
            let val = $(element).val().split(' ').join('');
            let finalVal = val.match(/.{1,3}/g).join(' ');
            $(element).val(finalVal); // Update the input box.
        }
    });

    $(document).on('keyup', '#postal-code', function() { 

        $(this).val($(this).val().toUpperCase());
        $(this).val().length >= 6 ? $("#postal-code").addClass("entered") : $("#postal-code").removeClass("entered");

        if($(this).val().length >= 3){
            clearTimeout(typingTimer);
            typingTimer = setTimeout(fetchCity, doneTypingInterval);
        }
    });
});

//mt-5

function fetchCity(){
    var adminAjaxUrl = $("#admin_ajax_url").val();
        var postalCode = $("#postal-code").val();
        var term = "Select a city";
        // lang == "en" ? (term = "Select a city") : (term = "Sélectionner la ville");
        var selectConstruct = '<option value="">' + term + "</option>";
        $.ajax({
            url: adminAjaxUrl,
            data: {action: "getCityByPostalcode",term: postalCode, type:'getOtherValues'},
            type: 'POST',
            success: function(result) {
                var d = result.data;
                console.log(d);

                $("#prov").val(d.province);
                        if (d.CityArray.length > 1) {

                            // $("#city-dropdown").html("");
                            for (var i = 0; i < d.CityArray.length; i++) {
                                selectConstruct += "<option value=\"" + (d.CityArray[i]) + "\">" + (d.CityArray[i]) + "</option>";
                            }
                            console.info(selectConstruct);
                            $("#place-city").addClass("hidden");
                            $("#city-dropdown").removeClass("hidden");
                            $("#city_selection").removeClass("removeafter");
                            $("#city_selection").attr("data-selection", "city-dropdown");
                            $("#city_selection").addClass("select-arrow-city");
                            $("#city-dropdown").empty().append(selectConstruct);
                        } 
                        else if(d.CityArray.length == 0){
                            $("#postal-code").addClass("error-outline")
                        }
                        else {
                            $("#place-city").removeClass("hidden");
                            $("#place-city").val(d.CityArray[0]);
                            $("#city-dropdown").addClass("hidden");
                            $("#city_selection").addClass("removeafter");
                            $("#city_selection").attr("data-selection", "place-city");
                            $("#place-city").prop("disabled", true);
                            $("#city_selection").removeClass("select-arrow");
                        }
                
            },
            error: function(response) {
                console.log(response);
                // Handle error
            }
        });
}




