<?php

defined('ABSPATH') or die('You don\'t have access to this file');
if( !class_exists( 'HomeequityIncomeadvantage' ) ){
	/**
	 * 
	 */
	class HomeequityIncomeadvantage
	{
		protected static $_instance = null;

		public static function init(){
			if( ! self::$_instance instanceof HomeequityIncomeadvantage ){
				self::$_instance = new HomeequityIncomeadvantage();
			}
			return self::$_instance;
		}

		function __construct()
		{
			add_shortcode( 'homeequity_incomeadvantage', array( $this, 'shortcode_callback' ) );
		}

		function shortcode_callback( $atts, $content = "" ){
			ob_start();
			require RATES_DIR_URI . 'inc/shortcodes_views/homeequity_incomeadvantage.php';
			$content = ob_get_contents();
			ob_clean();
			return $content;
		}
	}

	HomeequityIncomeadvantage::init();
}