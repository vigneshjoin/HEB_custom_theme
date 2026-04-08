<?php

// Add custom meta box
function add_expert_sales_meta_box() {
    global $post;
    $template_file = get_post_meta($post->ID, '_wp_page_template', true);
    if ($template_file == 'fi-templates/template-fi-calculator.php') {
        add_meta_box(
            'expert_sales_meta_box', // ID
            'Setup', // Title
            'display_expert_sales_form', // Callback function
            'page', // Post type
            'normal', // Context
            'high' // Priority
        );
    }
}
add_action('add_meta_boxes', 'add_expert_sales_meta_box');

// Show custom meta box content for Expert Sales
function display_expert_sales_form($post) {
    $expert_sales_meta_value = get_post_meta($post->ID, 'enable_expert_sales_form', true);
    $stay_inform_meta_value = get_post_meta($post->ID, 'enable_stay_inform_form', true);
    $stay_inform_CTA_text = get_post_meta($post->ID, 'stay_inform_CTA_text', true);
    $step_1_EHV_hints = get_post_meta($post->ID, 'step_1_EHV_hints', true);
    $step_3_hints = get_post_meta($post->ID, 'step_3_hints', true);
    $step1_title = get_post_meta($post->ID, 'step1_title', true);
    $step2_title = get_post_meta($post->ID, 'step2_title', true);
    $step3_title = get_post_meta($post->ID, 'step3_title', true);
    $step4_title = get_post_meta($post->ID, 'step4_title', true);
    ?>
    <input type="hidden" name="expert_sales_meta_box_nonce" value="<?php echo wp_create_nonce(basename(__FILE__)); ?>">
    <p>
        <input type="checkbox" name="expert_sales_meta" id="expert_sales_meta" value="1" <?php checked($expert_sales_meta_value, '1'); ?>>
        <label for="expert_sales_meta">Expert Sale:</label>
    </p>
    <p>
        <input type="checkbox" name="stay_inform_meta" id="stay_inform_meta" value="1" <?php checked($stay_inform_meta_value, '1'); ?>>
        <label for="stay_inform_meta">Stay Informed:</label>
    </p>
    <p>
        <label for="stay_inform_CTA_text">Stay Informed CTA Text:</label>
        <input type="text" name="stay_inform_CTA_text" id="stay_inform_CTA_text" value="<?php echo esc_attr($stay_inform_CTA_text); ?>" size="30">
    </p>

    <p>
        <label for="step_1_EHV_hints">Step 1 Estimated Home Value hints Text:</label>
        <input type="text" name="step_1_EHV_hints" id="step_1_EHV_hints" value="<?php echo esc_attr($step_1_EHV_hints); ?>">
    </p>

    <p>
        <label for="step_3_hints">Step 3 hints Text:</label>
        <input type="text" name="step_3_hints" id="step_3_hints" value="<?php echo esc_attr($step_3_hints); ?>">
    </p>

    <div id="steps-accordion">
        <?php
        $steps = array(
            'step1_title' => 'Step 1 Title:',
            'step2_title' => 'Step 2 Title:',
            'step3_title' => 'Step 3 Title:',
            'step4_title' => 'Step 4 Title:'
        );

        foreach ($steps as $key => $label) {
            $value = get_post_meta($post->ID, $key, true);
            ?>
            <div>
                <p>
                    <label for="<?php echo $key; ?>"><?php echo $label; ?></label>
                    <input type="text" name="<?php echo $key; ?>" id="<?php echo $key; ?>" value="<?php echo esc_attr($value); ?>" size="30">
                </p>
            </div>
            <?php
        }
        ?>
    </div>
    
    <?php
}

// Save custom meta box data
function save_expert_sales_meta_box($post_id) {
    // Verify nonce
    if (!isset($_POST['expert_sales_meta_box_nonce']) || !wp_verify_nonce($_POST['expert_sales_meta_box_nonce'], basename(__FILE__))) {
        return $post_id;
    }
    // Check autosave
    if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) {
        return $post_id;
    }
    // Check permissions
    if ('page' == $_POST['post_type']) {
        if (!current_user_can('edit_page', $post_id)) {
            return $post_id;
        }
    } elseif (!current_user_can('edit_post', $post_id)) {
        return $post_id;
    }

    // Save data for Expert Sales
    $new_expert_sales_meta_value = (isset($_POST['expert_sales_meta']) && $_POST['expert_sales_meta'] == '1') ? '1' : '';
    update_post_meta($post_id, 'enable_expert_sales_form', $new_expert_sales_meta_value);

    // Save data for Stay Informed
    $new_stay_inform_meta_value = (isset($_POST['stay_inform_meta']) && $_POST['stay_inform_meta'] == '1') ? '1' : '';
    update_post_meta($post_id, 'enable_stay_inform_form', $new_stay_inform_meta_value);

    // Save data for Stay Informed CTA Text
    $new_stay_inform_CTA_text = isset($_POST['stay_inform_CTA_text']) ? sanitize_text_field($_POST['stay_inform_CTA_text']) : '';
    update_post_meta($post_id, 'stay_inform_CTA_text', $new_stay_inform_CTA_text);

    $step_1_EHV_hints = isset($_POST['step_1_EHV_hints']) ? sanitize_text_field($_POST['step_1_EHV_hints']) : '';
    update_post_meta($post_id, 'step_1_EHV_hints', $step_1_EHV_hints);

    $step_3_hints = isset($_POST['step_3_hints']) ? sanitize_text_field($_POST['step_3_hints']) : '';
    update_post_meta($post_id, 'step_3_hints', $step_3_hints);

    // Save data for Step Titles
    $steps = array('step1_title', 'step2_title', 'step3_title', 'step4_title');
    foreach ($steps as $step) {
        $new_value = isset($_POST[$step]) ? sanitize_text_field($_POST[$step]) : '';
        update_post_meta($post_id, $step, $new_value);
    }

}
add_action('save_post', 'save_expert_sales_meta_box');
?>
