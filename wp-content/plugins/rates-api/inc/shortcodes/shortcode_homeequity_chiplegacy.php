<?php

defined('ABSPATH') or die('You don\'t have access to this file');
if( !class_exists( 'HomeequityChiplegacy' ) ){
	/**
	 * 
	 */
	class HomeequityChiplegacy
	{
		protected static $_instance = null;

		public static function init(){
			if( ! self::$_instance instanceof HomeequityChiplegacy ){
				self::$_instance = new HomeequityChiplegacy();
			}
			return self::$_instance;
		}

		function __construct()
		{
			add_shortcode( 'homeequity_chiplegacy', array( $this, 'shortcode_callback' ) );
		}

		function shortcode_callback( $atts, $content = "" ){
			ob_start();
			require RATES_DIR_URI . 'inc/shortcodes_views/homeequity_chiplegacy.php';
			$content = ob_get_contents();
			ob_clean();
			return $content;
		}
	}

	HomeequityChiplegacy::init();
}