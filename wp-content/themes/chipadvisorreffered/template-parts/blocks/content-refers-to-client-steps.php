<?php
/**
 * Block Name: Refer to client page Steps
 *
 */

?>

<section class="refer-client">
	<div class="container">
	  <div class="refer-client-inner">
	    <?php if ( have_rows( 'refer_client_steps' ) ) : ?>
	      <?php while ( have_rows( 'refer_client_steps' ) ) : the_row(); ?>
	          <?php
	            $step_border_color = get_sub_field( 'step_border_color' );
	            $step_heading = get_sub_field( 'step_heading' );
	            $step_description = get_sub_field( 'step_description' );
	          ?>
	          <?php if ($step_border_color != '' || $step_heading != '' || $step_description != '') { ?>
	          <div class="inner-steps" style="border-top: 20px solid; border-color: <?php echo esc_attr( $step_border_color ); ?>">
	          	<?php if ($step_heading != '') { ?>
	            		<h6><?php echo esc_html( $step_heading ); ?></h6>
	        	<?php } if ($step_description != '') { ?>
	            <p><?php echo esc_html( $step_description ); ?></p>
	        <?php } ?>
	          </div>
	      <?php } 
	       endwhile; ?>
	    <?php else : ?>
	      <!-- No rows found -->
	    <?php endif; ?>
	  </div>
	</div>
</section>
