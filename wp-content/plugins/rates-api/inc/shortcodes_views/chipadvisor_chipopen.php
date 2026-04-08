<?php 
defined('ABSPATH') or die('You don\'t have access to this file');
?>
<script type="text/javascript" src="https://ajax.googleapis.com/ajax/libs/jquery/3.2.1/jquery.min.js"></script>

<div class="thepost">

	<div class="d-flex rates-download">
		<div class="rate-head">
		<h3>HomeEquity Bank Prime Rate: <span class="chipopen-prime-rate" data-chipopen-text=""></span>%</h3>
			<p>The following is a summary of the current CHIP Open Reverse Mortgage interest rates and terms offered by HomeEquity Bank.</p>
		</div>
		<div class="chip-open-rate-sheet"></div>
	</div>

	<div style="overflow-x:auto;">
		<table border="1" class="table table-rates" style="border-top-color: transparent;">
			<thead class="">
				<tr>
					<th class="valign_mid" style="vertical-align: middle;width: 10%;">Term</th>
					<th class="valign_mid" style="vertical-align: middle;width: 10%;">Interest Rate</th>
					<th class="valign_mid" style="vertical-align: middle;width: 20%;">Closing Fee<sup>1</sup></th>
					<th class="valign_mid" style="vertical-align: middle;width: 15%;">Annual Percentage Rate (APR)<sup>2</sup></th>
				</tr>
			</thead>
			<tbody>
				<tr>
					<td class="text-capitalize">Variable Open<sup>3, 4</sup></td>
					<td><span class="chipopen-variable-1" data-chipopen-text=""></span>%</td>
					<td style="border-top:none;">Greater of <span id="chip-open-tbl-section" class="chipopen-closing_administrative_cost" data-chipopen-text=""></span>% of loan amount</td>
					<td><span class="chipopen-variable-2" data-chipopen-text=""></span>%</td>
				</tr>


			</tbody>
		</table>
	</div>
	<div class="rates_bottom">

		<p>
			<sup>1</sup> <span>These costs may vary based on individual circumstances. Closing cost is the Greater of <span class="chipopen-closing_administrative_cost" data-chipopen-text=""></span>% of the loan amount. The loan amount being the total principal amount available to you.<br>
		</span></p>
		<p>
			<sup>2</sup> <span>APR is the estimated cost of borrowing for 
			<!-- <span class="chipopen-apr-borrowed-for" data-chipopen-text=""></span> -->
			5 Years expressed as an annual percentage. It is based on a mortgage of $<span class="chipopen-apr-amount" data-chipopen-text=""></span> and a closing cost of $<span class="chipopen-closing_administrative_cost_only" data-chipopen-text=""></span>. APR will vary based on loan amount and applicable closing costs.<br>
		</span></p>
		<p>
			<sup>3</sup> <span>Variable refers to the HomeEquity Bank Prime Rate plus a fixed spread of <span class="chipopen-fixed-spread" data-chipopen-text=""></span>%. The fixed spread is guaranteed for <span class="chipopen-fixed-spread-year" data-chipopen-text=""></span> years.<br>
		</span></p>
		<p>
			<sup>4</sup> <span>Open refers to the ability to repay 100% of the CHIP Open Reverse Mortgage Balance at any time without paying a prepayment charge. Partial Payments are allowed. (esp on C34).
		</span></p>
	</div>
</div>

