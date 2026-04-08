<?php

defined('ABSPATH') or die('You don\'t have access to this file');
if( !class_exists( 'HomeequityReverseMorgage' ) ){
	/**
	 * 
	 */
	class HomeequityReverseMorgage
	{
		protected static $_instance = null;

		public static function init(){
			if( ! self::$_instance instanceof HomeequityReverseMorgage ){
				self::$_instance = new HomeequityReverseMorgage();
			}
			return self::$_instance;
		}

		function __construct()
		{
			add_shortcode( 'homeequity_reversemortgage', array( $this, 'shortcode_callback' ) );
		}

		function shortcode_callback( $atts, $content = "" ){
			ob_start();
			require RATES_DIR_URI . 'inc/shortcodes_views/homeequity_reversemortgage.php';
			$content = ob_get_contents();
			ob_clean();
			return $content;
		}
	}

	HomeequityReverseMorgage::init();
}