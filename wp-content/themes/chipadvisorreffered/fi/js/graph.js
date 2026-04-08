__rmAmd = (function (__loader, __globals) {

    var define = __loader.define, defineAmd = __loader.defineAmd, require = __loader.require;
    define("jquery", function () { return { default: jQuery }; });
    define("createjs", function () { return { default: createjs }; });
    // simplefy only one function have this section 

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
                            'Planned Advanced Interest Rate <sup class="planned-advance-sup">1</sup>',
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
    
    define("graph.js", function (require, exports, module) {
        var rmlibrary_graph = require("@rmlibrary/graph")
        var black = "#000000";
        var yellow = "#fcdd04";
        var green = "#79c691";
        var blue = "#00414d";
        var lang = "en";
        function formatLargeCurrency(amount) {
            var formattedAmount = null;

            if (amount >= 1000000000) {
                var normalizedAmount = amount / 1000000000;
                var decimals = normalizedAmount % 1 !== 0 ? 1 : 0;
                if (lang === "en") {
                    formattedAmount = (formatCurrency(normalizedAmount, { lang: lang, decPlaces: decimals })) + "b";
                } else if (lang === "fr") {
                    var currencySymbol = "B$";
                    formattedAmount = "" + (formatCurrency(normalizedAmount, {
                        lang: lang,
                        decPlaces: decimals,
                        currencySymbol: currencySymbol,
                    }));
                }
            } else if (amount >= 1000000) {
                var normalizedAmount$1 = amount / 1000000;
                var decimals$1 = normalizedAmount$1 % 1 !== 0 ? 1 : 0;
                if (lang === "en") {
                    formattedAmount = (formatCurrency(normalizedAmount$1, { lang: lang, decPlaces: decimals$1 })) + "m";
                } else if (lang === "fr") {
                    var currencySymbol$1 = "M$";
                    formattedAmount = "" + (formatCurrency(normalizedAmount$1, {
                        lang: lang,
                        decPlaces: decimals$1,
                        currencySymbol: currencySymbol$1,
                    }));
                }
            } else if (amount >= 10000) {
                if (lang === "en") {
                    formattedAmount = (formatCurrency(amount / 1000, { lang: lang, decPlaces: 0 })) + "k";
                } else if (lang === "fr") {
                    var currencySymbol$2 = "k$";
                    formattedAmount = "" + (formatCurrency(amount / 1000, {
                        lang: lang,
                        decPlaces: 0,
                        currencySymbol: currencySymbol$2,
                    }));
                }
            } else if (amount >= 1000) {
                var normalizedAmount$2 = amount / 1000;
                var decimals$2 = normalizedAmount$2 % 1 !== 0 ? 1 : 0;
                if (lang === "en") {
                    formattedAmount = (formatCurrency(normalizedAmount$2, { lang: lang, decPlaces: decimals$2 })) + "k";
                } else if (lang === "fr") {
                    var currencySymbol$3 = "k$";
                    formattedAmount = "" + (formatCurrency(normalizedAmount$2, {
                        lang: lang,
                        decPlaces: decimals$2,
                        currencySymbol: currencySymbol$3,
                    }));
                }
            } else {
                formattedAmount = formatCurrency(amount, { lang: lang, decPlaces: 0 });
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

                //  console.info('ctx',ctx);
                ctx.fillText("Year", xPos, yPos);
                ctx.restore();
            }

                // console.info('results',results);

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

            return [homeValueDataset, reverseMortgageInterestDataset, reverseMortgageDataset];
        }

        function getReverseMortgageGraphOptions(results) {
            // console.info('results',results)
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

    define("main.js", function (require, exports, module) {
        var element_mapping = require("./element_mapping")
        var rmlibrary_graph = require("@rmlibrary/graph")
        var graph = require("./graph")

        jQuery(document).ready(function () {
            
            var lang = "en";         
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
            
            var product_selection = {
                product_name: "",
                product_rate: 0,
                product_duration: "",
                property_value: 0,
                mort_min: 0,
                mort_max: 0,
                posted_rate: 0,
            };
            
            var finalRes;
            
            /**********'
             * !!GRAPH CODE BEGINS
             */

            jQuery(".handles").hide();
            // jQuery(".graph-home-val").hide();

            var mapping;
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

            function drawReverseMortgageGraph(results, justdraw = true) {
                if(results == undefined){
                    results  = FINRESULT;
                    finalRes = FINRESULT;
                }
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

                rmlibrary_graph.drawGraph(canvas, options, css, dataset);

                // console.debug(canvas);
                // console.debug(options, css);
                // console.debug( dataset);
                //always draw desktop graph and use it for pdf

                //yHome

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


            function positionHandles(mappedPoint) {

                //yHome
                jQuery(".handles").show();
                // jQuery(".graph-home-val").show();

                var halfHandleWidth = jQuery(".handles").outerWidth() / 2;
                var halfHandleHeight = jQuery(".handle").outerWidth() / 2;

                jQuery(".handles").css("transform", ("translateX(" + (mappedPoint.x - halfHandleWidth) + "px)"));

                jQuery(".handle.value").css("transform", ("translateY(" + (mappedPoint.yHome - halfHandleHeight) + "px)"));
                jQuery(".handle.rev-mort-int").css("transform", ("translateY(" + (mappedPoint.yInterest - halfHandleHeight) + "px)"));
                jQuery(".handle.rev-mort").css("transform", ("translateY(" + (mappedPoint.yMortgage - halfHandleHeight) + "px)"));
                
                // if (formatInput("", mappedPoint.diff) > 0) {
                //     jQuery(".graph-home-val").css("display", "block");
                // } else {
                //     jQuery(".graph-home-val").css("display", "none");
                // }


                console.info('formatNumberAsCurrency(mappedPoint.diff)', formatNumberAsCurrency(mappedPoint.diff))

                if(mappedPoint.diff < 0){

                    // mappedPoint.diff = 0;

                    jQuery(".graph .graph-home-val").hide();
                    // jQuery(".graph-home-val").text(formatNumberAsCurrency(mappedPoint.diff));

                }else{
                    jQuery(".graph .graph-home-val").show();
                    jQuery(".graph-home-val").text(formatNumberAsCurrency(mappedPoint.diff));
                }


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

                if (index < mapping.length / 2) {
                    
                    jQuery(".graph-home-val").addClass("right-side");
                    leftPosition = mappedPoint.x + 40;
                    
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

                    console.info('currentMappedPosition',currentMappedPosition);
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

            //initializers

            jQuery(".slidecontainer input[type='range']").on("input change", function () {
                
                if (jQuery(this).hasClass("home-apr")) {
                    jQuery(this)
                        .siblings("input")
                        .val(formatInput("percent_round", jQuery(this).val()));
                    jQuery(this)
                        .siblings("input")
                        .addClass("completed-field");
                } else {
                    jQuery(this)
                        .siblings("input")
                        .val(formatInput("", jQuery(this).val()));
                    jQuery(this)
                        .siblings("input")
                        .addClass("completed-field");
                        
                    // jQuery(".result-section").is(":visible") ? reverseMortCal(false, false) : "";
                }
                $("#number-years").val( convertCurrencyToNumber($("#number-years").val() ) );
            });

            // main graph create 
            jQuery("[data-result-btn]").on("click", function () {
                
                // jQuery(".result-section").is(":visible") ? reverseMortCal(false, false) : "";
                reverseMortCal(true, true); 
            });


            

            function updateResults(year) {

                // console.info('year--------',year);
                // console.info('finalRes',finalRes);
                // console.info('FINRESULT',FINRESULT);


                if (typeof finalRes[year] === 'undefined') {
                    finalRes = FINRESULT;
                }
                
                var yearsText = inYearsText(year);


                jQuery("#pageResults #resultTable tr:eq(0) th:eq(2) b").text(inYearsText(year));
                jQuery("#pageResults #resultTable tr:eq(1) td:eq(2)").text(
                    formatNumberAsCurrency(finalRes[year].est_home_val)
                );


                //finalRes
                if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
                    jQuery("#pageResults #resultTable tr:eq(2) td:eq(2)").text(
                        formatNumberAsCurrency(finalRes[year].mort_amt)
                    );
                } else {
                    jQuery("#pageResults #resultTable tr:eq(2) td:eq(2)").text(
                        formatNumberAsCurrency(finalRes[0].mort_balance)
                    );
                }
                if (product_selection.product_name == element_mapping.elementMap.strings[lang].ia) {
                    jQuery("#pageResults #resultTable tr:eq(3) td:eq(2)").text(
                        formatNumberAsCurrency(findIAinterest(year + 1))
                    );
                } else {
                    jQuery("#pageResults #resultTable tr:eq(3) td:eq(2)").text(
                        formatNumberAsCurrency(finalRes[year].mort_balance - finalRes[0].mort_balance)
                    );
                }
                jQuery("#pageResults #resultTable tr:eq(4) td:eq(2)").text(
                    formatNumberAsCurrency(finalRes[year].est_home_equity)
                );
                //

                console.info('yearsText',yearsText);
                
                jQuery("[data-disp-yrs]").text(yearsText.substring(yearsText.indexOf(" ")));
                // Add non-breaking space for French.
                var homeEquityValue = formatNumberAsCurrency(finalRes[year].est_home_equity);
                
                jQuery("[data-disp-eqty]").html(formatNumberAsCurrency(homeEquityValue));
                // drag(event) ;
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

            function reverseMortCal(scrollOnUpdate, isPopUpTarget) {

                console.info('   reverseMortCal   ');

                // parseNumber  assigning the value in array
                getValueForCalculation();
                // $("#accordion-item-4").removeClass('hidden');
                // $("#accordion-item-4 button.accordion-button").click();
                $(".result-section").removeClass("hidden");
                
                var estHomeValue = convertCurrencyToNumber( $("#ehv").val() );
                var selectedProd = $("#selected-prod").val();
                var totalIntVal = 0;
                var mortgageAmount = 0;   //ema
                var appreciateRate = 3;    //NOT FIXED
                var numberYears = 5;
                var numberYearsSelected = $("#number-years").val();
                var specialRate = parseFloat($("#selected-intrest").val().replace('%', ''));   //selected %
                var interestRate = specialRate;   //selected %
                var specialRateTerm = $("#selected-duration").val().replace(/\D/g, '');   //selected duration (var/6 month)
                var advanceAmount = convertCurrencyToNumber($("#iadv").val());
                var plannedAdvance = convertCurrencyToNumber($("#paapm").val());
                var income_advantage_initialrate = 9.86;


                if(selectedProd == 1){
                    mortgageAmount = $("#selected-est-loan-amt-crm").val();
                }else if(selectedProd == 2){
                    mortgageAmount = $("#selected-est-loan-amt-inadv").val();
                }else if(selectedProd == 3){
                    mortgageAmount = $("#selected-est-loan-amt-cm").val();
                }else if(selectedProd == 4){
                    mortgageAmount = $("#selected-est-loan-amt-co").val();
                }

                var appreciateRateInd = $("#appreciate-rate").val().replace("%","");

                if(appreciateRateInd != '' || appreciateRateInd > 0 ) {
                    appreciateRate = appreciateRateInd ;
                }

                if(numberYearsSelected != '' || numberYearsSelected > 0 ) {
                    numberYears = numberYearsSelected ;
                }
                
                if(selectedProd == 2){

                   var finalRes = initIncomeAdvantage(
                        estHomeValue,
                        mortgageAmount,
                        appreciateRate,
                        numberYears,
                        advanceAmount,
                        specialRate,
                        plannedAdvance,
                        income_advantage_initialrate,
                        interestRate,
                        specialRateTerm,false
                    )

                    setTimeout(function(){
                        FINRESULT = finalRes; 
                        drawReverseMortgageGraph(finalRes,false); 
                    }, 100);

                } else {
                    var finalRes = initReverseMortgage(
                        estHomeValue,
                        mortgageAmount,
                        appreciateRate,
                        numberYears,
                        specialRate,
                        interestRate,
                        specialRateTerm,
                        false
                    );

                    setTimeout(function(){
                        FINRESULT = finalRes; 
                        drawReverseMortgageGraph(finalRes,false); 
                    }, 100);
                    
                }                
            }
        });
    });

    
    return __loader;
}(window.__rmAmd, { "jquery": "jQuery", "createjs": "createjs" }))
//# sourceMappingURL=main.js.map




jQuery(".slidecontainer input[type='range']").on("input change", function () {
    if (jQuery(this).hasClass("home-apr")) {
        jQuery(this)
            .siblings("input")
            .val(formatInput("percent_round", jQuery(this).val()));
        jQuery(this)
            .siblings("input")
            .addClass("completed-field");
    } else {
        jQuery(this)
            .siblings("input")
            .val(formatInput("number", jQuery(this).val()));
        jQuery(this)
            .siblings("input")
            .addClass("completed-field");
        // jQuery(".result-section").is(":visible") ? reverseMortCal(false, false) : "";
    }
});