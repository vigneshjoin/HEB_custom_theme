    // reverse_mortgage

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
            jQuery("#info-box-details-title-IA").empty();
            jQuery("#info-box-details-title-IA").html("Estimated Reverse Mortgage Amount:");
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
    // reverse_mortgage


    // income_advantage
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

            jQuery("#info-box-details-title-IA").empty();
            jQuery("#info-box-details-title-IA").html("Reverse Mortgage Amount:");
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
    // income_advantage