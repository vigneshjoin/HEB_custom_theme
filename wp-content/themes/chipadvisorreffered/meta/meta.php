<?php 

// BDM custom post type function

// BDM custom post type function
    function bdm_posttype()
    {
        register_post_type( 'bdms',
            array(
                'labels' 				=> array(
                    'name' 				=> __( 'Bdm' ),
                    'add_new' 			=> __( 'Add New Bdm' ),
                    'add_new_item' 		=> __( 'Add New Bdm' ),
                    'edit_item' 		=> __( 'Edit Bdm' ),
                    'new_item' 			=> __( 'Add New Bdm' ),
                    'view_item' 		=> __( 'View Bdm' ),
                    'search_items' 		=> __( 'Search Bdm' ),
                    'not_found' 		=> __( 'No Bdm found' ),
                    'not_found_in_trash'=> __( 'No Bdm found in trash' )
                ),
                'public' 			=> true,
                'has_archive' 		=> true,
                'supports' 			=> array( 'title', 'author','thumbnail'),
                'capability_type' 	=> 'post',
                'rewrite' 			=> array("slug" => "bdms")
            )	
        );


        register_taxonomy(
            'bdm_category',
            'bdms',
            array(
                'label'         => __( 'Category' ),
                'rewrite'       => array( 'slug' => 'bdm_category' ),
                'hierarchical'  => true,
                'query_var'     => true,
                'show_admin_column' => true,
            )
        );

        register_taxonomy(
            'focus_area_bdm',
            'bdms',
            array(
                'label'         => __( 'Focus Area' ),
                'rewrite'       => array( 'slug' => 'focus_area_bdm' ),
                'hierarchical'  => true,
                'query_var'     => true,
                'show_admin_column' => true,
            )
        );


    }
    add_action('init', 'bdm_posttype', 0 );

    // Start BDM categories add edit manage
    function bdm_category_add_form_fields() {
        ?>
        <div class="form-field">
            <label for="order_field">Order</label>
            <input type="text" name="order_field" id="order_field" />
        </div>
        <?php
    }
    add_action('bdm_category_add_form_fields', 'bdm_category_add_form_fields');

    function bdm_category_edit_form_fields($term) {
        $order_field = get_term_meta($term->term_id, 'order_field', true);
        ?>
        <tr class="form-field">
            <th scope="row"><label for="order_field">Order</label></th>
            <td>
                <input type="text" name="order_field" id="order_field" value="<?php echo esc_attr($order_field); ?>" />
            </td>
        </tr>
        <?php
    }
    add_action('bdm_category_edit_form_fields', 'bdm_category_edit_form_fields');


    function save_bdm_category_order_fields($term_id) {
        if (isset($_POST['order_field'])) {
            $order_field = sanitize_text_field($_POST['order_field']);
            update_term_meta($term_id, 'order_field', $order_field);
        }
    }
    add_action('edited_bdm_category', 'save_bdm_category_order_fields');



    // Hook to add custom column to custom category taxonomy
    add_filter('manage_edit-bdm_category_columns', 'add_custom_column_to_bdm_category');

    function add_custom_column_to_bdm_category($columns) {
        // Add a new column with a custom heading
        $columns['order_field'] = 'Order';
        return $columns;
    }

    // Hook to display data in the custom column
    add_action('manage_bdm_category_custom_column', 'display_custom_column_data', 10, 3);

    // Custom field for useing ordering the column
    function display_custom_column_data($deprecated, $column_name, $term_id) {
        // Check if the column is the custom column
        if ($column_name === 'order_field') {
            // Get and display your custom data
            $custom_data = get_term_meta($term_id, 'order_field', true);
            echo esc_html($custom_data);
        }
    }
    // End BDM categories add edit manage

    // Start focus Area add edit manage
    function focus_area_bdm_add_form_field() {
        ?>
        <div class="form-field">
            <label for="order_field">Order</label>
            <input type="text" name="order_field" id="order_field" />
        </div>
        <?php
    }
    add_action('focus_area_bdm_add_form_fields', 'focus_area_bdm_add_form_field');


    function focus_area_bdm_edit_form_field($term) {
        $order_field = get_term_meta($term->term_id, 'order_field', true);
        ?>
        <tr class="form-field">
            <th scope="row"><label for="order_field">Order</label></th>
            <td>
                <input type="text" name="order_field" id="order_field" value="<?php echo esc_attr($order_field); ?>" />
            </td>
        </tr>
        <?php
    }
    add_action('focus_area_bdm_edit_form_fields', 'focus_area_bdm_edit_form_field');


    function save_focus_area_bdm_order_fields($term_id) {
        if (isset($_POST['order_field'])) {
            $order_field = sanitize_text_field($_POST['order_field']);
            update_term_meta($term_id, 'order_field', $order_field);
        }
    }
    add_action('edited_focus_area_bdm', 'save_focus_area_bdm_order_fields');



    // Hook to add custom column to custom category taxonomy
    add_filter('manage_edit-focus_area_bdm_columns', 'add_custom_column_to_focus_area_bdm');

    function add_custom_column_to_focus_area_bdm($columns) {
        // Add a new column with a custom heading
        $columns['order_field'] = 'Order';
        return $columns;
    }

    // Hook to display data in the custom column
    add_action('manage_focus_area_bdm_custom_column', 'display_custom_column_data_focus_area', 10, 3);

    // Custom field for useing ordering the column
    function display_custom_column_data_focus_area($deprecated, $column_name, $term_id) {
        // Check if the column is the custom column
        if ($column_name === 'order_field') {
            // Get and display your custom data
            $custom_data = get_term_meta($term_id, 'order_field', true);
            echo esc_html($custom_data);
        }
    }
    // End focus Area add edit manage


// End


// For Accordions
    add_action( 'cmb2_admin_init', 'register_accordion_metabox' );
    function register_accordion_metabox() {
        $prefix = 'accordion_';
        $cmb = new_cmb2_box( array(
            'id'           => 'metabox',
            'title'        => esc_html__( 'Accordions', 'cmb2' ),
            'object_types' => array( 'page', ), // Post type
            'show_on'      => array( 'key'   => 'page-template',
                                    'value' => array('template-chip-reverse-mortgage.php','template-income-advantage.php','template-chip-max.php','template-chip-open.php','template-working-with-us.php') 
                                    ),
            'context'      => 'normal',
            'priority'     => 'high',
            'show_names'   => true
        ) );
        $group_field_one = $cmb->add_field( array(
            'id'          => $prefix.'repeat_group_one',
            'type'        => 'group',
            'options'     => array( 'group_title'    => __( 'Question {#}', 'cmb2' ),
                                    'add_button'     => __( 'Add Another Accordion', 'cmb2' ),
                                    'remove_button'  => __( 'Remove Accordion', 'cmb2' ),
                                    'sortable'       => true,
                                    'closed'         => true,
                                    'remove_confirm' => esc_html__( 'Are you sure you want to remove?', 'cmb2' ),
                                ),
        ) );
        $cmb->add_group_field( $group_field_one, array(
                                    'name' => 'Question',
                                    'id'   => 'acco_ques',
                                    'type' => 'text',
                                ) 
                            );
        $cmb->add_group_field( $group_field_one, array(
                                    'name'  => 'Answer',
                                    'id'    => 'acco_ans',
                                    'type'  => 'textarea',
                                ) 
                            );
    }
// End



// Resources custom post type function
    function resource() {
        register_post_type( 'resource',
            array(
                'labels' 				=> array(
                    'name' 				=> __( 'Resource' ),
                    'add_new' 			=> __( 'Add New Resource' ),
                    'add_new_item' 		=> __( 'Add New Resource' ),
                    'edit_item' 		=> __( 'Edit Resource' ),
                    'new_item' 			=> __( 'Add New Resource' ),
                    'view_item' 		=> __( 'View Resource' ),
                    'search_items' 		=> __( 'Search Resource' ),
                    'not_found' 		=> __( 'No Resource found' ),
                    'not_found_in_trash'=> __( 'No Resource found in trash' )
                ),
                'public' 			=> true,
                'has_archive' 		=> true,
                'supports' 			=> array( 'title', 'author','thumbnail', 'page-attributes'),
                'capability_type' 	=> 'post',
                'rewrite' 			=> array("slug" => "download", 'with_front' => false),
                'has_archive' => true
            )	
        );
        register_taxonomy(
            'resource_category',
            'resource',
            array(
                'label'         => __( 'Resource Category' ),
                'rewrite'       => array( 'slug' => 'resource_category' ),
                'hierarchical'  => true,
                'query_var'     => true,
                'show_admin_column' => true,
            )
        );

        //template-resource-pdf-view.php

    }
    add_action( 'init', 'resource' );

    function custom_post_type_template_meta_box() {
        add_meta_box(
            'resource_meta_box',
            __('Page Template', 'your-text-domain'),
            'custom_post_type_template_meta_box_content',
            'resource', // Replace 'your_custom_post_type' with your actual custom post type slug
            'side',
            'default'
        );
    }
    add_action('add_meta_boxes', 'custom_post_type_template_meta_box');

    function custom_post_type_template_meta_box_content($post) {
        $template = get_post_meta($post->ID, 'resource_template', true);
        ?>
        <label for="resource_template">
            <?php _e('Select Template:', 'your-text-domain'); ?>
            <select name="resource_template" id="resource_template">
                <option value="template-resource-pdf-view.php">Default Template</option>
                <!-- <option value="template-one" <?php selected($template, 'template-one'); ?>>Template One</option> -->
                <!-- <option value="template-two" <?php selected($template, 'template-two'); ?>>Template Two</option> -->
                <!-- Add more template options as needed -->
            </select>
        </label>
        <?php
    }

    function save_resource_template_meta_box($post_id) {
        if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) {
            return;
        }

        if (isset($_POST['resource_template'])) {
            update_post_meta($post_id, 'resource_template', sanitize_text_field($_POST['resource_template']));
        }
    }
    add_action('save_post', 'save_resource_template_meta_box');

// End

    
    