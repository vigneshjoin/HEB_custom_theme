<?php
/**
 * BDM page popup form
 */
function bdmForm()
{
    ob_start();
    
    echo '<form class="" method="post" name="bdm-form" id="bdmForm" onsubmit="return false;">
                <div class="bdm-form-top">
                <h5 class="modal-title" id="bdm-modalLabel">Chat With <span class="manager-title"></span></h5>
                <div class="form-desc"><p>Thank you for your interest in our services. We will reach out to you shortly to discuss your needs and offer you the best solutions.  </p></div></div>
                <input type="hidden" name="retURL" value="'.home_url().'/thank-you" />
                <input type="hidden" name="oid" value="'.SF_ORGID.'">
                <input type=hidden name="recordType" id="recordType" value="'.SF_RECTYPE .'" />
                <input type=hidden name="Language__c" id="Language__c" value="'.SF_LANG.'" />
                <input type=hidden name="lead_source" id="lead_source">
                <input type="hidden" name="mid" id="mid" value="">
                <input type="hidden" id="mid_token" name="mid_token">
        <div class="mb-3">
            <label for="first_name" class="form-label">First Name</label>
            <input type="text" id="first_name" class="form-control valid" value="" name="first_name" placeholder="Enter your first name" aria-invalid="false">
        </div>

        <div class="mb-3">
            <label for="last_name" class="form-label">Last Name</label>
            <input type="text" id="last_name" class="form-control valid" value="" name="last_name" placeholder="Enter your last name" aria-invalid="false">
        </div>

        <div class="mb-3">
            <label for="phone" class="form-label">Phone number</label>
            <input type="text" id="phone" class="form-control" maxlength="10" name="phone" value="" placeholder="Enter your phone number">
        </div>

        <div class="mb-3">
            <label for="email" class="form-label">Email</label>
            <input type="text" class="form-control" value="" id="email" name="email" placeholder="Enter your email address">
        </div>
        <div class="mb-3 select-box">
            <label for="profession" class="form-label">Profession</label>
            <select name="industry" id="profession" class="form-control form-select pointer-cursor">
                <option value="">Please select an option</option>
                <option value="Mortgage Broker">Mortgage Broker</option>
                <option value="Wealth Advisor">Wealth Advisor</option>
                <option value="Bank Professional">Bank Professional</option>
            </select>
        </div>
        <div class="mb-3"> 
            <label for="postal-code" class="form-label">Postal Code</label>
            <input type="text" id="postal-code" class="form-control" maxlength="10" name="zip" value="" placeholder="Enter your postal code">
            <label for="postal-code" id="post-code-error" class="error" style="display:none;"></label>
        </div>
         <div class="mb-3"> 
            <label for="city1" class="form-label">City/Town/Village</label>
             <input type="text" name="city1" id="city1" class="form-control" placeholder="City/Town/Village" value="" autocomplete="off">
            <select name="city2" id="city2" class="form-control form-select pointer-cursor" style="display:none">
            </select>
        </div>
        <br>
        <button type="submit" tabindex="" class="primary" id="bdm-form" title="Click here to chat">Chat</button>

        <div class=" mt-3"><p class="legal-text-disclosure"><small>Please review our <a href="'.HEB_SITE_URL.'privacy/" target="_blank" style="text-decoration: underline;">privacy policy</a> for details on how we handle and use your personal information.</small></p>
        </div>
                
        </form>
    <div class="success-msg-bdm-form" style="display: none;">
        <p>Thank you for submitting. Our support team will connect with you soon. </p>
    </div>';
    return ob_get_clean();
}
add_shortcode('bdm-form', 'bdmForm');