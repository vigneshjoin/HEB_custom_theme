<?php

/**
 * Block Name: Thank You Popup
 * 
 */
?>
<div class="success-msg-refer testt">
    <div class="success-msg-subscribe-refer">
        <div class="success-msg-subscribe-form" style="display: none;">
            <button type="button" class="close" data-dismiss="modal" onclick="refreshPage()" aria-label="Close">
                <span aria-hidden="true">×</span>
            </button>
            <div class="">
                <h2 class="head_h2">Your request has been submitted.</h2>
            </div>
        </div>
    </div>
</div>

<style>
    /* Thanks popup */
.success-msg-subscribe-form {
    background-color: var(--dark-green);
    padding: 100px 30px;
    position: relative;
}
.success-msg-subscribe-form span {
    font-size: 30px;
    line-height: 20px;
    font-weight: 400;
    position: relative;
    z-index: 999;
    color: #fff;
}
.success-msg-subscribe-form button.close {
    position: absolute;
    right: 20px;
    top: 20px;
    border: none;
    background: transparent;
}
.success-msg-subscribe-refer {
    width: 100%;
    margin: auto;
}
.refer_success_msg {
    position: fixed;
    left: 0;
    right: 0;
    top: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.7);
    z-index: 999;
    display: flex;
    align-items: center;
    justify-content: center;
}
</style>