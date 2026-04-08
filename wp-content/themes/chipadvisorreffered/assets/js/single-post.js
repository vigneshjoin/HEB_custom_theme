jQuery(document).ready(function($) {
    var adminAjaxUrl = jQuery("#admin_ajax_url").val();
    
    // Function to initialize the slider
    function initializeSlider() {
        jQuery('.post-slider').slick({
            slidesToShow: 3,
            infinite: true,
            dots: false,
            arrows: true,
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
                        slidesToScroll: 1
                    }
                },
                {
                    breakpoint: 768, // breakpoint for tablet
                    settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1
                    }
                },
                {
                    breakpoint: 480, // breakpoint for mobile
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1
                    }
                }
            ]
        });
    }

    // Initialize the slider on document ready
    initializeSlider();

    jQuery('.single-category-btn').on('click', function() {
        var category = jQuery(this).data('cat-name');
        // Remove active class from all buttons
        jQuery('.single-category-btn').removeClass('active');
        // Add active class to the clicked button
        jQuery(this).addClass('active');
        jQuery.ajax({
            url: adminAjaxUrl,
            type: 'POST',
            data: {
                action: 'get_category_posts',
                category: category
            },
            success: function(response) {
                // Destroy existing slider to avoid duplicates
                jQuery('.post-slider').slick('unslick');
                // Update the content
                jQuery('.latest-webinar .post-slider').html(response);
                // Reinitialize the slider
                initializeSlider();
            },
            error: function(error) {
                console.log(error);
            }
        });
    });

    let hidden_cat = jQuery('.hidden-cat').val();
    var buttons = document.querySelectorAll('.single-category-btn');
    buttons.forEach(function(button) {
        var catName = button.getAttribute('data-cat-name');
        if (hidden_cat == catName) {
            button.classList.add('active');
            // Trigger the click event to load posts of the category
            button.click();
        }
    });
    var searchInput = document.getElementById('search-btn');
searchInput.addEventListener('input', () => {
    searchInput.value = searchInput.value ? searchInput.value.trimStart() : '' 
})
});
