<?php

defined('ABSPATH') or die('You don\'t have access to this file');
if( !class_exists( 'ChipadvisorHomeBridge' ) ){
	/**
	 * 
	 */
	class ChipadvisorHomeBridge
	{
		protected static $_instance = null;

		public static function init(){
			if( ! self::$_instance instanceof ChipadvisorHomeBridge ){
				self::$_instance = new ChipadvisorHomeBridge();
			}
			return self::$_instance;
		}

		function __construct()
		{
			add_shortcode( 'chipadvisor_homebridge', array( $this, 'shortcode_callback' ) );
		}

		function shortcode_callback( $atts, $content = "" ){
			ob_start();
			$atts	=	shortcode_atts(
							array(
								'type' => '',
							), $atts);
            $page_type	=	$atts['type'];

			require RATES_DIR_URI . 'inc/shortcodes_views/chipadvisor_homebridge.php';
			$content = ob_get_clean();
			//ob_clean();
			return $content;
		}
	}

	ChipadvisorHomeBridge::init();
}