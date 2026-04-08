<?php
$custom_template = get_post_meta(get_the_ID(), 'resource_template', true);

if (!empty($custom_template)) {
    $template_path = locate_template($custom_template);

    if ($template_path) {
        include $template_path;
        die();
    }
} 

   get_header(); // Include the header template
   global $resitekey;
   $noImgFound = home_url('/wp-content/uploads/2023/10/no-img-found-1.png');
   
   $terms = get_the_category(get_the_ID());
   if(isset($terms[0])){
       $term_id = $terms[0]->term_id;
       $relatedPosts = array(
           'cat' => $term_id, 
           'posts_per_page' => 3 ,
           'post_status'     => 'publish',
           'post__not_in' => array(get_the_ID()),
         );

         $wp_query = new WP_Query($relatedPosts);
         $relatedPostsLists = $wp_query->posts;
   }
   
   $feat_image = wp_get_attachment_url( get_post_thumbnail_id(get_the_ID()));
   
   if($feat_image == '')
       $feat_image =  home_url('/wp-content/uploads/2023/10/no-img-found-1.png');
       $post = get_post(get_the_ID() );
       $author_id = $post->post_author;
       $user = get_userdata($author_id);
       $comment_count = get_comments_number(get_the_ID() );
       $likes_count = get_post_meta(get_the_ID() , 'likes', true);
       if($likes_count == '')
       $likes_count = 0;
   
       $category_detail = get_the_category(get_the_ID() );
   
       $catDetails = [];
       if(count($category_detail) > 0){
           $catDetails = $category_detail[0];
       }
       
       $category_permalink = home_url('category?cat=').$catDetails->term_id;
    
   ?>
<link rel="stylesheet" href="<?php echo get_home_url(); ?>/wp-content/themes/rebuildadvisor/assets/css/blog-single-custom.css" crossorigin="anonymous">
<div class="container details-section">
   <div class="row p-0-15">
      <div class="col-md-7 col-lg-8 col-sm-7 mob-order2" style="padding: 0;">
         <h2 style="border-left: 6px solid #80c796;" style="display:none;" class="seach-details"></h2>
      </div>
      <div class="col-md-5 col-lg-4 mob-order1">
        <form action="" class="searc-frm mobile-on" >
            <div class="flex-set">
               <div class="search-lab">
                  <label class="search-label">Search</label>
               </div>
               <div class="postion-ab">
                  <?php
                     $search = '';
                     if(isset($_GET['search_txt']) && $_GET['search_txt'] != ''){
                         $search = $_GET['search_txt'];
                     }
                     ?>
                  <input type="text" id="search-txt-mob" value="<?php echo $search; ?>">
                  <button type="button" id="search" class="searches" style=""><i class="fa fa-search" aria-hidden="true"></i></button>
               </div>
            </div>
            
         </form>
      </div>
   </div>
    <div class="row p-bottom-50">
      <div class="col-md-7 col-lg-8 col-sm-7 p-set-50">
         <!-- Main content area -->
         <article id="" <?php post_class(); ?>>
            <div class="media banner-set-md">
               <img src="<?php echo $feat_image; ?>" alt="">
            </div>
            <header class="entry-header">
               <?php
                  echo '<div class="midea-icon-text">
                            <div class="intro">   
                            <span class="date-label">'.date("F d , Y",strtotime($post->post_date)).'&nbsp; / &nbsp;</span> 
                            <a href="'.$category_permalink.'" class="date-label">'.$catDetails->name.'</a>
                            </div>
                            ';
                  
                    echo    '<div class="social-pad-set mob-dn">
                                <ul class="shares">                 
                                    <li class="facebook"><a href="http://www.facebook.com/sharer.php?u='.get_permalink(get_the_ID() ).'" target="_blank"><i class="fa-brands fa-facebook-f"></i></a></li>
                                    <li class="twitter"><a href="https://twitter.com/intent/tweet?text='.ucfirst(get_the_title()).'?:'.get_permalink(get_the_ID() ).'" target="_blank">
                                    
                                    <svg xmlns="http://www.w3.org/2000/svg" height="1em" viewBox="0 0 512 512" style="position: relative;top: 5px;padding: 0 10px;opacity: 0.6;"><path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z"></path></svg>
                                    
                                    </a></li>
                                    <li class="linkedin"><a href="http://linkedin.com/shareArticle?mini=true&amp;url='.get_permalink(get_the_ID() ).'&amp;title='.ucfirst(get_the_ID() ).'" target="_blank"><i class="fa-brands fa-linkedin"></i></a></li>
                                    <li class="email"><a href="mailto:?subject=Are you the right advisor for your client?&amp;body='.get_permalink(get_the_ID() ).'"><i class="fa-regular fa-envelope"></i></a></li> 										
                                </ul>
                            </div>
                        </div>';
                      ?>
               <h1 class="entry-title"><a href="<?= get_permalink(get_the_ID());?>"><?php the_title(); ?></a></h1>
            </header>
            <div class="entry-content text">
               <?php the_content(); ?>
            </div>
            <!-- </div> -->
         </article>



         <?php
            // $next_post = //get_adjacent_post( $in_same_term = false, $excluded_terms = '', $previous = true, $taxonomy = 'category' );
            // get_adjacent_post(false, '', false, '');//
            // $prev_post =  get_adjacent_post(false, '', false);//
            $next_post =  get_next_post();
            $prev_post =  get_previous_post();
            // get_previous_post(false, '', 'category');// get_previous_post();

            $previous_feat_image = wp_get_attachment_url( get_post_thumbnail_id($prev_post->ID) ); 
            
            if($previous_feat_image == '')
                $previous_feat_image = home_url('/wp-content/uploads/2023/10/no-img-found-1.png');
            
                $previous = '<a href="'. get_permalink( $prev_post->ID ).'"><span>'.$prev_post->post_title .'</span><img  src="'.$previous_feat_image.'" alt=""></a>';
            
            
            $next_feat_image = wp_get_attachment_url( get_post_thumbnail_id($next_post->ID) ); 
            
            if($next_feat_image == '')
                $next_feat_image = home_url('/wp-content/uploads/2023/10/no-img-found-1.png');
            
            $next = '<a href="'. get_permalink( $next_post->ID ).'"><img src="'.$next_feat_image.'" alt=""><span>'.$next_post->post_title .'</span></a>';

            if($prev_post->ID != ""){?>
                <div class="blog_controls previous">
                    <i class="fa-solid fa-chevron-left"></i>
                    <?php 
                    echo $previous ;
                    ?>
                </div>
            
            <?php }  
            if($next_post->ID != ''){  ?>

                <div class="blog_controls next">
                    <?php 
                    echo $next;
                    ?>
                    <i class="fa-solid fa-chevron-right"></i>
                </div>
                
           <?php }  ?>
         
         
         <div>
            <ul class="info">
               <li><i class="fa fa-user" aria-hidden="true"></i>Posted by <?php echo ucfirst( $user->user_login) ;?></li>
               <li><i class="fa fa-calendar" aria-hidden="true"></i>On <?php echo date("F d , Y", strtotime($post->post_date));?></li>
               <li><i class="fa fa-comment" aria-hidden="true"></i><?php echo $comment_count; ?> Comments</li>
               <li>
                  <div class="post-like"><a href="#" class="jm-post-like" title="Like"><i class="fa fa-heart" aria-hidden="true"></i><?php echo $likes_count; ?> likes</a><span class="jm-load"></span><span class="likedtxt" style="display:none"> (You have already liked it.)</span></div>
               </li>
            </ul>
         </div>
      </div>
      <div class="col-md-5 col-lg-4 col-sm-5">
        <form action="" class="searc-frm tad-on">
            <div class="flex-set">
               <div class="search-lab">
                  <label class="search-label">Search</label>
               </div>
               <div class="postion-ab">
                  <?php
                     $search = '';
                     if(isset($_GET['search_txt']) && $_GET['search_txt'] != ''){
                         $search = $_GET['search_txt'];
                     }
                     ?>
                  <input type="text" id="search-txt" value="<?php echo $search; ?>">
                  <button type="button" id="search" class="searches" style=""><i class="fa fa-search" aria-hidden="true"></i></button>
               </div>
            </div>
         </form>
         <div class="card sidebar-latest-item">
            <div class="side-section">
               <div class="card-body">
                  <div id="latest-items" class="widget widget_most_popular">
                     <h5 class="widget-title-set">Our Recommended Reads</h5>
                     <?php
                        echo '
                        <hr>';
                        
                        
                        $latestPosts = latestPosts();
                        foreach($latestPosts as $index => $item){
                        
                            $feat_image = wp_get_attachment_url( get_post_thumbnail_id($item['ID']) ); 
                            $contentLen = strpos($item['post_content'], ' ', 100);
                            $content = substr($item['post_content'],0,$contentLen );
                            $content = strip_tags($item->post_content);
                            $category_detail = get_the_category($item['ID']);
                            $catDetails = [];
                            if(count($category_detail) > 0){
                                $catDetails = $category_detail[0];
                            }
                        
                            $feat_image = wp_get_attachment_url( get_post_thumbnail_id($item['ID']) ); 
                        
                            if($feat_image == ''){
                                $feat_image = $noImgFound;
                            }
                        
                            echo '<div class="side-section">
                                            <div class="small-img">
                                                <img src="'. $feat_image.'" alt="">
                                            </div>
                                            
                                            <div class="big-contenct">
                                                <p class="mb-0 con-text"><a href="'.get_permalink($item['ID']).'">'.$item['post_title'].'</a></p>
                                                <p class="mb-0 cat-name"><a href="'.home_url().'/category?cat='.$catDetails->term_id.'">'. ucfirst($catDetails->name).'</a></p>
                                            </div>
                                        </div>
                                        <hr>';
                        }
                        ?>  
                  </div>
               </div>
            </div>
            </div>
            <div class="gainedge-mob">
                <div class="newsletter-head-mob"><span>Stay Informed!</span>
                &nbsp;&nbsp;<i class="fa-sharp fa-solid fa-circle-plus" style="color: #fddd03;font-size: 20px;"></i>
                </div>
            </div>
            
            <div class="card gainedge">
               <div class="card-body">
                  <form action="" type="post" id="newslatter" class="" name="content_hub">
                     <div class="newsletter-head">Stay Informed!</div>
                     <div class="newsSubHead-mob"><span>Stay Informed!</span>&nbsp;&nbsp;<i class="fa-solid fa-circle-minus" style="color: #fddd03;font-size: 20px;"></i></div>
                     <div class="newsSubHead">Get the latest news & valuable content sent right to your inbox.</div>
                     <input type="text" id="name" name="name" value="" class="sub-input" placeholder="Name"><br>
                     <input type="email" id="email" name="email" value=""  class="sub-input"  placeholder="Email"><br>
                     <input type="checkbox" name="checkbox" value="check" id="agree" checked="" hidden="">
                     <div class="textsecure">Your information is protected, and we will only use it to send marketing communications and special offers. It will not be shared with third parties.</div>
                     <div class="g-recaptcha" data-sitekey="<?php echo $resitekey; ?>"
                        style="transform:scale(1);-webkit-transform:scale(1);transform-origin:0 0;-webkit-transform-origin:0 0;display: inline-block;"
                        data-callback="onSuccess"
                        data-action="action">
                     </div>
                     <div>
                        <span id="captcha-error" class="error"></span>
                     </div>
                     <button type="submit" class="subscribe-btn">SUBSCRIBE</button>
                  </form>
                  <div class="popthank" id="thankyou-msg" style="display:none">
                     <div class="popHead">
                        <h2 class="head_h2 newsletter-head">Stay Informed!</h2>
                        <div class="head_h2 newsSubHead-mob-tq"><span>Stay Informed!</span>&nbsp;&nbsp;<i class="fa-solid fa-circle-minus" style="color: #fddd03;font-size: 20px;"></i></div>
                        <h2 class="head_h2">THANK YOU<br> FOR SIGNING UP.</h2>
                        <p class="subhead">KEEP AN EYE ON YOUR EMAIL FOR THE LATEST CONTENT.
                        </p>
                     </div>
                  </div>
               </div>
            </div>
         
      </div>
    </div>
    <div class="row mob-dn mar-set m-bottom-50">
        <?php
                if(count($relatedPostsLists) > 0){

                    echo '<div class="col-md-12 relatedposts">
                            <h3>Related Articles</h3>
                        </div>';
                }
        ?>
         
         <div class="col-md-12 mar-set">
            <div class="row">
                <?php
               foreach($relatedPostsLists as $item){
               
                   $feat_image = wp_get_attachment_url( get_post_thumbnail_id($item->ID));
                //    $contentLen = strpos($item->post_content, ' ', 300);
                //    $content = substr($item->post_content,0,$contentLen );
                $content = $item->post_content;//wp_trim_words($item->post_content, 20, '...');
               
                   if($feat_image == '')
                       $feat_image =  home_url('/wp-content/uploads/2023/10/no-img-found-1.png');

                       $category_detail = get_the_category($item->ID);
                        $catDetails = [];
                        if(count($category_detail) > 0){
                            $catDetails = $category_detail[0];
                        }
               
                   echo '
                   <div class="col-md-4 col-sm-12 section-col items ">
                           <div class="card">
                               <div class="card-image">
                                   <div class="sticky'.$index.'"></div>
                                   <a href="'.get_permalink($item->ID).'"><img class="card-img-top" src="'.$feat_image.'" alt="'.$item->post_title.'">
                                   <div class="overlay"></div></a>
                               </div>
                               <div class="in-body-great">
                                   <div class="intro-body">
                                       <div class="intro">   
                                           <span>'.date("F d , Y", strtotime($item->post_date)).' &nbsp; /  &nbsp;</span> 
                                           <a href="'. $category_permalink.'">'.ucfirst($catDetails->name).'</a>
                                       </div>
                                       <div class="card-body custom-card">
                                           <h1 class="card-title"><a href="'.get_permalink($item->ID).'">'.$item->post_title.'</a></h1>
                                           <div class="text"> '. strip_tags($content).'</div>
                                       </div>
                                   </div>
                                   <a href="'.get_permalink($item->ID).'" class="link-grid">
                                       <div class="greater_section"></div>
                                   </a>
                               </div>
                           </div>
                       </div>';
               }
               ?>
            </div>
         </div>
      </div>
</div>
<style>
     h3{
        font-size: 18px;
        color: #444;
        
    }
    h3 strong{
        font-size: 18px;
        color: #444 ;
    }

.sticky1 {
    width: 90px;
    height: 81px;
    content: "";
    background: url('<?php echo home_url("/wp-content/uploads/2023/10/most_popular.png"); ?>') no-repeat;
    background-size: auto;
    position: absolute;
    top: 0;
    right: 0;
    background-size: 100% 100%;
}
</style>
<script src="https://www.google.com/recaptcha/api.js"></script>
<script src="https://cdn.jsdelivr.net/npm/jquery-validation@1.19.5/dist/jquery.validate.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jquery-validate/1.19.5/additional-methods.min.js" ></script>
<script>
    function onSuccess() { 
        var response = grecaptcha.getResponse();
           if (response.length === 0) {
               
               jQuery("#captcha-error").show().html("Error verifying reCAPTCHA. Please click on the checkbox above and try again.");
           } else{
               jQuery("#captcha-error").hide()
           }
        }
   jQuery(".searc-frm").submit(function(e){
       var search =  jQuery("#search-txt").val();
       if(search == '')
       search =  jQuery("#search-txt-mob").val();
       window.location.replace("<?php echo home_url().'/search?search_txt='; ?>"+search);
       return false;
   });

  

   jQuery(document).ready(function() {
   
    jQuery.validator.addMethod('alphabet_pattern', function (value) {
    // var patternName = /^[a-zA-Z,\s\/-]+$/;
    var patternName = /^[a-zA-Z\s]+$/;
    return patternName.test(value);
    }, 'Please enter a valid First Name');
    
    jQuery('.newsletter-head-mob').on('click',function (e) {
        jQuery('.gainedge-mob').hide();
        jQuery('.gainedge').show();
      });

      jQuery('.newsSubHead-mob').on('click',function (e) {
        jQuery('.gainedge-mob').show();
        jQuery('.gainedge').hide();
      });

      jQuery('.newsSubHead-mob-tq').on('click',function (e) {
        jQuery('#newslatter').show();
        jQuery('#thankyou-msg').hide();
        jQuery('.gainedge').hide();
        jQuery('.gainedge-mob').show();
        jQuery('#name').val('');
        jQuery('#email').val('');
        grecaptcha.reset();
      });

       jQuery("#search").click(function(){
           var search =  jQuery("#search-txt").val();
           if(search == '')
                search =  jQuery("#search-txt-mob").val();
           window.location.replace("<?php echo home_url().'/search?search_txt='; ?>"+search);
       });
      

      

      jQuery("#newslatter").validate({
          rules: {
              name: {
                  required: true,
                  alphabet_pattern:true
              },
              email: {
                  required: true,
                  email: true
              },
          },
          messages: {
            name: {
                required:"Please enter a Name",
                alphabet_pattern:"Please enter a valid Name"
              },
              email: "Please enter a valid Email",
          },
          submitHandler: function (form) {
              response = grecaptcha.getResponse();
                  if (response.length === 0) {
                      jQuery(".g-recaptcha > div:first-child").addClass("error");
                          jQuery("#captcha-error").show().html("Error verifying reCAPTCHA. Please click on the checkbox above and try again.");
                      return false;
                      } else {
   
                          var form = jQuery('#newslatter')[0];
                          var data = new FormData(form);
                          data.append('action','blog_page_form');
                          jQuery(".subscribe-btn").prop('disabled', true);
                          jQuery.ajax({
                              type: 'POST',
                              url: '<?php echo admin_url( 'admin-ajax.php' ); ?>',
                              data: data,
                              processData: false,
                              contentType: false,
                              cache:false,
                              success: function(result) {
                                  console.info('result',result);
                                  jQuery(".subscribe-btn").prop('disabled', false);
                                  jQuery('#thankyou-msg').show();
                                  jQuery("#newslatter").hide();
                              },
                              error: function(result) {
                                  console.log(result);
                                  jQuery(".subscribe-btn").prop('disabled', false);
                                  jQuery('#thankyou-msg').show();
                                  jQuery("#newslatter").hide();
                              },
                          });
                      }
          }
      });
   
      jQuery('.subscribe-btn').on('click',function (e) {
          var response = grecaptcha.getResponse();
          if (response.length === 0) {
              
              jQuery("#captcha-error").show().html("Error verifying reCAPTCHA. Please click on the checkbox above and try again.");
          } else{
              jQuery("#captcha-error").hide()
          }
      });
   });
   
</script>

<button id="scrollToTopButton" style="display:none;"><i class="fa-sharp fa-solid fa-up-long"></i></button>

<script>
    document.addEventListener("DOMContentLoaded", function() {
        var scrollToTopButton = document.getElementById("scrollToTopButton");

        // Show or hide the button based on the user's scroll position
        window.addEventListener("scroll", function() {
            if (document.documentElement.scrollTop > 100) {
                scrollToTopButton.style.display = "block";
            } else {
                scrollToTopButton.style.display = "none";
            }
        });

        // Scroll to the top when the button is clicked
        scrollToTopButton.addEventListener("click", function() {
            window.scrollTo({
                top: 0,
                behavior: "smooth" // Smooth scrolling animation
            });
        });
    }); 
</script>


<?php
   // End the WordPress loop
   get_footer(); // Include the footer template
   ?>