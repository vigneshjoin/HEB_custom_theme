<?php

// Contact form from Home page
function contactForm($atts){
	ob_start();

	echo '<section  class="contact-form">';
		echo '<div class="container">';
			echo '<div class="container">
            <div class="row align-items-stretch">
                <div class="col-4">
                    <form class="" method="post" name="contact-form" id="contactForm"  onsubmit="return false;">
                        <input type="hidden" name="retURL" value="'.home_url().'/thank-you" />
                        <input type="hidden" name="oid" value="'.SF_ORGID.'">
                        <input type=hidden name="recordType" id="recordType" value="'.SF_RECTYPE .'" />
                        <input type=hidden name="Language__c" id="Language__c" value="'.SF_LANG.'" />
                        <input type=hidden name="lead_source" id="lead_source" value="Expert_Sales_Support" />

                        <div class="mb-3">
                            <label for="first_name" class="form-label">First Name</label>
                            <input type="text"  id="first_name" class="form-control" value="" name="first_name" placeholder="Enter your first name" />
                        </div>

                        <div class="mb-3">
                            <label for="last_name" class="form-label">Last Name</label>
                            <input type="text"  id="last_name" class="form-control" value="" name="last_name" placeholder="Enter your last name" />
                        </div>

                        <div class="mb-3">
                            <label for="phone" class="form-label">Phone number</label>
                            <input type="text"  id="phone" class="form-control" maxlength="10" name="phone" value="" placeholder="Enter your phone number"/>
                        </div>
                        
                        <div class="mb-3">
                            <label for="email" class="form-label">Email</label>
                            <input type="text" class="form-control" value="" id="email" name="email" placeholder="Enter your email address"/>
                        </div>
                        <div class="mb-3 select-box">
                            <label for="profession" class="form-label">Are you a </label>
                            <select name="industry" id="profession" class="cursor-pointer form-control form-select pointer-cursor">
                                <option class="cursor-pointer" value="">Please select an option</option>
                                <option class="cursor-pointer" value="Mortgage Brokers">Mortgage Broker</option>
                                <option class="cursor-pointer" value="Wealth Advisor">Wealth Advisor</option>
                                <option class="cursor-pointer" value="Bank Professional">Bank Professional</option>
                            </select>
                        </div>';


                        echo '  <div class="mb-3">
                                    <label for="postal-code" class="form-label">Postal Code</label>
                                    <input type="text"  id="postal-code" class="form-control" maxlength="10" name="zip" value="" placeholder="Enter your postal code"/>
                                    <label for="postal-code" id="post-code-error" generated="true" class="error" style="display:none;"></label> 
                                </div>';
                                echo '<div class="mb-3"> 
                                <label for="postal-code" class="form-label">City</label>
                                <input type="text" name="city1" id="city1" class="form-control" placeholder="Enter City/Town/Village" value="" autocomplete="off">
                                <select name="city2" id="city2" class="cursor-pointer form-control form-select pointer-cursor" style="display:none">
                                </select>
                                
                            </div>';
                       
                        echo ' <button type="submit"  tabindex="" class="mt-4 primary" id="contact-form" title="Click here to let us contact you">Let us contact you</button>

                        <div class=" mt-3"><p class="legal-text-disclosure">Please review our <a href="'.HEB_SITE_URL.'privacy/" target="_blank" style="text-decoration: underline;">privacy policy</a> for details on how we handle and use your personal information.</p></div>
                    </form>
                    <div class="success-msg-contact-form" style="display: none;">
                            <p class="subhead">Thank you for submitting. <br> Our support team will connect with you soon.
                            </p>
                        
                    </div>
                </div>
            </div>
        </div>';
		echo '</div>';
	echo '</section>';
	return ob_get_clean();
}
add_shortcode( 'contact-form', 'contactForm' );