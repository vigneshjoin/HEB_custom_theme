<?php 
defined('ABSPATH') or die('You don\'t have access to this file');
?>
<!-- <script type="text/javascript" src="https://ajax.googleapis.com/ajax/libs/jquery/3.2.1/jquery.min.js"></script> -->

<div class="chip_reverse_mortgage">
	
	<div class="d-flex rates-download">
		<div class="rate-head">
			<h3> HomeEquity Bank Prime Rate: <span class="prime-rate" data-chip-text="">5.95</span>%</h3>
			<?php 
				if($page_type == 'broker')
				{
					echo '<p>HomeBridge leverages the CHIP Reverse Mortgage solution specifically for gifting. We do this by accessing the equity in the home via the CHIP Reverse Mortgage, so Canadians 55+ can contribute toward the home purchase of their adult children or grandchildren.</p>';

				}elseif($page_type == 'wealth'){
					echo '<p>HomeBridge leverages the CHIP Reverse Mortgage solution specifically for gift-giving and early inheritances. We do this by accessing the equity in the home via the CHIP Reverse Mortgage, so Canadians 55+ can contribute toward the home purchase of their adult children or grandchildren.</p>';

				}else{
					echo '<p>HomeBridge leverages the CHIP Reverse Mortgage solution specifically for gifting and to help Canadians establish a living legacy. We do this by accessing the equity in the home via the CHIP Reverse Mortgage, so Canadians 55+ can contribute toward the home purchase of their adult children or grandchildren.</p>';
				}
			?>
			<br>
			<p>The following is a summary of the current CHIP Reverse Mortgage interest rates and terms offered by HomeEquity Bank.</p>
		</div>
		<div class="chip-reverse-mortgage-rate-sheet"></div>
	</div>
	<div class="oveflow">
		<table class="table table-rates" style="border-top-color: transparent;" border="1">
			<thead class="">
				<tr>
					<th width="25%" class="valign_mid" style="vertical-align: middle;">Term</th>
					<th width="25%" class="valign_mid" style="vertical-align: middle;">Special Rate<sup>1</sup></th>
					<th width="25%" class="valign_mid" style="vertical-align: middle;">Closing Fee<sup>2</sup></th>
					<th width="25%" class="valign_mid" style="vertical-align: middle;">Annual Percentage Rate (APR)<sup>3</sup></th>
				</tr>
			</thead>
			<tbody class="text-lowercase">
				<tr>
					<td><span class="text-capitalize">Variable</span><sup>4</sup></td>
					<td><span class="variable-1" data-chip-text=""></span>%</td>
					<td style="vertical-align: middle;" rowspan="5">$<span class="closing_administrative_cost" data-chip-text=""></span></td>
					<td><span class="variable-2" data-chip-text=""></span>%</td>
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
	</div>

	<div class="oveflow">
		<table border="1" class="table table-rates" style="border-top-color: transparent;">
			<thead class="">
				<tr>
					<th width="25%" class="valign_mid" style="vertical-align: middle;">Term</th>
					<th width="25%" class="valign_mid" style="vertical-align: middle;">Posted Rate</th>
					<th width="25%" class="valign_mid" style="vertical-align: middle;">Closing Fee<sup>2</sup></th>
					<th width="25%" class="valign_mid" style="vertical-align: middle;">Annual Percentage Rate (APR)<sup>3</sup></th>
				</tr>
			</thead>
			<tbody class="text-lowercase">
				<tr>
					<td>
						<span class="text-capitalize">Variable</span><sup>5</sup>
					</td>
					<td><span class="posted-variable-1" data-chip-text=""></span>%</td>
					<td rowspan="5" style="vertical-align:middle;">$<span class="closing_administrative_cost" data-chip-text=""></span></td>
					<td><span class="posted-variable-2" data-chip-text=""></span>%</td>
				</tr>
				<tr>
					<td>6-month</td>
					<td><span class="posted-six-month-1" data-chip-text=""></span>%</td>
					<td><span class="posted-six-month-2" data-chip-text=""></span>%</td>
				</tr>
				<tr>
					<td>1-year</td>
					<td><span class="posted-one-year-1" data-chip-text=""></span>%</td>
					<td><span class="posted-one-year-2" data-chip-text=""></span>%</td>
				</tr>
				<tr>
					<td>3-year</td>
					<td><span class="posted-three-year-1" data-chip-text=""></span>%</td>
					<td><span class="posted-three-year-2" data-chip-text=""></span>%</td>
				</tr>
				<tr>
					<td>5-year</td>
					<td><span class="posted-five-year-1" data-chip-text=""></span>%</td>
					<td><span class="posted-five-year-2" data-chip-text=""></span>%</td>
				</tr>
			</tbody>
		</table>
	</div>
</div>


<div class="rates_bottom">
	
	<p>
	<sup>1</sup><span>These rates are only available for new reverse mortgage originations in certain locations and are subject to meeting HomeEquity Bank’s credit granting criteria. Offer may be changed, extended or withdrawn at any time without notice. Rates are adjustments off of posted rates.<br>
	</span></p>
	
	
	<p><sup>2</sup><span>These fees may vary based on individual circumstances.<br>
	</span></p>

	
	<p>		<sup>3</sup><span>APR is the estimated cost of borrowing for <span class="apr-borrowed-for" data-chip-text=""></span> years expressed as an annual percentage. It is based on a mortgage of $<span class="apr-amount" data-chip-text=""></span> and includes the applicable closing costs.<br>
	</span></p>

	
	<p>		<sup>4</sup><span>Variable (Special) refers to the HomeEquity Bank Prime Rate plus a fixed spread of <span class="fixed-spread" data-chip-text=""></span>%. The fixed spread is guaranteed for <span class="fixed-spread-year" data-chip-text=""></span> years.<br></span>
	</p>

	
	<p>		<sup>5</sup><span>Variable (Posted) refers to the HomeEquity Bank Prime Rate plus a fixed spread of <span class="posted-fixed-spread" data-chip-text=""></span>%. The fixed spread is guaranteed for <span class="apr-borrowed-for" data-chip-text=""></span> years.</span>
	</p>
</div>