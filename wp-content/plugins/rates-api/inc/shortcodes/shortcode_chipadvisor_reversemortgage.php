<?php

defined('ABSPATH') or die('You don\'t have access to this file');
if( !class_exists( 'ChipadvisorReverseMorgage' ) ){
	/**
	 * 
	 */
	class ChipadvisorReverseMorgage
	{
		protected static $_instance = null;

		public static function init(){
			if( ! self::$_instance instanceof ChipadvisorReverseMorgage ){
				self::$_instance = new ChipadvisorReverseMorgage();
			}
			return self::$_instance;
		}

		function __construct()
		{
			add_shortcode( 'chipadvisor_reversemortgage', array( $this, 'shortcode_callback' ) );
		}

		function shortcode_callback( $atts, $content = "" ){
			ob_start();
			require RATES_DIR_URI . 'inc/shortcodes_views/chipadvisor_reversemortgage.php';
			$content = ob_get_clean();
			//ob_clean();
			return $content;
		}
	}

	ChipadvisorReverseMorgage::init();
}