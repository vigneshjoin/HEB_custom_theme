<?php
$footer1  = 'footer1';
$footer2  = 'footer2';
$footer3  = 'footer3';
$footer4  = 'footer4';
$footer5  = 'footer5';
// Get the menu ID associated with the theme location
$footer1_id = get_nav_menu_locations()[$footer1];
$footer2_id = get_nav_menu_locations()[$footer2];
$footer3_id = get_nav_menu_locations()[$footer3];
$footer4_id = get_nav_menu_locations()[$footer4];
$footer5_id = get_nav_menu_locations()[$footer5];
$cdiclogolink = get_field( 'cdic_logo_link' , 'option');
$cdiclogo = get_field( 'cdic_logo' , 'option');
$footerMenuTitles = get_field('footer_menu_title', 'option');

$copyRight = get_field( 'copy_right' , 'option');
$socialIcons = get_field( 'social_icons' , 'option');

$footerTitle = array();
if(is_array($footerMenuTitles) && count($footerMenuTitles) > 0){
    foreach($footerMenuTitles as $index=>$title){
        if(isset($title))
            $footerTitle[$index] =  $title;
        else
            $footerTitle[$index]  =  '';
            }
    
}
?>
<footer class="footer">
    <div class="footer-top">
        <div class="container">
            <div class="row footer-links">
                <div class="col">
                    <?php
                            if($footer1_id){
                                $menu_footer1_object = wp_get_nav_menu_object($footer1_id);
                                $menu_footer1_items = wp_get_nav_menu_items($menu_footer1_object->term_id);
                                $menu_footer1_count = count($menu_footer1_items);

                                if($menu_footer1_count > 0){
                                ?>
                                <div id="nav_menu-5" id="<?php echo $footer1; ?> " class="widget widget_nav_menu">
                                <?php

                                    if( isset($footerTitle[0]) && ($footerTitle[0]['title']) && $footerTitle[0]['title'] != ''){
                                        echo '<h3 class="widget-title">'.$footerTitle[0]['title'].'</h3>';
                                    }

                                ?>
                                
                                <div class="megamenu_container">
                                <?php

                                wp_nav_menu (
                                    array(
                                            'theme_location'  => $footer1,
                                            'container'       => false
                                            )
                                    );

                                echo '</div></div>';
                                
                                }
                            } ?>
                    

                    <!-- Logo -->
                    <div class="f-logo f2-logo res-dn">
                        <a href="<?php echo $cdiclogolink; ?>" target="_blank" class="cdiclogo">
                            <?php
                            if(isset($cdiclogo) && $cdiclogo != ''){
                                $image_id = attachment_url_to_postid($cdiclogo); // Convert image URL to attachment ID
                                $image_alt = get_post_meta($image_id, '_wp_attachment_image_alt', true); // Get the alt text
                                echo '<img src="'.$cdiclogo.'" alt="'.esc_attr($image_alt).'" title="'.esc_attr($image_alt).'">';
                            }
                            ?>
                        </a>
                    </div>
                    <!-- Logo -->

                </div>
                <div class="col">
                    <?php
                                if($footer2_id){
                                $menu_footer2_object = wp_get_nav_menu_object($footer2_id);
                                $menu_footer2_items = wp_get_nav_menu_items($menu_footer2_object->term_id);
                                $menu_footer2_count = count($menu_footer2_items);

                                if($menu_footer2_count > 0){
                                    ?>
                                    <div id="nav_menu-3" class="widget widget_nav_menu">
                                    <?php

                                        if( isset($footerTitle[1]) && ($footerTitle[1]['title']) && $footerTitle[1]['title'] != ''){
                                            echo '<h3 class="widget-title">'.$footerTitle[1]['title'].'</h3>';
                                        }

                                    ?>
                                    <div class="megamenu_container">
                                    <?php

                                        wp_nav_menu (
                                            array(
                                                'theme_location'  => $footer2,
                                                'container'       => false
                                                )
                                            );

                                            echo '</div></div>';
                                }
                                }
                    ?>
                </div>
                <div class="col">
                    <?php
                    if($footer3_id){
                    $menu_footer3_object = wp_get_nav_menu_object($footer3_id);
                    $menu_footer3_items = wp_get_nav_menu_items($menu_footer3_object->term_id);
                    $menu_footer3_count = count($menu_footer3_items);

                    if($menu_footer3_count > 0){
                        ?>

                        <div id="nav_menu-2" class="widget widget_nav_menu">
                        <?php

                            if( isset($footerTitle[2]) && ($footerTitle[2]['title']) && $footerTitle[2]['title'] != ''){
                                echo '<h3 class="widget-title">'.$footerTitle[2]['title'].'</h3>';
                            }

                            ?>
                            <div class="megamenu_container">

                            <?php
                            wp_nav_menu (
                                array(
                                    'theme_location'  => $footer3,
                                    'container'       => false
                                    )
                                );

                        echo '</div></div>';
                        }

                    }
                    ?>

                </div>
                <div class="col">
                    <?php
                        if($footer5_id){
                            $menu_footer5_object = wp_get_nav_menu_object($footer5_id);
                            $menu_footer5_items = wp_get_nav_menu_items($menu_footer5_object->term_id);
                            $menu_footer5_count = count($menu_footer5_items);

                            if($menu_footer5_count > 0){
                            ?>

                            <div id="nav_menu" class="widget widget_nav_menu">
                            <?php

                                    if( isset($footerTitle[3]) && ($footerTitle[3]['title']) && $footerTitle[3]['title'] != ''){
                                        echo '<h3 class="widget-title">'.$footerTitle[3]['title'].'</h3>';
                                    }

                                    ?>
                                <div class="megamenu_container">
                            <?php
                                wp_nav_menu (
                                    array(
                                        'theme_location'  => $footer5,
                                        'container'       => false
                                        )
                                    );

                                    echo '</div></div>';

                            }
                        }
                        
                    ?>
                </div>
                <div class="col">
                    <?php
                        if($footer4_id){
                        $menu_footer4_object = wp_get_nav_menu_object($footer4_id);
                        $menu_footer4_items = wp_get_nav_menu_items($menu_footer4_object->term_id);
                        $menu_footer4_count = count($menu_footer4_items);

                        if($menu_footer4_count > 0){
                            ?>

                            <div id="nav_menu-4" class="widget widget_nav_menu">
                            <?php

                                    if( isset($footerTitle[4]) && ($footerTitle[4]['title']) && $footerTitle[4]['title'] != ''){
                                    echo '<h3 class="widget-title">'.$footerTitle[4]['title'].'</h3>';
                                    }

                                    ?>
                                <div class="megamenu_container">

                                <?php
                                wp_nav_menu (
                                    array(
                                        'theme_location'  => $footer4,
                                        'container'       => false
                                        )
                                    );
                                    echo '</div></div>';
                        }

                        }

                    ?>
                </div>
            </div>
        </div>
    </div>

    <div class="footer-bottom">
        <div class="container">
            <div class="row copyright">
                        <div class="col foot-copy">
                            <p >&copy; <?php echo date('Y').' '.$copyRight; ?></p>
                        </div>

                        <div class="col foot-social">
                            <?php 
                            if(isset($socialIcons)){
                                echo '<div class="social-icons">';
                                foreach($socialIcons as $icon){
                                    $ariaLabel = isset($icon['label']) ? 'aria-label="'.$icon['label'].'"' : '';
                                    echo '<a class="'.$icon['class'].'" href="'.$icon['link'].'" target="_blank" '.$ariaLabel.'>';
                                    echo $icon['icon'];
                                    echo '</a>';
                                }
                                echo '</div>';
                            }
                                echo '<a class="back-to-top" id="back-to-top" href="javascript:void(0)">back to top</a>';
                            ?>
                        </div>
                        
            </div>
        </div>
    </div>
   
</footer>
<script> var site_url="<?php echo home_url(); ?>";</script>

<?php wp_footer(); ?>
</body>
</html>