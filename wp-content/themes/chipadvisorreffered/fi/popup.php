<!-- Popup section -->
    <!-- table poup  View Detailed table -->
    <div class="modal fade" id="modelViewTable" tabindex="-1" role="dialog" aria-labelledby="ModalCenterTitle" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered mt-5" role="document">
            <div class="modal-content">
                <div class="modal-header popup-header">
                    <h5 class="modal-title " id="ModalLongTitle">Home Equity Details</h5>
                    <a href="javascript:void(0);" class="close popup-close-button-2" data-bs-dismiss="modal" aria-label="Close"><span class="sr-only" >Close</span></a>
                    
                </div>
                <div class="modal-body">
                    <div class="popup-content popup">
                        <div class="table-section">
                            <div class="pop-logo">
                                <img class="prod-img" id="selected-prod-img" alt="CHIP Max" src="<?php echo home_url();?>/assets/images/chip-max.png" width="250px">
                            </div>
                            <table class="pop-tb">
                                <tbody>
                                    <tr class="title-row">
                                        <th>Year</th>
                                        <th>Reverse Mortgage</th>
                                        <th>Interest Rate <sup class="special-rate-sup" style="display: none;">2</sup></th>
                                        <th>Accrued Annual Interest</th>
                                        <th>Estimated End of Year Mortgage Balance</th>
                                        <th>Estimated Future Home Value</th>
                                        <th>Estimated Remaining Home Equity</th>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                            <div class="footnote"><sup>1</sup> Planned advances are subject to the current variable interest rate, the initial advance amount is subject to the interest rate selected. </div>
                            <div class="footnote"><br></div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- contact form Modal -->
    <div class="modal fade" id="contactfrm" tabindex="-1" role="dialog" aria-labelledby="contactfrmTitle" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered" role="document">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="">Chat with Sales</h5>
                <button type="button" class="close sales-close" id="sales-close" data-bs-dismiss="modal" aria-label="Close">
                <span aria-hidden="true">&times;</span>
                </button>
            </div>
            <div id="msg-des" class="description container" style="display:none;">
                <small> Thank you for your interest in our services. We will reach out to you shortly to discuss your needs and offer you the best solutions.</small>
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
    <div class="modal-dialog modal-dialog-centered" role="document" style="width: 25%;">
        <div class="modal-content subscribe-form">
            <div class="modal-body ">
                <button type="button"  class="close sales-close" data-bs-dismiss="modal"  aria-label="Close">
                <span aria-hidden="true">×</span>
                </button>
                <?php echo do_shortcode('[subscribe-form]'); ?>
            </div>
        </div>
    </div>
    </div>
    <!-- subscribe form Modal -->

<!-- Popup section -->