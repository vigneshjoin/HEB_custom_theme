<?php
/**
 * Block Name: Resource listing 
 *
 * 
 */
if (is_admin()) {
    echo 'Shows All Resource with filter';
  }
  
  $args = array(
    'post_type' => 'resource',
    'posts_per_page' => -1,
    'orderby' => 'title',   
    'order' => 'ASC' 
  );
$html = '';

$resourceLists = new WP_Query($args);

//customers Categories 
$CustomersLists = get_terms(array(
    'taxonomy' => 'customers', // Your custom taxonomy name
    'hide_empty' => true, // Set to true to hide terms with no posts
));

//resource Categories 
$DocumentCatLists = get_terms(array(
    'taxonomy' => 'resource', // Your custom taxonomy name
    'hide_empty' => true, // Set to true to hide terms with no posts
));
$mobileStatus = '';
if(!wp_is_mobile()){
    $mobileStatus = 'disabled';
}

?>
<section class="resource-section all-documents">
   <div class="resource-main container">
        <div class="row">
        <div class=" col-md-3 col-lg-3">
        
            <!-- // accordion section top -->
                <div class="accordion" id="accordionOfferTab">
                        <div class="accordion">
                        <div class="accordion-item ">
                                <button id="acc-btn"  href="javascript:void(0)" class="chip-offers-btn accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse" aria-expanded="true" aria-controls="collapse" <?php echo $mobileStatus; ?>>Filter documents</button>                    
                    
                                <div id="collapse" class="accordion-collapse collapse show" aria-labelledby="heading" data-bs-parent="#accordionExample">
                                <div class="accordion-body">

                    
            <!-- // accordion section top -->

                <!-- //main section Start -->
                    <form action="" method="POST" class="resource-form ">
                        <div class="filter-section ">
                           <span class="document-input"><strong>Search for document</strong></span>
                            <input type="text" id="search-document" class="form-control" placeholder="Enter keyword" name="search">
                        </div>

                        <div class="categories mt-3">
                            <span class="categories"><strong>Customers</strong></span>

                            <div class="categories-item mt-3">
                                <div><input class="cat-customer" id="cat-customer"  type="checkbox" name="cat_cus[]" value="all">
                                 <label  for="cat-customer">All</label></div>
                                 <?php 
                                foreach($CustomersLists as $customerIndex => $customer){
                                    ?>
                                    <div><input class="cat-customer" type="checkbox" id="<?php echo  $customer->name.'-'.$customerIndex; ?>"  name="cat_cus[]" value="<?php echo $customer->term_id; ?> ">
                                     <label for="<?php echo  $customer->name.'-'.$customerIndex; ?>"> <?php echo  $customer->name; ?> </label></div>
                                <?php } ?>

                            </div>
                        </div>

                        <div class="categories mt-3">
                        <span class="categories"><strong>Purpose of the document</strong></span>
                        <div class="categories-item mt-3">
                            <div><input class="cat-res" id="cat-res" name="cat_res[]" type="checkbox" value="all" id="cat-all" >
                             <label>All</label></div>

                            <!-- //DocumentCatLists -->
                            <?php  
                            foreach($DocumentCatLists as $documentIndex => $document){
                             ?>
                                <div><input class="cat-res" name="cat_res[]"  id="<?php echo  $customer->name.'-'.$documentIndex; ?>" type="checkbox" value="<?php echo $document->term_id; ?> ">
                                 <label  for="<?php echo  $customer->name.'-'.$documentIndex; ?>"><?php echo $document->name; ?> </label></div>
                            <?php } ?>

                        </div>
                        </div>

                    </form>
                <!-- //main section END -->

            <!-- // accordion section buttom -->
                </div></div></div></div></div>
            <!-- // accordion section buttom -->


        </div>

            <div class=" col-md-9 col-lg-9">
            <div class="heading-document document-count mb-4">Showing <strong> <?php echo  count($resourceLists->posts); ?> documents </strong> </div>
                <div id="loader" style="display: none;"><div class="loader"></div></div>
                <div class="document-main" id="document-resource-main-section">
                <?php 
                foreach($resourceLists->posts as $post){
                    
                    $terms = wp_get_post_terms($post->ID, 'resource');
                    $customers = wp_get_post_terms($post->ID, 'customers');

                    $catName = ''; $catId = ''; $catSlug = '';

                    if (!empty($terms)) {

                        if(isset($terms[0])){
                            $term = $terms[0];
                            $catId =  $term->term_id;
                            $catName =  $term->name;
                            $catSlug =  $term->slug ;
                        }
                    }
                    ?>
                    <div class="item-section">
                        <div class="content">
                            <h5><?php echo $post->post_title; ?> </h5>

                            <?php 
                            if(count($customers) > 0 && $catName != ''){
                                ?>

                                <div class="sub-section"><small>
                                    <?php 
                                    echo $catName.' | ';
                                        $customerItem = [];
                                        foreach($customers as $customerIndex => $customer){
                                            $customerItem[] = $customer->name;
                                        }
                                        $customerItem =  implode(', ',$customerItem);
                                        echo $customerItem.' </small> </div>';
                            }
                            ?>
                        </div>

                        <?php

                            $document = get_post_meta($post->ID,'document',true);
                            $attachment = wp_get_attachment_url( $document);
                        ?>
                        <div class="document-download-btn">
                            <a class="secondary faq-sheet-download-btn" target="_blank" title="Click here to download" href="<?php echo $attachment; ?> ">View</a>
                        </div>
                    </div>
                    <?php 
                }
                ?>
                </div>
            </div>

        </div>
    </div>
</section>