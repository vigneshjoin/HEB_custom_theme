<!-- contact form Modal -->
<div class="modal fade" id="contactfrm" tabindex="-1" role="dialog" aria-labelledby="contactfrmTitle" aria-hidden="true">
   <div class="modal-dialog modal-dialog-centered" role="document">
      <div class="modal-content">
         <div class="modal-header">
            <h5 class="modal-title" id="">Chat with Sales</h5>
            <button type="button" class="close sales-close" id="sales-close" data-bs-dismiss="modal" aria-bs-label="Close">
            <span aria-hidden="true">&times;</span>
            </button>
         </div>
         <div id="msg-des" class="description container" style="display:none;">
            <small> Thank you for submitting. <br> Our support team will connect with you soon.</small>
         </div>
         <div class="modal-body">
            <?php echo do_shortcode('[contact-form]'); ?>
         </div>
      </div>
   </div>
</div>
<!-- contact form Modal -->

<!-- subscribe form Modal -->
<div class="modal fade" id="subscribe" tabindex="-1" role="dialog" aria-labelledby="subscribeTitle" aria-hidden="true">
   <div class="modal-dialog modal-dialog-centered mt-5" id="fi-sidebar-stay-infrm" role="document" style="width: 80%;">
      <div class="modal-content subscribe-form">
         <div class="modal-body ">
            <button type="button"  class="close sales-close" data-bs-dismiss="modal"  aria-bs-label="Close">
            <span aria-hidden="true">×</span>
            </button>
            <?php echo do_shortcode('[subscribe-form]'); ?>
         </div>
      </div>
   </div>
</div>
<!-- subscribe form Modal -->

<!-- Button trigger modal -->
<button type="button" id="down-pdf-popup" style="display:none;" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#PDFDownloadPopup">
</button>

<!-- Modal -->
<div class="modal fade" id="PDFDownloadPopup" tabindex="-1" role="dialog" aria-labelledby="PDFDownloadPopupTitle" aria-hidden="true">
  <div class="modal-dialog modal-dialog-centered" role="document">
    <div class="modal-content">
      <div class="modal-header">
            <h5> Are you sure you want to open PDF new tab?</h5>
      </div>
           
      <div class="modal-footer">
         <a type="button" id="downloadButton" href="" target="_blank" class="wp-block-button__link wp-element-button" >Yes</a>
         <a type="button" class="wp-block-button__link wp-element-button" id="downloadButtonClose" data-bs-dismiss="modal">No</a>
      </div>
    </div>
  </div>
</div>