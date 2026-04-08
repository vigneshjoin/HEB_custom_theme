jQuery(function($) {
    $(document).ready(function(){
        // var slideCount = $('#success-stories > div').length;
        // if (slideCount == 3) {
        //     $('#success-stories').addClass('less-than-3-slides');
        // }
        // slick slider success stories blog section 
            jQuery('#success-stories').slick({
                slidesToShow: 1,
                slidesToScroll: 1,
                variableWidth: true,
                dots: true,
                centerMode: true,
                autoplay: true,
                autoplaySpeed: 5000,
                arrows: false,
                focusOnSelect: true,
                infinite: true,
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
                        dots: true,
                        slidesToScroll: 1
                    }
                },
                {
                    breakpoint: 768, // breakpoint for tablet
                    settings: {
                    slidesToShow: 2,
                    dots: true,
                    slidesToScroll: 1
                    }
                },
                {
                    breakpoint: 480, // breakpoint for mobile
                    settings: {
                        arrows: false,
                        centerMode: true,
                        centerPadding: '60px',
                        dots: true,
                        slidesToShow: 1,
                        slidesToScroll: 1
                    }
                }
                ]
            });
            // slick slider Case study section 
            jQuery('#case_study_slider').slick({          
                dots: true,
                arrows: false,
                autoplaySpeed: 2000,
                autoplay: false,
                slidesToShow: 1, // Default number of slides to show on desktop
                slidesToScroll: 1,
            });
            // jQuery('#slick-slide-control01').trigger('click');
            // jQuery(window).scrollTop(0);
    });

});
