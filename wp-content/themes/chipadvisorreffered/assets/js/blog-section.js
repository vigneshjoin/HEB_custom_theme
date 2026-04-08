function send_ajax(ref, cat_name, offset, adminAjaxUrl, page_size) {
    let index = ref.index();
    let cat_in = ref.closest('.cat-section').index();
    jQuery.ajax({
        url: adminAjaxUrl,
        data: {
            action: "get_more_blog_posts",
            cat_name: cat_name,
            offset: offset,
            page_size: page_size,
            index_no: index
        },
        type: 'POST',
        success: function(response) {
            let resp = JSON.parse(response);
            let new_offset = '0';
            let new_page_size = '0';
            // Get the class of the first child <div>
            var hasclass = ref.data('cat-name');
            if ((ref.hasClass('tab-' + hasclass) && index == 0) || (ref.hasClass('show-more-' + hasclass) && cat_in == 0)) {
                if (offset == 0 || offset == 5) {
                    new_offset = resp.total_count <= 14 ? resp.total_count : '14';
                    new_page_size = 6;
                } else {
                    new_offset = resp.total_count <= parseInt(offset) + 6 ? resp.total_count : parseInt(offset) + 6;
                    new_page_size = 6;
                }
            } else {
                if (offset == 0 || offset == 3) {
                    new_offset = resp.total_count <= 15 ? resp.total_count : '14';
                    new_page_size = 6;
                } else {
                    new_offset = resp.total_count <= parseInt(offset) + 6 ? resp.total_count : parseInt(offset) + 6;
                    new_page_size = 6;
                }
            }


            let cat_name = ref.attr('data-cat-name');
            jQuery('.' + cat_name + '-count').text(new_offset);
            if (ref.attr('data-offset')) {
                ref.attr('data-offset', new_offset);
                ref.text('Load more');
            } else {
                jQuery('.show-more-' + cat_name).attr('data-offset', new_offset);
                jQuery('.show-more-' + cat_name).attr('data-page-size', new_page_size);
                jQuery('.show-more-' + cat_name).text('Load more');
            }
            if ((resp.total_count <= new_offset)) {
                if (ref.attr('data-offset')) {
                    ref.hide();
                } else {
                    setTimeout(() => {
                        jQuery('.show-more-' + cat_name).hide();
                    }, 100);
                }
            } else {
                if (ref.attr('data-offset')) {
                    ref.show();
                } else {
                    setTimeout(() => {
                        jQuery('.show-more-' + cat_name).show();
                    }, 100);

                }
            }
            if (ref.hasClass('category-btn')) {
                jQuery('.' + cat_name).html(resp.html);
                $('.show-more-' + cat_name).show();
            } else {
                jQuery('.' + cat_name).append(resp.html);
            }
            jQuery("."+cat_name + "-wrapper").removeClass('d-none');
            // jQuery('#subscribe-form-btn').attr('type', 'button');

            // subscribeFormValidation();
             
        },
        error: function(response) {
            console.log(response);
            // Handle error
        },
        complete: function () {
            // Optional: hide loader or enable button
            console.log("Request completed.");
            // subscribeFormValidation();
        }
    });
}

function send_ajax1(ref, cat_name, offset, adminAjaxUrl, page_size) {
    let index = ref.index();
    let cat_in = ref.closest('.cat-section').index();
    jQuery.ajax({
        url: adminAjaxUrl,
        data: {
            action: "get_more_blog_posts",
            cat_name: cat_name,
            offset: offset,
            page_size: page_size,
            index_no: index
        },
        type: 'POST',
        success: function(response) {
            let resp = JSON.parse(response);
            let new_offset = '0';
            let new_page_size = '0';
            // Get the class of the first child <div>
            var hasclass = ref.data('cat-name');
            if ((ref.hasClass('tab-' + hasclass) && index == 0) || (ref.hasClass('show-more-' + hasclass) && cat_in == 0)) {
                if (offset == 0 || offset == 5) {
                    new_offset = resp.total_count <= 14 ? resp.total_count : '14';
                    new_page_size = 6;
                } else {
                    new_offset = resp.total_count <= parseInt(offset) + 6 ? resp.total_count : parseInt(offset) + 6;
                    new_page_size = 6;
                }
            } else {
                if (offset == 0 || offset == 3) {
                    new_offset = resp.total_count <= 15 ? resp.total_count : '14';
                    new_page_size = 6;
                } else {
                    new_offset = resp.total_count <= parseInt(offset) + 6 ? resp.total_count : parseInt(offset) + 6;
                    new_page_size = 6;
                }
            }


            let cat_name = ref.attr('data-cat-name');
            jQuery('.main-count').text(new_offset);
            if (ref.attr('data-offset')) {
                ref.attr('data-offset', new_offset);
                ref.text('Load more');
            } else {
                jQuery('.show-more-' + cat_name).attr('data-offset', new_offset);
                jQuery('.show-more-' + cat_name).attr('data-page-size', new_page_size);
                jQuery('.show-more-' + cat_name).text('Load more');
            }
            if ((resp.total_count <= new_offset)) {
                if (ref.attr('data-offset')) {
                    ref.hide();
                } else {
                    setTimeout(() => {
                        jQuery('.show-more-' + cat_name).hide();
                    }, 100);
                }
            } else {
                if (ref.attr('data-offset')) {
                    ref.show();
                } else {
                    setTimeout(() => {
                        jQuery('.show-more-' + cat_name).show();
                    }, 100);

                }
            }
            if (ref.hasClass('category-btn')) {
                jQuery('.main-category-list').html(resp.html);
                $('.show-more-' + cat_name).show();
            } else {
                jQuery('.main-category-list').append(resp.html);
            }
        },
        error: function(response) {
            console.log(response);
            // Handle error
        }
    });
}

jQuery(document).ready(function() {
    var adminAjaxUrl = jQuery("#admin_ajax_url").val();
    jQuery(".show-more-btn").click(function() {
        let ref = jQuery(this);
        let cat_name = jQuery(this).attr('data-cat-name');
        let offset = jQuery(this).attr('data-offset');
        let page_size = (jQuery(this).attr('data-page-size')) ? jQuery(this).attr('data-page-size') : 2;
        // jQuery('.tab-consumer-insights,.tab-marketing-strategy,.tab-mortgage-trends').removeClass('active'); // need to fixed
        jQuery('.category-btn').removeClass('active');
        jQuery('.tab-' + cat_name).addClass('active');
        send_ajax(ref, cat_name, offset, adminAjaxUrl, page_size);
        jQuery('.cat-section').each(function(index) {
            if (!jQuery(this).hasClass(cat_name + "-wrapper")) {
                jQuery(this).addClass('hide');
                jQuery(this).hide();
            } else {
                if (jQuery(this).hasClass('hide')) {
                    jQuery(this).show();
                    jQuery(this).removeClass('hide');
                }

            }
        });
    });

    jQuery(".show-more-btn1").click(function() {
        let ref = jQuery(this);
        let cat_name = '';
        let offset = jQuery(this).attr('data-offset');
        let page_size = (jQuery(this).attr('data-page-size')) ? jQuery(this).attr('data-page-size') : 2;
        // jQuery('.tab-consumer-insights,.tab-marketing-strategy,.tab-mortgage-trends').removeClass('active'); // need to fixed
       // jQuery('.category-btn').removeClass('active');
        //jQuery('.tab-' + cat_name).addClass('active');
        send_ajax1(ref, cat_name, offset, adminAjaxUrl, page_size);
        
    });
    jQuery(".category-btn").click(function() {
        let ref = jQuery(this);
        let index = ref.index();
        let cat_name = jQuery(this).attr('data-cat-name');
        let offset = 0;
        var hasclass = ref.data('cat-name');
        let page_size = (jQuery(this).hasClass('tab-' + hasclass) && index == 0) ? 14 : 14;
        send_ajax(ref, cat_name, offset, adminAjaxUrl, page_size);
        jQuery('.category-btn').removeClass('active');
        jQuery('.tab-' + cat_name).addClass('active');
        jQuery('.main-category').remove();
        setTimeout(() => {
            jQuery('.cat-section').each(function(index) {
                if (!jQuery(this).hasClass(cat_name + "-wrapper")) {
                    jQuery(this).addClass('hide');
                    jQuery(this).find(".grid-row").empty();
                    jQuery(this).hide();
                } else {
    
                    if (jQuery(this).hasClass('hide')) {
                        jQuery(this).show();
                        jQuery(this).removeClass('hide');
                    }
                }
            });
            // subscribeFormValidation();
        }, 1000);
        
       
    });
});

document.addEventListener('DOMContentLoaded', function () {
// Function to get URL parameter by name
function getParameterByName(name, url) {
    if (!url) url = window.location.href;
    name = name.replace(/[\[\]]/g, '\\$&');
    var regex = new RegExp('[?&]' + name + '(=([^&#]*)|&|#|$)'),
        results = regex.exec(url);
    if (!results) return null;
    if (!results[2]) return '';
    return decodeURIComponent(results[2].replace(/\+/g, ' '));
}

// Get cat_id from the URL
//var cat_id = getParameterByName('cat_id');
var cat_id=jQuery("#category_id").val();
if (cat_id) {
    // Find the button with the matching data-cat-id
    var buttons = document.querySelectorAll('.blog-category-right .category-btn');
    buttons.forEach(function (button) {
        if (button.getAttribute('data-cat-id') === cat_id) {
            // Add active class to the matching button
            button.classList.add('active');
            // Trigger a click event to show the corresponding posts if needed
           // Dispatch a click event to show the corresponding posts
           setTimeout(function() {
                button.click();
            }, 100); // Delay for 100 milliseconds
        }
    });
}
});


