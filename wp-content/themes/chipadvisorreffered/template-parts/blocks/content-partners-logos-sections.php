<?php
/**
 * Block Name: content partners logos sections
 */
$partners = get_field('partners');
$Title = get_field('title');
?>

<section class="partners mt-3">
    <div class="container">
        <?php
            if($Title != '')
        ?>
        <h4 style="text-align: center;"><?php echo $Title ; ?></h4>
        <div class="partners-logos">
            <?php 
                foreach($partners as $logo){
                    if(isset($logo['logo']) && isset($logo['logo']['url']))
                        echo '<div><img src="' .  $logo['logo']['url']. '"></div>';
                }
            ?>
        </div>
    </div>
</section>

<script>
$(document).ready(function() {
    $('.partners-logos').slick({
        slidesToShow: 4,
        dots: false,
        autoplay: true,
        autoplaySpeed: 3000,
        responsive: [{

                breakpoint: 772,
                settings: {
                    slidesToShow: 1,
                    infinite: true
                }

            },
            {

                breakpoint: 991,
                settings: {
                    slidesToShow: 3,
                    infinite: true
                }

            }
        ]
    });
});
</script>