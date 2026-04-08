<?php

defined('ABSPATH') or die('You don\'t have access to this file');
if( !class_exists( 'HomeequityAdditionalFunds' ) ){
	/**
	 * 
	 */
	class HomeequityAdditionalFunds
	{
		protected static $_instance = null;

		public static function init(){
			if( ! self::$_instance instanceof HomeequityAdditionalFunds ){
				self::$_instance = new HomeequityAdditionalFunds();
			}
			return self::$_instance;
		}

		function __construct()
		{
			add_shortcode( 'homeequity_additional_funds', array( $this, 'shortcode_callback' ) );
		}

		function shortcode_callback( $atts, $content = "" ){
			ob_start();
			require RATES_DIR_URI . 'inc/shortcodes_views/homeequity_additional_funds.php';
			$content = ob_get_contents();
			ob_clean();
			return $content;
		}
	}

	HomeequityAdditionalFunds::init();
}