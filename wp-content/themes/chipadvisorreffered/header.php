<?php
/**
 * The Header for our theme.
 *
 * Displays all of the <head> section and everything up till <div class="container">
 *
 */
 $noticeBanner = get_field('notice_banner', 'options'); 
 $buttonText = get_field('notice_banner_buttonText', 'options'); 
 $buttonTextLink = get_field('notice_banner_buttonTextLink', 'options'); 
 $buttonTextLinkOpen = get_field('page_open_new_tab', 'options'); 

$closeBtnStatus  = get_field('close_btn_status', 'options');

if( isset($closeBtnStatus) && isset($closeBtnStatus[0])){
$closeBtnStatus = true ;
}else{
$closeBtnStatus = false ;
}

 if(isset($buttonTextLinkOpen) && $buttonTextLinkOpen != ""){
    $buttonTextLinkOpen = "blank";
 }else{
    $buttonTextLinkOpen = "";
 }

 $noticeBannerStatus = get_field('notice_banner_status', 'options'); 


 if(isset($noticeBannerStatus) && count($noticeBannerStatus)){

    $noticeBannerStatus = $noticeBannerStatus[0] ;
 }

?>
    <!DOCTYPE html>
    <html <?php language_attributes(); ?>>

    <head>
        <title><?php  wp_title('|', true, 'right'); //bloginfo('name');?></title>
        <meta charset="<?php bloginfo( 'charset' ); ?>">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Inter&display=swap" rel="stylesheet">
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@600&display=swap" rel="stylesheet">
        <?php if(SERVER == 'stage'){ ?>
        <script type="text/javascript" src="https://cdn.evgnet.com/beacon/homeequitybank/referred_preprod/scripts/evergage.min.js"></script>
        <?php  }else{
            ?>
            <script type="text/javascript" src="https://cdn.evgnet.com/beacon/homeequitybank/referred_prod/scripts/evergage.min.js"></script>
            <?php 
        } ?>
        <?php if ( is_singular() && pings_open( get_queried_object() ) ) : ?>
            <link rel="pingback" href="<?php echo esc_url( get_bloginfo( 'pingback_url' ) ); ?>">
        <?php endif; ?>
        <?php wp_head(); ?>
        <!-- Google Tag Manager en live-->
        <script>
        <?php the_field('google_tag', 'options'); ?>  
        </script>
        <!-- End Google Tag Manager -->  
            

        <?php if(SERVER == 'stage'){ ?>
                <!-- OneTrust Cookies Consent Notice start for chipadvisorreffered.smallbizvoices.com -->
        
                <script src="https://cdn.cookielaw.org/scripttemplates/otSDKStub.js"  type="text/javascript" charset="UTF-8" data-domain-script="01934f38-434d-7aff-9bbb-b469f15c3d7a" ></script>
                <script type="text/javascript">
                function OptanonWrapper() { }
                </script>
                <!-- OneTrust Cookies Consent Notice end for chipadvisorreffered.smallbizvoices.com -->

        <?php } else{ ?>
                <!-- OneTrust Cookies Consent Notice start for chipadvisor.ca -->
 
                <script src="https://cdn.cookielaw.org/scripttemplates/otSDKStub.js" data-document-language="true" type="text/javascript" charset="UTF-8" data-domain-script="01936d16-4068-74f9-ab2a-d27fb4e461f2" ></script>
                <script type="text/javascript">
                function OptanonWrapper() { }
                </script>
                <!-- OneTrust Cookies Consent Notice end for chipadvisor.ca -->

            <?php } ?>
    </head>

    <body <?php body_class(); ?>>
        <?php do_action( 'wp_body_open' ); ?>
            <?php
                echo '<input type="hidden" id="admin_ajax_url" value="'.admin_url('admin-ajax.php').'" /> ';
                    
                        ?>
                        
                        <header class="header-mob-responsive"  style="display:none;">
                            <div class="container">
                                <div class="header">
                                    <div class="header-left">
                                        <button type="button" title="toggle-button" class="menu-toggle " id="toggle-btn">
                                            <span></span>
                                            <span></span>
                                            <span></span>
                                        </button>
                                        <div class="logo">
                                            <a href='<?php echo get_home_url(); ?>'>
                                                <?php 
                                                    $site_logo = get_field('site_logo', 'option');
                                                    if(isset($site_logo['url'])){
                                                        echo '<img class="" src="'.$site_logo['url'].'" alt="'.$site_logo['title'].'">';
                                                    }
                                                ?>   
                                            </a>   
                                        </div> 
                                    </div>
                                    <div class="mobile-sub-menu">
                                        <nav id="site-navigation" class="main-navigation">
                                                
                                                <?php 
                                                    wp_nav_menu( 
                                                        array(
                                                            'theme_location' => 'primary', 
                                                            'container' => 'ul', 
                                                            'menu_id' => 'primary', 
                                                            'menu_class' => 'primary-menu menu' ,
                                                            'walker' => new Custom_Mobile_Walker_Nav_Menu()
                                                            ) 
                                                        ); 
                                                ?>
                                        </nav>
                                        
                                        <div class="header-right inactive " >
                                            <ul>
                                                <li class="menu-lang-btn">
                                                    <?php 
                                                    if(SERVER == 'stage'){
                                                        $domain = 'https://www.bheconseiller.ca.iquantidev.com/'.get_field('fr_link');
                                                        ?>
                                                    <a href='<?php echo $domain; ?>' target="_blank">Français</a>
                                                    <?php 
                                                    }
                                                    else{
                                                        $domain = 'https://www.bheconseiller.ca/'.get_field('fr_link');
                                                        ?>
                                                        <a href='<?php echo  $domain; ?>' target="_blank">Français</a>
                                                        <?php 
                                                    }
                                                    ?>
                                                
                                                </li>
                                                <li class="menu-btm-btn">
                                                    <a href="<?php echo home_url(); ?>/bdm/" class="header-button-bdm">
                                                    <button title="Click here to find your BDM" onclick="window.location.href='<?php echo home_url(); ?>/bdm/';">
                                                        Find your BDM
                                                    </button>
                                                    </a>
                                                </li>
                                            </ul>
                                        </div>
                                        </div>
                                    </div>
                                </div>
                            
                        </header>
                        
                        <header class="header-desktop-responsive"  style="display:none;">
                            <div class="container">
                                <div class="header">
                                    <div class="header-left">
                                        <div class="logo">
                                            <a href='<?php echo get_home_url(); ?>'>
                                                <?php 
                                                    $site_logo = get_field('site_logo', 'option');
                                                    if(isset($site_logo['url'])){
                                                        echo '<img class="" src="'.$site_logo['url'].'" alt="'.$site_logo['title'].'">';
                                                    }
                                                ?>   
                                            </a>   
                                        </div> 
                                        </div>
                                        <nav id="site-navigation" class="main-navigation">
                                            <?php 
                                                wp_nav_menu( 
                                                    array(
                                                        'theme_location' => 'primary', 
                                                        'container' => 'ul', 
                                                        'menu_id' => 'primary', 
                                                        'menu_class' => 'primary-menu menu' ,
                                                        'walker' => new Custom_Walker_Nav_Menu()
                                                        ) 
                                                    ); 
                                            ?>
                                        </nav>
                                    
                                    
                                    <div class="header-right">
                                        <ul>
                                            <li class="menu-lang-btn">

                                            <?php 
                                                     if(SERVER == 'stage'){
                                                        $domain = 'https://www.bheconseiller.ca.iquantidev.com/'.get_field('fr_link');
                                                        ?>
                                                    <a href='<?php echo $domain; ?>' target="_blank">Français</a>
                                                    <?php 
                                                    }
                                                    else{
                                                        $domain = 'https://www.bheconseiller.ca/'.get_field('fr_link');
                                                        ?>
                                                        <a href='<?php echo  $domain; ?>' target="_blank">Français</a>
                                                        <?php 
                                                    }
                                                    ?></li>
                                            <li class="menu-btm-btn">
                                            <a href="<?php echo home_url(); ?>/bdm/" class="header-button-bdm">
                                            <button title="Click here to find your BDM" onclick="window.location.href='<?php echo home_url(); ?>/bdm/';">
                                                Find your BDM
                                            </button>
                                            </a>
                                        </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </header>

            <?php //} ?>
            <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.6.4/jquery.min.js" integrity="sha384-UG8ao2jwOWB7/oDdObZc6ItJmwUkR/PfMyt9Qs5AwX7PsnYn1CRKCTWyncPTWvaS" crossorigin="anonymous"></script>
           
<script type="text/javascript">
    window._monsido = window._monsido || {
        token: "joIN3j5jAzSZMUxjy6WO9A",
    };
</script>
<script type="text/javascript" async src="https://app-script.monsido.com/v2/monsido-script.js"></script>

<?php 

if($noticeBannerStatus == 'Show' || $noticeBannerStatus == 'show'){
    if($noticeBanner != ''){

        echo '<div class="wp-block-group featured-webinar-registration">
                    <div class="wp-block-group__inner-container is-layout-constrained wp-block-group-is-layout-constrained">
                        <div class="wp-block-columns container is-layout-flex wp-block-columns-is-layout-flex">
                            <div class="wp-block-column is-layout-flow wp-block-column-is-layout-flow">
                                <p>' . $noticeBanner . '</p>';

            if( ( isset($buttonText ) && $buttonText != "") && (    isset($buttonTextLink) && $buttonTextLink != '' )   ){
                echo '<a type="submit" href="' . $buttonTextLink . '" tabindex="" class="primary" id="contact-form1" title="Click here to ' . $buttonText . ' " target="'.$buttonTextLinkOpen.'" style="white-space: nowrap;">' . $buttonText . '</a>';
            }

               if(isset($closeBtnStatus) && $closeBtnStatus == true){
                     echo '<div class="webinar-banner-close" id="webinar-banner-close"><span aria-hidden="true">×</span> </div>';
                }
                    echo '
                            </div>
                        </div>
                    </div>
                </div>';
    }
}
?>




