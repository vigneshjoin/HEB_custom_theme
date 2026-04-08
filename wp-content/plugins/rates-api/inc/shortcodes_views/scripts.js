jQuery( document ).ready(function() {
	var adminAjaxUrl = jQuery("#admin_ajax_url").val();
	jQuery.ajax({
		type: "post",
		url: adminAjaxUrl,//window.location.origin+"/wp-admin/admin-ajax.php",
		data: {action: "rates_api_fun_call_db"},
		success: function(data){
			data = JSON.parse(data);
			// console.log(data);
			rates_data = {
				CHIP: {},
				CHIPAPR: {},
				CHIPMAX: {},
				CHIPOPEN: {},
				IA: {},
				AF: {},
				CHIPLEGACY: {},
			};
			for (var i = 0; i < data.length; i++) {
				// console.log(data[i]);
				/*CHIP Reverse Mortgage Starts*/
				if (data[i]['shortName']=='CHIP') {
					for (var j = 0; j < data[i]["accounts"].length; j++) {
						if (data[i]["accounts"][j]["name"] == "Main") {
							rates_data.CHIP = data[i]["accounts"][j]["terms"];
						}
						if (data[i]["aprParameter"] != '') {
							rates_data.CHIP['ChipAprParameters']  = data[i]['aprParameter'];
						}
					}
					rates_data.CHIP['ChipName'] = data[i]['name'];
					rates_data.CHIP['ChipPrimeRates'] = data[i]['primeRate'];
					rates_data.CHIP['ChipVariablePostedRate'] = data[i]['variablePostedRate'];
					rates_data.CHIP['ChipIsActive'] = data[i]['isActive'];
				}
				/*Income Advantage*/
				if (data[i]['shortName']=='IncAdv') {
					for (var j = 0; j < data[i]["accounts"].length; j++) {
						if (data[i]["accounts"][j]["name"] == "Main") {
							rates_data.IA = data[i]["accounts"][j]["terms"];
						}
						if (data[i]["accounts"][j]["name"] == "Scheduled") {
							rates_data.IA['IncSchedule'] = data[i]["accounts"][j]["terms"];
						}
						
						if (data[i]["aprParameter"] != '') {
							rates_data.IA['IncAprParameters']  = data[i]['aprParameter'];
						}
					}
					rates_data.IA['IncName'] = data[i]['name'];
					rates_data.IA['IncPrimeRates'] = data[i]['primeRate'];
					rates_data.IA['IncVariablePostedRate'] = data[i]['variablePostedRate'];
					rates_data.IA['IncIsActive'] = data[i]['isActive'];
				}
				/*CHIP Max*/
				if (data[i]['shortName']=='CHIP Max') {
					for (var j = 0; j < data[i]["accounts"].length; j++) {
						if (data[i]["accounts"][j]["name"] == "Main") {
							rates_data.CHIPMAX = data[i]["accounts"][j]["terms"];
						}
						if (data[i]["accounts"][j]["name"] == "Scheduled") {
							rates_data.CHIPMAX['ChipMaxSchedule'] = data[i]["accounts"][j]["terms"];
						}
						
						if (data[i]["aprParameter"] != '') {
							rates_data.CHIPMAX['ChipMaxAprParameters']  = data[i]['aprParameter'];
						}
					}
					rates_data.CHIPMAX['ChipMaxName'] = data[i]['name'];
					rates_data.CHIPMAX['ChipMaxPrimeRates'] = data[i]['primeRate'];
					rates_data.CHIPMAX['ChipMaxVariablePostedRate'] = data[i]['variablePostedRate'];
					rates_data.CHIPMAX['ChipMaxIsActive'] = data[i]['isActive'];
				}
				/*CHIP Open*/
				if (data[i]['shortName']=='CHIP Open') {
					for (var j = 0; j < data[i]["accounts"].length; j++) {
						if (data[i]["accounts"][j]["name"] == "Main") {
							rates_data.CHIPOPEN = data[i]["accounts"][j]["terms"];
						}
						if (data[i]["accounts"][j]["name"] == "Scheduled") {
							rates_data.CHIPOPEN['ChipOpenSchedule'] = data[i]["accounts"][j]["terms"];
						}
						
						if (data[i]["aprParameter"] != '') {
							rates_data.CHIPOPEN['ChipOpenAprParameters']  = data[i]['aprParameter'];
						}
					}
					rates_data.CHIPOPEN['ChipOpenName'] = data[i]['name'];
					rates_data.CHIPOPEN['ChipOpenPrimeRates'] = data[i]['primeRate'];
					rates_data.CHIPOPEN['ChipOpenVariablePostedRate'] = data[i]['variablePostedRate'];
					rates_data.CHIPOPEN['ChipOpenIsActive'] = data[i]['isActive'];
				}
				/*Aditional Funds*/
				if (data[i]['shortName']=='AF') {
					for (var j = 0; j < data[i]["accounts"].length; j++) {
						if (data[i]["accounts"][j]["name"] == "Main") {
							rates_data.AF = data[i]["accounts"][j]["terms"];
						}
						if (data[i]["accounts"][j]["name"] == "AF") {
							rates_data.AF['AditionalFundSchedule'] = data[i]["accounts"][j]["terms"];
						}
						
						if (data[i]["aprParameter"] != '') {
							rates_data.AF['AditionalFundAprParameters']  = data[i]['aprParameter'];
						}
					}
					rates_data.AF['AditionalFundName'] = data[i]['name'];
					rates_data.AF['AditionalFundPrimeRates'] = data[i]['primeRate'];
					rates_data.AF['AditionalFundVariablePostedRate'] = data[i]['variablePostedRate'];
					rates_data.AF['AditionalFundIsActive'] = data[i]['isActive'];
				}
				/*Chip Legacy*/
				if (data[i]['shortName']=='CHIP Legacy') {
					for (var j = 0; j < data[i]["accounts"].length; j++) {
						if (data[i]["accounts"][j]["name"] == "Main") {
							rates_data.CHIPLEGACY = data[i]["accounts"][j]["terms"];
						}
						if (data[i]["accounts"][j]["name"] == "Scheduled") {
							rates_data.CHIPLEGACY['ChipLegacySchedule'] = data[i]["accounts"][j]["terms"];
						}
						
						if (data[i]["aprParameter"] != '') {
							rates_data.CHIPLEGACY['ChipLegacyAprParameters']  = data[i]['aprParameter'];
						}
					}
					rates_data.CHIPLEGACY['ChipLegacyName'] = data[i]['name'];
					rates_data.CHIPLEGACY['ChipLegacyPrimeRates'] = data[i]['primeRate'];
					rates_data.CHIPLEGACY['ChipLegacyVariablePostedRate'] = data[i]['variablePostedRate'];
					rates_data.CHIPLEGACY['ChipLegacyIsActive'] = data[i]['isActive'];
				}
			}
			// console.log(rates_data.CHIPLEGACY);
			chipReverseMortgage(rates_data.CHIP);
			chipMax(rates_data.CHIPMAX);
			chipOpen(rates_data.CHIPOPEN);
			incomeAdvantage(rates_data.IA);
			additionalFunds(rates_data.AF);
			chipLegacy(rates_data.CHIPLEGACY);
			jQuery('#rates-tab-0').click();	
		}
	});

function chipReverseMortgage(rates_data){
	// console.log(rates_data);
	$('.prime-rate').attr("data-chip-text", rates_data['ChipPrimeRates']);
	$('.variable-1').attr("data-chip-text", rates_data[0]['specialRate'].toFixed(2));
	$('.variable-2').attr("data-chip-text", rates_data[0]['specialRateAPR'].toFixed(2));
	$('.six-month-1').attr("data-chip-text", rates_data[1]['specialRate'].toFixed(2));
	$('.six-month-2').attr("data-chip-text", rates_data[1]['specialRateAPR'].toFixed(2));
	$('.one-year-1').attr("data-chip-text", rates_data[2]['specialRate'].toFixed(2));
	$('.one-year-2').attr("data-chip-text", rates_data[2]['specialRateAPR'].toFixed(2));
	$('.three-year-1').attr("data-chip-text", rates_data[3]['specialRate'].toFixed(2));
	$('.three-year-2').attr("data-chip-text", rates_data[3]['specialRateAPR'].toFixed(2));
	$('.five-year-1').attr("data-chip-text", rates_data[4]['specialRate'].toFixed(2));
	$('.five-year-2').attr("data-chip-text", rates_data[4]['specialRateAPR'].toFixed(2));

	$('.closing_administrative_cost').attr("data-chip-text", rates_data[0]['feeAmount'].toLocaleString());
	$('.apr-amount').attr("data-chip-text", rates_data['ChipAprParameters']['advanceAmount'].toLocaleString());
	$('.apr-borrowed-for').attr("data-chip-text", ((rates_data[0]['spreadResetPeriod'])/12));
	$('.fixed-spread-year').attr("data-chip-text", ((rates_data[0]['spreadResetPeriod'])/12));
	$('.fixed-spread').attr("data-chip-text", rates_data[0]['specialRateSpread']);

	/*Posted Rates*/
	$('.posted-variable-1').attr("data-chip-text", rates_data[0]['postedRate'].toFixed(2));
	$('.posted-variable-2').attr("data-chip-text", rates_data[0]['postedRateAPR'].toFixed(2));
	$('.posted-six-month-1').attr("data-chip-text", rates_data[1]['postedRate'].toFixed(2));
	$('.posted-six-month-2').attr("data-chip-text", rates_data[1]['postedRateAPR'].toFixed(2));
	$('.posted-one-year-1').attr("data-chip-text", rates_data[2]['postedRate'].toFixed(2));
	$('.posted-one-year-2').attr("data-chip-text", rates_data[2]['postedRateAPR'].toFixed(2));
	$('.posted-three-year-1').attr("data-chip-text", rates_data[3]['postedRate'].toFixed(2));
	$('.posted-three-year-2').attr("data-chip-text", rates_data[3]['postedRateAPR'].toFixed(2));
	$('.posted-five-year-1').attr("data-chip-text", rates_data[4]['postedRate'].toFixed(2));
	$('.posted-five-year-2').attr("data-chip-text", rates_data[4]['postedRateAPR'].toFixed(2));
	$('.posted-fixed-spread').attr("data-chip-text", rates_data[0]['postedRateSpread']);
	$('.posted-variable-fixed-spread').attr("data-chip-text", rates_data['ChipVariablePostedRate']);

	/*Chip Fr*/
	$('.chip-fr-prime-rate').attr("data-chipfr-text", rates_data['ChipPrimeRates'].toFixed(2).toString().replace(".", ","));
	$('.chip-fr-variable-1').attr("data-chipfr-text", rates_data[0]['specialRate'].toFixed(2).toString().replace(".", ","));
	$('.chip-fr-variable-2').attr("data-chipfr-text", rates_data[0]['specialRateAPR'].toFixed(2).toString().replace(".", ","));
	$('.chip-fr-six-month-1').attr("data-chipfr-text", rates_data[1]['specialRate'].toFixed(2).toString().replace(".", ","));
	$('.chip-fr-six-month-2').attr("data-chipfr-text", rates_data[1]['specialRateAPR'].toFixed(2).toString().replace(".", ","));
	$('.chip-fr-one-year-1').attr("data-chipfr-text", rates_data[2]['specialRate'].toFixed(2).toString().replace(".", ","));
	$('.chip-fr-one-year-2').attr("data-chipfr-text", rates_data[2]['specialRateAPR'].toFixed(2).toString().replace(".", ","));
	$('.chip-fr-three-year-1').attr("data-chipfr-text", rates_data[3]['specialRate'].toFixed(2).toString().replace(".", ","));
	$('.chip-fr-three-year-2').attr("data-chipfr-text", rates_data[3]['specialRateAPR'].toFixed(2).toString().replace(".", ","));
	$('.chip-fr-five-year-1').attr("data-chipfr-text", rates_data[4]['specialRate'].toFixed(2).toString().replace(".", ","));
	$('.chip-fr-five-year-2').attr("data-chipfr-text", rates_data[4]['specialRateAPR'].toFixed(2).toString().replace(".", ","));

	$('.chip-fr-closing_administrative_cost').attr("data-chipfr-text", rates_data[0]['feeAmount'].toLocaleString().toString().replace(",", " "));
	$('.chip-fr-apr-amount').attr("data-chipfr-text", rates_data['ChipAprParameters']['advanceAmount'].toLocaleString().toString().replace(",", " "));
	$('.chip-fr-apr-borrowed-for').attr("data-chipfr-text", ((rates_data[0]['spreadResetPeriod'])/12));
	$('.chip-fr-fixed-spread-year').attr("data-chipfr-text", ((rates_data[0]['spreadResetPeriod'])/12));
	$('.chip-fr-fixed-spread').attr("data-chipfr-text", rates_data[0]['specialRateSpread'].toFixed(2).toString().replace(".", ","));

	/*Posted Rates FR*/
	$('.chip-fr-posted-variable-1').attr("data-chipfr-text", rates_data[0]['postedRate'].toFixed(2).toString().replace(".", ","));
	$('.chip-fr-posted-variable-2').attr("data-chipfr-text", rates_data[0]['postedRateAPR'].toFixed(2).toString().replace(".", ","));
	$('.chip-fr-posted-six-month-1').attr("data-chipfr-text", rates_data[1]['postedRate'].toFixed(2).toString().replace(".", ","));
	$('.chip-fr-posted-six-month-2').attr("data-chipfr-text", rates_data[1]['postedRateAPR'].toFixed(2).toString().replace(".", ","));
	$('.chip-fr-posted-one-year-1').attr("data-chipfr-text", rates_data[2]['postedRate'].toFixed(2).toString().replace(".", ","));
	$('.chip-fr-posted-one-year-2').attr("data-chipfr-text", rates_data[2]['postedRateAPR'].toFixed(2).toString().replace(".", ","));
	$('.chip-fr-posted-three-year-1').attr("data-chipfr-text", rates_data[3]['postedRate'].toFixed(2).toString().replace(".", ","));
	$('.chip-fr-posted-three-year-2').attr("data-chipfr-text", rates_data[3]['postedRateAPR'].toFixed(2).toString().replace(".", ","));
	$('.chip-fr-posted-five-year-1').attr("data-chipfr-text", rates_data[4]['postedRate'].toFixed(2).toString().replace(".", ","));
	$('.chip-fr-posted-five-year-2').attr("data-chipfr-text", rates_data[4]['postedRateAPR'].toFixed(2).toString().replace(".", ","));
	$('.chip-fr-posted-fixed-spread').attr("data-chipfr-text", rates_data[0]['postedRateSpread'].toFixed(2).toString().replace(".", ","));
	$('.chip-fr-posted-variable-fixed-spread').attr("data-chipfr-text", rates_data['ChipVariablePostedRate'].toFixed(2).toString().replace(".", ","));

	
	let element = document.querySelectorAll('[data-chip-text]');
	let element_fr = document.querySelectorAll('[data-chipfr-text]');

	let element_array = Array.from(element);

	element.forEach(function(elem){
		if (!isNullOrEmpty(elem.dataset.chipText)) {
			elem.innerHTML = elem.dataset.chipText;
		}
	});

	element_fr.forEach(function(elem){
		if (!isNullOrEmpty(elem.dataset.chipfrText)) {
			elem.innerHTML = elem.dataset.chipfrText;
		}
	});
	
}

function chipMax(rates_data){

	$('.chipmax-prime-rate').attr("data-chipmax-text", rates_data['ChipMaxPrimeRates']);
	$('.chipmax-variable-1').attr("data-chipmax-text", rates_data[0]['specialRate'].toFixed(2));
	$('.chipmax-variable-2').attr("data-chipmax-text", rates_data[0]['specialRateAPR'].toFixed(2));
	$('.chipmax-six-month-1').attr("data-chipmax-text", rates_data[1]['specialRate'].toFixed(2));
	$('.chipmax-six-month-2').attr("data-chipmax-text", rates_data[1]['specialRateAPR'].toFixed(2));
	$('.chipmax-one-year-1').attr("data-chipmax-text", rates_data[2]['specialRate'].toFixed(2));
	$('.chipmax-one-year-2').attr("data-chipmax-text", rates_data[2]['specialRateAPR'].toFixed(2));
	$('.chipmax-three-year-1').attr("data-chipmax-text", rates_data[3]['specialRate'].toFixed(2));
	$('.chipmax-three-year-2').attr("data-chipmax-text", rates_data[3]['specialRateAPR'].toFixed(2));
	$('.chipmax-five-year-1').attr("data-chipmax-text", rates_data[4]['specialRate'].toFixed(2));
	$('.chipmax-five-year-2').attr("data-chipmax-text", rates_data[4]['specialRateAPR'].toFixed(2));

	$('.chipmax-closing_administrative_cost').attr("data-chipmax-text", rates_data[0]['feeAmount'].toLocaleString());
	$('.chipmax-apr-amount').attr("data-chipmax-text", rates_data['ChipMaxAprParameters']['advanceAmount'].toLocaleString());
	$('.chipmax-apr-borrowed-for').attr("data-chipmax-text", ((rates_data[0]['spreadResetPeriod'])/12));
	$('.chipmax-fixed-spread-year').attr("data-chipmax-text", ((rates_data[0]['spreadResetPeriod'])/12));
	$('.chipmax-fixed-spread').attr("data-chipmax-text", rates_data[0]['specialRateSpread']);

	/*Chipmax Fr*/
	$('.chipmax-fr-prime-rate').attr("data-chipmaxfr-text", rates_data['ChipMaxPrimeRates'].toFixed(2).toString().replace(".", ","));
	$('.chipmax-fr-variable-1').attr("data-chipmaxfr-text", rates_data[0]['specialRate'].toFixed(2).toString().replace(".", ","));
	$('.chipmax-fr-variable-2').attr("data-chipmaxfr-text", rates_data[0]['specialRateAPR'].toFixed(2).toString().replace(".", ","));
	$('.chipmax-fr-six-month-1').attr("data-chipmaxfr-text", rates_data[1]['specialRate'].toFixed(2).toString().replace(".", ","));
	$('.chipmax-fr-six-month-2').attr("data-chipmaxfr-text", rates_data[1]['specialRateAPR'].toFixed(2).toString().replace(".", ","));
	$('.chipmax-fr-one-year-1').attr("data-chipmaxfr-text", rates_data[2]['specialRate'].toFixed(2).toString().replace(".", ","));
	$('.chipmax-fr-one-year-2').attr("data-chipmaxfr-text", rates_data[2]['specialRateAPR'].toFixed(2).toString().replace(".", ","));
	$('.chipmax-fr-three-year-1').attr("data-chipmaxfr-text", rates_data[3]['specialRate'].toFixed(2).toString().replace(".", ","));
	$('.chipmax-fr-three-year-2').attr("data-chipmaxfr-text", rates_data[3]['specialRateAPR'].toFixed(2).toString().replace(".", ","));
	$('.chipmax-fr-five-year-1').attr("data-chipmaxfr-text", rates_data[4]['specialRate'].toFixed(2).toString().replace(".", ","));
	$('.chipmax-fr-five-year-2').attr("data-chipmaxfr-text", rates_data[4]['specialRateAPR'].toFixed(2).toString().replace(".", ","));

	$('.chipmax-fr-closing_administrative_cost').attr("data-chipmaxfr-text", rates_data[0]['feeAmount'].toLocaleString().toString().replace(",", " "));
	$('.chipmax-fr-apr-amount').attr("data-chipmaxfr-text", rates_data['ChipMaxAprParameters']['advanceAmount'].toLocaleString().toString().replace(",", " "));
	$('.chipmax-fr-apr-borrowed-for').attr("data-chipmaxfr-text", ((rates_data[0]['spreadResetPeriod'])/12));
	$('.chipmax-fr-fixed-spread-year').attr("data-chipmaxfr-text", ((rates_data[0]['spreadResetPeriod'])/12));
	$('.chipmax-fr-fixed-spread').attr("data-chipmaxfr-text", rates_data[0]['specialRateSpread'].toFixed(2).toString().replace(".", ","));

	
	let element_max = document.querySelectorAll('span');
	let element_max_fr = document.querySelectorAll('span');

	let element_array = Array.from(element_max);

	element_max.forEach(function(elem){
		if (!isNullOrEmpty(elem.dataset.chipmaxText)) {
			elem.innerHTML = elem.dataset.chipmaxText;
		}
	});

	element_max_fr.forEach(function(elem){
		if (!isNullOrEmpty(elem.dataset.chipmaxfrText)) {
			elem.innerHTML = elem.dataset.chipmaxfrText;
		}
	});

	
}

function chipOpen(rates_data){

	$('.chipopen-prime-rate').attr("data-chipopen-text", rates_data['ChipOpenPrimeRates']);
	$('.chipopen-variable-1').attr("data-chipopen-text", rates_data[0]['specialRate'].toFixed(2));
	$('.chipopen-variable-2').attr("data-chipopen-text", rates_data[0]['specialRateAPR'].toFixed(2));
	
	if (!isNullOrEmpty(rates_data[0]['feeAmount'] && rates_data[0]['feeMultiplier'])) {
		// $('.chipopen-closing_administrative_cost').attr("data-chipopen-text", 'Greater of $'+rates_data[0]['feeAmount'].toLocaleString()+' or '+rates_data[0]['feeMultiplier']+'% of Loan Amount');


		$('.chipopen-closing_administrative_cost').attr("data-chipopen-text", '$'+rates_data[0]['feeAmount'].toLocaleString()+' or '+rates_data[0]['feeMultiplier']+'');

		// $('#chip-open-tbl-section').attr("data-chipopen-text", "");
		$('#chip-open-tbl-section').attr("data-chipopen-text", '$'+rates_data[0]['feeAmount'].toLocaleString()+' or '+rates_data[0]['feeMultiplier']+'');
		
	} else {
		$('.chipopen-closing_administrative_cost').attr("data-chipopen-text", '$'+rates_data[0]['feeAmount'].toLocaleString());
	}
	$('.chipopen-closing_administrative_cost_only').attr("data-chipopen-text", rates_data[0]['feeAmount'].toLocaleString());

	$('.chipopen-apr-amount').attr("data-chipopen-text", rates_data['ChipOpenAprParameters']['advanceAmount'].toLocaleString());
	$('.chipopen-apr-borrowed-for').attr("data-chipopen-text", ((rates_data[0]['spreadResetPeriod'])/12));
	$('.chipopen-fixed-spread-year').attr("data-chipopen-text", ((rates_data[0]['spreadResetPeriod'])/12));
	$('.chipopen-fixed-spread').attr("data-chipopen-text", rates_data[0]['specialRateSpread']);

	/*Chip Open Fr*/
	$('.chipopen-fr-prime-rate').attr("data-chipopenfr-text", rates_data['ChipOpenPrimeRates'].toFixed(2).toString().replace(".", ","));
	$('.chipopen-fr-variable-1').attr("data-chipopenfr-text", rates_data[0]['specialRate'].toFixed(2).toString().replace(".", ","));
	$('.chipopen-fr-variable-2').attr("data-chipopenfr-text", rates_data[0]['specialRateAPR'].toFixed(2).toString().replace(".", ","));
	
	if (!isNullOrEmpty(rates_data[0]['feeAmount'] && rates_data[0]['feeMultiplier'])) {
		$('.chipopen-fr-closing_administrative_cost').attr("data-chipopenfr-text", 'Le montant le plus élevé entre '+rates_data[0]['feeAmount'].toLocaleString().toString().replace(",", " ")+' $ ou '+rates_data[0]['feeMultiplier'].toFixed(2).toString().replace(".", ",")+' % du montant du prêt');
	} else {
		$('.chipopen-fr-closing_administrative_cost').attr("data-chipopenfr-text", '$'+rates_data[0]['feeAmount'].toLocaleString().toString().replace(",", " "));
	}
	$('.chipopen-fr-closing_administrative_cost_only').attr("data-chipopenfr-text", rates_data[0]['feeAmount'].toLocaleString().toString().replace(",", " "));

	$('.chipopen-fr-apr-amount').attr("data-chipopenfr-text", rates_data['ChipOpenAprParameters']['advanceAmount'].toLocaleString().toString().replace(",", " "));
	$('.chipopen-fr-apr-borrowed-for').attr("data-chipopenfr-text", ((rates_data[0]['spreadResetPeriod'])/12));
	$('.chipopen-fr-fixed-spread-year').attr("data-chipopenfr-text", ((rates_data[0]['spreadResetPeriod'])/12));
	$('.chipopen-fr-fixed-spread').attr("data-chipopenfr-text", rates_data[0]['specialRateSpread'].toFixed(2).toString().replace(".", ","));

	
	let element_open = document.querySelectorAll('span');
	let element_open_fr = document.querySelectorAll('span');

	let element_array = Array.from(element_open);

	element_open.forEach(function(elem){
		if (!isNullOrEmpty(elem.dataset.chipopenText)) {
			elem.innerHTML = elem.dataset.chipopenText;
		}
	});

	element_open_fr.forEach(function(elem){
		if (!isNullOrEmpty(elem.dataset.chipopenfrText)) {
			elem.innerHTML = elem.dataset.chipopenfrText;
		}
	});
	
}

function incomeAdvantage(rates_data){

	$('.incomeadvantage-prime-rate').attr("data-incomeadvantage-text", rates_data['IncPrimeRates']);
	$('.incomeadvantage-variable-1').attr("data-incomeadvantage-text", rates_data['IncSchedule'][0]['specialRate'].toFixed(2));
	$('.incomeadvantage-variable-2').attr("data-incomeadvantage-text", rates_data[0]['specialRate'].toFixed(2));
	$('.incomeadvantage-variable-3').attr("data-incomeadvantage-text", rates_data[0]['specialRateAPR'].toFixed(2));
	$('.incomeadvantage-one-year-1').attr("data-incomeadvantage-text", rates_data[1]['specialRate'].toFixed(2));
	$('.incomeadvantage-one-year-2').attr("data-incomeadvantage-text", rates_data[1]['specialRateAPR'].toFixed(2));
	$('.incomeadvantage-three-year-1').attr("data-incomeadvantage-text", rates_data[2]['specialRate'].toFixed(2));
	$('.incomeadvantage-three-year-2').attr("data-incomeadvantage-text", rates_data[2]['specialRateAPR'].toFixed(2));
	$('.incomeadvantage-five-year-1').attr("data-incomeadvantage-text", rates_data[3]['specialRate'].toFixed(2));
	$('.incomeadvantage-five-year-2').attr("data-incomeadvantage-text", rates_data[3]['specialRateAPR'].toFixed(2));

	$('.incomeadvantage-closing_administrative_cost').attr("data-incomeadvantage-text", rates_data[0]['feeAmount'].toLocaleString());
	$('.incomeadvantage-initial-advance-apr-amount').attr("data-incomeadvantage-text", rates_data['IncAprParameters']['advanceAmount'].toLocaleString());
	$('.incomeadvantage-apr-amount').attr("data-incomeadvantage-text", rates_data['IncAprParameters']['scheduledAmount'].toLocaleString());
	$('.incomeadvantage-apr-borrowed-for').attr("data-incomeadvantage-text", ((rates_data[0]['spreadResetPeriod'])/12));
	$('.incomeadvantage-fixed-spread-year').attr("data-incomeadvantage-text", ((rates_data[0]['spreadResetPeriod'])/12));
	$('.incomeadvantage-special-fixed-spread').attr("data-incomeadvantage-text", rates_data[0]['specialRateSpread']);
	$('.incomeadvantage-variable-fixed-spread').attr("data-incomeadvantage-text", rates_data['IncSchedule'][0]['postedRateSpread']);

	/*Posted Rates*/
	$('.posted-incomeadvantage-variable-1').attr("data-incomeadvantage-text", rates_data[0]['postedRate'].toFixed(2));
	$('.posted-incomeadvantage-variable-2').attr("data-incomeadvantage-text", rates_data['IncSchedule'][0]['postedRate'].toFixed(2));
	$('.posted-incomeadvantage-variable-3').attr("data-incomeadvantage-text", rates_data[0]['postedRateAPR'].toFixed(2));
	$('.posted-incomeadvantage-one-year-1').attr("data-incomeadvantage-text", rates_data[1]['postedRate'].toFixed(2));
	$('.posted-incomeadvantage-one-year-2').attr("data-incomeadvantage-text", rates_data[1]['postedRateAPR'].toFixed(2));
	$('.posted-incomeadvantage-three-year-1').attr("data-incomeadvantage-text", rates_data[2]['postedRate'].toFixed(2));
	$('.posted-incomeadvantage-three-year-2').attr("data-incomeadvantage-text", rates_data[2]['postedRateAPR'].toFixed(2));
	$('.posted-incomeadvantage-five-year-1').attr("data-incomeadvantage-text", rates_data[3]['postedRate'].toFixed(2));
	$('.posted-incomeadvantage-five-year-2').attr("data-incomeadvantage-text", rates_data[3]['postedRateAPR'].toFixed(2));
	$('.posted-incomeadvantage-fixed-spread').attr("data-incomeadvantage-text", rates_data[0]['postedRateSpread']);

	/*Income advantage FR*/
	$('.incomeadvantage-fr-prime-rate').attr("data-incomeadvantagefr-text", rates_data['IncPrimeRates'].toFixed(2).toString().replace(".", ","));
	$('.incomeadvantage-fr-variable-1').attr("data-incomeadvantagefr-text", rates_data['IncSchedule'][0]['specialRate'].toFixed(2).toString().replace(".", ","));
	$('.incomeadvantage-fr-variable-2').attr("data-incomeadvantagefr-text", rates_data[0]['specialRate'].toFixed(2).toString().replace(".", ","));
	$('.incomeadvantage-fr-variable-3').attr("data-incomeadvantagefr-text", rates_data[0]['specialRateAPR'].toFixed(2).toString().replace(".", ","));
	$('.incomeadvantage-fr-one-year-1').attr("data-incomeadvantagefr-text", rates_data[1]['specialRate'].toFixed(2).toString().replace(".", ","));
	$('.incomeadvantage-fr-one-year-2').attr("data-incomeadvantagefr-text", rates_data[1]['specialRateAPR'].toFixed(2).toString().replace(".", ","));
	$('.incomeadvantage-fr-three-year-1').attr("data-incomeadvantagefr-text", rates_data[2]['specialRate'].toFixed(2).toString().replace(".", ","));
	$('.incomeadvantage-fr-three-year-2').attr("data-incomeadvantagefr-text", rates_data[2]['specialRateAPR'].toFixed(2).toString().replace(".", ","));
	$('.incomeadvantage-fr-five-year-1').attr("data-incomeadvantagefr-text", rates_data[3]['specialRate'].toFixed(2).toString().replace(".", ","));
	$('.incomeadvantage-fr-five-year-2').attr("data-incomeadvantagefr-text", rates_data[3]['specialRateAPR'].toFixed(2).toString().replace(".", ","));

	$('.incomeadvantage-fr-closing_administrative_cost').attr("data-incomeadvantagefr-text", rates_data[0]['feeAmount'].toLocaleString().toString().replace(",", " "));
	$('.incomeadvantage-fr-initial-advance-apr-amount').attr("data-incomeadvantagefr-text", rates_data['IncAprParameters']['advanceAmount'].toLocaleString().toString().replace(",", " "));
	$('.incomeadvantage-fr-apr-amount').attr("data-incomeadvantagefr-text", rates_data['IncAprParameters']['scheduledAmount'].toLocaleString().toString().replace(",", " "));
	$('.incomeadvantage-fr-apr-borrowed-for').attr("data-incomeadvantagefr-text", ((rates_data[0]['spreadResetPeriod'])/12));
	$('.incomeadvantage-fr-fixed-spread-year').attr("data-incomeadvantagefr-text", ((rates_data[0]['spreadResetPeriod'])/12));
	$('.incomeadvantage-fr-special-fixed-spread').attr("data-incomeadvantagefr-text", rates_data[0]['specialRateSpread'].toFixed(2).toString().replace(".", ","));
	$('.incomeadvantage-fr-variable-fixed-spread').attr("data-incomeadvantagefr-text", rates_data['IncSchedule'][0]['postedRateSpread'].toFixed(2).toString().replace(".", ","));

	/*Posted Rates*/
	$('.posted-incomeadvantage-fr-variable-1').attr("data-incomeadvantagefr-text", rates_data[0]['postedRate'].toFixed(2).toString().replace(".", ","));
	$('.posted-incomeadvantage-fr-variable-2').attr("data-incomeadvantagefr-text", rates_data['IncSchedule'][0]['postedRate'].toFixed(2).toString().replace(".", ","));
	$('.posted-incomeadvantage-fr-variable-3').attr("data-incomeadvantagefr-text", rates_data[0]['postedRateAPR'].toFixed(2).toString().replace(".", ","));
	$('.posted-incomeadvantage-fr-one-year-1').attr("data-incomeadvantagefr-text", rates_data[1]['postedRate'].toFixed(2).toString().replace(".", ","));
	$('.posted-incomeadvantage-fr-one-year-2').attr("data-incomeadvantagefr-text", rates_data[1]['postedRateAPR'].toFixed(2).toString().replace(".", ","));
	$('.posted-incomeadvantage-fr-three-year-1').attr("data-incomeadvantagefr-text", rates_data[2]['postedRate'].toFixed(2).toString().replace(".", ","));
	$('.posted-incomeadvantage-fr-three-year-2').attr("data-incomeadvantagefr-text", rates_data[2]['postedRateAPR'].toFixed(2).toString().replace(".", ","));
	$('.posted-incomeadvantage-fr-five-year-1').attr("data-incomeadvantagefr-text", rates_data[3]['postedRate'].toFixed(2).toString().replace(".", ","));
	$('.posted-incomeadvantage-fr-five-year-2').attr("data-incomeadvantagefr-text", rates_data[3]['postedRateAPR'].toFixed(2).toString().replace(".", ","));
	$('.posted-incomeadvantage-fr-fixed-spread').attr("data-incomeadvantagefr-text", rates_data[0]['postedRateSpread']);

	
	let element = document.querySelectorAll('[data-incomeadvantage-text]');
	let element_fr = document.querySelectorAll('[data-incomeadvantagefr-text]');

	let element_array = Array.from(element);

	element.forEach(function(elem){
		if (!isNullOrEmpty(elem.dataset.incomeadvantageText)) {
			elem.innerHTML = elem.dataset.incomeadvantageText;
		}
	});

	element_fr.forEach(function(elem){
		if (!isNullOrEmpty(elem.dataset.incomeadvantagefrText)) {
			elem.innerHTML = elem.dataset.incomeadvantagefrText;
		}
	});

	
}

function additionalFunds(rates_data){
	$('.additionalfunds-prime-rate').attr("data-additionalfunds-text", rates_data['AditionalFundPrimeRates'].toFixed(2));
	$('.additionalfunds-fixed-five-year').attr("data-additionalfunds-text", rates_data[0]['postedRate'].toFixed(2));
	$('.additionalfunds-af-funds-variable').attr("data-additionalfunds-text", rates_data['AditionalFundSchedule'][0]['postedRate'].toFixed(2));
	
	$('.additionalfunds-fixed-spread').attr("data-additionalfunds-text", rates_data['AditionalFundSchedule'][0]['postedRateSpread'].toFixed(2));
	$('.additionalfunds-fixed-spread-year').attr("data-additionalfunds-text", rates_data['AditionalFundSchedule'][0]['spreadResetPeriod']/12);

	/*Additionals Funds FR*/
	$('.additionalfunds-fr-prime-rate').attr("data-additionalfundsfr-text", rates_data['AditionalFundPrimeRates'].toFixed(2).toString().replace(".", ","));
	$('.additionalfunds-fr-fixed-five-year').attr("data-additionalfundsfr-text", rates_data[0]['postedRate'].toFixed(2).toString().replace(".", ","));
	$('.additionalfunds-fr-af-funds-variable').attr("data-additionalfundsfr-text", rates_data['AditionalFundSchedule'][0]['postedRate'].toFixed(2).toString().replace(".", ","));
	
	$('.additionalfunds-fr-fixed-spread').attr("data-additionalfundsfr-text", rates_data['AditionalFundSchedule'][0]['postedRateSpread'].toFixed(2).toString().replace(".", ","));
	$('.additionalfunds-fr-fixed-spread-year').attr("data-additionalfundsfr-text", rates_data['AditionalFundSchedule'][0]['spreadResetPeriod']/12);

	
	let element_additionalfunds = document.querySelectorAll('span');
	let element_additionalfunds_fr = document.querySelectorAll('span');

	let element_array = Array.from(element_additionalfunds);

	element_additionalfunds.forEach(function(elem){
		if (!isNullOrEmpty(elem.dataset.additionalfundsText)) {
			elem.innerHTML = elem.dataset.additionalfundsText;
		}
	});

	element_additionalfunds_fr.forEach(function(elem){
		if (!isNullOrEmpty(elem.dataset.additionalfundsfrText)) {
			elem.innerHTML = elem.dataset.additionalfundsfrText;
		}
	});
	
}

function chipLegacy(rates_data){
	$('.chiplegacy-six-month').attr("data-chiplegacy-text", rates_data[1]['postedRate']);
	$('.chiplegacy-one-year').attr("data-chiplegacy-text", rates_data[2]['postedRate'].toFixed(2));
	$('.chiplegacy-three-year').attr("data-chiplegacy-text", rates_data[3]['postedRate'].toFixed(2));
	$('.chiplegacy-five-year').attr("data-chiplegacy-text", rates_data[4]['postedRate'].toFixed(2));
	$('.chiplegacy-variable-year').attr("data-chiplegacy-text", rates_data[0]['postedRate'].toFixed(2));

	if ((rates_data[3]['postedRateSpread'].toFixed(2)) != (rates_data[0]['postedRateSpread'].toFixed(2))) {
		var discounted_rate_three_year = (rates_data[3]['postedRateSpread'].toFixed(2)) - (rates_data[0]['postedRateSpread'].toFixed(2));
		$('.chiplegacy-three-year-discounted').attr("data-chiplegacy-text", discounted_rate_three_year);
	}
	if ((rates_data[1]['postedRateSpread'].toFixed(2)) != (rates_data[0]['postedRateSpread'].toFixed(2))) {
		var discounted_rate_each_discount = (rates_data[1]['postedRateSpread'].toFixed(2)) - (rates_data[0]['postedRateSpread'].toFixed(2));
		$('.chiplegacy-each-year-discount').attr("data-chiplegacy-text", discounted_rate_each_discount);
	}
	if (!isNullOrEmpty(discounted_rate_three_year) && !isNullOrEmpty(discounted_rate_each_discount)) {
		var maximum_discount_rate = parseFloat(rates_data[1]['postedRateSpread'].toFixed(2)) + parseFloat(discounted_rate_three_year) + parseFloat(discounted_rate_each_discount);
		$('.chiplegacy-interest-payment-discount').attr("data-chiplegacy-text", maximum_discount_rate.toFixed(2));
	}
	$('.chiplegacy-maximum-discount').attr("data-chiplegacy-text", rates_data[1]['postedRateSpread'].toFixed(2));
	$('.chiplegacy-full-payment-discount').attr("data-chiplegacy-text", rates_data[1]['postedRateSpread'].toFixed(2));

	/*Chiplegacy FR*/
	$('.chiplegacy-fr-six-month').attr("data-chiplegacyfr-text", rates_data[1]['postedRate']);
	$('.chiplegacy-fr-one-year').attr("data-chiplegacyfr-text", rates_data[2]['postedRate'].toFixed(2));
	$('.chiplegacy-fr-three-year').attr("data-chiplegacyfr-text", rates_data[3]['postedRate'].toFixed(2));
	$('.chiplegacy-fr-five-year').attr("data-chiplegacyfr-text", rates_data[4]['postedRate'].toFixed(2));
	$('.chiplegacy-fr-variable-year').attr("data-chiplegacyfr-text", rates_data[0]['postedRate'].toFixed(2));

	if ((rates_data[3]['postedRateSpread'].toFixed(2)) != (rates_data[0]['postedRateSpread'].toFixed(2))) {
		var discounted_rate_three_year = (rates_data[3]['postedRateSpread'].toFixed(2)) - (rates_data[0]['postedRateSpread'].toFixed(2));
		$('.chiplegacy-fr-three-year-discounted').attr("data-chiplegacyfr-text", discounted_rate_three_year);
	}
	if ((rates_data[1]['postedRateSpread'].toFixed(2)) != (rates_data[0]['postedRateSpread'].toFixed(2))) {
		var discounted_rate_each_discount = (rates_data[1]['postedRateSpread'].toFixed(2)) - (rates_data[0]['postedRateSpread'].toFixed(2));
		$('.chiplegacy-fr-each-year-discount').attr("data-chiplegacyfr-text", discounted_rate_each_discount);
	}
	if (!isNullOrEmpty(discounted_rate_three_year) && !isNullOrEmpty(discounted_rate_each_discount)) {
		var maximum_discount_rate = parseFloat(rates_data[1]['postedRateSpread'].toFixed(2)) + parseFloat(discounted_rate_three_year) + parseFloat(discounted_rate_each_discount);
		$('.chiplegacy-fr-interest-payment-discount').attr("data-chiplegacyfr-text", maximum_discount_rate.toFixed(2));
	}
	$('.chiplegacy-fr-maximum-discount').attr("data-chiplegacyfr-text", rates_data[1]['postedRateSpread'].toFixed(2));
	$('.chiplegacy-fr-full-payment-discount').attr("data-chiplegacyfr-text", rates_data[1]['postedRateSpread'].toFixed(2));

	
	let element_chiplegacy = document.querySelectorAll('span');
	let element_chiplegacy_fr = document.querySelectorAll('span');

	let element_array = Array.from(element_chiplegacy);

	element_chiplegacy.forEach(function(elem){
		if (!isNullOrEmpty(elem.dataset.chiplegacyText)) {
			elem.innerHTML = elem.dataset.chiplegacyText;
		}
	});

	element_chiplegacy_fr.forEach(function(elem){
		if (!isNullOrEmpty(elem.dataset.chiplegacyfrText)) {
			elem.innerHTML = elem.dataset.chiplegacyfrText;
		}
	});
	
}



});



function isNullOrEmpty(value) {
	if (value == null || value == undefined || value == "") {
		return true;
	} else {
		return false;
	}
}

function realParseFloat(s)
{
    s = s.replace(/[^\d,.-]/g, ''); // strip everything except numbers, dots, commas and negative sign
    if (navigator.language.substring(0, 2) !== "de" && /^-?(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?$/.test(s)) // if not in German locale and matches #,###.######
    {
        s = s.replace(/,/g, ''); // strip out commas
        return parseFloat(s); // convert to number
    }
    else if (/^-?(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d+)?$/.test(s)) // either in German locale or not match #,###.###### and now matches #.###,########
    {
        s = s.replace(/\./g, ''); // strip out dots
        s = s.replace(/,/g, '.'); // replace comma with dot
        return parseFloat(s);
    }
    else // try #,###.###### anyway
    {
        s = s.replace(/,/g, ''); // strip out commas
        return parseFloat(s); // convert to number
    }
}