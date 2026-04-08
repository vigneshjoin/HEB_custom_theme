var element_mapping = {  
    elementMap: {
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
                inYear: "In ___ year",
                inYears: "In ___ years",
                table: {
                    tabelTitle: "Home Equity Details",
                    tableHeading: [
                        "Year",
                        "Reverse Mortgage",
                        'Interest Rate<sup class="special-rate-sup">2</sup>',
                        "Accrued Annual Interest",
                        "Estimated End of Year Mortgage Balance",
                        "Estimated Future Home Value",
                        "Estimated Remaining Home Equity"],
                    tableHeadingIA: [
                        "Year",
                        "Reverse Mortgage",
                        'Interest Rate<sup class="special-rate-sup">2</sup>',
                        'Monthly Amount',
                        'Planned Advanced <br>Interest Rate<sup class="planned-advance-sup">1</sup>',
                        "Accrued Annual Interest",
                        "Estimated End of Year Mortgage Balance",
                        "Estimated Future Home Value",
                        "Estimated Remaining Home Equity"],
                    tableFootNote:
                        "The remaining HomeEquity is $0 because the client cannot have less than $0 equity, even though the reverse mortgage balance is greater than the home value.",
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
        },
    }
};