<?php 
defined('ABSPATH') or die('You don\'t have access to this file');
?>
<script type="text/javascript" src="https://ajax.googleapis.com/ajax/libs/jquery/3.2.1/jquery.min.js"></script>

<div class="chip_reverse_mortgage">
	<p><strong>HomeEquity Bank Prime Rate: <span class="prime-rate" data-chip-text=""></span>%</strong></p>
	<p>The following is a summary of the current CHIP Reverse Mortgage interest rates and terms offered by HomeEquity Bank.</p>
	<div class="table_slider">
		<table class="table table-rates" style="border-top-color: transparent;" border="1">
			<thead class="text-uppercase text-center">
				<tr>
					<th class="valign_mid" style="vertical-align: middle;" width="25%">term</th>
					<th class="valign_mid" style="vertical-align: middle;" width="25%">SPECIAL RATES<sup>1</sup></th>
					<th class="valign_mid" style="vertical-align: middle; color: rgb(159, 164, 171); text-transform: lowercase; font-weight: normal;" width="25%"><span style="color: white;text-transform: uppercase;font-weight: 700;">CLOSING AND ADMINISTRATIVE COSTS<sup>2</sup></span></th>
					<th class="valign_mid" style="vertical-align: middle;" width="25%">Annual Percentage Rate (APR)<sup>3</sup></th>
				</tr>
			</thead>
			<tbody class="text-capitalize text-center">
				<tr>
					<td>Variable<sup>4</sup></td>
					<td><span class="variable-1" data-chip-text=""></span>%</td>
					<td style="vertical-align: middle;" rowspan="5">$<span class="closing_administrative_cost" data-chip-text=""></span></td>
					<td><span class="variable-2" data-chip-text=""></span>%</td>
				</tr>
				<tr>
					<td>6 Month</td>
					<td><span class="six-month-1" data-chip-text=""></span>%</td>
					<td><span class="six-month-2" data-chip-text=""></span>%</td>
				</tr>
				<tr>
					<td>1 Year</td>
					<td><span class="one-year-1" data-chip-text=""></span>%</td>
					<td><span class="one-year-2" data-chip-text=""></span>%</td>
				</tr>
				<tr>
					<td>3 Years</td>
					<td><span class="three-year-1" data-chip-text=""></span>%</td>
					<td><span class="three-year-2" data-chip-text=""></span>%</td>
				</tr>
				<tr>
					<td>5 Years</td>
					<td><span class="five-year-1" data-chip-text=""></span>%</td>
					<td><span class="five-year-2" data-chip-text=""></span>%</td>
				</tr>
			</tbody>
		</table>
		<p>CHIP Reverse Mortgage Rates as of March 1<sup>st</sup>, 2024.</p>
		<p>Other rates are available, including Variable – please call 1-866-758-2447 to learn more. If you are an existing client please <a href="https://www.homeequitybank.ca/rates/" target="_blank" rel="noopener noreferrer">click here to see our posted reverse mortgage rates</a>.</p>



			<p>
			<sup>1</sup> <span>These rates are only available for new reverse mortgage originations in certain locations and are subject to meeting HomeEquity Bank’s credit granting criteria. Offer may be changed, extended or withdrawn at any time without notice. Rates are adjustments off of posted rates.<br>
			</span></p>
			
			<p>
			<sup>2</sup> <span>These fees may vary based on individual circumstances.<br>
			</span></p>
			
			<p>
			<sup>3</sup> <span>APR is the estimated cost of borrowing for <span class="apr-borrowed-for" data-chip-text=""></span> years expressed as an annual percentage. It is based on a mortgage of $<span class="apr-amount" data-chip-text=""></span> and includes the applicable closing costs.<br>
			</span></p>
			
		<p>
			<sup>4</sup> 	<span>Variable (Special) refers to the HomeEquity Bank Prime rate plus a fixed spread of <span class="fixed-spread" data-chip-text=""></span>%. The fixed spread is guaranteed for <span class="fixed-spread-year" data-chip-text=""></span> years.
			</span></p>
	</div>
</div>

<script>
	let RATES_DIR_URI = "<?php echo plugin_dir_url(__DIR__); ?>";
</script>

