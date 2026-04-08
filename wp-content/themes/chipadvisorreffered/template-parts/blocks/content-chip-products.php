<?php
/**
 * Block Name: Chip Products
 *
 * 
*/
// desktop view
$select_design = get_field('select_design');

if($select_design == 'Section'){
    $productTabDetails = get_field( 'chip_products' );
}else{
    $productTabDetails = get_field( 'chip_products_lists' );
}
 $productTabTitle = get_field( 'product_title' );
 $tabs       =   array();
 $tabcontent =    array();
 $html = '';
 
foreach($productTabDetails as $key => $tabDetails) {
    
    $class=''; $tabclass = '';
    if($key == 0){
        $class = 'active';
        $tabclass = ' fade show';
    }

    $tabs[] = '<button class="nav-link '.$class.'" id="v-pills-home-tab" data-bs-toggle="pill" data-bs-target="#tab-'.$key.'" type="button"  href="javascript:void(0)">'.$tabDetails['heading'].'</button>';

    $content = '<div class="tab-pane  '.$tabclass.' '.$class.'" id="tab-'.$key.'" role="tabpanel" aria-labelledby="v-pills-home-tab">            
    <div class="title"> '.$tabDetails['title_of_the_product'].'</div>
    <br>
    <div class="description"> '.$tabDetails['description'].'</div>
    ';

    $content.= '<div class="cards_row">';
    if(isset($tabDetails['sub_sections']) && is_array($tabDetails['sub_sections'] ) > 0 ){
        foreach($tabDetails['sub_sections'] as $sub_sectionsKey => $sub_sections) {

            $additinalClass = ''; $target = '';
            
                if($sub_sections['button_link'] == 'Yes' || $sub_sections['button_link'] == 'yes')
                    $target = '_blank';
                    
                if(isset($sub_sections['additional_class']) && $sub_sections['additional_class'] != '')
                    $additinalClass = $sub_sections['additional_class'];
                
                if((isset($sub_sections['title']) && $sub_sections['title'] != '' ) || (isset($sub_sections['description']) && $sub_sections['description'] != '')){
                    $content.= '<div class="card '.$additinalClass.' ">
                            <div class="card-body">
                            <div class="product-details">
                            <h4 class="card-title">'.$sub_sections['title'].'</h4>
                            <p class="card-text">'.$sub_sections['description'].'</p>';
                    $content.= '</div>';
                            if(isset($sub_sections['button_text']) && $sub_sections['button_text'] != '' ){
                                $content.= '<a title="Click here to '.strtolower($sub_sections['button_text']).'" href="'.$sub_sections['button_link'].'" target="'. $target.'" class="btn btn-warning">'.$sub_sections['button_text'].'</a>';
                            }
                            
                            $content.= '</div></div>';
                }
                
        }
    }

    // lists
    if(isset($tabDetails['lists']) && is_array($tabDetails['lists'] ) > 0 ){
        $content.= '<div class="chip-product-content">';

            if(is_int(count($tabDetails['lists']) / 2))
                $col1 = count($tabDetails['lists']) / 2;
            else
                $col1 = round(count($tabDetails['lists']) / 2);

            $section1 = '';
            $section2 = '';
            foreach($tabDetails['lists'] as $sub_sectionsKey => $sub_sections){
                
                $sub_sectionsKey ++;

                if($col1 >= $sub_sectionsKey)
                    $section1.= '<li>'.$sub_sections['point'].'</li>';
                else
                    $section2.= '<li>'.$sub_sections['point'].'</li>';

            }
            $content.='<ul class="products-lists-item">';
            $content.= $section1;
            $content.= '</ul>';

            $content.='<ul class="products-lists-item">';
            $content.= $section2;
            $content.= '</ul>';

        $content.='</div>';
    }

    $content.= '</div></div>';
    $tabcontent[] = $content;
}

//desktop view
$html.= '<section  class="chip-products light-gray-skew-top  header-desktop-responsive">
        <div class="container">
        <div class="inner d-flex">';
$html.= '<div class="chip-product-title">
        <h3 class=""> '.$productTabTitle.' </h3>';
        $html.= '<div class="nav flex-column nav-pills" id="" aria-orientation="vertical">';
        $html.= implode('',$tabs);
$html.= '</div></div>';
$html.='<div class="tab-content" id="">';
$html.= implode('',$tabcontent);
$html.= '</div></div></div></section>';
echo $html;
// desktop view


// Mobile view
echo '<section class="chip-products chip-product-mob horizontal_tab header-mob-responsive" style="display: none;">';

    echo '<div class="chip-product-title"> <h3  class="text-white"> '.$productTabTitle.' </h3>';
    echo '</div>';
    echo '<div class="accordion" id="accordionProductTab">';
echo ' <div class="accordion">';
        foreach($productTabDetails as $key => $tabDetails) {
            $cls = 'accordion-close';
            if($key == 0){
                $cls = 'accordion-open';
            }

            echo '
            <div class="accordion-item '.$cls.'">
                <h2 class="accordion-header" id="heading'.$key.'">';
                    ?>
                    <button class="chip-product-btn accordion-button<?php echo $key == 0 ? '' : ' collapsed'; ?>" type="button" data-bs-toggle="collapse" data-bs-target="#collapses<?php echo $key; ?>" aria-expanded="<?php echo $key == 0 ? 'true' : 'false'; ?>" aria-controls="collapse<?php echo $key; ?>" href="javascript:void(0)">
                            <?php echo $tabDetails['heading'] ; ?>
                    </button>
                </h2>
                <div id="collapses<?php echo $key; ?>" class="accordion-collapse collapse<?php echo $key == 0 ? ' show' : ''; ?>" aria-labelledby="heading<?php echo $key; ?>" data-bs-parent="#accordionExample">
                    <div class="accordion-body">
                        <?php
                            echo '
                                <div class="chip-product-content">
                                    <h4>'.$tabDetails['title_of_the_product'].'</h4>
                                    <h6>'.$tabDetails['description'].'</h6>';
                                    if(isset($tabDetails['sub_sections']) && is_array($tabDetails['sub_sections'] ) > 0 ){
                                        foreach($tabDetails['sub_sections'] as $sub_sectionsKey => $sub_sections) {
                                            echo '<div class="row">';
                                                echo '<div class="col">';

                                                    if($sub_sections['button_link'] == 'Yes' || $sub_sections['button_link'] == 'yes')
                                                        $target = '_blank';
                                                        
                                                    if(isset($sub_sections['additional_class']) && $sub_sections['additional_class'] != '')
                                                        $additinalClass = $sub_sections['additional_class'];

                                                        
                                                            if((isset($sub_sections['title']) && $sub_sections['title'] != '' ) || (isset($sub_sections['description']) && $sub_sections['description'] != '')){

                                                                echo '<div class="card '.$additinalClass.' ">
                                                                    <div class="card-body">
                                                                        <h5 class="card-title">'.$sub_sections['title'].'</h5>
                                                                        <p class="card-text">'.$sub_sections['description'].'</p>';
                                        
                                                                        // if($select_design == 'Section'){
                                                                            if(isset($sub_sections['button_text']) && $sub_sections['button_text'] != '' ){
                                                                                echo  '<a title="Click here to '.strtolower($sub_sections['button_text']).'" href="'.$sub_sections['button_link'].'" target="'. $target.'" class="btn btn-warning">'.$sub_sections['button_text'].'</a>';
                                                                    echo '</div>
                                                                </div>';
                                                            }
                                                        }
                                                echo '</div> 
                                            </div>';
                                        }
                                    }
                                    // lists
                                    if(isset($tabDetails['lists']) && is_array($tabDetails['lists'] ) > 0 ){
                                        echo '<div class="chip-product-content"><ul class="products-lists-item">';
                                        foreach($tabDetails['lists'] as $sub_sectionsKey => $sub_sections){
                                            
                                            if(isset($sub_sections['point']) && $sub_sections['point'] != '')
                                                echo '<li>'.$sub_sections['point'].'</li>';
                                        }
                                        echo '</ul></div>';
                                        
                                    }

                                echo '</div>';
                        ?>
                    </div>
                </div>
            </div>
            <?php

        }
echo '</div></div>';
echo '</section>';