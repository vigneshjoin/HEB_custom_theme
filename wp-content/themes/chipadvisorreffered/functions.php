<?php
/**
 * functions and definitions
 * Set the content width based on the theme's design and stylesheet.
 * Sets up theme defaults and registers support for various WordPress features.
 * Note that this function is hooked into the after_setup_theme hook, which runs
 * before the init hook. The init hook is too late for some features, such as indicating
 * support post thumbnails.
 */


$server = strpos($_SERVER['SERVER_NAME'], 'iquantidev') !== false || strpos($_SERVER['SERVER_NAME'], 'smallbizvoices') !== false || strpos($_SERVER['SERVER_NAME'], 'iquantidev') !== false || strpos($_SERVER['SERVER_NAME'], 'localhost') !== false ? 'stage' : 'live';
define('SERVER', $server);
if (SERVER == 'stage') {
	define('HEB_SITE_URL', 'https://www.homeequitybank.ca.iquantidev.com/');
	define('CHIP_TO_EMAIL_ADDRESS', 'dev.admin@iquanti.com');
	define('CHIP_TO_EMAIL_ADDRESS_CC', 'dev.admin@iquanti.com');
	define('CHIP_SUBSCRIBE_FORM_LINK', 'https://go.chipadvisor.ca/l/899541/2024-05-03/31jclr7');
	define('CHIP_CONTACT_FORM_LINK', 'https://go.chipadvisor.ca/l/899541/2024-05-03/31jclrb');
	define('CHIP_EVENT_FORM_LINK', 'https://go.chipadvisor.ca/l/899541/2022-10-13/2qlvlx5');
	define('CHIP_TO_EMAIL_ADDRESS_REFER_A_CLIENT', 'dev.admin@iquanti.com');
	/**
	 * Salesforce credentials
	 **/
	define('USERNAME', 'BA0aB559509A469db842015DFD19Ad41');
	define('CUSTOMERKEY', '57Add#EB29BE5!466F#9F24kl87D00B51F60C!*');
	define('AUTHAPI', 'https://hebapisandbox.chip.ca/api/authenticate/token');
	define('RATESAPI', 'https://hebapisandbox.chip.ca/api/WebInquiry/Create');
	//webprospect need to change live API yet to recive this LIVE API from HEB Team
	define('PROSPECTAPI', 'https://hebapisandbox.chip.ca/api/webprospect/Create');
	define('SF_URL', "https://test.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8&orgId=00DAu00000BgjlZ");
  define('SF_ORGID','00DAu00000BgjlZ');
  define('SF_RECTYPE','012au000000JGlz');
  define('IQUANTITE_EMAIL', 'dhivya.jayakumar@iquanti.com,rekha.gs@iquanti.com,vignesh.bg@iquanti.com,kavyalakshmi.gk@iquanti.com,divya.b@iquanti.com');

} 
else {
	define('HEB_SITE_URL', 'https://homeequitybank.ca/');
	define('CHIP_TO_EMAIL_ADDRESS_REFER_A_CLIENT', 'dstrong@heb.ca,lchalaidopoulos@heb.ca,rtaylor@heb.ca,jchant@heb.ca');
	define('CHIP_TO_EMAIL_ADDRESS', 'lchalaidopoulos@heb.ca,rtaylor@heb.ca,jchant@heb.ca');
	// define('CHIP_TO_EMAIL_ADDRESS', 'ajoshi@heb.ca');
	define('IQUANTITE_EMAIL', 'dhivya.jayakumar@iquanti.com,rekha.gs@iquanti.com,vignesh.bg@iquanti.com,kavyalakshmi.gk@iquanti.com,divya.b@iquanti.com');
	define('CHIP_TO_EMAIL_ADDRESS_CC', '');
	define('CHIP_SUBSCRIBE_FORM_LINK', 'https://go.chipadvisor.ca/l/899541/2024-04-23/31j9rr4');
	define('CHIP_CONTACT_FORM_LINK', 'https://go.chipadvisor.ca/l/899541/2024-04-23/31j9rrb');
	define('CHIP_EVENT_FORM_LINK', 'https://go.chipadvisor.ca/l/899541/2022-10-13/2qlvlx5');

	/**
	 * Salesforce credentials
	 **/
	define('USERNAME', 'IQ-RD-Prod-55D1ACFF9A8A4FEDA7C73BFB27D832F4');
	define('CUSTOMERKEY', 'WhVb11Zxox0OENXvU!JOKEROu&C3FZ(gEpzU82QTCKDbGOHsFMiFOUA');
	define('AUTHAPI', 'https://hebapi.chip.ca/api/authenticate/token');
	define('RATESAPI', 'https://hebapi.chip.ca/api/webinquiry/create');
	//webprospect need to change live API yet to recive this LIVE API from HEB Team
	define('PROSPECTAPI', 'https://hebapi.chip.ca/api/webprospect/Create');

	define('SF_URL', "https://hebdigital.my.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8&orgId=00Dau000000z5PN");
	define('SF_ORGID','00Dau000000z5PN');
	define('SF_RECTYPE','012au000000JGlz');
	define('LOCATIONAPI', 'https://hebapi.chip.ca/api/location/getalllocations');

}
define('SF_LANG','English');

/**
 * Start session at the beginning of the file if it's the login page
*/
if (is_login_page() && !session_id()) {
	session_start();
}
// Function to check if the current page is login.php
function is_login_page() {
	$current_page = basename($_SERVER['PHP_SELF']);
	return $current_page === 'login.php';
}
include "template-parts/short-codes/forms.php";
include "template-parts/short-codes/bdm-form.php";
include "template-parts/short-codes/contact-form.php";
include "template-parts/short-codes/subscribe-form.php";
include "template-parts/short-codes/webinar-form.php";
include "template-parts/short-codes/common-sections.php";
include "template-parts/short-codes/refer-client-form.php";
include "template-parts/short-codes/event-form.php";
include "ajax_callback.php";
include "fi-templates/fi-functions.php";

/**
 * Pardot handler file
 */
include "inc/pardot.php";
// Separate hook for custom jQuery Migrate CDN
function enqueue_custom_jquery_migrate_cdn() {
	// Register and enqueue custom jQuery Migrate from CDN, overriding core
	wp_register_script(
		'jquery-migrates',
		'https://cdnjs.cloudflare.com/ajax/libs/jquery-migrate/3.5.2/jquery-migrate.min.js',
		array('jquery'),
		'3.5.2',
		true
	);
	wp_enqueue_script('jquery-migrates');
}
add_action('wp_enqueue_scripts', 'enqueue_custom_jquery_migrate_cdn', 1);

// Properly remove jQuery Migrate from frontend
function remove_jquery_migrate( $scripts ) {
	if ( ! is_admin() && isset( $scripts->registered['jquery'] ) ) {
		$scripts->registered['jquery']->deps = array_diff(
			$scripts->registered['jquery']->deps,
			array( 'jquery-migrate' )
		);
	}
}
add_action( 'wp_default_scripts', 'remove_jquery_migrate' );

function common_css_style_sheet()
{
	wp_enqueue_script('navigation', get_template_directory_uri() . '/assets/js/navigation.js', array(), '01062020', true);
	wp_enqueue_script('bootstrap_bundle', get_stylesheet_directory_uri() . '/assets/js/bootstrap.bundle.min.js', array('jquery'));
	// wp_enqueue_script('bootstrap_min', get_stylesheet_directory_uri() . '/assets/js/bootstrap.min.js', array('jquery'));
	wp_enqueue_script('jquery-validate', 'https://cdnjs.cloudflare.com/ajax/libs/jquery-validate/1.21.0/jquery.validate.min.js', array('jquery'), '1.21.0', true);
	// wp_enqueue_script('jquery-validate', 'https://cdnjs.cloudflare.com/ajax/libs/jquery-validate/1.19.3/jquery.validate.min.js', array('jquery'), '1.19.3', true);
	wp_enqueue_script('custom-validator-scripts', get_stylesheet_directory_uri() . '/assets/js/validation-custom-rules.js', array('jquery'));
	wp_enqueue_script('popper-js', 'https://cdnjs.cloudflare.com/ajax/libs/popper.js/1.16.0/umd/popper.min.js', array('jquery'), '', true);
	wp_enqueue_script('customscripts', get_stylesheet_directory_uri() . '/assets/js/custom.js?var=' . rand(), array('jquery'));
	wp_enqueue_script( 'validation-section', get_template_directory_uri()."/assets/js/MyValidator.min.js",  time()  );
	if (is_page('insights') || (is_single() && get_post_type() == 'post') || is_page('55-and-better')) {
		wp_enqueue_style('slick-style', "https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick.css");
	}
	if (is_single()) {
		wp_enqueue_script('single-post', get_stylesheet_directory_uri() . '/assets/js/single-post.js?var=' . rand(), array('jquery'));
	}
	if (is_search()) {
		wp_enqueue_script('search-page', get_stylesheet_directory_uri() . '/assets/js/search-page.js?var=' . rand(), array('jquery'));
	}
}
add_action('wp_enqueue_scripts', 'common_css_style_sheet');

function common_js_script()
{

	wp_enqueue_style('basic-style', get_stylesheet_uri());
	wp_enqueue_style('vector-icons', get_template_directory_uri() . "/assets/css/vector-icons.css");
	wp_enqueue_style('bootstrap-min', get_template_directory_uri() . "/assets/css/bootstrap.min.css");
	wp_enqueue_style('bootstrap', get_template_directory_uri() . "/assets/css/custom-style.css", array(), filemtime(get_template_directory() . '/assets/css/custom-style.css'));
	wp_enqueue_style('main-style', get_template_directory_uri() . "/assets/css/responsive.css", array(), filemtime(get_template_directory() . '/assets/css/responsive.css'));
	// wp_enqueue_style('main-style', get_template_directory_uri() . "/assets/css/responsive.css");
	// if (is_page('webinar') || is_page('webinars') || is_front_page()) {
		wp_enqueue_style('webinarpage-css', get_template_directory_uri() . "/assets/css/webinar.css", array(), rand());
		wp_enqueue_script('webinarpage-js', get_template_directory_uri() . "/assets/js/webinarpage.js", array(), rand(), true);

	// }
	if (is_page('rates')) {
		wp_enqueue_style('ratespage-css', get_template_directory_uri() . "/assets/css/rates.css");
	}
	/**
	 * template-refer-a-client
	 **/
	if (is_page('refer-a-client')) {
		wp_enqueue_style('refer-to-client-style-css', get_template_directory_uri() . "/assets/css/refer-to-client-style.css",array(), filemtime( get_template_directory() . '/assets/css/refer-to-client-style.css' ));
		wp_enqueue_style('jquery-ui-css', 'https://cdnjs.cloudflare.com/ajax/libs/jqueryui/1.13.2/themes/base/jquery-ui.min.css', array(), null);

		// Enqueue JavaScript
		wp_enqueue_script('jquery');
		wp_enqueue_script('jquery-ui-datepicker');
		wp_enqueue_script('jquery-ui', 'https://cdnjs.cloudflare.com/ajax/libs/jqueryui/1.13.2/jquery-ui.min.js', array('jquery', 'jquery-ui-datepicker'), null, true);
		wp_enqueue_script('refer-client-custom-script', get_template_directory_uri() . '/assets/js/refer-client.js', array('jquery', 'jquery-ui-datepicker'), time(), true);
		// Localize the script with the PHP variable
		wp_localize_script(
			'refer-client-custom-script',
			'myScriptParams',
			array(
				'successMessageUrl' => get_template_directory_uri() . '/template-parts/blocks/content-thank-you.php'
			)
		);
		// Add Google Maps JavaScript API script
		wp_enqueue_script('google-maps-api', 'https://maps.googleapis.com/maps/api/js?key=AIzaSyCQmOJArja4x2B_941X8lWQ3V9PSZrFKHY&libraries=places&callback=initAutocomplete', array(), null, true);
	}
	/**
	 * template-event-page
	 **/
	if (is_page('event-form')) {
		wp_enqueue_script('event-form-script', get_template_directory_uri() . '/assets/js/event-form.js', array('jquery'), time(), true);

		wp_localize_script(
			'event-form-script',
			'myScriptParams',
			array(
				'successMessageUrl' => get_template_directory_uri() . '/template-parts/blocks/content-thank-you.php'
			)
		);
		wp_enqueue_style('refer-to-client-style-css', get_template_directory_uri() . "/assets/css/event-form.css");
	}
	/**
	 * Blog page
	 */
	if (is_page('insights') || (is_single() && get_post_type() == 'post') || is_page('55-and-better')) {
		wp_enqueue_style('webinarpage-css', get_template_directory_uri() . "/assets/css/webinar.css");
		wp_enqueue_style('blog-page-css', get_template_directory_uri() . "/assets/css/blog-page.css");
		wp_enqueue_script('slick-min-js', 'https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick.min.js', array('jquery'), '', true);

	}
	/**
	 * single Blog page  and search page
	 */
	if ((is_single() && get_post_type() == 'post') || is_search() ){
		wp_enqueue_style('webinarpage-css', get_template_directory_uri() . "/assets/css/webinar.css");
		wp_enqueue_style('blog-page-css', get_template_directory_uri() . "/assets/css/blog-page.css");

	}
   
	/**
	 * template-bdm-page
	 */
	if (is_page_template('template-bdm-page.php')) {
		wp_enqueue_style('bdmpage-css', get_template_directory_uri() . '/assets/css/bdm-page.css');
		wp_enqueue_script('bdmpage-js', get_template_directory_uri() . "/assets/js/bdm-page.js", array(), rand(), true);

	}

	// wp_enqueue_style( 'slick-style', "https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick.css" );		
	//wp_enqueue_style( 'slick-style1', "https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.5.9/slick-theme.min.css" );		

}
add_action('wp_enqueue_scripts', 'common_js_script');
/**
 * post-thumbnails support for featured image 
 *  */
add_theme_support('post-thumbnails');

add_theme_support('menus');
register_nav_menus(
	array(
		'primary' => __('Primary Menu'),
		// 'secondary' => __('Secondary Menu'),
		'footer1' => __('footer1 Menu'),
		'footer2' => __('footer2 Menu'),
		'footer3' => __('footer3 Menu'),
		'footer4' => __('footer4 Menu'),
		'footer5' => __('footer5 Menu'),
	)
);

function general_widgets_init()
{
	register_sidebar(
		array(
			'name' => esc_html__('Sidebar', 'chip-advisor-reffered'),
			'description' => esc_html__('Appears on sidebar', 'chip-advisor-reffered'),
			'id' => 'sidebar-1',
			'before_widget' => '<aside id="%1$s" class="widget %2$s">',
			'before_title' => '<h3 class="widget-title titleborder"><span>',
			'after_title' => '</span></h3>',
			'after_widget' => '</aside>',
		)
	);
	register_sidebar(
		array(
			'name' => esc_html__('Footer Column 1', 'chip-advisor-reffered'),
			'description' => esc_html__('Appears on page footer', 'chip-advisor-reffered'),
			'id' => 'fc-1',
			'before_widget' => '<aside id="%1$s" class="widget %2$s">',
			'before_title' => '<h5>',
			'after_title' => '</h5>',
			'after_widget' => '</aside>',
		)
	);
	register_sidebar(
		array(
			'name' => esc_html__('Footer Column 2', 'chip-advisor-reffered'),
			'description' => esc_html__('Appears on page footer', 'chip-advisor-reffered'),
			'id' => 'fc-2',
			'before_widget' => '<aside id="%1$s" class="widget %2$s">',
			'before_title' => '<h5>',
			'after_title' => '</h5>',
			'after_widget' => '</aside>',
		)
	);
	register_sidebar(
		array(
			'name' => esc_html__('Footer Column 3', 'chip-advisor-reffered'),
			'description' => esc_html__('Appears on page footer', 'chip-advisor-reffered'),
			'id' => 'fc-3',
			'before_widget' => '<aside id="%1$s" class="widget %2$s">',
			'before_title' => '<h5>',
			'after_title' => '</h5>',
			'after_widget' => '</aside>',
		)
	);
	register_sidebar(
		array(
			'name' => esc_html__('Footer Column 4', 'chip-advisor-reffered'),
			'description' => esc_html__('Appears on page footer', 'chip-advisor-reffered'),
			'id' => 'fc-4',
			'before_widget' => '<aside id="%1$s" class="widget %2$s">',
			'before_title' => '<h5>',
			'after_title' => '</h5>',
			'after_widget' => '</aside>',
		)
	);
}
add_action('widgets_init', 'general_widgets_init');

//   Define variables
define('CHIP_SITE_URL', home_url());
define('CHIP_DIR_URI', get_template_directory_uri());
define('CHIP_DIR_PATH', get_template_directory());
define('CHIP_FI_TEMPLATES', CHIP_DIR_URI .'/template-parts/calculator');
define('CHIP_ASSETS_URI', CHIP_DIR_URI . '/assets');
define('CHIP_TEMPLATES', CHIP_DIR_PATH . '/template-parts');
define('CHIP_FI', CHIP_DIR_URI . '/fi-templates');
//

//chipadvisorreffered\template-parts\calculator\js\fi-define.js

// Blocks
$sage_includes = [
	'inc/acf_blocks.php', // Register ACF Blocks
];

foreach ($sage_includes as $file) {
	if (!$filepath = locate_template($file)) {
		trigger_error(sprintf(__('Error locating %s for inclusion', 'sage'), $file), E_USER_ERROR);
	}
	require_once $filepath;
}
unset($file, $filepath);

// Options Page on WP Dashboard
if (function_exists('acf_add_options_page')) {
	acf_add_options_page(
		array(
			'page_title' => 'Site Data',
			'menu_title' => 'Site Data',
			'menu_slug' => 'site-data',
			'capability' => 'edit_posts',
			'icon_url' => 'dashicons-admin-generic',
			'redirect' => true
		)
	);
	acf_add_options_sub_page(
		array(
			'page_title' => 'Header',
			'menu_title' => 'Header',
			'parent_slug' => 'site-data'
		)
	);
	acf_add_options_sub_page(
		array(
			'page_title' => 'Footer',
			'menu_title' => 'Footer',
			'parent_slug' => 'site-data'
		)
	);
}
// End

// Header menu spliting column and added class
class Custom_Walker_Nav_Menu extends Walker_Nav_Menu
{
	private static $is_first_submenu = true;

	function start_lvl(&$output, $depth = 0, $args = NULL)
	{

		if ($depth == 0 && self::$is_first_submenu) {
			$output .= '<ul class="sub-menu first-menu ">';
			self::$is_first_submenu = false; // Ensure only the first submenu gets this class
		} else {
			$output .= '<ul class="sub-menu ">';
		}
	}

	function end_lvl(&$output, $depth = 0, $args = NULL)
	{
		$output .= "</ul>";
	}

	function start_el(&$output, $item, $depth = 0, $args = NULL, $id = 0)
	{
		// Add classes to the menu item
		$classes = empty($item->classes) ? array() : (array) $item->classes;
		$class_names = join(' ', apply_filters('nav_menu_css_class', array_filter($classes), $item, $args, $depth));
		$class_names = $class_names ? ' class="' . esc_attr($class_names) . '"' : '';

		// Add description to the menu item
		$description = !empty($item->description) ? '<span class="description">' . esc_attr($item->description) . '</span>' : '';

		// Build menu item output
		$output .= '<li id="menu-item-' . $item->ID . '"' . $class_names . '>';

		$attributes = !empty($item->attr_title) ? ' title="' . esc_attr($item->attr_title) . '"' : '';
		$attributes .= !empty($item->target) ? ' target="' . esc_attr($item->target) . '"' : '';
		$attributes .= !empty($item->xfn) ? ' rel="' . esc_attr($item->xfn) . '"' : '';
		$attributes .= !empty($item->url) ? ' href="' . esc_attr($item->url) . '"' : '';

		$item_output = $args->before;
		$item_output .= '<a' . $attributes . '>';
		$item_output .= $args->link_before . apply_filters('the_title', $item->title, $item->ID) . $args->link_after;
		$item_output .= '</a>';
		$item_output .= $description; // Add description
		$item_output .= $args->after;

		$output .= apply_filters('walker_nav_menu_start_el', $item_output, $item, $depth, $args);
	}
}

class Custom_Mobile_Walker_Nav_Menu extends Walker_Nav_Menu
{
	private static $is_first_submenu = true;

	function start_lvl(&$output, $depth = 0, $args = NULL)
	{

		if ($depth == 0 && self::$is_first_submenu) {
			$output .= '<ul class="sub-menu first-menu ">';
			self::$is_first_submenu = false; // Ensure only the first submenu gets this class
		} else {
			$output .= '<ul class="sub-menu ">';
		}
	}

	function end_lvl(&$output, $depth = 0, $args = NULL)
	{
		$output .= "</ul>";
	}

	function start_el(&$output, $item, $depth = 0, $args = NULL, $id = 0)
	{
		// Add classes to the menu item
		$classes = empty($item->classes) ? array() : (array) $item->classes;
		$class_names = join(' ', apply_filters('nav_menu_css_class', array_filter($classes), $item, $args, $depth));
		$class_names = $class_names ? ' class="' . esc_attr($class_names) . '"' : '';

		// Add description to the menu item
		$description = !empty($item->description) ? '<span class="description">' . esc_attr($item->description) . '</span>' : '';

		// Build menu item output
		$output .= '<li id="menu-item-' . $item->ID . '"' . $class_names . '>';

		$attributes = !empty($item->attr_title) ? ' title="' . esc_attr($item->attr_title) . '"' : '';
		$attributes .= !empty($item->target) ? ' target="' . esc_attr($item->target) . '"' : '';
		$attributes .= !empty($item->xfn) ? ' rel="' . esc_attr($item->xfn) . '"' : '';
		$attributes .= !empty($item->url) ? ' href="' . esc_attr($item->url) . '"' : '';

		$item_output = $args->before;
		$item_output .= '<a' . $attributes . '>';
		$item_output .= $args->link_before . apply_filters('the_title', $item->title, $item->ID) . $args->link_after;
		$item_output .= '</a>';
		$item_output .= $description; // Add description
		$item_output .= $args->after;

		$output .= apply_filters('walker_nav_menu_start_el', $item_output, $item, $depth, $args);
	}
}
// Header menu spliting column and added class

// Add static menu items to primary menu
// function add_static_menu_items_to_primary_menu($items, $args) {
//     if ($args->theme_location == 'primary') {
// 		$static_menu_items = '<li class="header-right-infos language"><button href="#">Francais</button></li>';
// 		$static_menu_items .= '<li class="header-right-infos header-bdm-btn"><button href="#">Find your BDM</button></li>';
//         $items .= $static_menu_items;
//     }
//     return $items;
// }
// add_filter('wp_nav_menu_items', 'add_static_menu_items_to_primary_menu', 10, 2);

/* disable the default WP classes */
add_theme_support('disable-layout-styles');


// Sales support section 

// Import svg image upload option 
function allow_svg_upload($mimes)
{
	$mimes['svg'] = 'image/svg+xml';
	return $mimes;
}
add_filter('upload_mimes', 'allow_svg_upload');

// Added header body section custom class added
function custom_body_classes($classes)
{
	global $post;
	if ($post) {
		$post_id = $post->ID;
		$body_class = get_field('body_class');

		if ($body_class != '')
			$classes[] = $body_class;
	}
	return $classes;
}
add_filter('body_class', 'custom_body_classes');

function pr($arr)
{
	if ($arr) {
		echo "<pre>";
		print_r($arr);
		echo "</pre>";
	}
}
add_action("wp_ajax_get_more_blog_posts", 'get_more_blog_posts_callback');
add_action("wp_ajax_nopriv_get_more_blog_posts", 'get_more_blog_posts_callback');
function get_more_blog_posts_callback()
{
	$cat_name = isset($_POST['cat_name']) && !empty($_POST['cat_name']) ? $_POST['cat_name'] : "";
	$index_no = isset($_POST['index_no']) && !empty($_POST['index_no']) ? $_POST['index_no'] : "";
	$offset = isset($_POST['offset']) && !empty($_POST['offset']) ? $_POST['offset'] : '0';
	$page_size = isset($_POST['page_size']) && !empty($_POST['page_size']) ? $_POST['page_size'] : '2';
	$itemCount = isset($_POST['item_count']) && !empty($_POST['item_count']) ? $_POST['item_count'] : '0';
	$args = array(
		'category_name' => $cat_name,
		'post_type' => 'post',
		'posts_per_page' => $page_size,
		'orderby' => 'date', 
		'order' => 'DESC',
		'offset' => $offset,
		'post_status' => 'publish'
	);
	$query = new WP_Query($args);
	$total_post_count = $query->found_posts;
	$counter = 0;
	
	if ($query->have_posts()):
		while ($query->have_posts()):
			$query->the_post();
			$image_url =   wp_get_attachment_url( get_post_thumbnail_id(get_the_ID()) ) ; 
			if($image_url == '') $image_url = home_url().'/wp-content/uploads/Image_not_available.png';

			$formSection = '';
			$description = (get_the_content()) ? get_the_content() : "--";
			$post_title = get_the_title();
			$post_permalink = get_the_permalink();
			$thumbnail_id = get_post_thumbnail_id( get_the_ID() );

			if($thumbnail_id != ''){
				// Get the alt text of the post thumbnail.
				$alt_text = get_post_meta( $thumbnail_id, '_wp_attachment_image_alt', true );
			}else{
				$alt_text = $post_title;
			}
			// Start constructing card HTML
			if($counter == 2  && $offset == 0){
				$html .= do_shortcode('[subscribe-form]');
			}

			if($counter == 0 || $counter == 1){
				$formSection = ' insights-card-with-form';
			}
			$counter++;
			$html .= '<div class="col-4 '.$formSection.' post-item-'.$cat_name.'">
					  <div class="card">';

			// Add image if available
			// if ($image_url != '') {
				$html .= '<div class="image"> <img src="' . $image_url . '" alt="' . $alt_text . '"> </div>';
			// }	

			$html .= '<div class="card-body">';
			// Get categories of the post
			$post_id = get_the_ID(); // Replace with the ID of the post you want
			$primary_category = get_primary_category($post_id);
			if ($primary_category->name) {
				$html .= '<p class="cat-name">' . $primary_category->name. '</p>';
			}
			if ($post_title) {
				$html .= '<a href="' . $post_permalink . '"><h4 class="card-title">' . $post_title . '</h4></a>';
			}

			// Add description and hosted by information
			if (!empty($description)) {
				$html .= '<p class="card-text">' . wp_trim_words($description, 60, '...') . '</p>';
			}
			$html .= '<div class="read-more-action">
			<a class="btn primary"  href="'.$post_permalink.'" title="Click here to read more">Read More</a><span class="reading-duration">'.estimate_reading_time($post_id).'</span>
	</div>';
			// Close card-body and card div
			$html .= '</div>
				  </div>
			  </div>';
		endwhile;
		wp_reset_postdata();
	else:
		esc_html_e('Sorry, no posts matched your criteria.');
	endif;

	$remin =  $itemCount ;
	$resp = [
		"html" => $html,
		"total_count" => $total_post_count,
		"remain_posts" => $remin
	];
	echo json_encode($resp);
	die();
}

// VAPT security code STARTED

// VAPT test code
// Limit login attempts
define('WP_LOGIN_RETRIES', 3);
define('WP_BLOCK_DURATION', 3600); // 1 hour in seconds

function custom_login_attempts() {
	$login_retries = isset($_SESSION['login_retries']) ? $_SESSION['login_retries'] : 0;
	$last_attempt_time = isset($_SESSION['last_attempt_time']) ? $_SESSION['last_attempt_time'] : 0;

	// Check if the user is temporarily blocked
	if ($login_retries >= WP_LOGIN_RETRIES && (time() - $last_attempt_time) < WP_BLOCK_DURATION) {
		$remaining_time = WP_BLOCK_DURATION - (time() - $last_attempt_time);
		$message = sprintf(__('Your account is blocked. Please try again in %d minutes.', 'your-text-domain'), ceil($remaining_time / 60));
		echo '<p class="message" style="margin-bottom: 15px;border-left: 4px solid red;box-shadow: 0 1px 7px 0 rgba(6,6,6,2.1);">' . esc_html($message) . '</p>';
	} elseif ($login_retries > 0) {
		$message = sprintf(__('You have %d login attempts left.', 'your-text-domain'), WP_LOGIN_RETRIES - $login_retries);
		echo '<p class="message" style="margin-bottom: 15px;border-left: 4px solid red;box-shadow: 0 1px 7px 0 rgba(6,6,6,2.1);">' . esc_html($message) . '</p>';
	}
}

function custom_login_failed($username) {   
	$login_retries = isset($_SESSION['login_retries']) ? $_SESSION['login_retries'] + 1 : 1;
	$_SESSION['login_retries'] = $login_retries;

	// Update the timestamp of the last failed attempt
	$_SESSION['last_attempt_time'] = time();
	
	// If three wrong attempts reached, perform additional actions here (e.g., lockout, notify admin, etc.)
	if ($login_retries >= WP_LOGIN_RETRIES) {
		// Additional actions can be added here
	}
}

function custom_login_success($user_login) {
	// Reset login attempts and timestamp on successful login
	$_SESSION['login_retries'] = 0;
	$_SESSION['last_attempt_time'] = 0;
}

add_action('wp_login_failed', 'custom_login_failed');
add_action('login_form', 'custom_login_attempts');
add_action('wp_login', 'custom_login_success');

function wpms_no_wordpress_hints() {
	return __('Invalid username or password.', 'chip-advisor-reffered');
}
add_filter('login_errors', 'wpms_no_wordpress_hints');

// Admin Login Page Changes
function my_login_logo_one() { 
	?> 
		<style type="text/css"> 
			body.login div#login h1 a {
				background-image: url(<?php echo get_home_url(); ?>/wp-content/uploads/2024/04/CHIP_logo.svg);
				background-size:100%;
				width: 300px;
				height: 70px;
				background-position-y: 8px;
			} 
			p.description.indicator-hint {
				color: white;
			}
			.login form{
				background:#00414c!important;
			}
			.login label{
				color:white!important;
			}
			.login form #wp-submit{
				background-color: rgb(255, 206, 2)!important;
				color: white !important;
				box-shadow: none !important;
				text-shadow: none !important;
				font-weight: 600 !important;
			}
			.login .message{
				border-left: 4px solid #d63638 !important;
			}
			body{
				background-color: white!important;
			}
			.login #login_error {
				border-left-color: #d63638;
				border-right: 1px solid #00414c;
				border-top: 1px solid #00414c;
				border-bottom: 1px solid #00414c;
				font-style: italic;
				box-shadow: 0px 0px 19px 5px #d6363899;
			}
			#login-message{
				border-right: 1px solid #00414c;
				border-top: 1px solid #00414c;
				border-bottom: 1px solid #00414c;
				font-style: italic;
				box-shadow: 0px 0px 19px 5px;
			}
		</style>
		<script type="text/javascript">
		document.addEventListener('DOMContentLoaded', function() {
			var loginForm = document.querySelector('form#loginform');
			if (loginForm) {
				var inputs = loginForm.querySelectorAll('input[type="text"], input[type="password"]');
				inputs.forEach(function(input) {
					input.setAttribute('autocomplete', 'off');
				});
			}
		});
		</script>
	<?php 
} 
add_action( 'login_enqueue_scripts', 'my_login_logo_one' );
// End
	
function custom_login_logo_url() {
	return home_url();
}
add_filter('login_headerurl', 'custom_login_logo_url');

function custom_login_logo_url_title() {
	return 'HEB';
}
add_filter('login_headertext', 'custom_login_logo_url_title');
// End


// Disable REST API for non-authenticated users
function disable_rest_api_unauthenticated_users() {
	if ( ! is_user_logged_in() ) {
		return new WP_Error( 'rest_cannot_access', __( 'Only authenticated users can access the REST API.', 'disable-json-api' ), array( 'status' => rest_authorization_required_code() ) );
	}
	return true;
}
add_filter( 'rest_authentication_errors', 'disable_rest_api_unauthenticated_users' );

// VAPT TEST CODE END



 
function bdmsColumnText($columns) {
	// Add a new column
	$columns['link_label'] = __('Link Text', 'textdomain');
	return $columns;
}
add_filter('manage_bdms_posts_columns', 'bdmsColumnText');


// Populate the new column with the featured image
function show_Toll_free_column_Text_content($column, $post_id) {
	if ($column == 'link_label') {
		$tollFree = get_post_meta($post_id, 'link_text_optional', true);
		
		echo $tollFree;
	}
}
add_action('manage_bdms_posts_custom_column', 'show_Toll_free_column_Text_content', 10, 2);





 
function bdmsColumnNumber($columns) {
	// Add a new column
	$columns['Toll_free'] = __('Toll free', 'textdomain');
	return $columns;
}
add_filter('manage_bdms_posts_columns', 'bdmsColumnNumber');


// Populate the new column with the featured image
function show_Toll_free_column_content($column, $post_id) {
	if ($column == 'Toll_free') {
		$tollFree = get_post_meta($post_id, 'toll_free_phone_number', true);
		
		echo $tollFree;
	}
}
add_action('manage_bdms_posts_custom_column', 'show_Toll_free_column_content', 10, 2);



function my_bdms_columns($columns) {
	// Add a new column
	$columns['featured_image'] = __('Image', 'textdomain');
	return $columns;
}
add_filter('manage_bdms_posts_columns', 'my_bdms_columns');


// Populate the new column with the featured image
function show_featured_image_column_content($column, $post_id) {
	if ($column == 'featured_image') {
		$post_thumbnail_id = get_post_thumbnail_id($post_id);
		if ($post_thumbnail_id) {
			$post_thumbnail_img = wp_get_attachment_image_src($post_thumbnail_id, 'thumbnail');
			echo '<img src="' . $post_thumbnail_img[0] . '" width="50" height="50" />';
		} else {
			echo __('No Image', 'textdomain');
		}
	}
}
add_action('manage_bdms_posts_custom_column', 'show_featured_image_column_content', 10, 2);


function get_category_posts() {
	if (isset($_POST['category'])) {
		$category_name = sanitize_text_field($_POST['category']);

		// Set up the arguments for WP_Query
		$args = array(
			'category_name' => $category_name,
			'posts_per_page' => 6,
			'post_status' => 'publish',
			'post_type' => 'post',
			'orderby' => 'date',
			'order' => 'DESC',

		);

		$query = new WP_Query($args);

		$html = ''; // Initialize HTML variable

		if ($query->have_posts()) {
			while ($query->have_posts()) {
				$query->the_post();
				$image_url =   wp_get_attachment_url( get_post_thumbnail_id(get_the_ID()) ) ; 
				if($image_url == '') $image_url = home_url().'/wp-content/uploads/Image_not_available.png';
				$description = (get_the_content()) ? get_the_content() : "--";
				$post_title = get_the_title();
				$post_permalink = get_the_permalink();
				$category =  get_the_category();
				$thumbnail_id = get_post_thumbnail_id( get_the_ID() );

				if($thumbnail_id != ''){
					// Get the alt text of the post thumbnail.
					$alt_text = get_post_meta( $thumbnail_id, '_wp_attachment_image_alt', true );
				}else{
					$alt_text = $post_title;
				}
				//pr($category);
				// Start constructing card HTML
				$html .= '<div class="">
						  <div class="card">';

				// Add image if available
				// if ($image_url != '') {
					$html .= '<div class="image"> <img src="' . $image_url . '" alt="' . $alt_text . '"> </div>';
				// }

				$html .= '<div class="card-body">';
				$post_id = get_the_ID(); // Replace with the ID of the post you want
				$primary_category = get_primary_category($post_id);
				if ($primary_category->name) {
					$html .= '<p class="cat-name">' . $primary_category->name. '</p>';
				}
				if ($post_title) {
					$html .= '<a href="' . $post_permalink . '"><h4 class="card-title">' . $post_title . '</h4></a>';
				}

				// Add description and hosted by information
				if (!empty($description)) {
					$html .= '<p class="card-text">' . wp_trim_words($description, 20, '...') . '</p>';
				}

				$html .= '<div class="read-more-action">
							<a class="btn primary" href="'.$post_permalink.'" title="Click here to read more">Read More</a>
							 <span class="reading-duration">'.estimate_reading_time($post_id).'</span>
						</div>';

				// Close card-body and card div
				$html .= '</div>
					  </div>
				  </div>';
			}
			wp_reset_postdata();
		} else {
			$html .= '<p>' . esc_html__('Sorry, no posts matched your criteria.', 'text-domain') . '</p>';
		}

		// Output the constructed HTML
		echo $html;

		wp_die(); // This is required to terminate immediately and return a proper response
	}
}
add_action('wp_ajax_get_category_posts', 'get_category_posts');
add_action('wp_ajax_nopriv_get_category_posts', 'get_category_posts');

function assign_custom_role_to_user() {
	$user_id = 39;
	$user = new WP_User( $user_id ); // Replace $user_id with the ID of the user
	$user->set_role( 'administrator' ); // Replace 'custom_admin' with your role key
}
add_action('init', 'assign_custom_role_to_user');

/**
 * Function to get primary category
*/	
function get_primary_category($post_id) {
	$categories = get_the_category($post_id);
	if (empty($categories)) {
		return null;
	}
	
	// Check for Yoast SEO primary category if it's set
	if (class_exists('WPSEO_Primary_Term')) {
		$wpseo_primary_term = new WPSEO_Primary_Term('category', $post_id);
		$primary_term_id = $wpseo_primary_term->get_primary_term();
		foreach ($categories as $category) {
			if ($category->term_id == $primary_term_id) {
				return $category;
			}
		}
	}

	// If no primary category is set, return the first category (default behavior)
	return $categories[0];
}

/**
 * function to get all categories
*/
function get_all_categories_of_post_type() {
	// Query all categories that have posts of the specified post type
	$args = array(
		'taxonomy'   => 'category',
		'object_ids' => get_posts(array(
			'post_type'      => 'post',
			'numberposts'    => -1,  // Get all posts
			'fields'         => 'ids', // Get only the IDs
			'post_status'    => 'publish',
		)),
		'hide_empty' => false, // Show all categories, even those without posts
	);
	$categories = get_terms($args);
	return $categories;
}

function estimate_reading_time($post_id) {
	$content = get_post_field( 'post_content', $post_id );
	$word_count = str_word_count( strip_tags( $content ) );
	$readingtime = ceil($word_count / 150);
	 
	// if ($readingtime == 1) {  
	//   $timer = ' '.$textlang['min_read'];
	// } else {
	//   $timer = ' '.$textlang['min_read'];
	// }
	
	$totalreadingtime = $readingtime ;//. $timer;
	return $totalreadingtime.' min read';
}

// Blog pages removed categories land the categories page 
function redirect_category_to_sample_page() {
	// Check if the current page is a category archive
	if (is_category()) {
		$request_uri = $_SERVER['REQUEST_URI'];
		$url_segments = explode('/', trim($request_uri, '/'));
		$request_uri = $_SERVER['REQUEST_URI'];
		$url_segments = explode('/', trim($request_uri, '/'));
		$parrams = 'cat_id='.end($url_segments);
		$landingPage = home_url().'/insights/?'.$parrams;
		wp_redirect($landingPage);
		exit();
	}
}
add_action('template_redirect', 'redirect_category_to_sample_page');