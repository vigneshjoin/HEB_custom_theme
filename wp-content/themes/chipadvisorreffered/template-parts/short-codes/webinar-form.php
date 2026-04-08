<?php
/********** Webinar Form ************/
// function webinarForm(){
//     ob_start();

//     echo '<section  class="contact-form webinarform">';
//         echo '<div class="container">';
//             echo '<div class="container">
//             <div class="row align-items-stretch">
//                 <div class="col-4">
//                 <h4><strong>Stay in the loop</strong></h4>
//                 <p>Sign up today to keep updated on live webinar links and new information for future webinars</p>
//                     <form class="" action="" method="post" name="webinar-form" id="webinarForm">
// 					<div class="custom-input-set">
//                         <div class="mb-3">
//                             <label for="firstname" class="form-label">First Name*</label>
//                             <input type="text" class="form-control" value="" name="firstname" placeholder="First name" />
//                         </div>
//                         <div class="mb-3">
//                             <label for="lastname" class="form-label">Last Name</label>
//                             <input type="text" class="form-control" value="" name="lastname" placeholder="Last name" />
//                         </div>
// 						</div>
// 						<div class="custom-input-set">
//                         <div class="mb-3">
//                             <label for="" class="form-label">Email*</label>
//                             <input type="text" class="form-control" value="" name="email" placeholder="Email address" />
//                         </div>
//                         <div class="mb-3">
//                             <label for="postal_code" class="form-label">Postal Code*</label><br>
//                             <input type="text" maxlength="7" id="postalcode"  class="form-control"  name="postal_code" placeholder="Postal code"  oninput="this.value = this.value.toUpperCase(); addSpace(this);">
//                         </div>
// 						</div>
//                         <p>Your information is protected, and we will only use it to send marketing communications and special offers. It will not be shared with third parties.</p>
//                         <div class="submit-btn"><button type="submit" class="primary" id="webinar-form" title="Sign up">Sign up</button></div>
//                         <p><strong>*All fields required.</strong></p>
//                     </form>
//                     <div class="success-msg-webinar-form" style="display: none;">
//                     <p>Thanks for subscribe</p>
//                 </div>
//                 </div>
//             </div>
//         </div>';
//         echo '</div>';
//     echo '</section>';
//     return ob_get_clean();
// }
// add_shortcode( 'webinar-form', 'webinarForm' );