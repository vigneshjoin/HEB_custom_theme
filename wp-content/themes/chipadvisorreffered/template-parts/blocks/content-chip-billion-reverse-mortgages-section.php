<?php
/**
 * Block Name: Chip billion Reverse Mortgages Section
 *
 * 
*/

$lists = get_field( 'lists' );

?>
<section class="billion-reverse-mortgages">
    <div class="container">
        <div class="lists">
        <?php 
            foreach($lists as $list){
                echo '<div class="'.$list['class'] .'"> '.$list['heading'].'</div>';
            }
        ?>
        </div>
    </div>
</section>