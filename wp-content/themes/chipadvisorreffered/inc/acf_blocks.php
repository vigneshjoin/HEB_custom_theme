<?php

if( !class_exists( 'ChipACFBlocks' ) ){

	class ChipACFBlocks
	{
		private static $_instance = null;

		public static function init()
		{
			if( ! self::$_instance instanceof ChipACFBlocks ){
				self::$_instance = new ChipACFBlocks();
			}
			return self::$_instance;
		}
		function __construct()
		{
			add_action('acf/init', array( $this, 'chip_acf_init' ) );
		}

		function chip_acf_init(){
			if( ! function_exists('acf_register_block') ) {
				return;
			}
			
		/**
		 *  Custom Reverse mort block
		 **/
		acf_register_block(array(
			'name'        => 'offers-tab',
			'title'       => __('Offers with chip Tabs'),
			'description'   => __('ACF Our Advantages.'),
			'render_callback' => array( $this, 'chip_acf_block_callback'),
			'category'      => 'design',
			'icon'        => 'editor-ul',
		  ));

		  /**
		 *  Quick Calculator
		 **/
		acf_register_block(array(
			'name'        => 'quick-calculator',
			'title'       => __('Quick Calculator'),
			'description'   => __('Quick Calculator Result.'),
			'render_callback' => array( $this, 'chip_acf_block_callback'),
			'category'      => 'design',
			'icon'        => 'editor-ul',
			'enqueue_assets'  => 'enqueue_quick_cal_assets',
		  ));

		/**
		 *  Custom Home page banner slider
		 **/
		acf_register_block(array(
			'name'        => 'banner_slider',
			'title'       => __('Page Banner'),
			'description'   => __('ACF Our Advantages.'),
			'render_callback' => array( $this, 'chip_acf_block_callback'),
			'category'      => 'design',
			'icon'        => 'editor',
			'enqueue_assets'  => 'enqueue_banner_assets',
		  ));

		  
		/**
		 *  Custom chip products
		 **/
		acf_register_block(array(
			'name'        => 'chip-products',
			'title'       => __('Chip Products'),
			'description'   => __('ACF Our Advantages.'),
			'render_callback' => array( $this, 'chip_acf_block_callback'),
			'category'      => 'design',
			'icon'        => 'editor',
		  ));

		/**
		 *  Custom billion in reverse mortgages section
		**/
		acf_register_block(array(
			'name'        => 'chip-billion-reverse-mortgages-section',
			'title'       => __('Chip Billion Reverse Mortgages'),
			'description'   => __('ACF Our Advantages.'),
			'render_callback' => array( $this, 'chip_acf_block_callback'),
			'category'      => 'design',
			'icon'        => 'editor',
		  ));

		/**
		 *  Custom billion in reverse mortgages section
		**/
		acf_register_block(array(
			'name'        => 'chip-support',
			'title'       => __('Chip Sales Support'),
			'description'   => __('ACF Our Advantages.'),
			'render_callback' => array( $this, 'chip_acf_block_callback'),
			'category'      => 'design',
			'icon'        => 'editor',
		  ));


		/**
		 *  Custom Sucess stories
		**/
		acf_register_block(array(
			'name'        => 'sucess-stories',
			'title'       => __('Chip Sucess Stories'),
			'description'   => __('ACF Our Advantages.'),
			'render_callback' => array( $this, 'chip_acf_block_callback'),
			'category'      => 'design',
			'icon'        => 'editor',
			'enqueue_assets'  => 'enqueue_stories_assets',
		  ));

		/**
		 *  Custom Webinar 
		**/
		acf_register_block(array(
			'name'        => 'webinar',
			'title'       => __('Chip Webinar'),
			'description'   => __('ACF Our Advantages.'),
			'render_callback' => array( $this, 'chip_acf_block_callback'),
			'category'      => 'design',
			'icon'        => 'editor',
		  ));

		  /**
		 *  Lastest Custom Insights 
		**/
		acf_register_block(array(
			'name'        => 'insights',
			'title'       => __('Latest Chip Insights'),
			'description'   => __('ACF Our Advantages.'),
			'render_callback' => array( $this, 'chip_acf_block_callback'),
			'category'      => 'design',
			'icon'        => 'editor',
		  ));


		  /**
		 *  Lastest Custom Insights 
		**/
		acf_register_block(array(
			'name'        => 'blogs',
			'title'       => __('Latest Chip Insights DESC 3'),
			'description'   => __('ACF Our Advantages.'),
			'render_callback' => array( $this, 'chip_acf_block_callback'),
			'category'      => 'design',
			'icon'        => 'editor',
		  ));



		/**
		 *  Lastest Custom Webinar 
		**/
		acf_register_block(array(
			'name'        => 'latest-webinars',
			'title'       => __('Latest Chip Webinar'),
			'description'   => __('ACF Our Advantages.'),
			'render_callback' => array( $this, 'chip_acf_block_callback'),
			'category'      => 'design',
			'icon'        => 'editor',
		  ));
		/**
		 *  Featured Webinar 
		**/
		acf_register_block(array(
			'name'        => 'featured-webinar',
			'title'       => __('Featured Webinar'),
			'description'   => __('ACF Our Advantages.'),
			'render_callback' => array( $this, 'chip_acf_block_callback'),
			'category'      => 'design',
			'icon'        => 'editor',
		  ));

		  	/**
			 *  Custom Rates 
			**/
			acf_register_block(array(
				'name'        => 'rates',
				'title'       => __('Chip rates blocks'),
				'description'   => __('ACF Our Advantages.'),
				'render_callback' => array( $this, 'chip_acf_block_callback'),
				'category'      => 'design',
				'icon'        => 'editor',
				'enqueue_assets'  => 'enqueue_rates_assets',
			));

			/**
			 *  Custom Rates 
			**/
			acf_register_block(array(
				'name'        => 'case-study',
				'title'       => __('Case study'),
				'description'   => __('ACF Our Advantages.'),
				'render_callback' => array( $this, 'chip_acf_block_callback'),
				'category'      => 'design',
				'icon'        => 'editor',
				'enqueue_assets'  => 'enqueue_case_study_assets'
			));

			acf_register_block(array(
				'name'        => 'partners-logos-sections',
				'title'       => __('Partner Logos Section'),
				'description'   => __('ACF Our Advantages.'),
				'render_callback' => array( $this, 'chip_acf_block_callback'),
				'category'      => 'design',
				'icon'        => 'editor',
				'enqueue_assets'  => 'enqueue_partners_logos_sections_assets'
			));

			/**
			 *  Custom Product inner description
			 **/
			acf_register_block(array(
				'name'        => 'product-inner-page-description',
				'title'       => __('Product inner description'),
				'description'   => __('Product inner description'),
				'render_callback' => array( $this, 'chip_acf_block_callback'),
				'category'      => 'design',
				'icon'        => 'editor-ul',
				'enqueue_assets'  => 'enqueue_product_resources_assets',
			  ));
			/**
			 *  Custom Product Love section
			 **/
			acf_register_block(array(
				'name'        => 'product-love-section',
				'title'       => __('Product Love Section'),
				'description'   => __('Product Love Section'),
				'render_callback' => array( $this, 'chip_acf_block_callback'),
				'category'      => 'design',
				'icon'        => 'editor',
				'enqueue_assets'  => 'enqueue_product_resources_assets',
			  ));
			/**
			 *  Custom Easy Step section
			 **/
			acf_register_block(array(
				'name'        => 'easy-step-section',
				'title'       => __('Easy step Section'),
				'description'   => __('Easy Step Section'),
				'render_callback' => array( $this, 'chip_acf_block_callback'),
				'category'      => 'design',
				'icon'        => 'editor',
				'enqueue_assets'  => 'enqueue_product_resources_assets',
			  ));
			/**
			 *  Custom Product Resources Section
			 **/
			acf_register_block(array(
				'name'        => 'product-resources-section',
				'title'       => __('Product Resources Section'),
				'description'   => __('Product Resources Section'),
				'render_callback' => array( $this, 'chip_acf_block_callback'),
				'category'      => 'design',
				'icon'        => 'editor',
				'enqueue_assets'  => 'enqueue_product_resources_assets',
			  ));
			/**
			 *  Custom FAQ Section
			 **/
			acf_register_block(array(
				'name'        => 'faq-section',
				'title'       => __('Faq Section'),
				'description'   => __('Faq Section'),
				'render_callback' => array( $this, 'chip_acf_block_callback'),
				'category'      => 'design',
				'icon'        => 'editor',
				'enqueue_assets'  => 'enqueue_product_resources_assets',
			  ));

			  /**
			 *  Custom Solutions Section
			 **/
			acf_register_block(array(
				'name'        => 'solutions-section',
				'title'       => __('Solutions Section'),
				'description'   => __('Our Solutions Section'),
				'render_callback' => array( $this, 'chip_acf_block_callback'),
				'category'      => 'design',
				'icon'        => 'editor'
				// 'enqueue_assets'  => 'enqueue_product_resources_assets',
			  ));

			/**
			 *  Custom Key Insights Section
			**/
			acf_register_block(array(
				'name'        => 'key-insights',
				'title'       => __('Key Insights Section'),
				'description'   => __('Key Insights Section'),
				'render_callback' => array( $this, 'chip_acf_block_callback'),
				'category'      => 'design',
				'icon'        => 'editor',
				'enqueue_assets'  => 'enqueue_key_insight_assets',
			  ));

			/**
			 *  Custom Customize ideal reverse mortgage plans Section
			**/
			acf_register_block(array(
				'name'        => 'reverse-mortgage-plans',
				'title'       => __('Reverse mortgage plans Section'),
				'description'   => __('Reverse mortgage plans Section'),
				'render_callback' => array( $this, 'chip_acf_block_callback'),
				'category'      => 'design',
				'icon'        => 'editor'//,
				//'enqueue_assets'  => 'enqueue_key_insight_assets',
			  ));

			/**
			 *  All Documents Section
			 * Resource listing
			**/
			acf_register_block(array(
				'name'        => 'resource-listings',
				'title'       => __('All Resource Listing'),
				'description'   => __('Listing to the Resource '),
				'render_callback' => array( $this, 'chip_acf_block_callback'),
				'category'      => 'design',
				'icon'        => 'editor',
				'enqueue_assets'  => 'enqueue_resource_listings_assets'
			));

			/**
		 *  Custom block sidebar section
		**/
		acf_register_block(array(
			'name'        => 'block sidebar',
			'title'       => __('block sidebar'),
			'description'   => __('ACF Our Advantages.'),
			'render_callback' => array( $this, 'chip_acf_block_callback'),
			'category'      => 'design',
			'icon'        => 'editor',
			'enqueue_assets'  => 'enqueue_block_sidebar_assets'
		  ));

		  /**
		 *  blog slider section
		**/
		acf_register_block(array(
			'name'        => 'featured-blog-slider',
			'title'       => __('Featured blog slider'),
			'description'   => __('Featured blog slider'),
			'render_callback' => array( $this, 'chip_acf_block_callback'),
			'category'      => 'design',
			'icon'        => 'editor',
			'enqueue_assets'  => 'enqueue_block_sidebar_assets'
		  ));


		  /**
		 *  Arrow slider section
		**/
		acf_register_block(array(
			'name'        => 'featured-blog-arrow-slider',
			'title'       => __('Featured blog arrow slider'),
			'description'   => __('Featured blog arrow slider'),
			'render_callback' => array( $this, 'chip_acf_block_callback'),
			'category'      => 'design',
			'icon'        => 'editor',
			'enqueue_assets'  => 'enqueue_block_arrow_sidebar_assets'
		  ));

		/**
		 *  simple slider section
		**/
		acf_register_block(array(
			'name'        => 'featured-blog-simple-slider',
			'title'       => __('Simple slider'),
			'description'   => __('Simple slider'),
			'render_callback' => array( $this, 'chip_acf_block_callback'),
			'category'      => 'design',
			'icon'        => 'editor'
		  ));

		  /**
		 *  Arrow slider section
		**/
		acf_register_block(array(
			'name'        => 'customer-stories',
			'title'       => __('Customer stories'),
			'description'   => __('Customer stories'),
			'render_callback' => array( $this, 'chip_acf_block_callback'),
			'category'      => 'design',
			'icon'        => 'editor',
			'enqueue_assets'  => 'enqueue_block_customer_stories_assets'
		  ));

		  /**
		 *  blog section
		**/
		acf_register_block(array(
			'name'        => 'blog-section',
			'title'       => __('blog section'),
			'description'   => __('blog section'),
			'render_callback' => array( $this, 'chip_acf_block_callback'),
			'category'      => 'design',
			'icon'        => 'editor',
			'enqueue_assets'  => 'enqueue_blog_section_assets'
		  ));


		//   content-feature-post-slider
		/**
			 * content-feature-post-slider
			**/
			acf_register_block(array(
				'name'        => 'feature-post-slider',
				'title'       => __('Feature posts slider'),
				'description'   => __('Listing feature posts slider'),
				'render_callback' => array( $this, 'chip_acf_block_callback'),
				'category'      => 'design',
				'icon'        => 'editor',
				'enqueue_assets'  => 'enqueue_feature_post_slider_assets'
			));

			/**
			 * Refers to client Steps
			**/
			acf_register_block(array(
				'name'        => 'refers-to-client-steps',
				'title'       => __('Refers to client Steps'),
				'description'   => __('Listing Refers to client'),
				'render_callback' => array( $this, 'chip_acf_block_callback'),
				'category'      => 'design',
				'icon'        => 'editor',
				//'enqueue_assets'  => 'enqueue_refer_to_client_assets'
			));


		/**
		 *  55 & better page top section
		**/
		acf_register_block(array(
			'name'        => 'banner-section-fiftyfive',
			'title'       => __('Fifty Five Banner Top Section'),
			'description'   => __('Fifty Five Banner Top Section'),
			'render_callback' => array( $this, 'chip_acf_block_callback'),
			'category'      => 'design',
			'icon'        => 'editor'
		  ));

		/**
		 *  55 & better page top section
		**/


	}
	
		function chip_acf_block_callback( $block ){
			$slug = str_replace('acf/', '', $block['name']);
			if( file_exists( CHIP_TEMPLATES. "/blocks/content-{$slug}.php" ) ) {
				include( CHIP_TEMPLATES. "/blocks/content-{$slug}.php" );
			}
		}

		
	}
}
ChipACFBlocks::init();

function enqueue_banner_assets(){
	// if( has_block('banner_slider') ) {
		wp_enqueue_script(
			'banner_slick_min_js', 'https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick.min.js',
			array('jquery'), '1.8.0', true 
		);
		
		wp_enqueue_style( 'banner_slick_css', 'https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick.css', array(), '1.8.3');
		wp_enqueue_style( 'banner_slick_min_css', 'https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.5.9/slick-theme.min.css', array(), '1.5.9');
}
function enqueue_product_resources_assets(){
    wp_enqueue_style( 'product-inner-page-description-css', get_template_directory_uri()."/assets/css/product-inner-page.css" );
}


//enqueue_feature_post_slider_assets
function enqueue_feature_post_slider_assets(){
    wp_enqueue_style( 'product-feature-post-slider-assets-css', get_template_directory_uri()."/assets/css/feature_post_slider_assets.css" );
	wp_enqueue_script( 'slick-custom-script',  get_template_directory_uri() . '/assets/js/custom-feature-post-slick.js', array( 'jquery' ), time() );
	wp_enqueue_script(
		'banner_slick_min_js', 'https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick.min.js',
		array('jquery'), '1.8.1', true 
	);
	wp_enqueue_style( 'banner_slick_css', 'https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick.css', array(), '1.8.2');
	wp_enqueue_style( 'banner_slick_min_css', 'https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.5.9/slick-theme.min.css', array(), '1.5.9');

	// enqueue_stories_assets
}


function enqueue_rates_assets() {
	// Check if ACF function exists
	if (function_exists('acf_register_block')) {
		
		$time=time();
		wp_enqueue_script('jquery', 'https://ajax.googleapis.com/ajax/libs/jquery/3.1.1/jquery.min.js', array(), null, true);
		wp_enqueue_script( 'rates_api_ajax-script', plugins_url( '/rates-api/inc/shortcodes_views/scripts.js'  ), array( 'jquery' ), $time );
		wp_localize_script( 'rates_api_ajax-script', 'my_ajax_object', array( 'ajax_url' => admin_url( 'admin-ajax.php' ) ) );

	}
}


function enqueue_stories_assets() {
	// Check if ACF function exists
	if (function_exists('acf_register_block')) {		
		wp_enqueue_script( 'slick-custom-script',  get_template_directory_uri() . '/assets/js/custom-slick.js', array( 'jquery' ), time() );
	}
}

function enqueue_key_insight_assets(){
	if (function_exists('acf_register_block')) {	
		wp_enqueue_style( 'insight-custom-style-css', get_template_directory_uri()."/assets/css/insight-custom-style.css" );
	}
}

function enqueue_block_sidebar_assets(){
	if (function_exists('acf_register_block')) {
		 	
		wp_enqueue_style( 'block-sidebar-css', get_template_directory_uri()."/assets/css/block-sidebar.css",array(), time());
	}
}

//enqueue_block_customer_stories_assets
function enqueue_block_customer_stories_assets(){
	if (function_exists('acf_register_block')) {		 	
		wp_enqueue_style( 'customer-stories-sidebar-css', get_template_directory_uri()."/assets/css/block-customer-stories.css",array(), time());
	}
}

function enqueue_block_arrow_sidebar_assets(){
	if (function_exists('acf_register_block')) {
		 	
		wp_enqueue_style( 'block-arrow-sidebar-css', get_template_directory_uri()."/assets/css/block-arrow-sidebar.css",array(), time());
	}
}

function enqueue_blog_section_assets(){
	if (function_exists('acf_register_block')) {	
		wp_enqueue_script( 'blog-section', get_template_directory_uri()."/assets/js/blog-section.js", array( 'jquery' ), time()  );
	}
}
function enqueue_resource_listings_assets(){
	if (function_exists('acf_register_block')) {	
		wp_enqueue_script( 'resource-listings-script',  get_template_directory_uri() . '/assets/js/resource-listings.js', array( 'jquery' ), time() );
	}
}

function enqueue_case_study_assets(){
	if (function_exists('acf_register_block')) {	
		wp_enqueue_style( 'case-studies-style-css', get_template_directory_uri()."/assets/css/case-studies-style.css" );
		wp_enqueue_script( 'slick-custom-script',  get_template_directory_uri() . '/assets/js/custom-slick.js', array( 'jquery' ), time() );
	}
}

function enqueue_partners_logos_sections_assets(){
	if (function_exists('acf_register_block')) {
	}
}

function enqueue_quick_cal_assets(){
	if (function_exists('acf_register_block')) {	
		// wp_enqueue_style( 'case-studies-style-css', get_template_directory_uri()."/assets/css/case-studies-style.css" );
		wp_enqueue_script( 'quick-calculator-script',  get_template_directory_uri() . '/assets/js/quick-calculator-script.js', array( 'jquery' ), time() );
	}
}