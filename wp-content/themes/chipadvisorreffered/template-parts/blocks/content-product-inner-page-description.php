<?php
/**
 * Block Name: Product Inner page Description
 */
$product_logo = get_field('product_logo');
$product_content = get_field('product_content');

$html = '';

if ($product_content) {
    $product_description = $product_content['product_description'];
    $list_title = $product_content['list_title'];
    $advantages = $product_content['advantages'];

    // Start section
    $html .= '<section class="product-inner">';
        // Start container
        $html .= '<div class="container">';
            // Start row
            $html .= '<div class="row">';
                // Start product logo column
                if ($product_logo) {
                    $html .= '<div class="col-md-3 mt-5">';
                        // Start product logo div
                        $html .= '<div class="product-logo">';
                            $html .= '<img decoding="async" src="' . $product_logo . '" alt="Product Logo">';
                        $html .= '</div>'; // End product logo div
                        $html .= '</div>'; // End product logo column
                    }

                // Start product description column

                if ($product_logo) 
                    $html .= '<div class="col-md-9 mt-5">';

                else
                    $html .= '<div class="col-md-12 mt-5">';

                    // Start product description div
                    $html .= '<div class="product-description">';
                        if ($product_description) {
                            // Product description content
                            $html .= '<p class="content">' . $product_description . '</p>';
                        }
                        if ($list_title) {
                            // List title content
                            $html .= '<div class="list-title">';
                                $html .= '<h2><strong>' . $list_title . '</strong></h2>';
                            $html .= '</div>';
                        }
                        if ($advantages) {
                            // Advantages content
                            $html .= '<div class="advantages">';
                                $html .= '<p>' . $advantages . '</p>';
                            $html .= '</div>';
                        }
                    $html .= '</div>'; // End product description div
                $html .= '</div>'; // End product description column
            $html .= '</div>'; // End row
        $html .= '</div>'; // End container
    $html .= '</section>'; // End section
}

echo $html;
?>
