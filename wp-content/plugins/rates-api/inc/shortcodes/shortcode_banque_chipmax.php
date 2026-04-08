<?php

defined('ABSPATH') or die('You don\'t have access to this file');
if( !class_exists( 'BanqueChipmax' ) ){
	/**
	 * 
	 */
	class BanqueChipmax
	{
		protected static $_instance = null;

		public static function init(){
			if( ! self::$_instance instanceof BanqueChipmax ){
				self::$_instance = new BanqueChipmax();
			}
			return self::$_instance;
		}

		function __construct()
		{
			add_shortcode( 'banque_chipmax', array( $this, 'shortcode_callback' ) );
		}

		function shortcode_callback( $atts, $content = "" ){
			ob_start();
			require RATES_DIR_URI . 'inc/shortcodes_views/banque_chipmax.php';
			$content = ob_get_contents();
			ob_clean();
			return $content;
		}
	}

	BanqueChipmax::init();
}