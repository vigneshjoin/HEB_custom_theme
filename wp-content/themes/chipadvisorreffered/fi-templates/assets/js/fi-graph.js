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
            if (lang == "en") { ctx.fillText("Year", xPos, yPos); }
            else if (lang == "fr") { ctx.fillText("AnnÃ©e", xPos, yPos); }

            ctx.restore();
        }

        var homeValuePoints = results.map(
            function (obj, i) {
                return new Point(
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
        var mortgageInterestPoints = results.map(function (obj, i) { return new Point(i, obj.mort_balance); });
        var reverseMortgagePoints = results.map(function (obj, i) { return new Point(i, obj.mort_amt); });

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
                name: "Year" ,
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


/*********** GRAPH CODE BEGINS ************/
    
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
        var css = getReverseMortgageGraphCss();
        var dataset = getReverseMortgageGraphDataset(results, css.canvasCss.padding, false);
        var options = getReverseMortgageGraphOptions(results);

        // const ctx = canvas.getContext("2d");
        canvas.width = parentWidth * devicePixelRatio;
        canvas.height = (jQuery(".mobile-graph").is(":visible") ? parentWidth * 0.7 : 240) * devicePixelRatio;
        canvas.style.width = parentWidth + "px";
        canvas.style.height = (canvas.height / devicePixelRatio) + "px";
        jQuery(".dotted-line").css("height", (((canvas.height - css.canvasCss.padding.bottom) / devicePixelRatio) + "px"));

        // const printDataset = [];
        // jQuery.extend(true, printDataset, dataset);
        // drawGraph(jQuery("#desktop-graph")[0], options, css, printDataset);
        drawGraph(canvas, options, css, dataset);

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
        var css = getReverseMortgageGraphCssForPDF();
        var dataset = getReverseMortgageGraphDataset(results, css.canvasCss.padding, true);
        var options = getReverseMortgageGraphOptions(results);

        // const ctx = canvas.getContext("2d");
        canvas.width = parentWidth * devicePixelRatio;
        canvas.height = 240 * 2 * devicePixelRatio;
        canvas.style.width = parentWidth + "px";
        canvas.style.height = (canvas.height / devicePixelRatio) + "px";
        // jQuery(".dotted-line").css("height", `${(canvas.height - css.canvasCss.padding.bottom) / devicePixelRatio}px`);

        var printDataset = [];
        jQuery.extend(true, printDataset, dataset);
        //always draw desktop graph and use it for pdf
        drawGraph(jQuery("#canvas-graph-only")[0], options, css, printDataset);

        drawGraph(canvas, options, css, dataset);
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
        if (formatInput("", mappedPoint.diff) > 0) {
            jQuery(".graph-home-val").css("display", "block");
        } else {
            jQuery(".graph-home-val").css("display", "none");
        }
        jQuery(".graph-home-val").text(formatCurrency(mappedPoint.diff, { lang: lang, decPlaces: 0 }));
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
            maketheCurl(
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
            maketheCurl(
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
                maketheCurl(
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
                maketheCurl(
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

    
    $(document).ready(function() {
        $("body").on("mousemove touchmove", drag);
        $(".handle").on("mousemove touchmove", drag);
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

/*********** GRAPH CODE END ************/
