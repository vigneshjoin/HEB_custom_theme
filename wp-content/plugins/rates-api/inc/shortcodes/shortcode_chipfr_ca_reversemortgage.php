<?php

defined('ABSPATH') or die('You don\'t have access to this file');
if( !class_exists( 'ChipReverseMorgageFR' ) ){
	/**
	 * 
	 */
	class ChipReverseMorgageFR
	{
		protected static $_instance = null;

		public static function init(){
			if( ! self::$_instance instanceof ChipReverseMorgageFR ){
				self::$_instance = new ChipReverseMorgageFR();
			}
			return self::$_instance;
		}

		function __construct()
		{
			add_shortcode( 'chipcafr_reversemortgage', array( $this, 'shortcode_callback' ) );
		}

		function shortcode_callback( $atts, $content = "" ){
			ob_start();
			require RATES_DIR_URI . 'inc/shortcodes_views/chipcafr_reversemortgage.php';
			$content = ob_get_contents();
			ob_clean();
			return $content;
		}
	}

	ChipReverseMorgageFR::init();
}