<?php

defined('ABSPATH') or die('You don\'t have access to this file');
if( !class_exists( 'ChipadvisorIncomeAdvantage' ) ){
	/**
	 * 
	 */
	class ChipadvisorIncomeAdvantage
	{
		protected static $_instance = null;

		public static function init(){
			if( ! self::$_instance instanceof ChipadvisorIncomeAdvantage ){
				self::$_instance = new ChipadvisorIncomeAdvantage();
			}
			return self::$_instance;
		}

		function __construct()
		{
			add_shortcode( 'chipadvisor_incomeadvantage', array( $this, 'shortcode_callback' ) );
		}

		function shortcode_callback( $atts, $content = "" ){
			ob_start();
			require RATES_DIR_URI . 'inc/shortcodes_views/chipadvisor_incomeadvantage.php';
			$content = ob_get_clean();
			//ob_clean();
			return $content;
		}
	}

	ChipadvisorIncomeAdvantage::init();
}