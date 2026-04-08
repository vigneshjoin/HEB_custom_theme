jQuery(document).ready(function(){
    var typingTimer;
    var doneTypingInterval = 1000;

    jQuery("#search-document").on('keyup', function() {
        clearTimeout(typingTimer);
        typingTimer = setTimeout(get_resources, doneTypingInterval); 
    });

    jQuery(".cat-customer").change(function(){
        if (this.checked && jQuery(this).val() == 'all') {
            jQuery('.cat-customer').not(this).prop('checked', false);
            get_resources();
          }else {
            jQuery('#cat-customer').prop('checked', false);
              get_resources(); 
          }
    });

    jQuery(".cat-res").change(function(){
        if (this.checked  && jQuery(this).val() ==  'all') {
            jQuery('.cat-res').not(this).prop('checked', false); 
            get_resources();
          }else {
            jQuery('#cat-res').prop('checked', false);
              get_resources();
          }
    });

     // on enter press do nothing
    jQuery('.resource-form').submit(function(e){
        e.preventDefault();
    });
});


function get_resources(){
    jQuery('#loader').show();
    jQuery('#document-resource-main-section').empty();
    jQuery('.document-count').empty();
    var adminAjaxUrl    = jQuery("#admin_ajax_url").val();
    var search          = jQuery('#search-document').val();
    var formData = new FormData(jQuery('.resource-form')[0]);
    formData.append('action', 'resources');

    $.ajax({
        type: 'POST',
        url: adminAjaxUrl,
        data: formData,
        processData: false,
        contentType: false,
        cache:false,
        success: function(result) {
            jQuery('#loader').hide();
            if(result.data.count > 0){
                ResourceItemHtml(result.data);
                jQuery('.document-count').empty().html('Showing <strong>' + result.data.count + ' documents</strong>');

            }else{
                jQuery('.document-count').empty().html('Showing <strong> 0 document </strong> ');
                jQuery('#document-resource-main-section').empty();
            }


            var windowWidth = jQuery(window).width();
            if (windowWidth >= 991) {
                // Screen size is greater than or equal to 768px
                // Trigger your code here for larger screens
                console.log('Screen size is large');

                jQuery('html, body').animate({
                    scrollTop: jQuery('.resource-section').offset().top - 100
                }, 500, 'swing');

            } else {

                jQuery('html, body').animate({
                    scrollTop: jQuery('.heading-document').offset().top - 100
                }, 500, 'swing');
            }


           



        },
        error: function(result) {
            console.log(result);
        },
    });
}


function ResourceItemHtml(result){
    var html = '';
    jQuery(result.posts).each(function(postIndex,postItem) {

        html += '<div class="item-section">';
        // if(postIndex == 0)
            // html+='<div id="loader" style="display: none;"><div class="loader"></div></div>';

            html += '<div class="content">';
                html += '<h5>' + postItem.post_title + '</h5>';
                html += '<div class="sub-section">';
                html += postItem.catHtml;
        html += '</div></div>';


        // Button section
        html += '<div class="document-download-btn">';

        if(postItem.document){
            html += '<a class="secondary faq-sheet-download-btn" target="_blank" title="Click here to Download" href="' + postItem.document + '">View</a>';
        }else{
            html += '<a class="secondary faq-sheet-download-btn" target="_blank" title="Click here to Download" href="#">View</a>';
        }
        
            html += '</div></div>';
    });
    jQuery('#document-resource-main-section').empty().append( html);
}