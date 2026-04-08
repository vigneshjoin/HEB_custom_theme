jQuery(function($) {
    $(document).ready(function(){

        jQuery('.post-slider').slick({
            slidesToShow: 3,
            infinite: true,
            autoplay: true,
            autoplaySpeed: 2000,
            slidesToScroll: 1,
            arrows: true, // arrows enabled for all breakpoints
            responsive: [
            // {
            //     breakpoint: 992, // breakpoint for desktop
            //     settings: {
            //     slidesToShow: 3,
            //     slidesToScroll: 1
            //     }
            // },
            {
                breakpoint: 820, // breakpoint for tablet
                settings: {
                slidesToShow: 2,
                slidesToScroll: 1,
                arrows: true // ensure arrows are enabled
                }
            },
            {
                breakpoint: 768, // breakpoint for tablet
                settings: {
                slidesToShow: 2,
                slidesToScroll: 1,
                arrows: true // ensure arrows are enabled
                }
            },
            {
                breakpoint: 480, // breakpoint for mobile
                settings: {
                slidesToShow: 1,
                slidesToScroll: 1,
                arrows: true // ensure arrows are enabled on mobile
                }
            }
            ]
        });

    });

});
