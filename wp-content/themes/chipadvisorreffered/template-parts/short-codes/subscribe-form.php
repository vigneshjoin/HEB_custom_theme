<?php

// subscribeForm from home page 
function subscribeForm(){
	ob_start();
//if(SERVER == 'stage'){
	echo '<section  class="subscribe-form">';
    
        echo '<div class="">
                <div class="row align-items-stretch" style="height: 100%;">
                    <div class="col-4 ">
                        <form class="" method="post" name="subscribe_form" id="subscribe-form" onsubmit="return false;">
                            <div class="mb-3" tabindex="">
                                <label id="stay-inform" class="form-label-heading">Stay informed!
                                    <input type="hidden" style="display:none;" name="stay-inform">
                                     <input type="hidden" name="oid" value="'.SF_ORGID.'">
                                    <input type=hidden name="recordType" id="recordType" value="'. SF_RECTYPE.'" />
                                    <input type=hidden name="lead_source" id="lead_source" value="ChipAdvisor_Blog" />
                                    <input type=hidden name="Language__c" id="Language__c" value="'.SF_LANG.'" />
                                    <input type="hidden" target="_blank" name="retURL" value="'.home_url().'/thank-you">
                                </label>
                                <p class="form-intro">Sign up today to receive timely news, valuable insights, and business-building resources delivered straight to your inbox.</p>
                            </div>

                            <div class="mb-3">
                                <label for="first_name" class="form-label">First Name</label>
                                <input type="text"  id="first_name" class="form-control" value="" name="first_name" placeholder="Enter your first name" />
                            </div>

                            <div class="mb-3">
                                <label for="last_name" class="form-label">Last Name</label>
                                <input type="text"  id="last_name" class="form-control" value="" name="last_name" placeholder="Enter your last name" />
                            </div>

                            <div class="mb-3">
                                <label for="Phone number" class="form-label">Phone number</label>
                                <input type="text"  id="phone_number" class="form-control" value="" name="phone_number" placeholder="Enter your phone number" />
                            </div>
                            
                            <div class="mb-3" tabindex="">
                                <label for="s-email" class="form-label">Email</label>
                                <input type="text" class="form-control" value="" name="email" id="s-email" placeholder="Enter your email address" />
                            </div>

                            <div class="mb-3 select-box pointer-cursor">
                                <label for="position" class="form-label">I am a</label>
                                <select name="industry" id="industry" class="cursor-pointer form-control form-select ">
                                    <option class="cursor-pointer" value="">Please select an option</option>
                                    <option class="cursor-pointer" value="Mortgage Broker">Mortgage Broker</option>
                                    <option class="cursor-pointer" value="Wealth Advisor">Wealth Advisor</option>
                                    <option class="cursor-pointer" value="Bank Professional">Bank Professional</option>
                                </select>
                            </div>

                            <div class="mb-3">
                                <label for="postal-code" class="form-label">Postal Code</label>
                                <input type="text"  id="postal-code" class="form-control" maxlength="10" name="zip" value="" placeholder="Enter your postal code"/> 
                            </div>
                                
                            <div class="mb-3"> 
                                <label for="city" class="form-label">City</label>
                                <input type="text" name="city1" id="city1" class="form-control" placeholder="Enter City/Town/Village" value="" autocomplete="off">
                                <select name="city2" id="city2" class="cursor-pointer form-control form-select pointer-cursor" style="display:none">
                                </select>
                            </div>
                            

                            <div  class="mt-3">
                                <button type="submit" class="btn primary" id="subscribe-form-btn" title="Click here to subscribe">Subscribe</button>
                            </div>
                            <div  class="mt-3">
                                <p for="" class="form-label-content">Please review our <a href="'.HEB_SITE_URL.'privacy/" target="_blank" style="text-decoration: underline;">privacy policy</a> for details on how we handle and use your personal information.</p>
                            </div>
                        
                        </form>
                        <div class="success-msg-subscribe-form" style="display: none;">
                            <div class="">
                                <h2 class="head_h2">Stay informed! <br>Thank you for subscribing.</h2>
                            </div>
                        </div>
                    </div>
                </div>
            </div>';
		
	echo '</section>';
/*}else{
    echo '<section  class="subscribe-form">';
    
    echo '<div class="">
            <div class="row align-items-stretch">
                <div class="col-4 ">
                    <form class="" method="post" action="" name="subscribe-form" id="subscribe-form" onsubmit="return false;">
                        <div class="mb-3" tabindex="">
                            <label id="stay-inform" class="form-label-heading">Stay informed!
                                <input type="hidden" style="display:none;" name="stay-inform">
                                
                            </label>
                            <p>Sign up today to receive timely news, valuable insights, and business-building resources delivered straight to your inbox.</p>
                        </div>
                
                        <div class="mb-3" tabindex="">
                            <label for="s-email" class="form-label">Email</label>
                            <input type="text" class="form-control" value="" name="email" id="s-email" placeholder="Enter your email address" />
                        </div>

                        <div class="mb-3 select-box pointer-cursor">
                            <label for="position" class="form-label">I am a</label>
                            <select name="industry" id="industry" class="cursor-pointer form-control form-select ">
                                <option class="cursor-pointer" value="">Please select an option</option>
                                <option class="cursor-pointer" value="Mortgage Broker">Mortgage Broker</option>
                                <option class="cursor-pointer" value="Wealth Advisor">Wealth Advisor</option>
                                <option class="cursor-pointer" value="Bank Professional">Bank Professional</option>
                            </select>
                        </div>
                
                        <div  class="mb-3">
                            <p for="" class="form-label-content">Your information is protected and we will only use it to send marketing communications and special offers. It will not be shared with third parties.</p>
                        </div>
                        <button type="submit" class="btn primary" id="subscribe-form-btn" title="Click here to subscribe">Subscribe</button>
                    </form>
                    <div class="success-msg-subscribe-form" style="display: none;">
                        <div class="">
                            <h2 class="head_h2">Stay informed! <br>Thank you for subscribing.</h2>
                        </div>
                    </div>
                </div>
            </div>
        </div>';
    
echo '</section>';
}*/
	return ob_get_clean();
}
add_shortcode( 'subscribe-form', 'subscribeForm' );