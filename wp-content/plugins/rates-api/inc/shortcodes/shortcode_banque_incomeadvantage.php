<?php

defined('ABSPATH') or die('You don\'t have access to this file');
if( !class_exists( 'BanqueIncomeadvantage' ) ){
	/**
	 * 
	 */
	class BanqueIncomeadvantage
	{
		protected static $_instance = null;

		public static function init(){
			if( ! self::$_instance instanceof BanqueIncomeadvantage ){
				self::$_instance = new BanqueIncomeadvantage();
			}
			return self::$_instance;
		}

		function __construct()
		{
			add_shortcode( 'banque_incomeadvantage', array( $this, 'shortcode_callback' ) );
		}

		function shortcode_callback( $atts, $content = "" ){
			ob_start();
			require RATES_DIR_URI . 'inc/shortcodes_views/banque_incomeadvantage.php';
			$content = ob_get_contents();
			ob_clean();
			return $content;
		}
	}

	BanqueIncomeadvantage::init();
}