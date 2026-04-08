<?php

defined('ABSPATH') or die('You don\'t have access to this file');
if( !class_exists( 'BanqueAdditionalFunds' ) ){
	/**
	 * 
	 */
	class BanqueAdditionalFunds
	{
		protected static $_instance = null;

		public static function init(){
			if( ! self::$_instance instanceof BanqueAdditionalFunds ){
				self::$_instance = new BanqueAdditionalFunds();
			}
			return self::$_instance;
		}

		function __construct()
		{
			add_shortcode( 'banque_additional_funds', array( $this, 'shortcode_callback' ) );
		}

		function shortcode_callback( $atts, $content = "" ){
			ob_start();
			require RATES_DIR_URI . 'inc/shortcodes_views/banque_additional_funds.php';
			$content = ob_get_contents();
			ob_clean();
			return $content;
		}
	}

	BanqueAdditionalFunds::init();
}