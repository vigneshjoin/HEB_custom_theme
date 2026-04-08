<?php

defined('ABSPATH') or die('You don\'t have access to this file');
if( !class_exists( 'HomeequityChipmax' ) ){
	/**
	 * 
	 */
	class HomeequityChipmax
	{
		protected static $_instance = null;

		public static function init(){
			if( ! self::$_instance instanceof HomeequityChipmax ){
				self::$_instance = new HomeequityChipmax();
			}
			return self::$_instance;
		}

		function __construct()
		{
			add_shortcode( 'homeequity_chipmax', array( $this, 'shortcode_callback' ) );
		}

		function shortcode_callback( $atts, $content = "" ){
			ob_start();
			require RATES_DIR_URI . 'inc/shortcodes_views/homeequity_chipmax.php';
			$content = ob_get_contents();
			ob_clean();
			return $content;
		}
	}

	HomeequityChipmax::init();
}