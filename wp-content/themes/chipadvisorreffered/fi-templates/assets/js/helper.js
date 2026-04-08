function applyPopupAccessibility(e, elem) {
    restoreFocusTo = jQuery(e);
    elem = jQuery(elem);
    elem.siblings().attr("aria-hidden", "true");
    saveTabIndices(elem);
    elem.find("a")
        .first()[0]
        .focus();

    function saveTabIndices(elem) {
        tabIndices = [];
        var tabbables = jQuery("#inputs").find("a, button, input, select, textarea, [tabindex]");
        tabbables.each(function (i, e) {
            if (!jQuery.contains(elem[0], e)) {
                tabIndices.push({
                    elem: e,
                    tabIndex: jQuery(e).attr("tabindex"),
                });
                jQuery(e).attr("tabindex", "-1");
            }
        });
    }
}

function removePopupAccessibility(elem) {
    elem = jQuery(elem);
    elem.siblings().removeAttr("aria-hidden");
    restoreTabIndices();
    restoreFocusTo[0].focus();

    function restoreTabIndices() {
        tabIndices.forEach(function (e) {
            if (typeof e.tabIndex === "undefined") { jQuery(e.elem).removeAttr("tabindex"); }
            else { jQuery(e.elem).attr("tabindex", e.tabIndex); }
        });
    }
}

//popup functions
function openPopup(title, msg) {
    $("[data-info-popup] .popup-header")
        .children()
        .first()
        .text(title);
    $("[data-info-popup] .popup-content").html(msg);
    $("body").addClass("stop-scroll");
    $("[data-info-popup], .popup-blocker").removeClass("hidden");
}

function formatInput(format, val) {
    var lang = window.document.documentElement.lang.toLowerCase().indexOf("fr") >= 0 ? "fr" : "en";
    var _input = "";
    switch (format) {
        case "currency":
            _input = formatCurrency(val, { lang: lang, decPlaces: 2 });
            break;
        case "percent":
            _input = formatPercentage(val, { lang: lang, decPlaces: 2 });
            break;
        case "number":
            _input = formatNumber(parseNumber(val), { lang: lang, decPlaces: 2 });
            break;
        case "percent_round":
            _input = formatPercentage(val, { lang: lang, decPlaces: 0 });
            break;
        case "currency_round":
            _input = formatCurrency(val, { lang: lang, decPlaces: 0 });
            break;
        default:
            _input = parseNumber(val + "", { lang: lang, decPlaces: 2 });
    }
    return _input;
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

function postalCodeChecker(postalcode) {
    var postalcode = postalcode.replace(/\s/g, '');
    //console.log(postalcode);
    if (postalcode == null || postalcode == undefined || postalcode.length < 6) {
        return false;
    }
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

    if (!cont || postalcode.length != 6) {
        return false;
    } else{
        return true;
    }
}

function findCity(postalCode,asy=true) {
    $("#sec-1-quote-btn").prop('disabled',true);
    $("#place-city").val("");
    
    $("#post-code-error").hide();
    $("#fpost-code-error").hide();
    postalCodeFieldShowHide(2);            
    $("#city-dropdown").html("");    
    $("#fplace-city").val("");    
    $("#fcity-dropdown").html();

    // $("#fplace-city").val("");
    // $("#fcity-dropdown").empty();

    var lang = "en";
    var finder = postalCode[0] + postalCode[1] + postalCode[2];
    var foundedCity = [];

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
                $("#sec-1-quote-btn").removeAttr('disabled');
                jQuery("#prov").val(d.province);
                jQuery("#fprov").val(d.province);
                $("#post-code-error").hide();
                $("#fpost-code-error").hide();
                $("#fcity-dropdown-label").hide();
                $("#fplace-city-label").hide();

                if (d.CityArray.length > 1) {
                    $("#fplace-city").val("");    
                    for (var i = 0; i < d.CityArray.length; i++) {
                        selectConstruct += "<option value=\"" + (d.CityArray[i]) + "\">" + (d.CityArray[i]) + "</option>";
                    }

                    postalCodeFieldShowHide(1);
                    // jQuery("#place-city").addClass("hidden");
                    // jQuery("#city-dropdown").removeClass("hidden");
                    jQuery("#city_selection").removeClass("removeafter");
                    jQuery("#fcity_selection").removeClass("removeafter");
                    jQuery("#city_selection").attr("data-selection", "city-dropdown");
                    jQuery("#fcity_selection").attr("data-selection", "fcity-dropdown");

                    jQuery("#city_selection").addClass("select-arrow-city");
                    jQuery("#fcity_selection").addClass("select-arrow-city");
                    jQuery("#place-city-label").hide();
                    jQuery("#fplace-city-label").hide();
                    jQuery("#postal-code").removeClass('error');
                    jQuery("#fpostal-code").removeClass('error');
                    jQuery("#city-dropdown").empty().append(selectConstruct);
                    jQuery("#fcity-dropdown").empty().append(selectConstruct);



                    jQuery('#fcity-dropdown').removeClass("hidden");
                    jQuery('#fcity-dropdown').show();
                    jQuery('#fplace-city').addClass("hidden");
                    jQuery('#fplace-city').hide();

                    

                    const urlParams = new URLSearchParams(window.location.search);
                    var sessionData = sessionStorage.getItem("quickCalculatorDetails");
                    // Check if session data exists before parsing
                    var session = sessionData ? JSON.parse(sessionData) : null;

                    if (session?.randNumber && urlParams.get('quickCalculator') == session.randNumber) {
                        $("#city-dropdown").val(session.City);
                        $("#sec-1-quote-btn").click();
                        sessionStorage.removeItem("quickCalculatorDetails");
                        //scroll-section
                        $('html, body').animate({
                            scrollTop: $('#property-value-for-quote').offset().top
                        }, 1000);
                    }
                } 
                else if(d.CityArray.length == 0){
                    postalCodeFieldShowHide(2);
                    $("#fcity-dropdown").html();
                    // jQuery("#postal-code").addClass("error-outline")  //fcity-dropdown
                    jQuery('#fcity-dropdown').addClass("hidden");
                    jQuery('#fcity-dropdown').hide();
                    jQuery('#fplace-city').removeClass("hidden");
                    jQuery('#fplace-city').show();

                    //fcity-dropdown-label

                    jQuery('#post-code-error').show();
                    jQuery('#fpost-code-error').show(); 
                    
                    $("#fplace-city-label").show();
                    $("#fcity-dropdown-label").hide();


                    jQuery('#post-code-error').empty().html('Thank you. Your postal code is outside the region that HomeEquity Bank typically funds. Please contact your BDM.');
                    jQuery('#fplace-city-label').empty().html('Thank you. Your postal code is outside the region that HomeEquity Bank typically funds. Please contact your BDM.');
                }
                
                else {          
                    jQuery("#place-city").val(d.CityArray[0]);
                    jQuery("#fplace-city").val(d.CityArray[0]);
                    jQuery("#city_selection").addClass("removeafter");
                    jQuery("#fcity_selection").addClass("removeafter");
                    jQuery("#city_selection").attr("data-selection", "place-city");
                    jQuery("#fcity_selection").attr("data-selection", "fcity-dropdown");
                    jQuery("#place-city-label").hide();
                    jQuery("#fplace-city-label").hide();
                    jQuery("#postal-code").removeClass('error');
                    jQuery("#fpostal-code").removeClass('error');
                    jQuery("#place-city").removeClass('error');
                    jQuery("#fplace-city").removeClass('error');
                    jQuery("#city_selection").removeClass("select-arrow");
                    jQuery("#fcity_selection").removeClass("select-arrow");

                    jQuery('#fcity-dropdown').addClass("hidden");
                    jQuery('#fcity-dropdown').hide();
                    jQuery('#fplace-city').removeClass("hidden");
                    jQuery('#fplace-city').show();
                }
            }
        })
    } 
}


