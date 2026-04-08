<?php

/**
 * Template Name: BDM Page
 * Template for displaying BDM (Business Development Manager) Page
 *
 * @package SKT Insurance
 */

get_header(); ?>

<div class="main-content">
    <section class="bdm-search-section blue-gray-bg">
        <div class="container">
            <div class="bdm-section">
                <!-- Get the field values for BDM form -->
                <?php
                // Retrieve field values
                $form_title = get_field('form_title');
                $form_description = get_field('form_description');
                ?>
                <div class="bdm-text-column">
                    <?php if ($form_title) { ?>
                        <div class="bdm-form-heading">
                            <h1><?php echo $form_title; ?></h1>
                        </div>
                    <?php } ?>
                    <?php if ($form_description) { ?>
                        <div class="bdm-form-description">
                            <p><?php echo $form_description; ?></p>
                        </div>
                    <?php } ?>
                </div>
                <!-- BDM page search form -->
                <?php
                // Retrieve categories
                $terms_with_order = get_terms(array(
                    'taxonomy' =>'focus-area-bdm',
                    'hide_empty' => false, // Change to true if you want to hide empty terms
                    'meta_key' => 'order_no',
                    'orderby' => 'meta_value_num',
                    'order' => 'ASC',
                    'meta_query' => array(
                        array(
                            'key' => 'order_no',
                            'value' => '',
                            'compare' => '!='
                        )
                    )
                ));
            
                // Get terms without order_no
                $terms_without_order = get_terms(array(
                    'taxonomy' =>  'focus-area-bdm',
                    'hide_empty' => false, // Change to true if you want to hide empty terms
                    'meta_query' => array(
                        'relation' => 'OR',
                        array(
                            'key' => 'order_no',
                            'compare' => 'NOT EXISTS'
                        ),
                        array(
                            'key' => 'order_no',
                            'value' => '',
                            'compare' => '='
                        )
                    )
                ));
            
                // Merge terms: ordered terms first, then unordered
                $ordered_terms = array_merge($terms_with_order, $terms_without_order);
                ?>
                <div class="custom-search-form">
                    <form id="search-form" method="post">
                        <div class="input-set search-group">
                            <label class="form-label">Your office postal code</label>
                            <input type="text" maxlength="7" class="form-control" id="postal-code" name="postal_code" placeholder="Enter Postal Code" oninput="this.value = this.value.toUpperCase(); addSpace(this);">
                            <label id="postal-code-error" class="error" for="postal-code" style="display: none;"></label>

                        </div>
                        <div class="input-set search-group">
                            <label class="form-label">Channel</label>
                            <select name="category" id="category" class="form-control form-select pointer-cursor" for="category" >
                                <option value="" selected>Select Category</option>
                                <?php
                                // Output options for categories
                                foreach ($ordered_terms as $category) { ?>
                                    <option value="<?php echo $category->slug; ?>"><?php echo $category->name; ?></option>
                                <?php }
                                ?>
                            </select>
                        </div>
                        <div class="search-submit"><button type="submit" class="primary" id="search-button">Search</button></div>

                    </form>
                    <label id="error-message" class="error" for="name"></label>
              </div>
                <div id="loader"><div class="loader"></div></div>
                <div class="bdm-posts">
                <!-- Display search results here -->
                </div>
            </div>
        </div>
    </section>

    <?php
    // Display the page content
    the_content();
    ?>
</div>

<?php get_footer(); ?>

