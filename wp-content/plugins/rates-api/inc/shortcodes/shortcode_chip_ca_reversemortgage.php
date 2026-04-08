<?php

defined('ABSPATH') or die('You don\'t have access to this file');
if( !class_exists( 'ChipReverseMorgage' ) ){
	/**
	 * 
	 */
	class ChipReverseMorgage
	{
		protected static $_instance = null;

		public static function init(){
			if( ! self::$_instance instanceof ChipReverseMorgage ){
				self::$_instance = new ChipReverseMorgage();
			}
			return self::$_instance;
		}

		function __construct()
		{
			add_shortcode( 'chipca_reversemortgage', array( $this, 'shortcode_callback' ) );
		}

		function shortcode_callback( $atts, $content = "" ){
			ob_start();
			require RATES_DIR_URI . 'inc/shortcodes_views/chipca_reversemortgage.php';
			$content = ob_get_contents();
			ob_clean();
			return $content;
		}
	}

	ChipReverseMorgage::init();
}