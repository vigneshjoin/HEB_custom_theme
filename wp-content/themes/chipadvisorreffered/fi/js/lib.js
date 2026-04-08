// Variables
    //property details
    let est_val_home = 700000;
    let mort_val = 350000;
    let home_apr = 4;
    let years = 10;
    let term = 5;

    //principla
    let intial_adv = 20000;
    let interest_init_adv = 5.09;
    let planned_adv = 1000;
    let interest_planned_adv = 4.79;
    let special_interest_planned_adv = 4.59;

    //config
    let monthly_calc = 12;
    let compound_calc = 2;
    let adv_factor = 0;
    let planned_factor = 0;
    let special_factor = 0;
    let consider_special = false;

    //intermediate calc ref
    let total_monthly_principal = [];
    let planned_adv_array = [];
    let acc_planned_adv = [];
    let period = [];
    let balance_begining_month = [];
    let monthly_int = [];
    let adv_balance = [];
    let adv_balance_int = [];

    //results
    let final_monthly_array = [];
    let final_adv_interest_array = [];
    let final_principal_array = [];
    let final_accured_annual_interest = [];
    let final_accumulated_interest_array = [];
    let final_EOY_mortgage_balance = [];
    let final_estimated_future_home_value = [];
    let final_estimated_remaining_home_equity = [];
    let final_balance_beginning_of_month = [];
// Variables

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
        mappingVariables(i);
    }

    return resultJsonForMapandTable();
}


function mappingVariables(year) {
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

define("graph.js", [], function () {
    var rmlibrary_graph = require("@rmlibrary/graph")
    var rmlibrary_formatting = require("@rmlibrary/formatting")
    var jquery = require("jquery")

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

    function getReverseMortgageGraphDataset(results, padding, isGraph) {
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