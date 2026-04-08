__rmAmd = (function (__loader, __globals) {

    var define = __loader.define, defineAmd = __loader.defineAmd, require = __loader.require;
    define("jquery", function () { return { default: jQuery }; });
    define("createjs", function () { return { default: createjs }; });
    define("jspdf", function () { return { default: jsPDF }; });

    define("element_mapping.js", function (require, exports, module) {
        var elementMap = {
            financial_illustration_quote: {
                home_owner_1: {
                    age: "#age1",
                    gender: "#gender1",
                },
                home_owner_2: {
                    age: "#age2",
                    gender: "#gender2",
                },
                postal_code: "#postal-code",
                city_name: {
                    common_class: "city-input",
                    city_input: "#place-city",
                    city_dropdown: "#city-dropdown",
                },
                home_type: "#home-type",
                est_value_home_for_quote: "#property-value-for-quote",
                cal_button: "[data-btn-quote]",
                result_box: {
                    class: "#quote-result",
                    home_owner_1: {
                        age: "#result-owner1-age",
                        gender: "#result-owner1-gender",
                    },
                    home_owner_2: {
                        age: "#result-owner2-age",
                        gender: "#result-owner2-gender",
                    },
                    postal_code: "#result-postal-code",
                    city: "#result-city",
                    property_type: "#result-property-type",
                    property_value: "#result-property-value",
                    estimated_quote: "#result-est-quote",
                },
            },
            financial_illustration_calculator: {
                common_input_class: "[data-input-amt]",
                mortgage: "input[data-input-amt].mort-value",
                home_value: "input[data-input-amt].home-value",
                term_length: "#length-of-term",
                planned_advance: "input[data-input-plan-adv]",
                initial_advance: "input[data-input-init-adv]",
                interest_rates: "input[data-input-amt].term-value",
                home_year: ".slidecontainer input.home-year",
                home_apr: ".slidecontainer input.home-apr",
            },
            strings: {
                en: {
                    inYear: "In ___ Year",
                    inYears: "In ___ Years",
                    table: {
                        tabelTitle: "Home Equity Details",
                        tableHeading: [
                            "Year",
                            "Reverse Mortgage",
                            'Interest Rate <sup class="special-rate-sup">2</sup>',
                            "Accrued Annual Interest",
                            "Estimated End of Year Mortgage Balance",
                            "Estimated Future Home Value",
                            "Estimated Remaining Home Equity"],
                        tableHeadingIA: [
                            "Year",
                            "Reverse Mortgage",
                            'Interest Rate <sup class="special-rate-sup">2</sup>',
                            'Monthly amount',
                            'Planned Advanced</br>Interest Rate <sup class="planned-advance-sup">1</sup>',
                            "Accrued Annual Interest",
                            "Estimated End of Year Mortgage Balance",
                            "Estimated Future Home Value",
                            "Estimated Remaining Home Equity"],
                        tableFootNote:
                            "The remaining home equity is $0 because the client cannot have less than $0 equity, even though the reverse mortgage balance is greater than the home value.",
                        plannedAdvance:
                            "Planned advances are subject to the current variable interest rate, the initial advance amount is subject to the interest rate selected.",
                        specialRate:
                            "Special interest rates are subject to the selected term and will reset to the posted interest rate upon expiration of special interest rate term.",
                    },
                    popheading: {
                        info: "Info",
                        error: "Error!",
                    },
                    quote: {
                        age1: "Select Homeowner 1 Age.",
                        age2: "Select Homeowner 2 Age.",
                        gender1: "Select Homeowner 1 Gender.",
                        gender2: "Select Homeowner 2 Gender.",
                        postalCode: "Enter Postal Code.",
                        validPostalCode: "Enter a valid Postal Code.",
                        validPostalCode1: "Thank you. Your postal code is outside the region that HomeEquity Bank typically funds. Please contact your BDM.",
                        city: "Enter City/Town/Village.",
                        homeType: "Select Home Type.",
                        homeEquity: "Enter Estimated Home Value",
                        captcha: "Please select the checkbox in Captcha.",
                    },
                    calculator: {
                        mortgageAmount: "Enter Mortgage Amount.",
                        estHomeValue: "Enter Estimated Home Value",
                        interestRate: "Enter Interest Rate.",
                        term: "Select Term.",
                        advanceAmount: "Enter Advance Amount.",
                        numberYears: "Enter Number Years.",
                        appreciateRate: "Enter Home Appreciation Rate",
                        plannedAdvance: "Enter Planned Advance Amount.",
                        initAdvError: {
                            more: "Initial advance must be a minimum of $20,000",
                            less: "Initial advance must be less than reverse mortgage amount",
                        },
                        plannedAdvError: {
                            more: "Planned advances must be a minimum of $1,000 per month",
                            less:
                                "Planned Advance amount should be less than or equal to the Estimated Mortgage Amount minus the Initial Advance",
                        },
                    },
                    outOfRange: "$250,000 minimum home value required!",

                    outOfRange1: "The entered value is outside of the approved range. We lend up to a maximum of 55% of the home’s value",

                    selectTerm: "Select Term",
                    popUpErrors: {
                        firstName: {
                            required: "Enter First Name.",
                        },
                        lastName: {
                            required: "Enter Last Name.",
                        },
                        email: {
                            required: "Enter Email Address.",
                            wrongFormat: "Enter valid Email Address.",
                        },
                        phone: {
                            required: "Enter Phone Number.",
                            wrongFormat: "Enter valid Phone Number.",
                        },
                    },
                    notAvailable: "n/a",
                    upperBased: "Based",
                    lowerBased: "based",
                    ia: "Income Advantage",
                    max: "CHIP Max",
                    open: "CHIP Open",
                    chip: "CHIP",
                    api: {
                        loading: "Loading",
                        loadMessage: "Fetching the quote from HomeEquity Bank",
                    },
                    pdfNames: {
                        pdf1: "Reverse Mortgage Financial Illustration",
                        pdf2: "Reverse Mortgage Customized Financial Illustration",
                    },
                    graphAxisLabels: {
                        xAxis: "Year",
                    },
                },
                fr: {
                    inYear: "Dans ___ an",
                    inYears: "Dans ___ ans",
                    table: {
                        tabelTitle: "DÃ©tails sur la valeur nette de la propriÃ©tÃ©",
                        tableHeading: [
                            "AnnÃ©e",
                            "HypothÃ¨que inversÃ©e",
                            'Taux dâ€™intÃ©rÃªt <sup class="special-rate-sup">2</sup>',
                            "IntÃ©rÃªts annuels accumulÃ©s",
                            "Solde estimÃ© de lâ€™hypothÃ¨que Ã  la fin de lâ€™annÃ©e",
                            "Valeur future estimÃ©e de la rÃ©sidence",
                            "Valeur nette restante estimÃ©e de la rÃ©sidence"],
                        tableHeadingIA: [
                            "AnnÃ©e",
                            "HypothÃ¨que inversÃ©e",
                            'Taux dâ€™intÃ©rÃªt <sup class="special-rate-sup">2</sup>',
                            'Taux dâ€™intÃ©rÃªt des avances planifiÃ©es <sup class="planned-advance-sup">1</sup>',
                            "IntÃ©rÃªts annuels accumulÃ©s",
                            "Solde estimÃ© de lâ€™hypothÃ¨que Ã  la fin de lâ€™annÃ©e",
                            "Valeur future estimÃ©e de la rÃ©sidence",
                            "Valeur nette restante estimÃ©e de la rÃ©sidence"],
                        tableFootNote:
                            "La valeur nette restante de votre propriÃ©tÃ© est de 0 $ parce quâ€™elle ne peut pas Ãªtre infÃ©rieure 0 $, mÃªme si le solde de votre hypothÃ¨que inversÃ©e et des intÃ©rÃªts est plus Ã©levÃ© que la valeur de votre rÃ©sidence.",
                        plannedAdvance:
                            "Les avances planifiÃ©es sont soumises au taux dâ€™intÃ©rÃªt variable en vigueur et le montant de lâ€™avance initiale est soumis au taux dâ€™intÃ©rÃªt sÃ©lectionnÃ©.",
                        specialRate:
                            "Les taux dâ€™intÃ©rÃªt spÃ©ciaux dÃ©pendent du terme sÃ©lectionnÃ© et seront changÃ©s pour le taux dâ€™intÃ©rÃªt en vigueur Ã  lâ€™expiration du terme du taux dâ€™intÃ©rÃªt spÃ©cial.",
                    },
                    popheading: {
                        info: "Info",
                        error: "Erreur!",
                    },
                    quote: {
                        age1: "SÃ©lectionner lâ€™Ã¢ge du propriÃ©taire n<sup>o</sup> 1.",
                        age2: "SÃ©lectionner lâ€™Ã¢ge du propriÃ©taire n<sup>o</sup> 2.",
                        gender1: "SÃ©lectionner le sexe du propriÃ©taire n<sup>o</sup> 1.",
                        gender2: "SÃ©lectionner le sexe du propriÃ©taire n<sup>o</sup> 2.",
                        postalCode: "Entrer le code postal.",
                        validPostalCode: "Entrer un code postal valide.",
                        city: "Entrer la ville/le village/la municipalitÃ©.",
                        homeType: "SÃ©lectionner le type de propriÃ©tÃ©.",
                        homeEquity: "Entrer la valeur domiciliaire.",
                    },
                    calculator: {
                        mortgageAmount: "Entrer le montant de lâ€™hypothÃ¨que",
                        estHomeValue: "Entrer la valeur de la propriÃ©tÃ©",
                        interestRate: "Entrer le taux dâ€™intÃ©rÃªt",
                        term: "SÃ©lectionner le terme",
                        advanceAmount: "Entrer le montant de lâ€™avance initiale",
                        numberYears: "Entrer le nombre dâ€™annÃ©es",
                        appreciateRate: "Entrer le taux dâ€™apprÃ©ciation de la rÃ©sidence",
                        plannedAdvance: "Entrer le montant des avances planifiÃ©es",
                        initAdvError: {
                            more: "Lâ€™avance initiale doit Ãªtre dâ€™au moins 20 000 $",
                            less: "Lâ€™avance initiale doit Ãªtre dâ€™un montant infÃ©rieur Ã  celui de lâ€™hypothÃ¨que inversÃ©e",
                        },
                        plannedAdvError: {
                            more: "Les avances planifiÃ©es doivent Ãªtre dâ€™au moins 1 000 $ par mois ",
                            less:
                                "Le montant des avances planifiÃ©es doit Ãªtre infÃ©rieur ou Ã©gal au montant estimatif de lâ€™hypothÃ¨que moins celui de lâ€™avance initiale.",
                        },
                    },
                    outOfRange: "La valeur doit Ãªtre dâ€™au moins 250 000 $",
                    selectTerm: "SÃ©lectionner le terme",
                    popUpErrors: {
                        firstName: {
                            required: "Entrer le prÃ©nom",
                        },
                        lastName: {
                            required: "Entrer le nom de famille",
                        },
                        email: {
                            required: "Entrer lâ€™adresse courriel",
                            wrongFormat: "Entrer une adresse courriel valide",
                        },
                        phone: {
                            required: "Entrer un numÃ©ro de tÃ©lÃ©phone",
                            wrongFormat: "Entrer un numÃ©ro de tÃ©lÃ©phone valide",
                        },
                    },

                    notAvailable: "s.o.",
                    upperBased: "Selon",
                    lowerBased: "selon",
                    ia: "Rente Avantage",
                    max: "CHIP Max",
                    open: "CHIP Ouvert",
                    chip: "CHIP",
                    api: {
                        loading: "Chargement",
                        loadMessage: "RÃ©cupÃ©ration de lâ€™estimation auprÃ¨s de la Banque HomeEquity",
                    },
                    pdfNames: {
                        pdf1: "Illustration financiÃ¨re dâ€™une hypothÃ¨que inversÃ©e",
                        pdf2: "Illustration financiÃ¨re personnalisÃ©e dâ€™une hypothÃ¨que inversÃ©e",
                    },
                    graphAxisLabels: {
                        xAxis: "An",
                    },
                },
            },
        };


        Object.defineProperties(exports, {
            elementMap: { 'get': function () { return elementMap; }, enumerable: true }
        });
    });
    define("reverse_mortgage.js", function (require, exports, module) {
        var freq_compound = 2,
            compound_factor = 12,
            mort_increase = 0,
            feq_mort_increase = 5;

        var home = {
            value: 250000,
            apr_rate: 4,
            mort_amt: 100000,
            int_rate: 4.99,
            disp_yrs: 10,
        };

        var special_rate = 4.79;
        var term = 5;
        var posted_rate = 4.99;
        var consider_special = false;

        function initReverseMortgage(
            estimatedValueOfHome,
            mortgageAmount,
            homeApprecitionRate,
            timelineInYears,
            interestRate,
            specialInterestRate,
            specilTerm,
            considerSpecialRates
        ) {
            home.value = estimatedValueOfHome;
            home.apr_rate = homeApprecitionRate;
            home.mort_amt = mortgageAmount;
            home.int_rate = interestRate;
            home.disp_yrs = timelineInYears;
            special_rate = specialInterestRate;
            term = specilTerm;
            posted_rate = interestRate;
            consider_special = considerSpecialRates;
            //console.log(special_rate); 4.09
            return calcResult(home);
        }

        function calcResult(_home) {
            var eq_int_rate = 0;
            jQuery.extend(true, home, _home);
            var calc_result = [];

            for (var i = 0; i <= home.disp_yrs; i++) {
                var result = {
                    int_rate: 0,
                    eq_int_rate: 0,
                    acc_ann_int: 0,
                    mort_balance: 0,
                    est_home_val: 0,
                    est_home_equity: 0,
                    total_int: 0,
                    mort_amt: 0,
                };
                //console.log(term); NaN
                //console.log(consider_special); true
                //console.log(isNaN(term));
                if (isNaN(term)) {
                    term = 5;
                }
                else {
                    term = term;
                }
                if (i <= term && consider_special) {
                    home.int_rate = special_rate;
                }
                else {
                    home.int_rate = posted_rate;
                }
                if (i > 1 && (i % 5) - 1 == 0) {
                    home.int_rate += mort_increase;
                }

                result.int_rate = home.int_rate;
                //console.log(result.int_rate); 4.34
                result.eq_int_rate = home.int_rate / 2 + ((100 + home.int_rate / 2) * (home.int_rate / 2)) / 100;
                if (i > 0) {
                    result.mort_balance = Math.round(calc_result[i - 1].mort_balance * (1 + result.eq_int_rate / 100));
                    result.acc_ann_int = Math.round(result.mort_balance - calc_result[i - 1].mort_balance);
                    result.est_home_val = Math.round(calc_result[i - 1].est_home_val * (1 + home.apr_rate / 100));
                    result.total_int = Math.round(calc_result[i - 1]["total_int"] + result.acc_ann_int);
                } else {
                    result.mort_balance = Math.round(home.mort_amt);
                    result.est_home_val = Math.round(home.value);
                }
                result.est_home_equity =
                    result.est_home_val - result.mort_balance > 0 ? Math.round(result.est_home_val - result.mort_balance) : 0;
                result.mort_amt = Math.round(home.mort_amt);

                calc_result.push(result);
            }
            return calc_result;
        }



        Object.defineProperties(exports, {
            initReverseMortgage: { 'get': function () { return initReverseMortgage; }, enumerable: true }
        });
    });
    define("income_advantage.js", function (require, exports, module) {
        //property details
        var est_val_home = 700000;
        var mort_val = 350000;
        var home_apr = 4;
        var years = 10;
        var term = 5;

        //principla
        var intial_adv = 20000;
        var interest_init_adv = 5.09;
        var planned_adv = 1000;
        var interest_planned_adv = 4.79;
        var special_interest_planned_adv = 4.59;

        //config
        var monthly_calc = 12;
        var compound_calc = 2;
        var adv_factor = 0;
        var planned_factor = 0;
        var special_factor = 0;
        var consider_special = false;

        //intermediate calc ref
        var total_monthly_principal = [];
        var planned_adv_array = [];
        var acc_planned_adv = [];
        var period = [];
        var balance_begining_month = [];
        var monthly_int = [];
        var adv_balance = [];
        var adv_balance_int = [];

        //results
        var final_monthly_array = [];
        var final_adv_interest_array = [];
        var final_principal_array = [];
        var final_accured_annual_interest = [];
        var final_accumulated_interest_array = [];
        var final_EOY_mortgage_balance = [];
        var final_estimated_future_home_value = [];
        var final_estimated_remaining_home_equity = [];
        var final_balance_beginning_of_month = [];

        function initIncomeAdvantage(
            homeValue,
            mortgageValue,
            homeAprRate,
            Years,
            initalAdvance,
            initalAdvanceRate,
            plannedAdvance,
            initalPlannedRate,
            specialInterest,
            specialTerm,
            considerSpecial
        ) {
            //property details
            est_val_home = homeValue;
            mort_val = mortgageValue;
            home_apr = homeAprRate;
            years = Years;
            term = specialTerm;

            //principla
            intial_adv = initalAdvance;
            interest_init_adv = initalAdvanceRate;
            planned_adv = plannedAdvance;
            interest_planned_adv = initalPlannedRate;
            special_interest_planned_adv = specialInterest;

            //config
            adv_factor = factor(interest_init_adv).toFixed(6);
            adv_factor = parseFloat(adv_factor);
            planned_factor = factor(interest_planned_adv).toFixed(6);
            planned_factor = parseFloat(planned_factor);
            special_factor = factor(special_interest_planned_adv).toFixed(6);
            special_factor = parseFloat(special_factor);
            consider_special = considerSpecial;

            //intermediate calc ref
            total_monthly_principal = [];
            planned_adv_array = [];
            acc_planned_adv = [];
            period = [];
            balance_begining_month = [];
            monthly_int = [];
            adv_balance = [];
            adv_balance_int = [];

            //result
            final_monthly_array = [];
            final_monthly_array = [];
            final_adv_interest_array = [];
            final_principal_array = [];
            final_accured_annual_interest = [];
            final_accumulated_interest_array = [];
            final_EOY_mortgage_balance = [];
            final_estimated_future_home_value = [];
            final_estimated_remaining_home_equity = [];
            final_balance_beginning_of_month = [];

            total_monthly_principal.push([intial_adv]);
            planned_adv_array.push([0]);
            acc_planned_adv.push([0]);
            period.push([0]);
            balance_begining_month.push([0]);
            monthly_int.push([0]);
            adv_balance.push([intial_adv]);
            adv_balance_int.push([0]);

            final_monthly_array.push(0);
            final_adv_interest_array.push(0);
            final_principal_array.push(intial_adv);
            final_accured_annual_interest.push(0);
            final_accumulated_interest_array.push(0);
            final_EOY_mortgage_balance.push(intial_adv);
            final_estimated_future_home_value.push(est_val_home);
            final_estimated_remaining_home_equity.push(Math.abs(est_val_home - intial_adv));
            final_balance_beginning_of_month.push(0);

            for (var i = 0; i < years; i++) {
                calculateTotalMonthlyPrincipal(i);
            }

            return resultJsonForMapandTable();
        }

        function resultJsonForMapandTable() {
            var finalResult = [];
            for (var i = 0; i <= years; i++) {
                var result = {
                    year: 0,
                    mort_amt: 0,
                    int_rate: interest_init_adv,
                    planned_advance_rate: interest_planned_adv,
                    acc_ann_int: 0,
                    mort_balance: 0,
                    est_home_val: 0,
                    est_home_equity: 0,
                };
                result.year = i;
                result.mort_amt = Math.round(final_principal_array[i]);
                if (isNaN(term)) {
                    term = 5;
                }
                else {
                    term = term;
                }
                if (i <= term && consider_special) {
                    result.int_rate = special_interest_planned_adv;
                } else {
                    result.int_rate = interest_init_adv;
                }
                result.est_home_val = Math.round(final_estimated_future_home_value[i]);
                result.acc_ann_int = Math.round(final_accured_annual_interest[i]);
                result.mort_balance = Math.round(final_EOY_mortgage_balance[i]);
                result.est_home_equity =
                    Math.round(final_estimated_remaining_home_equity[i]) > 0
                        ? Math.round(final_estimated_remaining_home_equity[i])
                        : 0;
                finalResult.push(result);
            }
            return finalResult;
        }

        function calculateTotalMonthlyPrincipal(year) {
            var tempTotalMonthlyPrincipal = 0;
            var tempbalanceBeginningOfMonth = 0;
            var tempAdvanceBalance = 0;
            if (year == 0) {
                for (var i = 0; i < monthly_calc; i++) {
                    //period addition
                    period[year].push(period[year][i] + 1);
                    //calculate total monthly principal
                    if (total_monthly_principal[year][i] + planned_adv > mort_val) {
                        tempTotalMonthlyPrincipal = toFixedAndParse(mort_val);
                        total_monthly_principal[year].push(toFixedAndParse(mort_val));
                    } else {
                        tempTotalMonthlyPrincipal = toFixedAndParse(total_monthly_principal[year][i] + planned_adv);
                        total_monthly_principal[year].push(toFixedAndParse(total_monthly_principal[year][i] + planned_adv));
                    }
                    //calculate planned advance
                    planned_adv_array[year].push(toFixedAndParse(total_monthly_principal[year][i] - tempTotalMonthlyPrincipal));
                    //calculate accumulated planned advance
                    acc_planned_adv[year].push(
                        toFixedAndParse(
                            acc_planned_adv[year][i] + (total_monthly_principal[year][i] - tempTotalMonthlyPrincipal)
                        )
                    );
                    //calculate balance begining of month
                    tempbalanceBeginningOfMonth = toFixedAndParse(
                        balance_begining_month[year][i] +
                        monthly_int[year][i] +
                        (total_monthly_principal[year][i] - tempTotalMonthlyPrincipal)
                    );
                    balance_begining_month[year].push(
                        toFixedAndParse(
                            balance_begining_month[year][i] +
                            monthly_int[year][i] +
                            (total_monthly_principal[year][i] - tempTotalMonthlyPrincipal)
                        )
                    );

                    //calculate monthly interest
                    monthly_int[year].push(toFixedAndParse(tempbalanceBeginningOfMonth * planned_factor));

                    //calculate advance balance
                    tempAdvanceBalance = toFixedAndParse(adv_balance[year][i] + adv_balance_int[year][i]);
                    adv_balance[year].push(toFixedAndParse(adv_balance[year][i] + adv_balance_int[year][i]));
                    //calculate advance interest
                    if (year < term && consider_special) {
                        adv_balance_int[year].push(toFixedAndParse(tempAdvanceBalance * special_factor));
                    } else {
                        adv_balance_int[year].push(toFixedAndParse(tempAdvanceBalance * adv_factor));
                    }
                }
                final_monthly_array.push(toFixedAndParse(final_monthly_array[year] + sumTheArray(monthly_int[year])));
                final_balance_beginning_of_month.push(
                    toFixedAndParse(
                        Math.abs(acc_planned_adv[year][acc_planned_adv[year].length - 1]) +
                        (final_monthly_array[year] + sumTheArray(monthly_int[year]))
                    )
                );
                final_adv_interest_array.push(toFixedAndParse(sumTheArray(adv_balance_int[year])));
                final_principal_array.push(
                    toFixedAndParse(total_monthly_principal[year][total_monthly_principal[year].length - 1])
                );
                final_accured_annual_interest.push(
                    toFixedAndParse(
                        final_monthly_array[final_monthly_array.length - 1] +
                        final_adv_interest_array[final_adv_interest_array.length - 1]
                    )
                );
                final_accumulated_interest_array.push(
                    toFixedAndParse(
                        final_accured_annual_interest[final_accured_annual_interest.length - 1] +
                        final_accumulated_interest_array[final_accumulated_interest_array.length - 1]
                    )
                );
                final_EOY_mortgage_balance.push(
                    toFixedAndParse(
                        final_accumulated_interest_array[final_accumulated_interest_array.length - 1] +
                        final_principal_array[final_principal_array.length - 1]
                    )
                );
                final_estimated_future_home_value.push(
                    toFixedAndParse(
                        final_estimated_future_home_value[final_estimated_future_home_value.length - 1] * (1 + home_apr / 100)
                    )
                );
                final_estimated_remaining_home_equity.push(
                    toFixedAndParse(
                        final_estimated_future_home_value[final_estimated_future_home_value.length - 1] -
                        final_EOY_mortgage_balance[final_EOY_mortgage_balance.length - 1]
                    )
                );
            } else {
                total_monthly_principal.push([]);
                planned_adv_array.push([]);
                acc_planned_adv.push([]);
                period.push([]);
                balance_begining_month.push([]);
                monthly_int.push([]);
                adv_balance.push([]);
                adv_balance_int.push([]);
                for (var i = -1; i < monthly_calc - 1; i++) {
                    if (i == -1) {
                        //period addition
                        period[year].push(period[year - 1][period[year - 1].length - 1] + 1);
                        //calculate total monthly principal
                        if (
                            total_monthly_principal[year - 1][total_monthly_principal[year - 1].length - 1] + planned_adv >
                            mort_val
                        ) {
                            tempTotalMonthlyPrincipal = mort_val;
                            total_monthly_principal[year].push(toFixedAndParse(mort_val));
                        } else {
                            tempTotalMonthlyPrincipal = toFixedAndParse(
                                total_monthly_principal[year - 1][total_monthly_principal[year - 1].length - 1] + planned_adv
                            );
                            total_monthly_principal[year].push(
                                toFixedAndParse(
                                    total_monthly_principal[year - 1][total_monthly_principal[year - 1].length - 1] +
                                    planned_adv
                                )
                            );
                        }
                        //calculate planned advance
                        planned_adv_array[year].push(
                            toFixedAndParse(
                                total_monthly_principal[year][i + 1] -
                                total_monthly_principal[year - 1][total_monthly_principal[year - 1].length - 1]
                            )
                        );
                        //calculate accumulated planned advance
                        acc_planned_adv[year].push(
                            toFixedAndParse(
                                Math.abs(planned_adv_array[year][i + 1]) +
                                Math.abs(acc_planned_adv[year - 1][acc_planned_adv[year - 1].length - 1])
                            )
                        );
                        //calculate balance begining of month
                        tempbalanceBeginningOfMonth = toFixedAndParse(
                            planned_adv_array[year][i + 1] +
                            final_balance_beginning_of_month[final_balance_beginning_of_month.length - 1]
                        );

                        balance_begining_month[year].push(
                            toFixedAndParse(
                                planned_adv_array[year][i + 1] +
                                final_balance_beginning_of_month[final_balance_beginning_of_month.length - 1]
                            )
                        );
                        //calculate monthly interest
                        monthly_int[year].push(toFixedAndParse(tempbalanceBeginningOfMonth * planned_factor));

                        //calculate advance balance
                        tempAdvanceBalance = toFixedAndParse(
                            adv_balance[year - 1][0] + final_adv_interest_array[final_adv_interest_array.length - 1]
                        );
                        adv_balance[year].push(
                            toFixedAndParse(
                                adv_balance[year - 1][0] + final_adv_interest_array[final_adv_interest_array.length - 1]
                            )
                        );
                        if (year < term && consider_special) {
                            adv_balance_int[year].push(toFixedAndParse(tempAdvanceBalance * special_factor));
                        } else {
                            adv_balance_int[year].push(toFixedAndParse(tempAdvanceBalance * adv_factor));
                        }
                    } else {
                        //period addition
                        period[year].push(period[year][i] + 1);
                        //calculate total monthly principal
                        if (total_monthly_principal[year][i] + planned_adv > mort_val) {
                            tempTotalMonthlyPrincipal = mort_val;
                            total_monthly_principal[year].push(toFixedAndParse(mort_val));
                        } else {
                            tempTotalMonthlyPrincipal = toFixedAndParse(total_monthly_principal[year][i] + planned_adv);
                            total_monthly_principal[year].push(toFixedAndParse(total_monthly_principal[year][i] + planned_adv));
                        }
                        //calculate planned advance
                        planned_adv_array[year].push(
                            toFixedAndParse(Math.abs(total_monthly_principal[year][i] - tempTotalMonthlyPrincipal))
                        );
                        //calculate accumulated planned advance
                        acc_planned_adv[year].push(
                            toFixedAndParse(
                                acc_planned_adv[year][i] + (tempTotalMonthlyPrincipal - total_monthly_principal[year][i])
                            )
                        );
                        //calculate balance begining of month
                        tempbalanceBeginningOfMonth = toFixedAndParse(
                            balance_begining_month[year][i] +
                            monthly_int[year][i] +
                            (tempTotalMonthlyPrincipal - total_monthly_principal[year][i])
                        );
                        balance_begining_month[year].push(
                            toFixedAndParse(
                                balance_begining_month[year][i] +
                                monthly_int[year][i] +
                                (tempTotalMonthlyPrincipal - total_monthly_principal[year][i])
                            )
                        );
                        //calculate monthly interest
                        monthly_int[year].push(toFixedAndParse(tempbalanceBeginningOfMonth * planned_factor));

                        //calculate advance balance
                        tempAdvanceBalance = toFixedAndParse(adv_balance[year][i] + adv_balance_int[year][i]);
                        adv_balance[year].push(toFixedAndParse(adv_balance[year][i] + adv_balance_int[year][i]));
                        if (year < term && consider_special) {
                            adv_balance_int[year].push(toFixedAndParse(tempAdvanceBalance * special_factor));
                        } else {
                            adv_balance_int[year].push(toFixedAndParse(tempAdvanceBalance * adv_factor));
                        }
                    }
                }

                final_monthly_array.push(toFixedAndParse(final_monthly_array[year] + sumTheArray(monthly_int[year])));
                final_balance_beginning_of_month.push(
                    toFixedAndParse(
                        Math.abs(acc_planned_adv[year][acc_planned_adv[year].length - 1]) +
                        (final_monthly_array[year] + sumTheArray(monthly_int[year]))
                    )
                );
                final_adv_interest_array.push(toFixedAndParse(sumTheArray(adv_balance_int[year])));
                final_principal_array.push(
                    toFixedAndParse(total_monthly_principal[year][total_monthly_principal[year].length - 1])
                );
                final_accured_annual_interest.push(
                    toFixedAndParse(
                        sumTheArray(monthly_int[year]) + final_adv_interest_array[final_adv_interest_array.length - 1]
                    )
                );
                final_accumulated_interest_array.push(
                    toFixedAndParse(
                        final_accured_annual_interest[final_accured_annual_interest.length - 1] +
                        final_accumulated_interest_array[final_accumulated_interest_array.length - 1]
                    )
                );
                final_EOY_mortgage_balance.push(
                    toFixedAndParse(
                        final_accumulated_interest_array[final_accumulated_interest_array.length - 1] +
                        final_principal_array[final_principal_array.length - 1]
                    )
                );
                final_estimated_future_home_value.push(
                    toFixedAndParse(
                        final_estimated_future_home_value[final_estimated_future_home_value.length - 1] * (1 + home_apr / 100)
                    )
                );
                final_estimated_remaining_home_equity.push(
                    toFixedAndParse(
                        final_estimated_future_home_value[final_estimated_future_home_value.length - 1] -
                        final_EOY_mortgage_balance[final_EOY_mortgage_balance.length - 1]
                    )
                );
            }
        }

        function factor(interestRate) {
            interestRate = interestRate / 100;
            return Math.pow(1 + interestRate / compound_calc, compound_calc / monthly_calc) - 1;
        }

        function sumTheArray(refArray) {
            var sum = 0;
            for (var i = 0; i < refArray.length; i++) {
                sum += Math.abs(refArray[i]);
            }
            return Math.round(sum);
        }

        function toFixedAndParse(number) {
            number = parseFloat(number);
            number = number.toFixed(2);
            number = parseFloat(number);
            return number;
        }

        // console.log(
        //   initIncomeAdvantage(
        //     700000,
        //     50800,
        //     4,
        //     5,
        //     20000,
        //     4.89,
        //     1000,
        //     4.79,
        //     4.59,
        //     3,
        //     true
        //   )
        // );



        Object.defineProperties(exports, {
            initIncomeAdvantage: { 'get': function () { return initIncomeAdvantage; }, enumerable: true }
        });
    });
    define("validator.js", function (require, exports, module) {
        var helper = require("./helper")

        //Validate all the user inputs
        function validateInputs(evt, minMax, formatAlways) {
            var $this = evt.target;
            var $thisValue = helper.formatInput("", $this.value);
            var _ref = false;
            if ($this.dataset.format != undefined && $thisValue != null) {
                if (minMax) {
                    if ($thisValue > helper.formatInput("", $this.dataset.max)) {
                        // $this.classList.add("error-outline");
                        $this.value = $this.dataset.max;
                        _ref = true;
                    } else if ($thisValue < helper.formatInput("", $this.dataset.min)) {
                        // $this.classList.add("error-outline");
                        $this.value = $this.dataset.min;
                        _ref = true;
                    } else {
                        $this.classList.remove("error-outline");
                    }
                }
            } else if ($thisValue == null) {
                // $this.classList.add("error-outline");
                $this.value = $this.dataset.min;
                _ref = true;
            }
            if ($this.dataset.format === "months") {
                var month = helper.formatInput("number", $this.value);
                $this.value = parseFloat(month).toFixed(0);
            } else {
                if (_ref) {
                    $this.value = helper.formatInput($this.dataset.format, $this.value);
                }
            }
            if (formatAlways) {
                $this.value = helper.formatInput($this.dataset.format, $this.value);
            }
            return _ref;
        }

        function findErrorClass(element) {
            var children = element.parentElement;
            while (!children.classList.contains("input-only")) {
                children = children.parentElement;
            }
            while (!children.classList.contains("error")) {
                children = children.nextElementSibling;
            }
            return children;
        }



        Object.defineProperties(exports, {
            validateInputs: { 'get': function () { return validateInputs; }, enumerable: true }
        });
    });
    define("helper.js", function (require, exports, module) {
        var rmlibrary_formatting = require("@rmlibrary/formatting")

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
            jQuery("[data-info-popup] .popup-header")
                .children()
                .first()
                .text(title);
            jQuery("[data-info-popup] .popup-content").html(msg);
            jQuery("body").addClass("stop-scroll");
            jQuery("[data-info-popup], .popup-blocker").removeClass("hidden");
        }
        // function parseNum(n) {
        //     var str,
        //         negative = "",
        //         decimalIndex,
        //         decimalSeparator = ".";

        //     if (n === null || typeof n === "undefined") return null;
        //     if (typeof n === "number") return n;

        //     str = n.toString();

        //     //strips everything except numbers, negative signs and the decimal separator
        //     str = str.replace(new RegExp("[^0-9-\\" + decimalSeparator + "]", "g"), "");

        //     //strips negative signs, but remembers if the number was negative
        //     if (str[0] === "-") {
        //         negative = "-";
        //     }
        //     str = str.replace(/\-/g, "");
        //     if (str.length === 0) return null;

        //     //takes the first decimal place as the intended one, removes all others, converts it to a proper decimal place
        //     decimalIndex = str.indexOf(decimalSeparator);
        //     str = str.replace(new RegExp("\\" + decimalSeparator, "g"), "");
        //     if (decimalIndex >= 0) {
        //         str = str.substr(0, decimalIndex) + "." + str.substr(decimalIndex);
        //     }

        //     //reapplies the negative sign (if it was present at the start)
        //     str = negative + str;

        //     if (isNaN(parseFloat(str))) {
        //         return null;
        //     } else {
        //         return parseFloat(parseFloat(str).toFixed(2));
        //     }
        // }

        function formatInput(format, val) {
            var lang = window.document.documentElement.lang.toLowerCase().indexOf("fr") >= 0 ? "fr" : "en";
            var _input = "";
            switch (format) {
                case "currency":
                    _input = rmlibrary_formatting.formatCurrency(val, { lang: lang, decPlaces: 2 });
                    break;
                case "percent":
                    _input = rmlibrary_formatting.formatPercentage(val, { lang: lang, decPlaces: 2 });
                    break;
                case "number":
                    _input = rmlibrary_formatting.formatNumber(rmlibrary_formatting.parseNumber(val), { lang: lang, decPlaces: 2 });
                    break;
                case "percent_round":
                    _input = rmlibrary_formatting.formatPercentage(val, { lang: lang, decPlaces: 0 });
                    break;
                case "currency_round":
                    _input = rmlibrary_formatting.formatCurrency(val, { lang: lang, decPlaces: 0 });
                    break;
                default:
                    _input = rmlibrary_formatting.parseNumber(val + "", { lang: lang, decPlaces: 2 });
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
            jQuery("#post-code-error").hide();
            postalCodeFieldShowHide(2);            
            jQuery("#city-dropdown").html("");           
            var lang = window.document.documentElement.lang.toLowerCase().indexOf("fr") >= 0 ? "fr" : "en";

            var finder = postalCode[0] + postalCode[1] + postalCode[2];
            var foundedCity = [];

            var term = "";
            lang == "en" ? (term = "Select a city") : (term = "SÃ©lectionner la ville");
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
                        jQuery("#post-code-error").hide();
                        if (d.CityArray.length > 1) {
                           
                            for (var i = 0; i < d.CityArray.length; i++) {
                                selectConstruct += "<option value=\"" + (d.CityArray[i]) + "\">" + (d.CityArray[i]) + "</option>";
                            }

                            postalCodeFieldShowHide(1);
                            // jQuery("#place-city").addClass("hidden");
                            // jQuery("#city-dropdown").removeClass("hidden");
                            jQuery("#city_selection").removeClass("removeafter");
                            jQuery("#city_selection").attr("data-selection", "city-dropdown");
                            jQuery("#city_selection").addClass("select-arrow-city");
                            jQuery("#place-city-label").hide();
                            jQuery("#postal-code").removeClass('error');
                            jQuery("#city-dropdown").empty().append(selectConstruct);
                        } 
                        else if(d.CityArray.length == 0){
                            postalCodeFieldShowHide(2);
                            // jQuery("#postal-code").addClass("error-outline")
                            jQuery('#post-code-error').show();
                            jQuery('#post-code-error').empty().html('Thank you. Your postal code is outside the region that HomeEquity Bank typically funds. Please contact your BDM.');
                        }
                        
                        else {             
                                        
                            // jQuery("#place-city").removeClass("hidden");
                            // jQuery("#city-dropdown").addClass("hidden");
                            jQuery("#place-city").val(d.CityArray[0]);                            
                            jQuery("#city_selection").addClass("removeafter");
                            jQuery("#city_selection").attr("data-selection", "place-city");
                            jQuery("#place-city-label").hide();
                            jQuery("#postal-code").removeClass('error');
                            jQuery("#place-city").removeClass('error');
                            jQuery("#city_selection").removeClass("select-arrow");
                        }
                    }
                })
               
               
            } else {
                //show error
            }
            // city-dropdown place-city
        }



        Object.defineProperties(exports, {
            findCity: { 'get': function () { return findCity; }, enumerable: true },
            formatInput: { 'get': function () { return formatInput; }, enumerable: true },
            postalFormatChecker: { 'get': function () { return postalFormatChecker; }, enumerable: true },
            postalCodeChecker: { 'get': function () { return postalCodeChecker; }, enumerable: true },
            openPopup: { 'get': function () { return openPopup; }, enumerable: true },
            applyPopupAccessibility: { 'get': function () { return applyPopupAccessibility; }, enumerable: true },
            removePopupAccessibility: { 'get': function () { return removePopupAccessibility; }, enumerable: true }
        });
    });
    define("graph.js", function (require, exports, module) {
        var rmlibrary_graph = require("@rmlibrary/graph")
        var rmlibrary_formatting = require("@rmlibrary/formatting")
        var jquery = require("jquery")

        var black = "#000000";
        var yellow = "#fcdd04";
        var green = "#79c691";
        var blue = "#00414d";
        var lang = window.document.documentElement.lang.toLowerCase().indexOf("fr") >= 0 ? "fr" : "en";
        function formatLargeCurrency(amount) {
            var formattedAmount = null;

            if (amount >= 1000000000) {
                var normalizedAmount = amount / 1000000000;
                var decimals = normalizedAmount % 1 !== 0 ? 1 : 0;
                if (lang === "en") {
                    formattedAmount = (rmlibrary_formatting.formatCurrency(normalizedAmount, { lang: lang, decPlaces: decimals })) + "b";
                } else if (lang === "fr") {
                    var currencySymbol = "B$";
                    formattedAmount = "" + (rmlibrary_formatting.formatCurrency(normalizedAmount, {
                        lang: lang,
                        decPlaces: decimals,
                        currencySymbol: currencySymbol,
                    }));
                }
            } else if (amount >= 1000000) {
                var normalizedAmount$1 = amount / 1000000;
                var decimals$1 = normalizedAmount$1 % 1 !== 0 ? 1 : 0;
                if (lang === "en") {
                    formattedAmount = (rmlibrary_formatting.formatCurrency(normalizedAmount$1, { lang: lang, decPlaces: decimals$1 })) + "m";
                } else if (lang === "fr") {
                    var currencySymbol$1 = "M$";
                    formattedAmount = "" + (rmlibrary_formatting.formatCurrency(normalizedAmount$1, {
                        lang: lang,
                        decPlaces: decimals$1,
                        currencySymbol: currencySymbol$1,
                    }));
                }
            } else if (amount >= 10000) {
                if (lang === "en") {
                    formattedAmount = (rmlibrary_formatting.formatCurrency(amount / 1000, { lang: lang, decPlaces: 0 })) + "k";
                } else if (lang === "fr") {
                    var currencySymbol$2 = "k$";
                    formattedAmount = "" + (rmlibrary_formatting.formatCurrency(amount / 1000, {
                        lang: lang,
                        decPlaces: 0,
                        currencySymbol: currencySymbol$2,
                    }));
                }
            } else if (amount >= 1000) {
                var normalizedAmount$2 = amount / 1000;
                var decimals$2 = normalizedAmount$2 % 1 !== 0 ? 1 : 0;
                if (lang === "en") {
                    formattedAmount = (rmlibrary_formatting.formatCurrency(normalizedAmount$2, { lang: lang, decPlaces: decimals$2 })) + "k";
                } else if (lang === "fr") {
                    var currencySymbol$3 = "k$";
                    formattedAmount = "" + (rmlibrary_formatting.formatCurrency(normalizedAmount$2, {
                        lang: lang,
                        decPlaces: decimals$2,
                        currencySymbol: currencySymbol$3,
                    }));
                }
            } else {
                formattedAmount = rmlibrary_formatting.formatCurrency(amount, { lang: lang, decPlaces: 0 });
            }

            return formattedAmount;
        }

        function getReverseMortgageGraphCss() {
            var title = {
                colour: "transparent",
                font: "Open Sans",
                size: "0.8rem",
                weight: "normal",
                xLabelTextAlign: "center",
                xLabelTextVerticalAlign: "left",
                yLabelTextAlign: "center",
                yLabelTextHorizontalAlign: "center",
            };

            var numbers = {
                xFormat: function (number) { return number; },
                yFormat: function (number) { return formatLargeCurrency(number); },
                font: "Open Sans",
                size: 11 * devicePixelRatio,
                padding: {
                    xAxis: 5 * devicePixelRatio,
                    yAxis: 15 * devicePixelRatio,
                },
                xAxisWeight: "normal",
                yAxisWeight: "normal",
                colour: black,
            };

            var axisCss = {
                axisLineWidth: 1,
                axisLineColour: black,
                gridLineWidth: 0,
                gridLineColour: "transparent",
                title: title,
                numbers: numbers,
            };

            var padding = {
                left: 50 * devicePixelRatio,
                right: 20 * devicePixelRatio,
                top: 10 * devicePixelRatio,
                bottom: 40 * devicePixelRatio,
            };

            var canvasCss = {
                padding: padding,
                colour: "white",
            };

            var titleCss = {
                font: "Open Sans",
                weight: "bold",
                size: 22 * devicePixelRatio,
                colour: "transparent",
                textAlign: "center",
            };

            return {
                axisCss: axisCss,
                canvasCss: canvasCss,
                titleCss: titleCss,
            };
        }

        function getReverseMortgageGraphDataset(results, padding, isGraph) {
            function drawLabelBelowXAxis(ctx) {
                ctx.save();
                ctx.textAlign = "center";
                ctx.textBaseline = "bottom";
                isGraph
                    ? (ctx.font = "normal " + (25 * devicePixelRatio) + "px Open Sans")
                    : (ctx.font = "normal " + (14 * devicePixelRatio) + "px Open Sans");

                var xPos = padding.left + (ctx.canvas.width - padding.left - padding.right) / 2;
                var yPos = ctx.canvas.height - 5 * devicePixelRatio;
                if (lang == "en") { ctx.fillText("Year", xPos, yPos); }
                else if (lang == "fr") { ctx.fillText("AnnÃ©e", xPos, yPos); }

                ctx.restore();
            }

            var homeValuePoints = results.map(
                function (obj, i) {
                    return new rmlibrary_graph.Point(
                        i,
                        obj.est_home_val,
                        i === 0
                            ? function (ctx, x, y, width, height) {
                                drawLabelBelowXAxis(ctx);
                            }
                            : undefined
                    );
                }
            );
            var mortgageInterestPoints = results.map(function (obj, i) { return new rmlibrary_graph.Point(i, obj.mort_balance); });
            var reverseMortgagePoints = results.map(function (obj, i) { return new rmlibrary_graph.Point(i, obj.mort_amt); });

            var homeValueDataset = {
                css: {
                    width: 1,
                    colour: blue,
                    fillColour: blue,
                    points: {
                        size: 0,
                        colour: "transparent",
                    },
                },
                fill: true,
                smooth: true,
                name: "Home Value",
                points: homeValuePoints,
                type: "line",
            };

            var reverseMortgageInterestDataset = {
                css: {
                    width: 1,
                    colour: green,
                    fillColour: green,
                    points: {
                        size: 0,
                        colour: "transparent",
                    },
                },
                fill: true,
                smooth: true,
                name: "Reverse Mortgage + Interest",
                points: mortgageInterestPoints,
                type: "line",
            };

            var reverseMortgageDataset = {
                css: {
                    width: 1,
                    colour: yellow,
                    fillColour: yellow,
                    points: {
                        size: 0,
                        colour: "transparent",
                    },
                },
                fill: true,
                smooth: true,
                name: "Reverse Mortgage",
                points: reverseMortgagePoints,
                type: "line",
            };

            // const dashedLine = {
            //     css: {
            //         colour: "white",
            //         width: 2,
            //     },
            //     name: "Dashed Line",
            //     points: [new Point(results.length - 1, 0)], //TODO: Update point
            //     isHorizontal: false,
            //     dashLength: 7,
            //     dashSpaceLength: 5,
            //     type: "dashedLine",
            // };

            return [homeValueDataset, reverseMortgageInterestDataset, reverseMortgageDataset];
        }

        function getReverseMortgageGraphOptions(results) {
            var numPoints = results.length;
            var removeTicks = [0];

            for (var i = 1; i <= numPoints; i++) {
                if (i % 2 !== 0) {
                    removeTicks.push(i);
                }
            }
            var maxRange = 0;
            if (results[numPoints - 1].est_home_val > results[numPoints - 1].mort_balance) {
                maxRange = results[numPoints - 1].est_home_val;
            } else {
                maxRange = results[numPoints - 1].mort_balance;
            }

            var axisOptions = {
                xAxis: {
                    name: lang == "en" ? "Year" : "AnnÃ©e",
                    drawGridLines: false,
                    drawAxisLine: true,
                    range: [0, numPoints - 1],
                    ticks: numPoints,
                    removeTicks: removeTicks,
                },
                yAxis: {
                    name: "",
                    drawGridLines: false,
                    drawAxisLine: true,
                    range: [0, maxRange],
                    ticks: 4,
                },
            };

            var events = {
                hoverOn: function () { },
                hoverOff: function () { },
                clickOn: function () { },
                clickOff: function () { },
            };

            return {
                accessibilityTable: false,
                autoResize: false,
                axisOptions: axisOptions,
                events: events,
                pixelRatio: devicePixelRatio,
                title: "",
            };
        }

        //
        //New function for plotting curley bracket

        function maketheCurl(canvasID, x1, y1, x2, y2, LeftOrRight, widthofLine, colorofLine) {
            if (y1 > y2) { return; }
            var c = document.getElementById(canvasID);
            var ctx = c.getContext("2d");
            ctx.lineWidth = widthofLine;
            ctx.strokeStyle = colorofLine;
            var length = findtheLength(x1, y1, x2, y2);
            var parts = length / 5;
            var widthofLine = 0;
            var radiusofArc = parts / 4;
            var radiusofTriangle = radiusofArc;
            var widthofX = radiusofArc;
            var arrowPointX = 0;
            var arrowPointY = 0;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            if (LeftOrRight) {
                ctx.lineTo((x1 = x1 + 10), y1);
                ctx.arcTo((x1 = x1 + widthofX), y1, x1, (y1 = y1 + parts), radiusofArc);
                ctx.lineTo(x1, (y1 = y1 + parts));
                ctx.arcTo(x1, (y1 = y1 + parts / 2), (x1 = x1 + widthofX), y1, radiusofTriangle);
                arrowPointY = y1;
                arrowPointX = x1;
                ctx.arcTo((x1 = x1 - widthofX), y1, x1, (y1 = y1 + parts / 2), radiusofTriangle);
                ctx.lineTo(x1, (y1 = y1 + parts));
                ctx.arcTo(x1, (y1 = y1 + parts), (x1 = x1 - widthofX), y1, radiusofArc);
                ctx.lineTo((x1 = x1 - 10), y1);
                ctx.stroke();
            } else {
                ctx.arcTo((x1 = x1 - widthofX), y1, x1, (y1 = y1 + parts), radiusofArc);
                ctx.lineTo(x1, (y1 = y1 + parts));
                ctx.arcTo(x1, (y1 = y1 + parts / 2), (x1 = x1 - widthofX), y1, radiusofTriangle);
                arrowPointY = y1;
                arrowPointX = x1;
                ctx.arcTo((x1 = x1 + widthofX), y1, x1, (y1 = y1 + parts / 2), radiusofTriangle);
                ctx.lineTo(x1, (y1 = y1 + parts));
                ctx.arcTo(x1, (y1 = y1 + parts), (x1 = x1 + widthofX), y1, radiusofArc);
                ctx.stroke();
            }
            return { arrowPointY: arrowPointY, arrowPointX: arrowPointX };
        }
        function findtheLength(x1, y1, x2, y2) {
            var x = Math.pow(x2 - x1, 2);
            var y = Math.pow(y1 - y2, 2);
            var z = (x = y);
            var final = Math.sqrt(z);
            return final;
        }

        function getReverseMortgageGraphCssForPDF() {
            var title = {
                colour: "transparent",
                font: "Open Sans",
                size: "0.8rem",
                weight: "normal",
                xLabelTextAlign: "center",
                xLabelTextVerticalAlign: "left",
                yLabelTextAlign: "center",
                yLabelTextHorizontalAlign: "center",
            };

            var numbers = {
                xFormat: function (number) { return number; },
                yFormat: function (number) { return formatLargeCurrency(number); },
                font: "Open Sans",
                size: 20 * devicePixelRatio,
                padding: {
                    xAxis: 5 * devicePixelRatio,
                    yAxis: 15 * devicePixelRatio,
                },
                xAxisWeight: "normal",
                yAxisWeight: "normal",
                colour: black,
            };

            var axisCss = {
                axisLineWidth: 1,
                axisLineColour: black,
                gridLineWidth: 0,
                gridLineColour: "transparent",
                title: title,
                numbers: numbers,
            };

            var padding = {
                left: 100 * devicePixelRatio,
                right: 20 * devicePixelRatio,
                top: 10 * devicePixelRatio,
                bottom: 70 * devicePixelRatio,
            };

            var canvasCss = {
                padding: padding,
                colour: "white",
            };

            var titleCss = {
                font: "Open Sans",
                weight: "bold",
                size: 30 * devicePixelRatio,
                colour: "transparent",
                textAlign: "center",
            };

            return {
                axisCss: axisCss,
                canvasCss: canvasCss,
                titleCss: titleCss,
            };
        }



        Object.defineProperties(exports, {
            getReverseMortgageGraphCss: { 'get': function () { return getReverseMortgageGraphCss; }, enumerable: true },
            getReverseMortgageGraphDataset: { 'get': function () { return getReverseMortgageGraphDataset; }, enumerable: true },
            getReverseMortgageGraphOptions: { 'get': function () { return getReverseMortgageGraphOptions; }, enumerable: true },
            maketheCurl: { 'get': function () { return maketheCurl; }, enumerable: true },
            getReverseMortgageGraphCssForPDF: { 'get': function () { return getReverseMortgageGraphCssForPDF; }, enumerable: true }
        });
    });
    define("pdf.js", function (require, exports, module) {
        var rmlibrary_htmlpdf = require("@rmlibrary/html-pdf")

        var characterMap = [
            { pattern: /\u2011/g, replacement: "-" },
            { pattern: /\’/g, replacement: "'" } ];

        var lang = window.document.documentElement.lang.toLowerCase().indexOf("fr") >= 0 ? "fr" : "en";
        var pdfName = "";
        lang == "en"
            ? pdfName = "Reverse Mortgage Estimate"
            : pdfName = "Estimation hypothÃ©caire inversÃ©e";

        var pdf2Name = "detail-report";


        //Reverse Mortgage Estimate.pdf
        function generatePDFEstimation(){
            $("#spin-loader").show();
            $("#pdf-report1").show();

            // Binding the value of PDF section all places 
            var prod = '';
            if( $("#selected-prod").val() == 1)  prod = 'CHIP Reverse Mortgage';
            if( $("#selected-prod").val() == 2)  prod = 'Income Advantage';
            if( $("#selected-prod").val() == 3)  prod = 'CHIP Max';
            if( $("#selected-prod").val() == 4)  prod = 'CHIP Open';
            if( $("#selected-prod").val() == 0)  prod = '';


            // selected-product-intrest
            // selected-product-year

            //$(".option-table-content tr td.active.selected-chip-rate label span").text(); 7.79%
            //$(".option-table-content tr td.active.selected-chip-rate").parent().find('th').text() 

            var Term            = $(".option-table-content tr td.active.selected-chip-rate label span").text();
            var InterestRate    = $(".option-table-content tr td.active.selected-chip-rate").parent().find('th').text() ;
            var age1            = $("#age1").val();
            var gender1         = $("#gender1").val();
            var age2            = $("#age2").val();
            var gender2         = $("#gender2").val();
            var postalCode      = $("#postal-code").val();
            
            if( !isNullOrEmpty( $("#place-city").val() ) ){
                var city        = $("#place-city").val();
            }else if( !isNullOrEmpty( $("#city-dropdown").val() ) ) {
                var city        = $("#city-dropdown").val();
            }

            var homeType        = $("#home-type").val();

            //Estimated Home Value
            var HV             =  $("#property-value-for-quote").val();
            var EHV             = $('pdf-columns [data-pdf-value="mort"]').text();

            console.info('popopopooppp', $('[data-pdf-value="mort"]').text());
            $("#Estimated-Reverse-Mortgage-Amount-pdf").empty().html(" <p><strong> " + EHV + "</p></strong>");
            $("#Product-pdf").html(" <p><strong> "+ prod + " </p></strong>" );
            $("#Term-pdf").html(Term);
            $("#InterestRate-pdf").html(InterestRate);
            $("#age1-pdf").html(" <p><strong> "+age1 + " </p></strong>");
            $("#gender1-pdf").html(gender1);
            
            if(gender1 == 'f')
                $("#gender1-pdf").html('<p><strong> Female </p></strong>');
            if(gender1 == 'm')
                $("#gender1-pdf").html('<p><strong> Male </p></strong>');
            

            $("#PostalCode-pdf").html(postalCode);
            $("#city-pdf").html(city);
            $("#PropertyType-pdf").html( homeType );
            $("#HomeValue-pdf").html(HV);
            $("#hv-prod").html(EHV + " " + prod);

            if(age2 != ''){
                $(".homeowner1-optinal").show();

                if(gender2 == 'f')
                    $("#gender2-pdf").html('<p><strong> Female </p></strong>');
                if(gender2 == 'm')
                    $("#gender2-pdf").html('<p><strong> Male </p></strong>');
                
                $("#age2-pdf").html("<p><strong>" + age2 + "</p></strong>");
            }

            //Generating PDF 
            const { jsPDF } = window.jspdf;
            const pdf = new jsPDF('p', 'mm', 'a4');
            const source = document.getElementById('pdf-report1');

            pdf.html(source, {
                callback: function (pdf) {
                    pdf.save('Reverse Mortgage Estimate.pdf');
                    $("#spin-loader").hide();
                    // $("#pdf-report1").hide();
                },
                x: 0,              // Set to 0 to remove left margin
                y: 0,              // Set to 0 to remove top margin
                width: 210,        // Full width for A4 page (210mm)
                windowWidth: source.scrollWidth,  // Use the scrollWidth of the source element
                margin: [0, 0, 0, 0] // Remove all four margins (top, right, bottom, left)
            });
        }

        function isNullOrEmpty(value) {
            if (value == null || value == undefined || value == "") {
                return true;
            } else {
                return false;
            }
        }

            
        function isIpadScreen() {
            var screenWidth = window.screen.width;
            var screenHeight = window.screen.height;
            
            // List of common iPad screen dimensions
            var ipadScreens = [
                { width: 768, height: 1024 },  // iPad (Standard)
                { width: 810, height: 1080 }, // iPad Air
                { width: 834, height: 1112 }, // iPad Pro 10.5"
                { width: 834, height: 1194 }, // iPad Pro 11"
                { width: 1024, height: 1366 }, // iPad Pro 12.9"
                { width: 2388 , height: 1668 }, // iPad Pro 11"
            ];
            
            // Check if the current screen matches any known iPad dimensions
            return ipadScreens.some(screen => 
                (screen.width === screenWidth && screen.height === screenHeight) ||
                (screen.width === screenHeight && screen.height === screenWidth) // Account for landscape mode
            );
        }

        function difIpad(){

            //Ipad different
            var screenWidth = window.screen.width;
            var screenHeight = window.screen.height;
            
            // alert(window.screen.width);//834
            // alert(window.screen.height);//1210

            // List of common iPad screen dimensions
            var ipadScreenDiff = [
                { width: 834 , height: 1210 }, // iPad Pro 11"
                { width: 1032 , height: 1376 }, // iPad Pro 11"
            ];
            
            // Check if the current screen matches any known iPad dimensions
            return ipadScreenDiff.some(screen => 
                (screen.width === screenWidth && screen.height === screenHeight) ||
                (screen.width === screenHeight && screen.height === screenWidth) // Account for landscape mode
            );

        }
    

        function isMobileSafari() {

            var userAgent = navigator.userAgent;
            var isSafari = /^((?!chrome|crios|fxios|android|edg|opr).)*safari/i.test(userAgent) && !/CriOS|FxiOS|OPR|Edg/i.test(userAgent);
            var userAgent = navigator.userAgent || navigator.vendor || window.opera;
    
            // Check if the device is iPhone
            var isIphone = /iPhone/i.test(userAgent) ;            
        // difIpad();
            if(isIphone){
                if(isSafari){
                    return true;
                }
            }
            else if(isIpadScreen() || difIpad()){
                return true;
            }
            else{
                return false;
            }
        }

        function exportPDF(pdfName, pdf){
            // Function to split the large base64 string into chunks
                function chunkBase64(base64String, chunkSize) {
                    let chunks = [];
                    for (let i = 0; i < base64String.length; i += chunkSize) {
                        chunks.push(base64String.slice(i, i + chunkSize));
                    }
                    return chunks;
                }

                // Generate the PDF (this is an example from your provided code)
                // var pdf = rmlibrary_htmlpdf.default.generate(document.getElementById("client-pdf-content"), {
                //     characterMap: characterMap,
                //     selectorPrefix: "#client-pdf-content",
                // });

                // Get the base64 string from the PDF
                var base64PDF = pdf.doc.output("datauristring").split(",")[1]; // Get the base64 data part

                // Set chunk size to 1MB (or adjust as needed)
                var chunkSize = 1024 * 1024;
                var chunks = chunkBase64(base64PDF, chunkSize);

                // Function to send a chunk to the server
                function sendChunk(chunkData, chunkIndex) {
                    var formData = new FormData();
                    formData.append("pdfChunk", chunkData);
                    formData.append("chunkIndex", chunkIndex);
                    formData.append("totalChunks", chunks.length);
                    formData.append("action", 'chunks_pdf');
                    formData.append("pdfName", pdfName);
                    jQuery("#spin-loader").show();
                    $.ajax({
                        url: $("#admin_ajax_url").val(), // Replace with your actual server script
                        type: 'POST',
                        data: formData,
                        processData: false,
                        contentType: false,
                        success: function(response) {
                            console.log('Chunk ' + (chunkIndex + 1) + ' uploaded successfully.');

                            if (chunkIndex < chunks.length - 1) {
                                // Send the next chunk
                                sendChunk(chunks[chunkIndex + 1], chunkIndex + 1);
                            } else {
                                console.log("All chunks uploaded successfully.");
                                jQuery("#spin-loader").hide();

                                var pdfUrl = response.data.pdfUrl;
                                var userAgent = navigator.userAgent;
                                var isIphone = /iPhone/i.test(userAgent) ;            
                                var isSafari = /^((?!chrome|crios|fxios|android|edg|opr).)*safari/i.test(userAgent) && !/CriOS|FxiOS|OPR|Edg/i.test(userAgent);


                                if(isIphone){
                                    if(isSafari){
                                        jQuery("#downloadButton").attr('href',pdfUrl);
                                        jQuery("#down-pdf-popup").click();
                                    }else{
                                        window.open(pdfUrl);
                                        setTimeout(function(){
                                            delTmpPDFFiles(response.data.temp_folder);
                                        }, 130000);
                                    }
                                }
                                // else if(confirm("Are you sure you want to open PDF")){
                                    else if(    difIpad() || isIpadScreen()     ){

                                        jQuery("#downloadButton").attr('href',pdfUrl);
                                        jQuery("#down-pdf-popup").click();

                                            // var downloadLink = document.createElement("a");
                                            // downloadLink.href = pdfUrl; 
                                            // downloadLink.target = "_blank"; 
                                            // downloadLink.text = "download-repost"; 
                                            // downloadLink.download = pdfName;
                                            // document.body.appendChild(downloadLink);
                                            // downloadLink.click();
                                            // document.body.removeChild(downloadLink);
                                            setTimeout(function(){
                                                delTmpPDFFiles(response.data.temp_folder);
                                            }, 130000);
                                        }else{
                                            window.open(pdfUrl);
                                            setTimeout(function(){
                                                delTmpPDFFiles(response.data.temp_folder);
                                            }, 130000);
                                        } 
                                // }
                                // else{
                                //     delTmpPDFFiles(response.data.temp_folder);                                  
                                // }
                            }
                        },
                        error: function(xhr, status, error) {
                            jQuery("#spin-loader").hide();
                            console.error("Error uploading chunk", status, error);
                        }
                    });
                }
                // Start sending the first chunk
                sendChunk(chunks[0], 0);
        }
        function delTmpPDFFiles(temp){
            
            $.ajax({
                url: $("#admin_ajax_url").val(), // Replace with your actual server script
                type: 'POST',
                data: {
                    action: "remove_tmp_file_pdf",
                    files: temp
                },
                success: function(response) {
                    console.info(response);
                },
                error: function(xhr, status, error) {
                    console.error("Error removed chunk", status, error);
                }
            });
        }

        function generatePDF() {
            // Generate the PDF
                var pdf = rmlibrary_htmlpdf.default.generate(document.getElementById("client-pdf-content"), {
                    characterMap: characterMap,
                    selectorPrefix: "#client-pdf-content",
                });

                if(!isMobileSafari()){
                    pdf.doc.a11yMetadata(pdfName);
                    pdf.doc.save(pdfName + ".pdf");
                }else{
                    exportPDF(pdfName, pdf );
                }
                
        }       

        function generateSecondPDF(name) {
            var pdf2 = rmlibrary_htmlpdf.default.generate(jQuery(".pdf-container-fullreport #client-pdf-content")[0], {
                characterMap: characterMap,
                selectorPrefix: "#client-pdf-content",
            });
            // pdf2.doc.a11yMetadata(name);
            // pdf2.doc.save(name + ".pdf");
            // exportPDF( name, pdf2 );

            if(!isMobileSafari()){
                    pdf2.doc.a11yMetadata(name);
                    pdf2.doc.save(name + ".pdf");
                }else{
                    exportPDF(name, pdf2 );
                }
        }

        Object.defineProperties(exports, {
            generatePDF: { 'get': function () { return generatePDF; }, enumerable: true },
            generateSecondPDF: { 'get': function () { return generateSecondPDF; }, enumerable: true }
        });
    });
    define("main.js", function (require, exports, module) {
        var element_mapping = require("./element_mapping")
        var income_advantage = require("./income_advantage")
        var reverse_mortgage = require("./reverse_mortgage")
        var helper = require("./helper")
        var validator = require("./validator")
        var rmlibrary_graph = require("@rmlibrary/graph")
        var rmlibrary_formatting = require("@rmlibrary/formatting")
        var graph = require("./graph")
        var pdf = require("./pdf")


        function parseNumber(value) {
           // Remove all non-digit characters except for the decimal point
            value = value.replace(/[^0-9.]+/g, '');
            // Parse the cleaned string as a float
            return parseFloat(value);
        }

        jQuery(document).ready(function () {
            validatingSection1();
            var lang = "en";
            var parser = new DOMParser();
            var xmlDoc;
            var isSpeciaRate = true;
            var result = {
                isQuoteEligible: "False",
                isCHIPEligible: "False",
                isMaxEligible: "False",
                isOpenEligible: "False",
                isIncomeAdvantageEligible: "False",
                quoteAmount: "",
                maxAmount: "",
                openAmount: "",
                chipAmount: "",
                iaAmount: "",
            };
            var api_counter = 0;
            pageScroll(0);
            //variables
            var term_drop = {
                chip: "",
                chipmax: "",
                chipopen: "",
                ia: "",
            };
            var final_calculation = {
                mortgageAmount: 0,
                estHomeValue: 0,
                interestRate: 0,
                appreciateRate: 0,
                numberYears: 0,
                advanceAmount: 0,
                plannedAdvance: 0,
                term: "",
            };
            var quote_calculator = {
                age1: 0,
                gen1: "",
                age2: 0,
                gen2: "",
                postal_code: "",
                city: "",
                home_type: "",
                home_type_index: "",
                est_prop_value: "",
            };
            var _rates = {
                CHIP: {},
                CHIPMAX: {},
                CHIPOPEN: {},
                IA: {},
            };
            var income_advantage_initialrate = 0;
            var _rates_table = {
                max_row: 0,
                html_raw: "<tr></tr>",
                max_row_product: "CHIP",
            };
            var product_selection = {
                product_name: "",
                product_rate: 0,
                product_duration: "",
                property_value: 0,
                mort_min: 0,
                mort_max: 0,
                posted_rate: 0,
            };
            var data_quote_pdf = {
                product: "",
                term: "",
                "age-1": "",
                "age-2": "",
                "gender-1": "",
                "gender-2": "",
                "postal-code": "",
                city: "",
                "home-type": "",
                "est-home-type": "",
                mort: "",
                rates: "",
            };
            var data_final_pdf = {
                mortgageAmount: 0,
                estHomeValue: 0,
                interestRate: 0,
                appreciateRate: 0,
                numberYears: 0,
                advanceAmount: 0,
                plannedAdvance: 0,
                term: 0,
                value_calc: 0,
                mort_amt_calc: 0,
                int_amt_calc: 0,
                home_eqt_calc: 0,
                home_eqt: 0,
                chip_product: "",
            };
            var finalRes;
            var IsFinancialIllustration;
            function init() {
                var _urlParams = window.location.href.split("?")[1];
                if (window.location.href.indexOf("fi=") > 0) {
                    IsFinancialIllustration = _urlParams.split("fi=")[1].split("&")[0];
                }
                if (IsFinancialIllustration == "true") {
                    jQuery(".ELA-bubble").addClass("hidden");
                    jQuery(".calculator-section, .est-quote-table-row, [data-generate-pdf]").addClass("hidden");
                    jQuery(".section-2").removeClass("hidden");

                    // jQuery(".accordion-2").removeClass("hidden");

                }
            }

            jQuery("#downloadButton").on("click", function () {
                jQuery("#PDFDownloadPopup").modal('hide');
            });
            //data-btn-quote section 1 click
            jQuery(element_mapping.elementMap.financial_illustration_quote.cal_button).on("click", function () {

                if (isNullOrEmpty($("#city-dropdown").val()) && $("#place-city").val() == '') {
                    $("#place-city").addClass('error');
                    setTimeout(function(){  
                        $("#city-dropdown").addClass('error'); 
                        $("#place-city").addClass('error'); 
                        $("#place-city-label").show(); 
                    }, 300);
                }else{
                    $("#place-city").removeClass('error');
                    $("#city-dropdown").removeClass('error'); 
                    $("#place-city-label").hide();
                }
                //validateQuote
                // jQuery("#fi-calculator").valid();
                getValueForQuote();
                jQuery('#place-city').removeClass('error');
                jQuery(".accordion-2").addClass('hidden');
                jQuery(".accordion-3").addClass('hidden');
                jQuery(".accordion-4").addClass('hidden');
                // validatingSection1();
                var validFrm =  validateQuote();
                //var validFrm=validatingSection1();
                if(validFrm) {
                    jQuery('#label-property-value-for-quote').hide();
                    jQuery('#label-property-value-for-quote').html('');
                    getRatesAndQuoteAPICall();
                }                
            });

            jQuery("[data-start-btn]").on("click", function () {
                pageScroll(document.getElementsByClassName("page-container")[0].offsetTop);
            });
            jQuery("[data-get-FI]").on("click", function () {
                //jQuery("#length-of-term").attr("disabled", true);

                var accordion3 = true;

                if (IsFinancialIllustration == "true") {
                    product_selection.property_value = 700000;
                    product_selection.mort_min = 300000;
                    product_selection.mort_max = 345000;
                }
                if (
                    product_selection.product_rate != 0 &&
                    product_selection.product_duration != "" &&
                    product_selection.product_rate != ""
                ) {
                    if (product_selection.product_name !== element_mapping.elementMap.strings[lang].ia) {
                        jQuery(".income-advantage-only").addClass("hidden");
                        jQuery(element_mapping.elementMap.financial_illustration_calculator.mortgage).attr("data-min", 0);
                    } else {
                        jQuery(".income-advantage-only").removeClass("hidden");
                        jQuery(element_mapping.elementMap.financial_illustration_calculator.mortgage).attr("data-min", 21000);
                    }


                    jQuery(element_mapping.elementMap.financial_illustration_calculator.term_length).val(product_selection.product_duration);
                    jQuery(element_mapping.elementMap.financial_illustration_calculator.mortgage).attr(
                        "data-max",
                        helper.formatInput("", product_selection.property_value) * 0.55
                    );
                    var homeValue = product_selection.mort_max / 0.55;
                    homeValue < 250000 ? (homeValue = 250000) : "";
                    jQuery(element_mapping.elementMap.financial_illustration_calculator.home_value).attr("data-min", homeValue);
                    if (product_selection.product_name == element_mapping.elementMap.strings[lang].max) {
                        jQuery(element_mapping.elementMap.financial_illustration_calculator.mortgage).val(
                            helper.formatInput("currency", product_selection.mort_max)
                        );
                    } else {
                        jQuery(element_mapping.elementMap.financial_illustration_calculator.mortgage).val(
                            helper.formatInput("currency", product_selection.mort_min)
                        );
                    }
                    jQuery(element_mapping.elementMap.financial_illustration_calculator.home_value).val(
                        helper.formatInput("currency", product_selection.property_value)
                    );
                    jQuery(element_mapping.elementMap.financial_illustration_calculator.interest_rates).val(
                        helper.formatInput("percent", product_selection.product_rate)
                    );
                    console.log("element map");
                    console.log(element_mapping.elementMap);
                    console.log("mortgage"+helper.formatInput("", jQuery(element_mapping.elementMap.financial_illustration_calculator.mortgage).val()));
                    console.log("planned_advance"+helper.formatInput("", jQuery(element_mapping.elementMap.financial_illustration_calculator.planned_advance).val()));
                    jQuery(element_mapping.elementMap.financial_illustration_calculator.initial_advance).attr(
                        "data-max",
                        Math.round(
                            helper.formatInput("", jQuery(element_mapping.elementMap.financial_illustration_calculator.mortgage).val()) -
                            helper.formatInput("", jQuery(element_mapping.elementMap.financial_illustration_calculator.planned_advance).val())
                        )
                    );
                    jQuery(element_mapping.elementMap.financial_illustration_calculator.planned_advance).attr(
                        "data-max",
                        Math.round(helper.formatInput("", jQuery(".fetch-mort-value").val())) -
                        Math.round(helper.formatInput("", jQuery(element_mapping.elementMap.financial_illustration_calculator.initial_advance).val()))
                    );
                    jQuery(element_mapping.elementMap.financial_illustration_calculator.home_year).val(10);
                    jQuery(element_mapping.elementMap.financial_illustration_calculator.home_apr).val(helper.formatInput("percent_round", 3));
                    jQuery(".slidecontainer input[type='range'].home-apr").val(3);
                    jQuery(".section-financial-illustration").removeClass("hidden");
                    jQuery(".section-financial-illustration input").removeClass("error-outline");
                    pageScroll(document.getElementsByClassName("section-financial-illustration")[0].offsetTop);
                    jQuery(element_mapping.elementMap.financial_illustration_calculator.interest_rates).removeClass("value-changed");
                    jQuery("#custom-error-label").empty();
                    $(".accordion-3").show();
                    // jQuery(".circle-check").prop("checked", true);

                    // const $radioBtn = $('.circle-check');
                    // $radioBtn.prop("checked", false);
                    // Uncheck all radio buttons with class .circle-check
                        


                    
                } else {
                    // lang == "en"
                    //     ? helper.openPopup(
                    //         element_mapping.elementMap.strings[lang].popheading.info,
                    //         "Select an interest rate from the table to generate the Financial Illustration"
                    //     )
                    //     : helper.openPopup(
                    //         element_mapping.elementMap.strings[lang].popheading.info,
                    //         "SÃ©lectionner un taux dâ€™intÃ©rÃªt Ã  partir du tableau pour gÃ©nÃ©rer lâ€™illustration financiÃ¨re."
                    //     );
                    // helper.applyPopupAccessibility(this, jQuery("[data-info-popup]"));
                    // jQuery("#custom-error-label").empty();
                    jQuery("#custom-error-label").empty().show().append('<label id="err-select-product" for="select-product" class="error">Select an interest rate from the table to generate the Financial Illustration</label>');
                    
                    accordion3 = false;
                }
                
                if( accordion3 ){
                    jQuery(".accordion-2 button.accordion-button").click();

                    jQuery('html, body').animate({
                        scrollTop: jQuery('.rm-calculator').offset().top
                    }, 1000); 
                    


                    jQuery(".accordion-3").removeClass('hidden');
                    if($("#heading3 button").hasClass("collapsed")){
                    jQuery(".accordion-3 button.accordion-button").click();
                    }
                }
                else 
                    jQuery(".accordion-3").show().addClass('hidden');                
                    $(".rate-sheet-download-btn").attr('href', '#');
                    $(".fact-sheet-download-btn").attr('href', '#');
                    $(".brochure-sheet-download-btn").attr('href', '#');
                    $(".faq-sheet-download-btn").attr('href', '#');
                    
                if($("#selected-prod").val() > 0 ){

                    if($("#selected-prod").val() == 1){
                        $(".rate-sheet-download-btn").attr('href', $("#chip_reverse_mortgage-rate").val() );
                        $(".fact-sheet-download-btn").attr('href', $("#chip_reverse_mortgage-fact").val() );
                        $(".brochure-sheet-download-btn").attr('href', $("#chip_reverse_mortgage-brochure").val() );
                        $(".faq-sheet-download-btn").attr('href', $("#chip_reverse_mortgage-faq").val() );
                    }
                    if($("#selected-prod").val() == 2){
                        $(".rate-sheet-download-btn").attr('href', $("#income_advantage-rate").val() );
                        $(".fact-sheet-download-btn").attr('href', $("#income_advantage-fact").val() );
                        $(".brochure-sheet-download-btn").attr('href', $("#income_advantage-brochure").val() );
                        $(".faq-sheet-download-btn").attr('href', $("#income_advantage-faq").val() );
                    }
                    if($("#selected-prod").val() == 3){
                        $(".rate-sheet-download-btn").attr('href', $("#chip_max-rate").val() );
                        $(".fact-sheet-download-btn").attr('href', $("#chip_max-fact").val() );
                        $(".brochure-sheet-download-btn").attr('href', $("#chip_max-brochure").val() );
                        $(".faq-sheet-download-btn").attr('href', $("#chip_max-faq").val() );
                    }if($("#selected-prod").val() == 4){
                        $(".rate-sheet-download-btn").attr('href', $("#chip_open-rate").val() );
                        $(".fact-sheet-download-btn").attr('href', $("#chip_open-fact").val() );
                        $(".brochure-sheet-download-btn").attr('href', $("#chip_open-brochure").val() );
                        $(".faq-sheet-download-btn").attr('href', $("#chip_open-faq").val() );
                    }
                }
                setTimeout(function(){ $('.circle-check').prop('checked', false); }, 3000);
                
            });

            
            /**********'
             * !!GRAPH CODE BEGINS
             */

            jQuery(".handles").hide();
            jQuery(".graph-home-val").hide();

            var mapping;
            var graphMapping;
            var currentMappedPosition = null;
            var clicking = false;

            function mapXYPositions(dataset) {
                var homeValuePoints = dataset[0].points;
                var mortgageInterestPoints = dataset[1].points;
                var reverseMortgagePoints = dataset[2].points;

                var mapping = homeValuePoints.map(function (point, i) {
                    var intPoint = mortgageInterestPoints[i];
                    var mortPoint = reverseMortgagePoints[i];

                    return {
                        x: point.coords.xValOnGraph,
                        yHome: point.coords.yValOnGraph,
                        yInterest: intPoint.coords.yValOnGraph,
                        yMortgage: mortPoint.coords.yValOnGraph,
                        diff: point.y - intPoint.y,
                    };
                });

                return mapping;
            }

            function drawReverseMortgageGraph(results, justdraw) {
                if (justdraw === void 0) justdraw = false;

                var parentWidth = jQuery(".mobile-graph").is(":visible")
                    ? jQuery(".graph-handle-wrapper").width()
                    : jQuery(".graph").outerWidth();

                var canvas = jQuery("#mobile-graph").is(":visible") ? jQuery("#mobile-graph")[0] : jQuery("#desktop-graph")[0];
                var css = graph.getReverseMortgageGraphCss();
                var dataset = graph.getReverseMortgageGraphDataset(results, css.canvasCss.padding, false);
                var options = graph.getReverseMortgageGraphOptions(results);

                // const ctx = canvas.getContext("2d");
                canvas.width = parentWidth * devicePixelRatio;
                canvas.height = (jQuery(".mobile-graph").is(":visible") ? parentWidth * 0.7 : 240) * devicePixelRatio;
                canvas.style.width = parentWidth + "px";
                canvas.style.height = (canvas.height / devicePixelRatio) + "px";
                jQuery(".dotted-line").css("height", (((canvas.height - css.canvasCss.padding.bottom) / devicePixelRatio) + "px"));

                // const printDataset = [];
                // jQuery.extend(true, printDataset, dataset);
                // drawGraph(jQuery("#desktop-graph")[0], options, css, printDataset);
                // console.log(options);
                rmlibrary_graph.drawGraph(canvas, options, css, dataset);

                console.debug(canvas);
                console.debug(options, css);
                console.debug( dataset);
                //always draw desktop graph and use it for pdf

                //
                if (!justdraw) {
                    mapping = mapXYPositions(dataset);
                    if (currentMappedPosition) {
                        currentMappedPosition = mapping.filter(function (map) { return map.diff === currentMappedPosition.diff; })[0];
                    }
                    if (!currentMappedPosition) {
                        currentMappedPosition = mapping[mapping.length - 1];
                    }

                    positionHandles(currentMappedPosition);
                }
            }

            function drawGraphForPDF(results) {
                var parentWidth = 415 * 2;

                var canvas = jQuery("#canvas-graph-only")[0];
                var css = graph.getReverseMortgageGraphCssForPDF();
                var dataset = graph.getReverseMortgageGraphDataset(results, css.canvasCss.padding, true);
                var options = graph.getReverseMortgageGraphOptions(results);

                // const ctx = canvas.getContext("2d");
                canvas.width = parentWidth * devicePixelRatio;
                canvas.height = 240 * 2 * devicePixelRatio;
                canvas.style.width = parentWidth + "px";
                canvas.style.height = (canvas.height / devicePixelRatio) + "px";
                // jQuery(".dotted-line").css("height", `${(canvas.height - css.canvasCss.padding.bottom) / devicePixelRatio}px`);

                var printDataset = [];
                jQuery.extend(true, printDataset, dataset);
                //always draw desktop graph and use it for pdf
                rmlibrary_graph.drawGraph(jQuery("#canvas-graph-only")[0], options, css, printDataset);

                rmlibrary_graph.drawGraph(canvas, options, css, dataset);
                graphMapping = mapXYPositions(dataset);
            }

            function positionHandles(mappedPoint) {
                // console.log(mappedPoint, "--position");
                jQuery(".handles").show();
                jQuery(".graph-home-val").show();

                var halfHandleWidth = jQuery(".handles").outerWidth() / 2;
                var halfHandleHeight = jQuery(".handle").outerWidth() / 2;

                jQuery(".handles").css("transform", ("translateX(" + (mappedPoint.x - halfHandleWidth) + "px)"));

                jQuery(".handle.value").css("transform", ("translateY(" + (mappedPoint.yHome - halfHandleHeight) + "px)"));
                jQuery(".handle.rev-mort-int").css("transform", ("translateY(" + (mappedPoint.yInterest - halfHandleHeight) + "px)"));
                jQuery(".handle.rev-mort").css("transform", ("translateY(" + (mappedPoint.yMortgage - halfHandleHeight) + "px)"));
                if (helper.formatInput("", mappedPoint.diff) > 0) {
                    jQuery(".graph-home-val").css("display", "block");
                } else {
                    jQuery(".graph-home-val").css("display", "none");
                }
                jQuery(".graph-home-val").text(rmlibrary_formatting.formatCurrency(mappedPoint.diff, { lang: lang, decPlaces: 0 }));
                var graphValueWidth = jQuery(jQuery(".graph-home-val")[0]).outerWidth() || jQuery(jQuery(".graph-home-val")[1]).outerWidth();
                var graphValueHeight = jQuery(jQuery(".graph-home-val")[0]).outerHeight() || jQuery(jQuery(".graph-home-val")[1]).outerHeight();

                var index = mapping.indexOf(mappedPoint);
                var leftPosition = mappedPoint.x - graphValueWidth - 40;
                var topPosition =
                    mappedPoint.yHome +
                    (mappedPoint.yInterest - mappedPoint.yHome) / 2 +
                    halfHandleHeight -
                    graphValueHeight / 2;
                drawReverseMortgageGraph(finalRes, true);
                drawGraphForPDF(finalRes);
                if (index < mapping.length / 2) {
                    jQuery(".graph-home-val").addClass("right-side");
                    leftPosition = mappedPoint.x + 40;
                    // console.log(devicePixelRatio, "--ration");
                    graph.maketheCurl(
                        "desktop-graph",
                        mappedPoint.x * devicePixelRatio,
                        mappedPoint.yHome * devicePixelRatio,
                        mappedPoint.x * devicePixelRatio,
                        mappedPoint.yInterest * devicePixelRatio,
                        true,
                        2,
                        "white"
                    );
                } else {
                    jQuery(".graph-home-val").removeClass("right-side");
                    graph.maketheCurl(
                        "desktop-graph",
                        mappedPoint.x * devicePixelRatio - 10,
                        mappedPoint.yHome * devicePixelRatio,
                        mappedPoint.x * devicePixelRatio - 10,
                        mappedPoint.yInterest * devicePixelRatio,
                        false,
                        2,
                        "white"
                    );
                }
                if (jQuery("#mobile-graph").is(":visible")) {
                    if (index < mapping.length / 2) {
                        jQuery(".graph-home-val").addClass("right-side");
                        leftPosition = mappedPoint.x + 40;
                        // console.log(devicePixelRatio, "--ration");
                        graph.maketheCurl(
                            "mobile-graph",
                            mappedPoint.x * devicePixelRatio,
                            mappedPoint.yHome * devicePixelRatio,
                            mappedPoint.x * devicePixelRatio,
                            mappedPoint.yInterest * devicePixelRatio,
                            true,
                            2,
                            "white"
                        );
                    } else {
                        jQuery(".graph-home-val").removeClass("right-side");
                        graph.maketheCurl(
                            "mobile-graph",
                            mappedPoint.x * devicePixelRatio,
                            mappedPoint.yHome * devicePixelRatio,
                            mappedPoint.x * devicePixelRatio,
                            mappedPoint.yInterest * devicePixelRatio,
                            false,
                            2,
                            "white"
                        );
                    }
                }

                jQuery(".graph-home-val").css("transform", ("translate(" + leftPosition + "px, " + (topPosition - 10) + "px)"));
            }

            jQuery(".handle").on("mousedown touchstart", function (event) {
                clicking = true;
                event.preventDefault();
            });
            jQuery("body").on("mousemove touchmove", drag);
            jQuery("body").on("mouseup touchend", function () {
                clicking = false;
            });
            jQuery(".handle").on("mousemove touchmove", drag);
            jQuery(".handle").on("dragover", function () {
                return false;
            });
            function drag(event) {
                if (jQuery(event.target).attr("type") == "range") { return; }
                if (jQuery("#mobile-graph").is(":visible")) { return; }
                event.preventDefault();
                if (!clicking) { return; }
                var year = 0;
                var x =
                    event.pageX -
                    (jQuery("#mobile-graph").is(":visible") ? jQuery("#mobile-graph") : jQuery("#desktop-graph")).parent().offset().left;
                for (var i = 0; i < mapping.length - 1; i++) {
                    currentMappedPosition = mapping[i];
                    if (x >= currentMappedPosition.x && x < mapping[i + 1].x) {
                        break;
                    } else if (x >= mapping[mapping.length - 1].x) {
                        currentMappedPosition = mapping[mapping.length - 1];
                        break;
                    } else if (x < mapping[0].x) {
                        currentMappedPosition = mapping[0];
                    }
                }

                if (currentMappedPosition) {
                    updateResults(findYear(currentMappedPosition));
                    positionHandles(currentMappedPosition);
                    jQuery("#mobileSelect").val(findYear(currentMappedPosition));
                }
            }

            function findYear(currentMappedPosition) {
                for (var i = 0; i < mapping.length; i++) {
                    if (mapping[i]["diff"] == currentMappedPosition["diff"]) {
                        return i;
                    }
                }
            }

            /*********
             * !! GRAPH CODE ENDS
             */

            function getValueForQuote() {
                quote_calculator.age1 = jQuery(element_mapping.elementMap.financial_illustration_quote.home_owner_1.age).val();
                quote_calculator.age2 = jQuery(element_mapping.elementMap.financial_illustration_quote.home_owner_2.age).val();
                quote_calculator.gen1 = jQuery(element_mapping.elementMap.financial_illustration_quote.home_owner_1.gender).val();
                quote_calculator.gen2 = jQuery(element_mapping.elementMap.financial_illustration_quote.home_owner_2.gender).val();
                quote_calculator.city = jQuery("#" + jQuery("#city_selection").attr("data-selection")).val();
                quote_calculator.home_type = jQuery(element_mapping.elementMap.financial_illustration_quote.home_type).val();
                quote_calculator.est_prop_value = jQuery(element_mapping.elementMap.financial_illustration_quote.est_value_home_for_quote).val();
                quote_calculator.postal_code = jQuery(element_mapping.elementMap.financial_illustration_quote.postal_code).val();
            }

            function getValueForCalculation() {                
                final_calculation.mortgageAmount = parseNumber(jQuery(element_mapping.elementMap.financial_illustration_calculator.mortgage).val());
                final_calculation.estHomeValue = parseNumber(jQuery(element_mapping.elementMap.financial_illustration_calculator.home_value).val());
                final_calculation.plannedAdvance = parseNumber(
                    jQuery(element_mapping.elementMap.financial_illustration_calculator.planned_advance).val()
                );
                final_calculation.advanceAmount = parseNumber(
                    jQuery(element_mapping.elementMap.financial_illustration_calculator.initial_advance).val()
                );

                final_calculation.interestRate = parseNumber(
                    jQuery(element_mapping.elementMap.financial_illustration_calculator.interest_rates).val()
                );

                final_calculation.numberYears = parseNumber(jQuery(element_mapping.elementMap.financial_illustration_calculator.home_year).val());
                final_calculation.appreciateRate = parseNumber(jQuery(element_mapping.elementMap.financial_illustration_calculator.home_apr).val());
                final_calculation.term = jQuery(element_mapping.elementMap.financial_illustration_calculator.term_length).val();

                
            }

            function validateQuote() {
                var validation = true;
                var postal_val = true;
                var err_array = [];
                var err_msg = "";

                jQuery("input, select").removeClass("error-outline");
                if (isNullOrEmpty(quote_calculator.age1)) {
                    validation = false;
                    jQuery(element_mapping.elementMap.financial_illustration_quote.home_owner_1.age).addClass("error-outline");
                    err_array.push(element_mapping.elementMap.strings[lang].quote.age1);

                    
                }else{ jQuery("#age1-error").remove(); }
                if (isNullOrEmpty(quote_calculator.gen1)) {
                    validation = false;
                    jQuery(element_mapping.elementMap.financial_illustration_quote.home_owner_1.gender).addClass("error-outline");
                    err_array.push(element_mapping.elementMap.strings[lang].quote.gender1);

                }else{ jQuery("#gender1-error").remove(); }
                if (!(isNullOrEmpty(quote_calculator.age2) && isNullOrEmpty(quote_calculator.gen2))) {


                    if (isNullOrEmpty(quote_calculator.gen2)) {
                        validation = false;
                        jQuery(element_mapping.elementMap.financial_illustration_quote.home_owner_2.gender).addClass("error-outline");
                        err_array.push(element_mapping.elementMap.strings[lang].quote.gender2);

                        
                    }
                    if (isNullOrEmpty(quote_calculator.age2)) {
                        validation = false;
                        jQuery(element_mapping.elementMap.financial_illustration_quote.home_owner_2.age).addClass("error-outline");
                        err_array.push(element_mapping.elementMap.strings[lang].quote.age2);
                    }


                }else{ jQuery("#age2-error").remove();jQuery("#gender2-error").remove(); }
                /*if (isNullOrEmpty(quote_calculator.postal_code) && postal_val) {
                    validation = false;
                    jQuery(element_mapping.elementMap.financial_illustration_quote.postal_code).addClass("error-outline");
                    err_array.push(element_mapping.elementMap.strings[lang].quote.postalCode);
                    postal_val = false;

                }else{ jQuery("#postal-code-error").remove(); }*/
                if (!helper.postalCodeChecker(quote_calculator.postal_code) && postal_val) {
                    validation = false;
                    jQuery(element_mapping.elementMap.financial_illustration_quote.postal_code).addClass("error-outline");
                    var ca = new RegExp(/^[ABCEGHJKLMNPRSTVXY]\d[ABCEGHJKLMNPRSTVWXYZ]( )?\d[ABCEGHJKLMNPRSTVWXYZ]\d$/i);
                    if (ca.test(quote_calculator.postal_code)) {

                        if (jQuery("#postal-code").hasClass("error-outline")) {

                            err_array.push(element_mapping.elementMap.strings[lang].quote.validPostalCode1);
                        }
                    }
                    else {
                        err_array.push(element_mapping.elementMap.strings[lang].quote.validPostalCode);
                    }
                    postal_val = false;
                }



                if (isNullOrEmpty(quote_calculator.city)) {
                    validation = false;
                    jQuery("#" + jQuery("#city_selection").attr("data-selection")).addClass("error-outline");
                    err_array.push(element_mapping.elementMap.strings[lang].quote.city);

                }else{ jQuery("#city-dropdown-error").remove(); }

                if (isNullOrEmpty(quote_calculator.home_type)) {
                    validation = false;
                    jQuery(element_mapping.elementMap.financial_illustration_quote.home_type).addClass("error-outline");
                    err_array.push(element_mapping.elementMap.strings[lang].quote.homeType);


                } else {
                    quote_calculator.home_type_index = jQuery(element_mapping.elementMap.financial_illustration_quote.home_type)[0].selectedIndex;
                    jQuery("#home-type-error").remove();
                }
                if (
                    isNullOrEmpty(quote_calculator.est_prop_value) ||
                    Math.round(helper.formatInput("",quote_calculator.est_prop_value)) < 250000 ||
                    Math.round(helper.formatInput("",quote_calculator.est_prop_value)) > 999999999
                ) {
                    validation = false;
                    jQuery(element_mapping.elementMap.financial_illustration_quote.est_value_home_for_quote).addClass("error-outline");

                    if (isNullOrEmpty(quote_calculator.est_prop_value)) {
                        err_array.push(element_mapping.elementMap.strings[lang].quote.homeEquity);

                        setTimeout(function(){ 
                            jQuery("#label-property-value-for-quote").empty().show().html(element_mapping.elementMap.strings[lang].quote.homeEquity);
                        }, 1000);
                    } else if (
                        Math.round(helper.formatInput("",quote_calculator.est_prop_value)) < 250000 ||
                        Math.round(helper.formatInput("",quote_calculator.est_prop_value)) > 999999999
                    ) {
                        err_array.push(element_mapping.elementMap.strings[lang].outOfRange);

                        setTimeout(function(){ 
                            jQuery("#label-property-value-for-quote").empty().show().html(element_mapping.elementMap.strings[lang].outOfRange);
                        }, 1000);
                    }
                   
                }else{  jQuery("#property-value-for-quote-error").remove(); }
                for (var i = 0; i < err_array.length; i++) {
                    if (i == err_array.length - 1) {
                        err_msg += err_array[i];
                    } else {
                        err_msg += err_array[i] + "<br>";
                    }
                }
                
                if (err_array.length != 0) {
                    //valiidateQuote

                    // helper.openPopup(element_mapping.elementMap.strings[lang].popheading.error, err_msg);
                    jQuery('#property-value-for-quote').removeClass('error');
                    jQuery('#place-city').removeClass('error');
                    jQuery('#place-city').removeClass('error');
                    jQuery('#city-dropdown').removeClass('error');
                    jQuery('#place-city').removeClass('error');
                    jQuery('#label-property-value-for-quote').hide();
                    jQuery('#label-property-value-for-quote').html('');

                    jQuery("#fi-calculator").valid();
                    
                }
                return validation;
            }

            function isNullOrEmpty(value) {
                if (value == null || value == undefined || value == "") {
                    return true;
                } else {
                    return false;
                }
            }

            function pageScroll(_top, callback) {
                jQuery("html, body").animate(
                    {
                        scrollTop: _top,
                    },
                    500,
                    callback
                );
            }


            //initializers

            jQuery(
                "#property-value-for-quote, input[data-input-amt].home-value, input[data-input-amt].mort-value, input[data-input-plan-adv], input[data-input-init-adv], input[data-input-amt].term-value, .slidecontainer input.home-year, .slidecontainer input.home-apr"
            ).autoNumeric("init", { aPad: false });




            jQuery(".slidecontainer input[type='range']").on("input change", function () {
                if (jQuery(this).hasClass("home-apr")) {
                    jQuery(this)
                        .siblings("input")
                        .val(helper.formatInput("percent_round", jQuery(this).val()));
                    jQuery(this)
                        .siblings("input")
                        .addClass("completed-field");
                } else {
                    jQuery(this)
                        .siblings("input")
                        .val(helper.formatInput("", jQuery(this).val()));
                    jQuery(this)
                        .siblings("input")
                        .addClass("completed-field");
                    jQuery(".result-section").is(":visible") ? reverseMortCal(false, false) : "";
                }
            });
            jQuery(".slidecontainer input[type='text']").on("change", function () {
                // validateInputs(this);
                _formattedVal = helper.formatInput("", parseNumber(jQuery(this).val()) || 0);
                jQuery(this)
                    .siblings("input[type='range']")
                    .val(_formattedVal);
                jQuery(this).val(helper.formatInput("percent", _formattedVal));
                jQuery(this).addClass("completed-field");
            });

            jQuery(".slidecontainer input").on("change", function (event) {
                event.target.value = Math.round(helper.formatInput("", event.target.value));
                if (validator.validateInputs(event, true, true)) {
                    //helper.openPopup(element_mapping.elementMap.strings[lang].popheading.error, element_mapping.elementMap.strings[lang].outOfRange);
                    helper.applyPopupAccessibility(this, jQuery("[data-info-popup]"));
                }
                if (jQuery(this).hasClass("home-apr")) {
                    // jQuery(this)
                    //     .siblings("input")
                    //     .val(formatInput("percent_round", jQuery(this).val()));
                    jQuery(this)
                        .siblings("input")
                        .addClass("completed-field");
                } else {
                    // jQuery(this)
                    //     .siblings("input")
                    //     .val(formatInput("", jQuery(this).val()));
                    jQuery(this)
                        .siblings("input")
                        .addClass("completed-field");
                    jQuery(".result-section").is(":visible") ? reverseMortCal(false, false) : "";
                }
            });


            jQuery(element_mapping.elementMap.financial_illustration_calculator.term_length).on("change", function () {
                if (isNullOrEmpty(jQuery(this).val())) {
                    jQuery(this).addClass("error-outline");
                    jQuery("#error-length-of-term").show().html(element_mapping.elementMap.strings[lang].selectTerm)
                    // helper.openPopup(element_mapping.elementMap.strings[lang].popheading.error, element_mapping.elementMap.strings[lang].selectTerm);
                    // helper.applyPopupAccessibility(this, jQuery("[data-info-popup]"));
                } else {
                    jQuery(this).removeClass("error-outline");
                    jQuery("#error-length-of-term").hide();

                }
            });


            jQuery(element_mapping.elementMap.financial_illustration_calculator.common_input_class).on("change", function () {

                jQuery("#error-mortgage-amt-label").empty().hide();
                jQuery("#ehv").removeClass('error');
                jQuery("#error-mortgage-amt2-label").empty().hide();

                if (!(jQuery(this).hasClass("init-adv-value") || jQuery(this).hasClass("planned-adv"))) {
                    if (validator.validateInputs(event, true, false)) {
                         if(jQuery(this).hasClass("mort-value")){
                            // helper.openPopup(element_mapping.elementMap.strings[lang].popheading.error, element_mapping.elementMap.strings[lang].outOfRange1);
                            jQuery("#ema").addClass('error');
                            jQuery("#error-mortgage-amt-label").empty().show().text(element_mapping.elementMap.strings[lang].outOfRange1);
                            
                        }else{
                            // helper.openPopup(element_mapping.elementMap.strings[lang].popheading.error, element_mapping.elementMap.strings[lang].outOfRange);
                            jQuery(this).addClass('error');
                            jQuery("#error-mortgage-amt2-label").empty().show().text(element_mapping.elementMap.strings[lang].outOfRange);
                        }
                        helper.applyPopupAccessibility(this, jQuery("[data-info-popup]"));
                    }else{
                        jQuery("#ehv").removeClass('error');
                        jQuery("#error-mortgage-amt-label").empty().hide();
                        jQuery(this).removeClass('error');
                        jQuery("#error-mortgage-amt2-label").empty().hide();
                    }
                    if (event.target.classList.contains("term-value")) {
                        jQuery(element_mapping.elementMap.financial_illustration_calculator.interest_rates).addClass("value-changed");
                    }

                    if (event.target.classList.contains("mort-value")) {
                        var homeValue = Math.round(helper.formatInput("", event.target.value) / 0.55);
                        homeValue < 250000 ? (homeValue = 250000) : "";
                        jQuery(element_mapping.elementMap.financial_illustration_calculator.home_value).attr("data-min", homeValue);
                        jQuery(element_mapping.elementMap.financial_illustration_calculator.initial_advance).attr(
                            "data-max",
                            Math.round(helper.formatInput("", event.target.value))
                        );
                        jQuery(element_mapping.elementMap.financial_illustration_calculator.planned_advance).attr(
                            "data-max",
                            Math.round(helper.formatInput("", event.target.value)) -
                            Math.round(
                                helper.formatInput("", jQuery(element_mapping.elementMap.financial_illustration_calculator.initial_advance).val())
                            )
                        );
                        if (jQuery(element_mapping.elementMap.financial_illustration_calculator.initial_advance).is(":visible")) {
                            // initialAndPlanned(
                            //     jQuery(element_mapping.elementMap.financial_illustration_calculator.initial_advance)[0],
                            //     "initAdvError",
                            //     true
                            // );
                            getValueForCalculation();
                            validateCalulation();
                        }
                    }
                    if (event.target.classList.contains("home-value")) {
                        jQuery(element_mapping.elementMap.financial_illustration_calculator.mortgage).attr(
                            "data-max",
                            Math.round(helper.formatInput("", event.target.value) * 0.55)
                        );
                    }
                }

                //Estimated Mortgage Amount
                if (event.target.classList.contains("init-adv-value")) {

                    jQuery(element_mapping.elementMap.financial_illustration_calculator.planned_advance).attr(
                        "data-max",
                        Math.round(helper.formatInput("", jQuery(".fetch-mort-value").val())) - Math.round(helper.formatInput("", jQuery(this).val()))
                    );
                    // initialAndPlanned(this, "initAdvError", true);
                }

                validationSection3();
            });
            //Quote pdf generation
            jQuery("[data-generate-pdf]").on("click", function () {
                
                // alert("debug the mobile issue");
                var term = "";
                lang == "en"
                    ? (term = "Please select a rate to download your quote")
                    : (term = "SÃ©lectionner le produit et le taux dâ€™intÃ©rÃªt Ã  partir du tableau dâ€™options de produits.");

                if (
                    product_selection.product_rate != 0 &&
                    product_selection.product_duration != "" &&
                    product_selection.product_rate != ""
                ) {
                    var pdfContainer = jQuery(".pdf-container");
                    data_quote_pdf.product = product_selection.product_name;
                    data_quote_pdf.term = product_selection.product_duration;
                    data_quote_pdf["age-1"] = quote_calculator.age1;
                    data_quote_pdf["age-2"] = quote_calculator.age2 ? quote_calculator.age2 : '' ;
                    data_quote_pdf["gender-1"] = quote_calculator.gen1.toUpperCase();
                    data_quote_pdf["gender-2"] = quote_calculator.gen2 ? quote_calculator.gen2.toUpperCase() : '';
                    data_quote_pdf["postal-code"] = quote_calculator.postal_code;
                    data_quote_pdf.city = quote_calculator.city;
                    data_quote_pdf["home-type"] = jQuery(
                        jQuery(element_mapping.elementMap.financial_illustration_quote.home_type)[0][quote_calculator.home_type_index]
                    ).text();
                    data_quote_pdf["est-home-type"] = quote_calculator.est_prop_value;
                    if (product_selection.product_name == element_mapping.elementMap.strings[lang].max) {
                        data_quote_pdf.mort = rmlibrary_formatting.formatCurrency(product_selection.mort_max, { lang: lang, decPlaces: 0 });
                    } else {
                        data_quote_pdf.mort = rmlibrary_formatting.formatCurrency(product_selection.mort_min, { lang: lang, decPlaces: 0 });
                    }
                    data_quote_pdf.rates = helper.formatInput("percent", product_selection.product_rate);
                    if (isNullOrEmpty(data_quote_pdf["age-2"]) || isNullOrEmpty(data_quote_pdf["gender-2"])) {
                        // homeowner-2
                        pdfContainer.find(".homeowner-2").each(function (idx) {
                            jQuery(this).css("display", "none");
                        });
                    } else {
                        // homeowner-2
                        pdfContainer.find(".homeowner-2").each(function (idx) {
                            jQuery(this).css("display", "inline-block");
                        });
                    }
                    lang == "en"
                        ? pdfContainer.find("[data-pdf-date]").text(rmlibrary_formatting.formatDate(new Date(), "mmmm dd, yyyy", lang))
                        : pdfContainer.find("[data-pdf-date]").text(rmlibrary_formatting.formatDate(new Date(), "dd mmmm yyyy", lang));
                    pdfContainer.find("[data-pdf-value]").each(function (idx) {
                        jQuery(this).text(data_quote_pdf[jQuery(this).data("pdfValue")]);
                    });

                    
                    pdf.generatePDF(); 
                    jQuery("#custom-error-label").empty();
                    
                } else {
                    jQuery("#custom-error-label").empty().show().append('<label id="err-select-product" for="select-product" class="error">'+term+'</label>');
                    
                    // helper.openPopup(element_mapping.elementMap.strings[lang].popheading.info, term);
                    // helper.applyPopupAccessibility(this, jQuery("[data-info-popup]"));
                }
                
            });
            
            jQuery("[data-result-btn]").on("click", function () {
                //jQuery("#length-of-term").removeAttr('disabled');
                jQuery("#error-paapm-label").hide();
                jQuery("#error-iadv-label").hide();
                jQuery("#paapm").removeClass('error');
                jQuery("#iadv").removeClass('error');
                jQuery(".accordion-4").removeClass('hidden');
                var prod = '';
                if( $("#selected-prod").val() == 1)  prod = 'CHIP Reverse Mortgage';
                if( $("#selected-prod").val() == 2)  prod = 'Income Advantage';
                if( $("#selected-prod").val() == 3)  prod = 'CHIP Max';
                if( $("#selected-prod").val() == 4)  prod = 'CHIP Open';
                if( $("#selected-prod").val() == 0)  prod = '';

                jQuery('.get-started-rates h3').empty().html("Get Started with "+prod);
                jQuery(".get-started-section").show();

                var status = validateCalulation(true);
                // console.log("status of third step: " + status);
                if (status) {
                    jQuery(".accordion-3 button.accordion-button").click();
                }
                reverseMortCal(true, true); 
                jQuery(".accordion-3 button.accordion-button").click();

                if(!jQuery("#section4").hasClass('show')){
                    jQuery(".accordion-4 .accordion-item button.accordion-button").click();
                }else{
                    jQuery("#ema").removeClass('error');
                    jQuery("#error-mortgage-amt-label").hide();
                }

            });
            jQuery("[data-start-over").on("click", function () {
                jQuery(".selected-chip-rate").removeClass("selected-chip-rate");
                product_selection.product_rate = 0;
                        product_selection.product_duration = "";
                        product_selection.product_name = "";
                jQuery(".accordion-2 button.accordion-button").click();
             
                jQuery('html, body').animate({
                    scrollTop: jQuery(".accordion-2").offset().top-70
                }, 500, 'swing');
                

                jQuery(".accordion-3").addClass("hidden");
                jQuery(".accordion-4").addClass("hidden");
                jQuery(".get-started-section").hide();
            });

            //validator listeners

            //view graph table
            jQuery("[data-table-popup]").on("click", function () {
                jQuery("[data-info-popup] .prod-img").removeClass("hidden");
                jQuery("[data-info-popup]").addClass("table-pop");
                var tableReturnData = buildTable(finalRes);
                helper.openPopup(element_mapping.elementMap.strings[lang].table.tabelTitle, tableReturnData.popupcontent);
                if (isSpeciaRate) {
                    jQuery(".special-rate-sup").css("display", "inline-block");
                    jQuery(".special-rate-sup").text(tableReturnData.spBulletNumber);
                } else {
                    jQuery(".special-rate-sup").css("display", "none");
                }
                helper.applyPopupAccessibility(this, jQuery("[data-info-popup]"));
            });

            //close popup
            jQuery("[data-info-popup] .popup-close-button, .popup-blocker").on("click", function () {
                if (!jQuery("[data-info-popup]").hasClass("api-call-waiting")) {
                    jQuery("[data-info-popup], .popup-blocker").addClass("hidden");
                    jQuery("[data-info-popup] .prod-img").addClass("hidden");
                    jQuery("body").removeClass("stop-scroll");
                    jQuery("[data-info-popup]").removeClass("table-pop");
                    helper.removePopupAccessibility(jQuery("[data-info-popup]"));
                    if (jQuery("#customize-popup").hasClass("popup-open")) {
                        jQuery("#customize-popup").removeClass("z-index-low");
                    }
                }
            });

            // postal-code on change event
            // jQuery(element_mapping.elementMap.financial_illustration_quote.postal_code).on("change", function (event) {
            //     // jQuery("#post-code-error").hide();
                
            //     var ca = new RegExp(/^[ABCEGHJKLMNPRSTVXY]\d[ABCEGHJKLMNPRSTVWXYZ]( )?\d[ABCEGHJKLMNPRSTVWXYZ]\d$/i);
            //     var pos = jQuery(element_mapping.elementMap.financial_illustration_quote.postal_code)
            //         .val()
            //         .toUpperCase();
            //     jQuery(element_mapping.elementMap.financial_illustration_quote.postal_code).val(pos);
                // if (!isNullOrEmpty(pos) && pos.length >= 3) {
                    // if (!helper.postalCodeChecker(pos)) {
                    //     event.target.classList.add("error-outline");

                    //     if (pos.length == 7) {
                    //         if (ca.test(pos)) {

                    //             if (jQuery("#postal-code").hasClass("error-outline")) {
                    //                 jQuery("#post-code-error").show().empty().html("Enter a valid Postal Code");
                    //             }
                    //         } else {
                    //             jQuery("#post-code-error").show().empty().html("Enter a valid Postal Code");
                    //         }
                    //     }
                    //     else {
                    //         // helper.openPopup(element_mapping.elementMap.strings[lang].popheading.error, element_mapping.elementMap.strings[lang].quote.validPostalCode);
                    //         jQuery("#post-code-error").show().empty().html("Enter a valid Postal Code");
                    //     }
                    //     helper.applyPopupAccessibility(this, jQuery("[data-info-popup]"));

                    // } else {
                        // if (helper.postalCodeChecker(pos)) {
                        //     // jQuery("#post-code-error").hide().empty();
                        //     event.target.classList.remove("error-outline");
                        //    helper.findCity(pos,false);
                        //     setTimeout(function(){
                        //         if (!isNullOrEmpty(jQuery("#" + jQuery("#city_selection").attr("data-selection")).val())) {
                                    
                        //             if (jQuery("#postal-code").hasClass("error-outline")) {

                        //                 jQuery("#post-code-error").show().empty().html(element_mapping.elementMap.strings[lang].quote.validPostalCode1);
                        //             }
                        //             jQuery("#" + jQuery("#city_selection").attr("data-selection")).removeClass("error-outline");
                        //         }else if(jQuery("#prov").val()=="" && pos.length >= 6){
                        //             jQuery("#post-code-error").show().empty().html(element_mapping.elementMap.strings[lang].quote.validPostalCode1);
                        //         }
                        //    },100);  

                        // }
                    // }
                    // if (ca.test(pos)) {
                    //     if (jQuery("#postal-code").hasClass("error-outline")) {

                    //         // helper.openPopup(element_mapping.elementMap.strings[lang].popheading.error, element_mapping.elementMap.strings[lang].quote.validPostalCode1);
                    //         jQuery("#post-code-error").show().empty().html(element_mapping.elementMap.strings[lang].quote.validPostalCode1);
                    //     }
                    // }
                // }

                // $("#place-city").removeClass('error');
                // jQuery('#place-city-label').hide();
                // setTimeout(function(){ jQuery("#fi-calculator").valid(); }, 100);
            // });

            jQuery(element_mapping.elementMap.financial_illustration_quote.city_name.city_dropdown).on("change", function () {
                if (isNullOrEmpty(jQuery("#" + jQuery("#city_selection").attr("data-selection")).val())) {
                    jQuery(element_mapping.elementMap.financial_illustration_quote.city_name.city_dropdown).addClass("error-outline");
                } else {
                    jQuery(element_mapping.elementMap.financial_illustration_quote.city_name.city_dropdown).removeClass("error-outline");
                }
            });
            //

            
            jQuery(element_mapping.elementMap.financial_illustration_quote.postal_code).on("keyup", function (event) {
                $(this).val($(this).val().toUpperCase());

                var pos = jQuery(element_mapping.elementMap.financial_illustration_quote.postal_code)
                    .val()
                    .toUpperCase();

                function addSpace(element) {
                    let val = jQuery(element).val().split(' ').join('');
                    let finalVal = val.match(/.{1,3}/g).join(' ');
                    jQuery(element).val(finalVal);       // Update the input box.
                }

                // console.info('--');
                if (!isNullOrEmpty(pos) && pos.length >= 3) {
                     addSpace(this);
                    if(pos.length >= 6 ){
                        helper.findCity(pos);
                    }
                }else{
                    postalCodeFieldShowHide(2);
                    jQuery("#city_selection").addClass("removeafter");
                    jQuery("#city_selection").attr("data-selection", "place-city");
                    jQuery("#city_selection").removeClass("select-arrow");
                    jQuery("#prov").val('');
                }
            });

            jQuery(
                element_mapping.elementMap.financial_illustration_quote.home_owner_1.age +
                " , " +
                element_mapping.elementMap.financial_illustration_quote.home_owner_1.gender +
                " , " +
                element_mapping.elementMap.financial_illustration_quote.home_owner_2.age +
                " , " +
                element_mapping.elementMap.financial_illustration_quote.home_owner_2.gender +
                " , " +
                element_mapping.elementMap.financial_illustration_quote.home_type
            ).on("change", function () {
                if (isNullOrEmpty(event.target.value)) {
                    event.target.classList.add("error-outline");
                } else {
                    event.target.classList.remove("error-outline");
                }
            });

            jQuery(element_mapping.elementMap.financial_illustration_quote.est_value_home_for_quote).on("change", function () {
                
                
                if ( helper.formatInput("",jQuery(this).val())  < 250000 || Math.round(helper.formatInput("",jQuery(this).val()))  > 999999999) {
                    jQuery("#ehv").addClass('error');
                    jQuery("#label-property-value-for-quote").empty().show().html('$250,000 minimum home value required!');
                    jQuery("#sec-1-btn").attr('disabled', true);
                   
                }else{
                    jQuery("#property-value-for-quote").removeClass('error');
                    jQuery("#label-property-value-for-quote").empty().hide();
                    jQuery("#ehv").removeClass('error');
                    jQuery("#sec-1-btn").removeAttr('disabled');
                }
            });

            //validation functions and other functions

            function validateCalulation(isPopUpTarget) {
                if (isPopUpTarget === void 0) isPopUpTarget = true;

                var validation = true;
                var err_array = [];
                var err_msg = "";
                var focusElement;
                var isFocusedFound = true;
                var isPlannedValidate = true;
                var isInitialValidate = true;
                if (isNullOrEmpty(final_calculation.mortgageAmount) || isNaN(final_calculation.mortgageAmount)) {
                    validation = false;
                    if (isFocusedFound) {
                        focusElement = jQuery(element_mapping.elementMap.financial_illustration_calculator.mortgage)[0];
                        isFocusedFound = false;
                    }
                    err_array.push(element_mapping.elementMap.strings[lang].calculator.mortgageAmount);
                    jQuery(element_mapping.elementMap.financial_illustration_calculator.mortgage).addClass("error-outline");
                }
                if (isNullOrEmpty(final_calculation.estHomeValue) || isNaN(final_calculation.estHomeValue)) {
                    validation = false;
                    if (isFocusedFound) {
                        focusElement = jQuery(element_mapping.elementMap.financial_illustration_calculator.home_value)[0];
                        isFocusedFound = false;
                    }
                    err_array.push(element_mapping.elementMap.strings[lang].calculator.estHomeValue);
                    jQuery(element_mapping.elementMap.financial_illustration_calculator.home_value).addClass("error-outline");
                }
                if (
                    (isNullOrEmpty(final_calculation.interestRate) || isNaN(final_calculation.interestRate)) &&
                    final_calculation.interestRate != 0
                ) {
                    validation = false;
                    if (isFocusedFound) {
                        focusElement = jQuery(element_mapping.elementMap.financial_illustration_calculator.interest_rates)[0];
                        isFocusedFound = false;
                    }
                    err_array.push(element_mapping.elementMap.strings[lang].calculator.interestRate);
                    jQuery(element_mapping.elementMap.financial_illustration_calculator.interest_rates).addClass("error-outline");
                }
                if (isNullOrEmpty(final_calculation.term)) {
                    validation = false;
                    if (isFocusedFound) {
                        focusElement = jQuery(element_mapping.elementMap.financial_illustration_calculator.term_length)[0];
                        isFocusedFound = false;
                    }
                    err_array.push(element_mapping.elementMap.strings[lang].calculator.term);
                    jQuery(element_mapping.elementMap.financial_illustration_calculator.term_length).addClass("error-outline");
                }
                if (
                    (isNullOrEmpty(final_calculation.advanceAmount) || isNaN(final_calculation.advanceAmount)) &&
                    jQuery(element_mapping.elementMap.financial_illustration_calculator.initial_advance).is(":visible") &&
                    isInitialValidate
                ) {
                    validation = false;
                    isInitialValidate = false;
                    if (isFocusedFound) {
                        focusElement = jQuery(element_mapping.elementMap.financial_illustration_calculator.initial_advance)[0];
                        isFocusedFound = false;
                    }
                    err_array.push(element_mapping.elementMap.strings[lang].calculator.advanceAmount);
                    jQuery(element_mapping.elementMap.financial_illustration_calculator.initial_advance).addClass("error-outline");
                }
                if (jQuery(element_mapping.elementMap.financial_illustration_calculator.initial_advance).is(":visible") && isInitialValidate) {
                    var returnInitialVal = initialAndPlanned(
                        jQuery(element_mapping.elementMap.financial_illustration_calculator.initial_advance),
                        "initAdvError",
                        false
                    );
                    if (!returnInitialVal.cont) {
                        validation = false;
                        if (isFocusedFound) {
                            focusElement = jQuery(element_mapping.elementMap.financial_illustration_calculator.initial_advance)[0];
                            isFocusedFound = false;
                        }
                        err_array.push(element_mapping.elementMap.strings[lang].calculator["initAdvError"][returnInitialVal.err_ref]);
                    }
                }
                if (isNullOrEmpty(final_calculation.numberYears)) {
                    validation = false;
                    if (isFocusedFound) {
                        focusElement = jQuery(element_mapping.elementMap.financial_illustration_calculator.home_year)[0];
                        isFocusedFound = false;
                    }
                    err_array.push(element_mapping.elementMap.strings[lang].calculator.numberYears);
                    jQuery(element_mapping.elementMap.financial_illustration_calculator.home_year).addClass("error-outline");
                }
                if (isNullOrEmpty(final_calculation.appreciateRate) && final_calculation.appreciateRate < 0) {
                    validation = false;
                    if (isFocusedFound) {
                        focusElement = jQuery(element_mapping.elementMap.financial_illustration_calculator.appreciateRate)[0];
                        isFocusedFound = false;
                    }
                    err_array.push(element_mapping.elementMap.strings[lang].calculator.appreciateRate);
                    jQuery(element_mapping.elementMap.financial_illustration_calculator.appreciateRate).addClass("error-outline");
                }
                if (
                    (isNullOrEmpty(final_calculation.plannedAdvance) || isNaN(final_calculation.plannedAdvance)) &&
                    jQuery(element_mapping.elementMap.financial_illustration_calculator.planned_advance).is(":visible") &&
                    isPlannedValidate
                ) {
                    validation = false;
                    isPlannedValidate = false;
                    if (isFocusedFound) {
                        focusElement = jQuery(element_mapping.elementMap.financial_illustration_calculator.planned_advance)[0];
                        isFocusedFound = false;
                    }
                    err_array.push(element_mapping.elementMap.strings[lang].calculator.plannedAdvance);
                    jQuery(element_mapping.elementMap.financial_illustration_calculator.planned_advance).addClass("error-outline");
                }
                if (jQuery(element_mapping.elementMap.financial_illustration_calculator.planned_advance).is(":visible") && isPlannedValidate) {
                    var returnInitialVal = initialAndPlanned(
                        jQuery(element_mapping.elementMap.financial_illustration_calculator.planned_advance),
                        "plannedAdvError",
                        false
                    );
                    if (!returnInitialVal.cont) {
                        validation = false;
                        if (isFocusedFound) {
                            focusElement = jQuery(element_mapping.elementMap.financial_illustration_calculator.planned_advance)[0];
                            isFocusedFound = false;
                        }
                        err_array.push(element_mapping.elementMap.strings[lang].calculator["plannedAdvError"][returnInitialVal.err_ref]);
                    }
                }

                for (var i = 0; i < err_array.length; i++) {
                    if (i == err_array.length - 1) {
                        err_msg += err_array[i];
                    } else {
                        err_msg += err_array[i] + "<br>";
                    }
                }
                if (err_array.length != 0) {
                    if (isPopUpTarget) {
                        // helper.openPopup(element_mapping.elementMap.strings[lang].popheading.error, err_msg);
                        helper.applyPopupAccessibility(focusElement, jQuery("[data-info-popup]"));
                    }
                }
                return validation;
            }

            function createRateTable() {
                // jQuery(".option-table-content tbody tr:not(:first)").remove();
                jQuery(".option-table-content tbody tr:not(:lt(2))").remove();
                jQuery(".pdf-container .intro-box.table-append .removeable-rows").remove();
                var chip_int,
                    chipmax_int,
                    chipopen_int,
                    ia_int,
                    posted_chip_int,
                    posted_chipmax_int,
                    posted_chipopen_int,
                    posted_ia_int = element_mapping.elementMap.strings[lang].notAvailable;
                var term = "";
                lang == "en" ? (term = "Select a term") : (term = "SÃ©lectionner  Terme");
                var chip_dd = '<option value="">' + term + "</option>";
                var chipmax_dd = '<option value="">' + term + "</option>";
                var chipopen_dd = '<option value="">' + term + "</option>";
                var ia_dd = '<option value="">' + term + "</option>";
                for (var i = 0; i < _rates_table.max_row; i++) {
                    var rates_html = "";
                    var pdf_html = "";
                    // var // pdf_html1 = "";
                    chip_int = element_mapping.elementMap.strings[lang].notAvailable;
                    chipmax_int = element_mapping.elementMap.strings[lang].notAvailable;
                    chipopen_int = element_mapping.elementMap.strings[lang].notAvailable;
                    ia_int = element_mapping.elementMap.strings[lang].notAvailable;
                    posted_chip_int = element_mapping.elementMap.strings[lang].notAvailable;
                    posted_chipmax_int = element_mapping.elementMap.strings[lang].notAvailable;
                    posted_chipopen_int = element_mapping.elementMap.strings[lang].notAvailable;
                    posted_ia_int = element_mapping.elementMap.strings[lang].notAvailable;

                    current = _rates["CHIP"][i]["name"];
                    current_fr = "Variable";
                    if (lang == "fr") {
                        if (current == "6-Month") {
                            current_fr = "6 mois";
                        } else if (current == "1-Year") {
                            current_fr = "1 an";
                        } else if (current == "3-Year") {
                            current_fr = "3 ans";
                        } else if (current == "5-Year") {
                            current_fr = "5 ans";
                        }
                    }
                    for (var a = 0; a < _rates["CHIP"].length; a++) {
                        if (_rates["CHIP"][a] != undefined && _rates["CHIP"][a]["name"] == current) {
                            chip_int = _rates["CHIP"][a]["specialRate"];
                            posted_chip_int = _rates["CHIP"][a]["postedRate"];
                            lang == "en"
                                ? (chip_dd += "<option value=\"" + current + "\">" + current + "</option>")
                                : (chip_dd += "<option value=\"" + current_fr + "\">" + current_fr + "</option>");
                            break;
                        }
                    }
                    for (var b = 0; b < _rates["CHIPMAX"].length; b++) {
                        if (_rates["CHIPMAX"][b] != undefined && _rates["CHIPMAX"][b]["name"] == current) {
                            chipmax_int = _rates["CHIPMAX"][b]["specialRate"];
                            posted_chipmax_int = _rates["CHIPMAX"][b]["postedRate"];
                            lang == "en"
                                ? (chipmax_dd += "<option value=\"" + current + "\">" + current + "</option>")
                                : (chipmax_dd += "<option value=\"" + current_fr + "\">" + current_fr + "</option>");
                            break;
                        }
                    }
                    for (var c = 0; c < _rates["CHIPOPEN"].length; c++) {
                        if (_rates["CHIPOPEN"][c] != undefined && _rates["CHIPOPEN"][c]["name"] == current) {
                            chipopen_int = _rates["CHIPOPEN"][c]["specialRate"];
                            posted_chipopen_int = _rates["CHIPOPEN"][c]["postedRate"];
                            lang == "en"
                                ? (chipopen_dd += "<option value=\"" + current + "\">" + current + "</option>")
                                : (chipopen_dd += "<option value=\"" + current_fr + "\">" + current_fr + "</option>");
                            break;
                        }
                    }
                    for (var d = 0; d < _rates["IA"].length; d++) {
                        if (_rates["IA"][d] != undefined && _rates["IA"][d]["name"] == current) {
                            ia_int = _rates["IA"][d]["specialRate"];
                            posted_ia_int = _rates["IA"][d]["postedRate"];
                            lang == "en"
                                ? (ia_dd += "<option value=\"" + current + "\">" + current + "</option>")
                                : (ia_dd += "<option value=\"" + current_fr + "\">" + current_fr + "</option>");
                            break;
                        }
                    }
                    if (lang == "fr") {
                        if (current == "6-Month") {
                            current = "6 mois";
                        } else if (current == "1-Year") {
                            current = "1 an";
                        } else if (current == "3-Year") {
                            current = "3 ans";
                        } else if (current == "5-Year") {
                            current = "5 ans";
                        }
                    }

                    rates_html += '<tr class="row-yellow"><th scope="row ">' + current + "</th>";

                    if (chip_int != element_mapping.elementMap.strings[lang].notAvailable) {
                        rates_html +=
                            '<td class="active chip-rm-rate-value col-'+current+' " data-posted-rate="' +
                            posted_chip_int +
                            '" data-special-rate="' +
                            chip_int +
                            '"><label class="custom-radio"><input type="radio"  name="select-product" class="circle-check"><span class="radio-label" id="chip-rm-rate-'+current+'">' +
                            helper.formatInput("percent", chip_int) +
                            "</span></label></td>";
                    } else {
                        rates_html +=
                            '<td class="inactive chip-rm-rate-value table-cell-grey col-'+current+' " aria-label="not available"><label class="custom-radio"><input type="radio" name="select-product" disabled  class="circle-check"><span class="radio-label" id="chip-rm-rate-'+current+'">' + chip_int + "</span></label></td>";
                    }

                    if (chipmax_int != element_mapping.elementMap.strings[lang].notAvailable) {
                        rates_html +=
                            '</td><td class="active chip-max-rate-value col-'+current+'" data-posted-rate="' +
                            posted_chipmax_int +
                            '" data-special-rate="' +
                            chipmax_int +
                            '"><label class="custom-radio"><input type="radio" name="select-product" class="circle-check"><span class="radio-label">' +
                            helper.formatInput("percent", chipmax_int) +
                            "</span></label></td>";
                    } else {
                        rates_html +=
                            '</td><td class="inactive chip-max-rate-value table-cell-grey col-'+current+'" aria-label="not available"><label class="custom-radio"><input type="radio" disabled name="select-product" class="circle-check"><span class="radio-label">' + chipmax_int + "</span></label></td>";
                    }
                    if (chipopen_int != element_mapping.elementMap.strings[lang].notAvailable) {
                        rates_html +=
                            '</td><td class="active chip-open-rate-value col-'+current+'" data-posted-rate="' +
                            posted_chipopen_int +
                            '" data-special-rate="' +
                            chipopen_int +
                            '"><label class="custom-radio"><input type="radio" name="select-product" class="circle-check"><span class="radio-label">' +
                            helper.formatInput("percent", chipopen_int) +
                            "</span></label></td>";
                    } else {
                        rates_html +=
                            '</td><td class="inactive chip-open-rate-value table-cell-grey col-'+current+'" aria-label="not available"><label class="custom-radio"><input  disabled type="radio" name="select-product" class="circle-check"><span class="radio-label">' +
                            chipopen_int +
                            "</span></label></td>";
                    }


                    

                    if (ia_int != element_mapping.elementMap.strings[lang].notAvailable) {
                        rates_html +=
                            '</td><td class="active income-advantage-rate-value col-'+current+'" data-posted-rate="' +
                            posted_ia_int +
                            '" data-special-rate="' +
                            ia_int +
                            '"><label class="custom-radio"><input type="radio" name="select-product" class="circle-check" posted_ia_int=" '+ia_int+' "><span class="radio-label">' +
                            helper.formatInput("percent", ia_int) +
                            "</span></label></td></tr>";
                    } else {
                        rates_html +=
                            '</td><td class="inactive income-advantage-rate-value table-cell-grey col-'+current+'" aria-label="not available"><label class="custom-radio"><input type="radio" disabled name="select-product" class="circle-check"  posted_ia_int=" '+ia_int+' "><span class="radio-label">' +
                            ia_int +
                            "</span></label></td></tr>";
                    }
                    




                    // PDF making

                    if (i != _rates_table.max_row - 1) {
                        
                        pdf_html +=
                            '<div class="row removeable-rows"><pdf-columns class="" columns="20% 20% 20% 20% 20%"><div class="column-001"><div class="info-box table-cell-green">' +
                            current +
                            "</div></div>";

                            // pdf_html1 +=' <tr class="row-gray est-quote-table-row">';
                            // pdf_html1 +=' <th scope="row">'+current+'</th>';

                        if (chip_int != element_mapping.elementMap.strings[lang].notAvailable) {
                            pdf_html +=
                                '<div class="column-002"><div class="info-box chip-rm-rate-value table-cell-green  col-pdf-'+current+'" id="chip-rm-rate-pdf-'+current+'"> ' +
                                helper.formatInput("percent", chip_int) +
                                " </div></div>";

                            // pdf_html1 +='<td class="chip-quote-range"><span>'+helper.formatInput("percent", chip_int) +'</span></td>';

                        } else {
                            pdf_html +=
                                '<div class="column-002"><div class="info-box chip-rm-rate-value table-cell-grey  col-pdf-'+current+'" id="chip-rm-rate-pdf-'+current+'"> ' +
                                chip_int +
                                " </div></div>";
                           
                            // pdf_html1 +='<td class="chip-quote-range"><span>'+helper.formatInput("percent", chip_int) +'</span></td>';
                        }
                        
                        if (chipmax_int != element_mapping.elementMap.strings[lang].notAvailable) {
                            pdf_html +=
                                '<div class="column-004"><div class="info-box chip-max-rate-value table-cell-green  col-pdf-'+current+'"> ' +
                                helper.formatInput("percent", chipmax_int) +
                                " </div></div>";
                            
                                
                                // pdf_html1 +='<td class="max-quote-range"><span>'+helper.formatInput("percent", chipmax_int) +'</span></td>';

                        } else {
                            pdf_html +=
                                '<div class="column-004"><div class="info-box chip-max-rate-value table-cell-grey col-pdf-'+current+'"> ' +
                                chipmax_int +
                                " </div></div>";
                                // pdf_html1 +='<td class="max-quote-range"><span>'+helper.formatInput("percent", chipmax_int) +'</span></td>';
                        }
                        if (chipopen_int != element_mapping.elementMap.strings[lang].notAvailable) {
                            pdf_html +=
                                '<div class="column-005"><div class="info-box chip-open-rate-value table-cell-green col-pdf-'+current+'"> ' +
                                helper.formatInput("percent", chipopen_int) +
                                " </div></div>";
                            
                                // pdf_html1 +='<td class="open-quote-range"><span>'+helper.formatInput("percent", chipmax_int) +'</span></td>';

                        } else {
                            pdf_html +=
                                '<div class="column-005"><div class="info-box chip-open-rate-value table-cell-grey col-pdf-'+current+'"> ' +
                                chipopen_int +
                                " </div></div>";
                            
                                // pdf_html1 +='<td class="open-quote-range"><span>'+helper.formatInput("percent", chipmax_int) +'</span></td>';

                        }

                        if (ia_int != element_mapping.elementMap.strings[lang].notAvailable) {
                            pdf_html +=
                                '<div class="column-003"><div class="info-box income-advantage-rate-value table-cell-green col-pdf-'+current+'"> ' +
                                helper.formatInput("percent", ia_int) +
                                " </div></div>";
                            
                                
                            // pdf_html1 +='<td class="ia-quote-range"><span>'+helper.formatInput("percent", ia_int) +'</span></td>';

                        } else {
                            pdf_html +=
                                '<div class="column-003"><div class="info-box income-advantage-rate-value table-cell-grey col-pdf-'+current+'"> ' +
                                ia_int +
                                " </div></div>";

                            // pdf_html1 +='<td class="ia-quote-range"><span>'+helper.formatInput("percent", ia_int) +'</span></td>';
                            // pdf_html1 +='</tr>';
                        }

                    } else {
                        pdf_html +=
                            '<div class="row removeable-rows"><pdf-columns class="" columns="20% 20% 20% 20% 20%"><div class="column-001"><div class="info-box table-cell-green">' +
                            current +
                            '<div class="corner-bottom-left-bar"><img src="'+site_url+'/wp-content/themes/chipadvisorreffered/assets/img/bottom-left-bar.png" alt="corner" class=""></div></div></div>';

                            // pdf_html1 +='<td class="">+++++++++++++</td>';

                        if (chip_int != element_mapping.elementMap.strings[lang].notAvailable) {
                            pdf_html +=
                                '<div class="column-002"><div class="info-box chip-rm-rate-value table-cell-green col-pdf-'+current+'" id="chip-rm-rate-pdf-'+current+'"> ' +
                                helper.formatInput("percent", chip_int) +
                                " </div></div>";
                                // pdf_html1 +='<td class="">'+helper.formatInput("percent", chip_int)+'</td>';

                        } else {
                            pdf_html +=
                                '<div class="column-002"><div class="info-box chip-rm-rate-value table-cell-grey col-pdf-'+current+'" id="chip-rm-rate-pdf-'+current+'"> ' +
                                chip_int +
                                " </div></div>";
                                // pdf_html1 +='<td class="">'+chip_int+'</td>';
                        }
                        




                        if (chipmax_int != element_mapping.elementMap.strings[lang].notAvailable) {
                            pdf_html +=
                                '<div class="column-004"><div class="info-box chip-max-rate-value table-cell-green col-pdf-'+current+'"> ' +
                                helper.formatInput("percent", chipmax_int) +
                                " </div></div>";
                            
                                // pdf_html1 +='<td class="">'+ helper.formatInput("percent", chipmax_int)+'</td>';

                        } else {
                            pdf_html +=
                                '<div class="column-004"><div class="info-box chip-max-rate-value table-cell-grey col-pdf-'+current+'"> ' +
                                chipmax_int +
                                " </div></div>";
                           
                                // pdf_html1 +='<td class="">'+ helper.formatInput("percent", chipmax_int)+'</td>';
                        }
                        if (chipopen_int != element_mapping.elementMap.strings[lang].notAvailable) {
                            pdf_html +=
                                '<div class="column-005"><div class="info-box chip-open-rate-value table-cell-green col-pdf-'+current+'"> ' +
                                helper.formatInput("percent", chipopen_int) +
                                " </div></div>";
                                // pdf_html1 +='<td class="">'+ helper.formatInput("percent", chipopen_int)+'</td>';

                        } else {
                            pdf_html +=
                                '<div class="column-005"><div class="info-box chip-open-rate-value table-cell-grey"> ' +
                                chipopen_int +
                                '<div class="corner-bottom-right-bar"><img src="'+site_url+'/wp-content/themes/chipadvisorreffered/assets/img/bottom-right-bar.png" alt="corner" class=""></div></div></div>';

                                // pdf_html1 +='<td class="">_____________________</td>';
                        }

                        if (ia_int != element_mapping.elementMap.strings[lang].notAvailable) {
                            pdf_html +=
                                '<div class="column-003"><div class="info-box income-advantage-rate-value table-cell-green col-pdf-'+current+'"> ' +
                                helper.formatInput("percent", ia_int) +
                                " </div></div>";

                                // pdf_html1 +='<td class="">' + helper.formatInput("percent", ia_int) +'</td>';

                        } else {
                            pdf_html +=
                                '<div class="column-003"><div class="info-box income-advantage-rate-value table-cell-grey col-pdf-'+current+'"> ' +
                                ia_int +
                                " </div></div>";

                                // pdf_html1 +='<td class="">'+ia_int+'</td>';
                        }

                    }

                    // jQuery(".option-table-content tbody tr:not(:first)").remove();
                    // jQuery(".option-table-content tbody tr:not(:lt(2))").remove();
                    jQuery(".option-table-content tbody").append(rates_html);
                    jQuery(".pdf-container .intro-box.table-append").append(pdf_html);
                    // jQuery(".rates-table tbody").append(// // pdf_html1);
                }
                term_drop.chip = chip_dd;
                term_drop.chipmax = chipmax_dd;
                term_drop.chipopen = chipopen_dd;
                term_drop.ia = ia_dd;
                eventListenerForTable();
                soapAPIRequest(
                    quote_calculator.home_type,
                    { age: quote_calculator.age1, gender: quote_calculator.gen1 },
                    { age: quote_calculator.age2, gender: quote_calculator.gen2 },
                    quote_calculator.est_prop_value,
                    quote_calculator.postal_code,
                    quote_calculator.city
                );
                /* to make inactive elements unclickable */
                


            }
            jQuery(".product-options table .aria-tooltip").on("focusin", function () {
                jQuery(this).attr("aria-hidden", "false");
            });
            jQuery(".product-options table .aria-tooltip").on("focusout", function () {
                jQuery(this).attr("aria-hidden", "true");
            });

            function eventListenerForTable() {


                jQuery(
                    ".product-options td.active"
                ).on("click", function (event) {

                    jQuery('.accordion-3').addClass("hidden");
                    jQuery('.accordion-4').addClass("hidden");
                    if (!event.target.classList.contains("active")) {
                        return;
                    }
                    
                    jQuery("#logo-chip,#logo-ia,#logo-max,#logo-open").css("opacity", "0.5");
                    if (event.target.classList.contains("selected-chip-rate")) {
                        event.target.classList.remove("selected-chip-rate");
                        //$(this).prop('checked', false);
                        product_selection.product_rate = 0;
                        product_selection.product_duration = "";
                        product_selection.product_name = "";
                        $("#selected-prod").val(0);
                        $('input[type="radio"]').prop('checked', false);

                        $(".accordion-3").hide();
                        $('#selected-prod-details').remove();
                        $(".ELA-bubble").append('<span id="selected-prod-details">You selected <b>X</b> at <b>X</b> for <b>X</b> </span>');
                    } else {
                        afterScrollUp();
                        jQuery(
                            "td.active.chip-max-rate-value,td.active.chip-open-rate-value,td.active.chip-rm-rate-value,td.active.income-advantage-rate-value"
                        ).removeClass("selected-chip-rate");
                        event.target.classList.add("selected-chip-rate");
                        $("#selected-prod").val(0);
                        if ($(this).hasClass('chip-rm-rate-value')) {
                            $("#selected-prod").val(1);
                        }
                        if ($(this).hasClass('income-advantage-rate-value')) {
                            $("#selected-prod").val(2);
                        }
                        if ($(this).hasClass('chip-max-rate-value')) {
                            $("#selected-prod").val(3);
                        }
                        if ($(this).hasClass('chip-open-rate-value')) {
                            $("#selected-prod").val(4);
                        }

                        var closestRadio = $('.selected-chip-rate').find('input[type="radio"]');
                        closestRadio.prop('checked', true);
                        jQuery("#custom-error-label").empty();

                        if (event.target.classList.contains("chip-max-rate-value")) {
                            product_selection.product_name = element_mapping.elementMap.strings[lang].max;
                            jQuery("#logo-max").css("opacity", "1");
                            jQuery(element_mapping.elementMap.financial_illustration_calculator.term_length).html(term_drop.chipmax);
                        } else if (event.target.classList.contains("chip-open-rate-value")) {
                            product_selection.product_name = element_mapping.elementMap.strings[lang].open;
                            jQuery("#logo-open").css("opacity", "1");
                            jQuery(element_mapping.elementMap.financial_illustration_calculator.term_length).html(term_drop.chipopen);
                        } else if (event.target.classList.contains("chip-rm-rate-value")) {
                            product_selection.product_name = element_mapping.elementMap.strings[lang].chip;
                            jQuery("#logo-chip").css("opacity", "1");
                            jQuery(element_mapping.elementMap.financial_illustration_calculator.term_length).html(term_drop.chip);
                        } else if (event.target.classList.contains("income-advantage-rate-value")) {
                            product_selection.product_name = element_mapping.elementMap.strings[lang].ia;
                            jQuery("#logo-ia").css("opacity", "1");
                            jQuery(element_mapping.elementMap.financial_illustration_calculator.term_length).html(term_drop.ia);
                        }
                        product_selection.posted_rate = helper.formatInput("", event.target.dataset.postedRate);
                        product_selection.product_rate = helper.formatInput("", event.target.dataset.specialRate);
                        product_selection.product_duration = event.target.parentElement.firstChild.innerText;

                        var prod = '';
                        if( $("#selected-prod").val() == 1)  prod = 'CHIP Reverse Mortgage';
                        if( $("#selected-prod").val() == 2)  prod = 'Income Advantage';
                        if( $("#selected-prod").val() == 3)  prod = 'CHIP Max';
                        if( $("#selected-prod").val() == 4)  prod = 'CHIP Open';
                        if( $("#selected-prod").val() == 0)  prod = '';

                        $('#selected-prod-details').remove();
                        $(".ELA-bubble").append('<span id="selected-prod-details">You selected <b>'+ prod +'</b> at <b>'+ event.target.dataset.specialRate +'</b> for <b>'+ event.target.parentElement.firstChild.innerText +'</b> </span>');
                    }
                });
            }

            function buildTable(data) {
                var popupcontent,
                    table,
                    row,
                    fnotebln = true;
                var disclaimerBullet = 0;
                popupcontent = jQuery("<div></div>");
                table = jQuery("<table class='pop-tb'></table>");
                row = jQuery("<tr class='title-row'></tr>");
                if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
                    element_mapping.elementMap.strings[lang].table.tableHeadingIA.forEach(function (title) {
                        row.append("<th>" + title + "</th>");
                    });
                } else {
                    element_mapping.elementMap.strings[lang].table.tableHeading.forEach(function (title) {
                        row.append("<th>" + title + "</th>");
                    });
                }
                table.append(row);
                data.forEach(function (d, i) {
                    row = jQuery("<tr></tr>");
                    if (i % 2 === 0) { row.addClass("even-row"); }

                    if(i > 0){
                        row.append("<td>" + i + "</td>"); //year
                    }else{
                        row.append("<td>Current State</td>"); //year
                    }

                    row.append("<td>" + helper.formatInput("currency_round", d.mort_amt).replace(/\s/gi, "&nbsp;") + "</td>"); //principal
                    row.append("<td>" + helper.formatInput("percent", d.int_rate).replace(/\s/gi, "&nbsp;") + "</td>"); //interest rate
                    if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
                        row.append("<td>" + helper.formatInput("percent", d.planned_advance_rate).replace(/\s/gi, "&nbsp;") + "</td>"); //interest rate
                    }
                    row.append("<td>" + helper.formatInput("currency_round", d.acc_ann_int).replace(/\s/gi, "&nbsp;") + "</td>"); //accrued annual interest
                    row.append("<td>" + helper.formatInput("currency_round", d.mort_balance).replace(/\s/gi, "&nbsp;") + "</td>"); //est eoy mort bal
                    row.append("<td>" + helper.formatInput("currency_round", d.est_home_val).replace(/\s/gi, "&nbsp;") + "</td>"); //est home value
                    row.append("<td>" + helper.formatInput("currency_round", d.est_home_equity).replace(/\s/gi, "&nbsp;") + "</td>"); //est rem home equity
                    if (d.est_home_equity <= 0 && fnotebln) {
                        row.find("td:last").html(row.find("td:last").text() + "<sup>†</sup>");
                        fnotebln = false;
                    }
                    table.append(row);
                });

                popupcontent.append(table);
                if (!fnotebln) {
                    popupcontent.append("<div class='footnote'>† " + element_mapping.elementMap.strings[lang].table.tableFootNote + "</div>");
                }
                if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
                    disclaimerBullet++;
                    popupcontent.append(
                        "<div class='footnote'><sup>" +
                        disclaimerBullet +
                        "</sup> " +
                        element_mapping.elementMap.strings[lang].table.plannedAdvance +
                        " </div>"
                    );
                }
                if (isSpeciaRate) {
                    disclaimerBullet++;
                    popupcontent.append(
                        "<div class='footnote'><sup>" +
                        disclaimerBullet +
                        "</sup> " +
                        element_mapping.elementMap.strings[lang].table.specialRate +
                        "</div>"
                    );
                }

                popupcontent.append("<div class='footnote'><br></div>");

                return { popupcontent: popupcontent, spBulletNumber: disclaimerBullet };
            }
            function buildPDFTable(data) {
                var table, row, rowChild, roundedCorners;
                var fnotebln = true;
                var bulletNumber = 0;
                table = jQuery("<div class='table-container-003'></div>");

                row = jQuery('<div class="table-row-odd table-title"></div>');
                if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
                    rowChild = jQuery('<pdf-columns columns="2% 8% 12% 9% 12% 11% 16% 14% 14% 0%"></pdf-columns>');
                } else {
                    rowChild = jQuery('<pdf-columns columns="2% 7% 15% 12% 15% 15% 15% 15% 4%"></pdf-columns>');
                }
                rowChild.append("<div class='left-cap'></div>");
                if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
                    element_mapping.elementMap.strings[lang].table.tableHeadingIA.forEach(function (title, i) {
                        rowChild.append("<div class='cell-00" + (i + 1) + "'>" + title + "</div>");
                    });
                } else {
                    element_mapping.elementMap.strings[lang].table.tableHeading.forEach(function (title, i) {
                        rowChild.append("<div class='cell-00" + (i + 1) + "'>" + title + "</div>");
                    });
                }

                rowChild.append('<div class="right-cap"></div>');
                row.append(rowChild);

                roundedCorners =
                    '<div class="corner-top-left-bar"><img src="'+site_url+'/wp-content/themes/chipadvisorreffered/assets/img/top-left-bar.png" alt="corner" class=""></div><div class="corner-top-right-bar"><img src="'+site_url+'/wp-content/themes/chipadvisorreffered/assets/img/top-right-bar.png" alt="corner" class=""></div><div class="corner-bottom-left-bar"><img src="'+site_url+'/wp-content/themes/chipadvisorreffered/assets/img/bottom-left-bar.png" alt="corner" class=""></div><div class="corner-bottom-right-bar"><img src="'+site_url+'/wp-content/themes/chipadvisorreffered/assets/img/bottom-right-bar.png" alt="corner" class=""></div>';

                // row.append(roundedCorners);

                table.append(row);
                jQuery("[data-benefit-box]").removeClass("hidden");
                data.forEach(function (d, i) {
                    // i == 11 ? jQuery("[data-benefit-box]").addClass("hidden") : "";
                    var evenClass = i % 2 === 0 ? "table-row-even" : "table-row-odd",
                        capLeft =
                            i % 2 === 0 ? '<img src="'+site_url+'/wp-content/themes/chipadvisorreffered/assets/img/table-cap-left.jpg" alt="corner" class="home-img">' : "",
                        capRight =
                            i % 2 === 0 ? '<img src="'+site_url+'/wp-content/themes/chipadvisorreffered/assets/img/table-cap-right.jpg" alt="corner" class="home-img">' : "";

                    row = jQuery('<div class="' + evenClass + '"></div>');
                    if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
                        rowChild = jQuery('<pdf-columns columns="2% 8% 12% 9% 12% 11% 16% 14% 14% 0%"></pdf-columns>');
                    } else {
                        rowChild = jQuery('<pdf-columns columns="2% 7% 15% 12% 15% 15% 15% 15% 4%"></pdf-columns>');
                    }
                    rowChild.append('<div class="left-cap"></div>');
                    if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
                        // rowChild.append("<div class='cell-001'>" + i + "</div>"); //year

                        if(i > 0){
                            rowChild.append("<div class='cell-001'>" + i + "</div>"); //year
                        }else{
                            rowChild.append("<div class='cell-001'>Current State</div>"); //year
                        }

                        rowChild.append("<div class='cell-002'>" + helper.formatInput("currency_round", d.mort_amt) + "</div>"); //principal
                        rowChild.append("<div class='cell-003'>" + helper.formatInput("percent", d.int_rate) + "</div>"); //interest rate
                        rowChild.append("<div class='cell-004'>" + helper.formatInput("percent", d.planned_advance_rate) + "</div>"); //accrued annual interest
                        rowChild.append("<div class='cell-005'>" + helper.formatInput("currency_round", d.acc_ann_int) + "</div>"); //accrued annual interest
                        rowChild.append("<div class='cell-006'>" + helper.formatInput("currency_round", d.mort_balance) + "</div>"); //est eoy mort bal
                        rowChild.append("<div class='cell-007'>" + helper.formatInput("currency_round", d.est_home_val) + "</div>"); //est home value
                        rowChild.append("<div class='cell-008'>" + helper.formatInput("currency_round", d.est_home_equity) + "</div>"); //est rem home equity
                    } else {
                        
                        if(i > 0){
                            rowChild.append("<div class='cell-001'>" + i + "</div>"); //year
                        }else{
                            rowChild.append("<div class='cell-001'>Current State</div>"); //year
                        }

                        rowChild.append("<div class='cell-002'>" + helper.formatInput("currency_round", d.mort_amt) + "</div>"); //principal
                        rowChild.append("<div class='cell-003'>" + helper.formatInput("percent", d.int_rate) + "</div>"); //interest rate
                        rowChild.append("<div class='cell-004'>" + helper.formatInput("currency_round", d.acc_ann_int) + "</div>"); //accrued annual interest
                        rowChild.append("<div class='cell-005'>" + helper.formatInput("currency_round", d.mort_balance) + "</div>"); //est eoy mort bal
                        rowChild.append("<div class='cell-006'>" + helper.formatInput("currency_round", d.est_home_val) + "</div>"); //est home value
                        rowChild.append("<div class='cell-007'>" + helper.formatInput("currency_round", d.est_home_equity) + "</div>"); //est rem home equity
                    }

                    rowChild.append('<div class="right-cap"></div>');

                    row.append(rowChild);
                    if (d.est_home_equity <= 0 && fnotebln) {
                        if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
                            row.find(".cell-008").html(row.find(".cell-008").text() + "<sup>†</sup>");
                        } else {
                            row.find(".cell-007").html(row.find(".cell-007").text() + "<sup>†</sup>");
                        }
                        fnotebln = false;
                    }
                    // row.append(roundedCorners);

                    table.append(row);
                });
                if (!fnotebln) {
                    jQuery(".foot-note-zero-he").css("display", "inline-block");
                } else {
                    jQuery(".foot-note-zero-he").css("display", "none");
                }
                if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
                    bulletNumber++;
                    jQuery(".ia-sup").text(bulletNumber);
                    jQuery(".pdf-container-fullreport .income-pdf-advantage-only").css("display", "inline-block");
                } else {
                    jQuery(".pdf-container-fullreport .income-pdf-advantage-only").css("display", "none");
                }
                jQuery(".pdf-container-fullreport")
                    .find(".table-container-003")
                    .replaceWith(table);

                return ++bulletNumber;
            }
            jQuery("[data-customize-report]").on("click", function () {
                jQuery("#customize-popup").removeClass("hidden");
                jQuery("#customize-popup").addClass("popup-open");

                // heading4

                jQuery('html, body').animate({
                    scrollTop: jQuery('.remaining').offset().top
                }, 1000); 
            });
            jQuery("#customize-popup .popup-close-button-2").on("click", function () {
                closeCustomizationPopUp();
            });
            function closeCustomizationPopUp() {
                if (jQuery("#customize-popup").hasClass("popup-open")) {
                    jQuery("#customize-popup").addClass("hidden");
                    jQuery("#customize-popup").removeClass("popup-open");
                    jQuery("#customize-popup input").removeClass("error-outline");
                    jQuery("#customize-popup input").val("");
                }
            }
            jQuery("[data-download-customize-report]").on("keydown", function (e) {
                if (e.which == 9) {
                    jQuery("#customize-popup .popup-close-button-2").focus();
                }
                event.preventDefault();
            });
            jQuery("[data-download-customize-report]").on("click", function () {
                var date_term = "";
                lang == "en" ? (date_term = "mmmm dd, yyyy") : (date_term = "dd mmmm yyyy");

               var resultValidate = jQuery("#generate-pdf-popup").valid();

            //    console.info("resultValidate",resultValidate);

            //    return;
                // _ret = validateCustomReport(this);
                if (resultValidate) {
                    data_final_pdf.mortgageAmount = helper.formatInput("currency_round", finalRes[0].mort_amt);
                    data_final_pdf.estHomeValue = helper.formatInput("currency_round", final_calculation.estHomeValue);
                    data_final_pdf.interestRate = helper.formatInput("percent_round", final_calculation.interestRate);
                    data_final_pdf.appreciateRate = helper.formatInput("percent_round", final_calculation.appreciateRate);
                    data_final_pdf.numberYears = helper.formatInput("", final_calculation.numberYears);
                    data_final_pdf.advanceAmount = helper.formatInput("currency_round", final_calculation.advanceAmount);
                    data_final_pdf.plannedAdvance = helper.formatInput("", final_calculation.plannedAdvance);
                    data_final_pdf.term = product_selection.product_duration;
                    jQuery(".selected-product").text(product_selection.product_name);
                    if (data_final_pdf.numberYears > 1) {
                        lang == "en"
                            ? (data_final_pdf.numberYears = data_final_pdf.numberYears + " Years")
                            : (data_final_pdf.numberYears = data_final_pdf.numberYears + " ans");
                    } else {
                        lang == "en"
                            ? (data_final_pdf.numberYears = data_final_pdf.numberYears + " Year")
                            : (data_final_pdf.numberYears = data_final_pdf.numberYears + " an");
                    }
                    if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
                        data_final_pdf.int_amt_calc = rmlibrary_formatting.formatCurrency(findIAinterest(finalRes.length), {
                            lang: lang,
                            decPlaces: 0,
                        });
                        data_final_pdf.mort_amt_calc = rmlibrary_formatting.formatCurrency(finalRes[finalRes.length - 1].mort_amt, {
                            lang: lang,
                            decPlaces: 0,
                        });
                    } else {
                        data_final_pdf.mort_amt_calc = rmlibrary_formatting.formatCurrency(finalRes[0].mort_balance, { lang: lang, decPlaces: 0 });
                        data_final_pdf.int_amt_calc = rmlibrary_formatting.formatCurrency(
                            finalRes[final_calculation.numberYears].mort_balance - finalRes[0].mort_balance,
                            {
                                lang: lang,
                                decPlaces: 0,
                            }
                        );
                    }
                    data_final_pdf.int_amt = rmlibrary_formatting.formatCurrency(0, { lang: lang, decPlaces: 0 });
                    data_final_pdf.value_calc = rmlibrary_formatting.formatCurrency(finalRes[final_calculation.numberYears].est_home_val, {
                        lang: lang,
                        decPlaces: 0,
                    });
                    data_final_pdf.home_eqt_calc = rmlibrary_formatting.formatCurrency(finalRes[final_calculation.numberYears].est_home_equity, {
                        lang: lang,
                        decPlaces: 0,
                    });
                    data_final_pdf.home_eqt = rmlibrary_formatting.formatCurrency(finalRes[0].est_home_equity, { lang: lang, decPlaces: 0 });
                    data_final_pdf.chip_product = product_selection.product_name;
                    var pdfContainer = jQuery(".pdf-container-fullreport");

                    pdfContainer.find("[data-pdf-date]").text(rmlibrary_formatting.formatDate(new Date(), date_term, lang));

                    pdfContainer.find("[data-pdf-value]").each(function (idx) {
                        jQuery(this).text(data_final_pdf[jQuery(this).data("pdfValue")]);
                    });
                    pdfContainer.find(".name").each(function (idx) {
                        jQuery(this).css("display", "inline-block");
                    });
                    if (
                        isNullOrEmpty(jQuery("#customize-popup #client-custom .fname").val()) &&
                        isNullOrEmpty(jQuery("#customize-popup #client-custom .lname").val())
                    ) {
                        pdfContainer.find(".user-name").each(function (idx) {
                            jQuery(this).css("display", "none");
                        });
                        // uName
                        pdfContainer.find(".uName").each(function (idx) {
                            jQuery(this).css("display", "none");
                        });
                        pdfContainer.find(".report-stem").text(element_mapping.elementMap.strings[lang].upperBased);
                    } else if (
                        !isNullOrEmpty(jQuery("#customize-popup #client-custom .fname").val()) ||
                        !isNullOrEmpty(jQuery("#customize-popup #client-custom .lname").val())
                    ) {
                        jQuery(".user-name").css("display", "inline-block");
                        jQuery(".user-name").text(
                            jQuery("#customize-popup #client-custom .fname").val() +
                            " " +
                            jQuery("#customize-popup #client-custom .lname").val()
                        );
                        if (!isNullOrEmpty(jQuery("#customize-popup #client-custom .fname").val())) {
                            jQuery(".user-fname").css("display", "inline-block");
                            pdfContainer.find(".report-stem").text(element_mapping.elementMap.strings[lang].lowerBased);
                            jQuery(".user-fname").text(jQuery("#customize-popup #client-custom .fname").val() + ",");
                        } else {
                            jQuery(".user-fname").css("display", "none");
                            pdfContainer.find(".report-stem").text(element_mapping.elementMap.strings[lang].upperBased);
                        }
                    }
                    jQuery(".advisor-name-phone").text(
                        jQuery("#customize-popup #advisor-custom .fname").val() +
                        " " +
                        jQuery("#customize-popup #advisor-custom .lname").val() +
                        " " +
                        jQuery("input[name='aphone']").val()
                    );
                    jQuery(".advisor-name").text(
                        jQuery("#customize-popup #advisor-custom .fname").val() +
                        " " +
                        jQuery("#customize-popup #advisor-custom .lname").val()
                    );
                    jQuery(".advisor-email").text(jQuery("#customize-popup #advisor-custom .email").val());
                    jQuery(".advisor-phone").text(jQuery("input[name='aphone']").val());
                    /*jQuery("a.advisor-phone").attr(
                        "href",
                        "tel:" + helper.formatInput("", jQuery("#customize-popup #advisor-custom .number1").val())
                    );*/
                    var pdfTableReturn = buildPDFTable(finalRes);
                    if (isSpeciaRate) {
                        jQuery(".special-rate-sup").text(pdfTableReturn);
                        jQuery(".pdf-container-fullreport, .special-rates-only , .special-rate-sup").css("display", "inline-block");
                    } else {
                        jQuery(".pdf-container-fullreport, .special-rates-only, .special-rate-sup").css("display", "none");
                    }
                    jQuery("#pdf-main-title-html").text(element_mapping.elementMap.strings[lang].pdfNames.pdf2);
                    jQuery(".customizeable-report-only").css("display", "block");
                    benefitBoxPDF();
                    fetchGraphAndDownload(element_mapping.elementMap.strings[lang].pdfNames.pdf2);
                }
            });

            function benefitBoxPDF() {
                jQuery(".benefit-box").css("display", "none");
                if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
                    jQuery(".income-advantage-benefit-box").css("display", "block");
                } else if (product_selection.product_name == element_mapping.elementMap.strings[lang].chip) {
                    jQuery(".reverse-mortgage-benefit-box").css("display", "block");
                } else if (product_selection.product_name == element_mapping.elementMap.strings[lang].max) {
                    jQuery(".chip-max-benefit-box").css("display", "block");
                } else if (product_selection.product_name == element_mapping.elementMap.strings[lang].open) {
                    jQuery(".chip-open-benefit-box").css("display", "block");
                }
            }

            jQuery("#customize-popup #advisor-custom input").on("change", function () {
                if (jQuery(this).hasClass("fname")) {
                    if (isNullOrEmpty(jQuery("#customize-popup #advisor-custom .fname").val())) {
                        jQuery("#customize-popup #advisor-custom .fname").addClass("error-outline");
                    } else {
                        jQuery("#customize-popup #advisor-custom .fname").removeClass("error-outline");
                    }
                }
                if (jQuery(this).hasClass("lname")) {
                    if (isNullOrEmpty(jQuery("#customize-popup #advisor-custom .lname").val())) {
                        jQuery("#customize-popup #advisor-custom .lname").addClass("error-outline");
                    } else {
                        jQuery("#customize-popup #advisor-custom .lname").removeClass("error-outline");
                    }
                }
                if (jQuery(this).hasClass("email")) {
                    if (
                        isNullOrEmpty(jQuery("#customize-popup #advisor-custom .email").val()) ||
                        !validateEmail(jQuery("#customize-popup #advisor-custom .email").val())
                    ) {
                        jQuery("#customize-popup #advisor-custom .email").addClass("error-outline");
                    } else {
                        jQuery("#customize-popup #advisor-custom .email").removeClass("error-outline");
                    }
                }
                if (jQuery(this).hasClass("number1")) {
                    if (
                        isNullOrEmpty(jQuery("#customize-popup #advisor-custom .number1").val()) ||
                        !validatePhoneNumber(jQuery("#customize-popup #advisor-custom .number1").val())
                    ) {
                        jQuery("#customize-popup #advisor-custom .number1").addClass("error-outline");
                    } else {
                        jQuery("#customize-popup #advisor-custom .number1").removeClass("error-outline");
                        var formattedNumber = jQuery("#customize-popup #advisor-custom .number1")
                            .val()
                            .replace(/(\d{3})(\d{3})(\d{4})/, "$1-$2-$3");
                        jQuery("#customize-popup #advisor-custom .number1").val(formattedNumber);
                    }
                }
            });


            function validateCustomReport(focusElement) {
                var _ret = true;
                var err_array = [];
                var err_msg = "";
                var isFocusedFound = true;
                if (isNullOrEmpty(jQuery("#customize-popup #advisor-custom .fname").val())) {
                    _ret = false;
                    jQuery("#customize-popup #advisor-custom .fname").addClass("error-outline");
                    if (isFocusedFound) {
                        focusElement = jQuery("#customize-popup #advisor-custom .fname")[0];
                        isFocusedFound = false;
                    }
                    err_array.push(element_mapping.elementMap.strings[lang].popUpErrors.firstName.required);
                } else {
                    jQuery("#customize-popup #advisor-custom .fname").removeClass("error-outline");
                }
                if (isNullOrEmpty(jQuery("#customize-popup #advisor-custom .lname").val())) {
                    _ret = false;
                    jQuery("#customize-popup #advisor-custom .lname").addClass("error-outline");
                    if (isFocusedFound) {
                        focusElement = jQuery("#customize-popup #advisor-custom .lname")[0];
                        isFocusedFound = false;
                    }
                    err_array.push(element_mapping.elementMap.strings[lang].popUpErrors.lastName.required);
                } else {
                    jQuery("#customize-popup #advisor-custom .lname").removeClass("error-outline");
                }
                if (isNullOrEmpty(jQuery("#customize-popup #advisor-custom .email").val())) {
                    _ret = false;
                    jQuery("#customize-popup #advisor-custom .email").addClass("error-outline");
                    if (isFocusedFound) {
                        focusElement = jQuery("#customize-popup #advisor-custom .email")[0];
                        isFocusedFound = false;
                    }
                    err_array.push(element_mapping.elementMap.strings[lang].popUpErrors.email.required);
                } else if (!validateEmail(jQuery("#customize-popup #advisor-custom .email").val())) {
                    _ret = false;
                    jQuery("#customize-popup #advisor-custom .email").addClass("error-outline");
                    if (isFocusedFound) {
                        focusElement = jQuery("#customize-popup #advisor-custom .email")[0];
                        isFocusedFound = false;
                    }
                    err_array.push(element_mapping.elementMap.strings[lang].popUpErrors.email.wrongFormat);
                } else {
                    jQuery("#customize-popup #advisor-custom .email").removeClass("error-outline");
                }

                if (isNullOrEmpty(jQuery("#customize-popup #advisor-custom .number1").val())) {
                    _ret = false;
                    jQuery("#customize-popup #advisor-custom .number1").addClass("error-outline");
                    if (isFocusedFound) {
                        focusElement = jQuery("#customize-popup #advisor-custom .number1")[0];
                        isFocusedFound = false;
                    }
                    err_array.push(element_mapping.elementMap.strings[lang].popUpErrors.phone.required);
                } else if (!validatePhoneNumber(jQuery("#customize-popup #advisor-custom .number1").val())) {
                    _ret = false;
                    jQuery("#customize-popup #advisor-custom .number1").addClass("error-outline");
                    if (isFocusedFound) {
                        focusElement = jQuery("#customize-popup #advisor-custom .number1")[0];
                        isFocusedFound = false;
                    }
                    err_array.push(element_mapping.elementMap.strings[lang].popUpErrors.phone.wrongFormat);
                } else {
                    jQuery("#customize-popup #advisor-custom .number1").removeClass("error-outline");
                }
                for (var i = 0; i < err_array.length; i++) {
                    if (i == err_array.length - 1) {
                        err_msg += err_array[i];
                    } else {
                        err_msg += err_array[i] + "<br>";
                    }
                }
                if (err_array.length != 0) {
                    jQuery("#customize-popup").addClass("z-index-low");
                    // console.info(err_msg);
                    // setTimeout(function () {
                    //     helper.openPopup(element_mapping.elementMap.strings[lang].popheading.error, err_msg);
                    //     helper.applyPopupAccessibility(focusElement, jQuery("[data-info-popup]"));
                    // }, 500);
                }
                return _ret;
            }


            jQuery("[data-download-button]").on("click", function () {
                data_final_pdf.mortgageAmount = helper.formatInput("currency_round", finalRes[0].mort_amt);
                data_final_pdf.estHomeValue = helper.formatInput("currency_round", final_calculation.estHomeValue);
                data_final_pdf.interestRate = helper.formatInput("percent_round", final_calculation.interestRate);
                data_final_pdf.appreciateRate = helper.formatInput("percent_round", final_calculation.appreciateRate);
                data_final_pdf.numberYears = helper.formatInput("", final_calculation.numberYears);
                data_final_pdf.advanceAmount = helper.formatInput("currency_round", final_calculation.advanceAmount);
                data_final_pdf.plannedAdvance = helper.formatInput("", final_calculation.plannedAdvance);
                data_final_pdf.term = product_selection.product_duration;
                jQuery(".selected-product").text(product_selection.product_name);
                if (data_final_pdf.numberYears > 1) {
                    lang == "en"
                        ? (data_final_pdf.numberYears = data_final_pdf.numberYears + " Years")
                        : (data_final_pdf.numberYears = data_final_pdf.numberYears + " ans");
                } else {
                    lang == "en"
                        ? (data_final_pdf.numberYears = data_final_pdf.numberYears + " Year")
                        : (data_final_pdf.numberYears = data_final_pdf.numberYears + " an");
                }
                if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
                    data_final_pdf.int_amt_calc = rmlibrary_formatting.formatCurrency(findIAinterest(finalRes.length), {
                        lang: lang,
                        decPlaces: 0,
                    });
                    data_final_pdf.mort_amt_calc = rmlibrary_formatting.formatCurrency(finalRes[finalRes.length - 1].mort_amt, {
                        lang: lang,
                        decPlaces: 0,
                    });
                } else {
                    data_final_pdf.mort_amt_calc = rmlibrary_formatting.formatCurrency(finalRes[0].mort_balance, { lang: lang, decPlaces: 0 });
                    data_final_pdf.int_amt_calc = rmlibrary_formatting.formatCurrency(
                        finalRes[final_calculation.numberYears].mort_balance - finalRes[0].mort_balance,
                        {
                            lang: lang,
                            decPlaces: 0,
                        }
                    );
                }
                data_final_pdf.value_calc = rmlibrary_formatting.formatCurrency(finalRes[final_calculation.numberYears].est_home_val, {
                    lang: lang,
                    decPlaces: 0,
                });
                data_final_pdf.home_eqt_calc = rmlibrary_formatting.formatCurrency(finalRes[final_calculation.numberYears].est_home_equity, {
                    lang: lang,
                    decPlaces: 0,
                });
                data_final_pdf.home_eqt = rmlibrary_formatting.formatCurrency(finalRes[0].est_home_equity, { lang: lang, decPlaces: 0 });
                data_final_pdf.chip_product = product_selection.product_name;
                var pdfContainer = jQuery(".pdf-container-fullreport");
                lang == "en"
                    ? pdfContainer.find("[data-pdf-date]").text(rmlibrary_formatting.formatDate(new Date(), "mmmm dd, yyyy", lang))
                    : pdfContainer.find("[data-pdf-date]").text(rmlibrary_formatting.formatDate(new Date(), "dd mmmm yyyy", lang));
                pdfContainer.find("[data-pdf-value]").each(function (idx) {
                    jQuery(this).text(data_final_pdf[jQuery(this).data("pdfValue")]);
                });
                pdfContainer.find(".name").each(function (idx) {
                    jQuery(this).css("display", "none");
                });
                pdfContainer.find(".report-stem").text(element_mapping.elementMap.strings[lang].upperBased);
                var pdfTableReturn = buildPDFTable(finalRes);
                if (isSpeciaRate) {
                    jQuery(".special-rate-sup").text(pdfTableReturn);
                    jQuery(".pdf-container-fullreport, .special-rates-only , .special-rate-sup").css("display", "inline-block");
                } else {
                    jQuery(".pdf-container-fullreport, .special-rates-only, .special-rate-sup").css("display", "none");
                }
                jQuery("#pdf-main-title-html").text(element_mapping.elementMap.strings[lang].pdfNames.pdf1);
                jQuery(".customizeable-report-only").css("display", "none");
                benefitBoxPDF();
                fetchGraphAndDownload(element_mapping.elementMap.strings[lang].pdfNames.pdf1);
            });

            function fetchGraphAndDownload(nameOfPdf) {
                // jQuery("#devicePix").text(devicePixelRatio);
                var whichId = "canvas-graph-only";
                var arrowPoint = { arrowPointY: 0, arrowPointX: 0 };
                if (mapping[mapping.length - 1].diff > 0) {
                    arrowPoint = graph.maketheCurl(
                        whichId,
                        graphMapping[graphMapping.length - 1].x * devicePixelRatio - 10,
                        graphMapping[graphMapping.length - 1].yHome * devicePixelRatio,
                        graphMapping[graphMapping.length - 1].x * devicePixelRatio - 10,
                        graphMapping[graphMapping.length - 1].yInterest * devicePixelRatio,
                        false,
                        3,
                        "white"
                    );
                    var canvas = document.getElementById(whichId);
                    var ctx = canvas.getContext("2d");
                    ctx.webkitImageSmoothingEnabled = false;
                    ctx.mozImageSmoothingEnabled = false;
                    ctx.imageSmoothingEnabled = false;
                    var img = document.getElementById("graph-bubble");
                    var fontSize;
                    if (jQuery(".mobile-graph").is(":visible")) {
                        fontSize = 50 * devicePixelRatio;
                    } else {
                        fontSize = 30 * devicePixelRatio;
                    }
                    ctx.font = fontSize + "px 'Open Sans', sans-serif";
                    var enlargedTextBoxWidth =
                        getTextWidth(rmlibrary_formatting.formatCurrency(mapping[mapping.length - 1].diff, { lang: lang, decPlaces: 0 }), ctx.font) *
                        1.2;
                    var imgX = arrowPoint.arrowPointX - enlargedTextBoxWidth;
                    var imgY = arrowPoint.arrowPointY;
                    var imgWidth = enlargedTextBoxWidth;
                    var imgHeight = fontSize * 1.5;
                    ctx.drawImage(img, imgX, imgY - imgHeight / 2, imgWidth, imgHeight);

                    ctx.textBaseline = "middle";
                    ctx.textAlign = "center";
                    ctx.fillStyle = "#00414d";
                    ctx.font = fontSize + "px 'Open Sans', sans-serif";
                    ctx.fillText(
                        rmlibrary_formatting.formatCurrency(mapping[mapping.length - 1].diff, { lang: lang, decPlaces: 0 }),
                        imgX + enlargedTextBoxWidth / 2.1,
                        imgY
                    );
                }
                var urlString = jQuery("#" + whichId)[0].toDataURL("image/png", 1.0);
                jQuery("#client-pdf-content .graph img").attr("src", urlString);
                pdf.generateSecondPDF(nameOfPdf);
            }

            function updateResults(year) {
                var yearsText = inYearsText(year);
                jQuery("#pageResults #resultTable tr:eq(0) th:eq(2) b").text(inYearsText(year));
                jQuery("#pageResults #resultTable tr:eq(1) td:eq(2)").text(
                    rmlibrary_formatting.formatCurrency(finalRes[year].est_home_val, { lang: lang, decPlaces: 0 })
                );
                if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
                    jQuery("#pageResults #resultTable tr:eq(2) td:eq(2)").text(
                        rmlibrary_formatting.formatCurrency(finalRes[year].mort_amt, { lang: lang, decPlaces: 0 })
                    );
                } else {
                    jQuery("#pageResults #resultTable tr:eq(2) td:eq(2)").text(
                        rmlibrary_formatting.formatCurrency(finalRes[0].mort_balance, { lang: lang, decPlaces: 0 })
                    );
                }
                if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
                    jQuery("#pageResults #resultTable tr:eq(3) td:eq(2)").text(
                        rmlibrary_formatting.formatCurrency(findIAinterest(year + 1), { lang: lang, decPlaces: 0 })
                    );
                } else {
                    jQuery("#pageResults #resultTable tr:eq(3) td:eq(2)").text(
                        rmlibrary_formatting.formatCurrency(finalRes[year].mort_balance - finalRes[0].mort_balance, { lang: lang, decPlaces: 0 })
                    );
                }
                jQuery("#pageResults #resultTable tr:eq(4) td:eq(2)").text(
                    rmlibrary_formatting.formatCurrency(finalRes[year].est_home_equity, { lang: lang, decPlaces: 0 })
                );
                //
                jQuery("[data-disp-yrs]").text(yearsText.substring(yearsText.indexOf(" ")));
                // Add non-breaking space for French.
                var homeEquityValue = rmlibrary_formatting.formatCurrency(finalRes[year].est_home_equity, { lang: lang, decPlaces: 0 });
                if (lang === "fr") {
                    homeEquityValue = homeEquityValue.replace(/\s/gi, "&nbsp;");
                }
                jQuery("[data-disp-eqty]").html(homeEquityValue);
            }
            function inYearsText(years) {
                return years === 1 || years === 0
                    ? element_mapping.elementMap.strings[lang].inYear.replace("___", years)
                    : element_mapping.elementMap.strings[lang].inYears.replace("___", years);
            }

            function findIAinterest(itereator) {
                var output = 0;
                for (var i = 0; i < itereator; i++) {
                    output += finalRes[i].acc_ann_int;
                }
                return output;
            }

            function afterScrollUp() {
                product_selection.product_name = "";
                product_selection.product_rate = 0;
                product_selection.product_duration = "";
                jQuery(".section-financial-illustration").addClass("hidden");

                // jQuery('.section-3').addClass('hidden');
                // jQuery('.section-4').addClass('hidden');

                jQuery(".result-section").addClass("hidden");
                closeCustomizationPopUp();
            }

            //API CALLS
            function reduceXML(data) {
                var products = data.responseData.productQuotes;

                var location_Code = data.responseData.locationCode;
                console.info('location_Code',location_Code);

                if(location_Code == 'A' || location_Code == 'B'){
                    
                    jQuery('#chip-rm-rate-6-Month').empty().html('n/a');
                    jQuery('#chip-rm-rate-6-Month').parent().parent().addClass('table-cell-grey');
                    jQuery('#chip-rm-rate-6-Month').parent().parent().addClass('inactive');

                    jQuery('#chip-rm-rate-pdf-6-Month').addClass('table-cell-grey');
                    jQuery('#chip-rm-rate-pdf-6-Month').empty().html('n/a');
                }
                
                jQuery("#range-bubble").text(helper.formatInput("currency_round", data.quoteAmount));
                if (products[0]['isEligible'] == true) {
                    product_selection.property_value = quote_calculator.est_prop_value;
                    product_selection.mort_min = parseNumber(products[0]['amount'].toString());
                    product_selection.mort_max = parseNumber(products[2]['amount'].toString());
                    jQuery(".chip-quote-range span").text(helper.formatInput("currency_round", products[0]['amount']));
                    jQuery(".chip-quote-range").removeClass("inactive");
                    jQuery(".chip-quote-range").removeClass("table-cell-grey");
                    checkIfNA("chip-rm-rate-value");
                } else {
                    jQuery(".chip-rm-rate-value").removeClass("active");
                    jQuery(".chip-rm-rate-value").addClass("inactive");
                    jQuery(".chip-quote-range span").text(element_mapping.elementMap.strings[lang].notAvailable.toUpperCase());
                    jQuery(".chip-quote-range").addClass("inactive");
                    jQuery(".chip-quote-range").addClass("table-cell-grey");
                    jQuery(".chip-rm-rate-value").addClass("table-cell-grey");
                    jQuery(".chip-rm-rate-value").removeClass("table-cell-green");
                    
                }
                if (result.isCHIPEligible == "True") {
                } else {
                }
                if (products[1]['isEligible'] == true) {
                    jQuery(".ia-quote-range span").text(helper.formatInput("currency_round", products[1]['amount']));
                    jQuery(".ia-quote-range").removeClass("inactive");
                    checkIfNA("income-advantage-rate-value");
                    jQuery(".ia-quote-range").removeClass("table-cell-grey");
                    jQuery(".income-advantage-rate-value").removeClass("inactive");
                    jQuery(".income-advantage-rate-value").addClass("active");
                } else {
                    jQuery(".income-advantage-rate-value").removeClass("active");
                    jQuery(".income-advantage-rate-value").addClass("inactive");
                    jQuery(".ia-quote-range span").text(element_mapping.elementMap.strings[lang].notAvailable.toUpperCase());
                    jQuery(".ia-quote-range").addClass("inactive");
                    jQuery(".ia-quote-range").addClass("table-cell-grey");
                    jQuery(".income-advantage-rate-value").addClass("table-cell-grey1");
                    jQuery(".income-advantage-rate-value").removeClass("table-cell-green");
                    jQuery(".income-advantage-rate-value").removeClass("active");
                    jQuery(".income-advantage-rate-value").addClass("inactive");
                }
                if (products[2]['isEligible'] == true) {
                    jQuery(".max-quote-range span").text(helper.formatInput("currency_round", products[2]['amount']));
                    jQuery(".max-quote-range").removeClass("inactive");
                    checkIfNA("chip-max-rate-value");
                    jQuery(".max-quote-range").removeClass("table-cell-grey");
                    if (products[0]['amount'] != products[2]['amount']) {

                        if(products[0]['amount'] > products[2]['amount']){
                            jQuery("#range-bubble").html(
                                helper.formatInput("currency_round", products[0]['amount']) 
                            );
                        }else{
                            jQuery("#range-bubble").html(
                                helper.formatInput("currency_round", products[2]['amount']) 
                            );
                        }
                        // jQuery("#range-bubble").html(
                        //     helper.formatInput("currency_round", products[0]['amount']) +
                        //     " - " +
                        //     "\n" +
                        //     helper.formatInput("currency_round", products[2]['amount'])
                        // );

                    } else {
                        jQuery("#range-bubble").html(
                            helper.formatInput("currency_round", products[0]['amount']));
                    }
                    // jQuery(".chip-max-rate-value").removeClass("inactive");
                    // jQuery(".chip-max-rate-value").addClass("active");
                } else {
                    jQuery(".chip-max-rate-value").removeClass("active");
                    jQuery(".chip-max-rate-value").addClass("inactive");

                    jQuery(".max-quote-range span").text(element_mapping.elementMap.strings[lang].notAvailable.toUpperCase());
                    jQuery(".max-quote-range").addClass("inactive");
                    jQuery(".max-quote-range").addClass("table-cell-grey");
                    jQuery(".chip-max-rate-value").addClass("table-cell-grey");
                    jQuery(".chip-max-rate-value").removeClass("table-cell-green");
                    jQuery(".chip-max-rate-value").children('input[type="radio"]').prop("disabled", true);
                }
                if (products[3]['isEligible'] == true) {
                    jQuery(".open-quote-range span").text(helper.formatInput("currency_round", products[3]['amount']));
                    jQuery(".open-quote-range").removeClass("inactive");
                    checkIfNA("chip-open-rate-value");
                    jQuery(".open-quote-range").removeClass("table-cell-grey");

                    // jQuery(".chip-open-rate-value").removeClass("inactive");
                    // jQuery(".chip-open-rate-value").addClass("active");
                } else {
                    jQuery(".chip-open-rate-value").removeClass("active");
                    jQuery(".chip-open-rate-value").addClass("inactive");
                    jQuery(".open-quote-range span").text(element_mapping.elementMap.strings[lang].notAvailable.toUpperCase());
                    jQuery(".open-quote-range").addClass("inactive");
                    jQuery(".open-quote-range").addClass("table-cell-grey");
                    jQuery(".chip-open-rate-value").addClass("table-cell-grey");
                    jQuery(".chip-open-rate-value").removeClass("table-cell-green");
                    jQuery(".chip-max-rate-value").children('input[type="radio"]').prop("disabled", true);
                }
                document.getElementsByClassName("section-2")[0].classList.remove("hidden");
                removeAPIInfo();
                // pageScroll((document.getElementsByClassName("section-2")[0].offsetTop + 180), removeAPIInfo);
                jQuery(".inactive").each(function() {
                    $(this).find("input").prop("disabled",true);
                    $(this).click(false);
                 });
                TableCelCheking();
            }

            function checkIfNA(className) {
                var collection = jQuery("." + className);
                for (var i = 0; i < collection.length; i++) {
                    
                    if (collection[i].outerText != element_mapping.elementMap.strings[lang].notAvailable) {
                        collection[i].classList.add("active");
                        collection[i].classList.remove("inactive");
                        collection[i].classList.remove("table-cell-grey");
                        collection[i].classList.add("table-cell-green");
                        jQuery(".chip-max-rate-value").children('input[type="radio"]').prop("checked", true);
                    }
                }
            }

            function removeAPIInfo() {
                jQuery("[data-info-popup]").removeClass("api-call-waiting");
                jQuery("[data-info-popup], .popup-blocker").addClass("hidden");
                jQuery("[data-info-popup] .prod-img").addClass("hidden");
                jQuery("body").removeClass("stop-scroll");
                jQuery("[data-info-popup]").removeClass("table-pop");
                // helper.removePopupAccessibility(jQuery("[data-info-popup]"));
                api_counter == 0;
            }

            function soapAPIRequest(homeType, homeOwner1, homeOwner2, estHomeValue, partialPostalCode, city) {
                
                lpurl = window.location.href;
                
                // REPLACE /wp-content/themes/chipadvisorreffered/assets/data/index.php WITH THE LOCATION OF PHP FILE.
                jQuery.ajax({
                    type: "POST",
                    url: site_url+"/wp-content/themes/chipadvisorreffered/template-parts/fi-calculator-ajax.php",
                    dataType: "json",
                    data: {
                        query: "getQuote",
                        homeType: homeType,
                        homeOwner1Age: homeOwner1.age,
                        homeOwner2Age: homeOwner2.age ? homeOwner2.age : 0,
                        homeOwner1Gender: homeOwner1.gender.toUpperCase(),
                        homeOwner2Gender: homeOwner2.gender ? homeOwner2.gender.toUpperCase() : 0,
                        estHomeValue: parseNumber(estHomeValue),
                        partialPostalCode: partialPostalCode[0] + partialPostalCode[1] + partialPostalCode[2],
                        propertyLocation: city,
                        prov:jQuery("#prov").val()
                    },
                    error: function (e) {
                        console.log("manual header error" + e.status);
                        console.log(e);
                    },
                    success: function (data) {
                        jQuery("#property-value-for-quote").removeClass('error');
                        jQuery('#label-property-value-for-quote').hide();
                        jQuery("#city-dropdown").removeClass('error');
                        
                        jQuery("#place-city").removeClass('error');
                        jQuery(".accordion-1 button.accordion-button").click();

                        jQuery(".accordion-2").removeClass('hidden');

                        if(!jQuery("#section").hasClass('show')){
                            jQuery(".accordion-2 button.accordion-button").click();
                        }
                        jQuery('html, body').animate({
                            scrollTop: jQuery('.rm-calculator').offset().top
                        }, 1000); 
                        jQuery("#spin-loader").hide();
                        jQuery("body").removeClass("spin-loader-scroll");
                        jQuery("#sec-1-btn").removeAttr("disabled");
                        jQuery("#custom-error-label").empty();

                        setTimeout(function(){ 
                            jQuery('.circle-check').each(function() {
                                jQuery(this).prop('checked', false);
                            });
                        }, 3000);

                        reduceXML(data);
                    },
                });
            }

            function initialAndPlanned($this, errorMsg, isPopTarget) {
                var cont = true;
                var err_ref = "";
                if (!isPopTarget) {
                    $this = $this[0];
                }
                if (helper.formatInput("", jQuery($this).val()) < $this.dataset.min) {
                    if (isPopTarget) {
                        helper.openPopup(
                            element_mapping.elementMap.strings[lang].popheading.error,
                            element_mapping.elementMap.strings[lang].calculator[errorMsg]["more"]
                        );
                        helper.applyPopupAccessibility($this, jQuery("[data-info-popup]"));
                    }
                    jQuery($this).addClass("error-outline");
                    cont = false;
                    err_ref = "more";
                } else if (
                    helper.formatInput("", jQuery($this).val()) >= $this.dataset.min &&
                    helper.formatInput("", jQuery($this).val()) > $this.dataset.max
                ) {
                    if (isPopTarget) {
                        helper.openPopup(
                            element_mapping.elementMap.strings[lang].popheading.error,
                            element_mapping.elementMap.strings[lang].calculator[errorMsg]["less"]
                        );
                        helper.applyPopupAccessibility($this, jQuery("[data-info-popup]"));
                    }
                    jQuery($this).addClass("error-outline");
                    cont = false;
                    err_ref = "less";
                } else {
                    jQuery($this).removeClass("error-outline");
                    cont = true;
                }
                // _formattedVal = formatInput("", jQuery($this).val());
                // jQuery($this).val(formatInput("currency", _formattedVal));
                return { cont: cont, err_ref: err_ref };
            }
            init();

            function validateEmail(mail) {
                if (/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(mail)) {
                    return true;
                }
                return false;
            }
            function validatePhoneNumber(phone) {
                if (/^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/.test(phone)) {
                    return true;
                }
                return false;
            }
            function resetMobileResults(years) {
                var select = jQuery("#mobileSelect");
                select
                    .children()
                    .not(":first")
                    .remove();
                select
                    .children()
                    .first()
                    .removeAttr("selected");
                for (var x = 1; x <= years; x++) {
                    select.append('<option value="' + x + '">' + inYearsText(x) + "</option>");
                }
                select
                    .children()
                    .last()
                    .attr("selected", "true");
            }

            function reverseMortCal(scrollOnUpdate, isPopUpTarget) {
                // parseNumber  assigning the value in array
                getValueForCalculation();
                if (validateCalulation(isPopUpTarget)) {
                    var specialRateTerm =
                        helper.formatInput("", product_selection.product_duration) != null
                            ? helper.formatInput("", product_selection.product_duration)
                            : 0;
                    var specialRate = product_selection.posted_rate;
                    if (
                        specialRate == final_calculation.interestRate ||
                        jQuery(element_mapping.elementMap.financial_illustration_calculator.interest_rates).hasClass("value-changed")
                    ) {
                        isSpeciaRate = false;
                        specialRate = final_calculation.interestRate;
                    } else {
                        isSpeciaRate = true;

                    }
                    if (product_selection.product_name === element_mapping.elementMap.strings[lang].ia) {
                        finalRes = income_advantage.initIncomeAdvantage(
                            final_calculation.estHomeValue,
                            final_calculation.mortgageAmount,
                            final_calculation.appreciateRate,
                            final_calculation.numberYears,
                            final_calculation.advanceAmount,
                            specialRate,
                            final_calculation.plannedAdvance,
                            income_advantage_initialrate,
                            final_calculation.interestRate,
                            specialRateTerm,
                            isSpeciaRate
                        );

                    } else {
                        finalRes = reverse_mortgage.initReverseMortgage(
                            final_calculation.estHomeValue,
                            final_calculation.mortgageAmount,
                            final_calculation.appreciateRate,
                            final_calculation.numberYears,
                            specialRate,
                            final_calculation.interestRate,
                            specialRateTerm,
                            isSpeciaRate
                        );
                    }

                    console.log(finalRes);
                    if (finalRes[final_calculation.numberYears].est_home_equity == 0) {
                        jQuery("[data-zero-he]").removeClass("hidden");
                        jQuery(".data-zero-he").css("display", "inline-block");
                    } else {
                        jQuery("[data-zero-he]").addClass("hidden");
                        jQuery(".data-zero-he").css("display", "none");
                    }
                    var imgsrc = "";
                    if (product_selection.product_name == element_mapping.elementMap.strings[lang].chip) {
                        lang == "en"
                            ? (imgsrc = site_url+"/wp-content/themes/chipadvisorreffered/assets/images/chip-rev-mort.png")
                            : (imgsrc = site_url+"/wp-content/themes/chipadvisorreffered/assets/images/chip-rev-mort-fr.png");
                    } else if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
                        lang == "en"
                            ? (imgsrc = site_url+"/wp-content/themes/chipadvisorreffered/assets/images/income-advantage.png")
                            : (imgsrc = site_url+"/wp-content/themes/chipadvisorreffered/assets/images/income-advantage-fr.png");
                    } else if (product_selection.product_name == element_mapping.elementMap.strings[lang].open) {
                        lang == "en"
                            ? (imgsrc = site_url+"/wp-content/themes/chipadvisorreffered/assets/images/chip-open.png")
                            : (imgsrc = site_url+"/wp-content/themes/chipadvisorreffered/assets/images/chip-open-fr.png");
                    } else if (product_selection.product_name == element_mapping.elementMap.strings[lang].max) {
                        lang == "en"
                            ? (imgsrc = site_url+"/wp-content/themes/chipadvisorreffered/assets/images/chip-max.png")
                            : (imgsrc = site_url+"/wp-content/themes/chipadvisorreffered/assets/images/chip-max-fr.png");
                    }
                    var yearsText = inYearsText(final_calculation.numberYears);
                    jQuery("#pageResults #resultTable tr:eq(0) th:eq(2) b").text(inYearsText(final_calculation.numberYears));
                    jQuery("[data-disp-yrs]").text(yearsText.substring(yearsText.indexOf(" ")));
                    // Add non-breaking space for French.
                    var homeEquityValue = rmlibrary_formatting.formatCurrency(finalRes[final_calculation.numberYears].est_home_equity, {
                        lang: lang,
                        decPlaces: 0,
                    });
                    if (lang === "fr") {
                        homeEquityValue = homeEquityValue.replace(/\s/gi, "&nbsp;");
                    }
                    jQuery("[data-disp-eqty]").html(homeEquityValue);
                    // if (finalRes[final_calculation.numberYears].est_home_equity == 0) {
                    //     jQuery("[data-zero-he]").removeClass("hidden");
                    // } else {
                    //     jQuery("[data-zero-he]").addClass("hidden");
                    // }
                    // resultsTableYears = final_calculation.numberYears;
                    jQuery("#pageResults #resultTable tr:eq(1) td:eq(1)").text(
                        rmlibrary_formatting.formatCurrency(finalRes[0].est_home_val, { lang: lang, decPlaces: 0 })
                    );
                    jQuery("#pageResults #resultTable tr:eq(2) td:eq(1)").text(
                        rmlibrary_formatting.formatCurrency(finalRes[0].mort_balance, { lang: lang, decPlaces: 0 })
                    );
                    jQuery("#pageResults #resultTable tr:eq(3) td:eq(1)").text(
                        rmlibrary_formatting.formatCurrency(finalRes[0].acc_ann_int, { lang: lang, decPlaces: 0 })
                    );
                    jQuery("#pageResults #resultTable tr:eq(4) td:eq(1)").text(
                        rmlibrary_formatting.formatCurrency(finalRes[0].est_home_equity, { lang: lang, decPlaces: 0 })
                    );

                    jQuery("#pageResults #resultTable tr:eq(1) td:eq(2)").text(
                        rmlibrary_formatting.formatCurrency(finalRes[final_calculation.numberYears].est_home_val, { lang: lang, decPlaces: 0 })
                    );
                    if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
                        jQuery("#pageResults #resultTable tr:eq(2) td:eq(2)").text(
                            rmlibrary_formatting.formatCurrency(finalRes[finalRes.length - 1].mort_amt, { lang: lang, decPlaces: 0 })
                        );
                    } else {
                        jQuery("#pageResults #resultTable tr:eq(2) td:eq(2)").text(
                            rmlibrary_formatting.formatCurrency(finalRes[0].mort_balance, { lang: lang, decPlaces: 0 })
                        );
                    }
                    if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
                        jQuery("#pageResults #resultTable tr:eq(3) td:eq(2)").text(
                            rmlibrary_formatting.formatCurrency(findIAinterest(finalRes.length), { lang: lang, decPlaces: 0 })
                        );
                    } else {
                        jQuery("#pageResults #resultTable tr:eq(3) td:eq(2)").text(
                            rmlibrary_formatting.formatCurrency(finalRes[final_calculation.numberYears].mort_balance - finalRes[0].mort_balance, {
                                lang: lang,
                                decPlaces: 0,
                            })
                        );
                    }

                    jQuery("#pageResults #resultTable tr:eq(4) td:eq(2)").text(
                        rmlibrary_formatting.formatCurrency(finalRes[final_calculation.numberYears].est_home_equity, { lang: lang, decPlaces: 0 })
                    );
                    resetMobileResults(final_calculation.numberYears);
                    jQuery("#mobileSelect").on("change", function () {
                        var resultsTableYears = parseInt(jQuery(this).val());
                        positionHandles(mapping[resultsTableYears]);
                        updateResults(resultsTableYears);
                    });
                    jQuery(".prod-img").attr("src", imgsrc);
                    jQuery(".prod-img").attr("alt", product_selection.product_name);
                    jQuery(".result-section").removeClass("hidden");
                    mapping;
                    currentMappedPosition = null;
                    clicking = false;
                    scrollOnUpdate ? pageScroll(document.getElementsByClassName("result-section")[0].offsetTop) : "";
                    drawReverseMortgageGraph(finalRes);
                    drawGraphForPDF(finalRes);

                    setTimeout(function(){ 
                        jQuery(window)
                        .off("resize")
                        .on("resize", function () {
                            drawReverseMortgageGraph(finalRes);
                            drawGraphForPDF(finalRes);
                        });
                    }, 1000);
                    
                }else{
                    jQuery(".accordion-4").addClass('hidden');
                    jQuery(".get-started-section").hide();
                    // jQuery(".accordion-3 button.accordion-button").click();
                }
            }

            function getTextWidth(text, font) {
                var canvas = document.createElement("canvas");
                var context = canvas.getContext("2d");
                context.font = font;
                var textMetrics = context.measureText(text);

                return textMetrics.width;
            }

            function getProvinceCode(postalCode) {
                var postalCodeInitial = postalCode[0];
                if (postalCodeInitial == "T") {
                    return "AB";
                } else if (postalCodeInitial == "V") {
                    return "BC";
                } else if (postalCodeInitial == "R") {
                    return "MB";
                } else if (postalCodeInitial == "E") {
                    return "NB";
                } else if (postalCodeInitial == "A") {
                    return "NL";
                } else if (postalCodeInitial == "B") {
                    return "NS";
                } else if (postalCodeInitial == "X") {
                    if (
                        postalCode[0] + postalCode[0] + postalCode[0] == "X0A" ||
                        postalCode[0] + postalCode[0] + postalCode[0] == "X0B" ||
                        postalCode[0] + postalCode[0] + postalCode[0] == "X0C"
                    ) {
                        return "NU";
                    } else if (
                        postalCode[0] + postalCode[0] + postalCode[0] == "X1A" ||
                        postalCode[0] + postalCode[0] + postalCode[0] == "X0E" ||
                        postalCode[0] + postalCode[0] + postalCode[0] == "X0G"
                    ) {
                        return "NT";
                    } else {
                        return "NU";
                    }
                } else if (
                    postalCodeInitial == "K" ||
                    postalCodeInitial == "L" ||
                    postalCodeInitial == "M" ||
                    postalCodeInitial == "N" ||
                    postalCodeInitial == "P"
                ) {
                    return "ON";
                } else if (postalCodeInitial == "G" || postalCodeInitial == "H" || postalCodeInitial == "J") {
                    return "QC";
                } else if (postalCodeInitial == "S") {
                    return "SK";
                } else if (postalCodeInitial == "Y") {
                    return "YT";
                } else if (postalCodeInitial == "C") {
                    return "PE";
                }
            }

            function getRatesAndQuoteAPICall() {
                jQuery("#sec-1-btn").prop("disabled", "disabled");
                jQuery("body").addClass("spin-loader-scroll");
                jQuery("#spin-loader").show();
                jQuery("#loader").show();
                $("#place-city").removeClass('error');
                jQuery("#place-city-label").hide();
                
                jQuery.ajax({
                    type: "POST",
                    url: site_url+"/wp-content/themes/chipadvisorreffered/template-parts/fi-calculator-ajax.php",
                    data: {
                        query: "getAreaRates",
                        city: quote_calculator.city,
                        prov: jQuery("#prov").val(),
                        code: quote_calculator.postal_code,
                    }, error: function (e) {
                        jQuery("#loader").hide();
                        console.log("manual header error" + e.status);
                        console.log(e);
                        
                    },
                    success: function (data) {
                        jQuery("#loader").hide();
                        if (data == -1) {
                            if (api_counter == 0) {
                                getRatesAndQuoteAPICall();
                                api_counter += 1;
                            } else {
                                removeAPIInfo();
                                helper.openPopup(element_mapping.elementMap.strings[lang].popheading.error, "Error Message Here");
                                helper.applyPopupAccessibility(jQuery("#only-after-api-call"), jQuery("[data-info-popup]"));
                            }
                            return;
                        }
                        data = JSON.parse(data);
                        // console.log(data);
                        for (var i = 0; i < data.length; i++) {
                            if (data[i]["name"] == "CHIP Reverse Mortgage") {
                                for (var j = 0; j < data[i]["accounts"].length; j++) {
                                    if (data[i]["accounts"][j]["name"] == "Main") {
                                        _rates.CHIP = data[i]["accounts"][j]["terms"];
                                    }
                                }
                            } else if (data[i]["name"] == "CHIP Max") {
                                for (var k = 0; k < data[i]["accounts"].length; k++) {
                                    if (data[i]["accounts"][k]["name"] == "Main") {
                                        _rates.CHIPMAX = data[i]["accounts"][k]["terms"];
                                    }
                                }
                            } else if (data[i]["name"] == "CHIP Open") {
                                for (var l = 0; l < data[i]["accounts"].length; l++) {
                                    if (data[i]["accounts"][l]["name"] == "Main") {
                                        _rates.CHIPOPEN = data[i]["accounts"][l]["terms"];
                                    }
                                }
                            } else if (data[i]["name"] == "Income Advantage") {
                                for (var m = 0; m < data[i]["accounts"].length; m++) {
                                    if (data[i]["accounts"][m]["name"] == "Main") {
                                        _rates.IA = data[i]["accounts"][m]["terms"];
                                    }
                                    if (data[i]["accounts"][m]["name"] == "Scheduled") {
                                        income_advantage_initialrate = data[i]["accounts"][m]["terms"][0]["specialRate"];
                                    }
                                }
                            }
                        }
                        for (obj in _rates) {
                            if (_rates_table.max_row < _rates[obj].length) {
                                _rates_table.max_row = _rates[obj].length;
                                _rates_table.max_row_product = obj;
                            }
                        }
                        createRateTable();
                    },
                });
            }
        });


        function validationSection3() {
            if(jQuery("#ehv").val() == ""){
                jQuery("#ehv").addClass('error');
                jQuery("#error-mortgage-amt2-label").empty().show().html('Enter Estimated Home Value');
            }
        
            if(jQuery("#ema").val()  == ""  || helper.formatInput("", jQuery("#ema").val())  == 0){
                jQuery("#ema").addClass('error');
                jQuery("#error-mortgage-amt-label").empty().show().html('Enter Estimated Home Value');
            }else{
                if (!$("#error-mortgage-amt-label").is(":visible")) {
                    jQuery("#ema").removeClass('error');
                }
            }
        
            if(jQuery("#iadv").val()  == ""){
                jQuery("#iadv").addClass('error');
                jQuery("#error-iadv-label").empty().show().html('Enter Initial Advance');
                
            }else if(  Math.round(helper.formatInput("", jQuery("#iadv").val()))  < 20000 ){
                jQuery("#iadv").addClass('error');
                jQuery("#error-iadv-label").empty().show().html('Initial advance must be a minimum of $20,000');
                jQuery("#iadv").val("$20,000")
            }else if(  
                Math.round(helper.formatInput("", jQuery("#iadv").val()))  > 20000  
            ){
                var minIA = 20000;
                var maxIA = (Math.round(helper.formatInput("", jQuery("#ema").val()))) - Math.round(helper.formatInput("", jQuery("#paapm").val())) ;

                if( maxIA <  Math.round(helper.formatInput("", jQuery("#iadv").val()))){

                    jQuery("#error-iadv-label").empty().show().html('Initial advance must be less than reverse mortgage amount');
                    jQuery("#iadv").addClass('error');
                }else{
                    jQuery("#error-iadv-label").empty().hide();
                    jQuery("#iadv").removeClass('error');
                }
            }else{
                jQuery("#error-iadv-label").empty().hide();
                jQuery("#iadv").removeClass('error');
            }
            var planedAdv = Math.round(helper.formatInput("", jQuery("#ema").val())) -   Math.round(helper.formatInput("", jQuery("#iadv").val()))
            
            if(jQuery("#paapm").val()  == ""){
                jQuery("#paapm").addClass("error");
                jQuery("#error-paapm-label").empty().show().html('Enter Initial Advance');
        
            }else if(Math.round(helper.formatInput("", jQuery("#paapm").val()))  < 1000){
                jQuery("#paapm").addClass("error");
                jQuery("#error-paapm-label").empty().show().html('Planned advances must be a minimum of $1,000 per month ');
                jQuery("#paapm").val('$1,000');
            }
            else if( Math.round(helper.formatInput("", jQuery("#paapm").val()) )  >  1000){

                var PAmax = Math.round(helper.formatInput("", jQuery("#ema").val()))  - Math.round(helper.formatInput("", jQuery("#iadv").val())) ;

                if(PAmax < Math.round(helper.formatInput("", jQuery("#paapm").val()) )){

                    jQuery("#paapm").addClass("error");
                    jQuery("#error-paapm-label").empty().show().html('Planned Advance amount should be less than or equal to the Estimated Mortgage Amount minus the Initial Advance');
                }else{
                    jQuery("#paapm").removeClass("error");
                    jQuery("#error-paapm-label").hide();
                }
            }
            else{
                jQuery("#error-paapm-label").empty().hide();
                jQuery("#paapm").removeClass("error");
            }
        
        
            if(jQuery("#intrestRate").val() == ""){
                jQuery("#intrestRate").addClass("error");
                jQuery("#error-intrestR-label").empty().show().html('Enter Interest Rate');
            }
            // else if(Math.round(helper.formatInput("", jQuery("#intrestRate").val()))  < 1000){
                // jQuery("#error-intrestR-label").empty().show().html('Planned advances must be a minimum of $1,000 per month ');
            // }
            else{
                jQuery("#error-intrestR-label").empty().hide();
                jQuery("#intrestRate").removeClass("error");
            }
        }
        /* on key press event for planned advance amount */
jQuery("#paapm").keyup(function()
{
    console.log("error on planned advance"+ Math.round(helper.formatInput("", jQuery("#paapm").val())));
    var planned_adv=Math.round(helper.formatInput("", jQuery("#paapm").val()));
    if(planned_adv  >=  1000){

        var PAmax = Math.round(helper.formatInput("", jQuery("#ema").val()))  - Math.round(helper.formatInput("", jQuery("#iadv").val())) ;

        if(PAmax < Math.round(helper.formatInput("", jQuery("#paapm").val()) )){

            jQuery("#paapm").addClass("error");
            jQuery("#error-paapm-label").empty().show().html('Planned Advance amount should be less than or equal to the Estimated Mortgage Amount minus the Initial Advance');
        }else{
            jQuery("#paapm").removeClass("error");
            jQuery("#error-paapm-label").hide();
        }
    }else if(planned_adv<1000){
        jQuery("#paapm").addClass("error");
        jQuery("#error-paapm-label").empty().show().html('Planned Advance amount should be less than or equal to the Estimated Mortgage Amount minus the Initial Advance');
    }
});
    });


    return __loader;
}(window.__rmAmd, { "jquery": "jQuery", "createjs": "createjs", "jspdf": "jsPDF" }))
//# sourceMappingURL=main.js.map



function postalCodeFieldShowHide(status = 1 ){
    jQuery("#place-city").prop("disabled", true);
        if( status == 1 ){
            jQuery("#place-city").addClass("hidden");
            jQuery("#city-dropdown").removeClass("hidden");
            jQuery("#post-code-error").hide();
        }else{
            jQuery("#place-city").val('');
            jQuery("#place-city").removeClass("hidden");
            jQuery("#city-dropdown").addClass("hidden");
        }
}
$("#aphone").keyup(function() {
    for (var e = this.value.replace(/\D/g, ""), t = "", a = 0; e.length > 3 && 2 > a;)(t += e.substr(0, 3) + "-"), (e = e.substr(3)), a++;
    (t += e), (this.value = t);
})