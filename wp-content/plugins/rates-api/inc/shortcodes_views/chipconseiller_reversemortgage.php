<?php 
defined('ABSPATH') or die('You don\'t have access to this file');
?>
<script type="text/javascript" src="https://ajax.googleapis.com/ajax/libs/jquery/3.2.1/jquery.min.js"></script>

<div class="chip_reverse_mortgage">
	<p><strong>Taux préférentiel de la Banque HomeEquity: <span class="chip-fr-prime-rate" data-chipfr-text=""></span>%</strong></p>
	<p>Le tableau ci-dessous résume les taux et les termes en vigueur pour le prêt hypothécaire inversé CHIP.</p>
	<div class="oveflow">
		<table class="table table-rates" style="border-top-color: transparent;" border="1">
			<thead class="text-uppercase">
				<tr>
					<th width="20%" class="valign_mid" style="vertical-align: middle;">Terme</th>
					<th width="20%" class="valign_mid" style="vertical-align: middle;">TAUX SPÉCIAUX<sup>1</sup></th>
					<th width="12%" class="valign_mid" style="vertical-align: middle;">Frais de clôture<sup>2</sup></th>
					<th width="30%" class="valign_mid" style="vertical-align: middle;">Taux annuel en pourcentage(TAP)<sup>3</sup></th>
				</tr>
			</thead>
			<tbody class="text-lowercase">
				<tr>
					<td><span class="text-capitalize">Variable</span><sup>4</sup></td>
					<td><span class="chip-fr-variable-1" data-chipfr-text=""></span>%</td>
					<td style="vertical-align: middle;" rowspan="5"><span class="chip-fr-closing_administrative_cost" data-chipfr-text=""></span> $</td>
					<td><span class="chip-fr-variable-2" data-chipfr-text=""></span>%</td>
				</tr>
				<tr>
					<td>1 an</td>
					<td><span class="chip-fr-one-year-1" data-chipfr-text=""></span>%</td>
					<td><span class="chip-fr-one-year-2" data-chipfr-text=""></span>%</td>
				</tr>
				<tr>
					<td>3 ans</td>
					<td><span class="chip-fr-three-year-1" data-chipfr-text=""></span>%</td>
					<td><span class="chip-fr-three-year-2" data-chipfr-text=""></span>%</td>
				</tr>
				<tr>
					<td>5 ans</td>
					<td><span class="chip-fr-five-year-1" data-chipfr-text=""></span>%</td>
					<td><span class="chip-fr-five-year-2" data-chipfr-text=""></span>%</td>
				</tr>
			</tbody>
		</table>
	</div>

	<div class="oveflow"><table border="1" class="table table-rates" style="border-top-color: transparent;">
		<thead class="text-uppercase">
			<tr>
				<th width="20%" class="valign_mid" style="vertical-align: middle;">Terme</th>
				<th width="20%" class="valign_mid" style="vertical-align: middle;">Taux d’intérêt</th>
				<th width="12%" class="valign_mid" style="vertical-align: middle;">Frais de clôture<sup>2</sup></th>
				<th width="30%" class="valign_mid" style="vertical-align: middle;">Taux annuel en pourcentage(TAP)<sup>3</sup></th>
			</tr>
		</thead>
		<tbody class="text-lowercase">
			<tr>
				<td>
					<span class="text-capitalize">Variable</span><sup>5</sup>
				</td>
				<td><span class="chip-fr-posted-variable-1" data-chipfr-text=""></span>%</td>
				<td rowspan="5" style="vertical-align:middle;"><span class="chip-fr-closing_administrative_cost" data-chipfr-text=""></span> $</td>
				<td><span class="chip-fr-posted-variable-2" data-chipfr-text=""></span>%</td>
			</tr>
			<tr>
				<td>6 mois</td>
				<td><span class="chip-fr-posted-six-month-1" data-chipfr-text=""></span>%</td>
				<td><span class="chip-fr-posted-six-month-2" data-chipfr-text=""></span>%</td>
			</tr>
			<tr>
				<td>1 an</td>
				<td><span class="chip-fr-posted-one-year-1" data-chipfr-text=""></span>%</td>
				<td><span class="chip-fr-posted-one-year-2" data-chipfr-text=""></span>%</td>
			</tr>
			<tr>
				<td>3 ans</td>
				<td><span class="chip-fr-posted-three-year-1" data-chipfr-text=""></span>%</td>
				<td><span class="chip-fr-posted-three-year-2" data-chipfr-text=""></span>%</td>
			</tr>
			<tr>
				<td>5 ans</td>
				<td><span class="chip-fr-posted-five-year-1" data-chipfr-text=""></span>%</td>
				<td><span class="chip-fr-posted-five-year-2" data-chipfr-text=""></span>%</td>
			</tr>
		</tbody>
	</table>
</div>
<div class="rates_bottom">
	<p>
		<sup>1</sup>Ces taux sont uniquement offerts pour les nouvelles demandes d’hypothèque inversées dans certaines régions et sont soumis aux critères d’octroi de crédit de la Banque HomeEquity. Cette offre peut être modifiée, prolongée ou annulée en tout temps sans préavis. Les taux sont déterminés en fonction des taux affichés.<br>
		<sup>2</sup>Ces frais peuvent varier en fonction de la situation de chaque client.<br>
		<sup>3</sup>Le taux annuel en pourcentage (TAP) est le coût d’emprunt estimatif pour <span class="chip-fr-apr-borrowed-for" data-chipfr-text=""></span> ans, exprimé en pourcentage pour une année. Il est basé sur un prêt hypothécaire de <span class="chip-fr-apr-amount" data-chipfr-text=""></span>$ et comprend les frais de clôture applicables.<br>
		<sup>4</sup>Le taux variable (Spéciaux) du est le taux préférentiel de la Banque HomeEquity + un taux de base fixe de <span class="chip-fr-fixed-spread" data-chipfr-text=""></span> %. Le taux de base fixe est garanti pendant <span class="chip-fr-fixed-spread-year" data-chipfr-text=""></span> ans<br>
		<sup>5</sup>Le taux variable (Affiché) est le taux préférentiel de la Banque HomeEquity + un taux de base fixe de <span class="chip-fr-posted-fixed-spread" data-chipfr-text=""></span> %. Le taux de base fixe est garanti pendant <span class="chip-fr-apr-borrowed-for" data-chipfr-text=""></span> ans.</p>
	</div>
</div>