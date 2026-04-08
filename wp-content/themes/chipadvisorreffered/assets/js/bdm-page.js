/**
 * Linked in to open with no replace in tabs
 */
document.querySelectorAll('.linked-in').forEach(link => {
  link.addEventListener('click', function(event) {
              event.preventDefault();
              window.open(this.href, '_blank_' + Math.random().toString(36).substr(2, 9));
  });
});
/**
* Sending values to input field for search
*/
jQuery(function ($) {
  'use strict';
  $(document).ready(function () {
      $(document).on('click', 'button.book-call-btn', function (event) {
          event.preventDefault();
          jQuery('input[name=first_name]').val('');
          jQuery('input[name=last_name]').val('');
          jQuery('input[name=phone]').val('');
          jQuery('input[name=email]').val('');
          jQuery('#profession').val('');
          jQuery('#bdmForm #postal-code').val('');
          $("input[name='preferred']").prop('checked', false);
          jQuery('.success-msg-bdm-form').hide();
          jQuery('form#bdmForm').show();
          var bdmManager = $(this).closest('.bdm-managers');
          var managerName = bdmManager.find('h5 strong').text().trim();
          var managerEmail = bdmManager.find('.conatct-details .email').text().trim();

          var managerId = $(this).closest('.bdm-managers').attr('data-manager-id').trim();
          getSignedMid(managerId);
          $('#manager-name').val(managerName);
          $('span.manager-title').html(managerName);
          // $('#manager-email').val(managerEmail);
          $('#mid').val(managerId);

          var managerId = $(this).data('manager-id');
          setTimeout(function () {
              $('.modal-content #manager-info').val(managerId);
          }, 200);
      });

       $(document).on('click', '#bdm-modal .btn-close, .bdm-posts .book-call-btn', function (event) {
          ClearFormData();
       });
  });
});
function getSignedMid(mid) {
  let adminAjaxUrl = jQuery("#admin_ajax_url").val();
fetch(adminAjaxUrl, {
  method: "POST",
  headers: { "Content-Type": "application/x-www-form-urlencoded" },
  body: new URLSearchParams({
    action: "sign_mid",
    mid: mid
  })
})
  .then((res) => res.json())
  .then((data) => {
    if (data.success) {         
      document.querySelector("#mid_token").value = data.data.token;
    }
  });
}
function ClearFormData(){
  var $form = $("#bdmForm");
  // Only reset visible input, select, textarea fields (avoid hidden)
  $form.find('input:not([type="hidden"]):visible, select:visible, textarea:visible').each(function() {
      $(this).val('').trigger('change');
  });
  $form.validate().resetForm();

  $form.find('input.error, input.valid, select.error, select.valid, textarea.error, textarea.valid').removeClass('error valid is-invalid is-valid');
      $("#bdmForm #city2").hide();
      $("#bdmForm #city2").empty();
      $("#bdmForm #city1").show();
      $("#bdmForm #city1").val("");
}