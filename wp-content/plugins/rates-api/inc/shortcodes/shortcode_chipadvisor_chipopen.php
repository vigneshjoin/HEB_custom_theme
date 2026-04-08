<?php

defined('ABSPATH') or die('You don\'t have access to this file');
if( !class_exists( 'ChipadvisorChipopen' ) ){
	/**
	 * 
	 */
	class ChipadvisorChipopen
	{
		protected static $_instance = null;

		public static function init(){
			if( ! self::$_instance instanceof ChipadvisorChipopen ){
				self::$_instance = new ChipadvisorChipopen();
			}
			return self::$_instance;
		}

		function __construct()
		{
			add_shortcode( 'chipadvisor_chipopen', array( $this, 'shortcode_callback' ) );
		}

		function shortcode_callback( $atts, $content = "" ){
			ob_start();
			require RATES_DIR_URI . 'inc/shortcodes_views/chipadvisor_chipopen.php';
			$content = ob_get_clean();
			//ob_clean();
			return $content;
		}
	}

	ChipadvisorChipopen::init();
}