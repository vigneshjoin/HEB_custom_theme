<?php

defined('ABSPATH') or die('You don\'t have access to this file');
if( !class_exists( 'ChipadvisorChipmax' ) ){
	/**
	 * 
	 */
	class ChipadvisorChipmax
	{
		protected static $_instance = null;

		public static function init(){
			if( ! self::$_instance instanceof ChipadvisorChipmax ){
				self::$_instance = new ChipadvisorChipmax();
			}
			return self::$_instance;
		}

		function __construct()
		{
			add_shortcode( 'chipadvisor_chipmax', array( $this, 'shortcode_callback' ) );
		}

		function shortcode_callback( $atts, $content = "" ){
			ob_start();
			require RATES_DIR_URI . 'inc/shortcodes_views/chipadvisor_chipmax.php';
			$content = ob_get_clean();
			//ob_clean();
			return $content;
		}
	}

	ChipadvisorChipmax::init();
}